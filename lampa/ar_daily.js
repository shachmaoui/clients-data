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

    var BUILD = '20261299d';
    var BASE = 'https://shachmaoui.github.io/clients-data/lampa/';
    var ROWS_BUNDLE = 'ar_pack.js';
    var UI_BUNDLE = 'ar_pack_ui.js';
    var SNAPSHOT = 'rows.json';
    var CACHE = 'ar_b_';
    var TTL = 10 * 24 * 3600 * 1000;
    var SNAP_MAX_AGE = 21 * 24 * 3600 * 1000;
    var CACHE_MAX_AGE = 60 * 24 * 3600 * 1000;
    var FALLBACK_AFTER = 1400;

    var NOW = ['core', 'yt', 'ako', 'lang', 'fix'];
    var LATER = [['ext', 0], ['saidtv', 0], ['menu', 2500], ['ui', 4000]];
    var SUBS = 'subs';

    var FILES = {
        core: 'ar_daily_core.js', yt: 'ma_yt.js', ako: 'ako.js', lang: 'arabic_lang.js',
        fix: 'ar_fix.js', menu: 'cub_menu_ar.js', ui: 'arabic_ui.js', subs: 'arabic_subs.js',
        ext: 'ext_catalog.js',
        saidtv: 'saidtv_runtime.js'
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

    /* the last known-good copy, whatever build it came from. A slightly old home is always better than
       a bare Lampa, so an update that cannot be fetched must never take the previous one away. */
    function cachedAny(key, min) {
        var v = storeGet(key);
        if (!v) return null;
        if (typeof v.t !== 'string' || v.t.length <= (min || 200)) return null;
        if (v.d && (Date.now() - v.d) > CACHE_MAX_AGE) return null;
        return { text: v.t, build: v.b || '', at: v.d || 0 };
    }

    /* cache-then-swap: the new bundle only replaces the old one after it has arrived in full */
    function promote(key, text) {
        var prev = storeGet(key);
        try {
            if (prev && typeof prev.t === 'string' && prev.t.length > 200 && prev.b !== BUILD) {
                storeSetRaw(key + '_prev', prev.b || '', prev.d || Date.now(), prev.t);
            }
        } catch (e) { }
        storeSet(key, text);
    }

    function storeSetRaw(key, build, when, text) {
        var payload = JSON.stringify({ b: build, d: when, t: text });
        try {
            if (window.Lampa && Lampa.Storage) { Lampa.Storage.set(CACHE + key, payload); return; }
        } catch (e) { }
        try { window.localStorage.setItem(CACHE + key, payload); } catch (e2) { }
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
            if (key === 'menu' || key === 'ui' || key === 'saidtv' || key === 'ext') evalPart(key);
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

    function useBundle(text, why) {
        PERF.bundle = nowMs();
        splitBundle(text);
        pump();
        laterRun();
        log('rows from ' + why);
    }

    /* the last bundle that worked on this device, whatever build it is */
    function lastGood() {
        var cur = cachedAny('rows', 5000);
        if (cur && cur.text.indexOf('/*=p:core=*/') >= 0) return cur;
        var prev = cachedAny('rows_prev', 5000);
        if (prev && prev.text.indexOf('/*=p:core=*/') >= 0) return prev;
        return null;
    }

    function loadRowsBundle() {
        var text = cachedText('rows', 5000);
        if (text && text.indexOf('/*=p:core=*/') >= 0) {
            useBundle(text, 'cache');
            return true;
        }
        var painted = false, landed = false;
        function paintOld() {
            if (painted || landed) return;
            var g = lastGood();
            if (!g) return;
            painted = true;
            useBundle(g.text, 'fallback ' + (g.build || '?'));
        }
        var t0 = Date.now();
        setTimeout(paintOld, FALLBACK_AFTER);
        get(BASE + ROWS_BUNDLE + '?v=' + BUILD, 25000, function (t) {
            if (!t || t.length <= 5000 || t.indexOf('/*=p:core=*/') < 0) { if (!painted) rowsFallback(); else log('new bundle bad, kept the old home'); return; }
            landed = true;
            try { promote('rows', t); } catch (e) { }
            if (painted) { log('new bundle stored, applies next start'); return; }
            useBundle(t, 'network ' + (Date.now() - t0) + 'ms');
        }, function () {
            if (painted) { log('fetch failed, kept the old home'); return; }
            var g = lastGood();
            if (g) { painted = true; useBundle(g.text, 'fallback after fail ' + (g.build || '?')); return; }
            rowsFallback();
        });
        return false;
    }

    function loadUiBundle() {
        var text = cachedText('ui', 5000);
        if (text && text.indexOf('/*=p:ui=*/') >= 0) {
            splitBundle(text);
            uiLoaded = true;
            return;
        }
        function old() {
            var g = cachedAny('ui', 5000) || cachedAny('ui_prev', 5000);
            if (g && g.text.indexOf('/*=p:ui=*/') >= 0 && !uiLoaded) {
                splitBundle(g.text);
                uiLoaded = true;
                log('interface from fallback ' + (g.build || '?'));
            }
        }
        var landed = false;
        setTimeout(function () { if (!landed) old(); }, FALLBACK_AFTER);
        get(BASE + UI_BUNDLE + '?v=' + BUILD, 25000, function (t) {
            if (t && t.length > 5000 && t.indexOf('/*=p:ui=*/') >= 0) {
                landed = true;
                try { promote('ui', t); } catch (e) { }
                if (uiLoaded) return;
                splitBundle(t);
                uiLoaded = true;
            } else if (!uiLoaded) old();
        }, function () { if (!uiLoaded) old(); });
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

        try { fetchOne('saidtv'); } catch (e0) { }
        try { if (!codes.ext) fetchOne('ext'); } catch (e1) { }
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
