// Visual enhancements: scroll reveal only (cursor glow removed — not needed)
(function(){
  // Scroll reveal: add ve-hidden to section children and reveal on intersect
  try {
    const sections = Array.from(document.querySelectorAll('section'));
    sections.forEach(section => {
      const children = Array.from(section.children).filter(el => el.tagName.toLowerCase() !== 'script');
      children.forEach((el, i) => {
        el.classList.add('ve-hidden');
        el.style.transition = `all 0.5s ease ${i * 0.08}s`;
      });
    });

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const els = Array.from(entry.target.children).filter(el => el.tagName.toLowerCase() !== 'script');
          els.forEach(el => el.classList.add('ve-in'));
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    sections.forEach(s => observer.observe(s));
  } catch(e) {}
})();
