/*!
 * Lampa: أفلام و مسلسلات عربية يومية — public Arabic catalog addon
 * v1.2.0 — ES5 only, two hosts, visible diagnostics for old TVs
 */
(function () {
    'use strict';

    var ID = 'ar_daily';
    var NAME = 'أفلام عربية يومية';
    var SRC = 'ardaily';
    var HOSTS = [
        'https://arabic-nuvio-addon.arabic-nuvio.workers.dev',
        'https://raw.githubusercontent.com/SafaaSalam/Arabic-Nuvio/data/addon'
    ];
    var ROW_LIMIT = 30;
    var PAGE = 50;
    var ROW_PAGES = 1;
    var CHANNEL_ROW_LIMIT = 80;
    var LIST_PAGES = 40;
    var listSeen = {};
    var rowTotal = {};
    var IMG_BLOCKED = /akwam|dl365/i;
    var CACHE_TTL = 2 * 3600 * 1000;
    var TMDB_KEY = '4ef0d7355d9ffb5151e987764708ce96';
    var TMDB_BASE = 'https://api.themoviedb.org/3';
    var ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v10h16V7H4zm2 2h4.5v4.5H6V9zm6 0h6v2h-6V9zm0 3h6v1.5h-6V12z"/></svg>';

    var ROWS = [
        { name: 'r1', index: 1, title: 'أحدث الأفلام', type: 'movie', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/movie/year.json', main: 1 },
        { name: 'r2', index: 2, title: 'وثائقيات', type: 'movie', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/movie/top/genre=Documentary.json', main: 1 },
        { name: 'r3', index: 3, title: 'أحدث المسلسلات', type: 'series', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/series/year.json', main: 1 },
        { name: 'r4', index: 4, title: 'ننصح بالمشاهدة', type: 'movie', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/movie/top.json', main: 1 },
        { name: 'r5', index: 5, title: 'متابعة المشاهدة', type: 'movie', kind: 'history', main: 1 },
        { name: 'r6', index: 6, title: 'أفلام مغربية', type: 'movie', kind: 'archive', query: 'mediatype:movies AND subject:مغربي AND title:فيلم', sort: 'downloads', main: 1 },
        { name: 'r7', index: 7, title: 'مسلسلات مغربية', type: 'movie', kind: 'archive', query: 'mediatype:movies AND subject:مغربي AND title:مسلسل', sort: 'downloads', main: 1 },
        { name: 'r8', index: 8, title: 'مسرحيات و عروض مغربية', type: 'movie', kind: 'archive', query: 'mediatype:movies AND (title:"المعلم عزوز" OR title:"الطيب الصديقي" OR creator:"الطيب الصديقي" OR (subject:مغربي AND (title:مسرحية OR title:كوميديا)))', sort: 'downloads', main: 1 },
        { name: 'r9', index: 9, title: 'أفلام عربية', type: 'movie', kind: 'addon', cat: 'src_3isk_movies', main: 1 },
        { name: 'r10', index: 10, title: 'مسلسلات عربية', type: 'series', kind: 'addon', cat: 'src_3isk_series', main: 1 },
        { name: 'r11', index: 11, title: 'أفلام تركية', type: 'movie', kind: 'archive', query: 'mediatype:movies AND (subject:تركي OR subject:تركيا) AND title:فيلم', sort: 'downloads', main: 1 },
        { name: 'r12', index: 12, title: 'مسلسلات تركية', type: 'series', kind: 'addon', cat: 'src_shooflive_turkish_series', main: 1 },
        { name: 'r13', index: 13, title: 'أفضل الأفلام', type: 'movie', kind: 'archive', query: 'mediatype:movies AND collection:feature_films', sort: 'downloads', main: 1 },
        { name: 'r14', index: 14, title: 'أفضل المسلسلات', type: 'series', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/series/top.json', main: 1 },
        { name: 'r15', index: 15, title: 'أفلام البقاء', type: 'movie', kind: 'archive', query: 'mediatype:movies AND collection:feature_films AND subject:survival', sort: 'downloads', main: 1 },
        { name: 'r16', index: 16, title: 'الجديد — أفلام عربية', type: 'movie', cat: 'arabic_latest_movies' },
        { name: 'r17', index: 17, title: 'الجديد — مسلسلات عربية', type: 'series', cat: 'arabic_latest_series' },
        { name: 'r18', index: 18, title: 'EGYBET — أفلام', type: 'movie', cat: 'src_egybet_movies' },
        { name: 'r19', index: 19, title: 'AflamStream — أفلام', type: 'movie', cat: 'src_aflamstream_movies' },
        { name: 'r20', index: 20, title: 'AflamStream — مسلسلات', type: 'series', cat: 'src_aflamstream_series' },
        { name: 'r21', index: 21, title: 'MySeed — أفلام', type: 'movie', cat: 'src_myseed_movies' },
        { name: 'r22', index: 22, title: 'MySeed — مسلسلات', type: 'series', cat: 'src_myseed_series' },
        { name: 'r23', index: 23, title: 'أكوام — أفلام', type: 'movie', cat: 'src_akwam_movies' },
        { name: 'r24', index: 24, title: 'أكوام — مسلسلات', type: 'series', cat: 'src_akwam_series' },
        { name: 'r25', index: 25, title: 'شاهد وبس — أفلام', type: 'movie', cat: 'src_shahidwbas_movies' },
        { name: 'r26', index: 26, title: 'شاهد وبس — مسلسلات', type: 'series', cat: 'src_shahidwbas_series' },
        { name: 'r27', index: 27, title: 'ShoofLive — أفلام عربية', type: 'movie', cat: 'src_shooflive_arabic_movies' },
        { name: 'r28', index: 28, title: 'ShoofLive — مسلسلات عربية', type: 'series', cat: 'src_shooflive_arabic_series' },
        { name: 'r29', index: 29, title: 'ShoofLive — مسلسلات تركية', type: 'series', cat: 'src_shooflive_turkish_series' },
        { name: 'r30', index: 30, title: 'EgyBeest — أفلام', type: 'movie', cat: 'src_egybeest_movies' },
        { name: 'r31', index: 31, title: 'EgyBeest — مسلسلات', type: 'series', cat: 'src_egybeest_series' },
        { name: 'r32', index: 32, title: 'TuniFlix — أفلام تونسية', type: 'movie', cat: 'src_tuniflix_movies' },
        { name: 'r33', index: 33, title: 'Aflaam — أفلام', type: 'movie', cat: 'src_aflaam_movies' },
        { name: 'r34', index: 34, title: 'Aflaam — مسلسلات', type: 'series', cat: 'src_aflaam_series' },
        { name: 'r35', index: 35, title: 'AlooyTv — مسلسلات', type: 'series', cat: 'src_alooytv_series' },
        { name: 'r36', index: 36, title: 'LodyNet — مسلسلات', type: 'series', cat: 'src_lodynet_series' },
        { name: 'r37', index: 37, title: 'Eseek — مسلسلات', type: 'series', cat: 'src_eseek_series' },
        { name: 'r38', index: 38, title: 'Asia2TV — مسلسلات', type: 'series', cat: 'src_aia2tv_series' },
        { name: 'r39', index: 39, title: '5TV — مسلسلات', type: 'series', cat: 'src_5tv_series' },
        { name: 'r40', index: 40, title: 'MoviesDrive — أفلام', type: 'movie', cat: 'src_moviesdrive_movies' },
        { name: 'r41', index: 41, title: 'MoviesDrive — مسلسلات', type: 'series', cat: 'src_moviesdrive_series' },
        { name: 'r42', index: 42, title: 'Bollyflix — أفلام هندية', type: 'movie', cat: 'src_bollyflix_movies' },
        { name: 'r43', index: 43, title: 'Bollyflix — مسلسلات هندية', type: 'series', cat: 'src_bollyflix_series' },
        { name: 'r44', index: 44, title: 'RamoFlix — أفلام', type: 'movie', cat: 'src_ramoflix_movies' },
        { name: 'r45', index: 45, title: 'RamoFlix — مسلسلات', type: 'series', cat: 'src_ramoflix_series' },
        { name: 'r46', index: 46, title: 'FlixMomo — أفلام', type: 'movie', cat: 'src_flixmomo_movies' },
        { name: 'r47', index: 47, title: 'FlixMomo — مسلسلات', type: 'series', cat: 'src_flixmomo_series' },
        { name: 'r48', index: 48, title: 'Cineby — أفلام', type: 'movie', cat: 'src_cinebymom_movies' },
        { name: 'r49', index: 49, title: 'Cineby — مسلسلات', type: 'series', cat: 'src_cinebymom_series' },
        { name: 'r50', index: 50, title: 'مباريات معادة', type: 'movie', cat: 'src_replaymatch_movies' },
        { name: 'r51', index: 51, title: 'Anime3rb — أنيمي', type: 'series', cat: 'src_anim3rb_series' },
        { name: 'r52', index: 52, title: 'Anime4Up — أنيمي', type: 'series', cat: 'src_anime4up_series' },
        { name: 'r53', index: 53, title: 'Animerco — أنيمي', type: 'series', cat: 'src_animerco_series' },
        { name: 'r54', index: 54, title: 'WitAnime — أنيمي', type: 'series', cat: 'src_witanime_series' },
        { name: 'r55', index: 55, title: 'Anime Phoenix — أنيمي', type: 'series', cat: 'src_animephoenix_series' },
        { name: 'r56', index: 56, title: 'مسرحيات إسماعيل يس', type: 'movie', cat: 'arabic_search_movies', query: 'اسماعيل يس' },
        { name: 'r57', index: 57, title: 'أفلام مصرية', type: 'movie', cat: 'arabic_search_movies', query: 'فيلم مصري' },
        { name: 'r58', index: 58, title: 'أفلام أجنبية — الأشهر', type: 'movie', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/movie/top.json' },
        { name: 'r59', index: 59, title: 'مسلسلات أجنبية — الأشهر', type: 'series', kind: 'cinemeta', m3u: 'https://cinemeta-catalogs.strem.io/top/catalog/series/top.json' },
        { name: 'r60', index: 60, title: 'قنوات أفلام', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/categories/movies.m3u' },
        { name: 'r61', index: 61, title: 'قنوات المغرب', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/ma.m3u' },
        { name: 'r62', index: 62, title: 'قنوات مصر', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/eg.m3u' },
        { name: 'r63', index: 63, title: 'قنوات السعودية', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/sa.m3u' },
        { name: 'r64', index: 64, title: 'قنوات الإمارات', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/ae.m3u' },
        { name: 'r65', index: 65, title: 'قنوات الجزائر', type: 'channel', kind: 'm3u', m3u: 'https://iptv-org.github.io/iptv/countries/dz.m3u' },
        { name: 'r66', index: 66, title: 'إذاعات مصر', type: 'channel', kind: 'radio', m3u: 'https://de1.api.radio-browser.info/json/stations/search?countrycode=EG&language=arabic&limit=120&hidebroken=true&order=clickcount&reverse=true' },
        { name: 'r67', index: 67, title: 'إذاعات السعودية', type: 'channel', kind: 'radio', m3u: 'https://de1.api.radio-browser.info/json/stations/search?countrycode=SA&language=arabic&limit=120&hidebroken=true&order=clickcount&reverse=true' },
        { name: 'r68', index: 68, title: 'إذاعات الإمارات', type: 'channel', kind: 'radio', m3u: 'https://de1.api.radio-browser.info/json/stations/search?countrycode=AE&language=arabic&limit=120&hidebroken=true&order=clickcount&reverse=true' }

    ];
    var M3U_URL = 'https://iptv-org.github.io/iptv/languages/ara.m3u';

    var mem = {};
    var DIAG = [];
    var rowsReady = false;
    var lastLoad = 'لم يجرّب بعد';

    function diag(m) {
        DIAG.push(m);
        if (DIAG.length > 40) DIAG.shift();
        try { if (window.console && console.log) console.log('ar_daily: ' + m); } catch (e) { }
    }
    function diagText() {
        return DIAG.join('\n');
    }

    function sget(k, d) {
        try {
            var v = Lampa.Storage.get(ID + '_' + k, d);
            if (v === undefined || v === null || v === 'undefined' || v === 'null') return d;
            return v;
        } catch (e) { return d; }
    }
    function sset(k, v) {
        try { Lampa.Storage.set(ID + '_' + k, v); } catch (e) { }
    }
    function cacheRead(k) {
        try {
            var raw = sget('cache_' + k, '');
            if (!raw) return null;
            var o = JSON.parse(raw);
            if (!o || !o.t || (Date.now() - o.t) > CACHE_TTL) return null;
            return o.v || null;
        } catch (e) { return null; }
    }
    function cacheWrite(k, v) {
        try { sset('cache_' + k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) { }
    }
    function clearCache() {
        for (var i = 0; i < ROWS.length; i++) sset('cache_' + ROWS[i].cat, '');
        mem = {};
        lastLoad = 'تم مسح الكاش';
    }

    function getJSON(url, ok, fail) {
        var x = null;
        var done = false;
        function finish(fn, arg) { if (done) return; done = true; if (fn) fn(arg); }
        try { x = new XMLHttpRequest(); } catch (e) { finish(fail, 'no xhr'); return; }
        try { x.open('GET', url, true); } catch (e2) { finish(fail, 'open'); return; }
        try { x.timeout = 20000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300) {
                var d = null;
                try { d = JSON.parse(x.responseText); } catch (e4) { finish(fail, 'json'); return; }
                finish(ok, d);
            } else finish(fail, 'HTTP ' + x.status);
        };
        x.onerror = function () { finish(fail, 'net'); };
        x.ontimeout = function () { finish(fail, 'timeout'); };
        try { x.send(); } catch (e5) { finish(fail, 'send'); }
    }

    function getText(url, ok, fail) {
        var x = null;
        var done = false;
        function finish(fn, arg) { if (done) return; done = true; if (fn) fn(arg); }
        try { x = new XMLHttpRequest(); } catch (e) { finish(fail, 'no xhr'); return; }
        try { x.open('GET', url, true); } catch (e2) { finish(fail, 'open'); return; }
        try { x.timeout = 25000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300) finish(ok, x.responseText);
            else finish(fail, 'HTTP ' + x.status);
        };
        x.onerror = function () { finish(fail, 'net'); };
        x.ontimeout = function () { finish(fail, 'timeout'); };
        try { x.send(); } catch (e5) { finish(fail, 'send'); }
    }

    function parseM3U(text) {
        var lines = String(text || '').split('\n');
        var out = [], i, meta, url, name, logo, group, comma, line, j;
        for (i = 0; i < lines.length; i++) {
            line = lines[i].replace(/\r$/, '');
            if (line.indexOf('#EXTINF') !== 0) continue;
            url = '';
            j = i + 1;
            while (j < lines.length && lines[j].indexOf('#') === 0) j++;
            if (j < lines.length) url = String(lines[j]).replace(/\r$/, '').replace(/^\s+|\s+$/g, '');
            if (!/^https?:\/\//i.test(url)) continue;
            logo = '';
            meta = line.match(/tvg-logo="([^"]*)"/i);
            if (meta) logo = meta[1];
            group = '';
            meta = line.match(/group-title="([^"]*)"/i);
            if (meta) group = meta[1];
            comma = line.lastIndexOf(',');
            name = comma >= 0 ? line.slice(comma + 1).replace(/^\s+|\s+$/g, '') : '';
            if (!name) continue;
            out.push({ name: name, logo: logo, group: group, url: url });
            if (out.length >= 400) break;
        }
        return out;
    }

    function cardOfChannel(ch, idx) {
        return {
            id: 'ch' + idx,
            title: ch.name,
            poster: '',
            img: '',
            background_image: '',
            source: SRC,
            method: 'movie',
            ard: { type: 'channel', id: 'ch' + idx, url: ch.url, name: ch.name, group: ch.group || '' }
        };
    }

    function tmdbUrl(row, page) {
        var sep = row.path.indexOf('?') >= 0 ? '&' : '?';
        return TMDB_BASE + row.path + sep + 'api_key=' + TMDB_KEY + '&language=ar&page=' + (page || 1);
    }

    function cardOfTmdb(m, type) {
        if (!m || !m.id) return null;
        var poster = m.poster_path ? ('https://image.tmdb.org/t/p/w300' + m.poster_path) : '';
        var bg = m.backdrop_path ? ('https://image.tmdb.org/t/p/w780' + m.backdrop_path) : poster;
        var title = m.title || m.name || '';
        var date = m.release_date || m.first_air_date || '';
        var isTv = (type === 'series');
        return {
            id: 'tmdb:' + m.id,
            title: title,
            poster: imgUrl(poster, 300),
            img: imgUrl(poster, 300),
            background_image: imgUrl(bg, 780),
            overview: m.overview || '',
            release_date: date,
            vote_average: m.vote_average || 0,
            source: SRC,
            method: isTv ? 'tv' : 'movie',
            ard: { type: 'foreign', id: m.id, name: title, sub: isTv ? 'series' : 'movie' }
        };
    }

    function fetchTmdb(row, page, ok, fail) {
        var rk = rowKey(row), key = rk + '_' + page;
        if (mem[key]) { ok(mem[key], null); return; }
        if (page === 1) {
            var cached = cacheRead(rk);
            if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; }
        }
        getJSON(tmdbUrl(row, page), function (data) {
            var res = (data && data.results) || [], cards = [], i, c;
            for (i = 0; i < res.length; i++) {
                c = cardOfTmdb(res[i], row.type);
                if (c) cards.push(c);
            }
            mem[key] = cards;
            if (page === 1 && cards.length) cacheWrite(rk, cards);
            diag('OK ' + row.title + ' · ' + cards.length);
            ok(cards, res.length);
        }, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
    }

    function fetchHistory(row, ok, fail) {
        var hist = [];
        try { hist = Lampa.Storage.get('history', []) || []; } catch (e) { hist = []; }
        var cards = [], i, h, title, poster, bg;
        for (i = 0; i < hist.length && cards.length < 40; i++) {
            h = hist[i] || {};
            title = h.title || h.name || '';
            if (!title) continue;
            poster = h.poster || h.img || '';
            bg = h.background_image || poster;
            cards.push({
                id: 'hist' + i,
                title: title,
                poster: imgUrl(poster, 300),
                img: imgUrl(poster, 300),
                background_image: imgUrl(bg, 600),
                overview: h.overview || '',
                release_date: h.release_date || '',
                vote_average: h.vote_average || 0,
                source: SRC,
                method: h.method === 'tv' ? 'tv' : 'movie',
                ard: { type: 'foreign', id: 'hist' + i, name: title, sub: h.method === 'tv' ? 'series' : 'movie' }
            });
        }
        if (!cards.length) { fail('empty history'); return; }
        ok(cards, cards.length);
    }

    function fetchM3U(url, ok, fail) {
        getText(url, function (text) {
            var list = parseM3U(text);
            if (!list.length) { fail('empty m3u'); return; }
            ok(list);
        }, fail);
    }

    function fetchRadio(url, ok, fail) {
        getJSON(url, function (data) {
            var arr = data || [], out = [], i, st, u;
            for (i = 0; i < arr.length && out.length < 400; i++) {
                st = arr[i] || {};
                u = st.url_resolved || st.url || '';
                if (!u || !/^https?:\/\//i.test(u)) continue;
                out.push({ name: st.name || ('إذاعة ' + (i + 1)), logo: st.favicon || '', group: 'radio', url: u });
            }
            if (!out.length) { fail('empty radio'); return; }
            ok(out);
        }, fail);
    }

    function archiveUrl(row, page) {
        return 'https://archive.org/advancedsearch.php?q=' + encodeURIComponent(row.query) +
            '&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year&rows=' + PAGE +
            '&page=' + (page || 1) + '&output=json&sort%5B%5D=downloads+desc';
    }

    function cardOfArchive(doc) {
        if (!doc || !doc.identifier) return null;
        var t = doc.title;
        if (t && typeof t === 'object') t = t[0];
        t = String(t || doc.identifier);
        var img = 'https://archive.org/services/img/' + doc.identifier;
        return {
            id: 'ia:' + doc.identifier,
            title: t,
            poster: imgUrl(img, 300),
            img: imgUrl(img, 300),
            background_image: imgUrl(img, 600),
            overview: '',
            release_date: doc.year ? String(doc.year) : '',
            vote_average: 0,
            source: SRC,
            method: 'movie',
            ard: { type: 'archive', id: doc.identifier, name: t }
        };
    }

    function fetchArchive(row, page, ok, fail) {
        var rk = rowKey(row), key = rk + '_' + page;
        if (mem[key]) { ok(mem[key], null); return; }
        if (page === 1) {
            var cached = cacheRead(rk);
            if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; }
        }
        getJSON(archiveUrl(row, page), function (data) {
            var docs = (data && data.response && data.response.docs) || [], cards = [], i, c;
            try { rowTotal[rk] = parseInt((data && data.response && data.response.numFound) || 0, 10) || 0; } catch (e0) { }
            for (i = 0; i < docs.length; i++) {
                c = cardOfArchive(docs[i]);
                if (c) cards.push(c);
            }
            mem[key] = cards;
            if (page === 1 && cards.length) cacheWrite(rk, cards);
            diag('OK ' + row.title + ' · ' + cards.length);
            ok(cards, docs.length);
        }, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
    }

    function playArchive(x, title) {
        Lampa.Noty.show('جارٍ جلب الفيلم من الأرشيف…');
        getJSON('https://archive.org/metadata/' + encodeURIComponent(x.id), function (data) {
            var files = (data && data.files) || [], best = null, i, f, sz;
            for (i = 0; i < files.length; i++) {
                f = files[i];
                if (!f || !f.name) continue;
                if (!/\.mp4$/i.test(f.name)) continue;
                sz = parseInt(f.size, 10) || 0;
                if (sz && sz < 20000000) continue;
                if (sz && sz > 2200000000) continue;
                if (!best || (sz && (!best.sz || sz < best.sz))) best = { name: f.name, sz: sz };
            }
            if (!best) { Lampa.Noty.show('ما لقيتش ملف فيديو فهاد العنصر'); diag('archive: لا mp4 · ' + x.id); return; }
            var u = 'https://archive.org/download/' + encodeURIComponent(x.id) + '/' + encodeURIComponent(best.name);
            diag('archive OK · ' + x.id);
            playList([{ title: title || x.name || '', url: u }], 0);
        }, function () { Lampa.Noty.show('تعذر الاتصال بأرشيف الإنترنت'); diag('archive FAIL · ' + x.id); });
    }

    function cardOfCinemeta(m, rowType) {
        if (!m || !m.id) return null;
        var poster = m.poster || '';
        return {
            id: 'cm:' + m.id,
            title: m.name || '',
            poster: imgUrl(poster, 300),
            img: imgUrl(poster, 300),
            background_image: imgUrl(m.background || poster, 600),
            overview: m.description || '',
            release_date: m.releaseInfo || '',
            vote_average: parseFloat(m.imdbRating) || 0,
            source: SRC,
            method: (rowType === 'series' ? 'tv' : 'movie'),
            ard: { type: 'foreign', id: m.id, name: m.name || '', sub: (rowType === 'series' ? 'series' : 'movie') }
        };
    }

    function fetchCinemeta(row, page, ok, fail) {
        var rk = rowKey(row), key = rk + '_' + page;
        if (mem[key]) { ok(mem[key], null); return; }
        if (page === 1) {
            var cached = cacheRead(rk);
            if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; }
        }
        var url = row.m3u;
        if (page > 1) url = url.replace(/\.json$/, '/skip=' + ((page - 1) * PAGE) + '.json');
        getJSON(url, function (data) {
            var metas = (data && data.metas) || [], cards = [], i, c;
            for (i = 0; i < metas.length; i++) { c = cardOfCinemeta(metas[i], row.type); if (c) cards.push(c); }
            mem[key] = cards;
            if (cards.length) cacheWrite(rk, cards);
            diag('OK ' + row.title + ' · ' + cards.length);
            ok(cards, metas.length);
        }, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
    }

    function playFromId(id, title, type) {
        getJSON(streamUrl(type || 'movie', id), function (data) {
            var streams = (data && data.streams) || [], list = [], i, st;
            for (i = 0; i < streams.length; i++) {
                st = streams[i];
                if (st && st.url) list.push({ title: (title || '') + (st.name ? ' — ' + st.name : ''), url: st.url });
            }
            if (!list.length) { Lampa.Noty.show('ما لقيتش رابط لهاد الفيلم دابا'); return; }
            list = sortStreams(list);
            if (NEEDS_REF.test(list[0].url)) Lampa.Noty.show('هاد المصدر كيطلب Referer — يمكن ما يخدمش فالتلفاز');
            playList(list, 0);
        }, function () { Lampa.Noty.show('تعذر الاتصال بالسيرفر'); });
    }

    function playForeign(x, title) {
        var q = String(title || x.name || '').replace(/\(.*?\)/g, '').replace(/\[.*?\]/g, '').replace(/\b(19|20)\d\d\b/g, '');
        q = q.replace(/^\s+|\s+$/g, '');
        if (!q) { Lampa.Noty.show('ما لقيتش عنوان'); return; }
        var isSeries = (x && x.sub === 'series');
        Lampa.Noty.show('كنقلب على نسخة عربية من «' + q + '»…');
        var url = HOSTS[0] + catalogPath(isSeries ? 'arabic_search_series' : 'arabic_search_movies', isSeries ? 'series' : 'movie', 0, q);
        getJSON(url, function (data) {
            var metas = (data && data.metas) || [], i, m;
            for (i = 0; i < metas.length; i++) {
                m = metas[i];
                if (!m || !m.id) continue;
                playFromId(m.id, (m.name || q), isSeries ? 'series' : 'movie');
                return;
            }
            Lampa.Noty.show('ما لقيتش نسخة عربية لهاد الفيلم');
        }, function () { Lampa.Noty.show('تعذر الاتصال بالسيرفر'); });
    }

    function esc(s) {
        return String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function imgUrl(url, w) {
        if (!url) return '';
        var u = String(url);
        if (u.indexOf('wsrv.nl') >= 0) return u;
        if (IMG_BLOCKED.test(u)) return u;
        return 'https://wsrv.nl/?url=' + encodeURIComponent(u.replace(/^https?:\/\//, '')) + '&w=' + (w || 300) + '&output=jpg&q=80';
    }

    function cardOf(m) {
        if (!m || !m.id) return null;
        var poster = imgUrl(m.poster || m.landscapePoster || '', 300);
        var bg = imgUrl(m.background || m.landscapePoster || m.poster || '', 600);
        var card = {
            id: m.id,
            title: m.name || '',
            poster: poster,
            img: poster,
            background_image: bg,
            overview: m.description || '',
            release_date: m.releaseInfo || '',
            vote_average: parseFloat(m.imdbRating) || 0,
            source: SRC,
            method: (m.type === 'series' ? 'tv' : 'movie'),
            ard: { type: m.type || 'movie', id: m.id, name: m.name || '' }
        };
        if (m.type === 'series') {
            card.name = m.name || '';
            card.first_air_date = m.releaseInfo || '';
        }
        if (m.imdb_id) card.imdb_id = m.imdb_id;
        return card;
    }

    function catalogPath(cat, type, skip, query) {
        var q = '';
        if (query) q = 'search=' + encodeURIComponent(query) + (skip ? '&skip=' + skip : '');
        else if (skip) q = 'skip=' + skip;
        return '/catalog/' + encodeURIComponent(type) + '/' + encodeURIComponent(cat) + (q ? '/' + q : '') + '.json';
    }

    function rowKey(row) {
        return row.cat ? (row.cat + (row.query ? '_' + row.query : '')) : row.name;
    }

    function fetchCatalog(row, page, ok, fail) {
        var rk = rowKey(row);
        if (row.kind === 'archive') { fetchArchive(row, page, ok, fail); return; }
        if (row.kind === 'cinemeta') { fetchCinemeta(row, page, ok, fail); return; }
        if (row.kind === 'tmdb') { fetchTmdb(row, page, ok, fail); return; }
        if (row.kind === 'history') { fetchHistory(row, ok, fail); return; }
        if (row.kind === 'm3u' || row.kind === 'radio') {
            if (mem[rk]) { ok(mem[rk], mem[rk].length); return; }
            var chc = cacheRead(rk);
            if (chc && chc.length) { mem[rk] = chc; ok(chc, chc.length); return; }
            var fill = function (list) {
                var cards = [], i;
                for (i = 0; i < list.length; i++) cards.push(cardOfChannel(list[i], i));
                mem[rk] = cards;
                if (cards.length) cacheWrite(rk, cards);
                diag('OK ' + row.title + ' · ' + cards.length);
                ok(cards, cards.length);
            };
            if (row.kind === 'm3u') fetchM3U(row.m3u, fill, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
            else fetchRadio(row.m3u, fill, function (e) { diag('FAIL ' + row.title + ' · ' + e); fail(e); });
            return;
        }
        var key = rk + '_' + page;
        if (page === 1) {
            if (mem[key]) { ok(mem[key], null); return; }
            var cached = cacheRead(rk);
            if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; }
        }
        var skip = (page - 1) * PAGE;
        var i = 0;
        function attempt() {
            if (i >= HOSTS.length) { fail('all hosts'); return; }
            var host = HOSTS[i];
            var url = host + catalogPath(row.cat, row.type, (i === 0 ? skip : 0), row.query);
            getJSON(url, function (data) {
                var metas = (data && data.metas) || [], cards = [], k, c;
                for (k = 0; k < metas.length; k++) {
                    c = cardOf(metas[k]);
                    if (c) cards.push(c);
                }
                mem[key] = cards;
                if (page === 1 && cards.length) cacheWrite(rk, cards);
                diag('OK ' + row.cat + ' من ' + host.replace(/^https:\/\//, '').split('/')[0] + ' · ' + cards.length);
                lastLoad = row.title + ': ' + cards.length + ' عنصر';
                ok(cards, metas.length);
            }, function (e) {
                diag('FAIL ' + row.cat + ' · ' + host.replace(/^https:\/\//, '').split('/')[0] + ' · ' + e);
                i = i + 1;
                attempt();
            });
        }
        attempt();
    }

    function rowByCat(cat) {
        for (var i = 0; i < ROWS.length; i++) {
            if ((ROWS[i].cat || ROWS[i].name) === cat) return ROWS[i];
        }
        return null;
    }

    function fetchRowPages(row, pages, ok, fail) {
        var all = [];
        var page = 1;
        function next() {
            if (page > pages) {
                ok(all, all.length);
                prefetch(row, page);
                return;
            }
            fetchCatalog(row, page, function (cards) {
                if (cards && cards.length) all = all.concat(cards);
                if (!cards || !cards.length) { ok(all, all.length); return; }
                page = page + 1;
                next();
            }, function () {
                if (all.length) { ok(all, all.length); return; }
                fail('pages');
            });
        }
        next();
    }

    function prefetch(row, page) {
        if (page > ROW_PAGES + 3) return;
        fetchCatalog(row, page, function (cards) {
            if (cards && cards.length) prefetch(row, page + 1);
        }, function () { });
    }

    function emptyCard(r) {
        return {
            id: 'empty_' + r.name,
            title: (r.kind === 'history' ? r.title + ' — ما بديتيش شي حاجة' : r.title + ' — تعذر التحميل دابا'),
            poster: '',
            img: '',
            background_image: '',
            overview: 'دوس على «المزيد» باش تعاود تجرب',
            source: SRC,
            method: 'movie',
            ard: { type: 'none', id: r.name, name: r.title }
        };
    }

    var ROW_WAIT = 6000;

    function rowData(r, cards) {
        return {
            title: r.title,
            results: cards && cards.length ? cards : [emptyCard(r)],
            url: 'ard:' + (r.cat || r.name),
            source: SRC,
            total_pages: 2
        };
    }

    function runRow(r, done) {
        var sent = false;
        function finish(cards) {
            if (sent) return;
            sent = true;
            done(rowData(r, cards));
        }
        try {
            if (r.kind === 'history') {
                fetchHistory(r, function (cards) { finish(cards); }, function () { finish(null); });
                return;
            }
            fetchRowPages(r, ROW_PAGES, function (cards) { finish(cards); }, function () { finish(null); });
        } catch (e) { finish(null); }
    }

    function addOne(r) {
        Lampa.ContentRows.add({
            name: r.name,
            title: r.title,
            index: r.index,
            screen: ['main'],
            call: function () {
                return function (done) {
                    var sent = false;
                    var watch = null;
                    function finish(cards) {
                        if (sent) return;
                        sent = true;
                        try { clearTimeout(watch); } catch (e) { }
                        done(rowData(r, cards));
                    }
                    try { watch = setTimeout(function () { finish(null); }, ROW_WAIT); } catch (e2) { }
                    try {
                        if (r.kind === 'history') {
                            fetchHistory(r, function (cards) { finish(cards); }, function () { finish(null); });
                            return;
                        }
                        fetchRowPages(r, ROW_PAGES, function (cards) { finish(cards); }, function () { finish(null); });
                    } catch (e3) { finish(null); }
                };
            }
        });
    }

    function addMoreRow() {
        Lampa.ContentRows.add({
            name: 'ard_more',
            title: 'مصادر أخرى',
            index: 90,
            screen: ['main'],
            call: function () {
                return function (done) {
                    done({
                        title: 'مصادر أخرى',
                        results: [{
                            id: 'more',
                            title: 'كل المصادر (' + (ROWS.length - 12) + ')',
                            poster: '',
                            img: '',
                            background_image: '',
                            source: SRC,
                            method: 'movie',
                            ard: { type: 'more', id: 'more', name: 'كل المصادر' }
                        }],
                        url: 'ard:more',
                        source: SRC
                    });
                };
            }
        });
    }

    var rowsRegistered = 0;
    function addRows() {
        if (rowsReady) return true;
        if (!window.Lampa) { diag('Lampa غير موجود'); return false; }
        if (!Lampa.ContentRows || !Lampa.ContentRows.add) { diag('ContentRows غير موجود فهاد النسخة'); return false; }
        var i, r, n = 0;
        for (i = 0; i < ROWS.length; i++) {
            r = ROWS[i];
            if (!r.main) continue;
            try { addOne(r); n++; } catch (e) { diag('FAIL register ' + r.title + ' · ' + (e && e.message)); }
        }
        rowsRegistered = n;
        rowsReady = true;
        diag('تم تسجيل ' + n + ' صفوف من ' + ROWS.length);
        return true;
    }

    function fixVideo() {
        var n = 0;
        var iv = setInterval(function () {
            n++;
            try {
                var vs = document.querySelectorAll('video');
                for (var i = 0; i < vs.length; i++) {
                    var v = vs[i];
                    if (v.getAttribute && v.getAttribute('crossorigin') !== null) {
                        var u = v.currentSrc || v.src;
                        v.removeAttribute('crossorigin');
                        if (u) {
                            v.src = u;
                            try { v.load(); } catch (e) { }
                            try { v.play(); } catch (e2) { }
                        }
                    }
                }
            } catch (e) { }
            if (n > 25) clearInterval(iv);
        }, 400);
    }

    function playList(list, idx) {
        var item = list[idx] || list[0];
        if (!item) return;
        try {
            if (list.length > 1 && Lampa.Player.playlist) Lampa.Player.playlist(list);
            Lampa.Player.play(item);
        } catch (e) {
            try { Lampa.Player.play(item.url); } catch (e2) { }
        }
        fixVideo();
    }

    var NEEDS_REF = /(myseed\.sbs|latencywriter|cdnknab|2505\.cdn\.makeup)/i;

    function sortStreams(list) {
        var good = [], bad = [], i;
        for (i = 0; i < list.length; i++) {
            if (NEEDS_REF.test(list[i].url)) bad.push(list[i]);
            else good.push(list[i]);
        }
        return good.concat(bad);
    }

    function streamUrl(type, id) {
        return HOSTS[0] + '/stream/' + encodeURIComponent(type) + '/' + encodeURIComponent(id) + '.json';
    }

    function playFilm(x, title) {
        if (x && x.type === 'more') { openMore(); return; }
        if (x && x.type === 'archive' && x.id) { playArchive(x, title); return; }
        if (x && x.type === 'foreign' && x.id) { playForeign(x, title); return; }
        if (x && x.type === 'channel' && x.url) {
            playList([{ title: title || x.name || '', url: x.url }], 0);
            return;
        }
        Lampa.Noty.show('جارٍ البحث على رابط…');
        getJSON(streamUrl('movie', x.id), function (data) {
            var streams = (data && data.streams) || [];
            var list = [], i, s;
            for (i = 0; i < streams.length; i++) {
                s = streams[i];
                if (s && s.url) list.push({ title: (title || x.name || '') + (s.name ? ' — ' + s.name : ''), url: s.url });
            }
            if (!list.length) { Lampa.Noty.show('ما لقيتش رابط لهاد الفيلم دابا'); diag('لا رابط: ' + x.id); return; }
            list = sortStreams(list);
            if (NEEDS_REF.test(list[0].url)) Lampa.Noty.show('هاد المصدر كيطلب Referer — يمكن ما يخدمش فالتلفاز');
            playList(list, 0);
        }, function (e) { Lampa.Noty.show('تعذر الاتصال بالسيرفر'); diag('فشل جلب الرابط: ' + e); });
    }

    function openEpisodes(x, title) {
        Lampa.Noty.show('جارٍ جلب الحلقات…');
        getJSON(HOSTS[0] + '/meta/series/' + encodeURIComponent(x.id) + '.json', function (data) {
            var vids = (data && data.meta && data.meta.videos) || [];
            if (!vids.length) { Lampa.Noty.show('ما لقيتش حلقات'); return; }
            var items = [], i, v;
            for (i = 0; i < vids.length; i++) {
                v = vids[i];
                items.push({
                    title: (v.title || ('الحلقة ' + (v.episode || i + 1))) + ' · الموسم ' + (v.season || 1) + ' · الحلقة ' + (v.episode || i + 1),
                    _id: v.id
                });
            }
            Lampa.Select.show({
                title: title || x.name || 'الحلقات',
                items: items,
                onSelect: function (a) {
                    var id = a && a._id;
                    if (!id) return;
                    Lampa.Noty.show('جارٍ البحث على رابط…');
                    getJSON(streamUrl('series', id), function (sd) {
                        var streams = (sd && sd.streams) || [], list = [], k, s;
                        for (k = 0; k < streams.length; k++) {
                            s = streams[k];
                            if (s && s.url) list.push({ title: (a.title || '') + (s.name ? ' — ' + s.name : ''), url: s.url });
                        }
                        if (!list.length) { Lampa.Noty.show('ما لقيتش رابط لهاد الحلقة دابا'); return; }
                        list = sortStreams(list);
                        if (NEEDS_REF.test(list[0].url)) Lampa.Noty.show('هاد المصدر كيطلب Referer — يمكن ما يخدمش فالتلفاز');
                        playList(list, 0);
                    }, function () { Lampa.Noty.show('تعذر الاتصال بالسيرفر'); });
                },
                onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
            });
        }, function () { Lampa.Noty.show('تعذر جلب الحلقات'); });
    }

    function openMore() {
        var items = [], i, r;
        for (i = 0; i < ROWS.length; i++) {
            r = ROWS[i];
            if (r.main) continue;
            items.push({ title: r.title, _cat: (r.cat || r.name) });
        }
        if (!items.length) { Lampa.Noty.show('ما كاين حتى مصدر زايد'); return; }
        Lampa.Select.show({
            title: 'مصادر أخرى (' + items.length + ')',
            items: items,
            onSelect: function (a) {
                if (!a || !a._cat) return;
                try {
                    Lampa.Activity.push({
                        url: 'ard:' + a._cat,
                        title: a.title,
                        component: 'category_full',
                        source: SRC,
                        page: 1
                    });
                } catch (e) { Lampa.Noty.show('تعذر فتح المصدر'); }
            },
            onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
        });
    }

    var rowsPatched = false;
    function isOurs(line) {
        return String((line && line.url) || '').indexOf('ard:') === 0;
    }
    function filterLines(data) {
        try {
            if (!data) return data;
            var list = null;
            if (typeof data.length === 'number') list = data;
            else if (data.results && typeof data.results.length === 'number') list = data.results;
            if (!list || !list.length) return data;
            var out = [], ours = 0, i;
            for (i = 0; i < list.length; i++) {
                if (isOurs(list[i])) { ours = ours + 1; out.push(list[i]); }
            }
            if (!ours) return data;
            if (list === data) return out;
            data.results = out;
            return data;
        } catch (e) { return data; }
    }
    function hideTmdbRows() {
        var Api = (window.Lampa && Lampa.Api) ? Lampa.Api : null;
        if (!Api) return false;
        var ok = true, i, src;
        var names = ['tmdb', 'cub'];
        if (Api.sources) {
            for (i = 0; i < names.length; i++) {
                src = Api.sources[names[i]];
                if (!src || typeof src.main !== 'function' || src.__ardMain) continue;
                (function (s) {
                    var orig = s.main;
                    s.main = function (params, complete, error) {
                        var wrapped = function (data) { if (complete) complete(filterLines(data)); };
                        try { return orig.call(s, params, wrapped, error); } catch (e) { if (error) error(); }
                    };
                    s.__ardMain = true;
                })(src);
                diag('تم تعطيل صفوف ' + names[i]);
            }
        } else { ok = false; }
        if (typeof Api.partNext === 'function' && !Api.__ardPartNext) {
            var origNext = Api.partNext;
            Api.partNext = function (parts, limit, loaded, empty) {
                try {
                    if (parts && parts.length) {
                        var keep = [], ours = 0, j, p, n;
                        for (j = 0; j < parts.length; j++) {
                            p = parts[j];
                            if (!p) continue;
                            n = p.row_name;
                            if (n && /^(tmdb_|cub_)/.test(n)) continue;
                            if (!n && typeof p === 'function') continue;
                            if (n && /^r\d+$/.test(n)) ours = ours + 1;
                            keep.push(p);
                        }
                        if (ours > 0 && keep.length) {
                            parts.length = 0;
                            for (j = 0; j < keep.length; j++) parts.push(keep[j]);
                        }
                    }
                } catch (e) { }
                return origNext.call(Api, parts, 100, loaded, empty);
            };
            Api.__ardPartNext = true;
            diag('تم تعطيل صفوف TMDB');
        }
        rowsPatched = (Api.sources && Api.sources.tmdb && Api.sources.tmdb.__ardMain) ? true : rowsPatched;
        return ok;
    }

    var sourceReady = false;
    function registerSource() {
        if (sourceReady) return true;
        if (!window.Lampa || !Lampa.Api || !Lampa.Api.sources) { diag('Api.sources غير موجود'); return false; }
        Lampa.Api.sources[SRC] = {
            full: function (params, done, fail) {
                var card = (params && params.card) || {};
                var a = card.ard;
                if (!a) { if (fail) fail(); return; }
                var movie = {
                    id: card.id,
                    title: card.title || a.name || '',
                    original_title: card.title || a.name || '',
                    source: SRC,
                    method: a.type === 'series' ? 'tv' : 'movie',
                    poster: card.poster || '',
                    img: card.img || card.poster || '',
                    background_image: card.background_image || card.poster || '',
                    overview: card.overview || '',
                    release_date: card.release_date || '',
                    vote_average: card.vote_average || 0,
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
                    ard: a
                };
                if (a.type === 'series') movie.name = card.name || card.title || a.name || '';
                done({ movie: movie });
            },
            list: function (params, done) {
                var url = String((params && params.url) || '');
                var cat = url.indexOf('ard:') === 0 ? url.slice(4) : '';
                var page = parseInt((params && params.page) || 1, 10) || 1;
                var row = rowByCat(cat);
                if (!row) { done({ results: [], page: page, total_pages: page }); return; }
                if (row.kind === 'history') { done({ results: [], page: page, total_pages: 1 }); return; }
                var seen = listSeen[cat];
                if (!seen || page <= 1) { seen = {}; listSeen[cat] = seen; }
                function clean(cards) {
                    var out = [], i, c;
                    for (i = 0; i < (cards || []).length; i++) {
                        c = cards[i];
                        if (!c || !c.id) continue;
                        if (seen[c.id]) continue;
                        seen[c.id] = 1;
                        out.push(c);
                    }
                    return out;
                }
                function pagesFor(cards) {
                    var rk = rowKey(row);
                    var found = rowTotal[rk] || 0;
                    if (found > 0) return Math.max(1, Math.ceil(found / PAGE));
                    return ((cards || []).length >= 10) ? LIST_PAGES : 1;
                }
                function stop() {
                    try { if (params) params.page = 999999; } catch (e) { }
                }
                function fail() {
                    stop();
                    done({ results: [], page: page, total_pages: page });
                }
                if (row.type === 'channel') {
                    fetchCatalog(row, 1, function (all) {
                        var list = all || [];
                        var from = (page - 1) * PAGE;
                        var slice = list.slice(from, from + PAGE);
                        var more = list.length > from + PAGE;
                        if (!more) stop();
                        done({ results: clean(slice), page: page, total_pages: more ? pagesFor(list) : page });
                    }, fail);
                    return;
                }
                fetchCatalog(row, page, function (cards) {
                    var out = clean(cards);
                    var more = out.length > 0;
                    if (!more) stop();
                    done({ results: out, page: page, total_pages: more ? pagesFor(cards) : page });
                }, fail);
            },
            category: function (p, done) { done({ results: [] }); },
            search: function (p, done) { done({ results: [] }); },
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
        diag('تم تسجيل المصدر');
        installFullHook();
        return true;
    }

    var hookReady = false;
    function installFullHook() {
        if (hookReady || !Lampa.Listener || !Lampa.Listener.follow) return;
        hookReady = true;
        Lampa.Listener.follow('full', function (e) {
            try { onFull(e); } catch (err) { diag('خطأ فالكارت: ' + (err && err.message)); }
        });
    }

    function onFull(e) {
        if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;
        var movie = e.data.movie;
        var a = movie.ard || (e.object && e.object.card && e.object.card.ard);
        if (!a || !a.id) return;
        var body = (e.body && e.body.length) ? e.body : (e.link && e.link.html ? $(e.link.html) : null);
        if (!body) return;
        var container = body.find('.buttons--container');
        if (!container.length) return;
        container.find('.view--ardaily').remove();
        var label = a.type === 'more' ? 'افتح' : (a.type === 'series' ? 'الحلقات' : 'شغل');
        var btn = $('<div class="full-start__button selector view--ardaily"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>' + label + '</span></div>');
        btn.on('hover:enter', function () {
            if (a.type === 'more') openMore();
            else if (a.type === 'series') openEpisodes(a, movie.title || movie.name);
            else playFilm(a, movie.title || movie.name);
        });
        container.append(btn);
        var st = e.link && e.link.items && e.link.items[0];
        if (st && st.emit) { try { st.emit('groupButtons'); } catch (err) { } }
    }

    window.__ARD = { ROWS: ROWS, fetchCatalog: fetchCatalog, mem: mem, diag: DIAG, diagText: diagText, playFilm: playFilm, openEpisodes: openEpisodes };

    function showDiag() {
        var text = diagText();
        try {
            Lampa.Modal.open({
                title: 'تشخيص الإضافة',
                size: 'medium',
                html: $('<div style="white-space:pre-wrap;direction:ltr;text-align:left;font-size:0.9em;line-height:1.5"></div>').text(text || 'لا شيء'),
                onBack: function () { Lampa.Modal.close(); Lampa.Controller.toggle('settings_component'); }
            });
        } catch (e) {
            Lampa.Noty.show(text.slice(0, 200));
        }
    }

    function runDiag() {
        DIAG = [];
        diag('Lampa: ' + (window.Lampa ? 'OK' : 'NONE'));
        diag('ContentRows: ' + (window.Lampa && Lampa.ContentRows ? String(typeof Lampa.ContentRows.add) : 'NONE'));
        diag('Api.sources: ' + (window.Lampa && Lampa.Api && Lampa.Api.sources ? 'OK' : 'NONE'));
        diag('rows registered: ' + (rowsReady ? 'yes' : 'no'));
        diag('UA: ' + String(navigator.userAgent).slice(0, 70));
        getJSON(HOSTS[0] + '/catalog/movie/arabic_latest_movies.json', function (d) {
            diag('worker: OK · ' + ((d && d.metas) || []).length + ' items');
            getJSON(HOSTS[1] + '/catalog/movie/arabic_latest_movies.json', function (d2) {
                diag('github: OK · ' + ((d2 && d2.metas) || []).length + ' items');
                showDiag();
            }, function (e2) { diag('github: FAIL ' + e2); showDiag(); });
        }, function (e) {
            diag('worker: FAIL ' + e);
            getJSON(HOSTS[1] + '/catalog/movie/arabic_latest_movies.json', function (d2) {
                diag('github: OK · ' + ((d2 && d2.metas) || []).length + ' items');
                showDiag();
            }, function (e2) { diag('github: FAIL ' + e2); showDiag(); });
        });
    }

    function addParam(o) {
        Lampa.SettingsApi.addParam({
            component: ID,
            param: { name: ID + '_' + o.name, type: o.type, values: o.values || '', placeholder: o.placeholder || '', default: o.default === undefined ? '' : o.default },
            field: { name: o.title, description: o.description || '' },
            onChange: o.onChange || function () { },
            onRender: o.onRender || function () { }
        });
    }

    function init() {
        Lampa.SettingsApi.addComponent({ component: ID, name: NAME, icon: ICON });
        addParam({ name: 'info', type: 'static', title: 'المصدر', description: 'سيرفر عمومي للأفلام و المسلسلات العربية كيتحدث بوحدو كل نهار. ما كيحتاجش حساب و لا مفتاح.' });
        addParam({
            name: 'status', type: 'static', title: 'الحالة', description: '',
            onRender: function (row) {
                try {
                    var d = row.find('.settings-param__descr');
                    if (d.length) d.text(lastLoad + ' — ' + (diagText() || 'بلا معلومات').slice(-300));
                } catch (e) { }
            }
        });
        addParam({
            name: 'allsources', type: 'static', title: 'كل المصادر', description: 'كيفتح لائحة فيها كل الكتالوغات و القنوات و الإذاعات',
            onRender: function (row) { row.on('hover:enter', function () { openMore(); }); }
        });
        addParam({
            name: 'diag', type: 'static', title: 'تشخيص', description: 'كيشوف واش كل شي خدام و كيبين النتيجة',
            onRender: function (row) { row.on('hover:enter', function () { runDiag(); }); }
        });
        addParam({
            name: 'refresh', type: 'static', title: 'تحديث دابا', description: 'كيمسح الكاش و كيجيب أحدث الأفلام من جديد',
            onRender: function (row) {
                row.on('hover:enter', function () {
                    clearCache();
                    Lampa.Noty.show('تم المسح. سد لامبا و عاود حلها باش تجيب الجديد.');
                });
            }
        });
    }

    var earlyDone = false;
    function bootEarly() {
        if (earlyDone) return true;
        if (!window.Lampa || !Lampa.Storage) return false;
        registerSource();
        hideTmdbRows();
        if (!addRows()) return false;
        earlyDone = true;
        try { window.__ARD_READY = true; } catch (e) { }
        return true;
    }
    if (!bootEarly()) {
        var tries = 0;
        var timer = setInterval(function () {
            tries++;
            if (bootEarly() || tries > 300) clearInterval(timer);
        }, 200);
    }

    var patchTries = 0;
    var patchTimer = setInterval(function () {
        patchTries++;
        if (rowsPatched || patchTries > 150) { clearInterval(patchTimer); return; }
        try { hideTmdbRows(); } catch (e) { }
    }, 200);

    if (window.appready) init();
    else Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
})();
