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

  // Landmark category filter pills
  const landmarkButtons = document.querySelectorAll('[data-landmark-filter]');
  const landmarkCards = document.querySelectorAll('[data-landmark-cat]');
  if (landmarkButtons.length && landmarkCards.length) {
    landmarkButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-landmark-filter') || 'all';
        landmarkButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        landmarkCards.forEach((card) => {
          const cat = card.getAttribute('data-landmark-cat');
          card.hidden = filter !== 'all' && cat !== filter;
        });
      });
    });
  }
})();
