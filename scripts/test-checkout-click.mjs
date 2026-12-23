import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../analytics.js', import.meta.url), 'utf8');
const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const annual = home.match(/href="(https:\/\/buy\.stripe\.com\/[^"]+)"/)[1];
const extension = 'https://chromewebstore.google.com/detail/dcmghhapbfbldjoilamnnalkagejndfb';
const query = '?prefilled_email=fixture%40example.com&client_reference_id=private_reference#private_fragment';
assert.doesNotMatch(source, /getItem|setItem|sessionStorage|sendBeacon|fetch\(|XMLHttpRequest|document\.cookie/);

function click(href, { page = '/', blocked = false, analytics = true } = {}) {
  const link = { tagName: 'A', href, textContent: 'private_label' };
  const events = [], removed = [], listeners = {};
  const document = {
    referrer: 'https://private.example/ref?email=private',
    addEventListener(name, fn) { listeners[name] = fn; }
  };
  const window = {
    location: new URL('https://gencatalog.app' + page + '?source=private_source&utm_campaign=private_campaign#private'),
    get localStorage() {
      if (blocked) throw new Error('Storage disabled');
      return { removeItem: key => removed.push(key) };
    },
    gtag: analytics ? (...args) => events.push(args) : undefined
  };
  runInNewContext(source, { document, window, URL, URLSearchParams });
  listeners.click({ target: { parentElement: link } });
  assert.equal(link.href, href, 'links must never be decorated or rewritten');
  assert.deepEqual(removed, blocked ? [] : ['gc_attribution_v1']);
  return JSON.parse(JSON.stringify(events));
}

for (const [name, label, href] of [
  ['checkout_click', 'GenCatalog annual checkout', annual],
  ['checkout_click', 'GenCatalog annual checkout', annual + query + '/get'],
  ['checkout_click', 'GenCatalog annual checkout', 'https://buy.stripe.com/fixture'],
  ['download_click', 'GenCatalog download', 'https://gencatalog.app/get' + query],
  ['chrome_extension_click', 'GenCatalog Chrome extension', extension + query]
]) {
  for (const page of ['/', '/private_path']) {
    assert.deepEqual(click(href, { page, blocked: page !== '/' }), [
      ['event', name, {
        event_category: 'conversion', event_label: label,
        page_location: page === '/' ? 'https://gencatalog.app/' : '', page_referrer: '', transport_type: 'beacon'
      }]
    ]);
  }
}
assert.deepEqual(click(annual, { analytics: false }), []);
for (const href of [
  'https://docs.stripe.com/payments', 'https://buy.stripe.com.example.com/fixture',
  'https://buy.stripe.com/', 'http://buy.stripe.com/fixture', 'https://buy.stripe.com:8443/other',
  'https://user:pass@buy.stripe.com/fixture', 'https://secondactlabs.lemonsqueezy.com/checkout/buy/fixture',
  'https://example.org/get', 'https://example.org/?next=https://gencatalog.app/get',
  'https://gencatalog.app/get-started', 'https://chromewebstore.google.com/detail/unrelated'
]) assert.deepEqual(click(href), []);
console.log('Checkout and conversion clicks passed without link changes or private fields');
