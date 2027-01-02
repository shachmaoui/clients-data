/*! SaidTV - left menu order.
 *
 * A fifth small file next to the bundle, loaded by a2.js the same way.
 *
 * 1. ipTV sits directly under series. The entry is the ipTV plugin's own menu
 *    item for his Arabic playlist, moved into place, so it opens exactly the
 *    section he has today (same categories, nothing to set up again). If that
 *    item is missing, a small item of our own opens the same section.
 * 2. The cartoons item is removed from the menu.
 * 3. The 4K item is first, always: if it exists it is moved to position 0, and if
 *    the menu has lost it, it is put back from the 4K playlist in the plugin's
 *    settings so it still opens the same 4K content. Everything between it and
 *    home is removed.
 * 4. A second entry for the same playlist, if the plugin listed it twice, is
 *    removed, so the section is in the menu once.
 * 5. On the home screen the two episode rows are hidden by Lampa's own row
 *    identity (timetable_lately, timetable_recently) as well as by title, and
 *    the row that Lampa puts directly after "Watching now" is hidden by its
 *    identity too. No other home row is touched.
 *
 * The menu order is also written into Lampa's own menu settings (menu_sort and
 * menu_hide), so Lampa applies it itself on every boot; the DOM pass only keeps
 * the current session in step.
 * Nothing else is renamed or removed.
 *
 * Everything is guarded: if the menu is not there yet or any step fails, the
 * menu stays exactly as it is today. ES5 only - the TV runs an old Chromium.
 */
