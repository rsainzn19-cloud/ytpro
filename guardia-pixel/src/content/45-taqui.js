// Tema 36 · Taquiarritmias y antiarrítmicos (Cardiología, semana 11)
const T = { topic: 'taqui', subj: 'cardio' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Cardio', vs: 'tu guía', name: 'Guía Cardio · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1KD6KncWKFzExg3jRxPwSSYhywjqoqJN6KhAD_fr6TWk/edit' };

export default {
  lessons: {
    taqui: {
      hook: 'Ante cualquier taquicardia: ¿está estable? Si no, cardioversión. Si sí, mira el QRS (estrecho o ancho) y el ritmo (regular o irregular). Con eso sabes qué es y qué dar.',
      nn: [], yt: 'atrial fibrillation SVT ventricular tachycardia ACLS tachycardia algorithm',
      video: [
        { ch: 'Dos preguntas para cualquier taquicardia', sc: [
          { v: { k: 'title', t: 'Taquiarritmias', s: 'Semana 11 · Cardiología' },
            say: 'Semana once: las taquiarritmias. Cualquier taquicardia se aborda con dos preguntas: está estable o inestable, y cómo es el QRS. Además vas a ver qué circuito produce cada arritmia y dónde la frena cada fármaco.' },
          { v: { k: 'case', t: 'Palpitaciones de 1 día', p: { name: 'Lucía', age: 71, sex: 'M', skin: '#E2B08A', hair: '#B0B0B0', gown: '#F2A0B8' }, text: 'Hipertensa y diabética. Palpitaciones desde ayer, sin dolor ni disnea. Pulso irregular.', vit: { FC: '132', PA: '128/80', SpO2: '96%' } },
            say: 'Lucía tiene setenta y un años, es hipertensa y diabética. Desde ayer siente palpitaciones, sin dolor ni falta de aire. Su pulso es irregular a ciento treinta y dos y la presión de ciento veintiocho sobre ochenta.' },
          { v: { k: 'flow', t: 'Abordaje', steps: ['¿Inestable? (hipotensión, alteración mental, dolor, IC)', 'Sí: cardioversión eléctrica sincronizada', 'No: ECG de 12 derivaciones', 'QRS estrecho o ancho (120 ms)', 'Regular o irregular'] },
            say: 'Primero: ¿está inestable por la taquicardia, con hipotensión, alteración mental, dolor isquémico o falla cardiaca aguda? Entonces cardioversión eléctrica sincronizada. Si está estable, toma un electrocardiograma de doce derivaciones y mira dos cosas: si el QRS es estrecho o ancho, con corte en ciento veinte milisegundos, y si el ritmo es regular o irregular.' },
          { v: { k: 'vs', a: 'QRS estrecho', b: 'QRS ancho', rows: [['Regular', 'Sinusal, TSV, flutter 2:1', 'TV (asúmela), TSV con aberrancia'], ['Irregular', 'FA, flutter variable, TAM', 'FA preexcitada (WPW), torsades']] },
            say: 'Estrecho y regular: taquicardia sinusal, supraventricular o flutter dos a uno. Estrecho e irregular: fibrilación auricular, flutter con bloqueo variable o taquicardia auricular multifocal. Ancho y regular: asume taquicardia ventricular. Ancho e irregular: fibrilación auricular preexcitada o torsades de pointes.' }
        ] },
        { ch: 'Fibrilación auricular', sc: [
          { v: { k: 'mech', t: 'Fibrilación: por qué el pulso es irregular',
              nodes: [{ id: 'ai', l: 'AI dilatada', ic: 'heart', st: 'up', at: [0, 1] }, { id: 'vp', l: 'Venas pulm.', ic: 'vessel', at: [0, 0] },
                { id: 'au', l: 'Fibrila >350', ic: 'heart', st: 'bad', at: [1, 0] }, { id: 'nod', l: 'Nodo AV', ic: 'heart', at: [2, 0] },
                { id: 'rr', l: 'RR irregular', ic: 'gauge', st: 'bad', at: [1, 2] }, { id: 'fc', l: 'FC 132', ic: 'gauge', st: 'up', at: [2, 2] }],
              links: [['ai', 'au'], ['vp', 'au'], ['au', 'nod'], ['nod', 'rr'], ['nod', 'fc']],
              beats: ['ai', 'vp', 'au', 'nod', 'rr', 'fc'],
              block: { at: 'fc', by: 'BB o diltiazem', ic: 'pill' },
              at: [0, 2, 3, 4, 5, 6, 7] },
            say: 'La fibrilación auricular es la arritmia sostenida más común. Años de hipertensión estiraron la aurícula izquierda de Lucía y la llenaron de fibrosis. En esa aurícula enferma, focos junto a las venas pulmonares empiezan a disparar solos. La aurícula ya no se contrae: tiembla a cientos de impulsos por minuto, y por eso no hay onda P. El nodo auriculoventricular funciona como un portero que deja pasar solo algunos impulsos, al azar. Por eso los latidos salen irregularmente irregulares, sin ningún patrón. Y como pasan muchos, la frecuencia de Lucía sube a ciento treinta y dos. El betabloqueador o el diltiazem hacen más estricto al portero: baja la frecuencia, aunque el ritmo siga irregular. Puede ser paroxística, persistente o permanente, y siempre se piden pruebas tiroideas, porque el hipertiroidismo también la causa.' },
          { v: { k: 'range', t: 'Frecuencia en la fibrilación', unit: 'lpm', min: 40, max: 200,
              bands: [[60, 'Lenta', 'info'], [110, 'Meta en reposo', 'ok'], [150, 'Rápida', 'warn'], [200, 'Riesgo inestable', 'bad']],
              stops: [170, 132, 92] },
            say: 'Arriba de ciento cincuenta, la taquicardia por sí sola puede desestabilizar al paciente; si lo hace, va la cardioversión. Lucía llegó a ciento treinta y dos: rápida, pero estable. La meta es menos de ciento diez en reposo, y con metoprolol Lucía baja a noventa y dos.' },
          { v: { k: 'list', t: 'Control de frecuencia: meta menor de 110', items: ['Betabloqueador o diltiazem o verapamilo', 'FEVI reducida: BB, digoxina o amiodarona', 'Evita verapamilo o diltiazem en FEVI reducida'] },
            say: 'Para bajarla: betabloqueador, diltiazem o verapamilo. Si la fracción de expulsión es reducida, betabloqueador, digoxina o amiodarona, y nunca verapamilo ni diltiazem.' },
          { v: { k: 'mech', t: 'Del temblor al trombo: por qué se anticoagula',
              nodes: [{ id: 'qui', l: 'AI no exprime', ic: 'heart', st: 'down', at: [0, 0] }, { id: 'est', l: 'Sangre quieta', ic: 'fluid', at: [1, 0] },
                { id: 'tro', l: 'Trombo', ic: 'platelet', st: 'bad', at: [2, 0] }, { id: 'emb', l: 'Émbolo', ic: 'vessel', at: [2, 1] },
                { id: 'evc', l: 'EVC', ic: 'brain', st: 'bad', at: [2, 2] }],
              links: [['qui', 'est'], ['est', 'tro'], ['tro', 'emb'], ['emb', 'evc']],
              beats: ['qui', 'est', 'tro', 'emb', 'evc'],
              block: { at: 'est>tro', by: 'Apixabán (ACOD)', ic: 'pill' } },
            say: 'Lo más peligroso no es la frecuencia: una aurícula que tiembla ya no exprime su sangre. La sangre se estanca, sobre todo en la orejuela izquierda, un bolsillo ciego de la aurícula. Y la sangre quieta se coagula: ahí se forma un trombo. Un pedazo se suelta y sale por la aorta: es un émbolo. Su destino más temido es el cerebro, donde causa un evento vascular cerebral. El anticoagulante, como el apixabán, impide que se forme el trombo.' },
          { v: { k: 'list', t: 'CHA2DS2-VASc', items: ['C: insuficiencia cardiaca (1)', 'H: hipertensión (1)', 'A2: edad 75 o más (2)', 'D: diabetes (1) · S2: EVC o AIT (2)', 'V: vascular (1) · A: 65 a 74 (1) · Sc: mujer (1)'] },
            say: 'A quién anticoagular se decide con CHA dos DS dos VASc: insuficiencia cardiaca, hipertensión, edad de setenta y cinco o más que vale dos, diabetes, evento vascular cerebral previo que vale dos, enfermedad vascular, edad de sesenta y cinco a setenta y cuatro, y sexo femenino. Se anticoagula con dos o más en hombres o tres o más en mujeres.' },
          { v: { k: 'vs', tab: 1, t: 'Anticoagulante en fibrilación auricular', rows: [['ACOD: apixabán, rivaroxabán', 'Casi toda FA', 'De elección'], ['Warfarina', 'Estenosis mitral mod. a grave o válvula mecánica', 'INR de 2 a 3']] },
            say: 'Los anticoagulantes orales directos, como apixabán y rivaroxabán, son de elección. La warfarina con INR de dos a tres se reserva para la estenosis mitral moderada a grave y las válvulas mecánicas.' },
          { v: { k: 'quiz', q: 'Lucía: 71 años, HTA, DM. ¿CHA2DS2-VASc y anticoagulas?', opts: ['2 puntos: solo vigilar', '4 puntos: apixabán', '3 puntos: aspirina'], a: 1 },
            say: 'Pausa. Lucía tiene setenta y un años, hipertensión y diabetes. ¿Cuál es su puntaje y la anticoagulas?',
            exp: 'Cuatro puntos: hipertensión uno, diabetes uno, edad de sesenta y cinco a setenta y cuatro uno, y mujer uno. Se anticoagula con un anticoagulante oral directo como apixabán. La aspirina no sirve para prevenir embolias en la fibrilación auricular.' },
          { v: { k: 'predict', q: 'FA de 3 días. Si la cardioviertes hoy sin anticoagular, ¿qué arriesgas?', opts: ['Una embolia cerebral', 'Un bloqueo AV completo', 'Ningún riesgo extra'], a: 0,
              then: { k: 'mech', t: 'Cardiovertir tarde: el trombo sale',
                nodes: [{ id: 'dias', l: 'Más de 48 h', ic: 'gauge', at: [0, 0] }, { id: 'tro', l: 'Trombo', ic: 'platelet', st: 'bad', at: [0, 2] },
                  { id: 'rit', l: 'Ritmo vuelve', ic: 'heart', at: [2, 0] }, { id: 'evc', l: 'EVC', ic: 'brain', st: 'bad', at: [2, 2] }],
                links: [['dias', 'tro'], ['rit', 'evc'], ['tro', 'evc']],
                beats: ['dias', 'tro', ['rit', 'evc']],
                block: { at: 'tro', by: 'Anticoagular 3 semanas', ic: 'pill' } } },
            say: 'Predice. Un paciente lleva tres días en fibrilación auricular. Si lo cardioviertes hoy sin anticoagular, ¿qué arriesgas?',
            exp: 'Una embolia cerebral: esa es la razón de la regla de las cuarenta y ocho horas. Con cuarenta y ocho horas o más de fibrilación, ya pudo formarse un trombo en la orejuela. Al volver el ritmo, la aurícula recupera su contracción y puede expulsarlo hacia el cerebro. Por eso, tres semanas de anticoagulación antes, o un eco transesofágico sin trombo, y cuatro semanas después.' },
          { v: { k: 'flow', t: 'Control del ritmo', steps: ['Menos de 48 h: cardioversión', '48 h o más: 3 semanas de anticoagulación antes', 'O eco transesofágico sin trombo', '4 semanas de anticoagulación después', 'Ablación en sintomáticos'] },
            say: 'El control del ritmo, completo: con menos de cuarenta y ocho horas se puede cardiovertir; con más, o si no se sabe, se sigue la regla que acabas de ver. Y la ablación de las venas pulmonares, que aísla los focos que disparan, es opción en sintomáticos.' }
        ] },
        { ch: 'Flutter, TSV y WPW', sc: [
          { v: { k: 'organ', t: 'Flutter: un circuito en la aurícula derecha', stage: 1, ids: ['right-atrium', 'left-ventricle', 'left-atrium', 'right-atrium'],
              ls: ['Circuito a 300 por minuto', 'Ventrículos a 150 (2:1)', 'Trombos: anticoagular', 'Istmo: la ablación cura'] },
            say: 'El flutter auricular es primo de la fibrilación, pero ordenado: un solo circuito. Ese circuito gira en la aurícula derecha, alrededor de la tricúspide, a trescientos por minuto: dientes de sierra en las derivaciones inferiores. El nodo deja pasar uno de cada dos, y los ventrículos van regulares a ciento cincuenta. Las aurículas tampoco se contraen bien y forman trombos: se anticoagula igual que la fibrilación. Y se cura con ablación del istmo cavotricuspídeo, que corta el circuito.' },
          { v: { k: 'mech', t: 'Reentrada nodal: un círculo dentro del nodo',
              nodes: [{ id: 'nod', l: 'Nodo: 2 vías', ic: 'heart', at: [0, 1] }, { id: 'ext', l: 'Extrasístole', ic: 'heart', at: [0, 0] },
                { id: 'len', l: 'Vía lenta ↓', ic: 'vessel', at: [1, 0] }, { id: 'rap', l: 'Vía rápida ↑', ic: 'vessel', st: 'up', at: [1, 2] },
                { id: 'fc', l: 'FC 180 regular', ic: 'gauge', st: 'up', at: [2, 2] }],
              links: [['nod', 'len'], ['ext', 'len'], ['len', 'rap'], ['rap', 'nod'], ['rap', 'fc']],
              beats: ['nod', 'ext', 'len', 'rap', 'fc'],
              block: { at: 'len', by: 'Vagal o adenosina', ic: 'syringe' },
              at: [0, 2, 3, 4, 5, 6] },
            say: 'La supraventricular más común es la reentrada nodal, típica de mujeres jóvenes. Su nodo auriculoventricular tiene dos caminos: uno lento y uno rápido. Un latido adelantado, una extrasístole, llega cuando la vía rápida todavía no se recupera. Entonces el impulso baja por la vía lenta, hacia los ventrículos. Al llegar abajo, la rápida ya se recuperó, y el impulso sube por ella de regreso: se cierra un círculo. Ese círculo gira sin parar: taquicardia regular de ciento cincuenta a doscientos cincuenta, con la P escondida en el QRS. La maniobra vagal o la adenosina bloquean el nodo un instante, rompen el círculo y la taquicardia se corta de golpe.' },
          { v: { k: 'flow', t: 'TSV por reentrada nodal', steps: ['Mujer joven, regular, 150 a 250', 'Maniobra de Valsalva modificada', 'Adenosina 6 mg en bolo rápido', 'Luego 12 mg', 'Prevención o curación: ablación'] },
            say: 'En orden: primero maniobra de Valsalva modificada; si no cede, adenosina seis miligramos en bolo rápido con lavado, y luego doce. Se previene o se cura con ablación.' },
          { v: { k: 'predict', q: 'FA preexcitada (WPW) a 240. Si das verapamilo, ¿qué hace la frecuencia?', opts: ['Baja', 'Sube', 'No cambia'], a: 1,
              then: { k: 'mech', t: 'WPW con FA: el atajo sin freno',
                nodes: [{ id: 'fa', l: 'FA auricular', ic: 'heart', st: 'bad', at: [0, 1] }, { id: 'nod', l: 'Nodo AV frena', ic: 'heart', at: [1, 0] },
                  { id: 'via', l: 'Vía accesoria', ic: 'vessel', st: 'up', at: [1, 2] }, { id: 'ven', l: 'Ventrículo 240', ic: 'heart', st: 'up', at: [2, 1] },
                  { id: 'fv', l: 'FV', ic: 'heart', st: 'bad', at: [2, 2] }],
                links: [['fa', 'nod'], ['fa', 'via'], ['nod', 'ven'], ['via', 'ven'], ['ven', 'fv']],
                beats: ['fa', 'nod', 'via', ['ven', 'fv']],
                block: { at: 'via', by: 'Procainamida', ic: 'syringe' } } },
            say: 'Predice. Un joven con Wolff Parkinson White hace fibrilación auricular a doscientos cuarenta. Si le das verapamilo, ¿qué hace la frecuencia?',
            exp: 'Sube, y puede terminar en fibrilación ventricular. Normalmente, el nodo auriculoventricular frena casi todos los impulsos de la aurícula que fibrila. La vía accesoria no tiene ese freno: deja pasar muchos más, y el QRS sale ancho, irregular y cambiante. Si frenas el nodo con verapamilo, adenosina, betabloqueador o digoxina, todo se va por la vía y el ventrículo puede fibrilar. Lo correcto es la procainamida, que frena la vía accesoria, o la cardioversión.' },
          { v: { k: 'vs', a: 'WPW en sinusal', b: 'FA preexcitada', rows: [['ECG', 'PR corto, onda delta', 'Irregular, QRS ancho y cambiante'], ['Riesgo', '—', 'FV'], ['Tratamiento', 'Ablación de la vía', 'Procainamida o cardioversión'], ['Prohibido', '—', 'Adenosina, BB, verapamilo, digoxina']] },
            say: 'En ritmo sinusal, el Wolff Parkinson White se reconoce por PR corto, onda delta y QRS algo ancho, y se cura con ablación de la vía. En la fibrilación preexcitada: procainamida o cardioversión, y nunca bloqueadores del nodo.' },
          { v: { k: 'quiz', q: 'Joven con taquicardia irregular de QRS ancho a 240 y onda delta en un ECG previo. ¿Qué das?', opts: ['Adenosina IV', 'Procainamida IV', 'Verapamilo IV'], a: 1 },
            say: 'Pausa. Un joven con taquicardia irregular de QRS ancho a doscientos cuarenta, y en un electrocardiograma previo tenía onda delta. ¿Qué das?',
            exp: 'Procainamida o cardioversión eléctrica. Es fibrilación auricular preexcitada. Adenosina, verapamilo, betabloqueadores o digoxina bloquean el nodo y dejan pasar todo por la vía accesoria: puede caer en fibrilación ventricular.' }
        ] },
        { ch: 'QRS ancho: taquicardia ventricular', sc: [
          { v: { k: 'predict', q: 'QRS ancho y regular a 170, estable, con infarto previo. ¿Qué es lo más probable?', opts: ['Taquicardia ventricular', 'TSV con aberrancia', 'Taquicardia sinusal'], a: 0,
              then: { k: 'organ', t: 'TV: el circuito vive en la cicatriz', stage: 2, ids: ['left-coronary', 'ventricular-wall', 'ventricular-wall'],
                ls: ['Infarto previo', 'Cicatriz: circuito de reentrada', 'Nace en el músculo: QRS ancho'] } },
            say: 'Predice. Un hombre con infarto previo llega con taquicardia regular de QRS ancho a ciento setenta, y está estable. ¿Qué es lo más probable?',
            exp: 'Taquicardia ventricular: con infarto previo, la gran mayoría de las taquicardias de QRS ancho lo son. La coronaria que se tapó hace años dejó una cicatriz con islas de músculo vivo. Alrededor de esa cicatriz gira un circuito de reentrada que dispara al ventrículo sin parar. Como el impulso nace en el músculo y no baja por el His, el QRS sale ancho y regular.' },
          { v: { k: 'list', t: 'Asume TV si', items: ['Cardiopatía o infarto previo', 'Disociación AV', 'Latidos de captura o de fusión', 'Concordancia en precordiales', 'QRS muy ancho, eje extremo'] },
            say: 'Por eso, ante una taquicardia regular de QRS ancho, asume ventricular. Lo confirman la disociación auriculoventricular, los latidos de captura o de fusión, la concordancia en precordiales y un QRS muy ancho con eje extremo.' },
          { v: { k: 'vs', tab: 1, t: 'Taquicardia ventricular: qué hacer', rows: [['TV con pulso inestable', 'Cardioversión sincronizada', '—'], ['TV con pulso estable', 'Amiodarona 150 mg IV en 10 min', 'O procainamida'], ['TV sin pulso o FV', 'Desfibrilación, RCP, epinefrina', 'Amiodarona 300 mg tras el 3er choque'], ['Torsades (QT largo)', 'Sulfato de magnesio 2 g IV', 'Corregir K; suspender lo que alarga el QT']] },
            say: 'Con pulso e inestable, cardioversión sincronizada. Con pulso y estable, amiodarona ciento cincuenta miligramos en diez minutos, o procainamida. Sin pulso o en fibrilación ventricular, desfibrilación, reanimación, epinefrina y amiodarona trescientos tras el tercer choque. Y la torsades de pointes, una taquicardia polimorfa con QT largo, se trata con sulfato de magnesio dos gramos, corrigiendo el potasio y suspendiendo macrólidos, quinolonas, haloperidol, ondansetrón y metadona.' },
          { v: { k: 'tip', kind: 'trap', t: 'Taquicardia de QRS ancho estable: NO des verapamilo. Si es TV, puede causar colapso.' },
            say: 'Trampa: dar verapamilo a una taquicardia de QRS ancho porque el paciente está estable. Si es ventricular, puede causar colapso y paro. Ante la duda, trátala como ventricular.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Lucía: final del caso', items: ['ECG: FA a 132, sin preexcitación', 'Metoprolol: FC 92', 'TSH normal; eco con FEVI 58%', 'CHA2DS2-VASc 4: apixabán', 'Ritmo después: 3 semanas de ACO antes'] },
            say: 'Lucía tiene fibrilación auricular sin preexcitación. Con metoprolol baja a noventa y dos. Su TSH es normal y su fracción de expulsión de cincuenta y ocho por ciento. Con CHA dos DS dos VASc de cuatro inicia apixabán. Está estable y controlada, así que se queda con control de frecuencia, y si después se busca el ritmo, será tras tres semanas de anticoagulación.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Cardioversión de urgencia en inestable: sincronizada en FA, flutter, TSV y TV con pulso. Desfibrilación (no sincronizada) en FV y TV sin pulso.' },
            say: 'Perla: la cardioversión se sincroniza con el QRS en fibrilación, flutter, supraventricular y ventricular con pulso. En fibrilación ventricular y ventricular sin pulso se desfibrila sin sincronizar.' },
          { v: { k: 'mnemo', t: 'Inestable → electricidad · Estable → ancho o estrecho, regular o irregular', d: 'FA: frecuencia + CHA2DS2-VASc. TSV: vagal → adenosina. WPW con FA: procainamida. TV estable: amiodarona. Torsades: magnesio.' },
            say: 'Llévate esto: inestable, electricidad; estable, mira el QRS. Fibrilación, frecuencia y anticoagulación; supraventricular, vagal y adenosina; preexcitada, procainamida; ventricular, amiodarona; torsades, magnesio. Ahora mueve el simulador de ECG de taquicardias en el taller.' }
        ] }
      ],
      sections: [
        { h: 'Abordaje inicial', html: `
<ol>
<li>¿Inestable por la taquicardia? (hipotensión, alteración mental, choque, dolor isquémico, IC aguda; FC casi siempre &gt;150) → <b>cardioversión eléctrica sincronizada</b>.</li>
<li>Estable: ECG de 12 derivaciones. <b>QRS estrecho o ancho</b> (≥120 ms) y <b>regular o irregular</b>.</li>
<li>Descartar causas: hipoxia, fiebre, hipovolemia, dolor, tirotoxicosis, anemia, fármacos, electrolitos.</li>
</ol>
<div class="tablewrap"><table class="mini">
<tr><th></th><th>Regular</th><th>Irregular</th></tr>
<tr><td><b>Estrecho</b></td><td>Taquicardia sinusal, TSV (reentrada nodal, AVRT), flutter 2:1, taquicardia auricular</td><td><b>FA</b>, flutter con bloqueo variable, taquicardia auricular multifocal (EPOC)</td></tr>
<tr><td><b>Ancho</b></td><td><b>TV</b> (asúmela), TSV con aberrancia</td><td>FA con preexcitación (WPW) o con bloqueo de rama, TV polimórfica/torsades</td></tr>
</table></div>` },
        { h: 'Fibrilación auricular', html: `
<ul>
<li>La arritmia sostenida más común. Ondas f, <b>RR irregularmente irregular</b>, sin P. Causas: HTA, cardiopatía (valvular, isquémica, IC), <b>hipertiroidismo</b> (pide TSH), alcohol (“corazón de fin de semana”), apnea, EPOC, cirugía, TEP. Tipos: paroxística (&lt;7 d), persistente (&gt;7 d), permanente.</li>
<li><b>Frecuencia</b> (meta &lt;110 en reposo): betabloqueador o diltiazem/verapamilo; <b>digoxina o amiodarona si hay IC con FEVI reducida</b> o hipotensión (evita calcioantagonistas no DHP en FEVI reducida).</li>
<li><b>Anticoagulación</b> según <b>CHA₂DS₂-VASc</b> (IC, HTA, edad ≥75 [2], DM, EVC/AIT [2], enfermedad vascular, edad 65–74, sexo femenino): ≥2 hombres / ≥3 mujeres → anticoagular; 1 (hombre) → considerar. <b>DOAC</b> (apixabán, rivaroxabán, dabigatrán, edoxabán) de elección; <b>warfarina</b> en <b>estenosis mitral moderada-grave</b> (INR 2–3) <b>o válvula mecánica</b> (INR 2–3 en la aórtica sin factores de riesgo; 2.5–3.5 en la mitral). HAS-BLED estima el sangrado; no contraindica.</li>
<li><b>Ritmo</b>: cardioversión (eléctrica o farmacológica) si &lt;48 h; si ≥48 h o tiempo desconocido → <b>3 semanas de anticoagulación antes</b> (o eco transesofágico sin trombo) y <b>4 semanas después</b>. Antiarrítmicos: flecainida/propafenona (corazón sano), amiodarona (cardiopatía estructural/IC), sotalol, dronedarona. <b>Ablación</b> de venas pulmonares en sintomáticos; mejora pronóstico en IC.</li>
<li>Inestable → cardioversión sincronizada (bifásico: 200 J según la AHA 2025; antes, 120–200 J) + heparina.</li>
</ul>` },
        { h: 'Flutter y taquicardias supraventriculares', html: `
<ul>
<li><b>Flutter</b>: ondas F en “dientes de sierra” (DII, DIII, aVF), auricular ~300, ventricular típicamente <b>150 (2:1)</b>. Se anticoagula igual que la FA. Curativo: <b>ablación del istmo cavotricuspídeo</b>.</li>
<li><b>Reentrada nodal (TRNAV)</b>: la TSV más común; mujer joven, regular, 150–250, P escondida, “signo de la rana” en el cuello. <b>Maniobras vagales</b> (Valsalva modificada) → <b>adenosina 6 mg, luego 12 mg</b> en bolo rápido con lavado → BB o calcioantagonista. Prevención o curación: ablación.</li>
<li><b>WPW</b>: vía accesoria (haz de Kent): <b>PR corto, onda delta, QRS ancho</b>. Taquicardia ortodrómica (QRS estrecho) se trata como TSV; <b>FA preexcitada</b> → <b>procainamida o cardioversión</b>, nunca bloqueadores del nodo. Curación: ablación.</li>
<li><b>Taquicardia auricular multifocal</b>: ≥3 morfologías de P; EPOC, hipoxemia, teofilina → tratar la causa, Mg, verapamilo (evita BB en broncoespasmo).</li>
</ul>` },
        { h: 'Taquicardias de QRS ancho', html: `
<ul>
<li>Asume <b>TV</b> (sobre todo con cardiopatía o infarto previo). Datos de TV: disociación AV, latidos de captura o de fusión, concordancia en precordiales, QRS muy ancho, eje extremo.</li>
<li>TV con pulso <b>inestable</b> → cardioversión sincronizada. <b>Estable</b> → <b>amiodarona</b> 150 mg IV en 10 min (o procainamida). Sin pulso → <b>desfibrilación</b>, RCP, epinefrina; amiodarona 300 mg tras el 3er choque.</li>
<li><b>Torsades de pointes</b> (TV polimórfica con <b>QT largo</b>): <b>sulfato de magnesio 2 g IV</b>, corregir K, suspender fármacos que alargan el QT (macrólidos, quinolonas, haloperidol, ondansetrón, antiarrítmicos IA/III, metadona); marcapasos o isoproterenol si es dependiente de pausas.</li>
<li><b>FV</b>: desfibrilación inmediata (no sincronizada).</li>
<li>Prevención de muerte súbita: <b>DAI</b> tras paro por TV/FV sin causa reversible o FEVI ≤35 %.</li>
</ul>` },
        { h: 'Antiarrítmicos (Vaughan Williams)', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Clase</th><th>Mecanismo</th><th>Ejemplos</th><th>Pistas</th></tr>
<tr><td><b>I</b></td><td>Bloquean canales de Na</td><td>IA procainamida · IB lidocaína · IC flecainida, propafenona</td><td>IC: no en cardiopatía estructural (CAST)</td></tr>
<tr><td><b>II</b></td><td>Betabloqueadores</td><td>Metoprolol, esmolol</td><td>Control de frecuencia</td></tr>
<tr><td><b>III</b></td><td>Bloquean canales de K (alargan QT)</td><td>Amiodarona, sotalol, dofetilida, ibutilida</td><td>Amiodarona: tiroides, pulmón, hígado, piel azulada, córnea</td></tr>
<tr><td><b>IV</b></td><td>Calcioantagonistas no DHP</td><td>Verapamilo, diltiazem</td><td>No en FEVI reducida ni WPW con FA</td></tr>
<tr><td>Otros</td><td>—</td><td>Adenosina, digoxina, magnesio</td><td>Digoxina: náusea, visión amarilla, TAV con bloqueo</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Taquicardia regular estrecha a 180 en mujer joven, estable → <b>vagales → adenosina</b>.</li>
<li>FA rápida con PA 70/40 → <b>cardioversión sincronizada</b>.</li>
<li>FA estable de 3 días → control de frecuencia + anticoagulación 3 semanas antes de cardiovertir (o ETE).</li>
<li>FA en estenosis mitral → <b>warfarina</b>.</li>
<li>FA irregular de QRS ancho a 250 en joven → WPW → <b>procainamida</b>.</li>
<li>TV polimórfica con QT largo → <b>magnesio</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'CHA₂DS₂-VASc', d: 'C: IC · H: HTA · A₂: edad ≥75 (2) · D: DM · S₂: EVC/AIT (2) · V: enfermedad vascular · A: 65–74 · Sc: sexo femenino. Anticoagula con ≥2 (hombre) o ≥3 (mujer).' },
      pearl: 'Pide TSH en toda FA nueva: el hipertiroidismo es causa reversible y el betabloqueador controla ambos.',
      trap: 'En FA con WPW no bloquees el nodo AV (adenosina, BB, calcioantagonistas, digoxina, ni amiodarona IV): puedes desencadenar FV. Procainamida o cardioversión.',
      guide: [
        'ESC 2024 de FA: CHA₂DS₂-VA (sin el punto del sexo femenino) para decidir anticoagulación; ≥2 → anticoagular. Tu examen puede usar la versión clásica con sexo.',
        'AHA 2020: la amiodarona en paro va 300 mg y luego 150 mg; la lidocaína es alternativa.',
        'Cardiovertir sin anticoagular antes: FA de &lt;48 h según la AHA 2023 (la regla que usa la app); la ESC 2024 bajó el corte a &lt;24 h.'
      ],
      refs: [
        'Van Gelder IC, et al. 2024 ESC Guidelines for the management of atrial fibrillation. Eur Heart J 2024.',
        'Brugada J, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J 2020.',
        'Panchal AR, et al. 2020 AHA Guidelines: Adult advanced life support. Circulation 2020.',
        'Zeppenfeld K, et al. 2022 ESC Guidelines for ventricular arrhythmias and prevention of sudden cardiac death. Eur Heart J 2022.'
      ]
    }
  },

  guias: {
    taqui: { src: SRC,
      puntos: [
        'FA: la arritmia sostenida más común; focos ectópicos en venas pulmonares; ondas f y RR irregularmente irregular; pide TSH y eco.',
        'Agudo: control de frecuencia con BB o calcioantagonista; cardioversión si está inestable. Crónico: antiarrítmicos IC (corazón sano), amiodarona (IC o HVI), clase III (coronaria).',
        'Cardioversión de FA ≥48 h: anticoagular 3 semanas antes y 4 después, o ETE para descartar trombo.',
        'Taquicardia auricular multifocal: ≥3 morfologías de P (EPOC); no BB en enfermedad pulmonar.',
        'Torsades: QT largo; magnesio IV, isoproterenol, lidocaína.'
      ],
      ojo: ['En el control crónico de la FA, la <b>ablación</b> ya no es solo “ablate and pace”: el aislamiento de venas pulmonares es opción de primera línea en pacientes seleccionados (ESC 2024).'],
      cards: [['Ablación de FA', 'Aislamiento de venas pulmonares con catéter']] }
  },

  cards: [
    ['Taquicardia inestable', 'Cardioversión eléctrica sincronizada'],
    ['TV sin pulso o FV', 'Desfibrilación (no sincronizada) y RCP'],
    ['TSV estable: primer paso', 'Maniobras vagales'],
    ['Adenosina en TSV', '6 mg en bolo rápido, luego 12 mg'],
    ['TSV más común', 'Taquicardia por reentrada nodal'],
    ['FA en ECG', 'Sin P, ondas f, RR irregularmente irregular'],
    ['Flutter típico', 'Dientes de sierra en DII, DIII, aVF; FC ventricular ~150'],
    ['CHA₂DS₂-VASc: qué vale 2', 'Edad ≥75 y EVC/AIT previo'],
    ['FA: anticoagulante de elección', 'DOAC (salvo estenosis mitral moderada-grave o válvula mecánica → warfarina)'],
    ['FA ≥48 h: antes de cardiovertir', 'Anticoagular 3 semanas (o ETE sin trombo) y 4 semanas después'],
    ['FA con FEVI reducida: control de frecuencia', 'Betabloqueador, digoxina o amiodarona (no diltiazem/verapamilo)'],
    ['WPW en ECG', 'PR corto, onda delta, QRS ancho'],
    ['FA preexcitada (WPW)', 'Procainamida o cardioversión; nunca bloqueadores del nodo'],
    ['TV estable', 'Amiodarona 150 mg IV'],
    ['Torsades de pointes', 'Sulfato de magnesio 2 g IV'],
    ['Taquicardia auricular multifocal', '≥3 morfologías de P; EPOC'],
    ['Efectos de la amiodarona', 'Hipo/hipertiroidismo, fibrosis pulmonar, hepatitis, piel azul-gris, depósitos corneales']
  ],

  questions: [
    q({ id: 'taqui-01', dif: 1, stem: 'Mujer de 28 años con palpitaciones de inicio súbito. FC 190 regular, QRS estrecho, PA 118/76. ¿Primer paso?', opts: ['Adenosina 6 mg IV en bolo', 'Maniobra de Valsalva modificada', 'Cardioversión eléctrica sincronizada', 'Amiodarona 150 mg IV', 'Verapamilo 5 mg IV'], ans: 1,
      exp: 'TSV estable: primero maniobras vagales (Valsalva modificada); si fallan, adenosina 6 mg y luego 12 mg.', why: ['La adenosina 6 mg es el siguiente paso si fallan las vagales; en TSV estable primero se intentan las maniobras.', '', 'La cardioversión se reserva para TSV con inestabilidad; esta paciente tiene PA de 118/76 y está estable.', 'La amiodarona no es de primera línea en TSV por reentrada; se usa en taquicardias de QRS ancho o con cardiopatía.', 'El verapamilo es alternativa cuando fallan las vagales y la adenosina; no es el primer paso.'], ref: 'ESC 2019 TSV' }),
    q({ id: 'taqui-02', dif: 2, stem: 'Paciente con FA de respuesta rápida (170 lpm), PA 72/40 y confusión. ¿Conducta?', opts: ['Diltiazem 20 mg IV en 2 minutos', 'Cardioversión eléctrica sincronizada', 'Anticoagular 3 semanas y luego cardiovertir', 'Digoxina oral con dosis de carga', 'Adenosina 6 mg IV en bolo rápido'], ans: 1,
      exp: 'Taquiarritmia con inestabilidad hemodinámica: cardioversión sincronizada inmediata (con heparina), sin esperar anticoagulación.', why: ['El diltiazem baja aún más la PA y no corrige de inmediato la inestabilidad; sirve para la FA estable.', '', 'Esperar tres semanas solo aplica al paciente estable; con hipotensión y confusión se cardiovierte de inmediato.', 'La digoxina oral tarda horas en controlar la frecuencia y no resuelve la inestabilidad hemodinámica.', 'La adenosina no termina la FA porque el circuito no depende del nodo AV; solo la frena de forma transitoria.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-03', dif: 2, stem: 'Hombre de 70 años con HTA y DM, FA permanente, sin otras enfermedades. ¿CHA₂DS₂-VASc y conducta?', opts: ['1: aspirina 100 mg diarios', '3: anticoagular con DOAC', '2: aspirina más clopidogrel', '4: warfarina con INR 2–3', '0: sin antitrombótico'], ans: 1,
      exp: 'Edad 65–74 (1) + HTA (1) + DM (1) = 3: anticoagulación oral, de preferencia DOAC.', why: ['La puntuación es 3 (edad 65–74, HTA y DM) y la aspirina ya no se recomienda para prevenir EVC en FA.', '', 'La puntuación real es 3, no 2, y la doble antiagregación protege menos que el anticoagulante con sangrado similar.', 'Suma 3, no 4: los 2 puntos de edad son para 75 años o más; además se prefiere un DOAC a la warfarina.', 'Tiene tres factores (edad 65–74, HTA y DM), así que no puntúa cero y sí requiere anticoagulación.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-04', dif: 2, stem: 'Mujer con estenosis mitral reumática moderada que desarrolla FA. ¿Qué anticoagulante?', opts: ['Apixabán 5 mg cada 12 h', 'Warfarina con INR de 2–3', 'Aspirina 100 mg al día', 'Rivaroxabán 20 mg al día', 'Clopidogrel 75 mg al día'], ans: 1,
      exp: 'En FA con estenosis mitral moderada-grave o válvula mecánica, los DOAC no están indicados: warfarina.', why: ['Los DOAC como el apixabán no están indicados en FA con estenosis mitral reumática moderada a grave; se usa warfarina.', '', 'La aspirina no previene adecuadamente el EVC en FA y el riesgo embólico con estenosis mitral es muy alto.', 'En FA con cardiopatía reumática el rivaroxabán fue inferior a la warfarina (INVICTUS); los DOAC no se usan aquí.', 'Un antiagregante no sustituye al anticoagulante; la estenosis mitral con FA tiene un riesgo embólico muy alto.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-05', dif: 2, stem: 'Paciente estable con FA de 4 días de evolución, no anticoagulado, en quien se busca ritmo sinusal. ¿Qué haces?', opts: ['Cardioversión inmediata con heparina', 'Anticoagular 3 semanas antes y 4 después', 'Aspirina 3 semanas antes y 4 después', 'Cardioversión farmacológica sin anticoagular', 'Ablación de venas pulmonares inmediata'], ans: 1,
      exp: 'FA ≥48 h: riesgo de trombo auricular; anticoagular 3 semanas antes o descartar trombo con ETE, y 4 semanas después de la cardioversión.', why: ['Con 4 días de FA puede haber trombo auricular; la heparina en el momento no evita la embolia sin ETE previa.', '', 'La aspirina no protege contra la embolia al cardiovertir; se requiere anticoagulación efectiva antes y después.', 'El riesgo embólico es igual si la cardioversión es farmacológica o eléctrica; ambas exigen anticoagular antes.', 'La ablación es control del ritmo a largo plazo, no la conducta inicial, y también exige anticoagulación previa.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-06', dif: 2, stem: 'Paciente con FA rápida y FEVI de 25 %, PA 104/68. ¿Qué evitas para controlar la frecuencia?', opts: ['Metoprolol', 'Digoxina', 'Diltiazem', 'Amiodarona', 'Bisoprolol'], ans: 2,
      exp: 'El diltiazem y el verapamilo son inotrópicos negativos y descompensan la IC con FEVI reducida.', why: ['El metoprolol succinato es betabloqueador útil en FEVI reducida; con PA de 104/68 puede usarse con cuidado.', 'La digoxina controla la frecuencia sin deprimir la contractilidad; es útil en FA con FEVI reducida.', '', 'La amiodarona puede controlar la frecuencia en FA con FEVI reducida cuando otros fármacos no bastan.', 'El bisoprolol es betabloqueador de elección en FEVI reducida y controla la frecuencia de la FA.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-07', dif: 3, stem: 'Joven de 22 años con palpitaciones. ECG: taquicardia irregular a 260 lpm con QRS anchos de morfología variable. ECG previo: PR corto y onda delta. PA 110/70. ¿Tratamiento?', opts: ['Adenosina IV', 'Verapamilo IV', 'Procainamida IV', 'Digoxina IV', 'Metoprolol IV'], ans: 2,
      exp: 'FA preexcitada en WPW: bloquear el nodo favorece la conducción por la vía accesoria y puede causar FV. Procainamida (o cardioversión si se inestabiliza); después ablación.', why: ['La adenosina bloquea el nodo AV y favorece la conducción por la vía accesoria; puede precipitar FV en FA preexcitada.', 'El verapamilo bloquea el nodo y puede acelerar la conducción por la vía accesoria hasta FV; está contraindicado.', '', 'La digoxina acorta el periodo refractario de la vía accesoria y bloquea el nodo; puede desencadenar FV.', 'El betabloqueador IV frena el nodo AV y favorece la conducción por la vía accesoria, con riesgo de FV.'], ref: 'ESC 2019 TSV' }),
    q({ id: 'taqui-08', dif: 2, stem: 'Paciente con infarto previo y taquicardia regular de QRS ancho a 160, PA 120/80, sin síntomas graves. ¿Tratamiento?', opts: ['Verapamilo 5 mg IV en 2 min', 'Amiodarona 150 mg IV en 10 min', 'Diltiazem 20 mg IV en 2 min', 'Digoxina 0.5 mg IV en bolo', 'Desfibrilación no sincronizada a 200 J'], ans: 1,
      exp: 'Taquicardia de QRS ancho en cardiópata = TV hasta demostrar lo contrario. Estable: amiodarona (o procainamida); si se inestabiliza, cardioversión.', why: ['El verapamilo puede causar colapso hemodinámico en TV; en QRS ancho de un cardiópata está contraindicado.', '', 'El diltiazem, como el verapamilo, es inotrópico negativo y puede precipitar colapso si la taquicardia es TV.', 'La digoxina no termina la TV y tarda horas; se usa para controlar la frecuencia en FA.', 'La descarga no sincronizada es para TV sin pulso o FV; con pulso y estable se usa fármaco o cardioversión sincronizada.'], ref: 'AHA 2020' }),
    q({ id: 'taqui-09', dif: 2, stem: 'Paciente con QTc de 560 ms tras recibir azitromicina y haloperidol, que presenta TV polimórfica que cambia de eje. ¿Tratamiento?', opts: ['Amiodarona 150 mg IV', 'Sulfato de magnesio 2 g IV', 'Procainamida 20–50 mg/min IV', 'Sotalol 1.5 mg/kg IV', 'Adenosina 6 mg IV'], ans: 1,
      exp: 'Torsades de pointes: magnesio IV, corregir K, suspender los fármacos que alargan el QT. Amiodarona, procainamida y sotalol alargan aún más el QT.', why: ['La amiodarona alarga aún más el QT y puede perpetuar la torsade; se evita en QT largo.', '', 'La procainamida es antiarrítmico clase IA que alarga el QT; agravaría la torsade de pointes.', 'El sotalol tiene efecto clase III y alarga el QT; está contraindicado en torsade de pointes.', 'La adenosina actúa sobre el nodo AV y no tiene efecto en una TV polimórfica de origen ventricular.'], ref: 'AHA 2020' }),
    q({ id: 'taqui-10', dif: 1, stem: 'Paciente en paro con FV en el monitor. ¿Qué haces primero?', opts: ['Amiodarona 300 mg IV', 'Desfibrilación inmediata', 'Cardioversión sincronizada', 'Epinefrina 1 mg IV', 'Atropina 1 mg IV'], ans: 1,
      exp: 'En FV o TV sin pulso lo primero es desfibrilar de inmediato y seguir con RCP de alta calidad; epinefrina tras el segundo choque y amiodarona 300 mg tras el tercero.', why: ['La amiodarona 300 mg se da después del tercer choque en FV refractaria, no antes de desfibrilar.', '', 'La FV no tiene QRS organizados para sincronizar; la descarga sincronizada no se dispararía o se retrasaría.', 'La epinefrina se da después del segundo choque en ritmos desfibrilables; lo primero es desfibrilar.', 'La atropina es para bradicardia sintomática con pulso y no tiene papel en el paro por FV.'], ref: 'AHA 2020' }),
    q({ id: 'taqui-11', dif: 2, stem: 'ECG: ondas en dientes de sierra en DII, DIII y aVF y FC ventricular de 150 regular. ¿Diagnóstico y tratamiento definitivo?', opts: ['FA; aislamiento de venas pulmonares', 'Flutter auricular; ablación del istmo', 'TRNAV; ablación de la vía lenta', 'TV; desfibrilador implantable', 'Taquicardia auricular focal; ablación del foco'], ans: 1,
      exp: 'Ondas F en dientes de sierra en DII, DIII y aVF con FC ventricular regular de 150 = flutter típico con conducción 2:1. Se anticoagula como la FA; la ablación del istmo cavotricuspídeo es curativa.', why: ['La FA no tiene ondas organizadas en dientes de sierra y su respuesta ventricular es irregular, no regular a 150.', '', 'La reentrada nodal no muestra ondas F; las P suelen quedar ocultas en el QRS o justo después.', 'La TV tiene QRS ancho y no produce ondas auriculares en dientes de sierra.', 'La taquicardia auricular focal tiene P discretas con línea isoeléctrica entre ellas, no ondas en dientes de sierra.'], ref: 'ESC 2019 TSV' }),
    q({ id: 'taqui-12', dif: 2, stem: 'Paciente con EPOC exacerbado. ECG: taquicardia irregular con al menos 3 morfologías distintas de P. ¿Diagnóstico?', opts: ['Fibrilación auricular', 'Taquicardia auricular multifocal', 'Flutter auricular con bloqueo variable', 'Marcapasos auricular migratorio', 'Taquicardia sinusal con extrasístoles'], ans: 1,
      exp: 'TAM: ≥3 morfologías de P con PR variable, asociada a EPOC e hipoxemia. Se trata la causa; verapamilo si hace falta.', why: ['En la FA no hay ondas P sino ondas f caóticas; aquí se ven P bien definidas con tres morfologías.', '', 'El flutter con bloqueo variable es irregular, pero muestra ondas F en dientes de sierra, no P de distintas morfologías.', 'El marcapasos migratorio también tiene tres o más morfologías de P, pero con FC menor de 100 lpm.', 'En la taquicardia sinusal con extrasístoles predomina una sola morfología de P; aquí alternan al menos tres.'], ref: 'ESC 2019 TSV' }),
    q({ id: 'taqui-13', dif: 2, stem: 'Paciente en tratamiento crónico con amiodarona que presenta tos seca, disnea e infiltrados intersticiales. ¿Qué sospechas?', opts: ['Neumonía atípica por Mycoplasma', 'Toxicidad pulmonar farmacológica', 'Insuficiencia cardiaca descompensada', 'Tromboembolia pulmonar', 'Fibrosis pulmonar idiopática'], ans: 1,
      exp: 'La amiodarona causa neumonitis/fibrosis pulmonar; también alteraciones tiroideas, hepatitis, fotosensibilidad y depósitos corneales.', why: ['La neumonía atípica daría fiebre y un cuadro infeccioso agudo; el uso crónico de amiodarona orienta a toxicidad del fármaco.', '', 'La IC puede dar disnea e infiltrados, pero no se describen datos de congestión y el uso crónico de amiodarona es la pista.', 'La TEP da disnea súbita con radiografía casi normal, no tos seca con infiltrados intersticiales.', 'La fibrosis pulmonar idiopática es un diagnóstico de exclusión; antes hay que descartar fármacos neumotóxicos como la amiodarona.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-14', dif: 2, stem: 'Mujer de 35 años con FA paroxística sintomática, corazón estructuralmente normal. ¿Qué antiarrítmico es de elección para control del ritmo?', opts: ['Flecainida o propafenona', 'Amiodarona oral de mantenimiento', 'Digoxina o verapamilo', 'Quinidina o disopiramida', 'Mexiletina o lidocaína'], ans: 0,
      exp: 'Los antiarrítmicos IC son de elección en corazón sano (sin isquemia ni IC). Se contraindican con cardiopatía estructural.', why: ['', 'La amiodarona es eficaz pero muy tóxica; se reserva para cardiopatía estructural o IC, no para un corazón sano.', 'Digoxina y verapamilo solo controlan la frecuencia; no son antiarrítmicos para mantener el ritmo sinusal.', 'La quinidina se asoció a mayor mortalidad y los clase IA ya no son de elección en FA por su toxicidad.', 'Mexiletina y lidocaína son clase IB, útiles en arritmias ventriculares; no sirven para la FA.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-15', dif: 1, stem: '¿Qué estudio pides en todo paciente con FA de reciente diagnóstico para buscar una causa reversible?', opts: ['Dímero D', 'TSH', 'Procalcitonina', 'Ácido úrico', 'Amilasa'], ans: 1,
      exp: 'El hipertiroidismo es una causa reversible de FA, por eso se pide TSH a todos; el estudio inicial incluye además ecocardiograma, electrolitos y función renal y hepática.', why: ['El dímero D no es rutinario en FA y suele elevarse de forma inespecífica; no busca una causa reversible.', '', 'La procalcitonina orienta a infección bacteriana; solo se pide si hay sospecha de sepsis, no de rutina.', 'El ácido úrico no es una causa reversible de FA ni forma parte del estudio inicial recomendado.', 'La amilasa estudia pancreatitis; no tiene relación con el estudio etiológico de la FA.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-16', dif: 2, stem: 'Hombre de 45 años que tras una fiesta presenta FA. ¿Cómo se llama este cuadro?', opts: ['Síndrome de Brugada', 'Corazón de fin de semana', 'Síndrome de Wellens', 'Síndrome de QT largo', 'Miocardiopatía alcohólica'], ans: 1,
      exp: 'El corazón de fin de semana (holiday heart) es la FA desencadenada por ingesta aguda de alcohol en personas sin cardiopatía; suele revertir espontáneamente al suspender el alcohol.', why: ['El Brugada es una canalopatía con elevación del ST en V1–V2 y riesgo de FV, no FA tras beber.', '', 'El Wellens son T invertidas profundas en V2–V3 por estenosis crítica de la descendente anterior.', 'El QT largo predispone a torsade de pointes, no a FA desencadenada por alcohol.', 'La miocardiopatía alcohólica es dilatada por consumo crónico; aquí es una FA aguda tras una fiesta, sin cardiopatía.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-17', dif: 2, stem: 'Paciente con TSV que no cede con vagales. Se aplican 6 mg de adenosina sin respuesta. ¿Siguiente paso?', opts: ['Adenosina 12 mg en bolo rápido', 'Cardioversión sincronizada inmediata', 'Amiodarona 150 mg IV en 10 min', 'Digoxina 0.5 mg IV en bolo', 'Adenosina 6 mg en segundo bolo'], ans: 0,
      exp: 'Se da una segunda dosis de 12 mg (puede repetirse). Si falla: BB o calcioantagonista; cardioversión si se inestabiliza.', why: ['', 'La cardioversión se reserva para TSV inestable o refractaria; este paciente sigue estable.', 'La amiodarona no es de primera línea en TSV; antes se repite la adenosina y luego BB o calcioantagonista.', 'La digoxina tarda en actuar y no se usa para terminar una TSV aguda.', 'Si 6 mg no funcionaron, la segunda dosis se aumenta a 12 mg; repetir la misma dosis solo retrasa la conversión.'], ref: 'ESC 2019 TSV' }),
    q({ id: 'taqui-18', dif: 3, stem: 'Paciente con FA y CHA₂DS₂-VASc 4 que no puede recibir anticoagulación por sangrados graves recurrentes. ¿Qué opción reduce el riesgo de EVC?', opts: ['Aspirina con clopidogrel indefinido', 'Oclusión de la orejuela izquierda', 'Ablación del nodo AV con marcapasos', 'Aislamiento de venas pulmonares', 'Apixabán a dosis reducida de 2.5 mg'], ans: 1,
      exp: 'En FA con riesgo embólico alto y contraindicación de anticoagulación a largo plazo, el cierre percutáneo de la orejuela izquierda, donde se forma la mayoría de los trombos, reduce el riesgo de EVC.', why: ['La doble antiagregación sangra casi tanto como el anticoagulante y protege menos; no es alternativa con sangrados graves.', '', 'La ablación del nodo AV controla la frecuencia, pero no reduce el riesgo de embolia de la FA.', 'El aislamiento de venas pulmonares controla el ritmo, pero no elimina el riesgo de EVC ni sustituye la anticoagulación.', 'Una dosis reducida de DOAC sigue siendo anticoagulación y no es opción con sangrados graves recurrentes.'], ref: 'ESC 2024 FA' }),
    q({ id: 'taqui-19', dif: 2, stem: 'Paciente con taquicardia regular a 150 y ondas que parecen “dientes de sierra”. Se da adenosina y transitoriamente aparecen claramente las ondas F sin QRS. ¿Qué revela la adenosina?', opts: ['Reentrada nodal (TRNAV)', 'Flutter auricular 2:1', 'Taquicardia ventricular', 'Fibrilación auricular', 'Taquicardia sinusal'], ans: 1,
      exp: 'La adenosina no termina el flutter (circuito auricular), pero al bloquear el nodo deja ver las ondas F: útil como prueba diagnóstica.', why: ['La reentrada nodal usa el nodo AV y la adenosina la termina; aquí la actividad auricular sigue y solo desaparecen los QRS.', '', 'La TV no depende del nodo AV, no muestra ondas auriculares en sierra y la adenosina no la desenmascara así.', 'En la FA se verían ondas f finas y desorganizadas, no ondas F regulares en dientes de sierra.', 'En la taquicardia sinusal aparecerían ondas P sinusales normales, no ondas F en dientes de sierra.'], ref: 'ESC 2019 TSV' }),
    q({ id: 'taqui-20', dif: 2, stem: 'Paciente que sobrevivió a un paro por FV sin causa reversible (no infarto agudo). ¿Prevención secundaria?', opts: ['Amiodarona oral crónica', 'Desfibrilador implantable', 'Betabloqueador a dosis plenas', 'Marcapasos bicameral', 'Chaleco desfibrilador portátil'], ans: 1,
      exp: 'Tras un paro por FV o TV sin causa reversible, el DAI es la prevención secundaria de elección: reduce la mortalidad frente a los antiarrítmicos (AVID).', why: ['La amiodarona sola es inferior al DAI para prevenir muerte súbita; se usa como complemento si hay descargas.', '', 'El betabloqueador es tratamiento coadyuvante, pero no evita la muerte súbita por FV como lo hace el DAI.', 'El marcapasos trata bradicardias; no detecta ni termina una FV.', 'El chaleco desfibrilador es un puente temporal cuando el riesgo puede ser transitorio; aquí la indicación es definitiva.'], ref: 'ESC 2022 arritmias ventriculares' }),
    { topic: 'taqui', subj: 'cardio', id: 'taqui-21', dif: 3, stem: 'Hombre de 66 años con infarto anterior hace 3 años y FEVI de 35 %, tratado con sacubitrilo/valsartán, bisoprolol, espironolactona y dapagliflozina. Tiene episodios de FA paroxística de varias horas con palpitaciones y disnea, pese a una FC controlada. Hoy está en ritmo sinusal a 64 lpm, PA 112/70 mmHg, sin congestión. Se decide control del ritmo con un antiarrítmico oral. ¿Cuál es el fármaco indicado?', opts: ['Flecainida oral', 'Propafenona oral', 'Verapamilo oral', 'Amiodarona oral', 'Digoxina oral'], ans: 3,
      exp: 'Con cardiopatía estructural (infarto previo y FEVI de 35 %), los antiarrítmicos IC como flecainida y propafenona son proarrítmicos y aumentan la mortalidad. La amiodarona es el antiarrítmico seguro en insuficiencia cardiaca; vigila tiroides, pulmón e hígado. La ablación de venas pulmonares es otra opción que mejora el pronóstico en IC.', why: ['La flecainida aumenta la mortalidad con infarto previo o cardiopatía estructural (estudio CAST); se reserva para corazón sano.', 'La propafenona también es clase IC y está contraindicada tras un infarto y con FEVI reducida.', 'El verapamilo no mantiene el ritmo sinusal y, por ser inotrópico negativo, está contraindicado con FEVI reducida.', '', 'La digoxina solo controla la frecuencia; no previene las recurrencias de FA ni mantiene el ritmo sinusal.'], ref: 'ESC 2024 FA' },
    { topic: 'taqui', subj: 'cardio', id: 'taqui-22', dif: 3, stem: 'Mujer de 58 años con FA paroxística detectada hace 1 mes, sin otras enfermedades. PA 118/74 mmHg, FC 76 lpm con metoprolol. Ecocardiograma: FEVI de 62 %, sin valvulopatía. TSH, glucosa y función renal normales. No tiene antecedente de EVC, diabetes, hipertensión, insuficiencia cardiaca ni enfermedad vascular. ¿Cuál es la conducta para prevenir embolias?', opts: ['No anticoagular y recalcular el riesgo en cada revisión', 'Apixabán 5 mg cada 12 horas de forma indefinida', 'Aspirina 100 mg al día como alternativa al anticoagulante', 'Warfarina con meta de INR de 2 a 3', 'Cierre percutáneo de la orejuela izquierda'], ans: 0,
      exp: 'Su CHA₂DS₂-VASc es 1, y ese punto es solo por ser mujer: el sexo femenino aislado no indica anticoagulación (la ESC 2024 lo retira y usa CHA₂DS₂-VA, aquí 0). Se anticoagula con 2 o más en hombres o 3 o más en mujeres. El riesgo se recalcula en cada revisión porque cambia con la edad y nuevas enfermedades.', why: ['', 'El apixabán es de elección cuando hay indicación (2 o más en hombres, 3 o más en mujeres); su puntaje es 1, solo por sexo.', 'La aspirina no previene eficazmente las embolias en la FA y sí aumenta el sangrado; no se recomienda con este fin.', 'La warfarina se reserva para estenosis mitral moderada a grave o válvula mecánica, y esta paciente no requiere anticoagular.', 'El cierre de la orejuela es para quien tiene indicación de anticoagular y no puede recibirla; ella no tiene indicación.'], ref: 'ESC 2024 FA' },
    { topic: 'taqui', subj: 'cardio', id: 'taqui-23', dif: 2, stem: 'Hombre de 63 años con infarto inferior hace 5 años que presenta palpitaciones de 1 hora. PA 116/74 mmHg, FC 168 lpm, alerta, sin dolor torácico. ECG: taquicardia regular con QRS de 160 ms. Se buscan datos para distinguir entre taquicardia ventricular y supraventricular con aberrancia. ¿Qué hallazgo del ECG confirma una taquicardia ventricular?', opts: ['QRS idéntico al bloqueo de rama que ya tenía en ECG previos', 'Latidos de captura y de fusión con disociación AV', 'Ondas F en dientes de sierra a 300 lpm en DII, DIII y aVF', 'Terminación de la taquicardia con maniobra de Valsalva', 'Onda P retrógrada después de cada QRS con relación 1:1'], ans: 1,
      exp: 'La disociación AV con latidos de captura (un QRS estrecho cuando una P logra conducir) y de fusión (mezcla del QRS conducido y el ventricular) prueba que el ritmo nace en el ventrículo. Con infarto previo, toda taquicardia regular de QRS ancho se asume TV; si está estable, amiodarona, nunca verapamilo.', why: ['Un QRS idéntico al bloqueo de rama previo apunta a una TSV con aberrancia, no a una TV.', '', 'Las ondas F en dientes de sierra indican flutter auricular, que con aberrancia puede dar QRS ancho.', 'Que la taquicardia ceda con una maniobra vagal sugiere una TSV que depende del nodo AV, no una TV.', 'La conducción retrógrada 1:1 puede ocurrir tanto en la TV como en la TSV, así que no la confirma.'], ref: 'ESC 2022 arritmias ventriculares' },
    { topic: 'taqui', subj: 'cardio', id: 'taqui-24', dif: 3, stem: 'Hombre de 24 años con síndrome de Wolff-Parkinson-White conocido (ECG basal con PR de 100 ms y onda delta) que presenta palpitaciones súbitas desde hace 40 minutos. PA 118/76 mmHg, FC 210 lpm, alerta, sin dolor torácico ni disnea. ECG: taquicardia regular con QRS de 90 ms, sin onda delta, y P retrógrada visible tras cada QRS. ¿Cuál es el siguiente paso?', opts: ['Procainamida IV en infusión', 'Cardioversión eléctrica sincronizada', 'Maniobra de Valsalva modificada', 'Amiodarona IV en 10 minutos', 'Ablación urgente de la vía accesoria'], ans: 2,
      exp: 'Con QRS estrecho y regular, el impulso baja por el nodo AV y sube por la vía accesoria: es una taquicardia ortodrómica y se trata como cualquier TSV, con maniobras vagales y luego adenosina. La prohibición de bloquear el nodo aplica a la FA preexcitada (irregular y de QRS ancho), no a la ortodrómica. Después, ablación de la vía.', why: ['La procainamida es para la FA preexcitada, irregular y de QRS ancho; esta taquicardia es regular y de QRS estrecho.', 'La cardioversión se reserva para la taquicardia inestable; este paciente está alerta y con PA normal.', '', 'La amiodarona se usa en la TV estable; en esta reentrada de QRS estrecho primero se intenta cortar el circuito en el nodo.', 'La ablación es el tratamiento definitivo para prevenir recurrencias, pero se programa; no es la medida para cortar el episodio.'], ref: 'ESC 2019 TSV' }
  ]
};
