// Smooth scroll behavior is handled by CSS
// Add interactive elements here

// Mobile menu toggle (if needed in future)
document.addEventListener('DOMContentLoaded', function () {
  // Scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all project cards and skill categories
  const cards = document.querySelectorAll('.project-card, .skill-category');
  cards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
  });

  // Active navigation link
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 200) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === currentSection) {
        link.style.color = 'var(--primary-color)';
      } else {
        link.style.color = 'var(--text-secondary)';
      }
    });
  });
});
