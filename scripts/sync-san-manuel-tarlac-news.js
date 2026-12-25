#!/usr/bin/env node
'use strict';

/**
 * Fetches up to 6 verified Google News RSS headlines strictly about San Manuel, Tarlac.
 * Enforces mandatory disambiguation filter excluding Pangasinan, Isabela, and Tarlac City.
 */
const fs = require('fs');
const path = require('path');

const QUERY = '"San Manuel, Tarlac" -Pangasinan -Isabela -"Tarlac City"';
const RSS_URL = `https://news.google.com/rss/search?q=${encodeURIComponent(QUERY)}&hl=en-PH&gl=PH&ceid=PH:en`;
const OUT_FILE = path.resolve(__dirname, '..', 'data', 'news-headlines.json');

const BLOCKLIST = /(pangasinan|isabela|tarlac city|san roque|guiset|asingan|rosales|villasis|santo tomas|solano|nueva vizcaya|accuweather|weather forecast|sped ac is a)/i;

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function parseItems(xml) {
  const items = [];
  const matches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of matches) {
    const title = decodeXml((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]);
    const link = decodeXml((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1]);
    const pubDate = decodeXml((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1]);
    const source = decodeXml((block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1]);

    if (!title || !link) continue;
    if (BLOCKLIST.test(title) || BLOCKLIST.test(source)) continue;
    if (!/san manuel|tesoro/i.test(title)) continue;

    // Strip trailing " - Source" from Google News title if redundant
    const cleanTitle = source && title.endsWith(` - ${source}`)
      ? title.slice(0, -(source.length + 3)).trim()
      : title;

    items.push({
      title: cleanTitle,
      source: source || 'Google News PH',
      pubDate,
      url: link,
    });

    if (items.length >= 6) break;
  }
  return items;
}

(async () => {
  try {
    const res = await fetch(RSS_URL, {
      headers: { 'User-Agent': 'BetterSanManuelBot/1.0 (https://sanmanuel.bettertarlac.org)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = parseItems(xml);

    const payload = {
      municipality: 'San Manuel, Tarlac',
      updatedAt: new Date().toISOString(),
      items,
    };

    fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
    fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
    console.log(`Synced ${items.length} verified San Manuel, Tarlac headlines to ${OUT_FILE}`);
    items.forEach((it, idx) => console.log(`  ${idx + 1}. [${it.source}] ${it.title}`));
  } catch (err) {
    console.error('Failed to sync Google News RSS:', err.message);
    process.exit(1);
  }
})();
