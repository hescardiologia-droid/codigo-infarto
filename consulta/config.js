// CONFIGURACIÓN DEL MÓDULO DE CONSULTA · CÓDIGO INFARTO
// API_URL: dirección (URL) de la aplicación web "Código Infarto · Consulta" (Apps Script). Debe terminar en /exec
//          OJO: es un Apps Script NUEVO, distinto del que recibe los Word del formulario.
window.APP_CONFIG = {
  API_URL: 'PEGAR_AQUI_LA_URL_DEL_APPS_SCRIPT_DE_CONSULTA',

  // Metas de los tiempos de calidad, en minutos. Ajústelas a la norma que usa el servicio.
  // Referencias habituales: primer contacto médico → EKG ≤ 10 min (ESC); puerta → aguja ≤ 30 min (AHA/ACC).
  METAS: {
    PCM_EKG: 10,
    PCM_TROMBOLISIS: 30
  }
};
