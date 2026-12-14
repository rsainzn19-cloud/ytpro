# Guardia Pixel

Herramienta de estudio en pixel art para el parcial regional de Medicina Interna
(martes 10 de noviembre de 2026): diagnóstico inicial, plan día por día, lecciones,
animaciones, modo guardia, tarjetas con repetición espaciada, cuaderno de errores,
ruleta, carta misteriosa, calculadoras y simulacro.

`index.html` es el archivo final: una sola página autocontenida. No lo edites a mano;
se genera con:

```
node build.mjs
```

## Contenido

Los 30 temas tienen:

- **Video completo** (≈6–9 min, ~210 min en total): escenas en pixel art, narración con la voz del
  teléfono, conceptos clave en pantalla, música lo-fi sincronizada, capítulos, pausas con pregunta, modo cine y maratón por materia (ver `VIDEOS.md`).
- **Lección** con fisiopatología, diagnóstico diferencial, fármacos clave, “cómo lo preguntan en el
  examen”, mnemotecnia, perla, trampa y caja de “Depende de la guía”.
- **Animación** paso a paso (30), con reproducción automática, narración y pantalla completa, y modo
  **Etiquétalo** (el dibujo sin nombres: tú pones cada etiqueta en su lugar) y **Predice** (antes de cada paso
  eliges qué pasa).
- **Taller** en los 30 temas (pestaña del tema y Más → Taller; `src/content/51-taller.js`): 15 algoritmos con
  casos (anemia, reperfusión, LRA, glomerulopatías, TEP, dolor articular, diarrea, gasometría, sangrado,
  pancreatitis, hipófisis, hipertensión pulmonar, leucemias, linfomas y disfagia; el build comprueba que cada caso
  llegue a su diagnóstico), **Taller de electros** (26 patrones generados en el teléfono, `51-taller.js` +
  `52-auscultacion.js`: lectura guiada en 5 pasos —frecuencia, ritmo, P, QRS y diagnóstico, con las respuestas
  calculadas del propio trazo—, modo rápido y galería con las derivaciones clave resaltadas), **Taller de soplos**
  (12 ruidos y soplos sintetizados en el teléfono: fonocardiograma sincronizado, mapa de los 5 focos —el soplo baja
  lejos de donde nace—, maniobras de Valsalva, cuclillas y handgrip, y modo Identifica con casos), **Lee el frotis** (11 hallazgos en pixel art, con las células clave marcadas) y simuladores (potasio y ECG, TFG y ERC, ferritina y saturación, estenosis aórtica).
- **Capítulo completo (estilo libro)** en los 30 temas (`70-libro-cardio.js` … `75-libro-reuma.js`; clave `libro.<tema>`):
  definición, epidemiología, etiología, fisiopatología, clínica, diagnóstico, diferencial, tratamiento, complicaciones y
  pronóstico, con índice. En la lección se elige “📖 Capítulo completo” o “⚡ Repaso para el examen” (se recuerda en ajustes).
  Los 37 temas agregados para el final también lo tienen, con el mismo formato, en un archivo por materia:
  insuficiencia cardiaca, bradiarritmias y taquiarritmias (`89-libro-cardio2.js`); hepatitis, cirrosis, EII, cáncer
  colorrectal y diverticular (`89-libro-gastro2.js`); mieloproliferativas, mieloma, trombosis y urgencias oncológicas
  (`89-libro-hemato2.js`); LES/antifosfolípidos, esclerosis sistémica y miopatías, y Sjögren/fibromialgia
  (`89-libro-reuma2.js`); hipófisis/agua, CAD/EHH, insulina, hipotiroidismo, hipertiroidismo, suprarrenal/sodio y
  calcio/hueso (`89-libro-endo2.js`); asma, EPOC, neumonía, derrame y tuberculosis (`89-libro-neumo2.js`), y antibióticos,
  microbiología, FOD, sepsis, SNC, endocarditis, VIH, IAAS, vacunas y COVID-19 (`89-libro-infecto2.js`).
