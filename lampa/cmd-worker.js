/* Lampa remote — command relay Worker (Cloudflare Workers, free plan, ES module).
 *
 * The command file lives in GitHub: shachmaoui/clients-data  lampa/cmd.json
 *   {"id":"1735812345678","q":"قناة المغرب","kind":"auto","ts":1735812345678}
 *   kind: auto | channel | film | series | play   (auto: the prefix of q decides)
 *   or a resolved command: {"id":"...","url":"https://...","title":"...","iptv":true}
 *
 * Endpoints
 *   GET /cmd?since=<last id>&w=<seconds>  long-poll: the connection stays open up to w s
 *        (default 15, max 20); the moment cmd.json holds an id different from `since`
 *        the answer is 200 + the command JSON; nothing new → 204 after the hold.
 *   GET /cmd?since=<id>&w=0               one check, no hold (200 + cmd, or 204).
 *   GET /                                 info JSON.
 *
 * Why a hold: the TV keeps one request open instead of asking every second. Each request
 * costs a handful of small GitHub reads (every POLL_MS while it waits, at most MAX_TRIES
 * subrequests, inside the free plan's 50), so a TV left on all day uses a few thousand
 * requests instead of ~86,000, and a new command reaches the TV within POLL_MS of it
 * appearing in the file.
 */
const CMD_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/cmd.json';
const POLL_MS = 400;      /* how often a held request looks at GitHub */
const MAX_TRIES = 42;     /* GitHub reads per request (free plan: 50 subrequests) */
const MAX_HOLD = 20;      /* seconds */
const VER = '1.0';

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'content-type, cache-control',
  'access-control-allow-methods': 'GET, OPTIONS',
  'cache-control': 'no-store, no-cache, must-revalidate, max-age=0',
  'pragma': 'no-cache'
};
function json(o, status) {
  return new Response(JSON.stringify(o), {
    status: status || 200,
    headers: Object.assign({ 'content-type': 'application/json; charset=utf-8' }, CORS)
  });
}
function empty(status) { return new Response(null, { status: status || 204, headers: CORS }); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

async function readCmd() {
  try {
    const r = await fetch(CMD_URL + '?t=' + Date.now() + '-' + Math.floor(Math.random() * 1e6), {
      headers: { 'cache-control': 'no-cache', 'pragma': 'no-cache' },
      cf: { cacheTtl: 0, cacheEverything: false }
    });
    if (!r.ok) return { err: r.status };
    const txt = (await r.text()).trim();
    if (!txt) return { cmd: null };
    try { return { cmd: JSON.parse(txt) }; } catch (e) { return { cmd: null }; }
  } catch (e) { return { err: String((e && e.message) || e) }; }
}
function cmdId(c) {
  if (!c || typeof c !== 'object') return '';
  if (c.id === undefined || c.id === null) return '';
  return String(c.id).trim();
}
function usable(c) {
  if (!cmdId(c)) return false;
  return !!(c.q || c.url);          /* a command that says or plays something */
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const path = url.pathname.replace(/\/+$/, '') || '/';
    if (path !== '/' && path !== '/cmd') return json({ ok: false, error: 'not_found' }, 404);

    const since = String(url.searchParams.get('since') || '');
    const wRaw = url.searchParams.get('w');
    let hold = 15;
    if (wRaw !== null && wRaw !== '') { const w = Number(wRaw); if (isFinite(w)) hold = w; }
    if (hold > MAX_HOLD) hold = MAX_HOLD;
    if (hold < 0) hold = 0;
    const holdMs = hold * 1000;
    const t0 = Date.now();

    if (path === '/' && wRaw === null) {
      /* plain info */
      const r = await readCmd();
      return json({ ok: true, name: 'lampa-cmd', ver: VER, hold: hold, poll_ms: POLL_MS, cmd: r.cmd || null, err: r.err || null });
    }

    let tries = 0, lastErr = null, saw = null;
    while (true) {
      const r = await readCmd();
      tries++;
      if (r.cmd) saw = cmdId(r.cmd) || null;
      if (r.err !== undefined) lastErr = r.err;
      if (usable(r.cmd) && cmdId(r.cmd) !== since) {
        return json(r.cmd, 200);
      }
      const elapsed = Date.now() - t0;
      if (holdMs <= 0 || elapsed + POLL_MS > holdMs || tries >= MAX_TRIES) break;
      await sleep(POLL_MS);
    }
    if (wRaw === null) {
      return json({ ok: true, wait: true, id: saw, tries: tries, err: lastErr, ms: Date.now() - t0 }, 200);
    }
    return empty(204);
  }
};
