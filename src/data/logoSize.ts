// Veľkosť loga partnera tak, aby všetky logá pôsobili rovnako veľké (rovnaká plocha, nie rovnaká výška).
// Rozmery sa čítajú priamo zo súboru v public/partners/ pri builde, takže po výmene loga netreba nič upravovať.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

function intrinsic(file: string): [number, number] {
  const b = readFileSync(join(process.cwd(), 'public', 'partners', file)); // build beží z priečinka projektu
  if (file.endsWith('.svg')) {
    const svg = b.toString('utf8').match(/<svg[^>]*>/)?.[0] ?? '';
    const vb = svg.match(/viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/);
    if (vb) return [+vb[1], +vb[2]];
    return [parseFloat(svg.match(/width="([\d.]+)/)?.[1] ?? '1'), parseFloat(svg.match(/height="([\d.]+)/)?.[1] ?? '1')];
  }
  // WebP (VP8X / VP8L / VP8)
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (chunk === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

// area = plocha loga v px², maxH = najväčšia povolená výška
export function logoSize(file: string, area: number, maxH: number) {
  const [w, h] = intrinsic(file);
  const ratio = w / h;
  const height = Math.min(maxH, Math.sqrt(area / ratio));
  return { width: Math.round(height * ratio), height: Math.round(height) };
}
