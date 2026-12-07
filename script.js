// Add your affiliate URLs to the url fields. Empty fields show “Link coming soon.”
const picks = [
  { name: 'The Slow Morning Mug', category: 'home', image: 'mug', description: 'A chunky striped mug for your first sip.', url: 'http://www.google.com' },
  { name: 'Everyday Body Oil', category: 'beauty', image: 'oil', description: 'A little extra care after the shower.', url: '' },
  { name: 'The Suede Shoulder Bag', category: 'style', image: 'bag', description: 'Chocolate suede for everyday errands.', url: '' },
  { name: 'The Slow Morning Mugs', category: 'extra', image: 'mug', description: 'A chunky striped mug for your first sip.', url: 'http://www.google.com' },
  { name: 'The Amber Candle', category: 'home', image: 'candle', description: 'A warm glow for winding down.', url: '' }
];

const grid = document.querySelector('#products');

for (const pick of picks) {
  const card = document.createElement('article');
  card.className = 'product';
  card.dataset.category = pick.category;

  const photo = document.createElement('img');
  photo.src = 'assets/' + pick.image + '.webp';
  photo.alt = '';
  photo.loading = 'lazy';

  const category = document.createElement('p');
  category.className = 'eyebrow product-category';
  category.textContent = pick.category;

  const title = document.createElement('h3');
  title.textContent = pick.name;

  const description = document.createElement('p');
  description.textContent = pick.description;

  const action = document.createElement(pick.url ? 'a' : 'span');
  action.className = pick.url ? 'text-link' : 'pending';
  action.textContent = pick.url ? 'Shop this pick' : 'Link coming soon';

  if (pick.url) {
    action.href = pick.url;
    action.rel = 'sponsored noopener';
    action.target = '_blank';
    action.setAttribute('aria-label', 'Shop ' + pick.name + ' (opens in a new tab)');
  }

  card.append(photo, category, title, description, action);
  grid.append(card);
}

const filters = document.querySelectorAll('[data-filter]');
const status = document.querySelector('#filter-status');

for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const button of filters) {
      button.setAttribute('aria-pressed', button === filter);
    }

    let count = 0;
    for (const card of grid.children) {
      card.hidden = filter.dataset.filter !== 'all' && card.dataset.category !== filter.dataset.filter;
      if (!card.hidden) count++;
    }
    status.textContent = count + (count === 1 ? ' pick shown' : ' picks shown');
  });
}

if (picks.some(pick => pick.url)) {
  document.querySelector('.disclosure').textContent =
    'I may earn a commission when you purchase through links in this section.';
}

const scene = document.querySelector('[data-tilt]');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

function resetTilt() {
  scene.style.removeProperty('--rx');
  scene.style.removeProperty('--ry');
}

scene.addEventListener('pointermove', event => {
  if (motion.matches || !finePointer.matches) return;

  const bounds = scene.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;

  scene.style.setProperty('--rx', (-y * 15) + 'deg');
  scene.style.setProperty('--ry', (x * 18) + 'deg');
});

scene.addEventListener('pointerleave', resetTilt);
motion.addEventListener('change', resetTilt);