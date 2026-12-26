/*!
 * Lampa: يوتيوب مغربي — أفلام مغربية، مسرحيات، سكيتشات (ES5)
 * صفوف عادية فLampa (ContentRows + مصدر mayt). ما كيمسّش Api.main وما كيستناش.
 * الكتالوغ كيتقرا من GitHub Pages ويتحدث كل يوم بوحدو.
 * كيخدم بلا headers (YouTube player المدمج ف Lampa).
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
    var ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 4.8 12 4.8 12 4.8s-7 0-8.9.6A3 3 0 0 0 1 7.5 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.5 31 31 0 0 0-.5-4.5zM9.8 15.3V8.7L15.5 12z"/></svg>';

    var CATS = [
        { k: 'ma', t: 'يوتيوب مغربي', test: function (it) { return it._kind === 'films' || it._kind === 'plays' || it._kind === 'sketches'; } },
        { k: 'ramadan', t: 'مسلسلات رمضان مغربية', test: function (it) { return it._kind === 'ramadan'; } },
        { k: 'oldtheatre', t: 'مسرحيات و سكيتشات قديمة نادرة', test: function (it) { return it._kind === 'oldtheatre'; } }
    ];
    var TITLES = {}, KINDS = [], i0;
    for (i0 = 0; i0 < CATS.length; i0++) { TITLES[CATS[i0].k] = CATS[i0].t; KINDS.push(CATS[i0].k); }

    function allItems() {
        var out = [], k, arr, i, it;
        for (k in catalog) {
            if (!Object.prototype.hasOwnProperty.call(catalog, k)) continue;
            arr = catalog[k];
            if (!arr || typeof arr.length !== 'number') continue;
            for (i = 0; i < arr.length; i++) {
                it = arr[i];
                if (!it || !it.id) continue;
                it._kind = k;
                out.push(it);
            }
        }
        return out;
    }
    function catOf(k) {
        for (var i = 0; i < CATS.length; i++) if (CATS[i].k === k) return CATS[i];
        return null;
    }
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
        var raw = String(pref('order', 'ma,ramadan,oldtheatre'));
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
        var cat = catOf(kind), src = allItems(), out = [], i, it, mv = minViews(), hd = hdOnly();
        if (!cat) return out;
        for (i = 0; i < src.length; i++) {
            it = src[i];
            if (!it) continue;
            if ((it.v || 0) < mv) continue;
            if (hd && !it.hd) continue;
            try { if (!cat.test(it)) continue; } catch (e) { continue; }
            out.push(it);
        }
        return out;
    }

    var BAKED = {"updated":"2026-12-26","source":"YouTube","films":[{"id":"WZfTUIJzEZg","t":"Said Naciri: NAYDA [Film Complet] فيلم سعيد الناصري : نايضة","c":"Said Naciri l سعيد الناصري","v":28608405,"s":6403,"d":2024,"hd":0},{"id":"I0ssPzP2rj4","t":"khnifist R'mad de sana akroud خنفيسة الرماد لسناء عكرود","c":"sana akroud سناء عكرود","v":19273389,"s":7820,"d":2020,"hd":1},{"id":"rdmuUm8wp_g","t":"Moroccan film Aisha Doibh HD فيلم مغربي عويشة الدويبة","c":"DiMA DRAMA MCN","v":18539527,"s":5644,"d":2017,"hd":0},{"id":"HlIHYc0Oy5A","t":"الفيلم التلفزي - العام زين","c":"2MTV","v":16893101,"s":5882,"d":2024,"hd":1},{"id":"gaJWLt7622w","t":"فيلم تلفزي راجل المرأة - HD بطولة أسامة البسطاوي وكريمة غيث","c":"2MTV","v":16381304,"s":5707,"d":2020,"hd":1},{"id":"cEnPfILH0Ek","t":"film L'orange amère HD فيلم الدراما المغربي (البرتقالة المرة)","c":"DiMA DRAMA MCN","v":14041355,"s":5301,"d":2018,"hd":0}],"plays":[{"id":"cZA-LM9gu90","t":"مسرحية مدرسة طيور جهنم.. كاملة","c":"Télé Maroc","v":5285098,"s":6683,"d":2019,"hd":0},{"id":"xLdkgxZ5P5A","t":"Comedyshow Quartier Cuba - درب كارتي كوبا مسرحية كاملة","c":"Télé Maroc","v":4391963,"s":5824,"d":2018,"hd":0},{"id":"u-TucEksGc8","t":"قهوة الترسي المسرحية كاملة - Comedyshow Cafe tirssi","c":"Télé Maroc","v":4587635,"s":6956,"d":2019,"hd":0},{"id":"oXkl5-QHHYM","t":"مسرحية: ها كيفاش كيتعالجو المرضى في سبيطار سانك إيطوال","c":"Télé Maroc","v":3073919,"s":5957,"d":2019,"hd":0},{"id":"gTxMWseo0RA","t":"مسرحية المزرعة السعيدة كاملة","c":"L3alwa family - لعلوة فاميلي","v":4831578,"s":8997,"d":2019,"hd":1},{"id":"7C1fW2IHxS4","t":"الكوميدي شو | مسرحية السيلون كاملة (منعت من البث)","c":"RA Production","v":4838754,"s":5302,"d":2018,"hd":0}],"sketches":[{"id":"49SkI8HdNUw","t":"سكيتش \"رجاء لطفين\": \"قتلت سبعة رجال\" في Big UP","c":"MEDI1 TV","v":29003896,"s":603,"d":2014,"hd":0},{"id":"3G9oH0jxmKA","t":"مهرجان مراكش للضحك: سكيتش باسو","c":"2MTV","v":26024204,"s":604,"d":2016,"hd":0},{"id":"k8Spa_dYlx4","t":"مشاكل الأزواج في قالب طريف للثنائي \"الكرام\" - مهرجان مراكش للضحك","c":"2MTV","v":15545702,"s":592,"d":2018,"hd":0},{"id":"jhG2y1Q2xns","t":"\"أحبك\" بالطريقة المغربية والجزائرية والتونسية - لطفي العبدلي","c":"MEDI1 TV","v":14813628,"s":198,"d":2014,"hd":0},{"id":"BGYQnXPDZo0","t":"الخياطي الحلقة 3: سحور مع عبد الفتاح جوادي","c":"CHACHA+","v":14312058,"s":710,"d":2015,"hd":1},{"id":"vMqdgCdci-8","t":"#BB | الموسم 3 الحلقة 1 - صلاح وفاتي","c":"Taliss | طاليس","v":12971407,"s":696,"d":2021,"hd":1}],"ramadan":[{"id":"grad8pcJLtM","t":"برامج رمضان - الدم المشروك - الحلقة 1","c":"2MTV","v":8292502,"s":1796,"d":0,"hd":0},{"id":"6DCifc_DwO4","t":"برامج رمضان : حكايات شامة - الحلقة 1","c":"2MTV","v":2214486,"s":1788,"d":0,"hd":0},{"id":"Eu4f4DQyFUc","t":"برامج رمضان : 2 وجوه - الحلقة 01","c":"2MTV","v":6540912,"s":1825,"d":0,"hd":0},{"id":"cHeoyn6J8D4","t":"برامج رمضان - الشرقي والغربي - الحلقة 1","c":"2MTV","v":3002160,"s":1802,"d":0,"hd":0},{"id":"XOSf_-zWQ9Q","t":"برامج رمضان : جيب داركم - الحلقة 01","c":"2MTV","v":3050014,"s":1698,"d":0,"hd":0},{"id":"ftSO3U6TFXc","t":"برامج رمضان : بنات لحديد - الحلقة 01","c":"2MTV","v":2793987,"s":2634,"d":0,"hd":0}],"oldtheatre":[{"id":"yLl4TY2wpto","t":"#محمد_الجم#مسرحية البيضة فالطاس","c":"مزج و تلاقح","v":164604,"s":6361,"d":0,"hd":0},{"id":"8Yco6kKp05s","t":"Hada Anta مسرحية   هذا أنت   محمد الجم","c":"Ramdom man","v":1152429,"s":12125,"d":0,"hd":0},{"id":"PIRSVfGVBUY","t":"المسرحية المغربية الرائعة  حب وتبن كاملة  مسرح الحي","c":"SOMOS MARROQUIES حنا المغاربة ","v":33260,"s":7749,"d":0,"hd":0},{"id":"zs_vLk77lu0","t":"مسرحية برق ما تقشع","c":"Ramdom man","v":153637,"s":10879,"d":0,"hd":0},{"id":"rMWX68FkUoo","t":"المسرحية المغربية العقل والسبورة كاملة","c":"abdelali el karkouri","v":84091,"s":12071,"d":0,"hd":0},{"id":"gVEs03ots04","t":"حسي مسي - مسرحية مغربية","c":"Youness El ouardi","v":336144,"s":12702,"d":0,"hd":0}]};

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
    function startCatalog() {
        var cached = storeGet(CACHE_KEY);
        if (cached && valid(cached)) {
            catalog = cached;
            if (cached.t && (Date.now() - cached.t) < CACHE_TTL) return;
        }
        var urls = [CAT_URL, CAT_URL2, BASE + 'ma_yt_catalog.json'];
        var idx = 0;
        function attempt() {
            if (idx >= urls.length) return;
            var u = urls[idx++];
            var x = null;
            var step = false;
            function next(ok) {
                if (step) return;
                step = true;
                if (!ok) attempt();
            }
            try { x = new XMLHttpRequest(); } catch (e) { next(false); return; }
            try { x.open('GET', u + (u.indexOf('?') >= 0 ? '&' : '?') + 'v=' + Math.floor(Date.now() / 3600000), true); } catch (e2) { next(false); return; }
            try { x.timeout = 6000; } catch (e3) { }
            x.onload = function () {
                if (x.status >= 200 && x.status < 300) {
                    try {
                        var d = JSON.parse(x.responseText);
                        if (valid(d)) { d.t = Date.now(); catalog = d; storeSet(CACHE_KEY, d); diag('catalog ok ' + (d.updated || '') + ' ' + idx); try { registerRows(); } catch (e0) { } next(true); return; }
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

    /* one image domain: YouTube thumbnails go through the same jpg proxy as the rest */
    function ytImg(id, w) {
        return 'https://wsrv.nl/?url=' + encodeURIComponent('https://i.ytimg.com/vi/' + id + '/mqdefault.jpg')
            + '&w=' + (w || 220) + '&output=jpg&q=80';
    }

    /* main's call: the app carries no Latin. YouTube titles arrive mixed - "Said Naciri: NAYDA [Film
       Complet] فيلم سعيد الناصري" - so keep the Arabic and drop the rest. If nothing usable in Arabic
       is left, use the channel name; if that is Latin too, the card is dropped rather than shown. */
    function arabicOnly(s) {
        var t = String(s || '');
        t = t.replace(/[A-Za-z][A-Za-z0-9'\u2019._\-&\/\[\]()]*/g, ' ');
        t = t.replace(/[|\u2022\u00b7:\u060c,;\u061b\-\u2013\u2014_\/\\\[\]\(\)\.]+/g, ' ');
        t = t.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
        return t;
    }
    function arabicCount(s) {
        var m = String(s || '').match(/[\u0600-\u06FF]/g);
        return m ? m.length : 0;
    }
    function cleanTitle(t, channel) {
        var a = arabicOnly(t);
        if (arabicCount(a) >= 2) return a;
        var c = arabicOnly(channel);
        if (arabicCount(c) >= 2) return c;
        return '';
    }

    function cardOf(it, kind) {
        if (!it || !it.id) return null;
        var id = String(it.id);
        var poster = ytImg(id, 220);
        var bg = it.hd ? ('https://wsrv.nl/?url=' + encodeURIComponent('https://i.ytimg.com/vi/' + id + '/hq720.jpg') + '&w=600&output=jpg&q=80') : poster;
        var shown = cleanTitle(it.t, it.c);
        if (!shown) return null;
        var meta = [];
        if (it.c && !/[A-Za-z]/.test(it.c)) meta.push(it.c);
        if (it.v) meta.push(fmtNum(it.v) + ' مشاهدة');
        if (it.s) meta.push(fmtDur(it.s));
        if (it.hd) meta.push('HD');
        return {
            id: 'yt:' + id,
            title: shown,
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
        return { title: TITLES[kind], results: results.slice(0, 15), url: 'mayt:' + kind, source: SRC, total_pages: results.length > 15 ? 2 : 1 };
    }

    /* cards for the two thin rows in the core (مسرحيات مغربية / أفلام عربية). The core appends these
       to the archive cards it already has, and only when the single probe above says YouTube answers. */
    if (typeof window.__MAYT_FOR !== 'function') {
        window.__MAYT_FOR = function (which) {
            var out = [], items = [], i, c;
            /* main's call: no probe gate. The archive cards stay, the YouTube cards join them, and if a
               card cannot play on his screen he sees it and tells us instead of us hiding it on a guess. */
            try { items = allItems() || []; } catch (e) { return out; }
            for (i = 0; i < items.length; i++) {
                if (String(items[i]._kind || '') !== String(which)) continue;
                try { c = cardOf(items[i], 'ma'); } catch (e2) { c = null; }
                if (c && c.id) out.push(c);
                if (out.length >= 15) break;
            }
            return out;
        };
    }

    var rowsDone = false, regKinds = {};
    function registerRows() {
        /* main's call (26 Dec 18:20): the rows are visible unconditionally. He was watching them play
           on his TV while a probe run from our datacenter IP said they could not. A row that fails
           fails on his screen where he can tell us, instead of being hidden on our guess. */
        if (rowsDone) return true;
        if (!window.Lampa || !Lampa.ContentRows || typeof Lampa.ContentRows.add !== 'function') return false;
        var ord = kindOrder(), i, kind, idx = 0.4;   /* top of the home, in order */
        for (i = 0; i < ord.length; i++) {
            kind = ord[i];
            if (!filtered(kind).length) continue;
            if (regKinds[kind]) continue;
            regKinds[kind] = true;
            (function (k, n) {
                Lampa.ContentRows.add({
                    name: 'mayt_' + k,
                    title: TITLES[k],
                    index: n,
                    screen: ['main'],
                    call: function () {
                        if (!isOn('show_' + k)) return [];
                        var line = lineFor(k);
                        if (!line || !line.results || !line.results.length) return [];
                        line.row_name = 'mayt_' + k;
                        line.row_title = TITLES[k];
                        return line;
                    }
                });
            })(kind, idx);
            idx = Math.round((idx + 0.05) * 100) / 100;
        }
        var allReg = true, j0;
        for (j0 = 0; j0 < ord.length; j0++) if (!regKinds[ord[j0]]) allReg = false;
        rowsDone = allReg;
        try {
            window.__MAYT_LINE = function (k) {
                try {
                    var l = lineFor(k);
                    return (l && l.results && l.results.length) ? l : null;
                } catch (e) { return null; }
            };
            window.__MAYT_LINES = function () {
                var out = [], i, k, line;
                for (i = 0; i < KINDS.length; i++) {
                    k = KINDS[i];
                    try {
                        line = lineFor(k);
                        if (line && line.results && line.results.length) out.push(line);
                    } catch (e) { }
                }
                return out;
            };
        } catch (e2) { }
        rowsDone = true;
        diag('rows registered ' + idx);
        return true;
    }

    /* ---------- runtime probe ---------- */
    var probeTried = false;
    function probeYt() {
        if (probeTried) return;
        var items = [];
        try { items = allItems() || []; } catch (e) { items = []; }
        var i, id = '';
        for (i = 0; i < items.length; i++) {
            var v = String((items[i] && (items[i].id || items[i]._id)) || '');
            if (/^[A-Za-z0-9_-]{11}$/.test(v)) { id = v; break; }
        }
        if (!id) { window.__MAYT_OK = false; diag('yt probe: no id'); return; }
        probeTried = true;
        diag('yt probe start ' + id);
        ytHls(id, function (err, hls) {
            if (!err && hls) {
                window.__MAYT_OK = true;
                diag('yt probe ok ' + id);
                try { registerRows(); } catch (e2) { }
            } else {
                window.__MAYT_OK = false;
                diag('yt probe hidden: ' + (err || 'no hls'));
            }
        });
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
                    source: SRC,
                    method: 'movie',
                    poster: card.poster || (ytImg(a.id, 220)),
                    img: card.img || card.poster || (ytImg(a.id, 220)),
                    background_image: card.background_image || card.poster || (ytImg(a.id, 220)),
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
                if (!TITLES[kind]) { done({ results: [], page: page, total_pages: 1 }); return; }
                if (page > 1) { try { params.page = 999999; } catch (e) { } done({ results: [], page: page, total_pages: page }); return; }
                var line = lineFor(kind);
                done({ results: line.results, page: 1, total_pages: line.results.length > 15 ? 2 : 1 });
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
            category: function (p, done) {
                try {
                    var k = String((p && p.url) || '').replace(/^mayt:/, '');
                    var ln = lineFor(k);
                    if (ln && ln.results && ln.results.length) { done(ln); return; }
                } catch (e5) { }
                done({ results: [] });
            },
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

        /* ===== YouTube playback: InnerTube VISIONOS -> HLS -> Lampa.Player (AVPlay) =====
           ما محتاجش حساب ولا key. youtube.com ما كيرضاش XHR من أصل آخر (CORS)،
           لهذا الطلب كيدوز من iframe مخبي sandbox="allow-scripts" (Origin: null). */
        var YT_PLAYER_URL = 'https://www.youtube.com/youtubei/v1/player?prettyPrint=false';
        var YT_CTX = { client: { clientName: 'VISIONOS', clientVersion: '1.02', deviceMake: 'Apple', deviceModel: 'RealityDevice17,1',
            userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 15_7_3) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15',
            osName: 'visionOS', osVersion: '26.5.23O471', hl: 'en', gl: 'US' } };

        var ytFrame = null, ytFrameReady = false, ytHooked = false, ytSeq = 0, ytPending = {};

        function ytBridgeInit() {
            if (ytFrame) return ytFrame;
            var s = 'parent.postMessage({__mayt:1,ready:1},"*");' +
                'onmessage=function(e){var d=e.data;if(!d||d.__mayt!==1||!d.req)return;' +
                'var u=' + JSON.stringify(YT_PLAYER_URL) + ',b=JSON.stringify(d.req);' +
                'function ok(n,t){parent.postMessage({__mayt:1,id:d.id,status:n,text:t},"*")}' +
                'function no(x){parent.postMessage({__mayt:1,id:d.id,error:String(x)},"*")}' +
                'try{if(window.fetch){fetch(u,{method:"POST",body:b}).then(function(r){return r.text().then(function(t){ok(r.status,t)})}).catch(no)}' +
                'else{var x=new XMLHttpRequest();x.open("POST",u,true);x.onload=function(){ok(x.status,x.responseText)};x.onerror=function(){no("xhr")};x.send(b)}}' +
                'catch(err){no(err)}};';
            var html = '<!doctype html><html><body><script>' + s + '<\/script></body></html>';
            var f = document.createElement('iframe');
            f.setAttribute('sandbox', 'allow-scripts');
            f.setAttribute('aria-hidden', 'true');
            f.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;border:0;opacity:0;pointer-events:none';
            if ('srcdoc' in f) f.srcdoc = html;
            else f.src = 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
            (document.body || document.documentElement).appendChild(f);
            ytFrame = f;
            if (!ytHooked) {
                ytHooked = true;
                window.addEventListener('message', function (e) {
                    var d = e.data;
                    if (!d || d.__mayt !== 1) return;
                    /* ours: only our own bridge frame may answer. A sandboxed frame has an opaque
                       origin, so e.origin is "null" and cannot be checked; e.source can be compared.
                       If an engine reports no source at all, the reply still has to pass the strict
                       payload check in ytHls before it can reach the player. */
                    var own = null;
                    try { own = ytFrame && ytFrame.contentWindow; } catch (e0) { own = null; }
                    var fromOurs = !!(own && e.source === own);
                    if (!fromOurs && e.source !== null && typeof e.source !== 'undefined') {
                        diag('yt msg dropped: not our frame');
                        return;
                    }
                    if (d.ready) { if (fromOurs) ytFrameReady = true; return; }
                    if (d.id && ytPending[d.id]) { var fn = ytPending[d.id]; delete ytPending[d.id]; fn(d); }
                });
            }
            return f;
        }

        function ytBridgePost(req, cb) {
            var f = ytBridgeInit();
            var id = 'm' + (++ytSeq), done = false, tries = 0;
            function finish(d) { if (done) return; done = true; delete ytPending[id]; cb(d); }
            ytPending[id] = finish;
            function send() {
                if (done) return;
                if (!ytFrameReady && tries < 40) { tries++; setTimeout(send, 100); return; }
                try { f.contentWindow.postMessage({ __mayt: 1, id: id, req: req }, '*'); }
                catch (e) { finish({ error: String(e) }); }
            }
            send();
            setTimeout(function () { if (ytPending[id]) finish({ error: 'timeout' }); }, 15000);
        }

        function ytHls(id, cb) {
            var key = 'ma_yt_hls_' + id, cached = null;
            try { cached = JSON.parse(Lampa.Storage.get(key, '') || 'null'); } catch (e) { cached = null; }
            if (cached && cached.u && cached.t && (Date.now() - cached.t) < 4 * 3600 * 1000) { cb(null, cached.u); return; }
            var req = { context: YT_CTX, videoId: id, contentCheckOk: true, racyCheckOk: true };
            ytBridgePost(req, function (r) {
                if (!r || r.error || !r.text) { cb((r && r.error) || 'error'); return; }
                var j = null;
                try { j = JSON.parse(r.text); } catch (e2) { cb('bad json'); return; }
                var st = j.playabilityStatus || {};
                if (st.status !== 'OK') { cb(st.reason || st.status || 'unavailable'); return; }
                var hls = j.streamingData && j.streamingData.hlsManifestUrl;
                /* ours: the URL the TV will fetch must be an https manifest on googlevideo, nothing else */
                if (typeof hls !== 'string' || !/^https:\/\/[a-z0-9.-]*googlevideo\.com\//i.test(hls)) {
                    diag('yt refused url ' + String(hls).slice(0, 60));
                    cb('bad manifest url');
                    return;
                }
                try { Lampa.Storage.set(key, JSON.stringify({ u: hls, t: Date.now() })); } catch (e3) { }
                cb(null, hls);
            });
        }

        /* --- player guard (ours, not part of his patch): the HLS manifest needs Tizen's AVPlay.
       Set the player for this play only and put his setting back when the player closes. --- */
    var ytPrevPlayer = null, ytGuardOn = false;
    function ytPlayerGuard() {
        if (ytGuardOn) return;
        try {
            ytPrevPlayer = Lampa.Storage.get('player', '');
            if (String(ytPrevPlayer) !== 'tizen') { Lampa.Storage.set('player', 'tizen'); diag('player -> tizen (was ' + ytPrevPlayer + ')'); }
            ytGuardOn = true;
            if (Lampa.Listener && Lampa.Listener.follow) {
                Lampa.Listener.follow('player', function (e) {
                    if (!e || !ytGuardOn) return;
                    if (e.type === 'stop' || e.type === 'destroy' || e.type === 'error') {
                        try { if (ytPrevPlayer !== null && ytPrevPlayer !== '') Lampa.Storage.set('player', ytPrevPlayer); } catch (e2) { }
                        ytGuardOn = false;
                        diag('player restored to ' + ytPrevPlayer);
                    }
                });
            }
        } catch (e) { }
    }

    function playItem(a) {
            if (!a || !a.id) return;
            try { Lampa.Noty.show('جاري التشغيل...'); } catch (e0) { }
            ytHls(a.id, function (err, hls) {
                if (err || !hls) {
                    diag('yt fail ' + (err || ''));
                    try { Lampa.Noty.show('ما قدرش يشغل الفيديو: ' + (err || '')); } catch (e1) { }
                    return;
                }
                diag('play hls ' + a.id);
                ytPlayerGuard();
            var item = { title: a.t || 'فيديو', url: hls, poster: 'https://i.ytimg.com/vi/' + a.id + '/hqdefault.jpg' };
                try { Lampa.Player.play(item); }
                catch (e2) { try { Lampa.Player.play({ url: hls, title: item.title }); } catch (e3) { } }
            });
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
        /* the core owns the three rows, so it asks ma_yt for their cards through this hook.
           Without it the rows would paint from rows.json but never refresh from the catalogue. */
        try {
            if (typeof window.__MAYT_LINE !== 'function') {
                window.__MAYT_LINE = function (k) { try { return lineFor(k); } catch (e) { return null; } };
            }
            if (typeof window.__MAYT_LINES !== 'function') {
                window.__MAYT_LINES = function () {
                    var out = [], ord = kindOrder(), i;
                    for (i = 0; i < ord.length; i++) { try { var l = lineFor(ord[i]); if (l && l.results && l.results.length) out.push(l); } catch (e) { } }
                    return out;
                };
            }
        } catch (e) { }
        if (!window.Lampa || !Lampa.Api) return false;
        registerSource();
        try { probeYt(); } catch (e0) { }
        return true;
    }
    if (!boot()) {
        var tries = 0;
        var timer = setInterval(function () {
            tries++;
            if (boot() || tries > 300) clearInterval(timer);
        }, 200);
    }
    var rowsTries = 0;
    var rowsTimer = setInterval(function () {
        rowsTries++;
        if (rowsDone || rowsTries > 300) { clearInterval(rowsTimer); return; }
        try { registerRows(); } catch (e) { }
    }, 250);

    if (window.appready) init();
    else if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
        Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
    }
})();
