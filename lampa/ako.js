/*!
 * Lampa: AKO sources — أفلام و مسلسلات عربية عبر إضافة AKO (ES5)
 * Additive only: registers a source (ako), four home rows and a «شغّل» button
 * on the film page. It never touches Api.main, the player or any existing row.
 * Streams are filtered to the providers that play on Tizen 3.0 with no Referer.
 */
(function () {
    'use strict';
    if (window.__AKO_PLUGIN) return;
    window.__AKO_PLUGIN = true;

    var ID = 'ako';
    var SRC = 'ako';
    var NAME = 'مصادر AKO';
    var BASE = 'https://akotv.sweenyxq.me';
    var CACHE = 'ako_cat_';
    var TTL = 6 * 3600 * 1000;
    var PAGE = 20;

    /* providers verified full-length, headerless, Tizen-safe */
    var PROV = ['ShoofVod', 'ShoofLive', 'TXCima', 'TopCinema', 'Esheeeq', 'Esheeg', 'Krmzy', 'DimaToon'];
    /* hosts that serve HLS without a Referer */
    var HLS_HOSTS = ['cloudcdn.casa', 'brqz.online', 'artrk.online', '1vid.online', 'cdnz.quest', 'vdesk.live'];

    var ROWS = [
        { k: 'ako_ar_movies', t: 'أفلام عربية جديدة', type: 'movie', cat: 'shoofvod-movies', idx: 16 },
        { k: 'ako_ar_series', t: 'مسلسلات عربية', type: 'series', cat: 'shoofvod-series', idx: 17 },
        { k: 'ako_tr_movies', t: 'أفلام تركية مترجمة', type: 'movie', cat: 'esheeeq-movies', idx: 18 },
        { k: 'ako_tr_series', t: 'مسلسلات تركية مترجمة', type: 'series', cat: 'esheeeq-series', idx: 19 }
    ];

    var DIAG = [];
    function diag(m) {
        DIAG.push(String(m));
        if (DIAG.length > 40) DIAG.shift();
        try { if (window.console && console.log) console.log('ako: ' + m); } catch (e) { }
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

    function getJSON(url, ok, fail, ms) {
        var x = null, done = false;
        function fin(okFlag, data) {
            if (done) return;
            done = true;
            if (okFlag) { if (ok) ok(data); }
            else if (fail) fail('http');
        }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url, true); } catch (e2) { fin(false); return; }
        try { x.timeout = ms || 8000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300) {
                try { fin(true, JSON.parse(x.responseText)); } catch (e4) { fin(false); }
            } else fin(false);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e5) { fin(false); }
    }

    /* posters go through the jpg proxy: Tizen 3.0 cannot decode WebP */
    function img(url, w) {
        if (!url) return '';
        if (url.indexOf('wsrv.nl') >= 0) return url;
        return 'https://wsrv.nl/?url=' + encodeURIComponent(url) + '&w=' + (w || 300) + '&output=jpg';
    }

    function cardOf(m, type) {
        if (!m || !m.id) return null;
        return {
            id: m.id,
            title: m.name || '',
            poster: img(m.poster || m.landscapePoster, 300),
            img: img(m.poster || m.landscapePoster, 300),
            background_image: img(m.background || m.poster || m.landscapePoster, 600),
            overview: m.description || '',
            release_date: String(m.releaseInfo || m.year || ''),
            vote_average: m.imdbRating ? parseFloat(m.imdbRating) || 0 : 0,
            source: SRC,
            method: type === 'series' ? 'tv' : 'movie',
            ako: { id: m.id, type: type, name: m.name || '', poster: m.poster || '' }
        };
    }

    var CATS = {};   /* k -> {t:ms, metas:[]} */
    var I = 0;

    function catUrl(row, skip, query) {
        var q = '/' + row.type + '/' + row.cat;
        if (query) q += '/search=' + encodeURIComponent(query);
        else q += '/skip=' + (skip || 0);
        return BASE + '/catalog' + q + '.json';
    }

    function cacheKey(row, query) { return CACHE + row.k + (query ? '_s' : ''); }

    function cardsFor(row, metas) {
        var out = [], i, c;
        for (i = 0; i < (metas || []).length; i++) {
            c = cardOf(metas[i], row.type);
            if (c) out.push(c);
        }
        return out;
    }

    function loadCat(row, ok, fail) {
        var cached = CATS[row.k];
        if (cached && cached.metas && cached.metas.length) { ok(cached.metas); return; }
        var st = storeGet(cacheKey(row));
        if (st && st.metas && st.metas.length) {
            CATS[row.k] = st;
            ok(st.metas);
            if (st.t && (Date.now() - st.t) < TTL) return;
        }
        getJSON(catUrl(row, 0), function (d) {
            var metas = (d && d.metas) || [];
            if (!metas.length) { if (fail && !(st && st.metas)) fail('empty'); return; }
            CATS[row.k] = { t: Date.now(), metas: metas };
            storeSet(cacheKey(row), CATS[row.k]);
            diag(row.k + ' ' + metas.length);
            ok(metas);
        }, function (e) { if (fail && !(st && st.metas)) fail(e); }, 9000);
    }

    function lineFor(row) {
        var metas = (CATS[row.k] && CATS[row.k].metas) || (function () {
            var st = storeGet(cacheKey(row));
            if (st && st.metas) { CATS[row.k] = st; return st.metas; }
            return [];
        })();
        var cards = cardsFor(row, metas);
        if (!cards.length) return null;
        return {
            title: row.t,
            results: cards.slice(0, 15),
            url: 'ako:' + row.k,
            source: SRC,
            row_name: row.k,
            row_title: row.t,
            total_pages: cards.length >= PAGE ? 2 : 1
        };
    }

    /* ---------- source ---------- */
    function rowByKey(k) {
        for (var i = 0; i < ROWS.length; i++) if (ROWS[i].k === k) return ROWS[i];
        return null;
    }

    var sourceReady = false;
    function registerSource() {
        if (sourceReady) return true;
        if (!window.Lampa || !Lampa.Api) return false;
        if (!Lampa.Api.sources) Lampa.Api.sources = {};
        Lampa.Api.sources[SRC] = {
            full: function (params, done, fail) {
                var card = (params && params.card) || {};
                var a = card.ako;
                if (!a || !a.id) { if (fail) fail(); return; }
                var movie = {
                    id: card.id, title: card.title || a.name || '', original_title: card.title || a.name || '',
                    source: SRC, method: a.type === 'series' ? 'tv' : 'movie',
                    poster: card.poster || '', img: card.img || card.poster || '',
                    background_image: card.background_image || card.poster || '',
                    overview: card.overview || '', release_date: card.release_date || '',
                    vote_average: card.vote_average || 0,
                    production_countries: [], production_companies: [], spoken_languages: [], genres: [],
                    keywords: { keywords: [] }, credits: { cast: [], crew: [] }, videos: { results: [] },
                    images: { backdrops: [], posters: [] }, budget: 0, revenue: 0, vote_count: 0,
                    runtime: 0, tagline: '', original_language: '', popularity: 0, adult: false, ako: a
                };
                if (a.type === 'series') movie.name = card.title || a.name || '';
                done({ movie: movie });
            },
            list: function (params, done) {
                var url = String((params && params.url) || '');
                var k = url.indexOf('ako:') === 0 ? url.slice(4) : '';
                var page = parseInt((params && params.page) || 1, 10) || 1;
                var row = rowByKey(k);
                if (!row) { done({ results: [], page: page, total_pages: page }); return; }
                getJSON(catUrl(row, (page - 1) * PAGE), function (d) {
                    var cards = cardsFor(row, (d && d.metas) || []);
                    if (cards.length < PAGE) { try { params.page = 999999; } catch (e) { } }
                    done({ results: cards, page: page, total_pages: cards.length >= PAGE ? page + 1 : page });
                }, function () {
                    try { params.page = 999999; } catch (e2) { }
                    done({ results: [], page: page, total_pages: page });
                });
            },
            search: function (p, done) {
                var q = String((p && (p.query || p.q || p.search)) || '').replace(/^\s+|\s+$/g, '');
                if (!q) { done({ results: [], page: 1, total_pages: 1 }); return; }
                var left = ROWS.length, out = [];
                for (var i = 0; i < ROWS.length; i++) {
                    (function (row) {
                        getJSON(catUrl(row, 0, q), function (d) {
                            var c = cardsFor(row, (d && d.metas) || []), j;
                            for (j = 0; j < c.length; j++) out.push(c[j]);
                            if (--left === 0) done({ results: out, page: 1, total_pages: 1 });
                        }, function () {
                            if (--left === 0) done({ results: out, page: 1, total_pages: 1 });
                        }, 9000);
                    })(ROWS[i]);
                }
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
        diag('source');
        return true;
    }

    /* ---------- rows ---------- */
    var rowsReady = false;
    function registerRows() {
        if (rowsReady) return true;
        if (!window.Lampa || !Lampa.ContentRows || typeof Lampa.ContentRows.add !== 'function') return false;
        for (var i = 0; i < ROWS.length; i++) {
            (function (row) {
                Lampa.ContentRows.add({
                    name: row.k,
                    title: row.t,
                    index: row.idx,
                    screen: ['main'],
                    call: function () { return lineFor(row); }
                });
            })(ROWS[i]);
        }
        rowsReady = true;
        diag('rows');
        return true;
    }

    function allLines() {
        var out = [], i, l;
        for (i = 0; i < ROWS.length; i++) {
            try { l = lineFor(ROWS[i]); if (l && l.results && l.results.length) out.push(l); } catch (e) { }
        }
        return out;
    }

    /* keep the YouTube strip last: our lines go in front of it */
    function chainLines() {
        var prev = window.__MAYT_LINES;
        window.__MAYT_LINES = function () {
            var yt = [];
            try { if (typeof prev === 'function') yt = prev() || []; } catch (e) { yt = []; }
            return allLines().concat(yt);
        };
    }

    /* ---------- streams ---------- */
    function hostOf(u) {
        var m = String(u).match(/^[a-z]+:\/\/([^\/:]+)/i);
        return m ? m[1].toLowerCase() : '';
    }

    function usable(s) {
        var u = String((s && s.url) || '');
        if (!u) return false;
        var name = String(s.name || '');
        var keep = false, i;
        for (i = 0; i < PROV.length; i++) {
            if (name.toLowerCase().indexOf(PROV[i].toLowerCase()) >= 0) { keep = true; break; }
        }
        if (!keep) return false;
        if (/\.mp4(\?|$)/i.test(u)) return true;
        if (/\.m3u8(\?|$)/i.test(u)) {
            var h = hostOf(u);
            for (i = 0; i < HLS_HOSTS.length; i++) {
                if (h === HLS_HOSTS[i] || h.slice(-(HLS_HOSTS[i].length + 1)) === '.' + HLS_HOSTS[i]) return true;
            }
        }
        return false;
    }

    function labelOf(s) {
        var name = String(s.name || '').replace(/\[|\]/g, '').replace(/\s+/g, ' ');
        var t = String(s.title || '');
        var bits = [name];
        var q = t.match(/\b(4K|2160p|1080p|720p|480p|HD)\b/i);
        if (q) bits.push(q[1]);
        if (/مترجم|مترجمة/.test(t)) bits.push('مترجم');
        if (/مدبلج|مدبلجة|دبلجة/.test(t)) bits.push('مدبلج');
        if (/HLS/i.test(t)) bits.push('HLS');
        return bits.join(' · ').slice(0, 90);
    }

    function resolveId(movie, card) {
        var a = (movie && movie.ako) || (card && card.ako) || null;
        if (a && a.id) return { type: a.type === 'series' ? 'series' : 'movie', id: String(a.id) };
        var imdb = String((movie && (movie.imdb_id || movie.imdbid)) || '');
        if (!imdb && /^tt\d+/.test(String((movie && movie.id) || ''))) imdb = String(movie.id);
        if (imdb) return { type: movie.number_of_seasons ? 'series' : 'movie', id: imdb.split(':')[0] };
        var tid = String((movie && movie.id) || '');
        if (/^\d+$/.test(tid)) return { type: movie.number_of_seasons ? 'series' : 'movie', id: 'tmdb:' + tid };
        return null;
    }

    function playStream(item) {
        if (!item || !item.url) return;
        var payload = { title: item.title || '', url: item.url };
        try { Lampa.Player.play(payload); } catch (e) {
            try { Lampa.Player.play(item.url); } catch (e2) { diag('play fail'); }
        }
    }

    function openStreams(movie, card) {
        var target = resolveId(movie, card);
        if (!target) return;
        diag('resolve ' + target.id);
        Lampa.Noty.show('كنقلب على المصادر...');
        getJSON(BASE + '/stream/' + target.type + '/' + encodeURIComponent(target.id) + '.json', function (d) {
            var ss = (d && d.streams) || [], good = [], i, s;
            for (i = 0; i < ss.length; i++) {
                s = ss[i];
                if (usable(s)) good.push({ title: labelOf(s), url: s.url, _s: s });
            }
            if (!good.length) {
                Lampa.Noty.show('ما لقيتش مصدر خدام لهاد الفيلم');
                diag('none for ' + target.id);
                return;
            }
            var items = [], j;
            for (j = 0; j < good.length; j++) items.push({ title: good[j].title, _i: good[j] });
            Lampa.Select.show({
                title: 'المصادر (' + items.length + ')',
                items: items,
                onSelect: function (a) {
                    if (!a || !a._i) return;
                    playStream({ title: (movie && (movie.title || movie.name)) || a.title, url: a._i.url });
                },
                onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
            });
        }, function () {
            Lampa.Noty.show('ما قدرتش نوصل للمصادر');
        }, 12000);
    }

    /* ---------- full page button ---------- */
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
        var card = e.object && e.object.card;
        var target = resolveId(movie, card);
        if (!target) return;
        var body = (e.body && e.body.length) ? e.body : (e.link && e.link.html ? $(e.link.html) : null);
        if (!body) return;
        var container = body.find('.buttons--container');
        if (!container.length) return;
        container.find('.view--ako').remove();
        var btn = $('<div class="full-start__button selector view--ako"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>شغّل · AKO</span></div>');
        btn.on('hover:enter', function () { openStreams(movie, card); });
        btn.on('click', function () { openStreams(movie, card); });
        container.append(btn);
        var st = e.link && e.link.items && e.link.items[0];
        if (st && st.emit) { try { st.emit('groupButtons'); } catch (err) { } }
    }

    /* ---------- settings ---------- */
    function addParam(o) {
        try {
            Lampa.SettingsApi.addParam({
                component: ID,
                param: { name: ID + '_' + o.name, type: o.type || 'static', values: o.values || '', placeholder: o.placeholder || '', default: o.default === undefined ? '' : o.default },
                field: { name: o.title, description: o.description || '' },
                onChange: o.onChange || function () { },
                onRender: o.onRender || function () { }
            });
        } catch (e) { }
    }

    function init() {
        try {
            Lampa.SettingsApi.addComponent({ component: ID, name: NAME, icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>' });
            addParam({ name: 'info', type: 'static', title: 'المصادر', description: 'أفلام و مسلسلات من إضافة AKO: ShoofVod، ShoofLive، TXCima، TopCinema، Esheeeq، Krmzy، DimaToon. كتخدم بلا headers.' });
            addParam({
                name: 'status', type: 'static', title: 'الحالة', description: '',
                onRender: function (row) {
                    try {
                        var d = row.find('.settings-param__descr');
                        var n = 0, i;
                        for (i = 0; i < ROWS.length; i++) n += ((CATS[ROWS[i].k] && CATS[ROWS[i].k].metas) || []).length;
                        if (d.length) d.text('كتالوغ: ' + n + ' · ' + (diagText() || '').slice(-200));
                    } catch (e) { }
                }
            });
        } catch (e) { }
    }
    function diagText() { return DIAG.join(' | '); }

    /* ---------- boot ---------- */
    function boot() {
        if (!window.Lampa || !Lampa.Api) return false;
        registerSource();
        registerRows();
        installFullHook();
        return true;
    }
    if (!boot()) {
        var tries = 0;
        var t = setInterval(function () {
            tries++;
            if (boot() || tries > 300) clearInterval(t);
        }, 200);
    }
    var rt = 0;
    var rtimer = setInterval(function () {
        rt++;
        if (rowsReady || rt > 300) { clearInterval(rtimer); return; }
        try { registerRows(); } catch (e) { }
    }, 250);

    chainLines();

    /* fill the four rows in the background, one at a time */
    var warm = 0;
    function warmNext() {
        if (warm >= ROWS.length) return;
        var row = ROWS[warm++];
        loadCat(row, function () { setTimeout(warmNext, 250); }, function () { setTimeout(warmNext, 250); });
    }
    setTimeout(warmNext, 400);

    if (window.appready) init();
    else if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
        Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
    }
})();
