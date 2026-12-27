/*!
 * SaidTV: external Stremio-style catalog + stream sources (ES5, Tizen 3.0 safe).
 *
 * Three kinds of source, each one object in DEFAULT_CONFIG (or window.__SAIDTV_EXT_CONFIG):
 *
 *  1) kind: 'stremio' (default) — any Stremio-style add-on:
 *       /catalog/<type>/<catalog>.json  ->  { metas: [ { id, type, name, poster, ... } ] }
 *       /stream/<type>/<id>.json        ->  { streams: [ { name, title, url, headers, ... } ] }
 *
 *  2) kind: 'archive' — archive.org (search API + metadata):
 *       row: { query: 'mediatype:movies AND ...', sort: 'addeddate desc' }
 *       catalog: https://archive.org/advancedsearch.php?q=...&output=json
 *       stream:  https://archive.org/metadata/<id> -> direct mp4 files
 *
 *  3) kind: 'm3u' — an IPTV playlist (Free-TV/IPTV, iptv-org):
 *       row: { url: 'https://...playlist.m3u8', limit: 40 }
 *       every channel becomes one card with one HLS stream.
 *       Entries that need a Referer header are skipped (the TV cannot send headers).
 *
 * What it does for every source:
 *   - turns catalog items into real Lampa cards (Arabic title as-is, poster, background, year, rating);
 *   - keeps JPEG/PNG posters only: a .webp/.svg (or unknown-type) poster goes through wsrv.nl with output=jpg;
 *   - ignores the per-stream headers block (the TV cannot send headers; the URLs are fetched with a plain GET);
 *   - keeps only streams that can play on the TV (direct MP4 first, allowed HLS hosts only);
 *   - drops every item that has no playable stream, so no row shows a dead grey card;
 *   - orders streams by quality first (4K/2160 > 1080 > 720 > 480 > 360), MP4 before HLS at the same quality;
 *   - adds a Play button on the film page and plays the best stream straight away;
 *   - caches rows and stream lookups on the device so the second start is instant.
 */
