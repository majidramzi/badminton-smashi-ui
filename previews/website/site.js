(function () {
  const PAGE = document.body.dataset.page || 'home';

  // Production endpoints — update once Web App and Store listings are published
  const SMASHI_LINKS = (window.SMASHI_LINKS = {
    webApp: 'https://app.smashi.app',
    webLogin: 'https://app.smashi.app/login',
    webSignup: 'https://app.smashi.app/signup',
    iosStore: 'https://apps.apple.com/app/smashi',
    androidStore: 'https://play.google.com/store/apps/details?id=com.smashi.app',
  });

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', href: './index.html' },
    { id: 'features', label: 'Features', href: './features.html' },
    { id: 'pricing', label: 'Pricing', href: './pricing.html' },
    { id: 'about', label: 'About', href: './about.html' },
    { id: 'contact', label: 'Contact', href: './contact.html' }
  ];

  // Standalone ISO/IEC 18004 QR Code SVG generator (Byte mode, ECC Level M, Versions 1-6)
  const QR = (function () {
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 256) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

    function rsPoly(deg) {
      let p = [1];
      for (let i = 0; i < deg; i++) {
        const next = new Array(p.length + 1).fill(0);
        for (let j = 0; j < p.length; j++) {
          next[j] ^= p[j];
          next[j + 1] ^= mul(p[j], EXP[i]);
        }
        p = next;
      }
      return p;
    }

    function rsEncode(data, eccLen) {
      const gen = rsPoly(eccLen);
      const res = new Uint8Array(data.length + eccLen);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const factor = res[i];
        if (!factor) continue;
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= mul(gen[j], factor);
        }
      }
      return res.slice(data.length);
    }

    const VERSIONS_M = {
      1: { data: 16,  b1: 1, d1: 16, ecc: 10, align: [] },
      2: { data: 28,  b1: 1, d1: 28, ecc: 16, align: [6, 18] },
      3: { data: 44,  b1: 1, d1: 44, ecc: 26, align: [6, 22] },
      4: { data: 64,  b1: 2, d1: 32, ecc: 18, align: [6, 26] },
      5: { data: 86,  b1: 2, d1: 43, ecc: 24, align: [6, 30] },
      6: { data: 108, b1: 4, d1: 27, ecc: 16, align: [6, 34] },
    };

    function encode(text) {
      const bytes = new TextEncoder().encode(text);
      let ver = 0;
      for (let v = 1; v <= 6; v++) {
        if (bytes.length + 2 <= VERSIONS_M[v].data) {
          ver = v;
          break;
        }
      }
      if (!ver) throw new Error('QR payload too long');
      const cfg = VERSIONS_M[ver];

      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
      };
      pushBits(0b0100, 4);
      pushBits(bytes.length, 8);
      for (const b of bytes) pushBits(b, 8);

      const maxBits = cfg.data * 8;
      const term = Math.min(4, maxBits - bits.length);
      for (let i = 0; i < term; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);

      const padBytes = [0xec, 0x11];
      let pIdx = 0;
      while (bits.length < maxBits) {
        pushBits(padBytes[pIdx & 1], 8);
        pIdx++;
      }

      const raw = new Uint8Array(cfg.data);
      for (let i = 0; i < cfg.data; i++) {
        let byte = 0;
        for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i * 8 + b];
        raw[i] = byte;
      }

      const blocks = [];
      const eccs = [];
      let offset = 0;
      for (let i = 0; i < cfg.b1; i++) {
        const blk = raw.slice(offset, offset + cfg.d1);
        offset += cfg.d1;
        blocks.push(blk);
        eccs.push(rsEncode(blk, cfg.ecc));
      }

      const codewords = [];
      for (let i = 0; i < cfg.d1; i++) {
        for (const b of blocks) codewords.push(b[i]);
      }
      for (let i = 0; i < cfg.ecc; i++) {
        for (const e of eccs) codewords.push(e[i]);
      }

      const size = ver * 4 + 17;
      const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
      const fixed = Array.from({ length: size }, () => new Uint8Array(size));

      function setMod(r, c, val) {
        if (r < 0 || c < 0 || r >= size || c >= size) return;
        mat[r][c] = val;
        fixed[r][c] = 1;
      }

      function placeFinder(r0, c0) {
        for (let r = -1; r <= 7; r++) {
          for (let c = -1; c <= 7; c++) {
            const rr = r0 + r;
            const cc = c0 + c;
            if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
            const inOuter = r === 0 || r === 6 || c === 0 || c === 6;
            const inInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
            const inBorder = r === -1 || r === 7 || c === -1 || c === 7;
            setMod(rr, cc, !inBorder && (inOuter || inInner) ? 1 : 0);
          }
        }
      }

      placeFinder(0, 0);
      placeFinder(0, size - 7);
      placeFinder(size - 7, 0);

      for (const r of cfg.align) {
        for (const c of cfg.align) {
          if (fixed[r][c]) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const onEdge = Math.abs(dr) === 2 || Math.abs(dc) === 2;
              const center = dr === 0 && dc === 0;
              setMod(r + dr, c + dc, onEdge || center ? 1 : 0);
            }
          }
        }
      }

      for (let i = 8; i < size - 8; i++) {
        if (!fixed[6][i]) setMod(6, i, i % 2 === 0 ? 1 : 0);
        if (!fixed[i][6]) setMod(i, 6, i % 2 === 0 ? 1 : 0);
      }

      setMod(size - 8, 8, 1);
      for (let i = 0; i < 9; i++) {
        if (!fixed[8][i]) setMod(8, i, 0);
        if (!fixed[i][8]) setMod(i, 8, 0);
      }
      for (let i = 0; i < 8; i++) {
        if (!fixed[8][size - 1 - i]) setMod(8, size - 1 - i, 0);
        if (!fixed[size - 1 - i][8]) setMod(size - 1 - i, 8, 0);
      }

      const cwBits = [];
      for (const cw of codewords) {
        for (let b = 7; b >= 0; b--) cwBits.push((cw >> b) & 1);
      }
      let bitIdx = 0;
      let up = true;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (let i = 0; i < size; i++) {
          const r = up ? size - 1 - i : i;
          for (let dc = 0; dc < 2; dc++) {
            const c = col - dc;
            if (!fixed[r][c]) {
              mat[r][c] = bitIdx < cwBits.length ? cwBits[bitIdx++] : 0;
            }
          }
        }
        up = !up;
      }

      function formatBits(mask) {
        const data = (0b00 << 3) | mask;
        let d = data << 10;
        const gen = 0b10100110111;
        for (let i = 14; i >= 10; i--) {
          if ((d >> i) & 1) d ^= gen << (i - 10);
        }
        return ((data << 10) | d) ^ 0b101010000010010;
      }

      const maskFns = [
        (r, c) => (r + c) % 2 === 0,
        (r) => r % 2 === 0,
        (_, c) => c % 3 === 0,
        (r, c) => (r + c) % 3 === 0,
        (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
        (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
        (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
        (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
      ];

      function applyMask(maskIdx) {
        const m = mat.map((row) => Int8Array.from(row));
        const fn = maskFns[maskIdx];
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (!fixed[r][c] && fn(r, c)) m[r][c] ^= 1;
          }
        }
        const fmt = formatBits(maskIdx);
        const b = (idx) => (fmt >> idx) & 1;
        m[8][0] = b(14); m[8][1] = b(13); m[8][2] = b(12); m[8][3] = b(11); m[8][4] = b(10); m[8][5] = b(9);
        m[8][7] = b(8);  m[8][8] = b(7);  m[7][8] = b(6);
        m[5][8] = b(5);  m[4][8] = b(4);  m[3][8] = b(3);  m[2][8] = b(2);  m[1][8] = b(1);  m[0][8] = b(0);
        for (let i = 0; i < 7; i++) m[size - 1 - i][8] = b(14 - i);
        for (let i = 0; i < 8; i++) m[8][size - 8 + i] = b(7 - i);
        return m;
      }

      function penalty(m) {
        let score = 0;
        for (let r = 0; r < size; r++) {
          let runR = 1;
          let runC = 1;
          for (let i = 1; i < size; i++) {
            if (m[r][i] === m[r][i - 1]) runR++; else { if (runR >= 5) score += runR - 2; runR = 1; }
            if (m[i][r] === m[i - 1][r]) runC++; else { if (runC >= 5) score += runC - 2; runC = 1; }
          }
          if (runR >= 5) score += runR - 2;
          if (runC >= 5) score += runC - 2;
        }
        for (let r = 0; r < size - 1; r++) {
          for (let c = 0; c < size - 1; c++) {
            const v = m[r][c];
            if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) score += 3;
          }
        }
        return score;
      }

      let best = null;
      let bestScore = Infinity;
      for (let k = 0; k < 8; k++) {
        const m = applyMask(k);
        const s = penalty(m);
        if (s < bestScore) {
          bestScore = s;
          best = m;
        }
      }
      return best;
    }

    function toSvg(url, label) {
      const m = encode(url);
      const n = m.length;
      const q = 2;
      const dim = n + q * 2;
      const paths = [];
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (m[r][c]) paths.push(`M${c + q},${r + q}h1v1h-1z`);
        }
      }
      return `<svg viewBox="0 0 ${dim} ${dim}" role="img" aria-label="${label}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#F7FAF9"/><path d="${paths.join('')}" fill="#0C2747"/></svg>`;
    }

    return { encode, toSvg };
  })();

  window.SmashiQR = QR;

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
            <button type="button" class="ws-btn-login" data-open-download>Log In</button>
            <button type="button" class="ws-btn-primary ws-btn-primary--nav" data-open-download>
              <span>Start Free</span>
              <span class="ui-icon" data-lucide="arrow-right" style="--icon-size:15px;" aria-hidden="true"></span>
            </button>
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
              <button type="button" class="ws-btn-login" data-open-download style="min-height:46px;">Log In</button>
              <button type="button" class="ws-btn-primary" data-open-download style="min-height:46px;font-size:0.875rem;">Start Free</button>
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
                Coach-curated badminton training planner, live court runner, and group session companion across Web, iOS, and Android.
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <button type="button" class="ws-store-badge" data-open-download style="min-height:38px;padding:4px 12px;">
                  <span class="ui-icon" data-lucide="smartphone" style="--icon-size:15px;color:var(--mint);" aria-hidden="true"></span>
                  <span style="font-size:0.75rem;font-weight:700;">Download iOS &amp; Android</span>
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
              <h4>Get Smashi</h4>
              <ul class="ws-footer-links">
                <li><button type="button" data-open-download>Open Smashi Web App</button></li>
                <li><button type="button" data-open-download>Create Free Account</button></li>
                <li><button type="button" data-open-download>iOS App Store QR Code</button></li>
                <li><button type="button" data-open-download>Google Play QR Code</button></li>
              </ul>
            </div>

            <div class="ws-footer-col">
              <h4>Legal &amp; Support</h4>
              <ul class="ws-footer-links">
                <li><a href="./legal.html#privacy">Privacy Policy</a></li>
                <li><a href="./legal.html#terms">Terms of Service</a></li>
                <li><a href="./pricing.html#faq">Pricing &amp; Account FAQ</a></li>
                <li><a href="./contact.html">Player Support</a></li>
              </ul>
            </div>
          </div>

          <div class="ws-footer-bottom">
            <span>&copy; 2026 Smashi &middot; PLAY &bull; CONNECT &bull; GROW</span>
            <span>Smashi Badminton Training Platform &middot; Web, iOS &amp; Android</span>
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
                <p class="ws-p" style="font-size:0.78125rem;">Launch on Web or scan a QR code to download on your phone</p>
              </div>
            </div>
            <button type="button" class="ws-icon-close" id="ws-dl-close" aria-label="Close download modal">
              <span class="ui-icon" data-lucide="x" style="--icon-size:18px;" aria-hidden="true"></span>
            </button>
          </div>

          <div class="ws-modal-web">
            <div class="ws-modal-web__meta">
              <span class="ws-icon-tile" style="width:38px;height:38px;border-radius:11px;">
                <span class="ui-icon" data-lucide="sparkles" style="--icon-size:18px;" aria-hidden="true"></span>
              </span>
              <div>
                <div style="font-size:0.9375rem;font-weight:800;">Smashi Web App</div>
                <div style="font-size:0.78125rem;color:var(--text-muted);">Plan trainings &amp; sync your schedule in any browser</div>
              </div>
            </div>
            <div class="ws-modal-web__actions">
              <a class="ws-btn-secondary" href="${SMASHI_LINKS.webLogin}" target="_blank" rel="noopener noreferrer" style="min-height:38px;padding:0 14px;font-size:0.8125rem;">Log In</a>
              <a class="ws-btn-primary" href="${SMASHI_LINKS.webSignup}" target="_blank" rel="noopener noreferrer" style="min-height:38px;padding:0 16px;font-size:0.8125rem;">
                <span>Open Web App</span>
                <span class="ui-icon" data-lucide="external-link" style="--icon-size:14px;" aria-hidden="true"></span>
              </a>
            </div>
          </div>

          <div class="ws-qr-grid">
            <article class="ws-qr-card">
              <div class="ws-qr-frame">
                ${QR.toSvg(SMASHI_LINKS.iosStore, 'QR code to download Smashi for iOS on the Apple App Store')}
              </div>
              <div class="ws-qr-platform">
                <span class="ui-icon" data-lucide="smartphone" style="--icon-size:16px;color:var(--mint);" aria-hidden="true"></span>
                <span>iOS &bull; App Store</span>
              </div>
              <p class="ws-qr-desc">Scan with your iPhone camera to open Smashi on the Apple App Store.</p>
              <a class="ws-qr-link" href="${SMASHI_LINKS.iosStore}" target="_blank" rel="noopener noreferrer">
                <span>Open App Store</span>
                <span class="ui-icon" data-lucide="external-link" style="--icon-size:13px;" aria-hidden="true"></span>
              </a>
            </article>

            <article class="ws-qr-card">
              <div class="ws-qr-frame">
                ${QR.toSvg(SMASHI_LINKS.androidStore, 'QR code to download Smashi for Android on Google Play')}
              </div>
              <div class="ws-qr-platform">
                <span class="ui-icon" data-lucide="play" style="--icon-size:15px;color:var(--mint);" aria-hidden="true"></span>
                <span>Android &bull; Google Play</span>
              </div>
              <p class="ws-qr-desc">Scan with your Android camera to open Smashi on Google Play.</p>
              <a class="ws-qr-link" href="${SMASHI_LINKS.androidStore}" target="_blank" rel="noopener noreferrer">
                <span>Open Google Play</span>
                <span class="ui-icon" data-lucide="external-link" style="--icon-size:13px;" aria-hidden="true"></span>
              </a>
            </article>
          </div>

          <div style="font-size:0.75rem;color:var(--text-muted);text-align:center;">
            Store links &amp; QR targets will activate automatically once iOS and Android builds publish to their stores.
          </div>
        </div>
      </dialog>
    `;

    const dialog = document.getElementById('ws-download-dialog');
    const closeBtn = document.getElementById('ws-dl-close');
    document.querySelectorAll('[data-open-download]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const drawer = document.getElementById('ws-mobile-drawer');
        const toggle = document.getElementById('ws-menu-toggle');
        if (drawer && drawer.classList.contains('is-open')) {
          drawer.classList.remove('is-open');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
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
