import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const directory = path.join(process.cwd(), 'public', 'videos');
const widths = [480, 800, 1200];
const supported = new Set(['.webp', '.jpg', '.jpeg', '.png', '.jfif']);
const files = (await readdir(directory)).filter((file) => supported.has(path.extname(file).toLowerCase()));

let optimized = 0;
for (const file of files) {
  if (/-(480|800|1200)\.webp$/i.test(file)) continue;
  const input = path.join(directory, file);
  try {
    const info = await sharp(input).metadata();
    if (!info.width) continue;
    const base = path.basename(file, path.extname(file));
    for (const width of widths) {
      if (info.width < width && width !== 800) continue;
      const output = path.join(directory, `${base}-${width}.webp`);
      await sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78, effort: 5, smartSubsample: true })
        .toFile(output);
      optimized += 1;
    }
  } catch (error) {
    console.warn(`Skipping unsupported image ${file}:`, error.message);
  }
}
console.log(`Generated ${optimized} responsive WebP variants.`);
