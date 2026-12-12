/**
 * Schema homepage-only regression test (user decision 12 Dec 2026:
 * "sirf schema homepage-only karo").
 *
 * - Homepage Organization schema carries the FULL coverage list
 *   (529 alternateName + 42,229 knowsAbout = 42,758 entries, incl. all distinct entries from the 40,655-entry keyword file per Nick's 12 Dec 2026 decision).
 * - Every other prerendered page carries only the LIGHT schema
 *   (<= 46 alternateName+knowsAbout entries in any single JSON-LD node),
 *   so inner pages stay light.
 * - All JSON-LD on sampled pages parses as valid JSON.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
assert.ok(fs.existsSync(distDir), 'dist/ directory must exist (run build first)');

function jsonLdNodes(html: string): any[] {
  const nodes: any[] = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const parsed = JSON.parse(m[1]); // throws on invalid JSON-LD
    const seen = new Set<any>();
    const walk = (v: any) => {
      if (seen.has(v)) return;
      seen.add(v);
      if (v && typeof v === 'object') {
        if (v.alternateName || v.knowsAbout) nodes.push(v);
        Object.values(v).forEach(walk);
      }
    };
    walk(parsed);
  }
  return nodes;
}

const entryCount = (n: any) =>
  (Array.isArray(n.alternateName) ? n.alternateName.length : 0) +
  (Array.isArray(n.knowsAbout) ? n.knowsAbout.length : 0);

// Homepage: full list present exactly on the Organization node.
const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const homeNodes = jsonLdNodes(homeHtml);
const fullNodes = homeNodes.filter((n) => entryCount(n) >= 2000);
assert.equal(fullNodes.length, 1, `homepage must have exactly one full-schema node, got ${fullNodes.length}`);
assert.equal(fullNodes[0]['@type'], 'Organization');
assert.equal(fullNodes[0].alternateName.length, 529);
assert.equal(fullNodes[0].knowsAbout.length, 42229);
for (const n of homeNodes) {
  if (n !== fullNodes[0]) assert.ok(entryCount(n) <= 46, `homepage non-Organization node too heavy: ${entryCount(n)}`);
}

// Inner pages: light only.
const samples = [
  'guides/london-75k/index.html',
  'tools/mortgage-calculator/index.html',
  'de/guides/berlin-80k/index.html',
  'budgeting/index.html',
  'de/index.html',
  'contact/index.html',
];
for (const rel of samples) {
  const file = path.join(distDir, rel);
  assert.ok(fs.existsSync(file), `sample page missing: ${rel}`);
  const nodes = jsonLdNodes(fs.readFileSync(file, 'utf-8'));
  assert.ok(nodes.length > 0, `${rel} has no JSON-LD`);
  for (const n of nodes) {
    assert.ok(entryCount(n) <= 46, `${rel} carries heavy schema node: ${entryCount(n)} entries`);
  }
}

console.log('✅ Schema homepage-only: homepage Organization 42,758 entries; sampled inner pages light (<=46).');
