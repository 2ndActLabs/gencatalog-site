#!/usr/bin/env node

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const annualCheckout = 'https://buy.stripe.com/eVq8wI5gl8GY1Ygc1H5sA00';
const legacyCheckoutId = '3b893527-ed40-40b5-8f6f-9451c01f30f1';
const stagingCheckoutId = '3ea693d3-5e94-46a2-a457-120f0e1c1e44';
const copyrightNotice = '© 2026 Second Act Labs. All rights reserved.';

const customerFiles = fs.readdirSync(root)
  .filter((file) => file.endsWith('.html') || file === 'llms.txt' || file === 'llms-full.txt')
  .sort();

const offerFiles = [
  'ai-generation-backup.html',
  'arcana.html',
  'comfyui-workflow-viewer.html',
  'digen.html',
  'grok.html',
  'higgsfield.html',
  'index.html',
  'local-ai-media-import.html',
  'midjourney.html',
  'rescue-your-ai-library.html',
  'search-grok-favorites.html'
];

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function jsonLdBlocks(relativePath) {
  const source = read(relativePath);
  return Array.from(source.matchAll(/<script\s+type=["']application\/ld\+json["']\s*>([\s\S]*?)<\/script>/gi), (match) => {
    try {
      return JSON.parse(match[1]);
    } catch (error) {
      throw new Error(`${relativePath} contains invalid JSON-LD: ${error.message}`);
    }
  });
}

function walk(value, visit) {
  if (!value || typeof value !== 'object') return;
  visit(value);
  if (Array.isArray(value)) {
    for (const entry of value) walk(entry, visit);
    return;
  }
  for (const entry of Object.values(value)) walk(entry, visit);
}

function checkCheckoutLinks() {
  const sandboxStripe = /\b(?:buy\.stripe\.com\/test_|checkout\.stripe\.com\/(?:c\/pay|pay)\/cs_test_)/i;
  const publicScripts = fs.readdirSync(root).filter(file => file.endsWith('.js'));
  for (const file of [...customerFiles, '_redirects', ...publicScripts]) {
    const source = read(file);
    assert.ok(!source.includes('lemonsqueezy.com/checkout/'), file + ' contains a retired checkout');
    assert.ok(!sandboxStripe.test(source), `${file} contains a Stripe sandbox checkout`);
    assert.ok(!source.includes(stagingCheckoutId), `${file} contains the Lemon staging checkout`);
  }

  const anchors = [...read('index.html').matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
  const buttons = anchors.filter(([, , body]) => /\bsubscribe\b/i.test(body.replace(/<[^>]*>/g, ' ')));
  assert.ok(buttons.length, 'homepage Subscribe button is missing');
  for (const [, attributes] of buttons) {
    const href = attributes.match(/\shref\s*=\s*(["'])(.*?)\1/i)?.[2];
    assert.equal(href, annualCheckout, 'homepage Subscribe button has the wrong checkout URL');
  }
  const subscribeLines = read('llms.txt').split(/\r?\n/).filter(line => /^- Subscribe:/i.test(line));
  assert.ok(subscribeLines.length, 'llms.txt Subscribe link is missing');
  for (const line of subscribeLines) {
    assert.equal(line.match(/\[[^\]]+\]\(([^)]+)\)/)?.[1], annualCheckout, 'llms.txt has the wrong checkout URL');
  }

  for (const file of offerFiles) {
    const offers = [];
    for (const block of jsonLdBlocks(file)) {
      walk(block, (value) => {
        if (value['@type'] === 'Offer' && value.price !== undefined) offers.push(value);
      });
    }
    assert.ok(offers.length > 0, `${file} has no priced Offer`);
    for (const offer of offers) {
      assert.equal(String(offer.price), '99.00', `${file} has the wrong annual price`);
      assert.equal(offer.priceCurrency, 'USD', `${file} has the wrong currency`);
      assert.equal(offer.url, annualCheckout, `${file} has the wrong checkout URL`);
      assert.equal(offer.priceSpecification?.['@type'], 'UnitPriceSpecification');
      assert.equal(String(offer.priceSpecification?.price), '99.00');
      assert.equal(offer.priceSpecification?.priceCurrency, 'USD');
      assert.equal(offer.priceSpecification?.billingDuration, 'P1Y');
    }
  }
}

assert.match(annualCheckout, /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/, 'Verify the production Stripe Payment Link before release');
assert.ok(read('support.html').includes('id="billing"'), 'Missing billing section');
for (const page of ['index.html', 'faq.html', 'terms.html', 'refund.html']) {
  assert.ok(read(page).includes('href="/support#billing"'), page + ' must direct existing buyers to billing help');
}
for (const destination of ['https://app.link.com/', 'https://secondactlabs.lemonsqueezy.com/billing', 'mailto:support@gencatalog.app']) {
  assert.ok(read('support.html').includes('href="' + destination + '"'), 'Missing billing help destination ' + destination);
}
checkCheckoutLinks();
if (process.argv.includes('--checkout-only')) {
  console.log(`Checkout checks passed for the homepage Subscribe button, llms.txt and ${offerFiles.length} annual offer pages.`);
  process.exit(0);
}

const allCustomerCopy = customerFiles.map((file) => `${file}\n${read(file)}`).join('\n');
const nonHomeCustomerCopy = customerFiles
  .filter((file) => file !== 'index.html')
  .map((file) => `${file}\n${read(file)}`)
  .join('\n');
const staleClaims = [
  /macOS\s+(?:10\.15|11)\b|\bCatalina\b/i,
  /GenCatalog pauses until you subscribe|subscribe to reopen GenCatalog/i,
  /\$79\b/i,
  /79\.00/,
  new RegExp(legacyCheckoutId, 'i'),
  /includes all 5\.x updates/i,
  /one[- ]time purchase/i,
  /buy it once/i,
  /no recurring fees/i,
  /updates to the current major version/i,
  /\b(?:paid|already-paid) library\b/i,
  /lifetime updates/i,
  /payment processor/i,
  /first successful payment and activation/i,
  /(?:three device|3) activations/i,
  /subscription-funded (?:functionality|integrations|capabilities)/i,
  /GTech|Agronomy/i
];

for (const pattern of staleClaims) {
  assert.equal(pattern.test(allCustomerCopy), false, `stale commercial claim remains: ${pattern}`);
}
assert.equal(
  /Your library is always yours/i.test(nonHomeCustomerCopy),
  false,
  'the concise homepage ownership promise must not replace precise lifecycle copy elsewhere'
);

const footerFiles = fs.readdirSync(root)
  .filter((file) => file.endsWith('.html') && /<footer\b/i.test(read(file)))
  .sort();
assert.ok(footerFiles.length > 0, 'no website footers were found');
for (const file of footerFiles) {
  const source = read(file);
  const footer = source.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0] || '';
  assert.ok(footer.includes(copyrightNotice), `${file} footer is missing the canonical copyright notice`);
  assert.equal(
    source.split(copyrightNotice).length - 1,
    1,
    `${file} must contain the canonical copyright notice exactly once`
  );
}

const home = read('index.html');
const faq = read('faq.html');
const support = read('support.html');
const terms = read('terms.html');
const refund = read('refund.html');
const privacy = read('privacy.html');
const getPage = read('get.html');

assert.ok(home.includes('Your library is always yours.'));
assert.ok(home.includes('Everything you’ve already captured stays on your computer and remains fully usable forever.'));
assert.ok(home.includes('GenCatalog continues to receive updates whether or not you renew.'));
assert.ok(home.includes('Ongoing app updates, platform compatibility, and new features'));
assert.ok(home.includes('Cancel anytime. Keep adding work until your paid term ends. Your saved work and app updates stay available.'));
assert.ok(home.includes('One individual • Up to 3 personally controlled devices'));
assert.ok(!home.includes('first successful payment'));
assert.ok(!home.includes('current paid period'));
assert.ok(!home.includes('subscription lapse'));
// Check the answers customers read separately from those search engines see.
const macRequirement = /macOS 12 (?:\(Monterey\) )?or later/;
const trialLimit = /7 days or 250 (?:saves|saved generations), whichever comes first/i;
function faqAnswer(file, question) {
  const data = jsonLdBlocks(file).find(block => block['@type'] === 'FAQPage');
  const answer = data?.mainEntity.find(item => item.name === question)?.acceptedAnswer?.text;
  assert.ok(answer, file + ' needs an answer for ' + question);
  return answer;
}
function visibleCopy(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '');
}
const guide = 'blog-organize-grok-imagine.html';
const references = [read('llms.txt'), read('llms-full.txt')];
for (const text of [
  faqAnswer('faq.html', 'What operating systems are supported?'),
  faqAnswer('index.html', 'Does GenCatalog work on both Mac and Windows?'),
  faqAnswer(guide, 'Does GenCatalog work on Windows?'),
  ...[faq, support, refund, read(guide)].map(visibleCopy), ...references
]) assert.match(text, macRequirement);
for (const text of [
  faqAnswer('faq.html', 'How does the free trial work?'),
  visibleCopy(faq), visibleCopy(support), ...references
]) {
  assert.match(text, trialLimit);
  assert.match(text, /saved work for free/i);
  assert.match(text, /additions from watched folders pause until/i);
  assert.match(text, /without saving anything|never saved anything/i);
}
assert.match(visibleCopy(home), trialLimit);
assert.match(visibleCopy(getPage), trialLimit);
assert.ok(faq.includes('After your first successful payment'));
assert.ok(faq.includes('one individual and can be used on up to three devices they personally control'));
assert.ok(faq.includes('Merchant of Record'));
assert.ok(faq.includes('rights included with their original purchase'));
assert.ok(support.includes('Subscription states'));
assert.ok(support.includes('Keep your existing license key'));
assert.ok(support.includes('one individual and can be used on up to three devices they personally control'));
assert.ok(terms.includes('paid-through date'));
assert.ok(terms.includes('one individual for personal or commercial work on up to three devices they personally control'));
assert.ok(terms.includes('After the first successful payment'));
assert.ok(terms.includes('Merchant of Record'));
assert.ok(terms.includes('rights included with their original purchase'));
assert.ok(refund.includes('What a Refund Changes'));
assert.ok(refund.includes('After the first successful payment'));
assert.ok(refund.includes('Merchant of Record'));
assert.ok(privacy.includes('license.gencatalog.app'));
for (const page of [home, faq, terms, refund, privacy]) {
  assert.ok(page.includes('Stripe is the Merchant of Record'));
  assert.ok(!page.includes('Link appears as the Merchant of Record'));
}
assert.ok(privacy.includes('Lemon Squeezy still bills you'));

const getVersion = getPage.match(/var VERSION = '([^']+)'/)?.[1];
const schemaVersion = home.match(/"softwareVersion":\s*"([^"]+)"/)?.[1];
assert.ok(getVersion, 'get.html version is missing');
assert.equal(schemaVersion, getVersion, 'homepage schema and download page versions differ');
assert.ok(getPage.includes(`GenCatalog ${getVersion}`), 'download page visible version differs');

let jsonLdCount = 0;
for (const file of customerFiles.filter((name) => name.endsWith('.html'))) {
  jsonLdCount += jsonLdBlocks(file).length;
}

const analytics = read('analytics.js');
assert.ok(analytics.includes("CHECKOUT_HOST = 'secondactlabs.lemonsqueezy.com'"));
assert.ok(analytics.includes("'checkout[custom][' + key + ']'"));
assert.ok(analytics.includes("return 'checkout_click'"));

console.log(`Subscription website draft checks passed: ${customerFiles.length} customer files, ${jsonLdCount} JSON-LD blocks, ${footerFiles.length} canonical footers, annual checkout ${annualCheckout}.`);
