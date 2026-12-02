/* Pantalla de carga. Se carga en <head>, antes de los estilos (archivo propio por la CSP),
   para que el tope de 1,2 s cuente desde que se abre la página aunque la red esté lenta.
   Marca clases en <html>, así sirve aunque la capa aún no exista. Espera a app.js (DOMContentLoaded llega después de él),
   a las fuentes y a los logos: nunca antes de 400 ms ni después de 1,2 s. No toca el sorteo. */
(function () {
  var raiz = document.documentElement, MIN = 400, MAX = 1200, FUNDIDO = 350, hecho = false;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ahora = function () { return window.performance ? performance.now() : 0; };
  function sacar() {
    raiz.classList.add('carga-off');
    var c = document.getElementById('carga');
    if (c) c.remove(); else document.addEventListener('DOMContentLoaded', function () { var d = document.getElementById('carga'); if (d) d.remove(); });
  }
  function quitar() {
    if (hecho) return;
    hecho = true;
    if (quieto) { sacar(); return; }                    // movimiento reducido: sin fundido
    raiz.classList.add('carga-fuera');
    setTimeout(sacar, FUNDIDO + 50);
  }
  if (quieto) { quitar(); return; }                     // solo se muestra el contenido
  setTimeout(quitar, Math.max(0, MAX - ahora()));        // tope, pase lo que pase
  document.addEventListener('DOMContentLoaded', function () {
    var imgs = Array.prototype.map.call(document.images, function (img) {
      return img.complete ? null : new Promise(function (ok) { img.onload = img.onerror = ok; });
    });
    var fuentes = document.fonts && document.fonts.ready ? document.fonts.ready : null;
    Promise.all([fuentes].concat(imgs)).then(function () {
      setTimeout(quitar, Math.max(0, MIN - ahora()));    // mínimo, para que no parpadee
    }, quitar);
  });
})();
