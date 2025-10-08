document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.querySelector('nav');

  const setSectionScrollMargin = () => {
    const navHeight = navbar ? navbar.offsetHeight : 100;
    document.querySelectorAll('section, footer, header, main').forEach(el => {
      el.style.scrollMarginTop = `${navHeight + 16}px`;
    });
  };

  setSectionScrollMargin();
  window.addEventListener('resize', setSectionScrollMargin);

  window.addEventListener('scroll', function() {
    if (!navbar) return;
    navbar.style.background = window.scrollY > 50
      ? 'rgba(15, 15, 35, 0.98)'
      : 'rgba(15, 15, 35, 0.95)';
  });

  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, observerOptions);
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  const subtitle = document.querySelector('.hero .subtitle');
  if (subtitle) {
    const rect = subtitle.getBoundingClientRect();
    subtitle.style.minHeight = `${rect.height}px`;
    subtitle.style.display = 'inline-block';
    subtitle.style.whiteSpace = 'nowrap';

    const originalText = subtitle.textContent.trim();
    subtitle.textContent = '';
    let i = 0;

    const typeWriter = () => {
      if (i < originalText.length) {
        subtitle.textContent += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    };
    setTimeout(typeWriter, 1000);
  }

  const cta = document.querySelector('.cta-button');
  if (cta) {
    cta.addEventListener('click', function(e) {
      const target = document.querySelector('#projects');
      if (!target) return;
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', '#projects');
    });
  }

  const particlesContainer = document.querySelector('.particles');
  if (particlesContainer) particlesContainer.style.pointerEvents = 'none';

  document.addEventListener('mousemove', function(e) {
    const particles = document.querySelectorAll('.particle');
    const mouseX = (e.clientX / window.innerWidth) - 0.5;
    const mouseY = (e.clientY / window.innerHeight) - 0.5;
    particles.forEach((particle, index) => {
      const speed = (index + 1) * 8;
      const x = mouseX * speed;
      const y = mouseY * speed;
      particle.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  });
});
