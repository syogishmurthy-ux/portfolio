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
  ['work', 'do', 'skills', 'experience'].forEach((id) => spy.observe(document.getElementById(id)));
}

// Chat: the open-source Deep Chat widget, downloaded only when someone opens it
(function () {
  const panel = document.getElementById('chat'), body = document.getElementById('chat-body');
  const floating = document.querySelector('.ask');
  const questions = ['What does he do at Tredence?', 'What did he do before that?', 'Which tools does he use?', 'Is he open to roles?'];
  let widget;

  async function load() {
    await import('/assets/deep-chat.js');
    widget = document.createElement('deep-chat');
    const bubble = { borderRadius: '.5rem', padding: '.65rem .9rem', maxWidth: '86%', fontSize: '1rem', lineHeight: '1.45' };
    Object.assign(widget, {
      connect: { url: '/api/chat', method: 'POST' },
      requestBodyLimits: { maxMessages: 8 },
      history: [{ role: 'ai', text: "Hi, I'm Tally, an AI assistant. I answer questions about Yogish's work. Pick one or type your own." },
        { role: 'ai', html: questions.map((q) => `<button class="deep-chat-button deep-chat-suggestion-button ask-chip">${q}</button>`).join('') }],
      htmlClassUtilities: { 'ask-chip': { styles: { default: { display: 'block', margin: '0 0 .4rem', padding: '.65rem .9rem', font: '600 .9375rem/1.3 Archivo,sans-serif', color: '#1a1f2b', background: '#e1def5', border: '0', borderRadius: '.5rem', textAlign: 'left', cursor: 'pointer' }, hover: { background: '#d3cff0' } } } },
      messageStyles: { default: { shared: { bubble }, user: { bubble: { background: '#2447d6', color: '#fff' } }, ai: { bubble: { background: '#f1eee4', color: '#1a1f2b' } } },
        html: { shared: { bubble: { background: 'transparent', padding: '0' } } }, loading: { message: { styles: { bubble: { background: '#f1eee4', padding: '.9rem 1.4rem' } } } } },
      textInput: { characterLimit: 400, placeholder: { text: 'Type a question', style: { color: '#5d6473' } },
        styles: { container: { borderRadius: '.5rem', border: '2px solid #1a1f2b', boxShadow: 'none', width: 'calc(100% - 2rem)', margin: '.75rem 0' }, text: { padding: '.75rem 3rem .75rem .9rem', fontSize: '1rem' } } },
      errorMessages: { overrides: { default: "The chat can't connect. Email syogishmurthy@gmail.com instead." } },
    });
    widget.style.cssText = 'display:block;width:100%;height:100%;border:0;font-family:Archivo,sans-serif;background:#fffdf8';
    body.replaceChildren(widget);
  }

  async function open() {
    panel.hidden = false;
    floating.setAttribute('aria-expanded', 'true');
    document.getElementById('chat-close').focus();
    if (!widget) {
      try { await load(); }
      catch { body.innerHTML = '<p class="note">The chat didn\'t load. Email <a href="mailto:syogishmurthy@gmail.com">syogishmurthy@gmail.com</a> instead.</p>'; return; }
    }
  }
  function close() { panel.hidden = true; floating.setAttribute('aria-expanded', 'false'); floating.focus(); }

  floating.addEventListener('click', open);
  document.getElementById('chat-close').addEventListener('click', close);
  panel.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
})();
