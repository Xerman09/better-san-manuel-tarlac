'use strict';

/**
 * BetterSanManuel — Official LGU Facebook Page Plugin Helper
 * Responsively adjusts iframe width for https://www.facebook.com/LGUSanManuelTarlac
 */
(function initFbFeed() {
  const iframe = document.getElementById('lgu-fb-iframe');
  const wrap = document.getElementById('lgu-fb-wrap');
  if (!iframe || !wrap) return;

  const PAGE_URL = 'https://www.facebook.com/LGUSanManuelTarlac';

  function updateWidth() {
    const w = Math.max(280, Math.min(500, Math.floor(wrap.clientWidth || 500)));
    const src =
      `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(PAGE_URL)}` +
      `&tabs=timeline&width=${w}&height=500&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;
    if (iframe.getAttribute('src') !== src) {
      iframe.setAttribute('src', src);
    }
  }

  updateWidth();
})();
