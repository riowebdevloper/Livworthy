import assert from 'assert';
import fs from 'fs';
import path from 'path';
import middleware, {
  config,
  decideLocaleRedirect,
  firstSupportedLanguage,
  COUNTRY_TO_LOCALE,
  REDIRECTABLE_LOCALES,
} from '../../middleware';

console.log('🧪 Running Geo-Language Middleware Test Suite...');

const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const GOOGLEBOT_UA =
  'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';

const decide = (over: Partial<Parameters<typeof decideLocaleRedirect>[0]> = {}) =>
  decideLocaleRedirect({ pathname: '/', userAgent: BROWSER_UA, ...over });

// 1. Matcher runs on the homepage only.
assert.strictEqual(config.matcher, '/', 'matcher must be exactly "/"');
console.log('✅ PASS: matcher is homepage-only.');

// 2. Deep pages are never redirected, even with a mapped geo country.
for (const p of ['/guides/nyc-100k', '/de', '/salary-after-tax', '/blog/x']) {
  assert.deepStrictEqual(
    decide({ pathname: p, country: 'DE' }),
    { action: 'pass', reason: 'not-homepage' },
    `deep path ${p} must pass`,
  );
}
console.log('✅ PASS: deep pages never redirect.');

// 3. Bots are never redirected, whatever the geo / language signals.
for (const ua of [
  GOOGLEBOT_UA,
  'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
  'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
  'Twitterbot/1.0',
  'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)',
  'GPTBot/1.2',
]) {
  assert.strictEqual(
    decide({ userAgent: ua, country: 'TR', acceptLanguage: 'tr' }).action,
    'pass',
    `bot UA must pass: ${ua}`,
  );
}
assert.strictEqual(decide({ userAgent: '', country: 'DE' }).action, 'pass', 'empty UA passes');
console.log('✅ PASS: bots/crawlers never redirect.');

// 4. An existing lw-locale cookie (user choice) is always respected.
assert.strictEqual(
  decide({ country: 'DE', cookieHeader: 'lw-locale=en' }).action,
  'pass',
  'lw-locale=en cookie must block redirect',
);
assert.strictEqual(
  decide({ country: 'TR', cookieHeader: 'session=abc; lw-locale=tr; other=1' }).action,
  'pass',
  'lw-locale cookie among others must block redirect',
);
assert.strictEqual(
  decide({ country: 'DE', cookieHeader: 'lw-locale=' }).action,
  'redirect',
  'empty lw-locale cookie does not count as a choice',
);
console.log('✅ PASS: lw-locale cookie respected.');

// 5. Geo mapping — user-named countries.
const geoCases: Array<[string, string]> = [
  ['IN', 'hi'], ['CN', 'zh'], ['TR', 'tr'], ['NL', 'nl'], ['JP', 'ja'],
  ['PK', 'ur'], ['DE', 'de'], ['AT', 'de'], ['CH', 'de'], ['FR', 'fr'],
  ['BE', 'fr'], ['ES', 'es'], ['MX', 'es'], ['AR', 'es'], ['BR', 'pt'],
  ['PT', 'pt'], ['SA', 'ar'], ['AE', 'ar'], ['QA', 'ar'], ['KW', 'ar'],
  ['EG', 'ar'], ['MA', 'ar'], ['DZ', 'ar'], ['IQ', 'ar'], ['KR', 'ko'],
  ['FI', 'fi'], ['IT', 'it'], ['PL', 'pl'], ['ID', 'id'], ['VN', 'vi'],
  ['BD', 'bn'], ['MY', 'ms'], ['TH', 'th'], ['PH', 'tl'], ['RU', 'ru'],
];
for (const [country, locale] of geoCases) {
  assert.deepStrictEqual(
    decide({ country }),
    { action: 'redirect', locale, reason: 'geo' },
    `${country} must redirect to /${locale}`,
  );
}
assert.strictEqual(decide({ country: 'de' }).action, 'redirect', 'lowercase country works');
console.log(`✅ PASS: geo map (${geoCases.length} country cases).`);

