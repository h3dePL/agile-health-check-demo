function setLanguage(language) {
  document.documentElement.lang = language;
  translateStaticContent(language);
  updateLanguageControls(language);
}
languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
try {
  const savedLanguage = localStorage.getItem('language');
  if (savedLanguage === 'en' || savedLanguage === 'pl') setLanguage(savedLanguage);
} catch (error) { console.warn('Unable to load language preference:', error); }

const form = document.querySelector("#role-form");
const role = document.querySelector("#role");
form.addEventListener("submit", event => {
  event.preventDefault();
  location.href = `lean-health-check.html?rola=${encodeURIComponent(role.value)}`;
});
