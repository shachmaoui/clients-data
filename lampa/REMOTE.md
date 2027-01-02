# Remote play — «عطيني قناة …» / «عطيني فيلم …» on WhatsApp → the TV plays it

## How it works
1. Pally writes one command into `lampa/cmd.json` (GitHub, main):
   `{"id":"<unique, e.g. ms timestamp>","q":"قناة المغرب","kind":"auto","ts":<ms>}`
   - `q` — his words as he said them («قناة المغرب», «فيلم علي زاوا», «مسلسل Casa Street», «2M» …).
   - `kind` — `auto` (the prefix of `q` decides) or one of `channel`, `film`, `series`, `play`.
   - A resolved command is also accepted: `{"id":"…","url":"https://…","title":"…","iptv":true}`.
   - The `id` must change with every new command. The TV remembers the last id it saw and never
     runs the same command twice. A command already in the file when the app opens is only marked
     as seen — nothing plays on its own until a new command arrives.
2. The TV (Lampa) loads `lampa/remote.js` (through `a2.js`). It listens on Pally's Cloudflare Worker:
   `GET https://lampa-cmd.saidcheckip.workers.dev/cmd?since=<last id>&w=15`
   — a long-poll: the connection stays open up to ~15 s and comes back the instant `cmd.json` has a
   different id (worker asks GitHub every 400 ms while holding; ≤ 42 GitHub reads per request, inside
   the Workers free plan's 50 subrequests). A TV left on uses ~6,000 requests/day (free plan: 100,000).
   Fallbacks: the same Worker with `w=0` (plain poll), then the raw GitHub file every 1 s with a
   cache-buster. The second worker candidate `ar.bouleluc3.workers.dev/cmd` is tried if the first
   doesn't answer; if neither does, the raw file is used.
3. On a new command the TV searches its own catalogue — the worker playlist from Lampa storage
   (`my_iptv_ar2_list_url_0…`, e.g. `ar.bouleluc3.workers.dev/big`) plus the Live Channels line
   lists (`iptv_playlist_custom`, sunic-* skipped) — Arabic-normalised (harakat, alef/ya/ta marbuta,
   «ال», Arabic digits), merges duplicate channels (all sources, silent source fallback), matches
   channels (also by category name: «قناة المغرب» → first channel of المغرب; by number),
   films, series (first episode or the episode named), plays, and plays the match at once.

## Sending a command from the main chat (verified 2 Jan 11:15 UTC)
1. Write `lampa/cmd.json` on `main` on `shachmaoui/clients-data` with a NEW id (ms timestamp is fine):
   `{"id":"t20270102-111800","q":"قناة المغرب","kind":"channel","ts":1798888680000}`
   Use the GitHub file write on Pally's own account — allowed without asking. No POST, no key, no
   extra service: the GitHub file is the command store and the Worker only reads it.
2. Check the Worker sees it: `GET https://lampa-cmd.saidcheckip.workers.dev/cmd?since=&w=0`
   → 200 with that JSON. Then `GET /cmd?since=<that id>&w=0` → 204 (an id is never handed out twice).
3. The TV's open long-poll gets the same JSON within a second of the commit reaching raw GitHub
   (measured 2 Jan: commit 11:15:08Z → Worker returned the command on the next read).
4. Reset the file when done: `{"id":"","q":""}` — a command left there never replays on its own
   (baseline), but keep it clean.

## Worker
`lampa/cmd-worker.js` — ES module, deploy on Cloudflare Workers (free):
`GET /cmd?since=&w=15` · `GET /cmd?w=0` · `/` info. Deployed name: `lampa-cmd`
(https://lampa-cmd.saidcheckip.workers.dev/ → `{"ok":true,"name":"lampa-cmd"}`).

## Nothing plays by itself on app open
- `remote.js`: the first answer after the app opens only records the current command id (baseline).
- `tvbridge.js`: the ntfy queue's first poll after start only records the ids already on the topic
  (ntfy keeps 12 h) — they are never replayed; `my_iptv_ar2_autoplay_last` is kept off.

## ipTV screen layout (v7, commit e76cdb14)
- Left sidebar: only the four big sections (أفلام / مسلسلات / مسرحيات / قنوات). Poster grid on the right.
- Series: one poster per show; Enter opens its episodes as a big-rows list (`.ar-row`).
- قنوات: its own screen — gold list (شوهدت مؤخراً، المفضلة، المغرب، بين سبورت، الوثائقيات، فرنسا…) on the
  left and 4×3 logo tiles on the right, inside `.ar-live` (height 100%). v5/v6 had dropped that wrapper,
  which collapsed the tiles to zero height — that was the empty channels tab.
- While a channel plays: arrows zap (seamless: the old channel plays until the new source can play),
  OK opens the channel list as an overlay, long OK favourites, Back closes the list only.

## Tests
`tmp/lw/remote_test.js` (Lampa mock, worker long-poll + raw fallback, matching suite),
`tmp/lw/worker_test.mjs` (hold, since, 204, 404, CORS, 20 s cap), `tmp/lw/tvbridge_test.js`,
`tmp/lampa/test_v5.js`, `test_v6.js`, `test_v7.js` (ipTV screen: sidebar mockup, series rows, channels screen, overlay, zap).
