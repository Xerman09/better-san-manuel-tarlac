'use strict';

/**
 * BetterSanManuel — Accessibility Toolbar
 * Provides Larger Text, High Contrast, and Reset toggles persisted in localStorage.
 */
(function initAccessibilityBar() {
  const toggleBtn = document.getElementById('a11y-toggle-btn');
  const panel = document.getElementById('a11y-panel');
  const textBtn = document.getElementById('a11y-large-text');
  const contrastBtn = document.getElementById('a11y-high-contrast');
  const resetBtn = document.getElementById('a11y-reset');

  if (!toggleBtn || !panel) return;

  function loadState() {
    try {
      if (localStorage.getItem('bsm_a11y_large') === '1') {
        document.body.classList.add('a11y-large-text');
      }
      if (localStorage.getItem('bsm_a11y_contrast') === '1') {
        document.body.classList.add('a11y-high-contrast');
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  loadState();

  toggleBtn.addEventListener('click', () => {
    const nextHidden = !panel.hidden;
    panel.hidden = nextHidden;
    toggleBtn.setAttribute('aria-expanded', String(!nextHidden));
  });

  if (textBtn) {
    textBtn.addEventListener('click', () => {
      const on = document.body.classList.toggle('a11y-large-text');
      try { localStorage.setItem('bsm_a11y_large', on ? '1' : '0'); } catch (_) {}
    });
  }

  if (contrastBtn) {
    contrastBtn.addEventListener('click', () => {
      const on = document.body.classList.toggle('a11y-high-contrast');
      try { localStorage.setItem('bsm_a11y_contrast', on ? '1' : '0'); } catch (_) {}
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.body.classList.remove('a11y-large-text', 'a11y-high-contrast');
      try {
        localStorage.removeItem('bsm_a11y_large');
        localStorage.removeItem('bsm_a11y_contrast');
      } catch (_) {}
    });
  }
})();
