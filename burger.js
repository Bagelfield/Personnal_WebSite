const siteHeader = document.getElementById('siteHeader');
const navOverlay = document.getElementById('navOverlay');
const burgerBtn  = document.getElementById('burgerBtn');

function toggleMenu(force) {
  const isOpen = force !== undefined ? force : !siteHeader.classList.contains('is-open');

  siteHeader.classList.toggle('is-open', isOpen);
  navOverlay.setAttribute('aria-hidden', !isOpen);
  burgerBtn.setAttribute('aria-expanded', isOpen);
  burgerBtn.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

// Bouton logo : toggle (ouvre ET ferme)
burgerBtn.addEventListener('click', () => toggleMenu());

// Overlay : ferme
navOverlay.addEventListener('click', () => toggleMenu(false));

// Liens de nav : ferme après navigation
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Escape : ferme
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false);
});