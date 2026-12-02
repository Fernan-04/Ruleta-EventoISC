/* Bienvenida con la mascota (guacamayo) y su festejo cuando sale un ganador.
   Solo diseño y animación: no llama a nada de app.js ni cambia el sorteo.
   - Aparece cada vez que se carga la página, al retirarse la pantalla de carga
     (también al volver con atrás/adelante desde la caché del navegador). No guarda nada.
   - Dura unos 5 s; se cierra con «Saltar», Escape o al usar cualquier control de la ruleta
     (el clic o la tecla siguen su curso normal: «Girar» gira igual).
   - Con prefers-reduced-motion: mensaje estático con botón «Cerrar», sin animaciones. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var capa = $('bienv'), saltar = $('bienvSaltar'), lector = $('bienvLector');
  if (!capa) return;
  var tecleoB = capa.querySelector('.bienv__tecleo b');
  var tecleoS = capa.querySelector('.bienv__tecleo > span');
  var TXT_B = '¡Bienvenidos a la ruleta de becas!';
  var TXT_S = ' Les deseamos mucha suerte… ¡y que seas tú el ganador!';
  var DURACION = 5200, PASO = 34, SALIDA = 400;
  var quieto = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var abierta = false, timers = [];

  function limpiar() { timers.forEach(clearTimeout); timers = []; }
  function despues(fn, ms) { timers.push(setTimeout(fn, ms)); }

  function teclear() {
    var todo = TXT_B + TXT_S, i = 0;
    (function sig() {
      if (!abierta) return;
      i++;
      tecleoB.textContent = todo.slice(0, Math.min(i, TXT_B.length));
      tecleoS.textContent = i > TXT_B.length ? todo.slice(TXT_B.length, i) : '';
      if (i < todo.length) despues(sig, PASO);
      else capa.classList.add('bienv--escrito');
    })();
  }

  function mostrar() {
    if (abierta) return;
    limpiar();
    abierta = true;
    var q = quieto();
    capa.classList.remove('bienv--sale', 'bienv--escrito');
    capa.classList.toggle('bienv--quieta', q);
    saltar.querySelector('span').textContent = q ? 'Cerrar' : 'Saltar';
    tecleoB.textContent = q ? TXT_B : '';
    tecleoS.textContent = q ? TXT_S : '';
    capa.hidden = false;
    lector.textContent = TXT_B + TXT_S;          // texto real para lectores de pantalla
    if (q) return;                               // estática: se queda hasta que la cierren
    despues(teclear, 650);
    despues(cerrar, DURACION);
  }

  function cerrar() {
    if (!abierta) return;
    abierta = false;
    limpiar();
    lector.textContent = '';
    if (quieto()) { capa.hidden = true; return; }
    capa.classList.add('bienv--sale');           // despedida con fundido
    despues(function () { capa.hidden = true; capa.classList.remove('bienv--sale'); }, SALIDA);
  }

  saltar.addEventListener('click', cerrar);

  // Nunca bloquea el sorteo: cualquier control o tecla la cierra y el evento sigue su curso.
  document.addEventListener('pointerdown', function (e) {
    if (!abierta) return;
    if (e.target.closest('.bienv__globo')) return;
    cerrar();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (!abierta) return;
    if (e.key === 'Escape') { e.preventDefault(); cerrar(); return; }
    if (e.target === saltar) return;             // Espacio/Enter sobre «Saltar» lo activan
    if (e.key === 'Tab' || e.key === 'Shift') return;
    cerrar();
  }, true);

  // Aparece en cada carga, cuando se retira la pantalla de carga (clase carga-off en <html>).
  var raiz = document.documentElement;
  var lista = function () { return raiz.classList.contains('carga-off') || !$('carga'); };
  if (lista()) mostrar();
  else {
    var mo = new MutationObserver(function () { if (lista()) { mo.disconnect(); mostrar(); } });
    mo.observe(raiz, { attributes: true, attributeFilter: ['class'] });
  }

  // Atrás/adelante desde la caché del navegador (bfcache): la página no se vuelve a cargar,
  // así que se reinicia la bienvenida al salir y se muestra de nuevo al volver.
  window.addEventListener('pagehide', function () {
    abierta = false; limpiar(); lector.textContent = '';
    capa.hidden = true; capa.classList.remove('bienv--sale', 'bienv--escrito');
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) mostrar(); });

  /* ---------- Festejo: mini guacamayo con las alas abiertas y confeti pequeño ---------- */
  var festejo = $('festejo'), reel = $('reel');
  // Copia de la ilustración, con ids propios para sus degradados
  festejo.innerHTML = capa.querySelector('.masc').outerHTML
    .replace(/id="masc(\w+)"/g, 'id="fest$1"').replace(/url\(#masc(\w+)\)/g, 'url(#fest$1)');
  var COLORES = ['#6219F0', '#AA0CF3', '#D4A04C', '#EBCB8B', '#C9A8FF'];
  var finFestejo;
  function festejar() {
    clearTimeout(finFestejo);
    festejo.querySelectorAll('.papel').forEach(function (p) { p.remove(); });
    festejo.classList.remove('festejo--va');
    festejo.hidden = false;
    if (!quieto()) {
      for (var i = 0; i < 14; i++) {
        var p = document.createElement('i'), ang = (-160 + i * (140 / 13)) * Math.PI / 180, d = 50 + Math.random() * 40;
        p.className = 'papel';
        p.style.setProperty('--x', Math.round(Math.cos(ang) * d) + 'px');
        p.style.setProperty('--y', Math.round(Math.sin(ang) * d) + 'px');
        p.style.setProperty('--r', Math.round(Math.random() * 360) + 'deg');
        p.style.background = COLORES[i % COLORES.length];
        p.style.animationDelay = (Math.random() * 120) + 'ms';
        festejo.appendChild(p);
      }
    }
    void festejo.offsetWidth;
    festejo.classList.add('festejo--va');
    finFestejo = setTimeout(function () { festejo.hidden = true; festejo.classList.remove('festejo--va'); }, 2600);
  }
  // Solo cuando la caja pasa de «girando» a «ganador» (no al recargar con un ganador pendiente).
  var antes = reel.className;
  new MutationObserver(function () {
    var ahora = reel.className;
    if (/\bwin\b/.test(ahora) && !/\bdone\b/.test(ahora) && /\bspin\b/.test(antes)) festejar();
    antes = ahora;
  }).observe(reel, { attributes: true, attributeFilter: ['class'] });
})();
