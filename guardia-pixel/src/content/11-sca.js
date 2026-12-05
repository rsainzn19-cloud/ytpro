// Tema 2 · Síndromes coronarios agudos (Cardiología, semana 2)
const T = { topic: 'sca', subj: 'cardio' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    sca: {
      hook: 'Aquí se decide en minutos: leer el ECG, saber cuándo reperfundir y no caer en las trampas del IAM de VD y de la fibrinólisis en SCASEST.',
      nn: [['ischemic-heart-disease', 'Coronary Artery Disease'], ['case-study-18-presenting-with-myocardial-infarction', 'Case Study #18: Myocardial Infarction']],
      yt: 'acute coronary syndrome STEMI NSTEMI',
      anim: 'sca',
      video: [
        { ch: 'De la placa al infarto', sc: [
          { v: { k: 'title', t: 'Síndromes coronarios agudos', s: 'Tema 2 · Cardiología' },
            say: 'Bienvenido a la guardia. En este video vas a aprender a reconocer un síndrome coronario agudo, a leer el electrocardiograma en los primeros diez minutos y a decidir quién necesita reperfusión inmediata.' },
          { v: { k: 'case', t: 'Llega a urgencias', p: { name: 'Ernesto', age: 61, sex: 'H', skin: '#D9A07A', hair: '#8C8C96', gown: '#7FC8A9' }, text: 'Dolor opresivo retroesternal de 40 min, irradiado al brazo izquierdo, con diaforesis. Diabético y fumador.', vit: { FC: '98', PA: '118/72', SpO2: '96%' } },
            say: 'Imagina a Ernesto, de sesenta y un años, diabético y fumador. Llega con dolor opresivo en el pecho desde hace cuarenta minutos, que se le va al brazo izquierdo, y está sudoroso. Antes de cualquier otra cosa necesitas un electrocardiograma de doce derivaciones en diez minutos o menos. Pero primero, entendamos qué está pasando dentro de su arteria.' },
          { v: { k: 'anim', id: 'sca', step: 2 },
            say: 'Todo empieza con la aterosclerosis. El colesterol LDL entra a la pared de la arteria, se oxida y los macrófagos lo fagocitan. Con los años se forma una placa: un núcleo de grasa cubierto por una capa fibrosa. Mientras esa capa sea gruesa, la placa es estable y solo da angina con el esfuerzo.' },
          { v: { k: 'anim', id: 'sca', step: 3 },
            say: 'El problema llega cuando la capa fibrosa es delgada y se rompe. Las plaquetas se pegan al material expuesto y forman un trombo blanco que tapa la arteria de forma parcial. Eso es un síndrome coronario agudo sin elevación del ST, y en el electrocardiograma puedes ver infradesnivel.' },
          { v: { k: 'anim', id: 'sca', step: 4 },
            say: 'Si la fibrina atrapa eritrocitos, el trombo se vuelve rojo y cierra la arteria por completo. El miocardio que depende de ella empieza a morir. Eso se ve como elevación del ST. Recuerda la frase: tiempo es miocardio.' },
          { v: { k: 'list', t: 'El espectro', items: ['Angina inestable: isquemia con troponina normal', 'IAMSEST: troponina elevada, sin elevación del ST', 'IAMCEST: elevación persistente del ST'] },
            say: 'Así que el síndrome coronario agudo es un espectro. En la angina inestable hay isquemia en reposo, pero la troponina es normal. En el infarto sin elevación del ST, la troponina sube. Y en el infarto con elevación del ST hay elevación persistente del segmento, casi siempre por una arteria ocluida.' },
          { v: { k: 'predict', q: 'A los 40 min, Ernesto tiene el ST elevado y su primera troponina sale normal. ¿Qué tiene?', opts: ['Angina inestable', 'Infarto con ST elevado', 'Dolor no cardiaco'], a: 1,
              then: { k: 'mech', t: 'ST en minutos, troponina en horas',
                nodes: [{ id: 'occ', l: 'Arteria tapada', ic: 'clot', st: 'bad', at: [0, 0] }, { id: 'st', l: 'ST elevado', ic: 'heart', st: 'up', at: [1, 0] },
                  { id: 'nec', l: 'Necrosis', ic: 'cell', st: 'bad', at: [0, 1] }, { id: 'trop', l: 'Troponina', ic: 'enzyme', st: 'up', at: [1, 1] }],
                links: [['occ', 'st'], ['occ', 'nec'], ['nec', 'trop']],
                beats: ['occ', 'st', ['nec', 'trop']],
                block: { at: 'occ', by: 'ICP primaria', ic: 'catheter' },
                at: [0, 2, 3, 4] } },
            say: 'Predice. A los cuarenta minutos, Ernesto tiene elevación del ST, pero su primera troponina sale normal. ¿Qué tiene?',
            exp: 'Un infarto con elevación del ST: la troponina normal no lo descarta. El trombo rojo cerró la arteria. En minutos, el músculo sin oxígeno eleva el ST. Las células mueren poco a poco y la troponina tarda horas en subir. Por eso decide el electrocardiograma: abrir la arteria rápido salva músculo.' }
        ] },
        { ch: 'Los primeros 10 minutos', sc: [
          { v: { k: 'flow', t: 'Primer contacto', steps: ['ECG de 12 derivaciones en ≤10 min', 'Monitor y acceso venoso', 'Troponina de alta sensibilidad 0 h y 1 h', 'Aspirina 150–300 mg masticada', '¿Elevación del ST? → reperfundir ya'] },
            say: 'El orden importa. Electrocardiograma en diez minutos o menos. Monitor y acceso venoso. Troponina de alta sensibilidad a la hora cero y a la hora uno. Aspirina masticada, de ciento cincuenta a trescientos miligramos, a todos, salvo alergia verdadera. Y con el electrocardiograma decides el camino: si hay elevación del ST, se reperfunde ya, sin esperar la troponina.' },
          { v: { k: 'mnemo', t: 'MONA se jubiló: solo la A es para todos', d: 'Morfina solo si el dolor es intenso · Oxígeno solo si SatO₂ <90% · Nitratos sin hipotensión, sin IAM de VD y sin sildenafil · Aspirina a todos.' },
            say: 'Quizá aprendiste MONA: morfina, oxígeno, nitratos y aspirina. Hoy solo la aspirina es para todos. El oxígeno, solo si la saturación es menor de noventa por ciento. La morfina, solo para dolor intenso que no cede, porque retrasa la absorción de los antiagregantes orales. Y los nitratos nunca con hipotensión, con infarto del ventrículo derecho o si tomó sildenafil en las últimas veinticuatro horas.' },
          { v: { k: 'quiz', q: 'Ernesto satura 96% al aire ambiente. ¿Le pones oxígeno?', opts: ['Sí: todo infarto lleva O₂', 'No: solo si SatO₂ <90%'], a: 1 },
            say: 'Pausa. Ernesto satura noventa y seis por ciento al aire ambiente. ¿Le pones oxígeno?',
            exp: 'No. El oxígeno solo se indica si la saturación es menor de noventa por ciento. Darlo a quien no tiene hipoxemia no ayuda y puede aumentar el daño.' }
        ] },
        { ch: 'Leer el electrocardiograma', sc: [
          { v: { k: 'big', h: 'Elevación del ST', t: '≥1 mm', s: 'En 2 derivaciones contiguas. En V2–V3: ≥2 mm en hombres ≥40 años, ≥2.5 mm en <40 y ≥1.5 mm en mujeres.' },
            say: 'Para hablar de elevación del ST necesitas un milímetro o más en dos derivaciones contiguas. En V2 y V3 el umbral es mayor: dos milímetros en hombres de cuarenta años o más, dos punto cinco en hombres más jóvenes y uno punto cinco en mujeres.' },
          { v: { k: 'organ', t: 'Cada cara tiene su arteria', ids: ['left-coronary', 'right-coronary', 'left-coronary'], ls: ['Cor. izq. → DA: V1–V4', 'Cor. derecha: DII, DIII, aVF', 'Cor. izq. → Cx: DI, aVL, V5, V6'], at: [0, 1, 2, 3] },
            say: 'Luego localiza. De V1 a V4 es la cara anterior: la descendente anterior. DII, DIII y aVF es la cara inferior: casi siempre la coronaria derecha. DI, aVL, V5 y V6 es la cara lateral: la circunfleja. Y si ves infradesnivel de V1 a V3 con ondas R altas, piensa en un infarto posterior y toma V7 a V9.' },
          { v: { k: 'predict', q: 'Ernesto: ST elevado en DII, DIII, aVF y V4R. ¿Qué le hace la nitroglicerina?', opts: ['Le quita el dolor y ya', 'Le desploma la presión', 'Le mejora el gasto'], a: 1,
              then: { k: 'mech', t: 'Infarto del VD: vive de la precarga',
                nodes: [{ id: 'rca', l: 'Cor. derecha', ic: 'vessel', st: 'bad', at: [0, 0] }, { id: 'vd', l: 'VD infartado', ic: 'heart', st: 'down', at: [1, 0] },
                  { id: 'vi', l: 'VI poco lleno', ic: 'heart', st: 'down', at: [2, 0] }, { id: 'nit', l: 'Nitroglicerina', ic: 'pill', at: [0, 1] },
                  { id: 'prec', l: 'Retorno venoso', ic: 'fluid', at: [1, 1] }, { id: 'pa', l: 'Hipotensión', ic: 'gauge', st: 'bad', at: [2, 1] }],
                links: [['rca', 'vd'], ['prec', 'vd'], ['nit', 'prec', 'brake'], ['vd', 'vi'], ['vi', 'pa']],
                beats: ['rca', ['vd', 'prec'], 'nit', ['vi', 'pa']],
                at: [0, 2, 3, 4] } },
            say: 'Predice. Ernesto tiene elevación del ST en DII, DIII, aVF y V4R, que mira al ventrículo derecho. ¿Qué le hace la nitroglicerina?',
            exp: 'Le desploma la presión. La coronaria derecha tapada dejó sin oxígeno al ventrículo derecho. Ese ventrículo casi no se contrae, y la sangre cruza al pulmón empujada por el retorno venoso. La nitroglicerina dilata las venas y la sangre se estanca en ellas. Llega poca sangre al ventrículo izquierdo y cae la presión.' },
          { v: { k: 'tip', kind: 'trap', t: 'IAM inferior + hipotensión + ingurgitación yugular + pulmones limpios = IAM de VD. Toma V4R. Nada de nitratos ni furosemida: necesita volumen.' },
            say: 'Ojo con esta trampa. Infarto inferior con hipotensión, ingurgitación yugular y pulmones limpios: es un infarto del ventrículo derecho. Toma V4R. Aquí los nitratos y la furosemida están contraindicados, porque ese ventrículo depende de la precarga. Lo que necesita es volumen.' },
          { v: { k: 'list', t: 'También se tratan como IAMCEST', items: ['Bloqueo de rama con síntomas isquémicos', 'Ritmo de marcapasos con isquemia', 'IAM posterior aislado', 'De Winter: ST ascendente con T altas'] },
            say: 'Hay equivalentes que se tratan igual que un infarto con elevación del ST: bloqueo de rama con síntomas isquémicos persistentes, ritmo de marcapasos con isquemia, infarto posterior aislado y el patrón de De Winter. Y no olvides Wellens: ondas T profundas en V2 y V3 en un paciente sin dolor indican una estenosis crítica de la descendente anterior. A ese paciente no le hagas prueba de esfuerzo.' }
        ] },
        { ch: 'IAMCEST: reperfundir ya', sc: [
          { v: { k: 'flow', t: 'IAMCEST de menos de 12 h', steps: ['¿ICP primaria en ≤120 min?', 'Sí → ICP primaria', 'No → fibrinólisis en ≤10 min', 'Luego: traslado a hemodinamia', 'Si falla → ICP de rescate'] },
            say: 'Si los síntomas tienen menos de doce horas, hay que reperfundir. La pregunta clave es: ¿puedo hacer angioplastia primaria en ciento veinte minutos o menos desde el diagnóstico? Si la respuesta es sí, angioplastia. Si no, fibrinólisis en los primeros diez minutos, de preferencia con tenecteplasa, y traslado a un centro con hemodinamia. Si la fibrinólisis falla, angioplastia de rescate inmediata.' },
          { v: { k: 'range', t: 'Fibrinólisis: cuánto bajó el ST a los 60–90 min', unit: '% de baja', min: 0, max: 100,
              bands: [[50, 'Falló: ICP rescate', 'bad', 1], [100, 'Reperfundió', 'ok']],
              stops: [30, 70], at: [0, 2] },
            say: '¿Cómo sabes si funcionó la fibrinólisis? Si a los sesenta a noventa minutos el ST bajó menos de la mitad, o sigue el dolor, falló: angioplastia de rescate. Si bajó la mitad o más y cede el dolor, la arteria se abrió. Puede aparecer un ritmo idioventricular acelerado: es una arritmia de reperfusión y no se trata.' },
          { v: { k: 'list', t: 'Fibrinólisis: contraindicaciones absolutas', items: ['Hemorragia intracraneal previa', 'EVC isquémico en los últimos 6 meses', 'Neoplasia o malformación del SNC', 'Trauma, cirugía o TCE en el último mes', 'Sangrado digestivo en el último mes', 'Disección aórtica o trastorno hemorrágico'] },
            say: 'Antes de fibrinolizar, revisa las contraindicaciones absolutas. Cualquier hemorragia intracraneal previa. Evento vascular cerebral isquémico en los últimos seis meses. Tumor o malformación del sistema nervioso central. Trauma mayor, cirugía o traumatismo craneal en el último mes. Sangrado digestivo en el último mes. Y disección aórtica o un trastorno hemorrágico conocido.' },
          { v: { k: 'anim', id: 'sca', step: 5 },
            say: 'Con el stent, la arteria se abre y regresa el flujo. La aspirina y un inhibidor P2Y12 evitan que las plaquetas vuelvan a agregarse. El tamaño de la cicatriz depende de cuánto tardaste en abrirla.' },
          { v: { k: 'quiz', q: 'IAMCEST anterior de 2 h. La hemodinamia más cercana está a 3 h. ¿Qué haces?', opts: ['Trasladar a ICP primaria', 'Fibrinolizar y trasladar', 'Anticoagular y observar'], a: 1 },
            say: 'Pausa. Infarto anterior con elevación del ST, de dos horas de evolución. La hemodinamia más cercana está a tres horas. ¿Qué haces?',
            exp: 'Fibrinólisis en los primeros diez minutos y después traslado. Como la angioplastia no llega en ciento veinte minutos, esperar significa perder miocardio.' }
        ] },
        { ch: 'SCASEST: cuándo cateterizar', sc: [
          { v: { k: 'vs', cmp: 'stemi-nste', rows: [2, 4, 5] },
            say: 'En el síndrome coronario sin elevación del ST el objetivo cambia: ya no es reperfundir en minutos, sino estratificar el riesgo y decidir cuándo hacer el cateterismo. Y algo que siempre preguntan: aquí nunca se da fibrinólisis, porque no beneficia y aumenta el sangrado.' },
          { v: { k: 'flow', t: 'SCASEST: tiempo al cateterismo', steps: ['Muy alto riesgo → inmediato (<2 h)', 'Alto riesgo → temprano (<24 h)', 'Bajo riesgo → selectivo'] },
            say: 'Muy alto riesgo, es decir, inestabilidad hemodinámica, dolor refractario, arritmias graves, insuficiencia cardiaca aguda o complicaciones mecánicas: cateterismo inmediato, en menos de dos horas. Alto riesgo, como un infarto sin elevación del ST confirmado, cambios dinámicos del ST o un puntaje GRACE mayor de ciento cuarenta: en menos de veinticuatro horas. El resto: estrategia selectiva, con prueba de isquemia o angiotomografía antes de decidir.' },
          { v: { k: 'quiz', q: 'IAMSEST con troponina elevada, sin dolor y estable. ¿Qué indicas?', opts: ['Fibrinólisis inmediata', 'Cateterismo antes de 24 h', 'Prueba de esfuerzo y alta'], a: 1 },
            say: 'Pausa. Infarto sin elevación del ST, con troponina elevada, ya sin dolor y hemodinámicamente estable. ¿Qué indicas?',
            exp: 'Cateterismo temprano, en menos de veinticuatro horas, porque el infarto confirmado lo pone en alto riesgo. La fibrinólisis nunca se usa sin elevación del ST.' }
        ] },
        { ch: 'Tratamiento y complicaciones', sc: [
          { v: { k: 'mech', t: 'Doble antiagregación: dos caminos, dos frenos',
              nodes: [{ id: 'pla', l: 'Placa rota', ic: 'plaque', st: 'bad', at: [0, 0] }, { id: 'plt', l: 'Plaqueta', ic: 'platelet', st: 'up', at: [1, 0] },
                { id: 'txa', l: 'Tromboxano', ic: 'hormone', st: 'up', at: [1, 1] }, { id: 'adp', l: 'ADP → P2Y12', ic: 'receptor', st: 'up', at: [2, 0] },
                { id: 'tro', l: 'Trombo blanco', ic: 'clot', st: 'bad', at: [2, 1] }, { id: 'asa', l: 'Aspirina', ic: 'pill', at: [0, 1] }],
              links: [['pla', 'plt'], ['plt', 'txa'], ['plt', 'adp'], ['txa', 'tro'], ['adp', 'tro'], ['asa', 'txa', 'brake']],
              beats: [['pla', 'plt'], 'txa', 'adp', 'tro', 'asa'],
              block: { at: 'adp', by: 'Ticagrelor o prasugrel', ic: 'pill' },
              at: [0, 1, 2, 3, 4, 5] },
            say: 'Cuando la placa se rompe, las plaquetas se pegan y se activan por dos caminos. Primero, fabrican tromboxano con la ciclooxigenasa uno, que llama a más plaquetas. Segundo, sueltan adenosín difosfato, que activa a sus vecinas a través del receptor P2Y12. Se apilan y forman el trombo blanco. La aspirina apaga la ciclooxigenasa uno por toda la vida de la plaqueta. Ticagrelor o prasugrel, los preferidos, tapan el receptor P2Y12: juntos son la doble antiagregación, por doce meses. El prasugrel está contraindicado si ya tuvo un evento vascular cerebral. Y el clopidogrel se usa si recibió fibrinólisis o si necesita anticoagulante oral.' },
          { v: { k: 'list', t: 'Al alta', items: ['Estatina de alta intensidad: LDL <55 mg/dL y ↓ ≥50%', 'Betabloqueador, sobre todo con FEVI ≤40%', 'IECA o ARA-II', 'Rehabilitación cardiaca y dejar de fumar'] },
            say: 'Al alta: estatina de alta intensidad, con meta de LDL menor de cincuenta y cinco y una reducción de al menos la mitad. Betabloqueador, sobre todo si la fracción de expulsión es de cuarenta por ciento o menos. IECA o ARA dos. Y rehabilitación cardiaca, con dejar de fumar como parte del tratamiento.' },
          { v: { k: 'mech', t: 'El calendario de las complicaciones',
              nodes: [{ id: 'nec', l: 'Necrosis', ic: 'cell', st: 'bad', at: [0, 0] }, { id: 'fv', l: 'FV: horas', ic: 'heart', st: 'bad', at: [0, 1] },
                { id: 'bla', l: 'Pared blanda', ic: 'immune', st: 'down', at: [1, 1] }, { id: 'pap', l: 'Papilar d2–7', ic: 'muscle', st: 'bad', at: [2, 0] },
                { id: 'sep', l: 'Septum d3–5', ic: 'heart', st: 'bad', at: [2, 1] }, { id: 'lib', l: 'P. libre d3–14', ic: 'fluid', st: 'bad', at: [2, 2] },
                { id: 'cic', l: 'Aneurisma', ic: 'muscle', at: [1, 2] }],
              links: [['nec', 'fv'], ['nec', 'bla'], ['bla', 'pap'], ['bla', 'sep'], ['bla', 'lib'], ['bla', 'cic']],
              beats: ['nec', 'fv', 'bla', 'pap', 'sep', 'lib', 'cic'] },
            say: 'Las complicaciones siguen el calendario de la cicatrización. En las primeras horas, el músculo isquémico es eléctricamente inestable: fibrilación ventricular, la principal causa de muerte antes del hospital. En los días siguientes, neutrófilos y macrófagos limpian la necrosis y la pared queda blanda. Del segundo al séptimo día se puede romper el músculo papilar: insuficiencia mitral aguda. Del tercero al quinto, el septum: comunicación interventricular. Hasta el día catorce, la pared libre: taponamiento. Semanas después queda una cicatriz delgada que, si se abomba, es un aneurisma ventricular. El síndrome de Dressler, una pericarditis autoinmune, también llega semanas después.' },
          { v: { k: 'tip', kind: 'pearl', t: 'En IAMCEST nunca esperes la troponina para activar la hemodinamia. En SCASEST, la fibrinólisis siempre es la respuesta incorrecta.' },
            say: 'La perla para el examen: en el infarto con elevación del ST nunca esperes la troponina para activar la hemodinamia. Y en el síndrome sin elevación del ST, la fibrinólisis siempre es la respuesta incorrecta. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      compare: ['stemi-nste'],
      sections: [
        { h: 'El espectro', html: `
<ul>
<li><b>Angina inestable</b>: isquemia en reposo, de reciente inicio o en aumento, con troponina normal. Con la troponina de alta sensibilidad es cada vez menos frecuente.</li>
<li><b>IAMSEST</b>: troponina elevada sin elevación persistente del ST.</li>
<li><b>IAMCEST</b>: elevación persistente del ST o un equivalente. Casi siempre es una arteria ocluida.</li>
</ul>
<p><b>Infarto (4ª definición universal)</b>: ascenso o descenso de troponina con al menos un valor mayor al percentil 99, más evidencia de isquemia: síntomas, cambios nuevos en el ECG, ondas Q nuevas, imagen con pérdida de miocardio viable o trombo en la angiografía.</p>
<p><b>Tipos</b>: 1 = ruptura de placa con trombo · 2 = desequilibrio entre aporte y demanda (anemia, taquiarritmia, hipotensión, hipoxemia) · 3 = muerte súbita antes de tener troponina · 4 = asociado a ICP · 5 = asociado a cirugía de revascularización.</p>` },
        { h: 'Los primeros 10 minutos', html: `
<ul>
<li><b>ECG de 12 derivaciones en ≤10 min</b> desde el primer contacto. Si no es diagnóstico y sigue el dolor, repítelo cada 15–30 min.</li>
<li>Monitor, acceso venoso y troponina de alta sensibilidad a las 0 h y 1 h (o 0 h y 2 h).</li>
<li><b>Aspirina</b> 150–300 mg VO masticada, sin capa entérica, salvo alergia verdadera.</li>
<li><b>Oxígeno solo si SatO₂ &lt;90%</b>.</li>
<li><b>Nitroglicerina</b> sublingual para el dolor, excepto si la PAS es &lt;90, hay IAM de VD o tomó sildenafil en las últimas 24 h (tadalafil, 48 h).</li>
<li><b>Morfina</b> solo para dolor intenso que no cede: retrasa la absorción de los P2Y12 orales.</li>
</ul>` },
        { h: 'Leer el ECG', html: `
<p><b>IAMCEST</b>: elevación nueva del ST en el punto J en ≥2 derivaciones contiguas.</p>
<ul>
<li>V2–V3: ≥2 mm en hombres ≥40 años · ≥2.5 mm en hombres &lt;40 · ≥1.5 mm en mujeres.</li>
<li>Resto de derivaciones: ≥1 mm.</li>
</ul>
<div class="tablewrap"><table class="mini">
<tr><th>Derivaciones</th><th>Cara</th><th>Arteria</th></tr>
<tr><td>V1–V4</td><td>Anterior y septal</td><td>Descendente anterior</td></tr>
<tr><td>DII, DIII, aVF</td><td>Inferior</td><td>Coronaria derecha (≈80–90%) o circunfleja</td></tr>
<tr><td>DI, aVL, V5–V6</td><td>Lateral</td><td>Circunfleja o diagonal</td></tr>
<tr><td>Infradesnivel V1–V3 con R alta</td><td>Posterior</td><td>Circunfleja o CD: toma V7–V9</td></tr>
<tr><td>V3R–V4R</td><td>Ventrículo derecho</td><td>CD proximal</td></tr>
</table></div>
<p>En V7–V9 y en V3R–V4R el umbral es ≥0.5 mm (≥1 mm en hombres jóvenes).</p>
<p><b>Se tratan como IAMCEST</b>: bloqueo de rama (izquierda o derecha) o ritmo de marcapasos con síntomas isquémicos persistentes; IAM posterior aislado. Infradesnivel del ST en ≥6 derivaciones con elevación en aVR o V1 sugiere lesión de tronco o multivaso; con inestabilidad va a coronariografía inmediata.</p>
<p><b>Patrones que debes reconocer</b>: <b>Wellens</b> (T bifásicas o profundamente invertidas en V2–V3 en un paciente sin dolor = estenosis crítica de la DA proximal; no hagas prueba de esfuerzo) y <b>De Winter</b> (infradesnivel ascendente del ST en precordiales con T altas y simétricas = oclusión de la DA).</p>` },
        { h: 'IAMCEST: reperfundir ya', html: `
<ul>
<li>Síntomas de &lt;12 h → reperfusión.</li>
<li><b>ICP primaria</b> si puede hacerse en ≤120 min desde el diagnóstico. Meta de ≤60 min si el paciente ya está en un hospital con hemodinamia, y ≤90 min si se traslada.</li>
<li>Si la ICP no llega en 120 min → <b>fibrinólisis en ≤10 min</b> desde el diagnóstico (de preferencia tenecteplasa; mitad de dosis si ≥75 años), con aspirina, clopidogrel y anticoagulante. Después, traslado a un centro con ICP: coronariografía en 2–24 h si fue exitosa, o <b>ICP de rescate</b> inmediata si falló.</li>
<li><b>Fibrinólisis exitosa</b>: el ST baja ≥50% a los 60–90 min y cede el dolor; puede aparecer un ritmo idioventricular acelerado.</li>
<li>&gt;12 h de síntomas: ICP si hay isquemia persistente, IC, choque o arritmias graves; considerarla entre 12 y 48 h. Después de 48 h y asintomático, no se abre de rutina una arteria ocluida.</li>
<li>Choque cardiogénico: ICP de la arteria culpable sin importar el tiempo.</li>
</ul>
<p><b>Contraindicaciones absolutas de la fibrinólisis</b>: hemorragia intracraneal previa o EVC de origen desconocido (en cualquier momento) · EVC isquémico en los últimos 6 meses · daño o neoplasia del SNC o malformación AV · trauma mayor, cirugía o TCE en el último mes · sangrado gastrointestinal en el último mes · trastorno hemorrágico conocido · disección aórtica · punciones no compresibles en las últimas 24 h.</p>
<p><b>Relativas</b>: AIT en los últimos 6 meses, anticoagulación oral, embarazo o primera semana posparto, HTA refractaria (PAS &gt;180 o PAD &gt;110), hepatopatía avanzada, endocarditis, úlcera péptica activa, RCP prolongada o traumática.</p>` },
        { h: 'SCASEST: estratificar y decidir cuándo cateterizar', html: `
<ul>
<li>Troponina de alta sensibilidad con algoritmo 0 h/1 h para descartar o confirmar rápido.</li>
<li><b>Inmediata (&lt;2 h)</b> si es de muy alto riesgo: inestabilidad hemodinámica o choque, dolor recurrente o refractario, arritmias graves o paro, complicaciones mecánicas, IC aguda por isquemia, cambios dinámicos recurrentes del ST (sobre todo elevación intermitente).</li>
<li><b>Temprana (&lt;24 h)</b> si es de alto riesgo: IAMSEST confirmado, cambios dinámicos del ST o la T, elevación transitoria del ST, GRACE &gt;140.</li>
<li><b>Selectiva</b> en el resto: prueba de isquemia o angio-TC coronaria antes de decidir.</li>
<li><b>Nunca fibrinólisis</b> en SCASEST.</li>
<li>Escalas: GRACE (pronóstico; define el &lt;24 h) y TIMI (0–7; riesgo de eventos a 14 días). La calculadora TIMI está en Más → Calculadoras.</li>
</ul>` },
        { h: 'Antitrombóticos y alta', html: `
<ul>
<li><b>Doble antiagregación</b>: aspirina (75–100 mg/día después de la carga) + inhibidor P2Y12 por 12 meses de forma predeterminada.</li>
<li><b>Prasugrel</b>: carga 60 mg, luego 10 mg/día (5 mg si ≥75 años o &lt;60 kg). Contraindicado con EVC o AIT previo.</li>
<li><b>Ticagrelor</b>: carga 180 mg, luego 90 mg c/12 h. Puede causar disnea y bradicardia.</li>
<li><b>Clopidogrel</b>: carga 300–600 mg, luego 75 mg/día. Se usa si recibió fibrinólisis, si necesita anticoagulante oral o si no hay los otros dos.</li> <li><b>Si ya toma anticoagulante oral</b> (p. ej., por fibrilación auricular) y recibe un stent: triple terapia (anticoagulante directo + aspirina + clopidogrel) solo hasta 1 semana; después, anticoagulante + clopidogrel hasta 12 meses, y luego el anticoagulante solo (ESC 2023).</li>
<li>En SCASEST no se da P2Y12 de rutina antes del cateterismo si este se hará en &lt;24 h (ESC 2023).</li>
<li><b>Anticoagulación parenteral</b>: heparina no fraccionada durante la ICP; enoxaparina como alternativa; fondaparinux si no habrá cateterismo temprano.</li>
<li><b>Al alta</b>: estatina de alta intensidad (meta LDL &lt;55 mg/dL y ↓ ≥50%; si no se logra, ezetimiba y luego iPCSK9) · betabloqueador (sobre todo con FEVI ≤40%) · IECA o ARA-II (FEVI ≤40%, IC, DM, HTA o ERC) · antagonista mineralocorticoide si FEVI ≤40% con IC o DM · IBP si hay riesgo de sangrado digestivo · rehabilitación cardiaca y dejar de fumar.</li>
</ul>` },
        { h: 'Complicaciones', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Cuándo (aprox.)</th><th>Complicación</th><th>Pista</th></tr>
<tr><td>Primeras horas</td><td>FV y otras arritmias</td><td>Principal causa de muerte antes de llegar al hospital</td></tr>
<tr><td>IAM inferior</td><td>Bradicardia, bloqueo AV</td><td>El nodo AV lo irriga la CD; suele ser transitorio</td></tr>
<tr><td>IAM inferior</td><td>IAM de VD</td><td>Hipotensión + IY + pulmones limpios → volumen, sin nitratos</td></tr>
<tr><td>Días 1–3</td><td>Pericarditis temprana</td><td>Dolor pleurítico y frote</td></tr>
<tr><td>Días 2–7</td><td>Ruptura de músculo papilar</td><td>Insuficiencia mitral aguda y edema pulmonar; papilar posteromedial en IAM inferior</td></tr>
<tr><td>Días 3–5</td><td>Ruptura del septum (CIV)</td><td>Soplo holosistólico paraesternal con frémito; salto oximétrico en el VD</td></tr>
<tr><td>Días 3–14</td><td>Ruptura de pared libre</td><td>Taponamiento y actividad eléctrica sin pulso</td></tr>
<tr><td>Semanas</td><td>Aneurisma ventricular</td><td>Elevación persistente del ST, IC, trombo mural</td></tr>
<tr><td>Semanas</td><td>Síndrome de Dressler</td><td>Pericarditis autoinmune</td></tr>
</table></div>
<p><b>Killip</b>: I sin IC · II estertores basales o S3 · III edema pulmonar · IV choque cardiogénico.</p>
<p><b>Choque cardiogénico</b>: ICP inmediata solo de la arteria culpable (en el mismo procedimiento, tratar las demás lesiones aumentó muerte o diálisis: CULPRIT-SHOCK). El balón de contrapulsación no se usa de rutina (IABP-SHOCK II); sí como puente en complicaciones mecánicas. En pacientes estables con enfermedad multivaso sí se busca la revascularización completa.</p>` },
        { h: 'Troponina y diagnóstico diferencial', html: `
<ul>
<li><b>Troponina de alta sensibilidad</b> a las 0 h y a la 1 h (o 2 h). Lo que define el infarto es la <b>curva</b>: ascenso o descenso con al menos un valor &gt; percentil 99, más evidencia de isquemia.</li>
<li><b>Descartar</b>: valor muy bajo a las 0 h (si el dolor empezó hace &gt;3 h) o valor bajo sin cambio a la 1 h. <b>Confirmar</b>: valor alto a las 0 h o un cambio significativo a la 1 h. En medio: zona de observación (nueva troponina a las 3 h y ecocardiograma).</li>
<li>Los puntos de corte dependen del ensayo. Ejemplo con hs-cTnT (Elecsys): descarta &lt;5 ng/L a las 0 h, o &lt;12 ng/L con cambio &lt;3 a la 1 h; confirma ≥52 ng/L a las 0 h o un cambio ≥5 ng/L a la 1 h.</li>
<li><b>Troponina elevada y estable</b> (sin curva) = lesión miocárdica crónica: ERC, IC crónica, HVI. <b>Elevación aguda sin trombo coronario</b>: IAM tipo 2, miocarditis, TEP, sepsis, taquiarritmia, Takotsubo, contusión, disección aórtica.</li>
</ul>
<div class="tablewrap"><table class="mini">
<tr><th>Diagnóstico</th><th>Pista clínica</th><th>Clave</th></tr>
<tr><td>Disección aórtica</td><td>Dolor desgarrante que irradia a la espalda, diferencia de PA entre brazos, mediastino ancho</td><td>Angio-TC de aorta antes de antitrombóticos; puede ocluir la CD y dar un IAM inferior</td></tr>
<tr><td>TEP</td><td>Disnea súbita, taquicardia, hipoxemia, factores de riesgo de TVP</td><td>Wells, dímero D, angio-TC pulmonar</td></tr>
<tr><td>Pericarditis</td><td>Dolor pleurítico que mejora al inclinarse hacia delante, frote</td><td>Elevación difusa y cóncava del ST con infradesnivel del PR</td></tr>
<tr><td>Takotsubo</td><td>Mujer posmenopáusica tras estrés emocional o físico</td><td>Abombamiento apical que excede un territorio coronario, sin lesiones obstructivas; se recupera en semanas</td></tr>
<tr><td>Neumotórax a tensión</td><td>Disnea, hipotensión, ruidos abolidos, desviación traqueal</td><td>Descompresión inmediata</td></tr>
<tr><td>Ruptura esofágica (Boerhaave)</td><td>Dolor después de vómito intenso, enfisema subcutáneo</td><td>TC o esofagograma con contraste hidrosoluble</td></tr>
</table></div>
<p><b>MINOCA</b>: diagnóstico de trabajo cuando hay infarto con coronarias sin obstrucción significativa (&lt;50%). Busca la causa: disección coronaria espontánea, vasoespasmo, embolia coronaria, trombosis por trombofilia; la RM cardiaca separa miocarditis y Takotsubo, que ya no se llaman MINOCA.</p>
<p><b>SCA por cocaína</b>: benzodiacepinas, nitratos y aspirina. No des betabloqueador durante la intoxicación aguda (deja la vasoconstricción alfa sin oposición).</p>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Contraindicación</th></tr>
<tr><td>Aspirina</td><td>Inhibe la COX-1 de forma irreversible (↓ tromboxano A2)</td><td>Sangrado digestivo</td><td>Alergia verdadera, sangrado activo</td></tr>
<tr><td>Clopidogrel</td><td>Profármaco (CYP2C19); bloqueo irreversible de P2Y12</td><td>Sangrado; respuesta variable en metabolizadores lentos</td><td>Sangrado activo</td></tr>
<tr><td>Prasugrel</td><td>Bloqueo irreversible de P2Y12, más potente</td><td>Sangrado</td><td>EVC o AIT previo; 5 mg si ≥75 años o &lt;60 kg</td></tr>
<tr><td>Ticagrelor</td><td>Bloqueo reversible de P2Y12, sin activación hepática</td><td>Disnea, bradiarritmias, sangrado</td><td>Hemorragia intracraneal previa, hepatopatía grave, inhibidores potentes de CYP3A4</td></tr>
<tr><td>Heparina no fraccionada</td><td>Potencia la antitrombina (↓ IIa y Xa)</td><td>Sangrado, trombocitopenia inducida por heparina (TIH)</td><td>TIH previa; se vigila con TTPa y se revierte con protamina</td></tr>
<tr><td>Enoxaparina</td><td>HBPM: inhibe más el Xa que la IIa</td><td>Sangrado; se acumula en ERC</td><td>Ajustar dosis si TFG &lt;30</td></tr>
<tr><td>Fondaparinux</td><td>Inhibidor indirecto del Xa</td><td>Trombosis del catéter si se usa solo en la ICP (dar bolo de HNF)</td><td>TFG &lt;20</td></tr>
<tr><td>Tenecteplasa</td><td>Convierte plasminógeno en plasmina, específica de fibrina</td><td>Hemorragia intracraneal</td><td>Ver contraindicaciones absolutas</td></tr>
<tr><td>Nitroglicerina</td><td>Donador de NO: venodilatación (↓ precarga) y vasodilatación coronaria</td><td>Hipotensión, cefalea</td><td>PAS &lt;90, IAM de VD, sildenafil &lt;24 h o tadalafil &lt;48 h</td></tr>
<tr><td>Betabloqueador oral</td><td>↓ FC, contractilidad y consumo de O₂</td><td>Bradicardia; choque si hay IC aguda</td><td>Killip III–IV, bloqueo AV, hipotensión, intoxicación por cocaína</td></tr>
<tr><td>Atorvastatina 80 mg o rosuvastatina 20–40 mg</td><td>Inhibe la HMG-CoA reductasa; ↓ LDL y estabiliza la placa</td><td>Mialgias, ↑ transaminasas</td><td>Hepatopatía activa, embarazo</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Dolor típico + elevación del ST + hospital con hemodinamia → <b>ICP primaria</b>; nunca esperes la troponina.</li>
<li>Hospital sin hemodinamia y traslado &gt;120 min → <b>fibrinólisis en ≤10 min</b> y luego traslado (coronariografía en 2–24 h).</li>
<li>IAM inferior + hipotensión + IY + pulmones limpios → <b>IAM de VD</b>: V4R y volumen; “nitroglicerina” es la trampa.</li>
<li>Infradesnivel en V1–V3 con R alta → <b>IAM posterior</b>: V7–V9.</li>
<li>IAMSEST estable con troponina positiva → <b>coronariografía &lt;24 h</b>; “fibrinólisis” siempre es incorrecta.</li>
<li>Dolor desgarrante a la espalda + IAM inferior → <b>disección aórtica</b>: imagen antes de antiagregar o fibrinolizar.</li>
<li>Días 2–7 + soplo holosistólico nuevo + edema pulmonar → <b>músculo papilar</b>; con frémito paraesternal y salto oximétrico en el VD → <b>CIV</b>.</li>
<li>Antecedente de EVC y la opción dice “prasugrel” → incorrecta; elige <b>ticagrelor</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'MONA se jubiló: solo la A es para todos', d: 'Morfina solo si el dolor es intenso · Oxígeno solo si SatO₂ <90% · Nitratos solo si no hay hipotensión, IAM de VD ni sildenafil · Aspirina a todos, salvo alergia. Y para localizar: “inferior es derecha” (DII, DIII y aVF → coronaria derecha).' },
      pearl: 'En IAMCEST nunca esperes la troponina: el ECG basta para activar la hemodinamia. Y en SCASEST la fibrinólisis siempre es la respuesta incorrecta.',
      trap: 'IAM inferior con hipotensión: si una opción dice “nitroglicerina” o “furosemida”, es la trampa. Piensa en el VD: V4R y volumen.',
      guide: [
        'Carga de aspirina: la ESC 2023 da 150–300 mg VO y la ACC/AHA 2025 da 162–325 mg. Las dos son correctas: lo importante es darla masticada y rápido.',
        'Pretratamiento con P2Y12 en SCASEST: la ESC 2023 no lo recomienda de rutina si el cateterismo será en <24 h. En muchos hospitales se sigue dando clopidogrel en urgencias. Si la pregunta dice “según la ESC”, no se pretrata.',
        'Bloqueo de rama izquierda nuevo: libros antiguos lo consideran IAMCEST automático; la ESC 2023 lo maneja como IAMCEST cuando hay síntomas isquémicos persistentes (apóyate en los criterios de Sgarbossa).',
        'Duración de la doble antiagregación: la respuesta estándar del examen es 12 meses. La ESC 2023 y la ACC/AHA 2025 permiten acortarla (1–6 meses) y seguir con un solo antiagregante, de preferencia un P2Y12, si hay alto riesgo de sangrado o el paciente está estable; la ACC/AHA 2025 favorece pasar a ticagrelor solo a partir del primer mes en quien lo tolera.'
      ],
      refs: [
        'Byrne RA, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J 2023.',
        'Rao SV, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation 2025.',
        'Thygesen K, et al. Fourth Universal Definition of Myocardial Infarction. Eur Heart J 2019.'
      ]
    }
  },

  compares: {
    'stemi-nste': {
      topic: 'sca', a: 'IAMCEST', b: 'SCASEST',
      rows: [
        ['En la arteria', 'Oclusión total (trombo rojo, rico en fibrina)', 'Oclusión parcial o intermitente (trombo blanco, rico en plaquetas)'],
        ['Daño', 'Transmural', 'Subendocárdico'],
        ['ECG', 'Elevación persistente del ST o equivalente', 'Infradesnivel del ST, T invertidas o ECG normal'],
        ['Troponina', 'Elevada, pero no se espera para reperfundir', 'Elevada en IAMSEST; normal en angina inestable'],
        ['Decisión clave', 'Reperfundir ya: ICP primaria ≤120 min o fibrinólisis ≤10 min', 'Estratificar el riesgo (troponina, GRACE) y decidir cuándo cateterizar'],
        ['Fibrinólisis', 'Sí, si la ICP no llega a tiempo', 'Nunca: no beneficia y aumenta el sangrado'],
        ['Cateterismo', 'Inmediato (ICP primaria)', 'Inmediato <2 h si muy alto riesgo; <24 h si alto riesgo; selectivo si bajo riesgo'],
        ['Antiagregación', 'Aspirina + ticagrelor o prasugrel (clopidogrel si hubo fibrinólisis)', 'Aspirina + P2Y12; sin pretratamiento de rutina si el cateterismo es en <24 h']
      ]
    }
  },

  anims: {
    sca: {
      title: 'De la placa al infarto',
      steps: [
        { cap: '<b>Arteria sana.</b> El endotelio está liso y los eritrocitos pasan sin obstáculo. El miocardio de abajo recibe todo su oxígeno.',
          labels: [[80, 17, 'Endotelio'], [80, 50, 'Flujo normal'], [80, 86, 'Miocardio'], [14, 98, 'ECG']] },
        { cap: '<b>Disfunción endotelial.</b> El LDL entra a la íntima y se oxida. Los macrófagos lo fagocitan y se vuelven células espumosas: así empieza la estría grasa.',
          labels: [[40, 44, 'LDL'], [118, 86, 'Células espumosas']] },
        { cap: '<b>Placa estable.</b> Un núcleo de lípidos cubierto por una capa fibrosa gruesa estrecha la luz. En reposo alcanza el flujo; con el esfuerzo aparece la angina estable (síndrome coronario crónico).',
          labels: [[80, 86, 'Núcleo lipídico'], [126, 44, 'Capa fibrosa gruesa']] },
        { cap: '<b>Ruptura y trombo blanco.</b> La capa fibrosa delgada se rompe y expone el contenido de la placa. Las plaquetas se adhieren y forman un trombo que ocluye parcialmente: SCASEST, con infradesnivel del ST.',
          labels: [[80, 30, 'Ruptura'], [128, 46, 'Plaquetas'], [130, 104, 'ST ↓']] },
        { cap: '<b>Oclusión total.</b> La fibrina atrapa eritrocitos y forma un trombo rojo que cierra la arteria. El miocardio que depende de ella empieza a morir: IAMCEST, con elevación del ST. Tiempo es miocardio.',
          labels: [[85, 22, 'Trombo rojo'], [130, 86, 'Necrosis'], [130, 104, 'ST ↑']] },
        { cap: '<b>Reperfusión.</b> El stent abre la arteria y regresa el flujo. La aspirina y el P2Y12 evitan que las plaquetas vuelvan a agregarse. Lo que se salve depende de cuánto tardaste.',
          labels: [[83, 22, 'Stent (ICP)'], [40, 50, 'Flujo'], [130, 86, 'Cicatriz pequeña'], [130, 104, 'ST normaliza']] }
      ]
    }
  },

  cards: [
    ['¿En cuánto tiempo debe tomarse el ECG en dolor torácico?', '≤10 min desde el primer contacto'],
    ['Criterio de elevación del ST en V2–V3', 'Hombre ≥40 años: ≥2 mm · hombre <40: ≥2.5 mm · mujer: ≥1.5 mm (resto de derivaciones ≥1 mm)'],
    ['DII, DIII, aVF', 'IAM inferior → coronaria derecha (≈80–90%)'],
    ['V1–V4', 'IAM anterior → descendente anterior'],
    ['DI, aVL, V5–V6', 'IAM lateral → circunfleja o diagonal'],
    ['Infradesnivel del ST en V1–V3 con R alta', 'IAM posterior: toma V7–V9'],
    ['Triada del IAM de VD', 'Hipotensión + ingurgitación yugular + pulmones limpios → volumen, sin nitratos'],
    ['Meta de tiempo para ICP primaria', '≤120 min desde el diagnóstico (≤60 min si ya está en un hospital con hemodinamia)'],
    ['Si la ICP no llega a tiempo', 'Fibrinólisis en ≤10 min desde el diagnóstico (tenecteplasa)'],
    ['¿Cómo sabes que la fibrinólisis funcionó?', 'El ST baja ≥50% a los 60–90 min y cede el dolor; si no, ICP de rescate'],
    ['Después de una fibrinólisis exitosa', 'Coronariografía en 2–24 h'],
    ['Contraindicaciones absolutas de fibrinólisis', 'HIC previa · EVC isquémico <6 meses · daño o neoplasia del SNC · trauma, cirugía o TCE <1 mes · sangrado GI <1 mes · trastorno hemorrágico · disección aórtica · punciones no compresibles <24 h'],
    ['SCASEST: coronariografía inmediata (<2 h) si…', 'Choque o inestabilidad, dolor refractario, arritmias graves o paro, complicación mecánica, IC aguda, cambios dinámicos recurrentes del ST'],
    ['SCASEST: coronariografía temprana (<24 h) si…', 'IAMSEST confirmado, cambios dinámicos del ST/T, elevación transitoria del ST o GRACE >140'],
    ['Prasugrel: contraindicación y ajuste', 'Contraindicado con EVC o AIT previo; 5 mg/día si ≥75 años o <60 kg'],
    ['Ticagrelor: dosis y efecto adverso', 'Carga 180 mg, luego 90 mg c/12 h; disnea'],
    ['¿Cuándo usar clopidogrel en SCA?', 'Con fibrinólisis, si necesita anticoagulante oral o si no hay ticagrelor ni prasugrel'],
    ['Duración de la doble antiagregación', '12 meses de forma predeterminada'],
    ['Meta de LDL después de un SCA', '<55 mg/dL y reducción ≥50%'],
    ['Ruptura de músculo papilar', 'IAM inferior, días 2–7: insuficiencia mitral aguda con edema pulmonar'],
    ['Elevación del ST que persiste semanas después de un IAM', 'Aneurisma ventricular'],
    ['Clasificación de Killip', 'I sin IC · II estertores o S3 · III edema pulmonar · IV choque'],
    ['Las 7 variables de TIMI (SCASEST)', 'Edad ≥65 · ≥3 factores de riesgo · coronariopatía conocida ≥50% · aspirina en 7 días · ≥2 anginas en 24 h · desviación del ST ≥0.5 mm · marcador positivo'],
    ['Troponina elevada pero estable, sin curva (p. ej., ERC)', 'Lesión miocárdica crónica, no IAM: el infarto requiere ascenso o descenso + isquemia'],
    ['Disección aórtica que imita un IAM inferior', 'Dolor desgarrante a la espalda, diferencia de PA entre brazos, mediastino ancho → angio-TC antes de antitrombóticos o fibrinólisis'],
    ['Takotsubo', 'Mujer posmenopáusica tras estrés; ST↑ o T invertidas; abombamiento apical sin lesiones coronarias obstructivas; se recupera en semanas'],
    ['Choque cardiogénico con enfermedad multivaso', 'ICP solo de la arteria culpable en el procedimiento inicial (CULPRIT-SHOCK); balón de contrapulsación no de rutina'],
    ['SCA por cocaína', 'Benzodiacepinas + nitratos + aspirina; no betabloqueador durante la intoxicación aguda']
  ],

  questions: [
    q({ id: 'sca-01', dif: 2,
      stem: 'Hombre de 63 años con dolor torácico de 1 h. ECG: elevación del ST de 3 mm en DII, DIII y aVF. PA 82/50 mmHg, ingurgitación yugular y campos pulmonares limpios. ¿Cuál es el siguiente paso más adecuado?',
      opts: ['Nitroglicerina sublingual y furosemida IV en bolo', 'Derivaciones derechas (V4R) y cristaloide IV', 'Morfina IV y oxígeno a 10 L/min por mascarilla', 'Metoprolol IV y nitroglicerina en infusión', 'Esperar la troponina y repetir el ECG en 30 min'],
      ans: 1,
      exp: 'IAM inferior + hipotensión + IY + pulmones limpios = infarto del ventrículo derecho (CD proximal). Se confirma con V4R. El VD depende de la precarga: da volumen y evita nitratos, diuréticos y morfina, que la reducen. La reperfusión urgente sigue siendo la prioridad.',
      why: ['Nitratos y diuréticos reducen la precarga de la que depende el VD infartado y pueden causar colapso hemodinámico.', '', 'La morfina es venodilatadora y baja la precarga; el oxígeno solo se indica si la SatO₂ es menor de 90 %.', 'Con PA de 82/50 y probable infarto del VD, el betabloqueador IV y el nitrato pueden precipitar choque.', 'En IAMCEST no se espera la troponina: el ECG basta para activar la reperfusión urgente.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-02', dif: 2,
      stem: 'Mujer de 55 años con IAMCEST anterior de 2 h de evolución en un hospital sin hemodinamia. El traslado a un centro con ICP tardaría unas 3 h. Sin contraindicaciones. ¿Qué haces?',
      opts: ['Traslado directo para ICP primaria aunque tarde unas 3 h', 'Fibrinólisis en ≤10 min y traslado para cateterismo en 2–24 h', 'Tratamiento médico y coronariografía electiva en 1 semana', 'Fibrinólisis en ≤10 min e ICP solo si recurre la isquemia', 'Esperar la troponina de las 3 h antes de decidir la reperfusión'],
      ans: 1,
      exp: 'Si la ICP primaria no puede hacerse en ≤120 min desde el diagnóstico, se da fibrinólisis (de preferencia tenecteplasa) en ≤10 min, siempre que lleve <12 h de síntomas. Después se traslada a un centro con ICP: coronariografía en 2–24 h si fue exitosa, o ICP de rescate inmediata si falló.',
      why: ['Un retraso de 3 h rebasa el límite de 120 min para ICP primaria; en ese caso se prefiere fibrinolizar primero.', '', 'Lleva solo 2 h de evolución: sin reperfusión urgente pierde miocardio que todavía se puede salvar.', 'Tras una fibrinólisis exitosa, la coronariografía de rutina en 2–24 h es superior a esperar a que recurra la isquemia.', 'En IAMCEST el diagnóstico es electrocardiográfico: esperar la troponina solo retrasa la reperfusión.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-03', dif: 2,
      stem: 'Hombre de 70 años con IAMCEST inferior de 90 min en un hospital sin hemodinamia (traslado >3 h). ¿Cuál de estos antecedentes es una contraindicación ABSOLUTA para la fibrinólisis?',
      opts: ['PA de 175/100 mmHg al ingreso', 'EVC isquémico hace 2 meses', 'Toma warfarina con INR de 2.5', 'Úlcera péptica activa', 'RCP de 5 min no traumática'],
      ans: 1,
      exp: 'Absolutas: hemorragia intracraneal previa o EVC de origen desconocido, EVC isquémico en los últimos 6 meses, daño o neoplasia del SNC, trauma, cirugía o TCE en el último mes, sangrado GI en el último mes, trastorno hemorrágico, disección aórtica y punciones no compresibles en 24 h.',
      why: ['La HTA solo es contraindicación relativa si es refractaria, con PAS mayor de 180 o PAD mayor de 110 mmHg.', '', 'La anticoagulación oral es contraindicación relativa: aumenta el sangrado, pero no prohíbe la fibrinólisis.', 'La úlcera péptica activa es contraindicación relativa; la absoluta es el sangrado gastrointestinal en el último mes.', 'Solo la RCP traumática o prolongada es contraindicación relativa; 5 min sin trauma no la contraindica.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-04', dif: 2,
      stem: 'Mujer de 49 años con dolor opresivo de 30 min. ECG: elevación del ST de 1.5 mm en V2 y V3, sin otros cambios. ¿Cómo interpretas el ECG?',
      opts: ['No cumple criterio de IAMCEST: en V2–V3 se requieren ≥2 mm', 'Cumple criterio de IAMCEST: en mujeres el umbral en V2–V3 es ≥1.5 mm', 'Solo sería IAMCEST si también hubiera elevación ≥1 mm en derivaciones de miembros', 'Es repolarización precoz hasta demostrar lo contrario', 'Necesita troponina positiva para considerarlo IAMCEST'],
      ans: 1,
      exp: 'Umbrales en V2–V3: ≥2 mm en hombres ≥40 años, ≥2.5 mm en hombres <40 y ≥1.5 mm en mujeres. En las demás derivaciones, ≥1 mm en dos contiguas.',
      why: ['El umbral de ≥2 mm en V2–V3 aplica a hombres de 40 años o más; en mujeres basta ≥1.5 mm.', '', 'V2 y V3 son derivaciones contiguas: la elevación en ellas basta, sin necesidad de cambios en los miembros.', 'Con dolor opresivo y una elevación que cumple criterio, se asume isquemia y no repolarización precoz benigna.', 'El diagnóstico de IAMCEST es electrocardiográfico; esperar la troponina solo retrasa la reperfusión.'],
      ref: '4ª definición universal de IAM' }),

    q({ id: 'sca-05', dif: 2,
      stem: 'Hombre de 66 años con IAMSEST: troponina elevada e infradesnivel del ST en V4–V6. A pesar de nitroglicerina IV, aspirina y anticoagulación sigue con dolor y su PA baja a 85/55 mmHg. ¿Cuándo debe ir a coronariografía?',
      opts: ['Inmediata, en menos de 2 h del diagnóstico', 'Temprana, en menos de 24 h', 'Durante la hospitalización, en menos de 72 h', 'Selectiva, solo si una prueba de isquemia es positiva', 'Diferida, tras estabilizarlo 48 h con tratamiento médico'],
      ans: 0,
      exp: 'Muy alto riesgo (dolor refractario e inestabilidad hemodinámica) = coronariografía inmediata, en <2 h. Otros criterios de muy alto riesgo: arritmias graves, IC aguda, complicaciones mecánicas y cambios dinámicos recurrentes del ST.',
      why: ['', 'El plazo menor de 24 h es para alto riesgo, como GRACE mayor de 140, sin dolor refractario ni inestabilidad.', 'Un plazo más largo dentro de la hospitalización es para riesgo menor; él tiene criterios de muy alto riesgo.', 'Una prueba de inducción de isquemia está contraindicada con dolor activo e inestabilidad hemodinámica.', 'Diferirla deja sin tratar una isquemia activa con hipotensión; el muy alto riesgo exige cateterismo inmediato.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-06', dif: 2,
      stem: 'Mujer de 71 años con dolor torácico que cedió en urgencias. ECG con T invertidas en V4–V6; troponina de alta sensibilidad con ascenso significativo a la hora. GRACE 152. Estable y sin dolor. ¿Estrategia?',
      opts: ['Coronariografía inmediata, en menos de 2 h', 'Coronariografía temprana, en menos de 24 h', 'Alta y prueba de esfuerzo ambulatoria en 1 semana', 'Fibrinólisis con tenecteplasa y heparina', 'Tratamiento médico y cateterismo solo si recurre el dolor'],
      ans: 1,
      exp: 'IAMSEST confirmado y GRACE >140 = alto riesgo → estrategia invasiva temprana (<24 h). La inmediata (<2 h) se reserva para muy alto riesgo.',
      why: ['La inmediata es para muy alto riesgo: dolor refractario, inestabilidad, arritmias graves o IC; ella está estable.', '', 'Con IAMSEST confirmado y GRACE mayor de 140 no se da de alta; la prueba no invasiva es para bajo riesgo.', 'La fibrinólisis no está indicada en el SCA sin elevación del ST: no mejora el pronóstico y aumenta el sangrado.', 'Con GRACE mayor de 140 la estrategia invasiva de rutina es superior a esperar a que recurra la isquemia.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-07', dif: 3,
      stem: 'Hombre de 57 años con IAMCEST anterior. Recibió tenecteplasa hace 75 min en su hospital comunitario. Sigue con dolor y el ST bajó solo 20%. ¿Qué haces?',
      opts: ['Repetir la tenecteplasa a dosis completa', 'Trasladarlo de inmediato para ICP de rescate', 'Esperar 24 h y hacer coronariografía programada', 'Aumentar la heparina IV y observar la evolución', 'Iniciar nitroglicerina IV y valorar en 6 h'],
      ans: 1,
      exp: 'Fibrinólisis fallida = el ST baja <50% a los 60–90 min o persisten el dolor o la inestabilidad → ICP de rescate inmediata. Repetir el fibrinolítico no se recomienda.',
      why: ['Repetir el fibrinolítico no mejora la reperfusión y aumenta el sangrado; la fibrinólisis fallida va a ICP de rescate.', '', 'La coronariografía en 2–24 h es para la fibrinólisis exitosa; aquí el ST bajó menos de 50 % y sigue el dolor.', 'La heparina ya forma parte del esquema y no abre una arteria que sigue ocluida tras la fibrinólisis.', 'La nitroglicerina alivia síntomas pero no reperfunde; esperar 6 h pierde miocardio que aún se puede salvar.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-08', dif: 2,
      stem: 'Hombre de 68 años con IAMSEST que irá a ICP. Tuvo un accidente isquémico transitorio hace 2 años. No toma anticoagulantes. ¿Qué inhibidor P2Y12 eliges junto con la aspirina?',
      opts: ['Prasugrel 60 mg de carga', 'Ticagrelor 180 mg de carga', 'Clopidogrel 75 mg sin dosis de carga', 'Ticagrelor 60 mg c/12 h sin carga', 'Ticlopidina 250 mg c/12 h'],
      ans: 1,
      exp: 'El prasugrel está contraindicado con antecedente de EVC o AIT (más hemorragia intracraneal en TRITON-TIMI 38). El ticagrelor (carga 180 mg, luego 90 mg c/12 h) es preferido sobre el clopidogrel en SCA.',
      why: ['El prasugrel está contraindicado con antecedente de EVC o AIT por más hemorragia intracraneal en TRITON-TIMI 38.', '', 'El clopidogrel es inferior al ticagrelor en SCA y, cuando se usa antes de una ICP, requiere carga de 300–600 mg.', 'La dosis de 60 mg c/12 h es para prevención prolongada después del primer año, no para la carga del SCA agudo.', 'La ticlopidina ya no se usa por neutropenia y púrpura trombocitopénica trombótica; la sustituyó el clopidogrel.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-09', dif: 2,
      stem: 'Hombre de 62 años en su cuarto día de un IAM inferior. Presenta disnea súbita, estertores bilaterales y un soplo holosistólico nuevo en el ápex que se irradia a la axila. PA 88/56. ¿Diagnóstico más probable?',
      opts: ['Ruptura del septum interventricular', 'Ruptura del músculo papilar posteromedial', 'Ruptura de la pared libre del ventrículo izquierdo', 'Pericarditis posinfarto (síndrome de Dressler)', 'Aneurisma del ventrículo izquierdo'],
      ans: 1,
      exp: 'El músculo papilar posteromedial tiene irrigación única (la descendente posterior, casi siempre de la CD), por eso se rompe en IAM inferiores, típicamente entre los días 2 y 7. Causa insuficiencia mitral aguda con edema pulmonar y choque. Ecocardiograma urgente y cirugía.',
      why: ['La CIV también da soplo holosistólico, pero paraesternal izquierdo con frémito; la irradiación a la axila apunta a la mitral.', '', 'La ruptura de la pared libre causa hemopericardio y taponamiento con disociación electromecánica, no un soplo holosistólico.', 'El síndrome de Dressler aparece semanas después, con frote y dolor pleurítico, y no causa insuficiencia mitral.', 'El aneurisma aparece semanas después, con IC progresiva y ST persistente; no causa un soplo agudo con choque.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-10', dif: 2,
      stem: 'Hombre de 60 años, 7 semanas después de un IAM anterior extenso tratado tarde. Tiene disnea de esfuerzo. ECG: elevación persistente del ST en V1–V4 con ondas Q. ¿Diagnóstico?',
      opts: ['Reinfarto agudo de cara anterior', 'Aneurisma del ventrículo izquierdo', 'Pericarditis posinfarto (síndrome de Dressler)', 'Patrón de Brugada tipo 1', 'Hiperkalemia por espironolactona'],
      ans: 1,
      exp: 'La elevación del ST que persiste semanas después de un IAM, con ondas Q, sugiere aneurisma ventricular: una zona de cicatriz que se mueve en sentido contrario (discinesia). Complicaciones: IC, arritmias ventriculares y trombo mural con embolia. Se confirma con ecocardiograma.',
      why: ['Un reinfarto tendría dolor agudo y elevación nueva de troponina; aquí solo hay disnea de esfuerzo semanas después.', '', 'Dressler da elevación difusa del ST con infradesnivel del PR y frote, no ST persistente con ondas Q.', 'Brugada da elevación convexa del ST en V1–V2 en personas jóvenes, sin relación con un infarto previo.', 'La hiperkalemia da T picudas y QRS ancho; no explica ondas Q ni elevación persistente del ST.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-11', dif: 2,
      stem: 'Mujer de 74 años con hemorragia digestiva: Hb 6.2 g/dL y FC 128. Refiere opresión torácica. Troponina de alta sensibilidad elevada y en ascenso; ECG con infradesnivel difuso leve del ST. ¿Conducta más adecuada?',
      opts: ['Coronariografía inmediata y doble antiagregación', 'Fibrinólisis con tenecteplasa en urgencias', 'Transfusión y control endoscópico del sangrado', 'Heparina a dosis plenas y aspirina', 'Betabloqueador IV para frenar la taquicardia'],
      ans: 2,
      exp: 'IAM tipo 2: necrosis por desequilibrio entre aporte y demanda de oxígeno (anemia grave, taquicardia, hipotensión), sin ruptura de placa. Se trata la causa: transfusión, control del sangrado y corrección de la taquicardia al reponer el volumen. Antiagregar o anticoagular a una paciente que sangra empeora todo.',
      why: ['La doble antiagregación con sangrado activo es peligrosa, y el infarto tipo 2 no se debe a trombosis coronaria.', 'La fibrinólisis está contraindicada con hemorragia digestiva activa y no hay oclusión trombótica que lisar.', '', 'Anticoagular y antiagregar a una paciente con Hb de 6.2 que sangra agrava la hemorragia y la isquemia.', 'La taquicardia compensa la anemia; frenarla con un betabloqueador puede precipitar choque hemorrágico.'],
      ref: '4ª definición universal de IAM' }),

    q({ id: 'sca-12', dif: 2,
      stem: 'Hombre de 59 años con dolor torácico típico. ECG: infradesnivel del ST de 2 mm en V1–V3 con ondas R altas y T positivas. ¿Qué haces?',
      opts: ['Tratarlo como SCASEST de bajo riesgo', 'Tomar derivaciones posteriores V7–V9', 'Tomar derivaciones derechas V3R–V4R', 'Repetir el ECG y la troponina en 3 h', 'Prueba de esfuerzo en banda cuando ceda el dolor'],
      ans: 1,
      exp: 'El infradesnivel del ST en V1–V3 con R alta es la imagen en espejo de un IAM posterior (circunfleja o CD). Una elevación ≥0.5 mm en V7–V9 confirma IAMCEST posterior, que necesita reperfusión urgente.',
      why: ['El infradesnivel en V1–V3 con R alta es espejo de un IAM posterior, equivalente de IAMCEST, no un SCASEST de bajo riesgo.', '', 'V3R–V4R buscan el infarto del ventrículo derecho; la pared posterior se ve en V7–V9.', 'Esperar 3 h retrasa la reperfusión de un posible IAMCEST posterior, que se confirma de inmediato con V7–V9.', 'La prueba de esfuerzo está contraindicada en un probable SCA con dolor activo y sin estratificar.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-13', dif: 3,
      stem: 'Hombre de 52 años que ayer tuvo dolor torácico; hoy está asintomático. ECG: T profundamente invertidas y simétricas en V2–V3, sin elevación del ST ni ondas Q. Troponina levemente elevada. ¿Qué significa y qué debes evitar?',
      opts: ['Patrón de Wellens; evitar la prueba de esfuerzo', 'Pericarditis aguda; evitar la anticoagulación', 'IAM antiguo cicatrizado; evitar los betabloqueadores', 'Miocardiopatía hipertrófica apical; evitar los nitratos', 'Repolarización precoz; evitar estudios innecesarios'],
      ans: 0,
      exp: 'El síndrome de Wellens (T bifásicas o profundamente invertidas en V2–V3 en un paciente sin dolor) indica estenosis crítica proximal de la descendente anterior, con alto riesgo de un IAM anterior extenso. Una prueba de esfuerzo puede desencadenarlo: va a coronariografía.',
      why: ['', 'La pericarditis da elevación difusa del ST con infradesnivel del PR, no T profundas aisladas en V2–V3.', 'Un IAM antiguo dejaría ondas Q; aquí hubo dolor ayer con troponina elevada, y el betabloqueador sí está indicado.', 'La forma apical da T negativas gigantes en V4–V6 con voltaje alto; no explica un dolor agudo con troponina elevada.', 'La repolarización precoz da elevación del ST con muesca en el punto J, no T invertidas profundas y simétricas.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-14', dif: 1,
      stem: 'Hombre de 60 años con dolor torácico típico de 20 min. SatO₂ 96% al aire ambiente, PA 138/84. ¿Cuál de estas medidas iniciales es correcta?',
      opts: ['Oxígeno por mascarilla a 10 L/min y morfina 4 mg IV', 'Aspirina 150–300 mg VO masticada y ECG en ≤10 min', 'Troponina a las 0 y 1 h antes de dar la aspirina', 'Metoprolol 5 mg IV de rutina en la primera hora', 'Nifedipino de acción rápida 10 mg SL'],
      ans: 1,
      exp: 'Lo que siempre va: ECG en ≤10 min y aspirina masticada. Oxígeno solo si la SatO₂ es <90%: el exceso no ayuda y puede dañar. La morfina se reserva para dolor intenso. El “MONA para todos” ya no se usa.',
      why: ['Con SatO₂ de 96 % el oxígeno no ayuda y puede dañar; la morfina se reserva para dolor intenso persistente.', '', 'La aspirina no espera la troponina: se da en cuanto se sospecha SCA, salvo alergia o sangrado activo.', 'El betabloqueador IV no es rutina por riesgo de choque; el oral se inicia en las primeras 24 h si no hay contraindicación.', 'El nifedipino de acción rápida causa hipotensión y taquicardia refleja, y aumenta la mortalidad en el SCA.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'sca-15', dif: 2,
      stem: 'Hombre de 58 años, 6 semanas después de un IAMSEST. Toma atorvastatina 80 mg/día con buen apego. LDL 84 mg/dL (antes del evento era 160). ¿Qué haces?',
      opts: ['Mantener la atorvastatina: ya bajó más de 50 %', 'Agregar ezetimiba 10 mg/día a la atorvastatina', 'Cambiar a simvastatina 80 mg/día', 'Agregar fenofibrato 145 mg/día a la atorvastatina', 'Suspender la atorvastatina y dejar ezetimiba 10 mg/día'],
      ans: 1,
      exp: 'Después de un SCA (muy alto riesgo) la meta es LDL <55 mg/dL y reducción ≥50% de la basal. Si no se alcanza con estatina de alta intensidad a dosis máxima tolerada en 4–6 semanas, se agrega ezetimiba; si aun así no llega, un iPCSK9.',
      why: ['Necesita las dos metas: reducción ≥50 % y LDL menor de 55 mg/dL; con 84 mg/dL no la alcanza.', '', 'La simvastatina 80 mg es menos potente que la atorvastatina 80 mg y tiene más riesgo de miopatía.', 'Los fibratos no reducen eventos sobre la estatina; se reservan para triglicéridos muy altos.', 'La ezetimiba sola baja el LDL alrededor de 20 %; perderías el efecto de la estatina de alta intensidad.'],
      ref: 'ESC 2023 SCA · ESC/EAS dislipidemias' }),

    q({ id: 'sca-16', dif: 2,
      stem: 'Hombre de 58 años con HTA mal controlada y dolor torácico súbito “desgarrante” que se irradia a la espalda. PA 172/90 mmHg en el brazo derecho y 138/80 en el izquierdo. ECG: elevación del ST de 2 mm en DII, DIII y aVF. Radiografía: mediastino ensanchado. ¿Siguiente paso?',
      opts: ['Fibrinólisis con tenecteplasa en los primeros 10 min', 'Aspirina, ticagrelor y heparina, y activar la hemodinamia', 'Angio-TC de aorta urgente antes de antitrombóticos', 'Nitroglicerina IV y troponina seriada a las 0 y 1 h', 'Heparina IV y angio-TC pulmonar por posible TEP'],
      ans: 2,
      exp: 'Dolor desgarrante que irradia a la espalda, diferencia de PA >20 mmHg entre brazos y mediastino ancho = disección aórtica hasta demostrar lo contrario. Una disección tipo A puede ocluir el ostium de la coronaria derecha y dar elevación del ST inferior. Antitrombóticos o fibrinólisis pueden ser mortales: primero la imagen (angio-TC o eco transesofágico) y el control de FC y PA.',
      why: ['Fibrinolizar una probable disección aórtica puede causar una hemorragia mortal; primero se confirma con imagen.', 'Antiagregar y anticoagular una disección empeora el sangrado; la elevación del ST inferior puede deberse a la disección.', '', 'Esperar troponinas retrasa el diagnóstico de una disección, que con dolor desgarrante y asimetría de PA exige imagen urgente.', 'La diferencia de PA entre brazos y el mediastino ancho apuntan a disección aórtica, no a TEP; la heparina sería peligrosa.'],
      ref: 'ESC 2023 SCA · ESC 2024 aorta' }),

    q({ id: 'sca-17', dif: 2,
      stem: 'Hombre de 70 años con ERC estadio 4 que acude por disnea leve, sin dolor torácico. ECG sin cambios respecto a uno previo. Troponina de alta sensibilidad por encima del percentil 99 a las 0 h, prácticamente igual a la 1 h y a las 3 h. ¿Cómo interpretas el resultado?',
      opts: ['IAMSEST tipo 1', 'Lesión miocárdica crónica', 'Infarto tipo 2 por desequilibrio de demanda', 'Falso positivo del ensayo de troponina', 'Lesión miocárdica aguda no isquémica'],
      ans: 1,
      exp: 'Troponina por encima del p99 pero estable, sin síntomas ni cambios isquémicos = lesión miocárdica crónica: no cumple criterios de infarto agudo, que requiere una curva (ascenso o descenso) más evidencia de isquemia. Es frecuente en ERC, IC o HVI; empeora el pronóstico, pero no se trata como SCA.',
      why: ['Sin curva de troponina ni síntomas o cambios isquémicos no hay infarto, y el cateterismo no aporta.', '', 'El infarto tipo 2 también exige ascenso o descenso de la troponina con evidencia de isquemia, y aquí el valor es estable.', 'La elevación estable es real y frecuente en la ERC; no es un error del ensayo.', 'La lesión aguda exige ascenso o descenso significativo de la troponina; aquí el valor no cambia entre 0, 1 y 3 h.'],
      ref: '4ª definición universal de IAM · ESC 2023 SCA' }),

    q({ id: 'sca-18', dif: 2,
      stem: 'Mujer de 67 años que, horas después del funeral de su esposo, presenta dolor torácico y disnea. ECG: elevación del ST en V2–V5. Troponina levemente elevada. La coronariografía urgente no muestra lesiones obstructivas; la ventriculografía muestra acinesia apical con base hipercontráctil. ¿Diagnóstico más probable?',
      opts: ['IAMCEST anterior con reperfusión espontánea', 'Miocardiopatía de Takotsubo', 'Pericarditis aguda', 'Miocardiopatía hipertrófica apical', 'Disección aórtica'],
      ans: 1,
      exp: 'Takotsubo: típico en mujeres posmenopáusicas tras estrés emocional o físico (descarga de catecolaminas). Imita un IAM (ST elevado, troponina), pero las coronarias no tienen lesiones que lo expliquen y la alteración de la movilidad excede un solo territorio (abombamiento apical). Suele recuperarse en semanas; el tratamiento es de soporte y de la IC. Complicaciones: obstrucción del tracto de salida, trombo apical y choque.',
      why: ['Sin lesión culpable y con una alteración que excede un territorio coronario, no es un IAM tipo 1.', '', 'Da elevación difusa del ST con infradesnivel del PR, sin acinesia apical.', 'Da T negativas gigantes y engrosamiento del ápex, no acinesia aguda.', 'No explica la acinesia apical y daría dolor desgarrante hacia la espalda.'],
      ref: 'ESC 2023 SCA (MINOCA) · Consenso InterTAK' }),

    q({ id: 'sca-19', dif: 2,
      stem: 'Hombre de 28 años con dolor torácico opresivo 1 h después de consumir cocaína. Agitado y diaforético; FC 124, PA 176/104 mmHg. ECG: taquicardia sinusal con infradesnivel del ST de 1 mm en V4–V6. ¿Qué fármaco está contraindicado en este momento?',
      opts: ['Lorazepam 2 mg IV', 'Nitroglicerina 0.4 mg sublingual', 'Aspirina 325 mg masticada', 'Metoprolol 5 mg IV', 'Fentolamina 1 mg IV'],
      ans: 3,
      exp: 'En el SCA por cocaína, el pilar son las benzodiacepinas (bajan la descarga simpática, la FC y la PA), junto con nitratos y aspirina. Un betabloqueador durante la intoxicación aguda deja la estimulación alfa sin oposición: más vasoespasmo coronario e hipertensión. Si aparece elevación persistente del ST, se reperfunde como cualquier IAMCEST.',
      why: ['Las benzodiacepinas son la primera línea: reducen la descarga simpática, la taquicardia y la hipertensión.', 'Los nitratos están indicados porque alivian el vasoespasmo coronario y el dolor inducidos por la cocaína.', 'La aspirina está indicada salvo alergia, porque la cocaína también favorece la agregación plaquetaria y la trombosis.', '', 'El bloqueo alfa con fentolamina es útil para la hipertensión grave por cocaína que no cede con benzodiacepinas y nitratos.'],
      ref: 'AHA/ACC 2014 SCASEST · Declaración AHA sobre cocaína' }),

    q({ id: 'sca-20', dif: 3,
      stem: 'Hombre de 66 años con IAMCEST anterior de 3 h, en choque cardiogénico (PA 78/50 mmHg, lactato 5 mmol/L, extremidades frías). La coronariografía muestra oclusión de la DA proximal y estenosis de 80% en la coronaria derecha y en la circunfleja. ¿Qué estrategia eliges en este procedimiento?',
      opts: ['ICP solo de la arteria culpable, la DA proximal', 'ICP de los tres vasos en el mismo procedimiento', 'Fibrinólisis y diferir el cateterismo', 'Balón de contrapulsación de rutina sin ICP', 'Inotrópicos y diferir la ICP hasta estabilizarlo'],
      ans: 0,
      exp: 'En choque cardiogénico se abre de inmediato solo la arteria culpable, sin importar el tiempo de evolución, y las demás lesiones se valoran después. Tratarlas en el mismo procedimiento aumentó la muerte o la diálisis a 30 días (CULPRIT-SHOCK). El balón de contrapulsación de rutina no reduce la mortalidad (IABP-SHOCK II). En pacientes estables, en cambio, sí se busca la revascularización completa.',
      why: ['', 'En choque, la ICP multivaso inmediata aumentó la muerte o la diálisis a 30 días frente a tratar solo la culpable.', 'Con hemodinamia disponible la ICP es superior, y el choque cardiogénico responde mal a la fibrinólisis.', 'El balón de contrapulsación de rutina no reduce la mortalidad (IABP-SHOCK II) y no sustituye a la reperfusión.', 'En choque la reperfusión de la culpable es inmediata; diferirla para estabilizar con inotrópicos empeora el pronóstico.'],
      ref: 'ESC 2023 SCA · CULPRIT-SHOCK' }),
    { topic: 'sca', subj: 'cardio', id: 'sca-21', dif: 3, stem: 'Hombre de 64 años hospitalizado por un IAMCEST anterior extenso que llegó a las 30 h de evolución y no se reperfundió. Al cuarto día presenta disnea súbita. PA 86/54 mmHg, FC 118 lpm, estertores en ambas bases. Soplo holosistólico nuevo, rudo, en el borde esternal izquierdo bajo, con frémito palpable. Catéter en la arteria pulmonar: saturación de O₂ de 58 % en la aurícula derecha y de 83 % en la arteria pulmonar. ¿Cuál es el diagnóstico más probable?', opts: ['Ruptura del músculo papilar con insuficiencia mitral aguda', 'Ruptura de la pared libre del VI con taponamiento', 'Comunicación interventricular por ruptura del septum', 'Infarto extenso del ventrículo derecho', 'Obstrucción dinámica del tracto de salida del VI'], ans: 2,
      exp: 'Soplo holosistólico paraesternal con frémito entre el día 3 y 5 de un IAM, más un salto oximétrico (58 % en la aurícula derecha y 83 % en la arteria pulmonar): sangre oxigenada pasa del VI al VD por una ruptura del septum. Requiere cirugía urgente; el balón de contrapulsación sirve como puente en las complicaciones mecánicas.', why: ['La ruptura papilar da un soplo apical irradiado a la axila, sin frémito paraesternal, y no eleva la saturación de O₂ en las cavidades derechas.', 'La ruptura de la pared libre causa taponamiento y actividad eléctrica sin pulso, sin soplo nuevo ni salto oximétrico en el lado derecho.', '', 'El infarto del VD acompaña al IAM inferior y da hipotensión con pulmones limpios, no un soplo con frémito ni salto oximétrico.', 'La obstrucción del tracto de salida da un soplo sistólico que cambia con la precarga, pero no sube la saturación entre aurícula derecha y arteria pulmonar.'], ref: 'ESC 2023 SCA' },
    { topic: 'sca', subj: 'cardio', id: 'sca-22', dif: 3, stem: 'Mujer de 74 años con hipertensión y fibrilación auricular no valvular que toma apixabán 5 mg c/12 h. Ingresa por un IAMSEST; la coronariografía muestra una lesión de 90 % en la circunfleja, que se trata con un stent farmacológico. Cr 0.9 mg/dL, Hb 12.8 g/dL, peso 68 kg, sin sangrados previos. ¿Cuál es el esquema antitrombótico más adecuado al alta?', opts: ['Apixabán, aspirina y clopidogrel 1 semana; luego apixabán y clopidogrel hasta 12 meses', 'Apixabán, aspirina y ticagrelor 1 mes; luego apixabán y ticagrelor hasta 12 meses', 'Aspirina y prasugrel 12 meses; suspender el apixabán y reiniciarlo al terminar', 'Aspirina y clopidogrel 12 meses sin anticoagulante; luego, solo aspirina', 'Warfarina, aspirina y clopidogrel 6 meses; luego warfarina y clopidogrel hasta 12 meses'], ans: 0,
      exp: 'Con fibrilación auricular (CHA₂DS₂-VASc ≥4) y un stent por SCA, la ESC 2023 indica triple terapia corta, hasta 1 semana, y después anticoagulante directo más clopidogrel hasta los 12 meses; luego, solo el anticoagulante. El clopidogrel es el P2Y12 de elección con anticoagulante oral porque sangra menos que ticagrelor y prasugrel.', why: ['', 'Ticagrelor y prasugrel no se recomiendan en la triple terapia porque sangran más; con anticoagulante oral el P2Y12 de elección es el clopidogrel.', 'Suspender el apixabán un año la deja sin protección contra el EVC cardioembólico, y el prasugrel con anticoagulante sangra demasiado.', 'Los antiagregantes no protegen del EVC por fibrilación auricular; con CHA₂DS₂-VASc de 4 debe seguir anticoagulada.', 'Se prefieren los anticoagulantes directos sobre la warfarina, y la triple terapia por 6 meses es un esquema antiguo que multiplica el sangrado.'], ref: 'ESC 2023 SCA' },
    { topic: 'sca', subj: 'cardio', id: 'sca-23', dif: 2, stem: 'Hombre de 58 años con IAMCEST inferior en un hospital sin hemodinamia; recibió tenecteplasa hace 70 min. El dolor desapareció y la elevación del ST bajó 70 %. De pronto el monitor muestra un ritmo regular de QRS anchos a 82 lpm, que alterna con el ritmo sinusal. PA 124/76 mmHg, consciente y sin síntomas. ¿Cómo interpretas este ritmo?', opts: ['Taquicardia ventricular monomórfica sostenida', 'Bloqueo AV completo con escape ventricular', 'Fibrinólisis fallida con isquemia persistente', 'Ritmo idioventricular acelerado por reperfusión', 'Bloqueo de rama izquierda nuevo por un reinfarto'], ans: 3,
      exp: 'El dolor cedió y el ST bajó ≥50 % a los 60–90 min: la tenecteplasa reperfundió. El ritmo idioventricular acelerado (QRS anchos a 60–120 lpm que alternan con el sinusal) es la arritmia típica de reperfusión, benigna y sin tratamiento. Lo que sigue es la coronariografía en 2–24 h.', why: ['La taquicardia ventricular supera 100 lpm; este ritmo va a 82 lpm, alterna con el sinusal y el paciente está estable.', 'Un escape ventricular en bloqueo completo late a 20–40 lpm con disociación AV; aquí la frecuencia es de 82 lpm.', 'La fibrinólisis falla si el ST baja menos de 50 % o sigue el dolor; aquí el dolor cedió y el ST bajó 70 %.', '', 'Un reinfarto traería dolor recurrente y nueva elevación del ST; aquí el dolor cedió y el ST bajó 70 %.'], ref: 'ESC 2023 SCA' },
    { topic: 'sca', subj: 'cardio', id: 'sca-24', dif: 3, stem: 'Hombre de 52 años, fumador, con dolor opresivo retroesternal de 50 min y diaforesis, en un hospital con hemodinamia disponible. PA 132/80 mmHg, FC 92 lpm, SatO₂ 97 %. ECG: infradesnivel ascendente del punto J de 2 mm en V1–V6, seguido de ondas T altas y simétricas, sin elevación del ST salvo 1 mm en aVR. Troponina de alta sensibilidad inicial normal. ¿Cuál es el siguiente paso?', opts: ['Troponina a la hora 1 antes de decidir la estrategia', 'Coronariografía inmediata para ICP primaria', 'Coronariografía temprana dentro de las primeras 24 h', 'Tenecteplasa IV en los primeros 10 minutos', 'Prueba de esfuerzo en cuanto ceda el dolor'], ans: 1,
      exp: 'Infradesnivel ascendente del punto J en las precordiales con T altas y simétricas es el patrón de De Winter: oclusión aguda de la DA proximal sin la elevación clásica del ST. Se trata como IAMCEST, con ICP primaria inmediata y sin esperar la troponina, que a los 50 min todavía puede ser normal.', why: ['En un equivalente de IAMCEST no se espera la troponina: a los 50 min puede ser normal aunque la arteria esté ocluida.', '', 'La estrategia en menos de 24 h es para el SCASEST de alto riesgo; este patrón equivale a una oclusión aguda de la DA.', 'La fibrinólisis se reserva para cuando la ICP no llega en 120 min, y este hospital tiene hemodinamia disponible.', 'La prueba de esfuerzo está contraindicada en un SCA en curso y retrasaría la reperfusión de una arteria ocluida.'], ref: 'ESC 2023 SCA' }
  ],

  cases: [
    { id: 'g-sca', topic: 'sca', subj: 'cardio',
      title: 'Dolor a las 3 a. m.', place: 'Urgencias · tu hospital tiene hemodinamia 24 h',
      patient: { name: 'Ernesto', age: 61, sex: 'H', skin: '#D9A07A', hair: '#8C8C96', gown: '#7FC8A9' },
      intro: 'Fumador, con DM2 e HTA. Tuvo un EVC isquémico hace 2 años, sin secuelas. Llega con dolor opresivo retroesternal de 40 min, irradiado a la mandíbula, con diaforesis.',
      extra: { label: 'DOLOR', unit: '/10' },
      start: { FC: 98, PAS: 118, PAD: 72, SpO2: 96, FR: 20, X: 8 },
      nodes: [
        { tag: 'Minuto 0', ecg: 'normal',
          text: 'Lo pasas a la sala de choque. Está pálido y diaforético.',
          q: '¿Qué haces primero?',
          A: { t: 'ECG de 12 derivaciones en los primeros 10 minutos', ok: true, res: 'ECG a los 6 min: elevación del ST de 3 mm en DII, DIII y aVF, con infradesnivel en DI y aVL.', ecg: 'stemi' },
          B: { t: 'Pedir troponina y esperar el resultado para decidir', ok: false, res: 'Pasan 50 min esperando al laboratorio. Cuando por fin le toman el ECG: elevación del ST en DII, DIII y aVF. Miocardio perdido.', ecg: 'stemi', vit: { FC: 104 } },
          why: 'El ECG se toma en ≤10 min desde el primer contacto. En IAMCEST la troponina no se espera para reperfundir.' },
        { tag: 'Minuto 8', ecg: 'stemi', vit: { FC: 58, PAS: 84, PAD: 52 },
          text: 'IAMCEST inferior. Ahora está hipotenso, con ingurgitación yugular y campos pulmonares limpios.',
          q: '¿Siguiente paso?',
          A: { t: 'Nitroglicerina sublingual y morfina para el dolor', ok: false, res: 'La PA cae a 64/40. El VD infartado dependía de su precarga.', vit: { PAS: 64, PAD: 40 } },
          B: { t: 'Derivaciones derechas (V4R) y carga de cristaloide', ok: true, res: 'V4R con elevación del ST: infarto del VD. Con 500 mL de cristaloide la PA sube a 102/64.', vit: { PAS: 102, PAD: 64 } },
          why: 'IAM inferior + hipotensión + IY + pulmones limpios = IAM de VD. Volumen; evita nitratos, diuréticos y morfina.' },
        { tag: 'Minuto 12', ecg: 'stemi', vit: { PAS: 102, PAD: 64 },
          text: 'La sala de hemodinamia está disponible. Lleva 52 min de síntomas.',
          q: '¿Cómo reperfundes?',
          A: { t: 'Fibrinólisis con tenecteplasa ya, porque lleva menos de 3 h de síntomas', ok: false, res: 'Podía recibir ICP primaria en menos de 60 min, que es superior a la fibrinólisis.' },
          B: { t: 'ICP primaria, con meta de ≤60 min del diagnóstico al paso de la guía', ok: true, res: 'La guía cruza la lesión a los 48 min del diagnóstico.' },
          why: 'Si la ICP primaria puede hacerse en ≤120 min, es la de elección; en un hospital con hemodinamia la meta es ≤60 min. La fibrinólisis es para cuando la ICP no llega a tiempo.' },
        { tag: 'Sala de hemodinamia', ecg: 'stemi',
          text: 'Ya recibió aspirina 300 mg masticada. Falta el inhibidor P2Y12. Recuerda su EVC isquémico de hace 2 años.',
          q: '¿Cuál das?',
          A: { t: 'Prasugrel 60 mg', ok: false, res: 'El prasugrel está contraindicado con EVC o AIT previo por el riesgo de hemorragia intracraneal. El hemodinamista lo cambia por ticagrelor.' },
          B: { t: 'Ticagrelor 180 mg', ok: true, res: 'Le colocan un stent farmacoactivo en la CD proximal. Flujo TIMI 3.' },
          after: { ecg: 'normal', vit: { FC: 72, PAS: 112, PAD: 70, X: 2 } },
          why: 'Prasugrel y ticagrelor se prefieren sobre clopidogrel en SCA, pero el prasugrel está contraindicado con antecedente de EVC o AIT.' },
        { tag: 'Día 4 · Unidad coronaria', ecg: 'tachy', vit: { FC: 118, PAS: 88, PAD: 56, SpO2: 86, FR: 30, X: 3 },
          text: 'Disnea súbita. Estertores en ambos campos y un soplo holosistólico nuevo en el ápex que se irradia a la axila.',
          q: '¿Qué sospechas?',
          A: { t: 'Ruptura del músculo papilar posteromedial: ecocardiograma urgente y cirugía', ok: true, res: 'El eco muestra una valva mitral flácida con insuficiencia grave. Balón de contrapulsación como puente y cirugía urgente.', vit: { FC: 100, PAS: 98, PAD: 62, SpO2: 93 } },
          B: { t: 'Edema pulmonar por disfunción del VI: furosemida IV y nitroglicerina, eco programado', ok: false, res: 'La furosemida apenas ayuda: el soplo nuevo era insuficiencia mitral aguda y progresa a choque mientras espera el eco.', vit: { PAS: 72, PAD: 44, SpO2: 80 } },
          why: 'IAM inferior + días 2–7 + soplo holosistólico apical nuevo + edema pulmonar = ruptura del papilar posteromedial, que tiene irrigación única. Es una urgencia quirúrgica.' },
        { tag: 'Alta, día 14', ecg: 'normal', vit: { FC: 66, PAS: 118, PAD: 72, SpO2: 97, FR: 16, X: 0 },
          text: 'FEVI 38%. Tiene DM2. LDL al ingreso: 128 mg/dL.',
          q: '¿Qué tratamiento de alta indicas?',
          A: { t: 'Aspirina + ticagrelor 12 meses, atorvastatina 80 mg, betabloqueador, IECA, eplerenona e iSGLT2', ok: true, res: 'Lo refieres a rehabilitación cardiaca y a la clínica de tabaquismo.' },
          B: { t: 'Aspirina + clopidogrel por 1 mes, atorvastatina 20 mg y betabloqueador; meta de LDL <100', ok: false, res: 'Un mes de doble antiagregación es para alto riesgo de sangrado, la estatina no lo lleva a LDL <55 y, con FEVI 38% y DM, pierde el beneficio de IECA, ARM e iSGLT2.' },
          why: 'Doble antiagregación por 12 meses, estatina de alta intensidad (meta LDL <55) y, con FEVI ≤40%: betabloqueador, IECA o ARA-II, ARM (si hay IC o DM) e iSGLT2.' }
      ] }
  ]
};
