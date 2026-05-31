
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
if (navToggle && nav) navToggle.addEventListener('click', () => nav.classList.toggle('open'));

const topBtn = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  if (topBtn) topBtn.classList.toggle('show', window.scrollY > 500);
});
if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const img = lightbox.querySelector('img');
  document.querySelectorAll('[data-img]').forEach(btn => {
    btn.addEventListener('click', () => {
      img.src = btn.dataset.img;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });
  const close = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    img.src = '';
  };
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

const search = document.querySelector('[data-form-search]');
const filter = document.querySelector('[data-form-filter]');
const cards = Array.from(document.querySelectorAll('[data-form-card]'));
function applyFormFilters() {
  const q = (search?.value || '').trim().toLowerCase();
  const owner = filter?.value || '';
  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const cardOwner = card.dataset.owner || '';
    const okSearch = !q || text.includes(q);
    const okOwner = !owner || cardOwner.includes(owner);
    card.style.display = okSearch && okOwner ? '' : 'none';
  });
}
if (search) search.addEventListener('input', applyFormFilters);
if (filter) filter.addEventListener('change', applyFormFilters);
