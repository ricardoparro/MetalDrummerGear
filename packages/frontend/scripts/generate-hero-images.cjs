// Generate only in the build output. A failed variant must fail the build
// before any responsive markup can point visitors at a missing image.
const path = require('node:path');
const sharp = require('sharp');
const { images, widths } = require('../instruments.cjs');

async function build() {
  for (const {src} of Object.values(images)) {
    const file = path.join(__dirname, '../dist', src);
    for (const width of widths) {
      const {size} = await sharp(file).resize(width).webp({quality: 80, effort: 5})
        .toFile(file.replace(/\.webp$/, `-${width}w.webp`));
      console.log(`${src} at ${width}px · ${size} bytes`);
    }
  }
}

build().catch(error => { console.error(error); process.exitCode = 1; });
