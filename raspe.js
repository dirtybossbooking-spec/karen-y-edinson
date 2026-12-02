/* Raspe para revelar · Karen & Edinson
   Convierte el arco de "Nuestra historia" en una tarjeta para raspar.
   Revela la misma foto que ya tiene el arco (fotos/foto-13.jpg).
   Súbelo junto a index.html y agrega antes de </body>:  <script src="raspe.js"></script> */
(function(){
  var arch = document.querySelector('#historia .arch');
  if(!arch) return;
  var im = arch.querySelector('img');
  var FOTO = im ? im.getAttribute('src') : 'fotos/foto-13.jpg';
  var ALT = im ? im.getAttribute('alt') : 'Karen y Edinson';

  /* Estilos (usa las variables de color de tu página) */
  var st = document.createElement('style');
  st.textContent =
    ':root{--ol:#4f5d3a;--wine:#a0092f;--gold:#e0a01e}'+
    '.arch[data-raspe]{position:relative;overflow:visible}'+
    '.raspe__t{position:absolute;inset:10px;border-radius:999px 999px 6px 6px;overflow:hidden;background:linear-gradient(160deg,#f4ead2,#e0665f 60%,#a0092f)}'+
    '.raspe__c{position:absolute;inset:0;display:grid;place-items:center;font-size:3rem;color:#fff}'+
    '.raspe__f{position:absolute;inset:0;background:center/cover no-repeat}'+
    '.raspe__k{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;transition:opacity .9s ease}'+
    '.raspe--listo .raspe__k{opacity:0;pointer-events:none}'+
    '.raspe__p{position:absolute;left:50%;top:50%;width:9px;height:14px;border-radius:50% 50% 50% 0;pointer-events:none;z-index:3}'+
    '.raspe__b{display:block;margin:14px auto 0;background:none;border:0;padding:4px 8px;font:inherit;font-size:17px;color:var(--ol);text-decoration:underline;text-underline-offset:4px;cursor:pointer}'+
    '.raspe__b[hidden]{display:none}';
  document.head.appendChild(st);

  /* Estructura: el arco queda dentro de un contenedor para poder poner el botón debajo */
  var wrap = document.createElement('div');
  arch.parentNode.insertBefore(wrap, arch);
  wrap.appendChild(arch);
  arch.setAttribute('data-raspe', '');
  arch.innerHTML =
    '<div class="raspe__t"><span class="raspe__c" aria-hidden="true">♥</span>'+
    '<div class="raspe__f" role="img"></div>'+
    '<canvas class="raspe__k" role="img" aria-label="Foto cubierta. Raspe con el dedo para revelarla"></canvas></div>';
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'raspe__b'; btn.textContent = 'Mostrar foto';
  wrap.appendChild(btn);

  var tarjeta = arch.querySelector('.raspe__t');
  var foto = arch.querySelector('.raspe__f');
  var cv = arch.querySelector('.raspe__k');
  var ctx = cv.getContext('2d', { willReadFrequently:true });
  foto.style.backgroundImage = "url('" + FOTO + "')";
  foto.setAttribute('aria-label', ALT);

  var w = 0, h = 0, dibujando = false, ultimo = null, golpes = 0, listo = false;

  function pintarCapa(){
    var r = tarjeta.getBoundingClientRect();
    var d = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.round(r.width); h = Math.round(r.height);
    if(!w || !h) return;
    cv.width = w * d; cv.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    /* Lámina dorada con toques de la paleta */
    var g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f8eccb'); g.addColorStop(.28, '#e0a01e'); g.addColorStop(.5, '#f8eccb');
    g.addColorStop(.75, '#e0a01e'); g.addColorStop(1, '#f2cd86');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    var rg = ctx.createRadialGradient(w/2, h*.95, 0, w/2, h*.95, w*.8);
    rg.addColorStop(0, 'rgba(224,102,95,.55)'); rg.addColorStop(1, 'rgba(224,102,95,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h);
    for(var i = 0; i < 700; i++){
      ctx.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.35)' : 'rgba(160,9,47,.07)';
      ctx.fillRect(Math.random()*w, Math.random()*h, 1.4, 1.4);
    }

    /* Perlas siguiendo el contorno del arco */
    var m = 16, cx = w/2, cy = w/2, R = w/2 - m, paso = 15, pts = [], y, x;
    for(y = h - m; y > cy; y -= paso) pts.push([m, y]);
    var n = Math.round(Math.PI * R / paso);
    for(i = 0; i <= n; i++){ var a = Math.PI + Math.PI * i / n; pts.push([cx + R*Math.cos(a), cy + R*Math.sin(a)]); }
    for(y = cy; y < h - m; y += paso) pts.push([w - m, y]);
    for(x = w - m; x > m; x -= paso) pts.push([x, h - m]);
    ctx.shadowColor = 'rgba(160,9,47,.35)'; ctx.shadowBlur = 2; ctx.shadowOffsetY = 1;
    pts.forEach(function(p, k){
      ctx.beginPath(); ctx.arc(p[0], p[1], k % 4 === 0 ? 3.4 : 1.8, 0, 7);
      ctx.fillStyle = '#fbf3dc'; ctx.fill();
    });
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

    /* Óvalo central con el mensaje */
    var oy = h * .52;
    ctx.beginPath(); ctx.ellipse(cx, oy, w*.29, h*.2, 0, 0, 7);
    ctx.fillStyle = 'rgba(251,243,220,.85)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#a0092f'; ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e0665f'; ctx.font = Math.round(w*.08) + 'px sans-serif';
    ctx.fillText('♥', cx, oy - h*.075);
    ctx.fillStyle = '#a0092f';
    var s = w * .12;
    ctx.font = s + 'px "Pinyon Script", cursive';
    var ancho = ctx.measureText('para revelar').width, max = w * .44;
    if(ancho > max){ s *= max / ancho; ctx.font = s + 'px "Pinyon Script", cursive'; }
    ctx.fillText('Raspe', cx, oy + h*.005);
    ctx.fillText('para revelar', cx, oy + h*.005 + s * 1.05);
  }

  function punto(e){
    var r = cv.getBoundingClientRect();
    return [(e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height];
  }
  function borrar(p, q){
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(34, w * .11);
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
  }
  function medir(){
    if(listo || !w) return;
    var dat = ctx.getImageData(0, 0, cv.width, cv.height).data, v = 0, t = 0;
    for(var i = 3; i < dat.length; i += 160){ t++; if(dat[i] < 40) v++; }
    if(v / t > .55) revelar();
  }

  cv.addEventListener('pointerdown', function(e){
    if(listo) return;
    dibujando = true; cv.setPointerCapture(e.pointerId);
    ultimo = punto(e); borrar(ultimo, ultimo);
  });
  cv.addEventListener('pointermove', function(e){
    if(!dibujando) return;
    var p = punto(e); borrar(ultimo, p); ultimo = p;
    if(++golpes % 12 === 0) medir();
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

  /* Pinta la capa cuando la tipografía script ya cargó */
  var fuente = document.fonts ? document.fonts.load('40px "Pinyon Script"') : Promise.resolve();
  fuente.then(pintarCapa, pintarCapa);
  if(window.ResizeObserver){
    new ResizeObserver(function(){ if(golpes === 0 && !listo) pintarCapa(); }).observe(tarjeta);
  }
})();