- **Guías de la rotación** (carpeta “4. Interna” de Drive): `60-guia-cardio.js`, `61-guia-gastro.js`, `62-resumen-1p.js`
  y `63-guias-nefro-hemato-endo.js`. Su contenido está integrado en los capítulos; además, en la lección de cada tema, un
  recuadro con lo que agregan y “Ojo: … vs las guías actuales” donde difieren, tarjetas, preguntas y la “Chuleta” de ECG.
  Un tema puede tener varias fuentes (`guias.<tema>` se acumula en el build). Neumo, Infecto y la mayor parte del 2P
  (IC, arritmias, tiroides, suprarrenal, EII, hígado, asma, EPOC, neumonía, TB, VIH) no son del temario y no se agregaron.
- **🫀 Míralo en 3D** en la pestaña Video de los 30 temas: el órgano del tema (modelos de OrganUI / BodyParts3D) con lo
  afectado en rojo y la causa en naranja, etapas de la enfermedad, explicación al tocar y recorrido narrado
  (`src/content/80-organos3d.js`; ver `tools/organs3d/README.md`).
- **Hematología completa**: semanas alineadas con el resumen 1P (S1–S4 anemias: abordaje, ferropénica, inflamatoria y
  megaloblástica · S5 hemolíticas · S6 sangrado) y temas que faltaban del curso (S7 leucemias y SMD · S8 `mieloprolif` · S9
  linfomas y LLC · S10 `mieloma` · S11 `trombosis` y `urgonco`), en `src/content/79-mieloprolif.js`, `81-mieloma.js`,
  `82-trombosis.js` y `83-urgonco.js`. `98-practica-hemato.js` agrega guardias de hemolíticas (G6PD) y linfoma, y el
  simulador de plaquetas; hay simuladores de INR y neutrófilos absolutos. Las semanas 7–11 de Hemato son una propuesta:
  el resumen 2P no incluye Hemato.
- **Reumatología completa según el calendario de la rotación** (S1 abordaje · S3 gota y pseudogota · S4 OA · S5 AR ·
  S6 espondiloartropatías y APs · S8 `les` · S9 `escleromio` · S10 `sjogren`; `src/content/76-les.js` … `78-sjogren.js`),
  con video, lección, preguntas, tarjetas, algoritmo y guardia. Reumatología entra en el mismo final del 14 de
  diciembre. `C.exam.also` (hoy vacío) sirve para agregar el examen de una sola materia: sus temas suben de prioridad en el
  plan, el día anterior trae un repaso y el inicio muestra la cuenta regresiva. `97-guardias-extra.js` completa casos de Guardia para todos los temas del curso completo.
- **Guardia y algoritmo en los 67 temas** (`src/content/99-guardias-final.js`): 13 guardias y 8 algoritmos con casos para
  los temas que no tenían (cardiopatía isquémica crónica, válvula aórtica y mitral, hipertensión pulmonar, ERGE, STDA,
  diarrea, deglución, SII, espondiloartritis, osteoartritis, abordaje reumatológico, hipófisis, dislipidemia, HTA y
  diálisis). Cada pieza se escribió sobre la lección, se jugó a ciegas y se revisó contra la lección y las guías. Hoy
  hay 67 guardias, 59 algoritmos y 1607 preguntas (todas con opciones de largo parejo y un "por qué" por distractor).
  En el monitor de la guardia, el dato extra con nombre largo va en dos renglones (nombre y unidad).
- **Práctica de los temas del curso completo** (`src/content/91-practica-neumo.js` … `96-practica-endo-1p.js`): los 30 temas
  agregados para el final tienen video de 5 capítulos (18 a 24 escenas, ~5–6 min, con caso que se resuelve al final y
  2–3 pausas de pregunta), un algoritmo con 4–6 casos en la pestaña Taller, y 16 casos de Guardia nuevos con monitor.
  Nuevo tipo de simulador de un control, `sliders` (`{ title, topics, label, unit, min, max, step, start, intro, bands:
  [[hasta, nombre, 'ok'|'warn'|'bad', texto]] }`): FEV1/GOLD, pH pleural, CD4, lactato, MELD, TSH, sodio, T-score,
  CHA₂DS₂-VASc y FEVI. Simuladores de ECG por etapas para bradiarritmias (del ritmo sinusal al bloqueo completo y
  bloqueos de rama), taquiarritmias (FA, TSV/flutter, WPW/TV/QT largo) e insuficiencia cardiaca.
