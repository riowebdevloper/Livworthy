/**
 * Paragraph size rule (Nick, 15 + 22 Dec 2026): paragraphs stay normal
 * size — 2-3 lines, only what is important, never a filled-up wall of
 * text. Long stored paragraphs are split at sentence boundaries into
 * short rendered paragraphs; a single very long sentence is split at a
 * safe clause boundary (; — , and/but/so) into two sentences.
 * Figures, links and meaning are unchanged; only breaks are added.
 */
const MAX_WORDS = 32;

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
