// Converts every image in ./raw-assets/ (top level only) into compressed WebP
// in ./public/images/, and writes ./src/image-manifest.json with the final
// width/height of each file so <img> tags can reserve space (no layout shift).
//
// Naming: the output keeps the raw file's base name, so name raw files the way
// you want them served (e.g. team-rodney.jpg -> team-rodney.webp).
// Max width is chosen from the name prefix — see RULES below.
//
// Usage: npm run images
import sharp from 'sharp';
import { readdir, mkdir, writeFile, rm, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'raw-assets';
const OUT = 'public/images';
const MANIFEST = 'src/image-manifest.json';
const TARGET_BYTES = 150 * 1024;
const INPUT = /\.(jpe?g|png|webp|avif|tiff?|gif)$/i;

// First matching prefix wins.
const RULES = [
  { prefix: 'logo', maxWidth: 600, lightVariant: '#F2F5F3' }, // + logo-light.webp for the dark theme
  { prefix: 'team-', maxWidth: 600 },
  { prefix: 'award-', maxWidth: 400 },
  { prefix: 'service-', maxWidth: 800 }, // cards never render wider than ~400 CSS px
  { prefix: 'value-', maxWidth: 800 }, // "What we stand for" story cards
  { prefix: 'partners', maxWidth: 1000, trim: true }, // logo grid with big white margins
  { prefix: '', maxWidth: 1600 }, // hero / project photos
];

const slug = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function encode(file, { maxWidth, trim }, quality) {
  let img = sharp(file).rotate(); // respect EXIF orientation
  if (trim) img = sharp(await img.trim({ threshold: 20 }).toBuffer());
  return img
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toBuffer({ resolveWithObject: true });
}

/**
 * Dark-text-on-white artwork (e.g. a JPEG logo) → `color` on transparent, for dark
 * backgrounds. Alpha comes from inverted luminance, so anti-aliased edges stay
 * smooth; the levels shift drops JPEG noise in the white background to zero.
 */
async function lightVariant(file, maxWidth, color) {
  const { data: alpha, info } = await sharp(file)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .greyscale()
    .negate({ alpha: false })
    .linear(1.35, -25)
    .raw()
    .toBuffer({ resolveWithObject: true });
  return sharp({ create: { width: info.width, height: info.height, channels: 3, background: color } })
    .joinChannel(alpha, { raw: { width: info.width, height: info.height, channels: 1 } })
    .webp({ quality: 90, alphaQuality: 100, effort: 5 })
    .toBuffer({ resolveWithObject: true });
}

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  const entries = (await readdir(SRC, { withFileTypes: true }))
    .filter((e) => e.isFile() && INPUT.test(e.name))
    .map((e) => e.name)
    .sort();

  const manifest = {};
  for (const name of entries) {
    const base = slug(path.parse(name).name);
    const rule = RULES.find((r) => base.startsWith(r.prefix));
    const input = path.join(SRC, name);

    // Start at q80 and step down until the file fits the budget (floor q55).
    let quality = 80;
    let res = await encode(input, rule, quality);
    while (res.data.length > TARGET_BYTES && quality > 55) {
      quality -= 5;
      res = await encode(input, rule, quality);
    }

    const outName = `${base}.webp`;
    await writeFile(path.join(OUT, outName), res.data);
    manifest[base] = {
      src: `/images/${outName}`,
      width: res.info.width,
      height: res.info.height,
    };

    if (rule.lightVariant) {
      const out = await lightVariant(input, rule.maxWidth, rule.lightVariant);
      const lightName = `${base}-light.webp`;
      await writeFile(path.join(OUT, lightName), out.data);
      manifest[`${base}-light`] = { src: `/images/${lightName}`, width: out.info.width, height: out.info.height };
      console.log(`${''.padEnd(28)} ${''.padStart(9)} -> ${lightName.padEnd(26)} ${(out.data.length / 1024).toFixed(0).padStart(4)} KB  (for dark backgrounds)`);
    }

    const inKB = ((await stat(input)).size / 1024).toFixed(0);
    const outKB = (res.data.length / 1024).toFixed(0);
    const flag = res.data.length > TARGET_BYTES ? '  (over budget)' : '';
    console.log(
      `${name.padEnd(28)} ${inKB.padStart(6)} KB -> ${outName.padEnd(26)} ${outKB.padStart(4)} KB  ${res.info.width}x${res.info.height} q${quality}${flag}`,
    );
  }

  await mkdir(path.dirname(MANIFEST), { recursive: true });
  await writeFile(MANIFEST,JSON.stringify(manifest, null, 2) + '\n');
  console.log(`\n${entries.length} images -> ${OUT}/, manifest -> ${MANIFEST}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
