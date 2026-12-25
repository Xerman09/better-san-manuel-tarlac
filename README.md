# BetterSanManuel — Municipality of San Manuel, Tarlac Civic Portal

An open, zero-framework, volunteer-built civic portal for the **Municipality of San Manuel, Tarlac** (Central Luzon / Region III · ZIP `2309` · PSGC `0306914000` · 15 Official Barangays).

- **Live Domain:** [sanmanuel.bettertarlac.org](https://sanmanuel.bettertarlac.org)
- **Official LGU Website:** [sanmanueltarlac.gov.ph](https://sanmanueltarlac.gov.ph)
- **Official LGU Facebook:** [facebook.com/LGUSanManuelTarlac](https://www.facebook.com/LGUSanManuelTarlac)
- **Cost to the People of San Manuel, Tarlac:** **₱0**

## Key Features

- **Verified Municipal Data Only (`AGENTS.md` Rule #4):** Built exclusively from PSA 2024 & 2020 Censuses (`29,693` residents across 15 barangays), COMELEC May 12, 2025 results (`18,075` voters), DOF/BLGF CY 2024 fiscal accounts (`1st Class` under DOF DO 074-2024; `₱294.05M` revenue), DPWH Tarlac 1st DEO corridors, PNP, BFP, RHU, SMWS/Moncada WD, and TARELCO I.
- **Interactive 15-Barangay Voronoi SVG Map & GIS Directory:** Clipped to San Manuel's verified OpenStreetMap municipal boundary with 28 categorized POIs.
- **Live Weather, Windy Typhoon Radar & Emergency Hotlines:** Centered on `15.7975° N, 120.6072° E` with offline-ready PWA emergency fallback (`offline.html`, `sw.js`).
- **Multilingual & Accessible:** Instant `EN / FIL / ILO` language switcher, `Ctrl+K` global search modal, floating accessibility toolbar, and passive Web Crypto SHA-256 anti-bot shield.
- **Strict Static Security:** Clean URLs, strict CSP (no `'unsafe-inline'` in `script-src`), HSTS, COOP, `X-Frame-Options: DENY`, and automated PR Quality Gate.

## Scripts & Verification

```bash
# Run automated security, syntax, JSON, and disambiguation quality gate
node scripts/verify-pr-gate.js

# Regenerate original BetterSanManuel geometric emblem & favicons
node scripts/generate_sanmanueltarlac_logo.js

# Refresh verified San Manuel, Tarlac Google News RSS headlines
node scripts/sync-san-manuel-tarlac-news.js

# Sync canonical domain, sitemap.xml, and robots.txt
node scripts/sync-seo-domain.js https://sanmanuel.bettertarlac.org
```
