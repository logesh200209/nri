// Run with `npm run images`.
// Turns the original photos in source-images/ into AVIF and WebP files of several widths in public/images/, which is what
// the site actually loads (the originals are never served). To swap a photo, replace the file in source-images/ (same
// name) and run this again. The widths here have to match the widths the page asks for in src/components/Photo.tsx.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// One entry per group of photos: where they come from, where the results go, which widths to make and how hard to compress
const groups = [
  {from: 'source-images/tamil-nadu', to: 'public/images/tamil-nadu', widths: [640, 1280], avif: 50, webp: 74},
  {from: 'source-images/stock', match: /^banner-/, to: 'public/images/stock', widths: [800, 1600], avif: 40, webp: 66},
  {from: 'source-images/stock', match: /^(property|about)-/, to: 'public/images/stock', widths: [480, 800], avif: 48, webp: 72},
  {from: 'source-images/works', to: 'public/images/works', widths: [640, 1280], avif: 50, webp: 74},
  {from: 'source-images/banner', to: 'public/images/banner', widths: [800, 1600], avif: 50, webp: 74},
  // The stock photos that illustrate the work on the home page map, in the sizes the map cards use
  {
    from: 'source-images/stock',
    match: /^(banner-new-construction|banner-renovation-repair|banner-property-management|property-villas|property-houses|property-commercial-buildings|property-office-spaces|property-industrial-sheds|about-home-exterior)\./,
    to: 'public/images/stock',
    widths: [640, 1280],
    avif: 48,
    webp: 72,
  },
];

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;
let originalTotal = 0;
let producedTotal = 0;

for (const group of groups) {
  const source = path.join(root, group.from);
  const target = path.join(root, group.to);
  if (!fs.existsSync(source)) continue;
  fs.mkdirSync(target, {recursive: true});

  const files = fs
    .readdirSync(source)
    .filter((file) => /\.(jpe?g|png)$/i.test(file) && (!group.match || group.match.test(file)))
    .sort();

  for (const file of files) {
    const name = file.replace(/\.[^.]+$/, '');
    const input = path.join(source, file);
    const originalSize = fs.statSync(input).size;
    originalTotal += originalSize;
    const line = [];

    for (const width of group.widths) {
      const base = sharp(input).rotate().resize({width, withoutEnlargement: true});
      const avifFile = path.join(target, `${name}-${width}.avif`);
      const webpFile = path.join(target, `${name}-${width}.webp`);
      await base.clone().avif({quality: group.avif, effort: 5}).toFile(avifFile);
      await base.clone().webp({quality: group.webp, effort: 5}).toFile(webpFile);
      const avifSize = fs.statSync(avifFile).size;
      const webpSize = fs.statSync(webpFile).size;
      producedTotal += avifSize + webpSize;
      line.push(`${width}px avif ${kb(avifSize)} / webp ${kb(webpSize)}`);
    }

    console.log(`${name.padEnd(34)} original ${kb(originalSize).padStart(7)}   ${line.join('   ')}`);
  }
}

console.log(`\nOriginals: ${kb(originalTotal)}. Everything produced (all widths, both formats): ${kb(producedTotal)}.`);
