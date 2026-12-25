'use strict';

/**
 * BetterSanManuel Critical-Only Advisory Banner
 * Loads data/advisories.json and renders ONLY active advisories where critical === true
 * (e.g., PAGASA tropical cyclone signals, MDRRMO San Manuel alerts, TARELCO I major outages).
 * Uses textContent exclusively to prevent XSS.
 */
(function initAdvisoryBanner() {
  const banner = document.getElementById('advisory-banner');
  if (!banner) return;

  const badgeEl = banner.querySelector('[data-advisory-badge]');
  const titleEl = banner.querySelector('[data-advisory-title]');
  const msgEl = banner.querySelector('[data-advisory-message]');
  const sourceEl = banner.querySelector('[data-advisory-source]');
  const linkEl = banner.querySelector('[data-advisory-link]');
  const closeBtn = banner.querySelector('[data-advisory-dismiss]');

  const now = Date.now();

  fetch('data/advisories.json', { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : []))
    .then((items) => {
      if (!Array.isArray(items) || items.length === 0) {
        banner.hidden = true;
        return;
      }

      const active = items.find((item) => {
        if (!item || item.critical !== true) return false;
        if (item.active === false) return false;
        if (item.expiresAt && Date.parse(item.expiresAt) < now) return false;
        const dismissKey = `bsm_adv_dismissed_${item.id || item.title || 'current'}`;
        try {
          if (sessionStorage.getItem(dismissKey) === '1') return false;
        } catch (_) {
          // Ignore storage restrictions
        }
        return true;
      });

      if (!active) {
        banner.hidden = true;
        return;
      }

      if (badgeEl) badgeEl.textContent = active.severity || 'CRITICAL ADVISORY';
      if (titleEl) titleEl.textContent = active.title || 'San Manuel, Tarlac Public Alert';
      if (msgEl) msgEl.textContent = active.message || '';
      if (sourceEl) sourceEl.textContent = active.source ? `Source: ${active.source}` : 'MDRRMO San Manuel';

      if (linkEl) {
        if (active.url && /^https?:\/\//i.test(active.url)) {
          linkEl.href = active.url;
          linkEl.hidden = false;
        } else {
          linkEl.hidden = true;
        }
      }

      banner.hidden = false;

      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          banner.hidden = true;
          const dismissKey = `bsm_adv_dismissed_${active.id || active.title || 'current'}`;
          try {
            sessionStorage.setItem(dismissKey, '1');
          } catch (_) {
            // Ignore storage restrictions
          }
        });
      }
    })
    .catch(() => {
      banner.hidden = true;
    });
})();
