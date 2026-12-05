// Dibujos del video dentro de los pasos de "Desde cero": cada paso muestra, con ▶ y Paso ›, el mismo mecanismo, regla u órgano que el video del tema.
// facilvis.<tema> = { <paso desde 0>: [capítulo, toma] | [capítulo, toma, 'then'] | { r: [...], t: 'título propio para el paso' } }
// El build comprueba que cada referencia exista en el video de ese tema (build.mjs). Si un video cambia de orden, este mapa se revisa.
export default {
  facilvis: {
    hepatitis: { 0: [0, 5, 'then'], 1: [0, 3], 2: [0, 4], 3: [2, 3], 4: [2, 0], 5: [3, 2], 6: [2, 2, 'then'] },
  },
};
