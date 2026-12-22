/**
 * Paragraph size rule (Nick, 15 + 22 Dec 2026): paragraphs stay normal
 * size — 2-3 lines, only what is important, never a filled-up wall of
 * text. Long stored paragraphs are split at sentence boundaries into
 * short rendered paragraphs. Figures, links and wording are unchanged;
 * only paragraph breaks are added.
 */
export function splitParagraph(para: string): string[] {
  if (para.length <= 240) return [para];
  // Protect markdown links so sentence splitting never breaks a URL.
  const links: string[] = [];
  const protectedPara = para.replace(/\[[^\]]+\]\([^)]+\)/g, (m) => {
    links.push(m);
    return `\u0001${links.length - 1}\u0002`;
  });
  const sentences = protectedPara.match(/[^.!?]+[.!?]+["']?\s*/g) ?? [protectedPara];
  const chunks: string[] = [];
  let current = '';
  for (const sentence of sentences) {
    if (current && (current + sentence).length > 220) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  const restored = chunks.map((c) => c.replace(/\u0001(\d+)\u0002/g, (_m, i) => links[Number(i)]));
  return restored.length > 0 ? restored : [para];
}
