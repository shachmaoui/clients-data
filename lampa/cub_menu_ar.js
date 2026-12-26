/**
 * Lampa Arabic: one small plugin for the Russian that comes from outside the language pack.
 * Built for sunic007/lampa-samsung (Lampa core) with the "ar" language pack installed.
 * No account, no extra request, no reinstall of the wgt.
 *
 * It does five things:
 *  1. Renames the left-menu items that arrive as data from the CUB server (Радио, Okko, Спорт,
 *     TV Skaz, ...) - they are not app strings, so the language pack never sees them.
 *  2. Hides the two Russian services that cannot work outside Russia (list at HIDE below).
 *  3. Forces TMDB into Arabic: the stored `tmdb_lang` key is set to "ar" and "العربية" is made a
 *     real option in the TMDB settings row, so titles, plots, posters and logos come back Arabic
 *     without anyone picking the language by hand.
 *  4. Asks TMDB for season and episode names in Arabic (the Skaz modules hard-code
 *     &language=ru for that one request only; it is display-only).
 *  5. Gives the plugin sections in Settings Arabic names (Пиратские плагины, Подборки, Детям,
 *     Онлайн Мод ...). Everything not listed is left exactly as it is.
 *
 * Deliberately not touched: the Skaz "тёзка" request, which searches TMDB by the card's Russian
 * title and compares Russian titles - that one call must stay in Russian or the check stops
 * working. And nothing inside the wgt.
 *
 * The menu is drawn again and again by Lampa and by the Skaz modules (a new button added, the
 * screen re-entered), and every new drawing brings the Russian title back. So the renaming runs
 * at each of those moments - at creation, on every menu change, and on a light timer that only
 * does anything when it actually finds a Russian title.
 *
 * Install: Settings > Extensions > add extension, paste the URL, restart Lampa.
 * Remove: delete the extension row, restart.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  /* ---- 1. left-menu items (CUB data) ---- */
  var NAMES = {
    'Радио': 'راديو',
    'В качестве': 'بجودة عالية',
    'Okko': 'أوكو',
    'Кинопоиск': 'كينوبويسك',
    'Мультфильмы': 'أفلام كرتون',
    'Спорт': 'رياضة',
    'TV Skaz': 'قنوات Skaz',
    'Клипы': 'كليبات',
    'Караоке': 'كاراوكي',
    'Релизы': 'إصدارات',
    'Телеканалы': 'القنوات'
  };

  /* ---- 2. items to hide (Russian titles, as CUB sends them). [] = hide nothing. ---- */
  var HIDE = ['Okko', 'Кинопоиск'];

  /* ---- 3. language forced on TMDB ---- */
  var TMDB_LANG = 'ar';

  /* ---- 4. seasons / episodes in Arabic ---- */
  var FIX_SEASONS = true;

  /* ---- 5. settings sections that come from plugins ---- */
  var SECTIONS = {
    'Пиратские плагины': 'إضافات مقرصنة',
    'Подборки': 'مجموعات',
    'Детям': 'للأطفال',
    'Онлайн Мод': 'أونلاين مود',
    'Онлайн мод': 'أونلاين مود',
    'Онлайн-мод': 'أونلاين مود'
  };
  var SECTION_TEXT = '.settings-folder__name, .settings-param__name';

  var tries = 0;

  function start() {
    if (!window.Lampa || !window.jQuery) { if (tries++ < 20) return setTimeout(start, 300); return; }

    var $ = window.jQuery;
    var L = window.Lampa;
    var Lang = L.Lang;

    function arabic(title) {
      if (typeof title !== 'string') return null;
      var t = title.replace(/^\s+|\s+$/g, '');
      if (!t) return null;
      if (NAMES[t] !== undefined) return NAMES[t];
      var m = /^(.*?)\s*\(cub\)$/i.exec(t);            // "Мультфильмы (cub)" -> "أفلام كرتون (CUB)"
      if (m && NAMES[m[1]] !== undefined) return NAMES[m[1]] + ' (CUB)';
      return null;
    }

    /* ---- menu items added by the Skaz modules (Lampa.Menu.addButton / addElement): rename at
            creation, so a redraw never has a Russian title to bring back ---- */
    function fixEl(el) {
      try {
        if (!el || !el.find) return;
        var txt = el.find('.menu__text').first();
        if (!txt || !txt.length) return;
        var t = txt.text();
        var ar = arabic(t);
        if (ar && ar !== t.replace(/^\s+|\s+$/g, '')) txt.text(ar);
      } catch (e) {}
    }
    function hookMenu() {
      try {
        var M = L.Menu;
        if (!M) return;
        if (typeof M.addButton === 'function' && !M.addButton.__arMenu) {
          var ab = M.addButton;
          var wb = function (icon, title, action) {
            var ar = arabic(title);
            return ab.call(this, icon, ar || title, action);
          };
          wb.__arMenu = true;
          M.addButton = wb;
        }
        if (typeof M.addElement === 'function' && !M.addElement.__arMenu) {
          var ae = M.addElement;
          var we = function () {
            var out = ae.apply(this, arguments);
            fixEl(out);
            return out;
          };
          we.__arMenu = true;
          M.addElement = we;
        }
      } catch (e) {}
    }

    /* ---- menu: translation hook. Whatever the core or the pack already translated wins;
            only titles that come back unchanged are renamed here. ---- */
    if (Lang && typeof Lang.translate === 'function' && !Lang.translate.__arMenu) {
      var orig = Lang.translate;
      var wrapped = function (key) {
        var out = orig.apply(this, arguments);
        if (typeof out === 'string' && out === key) {
          var ar = arabic(out);
          if (ar) return ar;
        }
        return out;
      };
      wrapped.__arMenu = true;
      Lang.translate = wrapped;
    }

    /* ---- hide, through Lampa's own hidden-items list, before renaming (that list matches
            the Russian titles) ---- */
    try {
      if (HIDE.length && L.Storage) {
        var hid = L.Storage.get('menu_hide', '[]');
        hid = Object.prototype.toString.call(hid) === '[object Array]' ? hid.slice() : [];
        var changed = false;
        for (var i = 0; i < HIDE.length; i++) if (hid.indexOf(HIDE[i]) < 0) { hid.push(HIDE[i]); changed = true; }
        if (changed) L.Storage.set('menu_hide', hid);
      }
    } catch (e) {}

    /* ---- TMDB in Arabic: the storage key Lampa reads for every TMDB request ---- */
    function forceLang() {
      try {
        if (L.Storage && L.Storage.field('tmdb_lang') !== TMDB_LANG) L.Storage.set('tmdb_lang', TMDB_LANG, true);
      } catch (e) {}
      /* The TMDB row builds its list at boot, before the Arabic pack has registered its code,
         which is why Arabic was missing from it. Rebuild the list now that "ar" exists. */
      try {
        if (L.Params && typeof L.Params.select === 'function' && Lang && typeof Lang.codes === 'function') {
          L.Params.select('tmdb_lang', Lang.codes(), TMDB_LANG);
        }
      } catch (e) {}
    }

    /* ---- seasons and episodes: only that request is touched ---- */
    function patchApi() {
      try {
        var TM = L.TMDB;
        if (FIX_SEASONS && TM && typeof TM.api === 'function' && !TM.api.__arMenu) {
          var api = TM.api;
          var wrapApi = function (url) {
            var out = api.apply(this, arguments);
            if (typeof out === 'string' && out.indexOf('/season') > -1) {
              out = out.replace(/([?&])language=ru\b/g, '$1language=' + TMDB_LANG);
            }
            return out;
          };
          wrapApi.__arMenu = true;
          TM.api = wrapApi;
        }
      } catch (e) {}
    }

    /* ---- settings section names ---- */
    function sections() {
      try {
        var all = L.SettingsApi && L.SettingsApi.allComponents ? L.SettingsApi.allComponents() : null;
        if (!all) return;
        for (var id in all) {
          if (!Object.prototype.hasOwnProperty.call(all, id)) continue;
          var c = all[id];
          if (c && typeof c.name === 'string' && SECTIONS[c.name]) c.name = SECTIONS[c.name];
        }
      } catch (e) {}
    }
    try {
      var S = L.SettingsApi;
      if (S && typeof S.addComponent === 'function' && !S.addComponent.__arMenu) {
        var add = S.addComponent;
        var addWrapped = function (data) {
          try { if (data && typeof data.name === 'string' && SECTIONS[data.name]) data.name = SECTIONS[data.name]; } catch (e) {}
          return add.apply(this, arguments);
        };
        addWrapped.__arMenu = true;
        S.addComponent = addWrapped;
      }
    } catch (e) {}

    /* ---- menu: safety net for anything that reached the DOM without passing through translate ---- */
    function rename() {
      try {
        $('.menu .menu__item').each(function () {
          fixEl($(this));
        });
      } catch (e) {}
    }

    /* Is there any Russian title on screen right now? Cheap check, used by the timer so it does
       nothing at all while the menu is Arabic. */
    function needsFix() {
      try {
        var items = document.querySelectorAll('.menu .menu__item .menu__text');
        for (var i = 0; i < items.length; i++) {
          if (NAMES[String(items[i].textContent || '').replace(/^\s+|\s+$/g, '')]) return true;
        }
      } catch (e) {}
      return false;
    }

    /* ---- settings: same safety net, only on the settings screen ---- */
    function sectionText() {
      try {
        $(SECTION_TEXT).each(function () {
          var el = $(this);
          var t = el.text();
          if (SECTIONS[t]) el.text(SECTIONS[t]);
        });
      } catch (e) {}
    }

    function pass() {
      rename();
      try { if ($('.settings-folder__name').length) sectionText(); } catch (e) {}
    }

    hookMenu();
    forceLang();
    patchApi();
    sections();
    pass();

    try { if (window.appready) pass(); } catch (e) {}
    try { L.Listener.follow('app', function (e) { if (e && e.type === 'ready') { forceLang(); patchApi(); sections(); pass(); } }); } catch (e) {}
    try {
      if (L.Settings && L.Settings.listener && typeof L.Settings.listener.follow === 'function') {
        L.Settings.listener.follow('open', function () { sections(); setTimeout(pass, 80); setTimeout(pass, 400); });
      }
    } catch (e) {}
    try {
      L.Listener.follow('menu', function () { setTimeout(pass, 60); });
    } catch (e) {}
    try {
      var timer = null;
      var mo = new MutationObserver(function () { if (timer) return; timer = setTimeout(function () { timer = null; pass(); }, 120); });
      mo.observe(document.body || document.documentElement, { childList: true, subtree: true, characterData: true });
    } catch (e) {}

    /* Lampa redraws the menu on its own schedule (entering a section, coming back, a module adding
       a button). This is the net under all of it: every 1.5s, one cheap look at the menu titles,
       and work only if a Russian one is actually there. */
    try {
      setInterval(function () {
        if (needsFix()) { hookMenu(); rename(); }
      }, 1500);
    } catch (e) {}

    /* If something sets the TMDB language back (the language picker writes it), put it back.
       One string compare every 10s, nothing else. */
    try {
      setInterval(function () {
        if (L.Storage && L.Storage.field('tmdb_lang') !== TMDB_LANG) L.Storage.set('tmdb_lang', TMDB_LANG, true);
      }, 10000);
    } catch (e) {}

    try { console.log('Lampa-AR', 'ready; menu', Object.keys(NAMES).length, 'hidden', HIDE.join(','), 'tmdb', TMDB_LANG); } catch (e) {}
  }

  start();
})();
