(function () {
  'use strict';

  // Remove the old attribution history without reading it. Storage can be disabled.
  try { window.localStorage.removeItem('gc_attribution_v1'); } catch (_) {}

  document.addEventListener('click', function (event) {
    if (typeof window.gtag !== 'function') return;
    var link = event.target;
    while (link && link.tagName !== 'A') link = link.parentElement;
    if (!link || !link.href) return;

    var url;
    try { url = new URL(link.href, window.location.href); } catch (_) { return; }
    if (url.username || url.password) return;

    // Match destinations, never strings inside search parameters or fragments.
    var name, label;
    if (url.origin === 'https://buy.stripe.com' && url.pathname.length > 1) {
      name = 'checkout_click';
      label = 'GenCatalog annual checkout';
    } else if (url.origin === 'https://gencatalog.app' && url.pathname === '/get') {
      name = 'download_click';
      label = 'GenCatalog download';
    } else if (url.origin === 'https://chromewebstore.google.com' &&
               url.pathname === '/detail/dcmghhapbfbldjoilamnnalkagejndfb') {
      name = 'chrome_extension_click';
      label = 'GenCatalog Chrome extension';
    } else {
      return;
    }

    // Keep the existing events. Never rewrite a link or include visitor input.
    window.gtag('event', name, {
      event_category: 'conversion',
      event_label: label,
      page_location: window.location.pathname === '/' ? 'https://gencatalog.app/' : '',
      page_referrer: '',
      transport_type: 'beacon'
    });
  });
})();
