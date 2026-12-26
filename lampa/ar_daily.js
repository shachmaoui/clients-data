/*!
 * Lampa: Arabic rows — bootstrap (ES5, one link for the whole pack)
 * Add this file once. At every start it pulls the newest code of every part:
 * the home rows, the Arabic menu, the Arabic interface, the Arabic subtitles
 * and the Arabic language pack. Each part is isolated: if one fails, the others
 * still run, and the last good copy is kept in Lampa storage.
 */
(function () {
    'use strict';

    var BUILD = '20261226e';
    var BASE = 'https://shachmaoui.github.io/clients-data/lampa/';
    var PARTS = [
        { key: 'core', file: 'ar_daily_core.js' },
        { key: 'ako', file: 'ako_rows.js' },
        { key: 'lang', file: 'arabic_lang.js' },
        { key: 'ui', file: 'arabic_ui.js' },
        { key: 'menu', file: 'cub_menu_ar.js' },
        { key: 'subs', file: 'arabic_subs.js' }
    ];
    var CACHE = 'ar_pack_';
    var WAIT_MAIN = 8000;

    function store(key, value) {
        try {
            if (window.Lampa && Lampa.Storage) { Lampa.Storage.set(CACHE + key, value); return; }
        } catch (e) { }
        try { window.localStorage.setItem(CACHE + key, value); } catch (e2) { }
    }

    function restore(key) {
        try {
            if (window.Lampa && Lampa.Storage) return Lampa.Storage.get(CACHE + key, '') || '';
        } catch (e) { }
        try { return window.localStorage.getItem(CACHE + key) || ''; } catch (e2) { return ''; }
    }

    function log(msg) {
        try { if (window.console && console.log) console.log('ar_pack: ' + msg); } catch (e) { }
    }

    /* Hold the home screen for a few seconds so the rows are registered before
       Lampa asks the source for its lines. Without this the app can build the
       home screen first and the rows arrive too late. */
    function holdMain() {
        var Api = window.Lampa && Lampa.Api;
        if (!Api || typeof Api.main !== 'function') return false;
        if (Api.__ardHold) return true;
        var orig = Api.main;
        Api.main = function () {
            var args = arguments;
            var waited = 0;
            var go = function () { return orig.apply(Api, args); };
            if (window.__ARD_READY) return go();
            var iv = setInterval(function () {
                waited = waited + 100;
                if (window.__ARD_READY || waited > WAIT_MAIN) {
                    clearInterval(iv);
                    go();
                }
            }, 100);
        };
        Api.__ardHold = true;
        return true;
    }

    var codes = {};
    var ready = {};
    var finished = false;

    function run(key) {
        var code = codes[key];
        if (!code) return false;
        ready[key] = true;
        try {
            (0, eval)(code);
            return true;
        } catch (e) {
            log(key + ' error: ' + (e && e.message));
            return false;
        }
    }

    function drain() {
        var i, p, k;
        for (i = 0; i < PARTS.length; i++) {
            p = PARTS[i];
            k = p.key;
            if (ready[k]) continue;
            if (codes[k]) { run(k); continue; }
            return;
        }
    }

    function release() {
        if (finished) return;
        finished = true;
        try { window.__ARD_READY = true; } catch (e) { }
    }

    function fetchPart(p) {
        var url = BASE + p.file + '?v=' + BUILD;
        var x = null;
        var done = false;
        function finish(ok, text) {
            if (done) return;
            done = true;
            if (ok && text && text.length > 200) {
                codes[p.key] = text;
                if (text.length > 2000) store(p.key, text);
            } else {
                var back = restore(p.key);
                if (back) { codes[p.key] = back; log(p.key + ' من الكاش'); }
                else { ready[p.key] = true; log(p.key + ' ما تحملش'); }
            }
            run(p.key);
            if ((p.key === 'core' || p.key === 'ako') && codes.core && codes.ako) release();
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
        var i;
        for (i = 0; i < PARTS.length; i++) fetchPart(PARTS[i]);
        setTimeout(release, 3000);
    }

    var tries = 0;
    var timer = setInterval(function () {
        tries = tries + 1;
        if (window.Lampa && Lampa.Storage && Lampa.Api) {
            clearInterval(timer);
            start();
        } else if (tries > 300) {
            clearInterval(timer);
            release();
        }
    }, 100);
})();
