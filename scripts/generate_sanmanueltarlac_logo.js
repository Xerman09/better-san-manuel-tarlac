#!/usr/bin/env node
'use strict';

/**
 * Generates original geometric civic branding for BetterSanManuel (San Manuel, Tarlac):
 * - Inspired by agricultural golden corn heritage (Mais Festival) and northern highway gateway chevron.
 * - Strictly original geometric artwork (never copies or traces the official LGU seal).
 * - Outputs SVGs and a multi-resolution ICO (16x16, 32x32, 48x48) using Node built-ins only.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.resolve(__dirname, '..', 'assets', 'images', 'logo');
fs.mkdirSync(OUT_DIR, { recursive: true });

const EMBLEM_MARK_INNER = `
  <defs>
    <linearGradient id="sm-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d4a2e" />
      <stop offset="100%" stop-color="#198754" />
    </linearGradient>
    <linearGradient id="sm-gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffd15c" />
      <stop offset="100%" stop-color="#e59a12" />
    </linearGradient>
  </defs>
  <!-- Shield / Gateway Base -->
  <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#sm-bg)" />
  <rect x="6.5" y="6.5" width="51" height="51" rx="11.5" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" />
  <!-- Northern Highway Gateway Chevron (MacArthur Hwy North) -->
  <path d="M16 44 L32 28 L48 44" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.92" />
  <path d="M22 48 L32 38 L42 48" fill="none" stroke="url(#sm-gold)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
  <!-- Stylized Geometric Golden Corn Kernel Triad (Mais Festival Heritage) -->
  <polygon points="32,12 37.5,20.5 32,27 26.5,20.5" fill="url(#sm-gold)" />
  <circle cx="22.5" cy="24.5" r="3.4" fill="#ffd15c" opacity="0.95" />
  <circle cx="41.5" cy="24.5" r="3.4" fill="#ffd15c" opacity="0.95" />
`;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="BetterSanManuel Civic Emblem">${EMBLEM_MARK_INNER}</svg>\n`;

const wordmarkDarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" width="320" height="64" role="img" aria-label="BetterSanManuel — San Manuel, Tarlac">
  <g>${EMBLEM_MARK_INNER}</g>
  <text x="74" y="34" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="23" font-weight="800" fill="#0f291e" letter-spacing="-0.4">Better<tspan fill="#146c43">SanManuel</tspan></text>
  <text x="75" y="51" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="11.5" font-weight="600" fill="#4b6358" letter-spacing="0.8">SAN MANUEL, TARLAC · ZIP 2309</text>
</svg>\n`;

const wordmarkLightSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" width="320" height="64" role="img" aria-label="BetterSanManuel — San Manuel, Tarlac">
  <g>${EMBLEM_MARK_INNER}</g>
  <text x="74" y="34" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="23" font-weight="800" fill="#ffffff" letter-spacing="-0.4">Better<tspan fill="#ffd15c">SanManuel</tspan></text>
  <text x="75" y="51" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="11.5" font-weight="600" fill="#b7d7c7" letter-spacing="0.8">SAN MANUEL, TARLAC · ZIP 2309</text>
</svg>\n`;

fs.writeFileSync(path.join(OUT_DIR, 'favicon.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-mark.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-wordmark-dark.svg'), wordmarkDarkSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-wordmark-light.svg'), wordmarkLightSvg, 'utf8');

// Pure-Node PNG encoder for multi-resolution ICO (16x16, 32x32, 48x48)
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter None
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function renderEmblemPng(size) {
  const rgba = Buffer.alloc(size * size * 4);
  const s = size / 64;
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const x = (px + 0.5) / s;
      const y = (py + 0.5) / s;
      const idx = (py * size + px) * 4;

      // Rounded rect [4..60] with radius 14
      const rx = Math.max(0, Math.abs(x - 32) - (28 - 14));
      const ry = Math.max(0, Math.abs(y - 32) - (28 - 14));
      const dist = Math.hypot(rx, ry);
      if (dist > 14.5) {
        rgba[idx + 3] = 0;
        continue;
      }

      // Base green gradient
      const t = Math.min(1, Math.max(0, (x + y) / 128));
      let r = Math.round(13 + (25 - 13) * t);
      let g = Math.round(74 + (135 - 74) * t);
      let b = Math.round(46 + (84 - 46) * t);
      let a = dist > 13.5 ? Math.round((14.5 - dist) * 255) : 255;

      // Golden diamond kernel at (32, 19.5)
      if (Math.abs(x - 32) / 5.5 + Math.abs(y - 19.5) / 7.5 <= 1.0) {
        r = 250; g = 196; b = 52;
      }
      // Side golden kernels
      if (Math.hypot(x - 22.5, y - 24.5) <= 3.5 || Math.hypot(x - 41.5, y - 24.5) <= 3.5) {
        r = 255; g = 209; b = 92;
      }
      // White gateway chevron: y = 28 + |x - 32| for x in [15..49]
      const chev1 = Math.abs(y - (28 + Math.abs(x - 32)));
      if (x >= 15 && x <= 49 && y <= 46 && chev1 <= 2.6) {
        r = 255; g = 255; b = 255;
      }
      // Gold inner chevron: y = 38 + |x - 32| for x in [21..43]
      const chev2 = Math.abs(y - (38 + Math.abs(x - 32)));
      if (x >= 21 && x <= 43 && y <= 50 && chev2 <= 2.1) {
        r = 245; g = 184; b = 46;
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = a;
    }
  }
  return encodePng(size, size, rgba);
}

function buildIco(sizes) {
  const images = sizes.map((sz) => ({ size: sz, data: renderEmblemPng(sz) }));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type ICO
  header.writeUInt16LE(images.length, 4);

  const entries = [];
  let offset = 6 + images.length * 16;
  for (const img of images) {
    const entry = Buffer.alloc(16);
    entry[0] = img.size >= 256 ? 0 : img.size;
    entry[1] = img.size >= 256 ? 0 : img.size;
    entry[2] = 0; // palette
    entry[3] = 0;
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(img.data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += img.data.length;
    entries.push(entry);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const icoBuf = buildIco([16, 32, 48]);
fs.writeFileSync(path.join(OUT_DIR, 'favicon.ico'), icoBuf);

console.log('Generated BetterSanManuel emblem & favicons in', OUT_DIR);
for (const f of ['favicon.svg', 'logo-mark.svg', 'logo-wordmark-dark.svg', 'logo-wordmark-light.svg', 'favicon.ico']) {
  const st = fs.statSync(path.join(OUT_DIR, f));
  console.log(`  - ${f} (${st.size} bytes)`);
}
