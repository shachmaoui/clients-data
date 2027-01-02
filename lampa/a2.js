/*! Lampa bundle loader.
 * Keep this URL in Lampa. It always pulls the current build with a cache-busting
 * query, so the app updates on its own without re-adding the line.
 */
(function () {
 if (window.__allBundleLoading || window.__allBundleDone) return;
 window.__allBundleLoading = true;

 var base = 'https://shachmaoui.github.io/clients-data/lampa/bundle.js';
 var script = document.createElement('script');
 script.src = base + '?t=' + Date.now();
 script.async = true;
 script.onload = function () { window.__allBundleDone = true; window.__allBundleLoading = false; };
 script.onerror = function () { window.__allBundleLoading = false; };
 (document.head || document.documentElement).appendChild(script);
})();
/*! SaidTV bridge loader — his playlist in front of the Telegram bot's search.
 * A second file, loaded the same way, so the main bundle stays as it is.
 */
(function () {
 if (window.__tvBridgeLoading || window.__tvBridgeDone) return;
 window.__tvBridgeLoading = true;

 var script = document.createElement('script');
 script.src = 'https://shachmaoui.github.io/clients-data/lampa/tvbridge.js?t=' + Date.now();
 script.async = true;
 script.onload = function () { window.__tvBridgeDone = true; window.__tvBridgeLoading = false; };
 script.onerror = function () { window.__tvBridgeLoading = false; };
 (document.head || document.documentElement).appendChild(script);
})();
/*! Arabic subtitle loader — turns the Arabic track on by itself on the films that have one.
 * A third small file, same pattern; if it fails the player stays exactly as it is.
 */
(function () {
 if (window.__tvSubsLoading) return;
 window.__tvSubsLoading = true;

 var script = document.createElement('script');
 script.src = 'https://shachmaoui.github.io/clients-data/lampa/subs.js?t=' + Date.now();
 script.async = true;
 script.onload = function () { window.__tvSubsLoading = false; };
 script.onerror = function () { window.__tvSubsLoading = false; };
 (document.head || document.documentElement).appendChild(script);
})();

/*! Remote loader — plays what he asks for on WhatsApp («عطيني قناة …»). A fourth small
 * file, same pattern; it listens for a command and starts the match on the TV.
 */
(function () {
 if (window.__tvRemoteLoading) return;
 window.__tvRemoteLoading = true;

 var script = document.createElement('script');
 script.src = 'https://shachmaoui.github.io/clients-data/lampa/remote.js?t=' + Date.now();
 script.async = true;
 script.onload = function () { window.__tvRemoteLoading = false; };
 script.onerror = function () { window.__tvRemoteLoading = false; };
 (document.head || document.documentElement).appendChild(script);
})();

/*! Left menu loader — ipTV under the series item, cartoons out, nothing between 4K and home.
 * A fifth small file, same pattern; if it fails the menu stays exactly as it is.
  */
(function () {
  if (window.__tvMenuLoading) return;
  window.__tvMenuLoading = true;

  var script = document.createElement('script');
  script.src = 'https://shachmaoui.github.io/clients-data/lampa/menu.js?t=' + Date.now();
  script.async = true;
  script.onload = function () { window.__tvMenuLoading = false; };
  script.onerror = function () { window.__tvMenuLoading = false; };
  (document.head || document.documentElement).appendChild(script);
})();

/*! Early 4K menu hook — lives right in this loader, before the menu file arrives,
 * so the 4K item is already in the left menu when Lampa builds it and Lampa's
 * own hide list can never keep it hidden. ES5 only - the TV runs an old Chromium.
 */
