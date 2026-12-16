function setLanguage(language) {
  document.documentElement.lang = language;
  translateStaticContent(language);
  updateLanguageControls(language);
}

languageButtons.forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

try {
  const savedLanguage = localStorage.getItem('language');
  if (savedLanguage === 'en' || savedLanguage === 'pl') setLanguage(savedLanguage);
} catch (error) {
  console.warn('Unable to load language preference:', error);
}
