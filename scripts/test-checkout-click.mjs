import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../analytics.js', import.meta.url), 'utf8');
const location = new URL('https://gencatalog.app/?source=private_source&utm_campaign=private_campaign');
const stripe = 'https://buy.stripe.com/test_fixture?prefilled_email=fixture%40example.com&client_reference_id=private_reference#private_fragment';

function click(href) {
  const link = { tagName: 'A', href, textContent: 'private_label' };
  const events = [];
  const listeners = {};
  const document = {
    referrer: '',
    readyState: 'complete',
    addEventListener(name, fn) { listeners[name] = fn; },
    querySelectorAll() { return href.includes('lemonsqueezy.com/checkout') ? [link] : []; }
  };
  const window = { location, gtag: (...args) => events.push(args) };
  runInNewContext(source, { document, window, URL, URLSearchParams });
  listeners.click({ target: { parentElement: link } });
  return { href: link.href, events };
}

for (const url of [stripe, stripe + '/get', 'https://buy.stripe.com/fixture']) {
  const result = click(url);
  assert.equal(result.href, url);
  assert.deepEqual(JSON.parse(JSON.stringify(result.events)), [
    ['event', 'checkout_click', {
      event_category: 'conversion', event_label: 'GenCatalog annual checkout',
      page_location: 'https://gencatalog.app/', page_referrer: '', transport_type: 'beacon'
    }]
  ]);
}
for (const url of ['https://docs.stripe.com/payments', 'https://buy.stripe.com.example.com/fixture', 'https://buy.stripe.com/', 'http://buy.stripe.com/fixture']) {
  assert.equal(click(url).events.length, 0);
}
const lemon = click('https://secondactlabs.lemonsqueezy.com/checkout/buy/fixture');
assert.equal(new URL(lemon.href).searchParams.get('checkout[custom][source]'), 'private_source');
assert.equal(lemon.events[0][1], 'checkout_click');
assert.equal(click('https://gencatalog.app/get').events[0][1], 'download_click');
console.log('Checkout click tests passed');
