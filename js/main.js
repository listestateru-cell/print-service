/* ═══════════════════════════════════════════
   ПРИНТ-СЕРВИС — Главный JS
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // === Sticky header ===
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // === Мобильное меню ===
  const burger = document.querySelector('.header__burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('is-active');
      mobileMenu.classList.toggle('is-open');
      document.body.style.overflow = mobileMenu.classList.contains('is-open') ? 'hidden' : '';
    });
    // Закрыть при клике на ссылку
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('is-active');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // === Анимации при скролле (IntersectionObserver) ===
  const aosElements = document.querySelectorAll('[data-aos]');
  if (aosElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Задержка через data-aos-delay
          const delay = parseInt(entry.target.dataset.aosDelay) || 0;
          setTimeout(() => {
            entry.target.classList.add('aos-animate');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    aosElements.forEach(el => observer.observe(el));
  }

  // === Слайдер отзывов ===
  const sliderTrack = document.querySelector('.reviews__track');
  const sliderDots = document.querySelectorAll('.reviews__dot');
  const prevBtn = document.querySelector('.reviews__btn--prev');
  const nextBtn = document.querySelector('.reviews__btn--next');

  if (sliderTrack) {
    let currentSlide = 0;
    const cards = sliderTrack.querySelectorAll('.review-card');
    const getVisibleCount = () => window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
    const maxSlide = () => Math.max(0, cards.length - getVisibleCount());

    const updateSlider = () => {
      const visible = getVisibleCount();
      const cardWidth = sliderTrack.parentElement.offsetWidth;
      const gap = 24;
      const slideWidth = (cardWidth - gap * (visible - 1)) / visible + gap;
      sliderTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
      sliderDots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    };

    const goTo = (n) => {
      currentSlide = Math.min(Math.max(0, n), maxSlide());
      updateSlider();
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentSlide + 1));
    sliderDots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    window.addEventListener('resize', updateSlider, { passive: true });
    updateSlider();

    // Авто-прокрутка
    let autoplay = setInterval(() => goTo(currentSlide >= maxSlide() ? 0 : currentSlide + 1), 5000);
    sliderTrack.addEventListener('mouseenter', () => clearInterval(autoplay));
    sliderTrack.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => goTo(currentSlide >= maxSlide() ? 0 : currentSlide + 1), 5000);
    });
  }

  // === Фильтрация портфолио ===
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('[data-category]');

  if (filterBtns.length && portfolioItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        portfolioItems.forEach(item => {
          const show = cat === 'all' || item.dataset.category === cat;
          item.style.display = show ? '' : 'none';
          if (show) {
            item.style.animation = 'none';
            item.offsetHeight; // reflow
            item.style.animation = '';
          }
        });
      });
    });
  }

  // === Боковая навигация каталога ===
  const catalogNavItems = document.querySelectorAll('.catalog-nav__item');
  const catalogSections = document.querySelectorAll('[data-section]');

  if (catalogNavItems.length) {
    catalogNavItems.forEach(item => {
      item.addEventListener('click', () => {
        catalogNavItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const sec = item.dataset.nav;
        if (sec === 'all') {
          catalogSections.forEach(s => s.style.display = '');
        } else {
          catalogSections.forEach(s => {
            s.style.display = s.dataset.section === sec ? '' : 'none';
          });
        }
      });
    });
  }

  // === FAQ аккордеон ===
  const faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  // === Форма обратной связи ===
  const forms = document.querySelectorAll('form[data-form]');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      if (!btn) return;
      const originalText = btn.textContent;
      btn.textContent = 'Отправляем...';
      btn.disabled = true;
      // Имитация отправки
      setTimeout(() => {
        btn.textContent = 'Отправлено! ✓';
        btn.style.background = '#25D366';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 3000);
      }, 1500);
    });
  });

  // === Счётчики в Hero ===
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => countObserver.observe(c));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + suffix;
      if (current >= target) clearInterval(timer);
    }, 16);
  }

  // === Активный пункт меню ===
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.header__nav-link, .mobile-menu__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // === Плавная прокрутка к якорям ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

});
