// الوضع الداكن والفاتح. يعمل قبل رسم الصفحة حتى لا تومض
(() => {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved === 'dark') root.dataset.theme = 'dark';
  document.addEventListener('DOMContentLoaded', () => {
    const lang = document.querySelector('.head .lang');
    if (!lang) return;
    const en = root.lang === 'en', b = document.createElement('button');
    const sun = '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.100 2.100M4.900 19.100 7 17M17 7l2.100-2.100"/>';
    const moon = '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"/>';
    const draw = () => {
      const dark = root.dataset.theme === 'dark';
      const label = dark ? (en ? 'Light mode' : 'الوضع الفاتح') : (en ? 'Dark mode' : 'الوضع الداكن');
      b.setAttribute('aria-label', label); b.title = label;
      b.innerHTML = `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${dark ? sun : moon}</svg>`;
    };
    b.type = 'button'; b.className = 'mode';
    b.addEventListener('click', () => {
      const dark = root.dataset.theme !== 'dark';
      if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
      draw();
    });
    draw(); lang.before(b);
  });
})();
