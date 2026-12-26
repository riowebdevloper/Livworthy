/**
 * Plain visitor words (Nick, 22 Dec 2026): internal/technical terms
 * never reach the reader unexplained — "€854 warm" on the homepage
 * was the trigger. Beginner reads it easily, professional still gets
 * the exact figure, source and meaning. Applied to rendered body
 * text at build time (scripts/generate-seo.ts) so every page type —
 * article, guide, tool, city, country, localised English shells —
 * gets the same standard. Figures and URLs are never touched:
 * replacements run on text nodes only, not inside tags/attributes
 * except title/alt/aria-label.
 */
const RULES: [RegExp, string][] = [
  // German rent terms, explained in plain English
  [/\bderived warm rent\b/gi, 'rent including heating and building fees, worked out from asking rents'],
  [/\bwarm rent benchmark\b/gi, 'typical rent including heating and building fees'],
  [/\bbenchmark warm rent\b/gi, 'typical rent including heating and building fees'],
  [/\bwarm rents\b/gi, 'rents including heating and building fees'],
  [/\bwarm rent\b/gi, 'rent including heating and building fees'],
  [/\bunbenchmarked\b/gi, 'not yet covered'],
  [/\bkostenbenchmarks\b/gi, 'kostenvergelijkingen'],
  [/\bWarmmiete\b/g, 'rent including heating and building fees'],
  [/\bNebenkosten\b/g, 'building fees (heating, water and upkeep)'],
  [/\bcold rent\b/gi, 'rent before heating and building fees'],
  [/(€[\d,]+(?:\.\d+)?)\s+warm\b/g, '$1'],
  [/\b(\d[\d,]*)\s+warm\b/g, '$1'],
  [/\bexisting[- ]stock\b/gi, 'existing homes'],
  // Internal measurement words
  [/\bbenchmark basket\b/gi, 'typical monthly basket'],
  [/\bbenchmark rent\b/gi, 'typical rent'],
  [/\bbenchmark rents\b/gi, 'typical rents'],
  [/\bbenchmark cities\b/gi, 'comparison cities'],
  [/\bbenchmark city\b/gi, 'comparison city'],
  [/\bbenchmark salaries\b/gi, 'comparison salaries'],
  [/\bbenchmark salary\b/gi, 'comparison salary'],
  [/\bbenchmark figures\b/gi, 'comparison figures'],
  [/\bbenchmark figure\b/gi, 'comparison figure'],
  [/\bbenchmarks\b/gi, 'comparison figures'],
  [/\bbenchmarked\b/gi, 'compared'],
  [/\bbenchmarking\b/gi, 'comparing'],
  [/\bbenchmark\b/gi, 'typical figure'],
  [/\bbaseline monthly expenditure\b/gi, 'typical monthly spending'],
  [/\bbaseline basket\b/gi, 'typical monthly basket'],
  [/\bbaselines\b/gi, 'starting points'],
  [/\bbaseline\b/gi, 'starting point'],
  [/\bdeterministically\b/gi, 'by fixed rules, the same way every time'],
  [/\bdeterministic\b/gi, 'fixed-rule'],
  [/\bstatutory tax\b/gi, 'official tax'],
  [/\bstatutory rules\b/gi, 'official rules'],
  [/\bstatutory\b/gi, 'official'],
  [/\bVERIFIED_AND_DEPLOYED\b/g, 'Verified and live'],
  [/\bTIER_1_GOVERNMENT\b/g, 'Government source'],
  [/\bTIER_2_STATISTICS(?:_AGENCY)?\b/g, 'Official statistics'],
  [/\bTIER_3_INSTITUTIONAL\b/g, 'Institutional source'],
  [/\bTier [12]\b/g, 'main'],
  [/\btier [12]\b/g, 'main'],
  // "official statutory" becomes "official official" above; collapse it.
  [/\bofficial official\b/gi, 'official'],
  [/\bflagship cities\b/gi, 'main example cities'],
  [/\bflagship city\b/gi, 'main example city'],
  [/\bflagship salaries\b/gi, 'main example salaries'],
  [/\bflagship salary\b/gi, 'main example salary'],
  [/\bflagship\b/gi, 'main example'],
  [/\bmodeled estimates\b/gi, 'estimates worked out from official data'],
  [/\bmodelled estimates\b/gi, 'estimates worked out from official data'],
  [/\bmodeled estimate\b/gi, 'estimate worked out from official data'],
  [/\bmodelled estimate\b/gi, 'estimate worked out from official data'],
  [/\bdeterministich[ei]\b/gi, 'con regole fisse'], [/\bdeterministic[ai]\b/gi, 'con regole fisse'],
  [/\bbenchmarkmandje\b/gi, 'typische maandmandje'],
  [/\bpending (?:for )?verification\b/gi, 'being checked against official sources'],
  [/\bunder verification\b/gi, 'being checked against official sources'],
  [/\bcoming soon\b/gi, 'in preparation'],
];

function preserveCase(match: string, replacement: string): string {
  if (/^[A-Z]/.test(match) && /^[a-z]/.test(replacement)) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

export function plainVisitorWords(text: string): string {
  let out = text;
  for (const [re, replacement] of RULES) {
    out = out.replace(re, (m, ...groups) => {
      // Amount rules carry a capture group for the figure itself.
      if (replacement.includes('$1')) {
        return replacement.replace('$1', groups[0] ?? '');
      }
      return preserveCase(m, replacement);
    });
  }
  return out;
}

/** Apply plain words to visible text only: skip script/style bodies
 *  and tag internals (URLs, classes, ids stay exact). title/alt/
 *  aria-label attribute values are visitor-facing, so they count. */
export function plainWordsInHtml(html: string): string {
  const parts = html.split(/(<(?:script|style)\b[\s\S]*?<\/(?:script|style)>)/gi);
  return parts
    .map((part) => {
      if (/^<(?:script|style)\b/i.test(part)) return part;
      return part
        .split(/(<[^>]+>)/g)
        .map((chunk) => {
          if (!chunk.startsWith('<')) return plainVisitorWords(chunk);
          return chunk.replace(
            /\b(title|alt|aria-label)="([^"]*)"/gi,
            (_m, attr, value) => `${attr}="${plainVisitorWords(value)}"`,
          );
        })
        .join('');
    })
    .join('');
}
