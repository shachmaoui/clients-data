/*!
 * Lampa: Arabic rows — bootstrap (ES5, one link for the whole pack)
 * Add this file once. At every start it pulls the newest code of every part:
 * the home rows, the Arabic menu, the Arabic interface, the Arabic subtitles
 * and the Arabic language pack. Each part is isolated: if one fails, the others
 * still run, and the last good copy is kept in Lampa storage.
 */
(function () {
    'use strict';

    var BUILD = '20261226h';
    var BASE = 'https://shachmaoui.github.io/clients-data/lampa/';
    var PARTS = [
        { key: 'core', file: 'ar_daily_core.js' },
        { key: 'lang', file: 'arabic_lang.js' },
        { key: 'ui', file: 'arabic_ui.js' },
        { key: 'menu', file: 'cub_menu_ar.js' },
        { key: 'subs', file: 'arabic_subs.js' },
        { key: 'fix', file: 'ar_fix.js' },
        { key: 'yt', file: 'ma_yt.js' }
    ];
    var CACHE = 'ar_pack_';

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

    var codes = {};
    var ready = {};
    var finished = false;

    function run(key) {
        var code = codes[key];
        if (!code) return false;
        ready[key] = true;
        if (key === 'core') release();
        try {
            (0, eval)(code);
            return true;
        } catch (e) {
            log(key + ' error: ' + (e && e.message));
            return false;
        }
    }

    var draining = false;
    function drain() {
        if (draining) return;
        var i, p, k, nextKey = null;
        for (i = 0; i < PARTS.length; i++) {
            p = PARTS[i];
            k = p.key;
            if (ready[k]) continue;
            if (codes[k]) { nextKey = k; break; }
            return;
        }
        if (!nextKey) return;
        draining = true;
        run(nextKey);
        setTimeout(function () { draining = false; drain(); }, 200);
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
            drain();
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
    }

    var tries = 0;
    var timer = setInterval(function () {
        tries = tries + 1;
        if (window.Lampa && Lampa.Storage) {
            clearInterval(timer);
            start();
        } else if (tries > 300) {
            clearInterval(timer);
        }
    }, 100);
})();
