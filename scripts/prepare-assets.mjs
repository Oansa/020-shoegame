import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const VIDEOS_DIR = path.join(ROOT, "videos");
const OUT_MEDIA_DIR = path.join(ROOT, "public", "media");
const OUT_FONTS_DIR = path.join(ROOT, "public", "fonts");
const MANIFEST_PATH = path.join(ROOT, "src", "generated", "mediaManifest.json");

const WIDTHS_BY_ASSET = {
  l1: [640, 1080, 1600],
  l2: [640, 1080, 1600],
  l3: [640, 1080, 1600],
  shoe: [240, 480, 960, 1440],
  perfume: [240, 480, 960, 1440],
  cloth: [240, 480, 960, 1440],
  cap: [240, 480, 960, 1440],
  location: [480, 800, 1200],
};

async function processImages() {
  fs.mkdirSync(OUT_MEDIA_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const files = fs.readdirSync(VIDEOS_DIR);
  const manifest = {};

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (![".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(ext)) continue;

    const name = path.basename(file, ext);
    const inputPath = path.join(VIDEOS_DIR, file);
    const image = sharp(inputPath);
    const meta = await image.metadata();
    const origWidth = meta.width || 1200;
    const origHeight = meta.height || 800;

    const targetWidths = (WIDTHS_BY_ASSET[name] || [480, 960])
      .filter((w) => w <= origWidth)
      .concat(origWidth < 480 ? [origWidth] : []);
    const uniqueWidths = [...new Set(targetWidths)].sort((a, b) => a - b);
    if (uniqueWidths.length === 0) uniqueWidths.push(origWidth);

    const avifSet = [];
    const webpSet = [];

    for (const w of uniqueWidths) {
      const avifName = `${name}-${w}.avif`;
      const webpName = `${name}-${w}.webp`;

      await sharp(inputPath)
        .resize({ width: w, withoutEnlargement: true })
        .avif({ quality: 58, effort: 5 })
        .toFile(path.join(OUT_MEDIA_DIR, avifName));

      await sharp(inputPath)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(path.join(OUT_MEDIA_DIR, webpName));

      avifSet.push({ width: w, src: `/media/${avifName}` });
      webpSet.push({ width: w, src: `/media/${webpName}` });
    }

    manifest[name] = {
      name,
      width: origWidth,
      height: origHeight,
      aspectRatio: `${origWidth} / ${origHeight}`,
      avifSrcSet: avifSet.map((i) => `${i.src} ${i.width}w`).join(", "),
      webpSrcSet: webpSet.map((i) => `${i.src} ${i.width}w`).join(", "),
      defaultAvif: avifSet[avifSet.length - 1].src,
      defaultWebp: webpSet[webpSet.length - 1].src,
      mobileWebp: webpSet[0].src,
      mobileAvif: avifSet[0].src,
    };
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log("Generated media manifest for:", Object.keys(manifest).join(", "));
}

function copyFonts() {
  fs.mkdirSync(OUT_FONTS_DIR, { recursive: true });
  const copies = [
    {
      src: path.join(ROOT, "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff2"),
      dest: "plus-jakarta-sans-400.woff2",
    },
    {
      src: path.join(ROOT, "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2"),
      dest: "plus-jakarta-sans-500.woff2",
    },
    {
      src: path.join(ROOT, "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2"),
      dest: "plus-jakarta-sans-600.woff2",
    },
    {
      src: path.join(ROOT, "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2"),
      dest: "plus-jakarta-sans-700.woff2",
    },
    {
      src: path.join(ROOT, "node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2"),
      dest: "barlow-condensed-700.woff2",
    },
    {
      src: path.join(ROOT, "node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2"),
      dest: "barlow-condensed-800.woff2",
    },
  ];

  for (const item of copies) {
    if (!fs.existsSync(item.src)) {
      throw new Error(`Missing font file: ${item.src}`);
    }
    fs.copyFileSync(item.src, path.join(OUT_FONTS_DIR, item.dest));
  }
  console.log("Copied self-hosted woff2 fonts to public/fonts/");
}

await processImages();
copyFonts();
