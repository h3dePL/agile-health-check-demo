if (document.documentElement.lang === 'en') {
  document.querySelector('.welcome').setAttribute('aria-label', 'View demo');
  document.querySelector('.welcome-description').textContent = 'Helps teams and managers discuss what works well and what could be improved.';
  document.querySelector('.enter-label').textContent = 'View demo';
}

const markArea = document.querySelector('.mark-area');
const markMotion = document.querySelector('.mark-motion');
markArea.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return;
  const bounds = markArea.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  markMotion.style.setProperty('--move-x', `${x * 12}px`);
  markMotion.style.setProperty('--move-y', `${y * 12}px`);
});
markArea.addEventListener('pointerleave', () => {
  markMotion.style.removeProperty('--move-x');
  markMotion.style.removeProperty('--move-y');
});
