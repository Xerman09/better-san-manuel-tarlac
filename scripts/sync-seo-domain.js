#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const rawOrigin = process.argv[2] || 'https://sanmanuel.bettertarlac.org';
const origin = rawOrigin.replace(/\/+$/, '');

if (!/^https:\/\/[a-z0-9.-]+$/i.test(origin)) {
  console.error('Usage: node scripts/sync-seo-domain.js https://sanmanuel.bettertarlac.org');
  process.exit(1);
}

// 1. Update index.html canonical, OG, Twitter, and JSON-LD URLs
const indexPath = path.join(ROOT, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
html = html.replace(/https:\/\/(?:bettersanmanueltarlac\.org|sanmanuel\.bettertarlac\.org)/g, origin);
fs.writeFileSync(indexPath, html, 'utf8');

// 2. Generate sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

// 3. Generate robots.txt
const robots = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robots, 'utf8');

console.log(`Synced SEO canonicals, sitemap.xml, and robots.txt for ${origin}`);
