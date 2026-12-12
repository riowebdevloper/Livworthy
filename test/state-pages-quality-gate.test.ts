/**
 * Phase 0 state-page quality gate (11 Dec 2026).
 * A state page may be indexable only with bespoke editorial, verified tax
 * parameters, sourced rent with evidence-registry entry, a traced worked
 * example, and a sources-last-checked date.
 */
import assert from 'assert';
import {
  VERIFIED_STATE_EDITORIAL,
  statePageQualityGate,
  computeStateWorkedExample,
  US_FEDERAL_EXAMPLE,
} from '../src/data/state-editorial';
import { EVIDENCE_SOURCES } from '../src/data/evidence-registry';
import { NEWS_ITEMS } from '../src/data/news-items';
import { REGIONS } from '../src/data/locations';

assert.ok(US_FEDERAL_EXAMPLE.brackets.length > 0, 'federal example brackets required');
assert.ok(US_FEDERAL_EXAMPLE.standardDeduction > 0, 'federal standard deduction required');
assert.ok(US_FEDERAL_EXAMPLE.socialSecurityWageBase > 0, 'SS wage base required');

const states = Object.values(VERIFIED_STATE_EDITORIAL);
assert.ok(states.length > 0, 'at least one state profile expected');

for (const st of states) {
  const gate = statePageQualityGate(st);
  assert.ok(gate.pass, `${st.stateName} must pass quality gate: ${gate.failures.join(', ')}`);
  assert.ok(REGIONS[st.regionId], `${st.stateName} region ${st.regionId} must exist in locations`);
  assert.ok(EVIDENCE_SOURCES[st.tax.evidenceId], `${st.stateName} tax evidence ${st.tax.evidenceId} missing`);
  assert.ok(
    EVIDENCE_SOURCES[st.topMetro.rentEvidenceId],
    `${st.stateName} rent evidence ${st.topMetro.rentEvidenceId} missing`
  );
  assert.ok(st.tax.taxYear >= 2026, `${st.stateName} tax year labelled`);
  const ex = computeStateWorkedExample(st);
  assert.ok(ex.netMonthly > 0 && ex.netBiweekly > 0, `${st.stateName} worked example positive`);
  assert.ok(
    Math.abs(ex.netBiweekly * 26 - ex.netAnnual) < 0.01,
    `${st.stateName} biweekly view must reconcile with annual net`
  );
  assert.ok(ex.leftAfterRentMonthly < ex.netMonthly, `${st.stateName} rent subtracted`);
}

console.log(`PASS: ${states.length} state pages pass the Phase-0 quality gate.`);

// Sources + linking are mandatory (user, 11 Dec 2026): no figure without its
// source link, no page/news item without internal links.
for (const item of NEWS_ITEMS) {
  assert.ok(item.sourceUrl.startsWith('https://'), `news ${item.id}: official source link required`);
  assert.ok(item.sourceName.length > 3, `news ${item.id}: source name required`);
  assert.ok(item.internalLink.url.startsWith('/'), `news ${item.id}: internal link required`);
  assert.ok(item.salaryAngle.length > 20, `news ${item.id}: salary-angle line required`);
}
for (const profile of Object.values(VERIFIED_STATE_EDITORIAL)) {
  const copy = [profile.intro, profile.taxExplainer, profile.rentAndWhatsLeft, profile.localTaxWarning, profile.whoItSuits].join(' ');
  const internalLinks = (copy.match(/href="\//g) || []).length;
  assert.ok(internalLinks >= 2, `${profile.slug}: at least 2 woven internal links required, found ${internalLinks}`);
  assert.ok(profile.tax.sourceUrl.startsWith('https://'), `${profile.slug}: tax source link required`);
  assert.ok(profile.topMetro.rentSourceUrl.startsWith('https://'), `${profile.slug}: rent source link required`);
  assert.ok(profile.minimumWage.sourceUrl.startsWith('https://'), `${profile.slug}: minimum-wage source link required`);
}
console.log('sources-and-linking gate: OK');

// Batch 2 (12 Dec 2026) traced state tax at the $75,000 example salary.
// Guards the Ohio $332 base amount and Oregon federal-tax subtraction +
// exemption credit model extensions against silent regression.
const expectedStateTax: Record<string, number> = {
  'US-NJ': 2596,
  'US-OH': 1619,
  'US-MI': 2936.75,
  'US-OR': 5079.29,
};
for (const [regionId, expected] of Object.entries(expectedStateTax)) {
  const profile = VERIFIED_STATE_EDITORIAL[regionId];
  assert.ok(profile, `${regionId} profile expected`);
  const ex = computeStateWorkedExample(profile);
  assert.ok(
    Math.abs(ex.stateTax - expected) < 0.01,
    `${regionId} state tax at $75,000 must be $${expected}, got $${ex.stateTax.toFixed(2)}`
  );
}
console.log('batch-2 state-tax regression: OK');
