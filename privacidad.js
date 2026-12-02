/* «Borrar datos guardados»: elimina del navegador todo lo que la ruleta guardó
   (claves con el prefijo iscSorteo_: nombres, ganadores, estado y sonido) y recarga limpia.
   Pide confirmación antes. Es independiente de «Reiniciar sorteo» (que solo borra ganadores).
   No toca la lógica del sorteo. */
(function () {
  'use strict';
  var PREFIJO = 'iscSorteo_';
  var boton = document.getElementById('borrarDatos');
  var caja = document.getElementById('borrarBox');
  if (!boton || !caja) return;

  function borrarDe(almacen) {
    try {
      var claves = [];
      for (var i = 0; i < almacen.length; i++) {
        var k = almacen.key(i);
        if (k && k.indexOf(PREFIJO) === 0) claves.push(k);
      }
      claves.forEach(function (k) { almacen.removeItem(k); });
      return claves.length;
    } catch (e) { return 0; }
  }

  function cerrar() { caja.replaceChildren(); boton.setAttribute('aria-expanded', 'false'); }

  boton.addEventListener('click', function () {
    if (caja.firstChild) { cerrar(); return; }
    // Confirmación en la página (sin ventanas del navegador), construida con textContent
    var div = document.createElement('div');
    div.className = 'confirm';
    div.setAttribute('role', 'alertdialog');
    div.setAttribute('aria-label', 'Confirmar borrado de datos guardados');
    var txt = document.createElement('span');
    txt.textContent = '¿Borrar de este navegador la lista de nombres y los ganadores guardados? No se puede deshacer.';
    var si = document.createElement('button');
    si.type = 'button'; si.id = 'borrarSi'; si.textContent = 'Sí, borrar datos';
    var no = document.createElement('button');
    no.type = 'button'; no.id = 'borrarNo'; no.textContent = 'Cancelar';
    div.append(txt, si, no);
    caja.replaceChildren(div);
    boton.setAttribute('aria-expanded', 'true');

    no.addEventListener('click', cerrar);
    si.addEventListener('click', function () {
      // No se borra a mitad de un giro: se espera a que termine
      var rueda = document.getElementById('wheelbox');
      if (rueda && rueda.classList.contains('spinning')) {
        txt.textContent = 'Espera a que termine el giro y vuelve a intentarlo.';
        return;
      }
      borrarDe(window.localStorage);
      borrarDe(window.sessionStorage);
      location.reload();                       // la ruleta arranca con el estado limpio
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && caja.firstChild) cerrar();
  });
})();
