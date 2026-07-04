/**
 * form-handler.js — Reformas 360 BNC Landing · Sprint 01 + Sprint 04
 * SPEC: SPEC-F5-SPRINT-01 / SPEC-F5-SPRINT-04
 * PLAN: implementation-plan-F5-SPRINT-04.md (Phase 5 / T-04.5)
 * Autor: IA · 2026-07-04
 *
 * Funcionalidad:
 *   - Validacion inline (required + email + tel + checkbox privacidad)
 *   - Submit simulado con loading state (spinner) + success fade-in
 *   - Estados visuales: error (borde rojo + X) / valid (borde verde + check)
 *   - Mensajes de error accesibles (role="alert", aria-invalid)
 *   - i18n: mensajes de error en es / ca / en desde mensajes-*.json
 *
 * Invariantes:
 *   - Sin frameworks JS
 *   - prefers-reduced-motion respetado (animaciones en CSS, no aqui)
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
      field.classList.remove('is-invalid');
      field.classList.add('is-valid');
    } else {
      errorEl.hidden = false;
      errorEl.textContent = message;
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', errorId);
      field.classList.add('is-invalid');
      field.classList.remove('is-valid');
    }
  }

  function validateField(field) {
    var value;
    var isRequired = field.hasAttribute('required');

    // Sprint 04: validación de checkbox
    if (field.type === 'checkbox') {
      if (isRequired && !field.checked) {
        setFieldError(field, t('contacto.form.errors.privacidad', 'Debes aceptar la política de privacidad'));
        return false;
      }
      setFieldError(field, '');
      return true;
    }

    value = (field.value || '').trim();

    if (isRequired && !value) {
      setFieldError(field, t('contacto.form.errors.required', 'Este campo es obligatorio'));
      return false;
    }
    if (field.type === 'email' && value && !EMAIL_RE.test(value)) {
      setFieldError(field, t('contacto.form.errors.email', 'Introduce un email válido'));
      return false;
    }
    if (field.type === 'tel' && value && !TEL_RE.test(value)) {
      setFieldError(field, t('contacto.form.errors.telefono', 'Introduce un teléfono válido (mín. 9 dígitos)'));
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

      // Submit válido: loading state (Sprint 04 — texto cambia + spinner)
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('ds-btn--loading');
        var originalLabel = submitBtn.textContent;
        submitBtn.dataset.originalLabel = originalLabel;
        submitBtn.setAttribute('aria-label', t('contacto.form.submitSending', 'Enviando...'));
      }

      // Recopilar payload (mock — sin envío real)
      var payload = {};
      fields.forEach(function (f) { payload[f.name] = f.value; });

      // Simular latencia 1.2s
      setTimeout(function () {
        trackSubmit(payload);
        showSuccess(form, t('contacto.form.success', '¡Solicitud enviada! Te contactaremos en menos de 24h.'));
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('ds-btn--loading');
          submitBtn.removeAttribute('aria-label');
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
