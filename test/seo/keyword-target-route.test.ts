import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { MULTILINGUAL_KEYWORD_DATABASE } from '../../src/lib/seo/multilingual-keywords';
import { PRIORITY_KEYWORD_CLUSTERS } from '../../src/lib/rank-tracker';

console.log('🧪 Running Keyword Target Route Alignment Test Suite...');

const distDir = path.resolve('dist');

// Indexability ground truth: the shipped sitemaps. A URL is indexable only if
// it is listed in a sitemap-*.xml AND its rendered page does not declare
// noindex. Keyword targets must ALWAYS be indexable — a tracked keyword whose
// target page is excluded from search can never rank, so this test fails on
// any noindex / non-sitemap target (Gap 1: 23 of 73 targets once pointed at
// noindex pages and this suite encoded that state instead of flagging it).
function normalizeUrl(u: string): string {
  return u.replace(/\/$/, '');
}

function loadIndexableUrls(): Set<string> {
  const urls = new Set<string>();
  const dirs = [distDir, path.resolve('public')];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    const files = fs
      .readdirSync(dir)
      .filter((f) => /^sitemap-.+\.xml$/.test(f));
    if (files.length === 0) continue;
    for (const file of files) {
      const xml = fs.readFileSync(path.join(dir, file), 'utf-8');
      for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        urls.add(normalizeUrl(match[1].trim()));
      }
    }
    break;
  }
  return urls;
}

const indexableUrls = loadIndexableUrls();
assert.ok(
  indexableUrls.size > 0,
  'Indexable URL set must be loadable from sitemap-*.xml (dist/ or public/)'
);
console.log(`Loaded ${indexableUrls.size} indexable URLs from sitemaps.`);

function assertTargetIndexable(label: string, url: string, htmlPath: string) {
  // Invariant: target must be listed in the sitemaps
  assert.ok(
    indexableUrls.has(normalizeUrl(url)),
    `${label} targetUrl "${url}" must be indexable: it is not listed in any sitemap-*.xml`
  );
  // Invariant: target page must not declare noindex
  const html = fs.readFileSync(htmlPath, 'utf-8');
  assert.ok(
    !html.includes('content="noindex'),
    `${label} target page ${htmlPath} must be indexable (must not be marked noindex)`
  );
  return html;
}

// Test all target URLs in MULTILINGUAL_KEYWORD_DATABASE
console.log(`Checking ${MULTILINGUAL_KEYWORD_DATABASE.length} keywords in MULTILINGUAL_KEYWORD_DATABASE...`);

for (const item of MULTILINGUAL_KEYWORD_DATABASE) {
  const url = item.targetUrl;
  assert.ok(url, `Keyword [${item.id}] must have targetUrl`);

  // Invariant 1: No ?tab= query parameter targets
  assert.ok(
    !url.includes('?tab='),
    `Keyword [${item.id}] targetUrl "${url}" must not use non-indexable query parameter ?tab=`
  );

  // Invariant 2: Target route exists on disk in dist/
  const parsed = new URL(url);
  const subpath = parsed.pathname.replace(/^\//, '').replace(/\/$/, '');
  const htmlPath = subpath === '' ? path.join(distDir, 'index.html') : path.join(distDir, subpath, 'index.html');

  if (fs.existsSync(distDir)) {
    assert.ok(
      fs.existsSync(htmlPath),
      `Keyword [${item.id}] targetUrl path "${parsed.pathname}" must exist in dist/ (${path.relative(distDir, htmlPath)})`
    );

    // Invariant 3: Target must be indexable (sitemap-listed, not noindex)
    const html = assertTargetIndexable(`Keyword [${item.id}]`, url, htmlPath);

    // Invariant 4: Canonical tag matches target or base canonical
    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    assert.ok(
      canonicalMatch,
      `Keyword [${item.id}] target page ${htmlPath} must have a canonical link tag`
    );
    const pageCanonical = canonicalMatch[1];
    assert.ok(
      pageCanonical === url || pageCanonical === url.replace(/\/$/, '') || (url === 'https://www.livworthy.com/' && pageCanonical === 'https://www.livworthy.com'),
      `Keyword [${item.id}] canonical (${pageCanonical}) must match targetUrl (${url})`
    );
  }
}
console.log(`✅ PASS: All ${MULTILINGUAL_KEYWORD_DATABASE.length} database keywords point to clean, indexable on-disk routes.`);

// Test all target URLs in PRIORITY_KEYWORD_CLUSTERS
console.log(`Checking ${PRIORITY_KEYWORD_CLUSTERS.length} priority rank tracking clusters...`);
for (const item of PRIORITY_KEYWORD_CLUSTERS) {
  const url = item.targetUrl;
  assert.ok(url, `Cluster keyword "${item.keyword}" must have targetUrl`);
  assert.ok(
    !url.includes('?tab='),
    `Cluster keyword "${item.keyword}" targetUrl "${url}" must not use query parameter ?tab=`
  );

  const parsed = new URL(url);
  const subpath = parsed.pathname.replace(/^\//, '').replace(/\/$/, '');
  const htmlPath = subpath === '' ? path.join(distDir, 'index.html') : path.join(distDir, subpath, 'index.html');

  if (fs.existsSync(distDir)) {
    assert.ok(
      fs.existsSync(htmlPath),
      `Cluster keyword "${item.keyword}" targetUrl "${parsed.pathname}" must exist in dist/ (${path.relative(distDir, htmlPath)})`
    );

    // Invariant: Cluster target must be indexable (sitemap-listed, not noindex)
    assertTargetIndexable(`Cluster keyword "${item.keyword}"`, url, htmlPath);
  }
}
console.log(`✅ PASS: All ${PRIORITY_KEYWORD_CLUSTERS.length} priority rank tracking clusters target clean indexable routes.`);

console.log('🎉 ALL KEYWORD TARGET ROUTE ALIGNMENT TESTS PASSED!\n');
