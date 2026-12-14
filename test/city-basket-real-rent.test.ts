import assert from 'node:assert/strict';
import { CITY_COL_BENCHMARKS } from '../src/data/city-benchmarks';
import { EVIDENCE_SOURCES } from '../src/data/evidence-registry';
import { CostOfLivingEngine } from '../src/engines/col/col-engine';
import { toMajor } from '../src/lib/money';

// City-basket real-rent batch (14 Dec 2026): rent line sourced/derived,
// non-rent lines remain modeled estimates, sourceDate NOT bumped from
// 2024-12 until the full basket is refreshed (Riyadh precedent), so the
// freshness banner/confidence stay honest.

const EXPECTED: Record<
  string,
  {
    rent: [number, number, number, number];
    sourceId: string;
    statisticType: string;
    sourceDate: string;
  }
> = {
  // HUD FY2027 FMR, 40th percentile gross incl. utilities, eff. 2026-10-01
  nyc: { rent: [2593, 2729, 2971, 3760], sourceId: 'us-hud-nyc-fmr-fy2027', statisticType: 'fair_market_rent', sourceDate: '2026-01' },
  sf: { rent: [2574, 3003, 3697, 4832], sourceId: 'us-hud-sf-fmr-fy2027', statisticType: 'fair_market_rent', sourceDate: '2024-12' },
  la: { rent: [2151, 2402, 2964, 3760], sourceId: 'us-hud-la-fmr-fy2027', statisticType: 'fair_market_rent', sourceDate: '2024-12' },
  seattle: { rent: [2091, 2180, 2549, 3324], sourceId: 'us-hud-seattle-fmr-fy2027', statisticType: 'fair_market_rent', sourceDate: '2024-12' },
  austin: { rent: [1447, 1530, 1817, 2292], sourceId: 'us-hud-austin-fmr-fy2027', statisticType: 'fair_market_rent', sourceDate: '2024-12' },
  chicago: { rent: [1678, 1780, 2011, 2586], sourceId: 'us-hud-chicago-fmr-fy2027', statisticType: 'fair_market_rent', sourceDate: '2024-12' },
  miami: { rent: [1953, 2121, 2564, 3277], sourceId: 'us-hud-miami-fmr-fy2027', statisticType: 'fair_market_rent', sourceDate: '2024-12' },
  boston: { rent: [2440, 2518, 3008, 3584], sourceId: 'us-hud-boston-fmr-fy2027', statisticType: 'fair_market_rent', sourceDate: '2024-12' },
  dc: { rent: [2111, 2204, 2438, 3107], sourceId: 'us-hud-dc-fmr-fy2027', statisticType: 'fair_market_rent', sourceDate: '2024-12' },
  // CMHC Oct 2026 average, turned-over purpose-built units, Vancouver CMA
  vancouver: { rent: [1833, 2075, 2687, 3587], sourceId: 'ca-cmhc-vancouver-rental-2026-10', statisticType: 'benchmark', sourceDate: '2024-12' },
  // Homes Victoria Jun qtr 2026 median new lettings; studio stays modeled
  melbourne: { rent: [1750, 2253, 2687, 2947], sourceId: 'au-homes-victoria-rental-report-2026q2', statisticType: 'median', sourceDate: '2024-12' },
  // Derived warm: ImmoScout24 Q3 2026 asking cold 20.20 + Nebenkosten 4.34
  munich: { rent: [736, 1227, 1718, 2209], sourceId: 'de-immoscout24-munich-wohnbarometer-2026q3', statisticType: 'modeled_estimate', sourceDate: '2024-12' },
  // Derived Tier 2: idealista Sep 2026 asking avg 23.4/m2
  madrid: { rent: [702, 1170, 1638, 2106], sourceId: 'es-idealista-madrid-rent-2026-09', statisticType: 'modeled_estimate', sourceDate: '2024-12' },
};

