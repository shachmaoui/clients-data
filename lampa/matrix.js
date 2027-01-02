/*!
 * Lampa Matrix — أفلام ومسلسلات عربية (أكوام · عرب سيد · إيجي بست · وي سيما) — ES5
 * Opens from the ipTV section: press DOWN on «قنوات» in its left sidebar (or tap the
 * small Matrix chip in the top bar). It reads lampa/matrix-cat.json, shows a poster
 * grid of films / series with a search box, and plays a title when it has a direct
 * link (or a matching title in the line playlist / the archive.org VOD list).
 * It never touches the playlist parser, the player or Lampa's home rows.
 */
(function () {
    'use strict';
    if (window.__MX_PLUGIN) return;
    window.__MX_PLUGIN = true;

    var CAT_URLS = [
        'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/matrix-cat.json',
        'https://shachmaoui.github.io/clients-data/lampa/matrix-cat.json'
    ];
    var VOD_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/extra-vod.json';
    var SITE_NAME = { akwam: 'أكوام', arabseed: 'عرب سيد', egybest: 'إيجي بست', wecima: 'وي سيما' };
    var CTRL = 'mx_ctl';
    var COLS = 3, ROWS = 2, PAGE = COLS * ROWS;

    var M = {
        cat: null, loading: false, urlIdx: 0, error: '',
        open: false, sec: 'films', q: '', results: null,
        gi: 0, zone: 'side', si: 0
    };
    var SIDE = [
        { k: 'films', t: 'أفلام' },
        { k: 'series', t: 'مسلسلات' },
        { k: 'search', t: 'بحث' }
    ];

    var rootEl = null, sideEl = null, bodyEl = null, subEl = null;
    var VOD = null, PMAP = null, plLoading = false;

    function diag(m) { try { if (window.console && console.log) console.log('mx: ' + m); } catch (e) {} }
    function trim(s) { return String(s === undefined || s === null ? '' : s).replace(/^\s+|\s+$/g, ''); }
    function notify(t) { try { if (window.Lampa && Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(String(t)); } catch (e) {} }
    function el(tag, cls, text) {
        var d = document.createElement(tag);
        if (cls) d.className = cls;
        if (text !== undefined && text !== null) d.textContent = String(text);
        return d;
    }

    function nrm(s) {
        var v = String(s || '').toLowerCase();
        v = v.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
        v = v.replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647');
        v = v.replace(/[^0-9a-z\u0600-\u06FF]+/g, ' ');
        return trim(v.replace(/\s+/g, ' '));
    }
    function nrmYear(s) { return nrm(String(s || '').replace(/\b(19|20)\d{2}\b/g, ' ')); }

    function prox(u, w) {
        if (!u) return '';
        if (String(u).indexOf('wsrv.nl') >= 0) return u;
        return 'https://wsrv.nl/?url=' + encodeURIComponent(u) + '&w=' + (w || 300) + '&output=jpg';
    }
    function letterColor(text) {
        var h = 0, s = String(text || '?'), i;
        for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
        return 'linear-gradient(135deg,hsl(' + h + ',38%,34%),hsl(' + ((h + 40) % 360) + ',42%,20%))';
    }
    function firstLetter(text) {
        var s = String(text || '').replace(/^\s+/, '');
        return s ? s.charAt(0) : '?';
    }

    /* ---------- network ---------- */
    function getText(url, ok, fail, ms) {
        var x = null, done = false;
        function fin(good, t) { if (done) return; done = true; if (good) ok(t); else fail(); }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url, true); } catch (e2) { fin(false); return; }
        try { x.timeout = ms || 25000; } catch (e3) {}
        x.onload = function () { if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText); else fin(false); };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }
    function getJSON(url, ok, fail, ms) {
        getText(url, function (t) {
            try { ok(JSON.parse(t)); } catch (e) { if (fail) fail(); }
        }, fail || function () {}, ms);
    }

    /* ---------- catalog ---------- */
    function prepare(data) {
        var items = (data && data.items) || [], out = [], i;
        for (i = 0; i < items.length; i++) {
            var it = items[i];
            if (!it || !it.t) continue;
            out.push({
                t: String(it.t), p: String(it.p || ''), l: String(it.l || ''),
                y: String(it.y || ''), k: it.k === 's' ? 's' : 'm',
                s: String(it.s || ''), u: String(it.u || '')
            });
        }
        M.cat = { all: out, films: [], series: [], ts: (data && data.ts) || '' };
        for (i = 0; i < out.length; i++) {
            if (out[i].k === 's') M.cat.series.push(out[i]); else M.cat.films.push(out[i]);
        }
        diag('catalog ' + out.length + ' films=' + M.cat.films.length + ' series=' + M.cat.series.length);
    }
    function loadCatalog() {
        if (M.loading || M.cat) return;
        M.loading = true; M.error = ''; M.urlIdx = 0; render();
        var idx = 0;
        function next() {
            if (idx >= CAT_URLS.length) {
                M.loading = false;
                M.error = 'ما قدرناش نجيبو كتالوج Matrix — تحقق من الإنترنت ثم عاود';
                render();
                return;
            }
            var u = CAT_URLS[idx++] + (CAT_URLS[idx - 1].indexOf('raw.githubusercontent') >= 0 ? '' : '?t=' + Date.now());
            getJSON(u, function (data) {
                try { prepare(data); } catch (e) { next(); return; }
                M.loading = false;
                if (!M.cat.all.length) M.error = 'الكتالوج خاوي';
                listFor();
                render();
            }, function () { next(); }, 30000);
        }
        next();
    }

    /* ---------- list & search ---------- */
    function search(q) {
        var qn = nrm(q);
        M.q = trim(q);
        if (!qn) { M.results = null; return; }
        var toks = qn.split(' '), all = (M.cat && M.cat.all) || [], out = [], i, j;
        for (i = 0; i < all.length; i++) {
            var hay = nrm(all[i].t + ' ' + all[i].y);
            var ok = true;
            for (j = 0; j < toks.length; j++) {
                if (toks[j] && hay.indexOf(toks[j]) < 0) { ok = false; break; }
            }
            if (ok) out.push(all[i]);
            if (out.length >= 250) break;
        }
        M.results = out;
    }
    function listFor() {
        if (!M.cat) return [];
        if (M.q) return M.results || [];
        return M.sec === 'series' ? M.cat.series : M.cat.films;
    }
    function sideCount(k) {
        if (k === 'films') return M.cat ? M.cat.films.length : 0;
        if (k === 'series') return M.cat ? M.cat.series.length : 0;
        return M.results ? M.results.length : 0;
    }

    /* ---------- DOM ---------- */
    function injectStyle() {
        if (document.getElementById('mx-style')) return;
        var s = document.createElement('style');
        s.id = 'mx-style';
        s.textContent = [
            '#mx-root{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483100;background:#0a0f1d;color:#fff;',
            '  direction:rtl;font-family:Tahoma,Arial,"Segoe UI",sans-serif;display:none;flex-direction:column;font-size:1.8vh;}',
            '#mx-root *{box-sizing:border-box;}',
            '#mx-root .mx-top{display:flex;align-items:center;height:8vh;padding:0 1.8vw;flex:none;direction:rtl;}',
            '#mx-root .mx-brand{font-size:1.7em;font-weight:800;color:#ffcf40;white-space:nowrap;margin-left:1vw;}',
            '#mx-root .mx-brand i{display:inline-block;width:2vh;height:2vh;border-radius:.4vh;background:#ffcf40;',
            '  vertical-align:middle;margin-left:.6vw;}',
            '#mx-root .mx-sub{font-size:1.15em;color:#9db0d4;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
            '#mx-root .mx-hint{font-size:1em;color:#6f82a6;white-space:nowrap;margin-right:1vw;}',
            '#mx-root .mx-main{flex:1;min-height:0;display:flex;direction:ltr;}',
            '#mx-root .mx-side{width:24vw;flex:none;display:flex;flex-direction:column;direction:rtl;padding:1vh .4vw 0 .3vw;}',
            '#mx-root .mx-sec-row{display:flex;align-items:center;justify-content:space-between;height:11.4vh;margin-bottom:1.1vh;',
            '  padding:0 1.2vw;font-size:2.2em;font-weight:800;border-radius:.55em;background:#1a2540;border:3px solid transparent;',
            '  white-space:nowrap;cursor:pointer;color:#e7edf9;line-height:1.2;}',
            '#mx-root .mx-sec-row.on{background:#1d3a8f;border-color:#4c7dff;color:#fff;}',
            '#mx-root .mx-sec-row.focus{border-color:#fff;background:#2c4fc0;box-shadow:0 0 0 4px rgba(76,125,255,.55);}',
            '#mx-root .mx-sec-count{font-size:.62em;font-weight:700;color:#9db0d4;}',
            '#mx-root .mx-sec-row.focus .mx-sec-count,#mx-root .mx-sec-row.on .mx-sec-count{color:#dbe6ff;}',
            '#mx-root .mx-body{flex:1;min-width:0;overflow:hidden;padding:0.4vh .8vw 1vh .8vw;position:relative;}',
            '#mx-root .mx-grid{display:flex;flex-wrap:wrap;align-content:flex-start;width:100%;}',
            '#mx-root .mx-card{width:22.6vw;margin:0 .55vw 2vh .55vw;cursor:pointer;}',
            '#mx-root .mx-poster{position:relative;width:100%;height:29vh;border-radius:1em;overflow:hidden;',
            '  background:#111a2c;border:4px solid transparent;}',
            '#mx-root .mx-poster img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block;}',
            '#mx-root .mx-letter{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;',
            '  justify-content:center;font-size:5.6em;font-weight:700;color:rgba(255,255,255,.4);}',
            '#mx-root .mx-card.focus .mx-poster{border-color:#fff;box-shadow:0 0 0 5px #3b82f6;}',
            '#mx-root .mx-name{font-size:1.45em;font-weight:700;margin-top:.9vh;text-align:center;white-space:nowrap;',
            '  overflow:hidden;text-overflow:ellipsis;}',
            '#mx-root .mx-meta{font-size:1.05em;color:#93a3c2;text-align:center;margin-top:.2vh;}',
            '#mx-root .mx-status{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;',
            '  align-items:center;justify-content:center;font-size:1.9em;color:#c5d0e6;text-align:center;line-height:1.7;}',
            '#mx-root .mx-status b{font-size:1.2em;color:#fff;font-weight:700;}',
            '#mx-root .mx-page{position:absolute;bottom:1vh;left:0;right:0;text-align:center;font-size:1.05em;color:#7f91b3;}',
            '#mx-chip{display:inline-flex;align-items:center;height:4.4vh;padding:0 1vw;margin-right:1vw;border-radius:.6em;',
            '  background:#2a2210;color:#ffcf40;font-weight:800;font-size:1.15em;cursor:pointer;direction:rtl;',
            '  font-family:Tahoma,Arial,sans-serif;border:2px solid #ffcf40;}'
        ].join('\n');
        document.head.appendChild(s);
    }

    function build() {
        injectStyle();
        rootEl = el('div'); rootEl.id = 'mx-root';
        var top = el('div', 'mx-top');
        var brand = el('div', 'mx-brand');
        brand.appendChild(el('i'));
        brand.appendChild(el('span', '', 'Matrix'));
        top.appendChild(brand);
        subEl = el('div', 'mx-sub', '');
        top.appendChild(subEl);
        top.appendChild(el('div', 'mx-hint', 'OK يشغّل · رجوع يخرج'));
        rootEl.appendChild(top);
        var main = el('div', 'mx-main');
        sideEl = el('div', 'mx-side');
        main.appendChild(sideEl);
        bodyEl = el('div', 'mx-body');
        main.appendChild(bodyEl);
        rootEl.appendChild(main);
        document.body.appendChild(rootEl);
    }

    function renderSide() {
        if (!sideEl) return;
        sideEl.innerHTML = '';
        var i;
        for (i = 0; i < SIDE.length; i++) {
            var e = SIDE[i];
            var active = (e.k === 'search') ? !!M.q : (!M.q && M.sec === e.k);
            var row = el('div', 'mx-sec-row' + (active ? ' on' : '') + (M.zone === 'side' && M.si === i ? ' focus' : ''));
            row.setAttribute('data-k', e.k);
            row.appendChild(el('span', 'mx-sec-name', e.k === 'search' ? '🔍 بحث' : e.t));
            row.appendChild(el('span', 'mx-sec-count', String(sideCount(e.k))));
            row.onclick = (function (idx) {
                return function () { M.si = idx; M.zone = 'side'; pickSide(); };
            })(i);
            sideEl.appendChild(row);
        }
    }

    function renderBody() {
        if (!bodyEl) return;
        bodyEl.innerHTML = '';
        if (M.loading && !M.cat) {
            var st = el('div', 'mx-status');
            st.appendChild(el('b', '', 'جار التحميل…'));
            st.appendChild(el('span', '', 'Matrix'));
            bodyEl.appendChild(st);
            return;
        }
        if (M.error && !M.cat) {
            var st2 = el('div', 'mx-status');
            st2.appendChild(el('b', '', M.error));
            bodyEl.appendChild(st2);
            return;
        }
        if (!M.cat) { bodyEl.appendChild(el('div', 'mx-status', 'جار التحميل…')); return; }
        var list = listFor();
        if (!list.length) {
            var st3 = el('div', 'mx-status');
            st3.appendChild(el('b', '', M.q ? 'ما كاين حتى نتيجة لـ «' + M.q + '»' : 'ما كاين حتى شيء هنا'));
            if (!M.q) st3.appendChild(el('span', '', 'جرّب قسم آخر'));
            bodyEl.appendChild(st3);
            return;
        }
        if (M.gi >= list.length) M.gi = 0;
        var pages = Math.ceil(list.length / PAGE);
        var page = Math.floor(M.gi / PAGE);
        var start = page * PAGE;
        var end = Math.min(list.length, start + PAGE);
        var grid = el('div', 'mx-grid');
        for (var i = start; i < end; i++) {
            (function (idx) {
                var it = list[idx];
                var card = el('div', 'mx-card' + (M.zone === 'grid' && idx === M.gi ? ' focus' : ''));
                card.setAttribute('data-i', String(idx));
                var p = el('div', 'mx-poster');
                var letter = el('div', 'mx-letter', firstLetter(it.t));
                letter.style.background = letterColor(it.t);
                p.appendChild(letter);
                if (it.l) {
                    var im = document.createElement('img');
                    im.alt = '';
                    im.onload = function () { letter.style.display = 'none'; };
                    im.onerror = function () { im.style.display = 'none'; letter.style.display = 'flex'; };
                    im.src = prox(it.l, 300);
                    p.appendChild(im);
                }
                card.appendChild(p);
                card.appendChild(el('div', 'mx-name', it.t));
                var meta = [];
                if (it.y) meta.push(it.y);
                meta.push(SITE_NAME[it.s] || it.s || '');
                if (it.u) meta.push('▶');
                card.appendChild(el('div', 'mx-meta', meta.join(' · ')));
                card.onclick = function () { M.gi = idx; M.zone = 'grid'; activate(); };
                grid.appendChild(card);
            })(i);
        }
        bodyEl.appendChild(grid);
        if (pages > 1) bodyEl.appendChild(el('div', 'mx-page', 'صفحة ' + (page + 1) + ' / ' + pages));
    }

    function render() {
        if (!rootEl) return;
        renderSide();
        renderBody();
        if (subEl) {
            if (M.q) subEl.textContent = 'نتائج «' + M.q + '»: ' + ((M.results && M.results.length) || 0);
            else if (M.cat) subEl.textContent = 'أفلام ' + M.cat.films.length + ' · مسلسلات ' + M.cat.series.length;
            else subEl.textContent = '';
        }
    }

    /* ---------- actions ---------- */
    function pickSide() {
        if (!M.cat) { if (!M.loading) loadCatalog(); return; }
        var e = SIDE[M.si];
        if (!e) return;
        if (e.k === 'search') { openSearch(); return; }
        M.q = ''; M.results = null;
        M.sec = e.k;
        var list = listFor();
        if (list.length) { M.zone = 'grid'; M.gi = 0; }
        render();
    }
    function openSearch() {
        var prev = M.q || '';
        try {
            if (window.Lampa && Lampa.Input && Lampa.Input.edit) {
                Lampa.Input.edit({ title: 'بحث في Matrix', value: prev, free: true, nosave: true }, function (val) {
                    try { Lampa.Controller.toggle(CTRL); } catch (e) {}
                    if (val === undefined || val === null) return;
                    val = trim(val);
                    search(val);
                    if (M.q && M.results && M.results.length) {
                        M.zone = 'grid'; M.gi = 0;
                    }
                    render();
                });
                return;
            }
        } catch (e) {}
        notify('البحث غير متاح');
    }

    function activate() {
        var list = listFor();
        var it = list[M.gi];
        if (!it) return;
        playItem(it);
    }

    function startPlay(url, title, iptv) {
        if (!url) return;
        if (rootEl) rootEl.style.display = 'none';
        var data = { title: title || '', url: url };
        if (iptv || /\.m3u8(\?|$)/i.test(url)) { data.iptv = true; }
        try {
            if (Lampa.Player && Lampa.Player.play) Lampa.Player.play(data);
            else notify('المشغّل غير متاح');
        } catch (e) { notify('ما قدرناش نشغلو'); }
        var seen = false, tries = 0;
        try { seen = !!(Lampa.Player && Lampa.Player.opened && Lampa.Player.opened()); } catch (eS) {}
        var t = setInterval(function () {
            tries++;
            var op = false;
            try { op = !!(Lampa.Player && Lampa.Player.opened && Lampa.Player.opened()); } catch (e2) {}
            if (op) seen = true;
            else if (seen || tries > 8) {
                clearInterval(t);
                if (rootEl && M.open) {
                    rootEl.style.display = 'flex';
                    try { Lampa.Controller.toggle(CTRL); } catch (e3) {}
                    render();
                }
            }
            if (tries > 3000) clearInterval(t);
        }, 500);
    }

    function loadVod(cb) {
        if (VOD) { cb(VOD); return; }
        getJSON(VOD_URL, function (d) {
            var arr = (d && d.items) || [], out = [], i;
            for (i = 0; i < arr.length; i++) if (arr[i] && arr[i].t && arr[i].u) out.push(arr[i]);
            VOD = out; cb(VOD);
        }, function () { VOD = []; cb(VOD); }, 15000);
    }
    function playlistUrl() {
        for (var i = 0; i < 50; i++) {
            try {
                var u = Lampa.Storage.get('my_iptv_ar2_list_url_' + i, '');
                if (/^https?:\/\/./i.test(String(u || ''))) return String(u);
            } catch (e) {}
        }
        return '';
    }
    function loadPlaylist(cb) {
        if (PMAP) { cb(PMAP); return; }
        if (plLoading) { setTimeout(function () { loadPlaylist(cb); }, 400); return; }
        var u = playlistUrl();
        if (!u) { PMAP = {}; cb(PMAP); return; }
        plLoading = true;
        getText(u, function (text) {
            var lines = String(text || '').split(/\r?\n/), map = {}, name = '', i, line;
            for (i = 0; i < lines.length; i++) {
                line = trim(lines[i]);
                if (!line) continue;
                if (line.charAt(0) === '#') {
                    if (/^#EXTINF/i.test(line)) {
                        var c = line.lastIndexOf(',');
                        name = c >= 0 ? trim(line.slice(c + 1)) : '';
                    }
                    continue;
                }
                if (/^https?:\/\//i.test(line) && name) {
                    var k1 = nrm(name), k2 = nrmYear(name);
                    if (k1 && !map[k1]) map[k1] = line;
                    if (k2 && !map[k2]) map[k2] = line;
                }
                name = '';
            }
            PMAP = map; plLoading = false; cb(PMAP);
        }, function () { PMAP = {}; plLoading = false; cb(PMAP); }, 30000);
    }
    function lookupIn(arr, it) {
        var keys = [nrm(it.t), nrmYear(it.t)], i, j;
        for (i = 0; i < arr.length; i++) {
            var t = nrm(arr[i].t), ty = nrmYear(arr[i].t);
            for (j = 0; j < keys.length; j++) if (keys[j] && (keys[j] === t || keys[j] === ty)) return arr[i];
        }
        return null;
    }
    function playItem(it) {
        if (!it) return;
        if (it.u) { startPlay(it.u, it.t, false); return; }
        loadVod(function (vod) {
            var hit = lookupIn(vod, it);
            if (hit) { startPlay(hit.u, it.t, false); return; }
            loadPlaylist(function (map) {
                var k1 = nrm(it.t), k2 = nrmYear(it.t);
                var u = map[k1] || map[k2] || '';
                if (u) { startPlay(u, it.t, /\.m3u8(\?|$)/i.test(u)); return; }
                notify('ما لقيتش رابط تشغيل: ' + it.t);
            });
        });
    }

    /* ---------- navigation ---------- */
    function move(dir) {
        if (M.zone === 'side') {
            if (dir === 'up') { if (M.si > 0) { M.si--; render(); } }
            else if (dir === 'down') { if (M.si < SIDE.length - 1) { M.si++; render(); } }
            else if (dir === 'right' || dir === 'enter') { pickSide(); }
            return;
        }
        if (M.zone === 'grid') {
            var list = listFor(), len = list.length;
            if (!len) { M.zone = 'side'; render(); return; }
            var c = M.gi % COLS;
            if (dir === 'right') {
                if (c < COLS - 1 && M.gi + 1 < len) M.gi++;
            } else if (dir === 'left') {
                if (c > 0) M.gi--;
                else { M.zone = 'side'; M.si = M.q ? SIDE.length - 1 : (M.sec === 'series' ? 1 : 0); render(); return; }
            } else if (dir === 'up') {
                if (M.gi >= COLS) M.gi -= COLS;
                else { M.zone = 'side'; M.si = M.q ? SIDE.length - 1 : (M.sec === 'series' ? 1 : 0); render(); return; }
            } else if (dir === 'down') {
                if (M.gi + COLS < len) M.gi += COLS;
            }
            render();
        }
    }
    function ok() {
        if (M.zone === 'side') { pickSide(); return; }
        activate();
    }
    function backKey() {
        if (M.zone === 'grid') { M.zone = 'side'; M.si = M.q ? SIDE.length - 1 : (M.sec === 'series' ? 1 : 0); render(); return; }
        closeMatrix();
    }

    /* ---------- open / close ---------- */
    function openMatrix() {
        if (M.open) return;
        if (!window.Lampa) return;
        if (!rootEl) build();
        M.open = true;
        rootEl.style.display = 'flex';
        M.zone = 'side';
        M.si = M.q ? SIDE.length - 1 : (M.sec === 'series' ? 1 : 0);
        render();
        try { Lampa.Controller.toggle(CTRL); } catch (e) {}
        if (!M.cat && !M.loading) loadCatalog();
        diag('open');
    }
    function closeMatrix() {
        if (!M.open) return;
        M.open = false;
        if (rootEl) rootEl.style.display = 'none';
        try { Lampa.Controller.toggle('ar_iptv'); } catch (e) {}
        diag('close');
    }

    function registerController() {
        try {
            if (!window.Lampa || !Lampa.Controller || Lampa.Controller.__mxCtrl) return;
            Lampa.Controller.__mxCtrl = true;
            Lampa.Controller.add(CTRL, {
                invisible: true,
                toggle: function () {},
                left: function () { move('left'); },
                right: function () { move('right'); },
                up: function () { move('up'); },
                down: function () { move('down'); },
                enter: function () { ok(); },
                back: function () { backKey(); }
            });
        } catch (e) {}
    }

    /* ---------- ipTV entry: DOWN on «قنوات» in the sidebar + a small chip ---------- */
    function ipTvLastRowFocused() {
        try {
            var f = document.querySelector('#ar-iptv .ar-sec-row.focus');
            if (!f) return false;
            return String(f.getAttribute('data-t')) === '3';
        } catch (e) { return false; }
    }
    function hookIptvController() {
        try {
            if (!window.Lampa || !Lampa.Controller) return false;
            /* wrap a controller that is already registered the moment the ipTV screen
               enables it: enabled() gives us the live controller object */
            if (!Lampa.Controller.__mxToggle && typeof Lampa.Controller.toggle === 'function') {
                var origToggle = Lampa.Controller.toggle;
                Lampa.Controller.toggle = function (name) {
                    var r = origToggle.apply(this, arguments);
                    try { if (name === 'ar_iptv') wrapEnabledIptv(); } catch (e0) {}
                    return r;
                };
                Lampa.Controller.__mxToggle = true;
            }
            if (Lampa.Controller.__mxHooked) return true;
            var orig = Lampa.Controller.add;
            if (typeof orig !== 'function') return false;
            Lampa.Controller.add = function (name, ctrl) {
                if (name === 'ar_iptv' && ctrl && !ctrl.__mxWrapped) {
                    var od = ctrl.down;
                    ctrl.down = function () {
                        try {
                            if (!M.open && ipTvLastRowFocused()) { openMatrix(); return; }
                        } catch (e) {}
                        return od ? od.apply(this, arguments) : undefined;
                    };
                    ctrl.__mxWrapped = true;
                }
                return orig.apply(this, arguments);
            };
            Lampa.Controller.__mxHooked = true;
            diag('iptv hook');
            return true;
        } catch (e) { return false; }
    }
    function wrapEnabledIptv() {
        try {
            var en = Lampa.Controller.enabled && Lampa.Controller.enabled();
            var c = en && en.controller;
            if (!c || c.__mxWrapped) return;
            var od = c.down;
            c.down = function () {
                try {
                    if (!M.open && ipTvLastRowFocused()) { openMatrix(); return; }
                } catch (e) {}
                return od ? od.apply(this, arguments) : undefined;
            };
            c.__mxWrapped = true;
            diag('iptv controller wrapped');
        } catch (e) {}
    }
    function ensureChip() {
        try {
            if (!document.body) return;
            var top = document.querySelector('#ar-iptv .ar-top');
            if (!top) return;
            if (document.getElementById('mx-chip')) return;
            var chip = el('div', '', 'Matrix');
            chip.id = 'mx-chip';
            chip.onclick = function () { openMatrix(); };
            top.appendChild(chip);
        } catch (e) {}
    }

    /* ---------- boot ---------- */
    registerController();
    hookIptvController();
    var tries = 0;
    var bootTimer = setInterval(function () {
        tries++;
        registerController();
        if (!Lampa.Controller || !Lampa.Controller.__mxHooked) hookIptvController();
        ensureChip();
        if (tries > 1800) clearInterval(bootTimer);
    }, 500);

    window.__MX = {
        open: openMatrix,
        close: closeMatrix,
        search: function (q) { search(q); render(); },
        list: listFor,
        state: function () { return M; },
        items: function () { return (M.cat && M.cat.all) || []; },
        select: function (i) { M.zone = 'grid'; M.gi = i; render(); },
        play: playItem,
        move: move,
        ok: ok,
        back: backKey
    };

    if (window.console && console.log) console.log('mx: matrix plugin loaded');
})();
