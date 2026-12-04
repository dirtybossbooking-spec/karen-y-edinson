/* ==========================================================================
   Karen & Edinson · Marcos florales y separadores entre secciones
   --------------------------------------------------------------------------
   Un solo archivo. En index.html agrega, justo antes de </body>:

       <script src="marcos.js" defer></script>

   Las imágenes van en la carpeta fotos/ (marco-h-top.webp, marco-h-bot.webp,
   marco-v-top.webp, marco-v-bot.webp, marco-papel.jpg, marco-separador.svg).

   Qué hace:
   - Pone el marco floral de fondo en cada sección (menos la portada y el pie).
   - Inserta un separador floral entre una sección y la siguiente.
   - Celular (hasta 760 px) usa el marco vertical; el resto usa el horizontal.

   Para dejar una sección sin marco, agrégale la clase "sin-marco".
   ========================================================================== */
(function () {
  'use strict';
  if (window.__marcosFlorales) return;
  window.__marcosFlorales = true;

  var RUTA = 'fotos/';

  /* ---------- estilos ---------- */
  var css = [
    ':root{--marco-papel:#feeed8;--marco-oro:#c9a24a;--marco-oro-claro:#e4c981;}',

    /* sección con marco: celular */
    '.marco-floral{isolation:isolate;min-height:175vw!important;',
    'padding-top:52vw!important;padding-bottom:46vw!important;',
    'padding-left:14vw!important;padding-right:14vw!important;box-sizing:border-box;}',
    '.marco-floral.marco-rel{position:relative;}',

    '.marco-fondo{position:absolute;top:0;right:0;bottom:0;left:0;z-index:-1;pointer-events:none;',
    'background-color:var(--marco-papel);',
    'background-image:url("' + RUTA + 'marco-v-top.webp"),url("' + RUTA + 'marco-v-bot.webp"),url("' + RUTA + 'marco-papel.jpg");',
    'background-repeat:no-repeat;background-position:top center,bottom center,center;',
    'background-size:100% auto,100% auto,cover;}',

    /* separador floral */
    '.sep-floral{position:relative;z-index:3;display:block;width:100%;height:clamp(104px,28vw,190px);',
    'margin:-1px 0;pointer-events:none;box-sizing:border-box;background-color:var(--marco-papel);',
    'background-image:url("' + RUTA + 'marco-separador.svg"),',
    'linear-gradient(var(--marco-oro),var(--marco-oro)),linear-gradient(var(--marco-oro-claro),var(--marco-oro-claro)),',
    'linear-gradient(var(--marco-oro),var(--marco-oro)),linear-gradient(var(--marco-oro-claro),var(--marco-oro-claro)),',
    'url("' + RUTA + 'marco-papel.jpg");',
    'background-repeat:no-repeat;',
    'background-size:auto 86%,100% 2px,100% 1px,100% 2px,100% 1px,cover;',
    'background-position:center,0 0,0 5px,0 100%,0 calc(100% - 5px),center;}',

    /* computador y tablet horizontal */
    '@media (min-width:761px){',
    '.marco-floral{min-height:50vw!important;',
    'padding-top:clamp(72px,9vw,170px)!important;padding-bottom:clamp(72px,9vw,170px)!important;',
    'padding-left:clamp(20px,6vw,120px)!important;padding-right:clamp(20px,6vw,120px)!important;}',
    '.marco-fondo{background-image:url("' + RUTA + 'marco-h-top.webp"),url("' + RUTA + 'marco-h-bot.webp"),url("' + RUTA + 'marco-papel.jpg");}',
    '.sep-floral{height:clamp(130px,13vw,200px);}',
    '}'
  ].join('');

  function inyectarEstilos() {
    var s = document.createElement('style');
    s.setAttribute('data-marcos-florales', '');
    s.appendChild(document.createTextNode(css));
    document.head.appendChild(s); // al final del <head>: gana sobre estilos anteriores
  }

  /* ---------- helpers ---------- */
  function seccionSuperior(el) {
    var s = el.closest('section') || el;
    var padre = s.parentElement && s.parentElement.closest('section');
    while (padre) { s = padre; padre = s.parentElement && s.parentElement.closest('section'); }
    return s;
  }

  function esExcluida(el) {
    if (el.classList.contains('sin-marco')) return true;
    if (el.id === 'inicio' || el.querySelector('#inicio')) return true;
    if (el.matches('header, footer, nav, .hero, .portada, .footer, .pie')) return true;
    return false;
  }

  function enOrden(a, b) {
    if (a === b) return 0;
    return (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
  }

  function iniciar() {
    var ids = ['historia', 'fecha', 'momentos', 'itinerario', 'regalos', 'confirmar', 'contacto'];
    var lista = [];
    function agregar(el) {
      if (!el || lista.indexOf(el) !== -1 || esExcluida(el)) return;
      lista.push(el);
    }

    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) agregar(seccionSuperior(el));
    });
    var todas = document.querySelectorAll('section');
    for (var i = 0; i < todas.length; i++) {
      if (!todas[i].parentElement.closest('section')) agregar(todas[i]);
    }
    if (!lista.length) return;
    lista.sort(enOrden);

    inyectarEstilos();

    lista.forEach(function (sec) {
      /* marco de fondo */
      sec.classList.add('marco-floral');
      if (window.getComputedStyle(sec).position === 'static') sec.classList.add('marco-rel');
      var fondo = document.createElement('div');
      fondo.className = 'marco-fondo';
      fondo.setAttribute('aria-hidden', 'true');
      sec.insertBefore(fondo, sec.firstChild);

      /* separador floral encima de la sección */
      var previo = sec.previousElementSibling;
      if (!previo || !previo.classList.contains('sep-floral')) {
        var sep = document.createElement('div');
        sep.className = 'sep-floral';
        sep.setAttribute('role', 'presentation');
        sep.setAttribute('aria-hidden', 'true');
        sec.parentNode.insertBefore(sep, sec);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