(function () {
 if (window.__saidtvMenuEarly) return;
 window.__saidtvMenuEarly = true;

 var PREFIX = 'my_iptv_ar2_';
 var COMPONENT = 'my_iptv_ar2';
 var TITLE = 'ipTV';
 var TOP_MARK = 'saidtv-4k';
 var KEEP_TOP = /(^|[^0-9a-z])4k([^0-9a-z]|$)|4\u0643|\u0664\u0643/i;
 var SORT_KEY = 'menu_sort';
 var HIDE_KEY = 'menu_hide';
 var STATE_KEY = 'saidtv_menu_state';

 var ICON = '<svg height="36" viewBox="0 0 38 36" fill="none" xmlns="http://www.w3.org/2000/svg">'
  + '<rect x="2" y="8" width="34" height="21" rx="3" stroke="currentColor" stroke-width="3"/>'
  + '<line x1="13.09" y1="2.35" x2="16.35" y2="6.91" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
  + '<line x1="1.5" y1="-1.5" x2="9.32" y2="-1.5" transform="matrix(-0.7578 0.6525 0.6525 0.7578 26.2 2)" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
  + '<line x1="9.5" y1="34.5" x2="29.5" y2="34.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
  + '</svg>';

 function log() { try { console.log.apply(console, ['SaidTV 4K early'].concat([].slice.call(arguments))); } catch (e) {} }
 function L() { return window.Lampa; }
 function JQ() { return window.jQuery || window.$; }
 function norm(s) { return String(s === null || s === undefined ? '' : s).replace(/\s+/g, ' ').replace(/^ | $/g, '').toLowerCase(); }
 function storage(key, fallback) { try { var v = L().Storage.get(key, fallback); return (v === undefined || v === null) ? fallback : v; } catch (e) { return fallback; } }

 function listUrl(i) { return String(storage(PREFIX + 'list_url_' + i, '') || ''); }
 function listTitle(i) {
  var n = storage(PREFIX + 'list_name_' + i, '');
  if (n && String(n) !== 'undefined') return String(n);
  return i ? ('list ' + (i + 1)) : TITLE;
 }

 function findTopList() {
  var i, t;
  for (i = 0; i < 50; i++) {
   if (!/^https?:\/\//i.test(listUrl(i))) continue;
   t = norm(listTitle(i));
   if (t && KEEP_TOP.test(t)) return i;
  }
  return -1;
 }

 function topTitle() { var idx = findTopList(); return idx < 0 ? '' : String(listTitle(idx)).trim(); }

 function openList(idx) {
  try {
   var url = listUrl(idx), title, data, act = null;
   if (!/^https?:\/\//i.test(url)) return false;
   if (!(L().Component && L().Component.get && L().Component.get(COMPONENT))) return false;
   try { L().Storage.set(PREFIX + 'last_list', idx); } catch (e) {}
   title = listTitle(idx);
   data = { url: url, title: title === TITLE ? TITLE : title + ' - ' + TITLE, component: COMPONENT, id: idx, page: 1 };
   try { act = L().Activity.active(); } catch (e) {}
   if (act && act.component === COMPONENT) L().Activity.replace(data);
   else L().Activity.push(data);
   log('open 4K list', idx, url);
   return true;
  } catch (e) { log('open failed', e && e.message); return false; }
 }

 function buildTopItem(idx) {
  var J = JQ();
  var li = J('<li class="menu__item selector ' + TOP_MARK + '"><div class="menu__ico">' + ICON + '</div><div class="menu__text"></div></li>');
  li.find('.menu__text').text(listTitle(idx));
  li.on('hover:enter', function () { openList(idx); });
  log('4K item put in early', idx);
  return li;
 }

 function findTopItem(list) {
  try {
   var J = JQ(), items = list.children('li'), i, li;
   for (i = 0; i < items.length; i++) {
    li = J(items[i]);
    if (KEEP_TOP.test(norm(li.find('.menu__text').text()))) return li;
   }
  } catch (e) {}
  return null;
 }

 /* the 4K item is in the list and first; Lampa's own one wins, ours is a stand-in */
 function ensureTop(list) {
  try {
   var J = JQ(); if (!J || !list || !list.length) return false;
   var items = list.children('li'), tops = [], i, li, top = null, idx;
   for (i = 0; i < items.length; i++) {
    li = J(items[i]);
    if (KEEP_TOP.test(norm(li.find('.menu__text').text()))) tops.push(li);
   }
   for (i = 0; i < tops.length; i++) if (!tops[i].hasClass(TOP_MARK)) { top = tops[i]; break; }
   if (!top && tops.length) top = tops[0];
   if (!top) {
    idx = findTopList();
    if (idx < 0) return false;
    top = buildTopItem(idx);
    list.prepend(top);
   } else {
    for (i = 0; i < tops.length; i++) if (tops[i][0] !== top[0]) tops[i].remove();
    if (list[0].firstElementChild !== top[0]) list.prepend(top);
   }
   top.removeClass('hidden');
   return true;
  } catch (e) { return false; }
 }

 /* Lampa hides a menu item with :contains on the hide list, so an entry equal to
    the 4K title or any piece of it hides the 4K item - it is never kept */
 function healHide() {
  try {
   var cur = L().Storage.get(HIDE_KEY, '[]'), out = [], i, t, changed = false, tt = norm(topTitle());
   if (!cur || typeof cur.push !== 'function') return;
   for (i = 0; i < cur.length; i++) {
    t = String(cur[i] || '').trim();
    if (!t) { changed = true; continue; }
    if (KEEP_TOP.test(t) || (tt && tt.indexOf(norm(t)) >= 0)) { changed = true; continue; }
    out.push(t);
   }
   if (changed) { L().Storage.set(HIDE_KEY, out); log('hide list healed', JSON.stringify(out)); }
  } catch (e) {}
 }

 /* Lampa orders the menu by this list (title text); the 4K item goes first and
    everything else keeps the order it has now */
 function rewriteSort(list) {
  try {
   var J = JQ(); if (!J || !list || !list.length) return;
   var tt = topTitle(); if (!tt) return;
   var items = list.children('li'), i, t, n, seen = {}, out = [], topText = '';
   for (i = 0; i < items.length; i++) {
    t = String(J(items[i]).find('.menu__text').text() || '').trim();
    if (!t) continue;
    n = norm(t);
    if (KEEP_TOP.test(n)) { if (!topText) topText = t; continue; }
    if (seen[n]) continue;
    seen[n] = 1;
    out.push(t);
   }
   if (!topText) topText = tt;
   out.unshift(topText);
   var cur = L().Storage.get(SORT_KEY, '[]');
   if (JSON.stringify(cur) === JSON.stringify(out)) return;
   L().Storage.set(SORT_KEY, out);
   log('menu_sort rewritten, 4K first', topText);
  } catch (e) {}
 }

 /* survives in Lampa storage, so we can tell what this hook saw on the TV */
 function state(list) {
  try {
   if (list && Date.now() - (state.at || 0) < 8000) return;
   state.at = Date.now();
   var J = JQ(), items = (J && list) ? list.children('li') : [], first = '', has = false;
   if (J && list && list.length) {
    has = !!findTopItem(list);
    if (items.length) first = String(J(items[0]).find('.menu__text').text() || '').trim();
   }
   L().Storage.set(STATE_KEY, JSON.stringify({
    t: Date.now(),
    src: 'a2',
    passes: (state.n = (state.n || 0) + 1),
    items: items.length,
    has4k: has,
    topList: findTopList(),
    first: first,
    hide: L().Storage.get(HIDE_KEY, '[]'),
    sort: String(L().Storage.get(SORT_KEY, '[]')).slice(0, 200)
   }));
   log('state', items.length, has, first);
  } catch (e) {}
 }

 function menuList() {
  try { var J = JQ(); if (!J) return null; var l = J('.menu .menu__list'); if (l.length) return l.eq(0); } catch (e) {}
  return null;
 }

 function fixList(list) {
  if (!list || !list.length) return false;
  healHide();
  ensureTop(list);
  rewriteSort(list);
  return true;
 }

 function guard() {
  try {
   var list = menuList();
   if (list) { fixList(list); state(list); }
   else healHide();
  } catch (e) {}
 }

 /* Lampa announces the menu it is about to show, before it builds and before its
    editor applies the hide list: the earliest a plugin can fix it */
 function onMenu(e) {
  try {
   if (!e || e.type !== 'start' || !e.body) return;
   var J = JQ(); if (!J) return;
   var list = J(e.body).find('.menu__list').eq(0);
   if (!list.length) return;
   fixList(list);
   state(list);
   try { setTimeout(function () { guard(); }, 650); } catch (e2) {}
  } catch (e3) {}
 }

 var booted = false;
 function boot() {
  if (booted) return true;
  if (!(window.Lampa && Lampa.Storage && Lampa.Listener && typeof Lampa.Listener.follow === 'function' && (window.jQuery || window.$))) return false;
  booted = true;
  healHide();
  try { Lampa.Listener.follow('menu', onMenu); } catch (e) {}
  try {
   Lampa.Listener.follow('app', function (e) {
    if (e && e.type === 'ready') { healHide(); setTimeout(guard, 350); }
   });
  } catch (e) {}
  try { setInterval(guard, 1500); } catch (e) {}
  log('early hook ready');
  return true;
 }

 var tries = 0;
 (function wait() {
  if (boot()) return;
  if (++tries > 1200) return;
  setTimeout(wait, 50);
 })();
})();

/*! Matrix loader — أفلام ومسلسلات عربية (أكوام · عرب سيد · إيجي بست · وي سيما).
 * A sixth small file, same pattern; it opens from the ipTV section by pressing
 * DOWN on «قنوات» in its sidebar, or by the Matrix chip in its top bar.
 */
(function () {
 if (window.__tvMatrixLoading) return;
 window.__tvMatrixLoading = true;

 var script = document.createElement('script');
 script.src = 'https://shachmaoui.github.io/clients-data/lampa/matrix.js?t=' + Date.now();
 script.async = true;
 script.onload = function () { window.__tvMatrixLoading = false; };
 script.onerror = function () { window.__tvMatrixLoading = false; };
 (document.head || document.documentElement).appendChild(script);
})();
