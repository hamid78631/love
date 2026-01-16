/*
  Usage:
    node scripts/process-photos.js

  Requirements:
    npm i sharp fs-extra

  This script expects raw images in `public/photos/raw/`.
  It generates resized WebP (800px max width), JPEG fallback, and a small base64 placeholder.
  Outputs metadata into `data/photos.json` with entries:
  [{ "id": "img1", "slug":"...", "src":"/photos/galerie_elle/img1.webp", "fallback":"...jpg", "placeholder":"data:image/jpeg;base64,...", "caption":"..." }]
*/

const fs = require('fs');
const path = require('path');
const fse = require('fs-extra');
let sharp;
try{ sharp = require('sharp') }catch(e){ console.error('Please install sharp: npm i sharp'); process.exit(1) }

const RAW_DIR = path.join(process.cwd(), 'public', 'photos', 'raw');
const OUT_DIR = path.join(process.cwd(), 'public', 'photos', 'galerie_elle');
const DATA_FILE = path.join(process.cwd(), 'data', 'photos.json');

fse.ensureDirSync(OUT_DIR);

async function processFile(file){
  const name = path.parse(file).name.replace(/\s+/g,'_').toLowerCase();
  const inPath = path.join(RAW_DIR, file);
  const outWebp = path.join(OUT_DIR, `${name}.webp`);
  const outJpg = path.join(OUT_DIR, `${name}.jpg`);

  // resize to max width 800, keep aspect
  const img = sharp(inPath).rotate();
  await img.clone().resize({ width:800, withoutEnlargement:true }).webp({quality:86}).toFile(outWebp);
  await img.clone().resize({ width:800, withoutEnlargement:true }).jpeg({quality:86}).toFile(outJpg);

  // placeholder (tiny blur)
  const buf = await img.clone().resize(16).blur(1).jpeg({quality:40}).toBuffer();
  const placeholder = `data:image/jpeg;base64,${buf.toString('base64')}`;

  return {
    id: name,
    src: `/photos/galerie_elle/${name}.webp`,
    fallback: `/photos/galerie_elle/${name}.jpg`,
    placeholder,
    caption: ''
  }
}

(async ()=>{
  const files = fs.readdirSync(RAW_DIR).filter(f=>/\.(jpe?g|png)$/i.test(f));
  const meta = [];
  for(const f of files){
    console.log('Processing', f);
    const m = await processFile(f);
    meta.push(m);
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(meta, null, 2));
  console.log('Done. metadata written to', DATA_FILE);
})().catch(err=>{ console.error(err); process.exit(1) })
