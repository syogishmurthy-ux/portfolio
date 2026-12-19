// Copy email, with the address itself as the fallback
document.getElementById('copy').addEventListener('click', async () => {
  const note = document.getElementById('copied');
  try { await navigator.clipboard.writeText('syogishmurthy@gmail.com'); note.textContent = 'Email copied.'; }
  catch { note.textContent = 'Copying is blocked here. Select the address above instead.'; }
});

// Chat: the open-source Deep Chat widget, downloaded only when someone opens it
(function () {
  const panel = document.getElementById('chat'), body = document.getElementById('chat-body');
  const floating = document.querySelector('.ask'), heroCard = document.querySelector('.askcard');
  const questions = ['What did he do at Tredence?', 'What did he do before that?', 'Which tools does he use?', 'Is he open to roles?'];
  let opener, widget;

  // The floating button appears once the hero's chat card has scrolled away
  new IntersectionObserver(([entry]) => floating.classList.toggle('on', !entry.isIntersecting)).observe(heroCard);

  async function load() {
    await import('/assets/deep-chat.js');
    widget = document.createElement('deep-chat');
    const bubble = { borderRadius: '1rem', padding: '.65rem .9rem', maxWidth: '86%', fontSize: '1rem', lineHeight: '1.45' };
    Object.assign(widget, {
      connect: { url: '/api/chat', method: 'POST' },
      requestBodyLimits: { maxMessages: 8 },
      history: [{ role: 'ai', text: "Hi. I'm an AI assistant that answers questions about Yogish's work. Pick one or type your own." },
        { role: 'ai', html: questions.map((q) => `<button class="deep-chat-button deep-chat-suggestion-button ask-chip">${q}</button>`).join('') }],
      htmlClassUtilities: { 'ask-chip': { styles: { default: { display: 'block', margin: '0 0 .4rem', padding: '.65rem .9rem', font: '600 .9375rem/1.3 Archivo,sans-serif', color: '#11142b', background: '#dbe5ff', border: '0', borderRadius: '.9rem', textAlign: 'left', cursor: 'pointer' }, hover: { background: '#ffc83d' } } } },
      messageStyles: { default: { shared: { bubble }, user: { bubble: { background: '#2b4eff', color: '#fff' } }, ai: { bubble: { background: '#eef0fb', color: '#11142b' } } },
        html: { shared: { bubble: { background: 'transparent', padding: '0' } } }, loading: { message: { styles: { bubble: { background: '#eef0fb', padding: '.9rem 1.4rem' } } } } },
      textInput: { characterLimit: 400, placeholder: { text: 'Type a question', style: { color: '#50557a' } },
        styles: { container: { borderRadius: '1rem', border: '2px solid #11142b', boxShadow: 'none', width: 'calc(100% - 2rem)', margin: '.75rem 0' }, text: { padding: '.75rem 3rem .75rem .9rem', fontSize: '1rem' } } },
      errorMessages: { overrides: { default: "The chat can't connect. Email syogishmurthy@gmail.com instead." } },
    });
    widget.style.cssText = 'display:block;width:100%;height:100%;border:0;font-family:Archivo,sans-serif;background:#fff';
    body.replaceChildren(widget);
  }

  async function open(button, question) {
    opener = button;
    panel.hidden = false;
    floating.setAttribute('aria-expanded', 'true');
    document.getElementById('chat-close').focus();
    if (!widget) {
      try { await load(); }
      catch { body.innerHTML = '<p class="note">The chat didn\'t load. Email <a href="mailto:syogishmurthy@gmail.com">syogishmurthy@gmail.com</a> instead.</p>'; return; }
    }
    if (question) setTimeout(() => widget.submitUserMessage({ text: question }), 400);
  }
  function close() { panel.hidden = true; floating.setAttribute('aria-expanded', 'false'); opener?.focus(); }

  document.querySelectorAll('[data-open-chat]').forEach((button) => button.addEventListener('click', () => open(button)));
  document.querySelectorAll('[data-q]').forEach((button) => button.addEventListener('click', () => open(button, button.dataset.q)));
  document.getElementById('chat-close').addEventListener('click', close);
  panel.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
})();
