// Orden fijo del sorteo: primero 10 completas, luego 15 medias.
// Script normal (no módulo) para que funcione abriendo index.html sin servidor.
window.PRIZES = [
  ...Array(4).fill({ b:'Asesoría de CV & LinkedIn (30 min)',          a:'Inspírate Creator', k:'full' }),
  ...Array(2).fill({ b:'Curso de IA con Claude',                      a:'Data Science',      k:'full' }),
  ...Array(2).fill({ b:'Curso de Python + IA',                        a:'Data Science',      k:'full' }),
  ...Array(2).fill({ b:'El Journey Analítico con IA y Power BI',      a:'Data Science',      k:'full' }),
  ...Array(3).fill({ b:'Asesoría de CV (30 min)',                     a:'Inspírate Creator', k:'half' }),
  ...Array(3).fill({ b:'Asesoría de LinkedIn (30 min)',               a:'Inspírate Creator', k:'half' }),
  ...Array(3).fill({ b:'Especialización en Data Engineer (60%)',      a:'Data Science',      k:'half' }),
  ...Array(3).fill({ b:'Especialización en Analista de Datos (60%)',  a:'Data Science',      k:'half' }),
  ...Array(3).fill({ b:'Bootcamp de Data Architecture (60%)',         a:'Data Science',      k:'half' }),
];

// Lista de ejemplo con nombres inventados (no son personas reales).
// Se reemplaza pegando la columna "Nombre completo" del Google Sheet.
window.SAMPLE_NAMES = [
  'Prueba 01', 'Prueba 02', 'Prueba 03', 'Prueba 04', 'Prueba 05', 'Prueba 06', 'Prueba 07',
  'Prueba 08', 'Prueba 09', 'Prueba 10', 'Prueba 11', 'Prueba 12', 'Prueba 13', 'Prueba 14',
  'Prueba 15', 'Prueba 16', 'Prueba 17', 'Prueba 18', 'Prueba 19', 'Prueba 20', 'Prueba 21',
  'Prueba 22', 'Prueba 23', 'Prueba 24', 'Prueba 25', 'Prueba 26', 'Prueba 27', 'Prueba 28'
];
