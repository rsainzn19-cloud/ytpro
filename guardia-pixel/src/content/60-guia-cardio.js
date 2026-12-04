// Complemento de la “Guía Cardio” de la rotación (Ximena Cors Cepeda, EMIS 5; Google Drive).
// guias.<tema>: { puntos (HTML), ojo (dónde tu guía difiere de las guías actuales), cards [frente, reverso] }
// Se muestra en la lección como “De tu guía de la rotación”; las preguntas se suman al banco del tema.
const SRC = { short: 'De tu Guía Cardio', vs: 'tu guía', name: 'Guía Cardio · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1KD6KncWKFzExg3jRxPwSSYhywjqoqJN6KhAD_fr6TWk/edit' };
const REF = 'Guía Cardio de la rotación (X. Cors) + guías actuales';
const C = { subj: 'cardio' };
const q = (topic, o) => ({ ...C, topic, ref: REF, ...o });

export default {
  guias: {
    scc: { src: SRC,
      puntos: [
        '<b>Clasificación canadiense (CCS)</b> de la angina: I solo con esfuerzo extenuante · II con actividad ordinaria (subir escaleras rápido), limitación leve · III con poca actividad (caminar una o dos cuadras), limitación marcada · IV en reposo o con cualquier actividad.',
        '<b>Signo de Levine</b>: el paciente señala el dolor con el puño cerrado sobre el esternón.',
        '<b>Prueba de esfuerzo</b>: meta de 85% de la FC máxima (220 − edad); suspende betabloqueador y calcioantagonista 48 h antes. Es de <b>alto riesgo</b> si hay infradesnivel del ST ≥2 mm o a baja carga, en ≥5 derivaciones, elevación del ST, caída de la PAS >10 mmHg o no completa la prueba.',
        '<b>Robo coronario</b>: la adenosina y el dipiridamol dilatan solo las arterias sanas (las estenóticas ya están al máximo) y desvían el flujo; por eso revelan la isquemia en el estrés farmacológico.',
        '<b>FFR</b> (reserva fraccional de flujo): presión distal ÷ proximal con adenosina; <b>≤0.80</b> = estenosis que limita el flujo → revascularizar.',
        'Antecedente familiar de cardiopatía prematura: familiar de primer grado hombre <55 años o mujer <65 años.'
      ],
      ojo: [
        'Tu guía dice que los betabloqueadores son “los únicos que reducen mortalidad” en angina estable. Hoy (ESC 2024) alivian la angina, pero solo mejoran el pronóstico si hay IC con FEVI reducida o infarto reciente; lo que mejora el pronóstico en todos es la aspirina y la estatina.',
        'Meta de LDL: tu guía pone <70 mg/dL; la ESC (2019 y 2024) pide <55 mg/dL y bajar ≥50% en riesgo muy alto, como el síndrome coronario crónico.',
        'Tu guía pone la prueba de esfuerzo con ECG como el estudio más usado; la ESC 2024 prefiere angio-TC o imagen funcional (lo verás así en la lección).'
      ],
      cards: [
        ['Clase CCS III', 'Angina con poca actividad (caminar 1–2 cuadras): limitación marcada'],
        ['Prueba de esfuerzo de alto riesgo', 'ST ↓ ≥2 mm o a baja carga, en ≥5 derivaciones, ST ↑, PAS cae >10 mmHg, no completa'],
        ['Qué suspender 48 h antes de la prueba de esfuerzo', 'Betabloqueador y calcioantagonista'],
        ['FFR significativa', '≤0.80 → revascularizar'],
        ['Robo coronario', 'El vasodilatador dilata las arterias sanas y quita flujo a la estenótica: revela la isquemia']
      ] },
    sca: { src: SRC,
      puntos: [
        '<b>Tipos de infarto</b> (4ª definición universal): 1 aterotrombótico (rotura de placa) · 2 desequilibrio aporte/demanda (anemia, taquiarritmia, hipotensión) · 3 muerte súbita antes de tener biomarcadores · 4a por ICP, 4b trombosis del stent · 5 por cirugía de revascularización.',
        '<b>Evolución del ECG</b> en el IAMCEST: T hiperaguda → elevación del ST → onda Q patológica (≥40 ms o >¼ de la R) → T invertida → el ST se normaliza; la Q puede quedar para siempre.',
        '<b>Localización</b>: V1–V2 septal y V3–V4 anterior (descendente anterior) · I, aVL, V5–V6 lateral (circunfleja o diagonal) · II, III, aVF inferior (coronaria derecha en ~80%) · V7–V9 posterior · V3R–V4R ventrículo derecho.',
        '<b>Infarto del VD</b> (con el inferior): hipotensión + yugulares ingurgitadas + pulmones limpios → líquidos IV; evita nitratos y diuréticos.',
        '<b>Fibrinólisis fallida</b>: el ST no baja ≥50% a los 60–90 min → ICP de rescate. Si fue exitosa → coronariografía en 2–24 h.',
        '<b>Complicaciones mecánicas</b> (casi siempre en la primera semana): rotura de músculo papilar (IAM inferior → IM aguda y edema pulmonar) · rotura septal (soplo holosistólico nuevo con frémito) · rotura de pared libre (taponamiento) · pericarditis temprana (frote y ST difuso) o Dressler a las semanas.'
      ],
      ojo: [
        'Mioglobina: tu guía dice “lo primero que baja”; en realidad es el primer marcador que <b>sube</b> (1–3 h), pero es inespecífico y ya no se usa: el estándar es la troponina de alta sensibilidad.',
        'Doble antiagregación: tu guía da 12 meses con ICP y 9 sin ICP; la ESC 2023 da 12 meses de forma estándar en ambos casos (acortable si hay alto riesgo de sangrado).',
        'Inhibidores GP IIb/IIIa: ya no son de rutina en el SCASEST; solo de rescate en la sala de hemodinamia (trombo grande o no reflujo).',
        'Betabloqueador “para todos al alta”: la ESC 2023 lo indica sobre todo con FEVI ≤40%; con FEVI conservada el beneficio es dudoso (REDUCE-AMI, 2024).',
        'Elevación del ST en V2–V3: tu guía da 2.5 mm en hombres y 1.5 mm en mujeres; la 4ª definición da ≥2 mm en hombres ≥40 años, ≥2.5 mm en hombres <40 y ≥1.5 mm en mujeres (≥1 mm en las demás derivaciones).'
      ],
      cards: [
        ['Infarto tipo 2', 'Desequilibrio aporte/demanda sin rotura de placa (anemia, taquiarritmia, hipotensión)'],
        ['Infarto del VD: tríada', 'Hipotensión + yugulares ingurgitadas + pulmones limpios → líquidos, sin nitratos'],
        ['Fibrinólisis fallida', 'ST no baja ≥50% a los 60–90 min → ICP de rescate'],
        ['Tras fibrinólisis exitosa', 'Coronariografía en 2–24 h'],
        ['Onda Q patológica', '≥40 ms o >¼ de la altura de la R'],
        ['Rotura de músculo papilar', 'IAM inferior, primera semana: IM aguda con edema pulmonar']
      ] },
    aortica: { src: SRC,
      puntos: [
        '<b>Grados de un soplo</b> (Levine): 1 apenas audible · 2 suave · 3 moderado sin frémito · 4 fuerte <b>con frémito</b> · 5 se oye con el borde del estetoscopio · 6 se oye sin tocar el tórax.',
        '<b>Desdoblamiento del S2</b>: fisiológico (en inspiración) · amplio (bloqueo de rama derecha, estenosis pulmonar) · <b>fijo</b> (CIA) · <b>paradójico</b>, en espiración (estenosis aórtica grave o bloqueo de rama izquierda).',
        '<b>Fenómeno de Gallavardin</b>: la estenosis aórtica se irradia al ápex y suena como insuficiencia mitral.',
        '<b>Estadios de la EA</b>: A en riesgo · B progresiva · C1 grave asintomática con FEVI normal · C2 grave asintomática con FEVI <50% · D sintomática. Grave = área ≤1 cm², velocidad ≥4 m/s o gradiente medio ≥40 mmHg.',
        'Supervivencia media sin cambio valvular una vez que aparecen los síntomas: angina 5 años, síncope 3, insuficiencia cardiaca 2.',
        'Eco de seguimiento en la EA asintomática: B leve cada 3–5 años · B moderada cada 1–2 años · C cada 6–12 meses.',
        '<b>Insuficiencia aórtica</b>: signo de <b>Hill</b> (PAS poplítea >60 mmHg por arriba de la braquial = IA grave). Si el soplo se oye mejor en el borde esternal <b>derecho</b>, piensa en la raíz aórtica (dilatación, disección); en el izquierdo, en la válvula.',
        '<b>Prótesis mecánica</b>: warfarina de por vida (nunca ACOD). Aórtica sin factores de riesgo: INR 2.5 (2–3); con FA, embolia previa, FEVI baja o prótesis mitral: INR 3 (2.5–3.5). Bioprótesis: aspirina (o AVK 3–6 meses).'
      ],
      ojo: [
        'Tu guía pone aspirina + warfarina de por vida a todas las prótesis mecánicas; la ACC/AHA 2020 ya no la indica de rutina (solo se puede considerar si el riesgo de sangrado es bajo) y la ESC 2021 la reserva para enfermedad aterosclerótica.',
        'Tu guía reserva el TAVI para riesgo quirúrgico alto; hoy se decide sobre todo por edad (ESC/EACTS 2025: ≥70 años). Lo verás en “Depende de la guía”.'
      ],
      cards: [
        ['Soplo grado 4', 'Fuerte, con frémito palpable'],
        ['Desdoblamiento paradójico del S2', 'EA grave o bloqueo de rama izquierda: se desdobla en espiración'],
        ['Fenómeno de Gallavardin', 'EA irradiada al ápex que imita una IM'],
        ['Signo de Hill', 'PAS poplítea >60 mmHg sobre la braquial: IA grave'],
        ['INR en prótesis mecánica aórtica sin factores de riesgo', '2.5 (2–3), de por vida'],
        ['Supervivencia en EA sintomática', 'Angina 5 años · síncope 3 · IC 2']
      ] },
    mitral: { src: SRC,
      puntos: [
        '<b>Facies mitral</b>: chapetas violáceas en las mejillas por gasto bajo y vasoconstricción (estenosis mitral avanzada).',
        '<b>Síndrome de Ortner</b>: disfonía por compresión del nervio laríngeo recurrente por una aurícula izquierda grande; también da disfagia (esófago) y hemoptisis.',
        '<b>ECG y Rx en EM</b>: P mitral (≥120 ms, bimodal en DII), FA, hipertrofia del VD; doble contorno de la AI y carina abierta.',
        'Eco de seguimiento en la EM: área >1.5 cm² cada 3–5 años · 1–1.5 cm² cada 1–2 años · <1 cm² cada año.',
        '<b>Valvuloplastia percutánea con balón</b> de primera elección si la anatomía es favorable; cirugía si hay trombo en la AI, IM moderada o grave o mucho calcio.',
        '<b>IM aguda</b> (rotura de papilar o de cuerdas, endocarditis): edema pulmonar o choque con un soplo que puede ser corto; puente con nitroprusiato y balón intraaórtico mientras llega la cirugía urgente.',
        '<b>Prolapso mitral</b>: degeneración mixomatosa (sobre todo de la valva posterior), mujeres delgadas, Marfan y Ehlers-Danlos. De pie o con Valsalva el clic se adelanta y el soplo se alarga; en cuclillas se atrasa.'
      ],
      ojo: [
        'Tu guía dice que la reparación de la IM está contraindicada con FEVI <30%; no es absoluta: con FEVI muy baja se valora el caso (reparación quirúrgica o percutánea borde a borde).',
        'Anticoagulación en EM con FA: warfarina, no ACOD, en la estenosis mitral reumática moderada o grave (INVICTUS, 2022).'
      ],
      cards: [
        ['Síndrome de Ortner', 'Disfonía por compresión del laríngeo recurrente por la AI grande'],
        ['P mitral', '≥120 ms y bimodal en DII: crecimiento de la AI'],
        ['EM: tratamiento de elección', 'Valvuloplastia percutánea con balón (si no hay trombo en AI ni IM importante)'],
        ['Prolapso mitral de pie o con Valsalva', 'El clic se adelanta y el soplo se alarga'],
        ['IM aguda: puente a cirugía', 'Nitroprusiato + balón intraaórtico']
      ] },
    tep: { src: SRC,
      puntos: [
        '<b>Tríada de Virchow</b>: estasis (inmovilidad, el factor clínico más importante), daño endotelial e hipercoagulabilidad.',
        '<b>Exploración</b>: taquicardia, taquipnea, P2 fuerte o S2 desdoblado, ingurgitación yugular; en el TEP masivo, hipotensión y signo de Kussmaul.',
        '<b>Gasometría</b>: hipoxemia con gradiente A-a aumentado y alcalosis respiratoria (hipocapnia por la taquipnea).',
        '<b>Eco</b>: VD dilatado (VD/VI >1), septo plano y <b>signo de McConnell</b> (acinesia de la pared libre del VD con el ápex respetado).',
        '<b>Inestable (alto riesgo)</b>: PAS <90 mmHg por >15 min, caída ≥40 mmHg o necesidad de vasopresor → trombólisis sistémica.',
        '<b>Contraindicaciones absolutas de trombólisis</b>: EVC hemorrágico o de causa desconocida, EVC isquémico reciente, tumor del SNC, trauma, cirugía o TCE recientes, sangrado activo y diátesis hemorrágica. Si está contraindicada: embolectomía quirúrgica o tratamiento por catéter.',
        '<b>Filtro de vena cava</b>: solo si no se puede anticoagular o si recurre pese a una buena anticoagulación.'
      ],
      ojo: [
        'Tu guía dice que no se haga angio-TC en el embarazo; la ESC 2019 sí la permite (o el gammagrama V/Q) si la sospecha persiste, después del Doppler si hay síntomas de TVP. La radiación al feto es baja.',
        'EVC isquémico como contraindicación de trombólisis: tu guía dice ≤3 meses; la ESC 2019 dice en los últimos 6 meses.'
      ],
      cards: [
        ['Signo de McConnell', 'Pared libre del VD acinética con ápex respetado: TEP'],
        ['Gasometría típica del TEP', 'Hipoxemia, gradiente A-a ↑ y alcalosis respiratoria'],
        ['TEP de alto riesgo', 'PAS <90 mmHg >15 min, caída ≥40 mmHg o vasopresor → trombólisis'],
        ['Filtro de vena cava', 'Solo si no se puede anticoagular o recurre pese a anticoagulación'],
        ['Factor clínico más importante de la tríada de Virchow', 'Estasis por inmovilidad']
      ] },
    hp: { src: SRC,
      puntos: [
        '<b>Por cateterismo derecho</b>: PAPm >20 mmHg. Precapilar: PCP ≤15 mmHg y RVP >2 UW · poscapilar (cardiopatía izquierda): PCP >15 mmHg.',
        '<b>Clínica</b>: disnea y síncope de esfuerzo, angina (isquemia del VD), ronquera (Ortner cardiovocal), P2 intenso, levantamiento paraesternal y datos de falla derecha.',
        '<b>Eco</b>: velocidad de la regurgitación tricuspídea >3.4 m/s = probabilidad alta (2.9–3.4 intermedia).',
        '<b>Prueba de vasorreactividad</b> (solo HAP idiopática, hereditaria o por fármacos): positiva si la PAPm baja ≥10 mmHg hasta ≤40 mmHg con gasto igual o mayor → calcioantagonista a dosis altas (≈10% de los pacientes).',
        '<b>Fármacos</b>: bosentán (hepatotóxico y teratógeno: PFH cada mes) · sildenafil (nunca con nitratos; visión azul) · prostaciclinas como epoprostenol IV (rubor, dolor mandibular, diarrea).',
        '<b>Grupo 4 (HPTEC)</b>: el gammagrama V/Q es el estudio de tamizaje; la endarterectomía pulmonar es curativa, con anticoagulación de por vida.'
      ],
      ojo: [
        'RVP: tu guía usa ≥3 UW; la ESC/ERS 2022 la bajó a >2 UW.',
        'Tu guía dice “calcioantagonistas de primera línea”: solo en los que responden a la prueba de vasorreactividad (≈10%); en los demás, el tratamiento es con fármacos específicos (antagonista de endotelina + inhibidor de PDE-5).'
      ],
      cards: [
        ['Vasorreactividad positiva', 'PAPm baja ≥10 mmHg hasta ≤40 con gasto igual o mayor → calcioantagonista'],
        ['Bosentán: vigilancia', 'PFH cada mes (hepatotóxico) y anticoncepción (teratógeno)'],
        ['Sildenafil: contraindicación', 'Nitratos (hipotensión grave)'],
        ['HPTEC: estudio de tamizaje', 'Gammagrama V/Q'],
        ['HP precapilar', 'PAPm >20, PCP ≤15 y RVP >2 UW']
      ] }
  },

  // Chuleta de lectura de ECG y arritmias de tu guía: se muestra en el Taller de electros
  chuletas: {
    ecg: { src: SRC, title: 'Chuleta de tu guía', html: `
<ul>
<li><b>Papel</b>: cuadrito = 40 ms; cuadro grande = 200 ms. <b>FC</b>: 300 entre los cuadros grandes de R a R (300-150-100-75-60-50) o 1500 entre los cuadritos.</li>
<li><b>Ritmo sinusal</b>: P positiva en II, III y aVF (negativa en aVR), una P antes de cada QRS y un QRS después de cada P.</li>
<li><b>Eje</b> con DI y aVF: ambos + normal · DI + y aVF − izquierda (si DII también es −, menor de −30°) · DI − y aVF + derecha · ambos − extremo.</li>
<li><b>Intervalos</b>: PR 120–200 ms (largo en BAV, corto en WPW) · QRS <120 ms · QTc normal hasta ~440 ms (largo con ↓K, ↓Ca, ↓Mg, fármacos).</li>
<li><b>Aurículas</b>: P pulmonar >2.5 mm en DII (AD) · P mitral ≥120 ms y mellada (AI).</li>
<li><b>Ramas</b>: BRI = QS o rS en V1 (“W”) y R ancha mellada en I, V5–V6 (“M”) · BRD = rSR′ en V1 (“M”) y S ancha en I, V5–V6 (“W”). Truco: Wi<b>LL</b>ia<b>M</b> y Ma<b>RR</b>o<b>W</b>.</li>
<li><b>Hipertrofia</b>: HVI = S en V1 + R en V5 o V6 ≥35 mm · HVD = eje a la derecha + R >7 mm en V1.</li>
<li><b>Bloqueos AV</b>: si la R está lejos de la P → 1er grado · más lejos, más lejos, se cae → Wenckebach · algunas P no pasan (PR fijo) → Mobitz II · P y QRS no se hablan → 3er grado.</li>
<li><b>Marcapasos</b>: disfunción sinusal o Mobitz I <b>con</b> síntomas; Mobitz II y BAV completo aunque no haya síntomas.</li>
<li><b>QRS ancho = ventricular</b> hasta demostrar lo contrario; a favor de TV: cardiopatía estructural o infarto previo, disociación AV, latidos de fusión o captura, QRS >160 ms.</li>
<li><b>Torsade de pointes</b>: magnesio IV, corrige K y Mg, suspende lo que alarga el QT; si recurre, sube la FC (isoproterenol o marcapasos).</li>
</ul>` }
  },

  questions: [
    q('scc', { id: 'scc-g01', dif: 1,
      stem: 'Hombre de 64 años con angina que aparece al caminar una o dos cuadras en plano y le obliga a detenerse. ¿Qué clase de la Sociedad Cardiovascular Canadiense tiene?',
      opts: ['Clase I', 'Clase II', 'Clase III', 'Clase IV', 'No aplica: es angina inestable'],
      ans: 2,
      exp: 'Clase III: angina con poca actividad, como caminar una o dos cuadras, con limitación marcada. La II aparece con actividad ordinaria (escaleras rápido) y la IV en reposo.',
      why: ['La clase I es angina solo con esfuerzo extenuante, rápido o prolongado; caminar una o dos cuadras es mucho menos.', 'La clase II es limitación leve con actividad ordinaria, como subir escaleras rápido o caminar más de dos cuadras.', '', 'La clase IV es angina con cualquier actividad física mínima o en reposo; él solo la presenta al caminar.', 'Es estable: aparece de forma predecible con el mismo esfuerzo y cede al detenerse, sin cambio reciente de patrón.'] }),
    q('scc', { id: 'scc-g02', dif: 2,
      stem: 'Durante una prueba de esfuerzo, un hombre de 58 años presenta infradesnivel del ST de 2.5 mm en 6 derivaciones a los 3 minutos y su PAS baja 15 mmHg. ¿Qué sigue?',
      opts: ['Repetir la prueba en 6 meses', 'Coronariografía invasiva', 'Agregar ranolazina y observar', 'Gammagrafía de perfusión miocárdica', 'Angio-TC coronaria'],
      ans: 1,
      exp: 'Es una prueba de alto riesgo: infradesnivel ≥2 mm, a baja carga, en ≥5 derivaciones y caída de la PAS. Sugiere enfermedad de tronco o de tres vasos: va directo a coronariografía.',
      why: ['Es una prueba de alto riesgo que sugiere tronco o tres vasos; diferir la evaluación lo expone a infarto o muerte.', '', 'La ranolazina alivia la angina, pero no corrige el riesgo anatómico de una prueba con criterios de alto riesgo.', 'Ya tiene una prueba funcional de alto riesgo; otra prueba de isquemia solo retrasa conocer la anatomía coronaria.', 'La angio-TC sirve con probabilidad baja o intermedia; con prueba de alto riesgo se va directo a anatomía invasiva para revascularizar.'] }),
    q('scc', { id: 'scc-g03', dif: 2,
      stem: 'En la coronariografía, una lesión intermedia (60%) de la descendente anterior tiene una FFR de 0.72 con adenosina. ¿Cómo se interpreta?',
      opts: ['No significativa: continuar solo tratamiento médico', 'Significativa: está indicado revascularizarla', 'No valorable: la adenosina altera la medición', 'Indica espasmo: iniciar calcioantagonista', 'Limítrofe: repetir la FFR en 6 meses'],
      ans: 1,
      exp: 'Una FFR ≤0.80 indica que la estenosis limita el flujo de forma importante: se revasculariza (casi siempre con ICP). La FFR guía la decisión mejor que el porcentaje visual.',
      why: ['El punto de corte es 0.80; un valor de 0.72 está por debajo e indica una estenosis que limita el flujo.', '', 'La adenosina produce la hiperemia máxima que la FFR necesita; no invalida la medición, la hace posible.', 'La FFR mide la caída de presión a través de una estenosis fija; el espasmo se evalúa con acetilcolina.', 'La zona gris histórica era 0.75–0.80; un valor de 0.72 está claramente por debajo y no requiere repetirse.'] }),
    q('scc', { id: 'scc-g04', dif: 3,
      stem: 'Mujer de 61 años con angina estable que va a hacerse una prueba de esfuerzo diagnóstica. Toma metoprolol y amlodipino. ¿Qué le indicas?',
      opts: ['Suspender ambos fármacos 48 h antes de la prueba', 'Duplicar el metoprolol el día de la prueba', 'Agregar un nitrato de acción prolongada la víspera', 'Hacer la prueba sin cambios en sus fármacos', 'Suspender solo el amlodipino 24 h antes'],
      ans: 0,
      exp: 'Para una prueba diagnóstica se suspenden betabloqueadores y calcioantagonistas unas 48 h antes, si es seguro hacerlo: frenan la FC, pueden ocultar la isquemia y no dejan llegar al 85% de la FC máxima.',
      why: ['', 'Más betabloqueo frena aún más la FC, impide llegar al 85 % de la máxima y vuelve la prueba menos sensible.', 'Un nitrato prolongado también previene la isquemia durante el esfuerzo y aumenta los falsos negativos.', 'Sin suspenderlos la prueba sirve para valorar el tratamiento; con fines diagnósticos pierde sensibilidad y puede ser no diagnóstica.', 'El metoprolol es el que más limita la FC; mantenerlo deja el riesgo de una prueba no diagnóstica.'] }),

    q('sca', { id: 'sca-g01', dif: 2,
      stem: 'Hombre de 70 años con neumonía, Hb 6.8 g/dL y FC 128. Troponina de alta sensibilidad elevada con curva de ascenso, sin dolor, con infradesnivel difuso del ST. La coronariografía previa era normal. ¿Qué tipo de infarto es?',
      opts: ['Tipo 1', 'Tipo 2', 'Tipo 3', 'Tipo 4a', 'Tipo 5'],
      ans: 1,
      exp: 'Tipo 2: necrosis por desequilibrio entre aporte y demanda (anemia grave y taquicardia), sin rotura de placa. Se trata la causa; no se lleva a ICP urgente de rutina.',
      why: ['El tipo 1 requiere rotura o erosión de placa con trombo; la coronariografía previa era normal.', '', 'El tipo 3 es la muerte súbita con síntomas isquémicos antes de poder medir biomarcadores.', 'El tipo 4a es el infarto asociado a una intervención coronaria percutánea, que aquí no hubo.', 'El tipo 5 es el infarto asociado a cirugía de revascularización coronaria, que aquí no hubo.'] }),
    q('sca', { id: 'sca-g02', dif: 2,
      stem: 'IAMCEST inferior. TA 78/50, yugulares ingurgitadas y campos pulmonares limpios. Elevación del ST en V4R. ¿Qué haces primero?',
      opts: ['Nitroglicerina sublingual', 'Furosemida IV en bolo', 'Bolo de cristaloide IV', 'Morfina IV para el dolor', 'Metoprolol IV en bolo'],
      ans: 2,
      exp: 'Es un infarto del VD: el ventrículo depende de la precarga. Se dan líquidos IV mientras se reperfunde; los nitratos, diuréticos y morfina bajan la precarga y empeoran la hipotensión.',
      why: ['Los nitratos bajan la precarga y en el infarto del VD provocan hipotensión grave; están contraindicados.', 'El diurético reduce la precarga de un VD que depende de volumen y empeora la hipotensión.', '', 'La morfina venodilata y baja la presión; en el infarto del VD con hipotensión se evita.', 'Los betabloqueadores IV están contraindicados con hipotensión, choque o datos de bajo gasto.'] }),
    q('sca', { id: 'sca-g03', dif: 2,
      stem: 'IAMCEST anterior en un hospital sin hemodinamia; recibió tenecteplasa. A los 90 minutos sigue con dolor y el ST bajó solo 20%. ¿Qué sigue?',
      opts: ['Segunda dosis de tenecteplasa', 'Observar 24 h y coronariografía electiva', 'Traslado inmediato para ICP de rescate', 'Agregar un inhibidor GP IIb/IIIa y esperar', 'Cirugía de revascularización urgente'],
      ans: 2,
      exp: 'Fibrinólisis fallida (el ST no bajó ≥50% a los 60–90 min y persiste el dolor) → ICP de rescate inmediata. No se repite el fibrinolítico.',
      why: ['Repetir el fibrinolítico no mejora la reperfusión y aumenta el riesgo de sangrado; no se recomienda.', 'La coronariografía a las 2–24 h es la estrategia tras una fibrinólisis exitosa; esta fracasó.', '', 'Los inhibidores GP IIb/IIIa no sustituyen la reperfusión mecánica y suman sangrado después de la fibrinólisis.', 'La cirugía urgente se reserva para anatomía no apta para ICP o complicaciones mecánicas; no es el paso de rutina.'] }),
    q('sca', { id: 'sca-g04', dif: 1,
      stem: '¿Cuál es el primer biomarcador que se eleva tras un infarto, aunque ya no se usa por ser inespecífico?',
      opts: ['Troponina I', 'CK-MB', 'Mioglobina', 'LDH', 'BNP'],
      ans: 2,
      exp: 'La mioglobina sube en 1–3 h, pero también sube con cualquier daño muscular. Hoy se usa la troponina de alta sensibilidad, que es igual de temprana con los protocolos 0/1 h y mucho más específica.',
      why: ['La troponina convencional sube a las 3–4 h; es el marcador de elección por su especificidad, no el primero.', 'La CK-MB sube a las 4–6 h y se normaliza en 2–3 días; por eso sirve para detectar reinfarto.', '', 'La LDH es tardía: sube después de las 24 h y dura hasta dos semanas; ya no se usa.', 'El BNP refleja estiramiento ventricular e insuficiencia cardiaca, no necrosis miocárdica.'] }),

    q('aortica', { id: 'aortica-g01', dif: 2,
      stem: 'Hombre de 80 años con soplo sistólico rudo en el foco aórtico. En la espiración el S2 se escucha desdoblado y en la inspiración se oye único. ¿Qué indica?',
      opts: ['Desdoblamiento fisiológico: esclerosis aórtica senil', 'Desdoblamiento fijo: comunicación interauricular', 'Desdoblamiento paradójico: estenosis aórtica grave', 'Desdoblamiento amplio: bloqueo de rama derecha', 'Desdoblamiento amplio: estenosis pulmonar grave'],
      ans: 2,
      exp: 'El cierre aórtico se retrasa tanto que queda después del pulmonar: se desdobla en espiración y se junta en inspiración. Pasa en la estenosis aórtica grave y en el bloqueo de rama izquierda.',
      why: ['En la esclerosis aórtica el S2 es normal y se desdobla en inspiración; aquí lo hace en espiración.', 'El desdoblamiento fijo de la CIA no cambia con la respiración; aquí sí cambia, pero de forma invertida.', '', 'El bloqueo de rama derecha retrasa el P2: se desdobla en ambas fases y más en inspiración.', 'La estenosis pulmonar retrasa el P2 y amplía el desdoblamiento en inspiración; aquí se desdobla en espiración.'] }),
    q('aortica', { id: 'aortica-g02', dif: 1,
      stem: 'Un soplo sistólico fuerte en el foco aórtico se acompaña de frémito palpable, pero no se oye si el estetoscopio no toca el tórax. ¿De qué grado es?',
      opts: ['Grado 2', 'Grado 3', 'Grado 4', 'Grado 6', 'Grado 1'],
      ans: 2,
      exp: 'Desde el grado 4 hay frémito. El 5 se oye con el borde del estetoscopio y el 6 sin tocar el tórax.',
      why: ['El grado 2 es suave pero se oye de inmediato al auscultar, y no se acompaña de frémito.', 'El grado 3 es moderadamente fuerte, todavía sin frémito; la aparición del frémito marca el grado 4.', '', 'El grado 6 se escucha incluso con el estetoscopio separado del tórax; este soplo no se oye así.', 'El grado 1 es muy tenue, se oye solo con atención cuidadosa y no se acompaña de frémito.'] }),
    q('aortica', { id: 'aortica-g03', dif: 2,
      stem: 'Hombre de 55 años con prótesis aórtica mecánica, en ritmo sinusal, FEVI normal y sin embolias previas. ¿Qué anticoagulación le corresponde?',
      opts: ['Apixabán 5 mg cada 12 h de por vida', 'Warfarina de por vida con INR meta 2.5', 'Warfarina de por vida con INR meta 3', 'Aspirina 81 mg más clopidogrel de por vida', 'Warfarina con INR meta 2.5 por 3 meses'],
      ans: 1,
      exp: 'Prótesis mecánica aórtica sin factores de riesgo: warfarina de por vida con INR 2.5 (2–3). Con FA, embolia previa, FEVI baja o prótesis mitral, el INR meta es 3. Los ACOD están contraindicados en prótesis mecánicas.',
      why: ['Los ACOD están contraindicados en prótesis mecánicas: con dabigatrán hubo más trombosis y sangrado que con warfarina.', '', 'El INR meta de 3 es para prótesis mitral o aórtica con FA, embolia previa, FEVI baja o hipercoagulabilidad.', 'La antiagregación sin anticoagulante no previene la trombosis de una prótesis mecánica; necesita warfarina.', 'La anticoagulación por 3–6 meses se considera en una bioprótesis; la prótesis mecánica requiere warfarina de por vida.'] }),
    q('aortica', { id: 'aortica-g04', dif: 2,
      stem: 'Hombre de 50 años con insuficiencia aórtica. Al tomar la presión, la sistólica poplítea es 75 mmHg más alta que la braquial. ¿Cómo se llama este signo?',
      opts: ['Signo de Quincke', 'Signo de Hill', 'Signo de de Musset', 'Soplo de Austin Flint', 'Pulso de Corrigan'],
      ans: 1,
      exp: 'Signo de Hill: la PAS poplítea supera a la braquial por más de 60 mmHg; sugiere insuficiencia aórtica grave.',
      why: ['El signo de Quincke es el pulso capilar visible en el lecho ungueal al presionar la uña.', '', 'El signo de de Musset es el cabeceo rítmico de la cabeza con cada latido cardiaco.', 'El Austin Flint es un retumbo mesodiastólico apical por el chorro regurgitante sobre la valva mitral anterior.', 'El pulso de Corrigan es el pulso en martillo de agua: amplio, de ascenso y caída rápidos.'] }),

    q('mitral', { id: 'mitral-g01', dif: 1,
      stem: 'Mujer de 40 años con estenosis mitral reumática y aurícula izquierda muy dilatada que nota la voz ronca desde hace meses. ¿Cómo se llama?',
      opts: ['Síndrome de Ortner', 'Síndrome de Lutembacher', 'Síndrome de Eisenmenger', 'Síndrome de Horner', 'Síndrome de Tietze'],
      ans: 0,
      exp: 'Síndrome de Ortner (cardiovocal): la AI grande o la arteria pulmonar dilatada comprimen el nervio laríngeo recurrente izquierdo.',
      why: ['', 'El síndrome de Lutembacher es la estenosis mitral asociada a comunicación interauricular, sin afectar la voz.', 'El Eisenmenger es la inversión del cortocircuito por hipertensión pulmonar grave, con cianosis.', 'El Horner es ptosis, miosis y anhidrosis por lesión de la vía simpática, no ronquera.', 'El síndrome de Tietze es la inflamación dolorosa de los cartílagos costales, sin relación con la voz.'] }),
    q('mitral', { id: 'mitral-g02', dif: 2,
      stem: 'Mujer de 34 años con estenosis mitral grave sintomática; el eco transesofágico muestra un trombo en la orejuela izquierda. ¿Qué tratamiento definitivo procede?',
      opts: ['Valvuloplastia percutánea con balón', 'Cirugía de la válvula mitral', 'Betabloqueador y diurético sin intervención', 'Rivaroxabán y valvuloplastia en una semana', 'Clip mitral percutáneo'],
      ans: 1,
      exp: 'El trombo en la AI contraindica la valvuloplastia con balón (riesgo de embolia): va a cirugía, con anticoagulación con warfarina mientras tanto. Si no urge, las guías también aceptan anticoagular 1 a 3 meses y repetir el eco transesofágico: solo si el trombo desapareció se puede hacer la valvuloplastia.',
      why: ['El trombo en la aurícula izquierda contraindica la valvuloplastia con balón por el riesgo de embolia.', '', 'Controla la frecuencia y los síntomas, pero no resuelve una estenosis grave sintomática ni el trombo.', 'En la estenosis mitral reumática se anticoagula con warfarina, no con ACOD, y una semana no basta.', 'El clip mitral percutáneo es una reparación borde a borde para insuficiencia mitral, no para estenosis.'] }),
    q('mitral', { id: 'mitral-g03', dif: 2,
      stem: 'Mujer de 25 años con clic mesosistólico y soplo telesistólico en el ápex. ¿Qué pasa cuando se pone de pie?',
      opts: ['El clic se atrasa y el soplo se acorta', 'El clic se adelanta y el soplo se alarga', 'El clic se adelanta y el soplo se acorta', 'El clic se atrasa y el soplo se alarga', 'El clic y el soplo no cambian con la postura'],
      ans: 1,
      exp: 'Al ponerse de pie (o con Valsalva) baja el volumen del VI y la válvula prolapsa antes: el clic se acerca al S1 y el soplo dura más. En cuclillas pasa lo contrario.',
      why: ['Eso ocurre en cuclillas: aumenta el volumen del VI y la válvula prolapsa más tarde.', '', 'Si el clic se adelanta, el prolapso empieza antes en la sístole y el soplo dura más, no menos.', 'Si el clic se atrasa, el prolapso empieza más tarde y el soplo se acorta, no se alarga.', 'El prolapso depende del volumen del VI; al ponerse de pie baja la precarga y ambos cambian.'] }),

    q('tep', { id: 'tep-g01', dif: 2,
      stem: 'Mujer de 55 años con disnea súbita tras una cirugía de cadera. El eco muestra el VD dilatado con acinesia de la pared libre y ápex que se contrae bien. ¿Cómo se llama este hallazgo?',
      opts: ['Signo de Westermark', 'Signo de McConnell', 'Joroba de Hampton', 'Signo de Kussmaul', 'Patrón S1Q3T3'],
      ans: 1,
      exp: 'Signo de McConnell: acinesia de la pared libre del VD con el ápex respetado; es muy específico de TEP agudo.',
      why: ['El signo de Westermark es la oligohemia focal en la radiografía de tórax, no un hallazgo del eco.', '', 'La joroba de Hampton es una opacidad pleural en cuña en la radiografía por infarto pulmonar.', 'El signo de Kussmaul es la yugular que sube en inspiración, típica de la pericarditis constrictiva.', 'El S1Q3T3 es un patrón del ECG por sobrecarga del VD, no un hallazgo ecocardiográfico.'] }),
    q('tep', { id: 'tep-g02', dif: 2,
      stem: 'Hombre con TEP masivo (TA 72/40) que tuvo un EVC hemorrágico hace 4 meses. ¿Qué tratamiento de reperfusión eliges?',
      opts: ['Alteplasa sistémica a dosis reducida de 50 mg', 'Embolectomía quirúrgica o por catéter', 'Heparina no fraccionada sola', 'Filtro de vena cava inferior como único tratamiento', 'Rivaroxabán 15 mg cada 12 h por vía oral'],
      ans: 1,
      exp: 'Necesita reperfusión, pero el EVC hemorrágico previo (a cualquier tiempo) es una contraindicación absoluta de la trombólisis sistémica. La alternativa es la embolectomía quirúrgica o el tratamiento dirigido por catéter (trombectomía o trombólisis local).',
      why: ['Un EVC hemorrágico previo contraindica de forma absoluta la trombólisis sistémica, aun a dosis reducida.', '', 'La anticoagulación sola no basta en un TEP de alto riesgo con choque; necesita reperfusión.', 'El filtro no disuelve ni retira el trombo; solo se considera cuando no es posible anticoagular.', 'Los anticoagulantes orales no se usan en el paciente inestable; se inicia heparina no fraccionada y reperfusión.'] }),
    q('tep', { id: 'tep-g03', dif: 1,
      stem: '¿Qué gasometría esperas en un TEP agudo sin choque?',
      opts: ['Hipercapnia con acidosis respiratoria', 'Hipoxemia con alcalosis respiratoria', 'Normoxemia con equilibrio ácido-base normal', 'Acidosis metabólica con anión gap alto', 'Alcalosis metabólica hipoclorémica'],
      ans: 1,
      exp: 'La alteración V/Q da hipoxemia con gradiente A-a aumentado, y la taquipnea baja el CO₂: alcalosis respiratoria. Una gasometría normal no descarta TEP.',
      why: ['La hipercapnia con acidosis aparece solo en el paciente agotado, con choque o en paro; la taquipnea baja el CO₂.', '', 'Puede verse en jóvenes sin enfermedad pulmonar, pero no es lo típico y una gasometría normal no descarta TEP.', 'La acidosis láctica con anión gap alto aparece cuando hay choque e hipoperfusión; este paciente no lo tiene.', 'La alcalosis metabólica se debe a vómito o diuréticos; no la produce la alteración V/Q del TEP.'] }),

    q('hp', { id: 'hp-g01', dif: 2,
      stem: 'Mujer de 32 años con HAP idiopática. En el cateterismo derecho, con óxido nítrico inhalado, la PAPm baja de 52 a 36 mmHg y el gasto cardiaco aumenta. ¿Qué tratamiento oral inicias?',
      opts: ['Bosentán 125 mg cada 12 h', 'Nifedipino a dosis altas', 'Sildenafil 20 mg cada 8 h', 'Verapamilo a dosis altas', 'Furosemida 40 mg al día'],
      ans: 1,
      exp: 'Prueba de vasorreactividad positiva (la PAPm baja ≥10 mmHg hasta ≤40 con gasto igual o mayor): se trata con calcioantagonista a dosis altas (nifedipino, diltiazem o amlodipino; no verapamilo). Solo ocurre en ≈10% de los pacientes y hay que confirmar la respuesta en 3–6 meses.',
      why: ['Los antagonistas de endotelina se usan cuando la prueba de vasorreactividad es negativa, que no es el caso.', '', 'Los inhibidores de PDE-5 son para los no respondedores; ella respondió a la prueba aguda.', 'Es un calcioantagonista, pero su efecto inotrópico negativo hace que se evite en la hipertensión pulmonar.', 'El diurético solo trata la sobrecarga de volumen del VD; no actúa sobre la vasculopatía pulmonar.'] }),
    q('hp', { id: 'hp-g02', dif: 1,
      stem: 'Hombre con HAP tratado con sildenafil que llega a urgencias con dolor torácico. ¿Qué fármaco está contraindicado?',
      opts: ['Aspirina 300 mg masticada', 'Nitroglicerina sublingual', 'Morfina 2–4 mg IV', 'Oxígeno suplementario por puntas nasales', 'Heparina no fraccionada IV'],
      ans: 1,
      exp: 'El sildenafil inhibe la PDE-5 y los nitratos aumentan el GMPc: juntos causan hipotensión grave y potencialmente mortal. Los nitratos se evitan en las 24 h siguientes al sildenafil (48 h con tadalafil).',
      why: ['La aspirina no interactúa con el sildenafil y está indicada si se sospecha un síndrome coronario agudo.', '', 'La morfina puede usarse con precaución para el dolor; no tiene la interacción grave de los nitratos.', 'El oxígeno está indicado si hay hipoxemia y además es vasodilatador pulmonar en la HAP.', 'La heparina no interactúa con los inhibidores de PDE-5 y puede usarse si hay síndrome coronario agudo.'] }),
    q('hp', { id: 'hp-g03', dif: 2,
      stem: 'Mujer con HAP que inicia bosentán. ¿Qué vigilancia requiere?',
      opts: ['Creatinina y potasio cada semana', 'PFH cada mes y anticoncepción eficaz', 'Ecocardiograma y BNP cada semana', 'Glucosa y perfil de lípidos cada mes', 'Biometría hemática y plaquetas a diario'],
      ans: 1,
      exp: 'El bosentán es hepatotóxico (PFH cada mes) y teratógeno (anticoncepción eficaz y prueba de embarazo). Además interactúa con anticonceptivos hormonales, que pierden eficacia.',
      why: ['El bosentán no es nefrotóxico ni retiene potasio; la vigilancia semanal de creatinina no se requiere.', '', 'El seguimiento con eco y BNP se hace cada 3–6 meses para evaluar la respuesta, no cada semana.', 'El bosentán no altera de forma relevante la glucosa ni los lípidos; su toxicidad principal es hepática.', 'Puede bajar la hemoglobina, por lo que se mide periódicamente, pero no requiere control diario.'] })
  ]
};
