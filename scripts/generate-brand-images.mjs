// Regenerates the raster brand derivatives from the vector source in
// public/brand/ — favicons, apple-touch icon, PWA icons, the email logo,
// and the OG share image. Re-run this whenever the source SVGs change.
//
//   pnpm brand:generate
//
// Needs `sharp` and `satori` (devDependencies) and network access once, to
// fetch the Inter font files used to render the OG image tagline.
import sharp from 'sharp';
import satori from 'satori';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BRAND = path.join(ROOT, 'public/brand');
const PUBLIC = path.join(ROOT, 'public');

const OCEAN = '#09436E';
const CREAM = '#FFFFF4';

const INTER_FONTS = {
  regular: 'https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfMZg.ttf',
  extrabold: 'https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuDyYMZg.ttf',
};

async function fetchFont(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`Failed to fetch font ${url}: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  const brandmarkSvg = fs.readFileSync(path.join(BRAND, 'brandmark-positive.svg'));

  const sizes = {
    'favicon-16.png': 16,
    'favicon-32.png': 32,
    'favicon-48.png': 48,
    'apple-touch-icon.png': 180,
    'icon-192.png': 192,
    'icon-512.png': 512,
  };

  for (const [name, size] of Object.entries(sizes)) {
    await sharp(brandmarkSvg, { density: 384 })
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(PUBLIC, name));
    console.log('wrote', name, size);
  }

  await writeIco(
    [16, 32, 48].map((s) => path.join(PUBLIC, `favicon-${s}.png`)),
    path.join(PUBLIC, 'favicon.ico')
  );
  console.log('wrote favicon.ico');

  // logo-email-300.png — horizontal positive lock-up, 300px wide, for HTML emails
  // (email clients need a raster <img>, not next/image or inline SVG).
  const logoSvg = fs.readFileSync(path.join(BRAND, 'logo-horizontal-positive.svg'));
  const meta = await sharp(logoSvg).metadata();
  const ratio = meta.height / meta.width;
  await sharp(logoSvg, { density: 384 })
    .resize(300, Math.round(300 * ratio))
    .png()
    .toFile(path.join(BRAND, 'logo-email-300.png'));
  console.log('wrote logo-email-300.png');

  // og-image.png (1200x630) via satori (JSX-ish -> SVG) + sharp (SVG -> PNG)
  const [interRegular, interExtraBold] = await Promise.all([
    fetchFont(INTER_FONTS.regular),
    fetchFont(INTER_FONTS.extrabold),
  ]);

  const logoPngBuffer = await sharp(logoSvg, { density: 384 }).resize(560).png().toBuffer();
  const logoDataUri = `data:image/png;base64,${logoPngBuffer.toString('base64')}`;

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: CREAM,
          fontFamily: 'Inter',
        },
        children: [
          { type: 'img', props: { src: logoDataUri, width: 560, style: { marginBottom: '36px' } } },
          {
            type: 'div',
            props: {
              style: { fontSize: '40px', fontWeight: 800, color: OCEAN, letterSpacing: '-0.01em' },
              children: 'Better Health Starts at Work',
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Inter', data: interRegular, weight: 400, style: 'normal' },
        { name: 'Inter', data: interExtraBold, weight: 800, style: 'normal' },
      ],
    }
  );

  await sharp(Buffer.from(svg)).png().toFile(path.join(PUBLIC, 'og-image.png'));
  console.log('wrote og-image.png');
}

// Minimal ICO writer: packs PNGs as a PNG-in-ICO container (supported by all
// modern browsers/OSes since IE11/Vista) — sharp has no native .ico encoder.
async function writeIco(pngPaths, outPath) {
  const images = pngPaths.map((p) => fs.readFileSync(p));
  const headerSize = 6 + images.length * 16;
  let offset = headerSize;
  const dirEntries = [];
  for (const img of images) {
    const { width, height } = await sharp(img).metadata();
    const entry = Buffer.alloc(16);
    entry.writeUInt8(width >= 256 ? 0 : width, 0);
    entry.writeUInt8(height >= 256 ? 0 : height, 1);
    entry.writeUInt8(0, 2); // no palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(img.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += img.length;
  }
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  fs.writeFileSync(outPath, Buffer.concat([header, ...dirEntries, ...images]));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
