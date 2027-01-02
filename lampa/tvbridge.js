/*! SaidTV bridge — his playlist as the answer to "find a film".
 *
 * The Telegram bot inside this build (bstg.js) searches TMDB and then opens a
 * TMDB card, whose "watch" button asks the CUB/lampac balancer for a stream.
 * He has no CUB subscription, so nothing plays, and the card comes back in
 * Russian. This module puts his own m3u playlist in front of both steps:
 *
 *   1. search/multi, search/movie, search/tv asked by anyone in the page are
 *      answered from his playlist (Arabic titles, his posters) when a title
 *      matches; when nothing matches the request goes to TMDB as before.
 *   2. a push of one of those cards (Activity.push component 'full') plays the
 *      playlist URL straight away instead of opening the TMDB card.
 *   3. a small command queue lets the outside start a film: one JSON line on
 *      the topic below, {"q":"اسم الفيلم"} or {"open":"home"} or
 *      {"key":"down"}. Only a playlist title can be started from it, never a
 *      URL from outside: the topic is public, so it may choose a film of his,
 *      not play something a stranger picked.
 *
 * Everything is wrapped in try/catch: any failure leaves Lampa exactly as it
 * was. ES5 only — the TV runs an old Chromium.
 */
!function () {
    'use strict';

    if (!window || window.__saidtvBridge) return;
    window.__saidtvBridge = true;

    var PRE = 'my_iptv_ar2_';
    var CACHE_KEY = 'saidtv_bridge_items_v1';
    var CACHE_LIFE = 6 * 3600000;
    var BASE = 9700000;             /* synthetic card ids: BASE + index */
    var TOPIC = 'saidtv-q7k2m9x4';
    var TOPIC_KEY = 'k7m2';
    var QUEUE_MS = 15000;

    function log() { try { console.log('[bridge]', Array.prototype.join.call(arguments, ' ')); } catch (e) {} }
    function now() { return Date.now(); }

    /* ---------- playlist ---------- */
    function playlistUrl() {
        for (var i = 0; i < 50; i++) {
            try {
                var u = Lampa.Storage.get(PRE + 'list_url_' + i, '');
                if (/^https?:\/\/./i.test(String(u || ''))) return String(u);
            } catch (e) { }
        }
        return '';
    }

    function trim(s) { return String(s === undefined || s === null ? '' : s).replace(/^\s+|\s+$/g, ''); }

    function parseExtinf(line) {
        var logo = '', grp = '', name = '', comma = -1, inQ = false, k, ch;
        for (k = 0; k < line.length; k++) {
            ch = line.charAt(k);
            if (ch === '"') inQ = !inQ;
            else if (ch === ',' && !inQ) { comma = k; break; }
        }
        var head = comma >= 0 ? line.slice(0, comma) : line;
        if (comma >= 0) name = trim(line.slice(comma + 1));
        var ml = head.match(/tvg-logo\s*=\s*"([^"]*)"/i);
        if (ml) logo = ml[1];
        var mg = head.match(/group-title\s*=\s*"([^"]*)"/i);
        if (mg) grp = mg[1];
        var mn = head.match(/tvg-name\s*=\s*"([^"]*)"/i);
        return { t: name, n: mn ? trim(mn[1]) : '', g: grp, l: logo };
    }

    function parsePlaylist(text) {
        var lines = String(text || '').split(/\r?\n/), i, cur = null, group = '', items = [], line;
        for (i = 0; i < lines.length; i++) {
            line = trim(lines[i]);
            if (!line) continue;
            if (line.charAt(0) === '#') {
                if (/^#EXTINF/i.test(line)) cur = parseExtinf(line);
                else if (/^#EXTGRP:/i.test(line)) group = trim(line.slice(7));
                continue;
            }
            if (/^https?:\/\//i.test(line)) {
                var it = cur || { t: '', n: '', g: group, l: '' };
                var g = trim(it.g || group) || 'أخرى';
                var title = trim(it.t) || trim(it.n) || 'بدون عنوان';
                if (!/(radio|راديو|رادیو)/i.test(g + ' ' + title)) {
                    items.push({ t: title, n: it.n || '', u: line, g: g, l: it.l || '' });
                }
                cur = null;
            }
        }
        return items;
    }

    var items = null, itemsUrl = '';

    function loadCache() {
        try {
            var raw = Lampa.Storage.get(CACHE_KEY, '');
            if (!raw) return null;
            var o = JSON.parse(raw);
            if (!o || !o.items || !o.items.length) return null;
            if (now() - (o.at || 0) > CACHE_LIFE) return null;
            return o;
        } catch (e) { return null; }
    }

    function saveCache(url, list) {
        try {
            Lampa.Storage.set(CACHE_KEY, JSON.stringify({ url: url, at: now(), items: list }));
        } catch (e) { log('cache write failed', e && e.message); }
    }

    function fetchText(url, ok, fail) {
        var x = null, done = false;
        function fin(good, t) { if (done) return; done = true; if (good) ok(t); else fail(); }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url + (url.indexOf('?') < 0 ? '?' : '&') + 'v=' + Math.floor(now() / 600000), true); } catch (e2) { fin(false); return; }
        try { x.timeout = 30000; } catch (e3) { }
        x.onload = function () { if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText); else fin(false); };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    var loading = false, waiting = [];

    function withItems(cb) {
        var url = playlistUrl();
        if (items && items.length && url === itemsUrl) { cb(items); return; }
        var c = loadCache();
        if (c && (!url || c.url === url)) { items = c.items; itemsUrl = c.url || url; cb(items); return; }
        waiting.push(cb);
        if (loading) return;
        if (!url) { flush([]); return; }
        loading = true;
        fetchText(url, function (text) {
            var list = parsePlaylist(text);
            items = list; itemsUrl = url; loading = false;
            saveCache(url, list);
            log('playlist', list.length, 'items');
            flush(list);
        }, function () {
            loading = false;
            log('playlist fetch failed');
            flush(items || []);
        });
    }

    function flush(list) {
        var w = waiting; waiting = [];
        for (var i = 0; i < w.length; i++) { try { w[i](list); } catch (e) { } }
    }

    /* ---------- matching ---------- */
    function norm(s) {
        s = String(s || '').toLowerCase();
        s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');          /* harakat, tatweel */
        s = s.replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627');      /* alef forms */
        s = s.replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647');
        s = s.replace(/\[[^\]]*\]/g, ' ').replace(/\([^)]*\)/g, ' ');
        s = s.replace(/[^\w\u0600-\u06FF]+/g, ' ');
        return trim(s.replace(/\s+/g, ' '));
    }

    function tokens(s) {
        var n = norm(s), out = [], parts = n ? n.split(' ') : [], i, w;
        for (i = 0; i < parts.length; i++) {
            w = parts[i];
            if (!w) continue;
            if (w.length < 2) continue;
            if (/^(فيلم|مسلسل|مسرحيه|مسرحية|فيلمه|ال|the|a|an|of|and|la|le|les|el)$/.test(w)) continue;
            out.push(w);
        }
        return out;
    }

    function scoreOf(qt, item) {
        if (!qt.length) return 0;
        var hay = ' ' + norm(item.t) + ' ' + norm(item.n) + ' ';
        var hit = 0, i;
        for (i = 0; i < qt.length; i++) if (hay.indexOf(qt[i]) >= 0) hit++;
        var ratio = hit / qt.length;
        if (ratio < 1) {
            /* a shorter title inside a longer query, or the other way round */
            var title = norm(item.t);
            if (title && norm(qt.join(' ')).indexOf(title) >= 0 && title.length > 3) ratio = Math.max(ratio, 0.85);
        }
        return ratio;
    }

    function search(query, limit) {
        var qt = tokens(query), out = [], i, s;
        if (!items || !items.length || !qt.length) return out;
        for (i = 0; i < items.length; i++) {
            s = scoreOf(qt, items[i]);
            if (s >= 0.75) out.push({ s: s, i: i, it: items[i] });
        }
        out.sort(function (a, b) { return b.s - a.s; });
        return out.slice(0, limit || 8);
    }

    function posterOf(logo) {
        var m = String(logo || '').match(/image\.tmdb\.org\/t\/p\/[^/]+\/(.+)$/);
        if (m) return 'https://image.tmdb.org/t/p/w500/' + m[1];
        if (/^https?:\/\//i.test(String(logo || ''))) return logo;
        return '';
    }

    function yearOf(title) {
        var m = String(title || '').match(/\((19|20)\d{2}\)/) || String(title || '').match(/\b(19|20)\d{2}\b/);
        return m ? String(m[0]).replace(/[()]/g, '') : '';
    }

    function asResult(entry, index) {
        var it = entry.it, y = yearOf(it.t) || yearOf(it.n);
        return {
            id: BASE + index,
            media_type: 'movie',
            title: it.t,
            original_title: it.n || it.t,
            name: it.t,
            original_name: it.n || it.t,
            overview: 'من قائمتك · ' + it.g,
            release_date: y ? y + '-01-01' : '',
            first_air_date: y ? y + '-01-01' : '',
            vote_average: 0,
            popularity: 1000 - index,
            poster_path: posterOf(it.l),
            saidtv: 1
        };
    }

    function itemById(id) {
        var i = (id | 0) - BASE;
        if (!items || i < 0 || i >= items.length) return null;
        return items[i];
    }

    /* ---------- what a request from inside the page means ---------- */
    function decodeUrl(url) {
        var u = String(url || '');
        try { u = decodeURIComponent(u); } catch (e) { }
        return u;
    }

    function answerFor(url) {
        var u = decodeUrl(url), m, q, found;
        m = /search\/(multi|movie|tv)/.exec(u);
        if (m) {
            var qm = /[?&]query=([^&]*)/.exec(u);
            q = qm ? trim(decodeUrl(qm[1])) : '';
            if (!q) return null;
            found = search(q, 8);
            if (!found.length) return null;
            var results = [], i;
            for (i = 0; i < found.length; i++) results.push(asResult(found[i], found[i].i));
            log('search', q, '->', results.length, 'from playlist');
            return { page: 1, results: results, total_results: results.length, total_pages: 1 };
        }
        m = /\/(movie|tv)\/(\d{6,9})/.exec(u);
        if (m) {
            var id = parseInt(m[2], 10);
            if (id >= BASE && id < BASE + 200000) {
                var it = itemById(id);
                if (it) return asResult({ it: it }, id - BASE);
            }
        }
        return null;
    }

    /* ---------- patches ---------- */
    function patchImage() {
        try {
            if (!Lampa.TMDB || typeof Lampa.TMDB.img !== 'function') return;
            var orig = Lampa.TMDB.img;
            if (orig.__bridge) return;
            var wrapped = function (p, s) {
                if (/^https?:\/\//i.test(String(p || ''))) return String(p);
                return orig.apply(this, arguments);
            };
            wrapped.__bridge = true;
            Lampa.TMDB.img = wrapped;
        } catch (e) { log('img patch', e && e.message); }
    }

    function patchRequests() {
        try {
            if (!Lampa.Reguest || Lampa.Reguest.__bridge) return;
            var Orig = Lampa.Reguest;
            function Wrapped() {
                var r = new Orig();
                try {
                    var s = r.silent, g = r.get;
                    r.silent = function (url, ok) {
                        var a = null;
                        try { a = answerFor(url); } catch (e) { }
                        if (a) { setTimeout(function () { try { ok && ok(a); } catch (e2) { } }, 0); return; }
                        return s.apply(r, arguments);
                    };
                    r.get = function (url, ok) {
                        var a = null;
                        try { a = answerFor(url); } catch (e) { }
                        if (a) { setTimeout(function () { try { ok && ok(a); } catch (e2) { } }, 0); return; }
                        return g.apply(r, arguments);
                    };
                } catch (e) { log('request wrap', e && e.message); }
                return r;
            }
            Wrapped.prototype = Orig.prototype;
            Wrapped.__bridge = true;
            Lampa.Reguest = Wrapped;
        } catch (e) { log('reguest patch', e && e.message); }
    }

    function playItem(it) {
        if (!it || !it.u) return false;
        try {
            var data = { title: it.t || '', url: it.u };
            if (/\.m3u8(\?|$)/i.test(it.u)) { data.iptv = true; data.tv = true; }
            if (window.Lampa.Player && Lampa.Player.play) {
                Lampa.Player.play(data);
                try { Lampa.Noty.show('▶️ ' + (it.t || ''), 2500); } catch (e) { }
                return true;
            }
        } catch (e) { log('play failed', e && e.message); }
        return false;
    }

    function patchActivity() {
        try {
            if (!Lampa.Activity || typeof Lampa.Activity.push !== 'function' || Lampa.Activity.push.__bridge) return;
            var orig = Lampa.Activity.push;
            var wrapped = function (obj) {
                try {
                    if (obj && obj.component === 'full' && obj.id >= BASE && obj.id < BASE + 200000) {
                        var it = itemById(obj.id);
                        if (it && playItem(it)) return;
                    }
                } catch (e) { log('push hook', e && e.message); }
                return orig.apply(this, arguments);
            };
            wrapped.__bridge = true;
            Lampa.Activity.push = wrapped;
        } catch (e) { log('activity patch', e && e.message); }
    }

    /* ---------- command queue ---------- */
    var lastId = '';
    /* the topic keeps the last 12 h of messages: the first answer after the app opens
       only says where the queue is now. Nothing already on it is run, so opening the
       app never starts a film by itself — only a command that arrives while it is open. */
    var primed = false;
    var seen = {};   /* ids already handled (or already there when the app opened) */

    function runCommand(cmd) {
        if (!cmd || typeof cmd !== 'object') return;
        if (cmd.k !== TOPIC_KEY) return;
        if (cmd.q) {
            withItems(function () {
                var found = search(cmd.q, 1);
                if (found.length) playItem(found[0].it);
                else { try { Lampa.Noty.show('ما لقيتش: ' + cmd.q, 4000); } catch (e) { } }
            });
            return;
        }
        if (cmd.u) { return; }
        if (cmd.open === 'home') {
            try { Lampa.Activity.push({ component: 'main', url: '', page: 1, title: '' }); } catch (e) { }
            return;
        }
        if (cmd.key) {
            try {
                var c = Lampa.Controller.enabled();
                var fn = c && c[cmd.key];
                if (typeof fn === 'function') fn();
            } catch (e) { }
        }
    }

    function pollQueue() {
        try { if (document.hidden) return; } catch (e) { }
        var url = 'https://ntfy.sh/' + TOPIC + '/json?poll=1' + (lastId ? '&since=' + encodeURIComponent(lastId) : '');
        var x = new XMLHttpRequest();
        try { x.open('GET', url, true); } catch (e) { return; }
        try { x.timeout = 20000; } catch (e2) { }
        x.onload = function () {
            if (x.status < 200 || x.status >= 300) return;
            var lines = String(x.responseText || '').split('\n'), i, ev, got = [], last = '';
            for (i = 0; i < lines.length; i++) {
                if (!trim(lines[i])) continue;
                try { ev = JSON.parse(lines[i]); } catch (e3) { continue; }
                if (ev && ev.id) { got.push(ev); last = ev.id; }
            }
            if (!primed) {
                /* baseline only: remember what is already there, run none of it */
                primed = true;
                for (i = 0; i < got.length; i++) if (got[i].id) seen[got[i].id] = 1;
                if (last) lastId = last;
                return;
            }
            for (i = 0; i < got.length; i++) {
                ev = got[i];
                if (!ev || !ev.id || seen[ev.id]) continue;
                seen[ev.id] = 1;
                if (ev.event === 'message' && ev.message) {
                    var cmd = null;
                    try { cmd = JSON.parse(ev.message); } catch (e4) { cmd = null; }
                    if (cmd) runCommand(cmd);
                }
            }
            if (last) lastId = last;
        };
        try { x.send(); } catch (e5) { }
    }

    function start() {
        patchImage();
        patchRequests();
        patchActivity();
        /* nothing plays on its own when the app opens: the old screen's «start last channel»
           setting is kept off */
        try { Lampa.Storage.set('my_iptv_ar2_autoplay_last', false); } catch (e0) { }
        withItems(function (list) { log('ready with', list.length, 'items'); });
        try { setInterval(pollQueue, QUEUE_MS); } catch (e) { }
        setTimeout(pollQueue, 4000);
    }

    /* Lampa may still be booting when this file is evaluated */
    var tries = 0;
    (function boot() {
        if (window.Lampa && Lampa.Storage && Lampa.Player && Lampa.Activity) { start(); return; }
        if (++tries > 120) return;
        setTimeout(boot, 500);
    })();

    window.SaidTVBridge = {
        search: function (q) { return search(q, 8); },
        play: function (q) {
            var f = search(q, 1);
            return f.length ? playItem(f[0].it) : false;
        },
        items: function () { return items || []; },
        refresh: function () { items = null; itemsUrl = ''; try { Lampa.Storage.set(CACHE_KEY, ''); } catch (e) { } withItems(function () { }); }
    };
}();
