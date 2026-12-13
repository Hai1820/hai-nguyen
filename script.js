(() => {
  const button = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  if (!button || !nav) return;

  const mobile = matchMedia('(max-width: 680px)');
  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span').textContent = open ? '−' : '+';
    nav.hidden = mobile.matches && !open;
  }
  function sync() {
    button.hidden = !mobile.matches;
    setOpen(false);
  }
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!mobile.matches || !link) return;
    const section = document.getElementById(link.hash.slice(1));
    setOpen(false);
    if (section) {
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  if (mobile.addEventListener) mobile.addEventListener('change', sync);
  else mobile.addListener(sync);
  sync();
})();
