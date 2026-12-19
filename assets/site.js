// Hero sheet: a printed table where a left-to-right pass marks the cells that don't match
(function () {
  const canvas = document.getElementById('sheet');
  const paint = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Same pattern on every visit and at every size
  const noise = (row, col, salt) => { const v = Math.sin(row * 127.1 + col * 311.7 + salt * 74.7) * 43758.5453; return v - Math.floor(v); };

  function draw(progress) {
    const width = canvas.clientWidth, height = canvas.clientHeight, ratio = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    }
    paint.setTransform(ratio, 0, 0, ratio, 0, 0);
    paint.clearRect(0, 0, width, height);
    const cols = Math.max(14, Math.min(100, Math.round(width / 24))), rows = Math.round(height / 13);
    const cellW = width / cols, cellH = height / rows;
    for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
      const checked = (col + noise(row, 0, 5) * 3) / (cols + 3) < progress;
      const wrong = noise(row, col, 1) > .978;
      const x = col * cellW, y = row * cellH;
      if (checked && wrong) { paint.fillStyle = '#ffe24a'; paint.fillRect(x, y, cellW, cellH); }
      paint.fillStyle = checked ? '#1b1f3b' : '#b9bed0';
      // Each column has its own typical width, like a real table
      const bar = cellW * (.28 + .3 * noise(0, col, 2) + .22 * noise(row, col, 3));
      paint.fillRect(x + cellW * .12, y + cellH * .36, bar, cellH * .28);
    }
  }

  let done = still;
  if (still) draw(1);
  else {
    let start;
    const step = (time) => { start ??= time; const part = Math.min((time - start) / 2200, 1); draw(part); if (part < 1) requestAnimationFrame(step); else done = true; };
    requestAnimationFrame(step);
  }
  addEventListener('resize', () => { if (done) draw(1); });
})();

// Copy email, with the address itself as the fallback
document.getElementById('copy').addEventListener('click', async () => {
  const note = document.getElementById('copied');
  try { await navigator.clipboard.writeText('syogishmurthy@gmail.com'); note.textContent = 'Email copied.'; }
  catch { note.textContent = 'Copying is blocked here. Select the address above instead.'; }
});

// Chat: the open-source Deep Chat widget, downloaded only when someone opens it
(function () {
  const panel = document.getElementById('chat'), body = document.getElementById('chat-body');
  const floating = document.querySelector('.ask'), hero = document.querySelector('.hero .actions');
  const questions = ['What did he do at Tredence?', 'What did he do before that?', 'Which tools does he use?', 'Is he open to roles?'];
  let opener, widget;

  // The floating button appears once the hero's own button has scrolled away
  new IntersectionObserver(([entry]) => floating.classList.toggle('on', !entry.isIntersecting)).observe(hero);

  async function load() {
    await import('/assets/deep-chat.js');
    widget = document.createElement('deep-chat');
    const bubble = { borderRadius: '0', padding: '.6rem .8rem', maxWidth: '86%', fontSize: '1rem', lineHeight: '1.45' };
    Object.assign(widget, {
      connect: { url: '/api/chat', method: 'POST' },
      requestBodyLimits: { maxMessages: 8 },
      history: [{ role: 'ai', text: "Hi. I'm an AI assistant that answers questions about Yogish's work. Pick one or type your own." },
        { role: 'ai', html: questions.map((q) => `<button class="deep-chat-button deep-chat-suggestion-button ask-chip">${q}</button>`).join('') }],
      htmlClassUtilities: { 'ask-chip': { styles: { default: { display: 'block', margin: '0 0 .4rem', padding: '.55rem .8rem', font: '600 .9375rem/1.3 Archivo,sans-serif', color: '#1b1f3b', background: '#fff', border: '2px solid #1b1f3b', borderRadius: '0', textAlign: 'left', cursor: 'pointer' }, hover: { background: '#ffe24a' } } } },
      messageStyles: { default: { shared: { bubble }, user: { bubble: { background: '#1b1f3b', color: '#fff' } }, ai: { bubble: { background: '#eceef4', color: '#1b1f3b' } } },
        html: { shared: { bubble: { background: 'transparent', padding: '0' } } }, loading: { message: { styles: { bubble: { background: '#eceef4', padding: '.9rem 1.4rem' } } } } },
      textInput: { characterLimit: 400, placeholder: { text: 'Type a question', style: { color: '#4d5170' } },
        styles: { container: { borderRadius: '0', border: '2px solid #1b1f3b', boxShadow: 'none', width: 'calc(100% - 2rem)', margin: '.75rem 0' }, text: { padding: '.75rem 3rem .75rem .8rem', fontSize: '1rem' } } },
      errorMessages: { overrides: { default: "The chat can't connect. Email syogishmurthy@gmail.com instead." } },
    });
    widget.style.cssText = 'display:block;width:100%;height:100%;border:0;font-family:Archivo,sans-serif;background:#fff';
    body.replaceChildren(widget);
  }

  async function open(event) {
    opener = event.currentTarget;
    panel.hidden = false;
    floating.setAttribute('aria-expanded', 'true');
    document.getElementById('chat-close').focus();
    if (widget) return;
    try { await load(); }
    catch { body.innerHTML = '<p class="note">The chat didn\'t load. Email <a href="mailto:syogishmurthy@gmail.com">syogishmurthy@gmail.com</a> instead.</p>'; }
  }
  function close() { panel.hidden = true; floating.setAttribute('aria-expanded', 'false'); opener?.focus(); }

  document.querySelectorAll('[data-open-chat]').forEach((button) => button.addEventListener('click', open));
  document.getElementById('chat-close').addEventListener('click', close);
  panel.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
})();
