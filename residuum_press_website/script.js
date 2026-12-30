
function shuffleBookCards(container) {
  if (!container) return;
  const shuffledCards = [...container.querySelectorAll('.book-card')];

  for (let i = shuffledCards.length - 1; i > 0; i--) {
    const randomBytes = new Uint32Array(1);
    crypto.getRandomValues(randomBytes);
    const j = randomBytes[0] % (i + 1);
    [shuffledCards[i], shuffledCards[j]] = [shuffledCards[j], shuffledCards[i]];
  }

  shuffledCards.forEach(card => container.appendChild(card));
}

shuffleBookCards(document.querySelector('.book-grid'));
shuffleBookCards(document.querySelector('#shelf-more'));


const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('#site-nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const search = document.querySelector('#book-search');
const cards = [...document.querySelectorAll('.book-card')];
const emptyState = document.querySelector('#filter-empty');
const clearFiltersBtn = document.querySelector('#filter-clear');
const shelves = [...document.querySelectorAll('.shelf')];
let searchTimer = null;

function applyFilters() {
  const q = (search?.value || '').trim().toLowerCase();
  let visibleCount = 0;
  shelves.forEach(shelf => {
    let shelfVisible = 0;
    shelf.querySelectorAll('.book-card').forEach(card => {
      const haystack = `${card.dataset.title} ${card.dataset.label}`;
      const show = !q || haystack.includes(q);
      card.classList.toggle('hidden', !show);
      if (show) { shelfVisible++; visibleCount++; }
    });
    shelf.classList.toggle('hidden', shelfVisible === 0);
  });
  emptyState?.classList.toggle('hidden', visibleCount !== 0);
}

clearFiltersBtn?.addEventListener('click', () => {
  if (search) search.value = '';
  applyFilters();
});

search?.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(applyFilters, 120);
});

document.querySelectorAll('.shelf-row[data-shelf-row]').forEach(row => {
  const track = row.querySelector('.shelf-track');
  if (!track) return;
  const updateEdge = () => {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    row.classList.toggle('at-end', atEnd);
  };
  track.addEventListener('scroll', updateEdge, { passive: true });
  updateEdge();
  const key = row.dataset.shelfRow;
  document.querySelectorAll(`[data-shelf-nav="${key}"] button`).forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = Number(btn.dataset.dir);
      const amount = Math.min(track.clientWidth * 0.8, 480) * dir;
      track.scrollBy({ left: amount, behavior: 'smooth' });
    });
  });
});

const header = document.querySelector('.site-header');
if (header) {
  const setScrolled = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });
}


const heroSliceEls = document.querySelectorAll('.hero-slices .hs');
if (heroSliceEls.length) {
  setTimeout(() => {
    heroSliceEls.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateX(0)';
    });
  }, 700);
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll('.book-card, .about-card, .section-heading, .universe-copy, .legal-section');
  revealTargets.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(el => io.observe(el));
}
