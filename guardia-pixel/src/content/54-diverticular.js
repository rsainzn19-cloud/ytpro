// Tema 45 · Enfermedad diverticular (Gastroenterología, semana 11)
const T = { topic: 'diverticular', subj: 'gastro' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Gastro', vs: 'tu guía', name: 'Guía Gastro · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/16oAVd4UCRwVvWLOsO8DuHlzTN2RKAGSIKTtHIAqqnq4/edit' };

export default {
  lessons: {
    diverticular: {
      hook: 'Los divertículos sangran (sangrado indoloro, abundante) o se inflaman (diverticulitis: dolor en fosa iliaca izquierda, fiebre y leucocitosis). La diverticulitis se confirma con TC, nunca con colonoscopia en la fase aguda.',
      nn: [], yt: 'diverticulitis diverticular bleeding Hinchey',
      video: [
        { ch: 'Diverticulosis', sc: [
          { v: { k: 'title', t: 'Enfermedad diverticular', s: 'Semana 11 · Gastroenterología' },
            say: 'Semana once: la enfermedad diverticular. Tener divertículos es muy común después de los sesenta y casi nunca da síntomas. Lo que importa son sus dos complicaciones, la diverticulitis y el sangrado, y vas a ver por qué se comportan tan distinto.' },
          { v: { k: 'case', t: 'Dolor en fosa iliaca izquierda', p: { name: 'Don Julio', age: 64, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#5BA7E0' }, text: 'Dos días con dolor en fosa iliaca izquierda, náusea y fiebre. Dolor a la palpación profunda sin rebote.', vit: { T: '38.3', FC: '98', Leucos: '15 000', PCR: '120' } },
            say: 'Don Julio tiene sesenta y cuatro años y dos días con dolor en la fosa iliaca izquierda, náusea y fiebre de treinta y ocho punto tres. Le duele a la palpación profunda pero no tiene rebote. Sus leucocitos son de quince mil.' },
          { v: { k: 'mech', t: 'Cómo se forma un divertículo',
              nodes: [{ id: 'fib', ic: 'stomach', l: 'Poca fibra', st: 'down', at: [0, 0] }, { id: 'hec', ic: 'stone', l: 'Heces duras', at: [1, 0] }, { id: 'pre', ic: 'gauge', l: 'Presión alta', st: 'up', at: [2, 0] },
                { id: 'deb', ic: 'vessel', l: 'Punto débil', at: [2, 1] }, { id: 'div', ic: 'gut', l: 'Divertículo', st: 'bad', at: [2, 2] }],
              links: [['fib', 'hec'], ['hec', 'pre'], ['pre', 'deb'], ['deb', 'div']],
              beats: ['fib', 'hec', 'pre', 'deb', 'div'],
              block: { at: 'fib>hec', by: 'Dieta con fibra', ic: 'stomach' } },
            say: 'La explicación clásica empieza con una dieta pobre en fibra. Las heces salen pequeñas y duras, y el colon tiene que apretar más fuerte para moverlas. Al apretar, el sigmoides, que es el tramo más angosto, se cierra en segmentos y la presión adentro sube mucho. La pared tiene puntos débiles justo donde entran los vasos rectos que la nutren. Por ahí la presión empuja la mucosa y la submucosa hacia afuera: es un divertículo falso, porque no lleva capa muscular. La fibra hace las heces grandes y blandas, baja la presión y es la base de la prevención.' },
          { v: { k: 'organ', t: 'Dónde salen los divertículos', ids: ['descending-colon', 'free-taenia', 'rectum', 'ascending-colon'], ls: ['Sigmoides: la mayoría', 'Tenias', 'Recto: sin divertículos', 'Derecho: sangran más'] },
            say: 'Mira dónde salen en el colon. En occidente casi todos están en el sigmoides y el colon izquierdo, donde la presión es más alta. Salen entre las tenias, las bandas de músculo longitudinal, justo donde los vasos atraviesan la pared. El recto casi nunca tiene divertículos, porque su músculo forma una capa completa. El colon derecho tiene menos, pero los suyos sangran más, y eso lo verás en el sangrado.' },
          { v: { k: 'list', t: 'Factores de riesgo', items: ['Dieta baja en fibra', 'Estreñimiento y sedentarismo', 'Obesidad y tabaco', 'AINE', 'Semillas y nueces: NO'] },
            say: 'Además de la poca fibra, los favorecen el estreñimiento, el sedentarismo, la obesidad, el tabaco y los antiinflamatorios no esteroideos. Las semillas y las nueces no aumentan el riesgo: no hay que prohibirlas.' }
        ] },
        { ch: 'Diverticulitis', sc: [
          { v: { k: 'mech', t: 'Diverticulitis: de la grieta al dolor',
              nodes: [{ id: 'div', ic: 'gut', l: 'Divertículo', at: [0, 0] }, { id: 'per', ic: 'toxin', l: 'Microperforado', st: 'bad', at: [1, 0] }, { id: 'bac', ic: 'bacteria', l: 'Bacterias', st: 'up', at: [2, 0] },
                { id: 'gra', ic: 'fat', l: 'Inflama grasa', st: 'up', at: [2, 1] }, { id: 'dol', ic: 'gauge', l: 'Dolor en FII', st: 'bad', at: [1, 2] }, { id: 'fie', ic: 'immune', l: 'Fiebre, leucos', st: 'up', at: [2, 2] }],
              links: [['div', 'per'], ['per', 'bac'], ['bac', 'gra'], ['gra', 'dol'], ['gra', 'fie']],
              beats: ['div', 'per', 'bac', 'gra', 'dol', 'fie'] },
            say: 'En don Julio, un divertículo del sigmoides tuvo demasiada presión o se tapó con un trocito de heces. Su pared es delgada, sin músculo, y se rompe un poquito: es una microperforación. Por ese agujero salen bacterias del colon hacia afuera de la pared. La grasa que rodea al sigmoides se inflama para encerrarlas: en la tomografía se ve grasa inflamada y pared gruesa. Esa inflamación duele justo encima, en la fosa iliaca izquierda. Y las bacterias encienden la respuesta del cuerpo: fiebre y leucocitosis, como los quince mil de don Julio. También puede cambiar el hábito intestinal, palparse una masa y, si la inflamación toca la vejiga, aparecer disuria.' },
          { v: { k: 'predict', q: 'Don Julio tiene diverticulitis aguda. ¿Le haces colonoscopia hoy?', opts: ['Sí, para confirmar', 'No, puede perforar', 'Sí, y tomar biopsias'], a: 1,
              then: { k: 'mech', t: 'Colonoscopia en fase aguda: el riesgo',
                nodes: [{ id: 'aire', ic: 'gauge', l: 'Aire a presión', st: 'up', at: [0, 0] }, { id: 'par', ic: 'gut', l: 'Pared enferma', st: 'bad', at: [1, 0] },
                  { id: 'abr', ic: 'toxin', l: 'Se abre', st: 'bad', at: [2, 0] }, { id: 'peri', ic: 'fluid', l: 'Peritonitis', st: 'bad', at: [2, 1] }],
                links: [['aire', 'par'], ['par', 'abr'], ['abr', 'peri']],
                beats: ['aire', 'par', ['abr', 'peri']], at: [0, 2, 3] } },
            say: 'Predice. Don Julio tiene diverticulitis aguda. ¿Le haces una colonoscopia hoy para ver qué tiene?',
            exp: 'No, porque puede perforar el colon. Para avanzar, el colonoscopio infla el colon con aire a presión. Esa presión cae sobre una pared inflamada que ya tiene una microperforación. El agujero se abre y las heces salen al abdomen: peritonitis. Por eso se pide tomografía, y la colonoscopia espera seis a ocho semanas.' },
          { v: { k: 'big', h: 'Estudio de elección', t: 'TC con contraste', s: 'Engrosamiento, grasa inflamada, absceso, aire libre. Nada de colonoscopia ni enema en fase aguda.' },
            say: 'El estudio de elección es la tomografía de abdomen y pelvis con contraste. Muestra la pared engrosada, la grasa inflamada y las complicaciones, como absceso o aire libre. El enema tampoco se hace en la fase aguda, por la misma razón.' },
          { v: { k: 'predict', q: 'Diverticulitis no complicada en un adulto sano. ¿Antibiótico?', opts: ['Sí, a todos', 'Solo con riesgo', 'Sí, catorce días'], a: 1,
              then: { k: 'mech', t: 'No complicada: el cuerpo la controla',
                nodes: [{ id: 'mic', ic: 'toxin', l: 'Microperforado', at: [0, 0] }, { id: 'gra', ic: 'fat', l: 'Grasa la tapa', st: 'ok', at: [1, 0] },
                  { id: 'def', ic: 'immune', l: 'Defensas', st: 'ok', at: [2, 0] }, { id: 'sana', ic: 'gut', l: 'Sana sola', st: 'ok', at: [2, 1] }],
                links: [['mic', 'gra'], ['gra', 'def'], ['def', 'sana']],
                beats: ['mic', 'gra', 'def', 'sana'],
                block: { at: 'def', by: 'Inmunosupresión', ic: 'pill' } } },
            say: 'Predice. Si la diverticulitis no tuviera complicaciones y el paciente fuera sano, ¿le darías antibiótico?',
            exp: 'Solo si hay riesgo: a un adulto sano no le hace falta. En la no complicada, la grasa vecina tapa la microperforación como un parche. Las defensas del paciente limpian las pocas bacterias que alcanzaron a salir. La inflamación se apaga sola con dieta líquida y analgesia; en estudios grandes, el antibiótico no la curó más rápido ni evitó complicaciones. Si las defensas fallan, como en un inmunosuprimido o un anciano frágil, las bacterias escapan. Por eso el antibiótico se reserva para ellos, para la sepsis y para una tomografía con datos de riesgo.' },
          { v: { k: 'vs', a: 'No complicada', b: 'Complicada', rows: [['Dónde', 'Casa si tolera la vía oral', 'Hospital'], ['Antibiótico', 'Selectivo: solo si hay riesgo', 'IV siempre'], ['Absceso mayor de 3 a 4 cm', '—', 'Drenaje percutáneo'], ['Peritonitis', '—', 'Cirugía: Hartmann o resección']] },
            say: 'La no complicada se trata en casa si tolera la vía oral, con dieta líquida y analgesia; si hay riesgo, amoxicilina con clavulanato. La complicada se hospitaliza con antibiótico intravenoso, y lo demás depende de hasta dónde llegó la perforación y del tamaño del absceso.' },
          { v: { k: 'mech', t: 'Hinchey: hasta dónde llegó la perforación',
              nodes: [{ id: 'per', ic: 'toxin', l: 'Perforación', at: [0, 0] }, { id: 'h1', ic: 'bacteria', l: 'I: pericólico', st: 'bad', at: [1, 0] }, { id: 'h2', ic: 'bacteria', l: 'II: pélvico', st: 'bad', at: [2, 0] },
                { id: 'h3', ic: 'fluid', l: 'III: purulenta', st: 'bad', at: [2, 1] }, { id: 'h4', ic: 'gut', l: 'IV: fecal', st: 'bad', at: [2, 2] }],
              links: [['per', 'h1'], ['h1', 'h2'], ['h2', 'h3'], ['h3', 'h4']],
              beats: ['per', 'h1', 'h2', 'h3', 'h4'] },
            say: 'La clasificación de Hinchey mide qué tan lejos llegó la perforación. Si la grasa vecina la tapa, queda un absceso pegado al colon: Hinchey uno, como el de don Julio. Si el pus baja a la pelvis o se aleja, es un absceso pélvico o a distancia: Hinchey dos. Si el pus se riega por todo el abdomen, es peritonitis purulenta: Hinchey tres. Y si la perforación queda abierta y salen heces al abdomen, es peritonitis fecal, Hinchey cuatro: con tres o cuatro va a cirugía, Hartmann o resección.' },
          { v: { k: 'range', t: 'Tamaño del absceso', unit: 'cm', min: 0, max: 10,
              bands: [[3, 'Antibiótico IV', 'ok'], [4, 'Zona gris', 'warn'], [10, 'Drenaje', 'bad']],
              stops: [2, 3.5, 7, 5], at: [0, 2, 3, 4] },
            say: 'En los abscesos, el tamaño decide. Uno pequeño, de dos centímetros, suele curar solo con antibiótico intravenoso. Entre tres y cuatro centímetros es zona gris, y se decide según cómo responde. Uno de más de cuatro casi nunca cura solo y se drena por vía percutánea, guiado por imagen. Don Julio tiene cinco centímetros y está estable: decide tú en la pausa.' },
          { v: { k: 'quiz', q: 'Don Julio: TC con absceso pericólico de 5 cm, estable. ¿Qué haces?', opts: ['Antibiótico oral en casa', 'Antibiótico IV y drenaje', 'Colectomía de urgencia'], a: 1 },
            say: 'Pausa. La tomografía de don Julio muestra un absceso pericólico de cinco centímetros. Está estable. ¿Qué haces?',
            exp: 'Hospitalizar con antibiótico intravenoso y drenaje percutáneo guiado por imagen. Es Hinchey uno con absceso mayor de cuatro centímetros. La cirugía urgente queda para la peritonitis.' }
        ] },
        { ch: 'Sangrado diverticular', sc: [
          { v: { k: 'predict', q: 'Un divertículo sangra a chorro. ¿Qué siente el paciente?', opts: ['Dolor intenso', 'Casi nada de dolor', 'Fiebre y escalofríos'], a: 1,
              then: { k: 'mech', t: 'Por qué el sangrado no duele',
                nodes: [{ id: 'div', ic: 'gut', l: 'Divertículo', at: [0, 0] }, { id: 'vas', ic: 'vessel', l: 'Vaso estirado', st: 'up', at: [1, 0] }, { id: 'rot', ic: 'vessel', l: 'Vaso roto', st: 'bad', at: [2, 0] },
                  { id: 'hem', ic: 'rbc', l: 'Sangre roja', st: 'bad', at: [2, 1] }, { id: 'sin', ic: 'gauge', l: 'Sin dolor', st: 'ok', at: [1, 1] }, { id: 'ced', ic: 'clot', l: 'Cede: 80%', st: 'ok', at: [2, 2] }],
                links: [['div', 'vas'], ['vas', 'rot'], ['rot', 'hem'], ['rot', 'sin'], ['hem', 'ced']],
                beats: [['div', 'vas'], 'rot', ['hem', 'sin'], 'ced'], at: [0, 2, 3, 4] } },
            say: 'Cambia de paciente. Predice: un divertículo empieza a sangrar a chorro. ¿Qué siente el paciente?',
            exp: 'Casi nada de dolor: el sangrado diverticular es indoloro. El vaso recto que entra junto al divertículo queda estirado sobre su cuello y su cúpula. Con los años su pared se adelgaza y se rompe hacia la luz del colon, sin inflamación. Por eso sale mucha sangre roja, pero sin dolor ni fiebre. Y en ocho de cada diez casos se forma un coágulo y el sangrado cede solo.' },
          { v: { k: 'list', t: 'Sangrado diverticular', items: ['Causa #1 de sangrado bajo en adultos', 'Hematoquecia abundante e INDOLORA', 'Más en colon derecho', 'Cede solo en 80%'] },
            say: 'Resume el sangrado diverticular: es la causa más común de sangrado digestivo bajo en adultos. Es hematoquecia abundante e indolora, más del colon derecho, y cede sola en ocho de cada diez casos. Si hay dolor y sangrado juntos, piensa en colitis isquémica o en enfermedad inflamatoria intestinal.' },
          { v: { k: 'flow', t: 'Manejo', steps: ['Reanimar', 'Sangrado masivo: descartar fuente alta', 'Estable: colonoscopia tras preparación, no urgente', 'Inestable: angio-TC y embolización', 'Persiste: cirugía'] },
            say: 'Se reanima primero. Si el sangrado es masivo, se descarta una fuente alta con endoscopia, porque un sangrado alto rápido también puede salir rojo. Si está estable, colonoscopia tras preparación durante el internamiento, sin necesidad de hacerla en las primeras veinticuatro horas; diagnostica y puede poner clips. Si está inestable, angiotomografía y embolización. Y si persiste, cirugía.' },
          { v: { k: 'quiz', q: 'Mujer de 78 años con hematoquecia abundante sin dolor, PA 86/50 que no mejora con volumen. ¿Siguiente paso?', opts: ['Colonoscopia tras preparar', 'Angio-TC y embolización', 'Observar, suele ceder'], a: 1 },
            say: 'Pausa. Mujer de setenta y ocho años con hematoquecia abundante sin dolor, presión de ochenta y seis sobre cincuenta que no mejora con volumen. ¿Qué sigue?',
            exp: 'Angiotomografía para localizar el sitio y embolizar. Inestable a pesar de la reanimación no puede esperar la preparación de una colonoscopia.' }
        ] },
        { ch: 'Después y cierre', sc: [
          { v: { k: 'list', t: 'Después de la diverticulitis', items: ['Colonoscopia a las 6 a 8 semanas', 'Descartar cáncer', 'Cirugía electiva individualizada', 'Fístula colovesical: neumaturia, fecaluria', 'Prevención: fibra, ejercicio, peso'] },
            say: 'Seis a ocho semanas después de una diverticulitis se hace colonoscopia si no tiene una reciente, porque un cáncer puede simularla. La cirugía electiva ya no se decide por número de episodios, sino por fístula, estenosis, recurrencias que afectan la calidad de vida o inmunosupresión. Una fístula colovesical da aire y heces en la orina e infecciones urinarias repetidas.' },
          { v: { k: 'list', t: 'Don Julio: final del caso', items: ['TC: absceso de 5 cm, Hinchey I', 'Drenaje percutáneo + antibiótico IV', 'Alta al día 5 con antibiótico oral', 'Colonoscopia a las 8 semanas: sin cáncer', 'Fibra y ejercicio'] },
            say: 'Don Julio tiene un absceso de cinco centímetros, Hinchey uno. Le colocan drenaje percutáneo y recibe antibiótico intravenoso. Se va al quinto día con antibiótico oral. A las ocho semanas, la colonoscopia no muestra cáncer.' },
          { v: { k: 'tip', kind: 'trap', t: 'Diverticulitis aguda: NO colonoscopia ni enema. TC con contraste; colonoscopia hasta 6 a 8 semanas después.' },
            say: 'La trampa de siempre: pedir colonoscopia en la diverticulitis aguda. Primero tomografía; la colonoscopia hasta seis a ocho semanas después.' },
          { v: { k: 'mnemo', t: 'Diverticulitis duele, sangrado no', d: 'Diverticulitis: TC, absceso >3–4 cm drenaje, peritonitis cirugía. Sangrado: indoloro, derecho; inestable → angio-TC.' },
            say: 'Llévate esto: la diverticulitis duele porque hay perforación e inflamación; el sangrado diverticular no duele porque solo se rompe un vaso. Diverticulitis: tomografía, drenaje si el absceso pasa de tres a cuatro centímetros y cirugía si hay peritonitis. Sangrado inestable: angiotomografía.' }
        ] }
      ],
      sections: [
        { h: 'Diverticulosis', html: `
<ul>
<li>Divertículos falsos (mucosa y submucosa) por presión intraluminal alta; sigmoides (occidente). Factores: edad, <b>dieta baja en fibra</b>, estreñimiento, obesidad, sedentarismo, tabaco, AINE.</li>
<li>Casi siempre asintomática; prevención: <b>fibra</b>, ejercicio, bajar de peso. Las semillas y nueces no aumentan el riesgo.</li>
</ul>` },
        { h: 'Sangrado diverticular', html: `
<ul>
<li>La <b>causa más común de sangrado digestivo bajo</b> en adultos: hematoquecia abundante e <b>indolora</b>; más en colon derecho; cede espontáneamente en ~80 %.</li>
<li>Manejo: reanimación; descartar fuente alta (si es masivo, endoscopia alta); <b>colonoscopia</b> tras preparación, no urgente, durante el internamiento (diagnóstica y terapéutica con clips; hacerla antes de 24 h no reduce el resangrado). Si es masivo e inestable: <b>angio-TC</b> → embolización. Cirugía si persiste.</li>
</ul>` },
        { h: 'Diverticulitis', html: `
<ul>
<li>Microperforación inflamada: <b>dolor en FII</b>, fiebre, leucocitosis, cambio del hábito, náusea; masa palpable; disuria si toca la vejiga.</li>
<li>Diagnóstico: <b>TC abdominopélvica con contraste</b> (engrosamiento, grasa inflamada, absceso, aire libre). <b>No colonoscopia ni enema</b> en la fase aguda.</li>
<li><b>Hinchey</b>: I absceso pericólico · II absceso pélvico/a distancia · III peritonitis purulenta · IV peritonitis fecal.</li>
<li><b>No complicada</b>: ambulatoria si tolera vía oral, sin comorbilidades; dieta líquida y analgesia; <b>antibiótico selectivo</b> (amoxicilina-clavulanato o ciprofloxacino + metronidazol) en inmunosuprimidos, ancianos frágiles, sepsis, PCR muy alta o TC con datos de riesgo.</li>
<li><b>Complicada</b>: hospitalización, antibiótico IV; <b>absceso &gt;3–4 cm → drenaje percutáneo</b>; peritonitis purulenta o fecal → <b>cirugía</b> (Hartmann o resección con anastomosis).</li>
<li>Colonoscopia 6–8 semanas después (descartar cáncer) si no tiene una reciente. Cirugía electiva individualizada (fístula, estenosis, recurrencias que afectan la calidad de vida, inmunosupresión).</li>
<li>Complicaciones: absceso, perforación, obstrucción, <b>fístula colovesical</b> (neumaturia, fecaluria, IVU recurrentes).</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Anciano con hematoquecia abundante e indolora → <b>sangrado diverticular</b>.</li>
<li>Dolor en FII, fiebre, leucocitosis → <b>TC</b>; no colonoscopia.</li>
<li>Absceso de 5 cm → <b>drenaje percutáneo</b> + antibiótico.</li>
<li>Aire libre y peritonitis generalizada → <b>cirugía</b>.</li>
<li>Neumaturia y fecaluria tras diverticulitis → <b>fístula colovesical</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Diverticulitis: FII + fiebre + leucocitosis → TC', d: 'Hinchey I–II absceso (drenar si >3–4 cm), III–IV peritonitis (cirugía). Colonoscopia hasta 6–8 semanas después.' },
      pearl: 'El sangrado diverticular es indoloro y la diverticulitis casi nunca sangra: si hay dolor y sangrado juntos, piensa en colitis isquémica o EII.',
      trap: 'La colonoscopia está contraindicada en la diverticulitis aguda por riesgo de perforación.',
      guide: [
        'AGA 2021 y ASCRS 2020: los antibióticos ya no son obligatorios en la diverticulitis no complicada en pacientes inmunocompetentes sin datos de riesgo.',
        'Tu guía indica ayuno 3 días y antibiótico 7–12 días para todos; hoy se usa dieta líquida y antibiótico selectivo.'
      ],
      refs: [
        'Peery AF, et al. AGA Clinical Practice Update on medical management of colonic diverticulitis. Gastroenterology 2021.',
        'Hall J, et al. ASCRS Clinical Practice Guidelines for the management of left-sided colonic diverticulitis. Dis Colon Rectum 2020.',
        'Sengupta N, et al. Management of patients with acute lower GI bleeding: ACG Guideline. Am J Gastroenterol 2023.'
      ]
    }
  },

  guias: {
    diverticular: { src: SRC,
      puntos: [
        'Diverticulosis: la causa más común de sangrado del tubo digestivo bajo; sigmoides; hematoquecia indolora; colonoscopia; fibra y ablandadores.',
        'Diverticulitis: inflamación con microperforación por fecalito; colon izquierdo; tríada dolor en CII + fiebre + leucocitosis.',
        'Diagnóstico con TC con contraste (escala de Hinchey); NO colonoscopia por riesgo de perforación.',
        'Abscesos &gt;3 cm: drenar. Complicaciones: abscesos, perforación, fístula colovesical.'
      ],
      ojo: ['Tu guía indica ayuno 3 días y antibiótico 7–12 días; hoy en la no complicada se usa <b>dieta líquida</b> y antibiótico <b>solo en pacientes de riesgo</b>.'],
      cards: [['Fístula colovesical', 'Neumaturia, fecaluria, IVU recurrentes tras diverticulitis']] }
  },

  cards: [
    ['Causa #1 de sangrado digestivo bajo', 'Diverticulosis'],
    ['Sangrado diverticular', 'Hematoquecia abundante indolora; cede sola ~80 %'],
    ['Diverticulitis: tríada', 'Dolor en FII + fiebre + leucocitosis'],
    ['Diverticulitis: estudio', 'TC con contraste (no colonoscopia aguda)'],
    ['Hinchey I–II', 'Absceso pericólico o pélvico'],
    ['Hinchey III–IV', 'Peritonitis purulenta o fecal → cirugía'],
    ['Absceso diverticular >3–4 cm', 'Drenaje percutáneo + antibiótico'],
    ['Diverticulitis no complicada en sano', 'Ambulatoria, dieta líquida; antibiótico selectivo'],
    ['Después de una diverticulitis', 'Colonoscopia a las 6–8 semanas'],
    ['Prevención de diverticulosis', 'Fibra, ejercicio, bajar de peso']
  ],

  questions: [
    q({ id: 'diverticular-01', dif: 1, stem: 'Hombre de 72 años con hematoquecia abundante e indolora, hemodinámicamente estable. ¿Causa más probable?', opts: ['Cáncer de colon', 'Sangrado diverticular', 'Hemorroides', 'Colitis isquémica', 'EII'], ans: 1,
      exp: 'La diverticulosis es la causa más común de sangrado digestivo bajo agudo y abundante en adultos mayores.', why: ['Suele dar sangrado lento u oculto.', '', 'Sangrado escaso, rojo, al defecar.', 'Se acompaña de dolor.', 'Menos probable a esta edad sin antecedentes.'], ref: 'ACG 2023' }),
    q({ id: 'diverticular-02', dif: 1, stem: 'Mujer de 65 años con dolor en fosa iliaca izquierda, fiebre y leucocitosis. ¿Estudio de elección?', opts: ['Colonoscopia urgente', 'TC abdominopélvica con contraste', 'Enema baritado', 'Rx simple únicamente', 'USG transvaginal'], ans: 1,
      exp: 'La TC confirma la diverticulitis, descarta complicaciones (absceso, perforación) y diagnósticos alternos.', why: ['Contraindicada en la fase aguda.', '', 'Contraindicado.', 'Insuficiente.', 'No es el estudio.'], ref: 'AGA 2021' }),
    q({ id: 'diverticular-03', dif: 2, stem: 'Paciente sano de 55 años con diverticulitis no complicada en TC, tolera vía oral, sin datos de sepsis. ¿Manejo?', opts: ['Cirugía', 'Ambulatorio: dieta líquida y analgésico; antibiótico solo si hay factores de riesgo', 'Hospitalizar y meropenem', 'Colonoscopia inmediata', 'Ayuno 7 días'], ans: 1,
      exp: 'La diverticulitis no complicada en inmunocompetentes puede manejarse sin antibiótico de rutina.', why: ['No está indicada.', '', 'Excesivo.', 'Contraindicada.', 'Innecesario.'], ref: 'AGA 2021' }),
    q({ id: 'diverticular-04', dif: 2, stem: 'TC: diverticulitis con absceso pericólico de 6 cm. ¿Tratamiento?', opts: ['Solo antibiótico oral', 'Antibiótico IV + drenaje percutáneo guiado por imagen', 'Colectomía urgente siempre', 'Colonoscopia', 'Observación'], ans: 1,
      exp: 'Abscesos >3–4 cm: drenaje percutáneo y antibiótico; los pequeños pueden responder solo a antibiótico.', why: ['Insuficiente para ese tamaño.', '', 'No es lo inicial si es drenable.', 'Contraindicada.', 'Peligroso.'], ref: 'ASCRS 2020' }),
    q({ id: 'diverticular-05', dif: 2, stem: 'Paciente con diverticulitis, abdomen en tabla, aire libre subdiafragmático y peritonitis fecal. ¿Hinchey y conducta?', opts: ['I; antibiótico', 'II; drenaje', 'IV; cirugía urgente', 'III; observación', 'No aplica'], ans: 2,
      exp: 'Peritonitis fecal = Hinchey IV: cirugía urgente (Hartmann o resección).', why: ['Es absceso pericólico.', 'Es absceso a distancia.', '', 'Purulenta, y también requiere cirugía.', 'Aplica.'], ref: 'ASCRS 2020' }),
    q({ id: 'diverticular-06', dif: 2, stem: 'Paciente con antecedente de diverticulitis que refiere burbujas en la orina e IVU recurrentes. ¿Diagnóstico?', opts: ['Cistitis intersticial', 'Fístula colovesical', 'Cáncer de vejiga', 'Litiasis', 'Prostatitis'], ans: 1,
      exp: 'La fístula colovesical es la fístula más común de la diverticulitis: neumaturia, fecaluria e IVU polimicrobianas.', why: ['No da neumaturia.', '', 'No explica.', 'No explica.', 'No explica.'], ref: 'ASCRS 2020' }),
    q({ id: 'diverticular-07', dif: 2, stem: 'Paciente con diverticulitis resuelta sin colonoscopia reciente. ¿Qué recomiendas?', opts: ['Nada', 'Colonoscopia 6–8 semanas después', 'Colonoscopia durante el internamiento', 'TC cada mes', 'Colectomía electiva siempre'], ans: 1,
      exp: 'Para descartar cáncer que simule diverticulitis, una vez resuelta la inflamación.', why: ['Puede ocultar un cáncer.', '', 'Riesgo de perforación.', 'Innecesario.', 'No siempre.'], ref: 'AGA 2021' }),
    q({ id: 'diverticular-08', dif: 1, stem: '¿Qué medida reduce el riesgo de enfermedad diverticular?', opts: ['Evitar semillas', 'Dieta alta en fibra y ejercicio', 'Dieta baja en residuo', 'Uso regular de AINE', 'Opioides'], ans: 1,
      exp: 'La fibra reduce la presión intraluminal; las semillas no aumentan el riesgo (mito).', why: ['Es un mito.', '', 'Aumenta el riesgo.', 'Aumentan el riesgo.', 'Aumentan el estreñimiento.'], ref: 'AGA 2021' }),
    q({ id: 'diverticular-09', dif: 2, stem: 'Paciente con hematoquecia masiva, PA 80/50 pese a 2 L, endoscopia alta normal. ¿Siguiente estudio?', opts: ['Colonoscopia sin preparación inmediata', 'Angio-TC (y embolización)', 'Enema baritado', 'Cápsula endoscópica', 'Esperar'], ans: 1,
      exp: 'Sangrado bajo masivo con inestabilidad: angio-TC localiza el sitio y permite embolización.', why: ['Mala visualización.', '', 'Contraindicado.', 'No en inestables.', 'Peligroso.'], ref: 'ACG 2023' }),
    q({ id: 'diverticular-10', dif: 2, stem: '¿Qué tipo de divertículo es el colónico típico?', opts: ['Verdadero (todas las capas)', 'Falso (mucosa y submucosa)', 'De Meckel', 'De Zenker', 'Epifrénico'], ans: 1,
      exp: 'Son falsos: la mucosa y submucosa protruyen por donde entran los vasos rectos.', why: ['No.', '', 'Es del íleon.', 'Es faríngeo.', 'Es esofágico.'], ref: 'AGA 2021' }),
    q({ id: 'diverticular-11', dif: 2, stem: 'Paciente inmunosuprimido (trasplantado) con diverticulitis no complicada. ¿Manejo?', opts: ['Sin antibiótico', 'Hospitalización y antibiótico (y valorar cirugía electiva después)', 'Colonoscopia urgente', 'Solo analgésico', 'Alta inmediata'], ans: 1,
      exp: 'Los inmunosuprimidos tienen más riesgo de complicaciones: antibiótico siempre y menor umbral para cirugía.', why: ['Alto riesgo.', '', 'Contraindicada.', 'Insuficiente.', 'Peligroso.'], ref: 'ASCRS 2020' }),
    q({ id: 'diverticular-12', dif: 2, stem: '¿Cuál es el antibiótico oral adecuado para una diverticulitis que lo requiere?', opts: ['Amoxicilina sola', 'Amoxicilina-clavulanato o ciprofloxacino + metronidazol', 'Vancomicina oral', 'Nitrofurantoína', 'Doxiciclina sola'], ans: 1,
      exp: 'Se cubren gramnegativos y anaerobios.', why: ['No cubre anaerobios productores de betalactamasa.', '', 'Es para C. difficile.', 'Solo urinario.', 'Cobertura inadecuada.'], ref: 'AGA 2021' }),
    q({ id: 'diverticular-13', dif: 1, stem: '¿Cuál es la localización más frecuente de los divertículos en occidente?', opts: ['Ciego', 'Colon sigmoides', 'Recto', 'Transverso', 'Íleon'], ans: 1,
      exp: 'El sigmoides tiene el menor diámetro y la mayor presión intraluminal.', why: ['Más en Asia.', '', 'Raro.', 'Menos frecuente.', 'Es intestino delgado.'], ref: 'AGA 2021' }),
    q({ id: 'diverticular-14', dif: 2, stem: 'Paciente con sangrado diverticular que cede. ¿Siguiente paso?', opts: ['Colectomía', 'Colonoscopia con preparación (diagnóstica y terapéutica)', 'TC cada mes', 'Nada', 'Anticoagular'], ans: 1,
      exp: 'La colonoscopia confirma la fuente, descarta neoplasia y permite hemostasia con clips si hay estigmas.', why: ['No de entrada.', '', 'No.', 'Hay que descartar otras causas.', 'No.'], ref: 'ACG 2023' }),
    q({ id: 'diverticular-15', dif: 3, stem: 'Paciente con diverticulitis que desarrolla distensión, vómito y estreñimiento absoluto semanas después de varios episodios. TC: estenosis del sigmoides. ¿Complicación?', opts: ['Perforación', 'Obstrucción por estenosis inflamatoria crónica', 'Fístula', 'Absceso', 'Sangrado'], ans: 1,
      exp: 'Los episodios repetidos producen fibrosis y estenosis; hay que descartar cáncer y suele requerir resección.', why: ['No hay aire libre.', '', 'No hay trayecto.', 'No hay colección.', 'No hay sangrado.'], ref: 'ASCRS 2020' })
  ]
};
