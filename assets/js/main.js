'use strict';

/**
 * BetterSanManuel Core UI Wiring
 */
(function initMain() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Hero quick search opens the global Ctrl+K modal pre-filled with the query
  const heroForm = document.getElementById('hero-quick-search');
  const heroInput = document.getElementById('hero-search-input');
  if (heroForm && heroInput) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (typeof window.openBetterSanManuelSearch === 'function') {
        window.openBetterSanManuelSearch(heroInput.value || '');
      }
    });
  }
})();
