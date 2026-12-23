import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const html = read('get.html');
assert.match(html, /<meta name="robots" content="noindex">/);
assert.match(html, /<meta name="referrer" content="no-referrer">/);
assert.doesNotMatch(html, /<script[^>]+src=|googletagmanager|google-analytics|gtag\(|utm_|link_url|page_location/);
assert.doesNotMatch(read('r.html'), /<a[^>]*href="\/get"[^>]*data-campaign-link/);
assert.match(read('r.html'), /<a[^>]*href="\/get" referrerpolicy="origin">/);
const code = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
assert.doesNotMatch(code, /getItem|setItem|sessionStorage|sendBeacon|fetch\(|XMLHttpRequest|document\.cookie/);
const version = name => html.match(new RegExp("var " + name + " = '([0-9.]+)'"))[1];
const mac = '/GenCatalog-' + version('MAC_VERSION') + '-universal.dmg';
const win = '/GenCatalog-' + version('VERSION') + '-Setup.exe';

function run({ ua = 'Windows', platform = 'Win32', touch = 0, search = '', referrer = '', blocked = false } = {}) {
  // Run the actual page script with no analytics helper or real requests.
  const nodes = new Map();
  function node(id) {
    if (!nodes.has(id)) nodes.set(id, {
      hidden: true, classList: { add() {} }, querySelector: selector => node(id + ' ' + selector)
    });
    return nodes.get(id);
  }
  const document = {
    referrer, documentElement: { dataset: {} }, body: node('body'),
    getElementById: node, querySelector: node,
    querySelectorAll(selector) {
      assert.equal(selector, '.handoff-steps li > div');
      return [1, 2, 3].map(node);
    }
  };
  const location = new URL('https://gencatalog.app/get' + search);
  const removed = [];
  const window = {
    location, setTimeout(fn) { fn(); },
    get localStorage() {
      if (blocked) throw new Error('Storage disabled');
      return { removeItem: key => removed.push(key) };
    }
  };
  runInNewContext(code, { window, document, navigator: { userAgent: ua, platform, maxTouchPoints: touch }, location, URL, URLSearchParams });
  assert.deepEqual(removed, blocked ? [] : ['gc_attribution_v1']);
  return { primary: node('primary').href, secondary: node('secondary').href, frame: node('download-frame').src };
}

function check(options, source, channel = 'website', surface = 'website') {
  const { primary, secondary, frame } = run(options);
  const paths = options.platform === 'MacIntel' ? [mac, win] : [win, mac];
  for (const [index, href] of [primary, secondary].entries()) {
    const params = new URLSearchParams({ source, channel, surface });
    assert.equal(href, 'https://downloads.gencatalog.app' + paths[index] + '?' + params);
  }
  const manual = new URLSearchParams(options.search).get('manual') === '1';
  assert.equal(frame, manual ? undefined : primary);
}

check({}, 'direct');
check({ search: '?source=extension-onboarding&channel=chrome_extension&surface=popup' },
  'extension_onboarding', 'chrome_extension', 'extension_popup');
for (const source of ['extension_onboarding', 'extension_verify', 'extension_popup']) {
  check({ search: '?source=' + source + '&channel=private&surface=private&utm_term=private#private' },
    source, 'chrome_extension', 'extension_popup');
}
for (const source of ['private@example.invalid', 'constructor', '__proto__', 'https://private.invalid/', 'extension_onboarding&source=direct', 'google_organic']) {
  check({ search: '?source=' + source + '&email=private&utm_campaign=private' }, 'unknown');
}
check({ ua: 'Macintosh', platform: 'MacIntel', blocked: true }, 'direct');
check({ ua: 'Macintosh', platform: 'MacIntel', search: '?manual=1&utm_content=private', referrer: 'https://www.google.com/search?q=private' }, 'google_organic', 'organic_search');
check({ search: '?manual=1&surface=private', referrer: 'https://gencatalog.app/faq?email=private' }, 'website');
check({ referrer: 'https://chatgpt.com/c/private' }, 'chatgpt_referral', 'ai_referral');
check({ referrer: 'https://www.reddit.com/r/private' }, 'reddit_referral', 'referral');
for (const referrer of ['https://constructor/', 'https://google.com.example.org/', 'https://private.invalid/path?email=private']) {
  check({ referrer }, 'other_referral', 'referral');
}
for (const referrer of ['bad URL', 'file:///private', 'https://user:password@google.com/']) check({ referrer }, 'unknown');
for (const [ua, platform, touch] of [['iPhone', 'iPhone', 5], ['iPad', 'iPad', 5], ['Macintosh', 'MacIntel', 5]]) {
  for (const search of ['', '?manual=1&source=private']) {
    const result = run({ ua, platform, touch, search, blocked: true });
    assert.equal(result.primary, 'https://apps.apple.com/us/app/gencatalog/id6823370423');
    assert.equal(result.secondary, '/mobile');
    assert.equal(result.frame, undefined);
  }
}
const android = run({ ua: 'Android', platform: 'Linux', touch: 5 });
assert.equal(android.primary, 'https://gencatalog.app');
assert.equal(android.frame, undefined);
console.log('Download privacy, installer labels, manual mode and mobile handoff passed');
