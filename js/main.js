const projects = window.portfolioProjects;
const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('#project-dialog');
const detail = document.querySelector('#project-detail');
const closeButton = dialog.querySelector('.close-dialog');
const icons = {
  collaboration: '<path d="M3 5h13v9H9l-4 3v-3H3z"/><path d="M19 9h2v10h-2v2l-4-2h-4v-2"/>',
  event: '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 4v4m8-4v4M4 11h16m-12 4h2m3 0h3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  steps: '<path d="M4 20h16M6 16v-3m6 3V9m6 7V5M5 9l5-3 4 1 5-4"/>',
  robot: '<rect x="5" y="8" width="14" height="10" rx="2"/><path d="M12 8V4m-3 9h.01m6 0h.01M8 18v2m8-2v2M3 12v3m18-3v3"/>',
  research: '<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 5.5 5.5M7 11l2-2 2 1 2-2"/>'
};

function node(tag, text, className) {
  const result = document.createElement(tag);
  if (text) result.textContent = text;
  if (className) result.className = className;
  return result;
}

function resourceLink(project) {
  const link = node('a', project.link.label, 'project-resource');
  link.href = project.link.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `${project.title} ${project.link.label} (새 탭)`);
  const arrow = node('span', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  link.append(' ', arrow);
  return link;
}

projects.forEach((project, index) => {
  const card = node('article', '', 'project-card');
  card.id = project.id;
  const head = node('div', '', 'project-card-head');
  const number = String(index + 1).padStart(2, '0');
  head.append(node('span', `${number} / ${project.label}`));
  head.insertAdjacentHTML('beforeend', `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${icons[project.icon]}</svg>`);
  const content = node('div', '', 'project-content');
  const open = node('button', '상세 보기', 'project-open');
  open.type = 'button';
  open.setAttribute('aria-label', `${project.title} 상세 보기`);
  const arrow = node('span', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  open.append(' ', arrow);
  open.addEventListener('click', () => showProject(project, open));
  const actions = node('div', '', 'project-actions');
  actions.append(open);
  if (project.link) actions.append(resourceLink(project));
  content.append(node('div', project.category, 'category'), node('h3', project.title), node('p', project.summary), actions);
  card.append(head, content);
  grid.append(card);
});

let returnFocus;
function addBlock(label, items) {
  if (!items?.length) return;
  const block = node('div', '', 'detail-block');
  block.append(node('h3', label));
  if (items.length === 1) {
    block.append(node('p', items[0], 'detail-summary'));
  } else {
    const list = node('ul');
    list.append(...items.map(item => node('li', item)));
    block.append(list);
  }
  detail.append(block);
}

function renderAsset(asset) {
  const youtube = asset.type === 'youtube' && /^[\w-]{11}$/.test(asset.videoId || '');
  if (!youtube && !asset.url) return null;
  const url = new URL(youtube ? `https://www.youtube-nocookie.com/embed/${asset.videoId}` : asset.url, document.baseURI);
  if (!['http:', 'https:', 'file:'].includes(url.protocol)) return null;
  const figure = node('figure', '', 'asset');
  if (asset.type === 'image') {
    const image = node('img');
    image.src = url.href;
    image.alt = asset.alt || asset.label;
    const zoom = node('button', '', 'zoom-photo');
    zoom.type = 'button';
    zoom.dataset.zoom = asset.url;
    zoom.setAttribute('aria-label', `${asset.label} 확대 보기`);
    zoom.append(image);
    figure.append(zoom, node('figcaption', asset.label));
  } else if (asset.type === 'video') {
    const video = node('video');
    video.src = url.href;
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    figure.append(video, node('figcaption', asset.label));
  } else if (youtube) {
    const frame = node('iframe');
    frame.src = url.href;
    frame.title = asset.label;
    frame.loading = 'lazy';
    frame.allowFullscreen = true;
    figure.append(frame, node('figcaption', asset.label));
  } else {
    const link = node('a', `${asset.label} ↗`);
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    figure.append(link);
  }
  return figure;
}

function showProject(project, trigger) {
  const title = node('h2', project.title);
  title.id = 'detail-title';
  detail.replaceChildren(node('p', project.category, 'category'), title, node('p', project.summary, 'detail-summary'));
  if (project.facts) detail.append(node('p', project.facts, 'detail-facts'));
  if (project.link) {
    const link = resourceLink(project);
    link.classList.add('detail-resource');
    detail.append(link);
  }
  addBlock('문제 정의와 기획 의도', [project.problem]);
  addBlock(project.processTitle || '진행 과정', project.process);
  addBlock('담당 역할과 개인 기여', project.role);
  addBlock(project.resultTitle || '팀 결과', project.work);
  addBlock('배운 점', [project.learning]);
  if (project.assets.length) {
    const media = node('section', '', 'detail-block detail-media');
    media.append(node('h3', '프로젝트 자료 / Project Media'));
    const assets = node('div', '', 'asset-list');
    for (const asset of project.assets) {
      try {
        const rendered = renderAsset(asset);
        if (rendered) assets.append(rendered);
      } catch { /* 잘못된 자료 경로는 화면에 표시하지 않습니다. */ }
    }
    if (assets.childElementCount) {
      media.append(assets);
      detail.append(media);
    }
  }
  returnFocus = trigger;
  dialog.showModal();
  dialog.scrollTop = 0;
  closeButton.focus();
}
closeButton.addEventListener('click', () => dialog.close());
function closeOnBackdrop(event) {
  const modal = event.currentTarget;
  if (event.target !== modal) return;
  const bounds = modal.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) modal.close();
}
dialog.addEventListener('click', closeOnBackdrop);
dialog.addEventListener('close', () => {
  detail.replaceChildren();
  returnFocus?.focus({ preventScroll: true });
});

const imageDialog = document.querySelector('#image-dialog');
const expandedImage = imageDialog.querySelector('img');
const imageCaption = imageDialog.querySelector('p');
const fullImage = imageDialog.querySelector('.full-image');
const closeImage = imageDialog.querySelector('.close-image');
let imageTrigger;
document.addEventListener('click', event => {
  const trigger = event.target.closest('button.zoom-photo[data-zoom]');
  if (!trigger || imageDialog.open) return;
  imageTrigger = trigger;
  const description = trigger.querySelector('img')?.alt || '이미지 확대 보기';
  fullImage.href = trigger.dataset.zoom;
  expandedImage.src = trigger.dataset.zoom;
  expandedImage.alt = description;
  const caption = trigger.dataset.caption ?? description;
  imageCaption.textContent = caption;
  imageCaption.hidden = !caption;
  imageDialog.showModal();
  closeImage.focus();
});
closeImage.addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', closeOnBackdrop);
imageDialog.addEventListener('close', () => {
  expandedImage.removeAttribute('src');
  fullImage.removeAttribute('href');
  imageTrigger?.focus({ preventScroll: true });
});

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const navLinks = [...navigation.querySelectorAll('a')];
function toggleMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
navLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) toggleMenu(false); });

const sections = navLinks.map(link => document.querySelector(link.hash));
function updateNav() {
  let active = -1;
  sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= 120) active = i; });
  if (active >= 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) active = sections.length - 1;
  navLinks.forEach((link, i) => i === active ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
}
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
updateNav();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('arrive');
    observer.unobserve(entry.target);
  }), { threshold: 0.13 });
  document.querySelectorAll('.project-card, .timeline li, .skill-grid article').forEach(element => observer.observe(element));
}
