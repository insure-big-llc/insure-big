/**
 * Draws the QR codes into public/qr/ (run by hand, the output is committed):
 *
 *   node scripts/build-qr.mjs        or        npm run qr
 *
 * For every target in src/config/qr.js:
 *   <slug>.svg   the plain code, vector, for any printer or designer
 *   <slug>.png   a ready to print card: the real logo above the code, a short line
 *                of words below, 1200 x 1500 px
 *
 * Rules that keep a code scannable: dark ink on white, error correction level M,
 * a blank border of 4 modules all round, and nothing laid over the code itself.
 */
import QRCode from 'qrcode';
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { QR_TARGETS, qrShortUrl } from '../src/config/qr.js';

const ROOT = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const OUT = join(ROOT, 'public', 'qr');
mkdirSync(OUT, { recursive: true });

const INK = '#1a1a1a';
const W = 1200;
const H = 1500;
const QR_SIZE = 860;

const logo = await sharp(join(ROOT, 'public', 'images', 'big-logo.webp'))
  .trim()
  .resize({ height: 230, fit: 'inside' })
  .png()
  .toBuffer();
const logoMeta = await sharp(logo).metadata();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const t of QR_TARGETS) {
  const url = qrShortUrl(t);
  const opts = { errorCorrectionLevel: 'M', margin: 4, color: { dark: INK, light: '#ffffff' } };

  writeFileSync(join(OUT, `${t.slug}.svg`), await QRCode.toString(url, { ...opts, type: 'svg' }));

  const code = await QRCode.toBuffer(url, { ...opts, width: QR_SIZE });
  const card = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="#ffffff"/>
    <rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="36" fill="none" stroke="#d9d9d9" stroke-width="4"/>
    <text x="${W / 2}" y="1318" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="62" font-weight="bold" fill="${INK}">${esc(t.caption)}</text>
    <text x="${W / 2}" y="1388" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="40" fill="#5c5c5c">${esc(url.replace('https://', ''))}</text>
    <rect x="14" y="${H - 64}" width="${W - 28}" height="50" fill="#bd9b01"/>
  </svg>`;
  await sharp(Buffer.from(card))
    .composite([
      { input: logo, left: Math.round((W - logoMeta.width) / 2), top: 70 },
      { input: code, left: Math.round((W - QR_SIZE) / 2), top: 330 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(join(OUT, `${t.slug}.png`));
  console.log(`qr: ${t.slug}  ${url}`);
}
