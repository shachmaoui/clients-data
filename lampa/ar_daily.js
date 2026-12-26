/*!
 * Lampa: Arabic rows — bootstrap v3 (ES5, one link, one request)
 *
 *   • cold start pulls ONE file (ar_pack.js, all parts inside, marked) and keeps
 *     it on the device keyed by BUILD;
 *   • warm start pulls nothing: the bundle is read from Lampa storage;
 *   • the home rows are evaluated first, in order, the moment the bundle is
 *     there — no fixed wait between parts;
 *   • the Arabic interface and the menu are evaluated after the rows are drawn;
 *     the subtitles only when a film page is opened;
 *   • if the bundle cannot be read, it falls back to the individual part files
 *     that stay published next to it.
 */
(function () {
    'use strict';

    var BUILD = '20261227e';
    var BASE = 'https://shachmaoui.github.io/clients-data/lampa/';
    var BUNDLE = 'ar_pack.js';
    var SNAPSHOT = 'rows.json';
    var CACHE = 'ar_bundle_';
    var TTL = 10 * 24 * 3600 * 1000;

    var NOW = ['core', 'yt', 'ako', 'lang', 'fix'];
    var LATER = [['menu', 2500], ['ui', 4000]];
    var SUBS = 'subs';

    /* fallback: the individual files, same order */
    var FILES = {
        core: 'ar_daily_core.js', yt: 'ma_yt.js', ako: 'ako.js', lang: 'arabic_lang.js',
        fix: 'ar_fix.js', menu: 'cub_menu_ar.js', ui: 'arabic_ui.js', subs: 'arabic_subs.js'
    };

    var codes = {};
    var ready = {};
    var startedAt = 0;
    var subsWanted = false;
    var snapReady = false;
    var snapDeadline = 0;

    var SNAP_MAX_AGE = 21 * 24 * 3600 * 1000;

    function applySnapshot(text) {
        snapReady = true;
        if (!text) return;
        try {
            var snap = JSON.parse(text);
            /* a forgotten regeneration must not live forever: an old snapshot is ignored
               and the core falls back to its cached or baked cards */
            if (snap && snap.built) {
                var age = Date.now() - new Date(snap.built).getTime();
                if (age > SNAP_MAX_AGE) { log('snapshot too old, ignored'); return; }
            }
            window.__AR_SNAPSHOT = snap;
        } catch (e) { log('snapshot parse'); }
    }

    function log(m) {
        try { if (window.console && console.log) console.log('ar_pack: ' + m); } catch (e) { }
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

    function cachedText(key, min) {
        var v = storeGet(key);
        if (!v || v.b !== BUILD) return '';
        if (v.d && (Date.now() - v.d) > TTL) return '';
        return (typeof v.t === 'string' && v.t.length > (min || 200)) ? v.t : '';
    }

    function cachedBundle() {
        var v = storeGet('all');
        if (!v || v.b !== BUILD) return '';
        if (v.d && (Date.now() - v.d) > TTL) return '';
        return (typeof v.t === 'string' && v.t.length > 5000) ? v.t : '';
    }

    function splitBundle(text) {
        var parts = String(text).split(/\/\*=p:([a-z]+)=\*\//);
        var i;
        for (i = 1; i < parts.length; i += 2) {
            if (parts[i] && parts[i + 1]) codes[parts[i]] = parts[i + 1];
        }
        return codes;
    }

    function evalPart(key) {
        if (ready[key]) return;
        if (!codes[key]) return;
        ready[key] = true;
        if (key === 'core') { PERF.core = nowMs(); savePerf(); watchFirstRow(); }
        try { (0, eval)(codes[key]); }
        catch (e) { log(key + ' error: ' + (e && e.message)); }
    }

    function pump() {
        var i;
        if (!snapReady && Date.now() < snapDeadline) return;   /* let rows.json land first */
        for (i = 0; i < NOW.length; i++) {
            if (ready[NOW[i]]) continue;
            if (!codes[NOW[i]]) return;
            evalPart(NOW[i]);
        }
    }

    function laterRun() {
        var i;
        for (i = 0; i < LATER.length; i++) {
            (function (p) {
                var wait = p[1] - (Date.now() - startedAt);
                if (wait < 0) wait = 0;
                setTimeout(function () { evalPart(p[0]); }, wait);
            })(LATER[i]);
        }
    }

    function wantSubs() {
        subsWanted = true;
        if (codes[SUBS]) { evalPart(SUBS); return; }
        fetchOne(SUBS);
    }

    var fetching = {};
    function fetchOne(key) {
        if (fetching[key] || codes[key]) return;
        fetching[key] = 1;
        var url = BASE + FILES[key] + '?v=' + BUILD;
        var x = null;
        function fin(ok, text) {
            fetching[key] = 0;
            if (ok && text && text.length > 200) { codes[key] = text; }
            if (key === SUBS) { if (codes[SUBS]) evalPart(SUBS); return; }
            pump();
            if (key === 'menu' || key === 'ui') evalPart(key);
        }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url, true); } catch (e2) { fin(false); return; }
        try { x.timeout = 20000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText);
            else fin(false);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    /* bundle failed: go back to the published part files, home rows first */
    function fallback() {
        log('bundle fallback');
        var i;
        for (i = 0; i < NOW.length; i++) fetchOne(NOW[i]);
    }

    function fetchSnapshot() {
        var url = BASE + SNAPSHOT + '?v=' + BUILD;
        var x = null, done = false;
        function fin(ok, text) {
            if (done) return;
            done = true;
            if (ok && text && text.length > 500 && text.indexOf('"rows"') > 0) { storeSet('rows', text); applySnapshot(text); }
            else { var back = cachedText('rows', 500); applySnapshot(back || ''); }
            pump();
        }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url, true); } catch (e2) { fin(false); return; }
        try { x.timeout = 12000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText);
            else fin(false);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    function fetchBundle() {
        var url = BASE + BUNDLE + '?v=' + BUILD;
        var x = null, done = false;
        function fin(ok, text) {
            if (done) return;
            done = true;
            if (ok && text && text.length > 5000 && text.indexOf('/*=p:core=*/') >= 0) {
                storeSet('all', text);
                PERF.bundle = nowMs();
                splitBundle(text);
                pump();
                laterRun();
                return;
            }
            fallback();
        }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url, true); } catch (e2) { fin(false); return; }
        try { x.timeout = 25000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText);
            else fin(false);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    function afterAppReady() {
        try {
            if (window.appready) { perfSettingsRow(); return; }
            if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
                Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') perfSettingsRow(); });
            }
        } catch (e) { }
    }

    function watchFull() {
        try {
            if (!window.Lampa || !Lampa.Listener || !Lampa.Listener.follow) return;
            Lampa.Listener.follow('full', function (e) {
                if (!e || !e.type) return;
                if (e.type === 'complite' || e.type === 'start' || e.type === 'create') wantSubs();
            });
        } catch (e2) { }
    }

    /* item 34: open where he left off. Set once, so a later manual choice sticks. */
    function applyResume() {
        try {
            if (!window.Lampa || !Lampa.Storage) return;
            if (Lampa.Storage.get('ar_resume', false)) return;
            Lampa.Storage.set('start_page', 'last');
            Lampa.Storage.set('ar_resume', true);
            log('resume on');
        } catch (e) { }
    }

    function start() {
        startedAt = Date.now();
        applyResume();
        var text = cachedBundle();
        if (text) {
            PERF.warm = 1;
            log('warm ' + BUILD);
            applySnapshot(cachedText('rows', 500));
            splitBundle(text);
            pump();
            laterRun();
            watchFull();
            return;
        }
        watchFull();
        snapDeadline = Date.now() + 700;
        fetchSnapshot();
        fetchBundle();
    }

    /* ---------- start timings (invisible: storage + the plugin's own settings row) ---------- */

    function nowMs() {
        try { if (window.performance && performance.now) return Math.round(performance.now()); } catch (e) { }
        return Date.now();
    }

    var PERF = { b: BUILD, nav: nowMs(), warm: 0, bundle: 0, core: 0, rows: 0 };

    function savePerf() {
        try {
            if (window.Lampa && Lampa.Storage) Lampa.Storage.set('ar_perf', JSON.stringify(PERF));
        } catch (e) { }
    }

    function watchFirstRow() {
        if (PERF.rows) return;
        try {
            var obs = new MutationObserver(function () {
                try {
                    if (document.querySelectorAll('.items-line').length > 0) {
                        PERF.rows = nowMs();
                        savePerf();
                        obs.disconnect();
                    }
                } catch (e) { }
            });
            obs.observe(document.documentElement, { childList: true, subtree: true });
            setTimeout(function () { try { obs.disconnect(); } catch (e) { } }, 30000);
        } catch (e) { }
    }

    function perfSettingsRow() {
        try {
            if (!window.Lampa || !Lampa.SettingsApi || !Lampa.SettingsApi.addParam) return;
            Lampa.SettingsApi.addParam({
                component: 'ar_daily',
                param: { name: 'ar_perf_row', type: 'static', default: '' },
                field: { name: 'وقت التشغيل', description: 'أرقام البدء (بالمللي ثانية)' },
                onRender: function (row) {
                    try {
                        var d = row.find('.settings-param__descr');
                        var v = {};
                        try { v = JSON.parse(Lampa.Storage.get('ar_perf', '{}')) || {}; } catch (e2) { }
                        var txt = 'بدء ' + (v.nav || 0) + ' · حزمة ' + (v.bundle || 0) + ' · نواة ' + (v.core || 0)
                            + ' · صفوف ' + (v.rows || 0) + (v.warm ? ' · كاش' : '');
                        if (d.length) d.text(txt);
                    } catch (e) { }
                }
            });
        } catch (e) { }
    }

    var tries = 0;
    var timer = setInterval(function () {
        tries++;
        if (window.Lampa && Lampa.Storage) {
            clearInterval(timer);
            start();
        } else if (tries > 300) {
            clearInterval(timer);
        }
    }, 100);
})();
