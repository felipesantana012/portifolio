function renderSkills() {
  const container = document.querySelector('#skills');
  portfolioData.skills.forEach(group => {
    const card = element('article', 'skill-card');
    card.append(element('h4', '', group.title));
    const tags = element('div', 'tags');
    group.items.forEach(item => tags.append(element('span', 'tag', item)));
    card.append(tags);
    container.append(card);
  });
}
function renderTimeline(selector, items) {
  const container = document.querySelector(selector);
  items.forEach(item => {
    const card = element('article', 'timeline-card');
    card.append(element('span', 'date', item.period), element('h3', '', item.title), element('p', 'place', item.place));
    if (item.description) card.append(element('p', 'muted', item.description));
    if (item.status) card.append(createStatusBadge(item.status));
    container.append(card);
  });
}
function projectLink(label, url) {
  const link = element('a', 'project-link', label + ' ↗');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}
function renderProjects(selector, projects) {
  const container = document.querySelector(selector);
  projects.forEach(project => {
    const card = element('article', 'project');
    const art = element('div', 'project-art');
    if (project.image) {
      const image = element('img', 'project-image');
      image.alt = 'Imagem do projeto ' + project.name;
      image.loading = 'lazy';
      image.decoding = 'async';
      art.append(image);
      image.src = project.image;
    } else {
      art.classList.add('project-art-fallback');
      art.append(element('span', '', project.name));
    }
    const info = element('div', 'project-info');
    info.append(element('span', 'date', project.year), element('h4', '', project.name), element('p', 'muted', project.description));
    if (typeof project.responsive === 'boolean') {
      const device = element('span', 'device-badge');
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('aria-hidden', 'true');
      icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor');
      icon.setAttribute('stroke-width', '1.7');
      icon.setAttribute('stroke-linecap', 'round');
      icon.setAttribute('stroke-linejoin', 'round');
      icon.innerHTML = project.responsive
        ? '<path d="M13 16H3V5h15v5M7 20h5M9 16v4"/><rect x="15" y="11" width="6" height="10" rx="1.2"/><path d="M17.5 18.5h1"/>'
        : '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>';
      device.append(icon, document.createTextNode(project.responsive ? 'Responsivo' : 'Desktop'));
      info.append(device);
    }
    const links = element('div', 'project-links');
    if (project.repository) links.append(projectLink('Código', project.repository));
    if (project.demo) links.append(projectLink('Demonstração', project.demo));
    info.append(links);
    card.append(art, info);
    container.append(card);
  });
}

function renderCourses() {
  const container = document.querySelector('#courses');
  portfolioData.courses.forEach(course => {
    const row = element('article', 'course course-item');
    const status = createStatusBadge(course.status);
    row.append(element('span', 'course-title', course.text), status);
    container.append(row);
  });
}

function createStatusBadge(status) {
  const badge = element('span', 'course-status ' + status);
  const icon = status === 'ongoing'
    ? element('span', 'loading-spinner')
    : element('span', 'course-check', '✓');
  icon.setAttribute('aria-hidden', 'true');
  badge.append(icon, document.createTextNode(status === 'ongoing' ? 'Em andamento' : 'Concluído'));
  return badge;
}