(function () {
 'use strict';

 if (window.__tvMenuBoot) return;
 window.__tvMenuBoot = true;

 var PREFIX = 'my_iptv_ar2_';                  /* the ipTV plugin's storage */
 var COMPONENT = 'my_iptv_ar2';                /* its component name */
 var AR_HOST = /ar\.bouleluc3\.workers\.dev/i; /* his Arabic playlist */
 var TITLE = 'ipTV';
 var MARK = 'saidtv-iptv';
 var TOP_MARK = 'saidtv-4k';
 var KEEP_TOP = /(^|[^0-9a-z])4k([^0-9a-z]|$)|4\u0643|\u0664\u0643/i; /* the 4K item stays first, also written with an Arabic kaf */

 var ICON = '<svg height="36" viewBox="0 0 38 36" fill="none" xmlns="http://www.w3.org/2000/svg">'
  + '<rect x="2" y="8" width="34" height="21" rx="3" stroke="currentColor" stroke-width="3"/>'
  + '<line x1="13.09" y1="2.35" x2="16.35" y2="6.91" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
  + '<line x1="1.5" y1="-1.5" x2="9.32" y2="-1.5" transform="matrix(-0.7578 0.6525 0.6525 0.7578 26.2 2)" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
  + '<line x1="9.5" y1="34.5" x2="29.5" y2="34.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
  + '</svg>';

 var HOME = ['menu_main', '\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629', '\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0647', '\u0413\u043b\u0430\u0432\u043d\u0430\u044f', 'Home', 'Accueil'];
 var SERIES = ['menu_tv', '\u0645\u0633\u0644\u0633\u0644\u0627\u062a', '\u0421\u0435\u0440\u0438\u0430\u043b\u044b', 'Series', 'S\u00e9ries'];
 var ROWS = ['\u0627\u0644\u062d\u0644\u0642\u0627\u062a \u0627\u0644\u0635\u0627\u062f\u0631\u0629 \u062d\u062f\u064a\u062b\u0627', '\u0627\u0644\u062d\u0644\u0642\u0627\u062a \u0627\u0644\u0635\u0627\u062f\u0631\u0629 \u062d\u062f\u064a\u062b\u0627\u064b', '\u0627\u0644\u062d\u0644\u0642\u0627\u062a \u0627\u0644\u0635\u0627\u062f\u0631\u0629 \u062d\u062f\u064a\u062b\u0627 ',
  '\u0623\u0642\u0631\u0628 \u0627\u0644\u062d\u0644\u0642\u0627\u062a \u0627\u0644\u0642\u0627\u062f\u0645\u0629', '\u0623\u0642\u0631\u0628 \u0627\u0644\u062d\u0644\u0642\u0627\u062a \u0627\u0644\u0642\u0627\u062f\u0645\u0647',
  'recently aired episodes', 'recently aired', 'upcoming episodes', 'upcoming episode'];
 var CARTOONS = ['menu_multmovie', '\u0631\u0633\u0648\u0645 \u0645\u062a\u062d\u0631\u0643\u0629', '\u0631\u0633\u0648\u0645 \u0645\u062a\u062d\u0631\u0643\u0647', '\u0643\u0631\u062a\u0648\u0646', '\u041c\u0443\u043b\u044c\u0442\u0444\u0438\u043b\u044c\u043c\u044b', 'Cartoons', 'Dessins anim\u00e9s'];

 function log() { try { console.log.apply(console, ['SaidTV menu'].concat([].slice.call(arguments))); } catch (e) {} }
 function L() { return window.Lampa; }
 function norm(s) { return String(s === null || s === undefined ? '' : s).replace(/\s+/g, ' ').replace(/^ | $/g, '').toLowerCase(); }
 function tr(key) { try { var v = L().Lang.translate(key); return v && v !== key ? v : ''; } catch (e) { return ''; } }

 function labels(keys) {
  var out = [], i, v;
  for (i = 0; i < keys.length; i++) {
   v = keys[i];
   if (v.indexOf('menu_') === 0) v = tr(v);
   v = norm(v);
   if (v) out.push(v);
  }
  return out;
 }

 function same(text, set) {
  var t = norm(text), i;
  if (!t) return false;
  for (i = 0; i < set.length; i++) if (t === set[i]) return true;
  return false;
 }

 function storage(key, fallback) { try { var v = L().Storage.get(key, fallback); return (v === undefined || v === null) ? fallback : v; } catch (e) { return fallback; } }

 /* ---------- the ipTV section he already has ---------- */
 function listUrl(i) { return String(storage(PREFIX + 'list_url_' + i, '') || ''); }
 function listTitle(i) {
  var n = storage(PREFIX + 'list_name_' + i, '');
  if (n && String(n) !== 'undefined') return String(n);
  return i ? ('list ' + (i + 1)) : TITLE;
 }

 function pickList() {
  var i, last;
  for (i = 0; i < 50; i++) if (AR_HOST.test(listUrl(i))) return i;
  last = parseInt(storage(PREFIX + 'last_list', ''), 10);
  if (last === last && last >= 0 && /^https?:\/\//i.test(listUrl(last))) return last;
  for (i = 0; i < 50; i++) if (/^https?:\/\//i.test(listUrl(i))) return i;
  return 0;
 }

 function openOldEntry() {
  /* last resort: the plugin's own menu item, if one is still in the list */
  try {
   var li = $('.menu .menu__list').eq(0).children('li').filter(function () {
    return $(this).find('.menu__ico svg[viewBox="0 0 260 244"]').length > 0;
   }).eq(0);
   if (li.length) { li.trigger('hover:enter'); return true; }
  } catch (e) {}
  return false;
 }

 function openList(idx) {
  try {
   var url = listUrl(idx), title, data, act = null;
   if (!/^https?:\/\//i.test(url)) return openOldEntry();
   if (!(L().Component && L().Component.get && L().Component.get(COMPONENT))) return openOldEntry();
   try { L().Storage.set(PREFIX + 'last_list', idx); } catch (e) {}
   title = listTitle(idx);
   data = { url: url, title: title === TITLE ? TITLE : title + ' - ' + TITLE, component: COMPONENT, id: idx, page: 1 };
   try { act = L().Activity.active(); } catch (e) {}
   if (act && act.component === COMPONENT) L().Activity.replace(data);
   else L().Activity.push(data);
   log('open list', idx, url);
   return true;
  } catch (e) { log('open failed', e && e.message); return false; }
 }

 function openIptv() { return openList(pickList()); }

 /* ---------- the menu ---------- */
 function menuList() {
  try { var l = $('.menu .menu__list'); if (l.length) return l.eq(0); } catch (e) {}
  return null;
 }

 function textOf(li) { try { return $(li).find('.menu__text').text(); } catch (e) { return ''; } }

 function findItem(list, set) {
  var items = list.children('li'), i;
  for (i = 0; i < items.length; i++) if (same(textOf(items[i]), set)) return items[i];
  return null;
 }

 function buildItem() {
  var li = $('<li class="menu__item selector ' + MARK + '"><div class="menu__ico">' + ICON + '</div><div class="menu__text">' + TITLE + '</div></li>');
  li.on('hover:enter', function () { openIptv(); });
  return li;
 }

 function ensureItem(list) {
  var mine = list.children('li.' + MARK);
  if (mine.length) { if (mine.length > 1) mine.slice(1).remove(); return mine.eq(0); }
  return buildItem();
 }

 function placeAfter(list, item, target) {
  try {
   if (!target || target.parentNode !== list[0]) return;
   if (item[0].parentNode !== list[0] || item[0].previousElementSibling !== target) $(target).after(item);
  } catch (e) {}
 }

 function dropCartoons(list, set, removed) {
  var items = list.children('li'), i;
  for (i = 0; i < items.length; i++) if (same(textOf(items[i]), set)) {
   if (removed) removed.push(textOf(items[i]).trim());
   $(items[i]).remove();
  }
 }

 function findTopList() {
  /* the playlist behind the 4K item, from the plugin's own settings */
  var i, t;
  for (i = 0; i < 50; i++) {
   if (!/^https?:\/\//i.test(listUrl(i))) continue;
   t = norm(listTitle(i));
   if (t && KEEP_TOP.test(t)) return i;
  }
  return -1;
 }

 function findTopItem(list) {
  var items = list.children('li'), i;
  for (i = 0; i < items.length; i++) if (KEEP_TOP.test(norm(textOf(items[i])))) return $(items[i]);
  return null;
 }

 function buildTopItem(idx) {
  var li = $('<li class="menu__item selector saidtv-4k"><div class="menu__ico">' + ICON + '</div><div class="menu__text">' + listTitle(idx) + '</div></li>');
  li.on('hover:enter', function () { openList(idx); });
  log('4K item restored', idx);
  return li;
 }

 function findPluginItem(list, title) {
  /* the plugin's own menu item for that playlist: the exact section he has */
  var t = norm(title), items = list.children('li'), i, li;
  if (!t) return null;
  for (i = 0; i < items.length; i++) {
   li = $(items[i]);
   if (li.hasClass(MARK)) continue;
   if (!li.find('.menu__ico svg[viewBox="0 0 260 244"]').length) continue;
   if (norm(li.find('.menu__text').text()) === t) return li;
  }
  return null;
 }

 function dropCopies(list, keep, title) {
  /* the plugin can list the same playlist twice: keep the one we placed */
  var t = norm(title), items = list.children('li'), i, li;
  if (!t || !keep) return;
  for (i = 0; i < items.length; i++) {
   li = $(items[i]);
   if (li[0] === keep[0]) continue;
   if (li.hasClass(MARK)) continue;
   if (!li.find('.menu__ico svg[viewBox="0 0 260 244"]').length) continue;
   if (norm(li.find('.menu__text').text()) === t) li.remove();
  }
 }

 function cleanTop(list, home, removed) {
  /* the 4K item: Lampa's own one wins, ours is only a stand-in */
  var items = list.children('li'), tops = [], i, top = null, node, next, guard = 0;
  for (i = 0; i < items.length; i++) if (KEEP_TOP.test(norm(textOf(items[i])))) tops.push(items[i]);
  for (i = 0; i < tops.length; i++) {
   if (!$(tops[i]).hasClass(TOP_MARK)) { top = tops[i]; break; }
  }
  if (!top && tops.length) top = tops[0];
  if (!top) return;
  for (i = 0; i < tops.length; i++) if (tops[i] !== top) $(tops[i]).remove();
  if (list[0].firstElementChild !== top) list.prepend(top);
  $(top).removeClass('hidden');   /* Lampa hides a menu item by class, not only by its list */
  if (!home || home.parentNode !== list[0]) return;
  node = top.nextElementSibling;
  while (node && node !== home && guard++ < 100) {
   next = node.nextElementSibling;
   if (removed) removed.push(textOf(node).trim());
   $(node).remove();
   node = next;
  }
 }

 function healHide() {
  try {
   var cur = L().Storage.get(HIDE_KEY, '[]'), out = [], i, t, changed = false;
   if (!cur || typeof cur.push !== 'function') return;
   for (i = 0; i < cur.length; i++) {
    t = String(cur[i] || '').trim();
    if (!t) { changed = true; continue; }
    if (KEEP_TOP.test(norm(t))) { changed = true; continue; }   /* never hide the 4K item */
    out.push(t);
   }
   if (changed) L().Storage.set(HIDE_KEY, out);
  } catch (e) {}
 }

 var SORT_KEY = 'menu_sort';
 var HIDE_KEY = 'menu_hide';

 function persistHide(names) {
  try {
   var cur = L().Storage.get(HIDE_KEY, '[]'), i, changed = false;
   if (!cur || typeof cur.push !== 'function') cur = [];
   for (i = 0; i < names.length; i++) {
    var name = String(names[i] || '').trim();
    if (!name || KEEP_TOP.test(norm(name))) continue;   /* the 4K item is never hidden */
    if (cur.indexOf(name) < 0) { cur.push(name); changed = true; }
   }
   if (changed) L().Storage.set(HIDE_KEY, cur);
  } catch (e) {}
 }

 function persistOrder(list) {
  try {
   var items = list.children('li'), texts = [], i, cur;
   for (i = 0; i < items.length; i++) {
    var text = textOf(items[i]).trim();
    if (text && texts.indexOf(text) < 0) texts.push(text);   /* an empty title would match every item */
   }
   if (!texts.length) return;
   var hasTop = false;
   for (i = 0; i < texts.length; i++) if (KEEP_TOP.test(norm(texts[i]))) hasTop = true;
   if (!hasTop) return;   /* never persist an order that has lost the 4K item */
   cur = L().Storage.get(SORT_KEY, '[]');
   if (JSON.stringify(cur) === JSON.stringify(texts)) return;
   L().Storage.set(SORT_KEY, texts);
  } catch (e) {}
 }

 var topMissingAt = 0;

 var startedAt = Date.now();

 function ensureTop(list) {
  /* Lampa redraws the menu now and then; wait a moment for the redraw to finish
     during the first seconds after start, then put the 4K item back at once */
  if (findTopItem(list)) { topMissingAt = 0; return; }
  var idx = findTopList();
  if (idx < 0) { topMissingAt = 0; return; }
  if (!topMissingAt) {
   topMissingAt = Date.now();
   setTimeout(function () { try { run(); } catch (e) {} }, 350);   /* retry by itself, do not wait for the next tick */
   return;
  }
  var grace = (Date.now() - startedAt < 6000) ? 800 : 0;
  if (Date.now() - topMissingAt < grace) return;
  list.prepend(buildTopItem(idx));
  topMissingAt = 0;
 }

 function mark(list) {
  /* a value that survives in Lampa storage, so we can tell whether this file
     runs on the device at all and what it saw */
  try {
   if (Date.now() - (mark.at || 0) < 10000) return;
   mark.at = Date.now();
   var items = list ? list.children('li') : $();
   L().Storage.set('saidtv_menu_state', JSON.stringify({
    t: Date.now(),
    src: 'menu',
    passes: (mark.n = (mark.n || 0) + 1),
    items: items.length,
    has4k: !!(list && findTopItem(list)),
    topList: findTopList(),
    hide: L().Storage.get(HIDE_KEY, '[]'),
    sort: String(L().Storage.get(SORT_KEY, '[]')).slice(0, 200)
   }));
   log('state', 'items', items.length, 'has4k', !!(list && findTopItem(list)), 'topList', findTopList(), 'hide', JSON.stringify(L().Storage.get(HIDE_KEY, '[]')));
  } catch (e) {}
 }

 function run() {
  try {
   var list = menuList();
   if (!list || list.children('li').length < 2) return false;
   healHide();
   var removed = [];
   dropCartoons(list, labels(CARTOONS), removed);
   var home = findItem(list, labels(HOME));
   var series = findItem(list, labels(SERIES));
   var title = listTitle(pickList());
   var item = findPluginItem(list, title) || ensureItem(list);
   placeAfter(list, item, series || home);
   if (item && !item.hasClass(MARK)) list.children('li.' + MARK).remove();  /* Lampa's own item wins */
   dropCopies(list, item, title);
   ensureTop(list);
   cleanTop(list, home, removed);
   /* every other playlist item (the sport and TV Skaz lists and any other) is
      hidden by its own name, wherever the plugin puts it, so position alone
      cannot bring it back */
   var hideNames = removed.slice(), keepIdx = pickList(), j, nm;
   for (j = 0; j < 50; j++) {
    if (!/^https?:\/\//i.test(listUrl(j))) continue;
    if (j === keepIdx) continue;
    nm = listTitle(j);
    if (KEEP_TOP.test(norm(nm))) continue;
    hideNames.push(nm);
   }
   persistHide(hideNames);
   persistOrder(list);
   hideByName(ROW_HIDE_NAMES);
   hideRowAfterWatch();
   hideRows();
   mark(list);
   return true;
  } catch (e) { log('run failed', e && e.message); return false; }
 }

 /* ---------- two rows he does not want on the home screen ---------- */
 function rowOf(el) {
  var node = el, i, cls;
  for (i = 0; i < 6 && node && node.parentElement; i++) {
   node = node.parentElement;
   cls = String(node.className || '');
   if (/row|section|items|category|content/i.test(cls)) return node;
   try {
    if (node.querySelectorAll('.card, .items__item, .selector').length > 1) return node;
   } catch (e) {}
  }
  return el.parentElement && el.parentElement.parentElement;
 }

 var ROW_HIDE_NAMES = ['timetable_lately', 'timetable_recently'];
 var AFTER_WATCH = /watching now|\u064a\u0634\u0627\u0647\u062f \u0627\u0644\u0622\u0646|\u0441\u0435\u0439\u0447\u0430\u0441 \u0441\u043c\u043e\u0442\u0440\u044f\u0442/i;

 function profileKey() {
  try {
   var p = L().Permit;
   if (p && p.access && p.profile && p.profile.id) return 'profile_' + p.profile.id;
  } catch (e) {}
  return 'default';
 }

 function hideByName(names) {
  try {
   var all = L().Storage.get('content_rows_main_order', '{}');
   if (!all || typeof all !== 'object') all = {};
   var key = profileKey();
   var cur = all[key] && typeof all[key] === 'object' ? all[key] : {};
   var hidden = (cur.hidden || []).slice(), i, changed = false;
   for (i = 0; i < names.length; i++) {
    if (names[i] && hidden.indexOf(names[i]) < 0) { hidden.push(names[i]); changed = true; }
   }
   if (!changed) return false;
   cur.hidden = hidden;
   all[key] = cur;
   L().Storage.set('content_rows_main_order', all);
   log('row hidden by identity', names.join(','));
   return true;
  } catch (e) { return false; }
 }

 function hideRowAfterWatch() {
  /* rows Lampa builds for episodes, by internal name, and the row it puts
     straight after "Watching now" when that row is one of them */
  try {
   var known = L().Storage.get('content_rows_main_known', '[]'), i, t, names = [];
   if (!known || !known.length) return;
   for (i = 0; i < known.length; i++) {
    t = norm(known[i].title);
    if (t && same(t, labels(ROWS))) names.push(known[i].name);
   }
   if (names.length) hideByName(names);
   for (i = 0; i < known.length - 1; i++) {
    if (AFTER_WATCH.test(String(known[i].title || ''))) {
     if (/timetable|continue|episode/i.test(String(known[i + 1].name || ''))) hideByName([known[i + 1].name]);
     return;
    }
   }
  } catch (e) {}
 }

 function hideRows() {
  var nodes = document.querySelectorAll('div,span,h1,h2,h3,h4,p'), i, el, t, k, row, hits = 0;
  for (i = 0; i < nodes.length; i++) {
   el = nodes[i];
   if (el.children.length) continue;
   t = norm(el.textContent);
   if (!t || t.length > 60) continue;
   for (k = 0; k < ROWS.length; k++) {
    if (t !== norm(ROWS[k])) continue;
    row = rowOf(el);
    if (!row) break;
    row.style.display = 'none';
    row.setAttribute('data-saidtv-hidden', '1');
    hits++;
    break;
   }
  }
  return hits;
 }

 /* ---------- keep it right after every redraw ---------- */
 var watching = false;
 function watch() {
  if (watching) return;
  watching = true;
  try {
   if (window.MutationObserver) {
    var timer = null;
    new MutationObserver(function () {
     if (timer) return;
     timer = setTimeout(function () { timer = null; run(); }, 150);
    }).observe(document.body, { childList: true, subtree: true });
   }
  } catch (e) {}
  try { setInterval(function () { run(); hideRows(); }, 5000); } catch (e) {}
  try { L().Listener.follow('app', function (e) { if (e && e.type === 'ready') setTimeout(run, 300); }); } catch (e) {}
 }

 var started = false;
 function start() {
  if (started) return;
  started = true;
  var tries = 0;
  (function boot() {
   var ok = false;
   try { ok = run(); } catch (e) {}
   if (ok) { watch(); log('menu ready'); return; }
   if (++tries > 120) return;
   setTimeout(boot, 500);
  })();
 }

 /* heal the stored hide list as soon as storage is there, before Lampa builds
    its menu, so a bad entry cannot hide the 4K item during this start */
 hookMenu();

 (function early() {
  var n = 0;
  (function step() {
   if (window.Lampa && Lampa.Storage) { healHide(); return; }
   if (++n > 200) return;
   setTimeout(step, 50);
  })();
 })();

 /* Lampa announces the menu it is about to show; that is the earliest a plugin
    can put an item into it, before the menu is rendered. Only the 4K item. */
 function hookMenu() {
  try {
   L().Listener.follow('menu', function (e) {
    try {
     if (!e || e.type !== 'start' || !e.body) return;
     var list = $(e.body).find('.menu__list').eq(0);
     if (!list.length) return;
     var idx = findTopList();
     if (idx < 0) return;
     var have = findTopItem(list);
     if (have) { if (list[0].firstElementChild !== have[0]) list.prepend(have); have.removeClass('hidden'); return; }
     list.prepend(buildTopItem(idx));
     log('4K item put in before the menu rendered', idx);
    } catch (e2) {}
   });
  } catch (e) {}
 }

 if (window.appready) start();
 else { try { L().Listener.follow('app', function (e) { if (e && e.type === 'ready') start(); }); } catch (e) { start(); } }
 setTimeout(start, 4000);  /* in case the ready event came before this file */
})();
