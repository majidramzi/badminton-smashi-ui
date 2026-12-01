/* Unified Smashi Dark Custom Select / Listbox Component
   Replaces native <select> popups inside app & website UI with a themed,
   keyboard-accessible Smashi Dark listbox while keeping the underlying <select>
   synced for forms and change listeners. */
(function () {
  const CHEVRON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const CHECK_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  let activeMenu = null;

  function closeAll(exceptWrap) {
    document.querySelectorAll('.smashi-select.is-open').forEach((wrap) => {
      if (wrap !== exceptWrap) {
        wrap.classList.remove('is-open', 'is-open-up');
        const btn = wrap.querySelector('.smashi-select__trigger');
        const menu = wrap.querySelector('.smashi-select__menu');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (menu) menu.hidden = true;
      }
    });
    if (!exceptWrap) activeMenu = null;
  }

  function syncInstance(selectEl, wrap) {
    const labelEl = wrap.querySelector('.smashi-select__label');
    const menuEl = wrap.querySelector('.smashi-select__menu');
    const selectedOpt = selectEl.options[selectEl.selectedIndex] || selectEl.options[0];
    if (labelEl) {
      labelEl.textContent = selectedOpt ? selectedOpt.textContent : '';
    }
    if (!menuEl) return;

    menuEl.innerHTML = '';
    Array.from(selectEl.options).forEach((opt, idx) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'smashi-select__option';
      item.setAttribute('role', 'option');
      const isSel = idx === selectEl.selectedIndex;
      item.setAttribute('aria-selected', String(isSel));
      if (isSel) item.classList.add('is-selected');
      if (opt.disabled) item.disabled = true;

      const txt = document.createElement('span');
      txt.textContent = opt.textContent;
      const tick = document.createElement('span');
      tick.className = 'smashi-select__check';
      tick.innerHTML = CHECK_SVG;

      item.appendChild(txt);
      item.appendChild(tick);

      item.addEventListener('click', (e) => {
        e.stopPropagation();
        if (opt.disabled) return;
        const changed = selectEl.selectedIndex !== idx;
        selectEl.selectedIndex = idx;
        syncInstance(selectEl, wrap);
        closeAll();
        const trigger = wrap.querySelector('.smashi-select__trigger');
        if (trigger) trigger.focus();
        if (changed) {
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });

      menuEl.appendChild(item);
    });
  }

  function enhanceSelect(selectEl) {
    if (!selectEl || selectEl.dataset.smashiEnhanced === 'true') return;
    if (selectEl.closest('.preview-toolbar')) return;
    if (selectEl.hasAttribute('data-native')) return;

    selectEl.dataset.smashiEnhanced = 'true';

    const wrap = document.createElement('div');
    wrap.className = 'smashi-select';
    if (selectEl.classList.contains('wiz-select')) {
      wrap.classList.add('smashi-select--compact');
    }

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'smashi-select__trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    if (selectEl.getAttribute('aria-label')) {
      trigger.setAttribute('aria-label', selectEl.getAttribute('aria-label'));
    }

    const labelSpan = document.createElement('span');
    labelSpan.className = 'smashi-select__label';

    const chevSpan = document.createElement('span');
    chevSpan.className = 'smashi-select__chev';
    chevSpan.innerHTML = CHEVRON_SVG;

    trigger.appendChild(labelSpan);
    trigger.appendChild(chevSpan);

    const menu = document.createElement('div');
    menu.className = 'smashi-select__menu';
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;

    selectEl.classList.add('smashi-select__native');
    selectEl.tabIndex = -1;
    selectEl.setAttribute('aria-hidden', 'true');

    selectEl.parentNode.insertBefore(wrap, selectEl);
    wrap.appendChild(selectEl);
    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    syncInstance(selectEl, wrap);

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !wrap.classList.contains('is-open');
      closeAll(willOpen ? wrap : null);
      if (!willOpen) return;

      menu.hidden = false;
      const rect = trigger.getBoundingClientRect();
      const vpHost = wrap.closest('.app-viewport');
      const hostBottom = vpHost ? Math.min(window.innerHeight, vpHost.getBoundingClientRect().bottom) : window.innerHeight;
      const hostTop = vpHost ? Math.max(0, vpHost.getBoundingClientRect().top) : 0;
      const spaceBelow = hostBottom - rect.bottom;
      const spaceAbove = rect.top - hostTop;
      wrap.classList.toggle('is-open-up', spaceBelow < 240 && spaceAbove > spaceBelow);
      wrap.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      activeMenu = wrap;

      const cur = menu.querySelector('.smashi-select__option.is-selected');
      if (cur && cur.scrollIntoView) {
        cur.scrollIntoView({ block: 'nearest' });
      }
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        if (!wrap.classList.contains('is-open')) {
          e.preventDefault();
          trigger.click();
          const selBtn = menu.querySelector('.smashi-select__option.is-selected') || menu.querySelector('.smashi-select__option');
          if (selBtn) selBtn.focus();
        }
      }
    });

    menu.addEventListener('keydown', (e) => {
      const items = Array.from(menu.querySelectorAll('.smashi-select__option:not(:disabled)'));
      const curIdx = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = items[(curIdx + 1) % items.length];
        if (next) next.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = items[(curIdx - 1 + items.length) % items.length];
        if (prev) prev.focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeAll();
        trigger.focus();
      }
    });

    selectEl.addEventListener('change', () => syncInstance(selectEl, wrap));

    const parentForm = selectEl.closest('form');
    if (parentForm && !parentForm.dataset.smashiResetBound) {
      parentForm.dataset.smashiResetBound = 'true';
      parentForm.addEventListener('reset', () => {
        setTimeout(() => {
          parentForm.querySelectorAll('select[data-smashi-enhanced="true"]').forEach((s) => {
            const w = s.closest('.smashi-select');
            if (w) syncInstance(s, w);
          });
        }, 0);
      });
    }
  }

  function enhanceAll(root) {
    const scope = root || document;
    scope.querySelectorAll('select:not(.preview-toolbar select):not([data-native])').forEach(enhanceSelect);
  }

  document.addEventListener('click', (e) => {
    if (activeMenu && !activeMenu.contains(e.target)) {
      closeAll();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeMenu) closeAll();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => enhanceAll(document));
  } else {
    enhanceAll(document);
  }

  if (typeof MutationObserver !== 'undefined') {
    const obs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.tagName === 'SELECT') enhanceSelect(node);
          else if (node.querySelectorAll) enhanceAll(node);
        });
      }
    });
    const startObs = () => {
      if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) startObs();
    else document.addEventListener('DOMContentLoaded', startObs);
  }

  window.SmashiSelect = { enhance: enhanceAll, sync: syncInstance, closeAll };
})();
