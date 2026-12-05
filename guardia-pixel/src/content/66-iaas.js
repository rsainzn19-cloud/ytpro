// Tema 52 · Infecciones asociadas a la atención de la salud (Infectología, semana 8)
const T = { topic: 'iaas', subj: 'infecto' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Infecto', vs: 'tu guía', name: 'Guía Infecto · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1z8GAmFxqoyJtS21XWHwMlvykDNaoEMW07PgJh45aMwY/edit' };

export default {
  lessons: {
    iaas: {
      hook: 'Las infecciones intrahospitalarias son cinco: del torrente por catéter, IVU por sonda, neumonía nosocomial/asociada a ventilador, del sitio quirúrgico y C. difficile. La mejor medicina es la prevención: higiene de manos y retirar lo que no se necesita.',
      nn: [], yt: 'hospital acquired infections CLABSI CAUTI C difficile',
      video: [
        { ch: 'Las infecciones que da el hospital', sc: [
          { v: { k: 'title', t: 'Infecciones intrahospitalarias', s: 'Semana 8 · Infectología' },
            say: 'Semana ocho: las infecciones asociadas a la atención de la salud. Son las que el paciente no traía y se lleva del hospital: las de catéter, las de sonda urinaria, la neumonía del ventilador, la del sitio quirúrgico y Clostridioides difficile. La mayoría se puede prevenir.' },
          { v: { k: 'case', t: 'Fiebre en el día 9', p: { name: 'Doña Teresa', age: 71, sex: 'M', skin: '#E2B08A', hair: '#B0B0B0', gown: '#5EEAD4' }, text: 'Hospitalizada por neumonía, recibió ceftriaxona, levofloxacino y omeprazol. Tiene catéter venoso central yugular y sonda urinaria. Hoy: fiebre y 6 evacuaciones líquidas.', vit: { T: '38.7', FC: '112', Leucos: '22 000', Cr: '1.8' } },
            say: 'Doña Teresa tiene setenta y un años y lleva nueve días hospitalizada por neumonía. Recibió ceftriaxona y levofloxacino, y omeprazol para el estómago. Tiene un catéter venoso central en la yugular y una sonda urinaria. Hoy tiene fiebre y seis evacuaciones líquidas. Sus leucocitos son de veintidós mil y la creatinina subió a uno punto ocho. ¿De dónde viene la fiebre?' },
          { v: { k: 'list', t: 'Las cinco grandes', items: ['Bacteriemia por catéter', 'IVU asociada a sonda', 'Neumonía intrahospitalaria y del ventilador', 'Infección del sitio quirúrgico', 'Clostridioides difficile'] },
            say: 'Son cinco las grandes: la bacteriemia asociada a catéter central, la infección urinaria asociada a sonda, la neumonía intrahospitalaria y la asociada a ventilador, la infección del sitio quirúrgico y la diarrea por Clostridioides difficile.' },
          { v: { k: 'big', h: 'Lo que más previene', t: 'Higiene de manos', s: 'En los 5 momentos. Agua y jabón si hay C. difficile: el alcohol no mata las esporas.' },
            say: 'La medida que más previene todas es la higiene de manos en los cinco momentos: antes de tocar al paciente, antes de un procedimiento limpio, después del riesgo de exposición a fluidos, después de tocar al paciente y después de tocar su entorno. Y ojo: con difficile, agua y jabón, porque el alcohol no mata las esporas.' }
        ] },
        { ch: 'Catéter y sonda', sc: [
          { v: { k: 'organ', t: 'El catéter: una puerta al torrente', scale: 0, ids: ['jugular-veins', 'superior-vena-cava', 'subclavian-veins'],
              ls: ['Yugular: entra flora de piel', 'Cava: biopelícula en la punta', 'Subclavia: menos infección'] },
            say: 'Mira el catéter de doña Teresa, que entra por la yugular. Las bacterias de la piel avanzan por fuera del catéter desde el sitio de entrada, o por dentro desde el conector. En la punta, dentro de la vena cava superior, forman una biopelícula que siembra la sangre una y otra vez. La subclavia es el sitio que menos se infecta, y por eso el preferido; la femoral, el que más se infecta y se trombosa, se evita.' },
          { v: { k: 'list', t: 'Bacteriemia por catéter', items: ['Estafilococo coagulasa negativo, S. aureus', 'Enterococo, gramnegativos', 'Candida: nutrición parenteral', 'Dx: cultivo del catéter y periférico', 'El del catéter crece 2 h antes'] },
            say: 'Por eso la causan sobre todo gérmenes de la piel: estafilococos coagulasa negativos y estafilococo dorado; también enterococo, gramnegativos y Candida, sobre todo con nutrición parenteral. Se diagnostica con dos hemocultivos tomados al mismo tiempo, uno del catéter y otro periférico.' },
          { v: { k: 'predict', q: 'Si el foco es el catéter, ¿qué hemocultivo se vuelve positivo primero?', opts: ['El del catéter', 'El periférico', 'Los dos igual'], a: 0,
              then: { k: 'range', t: 'Cuánto le gana el del catéter', unit: 'horas', min: 0, max: 6,
                bands: [[2, 'Otro foco', 'info'], [6, 'Foco: el catéter', 'bad']], stops: [3, 1, 3], at: [0, 2, 3] } },
            say: 'Predice. Si el foco es el catéter, ¿cuál de los dos hemocultivos se vuelve positivo primero?',
            exp: 'Primero el del catéter, porque ahí hay muchas más bacterias. La sangre que sale por el catéter pasa por la biopelícula y arrastra tantas bacterias que el frasco se vuelve positivo antes. Si le gana al periférico por menos de dos horas, el foco puede estar en otro lado. Si le gana por dos horas o más, el foco es el catéter.' },
          { v: { k: 'list', t: 'Retira el catéter si hay', items: ['S. aureus o Candida', 'Pseudomonas o micobacterias', 'Choque o endocarditis', 'Tromboflebitis supurada', 'Bacteriemia de más de 72 h'] },
            say: 'Se trata con vancomicina, más cobertura de gramnegativos según la gravedad, y una equinocandina si hay riesgo de Candida. El catéter se retira si crece estafilococo dorado, Candida, pseudomonas o micobacterias, si hay choque, endocarditis o tromboflebitis supurada, o si la bacteriemia persiste más de setenta y dos horas.' },
          { v: { k: 'predict', q: 'Sondada hace 3 semanas y con fiebre. ¿De dónde tomas el urocultivo?', opts: ['De la sonda que ya tiene', 'De una sonda nueva', 'De la bolsa colectora'], a: 1,
              then: { k: 'mech', t: 'Por qué se cambia la sonda antes',
                nodes: [{ id: 'son', l: 'Sonda vieja', ic: 'catheter' }, { id: 'bio', l: 'Biopelícula', ic: 'bacteria', st: 'bad' },
                  { id: 'mue', l: 'Muestra sucia', ic: 'fluid', st: 'bad' }, { id: 'atb', l: 'ATB equivocado', ic: 'pill', st: 'bad' }],
                links: [['son', 'bio'], ['bio', 'mue'], ['mue', 'atb']],
                beats: ['son', 'bio', 'mue', 'atb'],
                block: { at: 'son>bio', by: 'Sonda nueva', ic: 'catheter' } } },
            say: 'Predice. Imagina que doña Teresa llevara tres semanas con la sonda y tuviera fiebre por ella. ¿De dónde tomas el urocultivo?',
            exp: 'De una sonda nueva: si la vieja lleva más de dos semanas, primero se cambia. Con cada día de sonda, las bacterias colonizan su plástico y forman una biopelícula. La orina que pasa por ahí arrastra bacterias de la biopelícula, no solo de la vejiga. El cultivo sale contaminado y puede llevar a tratar a un germen que no causa la infección. Con una sonda nueva, el cultivo refleja lo que de verdad hay en la vejiga.' },
          { v: { k: 'vs', a: 'Bacteriuria asintomática', b: 'IVU por sonda', rows: [['Síntomas', 'No', 'Fiebre, dolor, delirio'], ['¿Tratar?', 'No (salvo embarazo o cirugía urológica)', 'Sí, 7 días'], ['Paso clave', 'No cultivar de rutina', 'Cambiar la sonda antes del cultivo'], ['Prevención', 'Retirar la sonda', 'Retirar la sonda']] },
            say: 'Con los días de sonda, casi todos terminan con bacterias en la orina: eso es bacteriuria asintomática y no se trata, salvo en el embarazo o antes de cirugía urológica. La infección urinaria asociada a sonda tiene síntomas: fiebre, dolor o delirio sin otra causa, y se trata siete días. La mejor prevención es quitar la sonda en cuanto no se necesite.' },
          { v: { k: 'quiz', q: 'Paciente con sonda, sin fiebre ni síntomas. Urocultivo con 100 000 UFC de E. coli. ¿Qué haces?', opts: ['Tratar con ciprofloxacino', 'No tratar; revisar la sonda', 'Cambiar sonda y ceftriaxona'], a: 1 },
            say: 'Pausa. Paciente con sonda, sin fiebre ni síntomas, con urocultivo de cien mil colonias de E. coli. ¿Lo tratas?',
            exp: 'No. Es bacteriuria asintomática: tratarla no da beneficio y selecciona resistencias y difficile. Lo útil es preguntarse si la sonda todavía se necesita.' }
        ] },
        { ch: 'Neumonía nosocomial y sitio quirúrgico', sc: [
          { v: { k: 'list', t: 'Neumonía nosocomial y del ventilador', items: ['48 h o más de ingreso o de intubación', 'Pseudomonas, Acinetobacter, BLEE, MRSA', 'Pip-tazo, cefepime o meropenem', '± vancomicina o linezolid', '7 días'] },
            say: 'La neumonía intrahospitalaria aparece cuarenta y ocho horas o más después del ingreso, y la asociada a ventilador, cuarenta y ocho horas o más después de intubar. Los agentes son pseudomonas, Acinetobacter, enterobacterias productoras de betalactamasas y estafilococo resistente. Se trata con un antipseudomonas, más vancomicina o linezolid según el riesgo, por siete días.' },
          { v: { k: 'mech', t: 'Neumonía del ventilador: cómo llega',
              nodes: [{ id: 'boca', l: 'Flora de boca', ic: 'bacteria' }, { id: 'sec', l: 'Secreciones', ic: 'fluid', st: 'up' },
                { id: 'glo', l: 'Pasan el globo', ic: 'airway', st: 'bad' }, { id: 'pul', l: 'Neumonía', ic: 'lung', st: 'bad' }],
              links: [['boca', 'sec'], ['sec', 'glo'], ['glo', 'pul']],
              beats: ['boca', 'sec', 'glo', 'pul'],
              block: [{ at: 'glo', by: 'Extubar pronto', ic: 'ventilator' }, { at: 'sec>glo', by: 'Cabecera a 30–45°', ic: 'gauge' }, { at: 'boca', by: 'Higiene oral', ic: 'fluid' }] },
            say: 'En la boca del paciente intubado, la flora normal se cambia por gérmenes del hospital, como pseudomonas. Esas bacterias viven en las secreciones que se juntan arriba del globo del tubo. Poco a poco, las secreciones se escurren entre el globo y la tráquea, y bajan. Caen en las zonas de abajo y atrás del pulmón: neumonía asociada a ventilador. La mejor prevención es quitar el tubo pronto, con ventanas diarias de sedación y pruebas de respiración espontánea. Mientras tanto, la cabecera a treinta o cuarenta y cinco grados hace que las secreciones no bajen tan fácil. Y la higiene oral reduce las bacterias desde el origen.' },
          { v: { k: 'list', t: 'Sitio quirúrgico', items: ['Hasta 30 días; 90 con implante', 'S. aureus: el más común', 'Cefazolina 60 min antes de la incisión', 'Cortar el vello, no rasurar', 'Glucosa controlada y normotermia'] },
            say: 'La infección del sitio quirúrgico aparece en los primeros treinta días, o noventa si hay implante. El agente más común es el estafilococo dorado. Se previene con cefazolina en los sesenta minutos previos a la incisión, cortando el vello en lugar de rasurar, con glucosa controlada y manteniendo la temperatura. Se trata abriendo y drenando la herida.' }
        ] },
        { ch: 'Clostridioides difficile', sc: [
          { v: { k: 'mech', t: 'Antibióticos que abren la puerta',
              nodes: [{ id: 'atb', l: 'Antibióticos', ic: 'pill', at: [0, 0] }, { id: 'flo', l: 'Flora normal', ic: 'gut', st: 'down', at: [1, 0] },
                { id: 'esp', l: 'C. difficile', ic: 'bacteria', st: 'up', at: [2, 0] }, { id: 'tox', l: 'Toxinas A y B', ic: 'toxin', st: 'up', at: [2, 1] },
                { id: 'col', l: 'Colitis', ic: 'gut', st: 'bad', at: [1, 1] }, { id: 'dia', l: 'Diarrea', ic: 'fluid', st: 'bad', at: [0, 1] }],
              links: [['atb', 'flo'], ['flo', 'esp'], ['esp', 'tox'], ['tox', 'col'], ['col', 'dia']],
              beats: ['atb', 'flo', 'esp', 'tox', 'col', 'dia'],
              block: [{ at: 'atb', by: 'Suspender el antibiótico', ic: 'pill' }, { at: 'esp', by: 'Vanco oral o fidaxo', ic: 'pill' }] },
            say: 'Doña Teresa recibió ceftriaxona y levofloxacino, dos de los antibióticos que más predisponen. Esos antibióticos barren la flora normal del colon, la que no dejaba crecer a los intrusos. En ese terreno vacío germinan las esporas y crece difficile; esas esporas resisten el alcohol y viven meses en el ambiente. La bacteria suelta dos toxinas, la A y la B, que rompen las células del colon. El colon se inflama y se cubre de placas amarillas: colitis pseudomembranosa, con leucocitos muy altos. Sale agua: tres o más evacuaciones líquidas en veinticuatro horas. El primer paso es suspender el antibiótico que la provocó, si se puede. Y el tratamiento mata a la bacteria dentro del colon: vancomicina oral o fidaxomicina.' },
          { v: { k: 'list', t: 'Cuándo sospecharlo', items: ['3 o más evacuaciones líquidas en 24 h', 'Antibióticos en las últimas 12 semanas', 'Clindamicina, quinolonas, cefalosporinas', 'Hospitalización, edad, IBP', 'Leucocitosis a veces muy alta'] },
            say: 'Sospéchalo con diarrea en alguien que recibió antibióticos en las últimas doce semanas, sobre todo clindamicina, quinolonas y cefalosporinas. Otros factores son la hospitalización, la edad y los inhibidores de bomba de protones.' },
          { v: { k: 'flow', t: 'Diagnóstico y gravedad', steps: ['Solo en heces diarreicas', 'GDH + toxina; si discordante, PCR', 'Grave: leucocitos 15 000 o más o Cr mayor de 1.5', 'Fulminante: choque, íleo o megacolon', 'No repetir como prueba de curación'] },
            say: 'Se estudia solo en heces diarreicas, con glutamato deshidrogenasa más toxina, y con reacción en cadena de la polimerasa si no coinciden. No se repite la prueba para ver si se curó. La gravedad se decide con los leucocitos y la creatinina, y es fulminante si hay choque, íleo o megacolon.' },
          { v: { k: 'range', t: 'C. difficile: ¿es grave?', unit: 'mil leucos', min: 0, max: 40,
              bands: [[11, 'Normales', 'ok'], [15, 'Altos, no grave', 'warn'], [40, 'Grave', 'bad']],
              stops: [8, 13, 22] },
            say: 'Con leucocitos normales y creatinina de uno punto cinco o menos, el episodio no es grave. Aunque los leucocitos suban, mientras no lleguen a quince mil sigue sin ser grave. Con quince mil o más, o con creatinina mayor de uno punto cinco, es grave: doña Teresa tiene veintidós mil y uno punto ocho.' },
          { v: { k: 'predict', q: 'Ya no evacua, pero está distendida e hipotensa. ¿Mejoró?', opts: ['Sí: cedió la diarrea', 'No: puede ser megacolon', 'No: solo está deshidratada'], a: 1,
              then: { k: 'organ', t: 'Colitis fulminante', scale: 2, ids: ['descending-colon', 'transverse-colon'],
                ls: ['Colon: pared paralizada (íleo)', 'Transverso dilatado: megacolon'] } },
            say: 'Predice. Imagina que doña Teresa deja de evacuar, pero se le distiende el abdomen y baja su presión. ¿Mejoró?',
            exp: 'No: puede ser lo más grave, una colitis fulminante. La toxina inflamó tanto la pared del colon que se paraliza: es un íleo, y por eso la diarrea se detiene. El colon paralizado se dilata como un globo, sobre todo el transverso: megacolon tóxico, con riesgo de perforación. Se da vancomicina oral a dosis alta, también por vía rectal si hay íleo, más metronidazol intravenoso, y se llama a cirugía.' },
          { v: { k: 'vs', tab: 1, t: 'Colitis por difficile: tratamiento por episodio', rows: [['No grave o grave', 'Fidaxomicina o vancomicina oral', '10 días'], ['Fulminante', 'Vancomicina oral dosis alta + metronidazol IV', 'Colectomía si perfora'], ['1a recurrencia', 'Fidaxomicina', 'O vancomicina descendente'], ['2 o más recurrencias', 'Trasplante de microbiota fecal', '—']] },
            say: 'Primer episodio, grave o no: fidaxomicina, que tiene menos recurrencias, o vancomicina oral por diez días. Fulminante: vancomicina oral a dosis alta, rectal si hay íleo, más metronidazol intravenoso, y colectomía si perfora o hay megacolon. En recurrencias, fidaxomicina o vancomicina en dosis descendente, y con dos o más, trasplante de microbiota fecal.' },
          { v: { k: 'quiz', q: 'Doña Teresa: toxina positiva, leucocitos 22 000, creatinina 1.8. ¿Tratamiento?', opts: ['Metronidazol oral 10 días', 'Vancomicina oral 10 días', 'Loperamida y líquidos'], a: 1 },
            say: 'Pausa. Doña Teresa tiene toxina de difficile positiva, leucocitos de veintidós mil y creatinina de uno punto ocho. ¿Qué das?',
            exp: 'Vancomicina oral o fidaxomicina por diez días: es un episodio grave. El metronidazol oral ya no es de primera línea, y la loperamida está contraindicada porque favorece el megacolon.' }
        ] },
        { ch: 'Personal de salud y cierre', sc: [
          { v: { k: 'big', h: 'Pinchazo con aguja hueca', t: 'Regla de 3', s: 'Riesgo de transmisión: VHB ~30% (no vacunado), VHC ~1.8%, VIH ~0.3%.' },
            say: 'Para el personal de salud, la regla de tres: después de un pinchazo con aguja hueca, el riesgo de contagio es de treinta por ciento para hepatitis B en no vacunados, alrededor de uno punto ocho por ciento para hepatitis C, aunque la regla lo redondea a tres, y cero punto tres por ciento para VIH. Se lava con agua y jabón, se reporta, se toman pruebas basales y se inicia profilaxis de VIH en menos de setenta y dos horas si aplica.' },
          { v: { k: 'list', t: 'Doña Teresa: final del caso', items: ['C. difficile grave: vancomicina oral', 'Aislamiento de contacto, agua y jabón', 'Suspender levofloxacino y el IBP', 'Retirar la sonda que ya no necesita', 'Catéter central: revisar si sigue indicado'] },
            say: 'Doña Teresa tiene difficile grave: recibe vancomicina oral, queda en aislamiento de contacto con lavado de manos con agua y jabón, y se suspenden el levofloxacino y el inhibidor de bomba. Además se retira la sonda urinaria, que ya no necesitaba, y se revisa si el catéter central sigue indicado.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Cada día, pregunta: ¿este paciente todavía necesita la sonda, el catéter y el antibiótico? Retirar a tiempo es la mejor prevención.' },
            say: 'Perla: cada día, en cada paciente, pregunta si todavía necesita la sonda, el catéter y el antibiótico. Retirarlos a tiempo es la mejor prevención de infecciones intrahospitalarias.' },
          { v: { k: 'mnemo', t: 'Manos, retirar, desescalar', d: 'Catéter con S. aureus o Candida: retirar. Sonda sin síntomas: no tratar. Difficile: fidaxomicina o vancomicina oral; agua y jabón.' },
            say: 'Llévate tres verbos: manos, retirar y desescalar. Ahora practica en el algoritmo del taller con los cinco tipos de infección intrahospitalaria.' }
        ] }
      ],
      sections: [
        { h: 'Bacteriemia asociada a catéter (CLABSI)', html: `
<ul>
<li>Agentes: estafilococo coagulasa negativo, <b><i>S. aureus</i></b>, enterococo, gramnegativos, <b><i>Candida</i></b> (NPT, antibióticos de amplio espectro). Factores: catéter femoral, duración, NPT.</li>
<li>Diagnóstico: ≥2 hemocultivos (uno del catéter y uno periférico); crecimiento ≥2 h antes en el del catéter (tiempo diferencial) o mismo germen.</li>
<li>Tratamiento empírico: <b>vancomicina</b> ± cobertura de gramnegativos (y Pseudomonas en neutropenia/sepsis) ± equinocandina si hay riesgo de <i>Candida</i>.</li>
<li><b>Retirar el catéter</b> si: <i>S. aureus</i>, <i>Candida</i>, Pseudomonas, micobacterias, choque, tromboflebitis supurada, endocarditis o bacteriemia persistente &gt;72 h. <i>S. aureus</i>: eco (transesofágico) y ≥14 días de tratamiento.</li>
<li>Prevención (bundle): higiene de manos, barreras máximas, <b>clorhexidina</b>, evitar la femoral (preferir subclavia), revisar diario la necesidad, retirar pronto.</li>
</ul>` },
        { h: 'IVU asociada a sonda (CAUTI)', html: `
<ul>
<li><i>E. coli</i>, <i>Klebsiella</i>, <i>Proteus</i>, <i>Pseudomonas</i>, enterococo, <i>Candida</i>. Riesgo: duración de la sonda (el factor más importante), mujeres, DM.</li>
<li><b>No</b> se tamiza ni se trata la bacteriuria asintomática (excepto embarazo y antes de cirugía urológica con sangrado de mucosa).</li>
<li>Diagnóstico: síntomas (fiebre, dolor suprapúbico/flanco, delirio sin otra causa) + urocultivo ≥10³ UFC/mL de una muestra de la sonda nueva.</li>
<li>Tratamiento: <b>cambiar o retirar la sonda</b> antes del cultivo; antibiótico según cultivo, 7 días (10–14 si la respuesta es lenta).</li>
<li>Prevención: sondas solo con indicación, técnica aséptica, sistema cerrado, retirar lo antes posible.</li>
</ul>` },
        { h: 'Neumonía nosocomial y sitio quirúrgico', html: `
<ul>
<li><b>NIH</b> (≥48 h de ingreso) y <b>NAV</b> (≥48 h de intubación): <i>Pseudomonas</i>, <i>Acinetobacter</i>, enterobacterias (BLEE), <b>MRSA</b>. Empírico: antipseudomonas (pip-tazo, cefepime o meropenem) ± vancomicina/linezolid según riesgo y prevalencia local; 7 días. Prevención: cabecera 30–45°, ventanas de sedación, pruebas de respiración espontánea, higiene oral, extubación temprana.</li>
<li><b>Sitio quirúrgico</b>: superficial o profunda (≤30 días; ≤90 días con implante). <i>S. aureus</i> (la más común) y gramnegativos en cirugía abdominal. Prevención: <b>profilaxis con cefazolina en los 60 min previos a la incisión</b> (vancomicina si MRSA/alergia), no rasurar (cortar), control de glucosa, normotermia, baño con clorhexidina. Tratamiento: abrir y drenar, antibiótico si hay celulitis o datos sistémicos.</li>
</ul>` },
        { h: 'Clostridioides difficile', html: `
<ul>
<li>Factores: <b>antibióticos</b> (clindamicina, quinolonas, cefalosporinas, en las últimas 12 semanas), edad, hospitalización, IBP.</li>
<li>Clínica: ≥3 evacuaciones acuosas en 24 h, dolor, fiebre, leucocitosis (a veces muy alta). Colitis pseudomembranosa. <b>Fulminante</b>: hipotensión, íleo, megacolon.</li>
<li>Diagnóstico: solo en heces diarreicas; <b>GDH + toxina</b> (EIA); si discordante, PCR. No repetir para “prueba de curación”.</li>
<li>Gravedad: <b>grave</b> = leucocitos ≥15,000 o creatinina &gt;1.5.</li>
<li>Tratamiento: <b>fidaxomicina</b> (preferida, menos recurrencia) o <b>vancomicina oral</b> 10 días; fulminante: vancomicina oral (o rectal si hay íleo) dosis alta + <b>metronidazol IV</b>, cirugía (colectomía) si hay perforación o megacolon. Recurrencias: fidaxomicina, vancomicina en esquema descendente, <b>trasplante de microbiota fecal</b> (≥2 recurrencias); el bezlotoxumab se retiró del mercado en 2025.</li>
<li>Control: <b>aislamiento de contacto</b>, <b>agua y jabón</b> (el alcohol no mata las esporas), cloro para superficies, uso racional de antibióticos.</li>
</ul>` },
        { h: 'Riesgos para el personal de salud', html: `
<ul>
<li>Pinchazo con aguja hueca: riesgo de transmisión ~<b>30 % VHB</b> (no vacunado), ~<b>1.8 % VHC</b>, ~<b>0.3 % VIH</b> (“regla de 3”).</li>
<li>Lavar con agua y jabón; reportar; pruebas basales; PEP de VIH en &lt;72 h si aplica; VHB: vacuna ± inmunoglobulina según estado; VHC: vigilancia y tratar si se infecta.</li>
<li>TB: precauciones aéreas (N95); influenza/COVID: vacunación del personal.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Diarrea tras antibióticos → <b><i>C. difficile</i></b> → fidaxomicina o vancomicina oral.</li>
<li>Bacteriemia por <i>S. aureus</i> con catéter → <b>retirarlo</b> + eco + ≥14 días.</li>
<li>Paciente sondado, afebril, urocultivo positivo → <b>no tratar</b> (bacteriuria asintomática).</li>
<li>Profilaxis quirúrgica → <b>cefazolina en los 60 min previos</b>.</li>
<li>Lavado de manos para <i>C. difficile</i> → <b>agua y jabón</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Regla de 3 del pinchazo: VHB 30 %, VHC 3 %, VIH 0.3 %', d: 'Aproximaciones clásicas (VHC hoy ~1.8 %). Higiene de manos y retirar dispositivos: la mejor prevención.' },
      pearl: 'Retira o cambia la sonda antes de tomar el urocultivo en una IVU asociada a sonda: el biofilm contamina la muestra.',
      trap: 'El gel con alcohol no elimina las esporas de C. difficile: agua y jabón, y aislamiento de contacto.',
      guide: [
        'IDSA/SHEA 2021: fidaxomicina es la preferida para el primer episodio de C. difficile; el metronidazol solo si no hay alternativas en casos no graves.',
        'Tu guía coloca vancomicina oral o fidaxomicina como primera línea y metronidazol como opción; hoy el metronidazol oral ya no se recomienda.'
      ],
      refs: [
        'Johnson S, et al. Clinical Practice Guideline by IDSA and SHEA: 2021 Focused Update on C. difficile in adults. Clin Infect Dis 2021.',
        'Mermel LA, et al. Clinical practice guidelines for the diagnosis and management of intravascular catheter-related infection: IDSA. Clin Infect Dis 2009.',
        'Hooton TM, et al. Diagnosis, prevention, and treatment of catheter-associated UTI in adults: IDSA. Clin Infect Dis 2010.',
        'Kalil AC, et al. Management of HAP and VAP: IDSA/ATS. Clin Infect Dis 2016.'
      ]
    }
  },

  guias: {
    iaas: { src: SRC,
      puntos: [
        '5 grandes: sitio quirúrgico, neumonía nosocomial, IVU por catéter, torrente sanguíneo, gastrointestinales.',
        'Sitio quirúrgico: E. coli y S. aureus; superficial (30 d) o profunda (30–90 d); profilaxis antibiótica antes de la cirugía.',
        'NIH &gt;48 h de ingreso; NAV &gt;48 h de intubación; Pseudomonas, MRSA, Acinetobacter, Enterobacter.',
        'IVU por catéter: cultivo con síntomas + catéter &gt;48 h; bacteriuria asintomática solo se trata en embarazo y antes de cirugía urológica.',
        'C. difficile: antibióticos en las últimas 8 semanas; GDH → toxinas → PCR; fidaxomicina o vancomicina oral; trasplante fecal en recurrencia. Retirar catéter con hongos, hipotensión, MRSA o bacteriemia &gt;72 h.'
      ],
      ojo: ['La profilaxis quirúrgica se da <b>en los 60 minutos previos a la incisión</b> (no 24 h antes, como dice tu guía).', 'La bacteriuria asintomática <b>no</b> se trata en trasplante renal (&gt;1 mes) ni en otros trasplantes; solo en embarazo y antes de cirugía urológica con sangrado de mucosa (IDSA 2019).'],
      cards: [['Profilaxis quirúrgica', 'Cefazolina en los 60 min previos a la incisión']] }
  },

  cards: [
    ['Definición de nosocomial', '≥48 h después del ingreso'],
    ['Bacteriemia por catéter: cuándo retirarlo', 'S. aureus, Candida, Pseudomonas, choque, bacteriemia >72 h'],
    ['S. aureus en hemocultivo', 'Eco (TE) y ≥14 días de tratamiento'],
    ['Bacteriuria asintomática en sondado', 'No tratar'],
    ['IVU por sonda: antes del cultivo', 'Cambiar o retirar la sonda'],
    ['NAV: empírico', 'Antipseudomonas ± anti-MRSA'],
    ['Prevención de NAV', 'Cabecera 30–45°, despertar diario, extubación temprana'],
    ['Profilaxis quirúrgica', 'Cefazolina ≤60 min antes de la incisión'],
    ['C. difficile: factor de riesgo', 'Antibióticos (clindamicina, quinolonas, cefalosporinas), IBP'],
    ['C. difficile: tratamiento', 'Fidaxomicina o vancomicina oral'],
    ['C. difficile fulminante', 'Vancomicina oral alta + metronidazol IV; colectomía'],
    ['C. difficile recurrente', 'Fidaxomicina, vancomicina descendente, trasplante fecal'],
    ['Esporas de C. difficile', 'Agua y jabón (no alcohol); aislamiento de contacto'],
    ['Riesgo por pinchazo', 'VHB ~30 %, VHC ~1.8 %, VIH ~0.3 %']
  ],

  questions: [
    q({ id: 'iaas-01', dif: 1, stem: 'Paciente hospitalizado con ceftriaxona que presenta diarrea acuosa, fiebre y leucocitos de 17,000. Toxina de C. difficile positiva. ¿Tratamiento?', opts: ['Metronidazol oral o IV', 'Fidaxomicina o vancomicina oral', 'Vancomicina o daptomicina IV', 'Loperamida con rehidratación oral', 'Ciprofloxacino o rifaximina oral'], ans: 1,
      exp: 'Primer episodio grave (leucocitos ≥15,000 o creatinina >1.5 mg/dL): fidaxomicina o vancomicina oral por 10 días y suspender el antibiótico desencadenante si es posible.', why: ['El metronidazol ya no es primera línea; solo se usa en episodio no grave si no hay fidaxomicina ni vancomicina oral.', '', 'La vancomicina IV no se excreta a la luz del colon y la daptomicina no se usa para C. difficile.', 'Los antiperistálticos retienen la toxina y favorecen el megacolon tóxico; no tratan la infección.', 'Las quinolonas favorecen C. difficile y la rifaximina solo se usa como complemento en recurrencias.'], ref: 'IDSA/SHEA 2021' }),
    q({ id: 'iaas-02', dif: 2, stem: 'Paciente con catéter venoso central y bacteriemia por S. aureus. ¿Conducta?', opts: ['Sellar el catéter, antibiótico 14 días y ecocardiograma', 'Retirar el catéter, antibiótico ≥14 días y ecocardiograma', 'Retirar el catéter, antibiótico 5 a 7 días y hemocultivo de control', 'Cambiar el catéter sobre guía, antibiótico 14 días y ecocardiograma', 'Dejar el catéter, antibiótico IV 4 a 6 semanas y ecocardiograma'], ans: 1,
      exp: 'S. aureus en hemocultivo obliga a retirar el catéter, dar al menos 14 días de antibiótico IV desde el primer cultivo negativo y hacer ecocardiograma (idealmente transesofágico) para descartar endocarditis.', why: ['El sellado con antibiótico se intenta en gérmenes menos virulentos; con S. aureus el catéter se retira.', '', 'De 5 a 7 días basta para estafilococo coagulasa negativo; S. aureus requiere al menos 14 días y ecocardiograma.', 'El cambio sobre guía deja el trayecto infectado; en bacteriemia por S. aureus el catéter se retira.', 'Dejar el catéter con S. aureus perpetúa la bacteriemia aunque se prolongue el antibiótico.'], ref: 'IDSA 2009' }),
    q({ id: 'iaas-03', dif: 2, stem: 'Paciente con sonda urinaria, afebril, sin síntomas, con urocultivo de 10⁵ UFC/mL de E. coli. ¿Conducta?', opts: ['Antibiótico por 7 días y cambio de sonda antes de iniciarlo', 'No tratar; retirar la sonda si ya no es necesaria', 'Profilaxis antibiótica mientras tenga la sonda', 'Cambiar la sonda y repetir el urocultivo en 48 h', 'Irrigación vesical con antibiótico cada día'], ans: 1,
      exp: 'Bacteriuria asintomática con sonda: no se trata (excepto embarazo o antes de cirugía urológica con sangrado de mucosa); lo útil es retirar la sonda en cuanto deje de ser necesaria.', why: ['Es el manejo de la IVU sintomática asociada a sonda; la bacteriuria asintomática no se trata y tratarla genera resistencia.', '', 'La profilaxis antibiótica con sonda no previene la IVU y selecciona bacterias resistentes; no se recomienda.', 'En bacteriuria asintomática no se repiten cultivos; cambiar la sonda antes de cultivar aplica a la IVU sintomática.', 'La irrigación vesical con antibiótico no reduce la infección y favorece resistencias; no se recomienda.'], ref: 'IDSA 2010' }),
    q({ id: 'iaas-04', dif: 2, stem: '¿Cuándo debe administrarse la profilaxis antibiótica en una cirugía limpia?', opts: ['La noche previa, unas 12 horas antes', 'En los 60 minutos previos a la incisión', 'Al cerrar la herida, al final de la cirugía', 'Desde la incisión y por 7 días después', 'Al llegar a recuperación tras la cirugía'], ans: 1,
      exp: 'La profilaxis busca niveles tisulares adecuados al momento de la incisión: dosis única en los 60 minutos previos (120 minutos para vancomicina y quinolonas) y redosificar si la cirugía es larga.', why: ['Dada tantas horas antes, los niveles tisulares ya bajaron cuando se hace la incisión.', '', 'Si se da al cerrar, la herida ya se contaminó durante la cirugía sin niveles protectores en el tejido.', 'Prolongar la profilaxis por días no reduce la infección del sitio quirúrgico y aumenta resistencias y C. difficile.', 'En recuperación la contaminación ya ocurrió; el antibiótico debe estar en el tejido desde la incisión.'], ref: 'IDSA/ASHP 2013' }),
    q({ id: 'iaas-05', dif: 2, stem: 'Paciente con C. difficile con hipotensión, íleo y colon dilatado. ¿Tratamiento?', opts: ['Fidaxomicina oral y metronidazol IV', 'Vancomicina oral y rectal + metronidazol IV', 'Metronidazol IV + vancomicina IV', 'Vancomicina IV + metronidazol oral', 'Vancomicina oral seguida de rifaximina oral'], ans: 1,
      exp: 'C. difficile fulminante (hipotensión, íleo o megacolon): vancomicina 500 mg cada 6 h oral o por sonda, más vancomicina rectal si hay íleo, más metronidazol IV; valoración quirúrgica temprana y colectomía si empeora.', why: ['La fidaxomicina no se ha probado en la forma fulminante; con íleo se necesita vancomicina oral y rectal.', '', 'La vancomicina IV no llega a la luz del colon; en la forma fulminante se da por vía oral y rectal.', 'La vancomicina IV no llega a la luz del colon; en fulminante va oral o rectal y el metronidazol va IV.', 'Vancomicina seguida de rifaximina es una opción para recurrencias, no para colitis fulminante con choque e íleo.'], ref: 'IDSA/SHEA 2021' }),
    q({ id: 'iaas-06', dif: 2, stem: 'Paciente con tercera recurrencia de C. difficile. ¿Opción con mejor tasa de curación?', opts: ['Metronidazol oral prolongado', 'Trasplante de microbiota fecal', 'Vancomicina IV en dosis alta', 'Probióticos con Saccharomyces boulardii', 'Colectomía subtotal electiva'], ans: 1,
      exp: 'Tras dos o más recurrencias el trasplante de microbiota fecal cura más del 80 %, después de un curso de vancomicina o fidaxomicina. El bezlotoxumab se retiró del mercado en 2025 y ya no es opción.', why: ['El metronidazol ya no se recomienda en recurrencias y su uso prolongado causa neuropatía.', '', 'La vancomicina IV no llega a la luz del colon; en recurrencias se usa por vía oral en esquema descendente.', 'Los probióticos solos no han demostrado curar ni prevenir las recurrencias de C. difficile.', 'La colectomía se reserva para colitis fulminante con perforación o megacolon, no para recurrencias.'], ref: 'IDSA/SHEA 2021' }),
    q({ id: 'iaas-07', dif: 1, stem: '¿Qué medida de higiene es necesaria al atender a un paciente con C. difficile?', opts: ['Gel con alcohol, guantes y bata', 'Lavado con agua y jabón, guantes y bata', 'Mascarilla N95 y gel con alcohol', 'Aislamiento inverso con mascarilla quirúrgica', 'Gel con clorhexidina, guantes y cubrebocas'], ans: 1,
      exp: 'Las esporas de C. difficile resisten el alcohol: lavado de manos con agua y jabón, precauciones de contacto con guantes y bata, y limpieza ambiental con cloro.', why: ['El alcohol no destruye las esporas de C. difficile; por eso las manos se lavan con agua y jabón.', '', 'La N95 es para transmisión aérea como tuberculosis; C. difficile se transmite por contacto con esporas.', 'El aislamiento inverso protege al inmunosuprimido; C. difficile requiere precauciones de contacto para proteger a otros.', 'La clorhexidina no elimina esporas y el cubrebocas no sustituye a la bata en las precauciones de contacto.'], ref: 'IDSA/SHEA 2021' }),
    q({ id: 'iaas-08', dif: 2, stem: 'Paciente intubado hace 5 días con fiebre, secreción purulenta e infiltrado nuevo, en un hospital con MRSA frecuente. ¿Esquema?', opts: ['Ceftriaxona + azitromicina', 'Piperacilina-tazobactam + vancomicina', 'Ampicilina-sulbactam + clindamicina', 'Ceftriaxona + vancomicina', 'Piperacilina-tazobactam + metronidazol'], ans: 1,
      exp: 'NAV (≥48 h de intubación) en un hospital con MRSA frecuente: betalactámico antipseudomonas (piperacilina-tazobactam, cefepime o meropenem) más vancomicina o linezolid, por 7 días.', why: ['Es el esquema de neumonía adquirida en la comunidad; no cubre Pseudomonas ni MRSA, frecuentes en la NAV.', '', 'Cubre anaerobios de aspiración, pero no Pseudomonas ni MRSA, que son los gérmenes a cubrir en la NAV.', 'Cubre MRSA, pero la ceftriaxona no tiene actividad contra Pseudomonas, necesaria en la NAV.', 'Cubre Pseudomonas, pero no MRSA, y el metronidazol duplica la cobertura anaerobia sin beneficio.'], ref: 'IDSA/ATS 2016' }),
    q({ id: 'iaas-09', dif: 2, stem: '¿Cuál es el factor de riesgo más importante de IVU asociada a sonda?', opts: ['Sexo masculino', 'Duración de la sonda', 'Edad menor de 40 años', 'Hipertensión arterial', 'Uso de inhibidores de bomba'], ans: 1,
      exp: 'El riesgo de bacteriuria aumenta 3–7 % por cada día con la sonda; la mejor prevención es no ponerla sin indicación y retirarla lo antes posible.', why: ['La IVU asociada a sonda es más frecuente en mujeres por su uretra corta; el sexo masculino no es el factor principal.', '', 'La IVU asociada a sonda predomina en edad avanzada; la juventud no aumenta el riesgo.', 'La hipertensión no se asocia con IVU por sonda; el riesgo lo dan los días con la sonda puesta.', 'Los inhibidores de bomba se asocian con C. difficile y neumonía, no con IVU asociada a sonda.'], ref: 'IDSA 2010' }),
    q({ id: 'iaas-10', dif: 2, stem: 'Paciente con nutrición parenteral por catéter central y fiebre; hemocultivos con levaduras. ¿Conducta?', opts: ['Dejar el catéter y fluconazol; fondo de ojo y eco', 'Retirar el catéter y equinocandina; fondo de ojo y eco', 'Retirar el catéter sin antifúngico; fondo de ojo y eco', 'Retirar el catéter y vancomicina; fondo de ojo y eco', 'Cambiar el catéter sobre guía y fluconazol; fondo de ojo y eco'], ans: 1,
      exp: 'Candidemia por catéter: retirar el catéter, iniciar equinocandina, fondo de ojo para buscar endoftalmitis y ecocardiograma para endocarditis; tratar 14 días desde el primer hemocultivo negativo.', why: ['En candidemia asociada a catéter se recomienda retirarlo, y la equinocandina es el tratamiento inicial preferido.', '', 'Toda candidemia se trata con antifúngico aunque se retire el catéter, por el riesgo de siembra en ojo y corazón.', 'La vancomicina no tiene actividad contra hongos; las levaduras en el hemocultivo indican Candida.', 'El cambio sobre guía deja el biofilm infectado; el catéter se retira y se inicia de preferencia una equinocandina.'], ref: 'IDSA 2016 candidiasis' }),
    q({ id: 'iaas-11', dif: 2, stem: '¿Cuál es el riesgo aproximado de transmisión de VIH tras un pinchazo con aguja hueca de un paciente infectado?', opts: ['30 %', '1.8 %', '0.3 %', '0.09 %', '3 %'], ans: 2,
      exp: 'Por pinchazo con aguja hueca el riesgo de VIH es ~0.3 % (mucosas ~0.09 %); VHC ~1.8 % y VHB hasta 30 % sin vacuna. Por eso la profilaxis posexposición se inicia lo antes posible, dentro de 72 h.', why: ['Un riesgo cercano al 30 % corresponde a VHB en un trabajador no vacunado, no a VIH.', 'El 1.8 % es el riesgo aproximado de VHC por pinchazo; el de VIH es unas seis veces menor.', '', 'El 0.09 % es el riesgo de VIH tras exposición de mucosas, no tras pinchazo con aguja hueca.', 'Un 3 % sobreestima diez veces el riesgo de VIH por pinchazo, que es cercano al 0.3 %.'], ref: 'CDC' }),
    q({ id: 'iaas-12', dif: 2, stem: '¿Qué medida reduce las bacteriemias asociadas a catéter central?', opts: ['Povidona yodada, campo pequeño y preferir la femoral', 'Clorhexidina, barreras máximas y evitar la femoral', 'Cambiar el catéter cada 3 días sobre guía metálica', 'Vancomicina profiláctica IV durante toda la estancia', 'Gasa sobre el sitio y retiro hasta el egreso'], ans: 1,
      exp: 'Bundle de inserción: higiene de manos, clorhexidina con alcohol, barreras máximas y evitar la femoral (preferir subclavia); en el mantenimiento se revisa a diario y se retira el catéter en cuanto no sea necesario.', why: ['La clorhexidina es superior a la povidona, se usan barreras máximas y la femoral tiene más infección.', '', 'El cambio programado no reduce bacteriemias y el cambio sobre guía no se recomienda de rutina.', 'El antibiótico sistémico profiláctico no previene la bacteriemia por catéter y selecciona resistencias.', 'Dejar el catéter hasta el egreso aumenta el riesgo; se revisa a diario y se retira en cuanto no se necesita.'], ref: 'IDSA 2009' }),
    q({ id: 'iaas-13', dif: 2, stem: 'Paciente con IVU sintomática asociada a sonda de 3 semanas. ¿Qué haces antes de tomar el urocultivo?', opts: ['Tomar la muestra de la bolsa colectora', 'Cambiar o retirar la sonda', 'Irrigar la sonda con solución salina', 'Iniciar antibiótico empírico IV', 'Tomar la muestra del puerto de la sonda actual'], ans: 1,
      exp: 'Si la sonda lleva más de 2 semanas, su biofilm contamina la muestra y perpetúa la infección: se cambia (o retira) y el urocultivo se toma de la sonda nueva antes del antibiótico.', why: ['La orina de la bolsa colectora está estancada y contaminada; nunca sirve para urocultivo.', '', 'La irrigación no elimina el biofilm de la sonda vieja ni mejora la calidad de la muestra.', 'El antibiótico antes del cultivo lo negativiza o altera; primero se toma la muestra adecuada.', 'Con sonda de más de 2 semanas el puerto refleja el biofilm y no la vejiga; hay que cambiarla antes.'], ref: 'IDSA 2010' }),
    q({ id: 'iaas-14', dif: 2, stem: 'Paciente con diarrea en el hospital; ¿cuándo NO debes pedir prueba de C. difficile?', opts: ['Con 3 o más evacuaciones líquidas en 24 h', 'En heces formadas o como prueba de curación', 'Con leucocitosis y dolor abdominal', 'Con fiebre y antibiótico recibido la semana previa', 'En mayores de 65 años con diarrea nueva'], ans: 1,
      exp: 'Solo se analizan heces diarreicas (que toman la forma del recipiente); no se repite la prueba para confirmar curación porque la PCR y la toxina pueden seguir positivas semanas después.', why: ['Tres o más evacuaciones no formadas en 24 h sin otra causa es justo el criterio para pedir la prueba.', '', 'La leucocitosis con diarrea sugiere C. difficile grave, así que la prueba sí está indicada.', 'El antibiótico reciente es el principal factor de riesgo; con diarrea y fiebre la prueba está indicada.', 'La edad avanzada aumenta el riesgo de C. difficile; con diarrea nueva sí debe estudiarse.'], ref: 'IDSA/SHEA 2021' }),
    q({ id: 'iaas-15', dif: 2, stem: 'Paciente operado de colon con fiebre al 5º día y herida con eritema y secreción purulenta. ¿Primer paso?', opts: ['Antibiótico oral y curación cerrada', 'Retirar puntos, abrir y drenar la herida', 'Reforzar el cierre con más suturas', 'Compresas tibias y vigilar 48 h', 'Cultivar la secreción y esperar el resultado'], ans: 1,
      exp: 'La infección superficial del sitio quirúrgico se trata retirando puntos, abriendo y drenando la herida; se agrega antibiótico solo si hay celulitis mayor de 5 cm, datos sistémicos o sepsis.', why: ['El antibiótico sin drenaje no resuelve una colección purulenta; la base del tratamiento es abrir la herida.', '', 'Cerrar una herida infectada encierra el pus y favorece su extensión a planos profundos.', 'Con secreción purulenta ya hay infección establecida; el calor local no la drena y retrasa el tratamiento.', 'El cultivo ayuda a elegir antibiótico, pero no debe retrasar el drenaje, que es el tratamiento principal.'], ref: 'IDSA 2014 piel y tejidos' })
  ]
};
