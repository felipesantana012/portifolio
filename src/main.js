const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const navLinks = [...navigation.querySelectorAll('a')];

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', String(navigation.classList.toggle('open')));
});
navLinks.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

renderSkills();
renderTimeline('#experience-list', portfolioData.experience);
renderTimeline('#education-list', portfolioData.education);
portfolioData.courses.forEach(course => document.querySelector('#courses').append(element('p', 'course', course)));
renderProjects('#junior-projects', portfolioData.juniorProjects);
renderProjects('#pleno-projects', portfolioData.plenoProjects);
document.querySelector('#pleno-empty').hidden = portfolioData.plenoProjects.length > 0;

const projectTabs = [...document.querySelectorAll('[role="tab"]')];
function selectProjectTab(tab) {
  projectTabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
}
projectTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectProjectTab(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % projectTabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + projectTabs.length) % projectTabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = projectTabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectProjectTab(projectTabs[next]);
    projectTabs[next].focus();
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
