/* ===== iptv_ui.js ipTV section screen ===== */
/*!
 * «سعيد تيفي» — the ipTV section screen.
 * Shown only while the ipTV activity is the current screen and nothing else
 * (settings, a dialog, the player) is open above it. Opening its own activity
 * never fires the plugin's blocking playlist parse: the list is loaded here in
 * small chunks, so the interface stays responsive on the TV.
 * Posters: TMDB w500, with the item's tvg-logo only when TMDB has none.
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arIptvUi) return;
    window.__arIptvUi = true;

    var COMP = 'my_iptv_ar2';
    var PRE = 'my_iptv_ar2_';
    var IPTV = [COMP];
    var CTRL = 'ar_iptv';

    /* Lampa restores the last activity it was on. If that was the ipTV section,
       forget it, so the app starts on Lampa's own home. */
    function forgetIptvStart() {
        try {
            var raw = Lampa.Storage.get('activity', 'false');
            var saved = (typeof raw === 'string') ? JSON.parse(raw || 'false') : raw;
            if (saved && saved.component && IPTV.indexOf(saved.component) >= 0) {
                Lampa.Storage.set('activity', 'false');
            }
        } catch (e) {}
    }

    forgetIptvStart();

    /* ---------- Lampa must open on its own home (already fixed; kept) ---------- */
    var homeForced = false;
    function forceHome() {
        if (homeForced) return;
        try {
            var active = Lampa.Activity.active && Lampa.Activity.active();
            if (!active || !active.component || IPTV.indexOf(active.component) < 0) return;
            homeForced = true;
            var previous = { component: active.component, url: active.url, title: active.title, page: active.page, id: active.id };
            var home = {
                component: 'main',
                url: '',
                page: 1,
                title: (Lampa.Lang && Lampa.Lang.translate) ? Lampa.Lang.translate('title_main') : ''
            };
            var done = false;
            try { if (Lampa.Activity.replace) { Lampa.Activity.replace(home); done = true; } } catch (e) { done = false; }
            if (!done) { try { Lampa.Activity.push(home); done = true; } catch (e) { done = false; } }
            setTimeout(function () {
                try {
                    var now = Lampa.Activity.active && Lampa.Activity.active();
                    if (now && now.component && IPTV.indexOf(now.component) >= 0) Lampa.Activity.push(previous);
                } catch (e) {}
            }, 2500);
        } catch (e) {}
    }

    /* ---------- the plugin must not parse the playlist on its own (it blocks) ---------- */
    function patchComponent() {
        try {
            if (!Lampa.Component || !Lampa.Component.get || !Lampa.Component.add) return;
            var Orig = Lampa.Component.get(COMP);
            if (!Orig || Orig.__arWrap) return;
            function Wrapped(object) {
                var inst = new Orig(object);
                try {
                    inst.start = function () {
                        try { watch(); } catch (e) {}
                    };
                } catch (e) {}
                return inst;
            }
            Wrapped.__arWrap = true;
            Lampa.Component.add(COMP, Wrapped);
        } catch (e) {}
    }

    /* ---------- helpers ---------- */
    function el(tag, cls, text) {
        var d = document.createElement(tag);
        if (cls) d.className = cls;
        if (text !== undefined && text !== null) d.textContent = String(text);
        return d;
    }
    function trim(s) { return String(s === undefined || s === null ? '' : s).replace(/^\s+|\s+$/g, ''); }
    function pad2(n) { n = String(n); return n.length < 2 ? '0' + n : n; }

    /* ---------- playlist picking and chunked parsing ---------- */
    function playlistUrl() {
        for (var i = 0; i < 50; i++) {
            try {
                var u = Lampa.Storage.get(PRE + 'list_url_' + i, '');
                if (/^https?:\/\/./i.test(String(u || ''))) return String(u);
            } catch (e) {}
        }
        return '';
    }

    function sectionOf(group) {
        var g = String(group || '');
        if (/قنوات|قناة/.test(g)) return 'channels';
        if (/مسرح/.test(g)) return 'plays';
        if (/مسلسل|كرتون/.test(g)) return 'series';
        return 'films';
    }
    function shortCat(group) {
        var g = trim(group);
        g = g.replace(/^(أفلام|مسلسلات|مسرحيات|قنوات)\s*/, '');
        return g || trim(group);
    }
    function catRank(label) {
        var s = String(label || '');
        if (/مدبلج/.test(s)) return 6;
        if (/كرتون/.test(s)) return 7;
        if (/عرب/.test(s)) return 1;
        if (/مغرب/.test(s)) return 2;
        if (/جزائر/.test(s)) return 3;
        if (/تونس/.test(s)) return 4;
        return 8;
    }

    function parseExtinf(line) {
        var logo = '', grp = '', name = '', comma = -1, inQ = false, k, ch;
        for (k = 0; k < line.length; k++) {
            ch = line.charAt(k);
            if (ch === '"') inQ = !inQ;
            else if (ch === ',' && !inQ) { comma = k; break; }
        }
        var head = comma >= 0 ? line.slice(0, comma) : line;
        if (comma >= 0) name = trim(line.slice(comma + 1));
        var ml = head.match(/tvg-logo\s*=\s*"([^"]*)"/i);
        if (ml) logo = ml[1];
        var mg = head.match(/group-title\s*=\s*"([^"]*)"/i);
        if (mg) grp = mg[1];
        return { t: name, g: grp, l: logo };
    }

    function parsePlaylist(text, done, progress) {
        var lines = String(text || '').split(/\r?\n/);
        var n = lines.length, i = 0, cur = null, group = '', items = [];
        var CHUNK = 400;
        function step() {
            var end = i + CHUNK;
            if (end > n) end = n;
            for (; i < end; i++) {
                var line = trim(lines[i]);
                if (!line) continue;
                if (line.charAt(0) === '#') {
                    if (/^#EXTINF/i.test(line)) cur = parseExtinf(line);
                    else if (/^#EXTGRP:/i.test(line)) group = trim(line.slice(7));
                    continue;
                }
                if (/^https?:\/\//i.test(line)) {
                    var it = cur || { t: '', g: group, l: '' };
                    var g = trim(it.g || group) || 'أخرى';
                    var title = trim(it.t) || 'بدون عنوان';
                    if (!/(radio|راديو|رادیو)/i.test(g + ' ' + title)) {
                        items.push({ t: title, u: line, g: g, l: it.l || '', sec: sectionOf(g) });
                    }
                    cur = null;
                }
            }
            if (progress) progress(n ? Math.round(i / n * 100) : 100);
            if (i < n) setTimeout(step, 1);
            else done(items);
        }
        step();
    }

    function fetchText(url, ok, fail) {
        var x = null, done = false;
        function fin(good, t) { if (done) return; done = true; if (good) ok(t); else fail(); }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url + (url.indexOf('?') < 0 ? '?' : '&') + 'v=' + Math.floor(Date.now() / 600000), true); } catch (e2) { fin(false); return; }
        try { x.timeout = 30000; } catch (e3) {}
        x.onload = function () { if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText); else fin(false); };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    /* ---------- posters: TMDB w500 first, tvg-logo only as fallback ---------- */
    var posterMem = {};
    var posterStore = null;
    try {
        posterStore = JSON.parse(Lampa.Storage.get('ar_posters_v1', '{}') || '{}') || {};
    } catch (e) { posterStore = {}; }
    var posterSaveAt = 0;
    function savePosterStore() {
        var now = Date.now();
        if (now - posterSaveAt < 4000) return;
        posterSaveAt = now;
        try { Lampa.Storage.set('ar_posters_v1', JSON.stringify(posterStore)); } catch (e) {}
    }

    function tmdbPathFromLogo(logo) {
        var m = String(logo || '').match(/image\.tmdb\.org\/t\/p\/[^/]+\/(.+)$/);
        return m ? m[1] : '';
    }
    function tmdbImage(path) {
        var p = String(path || '');
        if (!p) return '';
        if (/^https?:\/\//i.test(p)) return p;
        try { return Lampa.TMDB.image('t/p/w500/' + p.replace(/^\/+/, '')); }
        catch (e) { return 'https://image.tmdb.org/t/p/w500/' + p.replace(/^\/+/, ''); }
    }
    function logoToPoster(logo) {
        var path = tmdbPathFromLogo(logo);
        return path ? tmdbImage(path) : String(logo || '');
    }

    function cleanQuery(title, sec) {
        var s = String(title || '');
        s = s.replace(/[Ss]\d{1,3}\s*[Ee]\d{1,4}/g, ' ');
        s = s.replace(/\(\s*(19|20)\d{2}\s*\)/g, ' ');
        s = s.replace(/\s+(19|20)\d{2}\s*$/g, ' ');
        s = s.replace(/^(مسرحية|فيلم|مسلسل)\s+/g, ' ');
        s = s.replace(/\s+/g, ' ');
        return trim(s) || trim(title);
    }

    function tmdbSearch(item, cb) {
        var q = cleanQuery(item.t, item.sec);
        posterMem[q] = posterMem[q] || posterStore[q];
        if (posterMem[q] !== undefined) { cb(posterMem[q]); return; }
        posterMem[q] = '';  /* pending: don't start it twice */
        try {
            var net = new Lampa.Reguest();
            net.timeout(12000);
            var path = 'search/' + (item.sec === 'series' ? 'tv' : 'movie') +
                '?query=' + encodeURIComponent(q) + '&language=ar&include_adult=false&page=1';
            net.silent(Lampa.TMDB.api(path), function (data) {
                var res = (data && data.results) || [], pick = '', k;
                for (k = 0; k < res.length; k++) {
                    if (res[k] && res[k].poster_path) { pick = res[k].poster_path; break; }
                }
                posterMem[q] = pick;
                if (pick) { posterStore[q] = pick; savePosterStore(); }
                cb(pick);
            }, function () { cb(''); }, false);
        } catch (e) { cb(''); }
    }

    /* TMDB searches run one at a time, a moment apart */
    var searchQueue = [], searching = false;
    function queueSearch(item, cb) {
        searchQueue.push(function (next) {
            tmdbSearch(item, function (path) { cb(path); next(); });
        });
        pumpSearch();
    }
    function pumpSearch() {
        if (searching) return;
        var job = searchQueue.shift();
        if (!job) return;
        searching = true;
        try {
            job(function () {
                searching = false;
                setTimeout(pumpSearch, 40);
            });
        } catch (e) { searching = false; }
    }

    function paintPoster(item, img, letter) {
        var logo = item.l || '';
        if (item._p) { setSrc(img, letter, item._p); return; }
        if (tmdbPathFromLogo(logo)) {
            item._p = logoToPoster(logo);
            setSrc(img, letter, item._p);
            return;
        }
        if (logo) setSrc(img, letter, logo);       /* tvg-logo shows while we ask TMDB */
        if (item.sec === 'channels' || item.sec === 'plays') return;
        queueSearch(item, function (path) {
            if (path) {
                item._p = tmdbImage(path);
                if (img && img.parentNode) setSrc(img, letter, item._p);
            } else if (!logo) {
                item._p = '';                        /* keep the letter tile */
            } else {
                item._p = logo;
            }
        });
    }
    function setSrc(img, letter, url) {
        if (!img || !url) return;
        img.onload = function () { if (letter) letter.style.display = 'none'; };
        img.onerror = function () { img.style.display = 'none'; if (letter) letter.style.display = 'flex'; };
        img.src = url;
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

    /* ---------- data ---------- */
    var D = {
        items: null, loading: false, error: '', prog: 0, list: [], listKey: ''
    };
    var S = { tab: 'films', cat: '', zone: 'tabs', ti: 0, ci: 0, gi: 0, first: 0, view: 'grid', eps: null, epsTitle: '', epsBack: 0 };
    var TABS = [
        { key: 'films', title: 'أفلام' },
        { key: 'series', title: 'مسلسلات' },
        { key: 'plays', title: 'مسرحيات' },
        { key: 'channels', title: 'قنوات' }
    ];
    var COLS = 4, GRID_ROWS = 2, LIST_ROWS = 7;

    function ensureData() {
        if (D.items || D.loading) { renderAll(); return; }
        var url = playlistUrl();
        if (!url) {
            D.error = 'ما كايناش قائمة' + '\n' + 'زيد قائمة من الإعدادات ثم عاود';
            renderAll();
            return;
        }
        D.loading = true; D.prog = 0; D.error = '';
        renderAll();
        fetchText(url, function (text) {
            parsePlaylist(text, function (items) {
                D.items = items;
                D.loading = false;
                if (!items.length) D.error = 'القائمة خاوية';
                catLists(false);
                renderAll();
            }, function (p) {
                D.prog = p;
                var st = document.getElementById('ar-iptv-prog');
                if (st) st.textContent = p + '%';
            });
        }, function () {
            D.loading = false;
            D.error = 'ما قدرناش نجيبو القائمة' + '\n' + 'تحقق من الإنترنت ثم عاود';
            renderAll();
        });
    }

    var catCache = {};
    function categoriesFor(tab) {
        if (catCache[tab] !== undefined) return catCache[tab];
        var seen = {}, list = [], items = D.items || [], i;
        for (i = 0; i < items.length; i++) {
            if (items[i].sec !== tab) continue;
            var g = items[i].g;
            if (!seen[g]) { seen[g] = 1; list.push({ g: g, label: shortCat(g), rank: catRank(shortCat(g)) }); }
        }
        list.sort(function (a, b) { return a.rank - b.rank; });
        catCache[tab] = list;
        return list;
    }

    function groupShows(arr) {
        var map = {}, order = [], out = [], i;
        for (i = 0; i < arr.length; i++) {
            var it = arr[i];
            var m = String(it.t).match(/^(.*?)\s+[Ss](\d{1,3})\s*[Ee](\d{1,4})\s*$/);
            var key = m ? trim(m[1]) : it.t;
            var sh = map[key];
            if (!sh) {
                sh = { t: key, l: it.l || '', sec: 'series', kind: 'show', eps: [], g: it.g };
                map[key] = sh;
                order.push(sh);
            }
            if (!sh.l && it.l) sh.l = it.l;
            sh.eps.push({
                t: it.t, u: it.u, l: it.l || '', sec: 'series', g: it.g,
                ep: m ? ('الموسم ' + parseInt(m[2], 10) + ' · الحلقة ' + parseInt(m[3], 10)) : ''
            });
        }
        return order;
    }

    function catLists(redraw) {
        var key = S.tab + '|' + S.cat + '|' + (D.items ? D.items.length : 0);
        if (key === D.listKey && D.list) return;
        D.listKey = key;
        var out = [], items = D.items || [], i;
        for (i = 0; i < items.length; i++) {
            var it = items[i];
            if (it.sec !== S.tab) continue;
            if (S.cat && it.g !== S.cat) continue;
            out.push(it);
        }
        D.list = (S.tab === 'series') ? groupShows(out) : out;
    }

    /* ---------- DOM ---------- */
    var root = null, tabsBox = null, chipsBox = null, bodyBox = null, visible = false;

    function injectStyle() {
        if (document.getElementById('ar-iptv-style')) return;
        var s = document.createElement('style');
        s.id = 'ar-iptv-style';
        s.textContent = [
            '#ar-iptv{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483000;background:#0a0f1d;color:#fff;',
            '  direction:rtl;font-family:Tahoma,Arial,"Segoe UI",sans-serif;display:flex;flex-direction:column;font-size:1.8vh;}',
            '#ar-iptv *{box-sizing:border-box;}',
            '#ar-iptv .ar-top{display:flex;align-items:center;height:10vh;padding:0 2vw;flex:none;}',
            '#ar-iptv .ar-brand{font-size:2em;font-weight:700;margin-left:2.4vw;white-space:nowrap;}',
            '#ar-iptv .ar-brand i{display:inline-block;width:2.4vh;height:2.4vh;border-radius:.5vh;background:#3b82f6;',
            '  vertical-align:middle;margin-left:.7vw;}',
            '#ar-iptv .ar-tabs{display:flex;flex:1;align-items:center;height:100%;}',
            '#ar-iptv .ar-tab{font-size:1.7em;padding:1.1vh 2.2vw;margin-left:1vw;border-radius:999px;background:#131c33;',
            '  border:3px solid transparent;white-space:nowrap;cursor:pointer;line-height:1.2;}',
            '#ar-iptv .ar-tab.on{background:#1d3a8f;border-color:#4c7dff;}',
            '#ar-iptv .ar-tab.focus{border-color:#fff;background:#2c4fc0;}',
            '#ar-iptv .ar-chips{display:flex;align-items:center;height:8.5vh;padding:0 2vw;flex:none;overflow:hidden;}',
            '#ar-iptv .ar-chip{font-size:1.3em;padding:1vh 1.9vw;margin-left:1vw;border-radius:999px;background:#121a2d;',
            '  border:3px solid transparent;white-space:nowrap;cursor:pointer;color:#c8d2e8;line-height:1.2;}',
            '#ar-iptv .ar-chip.on{background:#8a5a00;color:#fff;}',
            '#ar-iptv .ar-chip.focus{border-color:#fff;color:#fff;background:#b98318;}',
            '#ar-iptv .ar-body{flex:1;overflow:hidden;padding:0.4vh 2vw 1vh;position:relative;}',
            '#ar-iptv .ar-grid{display:flex;flex-wrap:wrap;align-content:flex-start;width:100%;}',
            '#ar-iptv .ar-card{width:22.6vw;margin:0 .7vw 2vh .7vw;cursor:pointer;}',
            '#ar-iptv .ar-poster{position:relative;width:100%;height:29vh;border-radius:1em;overflow:hidden;',
            '  background:#111a2c;border:4px solid transparent;}',
            '#ar-iptv .ar-poster img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block;}',
            '#ar-iptv .ar-letter{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;',
            '  justify-content:center;font-size:5.6em;font-weight:700;color:rgba(255,255,255,.4);}',
            '#ar-iptv .ar-card.focus .ar-poster{border-color:#fff;box-shadow:0 0 0 5px #3b82f6;}',
            '#ar-iptv .ar-name{font-size:1.5em;font-weight:700;margin-top:.9vh;text-align:center;white-space:nowrap;',
            '  overflow:hidden;text-overflow:ellipsis;}',
            '#ar-iptv .ar-meta{font-size:1.05em;color:#93a3c2;text-align:center;margin-top:.2vh;}',
            '#ar-iptv .ar-list{width:100%;}',
            '#ar-iptv .ar-row{display:flex;align-items:center;height:10vh;margin-bottom:1vh;padding:0 1.4vw;',
            '  border-radius:.8em;background:#111a2d;border:4px solid transparent;cursor:pointer;}',
            '#ar-iptv .ar-row.focus{background:#1b2c58;border-color:#fff;}',
            '#ar-iptv .ar-num{font-size:1.5em;color:#8ea0c2;width:4.5vw;text-align:center;flex:none;}',
            '#ar-iptv .ar-logo{width:7vw;height:7.4vh;margin:0 1vw;flex:none;background:#0b1425 center/contain no-repeat;',
            '  border-radius:.4em;overflow:hidden;position:relative;}',
            '#ar-iptv .ar-logo img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;}',
            '#ar-iptv .ar-rowtxt{flex:1;min-width:0;}',
            '#ar-iptv .ar-rowname{font-size:1.85em;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
            '#ar-iptv .ar-rowsub{font-size:1em;color:#93a3c2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
            '#ar-iptv .ar-status{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;',
            '  align-items:center;justify-content:center;font-size:1.9em;color:#c5d0e6;text-align:center;line-height:1.7;}',
            '#ar-iptv .ar-status b{font-size:1.35em;color:#fff;font-weight:700;}',
            '#ar-iptv .ar-status span{font-size:.72em;color:#8b9bbd;margin-top:1.4vh;}'
        ].join('\n');
        document.head.appendChild(s);
    }

    function build() {
        injectStyle();
        root = el('div'); root.id = 'ar-iptv';
        var top = el('div', 'ar-top');
        var brand = el('div', 'ar-brand'); brand.innerHTML = '<i></i>سعيد تيفي';
        top.appendChild(brand);
        tabsBox = el('div', 'ar-tabs');
        top.appendChild(tabsBox);
        root.appendChild(top);
        chipsBox = el('div', 'ar-chips');
        root.appendChild(chipsBox);
        bodyBox = el('div', 'ar-body');
        root.appendChild(bodyBox);
        document.body.appendChild(root);
        paintTabs();
    }

    function paintTabs() {
        if (!tabsBox) return;
        tabsBox.innerHTML = '';
        for (var i = 0; i < TABS.length; i++) {
            var t = el('div', 'ar-tab' + (TABS[i].key === S.tab ? ' on' : '') + (S.zone === 'tabs' && i === S.ti ? ' focus' : ''), TABS[i].title);
            t.setAttribute('data-t', String(i));
            t.onclick = function () { var n = parseInt(this.getAttribute('data-t'), 10); pickTab(n); };
            tabsBox.appendChild(t);
        }
    }

    function paintChips() {
        if (!chipsBox) return;
        chipsBox.innerHTML = '';
        if (!D.items) return;
        var cats = categoriesFor(S.tab);
        if (cats.length <= 1) { chipsBox.style.display = 'none'; return; }
        chipsBox.style.display = 'flex';
        chipsBox.appendChild(chipEl('', 'الكل', 0));
        for (var i = 0; i < cats.length; i++) chipsBox.appendChild(chipEl(cats[i].g, cats[i].label, i + 1));
    }
    function chipEl(group, label, idx) {
        var c = el('div', 'ar-chip' + (S.cat === group ? ' on' : '') + (S.zone === 'chips' && idx === S.ci ? ' focus' : ''), label);
        c.setAttribute('data-c', String(idx));
        c.onclick = function () { pickChip(parseInt(this.getAttribute('data-c'), 10)); };
        return c;
    }

    function statusRender(title, sub) {
        bodyBox.innerHTML = '';
        var st = el('div', 'ar-status');
        st.appendChild(el('b', '', title));
        if (sub) st.appendChild(el('span', '', sub));
        bodyBox.appendChild(st);
        return st;
    }

    function renderAll() {
        if (!root) return;
        paintTabs();
        paintChips();
        renderBody();
    }

    function visibleCount() {
        return (S.tab === 'channels' || S.view === 'eps') ? LIST_ROWS : COLS * GRID_ROWS;
    }

    function renderBody() {
        if (!bodyBox) return;
        if (D.loading) {
            statusRender('جار التحميل…', '');
            var st = bodyBox.querySelector('.ar-status');
            var sp = el('span', '', ''); sp.id = 'ar-iptv-prog'; sp.textContent = D.prog + '%';
            st.appendChild(sp);
            return;
        }
        if (D.error) { statusRender(D.error.split('\n')[0], D.error.split('\n')[1] || ''); return; }
        if (!D.items) { statusRender('جار التحميل…', ''); return; }

        if (S.view === 'eps') {
            renderList(S.eps || [], S.first);
            return;
        }
        catLists();
        var list = D.list || [];
        if (!list.length) { statusRender('ما كاين حتى شيء هنا', 'جرّب تصنيف آخر'); return; }
        if (S.tab === 'channels') renderList(list, S.first);
        else renderGrid(list, S.first);
    }

    function applyGridFocus() {
        try {
            var cards = bodyBox.querySelectorAll('.ar-card');
            for (var i = 0; i < cards.length; i++) {
                var idx = parseInt(cards[i].getAttribute('data-i'), 10);
                if (idx === S.gi) cards[i].classList.add('focus'); else cards[i].classList.remove('focus');
            }
        } catch (e) {}
    }
    function applyListFocus() {
        try {
            var rows = bodyBox.querySelectorAll('.ar-row');
            for (var i = 0; i < rows.length; i++) {
                var idx = parseInt(rows[i].getAttribute('data-i'), 10);
                if (idx === S.gi) rows[i].classList.add('focus'); else rows[i].classList.remove('focus');
            }
        } catch (e) {}
    }

    function renderGrid(list, firstRow) {
        bodyBox.innerHTML = '';
        var grid = el('div', 'ar-grid');
        var start = firstRow * COLS;
        var end = Math.min(list.length, start + COLS * GRID_ROWS);
        for (var i = start; i < end; i++) {
            (function (idx) {
                var it = list[idx];
                var card = el('div', 'ar-card' + (idx === S.gi ? ' focus' : ''));
                card.setAttribute('data-i', String(idx));
                var p = el('div', 'ar-poster');
                var letter = el('div', 'ar-letter', firstLetter(it.t));
                letter.style.background = letterColor(it.t);
                var img = document.createElement('img');
                img.alt = '';
                p.appendChild(letter);
                p.appendChild(img);
                card.appendChild(p);
                card.appendChild(el('div', 'ar-name', it.t));
                var meta = '';
                if (it.kind === 'show') meta = 'مسلسل · ' + (it.eps ? it.eps.length : 0) + ' حلقة';
                else meta = (S.tab === 'plays' ? 'مسرحية' : (S.tab === 'series' ? 'مسلسل' : 'فيلم')) + ' · ' + shortCat(it.g);
                card.appendChild(el('div', 'ar-meta', meta));
                paintPoster(it, img, letter);
                card.onclick = function () { S.gi = idx; activate(); };
                grid.appendChild(card);
            })(i);
        }
        bodyBox.appendChild(grid);
    }

    function renderList(list, firstRow) {
        bodyBox.innerHTML = '';
        var box = el('div', 'ar-list');
        var start = firstRow * LIST_ROWS;
        var end = Math.min(list.length, start + LIST_ROWS);
        for (var i = start; i < end; i++) {
            (function (idx) {
                var it = list[idx];
                var row = el('div', 'ar-row' + (idx === S.gi ? ' focus' : ''));
                row.setAttribute('data-i', String(idx));
                row.appendChild(el('div', 'ar-num', String(idx + 1)));
                var lg = el('div', 'ar-logo');
                if (it.l) {
                    var im = document.createElement('img');
                    im.onerror = function () { im.style.display = 'none'; };
                    im.src = logoToPoster(it.l);
                    lg.appendChild(im);
                }
                row.appendChild(lg);
                var txt = el('div', 'ar-rowtxt');
                row.appendChild(txt);
                if (S.view === 'eps') {
                    txt.appendChild(el('div', 'ar-rowname', it.ep || it.t));
                    txt.appendChild(el('div', 'ar-rowsub', it.ep ? it.t : ''));
                } else {
                    txt.appendChild(el('div', 'ar-rowname', it.t));
                    txt.appendChild(el('div', 'ar-rowsub', shortCat(it.g)));
                }
                row.onclick = function () { S.gi = idx; activate(); };
                box.appendChild(row);
            })(i);
        }
        bodyBox.appendChild(box);
    }

    /* ---------- focus movement ---------- */
    function ensureVisible() {
        if (S.tab === 'channels' || S.view === 'eps') {
            var r = Math.floor(S.gi / LIST_ROWS);
            if (S.gi < S.first * LIST_ROWS) S.first = r;
            else if (S.gi >= (S.first + 1) * LIST_ROWS) S.first = r;
        } else {
            var row = Math.floor(S.gi / COLS);
            if (row < S.first) S.first = row;
            else if (row > S.first + (GRID_ROWS - 1)) S.first = row - (GRID_ROWS - 1);
        }
    }

    function listLength() {
        if (S.view === 'eps') return (S.eps || []).length;
        catLists();
        return (D.list || []).length;
    }

    function pickTab(n) {
        if (n < 0 || n >= TABS.length) return;
        S.ti = n; S.tab = TABS[n].key;
        S.cat = ''; S.ci = 0; S.gi = 0; S.first = 0; S.view = 'grid'; S.eps = null;
        renderAll();
    }
    function pickChip(n) {
        var cats = categoriesFor(S.tab);
        S.view = 'grid'; S.eps = null;
        S.ci = n; S.cat = n === 0 ? '' : (cats[n - 1] ? cats[n - 1].g : '');
        S.gi = 0; S.first = 0;
        renderAll();
    }
    function hasChips() {
        return D.items && categoriesFor(S.tab).length > 1;
    }

    function move(dir) {
        /* dir: 'left' | 'right' | 'up' | 'down' (physical directions; RTL: left = forward) */
        if (D.loading || D.error || !D.items) return;
        var len = listLength();
        if (S.zone === 'tabs') {
            if (dir === 'left') pickTab((S.ti + 1) % TABS.length);
            else if (dir === 'right') pickTab((S.ti + TABS.length - 1) % TABS.length);
            else if (dir === 'down') {
                if (hasChips()) { S.zone = 'chips'; renderAll(); }
                else if (len) { S.zone = 'grid'; S.gi = 0; S.first = 0; renderAll(); }
            }
            return;
        }
        if (S.zone === 'chips') {
            var cats = categoriesFor(S.tab);
            var max = cats.length; /* 0..max */
            if (dir === 'left' && S.ci < max) { pickChip(S.ci + 1); }
            else if (dir === 'right' && S.ci > 0) { pickChip(S.ci - 1); }
            else if (dir === 'up') { S.zone = 'tabs'; S.ti = Math.max(0, tabsIndex()); renderAll(); }
            else if (dir === 'down') {
                if (len) { S.zone = 'grid'; S.gi = 0; S.first = 0; renderAll(); }
            }
            return;
        }
        /* grid / list */
        if (!len) return;
        var rowsVisible = (S.tab === 'channels' || S.view === 'eps') ? LIST_ROWS : COLS;
        if (S.tab === 'channels' || S.view === 'eps') {
            if (dir === 'left') { if (S.gi < len - 1) S.gi++; }
            else if (dir === 'right') { if (S.gi > 0) S.gi--; }
            else if (dir === 'up') {
                if (S.gi >= LIST_ROWS) { S.gi -= LIST_ROWS; }
                else if (S.zone === 'grid') { S.zone = hasChips() ? 'chips' : 'tabs'; S.ci = S.ci || 0; }
            }
            else if (dir === 'down') { if (S.gi + LIST_ROWS < len) S.gi += LIST_ROWS; }
        } else {
            if (dir === 'left') { if (S.gi < len - 1) S.gi++; }
            else if (dir === 'right') { if (S.gi > 0) S.gi--; }
            else if (dir === 'up') {
                if (S.gi >= COLS) S.gi -= COLS;
                else if (S.zone === 'grid') { S.zone = hasChips() ? 'chips' : 'tabs'; }
            }
            else if (dir === 'down') { if (S.gi + COLS < len) S.gi += COLS; }
        }
        var prevFirst = S.first;
        ensureVisible();
        if (prevFirst !== S.first) renderAll(); else if (S.tab === 'channels' || S.view === 'eps') applyListFocus(); else applyGridFocus();
    }

    function tabsIndex() {
        for (var i = 0; i < TABS.length; i++) if (TABS[i].key === S.tab) return i;
        return 0;
    }

    /* ---------- actions ---------- */
    function playItem(it) {
        try {
            if (!it || !it.u) return;
            var data = { title: it.t || '', url: it.u };
            if (it.sec === 'channels' || /\.m3u8(\?|$)/i.test(it.u)) { data.iptv = true; data.tv = true; }
            if (window.Lampa.Player && Lampa.Player.play) Lampa.Player.play(data);
        } catch (e) {}
    }

    function activate() {
        if (!D.items) return;
        if (S.view === 'eps') {
            var ep = (S.eps || [])[S.gi];
            if (ep) playItem(ep);
            return;
        }
        catLists();
        var list = D.list || [];
        var it = list[S.gi];
        if (!it) return;
        if (it.kind === 'show') {
            S.epsBack = S.gi;
            S.eps = it.eps; S.epsTitle = it.t; S.view = 'eps';
            S.gi = 0; S.first = 0;
            renderAll();
            return;
        }
        playItem(it);
    }

    function okKey() {
        if (S.zone === 'tabs') {
            S.zone = 'grid'; S.gi = 0; S.first = 0; renderAll(); return;
        }
        if (S.zone === 'chips') {
            S.zone = 'grid'; S.gi = 0; S.first = 0; renderAll(); return;
        }
        activate();
    }

    function backKey() {
        if (S.view === 'eps') {
            S.view = 'grid'; S.eps = null; S.gi = S.epsBack || 0; S.first = Math.floor(S.gi / COLS); renderAll();
            return;
        }
        if (S.zone === 'chips' || S.zone === 'grid') {
            /* first back: to tabs; second back: leave ipTV */
            S.zone = 'tabs'; S.ti = tabsIndex(); renderAll();
            return;
        }
        D.backArmed = true;
        hideOverlay();
        try { if (Lampa.Activity.backward) Lampa.Activity.backward(); } catch (e) {}
    }

    /* ---------- visibility & controller ---------- */
    function activeComponent() {
        try {
            var a = Lampa.Activity.active ? Lampa.Activity.active() : null;
            return (a && a.component) || '';
        } catch (e) { return ''; }
    }

    function layerOpened() {
        try {
            var b = document.body.className || '';
            if (/settings--open|selectbox--open/.test(b)) return true;
        } catch (e) {}
        try {
            if (document.querySelector('.modal,.player,.youtube-player,.search,.search-box,.console')) return true;
        } catch (e2) {}
        try {
            if (window.Lampa.Player && typeof Lampa.Player.opened === 'function' && Lampa.Player.opened()) return true;
        } catch (e3) {}
        try {
            var n = Lampa.Controller && Lampa.Controller.enabled ? Lampa.Controller.enabled().name : '';
            if (n && n !== CTRL && n !== 'content') {
                if (/settings|input|select|search|keyboard|menu|head/.test(n)) return true;
            }
        } catch (e4) {}
        return false;
    }

    function shouldShow() {
        return activeComponent() === COMP && !layerOpened();
    }

    function showOverlay() {
        if (!root) build();
        if (root.parentNode !== document.body) { try { document.body.appendChild(root); } catch (e) {} }
        if (root.style.display === 'none') root.style.display = 'flex';
        visible = true;
        ensureData();
        if (S.zone === 'tabs' && !D.backArmed) S.zone = 'grid';
        renderAll();
        armController();
    }
    function hideOverlay() {
        visible = false;
        if (root) root.style.display = 'none';
    }

    function armController() {
        try {
            if (!Lampa.Controller) return;
            if (!window.__arIptvCtrl) {
                window.__arIptvCtrl = true;
                Lampa.Controller.add(CTRL, {
                    invisible: true,
                    toggle: function () {},
                    left: function () { move('left'); },
                    right: function () { move('right'); },
                    up: function () { move('up'); },
                    down: function () { move('down'); },
                    enter: function () { okKey(); },
                    long: function () { okKey(); },
                    back: function () { backKey(); }
                });
            }
            var n = Lampa.Controller.enabled ? Lampa.Controller.enabled().name : '';
            if (n !== CTRL) Lampa.Controller.toggle(CTRL, true);
        } catch (e) {}
    }

    function watch() {
        try {
            var show = shouldShow();
            if (show) {
                if (!visible || !root) showOverlay();
                else {
                    /* keep our controller on top unless a layer just took it */
                    try {
                        var n = Lampa.Controller.enabled().name;
                        if (n === 'content' && activeComponent() === COMP) Lampa.Controller.toggle(CTRL, true);
                    } catch (e1) {}
                }
            } else if (visible) {
                hideOverlay();
            }
        } catch (e2) {}
    }

    /* ---------- wiring ---------- */
    try { patchComponent(); } catch (e) {}
    try {
        if (window.Lampa.Listener && Lampa.Listener.follow) {
            Lampa.Listener.follow('activity', function () { setTimeout(watch, 50); });
            Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') { try { patchComponent(); } catch (e1) {} } });
        }
    } catch (e3) {}

    try { setTimeout(forceHome, 900); } catch (e4) {}
    setInterval(watch, 400);
    setTimeout(watch, 300);
}();
