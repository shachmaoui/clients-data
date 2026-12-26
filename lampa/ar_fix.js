/*!
 * Lampa Arabic fix (ES5): no on-screen diagnostics box, real Arabic font everywhere.
 * The subtitle plugin still builds its top-left box in memory; this keeps it off
 * the screen and removes it whenever it appears.
 */
(function () {
    'use strict';
    var STYLE_ID = 'ar-fix-style';
    function removeDiag() {
        try {
            var el = document.getElementById('arabic-subs-diag');
            if (el && el.parentNode) el.parentNode.removeChild(el);
        } catch (e) { }
    }
    function css() {
        try {
            if (document.getElementById(STYLE_ID)) return;
            var s = document.createElement('style');
            s.id = STYLE_ID;
            s.type = 'text/css';
            var rules = '#arabic-subs-diag{display:none !important;visibility:hidden !important;}'
                + 'html,body,body *{font-family:"LampaArabicSubs","Segoe UI","SegoeUI",Roboto,Arial,sans-serif !important;}';
            s.appendChild(document.createTextNode(rules));
            (document.head || document.getElementsByTagName('head')[0]).appendChild(s);
        } catch (e) { }
    }
    css();
    removeDiag();
    setInterval(removeDiag, 1500);
    if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
        try { Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') { css(); removeDiag(); } }); } catch (e) { }
    }
})();
