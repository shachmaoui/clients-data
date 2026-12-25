/* AR probe 3 - proves whether this build executes an extension's code.
 * Three independent signals, no player hooks, no network, no font:
 *   1. a Lampa toast  "AR 1"
 *   2. a green box    "AR 2"  drawn by hand
 *   3. the same toast again after 4 s: "AR 3"
 */
(function () {
    'use strict';

    function toast(text) {
        try {
            if (window.Lampa && window.Lampa.Noty) {
                window.Lampa.Noty.show(text, { time: 20000 });
                return true;
            }
        } catch (e) {}
        return false;
    }

    function box(text) {
        try {
            if (!document.body) return false;
            var old = document.getElementById('ar-probe-3');
            if (old && old.parentNode) old.parentNode.removeChild(old);
            var el = document.createElement('div');
            el.id = 'ar-probe-3';
            el.textContent = text;
            el.style.cssText = 'position:fixed;left:24px;top:24px;z-index:2147483647;'
                + 'background:#0a7d00;color:#ffffff;font:32px/1.25 monospace;'
                + 'padding:20px 28px;border-radius:12px;';
            document.body.appendChild(el);
            return true;
        } catch (e) {
            return false;
        }
    }

    var hasLampa = !!window.Lampa;
    var t1 = toast('AR 1' + (hasLampa ? '' : ' no Lampa'));
    var b1 = box('AR 2');

    var ticks = 0;
    var timer = setInterval(function () {
        ticks++;
        if (!document.getElementById('ar-probe-3')) box('AR 2');
        if (ticks === 4) toast('AR 3');
        if (ticks > 30) clearInterval(timer);
    }, 1000);

    try { console.log('[AR] probe3 toast=' + t1 + ' box=' + b1 + ' Lampa=' + hasLampa); } catch (e) {}
})();
