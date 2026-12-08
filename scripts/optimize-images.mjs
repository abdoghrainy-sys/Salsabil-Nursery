import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR = path.resolve('image');
const OUTPUT_DIR = path.resolve('public', 'images');

const FILE_MAP = {
  'mango.jpg': 'mango.webp',
  'تويا.jpg': 'thuja.webp',
  'البنجمينا.jpg': 'ficus-benjamina.webp',
  'القفص الصدري.jpg': 'monstera.webp',
  'جلدالنمر.jpg': 'snake-plant.webp',
  'الجهنمية.jpg': 'bougainvillea.webp',
  'سروايطالي.jfif': 'italian-cypress.webp',
  'سروليموني.jpg': 'lemon-cypress.webp',
  'ورد.jpg.jpeg': 'rose.webp',
  'كوروتن.jpg.jpeg': 'croton.webp',
  'النخل الملوكي.jpg': 'royal-palm.webp',
  'photologo2.jpeg': 'hero-nursery.webp',
  'photologo.jpg.jfif': 'nursery-banner.webp',
};

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const files = await fs.readdir(SOURCE_DIR);

  for (const file of files) {
    const outName = FILE_MAP[file];
    if (!outName) {
      console.log(`Skipping unmapped file: ${file}`);
      continue;
    }

    const srcPath = path.join(SOURCE_DIR, file);
    const destPath = path.join(OUTPUT_DIR, outName);

    const image = sharp(srcPath);
    const meta = await image.metadata();

    // Resize oversized photos to max 720px wide and compress efficiently
    const pipeline = meta.width && meta.width > 720
      ? image.resize({ width: 720, withoutEnlargement: true })
      : image;

    await pipeline.webp({ quality: 72, effort: 6 }).toFile(destPath);

    const [srcStat, destStat] = await Promise.all([
      fs.stat(srcPath),
      fs.stat(destPath),
    ]);

    const outMeta = await sharp(destPath).metadata();
    console.log(
      `${file} (${meta.width}x${meta.height}, ${(srcStat.size / 1024).toFixed(1)} KB) -> ` +
      `${outName} (${outMeta.width}x${outMeta.height}, ${(destStat.size / 1024).toFixed(1)} KB)`
    );
  }
}

run().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
