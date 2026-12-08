/* using sharp to resize images as workaround for supabase hding this feature behind a paywall */

import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";

const SRC = "./scripts/assets/originals";   
const OUT = "./scripts/assets/web";         
const WIDTH = 800;                          

await mkdir(OUT, { recursive: true });
for (const file of await readdir(SRC)) {
  if (!/\.jpe?g$/i.test(file)) continue;
  await sharp(`${SRC}/${file}`)
  .resize({ width: 800, withoutEnlargement: true })
  .webp({ quality: 72 })               
  .toFile(`${OUT}/${file.replace(/\.jpe?g$/i, ".webp")}`);
  console.log("resized:", file);
}