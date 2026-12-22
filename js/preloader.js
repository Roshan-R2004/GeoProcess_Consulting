/* Optical LiDAR Glass Preloader — plays once per browser session */
(() => {
  const curtain = document.getElementById('page-curtain');
  if (!curtain) return;

  const key = 'gp_preloader_seen';
  let seen = false;
  try {
    seen = window.sessionStorage.getItem(key) === '1';
    if (!seen) window.sessionStorage.setItem(key, '1');
  } catch (e) {
    // Ignore storage errors (restricted file:// or private browsing).
  }

  const finish = () => {
    if (!curtain.isConnected) return;
    curtain.setAttribute('aria-hidden', 'true');
    curtain.style.pointerEvents = 'none';
    curtain.style.display = 'none';
    document.body.removeAttribute('aria-busy');
    document.documentElement.classList.add('gp-preloader-seen');
  };

  if (seen || document.documentElement.classList.contains('gp-preloader-seen')) {
    finish();
    return;
  }

  const bar = document.getElementById('loader-bar');
  const percent = document.getElementById('loader-percent');
  const status = document.getElementById('loader-status');
  document.body.setAttribute('aria-busy', 'true');

  const setProgress = (value) => {
    const p = Math.max(0, Math.min(100, Math.round(value)));
    if (bar) bar.style.width = p + '%';
    if (percent) percent.textContent = String(p).padStart(3, '0') + '%';
    if (status) {
      status.textContent = p > 65
        ? 'LOCKING WGS84 SPATIAL DATUM...'
        : 'SYNCHRONIZING POINT-CLOUD TELEMETRY';
    }
  };

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setProgress(100);
    window.setTimeout(finish, 180);
    return;
  }

  const duration = 1250;
  const start = performance.now();
  const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  const tick = () => {
    const raw = Math.min(1, (performance.now() - start) / duration);
    const p = easeInOutQuad(raw) * 100;
    setProgress(p);
    if (raw < 1) {
      requestAnimationFrame(tick);
    } else {
      curtain.classList.add('is-opening');
      window.setTimeout(() => {
        curtain.classList.add('is-parting');
        window.setTimeout(() => {
          curtain.classList.add('is-fading');
          window.setTimeout(finish, 320);
        }, 900);
      }, 220);
    }
  };

  requestAnimationFrame(tick);
})();
