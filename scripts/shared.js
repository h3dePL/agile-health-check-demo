const languageButtons = document.querySelectorAll('[data-language]');
const themeToggle = document.querySelector('.theme-toggle');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  const isEnglish = document.documentElement.lang === 'en';
  const label = isEnglish
    ? (isDark ? 'Switch to light theme' : 'Switch to dark theme')
    : (isDark ? 'Włącz jasny motyw' : 'Włącz ciemny motyw');
  themeToggle.setAttribute('aria-label', label);
  themeToggle.setAttribute('title', label);
}

setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try {
    localStorage.setItem('theme', theme);
  } catch (error) {
    console.warn('Unable to save theme preference:', error);
  }
});

function translateStaticContent(language) {
  document.querySelectorAll('[data-en]').forEach(element => {
    if (!element.dataset.pl) element.dataset.pl = element.textContent;
    element.textContent = language === 'en' ? element.dataset.en : element.dataset.pl;
  });
  document.querySelectorAll('[data-en-aria-label]').forEach(element => {
    if (!element.dataset.plAriaLabel) element.dataset.plAriaLabel = element.getAttribute('aria-label');
    element.setAttribute('aria-label', language === 'en' ? element.dataset.enAriaLabel : element.dataset.plAriaLabel);
  });
}

function updateLanguageControls(language) {
  document.querySelector('.language-switch').setAttribute('aria-label', language === 'en' ? 'Page language' : 'Język strony');
  languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  try {
    localStorage.setItem('language', language);
  } catch (error) {
    console.warn('Unable to save language preference:', error);
  }
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
}
