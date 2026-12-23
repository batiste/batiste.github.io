// Google Analytics 4 for every page of the site; runs on the live site only.
// page_location leaves out the URL hash: the real estate calculator keeps the
// visitor's inputs (price, income...) there.
if (location.hostname === 'batiste.github.io') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', 'G-FXJ69Z763R', {
        page_location: location.origin + location.pathname + location.search,
        allow_google_signals: false
    });
    (function() {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=G-FXJ69Z763R';
        document.head.appendChild(s);
    })();
}
