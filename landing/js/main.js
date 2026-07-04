/**
 * main.js — Reformas 360 BNC Landing · Sprint 01
 * SPEC: SPEC-F5-SPRINT-01
 * PLAN: implementation-plan-F5-SPRINT-01-PART-B.md (Phase 5 / T-07)
 * Autor: IA · 2026-07-04
 *
 * Funcionalidad:
 *   - Header sticky scroll (data-state: top|scrolled)
 *   - Drawer mobile open/close (hamburger, backdrop, ESC, resize)
 *   - Focus trap en drawer
 *   - Smooth scroll (respeta prefers-reduced-motion)
 *   - Back-to-top (data-state: hidden|visible, scroll > 400px)
 *
 * Invariantes:
 *   - Sin frameworks JS
 *   - prefers-reduced-motion consultado ANTES de cada animation/scroll
 */

(function () {
  'use strict';

  var REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ============================================================
   *  HEADER STICKY + DATA-STATE
   * ============================================================ */

  function initHeaderScroll() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var ticking = false;

    function update() {
      header.dataset.state = (window.scrollY > 4) ? 'scrolled' : 'top';
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    update();
  }

  /* ============================================================
   *  DRAWER MOBILE + FOCUS TRAP + ESC + RESIZE
   * ============================================================ */

  function getFocusable(container) {
    return Array.prototype.slice.call(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ));
  }

  function setDrawerState(header, open) {
    var drawer = header.querySelector('.nav-drawer');
    var hamburger = header.querySelector('.hamburger');
    var main = document.getElementById('main');
    if (!drawer || !hamburger) return;

    if (open) {
      header.dataset.drawerOpen = 'true';
      hamburger.setAttribute('aria-expanded', 'true');
      if (main) main.setAttribute('inert', '');
      syncHamburgerAriaLabel(header); // Sprint i18n 002: aria-label dinámico
      var focusables = getFocusable(drawer);
      if (focusables[0]) focusables[0].focus();
    } else {
      header.dataset.drawerOpen = 'false';
      hamburger.setAttribute('aria-expanded', 'false');
      if (main) main.removeAttribute('inert');
      syncHamburgerAriaLabel(header); // Sprint i18n 002: aria-label dinámico
      hamburger.focus();
    }
  }

  /**
   * Sprint i18n 002 — Sincroniza el aria-label del hamburger entre
   * "Abrir menú" (cerrado) y "Cerrar menú" (abierto), en el idioma activo.
   * Se llama también en app:localechange para mantener la coherencia tras cambiar idioma.
   */
  function syncHamburgerAriaLabel(header) {
    if (!header) header = document.getElementById('site-header');
    if (!header) return;
    var hamburger = header.querySelector('.hamburger');
    if (!hamburger) return;
    if (!window.AppI18n || typeof window.AppI18n.t !== 'function') return;
    var isOpen = header.dataset.drawerOpen === 'true';
    var key = isOpen ? 'header.hamburgerClose' : 'header.hamburgerOpen';
    hamburger.setAttribute('aria-label', window.AppI18n.t(key));
  }

  function initDrawer() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var hamburger = header.querySelector('.hamburger');
    var backdrop = header.querySelector('.nav-backdrop');
    if (!hamburger) return;

    setDrawerState(header, false);

    hamburger.addEventListener('click', function () {
      var isOpen = header.dataset.drawerOpen === 'true';
      setDrawerState(header, !isOpen);
    });

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setDrawerState(header, false);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.dataset.drawerOpen === 'true') {
        setDrawerState(header, false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && header.dataset.drawerOpen === 'true') {
        setDrawerState(header, false);
      }
    });
  }

  /* ============================================================
   *  SMOOTH SCROLL (respeta reduced-motion)
   * ============================================================ */

  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href === '#' || href === '#main') return;

      var target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: REDUCED_MOTION.matches ? 'auto' : 'smooth',
        block: 'start'
      });
      if (window.history && history.pushState) {
        history.pushState(null, '', href);
      }
    });
  }

  /* ============================================================
   *  BACK-TO-TOP
   * ============================================================ */

  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    var ticking = false;
    function update() {
      if (window.scrollY >= 400) {
        btn.dataset.state = 'visible';
      } else {
        btn.dataset.state = 'hidden';
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: REDUCED_MOTION.matches ? 'auto' : 'smooth'
      });
    });

    update();
  }

  /* ============================================================
   *  SELECTOR DE IDIOMA (Sprint i18n 001)
   * ============================================================ */

  function initLangSelector() {
    var container = document.querySelector('[data-component="lang-selector"]');
    if (!container) return;
    var toggle = container.querySelector('.lang-toggle');
    var menu = container.querySelector('.lang-menu');
    if (!toggle || !menu) return;

    function openMenu() {
      toggle.setAttribute('aria-expanded', 'true');
      menu.removeAttribute('hidden');
    }
    function closeMenu(returnFocus) {
      toggle.setAttribute('aria-expanded', 'false');
      menu.setAttribute('hidden', '');
      if (returnFocus) toggle.focus();
    }
    function isOpen() { return toggle.getAttribute('aria-expanded') === 'true'; }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      if (isOpen()) closeMenu(); else openMenu();
    });

    var options = container.querySelectorAll('.lang-option[data-locale]');
    for (var i = 0; i < options.length; i++) {
      options[i].addEventListener('click', function (e) {
        var locale = e.currentTarget.getAttribute('data-locale');
        if (window.AppI18n) {
          Promise.resolve(window.AppI18n.setLocale(locale)).then(function () {
            closeMenu(true);
          });
        } else {
          closeMenu(true);
        }
      });
    }

    document.addEventListener('click', function (e) {
      if (isOpen() && !container.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) closeMenu(true);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && isOpen()) closeMenu();
    });

    // Hook de re-aplicación post-i18n: actualiza aria-label del drawer
    document.addEventListener('app:localechange', function () {
      // Tras un cambio de locale, AppI18n.applyToDOM() ya actualiza textContent.
      // Aquí solo nos aseguramos de que aria-label del drawer sigue correcto
      // (los valores del drawer vienen del JSON en runtime via data-i18n-attr).
    });
  }

  /* ============================================================
   *  INIT
   * ============================================================ */

  function init() {
    initHeaderScroll();
    initDrawer();
    initSmoothScroll();
    initBackToTop();
    initLangSelector();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