- **Curso completo para el examen final (lunes 14 de diciembre de 2026; antes martes 22)**: 60 temas de las semanas 1 a 11 según los
  resúmenes 1P y 2P/“FINAL Med Interna” y las guías de Drive. Se agregaron Cardio S7–S11 (`ic`, `bradi`, `taqui`), Endo
  S8–S11 (`hipotiroidismo`, `hipertiroidismo`, `suprarrenal`, `calcio`), Gastro S7–S11 (`eii`, `ccr`, `hepatitis`,
  `cirrosis`, `diverticular`), y dos materias nuevas: **Infectología** S1–S11 (`atb`, `micro`, `fod`, `sepsis`, `snc`, `vih`,
  `iaas`, `endocarditis`, `vacunas`, `covid`) y **Neumología** S7–S11 (`asma`, `epoc`, `neumonia`, `derrame`, `tb`)
  (`src/content/43-ic.js` … `69-covid.js`). Cada tema: lección, video narrado, 15–20 preguntas, tarjetas y recuadro de su
  guía con “Ojo” vs guías actuales. El diagnóstico inicial tiene 5 preguntas de cada una de las 8 materias (40); una materia
  con `nodiag: true` quedaría fuera.
- **Endocrinología por semana del curso** (resumen 1P y Guía Endocrino de Drive): S1 `hipofnf` (adenoma no funcionante,
  hipopituitarismo, diabetes insípida y SIADH; `40-hipofnf.js`), S2 `hipofisis` (funcionantes), S3–S4 `dm2` (diabetes y
  antidiabéticos), S5 `cad` (cetoacidosis y estado hiperosmolar; `41-cad.js`), S6 `insulina` (insulinoterapia;
  `42-insulina.js`); dislipidemia y síndrome metabólico (`smdl`) es S7. Cada tema nuevo trae lección, video narrado,
  preguntas, tarjetas, recuadro de la guía con “Ojo” vs el consenso actual y su abordaje. Al filtrar el Temario por
  materia, los temas salen en orden de semana.
- **Simuladores de cardio** en el Taller de los 6 temas de cardio (`src/content/53-simuladores-cardio.js`; claves
  `ecgsim` y `hssim`): un **ECG de 12 derivaciones** que cambia al mover un control (infarto por arteria en el tiempo,
  prueba de esfuerzo, TEP del pequeño al masivo, hipertensión pulmonar, estenosis/insuficiencia aórtica y mitral) y un
  **simulador de soplos** que se escucha y se dibuja (gravedad, maniobras: inspiración, Valsalva, cuclillas, handgrip;
  complicaciones del infarto por día, angina, TEP, HP). También en Más → Taller → Simuladores de cardio.
- **🧭 Abordajes del temario** (`src/content/90-abordajes.js`; clave `abordajes`, en el orden de la lista del parcial):
  un abordaje por cada uno de los renglones de la lista que mandó el grupo (Endo ya por semana, S1–S7), con su redacción. Trae los pasos en el orden
  en que se hacen (con ramas “si… →”), cada punto que pide el renglón, “Así lo preguntan” y el reto “Ordena los pasos”
  (+15 XP la primera vez). Se entra desde Temario y desde la lección de cada tema. Leucemias y Linfoproliferativos no
  vienen en esa lista y se marcan como “No viene en tu lista”.
- **🧩 Entiéndelo desde cero** (`src/content/85-desde-cero.js` y `86-desde-cero-*.js`; clave `facil.<tema>`): al inicio
  de la lección de los 67 temas, una explicación en 6 o 7 pasos con analogías y una pregunta de comprobación por paso
  (+20 XP al terminar). Anemias y Paciente con sangrado tienen visuales propios (la fábrica de la médula, la bodega y
  los camiones del hierro, los dos tiempos de la hemostasia), con la **cascada interactiva** (TP/TTPa/plaquetas/
  fibrinógeno por enfermedad y anticoagulante, con modo “Ponme a prueba”) y el **mapa de anemias** (VCM +
  reticulocitos), también en el Taller.
- **Preguntas tipo examen** (Repaso, Inicio y Más → `examen`): todo el banco por tema (20 a 30 por tema, revueltas,
  con ✗ para repetir solo las falladas) y rondas que mezclan temas: de todos (20, 30, 50 o 100; una pregunta por tema por
  turno, nunca dos seguidas del mismo, primero falladas y no vistas), de las materias que elijas o de una materia. Al
  terminar una mezcla se listan los temas donde fallaste.
