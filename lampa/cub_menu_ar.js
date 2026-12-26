/**
 * Lampa: Arabic names for the menu items that come from the CUB catalogue.
 *
 * The left menu items Радио, В качестве, Okko, Кинопоиск, Мультфильмы, Спорт, TV Skaz are not
 * strings of the app - they arrive as data from the CUB server, so the Arabic language pack
 * never sees them. This file renames them on the way to the screen and hides the two Russian
 * services that cannot work outside Russia. Nothing else is touched, no account, no request.
 *
 * It also asks TMDB for season and episode names in Arabic instead of the Russian the Skaz
 * modules hard-code for those two requests (titles and plots elsewhere already follow the
 * language set in Settings > «لغة بيانات TMDB»).
 *
 * Install: Settings > Extensions > Add extension, paste the URL, restart Lampa.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  /* Russian title -> Arabic title. Add a line here to rename another menu item. */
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

  /* Season and episode names: the Skaz modules ask TMDB with &language=ru for those two
     requests, so they came back Russian. Set to false to leave them as they are. */
  var FIX_SEASONS = true;

  /* Items to hide from the menu (Russian titles, as the CUB server sends them).
     They can be brought back from Lampa's own menu editor. Empty list = hide nothing. */
  var HIDE = ['Okko', 'Кинопоиск'];

  var tries = 0;
  function start() {
    if (!window.Lampa || !window.jQuery) { if (tries++ < 20) return setTimeout(start, 300); return; }

    var $ = window.jQuery;
    var Lang = window.Lampa.Lang;

    function arabic(title) {
      if (typeof title !== 'string') return null;
      var t = title.replace(/^\s+|\s+$/g, '');
      if (!t) return null;
      if (NAMES[t] !== undefined) return NAMES[t];
      var m = /^(.*?)\s*\(cub\)$/i.exec(t);            // "Мультфильмы (cub)" -> "أفلام كرتون (CUB)"
      if (m && NAMES[m[1]] !== undefined) return NAMES[m[1]] + ' (CUB)';
      return null;
    }

    /* 1. Translation hook: whatever the core or the language pack already translated wins;
          only titles that come back unchanged (i.e. nobody knows them) are renamed here. */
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

    /* 2. Hide the services that cannot work here, through Lampa's own hidden-items list,
          so the remote never lands on them. Done before renaming, because that list matches
          the Russian titles. */
    try {
      if (HIDE.length && window.Lampa.Storage) {
        var hid = window.Lampa.Storage.get('menu_hide', '[]');
        hid = Object.prototype.toString.call(hid) === '[object Array]' ? hid.slice() : [];
        var changed = false;
        for (var i = 0; i < HIDE.length; i++) if (hid.indexOf(HIDE[i]) < 0) { hid.push(HIDE[i]); changed = true; }
        if (changed) window.Lampa.Storage.set('menu_hide', hid);
      }
    } catch (e) {}

    /* 3. Season and episode names in Arabic. Only the season endpoints are touched, because
          that request is display-only; the other TMDB calls the modules make keep working. */
    if (FIX_SEASONS) {
      try {
        var TM = window.Lampa.TMDB;
        if (TM && typeof TM.api === 'function' && !TM.api.__arMenu) {
          var api = TM.api;
          var wrapApi = function (url) {
            var out = api.apply(this, arguments);
            if (typeof out === 'string' && out.indexOf('/season') > -1) {
              out = out.replace(/([?&])language=ru\b/g, '$1language=ar');
            }
            return out;
          };
          wrapApi.__arMenu = true;
          TM.api = wrapApi;
        }
      } catch (e) {}
    }

    /* 4. Safety net for anything that reached the DOM without passing through translate. */
    function rename() {
      try {
        $('.menu .menu__item').each(function () {
          var el = $(this).find('.menu__text').first();
          if (!el.length) return;
          var t = el.text();
          var ar = arabic(t);
          if (ar && ar !== t.replace(/^\s+|\s+$/g, '')) el.text(ar);
        });
      } catch (e) {}
    }
    rename();
    try { if (window.appready) rename(); } catch (e) {}
    try { Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') rename(); }); } catch (e) {}
    try {
      var timer = null;
      var mo = new MutationObserver(function () { if (timer) return; timer = setTimeout(function () { timer = null; rename(); }, 120); });
      mo.observe(document.body || document.documentElement, { childList: true, subtree: true });
    } catch (e) {}

    try { console.log('Lampa-AR-Menu', 'ready, names:', Object.keys(NAMES).length, 'hidden:', HIDE.join(',')); } catch (e) {}
  }
  start();
})();
