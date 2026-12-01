/* ==========================================================================
   王安安数据中心 · 全站统一头部菜单脚本 (1:1 Homepage Header)
   所有非首页页面引入 site-header.css + site-header.js 即可永久与首页保持一致
   ========================================================================== */
(function () {
  var path = (window.location.pathname || '').replace(/\\/g, '/');
  var inReports = path.indexOf('/reports/') !== -1;
  var base = inReports ? '../' : './';
  var isReportPage = !!(document.getElementById('muiSidebar') || document.querySelector('header.mui-appbar'));

  if (isReportPage) {
    document.documentElement.classList.add('sh-is-report');
  }

  function safeGet(k, fb) { try { return window.localStorage.getItem(k) || fb; } catch (e) { return fb; } }
  function safeSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }

  function isEn() {
    var l = (document.documentElement.getAttribute('lang') || document.documentElement.getAttribute('data-lang') || safeGet('anan_lang', 'zh')).toLowerCase();
    return l.indexOf('en') === 0;
  }

  function isDark() {
    return (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
  }

  var MOON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var SUN_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var LOGO_SVG = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none"><rect x="2" y="2.5" width="4.5" height="11" rx="1.5" fill="currentColor"/><rect x="9.5" y="2.5" width="4.5" height="6.5" rx="1.5" fill="currentColor" opacity="0.72"/><circle cx="11.75" cy="11.75" r="1.75" fill="#ffffff"/></svg>';
  var CHEV_SVG = '<svg class="sh-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>';
  var ARROW_NE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';
  var SEARCH_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var MENU_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';

  var curFile = path.split('/').pop() || 'index.html';

  function buildHeaderHTML(preserved) {
    var activeBlocks = (curFile === 'blocks.html' || curFile === 'google-executives.html') ? ' is-active' : '';
    return '' +
      '<div class="sh-inner">' +
        '<div class="sh-left">' +
          (preserved.sidebarBtn ? '<span id="sh-sidebar-slot"></span>' : '') +
          '<a href="' + base + 'index.html" class="sh-brand">' +
            '<span class="sh-brand-mark" aria-hidden="true">' + LOGO_SVG + '</span>' +
            '<span class="sh-brand-name brand-name" data-sh-zh="王安安" data-sh-en="Anan">王安安</span>' +
          '</a>' +
        '</div>' +

        '<nav class="sh-nav" aria-label="主导航">' +
          '<div class="sh-nav-item">' +
            '<button type="button" class="sh-nav-link" data-sh-dd>' +
              '<span data-sh-zh="研究专栏" data-sh-en="Research">研究专栏</span>' + CHEV_SVG +
            '</button>' +
            '<div class="sh-dropdown">' +
              '<a href="' + base + 'google-executives.html?company=on" class="sh-dd-item">' +
                '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></span>' +
                '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="公司与产品拆解" data-sh-en="Company &amp; Products">公司与产品拆解</span><span class="sh-dd-desc" data-sh-zh="昂跑 11 大爆款矩阵与 66.9% 毛利经济学" data-sh-en="On Holding 11 blockbusters &amp; 66.9% gross margin">昂跑 11 大爆款矩阵与 66.9% 毛利经济学</span></span>' +
              '</a>' +
              '<a href="' + base + 'google-executives.html?company=google" class="sh-dd-item">' +
                '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>' +
                '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="高管全景图谱" data-sh-en="Executive Power Map">高管全景图谱</span><span class="sh-dd-desc" data-sh-zh="Alphabet 20 大核心高管权力版图与资本配置" data-sh-en="Alphabet 20 senior executives &amp; capital allocation">Alphabet 20 大核心高管权力版图与资本配置</span></span>' +
              '</a>' +
              '<a href="' + base + 'google-executives.html?company=altria" class="sh-dd-item">' +
                '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></span>' +
                '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="企业文化与组织" data-sh-en="Culture &amp; Org">企业文化与组织</span><span class="sh-dd-desc" data-sh-zh="奥驰亚 5,900 人极简中台与 57 年股息复利" data-sh-en="Altria 5,900-staff lean hub &amp; 57-yr dividend">奥驰亚 5,900 人极简中台与 57 年股息复利</span></span>' +
              '</a>' +
              '<a href="' + base + 'google-executives.html?company=apple" class="sh-dd-item">' +
                '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg></span>' +
                '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="领袖专论与框架" data-sh-en="Founders &amp; Framework">领袖专论与框架</span><span class="sh-dd-desc" data-sh-zh="乔布斯全栈闭环、2×2 救亡与商业复利遗产" data-sh-en="Steve Jobs Whole Widget &amp; compounding legacy">乔布斯全栈闭环、2×2 救亡与商业复利遗产</span></span>' +
              '</a>' +
            '</div>' +
          '</div>' +

          '<a href="' + base + 'blocks.html" class="sh-nav-link' + activeBlocks + '" data-sh-zh="研报库" data-sh-en="Blocks">研报库</a>' +
          '<a href="' + base + 'index.html#coverage" class="sh-nav-link" data-sh-zh="研究覆盖" data-sh-en="Coverage">研究覆盖</a>' +
          '<a href="' + base + 'index.html#principles" class="sh-nav-link" data-sh-zh="核查原则" data-sh-en="Principles">核查原则</a>' +

          '<div class="sh-nav-item">' +
            '<button type="button" class="sh-nav-link" data-sh-dd>' +
              '<span data-sh-zh="更多档案" data-sh-en="Resources">更多档案</span>' + CHEV_SVG +
            '</button>' +
            '<div class="sh-dropdown">' +
              '<a href="' + base + 'index.html#showcase" class="sh-dd-item">' +
                '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/></svg></span>' +
                '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="公司拆解工作台" data-sh-en="Research Workbench">公司拆解工作台</span><span class="sh-dd-desc" data-sh-zh="浏览 4 大专题的交互式研报卡片" data-sh-en="Browse interactive research cards across 4 pillars">浏览 4 大专题的交互式研报卡片</span></span>' +
              '</a>' +
              '<a href="' + base + 'blocks.html" class="sh-dd-item">' +
                '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M9 12h12"/></svg></span>' +
                '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="全部公司与研报库" data-sh-en="All Companies &amp; Reports">全部公司与研报库</span><span class="sh-dd-desc" data-sh-zh="按研究维度与公司浏览全部已上传研报" data-sh-en="Browse all uploaded reports by dimension &amp; company">按研究维度与公司浏览全部已上传研报</span></span>' +
              '</a>' +
              '<a href="' + base + 'index.html#customizer-section" class="sh-dd-item">' +
                '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>' +
                '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="订阅与外观定制" data-sh-en="Newsletter &amp; Skins">订阅与外观定制</span><span class="sh-dd-desc" data-sh-zh="订阅季度研究备忘录与主题切换" data-sh-en="Quarterly research memos &amp; reading themes">订阅季度研究备忘录与主题切换</span></span>' +
              '</a>' +
            '</div>' +
          '</div>' +
        '</nav>' +

        '<div class="sh-actions">' +
          (preserved.searchWrap
            ? '<span id="sh-search-slot"></span>'
            : '<a href="' + base + 'blocks.html" class="sh-search-pill"><span style="display:inline-flex;align-items:center;gap:6px;">' + SEARCH_SVG + '<span data-sh-zh="快速搜索..." data-sh-en="Quick search...">快速搜索...</span></span><span class="sh-kbd">/</span></a>') +
          (preserved.langGroup
            ? '<span id="sh-lang-slot"></span>'
            : '<button type="button" class="sh-lang-btn" id="sh-lang-toggle" aria-label="中英文切换">EN</button>') +
          '<button type="button" class="sh-theme-btn" id="sh-theme-toggle" aria-label="切换白天/夜晚模式" title="切换白天 / 夜晚模式">' + MOON_SVG + '</button>' +
          (preserved.appbarThemeBtn ? '<span id="sh-hidden-theme-slot" style="display:none;"></span>' : '') +
          '<button type="button" class="sh-mobile-btn" id="sh-menu-open" aria-label="打开导航菜单">' + MENU_SVG + '</button>' +
        '</div>' +
      '</div>';
  }

  function buildMobileMenuHTML() {
    var rows = [
      [base + 'google-executives.html?company=on', '公司与产品拆解', 'Company &amp; Products', '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>'],
      [base + 'google-executives.html?company=google', '高管全景图谱', 'Executive Power Map', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>'],
      [base + 'google-executives.html?company=altria', '企业文化与组织', 'Culture &amp; Org', '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'],
      [base + 'google-executives.html?company=apple', '领袖专论与框架', 'Founders &amp; Framework', '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'],
      [base + 'blocks.html', '研报库', 'Blocks', '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M9 12h12"/>'],
      [base + 'index.html#showcase', '公司拆解工作台', 'Research Workbench', '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/>'],
      [base + 'index.html#coverage', '研究覆盖', 'Coverage', '<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>'],
      [base + 'index.html#principles', '核查原则', 'Principles', '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>']
    ];
    var list = rows.map(function (r) {
      return '<a href="' + r[0] + '" class="sh-fs-row">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + r[3] + '</svg>' +
        '<span data-sh-zh="' + r[1] + '" data-sh-en="' + r[2] + '">' + r[1] + '</span>' +
        ARROW_NE +
      '</a>';
    }).join('');

    return '' +
      '<div class="sh-fs-top">' +
        '<a href="' + base + 'index.html" class="sh-brand">' +
          '<span class="sh-brand-mark" aria-hidden="true">' + LOGO_SVG + '</span>' +
          '<span class="sh-brand-name brand-name" data-sh-zh="王安安" data-sh-en="Anan">王安安</span>' +
        '</a>' +
        '<div class="sh-fs-top-right">' +
          '<button type="button" class="sh-lang-btn" id="sh-fs-lang-toggle">EN</button>' +
          '<button type="button" class="sh-fs-close" id="sh-menu-close" aria-label="关闭导航菜单">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="sh-fs-body">' + list + '</div>' +
      '<div class="sh-fs-foot">' +
        '<a href="https://github.com/antuotuo3000/Anan" target="_blank" rel="noopener" aria-label="GitHub" class="sh-fs-gh">' +
          '<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1-.07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" fill="currentColor"/></svg>' +
        '</a>' +
        '<p class="sh-fs-copy">© 2026 王安安数据中心.<br>All rights reserved.</p>' +
      '</div>';
  }

  function init() {
    var existingHeader = document.querySelector('header.site-header, header.mui-appbar');
    if (!existingHeader) return;

    // Remove legacy top announcement bar on sub-pages so header matches homepage cleanly
    var ann = document.querySelector('.announcement-bar');
    if (ann) ann.style.display = 'none';

    // Remove any legacy duplicate mobile fullscreen menus on sub-pages
    document.querySelectorAll('.anan-fs-menu').forEach(function (el) { el.remove(); });

    // Preserve interactive elements on MUI report pages so existing scripts never break
    var preserved = {
      sidebarBtn: existingHeader.querySelector('#sidebarToggleBtn'),
      searchWrap: existingHeader.querySelector('.quick-search-wrap'),
      langGroup: existingHeader.querySelector('#langSwitchGroup'),
      appbarThemeBtn: existingHeader.querySelector('#appbarThemeBtn')
    };

    existingHeader.classList.add('sh-unified');
    existingHeader.innerHTML = buildHeaderHTML(preserved);

    if (preserved.sidebarBtn) {
      var sSlot = existingHeader.querySelector('#sh-sidebar-slot');
      if (sSlot) sSlot.replaceWith(preserved.sidebarBtn);
    }
    if (preserved.searchWrap) {
      var qSlot = existingHeader.querySelector('#sh-search-slot');
      if (qSlot) {
        if (!preserved.searchWrap.querySelector('.sh-search-ico')) {
          var ico = document.createElement('span');
          ico.className = 'sh-search-ico';
          ico.innerHTML = SEARCH_SVG;
          preserved.searchWrap.insertBefore(ico, preserved.searchWrap.firstChild);
        }
        qSlot.replaceWith(preserved.searchWrap);
      }
    }
    if (preserved.langGroup) {
      var lSlot = existingHeader.querySelector('#sh-lang-slot');
      if (lSlot) lSlot.replaceWith(preserved.langGroup);
      // Normalize button text to 中 / EN
      var zhB = document.getElementById('langZhBtn');
      var enB = document.getElementById('langEnBtn');
      if (zhB) zhB.textContent = '中';
      if (enB) enB.textContent = 'EN';
    }
    if (preserved.appbarThemeBtn) {
      var tSlot = existingHeader.querySelector('#sh-hidden-theme-slot');
      if (tSlot) tSlot.appendChild(preserved.appbarThemeBtn);
    }

    // Mount unified mobile fullscreen menu
    var fsMenu = document.createElement('div');
    fsMenu.className = 'sh-fs-menu';
    fsMenu.id = 'sh-fs-menu';
    fsMenu.setAttribute('role', 'dialog');
    fsMenu.setAttribute('aria-modal', 'true');
    fsMenu.setAttribute('aria-hidden', 'true');
    fsMenu.innerHTML = buildMobileMenuHTML();
    document.body.appendChild(fsMenu);

    function syncUI() {
      var en = isEn();
      document.querySelectorAll('[data-sh-zh]').forEach(function (el) {
        el.textContent = en ? el.getAttribute('data-sh-en') : el.getAttribute('data-sh-zh');
      });
      var zhB = document.getElementById('langZhBtn');
      var enB = document.getElementById('langEnBtn');
      if (zhB) zhB.textContent = '中';
      if (enB) enB.textContent = 'EN';

      var label = en ? '中' : 'EN';
      var lBtn = document.getElementById('sh-lang-toggle');
      var fsLBtn = document.getElementById('sh-fs-lang-toggle');
      if (lBtn) lBtn.textContent = label;
      if (fsLBtn) fsLBtn.textContent = label;

      var tBtn = document.getElementById('sh-theme-toggle');
      if (tBtn) tBtn.innerHTML = isDark() ? SUN_SVG : MOON_SVG;
    }

    function toggleLang() {
      var en = isEn();
      var zhB = document.getElementById('langZhBtn');
      var enB = document.getElementById('langEnBtn');
      if (zhB && enB) {
        (en ? zhB : enB).click();
      } else {
        var next = en ? 'zh' : 'en';
        safeSet('anan_lang', next);
        document.documentElement.setAttribute('lang', next === 'en' ? 'en' : 'zh-CN');
        document.documentElement.setAttribute('data-lang', next);
        window.dispatchEvent(new CustomEvent('anan:langchange', { detail: { lang: next } }));
      }
      setTimeout(syncUI, 0);
    }

    function toggleTheme() {
      var next = isDark() ? 'light' : 'dark';
      var lightB = document.getElementById('sideThemeLightBtn');
      var darkB = document.getElementById('sideThemeDarkBtn');
      if (lightB && darkB) {
        (next === 'dark' ? darkB : lightB).click();
      } else {
        safeSet('anan_theme', next);
        document.documentElement.setAttribute('data-theme', next);
        window.dispatchEvent(new CustomEvent('anan:themechange', { detail: { theme: next } }));
      }
      setTimeout(syncUI, 0);
    }

    var lBtn = document.getElementById('sh-lang-toggle');
    if (lBtn) lBtn.addEventListener('click', toggleLang);
    var fsLBtn = document.getElementById('sh-fs-lang-toggle');
    if (fsLBtn) fsLBtn.addEventListener('click', toggleLang);

    var tBtn = document.getElementById('sh-theme-toggle');
    if (tBtn) tBtn.addEventListener('click', toggleTheme);

    function setMenu(open) {
      fsMenu.classList.toggle('is-open', open);
      fsMenu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    }
    var openBtn = document.getElementById('sh-menu-open');
    var closeBtn = document.getElementById('sh-menu-close');
    if (openBtn) openBtn.addEventListener('click', function () { setMenu(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

    // Dropdown click toggle for touch devices
    existingHeader.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-sh-dd]');
      if (btn) {
        e.preventDefault();
        var item = btn.closest('.sh-nav-item');
        var wasOpen = item.classList.contains('is-open');
        existingHeader.querySelectorAll('.sh-nav-item.is-open').forEach(function (n) { n.classList.remove('is-open'); });
        if (!wasOpen) item.classList.add('is-open');
      }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('header.sh-unified .sh-nav-item')) {
        existingHeader.querySelectorAll('.sh-nav-item.is-open').forEach(function (n) { n.classList.remove('is-open'); });
      }
    });

    window.addEventListener('scroll', function () {
      existingHeader.classList.toggle('sh-scrolled', window.scrollY > 8);
    }, { passive: true });

    new MutationObserver(syncUI).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'data-lang', 'data-theme']
    });

    syncUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
