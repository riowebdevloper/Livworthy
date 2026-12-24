/**
 * Paragraph size rule (Nick, 15 + 22 Dec 2026): paragraphs stay normal
 * size — 2-3 lines, only what is important, never a filled-up wall of
 * text. Long stored paragraphs are split at sentence boundaries into
 * short rendered paragraphs; a single very long sentence is split at a
 * safe clause boundary (; — , and/but/so) into two sentences.
 * Figures, links and meaning are unchanged; only breaks are added.
 */
const MAX_WORDS = 22;

let activeLinks: string[] = [];
function wordCount(s: string): number {
  // Count link text, not the URL; protected-link placeholders count
  // as the words they stand for.
  const plain = s
    .replace(/\u0001(\d+)\u0002/g, (_m, i) => activeLinks[Number(i)]?.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') ?? '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  return plain.trim().split(/\s+/).filter(Boolean).length;
}

function splitLongSentence(sentence: string): string[] {
  if (wordCount(sentence) <= MAX_WORDS) return [sentence];
  // Clause boundaries where a break keeps the meaning intact.
  const patterns: { re: RegExp; joiner: (m: string) => string }[] = [
    { re: /;\s+/, joiner: () => '. ' },
    { re: /\s+—\s+/, joiner: () => '. ' },
    { re: /,\s+(and|but|so|while|because)\s+/i, joiner: (m) => `. ${m.replace(/^,\s+/, '').replace(/^\w/, (c) => c.toUpperCase())}` },
    { re: /,\s+(which|where|when)\s+/i, joiner: (m) => `. ${m.replace(/^,\s+/, '').replace(/^\w/, (c) => c.toUpperCase())}` },
  ];
  for (const { re, joiner } of patterns) {
    const m = sentence.match(re);
    if (!m || m.index === undefined) continue;
    const head = sentence.slice(0, m.index);
    const tail = sentence.slice(m.index + m[0].length);
    // Only split when both sides carry real content.
    if (wordCount(head) < 8 || wordCount(tail) < 8) continue;
    const joined = joiner(m[0]);
    const rebuilt = `${head}${joined}${joined.trim().endsWith('.') ? tail.replace(/^\w/, (c) => c.toUpperCase()) : tail}`;
    const parts = rebuilt.match(/[^.!?]+[.!?]+["']?\s*/g) ?? [rebuilt];
    return parts.flatMap((p) => splitLongSentence(p.trim()));
  }
  return [sentence];
}

export function splitParagraph(para: string): string[] {
  if (wordCount(para) <= MAX_WORDS) return [para];
  // Protect markdown links and decimal numbers so splitting never
  // breaks a URL or a figure like 29.3%.
  const links: string[] = [];
  activeLinks = links;
  const protectedPara = para
    .replace(/\[[^\]]+\]\([^)]+\)/g, (m) => {
      links.push(m);
      return `\u0001${links.length - 1}\u0002`;
    })
    .replace(/(\d)\.(\d)/g, '$1\u0003$2');
  const sentences = (protectedPara.match(/[^.!?]+[.!?]+["']?\s*/g) ?? [protectedPara])
    .flatMap((s) => splitLongSentence(s.trim()))
    .filter(Boolean);
  const chunks: string[] = [];
  let current = '';
  for (const sentence of sentences) {
    if (current && wordCount(`${current} ${sentence}`) > MAX_WORDS) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  const restored = chunks.map((c) =>
    c
      .replace(/\u0001(\d+)\u0002/g, (_m, i) => links[Number(i)])
      .replace(/\u0003/g, '.'),
  );
  return restored.length > 0 ? restored : [para];
}

/**
 * Whole-site paragraph cap (Nick, 22 Dec 2026 17:38): EVERY page
 * type — article/blog/guide/tool/section/city/country/localised —
 * mobile paragraph max 10 lines, better 2-4 lines. Renderers that
 * already split stored content keep doing so; this final HTML pass
 * catches every template that did not (city/country/localised
 * shells, trust pages, cookie banner, hub intros). A <p> or <li>
 * over 22 words (~3 mobile lines) is split at sentence/clause
 * boundaries into short blocks with the same classes. Inline tags
 * (links, strong) stay balanced across the split; figures, links
 * and meaning are unchanged — only breaks are added.
 */
function plainWordCount(htmlChunk: string): number {
  const text = htmlChunk.replace(/<[^>]+>/g, ' ').replace(/\u0001\d+\u0002/g, ' ');
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function splitHtmlBlockInner(inner: string): string[] {
  if (plainWordCount(inner) <= MAX_WORDS) return [inner];
  if (/<(div|table|ul|ol|figure|img|button|input|form|h[1-6]|details|section)\b/i.test(inner)) {
    return [inner];
  }
  // Protect decimal figures so 0.6 / 29.3 never split mid-number,
  // and inline tags so a split never lands inside a link's
  // attributes (href/class commas are not clause boundaries).
  const tags: string[] = [];
  const work = inner
    .replace(/<[^>]+>/g, (m) => {
      tags.push(m);
      return `\u0001${tags.length - 1}\u0002`;
    })
    .replace(/(\d)\.(\d)/g, '$1\u0003$2');
  // Sentence chunks, keeping trailing inline tags with their sentence.
  const sentences = work.match(/[^.!?\u0964\u06D4]+[.!?\u0964\u06D4]+["'”)]?(?:\s*<\/[a-z]+>)*\s*/gi) ?? [work];
  const expanded = sentences.flatMap((s) => {
    if (plainWordCount(s) <= MAX_WORDS) return [s.trim()];
    // One very long sentence: split at the clause/comma boundary
    // nearest the middle so both halves stay readable.
    const boundaries = [...s.matchAll(/;\s+|\u061B\s*|\s+—\s+|,\s+(?:and|but|so|while|because|which|where|when)\s+|,\s+|\u060C\s*/gi)];
    const total = plainWordCount(s);
    let best: RegExpMatchArray | null = null;
    let bestScore = Infinity;
    for (const m of boundaries) {
      if (m.index === undefined) continue;
      const headWords = plainWordCount(s.slice(0, m.index));
      const tailWords = total - headWords;
      if (headWords < 8 || tailWords < 8) continue;
      const score = Math.abs(headWords - total / 2);
      if (score < bestScore) { bestScore = score; best = m; }
    }
    if (best && best.index !== undefined) {
      const joinerWord = best[0].match(/(and|but|so|while|because|which|where|when)/i)?.[1];
      const head = `${s.slice(0, best.index).trim()}.`;
      const tailRaw = `${joinerWord ? `${joinerWord} ` : ''}${s.slice(best.index + best[0].length).trim()}`;
      const tail = tailRaw.replace(/^(<[^>]+>)*(\w)/, (_m, tags, c) => `${tags ?? ''}${c.toUpperCase()}`);
      return [...splitHtmlBlockInner(head), ...splitHtmlBlockInner(tail)];
    }
    return [s.trim()];
  }).filter(Boolean);
  const chunks: string[] = [];
  let current = '';
  for (const sentence of expanded) {
    if (current && plainWordCount(`${current} ${sentence}`) > MAX_WORDS) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  // Balance inline tags across chunk boundaries: close open tags at
  // the end of a chunk, reopen them at the start of the next.
  const balanced: string[] = [];
  let carryOpen: string[] = [];
  chunks.forEach((chunk, idx) => {
    let body = carryOpen.join('') + chunk;
    const stack: { name: string; tag: string }[] = [];
    const restoredForStack = body.replace(/\u0001(\d+)\u0002/g, (_m, i) => tags[Number(i)] ?? '');
    for (const m of restoredForStack.matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*?(\/?)>/gi)) {
      const [, closing, name, selfClose] = m;
      if (selfClose || /^(br|hr|img|input)$/i.test(name)) continue;
      if (!closing) stack.push({ name: name.toLowerCase(), tag: m[0] });
      else {
        const at = stack.map((s) => s.name).lastIndexOf(name.toLowerCase());
        if (at >= 0) stack.splice(at, 1);
      }
    }
    carryOpen = idx < chunks.length - 1 ? stack.map((s) => s.tag) : [];
    if (carryOpen.length) {
      body += stack.slice().reverse().map((s) => `</${s.name}>`).join('');
    }
    balanced.push(body.replace(/\u0003/g, '.').replace(/\u0001(\d+)\u0002/g, (_m, i) => tags[Number(i)] ?? ''));
  });
  return balanced.length > 0 ? balanced : [inner];
}

export function splitHtmlParagraphs(html: string): string {
  const parts = html.split(/(<(?:script|style)\b[\s\S]*?<\/(?:script|style)>)/gi);
  return parts
    .map((part) => {
      if (/^<(?:script|style)\b/i.test(part)) return part;
      return part.replace(
        /<(p|li)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi,
        (whole, tag, attrs, inner) => {
          if (/<(ul|ol|div|table)\b/i.test(inner)) return whole;
          const chunks = splitHtmlBlockInner(inner);
          if (chunks.length <= 1) return whole;
          return chunks.map((c) => `<${tag}${attrs ?? ''}>${c}</${tag}>`).join('');
        },
      );
    })
    .join('');
}
