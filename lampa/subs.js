/*! SaidTV — Arabic subtitles that turn themselves on, and archive films that can load.
 *
 * A second small file next to the bundle, loaded by a2.js the same way.
 *
 *  1. Subtitle: reads lampa/subs/index.json (video url -> Arabic .srt) and, when one of those
 *     films plays, hands Lampa the Arabic track and shows it. No menu step, nothing to add.
 *  2. Load: archive.org serves its media without CORS headers, and Lampa builds its video
 *     element with crossorigin="anonymous", so an archive.org film is refused by the browser
 *     before a single frame plays. For those films (and only those) the crossorigin attribute
 *     is dropped, which lets the browser load the file the normal way.
 *
 * Everything is guarded. If the manifest, the player API or the subtitle file fails, the
 * player behaves exactly as it does today.
 */
(function () {
  if (window.__tvSubsBoot) return;
  window.__tvSubsBoot = true;

  var ROOT = 'https://shachmaoui.github.io/clients-data/';
  var MANIFEST = ROOT + 'lampa/subs/index.json';
  var LABEL = 'العربية';
  var LANG = 'ar';
  var ARCHIVE = /^https?:\/\/[^\/]*archive\.org\//i;

  var map = null;        // video url -> srt url
  var state = 0;         // 0 idle, 1 loading, 2 ready
  var waiters = [];
  var lastTry = 0;
  var current = '';      // url of the stream the player is showing
  var applied = {};      // url -> true once the track has been handed over
  var wired = false;

  function log() {
    try { console.log.apply(console, ['SaidTV subs'].concat([].slice.call(arguments))); } catch (e) {}
  }
  function L() { return window.Lampa; }
  function player() {
    var l = L();
    return l && l.Player && l.Player.listener && l.PlayerVideo ? l : null;
  }
  function abs(p) {
    p = String(p || '');
    if (/^https?:\/\//i.test(p)) return p;
    return ROOT + p.replace(/^\.?\//, '');
  }
  function isArabic(s) {
    if (!s) return false;
    if (String(s.lang || s.language || s.srclang || '').toLowerCase() === LANG) return true;
    return /العربية|عربي|arabic/i.test(String(s.label || ''));
  }

  /* ---------- manifest ---------- */
  function load(done) {
    if (state === 2) { if (done) done(); return; }
    if (state === 1) { if (done) waiters.push(done); return; }
    if (lastTry && Date.now() - lastTry < 60000) { if (done) done(); return; }
    lastTry = Date.now();
    state = 1;

    var x = null, fin = false;
    function end(good) {
      if (fin) return;
      fin = true;
      state = good ? 2 : 0;
      var w = waiters; waiters = [];
      for (var i = 0; i < w.length; i++) { try { w[i](); } catch (e) {} }
      if (done) { try { done(); } catch (e) {} }
    }
    try {
      x = new XMLHttpRequest();
      x.open('GET', MANIFEST + '?t=' + Date.now(), true);
      x.timeout = 15000;
      x.onload = function () {
        if (x.status < 200 || x.status >= 300 || !x.responseText) return end(false);
        try {
          var j = JSON.parse(x.responseText);
          var items = (j && j.items) || {};
          var next = {};
          for (var u in items) {
            if (!Object.prototype.hasOwnProperty.call(items, u)) continue;
            var v = items[u];
            var s = typeof v === 'string' ? v : (v && v.srt);
            if (s) next[u] = abs(s);
          }
          map = next;
          log('manifest ready', Object.keys(next).length, 'films');
          end(true);
        } catch (e) { end(false); }
      };
      x.onerror = function () { end(false); };
      x.ontimeout = function () { end(false); };
      x.send();
    } catch (e) { end(false); }
  }

  /* ---------- crossorigin: archive.org media carries no CORS headers ---------- */
  function needsOpenLoad(url) {
    if (ARCHIVE.test(url)) return true;
    return !!(map && map[url]);
  }

  function openLoad() {
    try {
      var l = player();
      if (!l) return;
      var v = l.PlayerVideo.video ? l.PlayerVideo.video() : null;
      if (!v || !v.removeAttribute) return;
      if (v.hasAttribute && v.hasAttribute('crossorigin')) {
        v.removeAttribute('crossorigin');
        log('crossorigin dropped');
      }
      if (v.error) { try { v.load(); } catch (e) {} }
    } catch (e) {}
  }

  function hookUrl() {
    var l = player();
    if (!l) return;
    var V = l.PlayerVideo;
    if (!V || typeof V.url !== 'function' || V.__tvSubsUrl) return;
    var url = V.url;
    V.url = function (src) {
      var open = false;
      try { open = needsOpenLoad(String(src || '')); } catch (e) {}
      var out = url.apply(this, arguments);
      if (open) {
        openLoad();
        setTimeout(openLoad, 30);
        setTimeout(openLoad, 250);
      }
      return out;
    };
    V.__tvSubsUrl = true;
  }

  /* ---------- handing the subtitle over ---------- */
  function track(url) {
    return map && map[url] ? { url: map[url], label: LABEL, lang: LANG } : null;
  }

  function inject(data) {
    if (!data || typeof data !== 'object' || !data.url) return;
    if (data.subtitles && data.subtitles.length) return;
    var url = String(data.url);
    if (!map) {
      load(function () {
        try {
          var t = track(url);
          if (t) { data.subtitles = [t]; log('attached late', url); show(url); }
        } catch (e) {}
      });
      return;
    }
    var t = track(url);
    if (t) { data.subtitles = [t]; log('attached', url); }
  }

  function playing(url) {
    try {
      var l = L();
      if (l.Player.opened && !l.Player.opened()) return false;
    } catch (e) {}
    return url === current;
  }

  function show(url) {
    try {
      var l = player();
      if (!l || !playing(url) || applied[url]) return;
      var V = l.PlayerVideo, v = V.video ? V.video() : null;
      if (!v) return;
      var list = v.customSubs || [], i, found = null;
      for (i = 0; i < list.length; i++) if (isArabic(list[i])) { found = list[i]; break; }
      if (!found) {
        var t = track(url);
        if (!t || typeof l.Player.subtitles !== 'function') return;
        l.Player.subtitles([t]);
        list = (V.video() && V.video().customSubs) || [];
        for (i = 0; i < list.length; i++) if (isArabic(list[i])) { found = list[i]; break; }
      }
      if (!found) return;
      try { found.mode = 'showing'; } catch (e) {}
      try { found.selected = true; } catch (e) {}
      try { V.subsview(true); } catch (e) {}
      rtl();
      applied[url] = true;
      log('showing', url);
    } catch (e) {}
  }

  function rtl() {
    try {
      var el = L().PlayerVideo.render().find('.player-video__subtitles');
      if (el && el.length) {
        el.css({ direction: 'rtl', 'text-align': 'center' });
        el.find('div').css({ direction: 'rtl', 'text-align': 'center' });
      }
    } catch (e) {}
  }

  function onReady(data) {
    try {
      current = data && data.url ? String(data.url) : '';
      if (!current) return;
      if (needsOpenLoad(current)) openLoad();
      if (map) { show(current); return; }
      load(function () { show(current); });
    } catch (e) {}
  }

  function onDestroy() { current = ''; }

  /* ---------- wiring ---------- */
  function wire() {
    var l = player();
    if (!l || wired) return false;
    try {
      var P = l.Player;
      if (typeof P.play === 'function' && !P.__tvSubsPlay) {
        var play = P.play;
        P.play = function (data) {
          try { inject(data); } catch (e) {}
          return play.apply(this, arguments);
        };
        P.__tvSubsPlay = true;
      }
      P.listener.follow('ready', onReady);
      P.listener.follow('destroy', onDestroy);
      hookUrl();
      wired = true;
      log('wired');
    } catch (e) { return false; }
    return true;
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    var good = wire();
    if (good) { clearInterval(timer); load(); }
    else if (tries > 240) clearInterval(timer);
  }, 500);
})();
