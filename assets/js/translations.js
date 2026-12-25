'use strict';

/**
 * BetterSanManuel EN / FIL / ILO Language Switcher
 * Supports English (en), Filipino (fil), and Ilocano (ilo) — native languages of San Manuel, Tarlac.
 */
(function initTranslations() {
  const translations = {
    en: {
      'nav-about': 'About',
      'nav-services': 'Services',
      'nav-transparency': 'Transparency',
      'nav-barangays': 'Barangays',
      'nav-gis': 'GIS Map',
      'nav-hotlines': 'Hotlines',
      'hero-eyebrow': 'Municipality of San Manuel, Tarlac · Region III · ZIP 2309',
      'hero-welcome': 'Welcome to San Manuel, Tarlac',
      'hero-subtitle': 'Logistics Hub of the North — the northernmost gateway of Tarlac Province. Explore verified citizen services, 15-barangay open data, BLGF fiscal transparency, and live emergency hotlines.',
      'hero-cta-services': 'Explore Services',
      'hero-cta-transparency': 'Public Transparency',
      'mayors-kicker': 'Civic Heritage',
      'mayors-title': 'Historical Mayors of San Manuel, Tarlac',
      'mayors-lead': 'Chronological record of municipal chief executives from 1931 to the incumbent 2025–2028 administration.',
      'history-kicker': 'Local Heritage',
      'history-title': 'Brief History of San Manuel, Tarlac',
      'history-lead': 'From Barrio San Jose under Moncada to a 1st Class Municipality and the Logistics Hub of the North.',
    },
    fil: {
      'nav-about': 'Tungkol',
      'nav-services': 'Serbisyo',
      'nav-transparency': 'Transparensiya',
      'nav-barangays': 'Mga Barangay',
      'nav-gis': 'Mapa (GIS)',
      'nav-hotlines': 'Hotlines',
      'hero-eyebrow': 'Bayan ng San Manuel, Tarlac · Rehiyon III · ZIP 2309',
      'hero-welcome': 'Maligayang Pagdating sa San Manuel, Tarlac',
      'hero-subtitle': 'Logistics Hub of the North — pinakahilagang pintuan ng Lalawigan ng Tarlac. Tuklasin ang mga beripikadong serbisyo, datos ng 15 barangay, ulat-pananalapi ng BLGF, at mga hotline.',
      'hero-cta-services': 'Mga Serbisyo',
      'hero-cta-transparency': 'Transparensiya',
      'mayors-kicker': 'Kasaysayang Sibiko',
      'mayors-title': 'Mga Naging Alkalde ng San Manuel, Tarlac',
      'mayors-lead': 'Kronolohikal na tala ng mga Punong Bayan mula 1931 hanggang sa kasalukuyang administrasyong 2025–2028.',
      'history-kicker': 'Pamanang Lokal',
      'history-title': 'Maikling Kasaysayan ng San Manuel, Tarlac',
      'history-lead': 'Mula Barrio San Jose ng Moncada hanggang maging 1st Class na Bayan at Logistics Hub of the North.',
    },
    ilo: {
      'nav-about': 'Maipapan',
      'nav-services': 'Serbisio',
      'nav-transparency': 'Transparensia',
      'nav-barangays': 'Barangay',
      'nav-gis': 'Mapa (GIS)',
      'nav-hotlines': 'Hotlines',
      'hero-eyebrow': 'Ili ti San Manuel, Tarlac · Rehion III · ZIP 2309',
      'hero-welcome': 'Naragsak nga Isasangbay iti San Manuel, Tarlac',
      'hero-subtitle': 'Logistics Hub of the North — kaamiananan a ruangan ti Probinsia ti Tarlac. Kitaen dagiti beripikado a serbisio, datos dagiti 15 a barangay, transparensia ti BLGF, ken hotlines.',
      'hero-cta-services': 'Kitaen dagiti Serbisio',
      'hero-cta-transparency': 'Transparensia ti Publiko',
      'mayors-kicker': 'Pakasaritaan ti Ili',
      'mayors-title': 'Dagiti Nagbalin a Mayor ti San Manuel, Tarlac',
      'mayors-lead': 'Kronolohikal a listaan dagiti Mayor ti ili manipud 1931 agingga iti agdama a termino a 2025–2028.',
      'history-kicker': 'Tawid ti Ili',
      'history-title': 'Ababa a Pakasaritaan ti San Manuel, Tarlac',
      'history-lead': 'Manipud Barrio San Jose iti sidong ti Moncada agingga a nagbalin a 1st Class nga Ili ken Logistics Hub of the North.',
    },
  };

  const phraseTranslations = {
    fil: {
      'Incumbent (2019–Present)': 'Kasalukuyang Alkalde (2019–Kasalukuyan)',
      'Post-War Era': 'Panahon Pagkatapos ng Digmaan',
      'Pre-1900s (Barrio San Jose)': 'Bago ang 1900s (Barrio San Jose)',
      '1909 (Municipal Independence)': '1909 (Pagsasarili Bilang Bayan)',
      '1918 (First Census as a Town)': '1918 (Unang Senso Bilang Bayan)',
      '1931–1945 (Commonwealth & Wartime Era)': '1931–1945 (Panahon ng Komonwelt at Digmaan)',
      '2000–2020 (Growth & Mais Festival)': '2000–2020 (Pag-unlad at Mais Festival)',
      '2024–2026 (1st Class Elevation)': '2024–2026 (Pagtaas sa 1st Class)',
    },
    ilo: {
      'Incumbent (2019–Present)': 'Agdama a Mayor (2019–Agdama)',
      'Post-War Era': 'Kalpasan ti Gubat',
      'Pre-1900s (Barrio San Jose)': 'Sakbay ti 1900s (Barrio San Jose)',
      '1909 (Municipal Independence)': '1909 (Panagwaywayas kas Ili)',
      '1918 (First Census as a Town)': '1918 (Umuna a Senso kas Ili)',
      '1931–1945 (Commonwealth & Wartime Era)': '1931–1945 (Panawen ti Commonwealth ken Gubat)',
      '2000–2020 (Growth & Mais Festival)': '2000–2020 (Panagdur-as ken Mais Festival)',
      '2024–2026 (1st Class Elevation)': '2024–2026 (Panagngato iti 1st Class)',
    },
  };

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang === 'en' ? 'en' : lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-phrase]').forEach((el) => {
      const base = el.getAttribute('data-i18n-phrase');
      if (lang === 'en') {
        el.textContent = base;
      } else {
        const mapped = phraseTranslations[lang] && phraseTranslations[lang][base];
        el.textContent = mapped || base;
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try {
      localStorage.setItem('bsm_lang', lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang') || 'en');
    });
  });

  let saved = 'en';
  try {
    saved = localStorage.getItem('bsm_lang') || 'en';
  } catch (_) {
    saved = 'en';
  }
  if (!translations[saved]) saved = 'en';
  applyLanguage(saved);

  window.setBetterSanManuelLang = applyLanguage;
})();
