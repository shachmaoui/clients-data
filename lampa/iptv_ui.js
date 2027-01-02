/* ===== iptv_ui.js ipTV section screen ===== */
/*!
 * «سعيد تيفي» — the ipTV section screen.
 * Shown only while the ipTV activity is the current screen and nothing else
 * (settings, a dialog, the player) is open above it. Opening its own activity
 * never fires the plugin's blocking playlist parse: the list is loaded here in
 * small chunks, so the interface stays responsive on the TV.
 * Posters: TMDB w500, with the item's tvg-logo only when TMDB has none.
 * Channels tab: Lampa Live Channels style — category list on the left with
 * counts, Recently viewed + Favourites on top, big logo tiles on the right
 * numbered like a channel line-up, merged duplicates with automatic source
 * fallback, and next/previous zapping while a channel plays.
 */
!function () {
    'use strict';

    if (!window.Lampa || window.__arIptvUi) return;
    window.__arIptvUi = true;

    var COMP = 'my_iptv_ar2';
    var PRE = 'my_iptv_ar2_';
    var IPTV = [COMP];
    var CTRL = 'ar_iptv';
    var PLY = 'ar_iptv_play';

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
    function notify(t) { try { if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(String(t)); } catch (e) {} }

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
            if (progress) progress(n ? Math.round(i / n * 100) : 100);
            if (i < n) setTimeout(step, 1);
            else done(items);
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

    /* ---------- channel catalogue: merge duplicates, keep all sources ---------- */
    var CAT_MOROCCO = 'المغرب';
    var CAT_BEIN = 'Bein Sport';
    var CAT_DOC = 'الوثائقيات';
    var CAT_FRANCE = 'فرنسا';
    /* channels blocked for good: they never appear in any category */
    var BLOCKED_CH = [/story ?chan+el/i, /storychanel/i, /ستوري ?شانل/, /ستوري ?تشينل/];
    function isBlockedChannel(name) {
        var k = chKeyOf(name);
        if (!k) return false;
        var i;
        for (i = 0; i < BLOCKED_CH.length; i++) if (BLOCKED_CH[i].test(k)) return true;
        var extra = [];
        try { extra = JSON.parse(Lampa.Storage.get('ar_iptv_blocked', '[]') || '[]'); } catch (e) { extra = []; }
        for (i = 0; i < extra.length; i++) if (chKeyOf(extra[i]) === k) return true;
        return false;
    }

    var COUNTRY = {
        MA: 'المغرب', DZ: 'الجزائر', TN: 'تونس', LY: 'ليبيا', EG: 'مصر', MR: 'موريتانيا',
        SD: 'السودان', SO: 'الصومال', DJ: 'جيبوتي', KM: 'جزر القمر',
        SA: 'السعودية', AE: 'الإمارات', QA: 'قطر', KW: 'الكويت', BH: 'البحرين', OM: 'عُمان',
        YE: 'اليمن', JO: 'الأردن', LB: 'لبنان', SY: 'سوريا', IQ: 'العراق', PS: 'فلسطين',
        FR: 'فرنسا', BE: 'بلجيكا', CH: 'سويسرا', CA: 'كندا', DE: 'ألمانيا', ES: 'إسبانيا',
        IT: 'إيطاليا', PT: 'البرتغال', NL: 'هولندا', UK: 'بريطانيا', GB: 'بريطانيا',
        IE: 'أيرلندا', LU: 'لوكسمبورغ', MC: 'موناكو', AD: 'أندورا',
        SE: 'السويد', NO: 'النرويج', DK: 'الدنمارك', FI: 'فنلندا', IS: 'آيسلندا',
        PL: 'بولندا', RO: 'رومانيا', RU: 'روسيا', UA: 'أوكرانيا', TR: 'تركيا', GR: 'اليونان',
        AT: 'النمسا', CZ: 'التشيك', SK: 'سلوفاكيا', HU: 'المجر', BG: 'بلغاريا', HR: 'كرواتيا',
        RS: 'صربيا', SI: 'سلوفينيا', BA: 'البوسنة', AL: 'ألبانيا', MK: 'مقدونيا',
        ME: 'الجبل الأسود', XK: 'كوسوفو', MD: 'مولدوفا', BY: 'بيلاروسيا', LT: 'ليتوانيا',
        LV: 'لاتفيا', EE: 'إستونيا', CY: 'قبرص', MT: 'مالطا', GE: 'جورجيا', AM: 'أرمينيا',
        AZ: 'أذربيجان', KZ: 'كازاخستان', UZ: 'أوزبكستان', KG: 'قيرغيزستان', TJ: 'طاجيكستان',
        TM: 'تركمانستان', MN: 'منغوليا',
        US: 'أمريكا', MX: 'المكسيك', BR: 'البرازيل', CL: 'تشيلي', CO: 'كولومبيا',
        PE: 'بيرو', VE: 'فنزويلا', EC: 'الإكوادور', UY: 'أوروغواي', PY: 'باراغواي',
        BO: 'بوليفيا', CR: 'كوستاريكا', PA: 'بنما', DO: 'الدومينيكان', CU: 'كوبا',
        AU: 'أستراليا', NZ: 'نيوزيلندا',
        IN: 'الهند', PK: 'باكستان', BD: 'بنغلاديش', LK: 'سريلانكا', NP: 'نيبال',
        AF: 'أفغانستان', IR: 'إيران', ID: 'إندونيسيا', MY: 'ماليزيا', PH: 'الفلبين',
        TH: 'تايلاند', VN: 'فيتنام', CN: 'الصين', JP: 'اليابان', KR: 'كوريا', HK: 'هونغ كونغ',
        TW: 'تايوان', SG: 'سنغافورة', MM: 'ميانمار', KH: 'كمبوديا',
        ZA: 'جنوب أفريقيا', NG: 'نيجيريا', KE: 'كينيا', ET: 'إثيوبيا', GH: 'غانا',
        SN: 'السنغال', CI: 'ساحل العاج', CM: 'الكاميرون', AO: 'أنغولا', MZ: 'موزمبيق',
        TZ: 'تنزانيا', UG: 'أوغندا', ZW: 'زيمبابوي', ZM: 'زامبيا', NA: 'ناميبيا',
        BW: 'بوتسوانا', RW: 'رواندا', CD: 'الكونغو', CG: 'الكونغو', GA: 'الغابون',
        ML: 'مالي', NE: 'النيجر', TD: 'تشاد', BF: 'بوركينا فاسو', GN: 'غينيا',
        SL: 'سيراليون', LR: 'ليبيريا', TG: 'توغو', BJ: 'بنين', GM: 'غامبيا',
        GW: 'غينيا بيساو', MU: 'موريشيوس', MG: 'مدغشقر', CV: 'الرأس الأخضر'
    };
    var COUNTRY_ALIAS = {
        MAROC: 'المغرب', MOROCCO: 'المغرب', MAROCAIN: 'المغرب', MAGHREB: 'المغرب',
        MAROCAINE: 'المغرب', 'المغرب': 'المغرب',
        FRANCE: 'فرنسا', FRENCH: 'فرنسا', FRANCAIS: 'فرنسا', 'FRANÇAIS': 'فرنسا',
        FRANCAISE: 'فرنسا', 'FRANÇAISE': 'فرنسا',
        ARABIC: 'عربية', ARABE: 'عربية', ARAB: 'عربية', AR: 'عربية',
        ENGLISH: 'الإنجليزية', ANGLAIS: 'الإنجليزية', EN: 'الإنجليزية'
    };

    function isDocText(s) {
        return /وثائق|document|d[ée]couverte|discovery|nat\s*geo|national geographic|bbc earth|animal planet|smithsonian|curiosity|investigation discovery|crime\s*\+?\s*investigation|plan[èe]te|ushuaia|odyss[ée]e|science\s*(&|et)\s*vie|histoire tv|échappées|echappees|seasons|escales|aventure|nature|wild|voyage/i.test(String(s || ''));
    }
    function chCatRank(label) {
        if (label === CAT_MOROCCO) return 0;
        if (label === CAT_BEIN) return 1;
        if (label === CAT_DOC) return 2;
        if (label === CAT_FRANCE) return 3;
        return 4;
    }
    function stripCatPrefix(g) {
        return trim(String(g || '').replace(/^(قنوات|قناة|باقة|قسم)\s*/, ''));
    }
    var GENRE_AR = [
        [/^be?in\b/i, CAT_BEIN],
        [/^osn\b/i, 'OSN'],
        [/^mbc\b/i, 'MBC'],
        [/^netflix\b/i, 'Netflix'],
        [/^shahid\b/i, 'شاهد'],
        [/^rotana\b/i, 'روتانا'],
        [/uefa|champions league|دوري الأبطال/i, 'دوري أبطال أوروبا'],
        [/f1|formula|motogp/i, 'فورمولا 1 وموتو جي بي'],
        [/sport|رياض/i, 'رياضة'],
        [/relax/i, 'استرخاء'],
        [/uhd|4k|8k/i, 'قنوات 4K'],
        [/news|أخبار|information/i, 'أخبار'],
        [/kid|jeunesse|enfant|طفل|كرتون/i, 'أطفال'],
        [/music|musique|أغاني|طرب/i, 'موسيقى'],
        [/relig|islam|قرآن|قران|دين/i, 'دينية'],
        [/general|g[ée]n[ée]rale|عام/i, 'عامة'],
        [/divertissement|ترفيه/i, 'ترفيه'],
        [/mov|film|cin[ée]ma|أفلام/i, 'أفلام'],
        [/seri|مسلسل|دراما|drama/i, 'مسلسلات']
    ];

    function channelCategory(rawGroup, title) {
        var g = trim(rawGroup || '');
        var t = trim(title || '');
        /* documentaries: one combined section, whatever their country or group */
        if (isDocText(g) || isDocText(t)) return CAT_DOC;
        /* beIN Sports: one section */
        if (/be?in|بين\s*سبورت/i.test(g) || /^be?in\b/i.test(t)) return CAT_BEIN;
        /* a country prefix, e.g. "FR| GÉNÉRALE", "MA | MAROC", "OSN| ..." (from the group, else from the name) */
        var m = g.match(/^\s*([A-Za-z\u00C0-\u017F]{2,12})/);
        if (!m && !g) m = t.match(/^\s*([A-Za-z\u00C0-\u017F]{2,5})\s*[\|:\-]/);
        var pre = m ? m[1].toUpperCase() : '';
        var low = (g || t).toLowerCase();
        if (/maroc|morocco|مغرب/.test(low)) return CAT_MOROCCO;
        if (/france|fran[çc]ais|فرنس/.test(low)) return CAT_FRANCE;
        /* Arabic country adjectives used as group names: «قنوات جزائرية» → الجزائر, «قنوات سورية» → سوريا */
        var adj = stripCatPrefix(g);
        var AR_COUNTRY = {
            'جزائرية': 'الجزائر', 'تونسية': 'تونس', 'مصرية': 'مصر', 'سورية': 'سوريا', 'لبنانية': 'لبنان',
            'عراقية': 'العراق', 'سعودية': 'السعودية', 'خليجية': 'الخليج', 'إماراتية': 'الإمارات', 'اماراتية': 'الإمارات',
            'كويتية': 'الكويت', 'قطرية': 'قطر', 'بحرينية': 'البحرين', 'عمانية': 'عُمان', 'أردنية': 'الأردن', 'اردنية': 'الأردن',
            'فلسطينية': 'فلسطين', 'يمنية': 'اليمن', 'سودانية': 'السودان', 'ليبية': 'ليبيا', 'موريتانية': 'موريتانيا',
            'صومالية': 'الصومال', 'تركية': 'تركيا', 'إيرانية': 'إيران', 'ايرانية': 'إيران', 'أمريكية': 'أمريكا', 'امريكية': 'أمريكا',
            'بريطانية': 'بريطانيا', 'ألمانية': 'ألمانيا', 'المانية': 'ألمانيا', 'إسبانية': 'إسبانيا', 'اسبانية': 'إسبانيا',
            'إيطالية': 'إيطاليا', 'ايطالية': 'إيطاليا', 'هندية': 'الهند', 'باكستانية': 'باكستان', 'كردية': 'كردستان',
            'أفريقية': 'أفريقيا', 'افريقية': 'أفريقيا', 'أوروبية': 'أوروبا', 'اوروبية': 'أوروبا', 'آسيوية': 'آسيا'
        };
        if (AR_COUNTRY[adj]) return AR_COUNTRY[adj];
        if (/^ar$/.test((pre || '').toLowerCase()) || /^ar\b/.test(low)) return 'عربية';
        if (pre && COUNTRY[pre]) return COUNTRY[pre];
        if (pre && COUNTRY_ALIAS[pre]) return COUNTRY_ALIAS[pre];
        var hi = pre ? g.slice(pre.length).replace(/^[\s\|\-–:]+/, '') : g;
        for (var i = 0; i < GENRE_AR.length; i++) {
            if (GENRE_AR[i][0].test(g) || GENRE_AR[i][0].test(hi)) return GENRE_AR[i][1];
        }
        /* already Arabic: keep the group name, without the leading «قنوات» */
        if (/[\u0600-\u06FF]/.test(g)) return stripCatPrefix(g) || 'أخرى';
        return 'أخرى';
    }

    function groupName(rawGroup, title) {
        return channelCategory(rawGroup, title);
    }
    function chKeyOf(name) {
        return trim(String(name || '')).toLowerCase().replace(/\s+/g, ' ');
    }

    /* parse a channels-only / full playlist for the channels tab, chunked */
    function parseChannelList(text, done, progress) {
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
                    if (/\/(movie|series)\//i.test(line)) continue;                 /* VOD, not a channel */
                    if (/(^|\s)[Ss]\d{1,2}\s*[Ee]\d{1,3}(\s|$)/.test(title)) continue;
                    if (/(radio|راديو|رادیو)/i.test(g + ' ' + title)) continue;
                    out.push({ t: title, g: groupName(g, title), l: it.l || '', u: line });
                }
            }
            if (progress) progress(n ? Math.round(i / n * 100) : 100);
            if (i < n) setTimeout(step, 1);
            else done(out);
        }
        step();
    }

    function liveListUrls() {
        var raw = null, out = [], i;
        try { raw = Lampa.Storage.get('iptv_playlist_custom', '[]'); } catch (e) {}
        if (typeof raw === 'string') { try { raw = JSON.parse(raw || '[]'); } catch (e2) { raw = []; } }
        if (!raw || !raw.length) return out;
        for (i = 0; i < raw.length; i++) {
            var it = raw[i];
            var u = it && (it.url || '');
            if (!it) continue;
            if (/^sunic-iptv-/.test(String(it.id || ''))) continue;   /* open catalogs (Russian/Uzbek/free) aren't his line */
            if (/^https?:\/\/./i.test(String(u || '')) && out.indexOf(String(u)) < 0) out.push(String(u));
        }
        return out;
    }

    function composeChannels(extraRaw, baseRaw) {
        var byKey = {}, out = [], i;
        function add(raw) {
            var t = trim(raw && raw.t);
            if (!t) return;
            if (isBlockedChannel(t)) return;
            var k = chKeyOf(t);
            var ch = byKey[k];
            if (!ch) {
                ch = { k: k, t: t, g: groupName(raw.g, t), l: raw.l || '', src: [], num: 0 };
                byKey[k] = ch;
                out.push(ch);
            }
            if (!ch.l && raw.l) ch.l = raw.l;
            if (raw.u && ch.src.indexOf(raw.u) < 0) ch.src.push(raw.u);
        }
        for (i = 0; i < extraRaw.length; i++) add(extraRaw[i]);
        for (i = 0; i < baseRaw.length; i++) add(baseRaw[i]);
        for (i = 0; i < out.length; i++) out[i].num = i + 1;
        return out;
    }
    function groupsFromCatalog(cat) {
        var seen = {}, list = [], i;
        for (i = 0; i < cat.length; i++) {
            var g = cat[i].g;
            if (!seen[g]) { seen[g] = { g: g, count: 0 }; list.push(seen[g]); }
            seen[g].count++;
        }
        return list;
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

    /* ---------- release year & popularity (newest first, then older; more popular first) ---------- */
    var RELIG_RE = /(فتوى|فتاوى|خطب[ةه]?|نبي الرحمة|السيرة النبوية|رجال حول الرسول|عليه السلام|دعاء|أدعية|ادعية|قرآن|قران|مصحف|تلاوة|تلاوات|تراويح|تهجد|ترتيل|مرتل|مجود|خاشع|خاشعة|مواعظ|موعظة|بكاء|أناشيد|اناشيد|نشيد|إسلامي|اسلامي|عظات|قداس|إنجيل|انجيل|رهبان|كنيسة|الشيخ|شيخ|علماء|داعية|دعاة|محاضرة|محاضرات|ندوة|تفسير|سيرة|فقه|زكاة|الصلاة|صلاة|الحرم|النبوي|المكي|جزء عم|حزب|سورة|رمضان|quran|koran|fatwa|fatawa|sermon|khutba|sheikh|sheik|dawah|salaf|sunnah|hadith|tafsir|mosque|islamic|nasheed|anasheed|tajweed|ramadan|tarawih|taraweeh|prayer|doaa|preacher|muezzin)/i;
    function yearOf(s) {
        var t = String(s || '');
        var m = t.match(/(?:^|[^\d])((?:19|20)\d{2})(?:[^\d]|$)/);
        if (m) return parseInt(m[1], 10);
        var ar = t.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
        m = ar.match(/(?:^|[^\d])((?:19|20)\d{2})(?:[^\d]|$)/);
        return m ? parseInt(m[1], 10) : 0;
    }
    function folderYear(u) {
        var f = folderKey(u);
        var m = String(f || '').match(/(?:^|[^0-9])((?:19|20)\d{2})(?:[^0-9]|$)/g) || [];
        var best = 0, i, n;
        for (i = 0; i < m.length; i++) {
            n = parseInt(String(m[i]).replace(/[^0-9]/g, ''), 10);
            if (n > best && n <= 2030) best = n;
        }
        return best;
    }
    function itemYear(it) {
        if (!it) return 0;
        if (it.y) { var n = parseInt(it.y, 10); if (n > 1800 && n < 2100) return n; }
        return yearOf(it.t);
    }
    function itemPop(it) {
        if (!it) return 0;
        if (typeof it.d === 'number') return it.d;
        if (it.pop) return it.pop;
        return 0;
    }
    function sortByNewest(list) {
        var idx = [], i;
        for (i = 0; i < (list || []).length; i++) idx.push(i);
        idx.sort(function (a, b) {
            var ya = itemYear(list[a]), yb = itemYear(list[b]);
            if (ya !== yb) {
                if (!ya) return 1;
                if (!yb) return -1;
                return yb - ya;
            }
            var pa = itemPop(list[a]), pb = itemPop(list[b]);
            if (pa !== pb) return pb - pa;
            return a - b;
        });
        var out = [];
        for (i = 0; i < idx.length; i++) out.push(list[idx[i]]);
        return out;
    }

    /* ---------- data ---------- */
    var D = {
        items: null, loading: false, error: '', prog: 0, list: [], listKey: '',
        chCatalog: null, chMap: {}, chGroups: null, chStage: 0, chProg: 0,
        dead: null, extra: null, healthStage: 0, chRaw: null
    };
    var S = {
        tab: 'films', cat: '', zone: 'tabs', ti: 0, ci: 0, gi: 0, first: 0,
        view: 'grid', eps: null, epsTitle: '', epsBack: 0,
        selIdx: -1, cfirst: 0, tfirst: 0, tiles: [], tileKey: '', pendingCats: false,
        prevTab: 'films'
    };
    var TABS = [
        { key: 'films', title: 'أفلام' },
        { key: 'series', title: 'مسلسلات' },
        { key: 'plays', title: 'مسرحيات' },
        { key: 'channels', title: 'قنوات' }
    ];
    var COLS = 3, GRID_ROWS = 2, LIST_ROWS = 7;
    var TCOLS = 4, TROWS = 3, CAT_ROWS = 6, CHIP_ROWS = 6;
    var RECENT_MAX = 30, FAV_MAX = 200;
    var K_RECENT = 'ar_iptv_recents_v1', K_FAV = 'ar_iptv_favs_v1';
    var HEALTH_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/channels-health.json';
    var EXTRA_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/extra-channels.json';
    var VOD_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/extra-vod.json';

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

    /* one card per series, its episodes inside — whatever the naming
       ("Show S01 E02", "Show 1x02", "Show الحلقة 12", or plain "ep07" files of one folder) */
    function epInfo(title) {
        var t = trim(title), m;
        if ((m = t.match(/^(.*?)[\s\-–_]*[Ss](\d{1,3})\s*[Ee](\d{1,4})\s*$/))) return { name: trim(m[1]), s: parseInt(m[2], 10), e: parseInt(m[3], 10) };
        if ((m = t.match(/^(.*?)[\s\-–_]*(\d{1,2})\s*x\s*(\d{1,4})\s*$/))) return { name: trim(m[1]), s: parseInt(m[2], 10), e: parseInt(m[3], 10) };
        if ((m = t.match(/^(.*?)[\s\-–_]*(?:ال)?موسم\s*(\d{1,2})\s*(?:ال)?(?:حلقة)?\s*(\d{1,4})\s*$/))) return { name: trim(m[1]), s: parseInt(m[2], 10), e: parseInt(m[3], 10) };
        if ((m = t.match(/^(.*?)[\s\-–_]*(?:ال)?حلقة\s*(\d{1,4})\s*$/))) return { name: trim(m[1]), s: 0, e: parseInt(m[2], 10) };
        if ((m = t.match(/^(?:ep|episode|e)[\s\-_.]*(\d{1,4})(?:\.\w+)?\s*$/i))) return { name: '', s: 0, e: parseInt(m[1], 10) };
        return null;
    }
    function folderKey(u) {
        var s = String(u || '').split(/[?#]/)[0];
        var i = s.lastIndexOf('/');
        return i > 0 ? s.slice(0, i) : s;
    }
    function folderName(u) {
        var f = folderKey(u), seg = f.substring(f.lastIndexOf('/') + 1);
        try { seg = decodeURIComponent(seg); } catch (e) {}
        seg = seg.replace(/\.(mp4|mkv|m3u8|avi|webm)$/i, '');
        seg = seg.replace(/^(series|show|مسلسل|mosalsal)[\-_ ]+/i, '');
        seg = seg.replace(/[\-_ ]+(19|20)\d{2}$/, '');
        seg = seg.replace(/[\-_]+/g, ' ');
        seg = trim(seg);
        if (seg.length > 1) seg = seg.charAt(0).toUpperCase() + seg.slice(1);
        return seg || 'مسلسل';
    }
    function groupShows(arr) {
        var map = {}, out = [], i;
        for (i = 0; i < arr.length; i++) {
            var it = arr[i];
            var t = trim(it.t);
            var info = epInfo(t);
            var name = info ? info.name : t;
            var key, disp;
            if (name && name.length >= 2) { key = 'n:' + chKeyOf(name); disp = name; }
            else { key = 'd:' + folderKey(it.u); disp = folderName(it.u); }
            var sh = map[key];
            if (!sh) {
                sh = { t: disp, l: it.l || '', sec: 'series', kind: 'show', eps: [], g: it.g };
                map[key] = sh;
                out.push(sh);
            }
            if (!sh.l && it.l) sh.l = it.l;
            var sn = info ? info.s : 0, en = info ? info.e : 0;
            var label = (sn > 0 && en > 0) ? ('الموسم ' + sn + ' · الحلقة ' + en) : (en > 0 ? ('الحلقة ' + en) : t);
            sh.eps.push({ t: t, u: it.u, l: it.l || '', sec: 'series', g: it.g, s: sn, e: en, ep: label, y: it.y || '', d: it.d || 0 });
        }
        for (i = 0; i < out.length; i++) {
            out[i].eps.sort(function (a, b) { return (a.s - b.s) || (a.e - b.e); });
            var shy = yearOf(out[i].t) || (out[i].eps.length ? folderYear(out[i].eps[0].u) : 0) || (out[i].eps.length ? (parseInt(out[i].eps[0].y, 10) || yearOf(out[i].eps[0].t)) : 0);
            out[i].y = shy ? String(shy) : '';
            var pmax = 0, ei, dd;
            for (ei = 0; ei < out[i].eps.length; ei++) { dd = out[i].eps[ei].d || 0; if (dd > pmax) pmax = dd; }
            out[i].d = pmax;
        }
        return sortByNewest(out);
    }

    function catLists(redraw) {
        if (S.cat && D.items) {
            var ccl = categoriesFor(S.tab), ci2, okCat = false;
            for (ci2 = 0; ci2 < ccl.length; ci2++) if (ccl[ci2].g === S.cat) { okCat = true; break; }
            if (!okCat) { S.cat = ''; S.ci = 0; }
        }
        var key = S.tab + '|' + S.cat + '|' + (D.items ? D.items.length : 0);
        if (key === D.listKey && D.list) return;
        D.listKey = key;
        var out = [], items = D.items || [], i;
        for (i = 0; i < items.length; i++) {
            var it = items[i];
            if (it.sec !== S.tab) continue;
            if (S.cat && it.g !== S.cat) continue;
            if (S.tab === 'films' && RELIG_RE.test(it.t)) continue;   /* fatwas, prayers and Quran clips are not films */
            out.push(it);
        }
        D.list = (S.tab === 'series') ? groupShows(out) : sortByNewest(out);
    }

    /* extra Arabic/Moroccan films, series and plays (daily archive.org probe): working only */
    var vodStage = 0;
    function loadExtraVod() {
        if (vodStage !== 0) return;
        vodStage = 1;
        fetchText(VOD_URL, function (t) {
            vodStage = 2;
            try {
                var j = JSON.parse(t), list = (j && j.items) || [], i, add = [];
                for (i = 0; i < list.length; i++) {
                    var it = list[i];
                    if (!it || !it.u || !it.t) continue;
                    var sec0 = it.sec || 'films';
                    if (sec0 === 'films' && RELIG_RE.test(it.t)) continue;
                    add.push({ t: String(it.t), u: String(it.u), g: it.g || 'أخرى', l: it.l || '', sec: sec0, y: it.y ? String(it.y) : '', d: (typeof it.d === 'number' ? it.d : 0) });
                }
                if (add.length && D.items && D.items.length) {
                    D.items = add.concat(D.items);      /* the new finds come first */
                    catCache = {};
                    catLists(false);
                    if (visible) renderAll();
                }
            } catch (e) {}
        }, function () { vodStage = 2; }, 20000);
    }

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
                catCache = {};
                catLists(false);
                loadExtraVod();
                if (visible && S.zone === 'tabs' && !D.backArmed && S.tab === 'channels') S.tab = S.prevTab || 'films';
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

    /* ---------- channels: recently viewed / favourites ---------- */
    function storeList(key) {
        var v = null, out = [], i;
        try { v = Lampa.Storage.get(key, '[]'); } catch (e) {}
        if (typeof v === 'string') { try { v = JSON.parse(v || '[]'); } catch (e2) { v = []; } }
        if (!v || typeof v.length !== 'number') return out;
        for (i = 0; i < v.length; i++) if (typeof v[i] === 'string' && v[i]) out.push(v[i]);
        return out;
    }
    function storeListSet(key, arr) {
        try { Lampa.Storage.set(key, JSON.stringify(arr)); } catch (e) {}
    }
    function recents() { return storeList(K_RECENT); }
    function favs() { return storeList(K_FAV); }
    function isFav(ch) { return !!ch && favs().indexOf(ch.k) >= 0; }
    function addRecent(ch) {
        if (!ch || !ch.k) return;
        var r = recents(), i;
        for (i = r.length - 1; i >= 0; i--) if (r[i] === ch.k) r.splice(i, 1);
        r.unshift(ch.k);
        storeListSet(K_RECENT, r.slice(0, RECENT_MAX));
    }
    function toggleFav(ch) {
        if (!ch || !ch.k) return false;
        var f = favs(), at = f.indexOf(ch.k), added = at < 0;
        if (at >= 0) f.splice(at, 1); else f.unshift(ch.k);
        storeListSet(K_FAV, f.slice(0, FAV_MAX));
        return added;
    }
    function channelByKey(k) {
        return D.chMap && D.chMap[k] ? D.chMap[k] : null;
    }

    /* ---------- channels: load the same playlist Live Channels uses ---------- */
    function channelBaseRaw() {
        var out = [], items = D.items || [], i;
        for (i = 0; i < items.length; i++) {
            var it = items[i];
            if (it.sec !== 'channels') continue;
            out.push({ t: it.t, g: it.g, l: it.l, u: it.u });
        }
        return out;
    }

    /* the daily probe (lampa-health workflow): dead source urls + extra working channels */
    function loadHealthFiles() {
        if (D.healthStage !== 0) return;
        D.healthStage = 1;
        var pending = 2;
        function one() {
            pending--;
            if (pending > 0) return;
            D.healthStage = 2;
            if (D.chRaw) finalizeChannels(D.chRaw[0], D.chRaw[1]);
        }
        fetchText(HEALTH_URL, function (t) {
            try {
                var j = JSON.parse(t);
                if (j && j.dead && j.dead.length) D.dead = j.dead;
            } catch (e) {}
            one();
        }, one, 15000);
        fetchText(EXTRA_URL, function (t) {
            try {
                var j = JSON.parse(t);
                if (j && j.items && j.items.length) D.extra = j.items;
            } catch (e) {}
            one();
        }, one, 15000);
    }

    function finalizeChannels(extraRaw, baseRaw) {
        D.chRaw = [extraRaw, baseRaw];
        loadHealthFiles();
        var allExtra = (extraRaw || []).slice();
        if (D.extra && D.extra.length) allExtra = allExtra.concat(D.extra);
        var cat = composeChannels(allExtra, baseRaw);
        var map = {}, i, j;
        if (D.dead && D.dead.length) {
            var deadMap = {};
            for (i = 0; i < D.dead.length; i++) deadMap[D.dead[i]] = 1;
            var alive = [];
            for (i = 0; i < cat.length; i++) {
                var ch = cat[i];
                if (ch.src && ch.src.length) {
                    var keep = [];
                    for (j = 0; j < ch.src.length; j++) if (!deadMap[ch.src[j]]) keep.push(ch.src[j]);
                    if (!keep.length) continue;      /* every source probed dead → hidden */
                    ch.src = keep;
                }
                ch.num = alive.length + 1;
                alive.push(ch);
            }
            if (alive.length) cat = alive;          /* never empty the list on a bad probe */
        }
        for (i = 0; i < cat.length; i++) map[cat[i].k] = cat[i];
        D.chCatalog = cat;
        D.chMap = map;
        D.chGroups = groupsFromCatalog(cat);
        D.chStage = 2;
        D.chProg = 100;
        S.tileKey = '';
        if (S.selIdx >= 2 + D.chGroups.length) S.selIdx = D.chGroups.length ? 2 : 0;
        if (S.pendingCats && S.tab === 'channels' && S.zone === 'tabs' && D.chGroups.length) S.zone = 'cats';
        S.pendingCats = false;
        if (visible) renderAll();
    }

    function ensureChannels() {
        if (D.chStage === 2 || D.chStage === 1) return;
        if (!D.items) return;
        var base = channelBaseRaw();
        var lists = liveListUrls();
        if (!lists.length) { finalizeChannels([], base); return; }
        D.chStage = 1; D.chProg = 0;
        var extras = [], li = 0;
        function nextList() {
            if (li >= lists.length) { finalizeChannels(extras, base); return; }
            var url = lists[li++];
            fetchText(url, function (text) {
                parseChannelList(text, function (list) {
                    if (list && list.length) extras = extras.concat(list);
                    nextList();
                }, function (p) {
                    D.chProg = p;
                    var st = document.getElementById('ar-iptv-chprog');
                    if (st) st.textContent = p + '%';
                });
            }, function () { nextList(); }, 60000);
        }
        nextList();
    }

    function sideEntries() {
        var out = [
            { type: 'recent', label: 'شوهدت مؤخراً', count: recents().length },
            { type: 'fav', label: 'المفضلة', count: favs().length }
        ];
        var groups = (D.chGroups || []).slice(), i;
        groups.sort(function (a, b) {
            var ra = chCatRank(a.g), rb = chCatRank(b.g);
            if (ra !== rb) return ra - rb;
            if (ra === 4) {
                if (b.count !== a.count) return b.count - a.count;
                return String(a.g).localeCompare(String(b.g), 'ar');
            }
            return 0;
        });
        for (i = 0; i < groups.length; i++) {
            out.push({ type: 'group', g: groups[i].g, label: groups[i].g, count: groups[i].count });
        }
        return out;
    }

    /* main national channels first inside a category (TF1 then France 2…, الأولى then 2M…, beIN 1, 2…,
       Al Jazeera then Al Arabiya…, Nat Geo then Discovery…); the rest stay in playlist order */
    var CH_PRIORITY = [
        /^tf1\b/, /^france ?2\b/, /^france ?3\b/, /^france ?5\b/, /^m6\b/, /^arte\b/, /^bfm/, /^cnews\b/, /^lci\b/,
        /^france ?info\b/, /^france ?4\b/, /^tmc\b/, /^tfx\b/, /^w9\b/, /^6ter\b/, /^rmc/, /^canal/, /^france ?24/, /^euronews/,
        /^aoula\b|^al aoula|^الاولى|^الاولي|^la une\b/, /^2m\b/, /^medi ?1/, /^arryadia\b/, /^aflam\b/, /^tamazight\b/, /^assadissa\b/,
        /^mbc ?1\b/, /^mbc ?2\b/, /^mbc ?3\b/, /^mbc ?4\b/, /^mbc ?5\b/, /^mbc drama\b/, /^mbc action\b/, /^mbc\b/,
        /^al jazeera\b|^الجزيرة/, /^al arabiya\b|^العربية/, /^al hadath\b|^الحدث/, /^sky news arabia|^سكاي نيوز/, /^bbc arabic|^بي بي سي/,
        /^al mayadeen|^الميادين/, /^al manar|^المنار/, /^al ekhbariya/,
        /^national geographic|^nat geo/, /^discovery/, /^history/, /^bbc earth/, /^animal planet/, /^planete/, /^ushuaia\b/, /^voyage\b/, /^odyssee/,
        /^spacetoon|^سبيستون/, /^cartoon network/, /^disney/, /^nickelodeon/, /^majid|^ماجد/
    ];
    function chOrderRank(ch, idx) {
        var k = chKeyOf(ch && ch.t);
        k = k.replace(/\(.*?\)/g, ' ').replace(/\[.*?\]/g, ' ')
            .replace(/\b(uhd|fhd|hd|sd|4k|8k|1080p|1080i|720p|576p|576i|360p|hevc|h265)\b/g, ' ')
            .replace(/[|:\-_.,+]+/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
        k = k.replace(/^[a-z]{2,3}\s+/, '');   /* FR | TF1 HD → tf1 */
        var m;
        if ((m = k.match(/^(?:be?in(?:\s*sports?)?|بين سبورت)\s*(\d{1,2})/))) return 100 + parseInt(m[1], 10);
        if ((m = k.match(/^(ssc|ad sports|abu dhabi sports|dubai sports|osn|mbc)\s*(\d{1,2})/))) {
            return 200 + parseInt(m[2], 10) + (m[1] === 'ssc' ? 0 : (m[1] === 'mbc' ? 20 : 60));
        }
        for (var i = 0; i < CH_PRIORITY.length; i++) if (CH_PRIORITY[i].test(k)) return 300 + i;
        return 1000 + idx;
    }
    /* documentaries: Arabic-speaking first, then Arabic-subtitled/dubbed, then foreign */
    var DOC_AR_SUB = /(مترجم|مدبلج|subtitled|dubbed|arabic ?sub|sub ?arab)/i;
    var DOC_AR_SPK = /(al jazeera|al arabiya|alarabiya|al hadath|sky news arab|bbc arabic|dw arabic|france ?24 arab|trt arab|al mayadeen|al ekhbariya|asharq|al ghad|nat ?geo \w* ?(abu dhabi|arabic)|national geographic \w* ?(abu dhabi|arabic)|abu dhabi)/i;
    function docRank(ch) {
        var s = String((ch && ch.t) || '');
        if (/[\u0600-\u06FF]/.test(s)) return 0;            /* Arabic name: Arabic-speaking channel */
        if (DOC_AR_SUB.test(s)) return 1;                    /* foreign channel with Arabic subtitles / dubbing */
        if (DOC_AR_SPK.test(s)) return 0;
        return 2;                                            /* foreign */
    }
    function sortByImportance(list, group) {
        var docs = /وثائق/.test(String(group || ''));
        var pairs = [], i;
        for (i = 0; i < list.length; i++) pairs.push({ ch: list[i], i: i, r: chOrderRank(list[i], i), dr: docs ? docRank(list[i]) : 0 });
        pairs.sort(function (a, b) { return (a.dr - b.dr) || (a.r - b.r) || (a.i - b.i); });
        var out = [];
        for (i = 0; i < pairs.length; i++) out.push(pairs[i].ch);
        return out;
    }

    function refreshTiles() {
        var entries = sideEntries();
        if (S.selIdx < 0 || S.selIdx >= entries.length) S.selIdx = entries.length > 2 ? 2 : 0;
        var e = entries[S.selIdx];
        var key = e.type + ':' + (e.g || '') + '|' + (D.chCatalog ? D.chCatalog.length : 0) + '|' + recents().join(',') + '|' + favs().join(',');
        if (S.tileKey === key && S.tiles) return S.tiles;
        S.tileKey = key;
        var out = [], i, ch;
        if (!D.chCatalog || !e) { S.tiles = out; return out; }
        if (e.type === 'group') {
            for (i = 0; i < D.chCatalog.length; i++) if (D.chCatalog[i].g === e.g) out.push(D.chCatalog[i]);
            out = sortByImportance(out, e.g);
        } else {
            var keys = e.type === 'fav' ? favs() : recents();
            for (i = 0; i < keys.length && out.length < 120; i++) {
                ch = channelByKey(keys[i]);
                if (ch) out.push(ch);
            }
        }
        if (S.gi >= out.length) S.gi = 0;
        if (S.gi < 0) S.gi = 0;
        S.tiles = out;
        return out;
    }

    /* ---------- channel playback: zapping + invisible source fallback ---------- */
    var PS = {
        active: false, open: false, list: [], pos: 0, ch: null,
        srcIdx: 0, timer: null, ok: false, attemptAt: 0, payload: null
    };

    function playTileAt(idx) {
        var list = S.tiles || [];
        var ch = list[idx];
        if (!ch) return;
        PS.list = list.slice();
        PS.pos = idx;
        PS.dir = 0;
        startChannel();
    }
    function startChannel() {
        if (!PS.list.length) return;
        PS.pos = ((PS.pos % PS.list.length) + PS.list.length) % PS.list.length;
        PS.ch = PS.list[PS.pos];
        PS.srcIdx = 0;
        addRecent(PS.ch);
        PS.active = true;
        openSource();
    }
    function channelPayload(ch, url) {
        return { name: ch.t, title: ch.t, url: url, group: ch.g, logo: ch.l, iptv: true, tv: true };
    }
    function playerOpened() {
        try { return !!(Lampa.Player && Lampa.Player.opened && Lampa.Player.opened()); } catch (e) { return PS.open; }
    }
    function panelPosition() {
        var ch = PS.ch;
        if (!ch) return 0;
        return (ch.num ? ch.num - 1 : PS.pos);
    }
    /* redraw the player's channel panel (name, group, logo, number) after a zap */
    function syncChannelPanel(dir) {
        try {
            if (!window.Lampa || !Lampa.PlayerIPTV) return;
            if (Lampa.PlayerIPTV.channel) {
                try { Lampa.PlayerIPTV.channel(panelPosition()); } catch (e0) {}
            }
            if (Lampa.PlayerIPTV.listener && Lampa.PlayerIPTV.listener.send) {
                Lampa.PlayerIPTV.listener.send('channel', { channel: PS.payload, dir: dir || 0, position: panelPosition() });
            }
        } catch (e) {}
    }
    function openSource() {
        var ch = PS.ch;
        if (!ch) return;
        var url = ch.src && ch.src[PS.srcIdx];
        if (!url) { failChannel(); return; }
        PS.payload = channelPayload(ch, url);
        PS.attemptAt = Date.now();
        PS.ok = false;
        var already = PS.open || playerOpened();
        if (already) {
            PS.open = true;
            if (Lampa.PlayerIPTV && Lampa.PlayerIPTV.listener) {
                syncChannelPanel(PS.dir || 0);
                try { Lampa.PlayerIPTV.listener.send('play', { channel: PS.payload, position: 0 }); } catch (e) {}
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
                    syncChannelPanel(0);
                } else if (Lampa.Player && Lampa.Player.play) {
                    PS.open = true;
                    Lampa.Player.play(PS.payload);
                }
            } catch (e) { PS.open = false; }
        }
        try {
            if (Lampa.Controller && Lampa.Controller.enabled) {
                var n = Lampa.Controller.enabled().name;
                if (n !== PLY && Lampa.Controller.toggle) Lampa.Controller.toggle(PLY);
            }
        } catch (e2) {}
        armAttempt();
    }
    function armAttempt() {
        clearTimeout(PS.timer);
        PS.timer = setTimeout(function () {
            if (!PS.active || PS.ok) return;
            nextSource();
        }, 3500);
    }
    function nextSource() {
        var ch = PS.ch;
        if (!ch || !ch.src || PS.srcIdx + 1 >= ch.src.length) { failChannel(); return; }
        PS.srcIdx++;
        openSource();
    }
    function failChannel() {
        clearTimeout(PS.timer);
        notify('القناة ما خداماش');
    }
    /* ---------- seamless zap: preload the next channel in a hidden video ----------
       The current channel keeps playing while the new source loads; the moment it can
       play (canplay), the player switches to it. A source that fails is skipped
       silently and the next one is tried; if none of them work the old channel stays. */
    var PLD = { v: null, timer: null, token: 0 };

    function stopPreload() {
        clearTimeout(PLD.timer); PLD.timer = null;
        var v = PLD.v; PLD.v = null;
        if (v) {
            try { v.oncanplay = null; v.onloadeddata = null; v.onerror = null; v.src = ''; if (v.load) v.load(); } catch (e) {}
            try { if (v.parentNode) v.parentNode.removeChild(v); } catch (e2) {}
        }
    }

    function preloadChannel(ch, info, onAllFailed) {
        info = (info === undefined ? null : info);
        PLD.token++;
        var token = PLD.token;
        stopPreload();
        if (!ch || !ch.src || !ch.src.length) return;
        var idx = 0;

        function finish() {
            if (token !== PLD.token) return;
            stopPreload();
            PS.ch = ch;
            PS.srcIdx = Math.max(0, idx - 1);
            PS.active = true;
            addRecent(ch);
            openSource();
            if (info && typeof info === 'object') showChannelInfo(ch);
        }
        function trySource() {
            if (token !== PLD.token) return;
            stopPreload();
            if (idx >= ch.src.length) { notify('القناة ما خداماش'); if (typeof onAllFailed === 'function') onAllFailed(); return; }
            var url = ch.src[idx++];
            var v = null, done = false;
            try { v = document.createElement('video'); } catch (e) {}
            if (!v) { finish(); return; }
            PLD.v = v;
            function good() { if (done || token !== PLD.token) return; done = true; finish(); }
            function bad() { if (done || token !== PLD.token) return; done = true; stopPreload(); trySource(); }
            try {
                v.muted = true;
                v.preload = 'auto';
                try { v.setAttribute('playsinline', ''); } catch (e0) {}
                v.style.cssText = 'position:absolute;left:-20px;top:-20px;width:2px;height:2px;opacity:0;pointer-events:none;';
                try { document.body.appendChild(v); } catch (e1) {}
                v.oncanplay = good;
                v.onloadeddata = good;
                v.onerror = bad;
                v.src = url;
                try { if (v.load) v.load(); } catch (e2) {}
                PLD.timer = setTimeout(function () { if (!done && token === PLD.token) bad(); }, 4500);
            } catch (e3) { bad(); }
        }
        trySource();
    }

    function zap(dir) {
        if (!PS.active || !PS.list.length) return;
        var oldPos = PS.pos, oldCh = PS.ch, oldPayload = PS.payload;
        PS.pos = ((PS.pos + dir) % PS.list.length + PS.list.length) % PS.list.length;
        PS.dir = dir;
        var ch = PS.list[PS.pos];
        PS.ch = ch;
        PS.payload = { name: ch.t, title: ch.t, url: (ch.src && ch.src[0]) || '', group: ch.g, logo: ch.l, iptv: true, tv: true };
        /* the name and number on the player's panel change at once */
        syncChannelPanel(dir);
        showChannelInfo(ch);
        /* the old channel keeps playing until the new source can play; nothing works → stay */
        preloadChannel(ch, null, function () {
            PS.pos = oldPos; PS.ch = oldCh; PS.payload = oldPayload;
            try { syncChannelPanel(0); } catch (e0) {}
        });
    }
    function showChannelInfo(ch) {
        if (!ch) return;
        notify((ch.num ? ch.num + ' · ' : '') + ch.t);
    }
    function toggleFavCurrent(ch) {
        if (!ch) return;
        var on = toggleFav(ch);
        S.tileKey = '';
        notify(on ? 'أُضيف إلى المفضلة' : 'أُزيل من المفضلة');
    }
    /* ---------- OK while a channel plays: the channels list (pick another) ---------- */
    var MENU = { open: false, gi: 0, first: 0 };

    function closeChannelMenu() {
        MENU.open = false;
        var m = document.getElementById('ar-chmenu');
        if (m && m.parentNode) m.parentNode.removeChild(m);
    }

    function renderChannelMenu() {
        var old = document.getElementById('ar-chmenu');
        if (old && old.parentNode) old.parentNode.removeChild(old);
        var wrap = el('div'); wrap.id = 'ar-chmenu';
        wrap.appendChild(el('div', 'ar-chmenu-title', 'القنوات (' + PS.list.length + ')'));
        var grid = el('div', 'ar-chmenu-grid');
        grid.id = 'ar-chmenu-grid';
        for (var i = 0; i < PS.list.length; i++) {
            (function (idx) {
                var ch = PS.list[idx];
                var tile = el('div', 'ar-chtile' + (idx === MENU.gi ? ' focus' : '') + (idx === PS.pos ? ' cur' : ''));
                tile.setAttribute('data-i', String(idx));
                var box = el('div', 'ar-chtile-logo');
                var letterDiv = el('div', 'ar-chtile-letterdiv');
                var letter = el('div', 'ar-chtile-letter', firstLetter(ch.t));
                letter.style.background = letterColor(ch.t);
                letterDiv.appendChild(letter);
                box.appendChild(letterDiv);
                if (ch.l) {
                    (function (img, ld) {
                        img.alt = '';
                        img.onload = function () { ld.style.display = 'none'; };
                        img.onerror = function () { img.style.display = 'none'; ld.style.display = 'flex'; };
                        img.src = ch.l;
                        box.appendChild(img);
                    })(document.createElement('img'), letterDiv);
                }
                tile.appendChild(box);
                tile.appendChild(el('div', 'ar-chtile-num', String(ch.num || (idx + 1))));
                tile.appendChild(el('div', 'ar-chtile-name', ch.t));
                tile.onclick = function () { closeChannelMenu(); menuPick(idx); };
                grid.appendChild(tile);
            })(i);
        }
        wrap.appendChild(grid);
        wrap.appendChild(el('div', 'ar-chmenu-hint', 'موافق: يشغّل · ضغطة طويلة: المفضلة · رجوع: سد القائمة'));
        document.body.appendChild(wrap);
        /* keep the focused tile on screen (the list is the whole channel list, scrolling) */
        try {
            var ft = grid.children[MENU.gi];
            if (ft && typeof ft.offsetTop === 'number' && typeof grid.clientHeight === 'number' && grid.clientHeight > 0) {
                var top = ft.offsetTop, bot = top + ft.offsetHeight;
                if (top < grid.scrollTop) grid.scrollTop = Math.max(0, top - 10);
                else if (bot > grid.scrollTop + grid.clientHeight) grid.scrollTop = bot - grid.clientHeight + 10;
            }
        } catch (eS) {}
    }

    function openChannelMenu() {
        if (!PS.active || !PS.list || !PS.list.length) return;
        MENU.open = true;
        MENU.gi = PS.pos;
        renderChannelMenu();
    }

    function menuMove(dir) {
        var n = PS.list.length;
        if (!n) return;
        if (dir === 'left') { if (MENU.gi + 1 < n) MENU.gi++; }
        else if (dir === 'right') { if (MENU.gi > 0) MENU.gi--; }
        else if (dir === 'up') { if (MENU.gi - TCOLS >= 0) MENU.gi -= TCOLS; }
        else if (dir === 'down') { if (MENU.gi + TCOLS < n) MENU.gi += TCOLS; }
        renderChannelMenu();
    }

    function menuPick(idx) {
        if (idx < 0 || idx >= PS.list.length) return;
        PS.pos = idx;
        PS.dir = 0;
        var ch = PS.list[idx];
        PS.ch = ch;
        PS.payload = { name: ch.t, title: ch.t, url: (ch.src && ch.src[0]) || '', group: ch.g, logo: ch.l, iptv: true, tv: true };
        syncChannelPanel(0);
        showChannelInfo(ch);
        preloadChannel(ch, null, function () {});
    }

    function endPlayback() {
        PLD.token++;
        stopPreload();
        closeChannelMenu();
        if (!PS.active) return;
        PS.active = false; PS.open = false;
        clearTimeout(PS.timer);
        S.tileKey = '';
        if (visible) { renderAll(); armController(); }
    }

    /* ---------- DOM ---------- */
    var root = null, tabsBox = null, sideBox = null, bodyBox = null, visible = false;

    function injectStyle() {
        if (document.getElementById('ar-iptv-style')) return;
        var s = document.createElement('style');
        s.id = 'ar-iptv-style';
        s.textContent = [
            '#ar-iptv{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483000;background:#0a0f1d;color:#fff;',
            '  direction:rtl;font-family:Tahoma,Arial,"Segoe UI",sans-serif;display:flex;flex-direction:column;font-size:1.8vh;}',
            '#ar-iptv *{box-sizing:border-box;}',
            '#ar-iptv .ar-top{display:flex;align-items:center;height:7vh;padding:0 1.6vw;flex:none;}',
            '#ar-iptv .ar-tabs{display:flex;flex:1;align-items:center;height:100%;justify-content:flex-start;}',
            '#ar-iptv .ar-brand{font-size:1.3em;font-weight:700;color:#93a6c8;white-space:nowrap;margin-right:1vw;flex:none;}',
            '#ar-iptv .ar-brand i{display:inline-block;width:1.9vh;height:1.9vh;border-radius:.4vh;background:#3b82f6;',
            '  vertical-align:middle;margin-left:.5vw;}',
            '#ar-iptv .ar-sec-row{display:flex;align-items:center;justify-content:center;height:11.4vh;margin-bottom:1.1vh;padding:0 1vw;font-size:2.45em;font-weight:800;',
            '  border-radius:.55em;background:#1a2540;border:3px solid transparent;white-space:nowrap;cursor:pointer;color:#e7edf9;line-height:1.2;}',
            '#ar-iptv .ar-sec-row.on{background:#1d3a8f;border-color:#4c7dff;color:#fff;}',
            '#ar-iptv .ar-sec-row.focus{border-color:#fff;background:#2c4fc0;box-shadow:0 0 0 4px rgba(76,125,255,.55);}',
            '#ar-iptv .ar-sep{height:2px;background:rgba(150,170,210,.25);margin:.4vh .6vw .8vh;flex:none;}',
            '#ar-iptv .ar-main{flex:1;min-height:0;display:flex;direction:ltr;}',
            '#ar-iptv .ar-side{width:24vw;flex:none;display:flex;flex-direction:column;direction:rtl;padding:1vh .4vw 0 .3vw;overflow:hidden;}',
            '#ar-iptv .ar-side-title{font-size:1.85em;font-weight:700;padding:.1vh .9vw .9vh;flex:none;color:#fff;}',
            '#ar-iptv .ar-side-list{flex:1;overflow:hidden;}',
            '#ar-iptv .ar-side-row{display:flex;align-items:center;justify-content:space-between;height:7.1vh;margin-bottom:.55vh;',
            '  padding:0 1vw;font-size:1.6em;font-weight:700;border-radius:.55em;background:#121a2d;border:3px solid transparent;',
            '  white-space:nowrap;cursor:pointer;color:#c8d2e8;line-height:1.2;}',
            '#ar-iptv .ar-side-row.sel{background:#16233f;color:#fff;}',
            '#ar-iptv .ar-side-row.focus{border-color:#fff;color:#fff;background:#1d3a8f;box-shadow:0 0 0 4px rgba(76,125,255,.55);}',
            '#ar-iptv .ar-side-name{flex:1;overflow:hidden;text-overflow:ellipsis;font-weight:700;}',
            '#ar-iptv .ar-side-count{flex:none;font-size:.78em;font-weight:600;color:#9db0d4;margin-right:.6vw;}',
            '#ar-iptv .ar-side-row.focus .ar-side-count{color:#dbe6ff;}',
            '#ar-iptv .ar-body{flex:1;min-width:0;overflow:hidden;padding:0.4vh .8vw 1vh .8vw;position:relative;}',
            '#ar-iptv .ar-grid{display:flex;flex-wrap:wrap;align-content:flex-start;width:100%;}',
            '#ar-iptv .ar-card{width:22.6vw;margin:0 .55vw 2vh .55vw;cursor:pointer;}',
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
            '#ar-iptv .ar-status span{font-size:.72em;color:#8b9bbd;margin-top:1.4vh;}',
            /* channels tab: Live Channels style */
            '#ar-iptv .ar-live{display:flex;direction:ltr;height:100%;min-height:0;}',
            '#ar-iptv .ar-cats{width:27vw;flex:none;display:flex;flex-direction:column;direction:rtl;overflow:hidden;padding:0 .5vw;}',
            '#ar-iptv .ar-cats-title{font-size:1.9em;font-weight:700;padding:.1vh .9vw 1vh;flex:none;color:#fff;}',
            '#ar-iptv .ar-cats-list{flex:1;overflow:hidden;}',
            '#ar-iptv .ar-cat-row{display:flex;align-items:center;justify-content:space-between;height:8.2vh;margin-bottom:.6vh;padding:0 1vw;',
            '  font-size:1.85em;font-weight:800;color:#ffcf40;border-bottom:1px solid rgba(255,207,64,.22);border-radius:.5em;cursor:pointer;line-height:1.2;}',
            '#ar-iptv .ar-cat-row.sel{background:#2a2210;}',
            '#ar-iptv .ar-cat-row.focus{background:#3d3113;border:3px solid #fff;}',
            '#ar-iptv .ar-cat-name{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700;color:#ffcf40;}',
            '#ar-iptv .ar-cat-row.focus .ar-cat-name{color:#ffe28a;}',
            '#ar-iptv .ar-cat-count{flex:none;font-size:.82em;font-weight:700;color:#ffcf40;margin-right:.8vw;}',
            '#ar-iptv .ar-cat-row.focus .ar-cat-count{color:#ffe28a;}',
            '#ar-iptv .ar-chans{flex:1;min-width:0;direction:rtl;overflow:hidden;display:flex;flex-direction:column;padding-right:.8vw;}',
            '#ar-iptv .ar-tiles{display:flex;flex-wrap:wrap;align-content:flex-start;flex:1;overflow:hidden;}',
            '#ar-iptv .ar-tile{width:16vw;margin:0 .55vw 1.3vh;background:#111a2d;border:4px solid transparent;border-radius:.9em;',
            '  padding:.7vh .45vw .5vh;cursor:pointer;position:relative;flex:none;}',
            '#ar-iptv .ar-tile.focus{border-color:#fff;background:#1b2c58;box-shadow:0 0 0 4px #3b82f6;}',
            '#ar-iptv .ar-tilelogo{position:relative;width:100%;height:20.5vh;background:#0b1425;border-radius:.5em;overflow:hidden;',
            '  display:flex;align-items:center;justify-content:center;}',
            '#ar-iptv .ar-tilelogo img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;display:block;}',
            '#ar-iptv .ar-tileletter{font-size:3.2em;font-weight:700;color:rgba(255,255,255,.32);}',
            '#ar-iptv .ar-tileletterdiv{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;}',
            '#ar-iptv .ar-tilenum{position:absolute;top:.6vh;right:.45vw;z-index:2;background:rgba(0,0,0,.65);color:#fff;',
            '  font-size:1.02em;font-weight:700;padding:.15vh .55vw;border-radius:.4em;line-height:1.3;}',
            '#ar-iptv .ar-tilefav{position:absolute;top:.4vh;left:.4vw;z-index:2;color:#ffd24a;font-size:1.35em;text-shadow:0 1px 3px #000;}',
            '#ar-iptv .ar-tilename{font-size:1.22em;font-weight:700;text-align:center;margin-top:.6vh;white-space:nowrap;',
            '  overflow:hidden;text-overflow:ellipsis;}',
            '#ar-iptv .ar-live-hint{flex:none;font-size:1em;color:#7f91b3;text-align:center;padding:.3vh 0 .2vh;}',
            '#ar-iptv .ar-msg{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1;',
            '  font-size:1.8em;color:#c5d0e6;text-align:center;line-height:1.8;}',
            '#ar-iptv .ar-msg b{font-size:1.2em;color:#fff;font-weight:700;}',
            '#ar-iptv .ar-msg span{font-size:.65em;color:#8b9bbd;margin-top:1.2vh;}',
            '#ar-chmenu{position:fixed;left:2vw;right:2vw;top:10vh;bottom:6vh;z-index:2147482000;background:rgba(8,12,24,.95);',
            '  border:3px solid #2c3c66;border-radius:1em;display:flex;flex-direction:column;direction:rtl;font-family:Tahoma,Arial,sans-serif;padding:1.4vh 1.4vw;}',
            '#ar-chmenu .ar-chmenu-title{font-size:1.9em;font-weight:800;color:#ffcf40;padding:.2vh .6vw 1vh;flex:none;}',
            '#ar-chmenu .ar-chmenu-grid{flex:1;display:flex;flex-wrap:wrap;align-content:flex-start;overflow-y:auto;overflow-x:hidden;}',
            '#ar-chmenu .ar-chtile{width:22vw;height:12vh;margin:0 .4vw 1vh;display:flex;align-items:center;background:#111a2d;',
            '  border:3px solid transparent;border-radius:.6em;padding:.4vh .6vw;flex:none;overflow:hidden;}',
            '#ar-chmenu .ar-chtile-logo{position:relative;flex:none;width:5.4vw;height:8.6vh;background:#0b1425;border-radius:.4em;',
            '  overflow:hidden;display:flex;align-items:center;justify-content:center;margin-left:.6vw;}',
            '#ar-chmenu .ar-chtile-logo img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;display:block;}',
            '#ar-chmenu .ar-chtile-letterdiv{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;}',
            '#ar-chmenu .ar-chtile-letter{font-size:2em;font-weight:700;color:rgba(255,255,255,.4);}',
            '#ar-chmenu .ar-chtile.cur{border-color:#4c7dff;}',
            '#ar-chmenu .ar-chtile.focus{border-color:#fff;background:#1d3a8f;box-shadow:0 0 0 4px rgba(76,125,255,.55);}',
            '#ar-chmenu .ar-chtile-num{flex:none;font-size:1.25em;color:#9db0d4;margin-left:.6vw;font-weight:700;}',
            '#ar-chmenu .ar-chtile-name{flex:1;font-size:1.5em;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
            '#ar-chmenu .ar-chmenu-hint{flex:none;font-size:1.05em;color:#8ea0c2;text-align:center;padding-top:.4vh;}'
        ].join('\n');
        document.head.appendChild(s);
    }

    function build() {
        injectStyle();
        root = el('div'); root.id = 'ar-iptv';
        var top = el('div', 'ar-top');
        var brand = el('div', 'ar-brand'); brand.innerHTML = '<i></i>سعيد تيفي';
        top.appendChild(brand);
        root.appendChild(top);
        var main = el('div', 'ar-main');
        sideBox = el('div', 'ar-side');
        main.appendChild(sideBox);
        bodyBox = el('div', 'ar-body');
        main.appendChild(bodyBox);
        root.appendChild(main);
        document.body.appendChild(root);
    }

    function paintTabs() {}

    /* the left sidebar: ONLY the four big sections */
    function paintSide() {
        if (!sideBox) return;
        sideBox.innerHTML = '';
        var showSide = !(S.tab === 'channels' && (S.zone === 'cats' || S.zone === 'tiles'));
        sideBox.style.display = showSide ? 'flex' : 'none';
        if (!showSide) return;
        if (S.ti < 0 || S.ti >= TABS.length) S.ti = tabsIndex();
        var i;
        for (i = 0; i < TABS.length; i++) {
            (function (idx) {
                var row = el('div', 'ar-sec-row' + (TABS[idx].key === S.tab ? ' on' : '') + (S.zone === 'tabs' && idx === S.ti ? ' focus' : ''), TABS[idx].title);
                row.setAttribute('data-t', String(idx));
                row.onclick = function () { S.ti = idx; enterFromTabs(); };
                sideBox.appendChild(row);
            })(i);
        }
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
        paintSide();
        renderBody();
    }

    function renderBody() {
        if (!bodyBox) return;
        if (D.loading && !D.items) {
            statusRender('جار التحميل…', '');
            var st = bodyBox.querySelector('.ar-status');
            var sp = el('span', '', ''); sp.id = 'ar-iptv-prog'; sp.textContent = D.prog + '%';
            st.appendChild(sp);
            return;
        }
        if (D.error && !D.items) { statusRender(D.error.split('\n')[0], D.error.split('\n')[1] || ''); return; }
        if (!D.items) { statusRender('جار التحميل…', ''); return; }

        if (S.tab === 'channels') { renderLive(); return; }

        if (S.view === 'eps') {
            renderList(S.eps || [], S.first);
            return;
        }
        catLists();
        var list = D.list || [];
        if (!list.length) { statusRender('ما كاين حتى شيء هنا', 'جرّب تصنيف آخر'); return; }
        renderGrid(list, S.first);
    }

    /* ---------- channels tab: its own screen — gold list left, big logo tiles right ---------- */
    function renderLive() {
        bodyBox.innerHTML = '';
        var live = el('div', 'ar-live');
        bodyBox.appendChild(live);
        var cats = el('div', 'ar-cats');
        cats.appendChild(el('div', 'ar-cats-title', 'القنوات'));
        var catsList = el('div', 'ar-cats-list');
        cats.appendChild(catsList);
        live.appendChild(cats);
        var chans = el('div', 'ar-chans');
        live.appendChild(chans);

        if (!D.chCatalog) {
            ensureChannels();
            var st = el('div', 'ar-msg');
            st.appendChild(el('b', '', 'جار تحميل القنوات…'));
            var sp = el('span', '', '');
            sp.id = 'ar-iptv-chprog';
            sp.textContent = (D.chProg || 0) + '%';
            st.appendChild(sp);
            chans.appendChild(st);
            return;
        }

        var entries = sideEntries();
        if (S.selIdx < 0 || S.selIdx >= entries.length) S.selIdx = entries.length > 2 ? 2 : 0;
        if (S.cfirst > S.selIdx) S.cfirst = S.selIdx;
        if (S.selIdx >= S.cfirst + CAT_ROWS) S.cfirst = S.selIdx - CAT_ROWS + 1;
        if (S.cfirst < 0) S.cfirst = 0;
        var endC = Math.min(entries.length, S.cfirst + CAT_ROWS);
        for (var c = S.cfirst; c < endC; c++) {
            (function (idx) {
                var e = entries[idx];
                var row = el('div', 'ar-cat-row' + (idx === S.selIdx ? ' sel' : '') + (S.zone === 'cats' && idx === S.selIdx ? ' focus' : ''));
                row.setAttribute('data-c', String(idx));
                row.appendChild(el('span', 'ar-cat-name', e.label));
                row.appendChild(el('span', 'ar-cat-count', String(e.count)));
                row.onclick = function () {
                    if (S.selIdx !== idx) { S.selIdx = idx; S.gi = 0; S.tfirst = 0; S.tileKey = ''; }
                    S.zone = 'tiles';
                    renderAll();
                };
                catsList.appendChild(row);
            })(c);
        }

        var tiles = refreshTiles();
        if (!tiles.length) {
            var e2 = entries[S.selIdx];
            var msgB = 'ما كاين حتى قناة هنا';
            if (e2 && e2.type === 'fav') msgB = 'ما كاين حتى قناة فالمفضلة';
            else if (e2 && e2.type === 'recent') msgB = 'ما شاهدتش حتى قناة بعد';
            var msg = el('div', 'ar-msg');
            msg.appendChild(el('b', '', msgB));
            msg.appendChild(el('span', '', 'ضغطة طويلة على زر التشغيل فقناة: زيدها للمفضلة'));
            chans.appendChild(msg);
            return;
        }

        var rowG = Math.floor(S.gi / TCOLS);
        if (rowG < S.tfirst) S.tfirst = rowG;
        if (rowG > S.tfirst + TROWS - 1) S.tfirst = rowG - (TROWS - 1);
        if (S.tfirst < 0) S.tfirst = 0;

        var grid = el('div', 'ar-tiles');
        var start = S.tfirst * TCOLS;
        var endT = Math.min(tiles.length, start + TCOLS * TROWS);
        for (var k = start; k < endT; k++) {
            (function (idx) {
                var ch = tiles[idx];
                var tile = el('div', 'ar-tile' + (S.zone === 'tiles' && idx === S.gi ? ' focus' : ''));
                tile.setAttribute('data-i', String(idx));
                var box = el('div', 'ar-tilelogo');
                var letterDiv = el('div', 'ar-tileletterdiv');
                var letter = el('div', 'ar-tileletter', firstLetter(ch.t));
                letter.style.background = letterColor(ch.t);
                letterDiv.appendChild(letter);
                box.appendChild(letterDiv);
                if (ch.l) {
                    var img = document.createElement('img');
                    img.alt = '';
                    img.onload = function () { letterDiv.style.display = 'none'; };
                    img.onerror = function () { img.style.display = 'none'; letterDiv.style.display = 'flex'; };
                    img.src = ch.l;
                    box.appendChild(img);
                }
                tile.appendChild(box);
                tile.appendChild(el('div', 'ar-tilenum', String(ch.num)));
                if (isFav(ch)) tile.appendChild(el('div', 'ar-tilefav', '★'));
                tile.appendChild(el('div', 'ar-tilename', ch.t));
                tile.onclick = function () { S.gi = idx; S.zone = 'tiles'; playTileAt(idx); };
                grid.appendChild(tile);
            })(k);
        }
        chans.appendChild(grid);
        chans.appendChild(el('div', 'ar-live-hint', 'زر التشغيل: يشغّل · ضغطة طويلة: المفضلة · الأسهم: تنقل'));
    }

    function applyTileFocus() {
        try {
            var tiles = bodyBox.querySelectorAll('.ar-tile');
            for (var i = 0; i < tiles.length; i++) {
                var idx = parseInt(tiles[i].getAttribute('data-i'), 10);
                if (idx === S.gi && S.zone === 'tiles') tiles[i].classList.add('focus');
                else tiles[i].classList.remove('focus');
            }
        } catch (e) {}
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
                var card = el('div', 'ar-card' + (S.zone === 'grid' && idx === S.gi ? ' focus' : ''));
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
                card.onclick = function () { S.gi = idx; S.zone = 'grid'; activate(); };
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
                var row = el('div', 'ar-row' + (idx === S.gi && (S.zone === 'list' || S.view === 'eps') ? ' focus' : ''));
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

    /* ---------- focus movement (RTL: physical left = forward) ---------- */
    function listScroll() {
        var r = Math.floor(S.gi / LIST_ROWS);
        if (S.gi < S.first * LIST_ROWS) S.first = r;
        else if (S.gi >= (S.first + 1) * LIST_ROWS) S.first = r;
    }
    function tileScroll() {
        var r = Math.floor(S.gi / TCOLS);
        if (r < S.tfirst) S.tfirst = r;
        else if (r > S.tfirst + TROWS - 1) S.tfirst = r - (TROWS - 1);
        if (S.tfirst < 0) S.tfirst = 0;
    }
    function ensureVisible() {
        var row = Math.floor(S.gi / COLS);
        if (row < S.first) S.first = row;
        else if (row > S.first + (GRID_ROWS - 1)) S.first = row - (GRID_ROWS - 1);
    }
    function listLength() {
        if (S.view === 'eps') return (S.eps || []).length;
        catLists();
        return (D.list || []).length;
    }

    function enterFromTabs() {
        var n = (S.ti >= 0 && S.ti < TABS.length) ? S.ti : tabsIndex();
        if (TABS[n].key === 'channels') {
            if (S.tab !== 'channels') S.prevTab = S.tab;
            S.tab = 'channels';
            S.ti = n;
            ensureChannels();
            S.zone = 'cats';
            S.selIdx = -1; S.cfirst = 0; S.gi = 0; S.tfirst = 0; S.tileKey = '';
            renderAll();
            return;
        }
        pickTab(n);
        S.zone = 'grid';
        S.gi = 0; S.first = 0;
        renderAll();
    }

    function pickTab(n) {
        if (n < 0 || n >= TABS.length) return;
        if (S.tab !== 'channels' && TABS[n].key !== 'channels') S.prevTab = S.tab;
        S.ti = n; S.tab = TABS[n].key;
        S.cat = ''; S.ci = 0; S.gi = 0; S.first = 0; S.view = 'grid'; S.eps = null;
        S.tfirst = 0; S.tileKey = '';
        if (S.tab === 'channels') { ensureChannels(); S.selIdx = -1; S.cfirst = 0; }
        if (S.zone !== 'tabs') S.zone = (S.tab === 'channels') ? 'cats' : 'grid';
        renderAll();
    }
    function leaveChannelsScreen() {
        S.tab = S.prevTab || 'films';
        S.ti = 3;
        S.zone = 'tabs';
        S.view = 'grid'; S.eps = null; S.gi = 0; S.first = 0;
    }

    function hasSide() {
        return !!D.items;
    }

    function move(dir) {
        /* dir: 'left' | 'right' | 'up' | 'down' (physical directions; RTL: left = forward) */
        if (D.loading && !D.items) return;
        if (D.error && !D.items) return;
        if (!D.items) return;

        if (S.zone === 'tabs') {
            /* the four sections sit one under another in the left sidebar */
            if (S.ti < 0 || S.ti >= TABS.length) S.ti = tabsIndex();
            if (dir === 'down') { S.ti = (S.ti + 1) % TABS.length; renderAll(); }
            else if (dir === 'up') { S.ti = (S.ti + TABS.length - 1) % TABS.length; renderAll(); }
            else if (dir === 'right') { enterFromTabs(); }
            return;
        }
        if (S.zone === 'cats') {
            if (!D.chCatalog) return;
            var entries = sideEntries();
            if (dir === 'up') {
                if (S.selIdx > 0) {
                    S.selIdx--; S.gi = 0; S.tfirst = 0; S.tileKey = '';
                    if (S.selIdx < S.cfirst) S.cfirst = S.selIdx;
                    renderAll();
                } else { leaveChannelsScreen(); renderAll(); }
            } else if (dir === 'down') {
                if (S.selIdx < entries.length - 1) {
                    S.selIdx++; S.gi = 0; S.tfirst = 0; S.tileKey = '';
                    if (S.selIdx >= S.cfirst + CAT_ROWS) S.cfirst = S.selIdx - CAT_ROWS + 1;
                    renderAll();
                }
            } else if (dir === 'right') {
                var tl = refreshTiles();
                if (tl.length) {
                    S.zone = 'tiles';
                    if (S.gi < 0 || S.gi >= tl.length) S.gi = 0;
                    renderAll();
                }
            }
            return;
        }
        if (S.zone === 'tiles') {
            var tl2 = refreshTiles();
            var n = tl2.length;
            if (!n) return;
            var col = S.gi % TCOLS;
            if (dir === 'left') {
                if (col < TCOLS - 1 && S.gi + 1 < n) S.gi++;
                else { S.zone = 'cats'; renderAll(); return; }
            } else if (dir === 'right') {
                if (col > 0) S.gi--;
            } else if (dir === 'up') {
                if (S.gi >= TCOLS) S.gi -= TCOLS;
                else { S.zone = 'cats'; renderAll(); return; }
            } else if (dir === 'down') {
                if (S.gi + TCOLS < n) S.gi += TCOLS;
            }
            var pt = S.tfirst;
            tileScroll();
            if (pt !== S.tfirst) renderAll(); else applyTileFocus();
            return;
        }
        if (S.zone === 'list') {
            var lenE = listLength();
            if (!lenE) return;
            if (dir === 'up') { if (S.gi > 0) S.gi--; }
            else if (dir === 'down') { if (S.gi < lenE - 1) S.gi++; }
            else if (dir === 'left') { S.gi = Math.min(lenE - 1, S.gi + LIST_ROWS); }
            else if (dir === 'right') { S.gi = Math.max(0, S.gi - LIST_ROWS); }
            var pl = S.first;
            listScroll();
            if (pl !== S.first) renderAll(); else applyListFocus();
            return;
        }
        if (S.zone === 'grid') {
            var len = listLength();
            if (!len) return;
            var c = S.gi % COLS;
            if (dir === 'right') {
                if (c < COLS - 1 && S.gi + 1 < len) S.gi++;
            }
            else if (dir === 'left') {
                if (c > 0) S.gi--;
                else { S.zone = 'tabs'; S.ti = tabsIndex(); renderAll(); return; }
            }
            else if (dir === 'up') {
                if (S.gi >= COLS) S.gi -= COLS;
                else { S.zone = 'tabs'; S.ti = tabsIndex(); renderAll(); return; }
            } else if (dir === 'down') { if (S.gi + COLS < len) S.gi += COLS; }
            var pf = S.first;
            ensureVisible();
            if (pf !== S.first) renderAll(); else applyGridFocus();
            return;
        }
    }

    function tabsIndex() {
        for (var i = 0; i < TABS.length; i++) if (TABS[i].key === S.tab) return i;
        return 0;
    }

    /* ---------- actions ---------- */
    function playItem(it) {
        try {
            if (!it || !it.u) return;
            PS.active = false; PS.open = false; clearTimeout(PS.timer);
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
            S.eps = it.eps; S.epsTitle = it.t; S.view = 'eps'; S.zone = 'list';
            S.gi = 0; S.first = 0;
            renderAll();
            return;
        }
        playItem(it);
    }

    function okKey() {
        if (S.zone === 'tabs') { enterFromTabs(); return; }
        if (S.zone === 'cats') {
            var tl = refreshTiles();
            if (tl.length) {
                S.zone = 'tiles';
                if (S.gi < 0 || S.gi >= tl.length) S.gi = 0;
                renderAll();
            }
            return;
        }
        if (S.zone === 'tiles') { playTileAt(S.gi); return; }
        activate();
    }

    function longKey() {
        if (S.tab === 'channels' && S.zone === 'tiles') {
            var tl = refreshTiles();
            toggleFavCurrent(tl[S.gi]);
            renderAll();
            return;
        }
        okKey();
    }

    function backKey() {
        if (S.tab === 'channels') {
            if (S.zone === 'tiles') { S.zone = 'cats'; renderAll(); return; }
            if (S.zone === 'cats') { leaveChannelsScreen(); renderAll(); return; }
            D.backArmed = true;
            hideOverlay();
            try { if (Lampa.Activity.backward) Lampa.Activity.backward(); } catch (e) {}
            return;
        }
        if (S.view === 'eps') {
            S.view = 'grid'; S.zone = 'grid'; S.eps = null; S.gi = S.epsBack || 0; S.first = Math.floor(S.gi / COLS); renderAll();
            return;
        }
        if (S.zone === 'grid' || S.zone === 'list') { S.zone = 'tabs'; S.ti = tabsIndex(); renderAll(); return; }
        D.backArmed = true;
        hideOverlay();
        try { if (Lampa.Activity.backward) Lampa.Activity.backward(); } catch (e) {}
    }

    /* ---------- visibility & controllers ---------- */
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
            if (n && n !== CTRL && n !== 'content' && n !== PLY) {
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
        if (S.zone === 'tabs' && !D.backArmed && S.tab === 'channels') S.tab = S.prevTab || 'films';
        if (S.ti < 0 || S.ti >= TABS.length) S.ti = tabsIndex();
        if (S.tab === 'channels') ensureChannels();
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
                    long: function () { longKey(); },
                    back: function () { backKey(); }
                });
            }
            if (!window.__arIptvPlayCtrl) {
                window.__arIptvPlayCtrl = true;
                Lampa.Controller.add(PLY, {
                    invisible: true,
                    toggle: function () {},
                    up: function () { if (MENU.open) menuMove('up'); else zap(-1); },
                    down: function () { if (MENU.open) menuMove('down'); else zap(1); },
                    left: function () { if (MENU.open) menuMove('left'); },
                    right: function () { if (MENU.open) menuMove('right'); },
                    enter: function () { if (MENU.open) { var mi = MENU.gi; closeChannelMenu(); menuPick(mi); } else openChannelMenu(); },
                    long: function () { if (MENU.open) { toggleFavCurrent(PS.list[MENU.gi]); renderChannelMenu(); } else toggleFavCurrent(PS.ch); },
                    back: function () {
                        if (MENU.open) { closeChannelMenu(); return; }
                        try { Lampa.Player.close(); } catch (e) {}
                        setTimeout(function () { if (PS.active && !playerOpened()) endPlayback(); }, 350);
                    }
                });
            }
            var n = Lampa.Controller.enabled ? Lampa.Controller.enabled().name : '';
            if (n !== CTRL && !PS.active) Lampa.Controller.toggle(CTRL, true);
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
                        if (n === 'content' && activeComponent() === COMP && !PS.active) Lampa.Controller.toggle(CTRL, true);
                    } catch (e1) {}
                }
            } else if (visible) {
                hideOverlay();
            }
        } catch (e2) {}
    }

    /* ---------- channel player hooks: controller, zapping keys, source fallback ---------- */
    try {
        if (Lampa.Controller && Lampa.Controller.listener && Lampa.Controller.listener.follow) {
            Lampa.Controller.listener.follow('toggle', function (e) {
                if (!PS.active || !e) return;
                var n = e.name || '';
                if (n === PLY || n === CTRL) return;
                if (/^player(_tv|_panel|_rewind|_footer|_info|_loading)?$/.test(n)) {
                    try { Lampa.Controller.toggle(PLY); } catch (er) {}
                }
            });
        }
    } catch (eC) {}

    try {
        if (Lampa.Keypad && Lampa.Keypad.listener && Lampa.Keypad.listener.follow) {
            Lampa.Keypad.listener.follow('keydown', function (e) {
                if (!PS.active || !e) return;
                var n = '';
                try { n = Lampa.Controller.enabled().name || ''; } catch (er) {}
                if (n !== PLY) return;
                var c = e.code;
                if (c === 427 || c === 33 || c === 5 || c === 68) zap(1);          /* CH+ */
                else if (c === 428 || c === 34 || c === 4 || c === 65) zap(-1);    /* CH- */
            });
        }
    } catch (eK) {}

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
            Lampa.Player.listener.follow('destroy', function () { endPlayback(); });
        }
    } catch (eD) {}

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
