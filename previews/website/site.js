(function () {
  const PAGE = document.body.dataset.page || 'home';

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', href: './index.html' },
    { id: 'features', label: 'Features', href: './features.html' },
    { id: 'pricing', label: 'Pricing', href: './pricing.html' },
    { id: 'about', label: 'About', href: './about.html' },
    { id: 'contact', label: 'Contact', href: './contact.html' }
  ];

  function renderHeader() {
    const mount = document.getElementById('ws-header-mount');
    if (!mount) return;
    mount.innerHTML = `
      <header class="ws-header">
        <div class="ws-container ws-nav-bar">
          <a class="ws-brand" href="./index.html" aria-label="Smashi Home">
            <img src="../../assets/brand/owner-reference/Smashi-logo.png" alt="Smashi emblem">
            <span class="ws-brand__text">
              <span class="ws-brand__name">Smashi</span>
              <span class="ws-brand__tagline">PLAY <b>&bull;</b> CONNECT <b>&bull;</b> GROW</span>
            </span>
          </a>

          <nav aria-label="Primary website navigation">
            <ul class="ws-nav-links">
              ${NAV_ITEMS.map((item) => `
                <li>
                  <a class="ws-nav-link ${item.id === PAGE ? 'is-active' : ''}" href="${item.href}" ${item.id === PAGE ? 'aria-current="page"' : ''}>${item.label}</a>
                </li>
              `).join('')}
            </ul>
          </nav>

          <div class="ws-nav-actions">
            <a class="ws-btn-login" href="../login.html">Log In</a>
            <a class="ws-btn-primary ws-btn-primary--nav" href="../signup.html">
              <span>Start Free</span>
              <span class="ui-icon" data-lucide="arrow-right" style="--icon-size:15px;" aria-hidden="true"></span>
            </a>
          </div>

          <button type="button" class="ws-menu-toggle" id="ws-menu-toggle" aria-expanded="false" aria-controls="ws-mobile-drawer" aria-label="Toggle navigation menu">
            <span class="ui-icon" data-lucide="menu" aria-hidden="true"></span>
          </button>
        </div>

        <div class="ws-mobile-drawer" id="ws-mobile-drawer">
          <div class="ws-container">
            <div class="ws-mobile-links">
              ${NAV_ITEMS.map((item) => `
                <a class="${item.id === PAGE ? 'is-active' : ''}" href="${item.href}">${item.label}</a>
              `).join('')}
            </div>
            <div class="ws-mobile-actions">
              <a class="ws-btn-login" href="../login.html" style="min-height:46px;">Log In</a>
              <a class="ws-btn-primary" href="../signup.html" style="min-height:46px;font-size:0.875rem;">Start Free</a>
            </div>
          </div>
        </div>
      </header>
    `;

    const toggle = document.getElementById('ws-menu-toggle');
    const drawer = document.getElementById('ws-mobile-drawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const open = drawer.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          drawer.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById('ws-footer-mount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="ws-footer">
        <div class="ws-container">
          <div class="ws-footer-grid">
            <div style="display:grid;gap:12px;align-content:start;">
              <a class="ws-brand" href="./index.html">
                <img src="../../assets/brand/owner-reference/Smashi-logo.png" alt="Smashi emblem">
                <span class="ws-brand__text">
                  <span class="ws-brand__name">Smashi</span>
                  <span class="ws-brand__tagline">PLAY <b>&bull;</b> CONNECT <b>&bull;</b> GROW</span>
                </span>
              </a>
              <p class="ws-p" style="font-size:0.84375rem;max-width:34ch;">
                AI-assisted badminton training planner, live court runner, and group session companion across Web, iOS, and Android.
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <button type="button" class="ws-store-badge" data-open-download style="min-height:38px;padding:4px 12px;">
                  <span class="ui-icon" data-lucide="smartphone" style="--icon-size:15px;color:var(--mint);" aria-hidden="true"></span>
                  <span style="font-size:0.75rem;font-weight:700;">iOS &amp; Android App</span>
                </button>
              </div>
            </div>

            <div class="ws-footer-col">
              <h4>Website</h4>
              <ul class="ws-footer-links">
                <li><a href="./index.html">Home</a></li>
                <li><a href="./features.html">Features</a></li>
                <li><a href="./pricing.html">Pricing</a></li>
                <li><a href="./about.html">About Smashi</a></li>
                <li><a href="./contact.html">Contact &amp; Support</a></li>
              </ul>
            </div>

            <div class="ws-footer-col">
              <h4>Web &amp; Mobile App</h4>
              <ul class="ws-footer-links">
                <li><a href="../signup.html">Create Free Account</a></li>
                <li><a href="../login.html">Log In to Web App</a></li>
                <li><a href="../home.html">App Dashboard Preview</a></li>
                <li><a href="../design-training.html">Design a Training</a></li>
                <li><button type="button" data-open-download>Download iOS / Android</button></li>
              </ul>
            </div>

            <div class="ws-footer-col">
              <h4>Legal &amp; Brand</h4>
              <ul class="ws-footer-links">
                <li><a href="./legal.html#privacy">Privacy Policy</a></li>
                <li><a href="./legal.html#terms">Terms of Service</a></li>
                <li><a href="../brand-icons.html">Brand Colors &amp; Icons</a></li>
                <li><a href="../../index.html">Design Prototype Hub</a></li>
              </ul>
            </div>
          </div>

          <div class="ws-footer-bottom">
            <span>&copy; 2026 Smashi &middot; PLAY &bull; CONNECT &bull; GROW</span>
            <span>Website Design Proposal &middot; Fixed Smashi Dark Palette</span>
          </div>
        </div>
      </footer>

      <dialog class="ws-dialog" id="ws-download-dialog" aria-labelledby="ws-dl-title">
        <div class="ws-dialog__inner">
          <div class="ws-dialog__head">
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="../../assets/app-icon/app-icon-1024.png" alt="Smashi app icon" style="width:46px;height:46px;border-radius:12px;border:1px solid var(--border-mint);">
              <div>
                <h3 class="ws-h3" id="ws-dl-title">Get Smashi on Web &amp; Mobile</h3>
                <p class="ws-p" style="font-size:0.78125rem;">One account across Web, iOS, and Android</p>
              </div>
            </div>
            <button type="button" class="ws-icon-close" id="ws-dl-close" aria-label="Close download modal">
              <span class="ui-icon" data-lucide="x" style="--icon-size:18px;" aria-hidden="true"></span>
            </button>
          </div>

          <p class="ws-p" style="font-size:0.875rem;">
            Start building and running badminton training sessions immediately in your browser, or preview the mobile experience below.
          </p>

          <div style="display:grid;gap:10px;">
            <a class="ws-btn-primary" href="../signup.html" style="width:100%;">
              <span>Start Free on Web Now</span>
              <span class="ui-icon" data-lucide="arrow-right" style="--icon-size:16px;" aria-hidden="true"></span>
            </a>
            <a class="ws-btn-secondary" href="../splash-halo.html?flow=1" style="width:100%;">
              <span class="ui-icon" data-lucide="smartphone" style="--icon-size:16px;" aria-hidden="true"></span>
              <span>Preview Mobile App Flow (iOS / Android)</span>
            </a>
          </div>

          <div style="padding-top:10px;border-top:1px solid rgba(247,250,249,0.12);font-size:0.75rem;color:var(--text-muted);">
            Store distribution links (Apple App Store &amp; Google Play) connect here once mobile builds publish.
          </div>
        </div>
      </dialog>
    `;

    const dialog = document.getElementById('ws-download-dialog');
    const closeBtn = document.getElementById('ws-dl-close');
    document.querySelectorAll('[data-open-download]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
      });
    });
    if (closeBtn && dialog) {
      closeBtn.addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
      });
    }
  }

  function hydrateIcons() {
    document.querySelectorAll('[data-lucide]').forEach((el) => {
      el.style.setProperty('--icon', `url("../icons/lucide/${el.dataset.lucide}.svg?v=41")`);
    });
    document.querySelectorAll('[data-custom-icon]').forEach((el) => {
      el.style.setProperty('--icon', `url("../icons/custom/${el.dataset.customIcon}.svg?v=41")`);
    });
  }

  function wireFaq() {
    document.querySelectorAll('.ws-faq-item').forEach((item) => {
      const btn = item.querySelector('.ws-faq-q');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  renderHeader();
  renderFooter();
  hydrateIcons();
  wireFaq();
})();