(function () {
    'use strict';
    if (window.__SAIDTV_EXT) return;
    window.__SAIDTV_EXT = true;

    var SRC = 'ext';
    var CACHE_PREFIX = 'saidtv_ext_v1_';
    var ROW_TTL = 6 * 3600 * 1000;
    var STREAM_TTL = 6 * 3600 * 1000;
    var DEAD_TTL = 2 * 3600 * 1000;
    var PAGE_SIZE = 24;
    var ARCHIVE_PAGE = 50;
    var DEFAULT_LIMIT = 12;
    var DEFAULT_MAX_PROBE = 24;
    var CONCURRENCY = 4;
    var MAX_REQUESTS = 6;
    var REQ_TIMEOUT = 8000;

    /* HLS plays only on the hosts verified headerless on Tizen 3.0 */
    var HLS_HOSTS = [
        'cloudcdn.casa', 'brqz.online', 'artrk.online', '1vid.online', 'cdnz.quest', 'vdesk.live',
        'krtoonzaman.albranmaze7.workers.dev'
    ];

    /* ---------------- configuration ---------------- */

    /* SaidTV: rows whose every stream failed the Tizen probe are removed from this copy (doc/ext-probe.json). */
var DEFAULT_CONFIG = [{
        id: 'ako',
        name: 'AKO',
        base: 'https://akotv.sweenyxq.me',
        catalogTpl: '/catalog/{type}/{catalog}.json',
        pageTpl: '/catalog/{type}/{catalog}/skip={skip}.json',
        searchTpl: '/catalog/{type}/{catalog}/search={q}.json',
        streamTpl: '/stream/{type}/{id}.json',
        /* providers that need an Iraqi ISP / never play here */
        blockedProviders: ['cinemana', 'cee.buzz', 'ceebuzz'],
        allowHls: false,
        hlsHosts: HLS_HOSTS,
        rows: [
            { key: 'ako_ar_movies', title: 'أفلام عربية جديدة', type: 'movie', catalog: 'shoofvod-movies', index: 20 },
            { key: 'ako_ar_series', title: 'مسلسلات عربية جديدة', type: 'series', catalog: 'shoofvod-series', index: 21 },
            { key: 'ako_tr_movies', title: 'أفلام تركية مترجمة', type: 'movie', catalog: 'esheeeq-movies', index: 22 },
            { key: 'ako_tr_series', title: 'مسلسلات تركية مترجمة', type: 'series', catalog: 'esheeeq-series', index: 23 },
            /* Egyptian / Arabic films & series (Akwam) and foreign films subtitled in Arabic (TopCinema) */
            { key: 'ako_akwam_movies', title: 'أفلام مصرية وعربية وأجنبية', type: 'movie', catalog: 'akwam-arabic-movies', index: 24, limit: 10, maxProbe: 20, budget: 16000 },
            { key: 'ako_akwam_series', title: 'مسلسلات مصرية وعربية', type: 'series', catalog: 'akwam-arabic-series', index: 25, limit: 10, maxProbe: 20, budget: 16000 },
            { key: 'ako_topcinema_movies', title: 'أفلام أجنبية مترجمة HD', type: 'movie', catalog: 'topcinema-movies', index: 26, limit: 10, maxProbe: 20, budget: 16000 }
        ]
    }, {
        id: 'nuvio',
        name: 'Arabic Nuvio',
        base: 'https://arabic-nuvio-addon.arabic-nuvio.workers.dev',
        catalogTpl: '/catalog/{type}/{catalog}.json',
        pageTpl: '/catalog/{type}/{catalog}/skip={skip}.json',
        searchTpl: '/catalog/{type}/{catalog}/search={q}.json',
        streamTpl: '/stream/{type}/{id}.json',
        blockedProviders: ['cinemana', 'cee.buzz', 'ceebuzz'],
        allowHls: false,
        hlsHosts: HLS_HOSTS,
        rows: [
            /* 3isk (3shq.net + 3iskk.xyz): foreign & Turkish films/series subtitled in Arabic */
            { key: 'nuv_3isk_movies', title: 'أفلام أجنبية وتركية مترجمة (3isk)', type: 'movie', catalog: 'src_3isk_movies', index: 27, limit: 10, maxProbe: 24, budget: 16000 },
            { key: 'nuv_3isk_series', title: 'مسلسلات تركية مترجمة (3isk)', type: 'series', catalog: 'src_3isk_series', index: 28, limit: 10, maxProbe: 24, budget: 16000 },
            /* ShoofLive (shooflive.watch) */
        ]
    }, {
        id: 'arch',
        name: 'Archive.org',
        kind: 'archive',
        base: 'https://archive.org',
        rows: [
            { key: 'arch_ma_movies', title: 'أفلام مغربية', type: 'movie', query: 'mediatype:movies AND subject:مغربي AND title:فيلم', sort: 'addeddate desc', index: 32, limit: 10, maxProbe: 16, budget: 20000 },
            { key: 'arch_ar_movies', title: 'أفلام عربية', type: 'movie', query: 'mediatype:movies AND title:فيلم AND (title:مصري OR title:مصرية OR title:عربي OR title:عربية OR title:سوري OR title:سورية OR title:لبناني OR title:خليجي)', sort: 'addeddate desc', index: 34, limit: 10, maxProbe: 16, budget: 20000 },
            { key: 'arch_ar_series', title: 'مسلسلات عربية', type: 'movie', query: 'mediatype:movies AND (title:مسلسل OR title:مسلسلات) AND (title:عربي OR title:عربية OR title:مصري OR title:مصرية OR title:سوري OR title:سورية OR title:مغربي)', sort: 'addeddate desc', index: 35, limit: 10, maxProbe: 16, budget: 20000 },
            { key: 'arch_ar_plays', title: 'مسرحيات عربية', type: 'movie', query: 'mediatype:movies AND (title:مسرحية OR title:مسرحيات)', sort: 'addeddate desc', index: 36, limit: 10, maxProbe: 16, budget: 20000 },
            { key: 'arch_foreign', title: 'أفلام أجنبية مترجمة', type: 'movie', query: 'mediatype:movies AND (title:مترجم OR title:مترجمة) AND (title:فيلم OR title:مسلسل)', sort: 'addeddate desc', index: 37, limit: 10, maxProbe: 16, budget: 20000 },
            { key: 'arch_docs', title: 'وثائقيات', type: 'movie', query: 'mediatype:movies AND (title:وثائقي OR title:وثائقية OR title:وثائقيات) AND (language:Arabic OR subject:documentary)', sort: 'addeddate desc', index: 38, limit: 10, maxProbe: 16, budget: 20000 }
        ]
    }, {
        id: 'krtoon',
        name: 'كرتون زمان',
        base: 'https://krtoonzaman.albranmaze7.workers.dev',
        catalogTpl: '/catalog/{type}/{catalog}.json',
        pageTpl: '/catalog/{type}/{catalog}/skip={skip}.json',
        searchTpl: '/catalog/{type}/{catalog}/search={q}.json',
        streamTpl: '/stream/{type}/{id}.json',
        blockedProviders: ['cinemana', 'cee.buzz'],
        allowHls: false,
        hlsHosts: HLS_HOSTS,
        rows: [
        ]
    }, {
        id: 'chftv',
        name: 'Free-TV/IPTV',
        kind: 'm3u',
        base: 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/',
        rows: [
            { key: 'ch_ftv_uae', title: 'قنوات الإمارات', type: 'movie', url: 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_united_arab_emirates.m3u8', index: 43, limit: 40 },
            { key: 'ch_ftv_saudi', title: 'قنوات السعودية', type: 'movie', url: 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_saudi_arabia.m3u8', index: 44, limit: 40 },
            { key: 'ch_ftv_egypt', title: 'قنوات مصر', type: 'movie', url: 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_egypt.m3u8', index: 45, limit: 40 },
            { key: 'ch_ftv_qatar', title: 'قنوات قطر', type: 'movie', url: 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_qatar.m3u8', index: 46, limit: 30 },
            { key: 'ch_ftv_lebanon', title: 'قنوات لبنان', type: 'movie', url: 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_lebanon.m3u8', index: 47, limit: 30 },
            { key: 'ch_ftv_turkey', title: 'قنوات تركيا', type: 'movie', url: 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_turkey.m3u8', index: 49, limit: 30 },
            { key: 'ch_ftv_news', title: 'أخبار عربية', type: 'movie', url: 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_zz_news_ar.m3u8', index: 51, limit: 30 },
        ]
    }, {
        id: 'chorg',
        name: 'iptv-org',
        kind: 'm3u',
        base: 'https://iptv-org.github.io/iptv/',
        rows: [
            { key: 'ch_org_ar', title: 'قنوات عربية (iptv-org)', type: 'movie', url: 'https://iptv-org.github.io/iptv/languages/ara.m3u', index: 53, limit: 60 },
            { key: 'ch_org_ma', title: 'قنوات مغربية (iptv-org)', type: 'movie', url: 'https://iptv-org.github.io/iptv/countries/ma.m3u', index: 54, limit: 30 }
        ]
    }];

    var SOURCES = [];
    var ROWS_BY_KEY = {};

    function setupConfig() {
        var i, j, s, src, merged, user = window.__SAIDTV_EXT_CONFIG;
        var list = DEFAULT_CONFIG.slice(0);
        if (user && typeof user.length === 'number') {
            for (i = 0; i < user.length; i++) {
                s = user[i];
                if (!s || !s.id) continue;
                merged = null;
                for (j = 0; j < list.length; j++) {
                    if (list[j].id === s.id) { merged = j; break; }
                }
                if (merged === null) list.push(s);
                else {
                    src = list[merged];
                    for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) src[k] = s[k];
                }
            }
        }
        SOURCES = [];
        ROWS_BY_KEY = {};
        for (i = 0; i < list.length; i++) {
            src = list[i];
            if (!src || src.enabled === false) continue;
            if (!src.base) continue;
            src.kind = src.kind || 'stremio';
            if (!src.hlsHosts) src.hlsHosts = HLS_HOSTS;
            src.catalogTpl = src.catalogTpl || '/catalog/{type}/{catalog}.json';
            src.pageTpl = src.pageTpl || '/catalog/{type}/{catalog}/skip={skip}.json';
            src.searchTpl = src.searchTpl || '/catalog/{type}/{catalog}/search={q}.json';
            src.streamTpl = src.streamTpl || '/stream/{type}/{id}.json';
            src.rows = src.rows || [];
            SOURCES.push(src);
            for (j = 0; j < src.rows.length; j++) {
                var r = src.rows[j];
                if (!r || !r.key) continue;
                r._src = src;
                ROWS_BY_KEY[src.id + ':' + r.key] = r;
            }
        }
    }

    function sourceById(id) {
        var i;
        for (i = 0; i < SOURCES.length; i++) if (SOURCES[i].id === id) return SOURCES[i];
        return null;
    }

    /* ---------------- storage ---------------- */

    function storeGetRaw(k) {
        try {
            if (window.Lampa && Lampa.Storage) {
                var v = Lampa.Storage.get(k, '');
                return (typeof v === 'string' && v) ? v : '';
            }
        } catch (e) { }
        try { return window.localStorage.getItem(k) || ''; } catch (e2) { return ''; }
    }

    function storeSetRaw(k, v) {
        try {
            if (window.Lampa && Lampa.Storage) { Lampa.Storage.set(k, v); return; }
        } catch (e) { }
        try { window.localStorage.setItem(k, v); } catch (e2) { }
    }

    function cacheGet(k) {
        var raw = storeGetRaw(CACHE_PREFIX + k);
        if (!raw) return null;
        try {
            var v = JSON.parse(raw);
            return (v && typeof v === 'object') ? v : null;
        } catch (e) { return null; }
    }

    function cacheSet(k, v) {
        try { storeSetRaw(CACHE_PREFIX + k, JSON.stringify(v)); } catch (e) { }
    }

    function hashStr(s) {
        var h = 5381, i = 0;
        s = String(s || '');
        for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
        return (h < 0 ? -h : h).toString(36);
    }

    /* ---------------- http queue ---------------- */

    var qJobs = [];
    var qActive = 0;

    function enqueue(url, timeout, cb) {
        qJobs.push({ url: url, timeout: timeout, cb: cb, text: false });
        pumpQueue();
    }

    function enqueueText(url, timeout, cb) {
        qJobs.push({ url: url, timeout: timeout, cb: cb, text: true });
        pumpQueue();
    }

    function pumpQueue() {
        while (qActive < MAX_REQUESTS && qJobs.length) {
            (function (job) {
                qActive++;
                xhrGet(job.url, job.timeout, function (err, data) {
                    qActive--;
                    try { job.cb(err, data); } catch (e) { }
                    pumpQueue();
                }, job.text);
            })(qJobs.shift());
        }
    }

    function xhrGet(url, timeout, cb, asText) {
        var x = null, done = false;
        function fin(err, data) {
            if (done) return;
            done = true;
            cb(err, data);
        }
        try { x = new XMLHttpRequest(); } catch (e) { fin('xhr'); return; }
        try { x.open('GET', url, true); } catch (e2) { fin('open'); return; }
        try { x.timeout = timeout || REQ_TIMEOUT; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300) {
                if (asText) { fin(null, x.responseText); return; }
                try { fin(null, JSON.parse(x.responseText)); } catch (e4) { fin('json'); }
            } else fin('http ' + x.status);
        };
        x.onerror = function () { fin('net'); };
        x.ontimeout = function () { fin('timeout'); };
        try { x.send(); } catch (e5) { fin('send'); }
    }

    /* ---------------- helpers ---------------- */

    function trim(s) { return String(s === undefined || s === null ? '' : s).replace(/^\s+|\s+$/g, ''); }

    function fillTpl(tpl, map) {
        return String(tpl || '').replace(/\{([a-z0-9_]+)\}/gi, function (all, k) {
            var v = map[k];
            if (v === undefined || v === null) return '';
            return encodeURIComponent(String(v));
        });
    }

    function absUrl(src, path) {
        path = String(path || '');
        if (/^https?:\/\//i.test(path)) return path;
        var base = String(src.base || '').replace(/\/+$/, '');
        if (path.charAt(0) !== '/') path = '/' + path;
        return base + path;
    }

    function normType(t) {
        t = String(t || '').toLowerCase();
        return (t === 'series' || t === 'tv' || t === 'show') ? 'series' : 'movie';
    }

    function catalogUrl(src, row, skip) {
        if (src.kind === 'archive') return archiveSearchUrl(row, skip);
        if (src.kind === 'm3u') return String(row.url || '');
        var tpl = (skip && skip > 0 && src.pageTpl) ? src.pageTpl : src.catalogTpl;
        return absUrl(src, fillTpl(tpl, { type: normType(row.type), catalog: row.catalog, skip: skip || 0 }));
    }

    function searchUrl(src, row, q) {
        return absUrl(src, fillTpl(src.searchTpl, { type: normType(row.type), catalog: row.catalog, q: q }));
    }

    function streamUrlFor(src, type, id) {
        return absUrl(src, fillTpl(src.streamTpl, { type: normType(type), id: id }));
    }

    /* JPEG/PNG only: Tizen 3.0 cannot decode WebP; webp, svg and unknown extensions go through wsrv.nl as jpg */
    function jpgUrl(url, w) {
        url = trim(url);
        if (!url) return '';
        if (!/^https?:\/\//i.test(url)) return url;
        if (/wsrv\.nl/i.test(url)) return url;
        var path = url.split('#')[0].split('?')[0].toLowerCase();
        if (/\.(jpe?g|png)$/.test(path)) return url;
        return 'https://wsrv.nl/?url=' + encodeURIComponent(url) + '&w=' + (w || 300) + '&output=jpg&q=80';
    }

    function hostOf(u) {
        var m = String(u || '').match(/^[a-z]+:\/\/([^\/:?#]+)/i);
        return m ? m[1].toLowerCase() : '';
    }

    function extOfUrl(u) {
        var p = String(u || '').split('#')[0].split('?')[0].toLowerCase();
        var m = p.match(/\.([a-z0-9]{2,5})$/);
        return m ? m[1] : '';
    }

    function hostIn(host, list) {
        var i;
        if (!list || !list.length) return false;
        for (i = 0; i < list.length; i++) {
            var d = String(list[i] || '').toLowerCase();
            if (!d) continue;
            if (host === d) return true;
            if (host.length > d.length && host.slice(-(d.length + 1)) === '.' + d) return true;
        }
        return false;
    }

    function qualityOf(s) {
        var t = String((s && s.name || '') + ' ' + (s && s.title || '') + ' ' + ((s && s.behaviorHints && s.behaviorHints.filename) || ''));
        if (/2160p|\b4k\b|\buhd\b/i.test(t)) return 2160;
        if (/1080p?|\bfhd\b/i.test(t)) return 1080;
        if (/720p?|\bhd\b/i.test(t)) return 720;
        if (/480p?/i.test(t)) return 480;
        if (/360p?/i.test(t)) return 360;
        if (/240p?/i.test(t)) return 240;
        return 0;
    }

    function providerOf(s) {
        var n = String(s && s.name || '');
        var p = n.split('•');
        return trim(p.length ? p[0] : n);
    }

    function usableStream(src, s) {
        if (!s || !s.url) return false;
        var u = trim(s.url);
        if (!/^https?:\/\//i.test(u)) return false;
        var hay = String((s.name || '') + ' ' + (s.title || '') + ' ' + ((s.behaviorHints && s.behaviorHints.filename) || '')).toLowerCase();
        var blocked = src.blockedProviders || [], i;
        for (i = 0; i < blocked.length; i++) {
            if (blocked[i] && hay.indexOf(String(blocked[i]).toLowerCase()) >= 0) return false;
        }
        var ext = extOfUrl(u);
        if (ext === 'mp4' || ext === 'm4v') return true;
        if (ext === 'm3u8' || /\.m3u8(\?|$)/i.test(u)) {
            if (src.allowHls === true) return true;
            if (src.hlsHosts && src.hlsHosts.length) return hostIn(hostOf(u), src.hlsHosts);
            return false;
        }
        if (ext === 'webm' || ext === 'mkv' || ext === 'avi' || ext === 'mov') return false;
        /* no extension: only when the stream itself says it is a direct mp4 */
        if (/direct mp4|\[mp4\]/i.test(hay) && !/hls/i.test(hay)) return true;
        return false;
    }

    function streamLabel(s) {
        var name = trim(String(s.name || '').replace(/\[|\]/g, '').replace(/\s+/g, ' '));
        var q = qualityOf(s);
        var bits = [];
        if (name) bits.push(name);
        if (q) bits.push(q + 'p');
        var hay = String((s.name || '') + ' ' + (s.title || ''));
        if (/hls|m3u8/i.test(hay)) bits.push('HLS');
        else if (/mp4/i.test(hay)) bits.push('MP4');
        var out = bits.join(' · ');
        return (out || 'مصدر').slice(0, 90);
    }

    function pickStreams(src, raw) {
        var list = [], seen = {}, i, s, u, isHls;
        if (!raw || typeof raw.length !== 'number') return list;
        for (i = 0; i < raw.length; i++) {
            s = raw[i];
            if (!usableStream(src, s)) continue;
            u = trim(s.url);
            if (seen[u]) continue;
            seen[u] = 1;
            isHls = extOfUrl(u) === 'm3u8' || /\.m3u8(\?|$)/i.test(u);
            list.push({
                title: streamLabel(s),
                url: u,
                quality: qualityOf(s),
                format: isHls ? 'hls' : 'mp4',
                provider: providerOf(s)
            });
        }
        list.sort(function (a, b) {
            return scoreStream(b) - scoreStream(a);
        });
        return list;
    }

    /* quality first: 4K/2160 > 1080 > 720 > 480 > 360; at equal quality a direct MP4 beats HLS */
    function scoreStream(x) {
        var q = x.quality || 0;
        var sc = q * 10;
        if (x.format === 'mp4') sc += 50;
        if (/auto/i.test(x.title || '')) sc += 3;
        return sc;
    }

    /* ---------------- archive.org (kind: 'archive') ---------------- */

    function archiveSearchUrl(row, skip) {
        var rows = ARCHIVE_PAGE;
        var page = Math.floor((skip || 0) / rows) + 1;
        var sort = row.sort || 'addeddate desc';
        return 'https://archive.org/advancedsearch.php?q=' + encodeURIComponent(row.query || '') +
            '&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year&rows=' + rows +
            '&page=' + page + '&output=json&sort%5B%5D=' + encodeURIComponent(sort);
    }

    function archiveMetas(data) {
        var docs = data && data.response && data.response.docs;
        var out = [], i, d, title;
        if (!docs || !docs.length) return out;
        for (i = 0; i < docs.length; i++) {
            d = docs[i];
            if (!d || !d.identifier) continue;
            title = d.title;
            if (title && typeof title === 'object') title = title[0];
            title = trim(title || d.identifier);
            out.push({
                id: 'ia:' + d.identifier,
                type: 'movie',
                name: title,
                poster: 'https://archive.org/services/img/' + encodeURIComponent(d.identifier),
                year: d.year
            });
        }
        return out;
    }

    function archiveStreams(data, aid) {
        var files = (data && data.files) || [], out = [], seen = {}, i, f, n, size, h, q, url;
        for (i = 0; i < files.length; i++) {
            f = files[i];
            if (!f || !f.name) continue;
            n = String(f.name);
            if (n.indexOf('/') >= 0) continue; /* thumbs and subfolders */
            if (!/\.(mp4|m4v)$/i.test(n)) continue;
            size = parseInt(f.size, 10) || 0;
            if (size && (size < 12 * 1024 * 1024 || size > 2600 * 1024 * 1024)) continue;
            if (seen[n]) continue;
            seen[n] = 1;
            h = parseInt(f.height, 10) || 0;
            q = h >= 2160 ? 2160 : h >= 1080 ? 1080 : h >= 720 ? 720 : h >= 480 ? 480 : h >= 360 ? 360 : 0;
            if (!q) q = qualityOf({ name: n });
            url = 'https://archive.org/download/' + encodeURIComponent(aid) + '/' + encodeURIComponent(n).replace(/%2F/gi, '/');
            out.push({
                title: trim(n.replace(/\.[a-z0-9]+$/i, '')) + (q ? ' · ' + q + 'p' : '') + (size ? ' · ' + Math.round(size / 1048576) + ' MB' : ''),
                url: url,
                quality: q,
                format: 'mp4',
                provider: 'archive',
                size: size
            });
        }
        out.sort(function (a, b) {
            var d = scoreStream(b) - scoreStream(a);
            if (d) return d;
            return (b.size || 0) - (a.size || 0);
        });
        return out;
    }

    /* ---------------- m3u playlists (kind: 'm3u') ---------------- */

    function commaOutsideQuotes(s) {
        var inQ = false, pos = -1, i, ch;
        for (i = 0; i < s.length; i++) {
            ch = s.charAt(i);
            if (ch === '"') inQ = !inQ;
            else if (ch === ',' && !inQ) pos = i;
        }
        return pos >= 0 ? s.slice(pos + 1) : '';
    }

    function parseM3u(text) {
        var lines = String(text || '').replace(/\uFEFF/g, '').split(/\r?\n/);
        var out = [], cur = null, i, line, attrs, re, mm, name;
        for (i = 0; i < lines.length; i++) {
            line = trim(lines[i]);
            if (!line) continue;
            if (line.toUpperCase().indexOf('#EXTINF') === 0) {
                cur = { info: line, referrer: /http-referrer/i.test(line), attrs: {} };
                continue;
            }
            if (line.indexOf('#EXTVLCOPT') === 0) {
                if (cur && /http-referrer/i.test(line)) cur.referrer = true;
                continue;
            }
            if (line.charAt(0) === '#') continue;
            if (!cur) continue;
            if (!/^https?:\/\//i.test(line)) { cur = null; continue; }
            attrs = cur.attrs;
            re = /([a-zA-Z0-9_-]+)="([^"]*)"/g;
            while ((mm = re.exec(cur.info))) attrs[mm[1].toLowerCase()] = mm[2];
            name = trim(commaOutsideQuotes(cur.info));
            if (!name) name = attrs['tvg-name'] || '';
            out.push({
                name: name,
                logo: attrs['tvg-logo'] || '',
                group: attrs['group-title'] || '',
                tvg: attrs['tvg-id'] || '',
                url: line,
                referrer: cur.referrer
            });
            cur = null;
        }
        return out;
    }

    function m3uCards(src, row, text) {
        var entries = parseM3u(text), cards = [], i, e, name, clean, logo, q, url, id, limit;
        limit = row.limit || 50;
        for (i = 0; i < entries.length && cards.length < limit; i++) {
            e = entries[i];
            if (!e.url || e.referrer) continue; /* a Referer cannot be sent from the TV */
            name = trim(e.name);
            if (!name) continue;
            q = qualityOf({ name: name });
            clean = trim(name.replace(/\s*\(\d{3,4}p\)\s*$/i, '')) || name;
            logo = jpgUrl(e.logo, 200);
            url = e.url;
            id = 'tv_' + hashStr(e.tvg + '|' + name + '|' + url);
            cards.push({
                id: id,
                title: clean,
                poster: logo,
                img: logo,
                background_image: jpgUrl(e.logo, 400),
                overview: e.group || '',
                release_date: '',
                vote_average: 0,
                source: SRC,
                method: 'movie',
                ext: {
                    s: src.id,
                    t: 'movie',
                    id: id,
                    name: clean,
                    poster: e.logo || '',
                    streams: [{
                        title: clean + (q ? ' · ' + q + 'p' : '') + ' · HLS',
                        url: url,
                        quality: q,
                        format: 'hls',
                        provider: e.group || 'TV'
                    }]
                }
            });
        }
        return cards;
    }

    /* ---------------- stream lookup ---------------- */

    var pendingStreams = {};

    function streamCacheKey(src, type, id) {
        return 's_' + src.id + '_' + normType(type) + '_' + hashStr(normType(type) + ':' + id) + '_' + String(id).length;
    }

    function fetchStreams(src, type, id, cb) {
        type = normType(type);
        id = String(id || '');
        if (!src || !id) { cb([]); return; }
        var key = streamCacheKey(src, type, id);
        var cached = cacheGet(key);
        if (cached && typeof cached.t === 'number') {
            var ttl = (cached.list && cached.list.length) ? STREAM_TTL : DEAD_TTL;
            if (Date.now() - cached.t < ttl) { cb(cached.list || []); return; }
        }
        if (pendingStreams[key]) { pendingStreams[key].push(cb); return; }
        pendingStreams[key] = [cb];
        var timeout = Math.min(REQ_TIMEOUT, (src.timeouts && src.timeouts.stream) || REQ_TIMEOUT);

        function done(list) {
            cacheSet(key, { t: Date.now(), list: list });
            var cbs = pendingStreams[key] || [];
            delete pendingStreams[key];
            for (var i = 0; i < cbs.length; i++) { try { cbs[i](list); } catch (e) { } }
        }

        if (src.kind === 'archive') {
            var aid = id.indexOf('ia:') === 0 ? id.slice(3) : id;
            enqueueText('https://archive.org/metadata/' + encodeURIComponent(aid), timeout, function (err, text) {
                var list = [];
                if (!err && text) {
                    try { list = archiveStreams(JSON.parse(text), aid); } catch (e) { list = []; }
                }
                done(list);
            });
            return;
        }

        enqueue(streamUrlFor(src, type, id), timeout, function (err, data) {
            var list = [];
            if (!err && data) list = pickStreams(src, data.streams || []);
            done(list);
        });
    }

    /* ---------------- catalog -> cards ---------------- */

    function cardFromMeta(src, meta, row, streams) {
        if (!meta || !meta.id) return null;
        var name = trim(meta.name || meta.title || '');
        if (!name) return null;
        var type = normType(meta.type || (row && row.type));
        var poster = meta.poster || meta.landscapePoster || '';
        var bg = meta.background || meta.landscapePoster || poster;
        var card = {
            id: String(meta.id),
            title: name,
            poster: jpgUrl(poster, 300),
            img: jpgUrl(poster, 300),
            background_image: jpgUrl(bg, 600),
            overview: trim(meta.description || meta.overview || ''),
            release_date: trim(meta.releaseInfo || meta.year || meta.released || ''),
            vote_average: parseFloat(meta.imdbRating || meta.rating || 0) || 0,
            source: SRC,
            method: type === 'series' ? 'tv' : 'movie',
            ext: {
                s: src.id,
                t: type,
                id: String(meta.id),
                name: name,
                poster: poster,
                streams: streams || []
            }
        };
        if (type === 'series') {
            card.name = name;
            card.first_air_date = card.release_date;
        }
        if (meta.imdb_id) card.imdb_id = meta.imdb_id;
        if (meta.genres && typeof meta.genres.length === 'number' && meta.genres.length) {
            var gs = [];
            for (var i = 0; i < meta.genres.length; i++) {
                if (typeof meta.genres[i] === 'string') gs.push({ name: meta.genres[i] });
            }
            if (gs.length) { card.genres = gs; card.ext.genres = meta.genres.slice(0); }
        }
        return card;
    }

    /* ---------------- probing, with memory ----------------
       A card is painted only after its stream has answered a real request: a 2 KB range read of the file, or the
       first bytes of an m3u8. The answer is remembered so a second launch does not ask again, and a host that keeps
       failing is left alone for a while instead of being hammered. Everything here is bounded: a per-launch cap, a
       short timeout, and no retry loop. */

    var PROBE_OK_TTL = 6 * 3600 * 1000;
    var PROBE_BAD_TTL = 30 * 60 * 1000;
    var HOST_BACKOFF = 10 * 60 * 1000;
    var PROBE_CAP = 40;
    var PROBE_TIMEOUT = 6000;
    var probesThisLaunch = 0;

    function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
    function readMap(k) { try { var v = JSON.parse(lsGet(k) || '{}'); return (v && typeof v === 'object') ? v : {}; } catch (e) { return {}; } }
    function writeMap(k, m) {
        try {
            var keys = [], i;
            for (i in m) if (Object.prototype.hasOwnProperty.call(m, i)) keys.push(i);
            if (keys.length > 400) { for (i = 0; i < keys.length - 400; i++) delete m[keys[i]]; }
        } catch (e) { }
        lsSet(k, JSON.stringify(m));
    }

    var PROBE_KEY = 'saidtv_probe_v1';
    var HOST_KEY = 'saidtv_hostfail_v1';
    var LAST_KEY = 'saidtv_last_v1';

    function hostBlocked(h) {
        var m = readMap(HOST_KEY), v = m[h];
        if (!v) return false;
        if (Date.now() - v.t > HOST_BACKOFF) { delete m[h]; writeMap(HOST_KEY, m); return false; }
        return (v.n || 0) >= 3;
    }

    function noteHost(h, ok) {
        var m = readMap(HOST_KEY);
        if (ok) { delete m[h]; }
        else { var v = m[h] || { n: 0, t: 0 }; v.n = (v.n || 0) + 1; v.t = Date.now(); m[h] = v; }
        writeMap(HOST_KEY, m);
    }

    function rememberedFor(title) {
        try { var m = readMap(LAST_KEY); return m[String(title || '')] || ''; } catch (e) { return ''; }
    }

    function rememberFor(title, url) {
        try {
            var m = readMap(LAST_KEY);
            if (title && url) m[String(title)] = url;
            writeMap(LAST_KEY, m);
        } catch (e) { }
    }

    function probeMedia(url, cb) {
        var done = false;
        function fin(ok) { if (done) return; done = true; cb(!!ok); }
        if (!url || !/^https?:\/\//i.test(url)) return fin(false);
        var cache = readMap(PROBE_KEY), hit = cache[url];
        if (hit && (Date.now() - hit.t) < (hit.ok ? PROBE_OK_TTL : PROBE_BAD_TTL)) return fin(hit.ok);
        var h = hostOf(url);
        if (hostBlocked(h)) return fin(false);
        if (probesThisLaunch >= PROBE_CAP) return fin(false);
        probesThisLaunch++;
        var x = null;
        try { x = new XMLHttpRequest(); } catch (e) { return fin(false); }
        try { x.open('GET', url, true); } catch (e2) { return fin(false); }
        try { x.timeout = PROBE_TIMEOUT; } catch (e3) { }
        try { x.setRequestHeader('Range', 'bytes=0-2047'); } catch (e4) { }
        x.onload = function () {
            var ok = (x.status === 200 || x.status === 206) && (x.responseText || '').length > 0;
            cache[url] = { ok: ok, t: Date.now() };
            writeMap(PROBE_KEY, cache);
            noteHost(h, ok);
            fin(ok);
        };
        x.onerror = function () {
            cache[url] = { ok: false, t: Date.now() };
            writeMap(PROBE_KEY, cache);
            noteHost(h, false);
            fin(false);
        };
        x.ontimeout = x.onerror;
        try { x.send(); } catch (e5) { fin(false); }
    }

    /* the first stream that answers wins; the one that worked last time is tried first */
    function firstPlayable(title, list, cb) {
        if (!list || !list.length) return cb(null);
        var ordered = list.slice(0), last = rememberedFor(title), i;
        if (last) {
            for (i = 0; i < ordered.length; i++) {
                if (ordered[i].url === last) { ordered.splice(i, 1); ordered.unshift(list[i]); break; }
            }
        }
        var idx = 0;
        (function next() {
            if (idx >= ordered.length) return cb(null);
            var s = ordered[idx++];
            probeMedia(s.url, function (ok) {
                if (!ok) return next();
                rememberFor(title, s.url);
                cb(s);
            });
        })();
    }

    /* Validate a catalog page and keep only cards with at least one playable stream.
       Results keep catalog order; probing stops once `limit` playable cards are found or the budget ends. */
    function validateMetas(src, row, metas, cb) {
        var limit = row.limit || DEFAULT_LIMIT;
        var maxProbe = Math.min(metas.length, row.maxProbe || DEFAULT_MAX_PROBE);
        var out = [];
        var next = 0, active = 0, found = 0, done = false;
        var budget = row.budget || 15000;
        var deadline = Date.now() + budget;
        var watchdog = null;

        function finish() {
            if (done) return;
            done = true;
            if (watchdog) { clearTimeout(watchdog); watchdog = null; }
            var res = [], i;
            for (i = 0; i < maxProbe && res.length < limit; i++) {
                if (out[i]) res.push(out[i]);
            }
            cb(res);
        }

        function launch() {
            if (done) return;
            if (Date.now() > deadline) { finish(); return; }
            while (active < CONCURRENCY && next < maxProbe && found < limit) {
                (function (idx) {
                    var meta = metas[idx];
                    active++;
                    fetchStreams(src, meta.type || row.type, meta.id, function (list) {
                        if (done) return;
                        if (list && list.length) {
                            return firstPlayable(meta.name || meta.title || meta.id, list, function (picked) {
                                active--;
                                if (done) return;
                                if (picked) {
                                    var c = cardFromMeta(src, meta, row, [picked]);
                                    if (c) { out[idx] = c; found++; }
                                }
                                if (found >= limit || next >= maxProbe) { if (active === 0) finish(); } else launch();
                            });
                        }
                        active--;
                        if (found >= limit || next >= maxProbe) { if (active === 0) finish(); } else launch();
                    });
                    return;
                    /* old path kept for reference */
                    fetchStreams(src, meta.type || row.type, meta.id, function (list) {
                        active--;
                        if (done) return;
                        if (list && list.length) {
                            var c = cardFromMeta(src, meta, row, list);
                            if (c) { out[idx] = c; found++; }
                        }
                        if (found >= limit || next >= maxProbe) {
                            if (active === 0) finish();
                        } else launch();
                    });
                })(next++);
            }
            if (next >= maxProbe && active === 0) finish();
        }

        if (!maxProbe) { cb([]); return; }
        watchdog = setTimeout(finish, budget + 1200);
        launch();
    }

    /* ---------------- row loading ---------------- */

    var pendingRows = {};

    function rowCacheKey(src, row) { return 'r_' + src.id + '_' + row.key; }

    function lineOf(src, row, cards, metas) {
        if (!cards || !cards.length) return null;
        var pages = 1;
        if (src.kind !== 'archive' && src.kind !== 'm3u' && metas && metas.length >= PAGE_SIZE && row.paged !== false) pages = 2;
        return {
            title: row.title,
            results: cards,
            url: 'ext:' + src.id + ':' + row.key,
            source: SRC,
            row_name: row.key,
            row_title: row.title,
            total_pages: pages
        };
    }

    function loadRow(src, row, cb, force) {
        var ck = rowCacheKey(src, row);
        var cached = cacheGet(ck);
        if (!force && cached && cached.line && (Date.now() - (cached.t || 0)) < ROW_TTL) {
            cb(cached.line);
            return;
        }
        if (pendingRows[ck]) { pendingRows[ck].push(cb); return; }
        pendingRows[ck] = [cb];
        var stale = (cached && cached.line) ? cached.line : null;

        function finish(line) {
            var cbs = pendingRows[ck] || [];
            delete pendingRows[ck];
            if (line) cacheSet(ck, { t: Date.now(), line: line });
            var out = line || stale;
            for (var i = 0; i < cbs.length; i++) { try { cbs[i](out); } catch (e) { } }
        }

        if (src.kind === 'm3u') {
            enqueueText(catalogUrl(src, row, 0), (src.timeouts && src.timeouts.catalog) || REQ_TIMEOUT, function (err, text) {
                if (err || !text) { finish(null); return; }
                var cards = m3uCards(src, row, text);
                finish(cards.length ? lineOf(src, row, cards, null) : null);
            });
            return;
        }

        enqueue(catalogUrl(src, row, 0), (src.timeouts && src.timeouts.catalog) || REQ_TIMEOUT, function (err, data) {
            if (err || !data) { finish(null); return; }
            var metas = (src.kind === 'archive') ? archiveMetas(data) : (data.metas || []);
            if (!metas.length) { finish(null); return; }
            validateMetas(src, row, metas, function (cards) {
                finish(lineOf(src, row, cards, metas));
            });
        });
    }

    /* ---------------- source registration ---------------- */

    function fullMovie(card, ext) {
        var type = normType(ext.t);
        var title = trim(card.title || ext.name || '');
        var movie = {
            id: String(card.id || ext.id),
            title: title,
            original_title: '',
            source: SRC,
            method: type === 'series' ? 'tv' : 'movie',
            poster: card.poster || '',
            img: card.img || card.poster || '',
            background_image: card.background_image || card.poster || '',
            overview: card.overview || '',
            release_date: card.release_date || '',
            vote_average: card.vote_average || 0,
            production_countries: [],
            production_companies: [],
            spoken_languages: [],
            genres: card.genres || [],
            keywords: { keywords: [] },
            credits: { cast: [], crew: [] },
            videos: { results: [] },
            images: { backdrops: [], posters: [] },
            budget: 0,
            revenue: 0,
            vote_count: 0,
            runtime: 0,
            tagline: '',
            original_language: 'ar',
            popularity: 0,
            adult: false,
            ext: ext
        };
        if (type === 'series') {
            movie.name = title;
            movie.first_air_date = card.release_date || '';
        }
        if (card.imdb_id) movie.imdb_id = card.imdb_id;
        return movie;
    }

    var sourceRegistered = false;
    function registerSource() {
        if (sourceRegistered) return true;
        if (!window.Lampa || !Lampa.Api) return false;
        if (!Lampa.Api.sources) Lampa.Api.sources = {};
        Lampa.Api.sources[SRC] = {
            full: function (params, done, fail) {
                var card = (params && params.card) || {};
                var ext = card.ext || (params && params.ext);
                if (!ext || !ext.id) { if (fail) fail(); return; }
                if (!ext.s || !sourceById(ext.s)) { if (fail) fail(); return; }
                done({ movie: fullMovie(card, ext) });
            },
            list: function (params, done) {
                var url = String((params && params.url) || '');
                var rest = url.indexOf('ext:') === 0 ? url.slice(4) : '';
                var cut = rest.indexOf(':');
                var sid = cut >= 0 ? rest.slice(0, cut) : '';
                var rkey = cut >= 0 ? rest.slice(cut + 1) : '';
                var page = parseInt((params && params.page) || 1, 10) || 1;
                var src = sourceById(sid);
                var row = ROWS_BY_KEY[sid + ':' + rkey];
                if (!src || !row) { done({ results: [], page: page, total_pages: page }); return; }
                var skip = (page - 1) * PAGE_SIZE;
                if (src.kind === 'm3u') {
                    enqueueText(catalogUrl(src, row, 0), (src.timeouts && src.timeouts.catalog) || REQ_TIMEOUT, function (err, text) {
                        try { params.page = 999999; } catch (e) { }
                        done({ results: err || !text ? [] : m3uCards(src, row, text), page: page, total_pages: page });
                    });
                    return;
                }
                enqueue(catalogUrl(src, row, skip), (src.timeouts && src.timeouts.catalog) || REQ_TIMEOUT, function (err, data) {
                    if (err || !data) {
                        try { params.page = 999999; } catch (e) { }
                        done({ results: [], page: page, total_pages: page });
                        return;
                    }
                    var metas = (src.kind === 'archive') ? archiveMetas(data) : (data.metas || []);
                    if (!metas.length) {
                        try { params.page = 999999; } catch (e2) { }
                        done({ results: [], page: page, total_pages: page });
                        return;
                    }
                    validateMetas(src, row, metas, function (cards) {
                        var more = src.kind !== 'archive' && metas.length >= PAGE_SIZE;
                        if (!more) { try { params.page = 999999; } catch (e3) { } }
                        done({ results: cards, page: page, total_pages: more ? page + 1 : page });
                    });
                });
            },
            search: function (params, done) {
                var q = trim((params && (params.query || params.q || params.search)) || '');
                if (!q) { done({ results: [], page: 1, total_pages: 1 }); return; }
                var jobs = [], i, j;
                for (i = 0; i < SOURCES.length; i++) {
                    if (SOURCES[i].kind !== 'stremio') continue;
                    for (j = 0; j < SOURCES[i].rows.length; j++) {
                        jobs.push({ src: SOURCES[i], row: SOURCES[i].rows[j] });
                    }
                }
                if (!jobs.length) { done({ results: [], page: 1, total_pages: 1 }); return; }
                var cards = [], seen = {}, jobIdx = 0;
                function nextJob() {
                    if (jobIdx >= jobs.length || cards.length >= 20) {
                        done({ results: cards.slice(0, 20), page: 1, total_pages: 1 });
                        return;
                    }
                    var job = jobs[jobIdx++];
                    enqueue(searchUrl(job.src, job.row, q), (job.src.timeouts && job.src.timeouts.catalog) || REQ_TIMEOUT, function (err, data) {
                        if (err || !data || !data.metas || !data.metas.length) { nextJob(); return; }
                        var row = {
                            key: 'search', title: q, type: job.row.type,
                            limit: 20, maxProbe: 24, budget: 10000
                        };
                        validateMetas(job.src, row, data.metas, function (found) {
                            var a;
                            for (a = 0; a < found.length && cards.length < 20; a++) {
                                var c = found[a];
                                if (c && c.id && !seen[c.id]) { seen[c.id] = 1; cards.push(c); }
                            }
                            nextJob();
                        });
                    });
                }
                nextJob();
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
        sourceRegistered = true;
        return true;
    }

    /* ---------------- play ---------------- */

    function noty(msg) {
        try { if (window.Lampa && Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(msg); } catch (e) { }
    }

    function fixVideo() {
        var n = 0;
        function pass() {
            try {
                var vs = document.querySelectorAll('video'), i;
                for (i = 0; i < vs.length; i++) {
                    var v = vs[i];
                    if (v.getAttribute && v.getAttribute('crossorigin') !== null) {
                        var src = v.getAttribute('src') || v.currentSrc || v.src;
                        try { v.removeAttribute('crossorigin'); } catch (e) { }
                        if (src && v.getAttribute('src') !== src) { try { v.setAttribute('src', src); } catch (e2) { } }
                        try { v.load(); } catch (e3) { }
                        try { v.play(); } catch (e4) { }
                    }
                }
            } catch (e5) { }
        }
        pass();
        var t = setInterval(function () { n++; pass(); if (n > 120) clearInterval(t); }, 150);
    }

    function playStream(item, title) {
        if (!item || !item.url) return;
        var payload = { title: title || item.title || '', url: item.url };
        try {
            if (window.Lampa && Lampa.Player && Lampa.Player.play) Lampa.Player.play(payload);
        } catch (e) {
            try { Lampa.Player.play(item.url); } catch (e2) { }
        }
        try { fixVideo(); } catch (e3) { }
    }

    function playExt(movie, card) {
        var ext = (movie && movie.ext) || (card && card.ext);
        if (!ext) return;
        var src = sourceById(ext.s);
        var title = (movie && (movie.title || movie.name)) || (card && card.title) || ext.name || '';
        function run(list) {
            if (!list || !list.length) { noty('ما لقيتش مصدر خدام لهاد الفيلم'); return; }
            ext.streams = list;
            if (card && card.ext) card.ext.streams = list;
            if (list.length === 1) { playStream(list[0], title); return; }
            var wantList = (normType(ext.t) === 'series');
            if (!wantList) { playStream(list[0], title); return; }
            var items = [], i;
            for (i = 0; i < list.length; i++) items.push({ title: list[i].title, _stream: list[i] });
            try {
                Lampa.Select.show({
                    title: 'المصادر (' + items.length + ')',
                    items: items,
                    onSelect: function (a) {
                        if (a && a._stream) playStream(a._stream, title);
                    },
                    onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
                });
            } catch (e) {
                playStream(list[0], title);
            }
        }
        if (ext.streams && ext.streams.length) { run(ext.streams); return; }
        if (!src) { noty('ما لقيتش مصدر خدام لهاد الفيلم'); return; }
        noty('كنقلب على المصادر...');
        fetchStreams(src, ext.t, ext.id, run);
    }

    /* ---------------- full page Play button ---------------- */

    var fullHooked = false;
    function installFullHook() {
        if (fullHooked) return true;
        if (!window.Lampa || !Lampa.Listener || !Lampa.Listener.follow) return false;
        fullHooked = true;
        Lampa.Listener.follow('full', function (e) {
            try { onFull(e); } catch (err) { }
        });
        return true;
    }

    function addButton(body, movie, card) {
        if (!body || !body.length) return;
        var container = body.find('.buttons--container');
        if (!container.length) return;
        container.find('.view--ext').remove();
        var btn = $('<div class="full-start__button selector view--ext"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>شغّل</span></div>');
        btn.on('hover:enter', function () { playExt(movie, card); });
        btn.on('click', function () { playExt(movie, card); });
        container.append(btn);
    }

    function onFull(e) {
        if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;
        var movie = e.data.movie;
        var card = (e.object && e.object.card) || movie;
        var ext = movie.ext || card.ext;
        if (!ext || !ext.id || ext.s === undefined) return;
        if (!sourceById(ext.s)) return;
        var body = (e.body && e.body.length) ? e.body : ((e.link && e.link.html) ? $(e.link.html) : null);
        if (!body) return;
        addButton(body, movie, card);
        var st = e.link && e.link.items && e.link.items[0];
        if (st && st.emit) { try { st.emit('groupButtons'); } catch (err) { } }
    }

    /* ---------------- rows ---------------- */

    var rowsRegistered = false;
    var rowTries = 0;

    function registerRows() {
        if (rowsRegistered) return true;
        if (!window.Lampa || !Lampa.ContentRows || typeof Lampa.ContentRows.add !== 'function') return false;
        var i, j, src, row, n = 0;
        for (i = 0; i < SOURCES.length; i++) {
            src = SOURCES[i];
            for (j = 0; j < src.rows.length; j++) {
                row = src.rows[j];
                if (!row || !row.key || row.enabled === false) continue;
                (function (s, r, idx) {
                    try {
                        Lampa.ContentRows.add({
                            name: r.key,
                            title: r.title,
                            index: (r.index === undefined ? 20 + idx : r.index),
                            screen: ['main'],
                            call: function (params, screen) {
                                return function (done) {
                                    loadRow(s, r, function (line) {
                                        done(line || { title: r.title, results: [], url: 'ext:' + s.id + ':' + r.key, source: SRC, total_pages: 1 });
                                    });
                                };
                            }
                        });
                        n++;
                    } catch (e) { }
                })(src, row, n);
            }
        }
        rowsRegistered = true;
        return true;
    }

    /* ---------------- boot ---------------- */

    var bootDone = false;
    function boot() {
        if (bootDone) return true;
        if (!window.Lampa) return false;
        var a = registerSource();
        var b = installFullHook();
        var c = registerRows();
        if (a && b && c) {
            bootDone = true;
            return true;
        }
        return false;
    }

    setupConfig();
    if (!boot()) {
        var timer = setInterval(function () {
            rowTries++;
            if (boot() || rowTries > 300) clearInterval(timer);
        }, 200);
    }

    /* exposed for tests and diagnostics only */
    try {
        window.__SAIDTV_EXT_API = {
            sources: SOURCES,
            loadRow: loadRow,
            fetchStreams: fetchStreams,
            pickStreams: pickStreams,
            usableStream: usableStream,
            probeMedia: probeMedia,
            firstPlayable: firstPlayable,
            probeStats: function () { return { probes: probesThisLaunch, cap: PROBE_CAP }; },
            cardFromMeta: cardFromMeta,
            jpgUrl: jpgUrl,
            fullMovie: fullMovie,
            playExt: playExt,
            onFull: onFull,
            parseM3u: parseM3u,
            m3uCards: m3uCards,
            archiveMetas: archiveMetas,
            archiveStreams: archiveStreams,
            archiveSearchUrl: archiveSearchUrl,
            scoreStream: scoreStream
        };
    } catch (e) { }
})();
