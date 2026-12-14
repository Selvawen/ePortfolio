const menuButton = document.querySelector('.menu-toggle');
const navigationLinks = document.querySelector('#nav-links');

if (menuButton && navigationLinks) {
  document.documentElement.classList.add('js');
  menuButton.hidden = false;

  const setMenuOpen = (isOpen) => {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    navigationLinks.classList.toggle('is-open', isOpen);
    menuButton.querySelector('span').textContent = isOpen ? '−' : '+';
  };

  menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navigationLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  const mobileNavigation = window.matchMedia('(max-width: 760px)');
  mobileNavigation.addEventListener('change', () => setMenuOpen(false));
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
