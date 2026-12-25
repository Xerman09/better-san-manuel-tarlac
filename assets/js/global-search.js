'use strict';

/**
 * BetterSanManuel Global Search Index (Ctrl+K / Cmd+K)
 * Indexes all 15 barangays, 2025-2028 officials, frontline offices, landmarks, and hotlines.
 * Strictly San Manuel, Tarlac (ZIP 2309, PSGC 0306914000).
 */
(function initGlobalSearch() {
  const SEARCH_INDEX = [
    // 15 Official Barangays (PSA 2024 & 2020 + COMELEC 2025)
    { title: 'Barangay Colubot', meta: 'Pop 1,227 (2024) · 821 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Colubot' },
    { title: 'Barangay Lanat', meta: 'Pop 2,377 (2024) · 1,536 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Lanat' },
    { title: 'Barangay Legaspi', meta: 'Pop 2,816 (2024) · 1,622 voters · 2nd largest', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Legaspi' },
    { title: 'Barangay Mangandingay', meta: 'Pop 1,414 (2024) · 884 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Mangandingay' },
    { title: 'Barangay Matarannoc', meta: 'Pop 1,223 (2024) · 723 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Matarannoc' },
    { title: 'Barangay Pacpaco', meta: 'Pop 1,540 (2024) · 938 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Pacpaco' },
    { title: 'Barangay Poblacion', meta: 'Pop 1,585 (2024) · 1,072 voters · Town Center / Municipal Hall', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Poblacion' },
    { title: 'Barangay Salcedo', meta: 'Pop 2,579 (2024) · 1,501 voters · 3rd largest', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Salcedo' },
    { title: 'Barangay San Agustin', meta: 'Pop 2,360 (2024) · 1,430 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Agustin' },
    { title: 'Barangay San Felipe', meta: 'Pop 3,119 (2024) · 1,880 voters · Largest barangay', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Felipe' },
    { title: 'Barangay San Jacinto', meta: 'Pop 1,365 (2024) · 820 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Jacinto' },
    { title: 'Barangay San Miguel', meta: 'Pop 2,547 (2024) · 1,528 voters · 4th largest', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Miguel' },
    { title: 'Barangay San Narciso', meta: 'Pop 1,737 (2024) · 1,044 voters · Northern border', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Narciso' },
    { title: 'Barangay San Vicente', meta: 'Pop 2,047 (2024) · 1,151 voters · Southern border', category: 'Barangay', href: '#explore-by-barangay', brgy: 'San Vicente' },
    { title: 'Barangay Santa Maria', meta: 'Pop 1,757 (2024) · 1,125 voters · Rural', category: 'Barangay', href: '#explore-by-barangay', brgy: 'Santa Maria' },

    // 2025-2028 Officials
    { title: 'Hon. Doña Cresencia "Donya" R. Tesoro', meta: 'Municipal Mayor (2025–2028) · NPC · COMELEC 2025', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Atty. Sir Benjamin R. Tesoro', meta: 'Municipal Vice Mayor (2025–2028) · NPC · COMELEC 2025', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Jaime D. Cojuangco', meta: 'Representative, 1st Legislative District of Tarlac (NPC)', category: 'Official', href: '#about-sanmanuel' },
    { title: 'Hon. Edwin B. Co', meta: 'Sangguniang Bayan Member (2025–2028)', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Francisco M. Tabugan Jr.', meta: 'Sangguniang Bayan Member (2025–2028)', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Abelardo G. Sunio', meta: 'Sangguniang Bayan Member (2025–2028)', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Radri Y. Santiago', meta: 'Sangguniang Bayan Member (2025–2028)', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Honorato D. Pastor', meta: 'Sangguniang Bayan Member (2025–2028)', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Edgardo A. Caguisano', meta: 'Sangguniang Bayan Member (2025–2028)', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Fe P. Relator', meta: 'Sangguniang Bayan Member (2025–2028)', category: 'Official', href: '#leadership-section' },
    { title: 'Hon. Arlene S. Gravidez', meta: 'Sangguniang Bayan Member (2025–2028)', category: 'Official', href: '#leadership-section' },

    // Frontline Offices & Services
    { title: 'Civil Registry (LCRO)', meta: 'Mrs. Aimee L. Tavisora · 0966-906-3769 · Birth/Marriage/Death certificates', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Business & Electrical Permits (BPLO / eBPLS)', meta: 'sanmanueltarlac.gov.ph · Online permit applications', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Municipal Treasurer (MTO) & RPT', meta: 'Mrs. Karla Mae T. Relator · 0920-902-0315 · LBP eServices', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Municipal Assessor Office', meta: 'Mr. Arnold T. Villacentino · 0908-866-8724 · Tax declarations', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Rural Health Unit (MHO / RHU)', meta: 'Dr. Herbie C. Bulosan · 0919-009-6354 · MacArthur Hwy', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'Social Services (MSWDO)', meta: 'Ms. Jahziel Laine S. Alcodia, RSW · 0927-421-4818', category: 'Service', href: '#municipal-services-gateway' },
    { title: 'MDRRMO San Manuel', meta: 'Mr. Alfie A. Tangca · 0995-836-6638 · Disaster readiness', category: 'Service', href: '#municipal-services-gateway' },

    // Transparency & Data
    { title: 'BLGF CY 2024 Fiscal Transparency', meta: 'Revenue ₱294.05M · Expenditure ₱238.13M · 1st Class Municipality', category: 'Transparency', href: '#transparency-dashboard' },
    { title: 'DPWH Tarlac 1st DEO Infrastructure Map', meta: 'Road network rehab (25CJ0214), bypass corridors (25CJ0122, 25CJ0268) & Pait Manok flood control (25CJ0170)', category: 'Transparency', href: '#transparency-dashboard' },
    { title: 'COA Audit Reports & PhilGEPS', meta: 'Annual Audit Reports & CY 2025 Annual Procurement Plan', category: 'Transparency', href: '#transparency-dashboard' },

    // Landmarks
    { title: 'San Manuel Town Hall & Civic Complex', meta: 'MacArthur Highway, Brgy. Poblacion, San Manuel, Tarlac 2309', category: 'Landmark', href: '#landmarks-section' },
    { title: 'San Manuel Cultural Center', meta: 'Civic events & Mais Festival venue', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Gabaldon Central Elementary School', meta: 'Heritage schoolhouse in Poblacion', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Our Lady of Remedies Parish', meta: 'Historic Catholic parish of San Manuel, Tarlac', category: 'Landmark', href: '#landmarks-section' },
    { title: 'Mais Festival Grounds', meta: 'Annual February corn harvest celebration', category: 'Landmark', href: '#landmarks-section' },
    { title: 'San Manuel Public Market', meta: 'Agricultural trade & logistics commerce center', category: 'Landmark', href: '#landmarks-section' },
    { title: "Cresencia's Farm Resorts", meta: 'Agri-tourism & leisure destination in San Manuel', category: 'Landmark', href: '#landmarks-section' },
    { title: 'San Manuel Memorial Park', meta: 'Municipal memorial grounds', category: 'Landmark', href: '#landmarks-section' },

    // Hotlines & Utilities
    { title: 'PNP San Manuel Police Station', meta: '0998-598-5492 / 0999-805-2045 · Chief: 0998-967-3104', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'BFP San Manuel Fire Station', meta: '0923-422-8868 · Fire & Rescue', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'TARELCO I Electric Cooperative', meta: 'Main (045) 931-1000 / 0947-993-0551 · San Manuel Area (045) 606-8901 · Moncada Area (045) 606-5324', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'San Manuel Municipal Water System (SMWS)', meta: '(045) 606-0372 · Moncada WD (045) 606-5407 / 0917-183-9637', category: 'Hotline', href: '#emergency-hotlines-directory' },
    { title: 'Tarlac PDRRMO & Nearest Hospitals', meta: 'PDRRMO 0908-887-2339 · Moncada District Hospital 0998-593-4277', category: 'Hotline', href: '#emergency-hotlines-directory' },
  ];

  const overlay = document.getElementById('global-search-modal');
  const input = document.getElementById('global-search-input');
  const resultsList = document.getElementById('global-search-results');
  const closeBtn = document.getElementById('global-search-close');
  const openBtn = document.getElementById('open-global-search');

  if (!overlay || !input || !resultsList) return;

  function renderResults(query) {
    const q = (query || '').trim().toLowerCase();
    const matches = q
      ? SEARCH_INDEX.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.meta.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
        ).slice(0, 12)
      : SEARCH_INDEX.slice(0, 8);

    resultsList.textContent = '';

    if (matches.length === 0) {
      const li = document.createElement('li');
      li.style.padding = '1rem';
      li.style.color = '#5c7468';
      li.textContent = `No verified San Manuel, Tarlac entries matched "${query}".`;
      resultsList.appendChild(li);
      return;
    }

    for (const item of matches) {
      const li = document.createElement('li');
      li.className = 'search-result-item';
      const a = document.createElement('a');
      a.href = item.href;

      const textWrap = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = item.title;
      strong.style.display = 'block';
      const small = document.createElement('small');
      small.textContent = item.meta;
      small.style.color = '#5c7468';
      textWrap.appendChild(strong);
      textWrap.appendChild(small);

      const cat = document.createElement('span');
      cat.className = 'search-result-cat';
      cat.textContent = item.category;

      a.appendChild(textWrap);
      a.appendChild(cat);
      a.addEventListener('click', () => {
        closeModal();
        if (item.brgy && typeof window.selectSanManuelBarangay === 'function') {
          window.selectSanManuelBarangay(item.brgy);
        }
      });

      li.appendChild(a);
      resultsList.appendChild(li);
    }
  }

  function openModal(initialQuery) {
    overlay.hidden = false;
    if (typeof initialQuery === 'string') input.value = initialQuery;
    renderResults(input.value);
    setTimeout(() => input.focus(), 10);
  }

  function closeModal() {
    overlay.hidden = true;
  }

  window.openBetterSanManuelSearch = openModal;

  if (openBtn) {
    openBtn.addEventListener('click', () => openModal(''));
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  input.addEventListener('input', () => renderResults(input.value));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay.hidden) openModal('');
      else closeModal();
    } else if (e.key === 'Escape' && !overlay.hidden) {
      closeModal();
    }
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('mobile-nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
