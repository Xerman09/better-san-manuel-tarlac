#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const EXPECTED_DOMAIN = 'sanmanuel.bettertarlac.org';

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function readText(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) return null;
  return fs.readFileSync(full, 'utf8');
}

function checkCname() {
  const cname = readText('CNAME');
  if (cname === null) {
    fail('Missing CNAME file.');
    return;
  }
  const actual = cname.trim();
  if (actual !== EXPECTED_DOMAIN) {
    fail(`CNAME mismatch: expected "${EXPECTED_DOMAIN}", got "${actual}".`);
  }
}

function checkVercelHeaders() {
  const raw = readText('vercel.json');
  if (raw === null) {
    fail('Missing vercel.json.');
    return;
  }
  let config;
  try {
    config = JSON.parse(raw);
  } catch (err) {
    fail(`Invalid JSON in vercel.json: ${err.message}`);
    return;
  }
  if (config.cleanUrls !== true) {
    fail('vercel.json must set "cleanUrls": true.');
  }
  const allHeaders = (config.headers || []).flatMap((rule) => rule.headers || []);
  const byKey = new Map(allHeaders.map((h) => [String(h.key || '').toLowerCase(), String(h.value || '')]));

  const csp = byKey.get('content-security-policy') || '';
  if (!csp) {
    fail('vercel.json missing Content-Security-Policy header.');
  } else {
    const scriptMatch = csp.match(/script-src\s+([^;]+)/i);
    if (!scriptMatch) {
      fail('CSP missing script-src directive.');
    } else if (/unsafe-inline/i.test(scriptMatch[1])) {
      fail("CSP script-src must NOT contain 'unsafe-inline'.");
    }
  }

  for (const requiredKey of [
    'strict-transport-security',
    'cross-origin-opener-policy',
    'x-frame-options',
    'x-content-type-options',
  ]) {
    if (!byKey.has(requiredKey)) {
      fail(`vercel.json missing required security header: ${requiredKey}`);
    }
  }
}

function checkJsonFiles() {
  const dataDir = path.join(ROOT, 'data');
  if (!fs.existsSync(dataDir)) return;
  for (const entry of fs.readdirSync(dataDir)) {
    if (!entry.endsWith('.json')) continue;
    const rel = path.join('data', entry);
    try {
      JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
    } catch (err) {
      fail(`Invalid JSON in ${rel}: ${err.message}`);
    }
  }
}

function checkJsSyntax() {
  const dirs = ['assets/js', 'scripts'];
  const files = [];
  for (const d of dirs) {
    const full = path.join(ROOT, d);
    if (!fs.existsSync(full)) continue;
    for (const entry of fs.readdirSync(full)) {
      if (entry.endsWith('.js')) files.push(path.join(d, entry));
    }
  }
  if (fs.existsSync(path.join(ROOT, 'sw.js'))) files.push('sw.js');

  for (const rel of files) {
    const src = readText(rel);
    const stripped = src.replace(/^#!.*\r?\n/, '');
    try {
      new vm.Script(stripped, { filename: rel });
    } catch (err) {
      fail(`JS syntax error in ${rel}: ${err.message}`);
    }
  }
}

function checkHtmlSecurity() {
  const htmlFiles = ['index.html', 'offline.html'].filter((f) => fs.existsSync(path.join(ROOT, f)));
  for (const rel of htmlFiles) {
    const html = readText(rel);
    const anchorMatches = html.match(/<a\b[^>]*>/gi) || [];
    for (const tag of anchorMatches) {
      if (/target\s*=\s*["']_blank["']/i.test(tag)) {
        const relMatch = tag.match(/rel\s*=\s*["']([^"']+)["']/i);
        const relTokens = relMatch ? relMatch[1].toLowerCase().split(/\s+/) : [];
        if (!relTokens.includes('noopener') || !relTokens.includes('noreferrer')) {
          fail(`${rel}: target="_blank" link missing rel="noopener noreferrer": ${tag.slice(0, 120)}`);
        }
      }
    }

    // Disallow inline executable <script> blocks (except JSON-LD)
    const scriptMatches = html.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi) || [];
    for (const block of scriptMatches) {
      const openTag = block.match(/<script\b[^>]*>/i)[0];
      const isJsonLd = /type\s*=\s*["']application\/ld\+json["']/i.test(openTag);
      const hasSrc = /\bsrc\s*=/i.test(openTag);
      const body = block.replace(/^<script\b[^>]*>/i, '').replace(/<\/script>$/i, '').trim();
      if (isJsonLd) {
        try {
          JSON.parse(body);
        } catch (err) {
          fail(`${rel}: Invalid JSON-LD script block: ${err.message}`);
        }
      } else if (!hasSrc && body.length > 0) {
        fail(`${rel}: Inline executable <script> detected (violates strict CSP).`);
      }
    }
  }
}

function checkDisambiguationAndLeftovers() {
  const leftoverRegex = /\b(rosales|villasis|santo tomas|solano|nueva vizcaya|nuvelco|panelco|cezar|kho|abrenica|582-4920|r16054118)\b/i;
  const collisionRegex = /(san roque dam|guiset|\b2438\b|\b3317\b|\(075\)|\(078\)|\bisabela\b|\basingan\b|606-8901)/i;

  const targets = [];
  for (const f of ['index.html', 'offline.html']) {
    if (fs.existsSync(path.join(ROOT, f))) targets.push(f);
  }
  for (const dir of ['assets/js', 'data']) {
    const full = path.join(ROOT, dir);
    if (!fs.existsSync(full)) continue;
    for (const entry of fs.readdirSync(full)) {
      if (entry.endsWith('.js') || entry.endsWith('.json')) {
        targets.push(path.join(dir, entry));
      }
    }
  }

  for (const rel of targets) {
    const content = readText(rel);
    const lines = content.split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (leftoverRegex.test(line)) {
        fail(`${rel}:${idx + 1} contains leftover template reference: "${line.trim().slice(0, 100)}"`);
      }
      if (collisionRegex.test(line)) {
        fail(`${rel}:${idx + 1} contains wrong-San-Manuel collision term: "${line.trim().slice(0, 100)}"`);
      }
    });
  }
}

checkCname();
checkVercelHeaders();
checkJsonFiles();
checkJsSyntax();
checkHtmlSecurity();
checkDisambiguationAndLeftovers();

if (warnings.length) {
  console.warn('Warnings:');
  for (const w of warnings) console.warn('  -', w);
}

if (errors.length) {
  console.error(`PR Quality Gate FAILED (${errors.length} error${errors.length === 1 ? '' : 's'}):`);
  for (const e of errors) console.error('  x', e);
  process.exit(1);
}

console.log('PR Quality Gate PASSED (0 errors).');
