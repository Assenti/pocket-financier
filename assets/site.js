// Shared by every page: the language and the theme, and the header's line.
// The page sets window.PAGE_TITLES = {ru, kk, en} before this runs; the
// head's own small script has already put the saved picks on <html>, so
// nothing flashes in the wrong language or colours.
(function () {
  const root = document.documentElement;
  const titles = window.PAGE_TITLES || {};
  const LANGS = ['ru', 'kk', 'en'];

  function setLang(lang, remember) {
    if (!LANGS.includes(lang)) lang = 'ru';
    root.dataset.lang = lang;
    root.lang = lang;
    if (titles[lang]) document.title = titles[lang];
    for (const b of document.querySelectorAll('[data-set]')) {
      b.setAttribute('aria-pressed', String(b.dataset.set === lang));
    }
    if (remember) {
      try { localStorage.setItem('lang', lang); } catch (_) {}
    }
  }

  for (const b of document.querySelectorAll('[data-set]')) {
    b.addEventListener('click', () => setLang(b.dataset.set, true));
  }
  setLang(root.dataset.lang, false);
  // An old link to a language's part (privacy/#kk) still opens it.
  addEventListener('hashchange', () => {
    const hash = location.hash.slice(1);
    if (LANGS.includes(hash)) setLang(hash, false);
  });

  // The theme: the system's until picked here; the button flips what shows.
  const darkQuery = matchMedia('(prefers-color-scheme: dark)');
  function showTheme() {
    const picked = root.dataset.theme;
    root.toggleAttribute('data-dark', picked ? picked === 'dark' : darkQuery.matches);
  }
  showTheme();
  darkQuery.addEventListener('change', showTheme);
  const button = document.getElementById('theme');
  if (button) {
    button.addEventListener('click', () => {
      const next = root.hasAttribute('data-dark') ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (_) {}
      showTheme();
    });
  }

  const header = document.getElementById('top');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, {passive: true});
    onScroll();
  }
})();
