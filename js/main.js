/* ==========================================================================
   Kurbing Website - Shared Vanilla JavaScript
   ========================================================================== */

function initAll() {
  initMobileDrawer();
  initScrollReveal();
  initReviewsCarousel();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll);
} else {
  initAll();
}

/**
 * Mobile & Tablet Slide-Out Navigation Drawer
 */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-drawer-overlay');

  if (!toggleBtn || !drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  const toggleDrawer = (e) => {
    if (e) e.preventDefault();
    if (drawer.classList.contains('is-open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  window.toggleKurbingMenu = toggleDrawer;
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });
}

/**
 * Scroll-Triggered Entrance Reveal (mirrors Elementor fadeIn)
 */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal-on-scroll');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * Google Reviews Carousel & Read More Toggles
 */
function initReviewsCarousel() {
  const track = document.getElementById('grw-carousel-track');
  const prevBtn = document.getElementById('grw-prev-btn');
  const nextBtn = document.getElementById('grw-next-btn');
  const dotsContainer = document.getElementById('grw-dots');

  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  const cards = Array.from(track.querySelectorAll('.grw-card'));
  let currentPage = 0;

  const getPerPage = () => {
    const w = window.innerWidth;
    if (w <= 544) return 1;
    if (w <= 1024) return 2;
    return 4;
  };

  const getTotalPages = () => Math.ceil(cards.length / getPerPage());

  const renderDots = () => {
    const totalPages = getTotalPages();
    if (currentPage >= totalPages) currentPage = totalPages - 1;
    dotsContainer.innerHTML = '';

    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'grw-dot' + (i === currentPage ? ' is-active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => {
        currentPage = i;
        updateCarousel();
      });
      dotsContainer.appendChild(dot);
    }
  };

  const updateCarousel = () => {
    const perPage = getPerPage();
    const totalPages = getTotalPages();
    if (currentPage < 0) currentPage = totalPages - 1;
    if (currentPage >= totalPages) currentPage = 0;

    const firstCardIndex = currentPage * perPage;
    const targetCard = cards[Math.min(firstCardIndex, cards.length - 1)];
    const offset = targetCard ? targetCard.offsetLeft : 0;
    track.style.transform = `translateX(-${offset}px)`;

    const dots = dotsContainer.querySelectorAll('.grw-dot');
    dots.forEach((d, idx) => d.classList.toggle('is-active', idx === currentPage));
  };

  prevBtn.addEventListener('click', () => {
    currentPage--;
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    currentPage++;
    updateCarousel();
  });

  window.addEventListener('resize', () => {
    renderDots();
    updateCarousel();
  });

  // Read more toggles
  track.querySelectorAll('.grw-read-more-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const textEl = btn.previousElementSibling;
      if (!textEl) return;
      const expanded = !textEl.classList.contains('is-clamped');
      textEl.classList.toggle('is-clamped', expanded);
      btn.textContent = expanded ? 'read more' : 'read less';
    });
  });

  renderDots();
  updateCarousel();
}
