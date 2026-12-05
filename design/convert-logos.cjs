// Prevedie logá partnerov z design/logos-original do public/partners (priehľadné WebP, SVG sa len skopíruje).
// Spusti z priečinka projektu: node design/convert-logos.cjs design/logos-original public/partners
const sharp = require(process.cwd() + '/node_modules/sharp');
const fs = require('fs'), path = require('path');
const [src, out] = process.argv.slice(2);
const H = 240; // output height in px (2x of max ~120px display height)

// Black logo on white, no transparency -> black with alpha from darkness
async function knockOutWhite(file) {
  const { data, info } = await sharp(file).flatten({ background: '#fff' }).greyscale().raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < data.length; i++) { rgba[i*4+3] = 255 - data[i]; } // rgb stays 0 (black)
  return sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}
const jobs = {
  'nova-synagoga':     { file: 'nova_synagoga_logo_2016.jpg', knock: true },
  'povazska-galeria':  { file: 'Povaz_gal_logo.png', knock: true },
  'rosenfeldov-palac': { file: 'logo_rosenfeldov_palac.png' },
  'mestske-divadlo':   { file: 'Divadlo-logo-web.svg', svg: true },
  'dom-umenia-fatra':  { file: 'sko.svg', svg: true },
};
(async () => {
  for (const [slug, j] of Object.entries(jobs)) {
    const p = path.join(src, j.file);
    if (j.svg) { fs.copyFileSync(p, path.join(out, slug + '.svg')); console.log(slug + '.svg', 'copied (vector)'); continue; }
    const input = j.knock ? await knockOutWhite(p) : fs.readFileSync(p);
    const o = path.join(out, slug + '.webp');
    await sharp(input).trim({ threshold: 1 }).resize({ height: H, withoutEnlargement: true }).webp({ lossless: true, effort: 6 }).toFile(o);
    const m = await sharp(o).metadata();
    console.log(slug + '.webp', m.width + 'x' + m.height, fs.statSync(o).size + ' B');
  }
})();