for (const [cityId, exp] of Object.entries(EXPECTED)) {
  const bm = CITY_COL_BENCHMARKS[cityId];
  assert.ok(bm, `${cityId} benchmark exists`);
  assert.deepEqual(
    [bm.rentBase.studio, bm.rentBase['1-bedroom'], bm.rentBase['2-bedroom'], bm.rentBase['3-bedroom']],
    exp.rent,
    `${cityId} rent split`
  );
  assert.equal(bm.sourceDate, exp.sourceDate, `${cityId} sourceDate unchanged (rent-only refresh)`);
  const housing = bm.metadata?.housing;
  assert.ok(housing, `${cityId} housing metadata present`);
  assert.equal(housing.sourceId, exp.sourceId, `${cityId} housing sourceId`);
  assert.equal(housing.statisticType, exp.statisticType, `${cityId} statisticType`);
  assert.ok(housing.observationPeriod.length > 0, `${cityId} observationPeriod`);
  assert.ok(housing.methodologyNote.length > 40, `${cityId} methodologyNote`);
  assert.ok(
    housing.methodologyNote.includes('modeled') || housing.methodologyNote.includes('remain on the 2026-01 benchmark'),
    `${cityId} methodologyNote labels remaining basket modeled`
  );
  const ev = EVIDENCE_SOURCES[exp.sourceId];
  assert.ok(ev, `${cityId} evidence registry entry ${exp.sourceId}`);
  assert.ok(ev.url, `${cityId} evidence url`);
  assert.equal(ev.verifiedAt, '2026-12-14', `${cityId} evidence verifiedAt`);
}

// Derived rents must actually derive from the stated per-m2 rates.
assert.equal(Math.round(24.54 * 50), 1227, 'Munich warm derivation');
assert.equal(Math.round(23.4 * 50), 1170, 'Madrid derivation');
assert.equal(Math.round((520 * 52) / 12), 2253, 'Melbourne weekly-to-monthly derivation');

// Munich: warm rent includes Nebenkosten, so utilities are electricity-only
// (Berlin-style ~47), cut from 260 to avoid double-counting.
assert.equal(CITY_COL_BENCHMARKS.munich.baseUtilities, 47, 'Munich baseUtilities electricity-only');
assert.equal(CITY_COL_BENCHMARKS.munich.metadata?.utilities?.sourceId, 'de-bdew-electricity-2026');

// Melbourne studio remains a modeled estimate and is labelled as such.
assert.ok(
  CITY_COL_BENCHMARKS.melbourne.metadata?.housing?.methodologyNote.includes('studio A$1,750 remains a modeled estimate'),
  'Melbourne studio labelled modeled'
);

// Engine: rent-only refresh must not upgrade basket confidence/freshness.
// Dec-2024 baskets stay AGING / Moderate even with a sourced rent line.
for (const cityId of ['sf', 'vancouver', 'melbourne', 'munich', 'madrid']) {
  const res = CostOfLivingEngine.calculate(cityId, {
    adults: 1,
    children: 0,
    housingType: '1-bedroom',
    areaType: 'typical',
    transportMode: 'public_transit',
    carsCount: 0,
    lifestyleLevel: 'moderate',
    preset: 'single',
  });
  assert.equal(res.benchmarkSourceDate, '2024-12', `${cityId} engine sourceDate`);
  assert.notEqual(res.confidenceScore, 'High-confidence estimate', `${cityId} confidence stays honest`);
  assert.equal(toMajor(res.housingMonthly), EXPECTED[cityId].rent[1], `${cityId} engine rent`);
  assert.ok(res.evidenceSourceIds.includes(EXPECTED[cityId].sourceId), `${cityId} engine evidence id`);
}

// Counts: 41 cities; housing metadata now on 20; 30 baskets still dated
// 2024-12 (rent line may be sourced, basket still part-modeled).
assert.equal(Object.keys(CITY_COL_BENCHMARKS).length, 41, '41 city baskets');
assert.equal(
  Object.values(CITY_COL_BENCHMARKS).filter((b) => b.metadata?.housing).length,
  20,
  '20 cities with housing metadata'
);
assert.equal(
  Object.values(CITY_COL_BENCHMARKS).filter((b) => b.sourceDate === '2024-12').length,
  30,
  '30 baskets still dated 2024-12'
);

console.log('city-basket-real-rent.test.ts: PASS');
