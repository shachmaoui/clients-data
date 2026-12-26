/*!
 * Lampa: Arabic rows — bootstrap v7 (ES5, one link)
 *
 *   • the rows bundle (core, YouTube, AKO, language, fix ≈ 166 KB) is fetched
 *     first and paints the home;
 *   • the interface bundle (menu, Arabic interface, subtitles ≈ 478 KB) is
 *     fetched behind it and evaluated after the rows are on screen;
 *   • warm start: both bundles and the row snapshot come from the device, no
 *     request at all;
 *   • subtitles only when a film page opens;
 *   • if a bundle is missing or unreadable, the individual part files are used.
 */
(function () {
    'use strict';

    var BUILD = '20261243ad';
    var BASE = 'https://shachmaoui.github.io/clients-data/lampa/';
    var ROWS_BUNDLE = 'ar_pack.js';
    var UI_BUNDLE = 'ar_pack_ui.js';
    var SNAPSHOT = 'rows.json';
    var CACHE = 'ar_b_';
    var TTL = 10 * 24 * 3600 * 1000;
    var SNAP_MAX_AGE = 21 * 24 * 3600 * 1000;

    var NOW = ['core', 'yt', 'ako', 'lang', 'fix'];
    var LATER = [['menu', 2500], ['ui', 4000]];
    var SUBS = 'subs';

    var FILES = {
        core: 'ar_daily_core.js', yt: 'ma_yt.js', ako: 'ako.js', lang: 'arabic_lang.js',
        fix: 'ar_fix.js', menu: 'cub_menu_ar.js', ui: 'arabic_ui.js', subs: 'arabic_subs.js'
    };

    var codes = {};
    var ready = {};
    var startedAt = 0;
    var snapReady = false;
    var snapDeadline = 0;
    var uiLoaded = false;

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

    function dropOld() {
        var old = ['ar_bundle_all', 'ar_bundle_rows', 'ar_pack2_core', 'ar_pack2_yt', 'ar_pack2_ako',
            'ar_pack2_lang', 'ar_pack2_fix', 'ar_pack2_menu', 'ar_pack2_ui', 'ar_pack2_subs',
            'ar_pack_core', 'ar_pack_lang', 'ar_pack_ui', 'ar_pack_menu', 'ar_pack_subs', 'ar_pack_fix', 'ar_pack_yt'];
        var i;
        for (i = 0; i < old.length; i++) {
            try { if (window.Lampa && Lampa.Storage) Lampa.Storage.set(old[i], ''); } catch (e) { }
            try { window.localStorage.removeItem(old[i]); } catch (e2) { }
        }
    }

    function splitBundle(text) {
        var parts = String(text).split(/\/\*=p:([a-z]+)=\*\//);
        var i;
        for (i = 1; i < parts.length; i += 2) {
            if (parts[i] && parts[i + 1]) codes[parts[i]] = parts[i + 1];
        }
    }

    function nowMs() {
        try { if (window.performance && performance.now) return Math.round(performance.now()); } catch (e) { }
        return Date.now();
    }

    /* ---------- start timings (invisible: storage + the plugin's own settings row) ---------- */
    var PERF = { b: BUILD, nav: 0, warm: 0, bundle: 0, core: 0, rows: 0 };

    function savePerf() {
        try { if (window.Lampa && Lampa.Storage) Lampa.Storage.set('ar_perf', JSON.stringify(PERF)); } catch (e) { }
    }

    function watchFirstRow() {
        if (PERF.rows) return;
        try {
            var obs = new MutationObserver(function () {
                try {
                    if (document.querySelectorAll('.items-line').length > 0) {
                        PERF.rows = nowMs(); savePerf(); obs.disconnect();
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
                        var d = row.find('.settings__descr, .settings-param__descr');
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

    /* 48: animations off from inside the addon, set once so he can turn them back on */
    function applyAnimationsOff() {
        try {
            if (!window.Lampa || !Lampa.Storage) return;
            if (Lampa.Storage.get('ar_anim_off', false)) return;
            Lampa.Storage.set('animation', false);
            Lampa.Storage.set('advanced_animation', false);
            Lampa.Storage.set('ar_anim_off', true);
            log('animations off');
        } catch (e) { }
    }

    /* item 34: open where he left off, set once */
    function applyResume() {
        try {
            if (!window.Lampa || !Lampa.Storage) return;
            if (Lampa.Storage.get('ar_resume', false)) return;
            Lampa.Storage.set('start_page', 'last');
            Lampa.Storage.set('ar_resume', true);
        } catch (e) { }
    }

    function applySnapshot(text) {
        snapReady = true;
        if (!text) return;
        try {
            var snap = JSON.parse(text);
            if (snap && snap.built) {
                var age = Date.now() - new Date(snap.built).getTime();
                if (age > SNAP_MAX_AGE) { log('snapshot too old'); return; }
            }
            window.__AR_SNAPSHOT = snap;
        } catch (e) { log('snapshot parse'); }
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
        if (!snapReady && Date.now() < snapDeadline) return;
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
        if (codes[SUBS]) { evalPart(SUBS); return; }
        fetchOne(SUBS);
    }

    var fetching = {};
    function fetchOne(key) {
        if (fetching[key] || codes[key]) return;
        fetching[key] = 1;
        var x = null;
        function fin(ok, text) {
            fetching[key] = 0;
            if (ok && text && text.length > 200) codes[key] = text;
            if (key === SUBS) { if (codes[SUBS]) evalPart(SUBS); return; }
            pump();
            if (key === 'menu' || key === 'ui') evalPart(key);
        }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', BASE + FILES[key] + '?v=' + BUILD, true); } catch (e2) { fin(false); return; }
        try { x.timeout = 20000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText);
            else fin(false);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    function get(url, timeout, ok, fail) {
        var x = null, done = false;
        function fin(good, text) {
            if (done) return;
            done = true;
            if (good) ok(text); else fail();
        }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url, true); } catch (e2) { fin(false); return; }
        try { x.timeout = timeout || 20000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText);
            else fin(false);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    function rowsFallback() {
        log('rows bundle fallback');
        var i;
        for (i = 0; i < NOW.length; i++) fetchOne(NOW[i]);
    }

    function loadRowsBundle() {
        var text = cachedText('rows', 5000);
        if (text && text.indexOf('/*=p:core=*/') >= 0) {
            PERF.bundle = nowMs();
            splitBundle(text);
            pump();
            laterRun();
            return true;
        }
        get(BASE + ROWS_BUNDLE + '?v=' + BUILD, 25000, function (t) {
            if (t && t.length > 5000 && t.indexOf('/*=p:core=*/') >= 0) {
                storeSet('rows', t);
                PERF.bundle = nowMs();
                splitBundle(t);
                pump();
                laterRun();
            } else rowsFallback();
        }, rowsFallback);
        return false;
    }

    function loadUiBundle() {
        var text = cachedText('ui', 5000);
        if (text && text.indexOf('/*=p:ui=*/') >= 0) {
            splitBundle(text);
            uiLoaded = true;
            return;
        }
        get(BASE + UI_BUNDLE + '?v=' + BUILD, 25000, function (t) {
            if (t && t.length > 5000 && t.indexOf('/*=p:ui=*/') >= 0) {
                storeSet('ui', t);
                splitBundle(t);
                uiLoaded = true;
            }
        }, function () { });
    }

    function loadSnapshot() {
        var text = cachedText('rowsjson', 500);
        if (text) { applySnapshot(text); return; }
        get(BASE + SNAPSHOT + '?v=' + BUILD, 12000, function (t) {
            if (t && t.length > 500 && t.indexOf('"rows"') > 0) { storeSet('rowsjson', t); applySnapshot(t); }
            else applySnapshot('');
        }, function () { applySnapshot(''); });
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

    function afterAppReady() {
        try {
            if (window.appready) { perfSettingsRow(); return; }
            if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
                Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') perfSettingsRow(); });
            }
        } catch (e) { }
    }

    function start() {
        startedAt = Date.now();
        PERF.nav = nowMs();
        applyResume();
        applyAnimationsOff();
        watchFull();

        var warm = !!cachedText('rows', 5000);
        PERF.warm = warm ? 1 : 0;
        savePerf();

        snapDeadline = Date.now() + 700;
        loadSnapshot();

        var hadRows = loadRowsBundle();
        if (hadRows) pump();
        loadUiBundle();          /* behind the rows, same round */
    }

    var tries = 0;
    var timer = setInterval(function () {
        tries++;
        if (window.Lampa && Lampa.Storage) {
            clearInterval(timer);
            dropOld();
            start();
            afterAppReady();
        } else if (tries > 300) {
            clearInterval(timer);
        }
    }, 100);
})();
