'use strict';

/**
 * BetterSanManuel — Municipal Geospatial Directory (Leaflet GIS)
 * Loads data/san-manuel-tarlac-gis.json with OSM boundary polygon, 5 POI categories,
 * live search, category filter pills, boundary toggle, fullscreen toggle, and Google Maps links.
 */
(function initGisExplorer() {
  const mapEl = document.getElementById('gis-leaflet-map');
  const searchInput = document.getElementById('gis-search-input');
  const pillsWrap = document.getElementById('gis-category-pills');
  const listEl = document.getElementById('gis-poi-list');
  const boundaryToggle = document.getElementById('gis-toggle-boundary');
  const fullscreenBtn = document.getElementById('gis-fullscreen-btn');
  const gisContainer = document.getElementById('gis-directory-box');

  if (!mapEl || typeof window.L === 'undefined') return;

  const CAT_COLORS = {
    'Municipal Gov': '#0f5132',
    Barangay: '#198754',
    'Health / Clinic': '#b91c1c',
    Schools: '#1d4ed8',
    Landmarks: '#d97706',
  };

  let gisData = null;
  let activeCategory = 'All';
  let searchQuery = '';

  const map = window.L.map(mapEl, {
    center: [15.7975, 120.6072],
    zoom: 13,
    scrollWheelZoom: false,
  });

  window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);

  const markersLayer = window.L.layerGroup().addTo(map);
  let boundaryLayer = null;

  function renderPois() {
    if (!gisData) return;
    markersLayer.clearLayers();
    if (listEl) listEl.textContent = '';

    const q = searchQuery.trim().toLowerCase();
    const filtered = gisData.pois.filter((poi) => {
      const catOk = activeCategory === 'All' || poi.category === activeCategory;
      const qOk =
        !q ||
        poi.name.toLowerCase().includes(q) ||
        poi.category.toLowerCase().includes(q) ||
        (poi.address && poi.address.toLowerCase().includes(q));
      return catOk && qOk;
    });

    filtered.forEach((poi) => {
      const color = CAT_COLORS[poi.category] || '#0f5132';
      const marker = window.L.circleMarker([poi.lat, poi.lon], {
        radius: 7,
        fillColor: color,
        color: '#ffffff',
        weight: 2,
        fillOpacity: 0.92,
      }).addTo(markersLayer);

      const popup = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = poi.name;
      const cat = document.createElement('div');
      cat.style.fontSize = '0.78rem';
      cat.style.color = color;
      cat.style.fontWeight = '700';
      cat.textContent = poi.category;
      const addr = document.createElement('div');
      addr.style.fontSize = '0.8rem';
      addr.style.marginTop = '4px';
      addr.textContent = poi.address || 'San Manuel, Tarlac';

      popup.appendChild(strong);
      popup.appendChild(cat);
      popup.appendChild(addr);

      if (poi.phone) {
        const ph = document.createElement('div');
        ph.style.fontSize = '0.8rem';
        ph.textContent = `Hotline: ${poi.phone}`;
        popup.appendChild(ph);
      }

      const gmaps = document.createElement('a');
      gmaps.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(poi.name + ', San Manuel, Tarlac')}`;
      gmaps.target = '_blank';
      gmaps.rel = 'noopener noreferrer';
      gmaps.textContent = 'Directions in Google Maps →';
      gmaps.style.display = 'inline-block';
      gmaps.style.marginTop = '6px';
      gmaps.style.fontSize = '0.8rem';
      gmaps.style.fontWeight = '700';
      popup.appendChild(gmaps);

      marker.bindPopup(popup);

      if (listEl) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'project-item';
        const badge = document.createElement('span');
        badge.className = 'search-result-cat';
        badge.textContent = poi.category;
        const title = document.createElement('strong');
        title.style.display = 'block';
        title.style.marginTop = '0.3rem';
        title.textContent = poi.name;
        const sub = document.createElement('small');
        sub.style.display = 'block';
        sub.style.color = '#5c7468';
        sub.textContent = poi.address || 'San Manuel, Tarlac';
        btn.appendChild(badge);
        btn.appendChild(title);
        btn.appendChild(sub);
        btn.addEventListener('click', () => {
          map.setView([poi.lat, poi.lon], 15, { animate: true });
          marker.openPopup();
        });
        listEl.appendChild(btn);
      }
    });

    if (listEl && filtered.length === 0) {
      const empty = document.createElement('p');
      empty.style.color = '#5c7468';
      empty.style.fontSize = '0.88rem';
      empty.textContent = 'No matching San Manuel, Tarlac locations found.';
      listEl.appendChild(empty);
    }
  }

  fetch('data/san-manuel-tarlac-gis.json')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data) return;
      gisData = data;

      if (data.boundary) {
        boundaryLayer = window.L.geoJSON(data.boundary, {
          style: {
            color: '#0f5132',
            weight: 2.5,
            fillColor: '#198754',
            fillOpacity: 0.08,
          },
        }).addTo(map);
      }

      if (pillsWrap) {
        pillsWrap.textContent = '';
        ['All', ...(data.categories || [])].forEach((cat) => {
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'filter-pill' + (cat === 'All' ? ' active' : '');
          pill.setAttribute('aria-pressed', String(cat === 'All'));
          pill.textContent = cat;
          pill.addEventListener('click', () => {
            activeCategory = cat;
            pillsWrap.querySelectorAll('.filter-pill').forEach((p) => {
              const isAct = p === pill;
              p.classList.toggle('active', isAct);
              p.setAttribute('aria-pressed', String(isAct));
            });
            renderPois();
          });
          pillsWrap.appendChild(pill);
        });
      }

      renderPois();
    });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value || '';
      renderPois();
    });
  }

  if (boundaryToggle) {
    boundaryToggle.addEventListener('change', () => {
      if (!boundaryLayer) return;
      if (boundaryToggle.checked) boundaryLayer.addTo(map);
      else map.removeLayer(boundaryLayer);
    });
  }

  if (fullscreenBtn && gisContainer) {
    fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        gisContainer.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
      setTimeout(() => map.invalidateSize(), 200);
    });
  }
})();
