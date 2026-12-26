/*!
 * Lampa: Arabic rows — bootstrap (ES5, one link for the whole pack)
 * v2 — fast start:
 *   • warm start does no network at all: parts are kept in Lampa storage and
 *     keyed by BUILD, so they are read from the device until the build changes;
 *   • the home rows are evaluated first, in order, as soon as their own part
 *     arrives — no artificial delay and no waiting for parts they do not need;
 *   • the heavy parts (menu, Arabic interface, subtitles) are evaluated after
 *     the rows are drawn, not before.
 */
(function () {
    'use strict';

    var BUILD = '20261227a';
    var BASE = 'https://shachmaoui.github.io/clients-data/lampa/';
    var CACHE = 'ar_pack2_';
    var OLD = ['ar_pack_core', 'ar_pack_lang', 'ar_pack_ui', 'ar_pack_menu', 'ar_pack_subs', 'ar_pack_fix', 'ar_pack_yt'];

    /* parts the home screen needs before it paints */
    var NOW = [
        { key: 'core', file: 'ar_daily_core.js' },
        { key: 'yt', file: 'ma_yt.js' },
        { key: 'ako', file: 'ako.js' },
        { key: 'lang', file: 'arabic_lang.js' },
        { key: 'fix', file: 'ar_fix.js' }
    ];
    /* parts that arrive after the rows are on screen */
    var LATER = [
        { key: 'menu', file: 'cub_menu_ar.js', delay: 2500 },
        { key: 'ui', file: 'arabic_ui.js', delay: 4000 }
    ];
    /* subtitles: only when a film page is opened */
    var SUBS = { key: 'subs', file: 'arabic_subs.js' };
    var ALL = NOW.concat(LATER).concat([SUBS]);
    var TTL = 10 * 24 * 3600 * 1000;

    var texts = {};
    var ready = {};
    var startedAt = 0;
    var nowDone = false;

    function log(msg) {
        try { if (window.console && console.log) console.log('ar_pack: ' + msg); } catch (e) { }
    }

    function storeGet(key) {
        try {
            if (window.Lampa && Lampa.Storage) {
                var v = Lampa.Storage.get(CACHE + key, '');
                if (typeof v === 'string' && v) { try { return JSON.parse(v); } catch (e) { return null; } }
                return v || null;
            }
        } catch (e) { }
        try {
            var raw = window.localStorage.getItem(CACHE + key);
            return raw ? JSON.parse(raw) : null;
        } catch (e2) { return null; }
    }

    function storeSet(key, text) {
        var payload = JSON.stringify({ b: BUILD, d: Date.now(), t: text });
        try {
            if (window.Lampa && Lampa.Storage) { Lampa.Storage.set(CACHE + key, payload); return; }
        } catch (e) { }
        try { window.localStorage.setItem(CACHE + key, payload); } catch (e2) { }
    }

    function dropOld() {
        var i;
        for (i = 0; i < OLD.length; i++) {
            try { if (window.Lampa && Lampa.Storage) Lampa.Storage.set(OLD[i], ''); } catch (e) { }
            try { window.localStorage.removeItem(OLD[i]); } catch (e2) { }
        }
    }

    function cached(key) {
        var v = storeGet(key);
        if (!v || v.b !== BUILD) return '';
        if (v.d && (Date.now() - v.d) > TTL) return '';
        return (typeof v.t === 'string' && v.t.length > 200) ? v.t : '';
    }

    function evalPart(key) {
        if (ready[key]) return;
        ready[key] = true;
        var code = texts[key];
        if (!code) { log(key + ' ما تحملش'); return; }
        try { (0, eval)(code); }
        catch (e) { log(key + ' error: ' + (e && e.message)); }
    }

    /* evaluate the home parts in order as soon as each one is on the device */
    function pump() {
        var i, p;
        for (i = 0; i < NOW.length; i++) {
            p = NOW[i];
            if (ready[p.key]) continue;
            if (!texts[p.key]) return;
            evalPart(p.key);
        }
        nowDone = true;
    }

    function evalLater() {
        var i;
        for (i = 0; i < LATER.length; i++) {
            (function (p) {
                var wait = p.delay - (Date.now() - startedAt);
                if (wait < 0) wait = 0;
                setTimeout(function () {
                    if (ready[p.key]) return;
                    if (!texts[p.key]) { pendingLater[p.key] = 1; return; }
                    evalPart(p.key);
                }, wait);
            })(LATER[i]);
        }
    }

    var pendingLater = {};

    /* subtitles load the first time a film page opens, never at start */
    function wantSubs() {
        if (ready[SUBS.key] || texts[SUBS.key]) { if (texts[SUBS.key]) evalPart(SUBS.key); return; }
        if (fetching[SUBS.key]) return;
        fetching[SUBS.key] = 1;
        fetchPart(SUBS, function () { evalPart(SUBS.key); });
    }
    var fetching = {};

    function fetchPart(p, onDone) {
        var url = BASE + p.file + '?v=' + BUILD;
        var x = null, done = false;
        function finish(ok, text) {
            if (done) return;
            done = true;
            if (ok && text && text.length > 200) {
                texts[p.key] = text;
                if (text.length > 2000) storeSet(p.key, text);
            } else {
                var back = cached(p.key);
                if (back) { texts[p.key] = back; log(p.key + ' من الكاش'); }
            }
            if (onDone) onDone(p.key);
        }
        try { x = new XMLHttpRequest(); } catch (e) { finish(false); return; }
        try { x.open('GET', url, true); } catch (e2) { finish(false); return; }
        try { x.timeout = 20000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300 && x.responseText) finish(true, x.responseText);
            else finish(false);
        };
        x.onerror = function () { finish(false); };
        x.ontimeout = function () { finish(false); };
        try { x.send(); } catch (e4) { finish(false); }
    }

    function start() {
        var i, p, warm = true;
        startedAt = Date.now();

        for (i = 0; i < ALL.length; i++) {
            p = ALL[i];
            if (p.key === SUBS.key) continue;        /* subtitles wait for a film page */
            var c = cached(p.key);
            if (c) texts[p.key] = c;
            else if (p.key !== 'fix') warm = false;    /* ar_fix is tiny: always fetched */
        }

        if (warm) {
            log('warm ' + BUILD);
            pump();
            evalLater();
            watchFull();
            return;
        }

        for (i = 0; i < ALL.length; i++) {
            p = ALL[i];
            if (p.key === SUBS.key) continue;        /* fetched on the first film page */
            if (texts[p.key] && p.key !== 'fix') continue;
            fetchPart(p, function (key) {
                if (pendingLater[key]) { delete pendingLater[key]; evalPart(key); return; }
                pump();
            });
        }
        pump();
        evalLater();
        watchFull();
    }

    var watching = false;
    function watchFull() {
        if (watching) return;
        try {
            if (!window.Lampa || !Lampa.Listener || !Lampa.Listener.follow) return;
            watching = true;
            Lampa.Listener.follow('full', function (e) {
                if (!e || !e.type) return;
                if (e.type === 'complite' || e.type === 'start' || e.type === 'create') wantSubs();
            });
        } catch (e2) { }
    }

    var tries = 0;
    var timer = setInterval(function () {
        tries = tries + 1;
        if (window.Lampa && Lampa.Storage) {
            clearInterval(timer);
            dropOld();
            start();
        } else if (tries > 300) {
            clearInterval(timer);
        }
    }, 100);
})();
