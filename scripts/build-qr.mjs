/**
 * Draws the QR codes into public/qr/ (run by hand, the output is committed):
 *
 *   node scripts/build-qr.mjs        or        npm run qr
 *
 * For every target in src/config/qr.js (the agency's own, then one set per agent from src/config/agents.js):
 *   <slug>.svg   the plain code, vector, for any printer or designer
 *   <slug>.png   a ready to print card: the real logo above the code, a short line
 *                of words below (and "From <agent>" on an agent's card), 1200 x 1500 px
 * The agency's own go in public/qr/, each agent's in public/qr/agents/<agent>/.
 *
 * Rules that keep a code scannable: dark ink on white, error correction level M,
 * a blank border of 4 modules all round, and nothing laid over the code itself.
 */
import QRCode from 'qrcode';
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { QR_ALL, qrShortUrl, qrFile } from '../src/config/qr.js';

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

/** Break a caption into at most two lines of about 30 characters, so a long one never runs off the card. */
function wrap(text, max = 30) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines.length > 2 ? [lines[0], lines.slice(1).join(' ')] : lines;
}

for (const t of QR_ALL) {
  const url = qrShortUrl(t);
  const file = join(OUT, qrFile(t));
  mkdirSync(dirname(file), { recursive: true });
  const opts = { errorCorrectionLevel: 'M', margin: 4, color: { dark: INK, light: '#ffffff' } };

  writeFileSync(`${file}.svg`, await QRCode.toString(url, { ...opts, type: 'svg' }));

  const code = await QRCode.toBuffer(url, { ...opts, width: QR_SIZE });
  // From the bottom up: address, then the agent's name if any, then the caption (one or two lines).
  const urlY = 1404;
  const agentY = 1356;
  const lastCaptionY = t.agentName ? agentY - 62 : urlY - 86;
  const captionLines = wrap(t.caption);
  const captionSvg = captionLines
    .map((line, i) => `<text x="${W / 2}" y="${lastCaptionY - (captionLines.length - 1 - i) * 62}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="bold" fill="${INK}">${esc(line)}</text>`)
    .join('');
  const agentSvg = t.agentName
    ? `<text x="${W / 2}" y="${agentY}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="bold" fill="#8a6f00">From ${esc(t.agentName)}</text>`
    : '';
  const card = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="#ffffff"/>
    <rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="36" fill="none" stroke="#d9d9d9" stroke-width="4"/>
    ${captionSvg}
    ${agentSvg}
    <text x="${W / 2}" y="${urlY}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="36" fill="#5c5c5c">${esc(url.replace('https://', ''))}</text>
    <rect x="14" y="${H - 64}" width="${W - 28}" height="50" fill="#bd9b01"/>
  </svg>`;
  await sharp(Buffer.from(card))
    .composite([
      { input: logo, left: Math.round((W - logoMeta.width) / 2), top: 70 },
      { input: code, left: Math.round((W - QR_SIZE) / 2), top: 330 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(`${file}.png`);
  console.log(`qr: ${t.slug}  ${url}`);
}
