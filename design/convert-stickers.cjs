// Vyreže okrúhle nálepky z design/stickers-original (biele pozadie) do štvorca, okolie kruhu spriehľadní, uloží WebP 480×480 (kvalita 90).
// Spusti z priečinka projektu: node design/convert-stickers.cjs design/stickers-original public/stickers   (s "measure" na konci len zmeria)
const sharp = require(process.cwd() + '/node_modules/sharp');
const fs = require('fs'), path = require('path');
const [src, out, mode] = process.argv.slice(2);
const SIZE = 480, TH = 240; // pixel counts as "sticker" if any channel < TH
const names = { 'dom umenia fatra': 'dom-umenia-fatra', 'mestske divadlo': 'mestske-divadlo', 'nova synagoga': 'nova-synagoga',
  'povazska galeria': 'povazska-galeria', 'rosenfeldov palac': 'rosenfeldov-palac' };
(async () => {
  for (const f of fs.readdirSync(src).sort()) {
    const base = f.replace(/\.\w+$/, ''), slug = names[base];
    if (!slug) { console.log('SKIP', f); continue; }
    const { data, info } = await sharp(path.join(src, f)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1;
    for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 3;
      if (data[i] < TH || data[i + 1] < TH || data[i + 2] < TH) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    const w = x1 - x0 + 1, h = y1 - y0 + 1, d = Math.max(w, h), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    console.log(`${f}: bbox ${w}x${h} at (${x0},${y0}) center (${cx},${cy})`);
    if (mode === 'measure') continue;
    const left = Math.round(cx - d / 2), top = Math.round(cy - d / 2);
    const sq = await sharp(path.join(src, f)).removeAlpha().extract({ left, top, width: d, height: d }).resize(SIZE, SIZE, { kernel: 'lanczos3' }).toBuffer();
    // anti-aliased circular mask (rendered at 4x, then downscaled)
    const mask = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE * 4}" height="${SIZE * 4}"><circle cx="${SIZE * 2}" cy="${SIZE * 2}" r="${SIZE * 2 - 2}" fill="#fff"/></svg>`))
      .resize(SIZE, SIZE).greyscale().raw().toBuffer();
    const rgb = await sharp(sq).raw().toBuffer();
    const rgba = Buffer.alloc(SIZE * SIZE * 4);
    for (let i = 0; i < SIZE * SIZE; i++) { rgba[i*4] = rgb[i*3]; rgba[i*4+1] = rgb[i*3+1]; rgba[i*4+2] = rgb[i*3+2]; rgba[i*4+3] = mask[i]; }
    const o = path.join(out, slug + '.webp');
    await sharp(rgba, { raw: { width: SIZE, height: SIZE, channels: 4 } }).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(o);
    console.log('  ->', o, fs.statSync(o).size, 'B');
  }
})();
