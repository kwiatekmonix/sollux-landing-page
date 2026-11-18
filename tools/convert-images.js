// Converts the Figma exports to WebP in img/. Run through tools/convert-images.sh (sharp lives in a
// throw-away Docker container, nothing is installed in the project).
// A source "<name>@2x.png" next to "<name>.png" gives "<out>-2x.webp"; the 1x file is then scaled
// down from the 2x one (better quality than using the 1x export).
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SRC = '.claude/docs/referencje/figma/img';
const OUT = process.env.OUT_DIR || 'img';   // OUT_DIR lets a size check run outside the project

const photo = { quality: 85, effort: 6 };
// Cut-outs have fade-out gradients baked into the colour of the tile; alphaQuality 100 keeps them band-free.
const cutout = { quality: 88, alphaQuality: 100, effort: 6 };
const phones = { quality: 88, alphaQuality: 100, effort: 6, smartSubsample: true };

// { src, out, w, h (1x size), opt, sizes: extra widths without 2x ([w, suffix]) }
const JOBS = [
  { src: 'hero-1_background.png', out: 'hero-bg-1920', w: 1920, h: 1080, opt: photo, no2x: true },
  { src: 'hero-1_background.png', out: 'hero-bg-1280', w: 1280, h: 720, opt: photo, no2x: true },
  // Slider slide 2 (a bare photo, no 2x)
  { src: 'HERO Baner2.png', out: 'slide-2-1920', w: 1920, h: 1080, opt: photo, no2x: true },
  { src: 'HERO Baner2.png', out: 'slide-2-1280', w: 1280, h: 720, opt: photo, no2x: true },
  // Shader fallback: smooth gradients, so a higher quality than the photos (band-free in the dark top)
  { src: 'screen-background.png', out: 'shader-bg-1920', w: 1920, h: 835, opt: { quality: 90, effort: 6 }, no2x: true },
  { src: 'screen-background.png', out: 'shader-bg-1280', w: 1280, h: 557, opt: { quality: 90, effort: 6 }, no2x: true },
  { src: 'lampa3.png', out: 'lamp-terracotta', w: 423, h: 393, opt: cutout },
  { src: 'lampa1.png', out: 'lamp-cream', w: 372, h: 419, opt: cutout },
  { src: 'lampa2.png', out: 'lamp-green', w: 470, h: 428, opt: cutout },
  { src: 'vp_zdjecia-bez-tla/thoro-tranparent.png', out: 'tile-thoro', w: 648, h: 518, opt: cutout },
  // Cut-out without awning, table and chair wedge, used below 1280 px (see index.html <picture>)
  { src: 'vp_zdjecia-bez-tla/thoro-tranparent-bez-markizy-i-stolika.png', out: 'tile-thoro-cutout', w: 648, h: 518, opt: cutout },
  // Mirrored, tightly cropped cut-out for the one column (< 700 px)
  { src: 'vp_zdjecia-bez-tla/thoro-tranparent-bez-markizy-i-stolika_odbicie-i-przyciecie.png', out: 'tile-thoro-mirror', w: 526, h: 345, opt: cutout },
  { src: 'vp_zdjecia-bez-tla/laptop-konfigurator.png', out: 'tile-configurator', w: 600, h: 505, opt: cutout },
  { src: 'vp_zdjecia-bez-tla/notebook-katalog.png', out: 'tile-catalog', w: 488, h: 464, opt: cutout },
  { src: 'vp_zdjecia-bez-tla/telefony_sollux-smart.png', out: 'tile-smart', w: 560, h: 446, opt: phones },
];

const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0);

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const rows = [];
  // optional: node convert-images.js <substring of out name> converts only the matching jobs
  for (const j of JOBS.filter((x) => !process.argv[2] || x.out.includes(process.argv[2]))) {
    const file = path.join(SRC, j.src);
    const file2x = file.replace(/\.png$/, '@2x.png');
    const has2x = !j.no2x && fs.existsSync(file2x);
    const base = sharp(file);
    const meta = await base.metadata();
    if (!has2x && (meta.width < j.w || meta.height < j.h)) throw new Error(`${j.src}: source ${meta.width}x${meta.height} smaller than ${j.w}x${j.h}`);

    if (has2x) {
      const m2 = await sharp(file2x).metadata();
      if (Math.abs(m2.width - j.w * 2) > 1 || Math.abs(m2.height - j.h * 2) > 1) throw new Error(`${j.src}: 2x is ${m2.width}x${m2.height}, expected ${j.w * 2}x${j.h * 2}`);
      const o2 = path.join(OUT, `${j.out}-2x.webp`);
      await sharp(file2x).webp(j.opt).toFile(o2);
      rows.push([path.basename(o2), `${j.w * 2}x${j.h * 2}`, kb(o2), '2x']);
    }
    const o1 = path.join(OUT, `${j.out}.webp`);
    const input = has2x ? file2x : file;
    await sharp(input).resize(j.w, j.h, { kernel: 'lanczos3', fit: 'fill' }).webp(j.opt).toFile(o1);
    rows.push([path.basename(o1), `${j.w}x${j.h}`, kb(o1), has2x ? '1x from 2x' : '1x']);
  }
  console.log('file | size | KB | source');
  rows.forEach((r) => console.log(r.join(' | ')));
  console.log('total KB:', rows.reduce((s, r) => s + Number(r[2]), 0));
})().catch((e) => { console.error(e); process.exit(1); });
