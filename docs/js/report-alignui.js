/* ==========================================================================
   Anan Research · AlignUI Live Theme / Accent / Radius / Language Bridge
   Runs inside all 4 deep-dive reports to stay 100% synced with the main blog
   (URL params, postMessage, and sandbox-safe localStorage).
   ========================================================================== */
(function () {
  const VALID_THEMES = ['light', 'paper', 'dark'];
  const VALID_ACCENTS = ['blue', 'orange', 'green', 'teal', 'neutral'];
  const VALID_RADII = ['small', 'medium', 'large'];

  function safeGet(key, fallback) {
    try {
      return window.localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Sandboxed iframe — ignore storage error cleanly
    }
  }

  function readQueryParams() {
    try {
      const p = new URLSearchParams(window.location.search);
      return {
        embed: p.get('embed') === '1',
        theme: p.get('theme'),
        accent: p.get('accent'),
        radius: p.get('radius'),
        lang: p.get('lang')
      };
    } catch (e) {
      return { embed: false, theme: null, accent: null, radius: null, lang: null };
    }
  }

  function updateThemeButtonLabel(theme) {
    const btn = document.getElementById('appbarThemeBtn');
    if (!btn) return;
    const labels = {
      light: '当前肤色：纯白 Light（点击切换暖纸 / 暗夜）',
      paper: '当前肤色：暖纸 Paper（点击切换暗夜 / 纯白）',
      dark: '当前肤色：暗夜 Dark（点击切换纯白 / 暖纸）'
    };
    btn.setAttribute('title', labels[theme] || labels.light);
    btn.setAttribute('data-skin-active', theme);
  }

  function applyAlignState(next, options) {
    const opts = options || {};
    const html = document.documentElement;

    if (next.theme && VALID_THEMES.includes(next.theme)) {
      html.setAttribute('data-theme', next.theme);
      safeSet('anan_theme', next.theme);
      // Keep legacy report theme storage aligned (dark vs light)
      safeSet('mui_portal_theme_v4', next.theme === 'dark' ? 'dark' : 'light');
      updateThemeButtonLabel(next.theme);
    }

    if (next.accent && VALID_ACCENTS.includes(next.accent)) {
      html.setAttribute('data-accent', next.accent);
      safeSet('anan_accent', next.accent);
    }

    if (next.radius && VALID_RADII.includes(next.radius)) {
      html.setAttribute('data-radius', next.radius);
      safeSet('anan_radius', next.radius);
    }

    if (next.lang === 'zh' || next.lang === 'en') {
      safeSet('anan_lang', next.lang);
      const targetBtn = document.getElementById(next.lang === 'en' ? 'langEnBtn' : 'langZhBtn');
      if (targetBtn && !targetBtn.classList.contains('active')) {
        try { targetBtn.click(); } catch (e) {}
      }
    }

    if (!opts.skipRedraw) {
      // Notify any report charts listening to resize / theme updates
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    }
  }

  function init() {
    const q = readQueryParams();
    let isFramed = q.embed;
    try {
      if (window.self !== window.top) isFramed = true;
    } catch (e) {
      isFramed = true;
    }
    if (isFramed) {
      document.documentElement.classList.add('is-embedded');
    }

    const initialTheme = VALID_THEMES.includes(q.theme) ? q.theme : safeGet('anan_theme', 'light');
    const initialAccent = VALID_ACCENTS.includes(q.accent) ? q.accent : safeGet('anan_accent', 'blue');
    const initialRadius = VALID_RADII.includes(q.radius) ? q.radius : safeGet('anan_radius', 'medium');
    const initialLang = (q.lang === 'zh' || q.lang === 'en') ? q.lang : safeGet('anan_lang', 'zh');

    // Apply immediately and once more after DOM scripts initialize so legacy report init doesn't override
    applyAlignState({ theme: initialTheme, accent: initialAccent, radius: initialRadius, lang: initialLang }, { skipRedraw: true });
    setTimeout(() => {
      applyAlignState({ theme: initialTheme, accent: initialAccent, radius: initialRadius, lang: initialLang });
    }, 60);

    // Fix legacy relative breadcrumb links (../../index.html -> ../index.html)
    document.querySelectorAll('a[href="../../index.html"]').forEach(a => {
      a.setAttribute('href', '../index.html');
    });

    // When opened standalone in a new tab, add a crisp AlignUI "← 返回博客" pill
    if (!isFramed) {
      const appbarLeft = document.querySelector('.appbar-left');
      if (appbarLeft && !document.getElementById('anan-standalone-back')) {
        const back = document.createElement('a');
        back.id = 'anan-standalone-back';
        back.className = 'anan-home-back-btn';
        back.href = '../index.html';
        back.textContent = initialLang === 'en' ? '← Anan Blog' : '← 返回博客';
        appbarLeft.insertBefore(back, appbarLeft.firstChild);
      }
    }

    // Upgrade report theme button to cycle all 3 AlignUI skins (Light -> Paper -> Dark)
    const themeBtn = document.getElementById('appbarThemeBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        const curr = document.documentElement.getAttribute('data-theme') || 'light';
        const nextIdx = (VALID_THEMES.indexOf(curr) + 1) % VALID_THEMES.length;
        const nextTheme = VALID_THEMES[nextIdx];
        applyAlignState({ theme: nextTheme });
        try {
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'anan-report-theme', theme: nextTheme }, '*');
          }
        } catch (e) {}
      }, true);
    }

    // Listen to live sync messages from the main Anan Research blog
    window.addEventListener('message', function (ev) {
      const data = ev && ev.data;
      if (!data || data.type !== 'anan-sync') return;
      applyAlignState(data);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
