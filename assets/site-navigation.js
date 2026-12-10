(function () {
  'use strict';
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const button = navbar.querySelector('.nav-menu-toggle');
  const links = document.getElementById('primary-navigation');
  if (!button || !links) return;

  function closeMenu(returnFocus = false) {
    links.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Buka menu navigasi');
    if (returnFocus) button.focus();
  }

  button.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  });
  navbar.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('click', event => {
    if (!navbar.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && links.classList.contains('is-open')) closeMenu(true);
  });
  navbar.addEventListener('focusout', event => {
    if (!navbar.contains(event.relatedTarget)) closeMenu();
  });
  const mobile = window.matchMedia('(max-width: 1000px)');
  mobile.addEventListener('change', () => closeMenu());
  const updateScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', updateScroll, {passive: true});
  updateScroll();
})();
