'use strict';

/**
 * BetterSanManuel — Interactive 15-Barangay Voronoi SVG Explorer
 * Loads data/san-manuel-tarlac-barangays-map.json and updates the detail card safely via textContent.
 */
(function initBarangayExplorer() {
  const svgWrap = document.getElementById('barangay-svg-container');
  const nameEl = document.getElementById('brgy-detail-name');
  const notesEl = document.getElementById('brgy-detail-notes');
  const pop2024El = document.getElementById('brgy-detail-pop2024');
  const pop2020El = document.getElementById('brgy-detail-pop2020');
  const votersEl = document.getElementById('brgy-detail-voters');
  const coordsEl = document.getElementById('brgy-detail-coords');
  const dirLinkEl = document.getElementById('brgy-detail-directions');
  const listEl = document.getElementById('barangay-quick-pills');

  if (!svgWrap) return;

  let barangays = [];
  const polyMap = new Map();
  const pillMap = new Map();

  function selectBarangay(name) {
    const target = barangays.find((b) => b.name.toLowerCase() === String(name).toLowerCase());
    if (!target) return;

    polyMap.forEach((poly, key) => {
      poly.classList.toggle('is-selected', key === target.name);
      poly.setAttribute('aria-pressed', String(key === target.name));
    });
    pillMap.forEach((pill, key) => {
      pill.classList.toggle('active', key === target.name);
      pill.setAttribute('aria-pressed', String(key === target.name));
    });

    if (nameEl) nameEl.textContent = `Barangay ${target.name}`;
    if (notesEl) notesEl.textContent = target.notes || 'Official Barangay of San Manuel, Tarlac';
    if (pop2024El) pop2024El.textContent = target.pop2024.toLocaleString('en-PH');
    if (pop2020El) pop2020El.textContent = target.pop2020.toLocaleString('en-PH');
    if (votersEl) votersEl.textContent = target.voters2025.toLocaleString('en-PH');
    if (coordsEl) coordsEl.textContent = `${target.lat.toFixed(4)}° N, ${target.lon.toFixed(4)}° E`;
    if (dirLinkEl) {
      dirLinkEl.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(target.directionsQuery)}`;
    }
  }

  window.selectSanManuelBarangay = selectBarangay;

  fetch('data/san-manuel-tarlac-barangays-map.json')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.barangays)) return;
      barangays = data.barangays;

      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', data.viewBox || '0 0 500 500');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Interactive Voronoi SVG map of the 15 official barangays of San Manuel, Tarlac');

      if (data.boundaryPath) {
        const outline = document.createElementNS(svgNS, 'path');
        outline.setAttribute('d', data.boundaryPath);
        outline.setAttribute('fill', '#e3f1e9');
        outline.setAttribute('stroke', '#0f5132');
        outline.setAttribute('stroke-width', '2.5');
        svg.appendChild(outline);
      }

      if (listEl) listEl.textContent = '';

      barangays.forEach((b) => {
        const poly = document.createElementNS(svgNS, 'polygon');
        poly.setAttribute('points', b.svgPoints);
        poly.setAttribute('class', 'brgy-poly');
        poly.setAttribute('tabindex', '0');
        poly.setAttribute('role', 'button');
        poly.setAttribute('aria-label', `Barangay ${b.name}, population ${b.pop2024}`);
        poly.addEventListener('click', () => selectBarangay(b.name));
        poly.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectBarangay(b.name);
          }
        });

        const text = document.createElementNS(svgNS, 'text');
        text.setAttribute('x', String(b.labelX));
        text.setAttribute('y', String(b.labelY));
        text.setAttribute('class', 'brgy-label');
        text.textContent = b.name;

        svg.appendChild(poly);
        svg.appendChild(text);
        polyMap.set(b.name, poly);

        if (listEl) {
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'filter-pill';
          pill.textContent = b.name;
          pill.addEventListener('click', () => selectBarangay(b.name));
          listEl.appendChild(pill);
          pillMap.set(b.name, pill);
        }
      });

      svgWrap.textContent = '';
      svgWrap.appendChild(svg);

      selectBarangay('Poblacion');
    })
    .catch(() => {
      svgWrap.textContent = 'Unable to load San Manuel, Tarlac barangay map data.';
    });
})();
