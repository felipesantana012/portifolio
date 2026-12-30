function initCardAnimations() {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('card-enter');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.skill-card, .timeline-card, .course, .project').forEach(card => {
    const index = [...card.parentElement.children].indexOf(card);
    card.style.setProperty('--entry-delay', Math.min(index, 6) * 60 + 'ms');
    observer.observe(card);
  });
}
