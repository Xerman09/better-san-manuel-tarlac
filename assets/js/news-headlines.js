'use strict';

/**
 * BetterSanManuel — Verified News Headlines Renderer
 * Renders data/news-headlines.json strictly using textContent (no innerHTML interpolation).
 */
(function initNewsHeadlines() {
  const grid = document.getElementById('news-headlines-grid');
  const updatedEl = document.getElementById('news-updated-label');
  if (!grid) return;

  fetch('data/news-headlines.json')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.items) || data.items.length === 0) {
        grid.textContent = 'No recent headlines available right now.';
        return;
      }

      if (updatedEl && data.updatedAt) {
        const dt = new Date(data.updatedAt);
        if (!Number.isNaN(dt.getTime())) {
          updatedEl.textContent = `Last synced: ${dt.toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })}`;
        }
      }

      grid.textContent = '';
      data.items.slice(0, 6).forEach((item) => {
        const card = document.createElement('article');
        card.className = 'card service-card';

        const metaRow = document.createElement('div');
        metaRow.style.display = 'flex';
        metaRow.style.justifyContent = 'space-between';
        metaRow.style.alignItems = 'center';
        metaRow.style.gap = '0.5rem';

        const sourceBadge = document.createElement('span');
        sourceBadge.className = 'search-result-cat';
        sourceBadge.textContent = item.source || 'News';

        const dateEl = document.createElement('small');
        dateEl.style.color = '#5c7468';
        if (item.pubDate) {
          const d = new Date(item.pubDate);
          dateEl.textContent = Number.isNaN(d.getTime())
            ? item.pubDate
            : d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });
        }

        metaRow.appendChild(sourceBadge);
        metaRow.appendChild(dateEl);

        const h3 = document.createElement('h3');
        h3.style.fontSize = '1rem';
        h3.style.lineHeight = '1.4';
        h3.textContent = item.title;

        const footer = document.createElement('div');
        footer.className = 'service-card-footer';
        const a = document.createElement('a');
        a.href = /^https?:\/\//i.test(item.url || '') ? item.url : '#';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'Read full article →';
        footer.appendChild(a);

        card.appendChild(metaRow);
        card.appendChild(h3);
        card.appendChild(footer);
        grid.appendChild(card);
      });
    })
    .catch(() => {
      grid.textContent = 'Unable to load San Manuel, Tarlac news headlines.';
    });
})();
