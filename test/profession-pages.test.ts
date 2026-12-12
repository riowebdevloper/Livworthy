import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { PROFESSIONS } from '../src/data/professions';
import { createProfessionPages } from '../scripts/profession-pages';

const BASE = 'https://www.livworthy.com';
const pages = createProfessionPages(BASE);

// Batch 1: index + 12 hubs, all indexable, unique slugs.
assert.strictEqual(PROFESSIONS.length, 12, 'batch 1 must have 12 professions');
assert.strictEqual(new Set(PROFESSIONS.map((p) => p.slug)).size, 12, 'slugs unique');
assert.strictEqual(pages.length, 13, 'index + 12 hubs');
for (const page of pages) assert.strictEqual(page.robots, 'index, follow');

for (const p of PROFESSIONS) {
  // Wage discipline: BLS source, vintage, percentile ordering.
  assert.ok(p.wageSourceUrl.includes('bls.gov'), `${p.slug}: wage source must be BLS`);
  assert.ok(p.wageVintage.length > 0, `${p.slug}: vintage labelled`);
  assert.ok(p.p25Annual < p.medianAnnual && p.medianAnnual < p.p75Annual, `${p.slug}: percentile order`);
  assert.ok(p.intro.length >= 2 && p.notes.length >= 1, `${p.slug}: bespoke editorial present`);
  for (const r of p.related) {
    assert.ok(PROFESSIONS.some((x) => x.slug === r), `${p.slug}: related ${r} exists`);
  }
  const page = pages.find((x) => x.relativePath === `professions/${p.slug}/index.html`)!;
  assert.ok(page, `${p.slug}: page generated`);
  assert.ok(page.bodyContent.includes('lw-share-ui'), `${p.slug}: share/download present`);
  assert.ok(!page.bodyContent.includes('rounded-full'), `${p.slug}: no round elements`);
  const types = page.structuredData['@graph'].map((n: any) => n['@type']);
  assert.ok(types.includes('Occupation') && types.includes('FAQPage'), `${p.slug}: Occupation+FAQ schema`);
  // No dead flagship figures.
  for (const dead of ['$5,907', '29.1%', '£1,950', 'AED 7,200', 'CA$2,450']) {
    assert.ok(!page.bodyContent.includes(dead), `${p.slug}: dead figure ${dead}`);
  }
}

// Built output (npm test builds before the later test files; if dist is
// absent this section is skipped rather than failing spuriously).
const sitemapPath = path.join(process.cwd(), 'dist', 'sitemap-professions.xml');
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  assert.strictEqual((xml.match(/<loc>/g) || []).length, 13, 'sitemap-professions has 13 URLs');
  const index = fs.readFileSync(path.join(process.cwd(), 'dist', 'sitemap.xml'), 'utf-8');
  assert.ok(index.includes('sitemap-professions.xml'), 'sitemap index lists professions');
  const llms = fs.readFileSync(path.join(process.cwd(), 'dist', 'llms.txt'), 'utf-8');
  assert.ok(llms.includes('/professions/registered-nurse'), 'llms.txt lists professions');
}

console.log('profession-pages.test.ts: all assertions passed');
