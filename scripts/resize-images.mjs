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
    .resize({ width: WIDTH, withoutEnlargement: true })
    .jpeg({ quality: 72, mozjpeg: true })
    .toFile(`${OUT}/${file}`);
  console.log("resized:", file);
}