/* ============================================================
   ANIMATIONS.JS — Rich Luxury Motion, Scroll Effects & Micro-Interactions
   ============================================================ */

const Animations = (function ($) {
  'use strict';

  let scrollObserver = null;
  let statsObserver = null;

  /**
   * Page Load Animation
   */
  function initPageLoad() {
    requestAnimationFrame(function () {
      setTimeout(function () {
        $('body').addClass('page-loaded');
      }, 80);
    });
  }

  /**
   * Reading / Scroll Progress Bar
   */
  function initScrollProgress() {
    let $progressBar = $('#scrollProgressBar');
    if (!$progressBar.length) {
      $progressBar = $('<div id="scrollProgressBar" class="scroll-progress-bar"></div>');
      $('body').prepend($progressBar);
    }

    $(window).on('scroll', function () {
      const scrollTop = $(window).scrollTop();
      const docHeight = $(document).height() - $(window).height();
      const progress = (scrollTop / (docHeight || 1)) * 100;
      $progressBar.css('width', Math.min(progress, 100) + '%');
    });
  }

  /**
   * Scroll Animation — Intersection Observer
   */
  function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    if (!elements.length) return;

    if (scrollObserver) {
      scrollObserver.disconnect();
    }

    scrollObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            scrollObserver.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
      }
    );

    elements.forEach(function (el) {
      if (!el.classList.contains('is-visible')) {
        scrollObserver.observe(el);
      }
    });
  }

  /**
   * Observe newly rendered property cards
   */
  function observeNewCards(container) {
    if (!scrollObserver || !container) return;

    const cards = container.querySelectorAll('.animate-on-scroll:not(.is-visible)');
    cards.forEach(function (el) {
      scrollObserver.observe(el);
    });
  }

  /**
   * Navbar scroll effect
   */
  function initNavbarScroll() {
    const $navbar = $('.site-header .navbar');
    const scrollThreshold = 60;

    function updateNavbar() {
      if ($(window).scrollTop() > scrollThreshold) {
        $navbar.addClass('scrolled');
      } else {
        $navbar.removeClass('scrolled');
      }
    }

    $(window).on('scroll', updateNavbar);
    updateNavbar();
  }

  /**
   * Active nav link highlighting
   */
  function initActiveNavLinks() {
    const $sections = $('section[id]');
    const $navLinks = $('.navbar-nav .nav-link');

    $(window).on('scroll', function () {
      const scrollPos = $(window).scrollTop() + 140;

      $sections.each(function () {
        const $section = $(this);
        const top = $section.offset().top;
        const height = $section.outerHeight();
        const id = $section.attr('id');

        if (scrollPos >= top && scrollPos < top + height) {
          $navLinks.removeClass('active');
          $navLinks.filter('[href="#' + id + '"]').addClass('active');
        }
      });
    });
  }

  /**
   * Stat Counter Animation
   */
  function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    if (statsObserver) {
      statsObserver.disconnect();
    }

    statsObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    statNumbers.forEach(function (el) {
      statsObserver.observe(el);
    });
  }

  /**
   * Animate counter element
   */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2200;
    const startTime = performance.now();

    el.classList.add('counting');

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Custom ease-out expo for dramatic count deceleration
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(eased * target);

      el.textContent = current.toLocaleString('en-IN');

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('en-IN');
        el.classList.remove('counting');
      }
    }

    requestAnimationFrame(step);
  }

  /**
   * Smooth scroll for anchor links
   */
  function initSmoothScroll() {
    $(document).on('click', 'a[href^="#"]', function (e) {
      const href = $(this).attr('href');
      if (!href || href === '#' || href.length <= 1) return;

      const target = $(href);

      if (target.length) {
        e.preventDefault();

        // Close mobile nav if open
        const $navCollapse = $('#mainNav');
        if ($navCollapse.hasClass('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance($navCollapse[0]);
          if (bsCollapse) bsCollapse.hide();
        }

        $('html, body').animate(
          { scrollTop: target.offset().top - 80 },
          600,
          'swing'
        );
      }
    });
  }

  /**
   * Interactive subtle 3D card tilt effect on mouse movement
   */
  function initCardParallax() {
    $(document).on('mousemove', '.property-card', function (e) {
      if (window.innerWidth < 992) return;
      const $card = $(this);
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      $card.css('transform', 'perspective(1000px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-6px)');
    });

    $(document).on('mouseleave', '.property-card', function () {
      $(this).css('transform', '');
    });
  }

  /**
   * Initialize all animation modules
   */
  function init() {
    initPageLoad();
    initScrollProgress();
    initScrollAnimations();
    initNavbarScroll();
    initActiveNavLinks();
    initStatCounters();
    initSmoothScroll();
    initCardParallax();
  }

  return {
    init: init,
    initScrollAnimations: initScrollAnimations,
    observeNewCards: observeNewCards
  };
})(jQuery);
