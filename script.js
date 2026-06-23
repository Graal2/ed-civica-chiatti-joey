// Scroll reveal animation
document.addEventListener('DOMContentLoaded', () => {
  // Add reveal class to elements
  const targets = document.querySelectorAll(
    '.cia-card, .threat-item, .sift-item, .misinfo-item, .right-item, ' +
    '.rule-item, .defense-item, .timeline-item, .fact-box, .quote-card, ' +
    '.compare-card, .identity-card, .factcheck-box, .breach-alert, ' +
    '.defense-box, .col-text p, .section-intro, .conclusion-content p'
  );

  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 6) * 0.07}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  targets.forEach(el => observer.observe(el));

  // Smooth active nav link highlighting
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--gold)'
            : 'rgba(245, 240, 232, 0.7)';
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => sectionObserver.observe(s));
});
