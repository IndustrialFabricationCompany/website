const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  menuButton.querySelector('.menu-label').textContent = 'Menu';
}

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
  menuButton.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);

const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projectCards = [...document.querySelectorAll('[data-project]')];

function filterProjects(category) {
  filterButtons.forEach(button => {
    const active = button.dataset.filter === category;
    button.setAttribute('aria-pressed', String(active));
    button.classList.toggle('active', active);
  });
  let count = 0;
  projectCards.forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) count += 1;
  });
  document.querySelectorAll('[data-work-category]').forEach(group => {
    group.hidden = category !== 'all' && group.dataset.workCategory !== category;
  });
  const counter = document.querySelector('#work-count');
  const unit = counter.dataset.unit || 'project';
  counter.textContent = `Showing ${count} ${unit}${count === 1 ? '' : 's'}.`;
}
filterButtons.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
document.querySelectorAll('[data-show-work]').forEach(link => link.addEventListener('click', () => filterProjects(link.dataset.showWork)));

const projects = {
  ducting: { title: 'DUCTING & TRANSITIONS', category: 'CUSTOM FABRICATION', image: 'assets/ducting.jpg', alt: 'Large red industrial ducting installation with steel support framing', description: 'Industrial ductwork is one of our core fabrication capabilities. We work with carbon and stainless steel to build duct sections, cones, and transitions around the requirements of each project.' },
  stacks: { title: 'STACK FABRICATION', category: 'CUSTOM FABRICATION', image: 'assets/stacks.jpg', alt: 'Large cylindrical steel stack section being fabricated inside the shop', description: 'Stack fabrication brings together material handling, fit-up, and welding at scale. Our shop supports the fabrication of large industrial sections and assemblies.' },
  tanks: { title: 'TANKS & VESSELS', category: 'CUSTOM FABRICATION', image: 'assets/tanks.jpg', alt: 'Large painted steel vessel secured on a flatbed trailer', description: 'Custom tanks, non-code vessels, and piping are part of our fabrication work. Share your drawings, material requirements, and intended application so we can discuss the right approach.' },
  structural: { title: 'STRUCTURAL FABRICATION', category: 'CUSTOM FABRICATION', image: 'assets/structural.jpg', alt: 'Structural steel framework supporting a large outdoor scoreboard', description: 'From structural steel for residential homes to equipment support frames and platforms, we fabricate steelwork for a range of project requirements. This scoreboard framework is an example from our existing project portfolio.' }
};

const projectDialog = document.querySelector('#project-dialog');
const catalogElement = document.querySelector('#work-catalog');
const galleryProjects = catalogElement ? JSON.parse(catalogElement.textContent) : projects;
let currentProjectId;

function showProject(id) {
  const project = galleryProjects[id];
  if (!project) return;
  currentProjectId = id;
  const image = document.querySelector('#dialog-project-image');
  image.src = project.image;
  image.alt = project.alt;
  document.querySelector('#dialog-project-category').textContent = project.category;
  document.querySelector('#project-dialog-title').textContent = project.title;
  document.querySelector('#dialog-project-description').textContent = project.description;
  const galleryPosition = document.querySelector('#gallery-position');
  if (galleryPosition) {
    const visibleIds = projectCards.filter(card => !card.hidden).map(card => card.dataset.project);
    galleryPosition.textContent = `${visibleIds.indexOf(id) + 1} of ${visibleIds.length}`;
  }
  if (!projectDialog.open) projectDialog.showModal();
  document.body.classList.add('modal-open');
}

projectCards.forEach(card => (card.querySelector('.work-photo-button') || card).addEventListener('click', () => showProject(card.dataset.project)));

function stepGallery(direction) {
  const visibleIds = projectCards.filter(card => !card.hidden).map(card => card.dataset.project);
  if (!visibleIds.length) return;
  const nextIndex = (visibleIds.indexOf(currentProjectId) + direction + visibleIds.length) % visibleIds.length;
  showProject(visibleIds[nextIndex]);
}
document.querySelectorAll('[data-gallery-step]').forEach(button => button.addEventListener('click', () => stepGallery(Number(button.dataset.galleryStep))));
document.addEventListener('keydown', event => {
  if (!catalogElement || !projectDialog.open || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  stepGallery(event.key === 'ArrowLeft' ? -1 : 1);
});
document.querySelector('#project-quote')?.addEventListener('click', () => {
  projectDialog.close();
  document.querySelector('#name')?.focus({ preventScroll: true });
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelectorAll('[data-close-dialog]').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
});

const requestedCategory = new URLSearchParams(window.location.search).get('work');
if (requestedCategory && filterButtons.some(button => button.dataset.filter === requestedCategory)) {
  filterProjects(requestedCategory);
}
document.querySelector('#year').textContent = new Date().getFullYear();
