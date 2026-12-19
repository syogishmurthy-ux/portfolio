// Copy email, with the address itself as the fallback
document.getElementById('copy').addEventListener('click', async () => {
  const note = document.getElementById('copied');
  try { await navigator.clipboard.writeText('syogishmurthy@gmail.com'); note.textContent = 'Email copied.'; }
  catch { note.textContent = 'Copying is blocked here. Select the address above instead.'; }
});

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero illustration: freeze it on a clear frame when motion is reduced
const scene = document.getElementById('scene');
if (reduceMotion && scene.pauseAnimations) { scene.pauseAnimations(); scene.setCurrentTime(2.6); }

// Click-through pipeline: tabs with arrow-key support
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

// Reading progress bar
const bar = document.querySelector('.progress');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

if ('IntersectionObserver' in window) {
  // Highlight the nav link for the section on screen
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]:not(.pill)')];
  const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => link.classList.toggle('on', link.getAttribute('href') === '#' + entry.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  ['work', 'case', 'experience'].forEach((id) => spy.observe(document.getElementById(id)));

  // Fade items in once as they scroll into view
  if (!reduceMotion) {
    const items = document.querySelectorAll('.card, .story > div, .jobs > li, .tools > div, .stats > div, .explorer');
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); reveal.unobserve(entry.target); }
    }), { threshold: .12 });
    items.forEach((item, index) => { item.classList.add('reveal'); item.style.setProperty('--rd', (index % 3) * .08 + 's'); reveal.observe(item); });
  }
}
