/*
 * Flag of Iran
 * Developer: Sushyant John Watkinson
 * Website:   https://sushyant.com
 */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Copyright year
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Menu on small screens
  const head = $('[data-head]');
  const burger = $('[data-burger]');
  const setMenu = (open) => { burger.setAttribute('aria-expanded', open); head.classList.toggle('open', open); };
  if (burger) {
    burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && head.classList.contains('open')) { setMenu(false); burger.focus(); } });
  }
  addEventListener('scroll', () => head && head.classList.toggle('small', scrollY > 40), { passive: true });

  // Copy buttons
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const t = Object.assign(document.createElement('textarea'), { value: text });
      t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select();
      const ok = document.execCommand('copy'); t.remove(); return ok;
    }
  };
  $$('[data-copy], [data-copy-link]').forEach((b) => {
    const label = b.querySelector('span') || b; const before = label.textContent; let timer;
    b.addEventListener('click', async () => {
      const text = b.dataset.copy || new URL(b.dataset.copyLink, location.href).href;
      if (!(await copy(text))) return;
      label.textContent = b.dataset.done; clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = before; }, 1400);
    });
  });

  // File filter
  const list = $('[data-list]');
  if (list) {
    $('[data-filter]', list).hidden = false;
    list.addEventListener('change', (e) => {
      const rows = $$('tbody tr', list);
      rows.forEach((r) => { r.hidden = Boolean(e.target.value) && r.dataset.format !== e.target.value; });
      $('[data-count]', list).textContent = rows.filter((r) => !r.hidden).length;
    });
  }

  // Emblem parts
  const parts = $('[data-parts]');
  if (parts) {
    $('.tabs', parts).hidden = false;
    parts.addEventListener('click', (e) => {
      const b = e.target.closest('[data-show]'); if (!b) return;
      $$('[data-show]', parts).forEach((x) => x.setAttribute('aria-pressed', x === b));
      parts.dataset.on = b.dataset.show;
      $$('[data-text]', parts).forEach((x) => { x.hidden = Boolean(b.dataset.show) && x.dataset.text !== b.dataset.show; });
    });
  }

  // Current period in the vertical timeline
  const rail = $('[data-rail]');
  if (rail && 'IntersectionObserver' in window) {
    const links = $$('a', rail);
    const seen = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      const now = links.findIndex((a) => a.hash === `#${en.target.id}`);
      links.forEach((a, i) => { a.classList.toggle('done', i < now); i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
      if (rail.scrollHeight > rail.clientHeight) rail.scrollTo({ top: links[now].offsetTop - rail.clientHeight / 2 });
    }), { rootMargin: '-30% 0px -65%' });
    $$('.period').forEach((p) => seen.observe(p));
  }
})();
