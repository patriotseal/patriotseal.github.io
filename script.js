const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
function closeMenu() {
  if (!menuButton || !nav) return;
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 821px)').addEventListener('change', closeMenu);
}
const serviceSelect = document.querySelector('#service-select');
if (serviceSelect) {
  document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
    const service = link.dataset.service;
    if (Array.from(serviceSelect.options).some(option => option.value === service)) serviceSelect.value = service;
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
