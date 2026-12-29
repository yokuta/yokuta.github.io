(() => {
  const texts = document.querySelectorAll('[data-en]');
  const labels = document.querySelectorAll('[data-label-en]');
  const buttons = document.querySelectorAll('.site-nav [data-lang]');
  for (const el of texts) el.dataset.es = el.textContent;
  for (const el of labels) el.dataset.labelEs = el.getAttribute('aria-label');

  function render(lang) {
    document.documentElement.lang = lang;
    for (const el of texts) el.textContent = el.dataset[lang];
    for (const el of labels) {
      el.setAttribute('aria-label', lang === 'en' ? el.dataset.labelEn : el.dataset.labelEs);
    }
    for (const button of buttons) {
      const active = button.dataset.lang === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    }
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      try {
        localStorage.setItem('siteLang', button.dataset.lang);
      } catch { /* Persistence is optional. */ }
      render(button.dataset.lang);
    });
  }
  let savedLang = 'es';
  try {
    if (localStorage.getItem('siteLang') === 'en') savedLang = 'en';
  } catch { /* Keep Spanish when storage is unavailable. */ }
  render(savedLang);
})();
