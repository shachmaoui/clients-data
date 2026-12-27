/*
 * SaidTV — Lampa plugin
 *
 * Adds one section of its own to a Lampa app: the Arabic channels from our list, and under them the on-demand titles
 * from the archive files, under the group names we already use. Everything it shows comes from one JSON file on the
 * clients-data repo, fetched only when the section is opened. Nothing is fetched at boot, so the home screen is
 * exactly as fast as it was.
 *
 * ES5 only: this runs on a Tizen 3.0 set with an old Chromium.
 *
 * What it does not do: it never touches Lampa's online module, it never calls a server of ours, and if the JSON is
 * missing, slow or broken it shows nothing at all instead of an error.
 */
(function () {
    'use strict';

    if (window.__SAIDTV_PLUGIN) return;
    window.__SAIDTV_PLUGIN = 1;

    var DATA = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/saidtv-plugin.json';
    var TIMEOUT = 12000;
    var ACCENT = '#3b7cf6';
    var CH_W = 196, CH_GAP = 16;          /* channel tile and gap */
    var PO_W = 150, PO_GAP = 14;          /* poster card and gap */
    var ROWS_VISIBLE = 2;                 /* archive rows on screen at once */

    var cache = null;          /* the parsed JSON, once fetched */
    var CACHE_KEY = 'saidtv_plugin_data';
    var CACHE_TTL = 6 * 3600 * 1000;

    var root = null, data = null;
    var zone = 'chips';        /* chips | channels | rows */
    var gi = 0, ci = 0, chi = 0;
    var ri = 0, rci = 0, rowTop = 0;

    function el(tag, cls, text) {
        var d = document.createElement(tag);
        if (cls) d.className = cls;
        if (text != null) d.textContent = String(text);
        return d;
    }
    function css(node, s) { node.setAttribute('style', s); return node; }

    /* ---------- the data ---------- */

    function get(url, ok, fail) {
        var x = null, done = false;
        function fin(good, text) { if (done) return; done = true; if (good) ok(text); else fail(); }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url + (url.indexOf('?') < 0 ? '?' : '&') + 't=' + Math.floor(Date.now() / 6e5), true); }
        catch (e2) { fin(false); return; }
        try { x.timeout = TIMEOUT; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText);
            else fin(false);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    function clean(list) {
        var out = [], i;
        if (!list || !list.length) return out;
        for (i = 0; i < list.length; i++) {
            var g = list[i];
            if (g && g.title && g.items && g.items.length) out.push({ title: String(g.title), items: g.items });
        }
        return out;
    }

    function parse(txt) {
        var d = null;
        try { d = JSON.parse(txt); } catch (e) { return null; }
        if (!d || typeof d !== 'object') return null;
        var groups = clean(d.groups), rows = clean(d.rows);
        if (!groups.length && !rows.length) return null;
        return { groups: groups, rows: rows };
    }

    function cached() {
        try {
            var raw = window.localStorage.getItem(CACHE_KEY);
            if (!raw) return null;
            var o = JSON.parse(raw);
            if (!o || !o.d || !o.t || (Date.now() - o.t) > CACHE_TTL) return null;
            return parse(JSON.stringify(o.d));
        } catch (e) { return null; }
    }
    function remember(d) {
        try { window.localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) { }
    }

    /* ---------- playback ---------- */

    function playUrl(url, title) {
        if (!url) return;
        try {
            if (window.Lampa && Lampa.Player && Lampa.Player.play) {
                Lampa.Player.play({ title: title || '', url: url });
                close();
                return;
            }
        } catch (e) { }
        try { window.open(String(url), '_blank'); } catch (e2) { }
    }

    /* An archive title has no stream URL until we ask: the identifier is in the JSON, and the file list comes from
       archive.org's own metadata endpoint when he presses OK. Silent if it does not answer. */
    function playArchive(id, title) {
        if (!id) return;
        var url = 'https://archive.org/metadata/' + encodeURIComponent(id);
        get(url, function (txt) {
            var d = null;
            try { d = JSON.parse(txt); } catch (e) { return; }
            var files = (d && d.files) || [], pick = '', i, f;
            for (i = 0; i < files.length; i++) {
                f = files[i];
                if (!f || !f.name) continue;
                if (/\.(mp4|m4v|webm)$/i.test(f.name) && (!pick || /h\.264|mpeg4|512kb|mp4/i.test(f.format || ''))) {
                    pick = f.name;
                    if (/h\.264|mpeg4/i.test(f.format || '')) break;
                }
            }
            if (!pick) return;
            playUrl('https://archive.org/download/' + encodeURIComponent(id) + '/' + encodeURIComponent(pick).replace(/%2F/g, '/'), title);
        }, function () { });
    }

    /* ---------- the overlay ---------- */

    function close() {
        try { if (root && root.parentNode) root.parentNode.removeChild(root); } catch (e) { }
        root = null;
        try { document.removeEventListener('keydown', onKey, true); } catch (e2) { }
        try {
            if (window.Lampa && Lampa.Controller && Lampa.Controller.enable) Lampa.Controller.enable('global');
        } catch (e3) { }
    }

    function strip(inner, index, cardW, gap) {
        var off = index > 2 ? (index - 2) * (cardW + gap) : 0;
        inner.style.setProperty('transform', 'translateX(' + off + 'px)');
        inner.style.setProperty('-webkit-transform', 'translateX(' + off + 'px)');
    }

    function paintChips() {
        var bar = root.querySelector('#stv-chips');
        while (bar.firstChild) bar.removeChild(bar.firstChild);
        var list = data.groups, i;
        for (i = 0; i < list.length; i++) {
            (function (n) {
                var on = (zone === 'chips' && n === ci);
                var c = el('div', 'stv-chip', list[n].title + '  ' + list[n].items.length);
                css(c, 'display:inline-block;padding:10px 20px;margin:0 0 0 12px;border-radius:999px;font-size:20px;'
                    + 'color:' + (on ? '#fff' : '#dfe7f3') + ';background:' + (on ? ACCENT : '#181d26') + ';'
                    + 'border:1px solid ' + (on ? ACCENT : '#232a35'));
                c.onclick = function () { gi = n; ci = n; chi = 0; zone = 'channels'; paintChips(); paintChannels(); };
                bar.appendChild(c);
            })(i);
        }
    }

    function paintChannels() {
        var wrap = root.querySelector('#stv-chans');
        var inner = root.querySelector('#stv-chans-in');
        var head = root.querySelector('#stv-head');
        while (inner.firstChild) inner.removeChild(inner.firstChild);
        var src = (data.groups[gi] && data.groups[gi].items) || [];
        if (head) head.textContent = (data.groups[gi] ? data.groups[gi].title : '') + '  ·  ' + src.length;
        if (chi > src.length - 1) chi = src.length ? src.length - 1 : 0;
        var i;
        for (i = 0; i < src.length; i++) {
            (function (n) {
                var it = src[n];
                var on = (zone === 'channels' && n === chi);
                var t = el('div', 'stv-tile');
                css(t, 'display:inline-block;vertical-align:top;width:' + CH_W + 'px;margin:0 0 0 ' + CH_GAP + 'px;padding:10px;'
                    + 'border-radius:14px;background:#12161d;border:1px solid ' + (on ? ACCENT : '#1c232e') + ';'
                    + (on ? 'box-shadow:0 0 0 3px ' + ACCENT + ';' : ''));
                var box = css(el('div'), 'width:' + (CH_W - 20) + 'px;height:96px;display:flex;align-items:center;'
                    + 'justify-content:center;border-radius:10px;background:rgba(255,255,255,.04);overflow:hidden');
                if (it.logo) {
                    var img = el('img'); img.src = String(it.logo);
                    css(img, 'max-width:' + (CH_W - 40) + 'px;max-height:84px;object-fit:contain');
                    box.appendChild(img);
                } else {
                    box.appendChild(css(el('span', null, String(it.title || '?').charAt(0)),
                        'font-size:38px;font-weight:bold;color:#ffffff'));
                }
                t.appendChild(box);
                t.appendChild(css(el('div', null, it.title || ''),
                    'margin-top:9px;font-size:16px;color:#eef2f8;direction:rtl;text-align:center;'
                    + 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis'));
                t.onclick = function () { playUrl(it.url, it.title); };
                inner.appendChild(t);
            })(i);
        }
        strip(inner, chi, CH_W, CH_GAP);
    }

    function paintRows() {
        var host = root.querySelector('#stv-rows');
        while (host.firstChild) host.removeChild(host.firstChild);
        var list = data.rows, i, j;
        for (i = rowTop; i < list.length && i < rowTop + ROWS_VISIBLE; i++) {
            (function (n) {
                var block = el('div', 'stv-row');
                css(block, 'margin-bottom:14px');
                var head = el('div', null, list[n].title + '  ·  ' + list[n].items.length);
                css(head, 'font-size:22px;font-weight:bold;color:' + (zone === 'rows' && n === ri ? '#ffffff' : '#cfd8e6')
                    + ';direction:rtl;text-align:right;margin-bottom:8px');
                block.appendChild(head);
                var wrap = css(el('div'), 'overflow:hidden;direction:rtl;white-space:nowrap;height:196px');
                var inner = css(el('div'), 'display:inline-block;transition:none');
                var src = list[n].items, k;
                for (k = 0; k < src.length; k++) {
                    (function (m) {
                        var it = src[m];
                        var on = (zone === 'rows' && n === ri && m === rci);
                        var c = el('div', 'stv-poster');
                        css(c, 'display:inline-block;vertical-align:top;width:' + PO_W + 'px;margin:0 0 0 ' + PO_GAP + 'px;'
                            + 'border-radius:12px;overflow:hidden;background:#12161d;border:1px solid '
                            + (on ? ACCENT : '#1c232e') + ';' + (on ? 'box-shadow:0 0 0 3px ' + ACCENT + ';' : ''));
                        var img = el('img');
                        if (it.poster) { img.src = String(it.poster); } 
                        css(img, 'width:100%;height:118px;object-fit:cover;display:block;background:#1a1f27');
                        c.appendChild(img);
                        c.appendChild(css(el('div', null, it.title || ''),
                            'padding:8px 9px;font-size:14px;line-height:1.25;color:#eef2f8;direction:rtl;text-align:right;'
                            + 'white-space:normal;height:56px;overflow:hidden'));
                        c.onclick = function () { playArchive(it.id, it.title); };
                        inner.appendChild(c);
                    })(k);
                }
                wrap.appendChild(inner);
                block.appendChild(wrap);
                host.appendChild(block);
                if (zone === 'rows' && n === ri) strip(inner, rci, PO_W, PO_GAP);
            })(i);
        }
    }

    function repaint() {
        paintChips();
        paintChannels();
        paintRows();
    }

    function move(dx, dy) {
        if (zone === 'chips') {
            var n = data.groups.length;
            if (dx) { ci = (ci + dx + n) % n; gi = ci; chi = 0; repaint(); return; }
            if (dy > 0) { zone = 'channels'; chi = 0; repaint(); return; }
            return;
        }
        if (zone === 'channels') {
            var count = (data.groups[gi] && data.groups[gi].items.length) || 0;
            if (dx) { chi = (chi + dx + count) % count; paintChannels(); return; }
            if (dy > 0) {
                if (!data.rows.length) return;
                zone = 'rows'; ri = 0; rci = 0; rowTop = 0; repaint(); return;
            }
            if (dy < 0) { zone = 'chips'; repaint(); return; }
            return;
        }
        /* rows */
        var row = data.rows[ri];
        if (dx) {
            if (!row) return;
            var c2 = row.items.length;
            rci = (rci + dx + c2) % c2;
            paintRows(); return;
        }
        if (dy > 0) {
            if (ri >= data.rows.length - 1) return;
            ri++; rci = 0;
            if (ri >= rowTop + ROWS_VISIBLE) rowTop = ri - ROWS_VISIBLE + 1;
            paintRows(); return;
        }
        if (dy < 0) {
            if (ri === 0) { zone = 'channels'; repaint(); return; }
            ri--; rci = 0;
            if (ri < rowTop) rowTop = ri;
            paintRows(); return;
        }
    }

    function onKey(e) {
        var k = e.keyCode || 0;
        if (k === 37) { move(-1, 0); }
        else if (k === 39) { move(1, 0); }
        else if (k === 38) { move(0, -1); }
        else if (k === 40) { move(0, 1); }
        else if (k === 13) {
            if (zone === 'chips') { zone = 'channels'; chi = 0; repaint(); }
            else if (zone === 'channels') { var it = data.groups[gi].items[chi]; if (it) playUrl(it.url, it.title); }
            else { var r = data.rows[ri]; if (r && r.items[rci]) playArchive(r.items[rci].id, r.items[rci].title); }
        } else if (k === 8 || k === 27 || k === 461) {
            close(); e.preventDefault(); e.stopPropagation(); return;
        } else { return; }
        e.preventDefault();
        e.stopPropagation();
    }

    function open() {
        function show(d) {
            data = d;
            gi = 0; ci = 0; chi = 0; ri = 0; rci = 0; rowTop = 0; zone = 'chips';
            root = css(el('div', 'stv-root'),
                'position:fixed;left:0;top:0;right:0;bottom:0;z-index:9000;background:#0b0d11;direction:rtl;'
                + 'padding:26px 40px;overflow:hidden;font-family:Arial,Tahoma,sans-serif');
            root.appendChild(css(el('div', null, 'Nostra'),
                'font-size:36px;font-weight:bold;color:#ffffff;direction:rtl;text-align:right;margin-bottom:4px'));
            root.appendChild(css(el('div', null, 'قنوات وأفلام'),
                'font-size:18px;color:#9fb0c4;direction:rtl;text-align:right;margin-bottom:16px'));
            var chips = el('div'); chips.id = 'stv-chips';
            css(chips, 'direction:rtl;text-align:right;margin-bottom:14px;white-space:nowrap;overflow:hidden');
            var head = el('div'); head.id = 'stv-head';
            css(head, 'font-size:24px;font-weight:bold;color:#eef2f8;direction:rtl;text-align:right;margin-bottom:10px');
            var chans = el('div'); chans.id = 'stv-chans';
            css(chans, 'overflow:hidden;direction:rtl;white-space:nowrap;margin-bottom:18px');
            var chansIn = el('div'); chansIn.id = 'stv-chans-in';
            css(chansIn, 'display:inline-block');
            chans.appendChild(chansIn);
            var rows = el('div'); rows.id = 'stv-rows';
            css(rows, 'direction:rtl;text-align:right;overflow:hidden');
            root.appendChild(chips);
            root.appendChild(head);
            root.appendChild(chans);
            root.appendChild(rows);
            document.body.appendChild(root);
            repaint();
            document.addEventListener('keydown', onKey, true);
            try {
                if (window.Lampa && Lampa.Controller && Lampa.Controller.add) {
                    Lampa.Controller.add('saidtv', {
                        link: function () { }, up: function () { }, down: function () { },
                        left: function () { }, right: function () { }
                    });
                    Lampa.Controller.toggle('saidtv');
                }
            } catch (e) { }
        }

        if (cache) { show(cache); return; }
        var held = cached();
        if (held) { cache = held; show(held); return; }
        get(DATA, function (txt) {
            var d = parse(txt);
            if (!d) return;
            cache = d;
            remember(d);
            show(d);
        }, function () { /* silent: the section simply does not open */ });
    }

    /* ---------- wiring into Lampa ---------- */

    function menuIcon() {
        return '<svg viewBox="0 0 24 24" fill="currentColor" style="width:1em;height:1em">'
            + '<path d="M3 5h18v11H3z" opacity=".35"/><path d="M3 5h18v2H3zm0 4h12v1H3zm0 3h9v1H3z"/>'
            + '<path d="M10 18l5-3-5-3z"/></svg>';
    }

    function existing() {
        try {
            var items = document.querySelectorAll('.menu__list .menu__item');
            for (var i = 0; i < items.length; i++) if (items[i].__saidtvMenu) return items[i];
        } catch (e) { }
        return null;
    }

    function drop() {
        try {
            var items = document.querySelectorAll('.menu__item');
            for (var i = 0; i < items.length; i++) {
                if (items[i].__saidtvMenu && items[i].parentNode) items[i].parentNode.removeChild(items[i]);
            }
        } catch (e) { }
    }

    /* The entry belongs at the bottom of the main menu. appendChild on a node already in the list moves it, so this
       adds it the first time and keeps it last every time Lampa rebuilds the menu. */
    function start() {
        try {
            /* Lampa's menu is several lists stacked, not one: the bottom of the menu is the last visible list, so
               that is where the entry goes. */
            var lists = document.querySelectorAll('.menu__list'), list = null, i;
            for (i = 0; i < lists.length; i++) {
                if (lists[i].getBoundingClientRect().width > 0) list = lists[i];
            }
            if (!list && lists.length) list = lists[lists.length - 1];
            if (!list) return;
            var li = existing();
            if (li && li.parentNode !== list) { li.parentNode.removeChild(li); }
            if (!li) {
                li = el('li', 'menu__item selector');
                li.__saidtvMenu = 1;
                li.innerHTML = '<div class="menu__ico">' + menuIcon() + '</div><div class="menu__text">Nostra</div>';
                li.onclick = function (e) { try { e.preventDefault(); } catch (e1) { } open(); };
            }
            if (list.lastChild !== li) list.appendChild(li);
            /* the list itself is watched from the first time it is found, so anything Lampa adds later still ends up
               above Nostra instead of below it */
            if (!list.__saidtvWatched && window.MutationObserver) {
                list.__saidtvWatched = 1;
                var mo = new MutationObserver(function () { start(); });
                mo.observe(list, { childList: true });
            }
        } catch (e) { }
    }

    function boot() {
        start();
        try {
            if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
                Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') start(); });
                Lampa.Listener.follow('menu', function () { start(); });
            }
        } catch (e) { }
        var delays = [300, 1200, 3000, 6000, 10000, 16000], i;
        for (i = 0; i < delays.length; i++) {
            (function (d) { setTimeout(start, d); })(delays[i]);
        }
        setInterval(start, 4000);

    }

    if (window.appready) boot();
    else {
        try { Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') boot(); }); } catch (e2) { }
        try { document.addEventListener('DOMContentLoaded', boot, true); } catch (e3) { }
    }
})();
