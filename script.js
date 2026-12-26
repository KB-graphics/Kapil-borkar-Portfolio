(() => {
  'use strict';
  const config = window.PORTFOLIO_PROJECTS || {};
  const themes = ['visual-one', 'visual-two', 'visual-three', 'visual-four', 'visual-five'];
  const allowedLink = (link) => {
    try { const u = new URL(link); return ['https:', 'http:'].includes(u.protocol) ? u.href : null; }
    catch { return null; }
  };
  const el = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };
  const getImages = p => [...new Set([p.image, ...(Array.isArray(p.images) ? p.images : [])].filter(Boolean))];
  const getMedia = p => {
    const list = [...new Set([p.video, ...(Array.isArray(p.videos) ? p.videos : [])].filter(Boolean))].map(src => ({src, kind:'video'}));
    const pictures = getImages(p).filter(img => img !== p.poster).map(src => ({src, kind:'image'}));
    return [...pictures, ...list];
  };
  const makeLink = (p) => {
    const href = allowedLink(p.link);
    if (!href) return null;
    const a = el('a', 'project-action', (p.linkLabel || 'View project') + ' ↗');
    a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  };
  const dialog = document.getElementById('project-dialog');
  const previewImage = document.getElementById('dialog-image');
  const previewVideo = document.getElementById('dialog-video');
  const prev = document.getElementById('dialog-prev');
  const next = document.getElementById('dialog-next');
  let active = null, activeImages = [], index = 0, previousFocus;
  function showImage() {
    const item = activeImages[index];
    previewVideo.pause();
    previewVideo.removeAttribute('src'); previewVideo.load();
    if (item.kind === 'video') {
      previewImage.hidden = true; previewVideo.hidden = false;
      previewImage.removeAttribute('src');
      previewVideo.src = item.src;
      if (active.poster) previewVideo.poster = active.poster;
      else previewVideo.removeAttribute('poster');
    } else {
      previewVideo.hidden = true; previewImage.hidden = false;
      previewImage.src = item.src;
      previewImage.alt = (active.imageAlt || active.title) + (activeImages.length > 1 ? ' — image ' + (index + 1) : '');
    }
    document.getElementById('dialog-count').textContent = (index + 1) + ' / ' + activeImages.length;
    prev.disabled = activeImages.length < 2;
    next.disabled = activeImages.length < 2;
  }
  function move(step) {
    if (activeImages.length > 1) {
      index = (index + step + activeImages.length) % activeImages.length;
      showImage();
    }
  }
  function openPreview(p) {
    active = p; activeImages = getMedia(p); index = 0;
    if (!activeImages.length) return;
    previousFocus = document.activeElement;
    document.getElementById('dialog-title').textContent = p.title;
    document.getElementById('dialog-category').textContent = p.type || 'Project';
    document.getElementById('dialog-description').textContent = p.description || '';
    const links = document.getElementById('dialog-links');
    links.replaceChildren();
    const link = makeLink(p); if (link) links.append(link);
    showImage(); dialog.showModal();
  }
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
  });
  dialog.addEventListener('close', () => {
    previewImage.removeAttribute('src');
    previewVideo.pause(); previewVideo.removeAttribute('src'); previewVideo.load();
    previousFocus?.focus();
  });
  function projectCard(p, category, i) {
    const card = el('article', 'project-card reveal' + (p.wide ? ' project-wide' : '') + (category === 'graphic' ? ' graphic-card' : ''));
    const images = getImages(p);
    const media = getMedia(p);
    const isVideo = media.some(m => m.kind === 'video');
    const cover = p.poster || images[0];
    const link = makeLink(p);
    let visualTag = media.length && (category === 'graphic' || category === 'figma' || !link) ? 'button' : link ? 'a' : 'div';
    const visual = el(visualTag, 'project-visual ' + (themes.includes(p.theme) ? p.theme : themes[i % themes.length]));
    if (visualTag === 'button') {
      visual.type = 'button'; visual.setAttribute('aria-label', 'Preview ' + p.title);
      visual.addEventListener('click', () => openPreview(p));
    } else if (visualTag === 'a') {
      visual.href = link.href; visual.target = '_blank'; visual.rel = 'noopener noreferrer';
      visual.setAttribute('aria-label', (p.linkLabel || 'View project') + ': ' + p.title);
    }
    visual.append(el('span', 'visual-label', p.type || 'Project'));
    if (cover) {
      const img = el('img', 'project-image' + (category === 'frontend' ? ' project-logo' : ''));
      img.src = cover; img.alt = p.imageAlt || p.title; img.loading = 'lazy'; img.decoding = 'async';
      img.addEventListener('error', () => {
        img.replaceWith(el('span', 'visual-word missing-image', p.word || p.title));
      }, {once: true});
      visual.append(img);
    } else {
      visual.append(el('span', 'visual-word', p.word || p.title));
    }
    if (isVideo && category === 'graphic') visual.append(el('span', 'video-play-mark', '▶'));
    visual.append(el('span', 'visual-bottom', visualTag === 'button' ? (isVideo ? 'Play video' : 'View project') + (media.length > 1 ? ' / ' + media.length + ' items' : '') : p.linkLabel || 'Selected work'));
    card.append(visual);
    const info = el('div', 'project-info');
    const text = el('div'); text.append(el('span', '', p.type || 'Project'), el('h3', '', p.title));
    info.append(text);
    if (link) { const arrow = el('a', 'project-link', '↗'); arrow.href = link.href; arrow.target = '_blank'; arrow.rel = 'noopener noreferrer'; arrow.setAttribute('aria-label', (p.linkLabel || 'View project') + ': ' + p.title); info.append(arrow); }
    card.append(info);
    if (p.description) card.append(el('p', 'project-description', p.description));
    if (Array.isArray(p.tools) && p.tools.length) {
      const tags = el('div', 'project-tools'); p.tools.forEach(t => tags.append(el('span', '', t))); card.append(tags);
    }
    const actions = el('div', 'project-actions');
    if (media.length && category !== 'graphic') {
      const preview = el('button', 'project-action', media.length > 1 ? 'View gallery ↗' : isVideo ? 'Play video ↗' : 'View image ↗'); preview.type = 'button';
      preview.addEventListener('click', () => openPreview(p)); actions.append(preview);
    }
    if (link) actions.append(link);
    if (actions.childElementCount) card.append(actions);
    return card;
  }
  const manualGraphic = Array.isArray(config.graphic) ? config.graphic : [];
  const manualMedia = new Set(manualGraphic.flatMap(p => getMedia(p).map(m => m.src)));
  const autoGraphic = (window.AUTO_GRAPHIC_PROJECTS || []).filter(p => getMedia(p).every(m => !manualMedia.has(m.src)));
  const allGraphic = [...manualGraphic, ...autoGraphic];
  const categories = [
    ['frontend-grid', config.frontend || [], 'frontend'],
    ['figma-grid', config.figma || [], 'figma']
  ];
  for (const [id, projects, category] of categories) {
    const grid = document.getElementById(id);
    if (!Array.isArray(projects) || projects.length === 0) {
      const empty = el('div', 'project-empty');
      empty.append(el('h4', '', 'More work coming soon.'), el('p', '', 'This collection is being updated with new projects.'));
      grid.append(empty);
    } else projects.forEach((project, i) => grid.append(projectCard(project, category, i)));
  }
  const graphicGrid = document.getElementById('graphic-grid');
  const filters = document.getElementById('graphic-filters');
  const search = document.getElementById('graphic-search');
  const more = document.getElementById('graphic-more');
  const status = document.getElementById('graphic-status');
  let selected = 'All', visibleLimit = 24;
  const groupName = p => p.category || (getMedia(p).some(m => m.kind === 'video') ? 'Videos' : 'Graphic designs');
  const groups = ['All', ...new Set(allGraphic.map(groupName))];
  groups.forEach(group => {
    const btn = el('button', 'graphic-filter', group);
    btn.type = 'button'; btn.setAttribute('aria-pressed', String(group === selected));
    btn.addEventListener('click', () => {
      selected = group; visibleLimit = 24;
      filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.textContent === selected)));
      renderGraphic();
    });
    filters.append(btn);
  });
  function renderGraphic() {
    const query = search.value.trim().toLowerCase();
    const matching = allGraphic.filter(p =>
      (selected === 'All' || groupName(p) === selected) &&
      (!query || (p.title + ' ' + (p.type || '') + ' ' + groupName(p)).toLowerCase().includes(query))
    );
    graphicGrid.replaceChildren();
    matching.slice(0,visibleLimit).forEach((p,i) => {
      const card = projectCard(p,'graphic',i);
      card.classList.add('visible');
      graphicGrid.append(card);
    });
    if (!matching.length) {
      const empty = el('div','project-empty');
      empty.append(el('h4','',allGraphic.length ? 'No matching projects.' : 'More work coming soon.'),
        el('p','',allGraphic.length ? 'Try another search or category.' : 'This collection is being updated with new projects.'));
      graphicGrid.append(empty);
    }
    more.hidden = visibleLimit >= matching.length;
    status.textContent = matching.length ? 'Showing ' + Math.min(visibleLimit,matching.length) + ' of ' + matching.length + ' projects' : '';
  }
  search.addEventListener('input', () => { visibleLimit=24;renderGraphic(); });
  more.addEventListener('click', () => { visibleLimit+=24;renderGraphic(); });
  renderGraphic();
  // Keep the original scroll reveal; reveal all when the API is unavailable.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -15px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));
  document.documentElement.classList.add('js-ready');
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  function closeMenu() { navLinks.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(navLinks.classList.toggle('open')));
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
})();
