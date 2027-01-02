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
