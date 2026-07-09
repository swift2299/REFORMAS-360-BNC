/**
 * Portfolio filter — Sprint 03 · F5
 *
 * Vanilla JS, sin dependencias. Filtros client-side con ARIA.
 * Degradación elegante: si JS no carga, los 6 cards son visibles.
 *
 * Mapeo de filtros → tipos del portafolio (de DOCS/F3/client-data.json).
 * "Particulares" agrega reforma-integral + cocinas + baños (segmento del user-flow).
 */
(function () {
  'use strict';

  const FILTERS = document.querySelectorAll('.filter-btn');
  const CARDS = document.querySelectorAll('.portfolio-card');
  const EMPTY_MSG = document.querySelector('.portfolio-empty');

  // Mapa: filtro -> tipos aceptados. null = mostrar todos.
  const FILTER_MAP = {
    'todos': null,
    'particulares': ['reforma-integral', 'reforma-cocinas', 'reforma-banos'],
    'comunidades': ['comunidades'],
    'cocinas': ['reforma-cocinas'],
    'banos': ['reforma-banos'],
    'empresas': ['empresas']
  };

  function applyFilter(filterValue) {
    const types = FILTER_MAP[filterValue];
    let visibleCount = 0;

    CARDS.forEach(function (card) {
      const cats = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
      const show = types === null || types.some(function (t) { return cats.indexOf(t) !== -1; });
      card.hidden = !show;
      if (show) visibleCount++;
    });

    if (EMPTY_MSG) {
      EMPTY_MSG.hidden = visibleCount > 0;
    }

    FILTERS.forEach(function (btn) {
      const isActive = btn.dataset.filter === filterValue;
      btn.classList.toggle('filter-btn--active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function init() {
    if (FILTERS.length === 0 || CARDS.length === 0) {
      return; // No hay portfolio en esta página, salir silenciosamente.
    }

    FILTERS.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.dataset.filter);
      });
    });

    // Aplicar filtro inicial (Todos por defecto)
    applyFilter('todos');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