// 6. English-speaking and unmapped/unknown countries: no redirect.
for (const country of ['US', 'GB', 'CA', 'AU', 'NZ', 'IE', 'SG']) {
  assert.strictEqual(decide({ country }).action, 'pass', `${country} must not redirect`);
}
for (const country of ['SE', 'NO', 'DK', 'GR', 'CZ', 'XX']) {
  assert.strictEqual(decide({ country }).action, 'pass', `unmapped ${country} must not redirect`);
}
// Geo wins over Accept-Language: a US visitor preferring Spanish stays on root.
assert.strictEqual(
  decide({ country: 'US', acceptLanguage: 'es-ES,es;q=0.9' }).action,
  'pass',
  'English geo country overrides Accept-Language',
);
console.log('✅ PASS: English/unknown countries stay on root.');

// 7. Accept-Language fallback only when there is no geo country.
assert.deepStrictEqual(
  decide({ acceptLanguage: 'tr-TR,tr;q=0.9,en;q=0.8' }),
  { action: 'redirect', locale: 'tr', reason: 'accept-language' },
);
assert.deepStrictEqual(
  decide({ acceptLanguage: 'en-US,en;q=0.9,de;q=0.8' }),
  { action: 'pass', reason: 'no-signal' },
  'English-first Accept-Language stays on root',
);
assert.strictEqual(
  firstSupportedLanguage('sv-SE,sv;q=0.9,de;q=0.5'),
  'de',
  'first *supported* language is used',
);
assert.strictEqual(firstSupportedLanguage('de;q=0,fr;q=0.5'), 'fr', 'q=0 is skipped');
assert.strictEqual(firstSupportedLanguage('fil-PH'), 'tl', 'fil alias maps to tl');
assert.strictEqual(firstSupportedLanguage(null), null);
assert.strictEqual(decide({}).action, 'pass', 'no signals at all: no redirect');
console.log('✅ PASS: Accept-Language fallback.');

// 8. Every redirect target is a generated homepage that exists in dist/.
for (const locale of REDIRECTABLE_LOCALES) {
  assert.ok(
    fs.existsSync(path.resolve('dist', locale, 'index.html')),
    `dist/${locale}/index.html must exist for redirect target /${locale}`,
  );
}
for (const locale of Object.values(COUNTRY_TO_LOCALE)) {
  assert.ok(
    (REDIRECTABLE_LOCALES as readonly string[]).includes(locale),
    `country map target ${locale} must be redirectable`,
  );
}
console.log('✅ PASS: all redirect targets exist as generated homepages.');

// 9. Full middleware Response: 302, Location, Vary, cookie set once.
const req = (headers: Record<string, string>, url = 'https://www.livworthy.com/') =>
  new Request(url, { headers: { 'user-agent': BROWSER_UA, ...headers } });

const trRes = middleware(req({ 'x-vercel-ip-country': 'TR' }));
assert.ok(trRes, 'TR request must produce a response');
assert.strictEqual(trRes.status, 302, 'redirect must be 302, never 301');
assert.strictEqual(trRes.headers.get('location'), '/tr');
assert.strictEqual(trRes.headers.get('vary'), 'Accept-Language, Cookie');
assert.match(trRes.headers.get('cache-control') ?? '', /private/);
assert.match(trRes.headers.get('set-cookie') ?? '', /^lw-locale=tr; Path=\/;/);

const deRes = middleware(
  req({ 'x-vercel-ip-country': 'DE' }, 'https://www.livworthy.com/?utm_source=x'),
);
assert.strictEqual(deRes?.headers.get('location'), '/de?utm_source=x', 'query preserved');

assert.strictEqual(middleware(req({ 'x-vercel-ip-country': 'US' })), undefined, 'US passes through');
assert.strictEqual(
  middleware(req({ 'x-vercel-ip-country': 'DE', cookie: 'lw-locale=de' })),
  undefined,
  'second visit with cookie passes through (redirect happens once)',
);
assert.strictEqual(
  middleware(new Request('https://www.livworthy.com/', {
    headers: { 'user-agent': GOOGLEBOT_UA, 'x-vercel-ip-country': 'DE' },
  })),
  undefined,
  'Googlebot passes through to canonical homepage',
);
assert.strictEqual(
  middleware(req({ 'x-vercel-ip-country': 'DE' }, 'https://www.livworthy.com/guides/nyc-100k')),
  undefined,
  'deep path passes through even if middleware were invoked',
);
console.log('✅ PASS: middleware Response shape (302 + Vary + cookie + pass-through).');

console.log('🎉 Geo-Language Middleware: all tests passed.');
