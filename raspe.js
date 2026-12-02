/* Raspe para revelar · Karen & Edinson
   La tarjeta floral completa se raspa y deja ver la foto del arco (fotos/foto-13.jpg).
   Requiere en la carpeta fotos: tarjeta-raspe.webp  y  foto-13.jpg
   Súbelo junto a index.html y agrega antes de </body>:  <script src="raspe.js"></script> */
(function(){
  var arch = document.querySelector('#historia .arch');
  if(!arch) return;

  var K = { w:900, h:1182 };                      /* tamaño de tarjeta-raspe.webp */
  var TARJETA = 'fotos/tarjeta-raspe.webp?v=3';   /* ?v=3 fuerza a mostrar la imagen nueva */
  var im = arch.querySelector('img');
  var FOTO = im ? im.getAttribute('src') : 'fotos/foto-13.jpg';
  var ALT = im ? (im.getAttribute('alt') || 'Karen y Edinson') : 'Karen y Edinson';

  /* Si la tarjeta todavía no está subida, el arco queda como estaba */
  var card = new Image();
  card.onload = iniciar;
  card.src = TARJETA;

  function iniciar(){
    var st = document.createElement('style');
    st.textContent =
      ':root{--ol:#4f5d3a;--wine:#a0092f;--gold:#e0a01e}'+
      '.arch[data-raspe]{position:relative;overflow:visible;padding:0;border:0;border-radius:0;max-width:400px;aspect-ratio:' + K.w + '/' + K.h + '}'+
      '.raspe__t{position:absolute;inset:0}'+
      '.raspe__f{position:absolute;inset:0;box-sizing:border-box;border:2px solid var(--gold);border-radius:999px 999px 10px 10px;background:#e0665f center/cover no-repeat}'+
      '.raspe__k{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;transition:opacity .9s ease}'+
      '.raspe--listo .raspe__k{opacity:0;pointer-events:none}'+
      '.raspe__p{position:absolute;left:50%;top:50%;width:9px;height:14px;border-radius:50% 50% 50% 0;pointer-events:none;z-index:3}'+
      '.raspe__b{display:block;margin:14px auto 0;background:none;border:0;padding:4px 8px;font:inherit;font-size:17px;color:var(--ol);text-decoration:underline;text-underline-offset:4px;cursor:pointer}'+
      '.raspe__b[hidden]{display:none}';
    document.head.appendChild(st);

    /* El arco queda dentro de un contenedor para poder poner el botón debajo */
    var wrap = document.createElement('div');
    arch.parentNode.insertBefore(wrap, arch);
    wrap.appendChild(arch);
    arch.setAttribute('data-raspe', '');
    arch.innerHTML =
      '<div class="raspe__t"><div class="raspe__f" role="img"></div>'+
      '<canvas class="raspe__k" role="img" aria-label="Tarjeta de Karen y Edinson. Raspe con el dedo para revelar la foto"></canvas></div>';
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'raspe__b'; btn.textContent = 'Mostrar foto';
    wrap.appendChild(btn);

    var tarjeta = arch.querySelector('.raspe__t');
    var foto = arch.querySelector('.raspe__f');
    var cv = arch.querySelector('.raspe__k');
    var ctx = cv.getContext('2d', { willReadFrequently:true });
    foto.style.backgroundImage = "url('" + FOTO + "')";
    foto.setAttribute('aria-label', ALT);

    var dibujando = false, ultimo = null, golpes = 0, listo = false, t0 = 1;

    function contar(){
      var d = ctx.getImageData(0, 0, cv.width, cv.height).data, n = 0;
      for(var i = 3; i < d.length; i += 160){ if(d[i] > 128) n++; }
      return n;
    }
    /* Dibuja la tarjeta completa sobre la foto */
    function pintar(){
      var w = tarjeta.clientWidth;
      if(!w) return;
      var d = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * d); cv.height = Math.round(w * K.h / K.w * d);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(card, 0, 0, cv.width, cv.height);
      t0 = Math.max(1, contar());
    }

    function punto(e){
      var r = cv.getBoundingClientRect();
      return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height];
    }
    function borrar(p, q){
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(26, cv.width * .1);
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    }
    function medir(){
      if(listo) return;
      if(1 - contar() / t0 > .55) revelar();
    }

    cv.addEventListener('pointerdown', function(e){
      if(listo) return;
      dibujando = true; cv.setPointerCapture(e.pointerId);
      ultimo = punto(e); borrar(ultimo, ultimo);
    });
    cv.addEventListener('pointermove', function(e){
      if(!dibujando) return;
      var p = punto(e); borrar(ultimo, p); ultimo = p;
      if(++golpes % 10 === 0) medir();
    });
    ['pointerup', 'pointercancel'].forEach(function(t){
      cv.addEventListener(t, function(){ dibujando = false; medir(); });
    });

    function revelar(){
      if(listo) return;
      listo = true;
      arch.classList.add('raspe--listo');
      btn.hidden = true;
      confeti();
      try{ if(navigator.vibrate) navigator.vibrate(30); }catch(e){}
    }
    btn.addEventListener('click', revelar);

    /* Pétalos con los colores de la paleta al revelar */
    function confeti(){
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var cols = ['#e0a01e', '#d9531a', '#e0665f', '#a0092f', '#8a9a86', '#4f5d3a', '#f4ead2'];
      for(var i = 0; i < 36; i++){
        var s = document.createElement('i');
        s.className = 'raspe__p'; s.style.background = cols[i % cols.length];
        arch.appendChild(s);
        var a = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 130;
        var dx = Math.cos(a) * dist, dy = Math.sin(a) * dist + 60;
        (function(el){
          el.animate([
            { transform:'translate(-50%,-50%) scale(.4)', opacity:1 },
            { transform:'translate(calc(-50% + ' + dx + 'px),calc(-50% + ' + dy + 'px)) rotate(' + (Math.random()*540) + 'deg) scale(1)', opacity:0 }
          ], { duration:1400 + Math.random()*700, easing:'cubic-bezier(.2,.7,.3,1)', fill:'forwards' })
          .onfinish = function(){ el.remove(); };
        })(s);
      }
    }

    pintar();
    if(window.ResizeObserver){
      new ResizeObserver(function(){ if(golpes === 0 && !listo) pintar(); }).observe(tarjeta);
    }else{
      window.addEventListener('resize', function(){ if(golpes === 0 && !listo) pintar(); });
    }
  }
})();
