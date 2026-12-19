// Copy email, with the address itself as the fallback
document.getElementById('copy').addEventListener('click', async () => {
  const note = document.getElementById('copied');
  try { await navigator.clipboard.writeText('syogishmurthy@gmail.com'); note.textContent = 'Email copied.'; }
  catch { note.textContent = 'Copying is blocked here. Select the address above instead.'; }
});

// The sweep line needs the table's width to know how far to travel
const grid = document.querySelector('.grid');
const setSweep = () => grid.style.setProperty('--gw', grid.clientWidth + 'px');
setSweep(); addEventListener('resize', setSweep);

// Reading progress bar and highlighted nav link
const bar = document.querySelector('.progress');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const links = [...document.querySelectorAll('.nav-links a[href^="#"]:not(.pill)')];
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => link.classList.toggle('on', link.getAttribute('href') === '#' + entry.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  ['work', 'case', 'experience', 'skills'].forEach((id) => {
    const section = document.getElementById(id); if (section) spy.observe(section);
  });
  // The case study belongs to "Work" in the nav
  links.find((link) => link.getAttribute('href') === '#work');

  // Fade items in once as they scroll into view
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const items = document.querySelectorAll('.card, .story > div, .jobs > li, .tools > div, .stats > div, .flow');
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); reveal.unobserve(entry.target); }
    }), { threshold: .15 });
    items.forEach((item, index) => { item.classList.add('reveal'); item.style.setProperty('--rd', (index % 3) * .08 + 's'); reveal.observe(item); });
  }
}
