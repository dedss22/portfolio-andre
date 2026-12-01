/* ==========================================================================
   Gestão de Compras — tela de escolha do sandbox ("Assistir" ou "Experimente ser o Concierge").
   O sandbox grande (compras-sandbox.js) só é baixado no clique de um dos cartões:
   a página abre leve e nada se mexe sozinho.
   ========================================================================== */
(function () {
  'use strict';
  var SRC = 'assets/js/compras-sandbox.js';
  var fila = null;

  function texto(k) { return typeof window.gcPageText === 'function' ? window.gcPageText(k) : ''; }

  function carregar(pronto, falhou) {
    if (window.ComprasSandbox) { pronto(); return; }
    if (fila) { fila.push(pronto); return; }
    fila = [pronto];
    var s = document.createElement('script');
    s.src = SRC;
    s.async = true;
    s.onload = function () { var l = fila || []; fila = null; l.forEach(function (f) { f(); }); };
    s.onerror = function () { fila = null; if (s.parentNode) s.parentNode.removeChild(s); falhou(); };
    document.body.appendChild(s);
  }

  function iniciar() {
    var raiz = document.getElementById('sandbox-showcase');
    if (!raiz || raiz.getAttribute('data-gcsb-pronto')) return;
    raiz.setAttribute('data-gcsb-pronto', '1');
    var status = raiz.querySelector('[data-gcsb-status]');
    raiz.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-gcsb-modo]');
      if (!b || b.getAttribute('aria-busy') === 'true') return;
      var modo = b.getAttribute('data-gcsb-modo') === 'auto' ? 'auto' : 'concierge';
      b.setAttribute('aria-busy', 'true');
      if (!window.ComprasSandbox && status) status.textContent = texto('gc_sb_loading');
      carregar(function () {
        b.removeAttribute('aria-busy');
        if (status) status.textContent = '';
        window.ComprasSandbox.iniciar(modo);
      }, function () {
        b.removeAttribute('aria-busy');
        if (status) status.textContent = texto('gc_sb_load_error');
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
