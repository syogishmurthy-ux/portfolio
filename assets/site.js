// Copy email, with the address itself as the fallback
document.getElementById('copy').addEventListener('click', async () => {
  const note = document.getElementById('copied');
  try { await navigator.clipboard.writeText('syogishmurthy@gmail.com'); note.textContent = 'Email copied.'; }
  catch { note.textContent = 'Copying is blocked here. Select the address above instead.'; }
});

// Case study: tabs with arrow-key support
const tabs = [...document.querySelectorAll('.step')];
const select = (tab, focus) => {
  tabs.forEach((other) => {
    const on = other === tab;
    other.setAttribute('aria-selected', on);
    other.tabIndex = on ? 0 : -1;
    document.getElementById(other.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) tab.focus();
};
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', (event) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (move) { event.preventDefault(); select(tabs[(index + move + tabs.length) % tabs.length], true); }
    if (event.key === 'Home') { event.preventDefault(); select(tabs[0], true); }
    if (event.key === 'End') { event.preventDefault(); select(tabs[tabs.length - 1], true); }
  });
});

// Highlight the nav link for the section on screen
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]:not(.pill)')];
  const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => link.classList.toggle('on', link.getAttribute('href') === '#' + entry.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  ['do', 'work', 'experience', 'projects', 'skills', 'contact'].forEach((id) => spy.observe(document.getElementById(id)));
}
