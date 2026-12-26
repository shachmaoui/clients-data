/*!
 * Lampa: يوتيوب مغربي — أفلام مغربية، مسرحيات، سكيتشات (ES5)
 * الصفوف الأولى فالرئيسية. كيقرا الكتالوغ من GitHub Pages ويتحدث كل يوم بوحدو.
 * كيخدم بلا headers (YouTube iframe player اللي ف Lampa نفسها).
 */
(function () {
    'use strict';
    if (window.__MAYT_PLUGIN) return;
    window.__MAYT_PLUGIN = true;

    var ID = 'ma_yt';
    var SRC = 'mayt';
    var NAME = 'يوتيوب مغربي';
    var BASE = 'https://shachmaoui.github.io/clients-data/lampa/';
    var CAT_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/ma_yt_catalog.json';
    var CAT_URL2 = 'https://cdn.jsdelivr.net/gh/shachmaoui/clients-data@main/lampa/ma_yt_catalog.json';
    var CACHE_KEY = ID + '_catalog_v1';
    var CACHE_TTL = 6 * 3600 * 1000;
    var HOLD_MS = 3000;
    var ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 4.8 12 4.8 12 4.8s-7 0-8.9.6A3 3 0 0 0 1 7.5 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.5 31 31 0 0 0-.5-4.5zM9.8 15.3V8.7L15.5 12z"/></svg>';

    var TITLES = { films: 'أفلام مغربية HD', plays: 'مسرحيات مغربية', sketches: 'سكيتشات مغربية' };
    var KINDS = ['films', 'plays', 'sketches'];
    function pref(k, d) {
        try {
            var v = Lampa.Storage.get(ID + '_' + k, d);
            return (v === undefined || v === null) ? d : v;
        } catch (e) { return d; }
    }
    function isOn(k) {
        var v = pref(k, true);
        return !(v === false || v === 'false' || v === 0 || v === '0');
    }
    function minViews() { return parseInt(pref('min_views', '0'), 10) || 0; }
    function hdOnly() { var v = pref('hd_only', false); return v === true || v === 'true' || v === 1 || v === '1'; }
    function kindOrder() {
        var raw = String(pref('order', 'films,plays,sketches'));
        var parts = raw.split(','), out = [], i, k, full = [];
        for (i = 0; i < parts.length; i++) {
            k = String(parts[i]).replace(/^\s+|\s+$/g, '');
            if (TITLES[k] && out.indexOf(k) < 0) out.push(k);
        }
        for (i = 0; i < KINDS.length; i++) if (out.indexOf(KINDS[i]) < 0) out.push(KINDS[i]);
        for (i = 0; i < out.length; i++) if (isOn('show_' + out[i])) full.push(out[i]);
        return full;
    }
    function filtered(kind) {
        var src = (catalog && catalog[kind]) || [], out = [], i, it, mv = minViews(), hd = hdOnly();
        for (i = 0; i < src.length; i++) {
            it = src[i];
            if (!it) continue;
            if ((it.v || 0) < mv) continue;
            if (hd && !it.hd) continue;
            out.push(it);
        }
        return out;
    }

    var BAKED = {"updated":"2026-12-26","source":"YouTube","films":[{"id":"WZfTUIJzEZg","t":"Said Naciri: NAYDA [Film Complet] فيلم سعيد الناصري : نايضة","c":"Said Naciri l سعيد الناصري","v":28608405,"s":6403,"d":2024,"hd":0},{"id":"I0ssPzP2rj4","t":"khnifist R'mad de sana akroud خنفيسة الرماد لسناء عكرود","c":"sana akroud سناء عكرود","v":19273389,"s":7820,"d":2020,"hd":1},{"id":"rdmuUm8wp_g","t":"Moroccan film Aisha Doibh HD فيلم مغربي عويشة الدويبة","c":"DiMA DRAMA MCN","v":18539527,"s":5644,"d":2017,"hd":0},{"id":"HlIHYc0Oy5A","t":"الفيلم التلفزي - العام زين","c":"2MTV","v":16893101,"s":5882,"d":2024,"hd":1},{"id":"gaJWLt7622w","t":"فيلم تلفزي راجل المرأة - HD بطولة أسامة البسطاوي وكريمة غيث","c":"2MTV","v":16381304,"s":5707,"d":2020,"hd":1}],"plays":[{"id":"cZA-LM9gu90","t":"مسرحية مدرسة طيور جهنم.. كاملة","c":"Télé Maroc","v":5285098,"s":6683,"d":2019,"hd":0},{"id":"xLdkgxZ5P5A","t":"Comedyshow Quartier Cuba - درب كارتي كوبا مسرحية كاملة","c":"Télé Maroc","v":4391163,"s":5824,"d":2018,"hd":0},{"id":"u-TucEksGc8","t":"قهوة الترسي المسرحية كاملة - Comedyshow Cafe tirssi","c":"Télé Maroc","v":4587635,"s":6956,"d":2019,"hd":0},{"id":"oXkl5-QHHYM","t":"مسرحية: ها كيفاش كيتعالجو المرضى في سبيطار سانك إيطوال","c":"Télé Maroc","v":3073919,"s":5957,"d":2019,"hd":0},{"id":"gTxMWseo0RA","t":"مسرحية المزرعة السعيدة كاملة","c":"L3alwa family - لعلوة فاميلي","v":4831578,"s":8997,"d":2019,"hd":1}],"sketches":[{"id":"49SkI8HdNUw","t":"سكيتش \"رجاء لطفين\": \"قتلت سبعة رجال\" في Big UP","c":"MEDI1 TV","v":29003896,"s":603,"d":2014,"hd":0},{"id":"3G9oH0jxmKA","t":"مهرجان مراكش للضحك: سكيتش باسو","c":"2MTV","v":26024204,"s":604,"d":2016,"hd":0},{"id":"k8Spa_dYlx4","t":"مشاكل الأزواج في قالب طريف للثنائي \"الكرام\" - مهرجان مراكش للضحك","c":"2MTV","v":15545702,"s":592,"d":2018,"hd":0},{"id":"jhG2y1Q2xns","t":"\"أحبك\" بالطريقة المغربية والجزائرية والتونسية - لطفي العبدلي","c":"MEDI1 TV","v":14813628,"s":198,"d":2014,"hd":0},{"id":"BGYQnXPDZo0","t":"الخياطي الحلقة 3: سحور مع عبد الفتاح جوادي","c":"CHACHA+","v":14312058,"s":710,"d":2015,"hd":1}]};

    var DIAG = [];
    function diag(m) {
        DIAG.push(String(m));
        if (DIAG.length > 30) DIAG.shift();
        try { if (window.console && console.log) console.log('ma_yt: ' + m); } catch (e) { }
    }
    function diagText() { return DIAG.join(' | '); }

    function valid(d) {
        return !!(d && d.films && d.plays && d.sketches && d.films.length && d.plays.length && d.sketches.length);
    }

    function storeGet(k) {
        try {
            var v = Lampa.Storage.get(k, '');
            if (typeof v === 'string' && v) { try { return JSON.parse(v); } catch (e) { return null; } }
            return v || null;
        } catch (e) { return null; }
    }
    function storeSet(k, v) {
        try { Lampa.Storage.set(k, JSON.stringify(v)); } catch (e) { }
    }

    var catalog = BAKED;
    var catReady = false;

    function startCatalog() {
        var cached = storeGet(CACHE_KEY);
        if (cached && valid(cached)) {
            catalog = cached;
            if (cached.t && (Date.now() - cached.t) < CACHE_TTL) { catReady = true; return; }
        }
        var urls = [CAT_URL, CAT_URL2, BASE + 'ma_yt_catalog.json'];
        var idx = 0;
        var done = false;
        function finish() { if (done) return; done = true; catReady = true; }
        function attempt() {
            if (idx >= urls.length) { finish(); return; }
            var u = urls[idx++];
            var x = null;
            var step = false;
            function next(ok) {
                if (step) return;
                step = true;
                if (ok) finish(); else attempt();
            }
            try { x = new XMLHttpRequest(); } catch (e) { next(false); return; }
            try { x.open('GET', u + (u.indexOf('?') >= 0 ? '&' : '?') + 'v=' + Math.floor(Date.now() / 3600000), true); } catch (e2) { next(false); return; }
            try { x.timeout = 6000; } catch (e3) { }
            x.onload = function () {
                if (x.status >= 200 && x.status < 300) {
                    try {
                        var d = JSON.parse(x.responseText);
                        if (valid(d)) { d.t = Date.now(); catalog = d; storeSet(CACHE_KEY, d); diag('catalog ok ' + (d.updated || '') + ' ' + (idx)); next(true); return; }
                        diag('catalog bad shape');
                    } catch (e4) { diag('catalog json fail'); }
                } else diag('catalog http ' + x.status);
                next(false);
            };
            x.onerror = function () { diag('catalog net fail'); next(false); };
            x.ontimeout = function () { diag('catalog timeout'); next(false); };
            try { x.send(); } catch (e5) { next(false); return; }
        }
        attempt();
        setTimeout(finish, HOLD_MS + 2500);
    }

    function fmtNum(n) {
        n = parseInt(n, 10) || 0;
        if (n >= 1000000) return (Math.round(n / 100000) / 10) + 'M';
        if (n >= 1000) return (Math.round(n / 100) / 10) + 'K';
        return String(n);
    }
    function fmtDur(s) {
        s = parseInt(s, 10) || 0;
        var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
        if (h) return h + ':' + (m < 10 ? '0' : '') + m;
        return m + ' د';
    }

    function cardOf(it, kind) {
        if (!it || !it.id) return null;
        var id = String(it.id);
        var poster = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
        var bg = it.hd ? ('https://i.ytimg.com/vi/' + id + '/hq720.jpg') : poster;
        var meta = [];
        if (it.c) meta.push(it.c);
        if (it.v) meta.push(fmtNum(it.v) + ' مشاهدة');
        if (it.s) meta.push(fmtDur(it.s));
        if (it.hd) meta.push('HD');
        return {
            id: 'yt:' + id,
            title: it.t || 'فيديو',
            poster: poster,
            img: poster,
            background_image: bg,
            overview: meta.join(' · '),
            release_date: it.d ? String(it.d) : '',
            vote_average: 0,
            source: SRC,
            method: 'movie',
            mayt: { id: id, t: it.t || '', c: it.c || '', v: it.v || 0, s: it.s || 0, d: it.d || 0, k: kind || '' }
        };
    }

    function lineFor(kind) {
        var src = filtered(kind);
        var results = [], i, c;
        for (i = 0; i < src.length; i++) {
            c = cardOf(src[i], kind);
            if (c) results.push(c);
        }
        return { title: TITLES[kind], results: results, url: 'mayt:' + kind, source: SRC, total_pages: 1 };
    }

    function ourLines() {
        var out = [], i, k, ord = kindOrder();
        for (i = 0; i < ord.length; i++) {
            k = ord[i];
            if (filtered(k).length) out.push(lineFor(k));
        }
        return out;
    }

    function prependRows(data) {
        try {
            if (!data) return data;
            var list = null;
            if (typeof data.length === 'number') list = data;
            else if (data.results && typeof data.results.length === 'number') list = data.results;
            if (!list) return data;
            var i, has = false;
            for (i = 0; i < list.length; i++) {
                var l = list[i];
                if (l && typeof l === 'object' && String(l.url || '').indexOf('mayt:') === 0) { has = true; break; }
            }
            if (has) return data;
            var add = ourLines();
            for (i = add.length - 1; i >= 0; i--) {
                try { list.splice(0, 0, add[i]); } catch (e) { }
            }
        } catch (e2) { }
        return data;
    }

    var origMain = null;
    var ourMain = null;
    function installMainWrapper() {
        var L = window.Lampa;
        if (!L || !L.Api) return false;
        var Api = L.Api;
        if (typeof Api.main !== 'function') {
            Api.main = function (params, complete) { if (complete) complete([]); };
        }
        if (ourMain && Api.main === ourMain) return true;
        origMain = Api.main;
        ourMain = function (params, complete, error) {
            var self = this;
            function callOrig() {
                var wrapped = function (data) {
                    var out = prependRows(data);
                    if (complete) complete(out);
                };
                try { return origMain.call(self, params, wrapped, error); }
                catch (e) { try { if (error) error(e); } catch (e2) { } }
            }
            if (catReady) return callOrig();
            var waited = 0;
            var iv = setInterval(function () {
                waited += 100;
                if (catReady || waited >= HOLD_MS) { clearInterval(iv); callOrig(); }
            }, 100);
        };
        ourMain.__mayt = true;
        Api.main = ourMain;
        return true;
    }

    var sourceReady = false;
    function registerSource() {
        if (sourceReady) return true;
        if (!window.Lampa || !Lampa.Api) return false;
        if (!Lampa.Api.sources) Lampa.Api.sources = {};
        if (Lampa.Api.sources[SRC]) { sourceReady = true; installFullHook(); return true; }
        Lampa.Api.sources[SRC] = {
            full: function (params, done, fail) {
                var card = (params && params.card) || {};
                var a = card.mayt || (params && params.mayt) || {};
                if (!a || !a.id) { if (fail) fail(); return; }
                var movie = {
                    id: card.id || ('yt:' + a.id),
                    title: card.title || a.t || '',
                    original_title: card.title || a.t || '',
                    name: card.name || card.title || a.t || '',
                    source: SRC,
                    method: 'movie',
                    poster: card.poster || ('https://i.ytimg.com/vi/' + a.id + '/hqdefault.jpg'),
                    img: card.img || card.poster || ('https://i.ytimg.com/vi/' + a.id + '/hqdefault.jpg'),
                    background_image: card.background_image || card.poster || ('https://i.ytimg.com/vi/' + a.id + '/hqdefault.jpg'),
                    overview: card.overview || '',
                    release_date: card.release_date || (a.d ? String(a.d) : ''),
                    vote_average: 0,
                    production_countries: [],
                    production_companies: [],
                    spoken_languages: [],
                    genres: [],
                    keywords: { keywords: [] },
                    credits: { cast: [], crew: [] },
                    videos: { results: [] },
                    images: { backdrops: [], posters: [] },
                    budget: 0,
                    revenue: 0,
                    vote_count: 0,
                    runtime: 0,
                    tagline: '',
                    original_language: '',
                    popularity: 0,
                    adult: false,
                    mayt: a
                };
                done({ movie: movie });
            },
            list: function (params, done) {
                var url = String((params && params.url) || '');
                var kind = url.indexOf('mayt:') === 0 ? url.slice(5) : '';
                var page = parseInt((params && params.page) || 1, 10) || 1;
                if (!TITLES[kind] || page > 1) { done({ results: [], page: page, total_pages: 1 }); return; }
                var line = lineFor(kind);
                done({ results: line.results, page: 1, total_pages: 1 });
            },
            search: function (p, done) {
                var q = String((p && (p.query || p.q || p.search)) || '').replace(/^\s+|\s+$/g, '').toLowerCase();
                var out = [], i, k, arr, it;
                if (q) {
                    for (k = 0; k < KINDS.length; k++) {
                        arr = (catalog && catalog[KINDS[k]]) || [];
                        for (i = 0; i < arr.length; i++) {
                            it = arr[i];
                            if ((String(it.t || '') + ' ' + String(it.c || '')).toLowerCase().indexOf(q) >= 0) {
                                var c = cardOf(it, KINDS[k]);
                                if (c) out.push(c);
                            }
                        }
                    }
                }
                done({ results: out, page: 1, total_pages: 1 });
            },
            category: function (p, done) { done({ results: [] }); },
            seasons: function (p, done) { done({}); },
            genres: function (p, done) { done([]); },
            menu: function (p, done) { done([]); },
            main: function (p, done) { done({ results: [] }); },
            company: function (p, done) { done({ results: [] }); },
            person: function (p, done) { done({ results: [] }); },
            favorite: function (p, done) { done({ results: [] }); },
            clear: function () { }
        };
        sourceReady = true;
        diag('source registered');
        installFullHook();
        return true;
    }

    var hookReady = false;
    function installFullHook() {
        if (hookReady || !window.Lampa || !Lampa.Listener || !Lampa.Listener.follow) return;
        hookReady = true;
        Lampa.Listener.follow('full', function (e) {
            try { onFull(e); } catch (err) { diag('full err ' + (err && err.message)); }
        });
    }

    function onFull(e) {
        if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;
        var movie = e.data.movie;
        var a = movie.mayt || (e.object && e.object.card && e.object.card.mayt);
        if (!a || !a.id) return;
        var body = (e.body && e.body.length) ? e.body : (e.link && e.link.html ? $(e.link.html) : null);
        if (!body) return;
        var container = body.find('.buttons--container');
        if (!container.length) return;
        container.find('.view--mayt').remove();
        var btn = $('<div class="full-start__button selector view--mayt"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>شغّل</span></div>');
        btn.on('hover:enter', function () { playItem(a); });
        btn.on('click', function () { playItem(a); });
        container.append(btn);
        var st = e.link && e.link.items && e.link.items[0];
        if (st && st.emit) { try { st.emit('groupButtons'); } catch (err) { } }
    }

    function playItem(a) {
        if (!a || !a.id) return;
        var url = 'https://www.youtube.com/watch?v=' + a.id;
        var item = {
            title: a.t || 'فيديو',
            url: url,
            poster: 'https://i.ytimg.com/vi/' + a.id + '/hqdefault.jpg'
        };
        diag('play ' + a.id);
        try { Lampa.Player.play(item); }
        catch (e) {
            try { Lampa.Player.play({ url: url, title: item.title }); }
            catch (e2) { try { Lampa.Player.play(url); } catch (e3) { } }
        }
    }

    function addParam(o) {
        Lampa.SettingsApi.addParam({
            component: ID,
            param: { name: ID + '_' + o.name, type: o.type || 'static', values: o.values || '', placeholder: o.placeholder || '', default: o.default === undefined ? '' : o.default },
            field: { name: o.title, description: o.description || '' },
            onChange: o.onChange || function () { },
            onRender: o.onRender || function () { }
        });
    }

    function init() {
        try {
            Lampa.SettingsApi.addComponent({ component: ID, name: NAME, icon: ICON });
            addParam({ name: 'info', type: 'static', title: 'المصدر', description: 'أفلام و مسرحيات و سكيتشات مغربية من يوتيوب — الصف الأول فالرئيسية. الكتالوغ كيتحدث كل يوم.' });
            addParam({ name: 'show_films', type: 'trigger', title: 'أفلام مغربية', description: 'كيبين صف الأفلام', default: true });
            addParam({ name: 'show_plays', type: 'trigger', title: 'مسرحيات مغربية', description: 'كيبين صف المسرحيات', default: true });
            addParam({ name: 'show_sketches', type: 'trigger', title: 'سكيتشات مغربية', description: 'كيبين صف السكيتشات', default: true });
            addParam({ name: 'hd_only', type: 'trigger', title: 'HD فقط', description: 'غير الفيديوهات اللي عندها HD', default: false });
            addParam({ name: 'min_views', type: 'select', title: 'أقل عدد مشاهدات', description: 'كيفلتر العناصر حسب المشاهدات', values: { '0': 'كل المشاهدات', '500000': '+500 ألف', '1000000': '+مليون', '2000000': '+2 مليون', '5000000': '+5 مليون' }, default: '0' });
            addParam({ name: 'order', type: 'select', title: 'ترتيب الأقسام', description: 'أي صف يجي أول', values: { 'films,plays,sketches': 'أفلام ← مسرحيات ← سكيتشات', 'plays,films,sketches': 'مسرحيات ← أفلام ← سكيتشات', 'sketches,plays,films': 'سكيتشات ← مسرحيات ← أفلام' }, default: 'films,plays,sketches' });
            addParam({
                name: 'status', type: 'static', title: 'الحالة', description: '',
                onRender: function (row) {
                    try {
                        var d = row.find('.settings-param__descr');
                        var n = catalog ? (catalog.films.length + '/' + catalog.plays.length + '/' + catalog.sketches.length) : '0';
                        if (d.length) d.text('الكتالوغ: ' + n + ' · ' + (catalog && catalog.updated ? catalog.updated : '') + ' · ' + diagText().slice(-160));
                    } catch (e) { }
                }
            });
            addParam({
                name: 'refresh', type: 'static', title: 'تحديث دابا', description: 'كيمسح الكاش ويجيب الكتالوغ الجديد',
                onRender: function (row) {
                    row.on('hover:enter', function () {
                        try { Lampa.Storage.set(CACHE_KEY, ''); } catch (e) { }
                        Lampa.Noty.show('تم المسح. سد Lampa وحلها من جديد.');
                    });
                }
            });
        } catch (e) { diag('settings err'); }
    }

    startCatalog();

    function boot() {
        if (!window.Lampa || !Lampa.Api) return false;
        registerSource();
        installMainWrapper();
        return true;
    }
    if (!boot()) {
        var tries = 0;
        var timer = setInterval(function () {
            tries++;
            if (boot() || tries > 300) clearInterval(timer);
        }, 200);
    }

    var pw = 0;
    var pwTimer = setInterval(function () {
        pw++;
        if (pw > 300) { clearInterval(pwTimer); return; }
        try {
            if (window.Lampa && Lampa.Api && ourMain && Lampa.Api.main !== ourMain) installMainWrapper();
        } catch (e) { }
    }, 1000);

    if (window.appready) init();
    else if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
        Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
    }
})();
