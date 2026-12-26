/*!
 * Lampa: أفلام و مسلسلات عربية يومية — public Arabic catalog addon
 * v1.1.0 — ES5 only, two hosts, visible diagnostics for old TVs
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
    var CACHE_TTL = 2 * 3600 * 1000;
    var ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v10h16V7H4zm2 2h4.5v4.5H6V9zm6 0h6v2h-6V9zm0 3h6v1.5h-6V12z"/></svg>';

    var ROWS = [
        { name: 'ard_latest_films',  title: 'أفلام عربية — الجديد',   type: 'movie',  cat: 'arabic_latest_movies', index: 1 },
        { name: 'ard_latest_series', title: 'مسلسلات عربية — الجديد',  type: 'series', cat: 'arabic_latest_series', index: 2 },
        { name: 'ard_channels',      title: 'قنوات عربية مباشرة',      type: 'channel', cat: 'ara_m3u', index: 3 },
        { name: 'ard_akwam_films',   title: 'أفلام أكوام',             type: 'movie',  cat: 'src_akwam_movies', index: 4 },
        { name: 'ard_akwam_series',  title: 'مسلسلات أكوام',           type: 'series', cat: 'src_akwam_series', index: 5 },
        { name: 'ard_shahid_films',  title: 'أفلام شاهد وبس',          type: 'movie',  cat: 'src_shahidwbas_movies', index: 6 },
        { name: 'ard_myseed_films',  title: 'أفلام ماي سيد — الجديد',  type: 'movie',  cat: 'src_myseed_movies', index: 7 }
    ];
    var M3U_URL = 'https://iptv-org.github.io/iptv/languages/ara.m3u';
    var CHANNEL_LIMIT = 40;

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
            poster: ch.logo || '',
            img: ch.logo || '',
            background_image: ch.logo || '',
            source: SRC,
            method: 'movie',
            ard: { type: 'channel', id: 'ch' + idx, url: ch.url, name: ch.name, group: ch.group || '' }
        };
    }

    function fetchChannels(ok, fail) {
        var cached = cacheRead('channels');
        if (cached && cached.length) { ok(cached, cached.length); return; }
        getText(M3U_URL, function (text) {
            var list = parseM3U(text), cards = [], i;
            for (i = 0; i < list.length && cards.length < CHANNEL_LIMIT; i++) cards.push(cardOfChannel(list[i], i));
            if (cards.length) cacheWrite('channels', cards);
            diag('OK قنوات · ' + cards.length + ' قناة من iptv-org');
            ok(cards, cards.length);
        }, function (e) {
            diag('FAIL قنوات · ' + e);
            fail(e);
        });
    }

    function esc(s) {
        return String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function cardOf(m) {
        if (!m || !m.id) return null;
        var poster = m.poster || m.landscapePoster || '';
        var bg = m.background || m.landscapePoster || poster;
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

    function catalogPath(cat, type, skip) {
        return '/catalog/' + encodeURIComponent(type) + '/' + encodeURIComponent(cat) + (skip ? '/skip=' + skip : '') + '.json';
    }

    function fetchCatalog(row, page, ok, fail) {
        if (row.type === 'channel') {
            if (mem.channels) { ok(mem.channels, mem.channels.length); return; }
            fetchChannels(function (cards, n) { mem.channels = cards; ok(cards, n); }, fail);
            return;
        }
        var key = row.cat + '_' + page;
        if (page === 1) {
            if (mem[key]) { ok(mem[key], null); return; }
            var cached = cacheRead(row.cat);
            if (cached && cached.length) { mem[key] = cached; ok(cached, null); return; }
        }
        var skip = (page - 1) * PAGE;
        var i = 0;
        function attempt() {
            if (i >= HOSTS.length) { fail('all hosts'); return; }
            var host = HOSTS[i];
            var url = host + catalogPath(row.cat, row.type, (i === 0 ? skip : 0));
            getJSON(url, function (data) {
                var metas = (data && data.metas) || [], cards = [], k, c;
                for (k = 0; k < metas.length; k++) {
                    c = cardOf(metas[k]);
                    if (c) cards.push(c);
                }
                mem[key] = cards;
                if (page === 1 && cards.length) cacheWrite(row.cat, cards);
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
        for (var i = 0; i < ROWS.length; i++) if (ROWS[i].cat === cat) return ROWS[i];
        return null;
    }

    function addRows() {
        if (rowsReady) return true;
        if (!window.Lampa) { diag('Lampa غير موجود'); return false; }
        if (!Lampa.ContentRows || !Lampa.ContentRows.add) { diag('ContentRows غير موجود فهاد النسخة'); return false; }
        for (var i = 0; i < ROWS.length; i++) {
            (function (r) {
                Lampa.ContentRows.add({
                    name: r.name,
                    title: r.title,
                    index: r.index,
                    screen: ['main'],
                    call: function () {
                        return function (done) {
                            fetchCatalog(r, 1, function (cards) {
                                if (!cards || !cards.length) { done(null); return; }
                                done({ title: r.title, results: cards, url: 'ard:' + r.cat, source: SRC });
                            }, function () { done(null); });
                        };
                    }
                });
            })(ROWS[i]);
        }
        rowsReady = true;
        diag('تم تسجيل ' + ROWS.length + ' صفوف');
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

    function streamUrl(type, id) {
        return HOSTS[0] + '/stream/' + encodeURIComponent(type) + '/' + encodeURIComponent(id) + '.json';
    }

    function playFilm(x, title) {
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
            diag('رابط: ' + x.id + ' · ' + (list[0].url.indexOf('https://') === 0 ? 'https' : 'http'));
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
                        playList(list, 0);
                    }, function () { Lampa.Noty.show('تعذر الاتصال بالسيرفر'); });
                },
                onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
            });
        }, function () { Lampa.Noty.show('تعذر جلب الحلقات'); });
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
                if (!row) { done({ results: [] }); return; }
                fetchCatalog(row, page, function (cards) {
                    done({ results: cards, page: page, total_pages: (cards && cards.length) ? page + 1 : page });
                }, function () { done({ results: [] }); });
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
        var label = a.type === 'series' ? 'الحلقات' : 'شغل';
        var btn = $('<div class="full-start__button selector view--ardaily"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>' + label + '</span></div>');
        btn.on('hover:enter', function () {
            if (a.type === 'series') openEpisodes(a, movie.title || movie.name);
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
        if (!addRows()) return false;
        earlyDone = true;
        return true;
    }
    if (!bootEarly()) {
        var tries = 0;
        var timer = setInterval(function () {
            tries++;
            if (bootEarly() || tries > 300) clearInterval(timer);
        }, 200);
    }

    if (window.appready) init();
    else Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
})();
