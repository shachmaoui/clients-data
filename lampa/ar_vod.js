/*!
 * Lampa: أفلام و مسلسلات — Arabic VOD browser for an Xtream Codes line.
 * v1.0.0
 */
(function () {
    'use strict';
    if (!window.Lampa || !Lampa.SettingsApi || !Lampa.Component) return;
    var ID = 'ar_vod';
    var NAME = 'أفلام و مسلسلات';
    var PAGE = 120;
    var ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v10h16V7H4zm2 2h4.5v4.5H6V9zm6 0h6v2h-6V9zm0 3h6v1.5h-6V12z"/></svg>';

    function sget(k, d) {
        var v = Lampa.Storage.get(ID + '_' + k, d);
        if (v === undefined || v === null || v === 'undefined' || v === 'null') return d;
        return v;
    }
    function parseLine(raw) {
        if (!raw) return null;
        raw = String(raw).trim();
        if (!raw) return null;
        var u = raw.match(/[?&]username=([^&]+)/i);
        var p = raw.match(/[?&]password=([^&]+)/i);
        if (u && p) {
            var host = raw.replace(/^[a-z]+:\/\//i, '').split('/')[0];
            if (!host) return null;
            return { host: host, user: decodeURIComponent(u[1]), pass: decodeURIComponent(p[1]) };
        }
        var parts = raw.split(/[|;,]+/);
        if (parts.length >= 3) {
            return { host: parts[0].replace(/^[a-z]+:\/\//i, '').replace(/\/+$/, '').trim(), user: parts[1].trim(), pass: parts[2].trim() };
        }
        return null;
    }
    function line() {
        var h = String(sget('host', '')).trim();
        var u = String(sget('user', '')).trim();
        var w = String(sget('pass', '')).trim();
        if (h && u && w) {
            var fromHost = parseLine(h);
            if (fromHost) return fromHost;
            return { host: h.replace(/^[a-z]+:\/\//i, '').replace(/\/+$/, ''), user: u, pass: w };
        }
        return parseLine(sget('line', ''));
    }
    function apiUrl(extra) {
        var l = line();
        if (!l) return null;
        return 'http://' + l.host + '/player_api.php?username=' + encodeURIComponent(l.user) + '&password=' + encodeURIComponent(l.pass) + (extra || '');
    }
    function movieUrl(it) {
        var l = line();
        return 'http://' + l.host + '/movie/' + encodeURIComponent(l.user) + '/' + encodeURIComponent(l.pass) + '/' + it.id + '.' + (it.ext || 'mp4');
    }
    function episodeUrl(ep) {
        var l = line();
        return 'http://' + l.host + '/series/' + encodeURIComponent(l.user) + '/' + encodeURIComponent(l.pass) + '/' + ep.id + '.' + (ep.ext || 'mp4');
    }
    function getJSON(url, ok, fail) {
        if (!url) { if (fail) fail('no line'); return; }
        var x = new XMLHttpRequest();
        var done = false;
        function finish(fn, arg) { if (done) return; done = true; if (fn) fn(arg); }
        x.open('GET', url, true);
        x.timeout = 25000;
        x.onload = function () {
            if (x.status >= 200 && x.status < 300) {
                var d = null;
                try { d = JSON.parse(x.responseText); } catch (e) { return finish(fail, 'bad json'); }
                finish(ok, d);
            } else finish(fail, 'HTTP ' + x.status);
        };
        x.onerror = function () { finish(fail, 'network'); };
        x.ontimeout = function () { finish(fail, 'timeout'); };
        try { x.send(); } catch (e) { finish(fail, 'send'); }
    }

    var DICT = {
        'films 4k': 'أفلام 4K', 'fr · films cultes': 'أفلام كلاسيكية', 'fr · drame': 'دراما',
        'fr · action & aventure': 'أكشن ومغامرة', 'fr · thriller & polar': 'إثارة وجريمة', 'fr · horreur': 'رعب',
        'fr · science-fiction': 'خيال علمي', 'fr · fantastique': 'فانتازيا', 'fr · super-héros': 'أبطال خارقون',
        'fr · animation': 'رسوم متحركة', 'fr · disney+': 'ديزني+', 'fr · famille': 'عائلي', 'fr · comédie': 'كوميديا',
        'fr · romance': 'رومانسي', 'fr · noël': 'أفلام الأعياد', 'fr · guerre': 'حرب',
        'fr · histoire & biopics': 'تاريخ وسير ذاتية', 'fr · western': 'وسترن', 'fr · musical': 'موسيقي',
        'fr · films hd': 'أفلام HD', 'fr · spectacles': 'عروض', 'fr · documentaire': 'وثائقي',
        'vost · films': 'أفلام بلغتها الأصلية', 'es · films': 'أفلام إسبانية', 'it · films': 'أفلام إيطالية',
        'tr · films': 'أفلام تركية', 'en · films vo': 'أفلام إنجليزية', 'bollywood': 'بوليوود',
        'fr · concerts': 'حفلات', 'karaoké': 'كاراوكي', 'événements': 'فعاليات',
        'séries netflix': 'مسلسلات نتفليكس', 'séries canal+': 'مسلسلات كانال+', 'séries prime video': 'مسلسلات برايم فيديو',
        'séries hbo max': 'مسلسلات HBO ماكس', 'séries disney plus': 'مسلسلات ديزني+', 'séries apple tv+': 'مسلسلات آبل TV+',
        'séries paramount+': 'مسلسلات باراماونت+', 'séries starz': 'مسلسلات ستارز', 'séries tf1+ | m6+ | ftv': 'مسلسلات فرنسية',
        'séries crave': 'مسلسلات كرايف', 'séries variety': 'مسلسلات منوعات', 'séries novelas': 'مسلسلات لاتينية',
        'séries asian k-drama': 'دراما كورية', 'séries documentaires': 'مسلسلات وثائقية',
        'séries animées pour adultes': 'رسوم متحركة للكبار', 'séries kids dessins animés': 'كرتون أطفال',
        'émission / reality tv': 'برامج وواقع', 'émisssion / reality tv': 'برامج وواقع', 'top sports': 'رياضة'
    };
    function labelFor(name, kind) {
        var raw = String(name || '').replace(/\s+/g, ' ').trim();
        var low = raw.toLowerCase();
        if (DICT[low]) return DICT[low];
        if (/dub/i.test(raw)) return kind === 's' ? 'مسلسلات مدبلجة' : 'أفلام مدبلجة';
        if (/subt-?\s*ar|sub-?ar|مترجم/i.test(raw)) return kind === 's' ? 'مسلسلات مترجمة' : 'أفلام مترجمة';
        if (/arabe|arabes|araby|عربي|عربية/i.test(raw)) return kind === 's' ? 'مسلسلات عربية' : 'أفلام عربية';
        if (/maroc/i.test(raw)) return 'مسلسلات مغربية';
        if (/tunis/i.test(raw)) return 'مسلسلات تونسية';
        if (/alger|^dz/i.test(raw)) return kind === 's' ? 'مسلسلات جزائرية' : 'أفلام جزائرية';
        if (/cartoon/i.test(raw)) return 'كرتون عربي';
        if (/turqu|turk/i.test(raw)) return 'مسلسلات تركية';
        return (kind === 's' ? 'مسلسلات · ' : 'أفلام · ') + raw;
    }
    function priority(name) {
        var n = String(name || '');
        if (/arabe|arabes|araby|عربي|عربية|cartoon/i.test(n)) return 0;
        if (/maroc|tunis|alger|^dz/i.test(n)) return 1;
        if (/dub/i.test(n)) return 2;
        if (/subt-?\s*ar|sub-?ar|turqu/i.test(n)) return 3;
        return 9;
    }

    var CSS = '' +
        '.arv{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:row;direction:rtl;' +
        'background:radial-gradient(120% 120% at 80% 0%,#1b2330 0%,#0d1117 60%,#080a0e 100%);color:#fff;' +
        'font-family:"Noto Naskh Arabic","Droid Arabic Naskh","Segoe UI",Tahoma,Arial,sans-serif;overflow:hidden;z-index:5}' +
        '.arv-side{width:19em;flex:0 0 19em;height:100%;overflow-y:auto;overflow-x:hidden;padding:1.4em 1.1em 4em 1.1em;' +
        'background:rgba(255,255,255,.05);border-left:1px solid rgba(255,255,255,.08);box-sizing:border-box}' +
        '.arv-title{font-size:1.05em;opacity:.5;margin:.9em .5em .35em}' +
        '.arv-cat{display:flex;align-items:center;justify-content:space-between;padding:.6em .8em;border-radius:.5em;' +
        'font-size:1.15em;line-height:1.35;cursor:pointer;color:#cfd6df}' +
        '.arv-cat.focus{background:#fff;color:#0b0e13;font-weight:700}' +
        '.arv-main{flex:1;height:100%;display:flex;flex-direction:column;overflow:hidden}' +
        '.arv-head{padding:1.1em 1.4em .6em;font-size:1.5em;font-weight:700}' +
        '.arv-grid{flex:1;overflow-y:auto;padding:.4em 1.2em 3em;display:flex;flex-wrap:wrap;align-content:flex-start}' +
        '.arv-card{width:9.4em;margin:0 .55em 1.1em;cursor:pointer}' +
        '.arv-card__img{width:100%;height:14em;border-radius:.55em;background:#1c222b center/cover no-repeat;' +
        'box-shadow:0 2px 10px rgba(0,0,0,.45)}' +
        '.arv-card__name{font-size:.95em;line-height:1.25;margin-top:.4em;max-height:2.6em;overflow:hidden;color:#dbe2ea}' +
        '.arv-card.focus .arv-card__img{outline:.22em solid #fff;outline-offset:.12em}' +
        '.arv-card.focus .arv-card__name{color:#fff;font-weight:700}' +
        '.arv-card--more .arv-card__img{display:flex;align-items:center;justify-content:center;font-size:1.5em;background:#20262f}' +
        '.arv-msg{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1em;' +
        'padding:2em;text-align:center;font-size:1.15em;line-height:1.8;color:#c9d2dc}' +
        '.arv-msg b{font-size:1.25em;color:#fff}' +
        '.arv-season{width:100%;font-size:1.1em;opacity:.6;margin:1em .2em .2em}' +
        '.arv-ep{width:100%;display:flex;align-items:center;padding:.7em .9em;border-radius:.5em;font-size:1.05em;color:#cfd6df}' +
        '.arv-ep.focus{background:#fff;color:#0b0e13;font-weight:700}' +
        '.arv-spin{width:2.2em;height:2.2em;border:.22em solid rgba(255,255,255,.2);border-top-color:#fff;' +
        'border-radius:50%;animation:arvspin 1s linear infinite}' +
        '@keyframes arvspin{to{transform:rotate(360deg)}}';
    function injectCSS() {
        if (document.getElementById(ID + '_style')) return;
        var s = document.createElement('style');
        s.id = ID + '_style';
        s.textContent = CSS;
        document.head.appendChild(s);
    }
    function el(tag, cls, html) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (html !== undefined) e.innerHTML = html;
        return e;
    }
    function esc(s) {
        return String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    var TXT = {
        loading: 'جارٍ التحميل…', empty: 'لا توجد عناصر في هذا القسم.',
        err: 'تعذر الاتصال بالخط. تحقق من «رابط الاشتراك» في الإعدادات.',
        noline: 'لم يتم إدخال رابط الاشتراك بعد.',
        howto: 'اذهب إلى: الإعدادات ← أفلام و مسلسلات، واملأ «الخادم» و«اسم المستخدم» و«كلمة المرور»، ثم «اختبار الاتصال».',
        films: 'أفلام', series: 'مسلسلات', more: 'المزيد', season: 'الموسم '
    };

    function ArVod(object) {
        var self = this;
        var root, sideEl, gridEl, headEl;
        var cats = [], zone = 'side', ci = 0, gi = 0;
        var items = [], shown = 0, view = 'browse', eps = [], ei = 0, currentCat = null;

        function rows(sel) { return gridEl ? Array.prototype.slice.call(gridEl.querySelectorAll(sel)) : []; }
        function catEls() { return sideEl ? Array.prototype.slice.call(sideEl.querySelectorAll('.arv-cat')) : []; }
        function clearFocus() {
            var all = root.querySelectorAll('.focus');
            for (var i = 0; i < all.length; i++) all[i].classList.remove('focus');
        }
        function scrollTo(node, box) {
            if (!node || !box) return;
            var nt = node.offsetTop, nb = nt + node.offsetHeight;
            if (nt < box.scrollTop) box.scrollTop = nt - 8;
            else if (nb > box.scrollTop + box.clientHeight) box.scrollTop = nb - box.clientHeight + 8;
        }
        function paint() {
            clearFocus();
            if (view === 'episodes') {
                var e = rows('.arv-ep');
                if (e[ei]) { e[ei].classList.add('focus'); scrollTo(e[ei], gridEl); }
                return;
            }
            if (zone === 'side') {
                var c = catEls();
                if (c[ci]) { c[ci].classList.add('focus'); scrollTo(c[ci], sideEl); }
            } else {
                var k = rows('.arv-card');
                if (k[gi]) { k[gi].classList.add('focus'); scrollTo(k[gi], gridEl); }
            }
        }
        function cols() {
            var w = gridEl ? gridEl.clientWidth : 900;
            var n = Math.floor((w - 30) / (9.4 * 16 + 18));
            return n < 1 ? 1 : n;
        }
        function msg(title, text) {
            gridEl.innerHTML = '';
            var m = el('div', 'arv-msg');
            m.appendChild(el('b', null, esc(title)));
            if (text) m.appendChild(el('div', null, esc(text)));
            gridEl.appendChild(m);
        }
        function spin() {
            gridEl.innerHTML = '';
            var m = el('div', 'arv-msg');
            m.appendChild(el('div', 'arv-spin'));
            m.appendChild(el('div', null, TXT.loading));
            gridEl.appendChild(m);
        }
        function renderSide() {
            sideEl.innerHTML = '';
            var films = [], series = [], i;
            for (i = 0; i < cats.length; i++) (cats[i].kind === 'f' ? films : series).push(cats[i]);
            if (films.length) {
                sideEl.appendChild(el('div', 'arv-title', TXT.films));
                for (i = 0; i < films.length; i++) sideEl.appendChild(catRow(films[i], cats.indexOf(films[i])));
            }
            if (series.length) {
                sideEl.appendChild(el('div', 'arv-title', TXT.series));
                for (i = 0; i < series.length; i++) sideEl.appendChild(catRow(series[i], cats.indexOf(series[i])));
            }
            var list = catEls();
            for (i = 0; i < list.length; i++) {
                (function (row, idx) { row.addEventListener('hover:enter', function () { pickCategory(idx); }); })(list[i], parseInt(list[i].getAttribute('data-i'), 10));
            }
        }
        function catRow(c, idx) {
            var row = el('div', 'arv-cat', '<div>' + esc(c.label) + '</div>');
            row.setAttribute('data-i', idx);
            return row;
        }
        function pickCategory(idx) {
            var c = cats[idx];
            if (!c) return;
            ci = idx; zone = 'grid'; gi = 0; view = 'browse'; currentCat = c;
            headEl.innerHTML = esc(c.label);
            spin(); paint();
            loadItems(c);
        }
        function loadItems(c) {
            var url = c.kind === 'f' ? apiUrl('&action=get_vod_streams&category_id=' + encodeURIComponent(c.id))
                                     : apiUrl('&action=get_series&category_id=' + encodeURIComponent(c.id));
            getJSON(url, function (data) {
                var arr = [], i;
                data = data || [];
                for (i = 0; i < data.length; i++) {
                    var it = data[i];
                    arr.push({
                        id: c.kind === 'f' ? it.stream_id : it.series_id,
                        name: it.name || '',
                        icon: c.kind === 'f' ? it.stream_icon : it.cover,
                        ext: it.container_extension || 'mp4'
                    });
                }
                items = arr; shown = 0; renderItems();
            }, function (e) { msg(TXT.err, e); });
        }
        function renderItems() {
            gridEl.innerHTML = '';
            if (!items.length) { msg(TXT.empty); return; }
            var limit = Math.min(items.length, shown + PAGE), i;
            for (i = shown; i < limit; i++) gridEl.appendChild(card(items[i], i));
            shown = limit;
            if (shown < items.length) {
                var more = el('div', 'arv-card arv-card--more');
                more.innerHTML = '<div class="arv-card__img">' + TXT.more + '</div>';
                more.setAttribute('data-more', '1');
                gridEl.appendChild(more);
            }
            var cards = rows('.arv-card');
            for (i = 0; i < cards.length; i++) {
                (function (node, idx) { node.addEventListener('hover:enter', function () { openItem(idx); }); })(cards[i], parseInt(cards[i].getAttribute('data-i'), 10));
            }
            if (gi >= cards.length) gi = 0;
            paint();
        }
        function card(it, idx) {
            var c = el('div', 'arv-card');
            c.setAttribute('data-i', idx);
            var img = el('div', 'arv-card__img');
            if (it.icon) img.style.backgroundImage = 'url("' + String(it.icon).replace(/"/g, '%22') + '")';
            c.appendChild(img);
            c.appendChild(el('div', 'arv-card__name', esc(it.name)));
            return c;
        }
        function openItem(idx) {
            if (view !== 'browse') return;
            var cards = rows('.arv-card');
            var node = cards[idx];
            if (node && node.getAttribute('data-more')) {
                var keep = idx; renderItems();
                gi = Math.min(keep, rows('.arv-card').length - 1); paint(); return;
            }
            var it = items[idx];
            if (!it) return;
            if (currentCat && currentCat.kind === 'f') play([{ title: it.name, url: movieUrl(it) }], 0);
            else openSeries(it);
        }
        function openSeries(it) {
            view = 'episodes'; ei = 0;
            headEl.innerHTML = esc(it.name);
            spin();
            getJSON(apiUrl('&action=get_series_info&series_id=' + encodeURIComponent(it.id)), function (data) {
                eps = [];
                var seasons = (data && data.episodes) || {};
                var keys = [], s, i, j;
                for (s in seasons) if (Object.prototype.hasOwnProperty.call(seasons, s)) keys.push(s);
                keys.sort(function (a, b) { return (a * 1) - (b * 1); });
                for (i = 0; i < keys.length; i++) {
                    var list = seasons[keys[i]] || [];
                    for (j = 0; j < list.length; j++) {
                        var e = list[j];
                        eps.push({ season: keys[i], title: e.title || ('S' + keys[i] + ' E' + (e.episode_num || (j + 1))), id: e.id, ext: e.container_extension || 'mp4' });
                    }
                }
                renderEps();
            }, function (err) { msg(TXT.err, err); });
        }
        function renderEps() {
            gridEl.innerHTML = '';
            if (!eps.length) { msg(TXT.empty); return; }
            var last = null, i;
            for (i = 0; i < eps.length; i++) {
                if (eps[i].season !== last) { last = eps[i].season; gridEl.appendChild(el('div', 'arv-season', TXT.season + esc(last))); }
                var row = el('div', 'arv-ep', '<div>' + esc(eps[i].title) + '</div>');
                row.setAttribute('data-i', i);
                gridEl.appendChild(row);
            }
            var list = rows('.arv-ep');
            for (i = 0; i < list.length; i++) {
                (function (node, idx) { node.addEventListener('hover:enter', function () { playEpisodes(idx); }); })(list[i], parseInt(list[i].getAttribute('data-i'), 10));
            }
            ei = 0; paint();
        }
        function playEpisodes(idx) {
            var list = [], i;
            for (i = 0; i < eps.length; i++) list.push({ title: eps[i].title, url: episodeUrl(eps[i]) });
            play(list, idx);
        }
        function play(list, idx) {
            var item = list[idx] || list[0];
            if (!item) return;
            try {
                if (list.length > 1 && Lampa.Player.playlist) Lampa.Player.playlist(list);
                Lampa.Player.play(item);
            } catch (e) {
                try { Lampa.Player.play(item.url); } catch (e2) { }
            }
        }
        this.create = function (body) {
            injectCSS();
            root = el('div', 'arv');
            sideEl = el('div', 'arv-side');
            var main = el('div', 'arv-main');
            headEl = el('div', 'arv-head', esc(NAME));
            gridEl = el('div', 'arv-grid');
            main.appendChild(headEl);
            main.appendChild(gridEl);
            root.appendChild(sideEl);
            root.appendChild(main);
            if (body) {
                body.appendChild(root);
                body.style.height = '100%';
            }
        };
        this.render = function () { return root; };
        function boot() {
            if (!line()) {
                sideEl.innerHTML = '';
                headEl.innerHTML = esc(NAME);
                msg(TXT.noline, TXT.howto);
                if (self.activity && self.activity.loader) self.activity.loader(false);
                return;
            }
            spin();
            loadCategories();
        }
        function loadCategories() {
            getJSON(apiUrl('&action=get_vod_categories'), function (filmCats) {
                getJSON(apiUrl('&action=get_series_categories'), function (serCats) {
                    cats = [];
                    var i;
                    for (i = 0; i < (filmCats || []).length; i++) {
                        var fc = filmCats[i];
                        cats.push({ kind: 'f', id: fc.category_id, name: fc.category_name, label: labelFor(fc.category_name, 'f'), prio: priority(fc.category_name) });
                    }
                    for (i = 0; i < (serCats || []).length; i++) {
                        var sc = serCats[i];
                        cats.push({ kind: 's', id: sc.category_id, name: sc.category_name, label: labelFor(sc.category_name, 's'), prio: priority(sc.category_name) });
                    }
                    cats.sort(function (a, b) {
                        if (a.kind !== b.kind) return a.kind === 'f' ? -1 : 1;
                        return a.prio - b.prio;
                    });
                    renderSide();
                    if (self.activity && self.activity.loader) self.activity.loader(false);
                    ci = 0; zone = 'side'; paint();
                    for (var k = 0; k < cats.length; k++) {
                        if (cats[k].kind === 'f' && cats[k].prio === 0) { pickCategory(k); break; }
                    }
                }, function (e) { msg(TXT.err, e); if (self.activity && self.activity.loader) self.activity.loader(false); });
            }, function (e) { msg(TXT.err, e); if (self.activity && self.activity.loader) self.activity.loader(false); });
        }
        function keys() {
            return {
                invisible: true,
                toggle: function () { Lampa.Controller.clear(); },
                up: function () { self.up(); },
                down: function () { self.down(); },
                left: function () { self.left(); },
                right: function () { self.right(); },
                enter: function () { self.enter(); },
                long: function () { self.enter(); },
                back: function () { self.back(); }
            };
        }
        var booted = false;
        this.start = function () {
            Lampa.Controller.add('content', keys());
            Lampa.Controller.toggle('content', true);
            if (!booted) { booted = true; boot(); }
        };
        this.background = function () { };
        this.destroy = function () { };
        this.up = function () {
            if (view === 'episodes') { if (ei > 0) ei--; paint(); return; }
            if (zone === 'side') { if (ci > 0) { ci--; paint(); } return; }
            var c = cols();
            if (gi - c >= 0) { gi -= c; paint(); } else { zone = 'side'; paint(); }
        };
        this.down = function () {
            if (view === 'episodes') { if (ei < rows('.arv-ep').length - 1) ei++; paint(); return; }
            if (zone === 'side') { if (ci < catEls().length - 1) { ci++; paint(); } return; }
            var c = cols();
            if (gi + c < rows('.arv-card').length) { gi += c; paint(); }
        };
        this.left = function () {
            if (view === 'episodes') return;
            if (zone === 'grid') {
                if (gi % cols() > 0) { gi--; paint(); } else { zone = 'side'; paint(); }
            }
        };
        this.right = function () {
            if (view === 'episodes') return;
            if (zone === 'side') {
                if (!currentCat || !items.length) { pickCategory(ci); return; }
                zone = 'grid'; paint();
            } else if (gi + 1 < rows('.arv-card').length) { gi++; paint(); }
        };
        this.enter = function () {
            if (view === 'episodes') { playEpisodes(ei); return; }
            if (zone === 'side') { pickCategory(ci); return; }
            openItem(gi);
        };
        this.back = function () {
            if (view === 'episodes') { view = 'browse'; headEl.innerHTML = esc(currentCat ? currentCat.label : NAME); renderItems(); return; }
            if (zone === 'grid') { zone = 'side'; paint(); return; }
            Lampa.Activity.backward();
        };
    }

    Lampa.Component.add(ID, ArVod);

    function openScreen() { Lampa.Activity.push({ url: '', title: NAME, component: ID, page: 1 }); }
    function addParam(o) {
        Lampa.SettingsApi.addParam({
            component: ID,
            param: { name: ID + '_' + o.name, type: o.type, values: o.values || '', placeholder: o.placeholder || '', default: o.default === undefined ? '' : o.default },
            field: { name: o.title, description: o.description || '' },
            onChange: o.onChange || function () { },
            onRender: o.onRender || function () { }
        });
    }
    function testConnection(row) {
        if (!line()) { Lampa.Noty.show('لم يتم إدخال رابط الاشتراك'); return; }
        Lampa.Noty.show('جارٍ التحقق…');
        getJSON(apiUrl(''), function (info) {
            var ui = (info && info.user_info) || {};
            if (!ui.auth) { Lampa.Noty.show('الخط غير صالح'); return; }
            getJSON(apiUrl('&action=get_vod_categories'), function (f) {
                getJSON(apiUrl('&action=get_series_categories'), function (s) {
                    Lampa.Noty.show('متصل · ' + (f || []).length + ' قسم أفلام · ' + (s || []).length + ' قسم مسلسلات');
                }, function () { Lampa.Noty.show('متصل'); });
            }, function () { Lampa.Noty.show('متصل'); });
        }, function (e) { Lampa.Noty.show('تعذر الاتصال: ' + e); });
    }
    function init() {
        injectCSS();
        Lampa.SettingsApi.addComponent({ component: ID, name: NAME, icon: ICON });
        addParam({ name: 'host', type: 'input', title: 'الخادم', description: 'اسم الخادم فقط، مثل nsc6he.space (بلا http)', placeholder: 'nsc6he.space', default: '' });
        addParam({ name: 'user', type: 'input', title: 'اسم المستخدم', description: 'اسم المستخدم في الخط', placeholder: '', default: '' });
        addParam({ name: 'pass', type: 'input', title: 'كلمة المرور', description: 'كلمة مرور الخط', placeholder: '', default: '' });
        addParam({ name: 'line', type: 'input', title: 'رابط الاشتراك (اختياري)', description: 'بديل عن الحقول الثلاثة: الصق رابط الخط كاملًا (get.php…m3u_plus)', placeholder: 'http://host/get.php?username=…&password=…', default: '' });
        addParam({ name: 'test', type: 'static', title: 'اختبار الاتصال', description: 'يتحقق من الخط ويعرض عدد الأقسام', onRender: function (row) { row.on('hover:enter', function () { testConnection(row); }); } });
        addParam({ name: 'open', type: 'static', title: 'فتح «أفلام و مسلسلات»', description: 'يفتح شاشة الأفلام والمسلسلات', onRender: function (row) { row.on('hover:enter', function () { openScreen(); }); } });
        var btn = document.createElement('li');
        btn.className = 'menu__item selector';
        btn.setAttribute('data-arvod', '1');
        btn.innerHTML = '<div class="menu__ico">' + ICON + '</div><div class="menu__text">' + NAME + '</div>';
        btn.addEventListener('hover:enter', function () { openScreen(); });
        function addMenu() {
            var list = document.querySelector('.menu .menu__list');
            if (list && !document.querySelector('.menu [data-arvod]')) list.appendChild(btn);
        }
        if (window.appready) addMenu();
        else Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') addMenu(); });
    }
    if (window.appready) init();
    else Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') init(); });
})();
