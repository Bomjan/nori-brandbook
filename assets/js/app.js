// NOri Brandbook — shared app behaviour
document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile sidebar toggle ──
  const toggle = document.querySelector('.nav-toggle');
  const sidebar = document.querySelector('.sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    sidebar.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => sidebar.classList.remove('open'))
    );
  }

  // ── Active nav highlight ──
  const current = document.body.dataset.page;
  document.querySelectorAll('.sidebar-nav a').forEach(a => {
    if (a.dataset.page === current) a.classList.add('active');
  });

  // ── Copy to clipboard ──
  let toast = document.querySelector('.copy-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'copy-toast';
    document.body.appendChild(toast);
  }
  let toastTimer;
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', () => {
      const value = el.dataset.copy;
      navigator.clipboard.writeText(value).then(() => {
        toast.textContent = `Copied "${value}"`;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
      });
    });
  });

  // ── Interactive filter chips (UI patterns page) ──
  document.querySelectorAll('.ui-chip[data-toggle]').forEach(chip => {
    chip.addEventListener('click', () => chip.classList.toggle('active'));
  });

  // ── Site-wide theme toggle ──
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('nori-theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('nori-theme', 'dark');
      }
    });
  }

  // ── Prev / next page navigation ──
  const pageOrder = [
    { page: 'home', href: 'index.html', label: 'Overview' },
    { page: 'brand-story', href: 'pages/01-brand-story.html', label: '01 — Brand Story' },
    { page: 'logo', href: 'pages/02-logo.html', label: '02 — Logo System' },
    { page: 'color', href: 'pages/03-color.html', label: '03 — Color Palette' },
    { page: 'typography', href: 'pages/04-typography.html', label: '04 — Typography' },
    { page: 'voice', href: 'pages/05-voice-tone.html', label: '05 — Voice & Tone' },
    { page: 'ui-patterns', href: 'pages/06-ui-patterns.html', label: '06 — UI Patterns' },
    { page: 'dark-mode', href: 'pages/07-dark-mode.html', label: '07 — Dark Mode' },
    { page: 'spacing', href: 'pages/08-spacing-grid.html', label: '08 — Spacing & Grid' },
    { page: 'tokens', href: 'pages/09-tokens.html', label: '09 — Design Tokens' },
    { page: 'collaterals', href: 'pages/10-collaterals.html', label: '10 — Brand Collaterals' },
    { page: 'photography', href: 'pages/11-photography-icons.html', label: '11 — Photography & Icons' },
  ];
  const idx = pageOrder.findIndex(p => p.page === current);
  if (idx !== -1) {
    const isHome = current === 'home';
    const root = isHome ? '' : '../';
    const prev = idx > 0 ? pageOrder[idx - 1] : null;
    const next = idx < pageOrder.length - 1 ? pageOrder[idx + 1] : null;

    const nav = document.createElement('div');
    nav.className = 'page-pager';

    if (prev) {
      const a = document.createElement('a');
      a.className = 'pager-link prev';
      a.href = root + prev.href;
      a.innerHTML = `<span class="pager-dir">&larr; Previous</span><span class="pager-label">${prev.label}</span>`;
      nav.appendChild(a);
    } else {
      nav.appendChild(document.createElement('span'));
    }

    if (next) {
      const a = document.createElement('a');
      a.className = 'pager-link next';
      a.href = root + next.href;
      a.innerHTML = `<span class="pager-dir">Next &rarr;</span><span class="pager-label">${next.label}</span>`;
      nav.appendChild(a);
    }

    const page = document.querySelector('.main .page');
    if (page) page.appendChild(nav);
  }

  // ── Copyable code snippets ──
  document.querySelectorAll('.snippet').forEach(snippet => {
    const btn = snippet.querySelector('.snippet-copy');
    const code = snippet.querySelector('code');
    if (!btn || !code) return;
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(code.textContent.trim()).then(() => {
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = original; }, 1400);
      });
    });
  });
});
