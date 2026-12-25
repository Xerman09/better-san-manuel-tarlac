'use strict';

/**
 * BetterSanManuel — Passive Web Crypto SHA-256 Proof-of-Work Anti-Bot Shield
 * Runs silently in the background with zero CAPTCHA popups or user friction.
 */
(function initHumanCheck() {
  if (!window.crypto || !window.crypto.subtle) return;

  const STORAGE_KEY = 'bsm_human_pow_v1';
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) {
      document.documentElement.dataset.humanVerified = 'true';
      return;
    }
  } catch (_) {
    // Ignore storage restrictions
  }

  async function computePassiveToken() {
    const encoder = new TextEncoder();
    const seed = `bettersanmanueltarlac:${Math.floor(Date.now() / 600000)}`;
    let nonce = 0;

    // Lightweight 8-bit leading-zero PoW (~256 hashes, < 10ms)
    while (nonce < 4096) {
      const data = encoder.encode(`${seed}:${nonce}`);
      const hashBuf = await window.crypto.subtle.digest('SHA-256', data);
      const firstByte = new Uint8Array(hashBuf)[0];
      if (firstByte === 0) {
        const token = `${nonce.toString(16)}`;
        document.documentElement.dataset.humanVerified = 'true';
        try {
          sessionStorage.setItem(STORAGE_KEY, token);
        } catch (_) {
          // Ignore storage restrictions
        }
        return;
      }
      nonce += 1;
    }
  }

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(() => {
      computePassiveToken().catch(() => {});
    });
  } else {
    setTimeout(() => {
      computePassiveToken().catch(() => {});
    }, 150);
  }
})();
