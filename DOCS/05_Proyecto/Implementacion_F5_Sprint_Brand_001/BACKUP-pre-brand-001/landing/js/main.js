/**
 * main.js — Reformas 360 BNC Landing · Sprint 01 + Sprint 04
 * SPEC: SPEC-F5-SPRINT-01 / SPEC-F5-SPRINT-04
 * PLAN: implementation-plan-F5-SPRINT-04.md (Phase 5 / T-04.3)
 * Autor: IA · 2026-07-04
 *
 * Funcionalidad:
 *   - Header sticky scroll (data-state: top|scrolled)
 *   - Drawer mobile open/close (hamburger, backdrop, ESC, resize)
 *   - Focus trap en drawer
 *   - Smooth scroll (respeta prefers-reduced-motion)
 *   - Back-to-top (data-state: hidden|visible, scroll > 400px)
 *   - FAQ accordion: one-open + ARIA sync + keyboard nav (Sprint 04)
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

  function setDrawerState(header, open, opts) {
    var drawer = header.querySelector('.nav-drawer');
    var hamburger = header.querySelector('.hamburger');
    var main = document.getElementById('main');
    if (!drawer || !hamburger) return;

    var silent = opts && opts.silent === true;

    if (open) {
      header.dataset.drawerOpen = 'true';
      hamburger.setAttribute('aria-expanded', 'true');
      if (main) main.setAttribute('inert', '');
      if (!silent) syncHamburgerAriaLabel(header); // Sprint i18n 002: aria-label dinámico
      var focusables = getFocusable(drawer);
      if (focusables[0]) focusables[0].focus();
    } else {
      header.dataset.drawerOpen = 'false';
      hamburger.setAttribute('aria-expanded', 'false');
      if (main) main.removeAttribute('inert');
      if (!silent) syncHamburgerAriaLabel(header); // Sprint i18n 002: aria-label dinámico
      hamburger.focus();
    }
  }

  /**
   * Sprint i18n 002 — Sincroniza el aria-label del hamburger entre
   * "Abrir menú" (cerrado) y "Cerrar menú" (abierto), en el idioma activo.
   * Se llama también en app:localechange para mantener la coherencia tras cambiar idioma.
   *
   * Sprint 02 — Si AppI18n no está listo (race con fetch de i18n.js en init),
   * usar fallback hardcoded para evitar warning en consola. Se re-sincroniza
   * con el primer `app:localechange` (suscrito en init()).
   */
  function syncHamburgerAriaLabel(header) {
    if (!header) header = document.getElementById('site-header');
    if (!header) return;
    var hamburger = header.querySelector('.hamburger');
    if (!hamburger) return;
    var isOpen = header.dataset.drawerOpen === 'true';
    var key = isOpen ? 'header.hamburgerClose' : 'header.hamburgerOpen';
    if (window.AppI18n && typeof window.AppI18n.t === 'function') {
      hamburger.setAttribute('aria-label', window.AppI18n.t(key));
    } else {
      // Fallback hardcoded hasta que i18n.js termine el fetch
      hamburger.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    }
  }

  function initDrawer() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var hamburger = header.querySelector('.hamburger');
    var backdrop = header.querySelector('.nav-backdrop');
    if (!hamburger) return;

    setDrawerState(header, false, { silent: true });  // Sprint 02: silent para evitar warning en init (AppI18n aún no está listo)

    hamburger.addEventListener('click', function () {
      var isOpen = header.dataset.drawerOpen === 'true';
      setDrawerState(header, !isOpen);
    });

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setDrawerState(header, false);
      });
    }

    // Sprint 08: boton cerrar dentro del drawer
    var drawerClose = header.querySelector('.nav-drawer__close');
    if (drawerClose) {
      drawerClose.addEventListener('click', function () {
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
    var containers = document.querySelectorAll('[data-component="lang-selector"]');
    if (!containers.length) return;

    function bindOne(container) {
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
    }

    // Sprint 02: itera sobre todos los lang-selectors (header desktop + drawer mobile)
    for (var c = 0; c < containers.length; c++) {
      bindOne(containers[c]);
    }
  }

  /* ============================================================
   *  FAQ ACCORDION (Sprint 04)
   *   - Solo un item abierto a la vez
   *   - ARIA sync (aria-expanded + panel hidden)
   *   - Keyboard nav: Arrow Up/Down navega entre summaries
   * ============================================================ */

  function initFaqAccordion() {
    var faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    function syncFaqItem(details, isOpen) {
      var summary = details.querySelector('.faq-item__q');
      var panel = details.querySelector('.faq-item__a');
      if (summary) summary.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (panel) {
        if (isOpen) panel.removeAttribute('hidden');
        else panel.setAttribute('hidden', '');
      }
    }

    // Estado inicial: sincronizar aria-expanded y hidden con [open] actual
    faqItems.forEach(function (details) {
      syncFaqItem(details, details.hasAttribute('open'));
    });

    // Click en summary: gestiona open/close manualmente + one-open
    faqItems.forEach(function (details) {
      var summary = details.querySelector('.faq-item__q');
      if (!summary) return;

      summary.addEventListener('click', function (e) {
        e.preventDefault();
        // Toggle del estado actual
        var willBeOpen = !details.hasAttribute('open');

        if (willBeOpen) {
          // Cerrar todos los demás primero
          faqItems.forEach(function (other) {
            if (other !== details && other.hasAttribute('open')) {
              other.removeAttribute('open');
              syncFaqItem(other, false);
            }
          });
        }

        // Aplicar el estado nuevo
        if (willBeOpen) details.setAttribute('open', '');
        else details.removeAttribute('open');
        syncFaqItem(details, willBeOpen);
      });
    });

    // Keyboard: Arrow Up/Down navega entre summaries
    var faqList = document.querySelector('.faq-list');
    if (faqList) {
      faqList.addEventListener('keydown', function (e) {
        var summaries = Array.prototype.slice.call(
          faqList.querySelectorAll('.faq-item__q')
        );
        var idx = summaries.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' && idx >= 0 && idx < summaries.length - 1) {
          e.preventDefault();
          summaries[idx + 1].focus();
        } else if (e.key === 'ArrowUp' && idx > 0) {
          e.preventDefault();
          summaries[idx - 1].focus();
        } else if (e.key === 'Home' && summaries.length) {
          e.preventDefault();
          summaries[0].focus();
        } else if (e.key === 'End' && summaries.length) {
          e.preventDefault();
          summaries[summaries.length - 1].focus();
        }
      });
    }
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
    initFaqAccordion();
    // Sprint 02: re-sincronizar aria-label del hamburger tras el primer
    // cambio de locale (i18n.js dispara app:localechange en setLocale(),
    // NO en init() — por eso el setTimeout cubre el caso del primer load)
    document.addEventListener('app:localechange', function () {
      syncHamburgerAriaLabel();
    });
    // Tras ~100ms i18n.js ya cargó los JSONs; sincronizar aria-label
    setTimeout(syncHamburgerAriaLabel, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
