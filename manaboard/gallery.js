(() => {
  const gallery = document.querySelector('.mana-gallery');
  if (!gallery) return;
  const image = gallery.querySelector('#gallery-image');
  const caption = gallery.querySelector('#gallery-caption');
  const stage = gallery.querySelector('.mana-stage');
  const buttons = [...gallery.querySelectorAll('.mana-thumbs button')];
  function show(button) {
    image.src = button.dataset.src;
    image.alt = button.dataset.alt;
    caption.textContent = button.dataset.caption;
    stage.classList.toggle('app-view', button.dataset.kind !== 'concept');
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
  }
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => show(b));
    b.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const j = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (i + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      buttons[j].focus();
      show(buttons[j]);
    });
  });
})();
