/*!
 * Lampa: Arabic rows — bootstrap loader (ES5)
 * Add this file once. It always loads the newest core build at startup.
 */
(function () {
    'use strict';

    var CORE = 'https://shachmaoui.github.io/clients-data/lampa/ar_daily_core.js';
    var KEY = 'ar_daily_core_cache';
    var TRIES = 0;

    function cached() {
        try {
            if (window.Lampa && Lampa.Storage) return Lampa.Storage.get(KEY, '') || '';
        } catch (e) { }
        try { return window.localStorage.getItem(KEY) || ''; } catch (e2) { return ''; }
    }

    function save(code) {
        try {
            if (window.Lampa && Lampa.Storage) { Lampa.Storage.set(KEY, code); return; }
        } catch (e) { }
        try { window.localStorage.setItem(KEY, code); } catch (e2) { }
    }

    function run(code) {
        if (!code) return false;
        try {
            (0, eval)(code);
            return true;
        } catch (e) {
            try { window.console && console.log('ar_daily core error: ' + (e && e.message)); } catch (e2) { }
            return false;
        }
    }

    function fallback() {
        var c = cached();
        if (c) run(c);
    }

    function load() {
        TRIES = TRIES + 1;
        var url = CORE + '?v=' + (new Date().getTime()) + '-' + TRIES;
        var x = null, done = false;
        function finish(ok, text) {
            if (done) return;
            done = true;
            if (ok && text) {
                if (text.length > 2000) save(text);
                run(text);
            } else {
                fallback();
            }
        }
        try { x = new XMLHttpRequest(); } catch (e) { fallback(); return; }
        try { x.open('GET', url, true); } catch (e2) { fallback(); return; }
        try { x.timeout = 20000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300 && x.responseText) finish(true, x.responseText);
            else finish(false);
        };
        x.onerror = function () { finish(false); };
        x.ontimeout = function () { finish(false); };
        try { x.send(); } catch (e5) { finish(false); }
    }

    if (window.appready || (window.Lampa && Lampa.Storage)) {
        load();
    } else {
        var tries = 0;
        var timer = setInterval(function () {
            tries = tries + 1;
            if (window.Lampa && Lampa.Storage) { clearInterval(timer); load(); }
            else if (tries > 300) clearInterval(timer);
        }, 200);
    }
})();
