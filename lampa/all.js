/*! Lampa bundle loader.
 *  Keep this URL in Lampa. It always pulls the current build with a cache-busting
 *  query, so the app updates on its own without re-adding the line.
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
