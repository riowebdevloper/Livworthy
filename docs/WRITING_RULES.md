# LivWorthy writing rules (Nick, 22 Dec 2026)

One standard across the whole website — news, blog, guides and
tools/calculators: a beginner should not struggle, and a professional
should still find the exact number, source and depth easily.

## Language: simple US English first

- Live articles are written in simple, beginner-friendly US
  English (Nick, 22 Dec 2026). The approved sample article was
  written in Hinglish for Nick to judge style and length; its
  style and length carry over, its language does not. Hinglish
  never appears in a live article. Local-language pages follow the
  complete-local-language rule in that language instead.
- Write in simple, friendly words (dost-bhasha in spirit) that
  anyone can understand on first reading. Beginner readers do not
  follow heavy professional language.
- US English must read natural, the way a person explains money to
  a friend — no awkward phrasing, no translated-from-Hinglish
  sentences, no stiff formal-report tone (Nick, 22 Dec 2026:
  format approved, length right, nothing awkward).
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

## Combined writing recipe (Nick approved 22 Dec 2026)

Nick approved the combined competitor writing recipe on 22 Dec 2026
("yeh sahi tha", on the sample article). It lives inside Nick's
unchanged article format — metadata, three short intro paragraphs,
"[Topic] in Short" bullets, strategy callout, Know Before You
Decide, numbered steps with The number / Tip, Lesser-Known Options,
How To Do It, worked example, comparison table, FAQ last, no
conclusion, no inline contents list. The format does not change;
the writing manner inside it follows this recipe.

1. Title: number-first or question-hook; a dollar amount only when
   verified. A finance-insecurity question in the title uses the
   reader's own words.
2. Intro paragraph 1 — pain scene: the reader's real moment in
   2–3 lines (paycheck gone by the 25th, rent due). The scene never
   delays the answer.
3. Intro paragraph 2 — answer first: the main number and verdict
   here, on the first screen. "Short answer / long answer" where a
   rule has nuance.
4. Intro paragraph 3 — reassurance and scope: this is common, no
   shame, starter target first; what the article gives and does not
   give (not personalised advice, where that applies).
5. Pin-save prompt once, under the featured image.
6. In Short bullets: main number, who it is for, time/money, best
   timing, don't-miss — source name and year beside each figure.
7. Strategy callout in Paycheck Order sequence, without absolutism:
   first this, then this, one line on why.
8. Know Before You Decide with symmetry: when it helps, when it
   does not; assumptions stated plainly; method limits admitted.
9. Numbered steps, one shape each: what it is (2–3 short lines),
   **The number:** with salary translation (share of take-home,
   per-paycheck amount, yearly total), **Tip:** one practical line,
   and a fit-verdict at the end of each step: "Fits if… / Skip if…".
   A connective photo with a one-line caption sits under each step
   where it helps (article style standard below).
10. One consistent worked example: one salary, one rent, the same
    case through the whole article; benchmark beside the real
    numbers; sensitivity where a return/rate assumption is used —
    two assumptions, and when the winner changes.
11. Comparison table mid-article: criteria stated before the table,
    total cost per option, a break-even line at the end ("past $X,
    A beats B after fees"). Verdict from evidence, never Yes/No
    absolutism.
12. Lesser-Known Options: three real options, a short caveat beside
    each claim, no urgency.
13. Common mistakes before the FAQ: the mistake, what it costs in
    numbers, the fix in one line.
14. Calculator/printable call to action once, after the answer and
    example; one subscribe band at the end. Nothing is sold in the
    second paragraph.
15. FAQ last: genuine follow-up questions only, never duplicating
    the body (FAQ rule above); each answer carries a number and
    source; schema matches the visible FAQ.
16. Instead of a conclusion, a de-escalating last line before the
    FAQ: the range again, the next small step, "not there yet is
    fine — start with one thing".

Length target (Nick, 22 Dec 2026: "isi ke jaise karlo length"):
articles run the length of the approved sample — about 1,500 words
of body (the sample measures 1,517 body words, 1,558 with its
metadata lines). Target range 1,400–1,600 words, inside the
existing 1,200–1,500 minimum spirit: never pad with filler to hit
a count, and never cut the worked example, table or common
mistakes to shorten. Depth comes from numbers, sources and the
worked example, not from length. A topic that genuinely needs less
stays complete and shorter rather than padded; a topic with more
verified depth may run a little over, with paragraphs still short.

Hard rules for every article: answer first; 2–3 line paragraphs
(mobile maximum 10 lines under any heading); every figure verified
with its year labelled and source at the exact claim; salary
translation on every big number; annualised maths only on a
verified base; fit-verdict on every option; common mistakes;
reassuring tone, never shame; simple dost-bhasha with hard terms
explained in the same line; light opening with cards mid-page where
the number is used; numbers never break across lines; humanized in
Nick's explaining style, never templated or AI-sounding; one
subscribe; calculators are the product and the call to action
points there. Never adopt advertorial/affiliate-funnel openings,
guaranteed claims, fake reader letters, survey promotion, stock-tip
hype or personalised financial advice.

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

## Completely human standard (Nick, 25 Dec 2026)

Articles and the whole website must read as if a person wrote every line.
No AI traces anywhere a reader can see: no markdown leaks (`**`, stray
`*`, `#`, backticks, raw `[text](url)`), no generic AI phrases (delve,
tapestry, in conclusion, deep dive, utilize, furthermore, game-changer,
unlock, elevate, seamless, robust), no templated repetition, no
over-formal comma-heavy sentences. Simple natural US English, short
sentences mixed with normal ones, a real example or number in place of
filler. Renderer guards convert `**bold**` to real bold and strip stray
markdown; if a trace still shows, fix the source, not only the render.
