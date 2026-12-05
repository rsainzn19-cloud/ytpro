// Dibujos del video dentro de los pasos de "Desde cero": cada paso muestra, con ▶ y Paso ›, el mismo mecanismo, regla u órgano que el video del tema.
// facilvis.<tema> = { <paso desde 0>: [capítulo, toma] | [capítulo, toma, 'then'] | { r: [...], t: 'título propio para el paso' } }
// El build comprueba que cada referencia exista en el video de ese tema (build.mjs). Si un video cambia de orden, este mapa se revisa.
export default {
  facilvis: {
    ar: { 2: [1, 0], 3: [2, 2, 'then'], 4: [3, 2], 5: [3, 3, 'then'] },
    gota: { 0: [3, 2], 1: [0, 3], 2: [1, 1], 5: [3, 3, 'then'] },
    les: { 0: [0, 2], 2: [1, 1], 3: [3, 6, 'then'], 4: [3, 3], 5: [4, 1, 'then'], 6: [2, 2] },
    espondilo: { 1: [4, 1, 'then'], 2: [1, 2], 6: { r: [3, 1], t: 'Más allá de la columna: aorta, pulmón y hueso' } },
    oa: { 1: [0, 4], 2: [2, 2, 'then'], 3: [2, 3], 4: [3, 0, 'then'], 5: [3, 4] },
    abordaje: { 2: [2, 3], 3: [3, 1], 4: [4, 4, 'then'], 6: { r: [3, 4, 'then'], t: 'Aguda o crónica: el corte de 6 semanas' } },
    escleromio: { 1: [0, 2], 2: [1, 2], 3: [1, 4], 4: [2, 1], 5: [4, 0, 'then'], 6: [1, 5] },
    sjogren: { 1: [0, 2], 2: [1, 1], 3: [2, 0], 4: [3, 1], 5: [3, 4, 'then'], 6: [0, 5, 'then'] },
    hepatitis: { 0: [0, 5, 'then'], 1: [0, 3], 2: [0, 4], 3: [2, 3], 4: [2, 0], 5: [3, 2], 6: [2, 2, 'then'] },
  },
};
