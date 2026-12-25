'use strict';

/**
 * BetterSanManuel Transparency Dashboard
 * Handles Budget / PhilGEPS / DPWH Tarlac 1st DEO 2-Pane Leaflet Explorer / COA Tabs.
 */
(function initTransparencyDashboard() {
  const tabButtons = document.querySelectorAll('[data-trans-tab]');
  const tabPanels = document.querySelectorAll('[data-trans-panel]');
  const dpwhListEl = document.getElementById('dpwh-project-list');
  const dpwhMapEl = document.getElementById('dpwh-leaflet-map');

  const DPWH_PROJECTS = [
    {
      id: '25CJ0214',
      title: 'Rehabilitation of San Manuel Road Network (Annex 2)',
      office: 'DPWH Tarlac 1st District Engineering Office',
      category: 'Road Rehabilitation',
      coords: [15.7989, 120.6068],
      route: [
        [15.7925, 120.6064],
        [15.7989, 120.6068],
        [15.8058, 120.6076],
      ],
      notes: 'Primary municipal road network improvements along Poblacion–San Miguel–Lanat corridors.',
    },
    {
      id: '25CJ0122',
      title: 'Moncada – San Manuel Bypass Road (Phase P)',
      office: 'DPWH Tarlac 1st District Engineering Office',
      category: 'Bypass Corridor',
      coords: [15.7815, 120.6052],
      route: [
        [15.7745, 120.6042],
        [15.7815, 120.6052],
        [15.7940, 120.6062],
      ],
      notes: 'Construction of by-pass and diversion roads decongesting MacArthur Highway traffic between Moncada and San Manuel.',
    },
    {
      id: '25CJ0268',
      title: 'Moncada – San Manuel Bypass Road (Segment 12)',
      office: 'DPWH Tarlac 1st District Engineering Office',
      category: 'Bypass Corridor',
      coords: [15.8265, 120.5985],
      route: [
        [15.8120, 120.6030],
        [15.8265, 120.5985],
        [15.8390, 120.5930],
      ],
      notes: 'Continued bypass corridor segment improving northern Tarlac agricultural and logistics mobility.',
    },
    {
      id: '25CJ0170',
      title: 'Flood Control Structures along Pait Manok River (Segment 26)',
      office: 'DPWH Tarlac 1st District Engineering Office',
      category: 'Flood Mitigation',
      coords: [15.8084, 120.6157],
      route: [
        [15.8045, 120.6140],
        [15.8084, 120.6157],
        [15.8130, 120.6175],
      ],
      notes: 'Riverbank slope protection and flood mitigation along the Pait Manok River section in San Manuel, Tarlac.',
    },
  ];

  let dpwhMap = null;
  const markers = new Map();

  function initDpwhMap() {
    if (!dpwhMapEl || typeof window.L === 'undefined') return;
    if (dpwhMap) {
      setTimeout(() => dpwhMap.invalidateSize(), 60);
      return;
    }

    dpwhMap = window.L.map(dpwhMapEl, {
      center: [15.7975, 120.6072],
      zoom: 13,
      scrollWheelZoom: false,
    });

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(dpwhMap);

    DPWH_PROJECTS.forEach((proj) => {
      if (proj.route) {
        window.L.polyline(proj.route, {
          color: '#146c43',
          weight: 4,
          opacity: 0.85,
        }).addTo(dpwhMap);
      }

      const marker = window.L.circleMarker(proj.coords, {
        radius: 8,
        fillColor: '#e59a12',
        color: '#0f5132',
        weight: 2,
        fillOpacity: 0.95,
      }).addTo(dpwhMap);

      const popupEl = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = proj.title;
      const meta = document.createElement('div');
      meta.style.fontSize = '0.82rem';
      meta.style.marginTop = '4px';
      meta.textContent = `Contract/Ref: ${proj.id} · ${proj.office}`;
      const desc = document.createElement('p');
      desc.style.fontSize = '0.8rem';
      desc.style.margin = '6px 0 0';
      desc.textContent = proj.notes;
      popupEl.appendChild(strong);
      popupEl.appendChild(meta);
      popupEl.appendChild(desc);

      marker.bindPopup(popupEl);
      markers.set(proj.id, marker);
    });

    setTimeout(() => dpwhMap.invalidateSize(), 120);
  }

  function renderDpwhList() {
    if (!dpwhListEl) return;
    dpwhListEl.textContent = '';

    DPWH_PROJECTS.forEach((proj, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'project-item' + (idx === 0 ? ' active' : '');

      const code = document.createElement('span');
      code.className = 'search-result-cat';
      code.textContent = proj.id;

      const title = document.createElement('strong');
      title.style.display = 'block';
      title.style.marginTop = '0.35rem';
      title.textContent = proj.title;

      const note = document.createElement('small');
      note.style.display = 'block';
      note.style.color = '#5c7468';
      note.style.marginTop = '0.25rem';
      note.textContent = `${proj.category} · ${proj.office}`;

      btn.appendChild(code);
      btn.appendChild(title);
      btn.appendChild(note);

      btn.addEventListener('click', () => {
        dpwhListEl.querySelectorAll('.project-item').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
        if (dpwhMap) {
          dpwhMap.setView(proj.coords, 14, { animate: true });
          const m = markers.get(proj.id);
          if (m) m.openPopup();
        }
      });

      dpwhListEl.appendChild(btn);
    });
  }

  renderDpwhList();

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-trans-tab');
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        const show = panel.getAttribute('data-trans-panel') === target;
        panel.hidden = !show;
      });
      if (target === 'dpwh') {
        initDpwhMap();
      }
    });
  });
})();