- **Dibujos del video dentro de Desde cero** (`src/content/87-desde-cero-dibujos.js`; clave `facilvis.<tema>`): un paso
  puede mostrar, con ▶ Ver y Paso ›, el mismo mecanismo, regla u órgano 3D del video de su tema. Cada entrada es
  `<paso desde 0>: [capítulo, toma]`, `[capítulo, toma, 'then']` o `{ r: [...], t: 'título propio' }` (el título propio
  sirve cuando el del video nombra a su paciente). El build comprueba que la referencia exista y no se repita.
  Ya los tienen 66 de los 67 temas (317 pasos con dibujo del video); coagulopatías usa sus propios dibujos hechos a mano
  y anemias combina los suyos con uno del video. Un paso queda sin dibujo cuando ningún dibujo del video explica su idea.
- **Tu progreso en tu cuenta**: con las capacidades `db` y `user`, el estado se guarda en un documento privado
  (`data/users/<id>/progreso`) y se sincroniza entre dispositivos; gana el progreso más reciente y un dispositivo
  nuevo toma el de la cuenta. Fuera de Claude, todo sigue funcionando solo con el navegador.
- **Ronda mezclada** diaria (Inicio y Repaso): 10 preguntas revueltas de los temas que ya viste.
- **¿Dónde actúa?** (`src/content/50-mecanismos.js`): ubica cada fármaco en su vía o diana (SRAA, diuréticos,
  plaqueta, coagulación, ácido úrico, ácido gástrico, antidiabéticos, hipolipemiantes, FAME); en las cascadas,
  lo que queda debajo del bloqueo se apaga.
- **Preguntas** tipo caso clínico con explicación por distractor: 20 por tema de prioridad alta y 15 por
  tema de prioridad media o baja (540 en total), además de tarjetas con repetición espaciada.
- **Videos de repaso externos** en inglés (Ninja Nerd y Dirty Medicine).

Calculadoras: TIMI, CKD-EPI 2021, KDIGO (LRA), FENa/FEUrea, IMC, síndrome metabólico,
meta de LDL (ESC/EAS), Mentzer, Glasgow-Blatchford, BISAP, ACR/EULAR 2010, Wells y sPESI.

El plan es un sprint del 4 al 13 de diciembre (2 h 30 por día por defecto, se cambia en el plan): primero
todos los temas de prioridad alta, luego media y baja, por materia y empezando por las más débiles, con minutos por
tema según la prioridad (referencia: alta 22, media 13, baja 7; se escalan para que todo quepa). Desde el 2.º día
abre con 15 min de repaso; checkpoint de 20 preguntas a la mitad, simulacro de 40 el 12 y día ligero el 13. Se rehace
desde hoy cada día; si el tiempo no alcanza, deja los temas que falten como "perlas rápidas" y lo avisa.

## Estructura

- `src/content/00-meta.js`: examen, materias, los 30 temas del temario y rangos.
- `src/content/01-diagnostico.js`: las 40 preguntas del diagnóstico (5 por materia).
- `src/content/10-…39-<tema>.js`: un archivo por tema con `lessons`, `compares`, `anims`,
  `cards`, `questions` y `cases`. En `lessons`, `nn` lista las clases de Ninja Nerd
  (`[slug, título]`) y `yt` es el término de búsqueda en YouTube.
- `src/scenes.js`: utilidades de dibujo, ECG y escenas base; `src/scenes/<id>.js`: una animación por archivo.
- `tools/preview.cjs`: captura cada escena de video y cada paso de animación para revisarlos.
- `src/app.js`: la lógica (plan, preguntas, guardia, tarjetas, ruleta, calculadoras).
- `src/style.css` y `src/shell.html`: estilos y esqueleto.

## Editar o agregar contenido

1. Usa el mismo formato que `10-dm2.js`. El id del tema sale del nombre del archivo.
2. Si el tema tiene animación, agrega un dibujo por paso en `SCENES.<id>` dentro de
   `src/scenes.js`.
3. Corre `node build.mjs`: valida que cada tema tenga lección y videos, ids,
   respuestas, explicaciones por distractor, el mínimo de preguntas y que cada
   animación tenga un dibujo por paso.

El progreso se guarda en el navegador (`localStorage`); desde Ajustes se puede copiar
un respaldo y restaurarlo en otro dispositivo.
