/**
 * form-handler.js — Reformas 360 BNC Landing · Sprint 01
 * SPEC: SPEC-F5-SPRINT-01
 * PLAN: implementation-plan-F5-SPRINT-01-PART-B.md (Phase 5 / T-06)
 * Autor: IA · 2026-07-04
 *
 * Funcionalidad:
 *   - Validacion inline (required + email + tel)
 *   - Submit simulado con loading state + success
 *   - Mensajes de error accesibles (role="alert", aria-invalid)
 *
 * Invariantes:
 *   - Sin frameworks JS
 *   - prefers-reduced-motion respetado (no hay animaciones propias aqui;
 *     la unica transicion es la del CSS del boton)
 */

(function () {
  'use strict';

  var EMAIL_RE = /^[^@]+@[^@]+\.[^@]+$/;
  var TEL_RE = /^[+\d\s]{9,}$/;

  function $(sel, root) { return (root || document).querySelector(sel); }

  // Sprint i18n 001: helper para traducir con fallback a strings estáticos.
  // Si AppI18n está disponible (i18n.js cargado primero), traduce; si no,
  // usa el string castellano como fallback para que el form siga funcional
  // antes de que i18n termine de hidratarse.
  function t(key, fallback) {
    if (window.AppI18n && typeof window.AppI18n.t === 'function') {
      try { return window.AppI18n.t(key); } catch (e) { /* ignore */ }
    }
    return fallback;
  }

  function setFieldError(field, message) {
    var errorId = field.id + '-error';
    var errorEl = document.getElementById(errorId);
    if (!errorEl) return;
    if (!message) {
      errorEl.hidden = true;
      errorEl.textContent = '';
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    } else {
      errorEl.hidden = false;
      errorEl.textContent = message;
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', errorId);
    }
  }

  function validateField(field) {
    var value = (field.value || '').trim();
    var isRequired = field.hasAttribute('required');

    if (isRequired && !value) {
      setFieldError(field, t('contacto.form.errors.required', 'Este campo es obligatorio'));
      return false;
    }
    if (field.type === 'email' && value && !EMAIL_RE.test(value)) {
      setFieldError(field, t('contacto.form.errors.email', 'Introduce un email valido'));
      return false;
    }
    if (field.type === 'tel' && value && !TEL_RE.test(value)) {
      setFieldError(field, t('contacto.form.errors.telefono', 'Introduce un telefono valido (min. 9 digitos)'));
      return false;
    }
    setFieldError(field, '');
    return true;
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  }

  function validateForm(fields) {
    var allValid = true;
    var firstInvalid = null;
    fields.forEach(function (f) {
      if (!validateField(f)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = f;
      }
    });
    return { allValid: allValid, firstInvalid: firstInvalid };
  }

  function showSuccess(form, message) {
    var ok = form.querySelector('.form-success');
    if (ok) {
      ok.hidden = false;
      ok.textContent = message;
    }
  }

  function trackSubmit(payload) {
    if (window.console && console.info) {
      console.info('form_submit (mock)', payload);
    }
  }

  function init() {
    var form = $('#contacto form');
    if (!form) return;

    var submitBtn = form.querySelector('button[type="submit"]');
    var fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      if (field.type === 'email' || field.type === 'tel') {
        var debounced = debounce(function () { validateField(field); }, 300);
        field.addEventListener('input', debounced);
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var result = validateForm(fields);

      if (!result.allValid) {
        if (result.firstInvalid) {
          result.firstInvalid.focus();
          result.firstInvalid.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'center'
          });
        }
        return;
      }

      // Submit valido: loading state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('ds-btn--loading');
      }

      // Recopilar payload (mock — sin envio real)
      var payload = {};
      fields.forEach(function (f) { payload[f.name] = f.value; });

      // Simular latencia 1.2s
      setTimeout(function () {
        trackSubmit(payload);
        showSuccess(form, t('contacto.form.success', 'Te contactaremos en 24h.'));
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('ds-btn--loading');
        }
        form.reset();
        fields.forEach(function (f) { setFieldError(f, ''); });
      }, 1200);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
