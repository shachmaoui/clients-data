/*
 * SaidTV — Lampa plugin
 *
 * Adds one section of its own to a Lampa app: the Arabic channels from our list, and the on-demand titles from the
 * archive files, under the group names we already use. Everything it shows comes from one JSON file on the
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

    var cache = null;          /* the parsed JSON, once fetched */
    var CACHE_KEY = 'saidtv_plugin_data';
    var CACHE_TTL = 6 * 3600 * 1000;   /* six hours: one fetch a day is enough, and a stale copy still opens */
    var root = null;           /* the overlay, while it is open */
    var data = null;           /* what the overlay is showing */
    var gi = 0;                /* selected group */
    var zone = 'chips';        /* 'chips' or 'items' */
    var ci = 0;                /* selected chip */
    var ii = 0;                /* selected item */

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

    function parse(txt) {
        var d = null;
        try { d = JSON.parse(txt); } catch (e) { return null; }
        if (!d || typeof d !== 'object') return null;
        var groups = [], rows = [], i;
        if (d.groups && d.groups.length) {
            for (i = 0; i < d.groups.length; i++) {
                var g = d.groups[i];
                if (g && g.title && g.items && g.items.length) groups.push({ title: String(g.title), items: g.items });
            }
        }
        if (d.rows && d.rows.length) {
            for (i = 0; i < d.rows.length; i++) {
                var r = d.rows[i];
                if (r && r.title && r.items && r.items.length) rows.push({ title: String(r.title), items: r.items });
            }
        }
        if (!groups.length && !rows.length) return null;
        return { groups: groups, rows: rows };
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

    function paintChips() {
        var bar = root.querySelector('#stv-chips');
        while (bar.firstChild) bar.removeChild(bar.firstChild);
        var list = data.groups;
        for (var i = 0; i < list.length; i++) {
            (function (n) {
                var c = el('div', 'stv-chip' + (n === ci ? ' stv-on' : ''), list[n].title + '  ' + list[n].items.length);
                css(c, 'display:inline-block;padding:10px 20px;margin:0 0 0 12px;border-radius:999px;font-size:21px;'
                    + 'color:#dfe7f3;background:#181d26;border:1px solid ' + (n === ci ? ACCENT : '#232a35') + ';'
                    + (n === ci ? 'background:' + ACCENT + ';color:#fff;' : ''));
                c.onmouseover = function () { ci = n; zone = 'chips'; gi = n; paintChips(); paintItems(); };
                c.onclick = function () { gi = n; ci = n; paintItems(); };
                bar.appendChild(c);
            })(i);
        }
    }

    function paintItems() {
        var grid = root.querySelector('#stv-grid');
        var head = root.querySelector('#stv-head');
        while (grid.firstChild) grid.removeChild(grid.firstChild);
        var src = (data.groups[gi] && data.groups[gi].items) || [];
        if (head) head.textContent = (data.groups[gi] ? data.groups[gi].title : '') + '  ·  ' + src.length;
        if (ii > src.length - 1) ii = src.length ? src.length - 1 : 0;
        for (var i = 0; i < src.length; i++) {
            (function (n) {
                var it = src[n];
                var t = el('div', 'stv-tile' + (n === ii && zone === 'items' ? ' stv-focus' : ''));
                css(t, 'display:inline-block;vertical-align:top;width:196px;margin:0 0 18px 18px;padding:12px;'
                    + 'border-radius:14px;background:#12161d;border:1px solid ' + (n === ii && zone === 'items' ? ACCENT : '#1c232e') + ';'
                    + (n === ii && zone === 'items' ? 'box-shadow:0 0 0 3px ' + ACCENT + ';' : ''));
                var box = css(el('div'), 'width:172px;height:96px;display:flex;align-items:center;justify-content:center;'
                    + 'border-radius:10px;background:rgba(255,255,255,.04);overflow:hidden');
                if (it.logo) {
                    var img = el('img');
                    img.src = String(it.logo);
                    css(img, 'max-width:150px;max-height:84px;object-fit:contain');
                    box.appendChild(img);
                } else {
                    box.appendChild(css(el('span', null, String(it.title || '?').charAt(0)),
                        'font-size:38px;font-weight:bold;color:#ffffff'));
                }
                t.appendChild(box);
                var nm = css(el('div', null, it.title || ''), 'margin-top:10px;font-size:17px;color:#eef2f8;'
                    + 'direction:rtl;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis');
                t.appendChild(nm);
                t.onmouseover = function () { zone = 'items'; ii = n; paintItems(); };
                t.onclick = function () { play(src[n]); };
                grid.appendChild(t);
            })(i);
        }
    }

    function play(it) {
        if (!it || !it.url) return;
        try {
            if (window.Lampa && Lampa.Player && Lampa.Player.play) {
                Lampa.Player.play({ title: it.title || '', url: it.url });
                close();
                return;
            }
        } catch (e) { }
        try { window.open(String(it.url), '_blank'); } catch (e2) { }
    }

    function move(dx, dy) {
        if (zone === 'chips') {
            var n = data.groups.length;
            if (dx) { ci = (ci + dx + n) % n; gi = ci; paintChips(); paintItems(); return; }
            if (dy > 0) { zone = 'items'; ii = 0; paintItems(); return; }
            return;
        }
        var count = (data.groups[gi] && data.groups[gi].items.length) || 0;
        if (dx) { ii = (ii + dx + count) % count; paintItems(); return; }
        if (dy > 0) { ii = Math.min(count - 1, ii + 6); paintItems(); return; }
        if (dy < 0) {
            if (ii < 6) { zone = 'chips'; paintChips(); paintItems(); return; }
            ii = Math.max(0, ii - 6); paintItems(); return;
        }
    }

    function onKey(e) {
        var k = e.keyCode || 0;
        if (k === 37) { move(-1, 0); }                 /* left */
        else if (k === 39) { move(1, 0); }             /* right */
        else if (k === 38) { move(0, -1); }            /* up */
        else if (k === 40) { move(0, 1); }             /* down */
        else if (k === 13) {                           /* ok */
            if (zone === 'chips') { zone = 'items'; ii = 0; paintItems(); }
            else { play(data.groups[gi].items[ii]); }
        } else if (k === 8 || k === 27 || k === 461) { /* back */
            close(); e.preventDefault(); e.stopPropagation();
            return;
        } else { return; }
        e.preventDefault();
        e.stopPropagation();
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

    function open() {
        function show(d) {
            data = d;
            gi = 0; ci = 0; ii = 0; zone = 'chips';
            root = css(el('div', 'stv-root'),
                'position:fixed;left:0;top:0;right:0;bottom:0;z-index:9000;background:#0b0d11;direction:rtl;'
                + 'padding:34px 46px;overflow:hidden;font-family:Arial,Tahoma,sans-serif');
            var title = css(el('div', null, 'سعيد تيفي'), 'font-size:40px;font-weight:bold;color:#ffffff;'
                + 'direction:rtl;text-align:right;margin-bottom:6px');
            var sub = css(el('div', null, 'قنوات وأفلام'), 'font-size:19px;color:#9fb0c4;direction:rtl;'
                + 'text-align:right;margin-bottom:22px');
            var chips = el('div', 'stv-chips');
            chips.id = 'stv-chips';
            css(chips, 'direction:rtl;text-align:right;margin-bottom:26px;white-space:nowrap;overflow:hidden');
            var head = el('div', 'stv-head');
            head.id = 'stv-head';
            css(head, 'font-size:26px;font-weight:bold;color:#eef2f8;direction:rtl;text-align:right;margin-bottom:14px');
            var grid = el('div', 'stv-grid');
            grid.id = 'stv-grid';
            css(grid, 'direction:rtl;text-align:right;overflow:hidden');
            root.appendChild(title);
            root.appendChild(sub);
            root.appendChild(chips);
            root.appendChild(head);
            root.appendChild(grid);
            document.body.appendChild(root);
            paintChips();
            paintItems();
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
            if (!d) return;                       /* nothing to show: no error, no empty screen */
            cache = d;
            remember(d);
            show(d);
        }, function () { /* silent: the section simply does not open */ });
    }

    /* ---------- wiring into Lampa ---------- */

    function menuIcon() {
        return '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="width:1em;height:1em">'
            + '<path d="M3 5h18v11H3z" opacity=".35"/><path d="M3 5h18v2H3zm0 4h12v1H3zm0 3h9v1H3z"/>'
            + '<path d="M10 18l5-3-5-3z"/></svg>';
    }

    /* The menu is rebuilt by Lampa more than once while the app starts, and an item added before that render is
       thrown away. So the button is added when the app is ready and again on the menu event, and a short retry
       ladder covers the rest — a few DOM queries, no request, nothing that costs the home screen. */
    function present() {
        try {
            var items = document.querySelectorAll('.menu__list .menu__item');
            for (var i = 0; i < items.length; i++) {
                if (items[i].__saidtvMenu) return true;
            }
        } catch (e) { }
        return false;
    }

    /* Lampa's own Menu.addButton appends into a cached copy of the menu, and the menu that is on screen is rebuilt
       from scratch while the app starts — the button never reached the screen. So the item goes straight into the
       menu list that is actually in the document, with the same classes Lampa uses, so its own controller walks
       into it like any other entry. */
    function start() {
        try {
            if (present()) return;
            var list = document.querySelector('.menu__list');
            if (!list) return;
            var li = el('li', 'menu__item selector');
            li.__saidtvMenu = 1;
            li.innerHTML = '<div class="menu__ico">' + menuIcon() + '</div>'
                + '<div class="menu__text">سعيد تيفي</div>';
            li.onclick = function (e) {
                try { e.preventDefault(); } catch (e1) { }
                open();
            };
            list.appendChild(li);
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
        var delays = [300, 1200, 3000, 6000, 10000, 16000];
        for (var i = 0; i < delays.length; i++) {
            (function (d) { setTimeout(start, d); })(delays[i]);
        }
        /* and a cheap watch afterwards: one query every few seconds puts the item back if the menu was rebuilt.
           No request, no data, nothing on the home screen changes. */
        setInterval(start, 4000);
    }

    if (window.appready) boot();
    else {
        try {
            Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') boot(); });
        } catch (e2) { }
        try { document.addEventListener('DOMContentLoaded', boot, true); } catch (e3) { }
    }
})();
