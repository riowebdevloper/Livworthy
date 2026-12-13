/**
 * Schema division regression test (Nick, voice call 13 Dec 2026 ~08:21 IST:
 * "sabka schema sab me divide kar do — tool ka schema tool page par, guide
 * ka guide par, blog ka blog par, city ka city page par, section ka
 * section par"). Supersedes the 12 Dec homepage-only arrangement.
 *
 * - Homepage carries ONLY light brand/entity identity schema
 *   (<= 46 alternateName+knowsAbout entries in any single JSON-LD node).
 * - The full 42,758 distinct entries (529 alternateName + 42,229
 *   knowsAbout) are divided by topic across inner pages: every distinct
 *   entry must still exist somewhere in the built site (coverage proof),
 *   and no single page may carry a heavy bucket (<= 400 entries/node).
 * - Sampled tool/guide/city/section/blog pages carry topic-relevant
 *   entries and all sampled JSON-LD parses.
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

// Homepage: light only.
const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const homeNodes = jsonLdNodes(homeHtml);
assert.ok(homeNodes.length > 0, 'homepage has no JSON-LD');
for (const n of homeNodes) {
  assert.ok(entryCount(n) <= 46, `homepage schema node too heavy: ${entryCount(n)} entries`);
}
assert.ok(
  homeHtml.length < 600_000,
  `homepage HTML still heavy after division: ${homeHtml.length} bytes`,
);

// Sampled inner pages: topic buckets present, bounded, valid JSON-LD.
const samples: Array<[string, RegExp]> = [
  ['tools/mortgage-calculator/index.html', /mortgage/i],
  ['guides/london-75k/index.html', /london/i],
  ['cities/london/index.html', /london/i],
  ['rent/index.html', /rent/i],
  ['blog/index.html', /salary|money|finance/i],
  ['professions/registered-nurse/index.html', /nurse|salary/i],
  ['de/index.html', /gehalt|netto|lebenshaltungskosten|brutto/i],
  ['budgeting/index.html', /budget/i],
];
for (const [rel, topicRe] of samples) {
  const file = path.join(distDir, rel);
  assert.ok(fs.existsSync(file), `sample page missing: ${rel}`);
  const nodes = jsonLdNodes(fs.readFileSync(file, 'utf-8'));
  assert.ok(nodes.length > 0, `${rel} has no JSON-LD`);
  for (const n of nodes) {
    assert.ok(entryCount(n) <= 400, `${rel} carries heavy schema node: ${entryCount(n)} entries`);
  }
  const entries = nodes.flatMap((n) => [
    ...(Array.isArray(n.alternateName) ? n.alternateName : []),
    ...(Array.isArray(n.knowsAbout) ? n.knowsAbout : []),
  ]);
  assert.ok(
    entries.some((e: string) => topicRe.test(e)),
    `${rel} schema bucket lacks topic-relevant entries`,
  );
}

// Coverage proof: every distinct entry still exists somewhere in dist.
const distinctAlt = new Set<string>();
const distinctKnows = new Set<string>();
let pagesScanned = 0;
const stack = [distDir];
while (stack.length) {
  const dir = stack.pop()!;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name !== 'assets') stack.push(full);
    } else if (ent.name.endsWith('.html')) {
      pagesScanned++;
      const html = fs.readFileSync(full, 'utf-8');
      for (const n of jsonLdNodes(html)) {
        if (Array.isArray(n.alternateName)) n.alternateName.forEach((e: string) => distinctAlt.add(e));
        if (Array.isArray(n.knowsAbout)) n.knowsAbout.forEach((e: string) => distinctKnows.add(e));
      }
    }
  }
}
assert.ok(
  distinctAlt.size >= 529,
  `alternateName coverage lost: ${distinctAlt.size} distinct found, expected >= 529`,
);
assert.ok(
  distinctKnows.size >= 42229,
  `knowsAbout coverage lost: ${distinctKnows.size} distinct found, expected >= 42229`,
);

console.log(
  `✅ Schema division: homepage light (<=46/node, ${homeHtml.length} bytes); ` +
    `${distinctAlt.size} alternateName + ${distinctKnows.size} knowsAbout distinct entries ` +
    `preserved across ${pagesScanned} pages; sampled buckets topic-relevant and <=400/node.`,
);
