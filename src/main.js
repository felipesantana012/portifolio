function initPortfolio() {
  renderSkills();
  renderTimeline('#experience-list', portfolioData.experience);
  renderTimeline('#education-list', portfolioData.education);
  renderCourses();
  renderProjects('#junior-projects', portfolioData.juniorProjects);
  renderProjects('#pleno-projects', portfolioData.plenoProjects);
  document.querySelector('#pleno-empty').hidden = portfolioData.plenoProjects.length > 0;
  initNavigation();
  initProjectTabs();
  initCardAnimations();
  document.querySelector('#year').textContent = new Date().getFullYear();
}

initPortfolio();
