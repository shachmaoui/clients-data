/*! «سعيد تيفي» — remote play (WhatsApp → TV).
 * His words in WhatsApp («عطيني قناة …», «عطيني فيلم …» …) become one small command
 * in lampa/cmd.json; this script listens for it and starts the match on the TV at once.
 *
 * Listener:
 *   1. long-poll against Pally's Cloudflare Worker /cmd — one request stays open
 *      ~15 s and comes back the instant the command file changes (a few thousand
 *      requests a day for a TV left on, instead of one a second), then reconnects;
 *   2. if the Worker can't be reached: plain 1 s polling of the raw GitHub file.
 * Matching: channels (merged duplicates, all sources, silent fallback), films,
 * series (first episode, or the episode named), plays; categories too («قناة المغرب»).
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arRemote) return;
    window.__arRemote = true;

    var CFG = {
        /* tried in order; the first that answers is kept */
        cmd: [
            'https://lampa-cmd.saidcheckip.workers.dev/cmd',
            'https://ar.bouleluc3.workers.dev/cmd'
        ],
        raw: 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/cmd.json',
        hold: 15,       /* seconds the Worker may hold one request */
        poll: 1000,     /* ms when polling plain */
        K_LAST: 'ar_remote_last_cmd',
        health: 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/channels-health.json',
        extra: 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/extra-channels.json'
    };

    /* ---------- helpers ---------- */
    function trim(s) { return String(s === undefined || s === null ? '' : s).replace(/^\s+|\s+$/g, ''); }
    function notify(t) { try { if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(String(t)); } catch (e) {} }
    function storeGet(k, d) { try { var v = Lampa.Storage.get(k, d); return v === undefined || v === null ? d : v; } catch (e) { return d; } }
    function storeSet(k, v) { try { Lampa.Storage.set(k, v); } catch (e) {} }

    /* ---------- Arabic-normalised text ---------- */
    function norm(s) {
        s = String(s === undefined || s === null ? '' : s);
        s = s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
        s = s.replace(/[\u0623\u0625\u0622\u0671\u0672\u0673]/g, '\u0627');
        s = s.replace(/\u0649/g, '\u064A').replace(/\u0626/g, '\u064A').replace(/\u0624/g, '\u0648').replace(/\u0629/g, '\u0647');
        s = s.replace(/\u06A9/g, '\u0643').replace(/\u06CC/g, '\u064A').replace(/\u06BE/g, '\u0647');
        s = s.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
        s = s.replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
        s = s.toLowerCase();
        s = s.replace(/[^0-9a-z\u0621-\u063A\u0641-\u064A]+/g, ' ');
        return trim(s.replace(/\s+/g, ' '));
    }
    /* «ال» is often added or left out: المغرب / مغرب, الجزيرة / جزيرة */
    function tokKey(t) { return t.length > 3 && t.indexOf('\u0627\u0644') === 0 ? t.slice(2) : t; }
    function keyOf(s) {
        var n = norm(s);
        if (!n) return '';
        var a = n.split(' '), out = [], i;
        for (i = 0; i < a.length; i++) out.push(tokKey(a[i]));
        return out.join(' ');
    }

    function scoreKeys(nk, qk) {
        if (!nk || !qk) return 0;
        if (nk === qk) return 1000;
        var ns = nk.replace(/ /g, ''), qs = qk.replace(/ /g, '');
        if (qs.length >= 3 && ns === qs) return 950;
        if (nk.indexOf(qk) === 0) return 720;
        var nt = nk.split(' '), qt = qk.split(' '), i, j, pref = 0, ex = 0, all = true;
        for (i = 0; i < qt.length; i++) {
            var t = qt[i], found = 0;
            for (j = 0; j < nt.length; j++) {
                if (nt[j] === t) { found = 2; break; }
                if (!found && t.length >= 2 && nt[j].indexOf(t) === 0) found = 1;
            }
            if (!found) all = false;
            else if (found === 2) ex++; else pref++;
        }
        if (all) return 830 - pref * 35 - Math.min(60, Math.abs(nt.length - qt.length) * 4);
        if (nk.indexOf(qk) >= 0) return 610;
        if (qs.length >= 3 && ns.indexOf(qs) >= 0) return 590;
        if (qs.length >= 4 && qs.indexOf(ns) >= 0) return 540;
        var hit = ex + pref;
        if (hit && qt.length <= 4 && hit * 2 >= qt.length && hit * 3 >= nt.length) return 280 + ex * 30 + pref * 10;
        return 0;
    }
    var PASS = 250;

    /* ---------- playlist parsing (same rules as the ipTV screen) ---------- */
    function sectionOf(group) {
        var g = String(group || '');
        if (/قنوات|قناة/.test(g)) return 'channels';
        if (/مسرح/.test(g)) return 'plays';
        if (/مسلسل|كرتون/.test(g)) return 'series';
        return 'films';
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
    function parsePlaylist(text, done) {
        var lines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/);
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
            if (i < n) setTimeout(step, 1);
            else done(items);
        }
        step();
    }
    function parseChannelList(text, done) {
        var lines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/);
        var n = lines.length, i = 0, cur = null, sticky = '', out = [];
        var CHUNK = 600;
        function step() {
            var end = i + CHUNK;
            if (end > n) end = n;
            for (; i < end; i++) {
                var line = trim(lines[i]);
                if (!line) continue;
                if (line.charAt(0) === '#') {
                    if (/^#EXTINF/i.test(line)) cur = parseExtinf(line);
                    else if (/^#EXTGRP:/i.test(line)) sticky = trim(line.slice(8));
                    continue;
                }
                if (/^https?:\/\//i.test(line)) {
                    var it = cur || { t: '', g: sticky, l: '' };
                    var g = trim(it.g || sticky || '');
                    var title = trim(it.t);
                    cur = null;
                    if (!title) continue;
                    if (/\/(movie|series)\//i.test(line)) continue;
                    if (/(^|\s)[Ss]\d{1,2}\s*[Ee]\d{1,3}(\s|$)/.test(title)) continue;
                    if (/(radio|راديو|رادیو)/i.test(g + ' ' + title)) continue;
                    out.push({ t: title, g: g, l: it.l || '', u: line });
                }
            }
            if (i < n) setTimeout(step, 1);
            else done(out);
        }
        step();
    }
    function fetchText(url, ok, fail, timeoutMs) {
        var x = null, done = false;
        function fin(good, t) { if (done) return; done = true; if (good) ok(t); else fail(); }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url + (url.indexOf('?') < 0 ? '?' : '&') + 'v=' + Math.floor(Date.now() / 600000), true); } catch (e2) { fin(false); return; }
        try { x.timeout = timeoutMs || 30000; } catch (e3) {}
        x.onload = function () { if (x.status >= 200 && x.status < 300 && x.responseText) fin(true, x.responseText); else fin(false); };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e4) { fin(false); }
    }

    function playlistUrl() {
        for (var i = 0; i < 50; i++) {
            var u = storeGet('my_iptv_ar2_list_url_' + i, '');
            if (/^https?:\/\/./i.test(String(u || ''))) return String(u);
        }
        return '';
    }
    function liveListUrls() {
        var raw = storeGet('iptv_playlist_custom', '[]'), out = [], i;
        if (typeof raw === 'string') { try { raw = JSON.parse(raw || '[]'); } catch (e2) { raw = []; } }
        if (!raw || !raw.length) return out;
        for (i = 0; i < raw.length; i++) {
            var it = raw[i];
            var u = it && (it.url || '');
            if (!it) continue;
            if (/^sunic-iptv-/.test(String(it.id || ''))) continue;
            if (/^https?:\/\/./i.test(String(u || '')) && out.indexOf(String(u)) < 0) out.push(String(u));
        }
        return out;
    }

    /* ---------- channel categories (Arabic, by country) ---------- */
    var CAT_MOROCCO = 'المغرب', CAT_BEIN = 'بين سبورت', CAT_DOC = 'الوثائقيات', CAT_FRANCE = 'فرنسا';
    var COUNTRY = {
        MA: 'المغرب', DZ: 'الجزائر', TN: 'تونس', LY: 'ليبيا', EG: 'مصر', MR: 'موريتانيا', SD: 'السودان', SO: 'الصومال', DJ: 'جيبوتي', KM: 'جزر القمر',
        SA: 'السعودية', AE: 'الإمارات', QA: 'قطر', KW: 'الكويت', BH: 'البحرين', OM: 'عُمان', YE: 'اليمن', JO: 'الأردن', LB: 'لبنان', SY: 'سوريا', IQ: 'العراق', PS: 'فلسطين',
        FR: 'فرنسا', BE: 'بلجيكا', CH: 'سويسرا', CA: 'كندا', DE: 'ألمانيا', ES: 'إسبانيا', IT: 'إيطاليا', PT: 'البرتغال', NL: 'هولندا', UK: 'بريطانيا', GB: 'بريطانيا',
        IE: 'أيرلندا', LU: 'لوكسمبورغ', SE: 'السويد', NO: 'النرويج', DK: 'الدنمارك', FI: 'فنلندا', PL: 'بولندا', RO: 'رومانيا', RU: 'روسيا', UA: 'أوكرانيا', TR: 'تركيا', GR: 'اليونان',
        AT: 'النمسا', CZ: 'التشيك', SK: 'سلوفاكيا', HU: 'المجر', BG: 'بلغاريا', HR: 'كرواتيا', RS: 'صربيا', AL: 'ألبانيا', MD: 'مولدوفا', LT: 'ليتوانيا', LV: 'لاتفيا', EE: 'إستونيا', CY: 'قبرص',
        US: 'أمريكا', MX: 'المكسيك', BR: 'البرازيل', CL: 'تشيلي', CO: 'كولومبيا', AR: 'الأرجنتين', PE: 'بيرو', VE: 'فنزويلا', AU: 'أستراليا', NZ: 'نيوزيلندا',
        IN: 'الهند', PK: 'باكستان', BD: 'بنغلاديش', LK: 'سريلانكا', AF: 'أفغانستان', IR: 'إيران', ID: 'إندونيسيا', MY: 'ماليزيا', PH: 'الفلبين', TH: 'تايلاند', VN: 'فيتنام', CN: 'الصين', JP: 'اليابان', KR: 'كوريا', HK: 'هونغ كونغ', TW: 'تايوان', SG: 'سنغافورة',
        ZA: 'جنوب أفريقيا', NG: 'نيجيريا', KE: 'كينيا', ET: 'إثيوبيا', GH: 'غانا', SN: 'السنغال', CI: 'ساحل العاج', CM: 'الكاميرون', AO: 'أنغولا', MZ: 'موزمبيق', TZ: 'تنزانيا', UG: 'أوغندا', ZW: 'زيمبابوي', ZM: 'زامبيا', NA: 'ناميبيا', RW: 'رواندا', CD: 'الكونغو', CG: 'الكونغو', GA: 'الغابون',
        ML: 'مالي', NE: 'النيجر', TD: 'تشاد', BF: 'بوركينا فاسو', GN: 'غينيا', SL: 'سيراليون', LR: 'ليبيريا', TG: 'توغو', BJ: 'بنين', GM: 'غامبيا', MU: 'موريشيوس', MG: 'مدغشقر', CV: 'الرأس الأخضر'
    };
    var COUNTRY_ALIAS = {
        MAROC: 'المغرب', MOROCCO: 'المغرب', MAROCAIN: 'المغرب', MAGHREB: 'المغرب', MAROCAINE: 'المغرب',
        FRANCE: 'فرنسا', FRENCH: 'فرنسا', FRANCAIS: 'فرنسا', 'FRANÇAIS': 'فرنسا', FRANCAISE: 'فرنسا', 'FRANÇAISE': 'فرنسا',
        ARABIC: 'عربية', ARABE: 'عربية', ARAB: 'عربية', ENGLISH: 'الإنجليزية', ANGLAIS: 'الإنجليزية', EN: 'الإنجليزية'
    };
    function isDocText(s) {
        return /وثائق|document|d[ée]couverte|discovery|nat\s*geo|national geographic|bbc earth|animal planet|smithsonian|curiosity|investigation discovery|crime\s*\+?\s*investigation|plan[èe]te|ushuaia|odyss[ée]e|science\s*(&|et)\s*vie|histoire tv|échappées|echappees|seasons|escales|aventure|nature|wild|voyage/i.test(String(s || ''));
    }
    function stripCatPrefix(g) { return trim(String(g || '').replace(/^(قنوات|قناة|باقة|قسم)\s*/, '')); }
    var GENRE_AR = [
        [/^be?in\b/i, CAT_BEIN], [/^osn\b/i, 'OSN'], [/^mbc\b/i, 'MBC'], [/^netflix\b/i, 'Netflix'], [/^shahid\b/i, 'شاهد'], [/^rotana\b/i, 'روتانا'],
        [/uefa|champions league|دوري الأبطال/i, 'دوري أبطال أوروبا'], [/f1|formula|motogp/i, 'فورمولا 1 وموتو جي بي'], [/sport|رياض/i, 'رياضة'],
        [/relax/i, 'استرخاء'], [/uhd|4k|8k/i, 'قنوات 4K'], [/news|أخبار|information/i, 'أخبار'], [/kid|jeunesse|enfant|طفل|كرتون/i, 'أطفال'],
        [/music|musique|أغاني|طرب/i, 'موسيقى'], [/relig|islam|قرآن|قران|دين/i, 'دينية'], [/general|g[ée]n[ée]rale|عام/i, 'عامة'],
        [/divertissement|ترفيه/i, 'ترفيه'], [/mov|film|cin[ée]ma|أفلام/i, 'أفلام'], [/seri|مسلسل|دراما|drama/i, 'مسلسلات']
    ];
    function channelCategory(rawGroup, title) {
        var g = trim(rawGroup || ''), t = trim(title || '');
        if (isDocText(g) || isDocText(t)) return CAT_DOC;
        if (/be?in|بين\s*سبورت/i.test(g) || /^be?in\b/i.test(t)) return CAT_BEIN;
        var m = g.match(/^\s*([A-Za-z\u00C0-\u017F]{2,12})/);
        if (!m && !g) m = t.match(/^\s*([A-Za-z\u00C0-\u017F]{2,5})\s*[\|:\-]/);
        var pre = m ? m[1].toUpperCase() : '';
        var low = (g || t).toLowerCase();
        if (/maroc|morocco|مغرب/.test(low)) return CAT_MOROCCO;
        if (/france|fran[çc]ais|فرنسا/.test(low)) return CAT_FRANCE;
        if (/^ar$/.test((pre || '').toLowerCase()) || /^ar\b/.test(low)) return 'عربية';
        if (pre && COUNTRY[pre]) return COUNTRY[pre];
        if (pre && COUNTRY_ALIAS[pre]) return COUNTRY_ALIAS[pre];
        var hi = pre ? g.slice(pre.length).replace(/^[\s\|\-–:]+/, '') : g;
        for (var i = 0; i < GENRE_AR.length; i++) if (GENRE_AR[i][0].test(g) || GENRE_AR[i][0].test(hi)) return GENRE_AR[i][1];
        if (/[\u0600-\u06FF]/.test(g)) return stripCatPrefix(g) || 'أخرى';
        return 'أخرى';
    }

    /* ---------- the catalogue ---------- */
    var C = {
        started: false, items: [], films: [], plays: [], shows: [], chans: [], chByKey: {}, cats: [],
        itemsReady: false, chReady: false, pending: null, pendingAt: 0
    };
    var CH = { map: {}, order: [], liveDone: false };
    var DEAD = {};

    function addChannel(t, g, l, u) {
        var k = keyOf(t);
        if (!k) return;
        if (u && DEAD[u]) return;          /* the daily probe found this source dead */
        var ch = CH.map[k];
        if (!ch) {
            ch = { k: k, t: trim(t), g: channelCategory(g, t), l: l || '', src: [], num: 0 };
            CH.map[k] = ch;
            CH.order.push(ch);
        }
        if (!ch.l && l) ch.l = l;
        if (u && ch.src.indexOf(u) < 0) ch.src.push(u);
    }

    function chRebuild() {
        var i, j, seen = {}, cats = [], order = [];
        for (i = 0; i < CH.order.length; i++) {
            var ch = CH.order[i];
            if (ch.src && ch.src.length) {
                var keep = [];
                for (j = 0; j < ch.src.length; j++) if (!DEAD[ch.src[j]]) keep.push(ch.src[j]);
                if (!keep.length) continue;          /* every source probed dead → hidden */
                ch.src = keep;
            }
            order.push(ch);
        }
        for (i = 0; i < order.length; i++) {
            var c2 = order[i];
            c2.num = i + 1;
            if (!seen[c2.g]) { seen[c2.g] = { g: c2.g, gk: keyOf(c2.g), first: c2, count: 0 }; cats.push(seen[c2.g]); }
            seen[c2.g].count++;
        }
        C.chans = order;
        C.chByKey = CH.map;
        C.cats = cats;
        C.chReady = C.itemsReady && CH.liveDone;
        tryPending();
    }

    function groupShows(arr) {
        var map = {}, order = [], out = [], i;
        for (i = 0; i < arr.length; i++) {
            var it = arr[i];
            var m = String(it.t).match(/^(.*?)\s+[Ss](\d{1,3})\s*[Ee](\d{1,4})\s*$/);
            var key = m ? trim(m[1]) : it.t;
            var sh = map[key];
            if (!sh) {
                sh = { t: key, l: it.l || '', g: it.g, eps: [] };
                map[key] = sh;
                order.push(sh);
            }
            if (!sh.l && it.l) sh.l = it.l;
            sh.eps.push({ t: it.t, u: it.u, l: it.l || '', g: it.g, s: m ? parseInt(m[2], 10) : 0, e: m ? parseInt(m[3], 10) : 0 });
        }
        for (i = 0; i < order.length; i++) {
            order[i].eps.sort(function (a, b) { return (a.s - b.s) || (a.e - b.e); });
            out.push(order[i]);
        }
        return out;
    }

    function buildItems(items) {
        var films = [], plays = [], seriesRaw = [], i;
        for (i = 0; i < items.length; i++) {
            var it = items[i];
            if (it.sec === 'films') films.push(it);
            else if (it.sec === 'plays') plays.push(it);
            else if (it.sec === 'series') seriesRaw.push(it);
            else if (it.sec === 'channels') addChannel(it.t, it.g, it.l, it.u);
        }
        C.items = items;
        C.films = films;
        C.plays = plays;
        C.shows = groupShows(seriesRaw);
        C.itemsReady = true;
        chRebuild();
    }

    function loadItems() {
        var url = playlistUrl();
        if (!url) { C.itemsReady = true; chRebuild(); tryPending(); return; }
        fetchText(url, function (text) {
            parsePlaylist(text, function (items) { buildItems(items); });
        }, function () {
            /* the list didn't come: don't block the channels; try again in a minute */
            C.itemsReady = true; chRebuild(); tryPending();
            setTimeout(function () { C.itemsReady = false; loadItems(); }, 60000);
        }, 30000);
    }

    /* the daily probe (lampa-health workflow): dead source urls + extra working channels */
    function loadHealth() {
        fetchText(CFG.health, function (t) {
            try {
                var j = JSON.parse(t), i;
                if (j && j.dead && j.dead.length) for (i = 0; i < j.dead.length; i++) DEAD[String(j.dead[i])] = 1;
            } catch (e) {}
            loadExtra();
        }, loadExtra, 20000);
    }
    function loadExtra() {
        fetchText(CFG.extra, function (t) {
            try {
                var j = JSON.parse(t), items = (j && j.items) || [], k;
                for (k = 0; k < items.length; k++) addChannel(items[k].t, items[k].g, items[k].l, items[k].u);
            } catch (e) {}
            CH.liveDone = true; chRebuild();
        }, function () { CH.liveDone = true; chRebuild(); }, 20000);
    }

    function loadLive() {
        var lists = liveListUrls(), li = 0;
        function next() {
            if (li >= lists.length) { loadHealth(); return; }
            var url = lists[li++];
            fetchText(url, function (text) {
                parseChannelList(text, function (list) {
                    var i;
                    for (i = 0; i < list.length; i++) addChannel(list[i].t, list[i].g, list[i].l, list[i].u);
                    next();
                });
            }, function () { next(); }, 60000);
        }
        next();
    }

    /* ---------- what he asked for ---------- */
    function detectKind(q) {
        var s = trim(q), m;
        if ((m = s.match(/^(?:قناة|قناه|قنوات)\s+(.+)$/))) return { kind: 'channel', q: trim(m[1]) };
        if ((m = s.match(/^(?:فيلم|فلم|افلام|أفلام)\s+(.+)$/))) return { kind: 'film', q: trim(m[1]) };
        if ((m = s.match(/^(?:مسلسل|مسلسلات|سلسلة)\s+(.+)$/))) return { kind: 'series', q: trim(m[1]) };
        if ((m = s.match(/^(?:مسرحية|مسرحيه|مسرحيات)\s+(.+)$/))) return { kind: 'play', q: trim(m[1]) };
        return { kind: 'auto', q: s };
    }

    function bestChannel(qk) {
        var list = C.chans, best = null, bs = 0, i, s;
        var num = /^\d{1,4}$/.test(qk) ? parseInt(qk, 10) : 0;
        for (i = 0; i < list.length; i++) {
            s = scoreKeys(list[i].k, qk);
            if (num && list[i].num === num && s < 800) s = 800;
            if (s > bs) { bs = s; best = list[i]; }
        }
        if (bs < 900) {
            var bc = null, bcs = 0;
            for (i = 0; i < C.cats.length; i++) {
                s = scoreKeys(C.cats[i].gk, qk);
                if (s > bcs) { bcs = s; bc = C.cats[i]; }
            }
            if (bcs >= 900 && bc) return { score: 850, ch: bc.first };
        }
        if (!best || bs < PASS) return null;
        return { score: bs, ch: best };
    }

    function bestItem(list, qk) {
        var best = null, bs = 0, i, s;
        for (i = 0; i < list.length; i++) {
            s = scoreKeys(keyOf(list[i].t), qk);
            if (s > bs) { bs = s; best = list[i]; }
        }
        if (!best || bs < PASS) return null;
        return { score: bs, v: best };
    }

    function pickEpisode(show, rawQ) {
        var eps = show.eps || [];
        if (!eps.length) return null;
        var q = String(rawQ || '');
        var m = q.match(/[Ss](\d{1,3})\s*[Ee](\d{1,4})/) || q.match(/الموسم\s*(\d+)\s*(?:ال)?(?:حلقة)?\s*(\d+)/);
        if (m) {
            var s = parseInt(m[1], 10), e = parseInt(m[2], 10), i;
            for (i = 0; i < eps.length; i++) if (eps[i].s === s && eps[i].e === e) return eps[i];
        }
        m = q.match(/(?:الحلقة|حلقة)\s*(\d+)/);
        if (m) {
            var e2 = parseInt(m[1], 10), j;
            for (j = 0; j < eps.length; j++) if (eps[j].e === e2) return eps[j];
        }
        return eps[0];
    }
    function epLabel(ep) { return ep && ep.e ? ('الموسم ' + ep.s + ' · الحلقة ' + ep.e) : ''; }

    function resolve(q, kind) {
        var det = detectKind(q);
        if (!kind || kind === 'auto') kind = det.kind;
        var raw = (det.kind === kind) ? det.q : q;
        var qk = keyOf(raw) || keyOf(q);
        if (!qk) return null;
        var cands = [], r;
        if (kind === 'channel' || kind === 'auto') {
            r = bestChannel(qk);
            if (r) cands.push({ kind: 'channel', score: r.score + (kind === 'auto' ? 40 : 0), ch: r.ch });
        }
        if (kind === 'film' || kind === 'auto') { r = bestItem(C.films, qk); if (r) cands.push({ kind: 'film', score: r.score, item: r.v }); }
        if (kind === 'play' || kind === 'auto') { r = bestItem(C.plays, qk); if (r) cands.push({ kind: 'play', score: r.score, item: r.v }); }
        if (kind === 'series' || kind === 'auto') {
            r = bestItem(C.shows, qk);
            if (r) cands.push({ kind: 'series', score: r.score, show: r.v, ep: pickEpisode(r.v, raw) || pickEpisode(r.v, q) });
        }
        if (!cands.length) return null;
        cands.sort(function (a, b) { return b.score - a.score; });
        return cands[0];
    }

    /* ---------- playback ---------- */
    var PS = { active: false, open: false, ch: null, srcIdx: 0, timer: null, ok: false, attemptAt: 0, payload: null };

    function playerOpened() {
        try { return !!(Lampa.Player && Lampa.Player.opened && Lampa.Player.opened()); } catch (e) { return PS.open; }
    }
    function armAttempt() {
        clearTimeout(PS.timer);
        PS.timer = setTimeout(function () { if (!PS.active || PS.ok) return; nextSource(); }, 3500);
    }
    function stopChannel() { PS.active = false; PS.open = false; clearTimeout(PS.timer); }
    function nextSource() {
        clearTimeout(PS.timer);
        var ch = PS.ch;
        if (!ch || !ch.src || PS.srcIdx + 1 >= ch.src.length) { stopChannel(); notify('القناة ما خداماش'); return; }
        PS.srcIdx++;
        openSource();
    }
    function openSource() {
        var ch = PS.ch;
        if (!ch) return;
        var url = ch.src && ch.src[PS.srcIdx];
        if (!url) { stopChannel(); return; }
        PS.payload = { name: ch.t, title: ch.t, url: url, group: ch.g, logo: ch.l, iptv: true, tv: true };
        PS.attemptAt = Date.now();
        PS.ok = false;
        var already = PS.open || playerOpened();
        if (already) {
            PS.open = true;
            if (Lampa.PlayerIPTV && Lampa.PlayerIPTV.listener && Lampa.PlayerIPTV.listener.send) {
                try {
                    if (Lampa.PlayerIPTV.channel && ch.num) { try { Lampa.PlayerIPTV.channel(ch.num - 1); } catch (e0) {} }
                    Lampa.PlayerIPTV.listener.send('play', { channel: PS.payload, position: 0 });
                } catch (e) {}
            } else if (Lampa.Player && Lampa.Player.play) {
                try { Lampa.Player.play(PS.payload); } catch (e1) {}
            }
        } else {
            try {
                if (Lampa.Player && Lampa.Player.iptv) {
                    PS.open = true;
                    Lampa.Player.iptv({
                        title: ch.t, url: url, position: 0, total: 1, iptv: true, tv: true, launch_player: 'inner',
                        onGetChannel: function () { return PS.payload; },
                        onGetProgram: function () {},
                        onPlay: function () {}
                    });
                } else if (Lampa.Player && Lampa.Player.play) {
                    PS.open = true;
                    Lampa.Player.play(PS.payload);
                }
            } catch (e2) { PS.open = false; }
        }
        armAttempt();
    }
    function playChannel(ch) {
        if (!ch || !ch.src || !ch.src.length) return;
        PS.ch = ch; PS.srcIdx = 0; PS.active = true;
        notify('▶ ' + ch.t);
        openSource();
    }
    function playItem(it, label) {
        if (!it || !it.u) return;
        stopChannel();
        var data = { title: it.t || '', url: it.u };
        if (it.iptv || /\.m3u8(\?|$)/i.test(it.u)) { data.iptv = true; data.tv = true; }
        notify('▶ ' + (label || it.t || ''));
        try { if (window.Lampa && Lampa.Player && Lampa.Player.play) Lampa.Player.play(data); } catch (e) {}
    }

    /* ---------- running a command ---------- */
    function runCommand(cmd) {
        if (!cmd || typeof cmd !== 'object') return;
        if (cmd.url) {
            var t = trim(cmd.title || cmd.name || '');
            if (cmd.channel || (cmd.iptv && cmd.tv)) playChannel({ t: t, g: cmd.group || '', l: cmd.logo || '', src: [String(cmd.url)], num: 0 });
            else playItem({ t: t, u: String(cmd.url) });
            return;
        }
        var q = trim(cmd.q || '');
        if (!q) return;
        var kind = String(cmd.kind || 'auto').toLowerCase();
        if (kind === 'auto') kind = detectKind(q).kind;
        var needCh = (kind === 'channel');
        if (!C.itemsReady || (needCh && !C.chReady)) { C.pending = cmd; C.pendingAt = Date.now(); return; }
        if (kind !== 'channel' && !C.itemsReady) { C.pending = cmd; C.pendingAt = Date.now(); return; }
        var r = resolve(q, kind);
        if (!r) { notify('ما لقيتش «' + q + '»'); return; }
        if (r.kind === 'channel') playChannel(r.ch);
        else if (r.kind === 'film' || r.kind === 'play') playItem(r.item);
        else if (r.kind === 'series' && r.ep) playItem({ t: r.show.t, u: r.ep.u }, r.show.t + (epLabel(r.ep) ? ' · ' + epLabel(r.ep) : ''));
    }
    function tryPending() {
        if (!C.pending) return;
        var kind = String(C.pending.kind || 'auto').toLowerCase();
        if (kind === 'auto') kind = detectKind(C.pending.q || '').kind;
        var needCh = (kind === 'channel');
        if (needCh && !C.chReady) {
            if (Date.now() - C.pendingAt > 25000 && C.itemsReady) { C.pending = null; }
            return;
        }
        if (!C.itemsReady) {
            if (Date.now() - C.pendingAt > 25000) { C.pending = null; }
            return;
        }
        var c = C.pending; C.pending = null;
        runCommand(c);
    }

    /* ---------- listening for commands ---------- */
    var L = { eps: CFG.cmd.slice(), ei: 0, mode: 'hold', epsFailed: {}, fails: 0, rawSince: 0, timer: null, lastId: String(storeGet(CFG.K_LAST, '') || ''), primed: false };

    function rememberId(id) { L.lastId = String(id); storeSet(CFG.K_LAST, L.lastId); }
    /* the first answer after the app opens only marks where the command file is now:
       a command left there from before never replays on its own when the app starts */
    function handleText(text, baseline) {
        if (!text) return;
        var c;
        try { c = JSON.parse(text); } catch (e) { return; }
        if (!c || typeof c !== 'object') return;
        var id = c.id === undefined || c.id === null ? '' : String(c.id).trim();
        if (id && (baseline || !L.primed)) { L.primed = true; rememberId(id); return; }
        if (!id || !(c.q || c.url)) return;
        if (id === L.lastId) return;
        rememberId(id);
        runCommand(c);
    }
    function later(ms) { clearTimeout(L.timer); L.timer = setTimeout(pollOnce, ms || 0); }
    function useRaw() { if (L.mode === 'raw') return; L.mode = 'raw'; L.rawSince = Date.now(); L.fails = 0; }
    function nextEndpoint() {
        L.fails = 0;
        L.ei++;
        if (L.ei >= L.eps.length) { L.ei = 0; useRaw(); later(50); return; }
        later(50);
    }
    function anyEndpointLeft() { for (var i = 0; i < L.eps.length; i++) if (!L.epsFailed[i]) return true; return false; }
    function pollOnce() {
        var x, url, timeout, mode = L.mode;
        try { x = new XMLHttpRequest(); } catch (e) { later(CFG.poll); return; }
        if (mode === 'raw') {
            url = CFG.raw + '?t=' + Date.now() + '-' + Math.floor(Math.random() * 1e6);
            timeout = 8000;
        } else {
            url = L.eps[L.ei] + '?since=' + encodeURIComponent(L.lastId) + '&w=' + CFG.hold + '&t=' + Date.now();
            timeout = CFG.hold * 1000 + 12000;
        }
        x.open('GET', url, true);
        try { x.timeout = timeout; } catch (e2) {}
        x.onload = function () {
            var st = x.status;
            if (mode === 'raw') {
                if (st === 200) { L.fails = 0; try { handleText(x.responseText); } catch (eH) {} later(CFG.poll); }
                else { L.fails++; later(CFG.poll * 2); }
                return;
            }
            if (st === 200) { L.fails = 0; try { handleText(x.responseText); } catch (eH) {} later(10); return; }
            if (st === 204) { L.primed = true; later(10); return; }
            if (st === 404 || st === 405 || st === 400 || st === 410) {
                L.epsFailed[L.ei] = 1;
                if (!anyEndpointLeft()) { L.epsFailed = {}; L.ei = 0; useRaw(); later(50); }
                else nextEndpoint();
                return;
            }
            L.fails++;
            if (L.fails >= 3) nextEndpoint(); else later(400);
        };
        x.onerror = function () { onFail(mode); };
        x.ontimeout = function () { if (mode === 'raw') onFail(mode); else later(30); };
        try { x.send(); } catch (e3) { onFail(mode); }
    }
    function onFail(mode) {
        L.fails++;
        if (L.fails >= 3) { L.fails = 0; if (mode === 'raw') { useRaw(); later(3000); } else nextEndpoint(); }
        else later(mode === 'raw' ? 1500 : 500);
    }
    /* while on the raw file, come back to the Worker every 2 min */
    function retryWorkerTick() {
        if (L.mode === 'raw' && Date.now() - L.rawSince > 120000) {
            L.epsFailed = {}; L.ei = 0; L.mode = 'hold'; L.fails = 0;
            clearTimeout(L.timer); L.timer = setTimeout(pollOnce, 10);
        }
    }

    /* nothing plays on its own when the app opens: the old screen's «start last channel»
       setting stays off */
    try { if (Lampa.Storage && Lampa.Storage.set) Lampa.Storage.set('my_iptv_ar2_autoplay_last', false); } catch (eA) {}

    /* ---------- start ---------- */
    function start() {
        if (C.started) return;
        C.started = true;
        try { loadItems(); } catch (e1) {}
        try { loadLive(); } catch (e2) {}
        clearTimeout(L.timer);
        L.timer = setTimeout(pollOnce, 10);
        setInterval(retryWorkerTick, 15000);
    }

    try {
        var pv = Lampa.PlayerVideo && Lampa.PlayerVideo.listener;
        if (pv && pv.follow) {
            pv.follow('error', function () {
                if (!PS.active || PS.ok) return;
                if (Date.now() - PS.attemptAt < 600) return;
                nextSource();
            });
            pv.follow('canplay', function () { if (PS.active) { PS.ok = true; clearTimeout(PS.timer); } });
            pv.follow('play', function () { if (PS.active) { PS.ok = true; clearTimeout(PS.timer); } });
        }
    } catch (eV) {}
    try {
        if (Lampa.Player && Lampa.Player.listener && Lampa.Player.listener.follow) {
            Lampa.Player.listener.follow('destroy', function () { if (PS.active) stopChannel(); });
        }
    } catch (eD) {}

    /* the catalogue loads once the app is ready; the listener starts right away */
    try {
        if (Lampa.Listener && Lampa.Listener.follow) {
            Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') { if (!C.started) start(); } });
        }
    } catch (e3) {}
    setTimeout(start, 2500);

    /* for the console: hand tests */
    window.__arRemoteResolve = function (q, kind) { return resolve(q, kind || 'auto'); };
    window.__arRemoteRun = function (cmd) { return runCommand(cmd); };
    window.__arRemoteState = function () { return { mode: L.mode, ei: L.ei, lastId: L.lastId, pending: !!C.pending, itemsReady: C.itemsReady, chReady: C.chReady, items: C.items.length, chans: C.chans.length, films: C.films.length, shows: C.shows.length, plays: C.plays.length, cats: C.cats.length }; };
}();
