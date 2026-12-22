# LivWorthy writing rules (Nick, 22 Dec 2026)

One standard across the whole website — news, blog, guides and
tools/calculators: a beginner should not struggle, and a professional
should still find the exact number, source and depth easily.

## Language: simple first

- Write in simple, friendly words (dost-bhasha) that anyone can
  understand on first reading. Beginner readers do not follow heavy
  professional language.
- If a difficult or professional term must be used (for example
  percentile, statutory, benchmark), explain it in easy words in the
  same line, for example "25th percentile (the lower quarter)".
- Prefer plain labels: "How we calculate", "Sources we used",
  "salary before tax", "what is left". Avoid jargon labels such as
  "evidence registry", "deterministic model" or "jurisdiction" in
  reader-facing text.
- Numbers, sources, years and article structure do not change when
  language is simplified. Only the words get easier.

## Opening: light, answer first

- Every page opens with the answer and a short intro (Nick's article
  template: three short intro paragraphs, then the guide).
- Do not crowd the top with 2–3 cards. Key-figure cards, images and
  callouts sit where the number is used in the body, after the first
  section, so the reader keeps reading.
- Cards/callouts keep the balanced organised level: neither empty
  nor messy or bulky.

## Paragraphs: normal size, only what matters

- Paragraphs stay short and normal size — 2–3 lines each. Keep only
  the important content; remove filler. Depth comes from numbers,
  sources and worked examples, not from length.
- The renderer splits long stored paragraphs at sentence boundaries
  (src/lib/paragraphs.ts), but new writing should already be short.
- Mobile hard rule (Nick, 22 Dec 2026): under any heading — main,
  sub, H2 or H3 — a paragraph is at most 10 lines on mobile, never
  more. Aim for 2–4 line paragraphs; break longer content with
  bullets, a table or a callout instead of one long paragraph.
- Numbers never break across lines (Nick, 22 Dec 2026): figures like
  0.6×, $5,894, percentages and ranges stay together on one line.

## FAQ: follow-up only, never a copy

- FAQ questions must not repeat the main content. Do not copy the
  hero figures, excerpt, callout, method, worked example or body
  answers into the FAQ.
- FAQ keeps only genuine follow-up questions the main content does
  not already answer, for example what to do if the reader's own
  pay/rent differs, when figures change, and where to check the
  source. Short summary answers are fine if they add a next step.
- FAQ stays last, in the accordion, and FAQPage schema must match
  the visible FAQ exactly.

## Beginner + professional, together

- Answer first in simple words, then the exact figure with its year
  and source at the claim, then the depth (table, worked example,
  method) for readers who want detail.
- Calculator labels use easy words; the result is clear, with the
  formula/method shown on the page.
- News items keep the salary-impact line: what the news does to the
  reader's paycheck, in plain words.

Note: the combined competitor writing recipe is still pending Nick's
approval. These rules are Nick's direct instructions of 22 Dec 2026
and apply now; they do not claim the full recipe is approved.

## Topic choice: search demand + weak page-1 check (Mariya reel, Nick 22 Dec 2026)

- Daily analysis starts from search demand (top searches/keywords,
  platform signals, finance-insecurity questions), not evergreen habit.
- Before finalising a blog/guide topic, check what already ranks:
  if page 1 is weak sites, Reddit/forum or Quora threads, the topic
  is an easier-rank opportunity — prioritise it in the rotation.
  If page 1 is owned by giants (NerdWallet, Investopedia, Bankrate)
  or official pages, keep the topic only with a sharper salary angle
  or move it later. Log picked/passed with the evidence in
  `~/workspace/livworthy/platform-signals-log.md`.
- Titles/meta earn the click honestly: clean, number-first or
  answer-first, amount/city/year where verified, title ~50–70 chars,
  meta ~120–160 chars, no clickbait or guaranteed claims.
- AI-assisted content is fine only inside this system: humanized
  dost-bhasha, verified figures, source at the claim, Nick's article
  format. No thin or templated filler.

## Article style standard (Nick, 22 Dec 2026)

Style principles only, inside Nick's article template, with verified
numbers and sources at the claim. New articles follow this now; old
articles are restyled batch-wise.

- Short 2–3 line paragraphs in simple dost-bhasha: a beginner
  understands on first reading, a professional still finds the exact
  number, source and depth.
- "In short" summary near the top: the main number, who it is for,
  and the one thing not to miss.
- Each step/idea gets a connective, relatable photo under it with a
  one-line caption (copyright-safe, compressed, alt text). Real-life
  situations the reader recognises, never generic filler.
- A comparison table mid-article where options or age groups compare.
- FAQ last, follow-up questions only, never duplicating the body.
- Mobile: no paragraph under any heading longer than 10 lines.
