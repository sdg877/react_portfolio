const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const SRC = path.join(__dirname, "../src/Assets/Images/Gallery");
const OUT = path.join(__dirname, "../src/Assets/Images/GalleryThumbs");

fs.mkdirSync(OUT, { recursive: true });

const files = fs
  .readdirSync(SRC)
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

(async () => {
  for (const file of files) {
    const out = path.join(OUT, file);
    if (fs.existsSync(out)) continue;
    await sharp(path.join(SRC, file))
      .rotate()
      .resize({ width: 300, withoutEnlargement: true })
      .jpeg({ quality: 70 })
      .toFile(out);
    console.log("thumb:", file);
  }
  console.log("Done.");
})();
