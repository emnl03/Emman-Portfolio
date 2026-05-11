(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.querySelector('.nav__toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu on link click
    nav.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }



  // Reveal on scroll (toggle so animation can trigger again when re-entering viewport)
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
        else entry.target.classList.remove('is-visible');
      }
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => io.observe(el));
})();

// Close header when scrolling down
(() => {
  const header = document.querySelector('header.topbar');
  if (!header) return;

  let lastY = window.scrollY;
  let ticking = false;


  const apply = (y) => {
    const goingDown = y > lastY;
    header.dataset.scrolled = goingDown ? 'false' : 'true';
    lastY = y;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      apply(window.scrollY);
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
})();




