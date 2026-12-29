/* ==========================================================================
   Student-Safe Ad Slot Manager (Adsterra Banner Units)
   - Only mounts on Home, Analytics, and Result screens (NEVER in Live Exam)
   - Uses isolated iframe srcdoc so atOptions / document.write never clash
     with SPA re-renders or hijack the top window.
   ========================================================================== */

window.TETAds = (function () {
  const SLOTS = {
    banner_320x50: {
      enabled: true,
      key: '69704088aa9e8f210b4b431e56b8bbe9',
      src: 'https://bauval.org/22/69704088aa9e8f210b4b431e56b8bbe9',
      width: 320,
      height: 50
    },
    banner_300x250: {
      enabled: true,
      key: '087850ba99ea4ff39a5bf0b4b7bb4ae9',
      src: 'https://bauval.org/22/087850ba99ea4ff39a5bf0b4b7bb4ae9',
      width: 300,
      height: 250
    }
  };

  function resolveSlot(preferred) {
    if (preferred === 'result_banner') {
      return SLOTS.banner_300x250.enabled ? SLOTS.banner_300x250 : SLOTS.banner_320x50;
    }
    return SLOTS[preferred] || null;
  }

  function buildSrcDoc(cfg) {
    const optsJson = JSON.stringify({
      key: cfg.key,
      format: 'iframe',
      height: cfg.height,
      width: cfg.width,
      params: {}
    });
    return (
      '<!DOCTYPE html><html><head><meta charset="utf-8" />' +
      '<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;align-items:center;justify-content:center;}</style>' +
      '</head><body>' +
      '<script>atOptions = ' + optsJson + ';<\/script>' +
      '<script data-cfasync="false" src="' + cfg.src + '"><\/script>' +
      '</body></html>'
    );
  }

  function mount(container, slotKey) {
    if (!container) return;
    if (container.closest && container.closest('#examOverlay')) return; // 100% ad-free live exam
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

    const cfg = resolveSlot(slotKey);
    if (!cfg || !cfg.enabled || !cfg.key || !cfg.src) return;

    const prev = container.querySelector('.ad-slot-card');
    if (prev) prev.remove();

    const wrap = document.createElement('aside');
    wrap.className = 'ad-slot-card';
    wrap.setAttribute('aria-label', 'જાહેરાત');

    const lbl = document.createElement('span');
    lbl.className = 'ad-slot-label';
    lbl.textContent = 'જાહેરાત';
    wrap.appendChild(lbl);

    const frameBox = document.createElement('div');
    frameBox.className = 'ad-slot-frame-wrap';
    frameBox.style.width = `${cfg.width}px`;
    frameBox.style.height = `${cfg.height}px`;

    const iframe = document.createElement('iframe');
    iframe.title = 'Advertisement';
    iframe.width = String(cfg.width);
    iframe.height = String(cfg.height);
    iframe.frameBorder = '0';
    iframe.scrolling = 'no';
    iframe.loading = 'lazy';
    iframe.setAttribute('referrerpolicy', 'origin-when-cross-origin');
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms');
    iframe.srcdoc = buildSrcDoc(cfg);

    frameBox.appendChild(iframe);
    wrap.appendChild(frameBox);
    container.appendChild(wrap);
  }

  return { mount, SLOTS };
})();
