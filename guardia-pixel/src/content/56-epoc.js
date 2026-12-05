// Tema 57 · EPOC (Neumología, semana 8)
const T = { topic: 'epoc', subj: 'neumo' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Neumo', vs: 'tu guía', name: 'Guía Neumo · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1by5z7_drpzSNZPiEH1e9SHIx5ui6osaTPySJ1mnDAWg/edit' };

export default {
  lessons: {
    epoc: {
      hook: 'EPOC = FEV₁/FVC <0.7 después del broncodilatador en alguien expuesto (tabaco o humo de leña). Lo que más reduce mortalidad: dejar de fumar, oxígeno crónico si hay hipoxemia y VMNI en la exacerbación hipercápnica. Los broncodilatadores de larga acción (LAMA/LABA) son el pilar.',
      nn: [], yt: 'COPD GOLD 2024 treatment exacerbation',
      video: [
        { ch: 'Qué es la EPOC', sc: [
          { v: { k: 'title', t: 'EPOC', s: 'Semana 8 · Neumología' },
            say: 'Semana ocho: la enfermedad pulmonar obstructiva crónica. Vas a entender por qué el aire se queda atrapado, qué inhalador toca y por qué el oxígeno de más daña.' },
          { v: { k: 'case', t: 'Fumador con disnea', p: { name: 'Gerardo', age: 63, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#9FD8FF' }, text: '40 paquetes-año. Disnea al caminar una cuadra (mMRC 2), tos con flema por las mañanas. Una exacerbación el año pasado sin hospitalización.', vit: { 'FEV1/FVC': '0.58', FEV1: '52%', SpO2: '91%' } },
            say: 'Conoce a Gerardo, de sesenta y tres años, con cuarenta paquetes año. Se ahoga al caminar una cuadra, tose con flema cada mañana y el año pasado tuvo una exacerbación sin hospital. Su espirometría posbroncodilatador: cociente de cero punto cincuenta y ocho y volumen del primer segundo de cincuenta y dos por ciento.' },
          { v: { k: 'list', t: 'Factores de riesgo', items: ['Tabaco: el principal', 'Humo de leña o biomasa (mujeres rurales)', 'Exposición ocupacional a polvos', 'Déficit de alfa-1 antitripsina', 'Infecciones y prematurez en la infancia'] },
            say: 'El principal es el tabaco. En México le sigue el humo de leña, sobre todo en mujeres que cocinaron con fogón. También cuentan los polvos del trabajo, el déficit de alfa uno antitripsina y el mal desarrollo pulmonar infantil.' },
          { v: { k: 'vs', a: 'Bronquitis crónica', b: 'Enfisema', rows: [['Definición', 'Tos productiva 3 meses, 2 años seguidos', 'Destrucción de paredes alveolares'], ['Aspecto', 'Abotagado azul', 'Soplador rosado'], ['Gases', 'Hipoxemia e hipercapnia tempranas', 'Gases casi normales hasta tarde'], ['DLCO', 'Normal', 'Baja'], ['Complicación', 'Cor pulmonale, policitemia', 'Bulas, neumotórax']] },
            say: 'Dos fenotipos clásicos. La bronquitis crónica es tos productiva tres meses al año, dos años seguidos: el abotagado azul, con hipoxemia, hipercapnia, policitemia y cor pulmonale. El enfisema destruye las paredes alveolares: el soplador rosado, delgado, con labios fruncidos y difusión de monóxido de carbono baja.' },
          { v: { k: 'mech', t: 'Por qué el aire se queda atrapado',
              nodes: [{ id: 'humo', ic: 'smoke', l: 'Tabaco o leña' }, { id: 'infl', ic: 'immune', l: 'Inflamación', st: 'up' }, { id: 'prot', ic: 'enzyme', l: 'Elastasa', st: 'up' },
                { id: 'alv', ic: 'alveolus', l: 'Alvéolo roto', st: 'bad' }, { id: 'via', ic: 'airway', l: 'Vía colapsa' }, { id: 'aire', ic: 'lung', l: 'Aire atrapado', st: 'up' }],
              links: [['humo', 'infl'], ['infl', 'prot'], ['prot', 'alv'], ['alv', 'via'], ['via', 'aire']],
              beats: [['humo'], ['infl'], ['prot'], ['alv'], ['via'], ['aire']],
              block: { at: 'via>aire', by: 'Broncodilatador', ic: 'pill' } },
            say: 'Todo empieza con el humo del tabaco o de la leña, respirado durante años. El humo enciende una inflamación crónica con neutrófilos y macrófagos. Esas células sueltan proteasas, como la elastasa, que se comen las fibras elásticas del pulmón. Sin ellas, el alvéolo se rompe y pierde el resorte que empuja el aire hacia fuera. Los bronquios pequeños pierden lo que los jalaba para estar abiertos, y al exhalar se cierran antes de tiempo. El aire ya no alcanza a salir: se queda atrapado y el pulmón se hiperinsufla. Los broncodilatadores abren esos bronquios y baja el atrapamiento.' },
          { v: { k: 'organ', t: 'Dónde destruye el tabaco', stage: 1, ids: ['FMA7338', 'FMA7372', 'FMA26661', 'FMA7362'],
              ls: ['Ápice der.: enfisema', 'Ápice izq.: bulas', 'Vía aérea: se colapsa', 'Bases: respetadas'] },
            say: 'Así se ve el enfisema del fumador. Empieza arriba, en los ápices, destruyendo el centro del lobulillo: es centrolobulillar. Ahí se forman bulas, sacos de aire que pueden romperse y dar un neumotórax. Sin alvéolos que la jalen, la vía aérea pequeña se cierra al exhalar y atrapa el aire. Las bases quedan respetadas: un enfisema de las bases en un joven sugiere déficit de alfa uno antitripsina.' }
        ] },
        { ch: 'Diagnóstico y GOLD', sc: [
          { v: { k: 'predict', q: 'Gerardo fuma, tose cada mañana y su Rx muestra hiperinsuflación. ¿Ya puedes decir que tiene EPOC?', opts: ['Sí: clínica y tabaco', 'No: falta espirometría', 'No: falta tomografía'], a: 1,
              then: { k: 'big', h: 'Diagnóstico de EPOC', t: 'FEV1/FVC <0.70', s: 'Posbroncodilatador, con síntomas y exposición. Sin espirometría no hay diagnóstico.' } },
            say: 'Predice. Gerardo fuma, tose cada mañana y su radiografía muestra hiperinsuflación. ¿Con eso ya puedes decir que tiene EPOC?',
            exp: 'No: sin espirometría no hay EPOC, aunque fume y tosa. Se necesitan síntomas crónicos, una exposición de riesgo y un cociente menor de cero punto setenta después del broncodilatador. Se mide después para quedarse con la obstrucción fija, la que no revierte como en el asma. Gerardo, con cero punto cincuenta y ocho, sí tiene EPOC.' },
          { v: { k: 'range', t: 'Gravedad GOLD por FEV1', unit: '% predicho', min: 0, max: 100,
              bands: [[30, 'GOLD 4 · muy grave', 'bad', 1], [50, 'GOLD 3 · grave', 'bad', 1], [80, 'GOLD 2 · moderada', 'warn', 1], [100, 'GOLD 1 · leve', 'ok']],
              stops: [90, 65, 40, 20, 52], at: [0, 2, 3, 4, 5] },
            say: 'La gravedad se mide con el volumen del primer segundo. GOLD uno, ochenta por ciento o más. GOLD dos, de cincuenta a setenta y nueve. GOLD tres, de treinta a cuarenta y nueve. GOLD cuatro, menos de treinta. Gerardo, con cincuenta y dos, es GOLD dos.' },
          { v: { k: 'flow', t: 'Grupo ABE: decide el inhalador', steps: ['¿2 o más exacerbaciones o 1 hospitalizada? → E', 'Si no: ¿mMRC 2 o más o CAT 10 o más? → B', 'Si no → A'] },
            say: 'Pero el inhalador no se elige con el grado sino con el grupo. Con dos o más exacerbaciones al año, o una que lo hospitalizó, es grupo E. Si no, con escala mMRC de dos o más, o cuestionario CAT de diez o más, es grupo B. Con pocos síntomas, grupo A. Gerardo, con una exacerbación sin hospital y mMRC dos, es grupo B.' },
          { v: { k: 'list', t: 'Estudios que se piden', items: ['Rx: hiperinsuflación, diafragmas planos', 'Oximetría y gasometría', 'BH: policitemia, eosinófilos', 'Alfa-1 antitripsina una vez en todos', 'Eco si hay datos de cor pulmonale'] },
            say: 'Además de la espirometría: radiografía, con hiperinsuflación y diafragmas aplanados; oximetría y gasometría; biometría para buscar policitemia y contar eosinófilos; alfa uno antitripsina una vez en todos; y ecocardiograma si hay datos de cor pulmonale.' },
          { v: { k: 'quiz', q: 'Mujer de 40 años, no fuma, enfisema en las bases y transaminasas altas. ¿Qué pides?', opts: ['Prueba de cloro en sudor', 'Nivel de alfa-1 antitripsina', 'Tomografía de senos paranasales'], a: 1 },
            say: 'Pausa. Mujer de cuarenta años que nunca fumó, con enfisema en las bases pulmonares y transaminasas elevadas. ¿Qué pides?',
            exp: 'Nivel de alfa uno antitripsina. El déficit causa enfisema panlobulillar en las bases a edad temprana, y como la proteína anómala se queda atrapada en el hígado, también hepatopatía.' }
        ] },
        { ch: 'Tratamiento estable', sc: [
          { v: { k: 'list', t: 'Lo que más cambia el pronóstico', items: ['Dejar de fumar (vareniclina)', 'Oxígeno crónico si hay hipoxemia', 'Vacunas: influenza, neumococo, COVID, VSR', 'Rehabilitación pulmonar'] },
            say: 'Antes de los inhaladores: dejar de fumar es lo único que frena la caída de la función pulmonar, y junto con el oxígeno crónico en la hipoxemia, alarga la vida. Más vacunas y rehabilitación.' },
          { v: { k: 'mech', t: 'Cómo abren el bronquio LAMA y LABA',
              nodes: [{ id: 'vag', ic: 'brain', l: 'Nervio vago', at: [0, 0] }, { id: 'ach', ic: 'hormone', l: 'Acetilcolina', st: 'up', at: [1, 0] }, { id: 'mus', ic: 'muscle', l: 'Músculo tenso', st: 'up', at: [2, 0] },
                { id: 'bro', ic: 'airway', l: 'Vía estrecha', st: 'bad', at: [2, 1] }, { id: 'dis', ic: 'lung', l: 'Disnea', st: 'bad', at: [2, 2] }, { id: 'laba', ic: 'pill', l: 'LABA (beta 2)', at: [1, 1] }],
              links: [['vag', 'ach'], ['ach', 'mus'], ['mus', 'bro'], ['bro', 'dis'], ['laba', 'mus', 'brake']],
              beats: ['vag', 'ach', 'mus', ['bro', 'dis'], 'laba'],
              block: { at: 'ach>mus', by: 'LAMA (tiotropio)', ic: 'pill' } },
            say: 'En la EPOC, la parte de la obstrucción que sí se abre depende sobre todo del nervio vago. El vago suelta acetilcolina sobre el bronquio. La acetilcolina se pega a su receptor y el músculo liso se aprieta. La vía se estrecha y Gerardo se ahoga al caminar una cuadra. El beta agonista de acción larga relaja ese músculo por otro camino, el receptor beta dos. El antimuscarínico de acción larga, como el tiotropio, tapa el receptor de la acetilcolina: juntos abren más que cada uno solo.' },
          { v: { k: 'vs', tab: 1, t: 'Inhalador inicial según el grupo', rows: [['A', 'Un broncodilatador', 'De larga acción de preferencia'], ['B', 'LAMA + LABA', 'Doble broncodilatador'], ['E', 'LAMA + LABA', '+ CSI si eosinófilos 300 o más']] },
            say: 'Por eso, grupo A: un broncodilatador, de preferencia de acción larga. Grupos B y E: doble broncodilatador, y en el E se agrega corticoide inhalado si los eosinófilos son de trescientos o más. Todos llevan salbutamol de rescate.' },
          { v: { k: 'predict', q: 'Gerardo es grupo B y tiene 350 eosinófilos. ¿Le agregas corticoide inhalado?', opts: ['Sí, desde hoy', 'Todavía no', 'Sí, y sin LABA'], a: 1,
              then: { k: 'range', t: 'Eosinófilos y corticoide inhalado', unit: 'cél/µL', min: 0, max: 600,
                bands: [[100, 'CSI no ayuda', 'info', 1], [300, 'Considerar CSI', 'warn', 1], [600, 'CSI si se exacerba', 'ok']],
                stops: [60, 200, 350], at: [0, 2, 3] } },
            say: 'Predice. Gerardo es grupo B y su biometría trae trescientos cincuenta eosinófilos. ¿Le agregas corticoide inhalado?',
            exp: 'Todavía no: en la EPOC el corticoide inhalado solo sirve a quien se exacerba, y aumenta el riesgo de neumonía. Con menos de cien eosinófilos casi no ayuda. De cien a trescientos se considera si las exacerbaciones siguen con doble broncodilatador. Con trescientos o más ayuda más, como con los trescientos cincuenta de Gerardo, pero solo si llega a ser grupo E.' },
          { v: { k: 'tip', kind: 'trap', t: 'En EPOC el corticoide inhalado nunca va solo y aumenta el riesgo de neumonía. Se reserva para eosinófilos altos con exacerbaciones.' },
            say: 'Trampa: a diferencia del asma, en la EPOC el corticoide inhalado nunca va solo, sin broncodilatador.' },
          { v: { k: 'mech', t: 'Hipoxemia crónica: del pulmón al corazón',
              nodes: [{ id: 'hipox', ic: 'o2', l: 'Hipoxemia', st: 'down', at: [0, 0] }, { id: 'vaso', ic: 'vessel', l: 'Vasoconstric.', at: [1, 0] }, { id: 'htp', ic: 'gauge', l: 'P. pulmonar', st: 'up', at: [2, 0] },
                { id: 'vd', ic: 'heart', l: 'VD se cansa', st: 'bad', at: [2, 1] }, { id: 'edema', ic: 'fluid', l: 'Cor pulmonale', at: [2, 2] }, { id: 'poli', ic: 'marrow', l: 'Policitemia', st: 'up', at: [0, 1] }],
              links: [['hipox', 'vaso'], ['vaso', 'htp'], ['htp', 'vd'], ['vd', 'edema'], ['hipox', 'poli']],
              beats: [['hipox'], ['vaso'], ['htp'], ['vd'], ['edema'], ['poli']],
              block: { at: 'hipox', by: 'Oxígeno 15 h al día', ic: 'o2' } },
            say: 'Con los años, la sangre sale del pulmón con poco oxígeno: es la hipoxemia crónica. El pulmón cierra sus arteriolas donde falta oxígeno: es la vasoconstricción hipóxica. Si se cierran en todo el pulmón, sube la presión de la arteria pulmonar. El ventrículo derecho empuja contra esa presión, se agranda y se cansa. Cuando falla, la sangre se estanca atrás: piernas hinchadas, hígado grande y yugulares llenas, el cor pulmonale. La misma hipoxemia hace que el riñón suelte más eritropoyetina: policitemia. El oxígeno crónico corrige la hipoxemia y frena toda la cadena: por eso reduce la mortalidad.' },
          { v: { k: 'range', t: 'PaO2 en reposo: ¿oxígeno en casa?', unit: 'mmHg', min: 40, max: 80,
              bands: [[55, 'O2 15 h al día', 'bad'], [59, 'Con cor pulmonale', 'warn'], [80, 'Sin O2 crónico', 'ok']],
              stops: [52, 57, 61] },
            say: 'Con presión arterial de oxígeno de cincuenta y cinco o menos en reposo, o saturación de ochenta y ocho o menos, va oxígeno en casa quince horas al día. De cincuenta y seis a cincuenta y nueve, solo con cor pulmonale o hematocrito mayor de cincuenta y cinco. Gerardo tiene sesenta y uno en reposo: todavía no lo necesita.' }
        ] },
        { ch: 'La exacerbación', sc: [
          { v: { k: 'case', t: 'Seis meses después', p: { name: 'Gerardo', age: 63, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#9FD8FF' }, text: 'Tres días con más disnea, más esputo y ahora verde. Somnoliento. En la ambulancia le pusieron mascarilla con reservorio.', vit: { SpO2: '99%', pH: '7.28', PaCO2: '68' } },
            say: 'Seis meses después, Gerardo llega con tres días de más disnea y más esputo, ahora verde. Trae mascarilla con reservorio y satura noventa y nueve, pero está somnoliento. Su gasometría: pH de siete punto veintiocho y dióxido de carbono de sesenta y ocho.' },
          { v: { k: 'mech', t: 'Exacerbación: por qué se acumula el CO2',
              nodes: [{ id: 'inf', ic: 'virus', l: 'Infección', at: [0, 0] }, { id: 'moc', ic: 'fluid', l: 'Moco y espasmo', st: 'up', at: [1, 0] }, { id: 'atr', ic: 'lung', l: 'Más atrapado', st: 'up', at: [2, 0] },
                { id: 'dia', ic: 'muscle', l: 'Diafragma cede', st: 'bad', at: [2, 1] }, { id: 'ven', ic: 'airway', l: 'Ventila menos', st: 'down', at: [1, 1] }, { id: 'co2', ic: 'co2', l: 'CO2 y acidosis', st: 'bad', at: [0, 1] }],
              links: [['inf', 'moc'], ['moc', 'atr'], ['atr', 'dia'], ['dia', 'ven'], ['ven', 'co2']],
              beats: ['inf', 'moc', 'atr', 'dia', 'ven', 'co2'],
              block: { at: 'dia', by: 'Ventilación no invasiva', ic: 'ventilator' } },
            say: 'Casi siempre la exacerbación la dispara una infección, viral o bacteriana, como sugiere el esputo verde de Gerardo. La infección llena los bronquios de moco y los aprieta todavía más. Sale menos aire en cada exhalación y el pulmón se infla más. Con el tórax inflado, el diafragma queda plano, trabaja en desventaja y se cansa. Un diafragma cansado mueve poco aire, aunque Gerardo respire rápido. El dióxido de carbono se acumula, el pH baja: acidosis respiratoria. La ventilación no invasiva empuja aire en cada respiración y descansa al diafragma: así baja el dióxido de carbono.' },
          { v: { k: 'predict', q: 'Gerardo retiene CO2 y lleva oxígeno a flujo alto con reservorio. ¿Qué le pasa a su CO2?', opts: ['Sube', 'Baja', 'No cambia'], a: 0,
              then: { k: 'mech', t: 'Oxígeno de más: por qué sube el CO2',
                nodes: [{ id: 'o2', ic: 'o2', l: 'O2 a chorro', st: 'up', at: [1, 0] }, { id: 'vaso', ic: 'vessel', l: 'Vasos abiertos', at: [0, 1] }, { id: 'hb', ic: 'rbc', l: 'Hb suelta CO2', at: [2, 1] },
                  { id: 'co2', ic: 'co2', l: 'CO2 en sangre', st: 'up', at: [1, 2] }, { id: 'cer', ic: 'brain', l: 'Somnolencia', st: 'bad', at: [2, 2] }],
                links: [['o2', 'vaso'], ['o2', 'hb'], ['vaso', 'co2'], ['hb', 'co2'], ['co2', 'cer']],
                beats: [['o2'], ['vaso'], ['hb'], ['co2'], ['cer']] } },
            say: 'Predice. Gerardo retiene dióxido de carbono y lleva oxígeno a flujo alto con reservorio. ¿Qué le pasa a su dióxido de carbono?',
            exp: 'Sube: el oxígeno a chorro empeora la hipercapnia. Primero, abre los vasos de zonas que casi no ventilan, y esa sangre ya no se limpia de dióxido de carbono. Segundo, la hemoglobina cargada de oxígeno suelta el dióxido de carbono que llevaba: el efecto Haldane. Resultado: el dióxido de carbono sube y el pH baja. Gerardo está somnoliento por narcosis de dióxido de carbono: la meta es saturar de ochenta y ocho a noventa y dos.' },
          { v: { k: 'flow', t: 'Manejo de la exacerbación', steps: ['O2 controlado: SpO2 88 a 92%', 'Salbutamol + ipratropio', 'Prednisona 40 mg por 5 días', 'Antibiótico si hay esputo purulento', 'pH ≤7.35 con PaCO2 >45 → VMNI'] },
            say: 'El manejo: oxígeno controlado a ochenta y ocho a noventa y dos por ciento. Salbutamol con ipratropio. Prednisona cuarenta miligramos por cinco días. Antibiótico si el esputo es purulento. Y ventilación no invasiva si el pH es de siete punto treinta y cinco o menos con dióxido de carbono mayor de cuarenta y cinco.' },
          { v: { k: 'quiz', q: 'Gerardo: pH 7.28, PaCO2 68, somnoliento con reservorio. ¿Qué haces primero?', opts: ['Subir O2 a 15 L y observar', 'Meta 88–92% e iniciar VMNI', 'Intubar sin probar VMNI'], a: 1 },
            say: 'Pausa. Gerardo tiene acidosis respiratoria y está somnoliento con oxígeno a flujo alto. ¿Qué haces primero?',
            exp: 'Bajar el oxígeno a ochenta y ocho a noventa y dos por ciento e iniciar ventilación no invasiva, que reduce la intubación y la mortalidad. Se intuba si falla, si no la tolera o si está en paro.' },
          { v: { k: 'list', t: 'Antibiótico en exacerbación', items: ['Indicación: esputo purulento + otro dato', 'O si necesita ventilación', 'Amoxi-clav, doxiciclina o macrólido', 'Riesgo de Pseudomonas: quinolona', 'Duración: 5 a 7 días'] },
            say: 'Los cardinales de Anthonisen son más disnea, más esputo y esputo purulento. Antibiótico con dos de ellos si uno es la purulencia, o si necesita ventilación: amoxicilina con clavulanato, doxiciclina o macrólido, cinco a siete días. Con riesgo de pseudomonas, levofloxacino.' }
        ] },
        { ch: 'Cierre y perlas', sc: [
          { v: { k: 'list', t: 'Gerardo: final del caso', items: ['VMNI 24 h: pH 7.36', 'Prednisona 5 días + amoxi-clav', 'Ahora es grupo E (eosinófilos 350)', 'Egresa con LAMA + LABA + CSI', 'Vacunas, rehabilitación y vareniclina'] },
            say: 'Con ventilación no invasiva, en veinticuatro horas el pH de Gerardo sube a siete punto treinta y seis. Esta exacerbación lo hospitalizó: ahora es grupo E, y con trescientos cincuenta eosinófilos egresa con doble broncodilatador más corticoide inhalado, vacunas, rehabilitación y vareniclina.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Lo que reduce mortalidad en EPOC: dejar de fumar, oxígeno crónico si hay hipoxemia y VMNI en la exacerbación hipercápnica.' },
            say: 'Perla: reducen la mortalidad dejar de fumar, el oxígeno crónico con hipoxemia y la ventilación no invasiva en la exacerbación con acidosis.' },
          { v: { k: 'mnemo', t: '88 a 92 y ABE', d: 'Exacerbación: oxígeno con meta 88–92%. Crónico: grupo A uno, B y E doble broncodilatador; CSI solo con eosinófilos ≥300.' },
            say: 'Llévate dos claves: en la exacerbación, oxígeno con meta de ochenta y ocho a noventa y dos. En el estable, el grupo decide: A uno, B y E dos broncodilatadores, y corticoide solo en el E con eosinófilos altos.' }
        ] }
      ],
      sections: [
        { h: 'Definición y diagnóstico', html: `
<ul>
<li>Síntomas respiratorios crónicos (disnea, tos, expectoración) + exposición (<b>tabaco</b>, <b>humo de leña/biomasa</b>, ocupacional) + <b>FEV₁/FVC &lt;0.70 posbroncodilatador</b>.</li>
<li>Fenotipos: <b>bronquitis crónica</b> (tos productiva ≥3 meses en 2 años seguidos; “abotagado azul”: hipoxemia, hipercapnia, cor pulmonale) y <b>enfisema</b> (destrucción alveolar; “soplador rosado”: delgado, labios fruncidos, DLCO baja). Centrolobulillar (tabaco, lóbulos superiores) vs panlobulillar (<b>déficit de alfa-1 antitripsina</b>, bases, joven).</li>
<li>Estudios: espirometría (FEV₁ ↓, ↑ volumen residual y CPT por atrapamiento), RX (hiperinsuflación, diafragmas planos, bulas), oximetría/gasometría, BH (policitemia), <b>alfa-1 antitripsina una vez en todos</b>, eosinófilos (guían el CSI), eco si hay cor pulmonale.</li>
<li>Índice tabáquico = cigarros/día × años / 20 (paquetes-año). Exposición a leña = horas/día × años.</li>
</ul>` },
        { h: 'Clasificación GOLD', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Grado</th><th>FEV₁ posBD</th></tr>
<tr><td>GOLD 1 leve</td><td>≥80 %</td></tr>
<tr><td>GOLD 2 moderado</td><td>50–79 %</td></tr>
<tr><td>GOLD 3 grave</td><td>30–49 %</td></tr>
<tr><td>GOLD 4 muy grave</td><td>&lt;30 %</td></tr>
</table></div>
<ul>
<li>Grupos (GOLD 2023+): <b>A</b> (0–1 exacerbación sin hospitalización, mMRC 0–1/CAT &lt;10), <b>B</b> (igual pero mMRC ≥2/CAT ≥10), <b>E</b> (≥2 exacerbaciones o ≥1 hospitalizada).</li>
</ul>` },
        { h: 'Tratamiento estable', html: `
<ul>
<li><b>Dejar de fumar</b> (vareniclina, TRN, bupropión), evitar humo de leña, <b>vacunas</b> (influenza, neumococo, COVID, Tdap, VSR ≥60 años), <b>rehabilitación pulmonar</b> (grupos B y E).</li>
<li><b>Fármacos</b>: A → un broncodilatador (preferible de larga acción); B → <b>LAMA + LABA</b>; E → LAMA + LABA; <b>+ CSI si eosinófilos ≥300</b> (o ≥100 con exacerbaciones). Siempre SABA de rescate. Si persisten exacerbaciones con eosinófilos &lt;100: roflumilast (FEV₁ &lt;50 % y bronquitis crónica) o azitromicina (no fumadores actuales). Dupilumab en EPOC eosinofílica.</li>
<li>CSI aumenta el riesgo de <b>neumonía</b>; no se usa CSI sin broncodilatador de larga acción en EPOC.</li>
<li><b>Oxígeno crónico</b> (≥15 h/día): PaO₂ ≤55 mmHg o SatO₂ ≤88 %; o PaO₂ 56–59 con cor pulmonale, policitemia (Hto &gt;55 %) o IC derecha. Reduce mortalidad.</li>
<li>Avanzado: reducción de volumen pulmonar (enfisema heterogéneo de lóbulos superiores), válvulas endobronquiales, bullectomía, trasplante.</li>
</ul>` },
        { h: 'Exacerbación', html: `
<ul>
<li>Empeoramiento agudo de disnea, tos o esputo; causa más común: <b>infecciones virales</b> (rinovirus) y bacterianas (<i>H. influenzae</i>, neumococo, <i>Moraxella</i>). Descartar neumonía, TEP, IC, neumotórax.</li>
<li><b>O₂ controlado</b> (meta SatO₂ <b>88–92 %</b>; exceso → hipercapnia por menor impulso y peor V/Q). Gasometría.</li>
<li><b>SABA ± SAMA</b> (salbutamol + ipratropio). <b>Prednisona 40 mg × 5 días</b>.</li>
<li><b>Antibiótico</b> (5–7 días) si hay ≥2 de: más disnea, más volumen de esputo, <b>esputo purulento</b> (debe incluir purulencia), o si requiere ventilación: amoxicilina-clavulanato, doxiciclina o macrólido; quinolona/antipseudomonas si hay riesgo.</li>
<li><b>VMNI</b> si pH ≤7.35 con PaCO₂ &gt;45 (acidosis respiratoria): reduce intubación y mortalidad. Intubar si falla o no se tolera.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Fumador con FEV₁/FVC 0.6 posBD → <b>EPOC</b>.</li>
<li>Joven con enfisema basal y hepatopatía → <b>déficit de alfa-1 antitripsina</b>.</li>
<li>PaO₂ 52 en reposo → <b>O₂ crónico</b>.</li>
<li>Exacerbación con pH 7.30 y PaCO₂ 62 → <b>VMNI</b>.</li>
<li>Paciente con EPOC al que se le da O₂ al 100 % y se pone somnoliento → hipercapnia: meta 88–92 %.</li>
<li>Grupo E con eosinófilos 400 → <b>LAMA + LABA + CSI</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Lo que alarga la vida: dejar de fumar + O₂ (si hay hipoxemia)', d: 'Broncodilatadores de larga acción (LAMA/LABA) para síntomas y crisis; CSI solo con eosinófilos altos; VMNI en exacerbación con acidosis respiratoria.' },
      pearl: 'En la exacerbación de EPOC la meta de saturación es 88–92 %: más oxígeno puede empeorar la hipercapnia.',
      trap: 'El diagnóstico de EPOC requiere la espirometría POSbroncodilatador; sin ella, no hay EPOC (aunque el paciente fume y tosa).',
      guide: [
        'GOLD 2023–2025: los grupos C y D se fusionaron en el grupo E (exacerbaciones); LAMA + LABA es el tratamiento inicial en B y E.',
        'Tu guía usa los grupos A–D antiguos; el examen puede preguntar cualquiera de las dos versiones.'
      ],
      refs: [
        'Global Initiative for Chronic Obstructive Lung Disease (GOLD) 2025 Report.',
        'Agustí A, et al. GOLD 2023 executive summary. Eur Respir J 2023.',
        'Long-Term Oxygen Treatment Trial Research Group. A randomized trial of long-term oxygen for COPD with moderate desaturation. N Engl J Med 2016.',
        'Wedzicha JA, et al. Management of COPD exacerbations: ERS/ATS guideline. Eur Respir J 2017.'
      ]
    }
  },

  guias: {
    epoc: { src: SRC,
      puntos: [
        'Tabaquismo (90 %), biomasa, déficit de alfa-1 antitripsina; FEV₁/FVC &lt;0.70.',
        'Grados GOLD por FEV₁ (≥80, 50–79, 30–49, &lt;30) y grupos por síntomas (mMRC, CAT) y exacerbaciones.',
        'Bronquitis crónica (abotagado azul: hipoxemia + hipercapnia) vs enfisema (soplador rosado; centrolobulillar en fumadores, panacinar en alfa-1).',
        'Tratamiento: dejar de fumar, vacunas, rehabilitación; broncodilatadores; O₂ si PaO₂ ≤55 o SatO₂ ≤88 % (meta &gt;90 %).',
        'Exacerbación: SABA, esteroide oral, antibiótico si aumentan disnea, tos o esputo.'
      ],
      ojo: [
        'GOLD actual: grupo <b>E</b> sustituye a C y D, y el inicio en B y E es <b>LAMA + LABA</b>; el CSI solo con eosinófilos ≥300.',
        'En la exacerbación la meta de SatO₂ es <b>88–92 %</b> (tu guía dice &gt;90 % para el O₂ crónico).'
      ],
      cards: [['Índice tabáquico', 'Cigarros al día × años / 20 = paquetes-año']] }
  },

  cards: [
    ['Diagnóstico de EPOC', 'FEV₁/FVC <0.70 posbroncodilatador + exposición'],
    ['Causa #2 de EPOC en México', 'Humo de leña (biomasa)'],
    ['GOLD 3', 'FEV₁ 30–49 %'],
    ['Grupo E (GOLD)', '≥2 exacerbaciones o ≥1 hospitalizada'],
    ['Tratamiento inicial grupo B y E', 'LAMA + LABA'],
    ['Cuándo agregar CSI en EPOC', 'Eosinófilos ≥300 (o ≥100 con exacerbaciones)'],
    ['Riesgo del CSI en EPOC', 'Neumonía'],
    ['O₂ crónico', 'PaO₂ ≤55 o SatO₂ ≤88 % (≥15 h/día)'],
    ['Reducen mortalidad en EPOC', 'Dejar de fumar y O₂ crónico en hipoxémicos'],
    ['Exacerbación: esteroide', 'Prednisona 40 mg por 5 días'],
    ['Exacerbación: antibiótico', 'Si hay esputo purulento (+ disnea o volumen) o ventilación'],
    ['VMNI en exacerbación', 'pH ≤7.35 con PaCO₂ >45'],
    ['Meta de SatO₂ en exacerbación', '88–92 %'],
    ['Enfisema basal en joven', 'Déficit de alfa-1 antitripsina (panacinar)'],
    ['Abotagado azul vs soplador rosado', 'Bronquitis crónica (hipercapnia) vs enfisema']
  ],

  questions: [
    q({ id: 'epoc-01', dif: 1, stem: 'Hombre de 64 años, 45 paquetes-año, disnea progresiva y tos productiva. Espirometría posbroncodilatador: FEV₁/FVC 0.59, FEV₁ 55 %. ¿Diagnóstico y grado?', opts: ['Asma persistente moderada', 'EPOC GOLD 2 (moderado)', 'EPOC GOLD 3 (grave)', 'Fibrosis pulmonar idiopática', 'EPOC GOLD 1 (leve)'], ans: 1,
      exp: 'EPOC: FEV₁/FVC <0.70 posbroncodilatador. El grado lo da el FEV₁: GOLD 1 ≥80 %, GOLD 2 50–79 %, GOLD 3 30–49 %, GOLD 4 <30 %.', why: ['No hay reversibilidad documentada y sí 45 paquetes-año; el FEV₁/FVC posbroncodilatador <0.70 define EPOC.', '', 'GOLD 3 requiere un FEV₁ de 30–49 % del predicho; este paciente tiene 55 %.', 'Da un patrón restrictivo con FEV₁/FVC normal o alto, no obstrucción con cociente de 0.59.', 'GOLD 1 corresponde a un FEV₁ ≥80 % del predicho; aquí es de 55 %.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-02', dif: 2, stem: 'Mujer de 70 años que cocinó con leña 40 años, sin tabaquismo, con disnea y obstrucción posBD. ¿Diagnóstico?', opts: ['Asma de inicio tardío', 'EPOC por biomasa', 'Insuficiencia cardiaca', 'Neumonitis por hipersensibilidad', 'Bronquiectasias'], ans: 1,
      exp: 'El humo de leña es causa importante de EPOC en México, sobre todo en mujeres.', why: ['El asma suele ser variable y reversible; la obstrucción persistente posbroncodilatador tras 40 años de humo de leña es EPOC.', '', 'Puede dar disnea, pero no explica una obstrucción espirométrica posbroncodilatador sin datos de congestión.', 'Se debe a antígenos orgánicos como aves o mohos y suele dar patrón restrictivo, no obstrucción fija.', 'Darían tos con esputo abundante e infecciones repetidas; la exposición prolongada a leña apunta a EPOC.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-03', dif: 2, stem: 'Paciente con EPOC con 2 exacerbaciones el último año, eosinófilos 450. ¿Tratamiento de mantenimiento?', opts: ['LAMA + LABA', 'LAMA + LABA + CSI', 'LABA + CSI', 'CSI en dosis alta solo', 'SABA a demanda + teofilina'], ans: 1,
      exp: 'GOLD grupo E (≥2 exacerbaciones moderadas o ≥1 hospitalización al año) con eosinófilos ≥300/µL: triple terapia LAMA + LABA + CSI, que reduce exacerbaciones.', why: ['Es el inicio habitual en los grupos B y E, pero con eosinófilos ≥300 GOLD prefiere agregar CSI.', '', 'GOLD no recomienda LABA + CSI en EPOC; si hay indicación de CSI, se prefiere la triple terapia.', 'El CSI solo no se usa en EPOC: no mejora la evolución y aumenta el riesgo de neumonía.', 'El SABA es solo de rescate y la teofilina es de segunda línea; no previenen exacerbaciones como la triple terapia.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-04', dif: 2, stem: 'Paciente con EPOC estable, PaO₂ 53 mmHg en reposo. ¿Qué indicas?', opts: ['Oxígeno solo durante el esfuerzo', 'Oxígeno domiciliario ≥15 h/día', 'Oxígeno solo nocturno 8 h/día', 'Teofilina oral de liberación prolongada', 'Sildenafil para la hipoxemia'], ans: 1,
      exp: 'PaO₂ ≤55 mmHg (o SatO₂ ≤88 %): O₂ crónico, que reduce la mortalidad.', why: ['El O₂ solo con esfuerzo no reduce la mortalidad; con PaO₂ ≤55 en reposo se requiere O₂ continuo.', '', 'El O₂ nocturno aislado no mejora la supervivencia; el beneficio se demostró con uso de 15 horas o más al día.', 'No corrige la hipoxemia ni mejora la supervivencia; una PaO₂ ≤55 mmHg indica oxígeno crónico.', 'Los vasodilatadores pulmonares no se recomiendan en la HP por EPOC y pueden empeorar el intercambio de gases.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-05', dif: 2, stem: 'Paciente con exacerbación de EPOC: pH 7.29, PaCO₂ 68, consciente y cooperador. ¿Soporte respiratorio?', opts: ['Oxígeno al 100 % con mascarilla reservorio', 'Ventilación mecánica no invasiva', 'Intubación orotraqueal inmediata', 'Puntas nasales a 2 L/min y reevaluar', 'Bicarbonato IV para corregir el pH'], ans: 1,
      exp: 'Exacerbación de EPOC con acidosis respiratoria (pH <7.35 y PaCO₂ >45) en un paciente consciente y cooperador: VMNI, que reduce la intubación y la mortalidad.', why: ['El oxígeno alto empeora la hipercapnia en EPOC; la meta es SatO₂ 88–92 % y aquí además hay acidosis.', '', 'Se reserva para el fracaso o la contraindicación de la VMNI; este paciente está consciente y cooperador.', 'El O₂ controlado no corrige la acidosis respiratoria; con pH <7.35 y PaCO₂ alta se indica VMNI.', 'La acidosis es respiratoria; el bicarbonato no trata la causa y puede aumentar la producción de CO₂.'], ref: 'ERS/ATS 2017' }),
    q({ id: 'epoc-06', dif: 2, stem: 'En la exacerbación de EPOC, ¿cuál es la meta de saturación de O₂?', opts: ['98–100 %', '88–92 %', '80–84 %', '94–98 %', '85–87 %'], ans: 1,
      exp: 'En la exacerbación de EPOC se titula el O₂ (idealmente con Venturi) a SatO₂ 88–92 % para evitar la hipercapnia inducida por O₂: menor impulso, peor V/Q y efecto Haldane.', why: ['Saturar al 100 % en EPOC agrava la hipercapnia por peor V/Q, menor impulso respiratorio y efecto Haldane.', '', 'Es hipoxemia peligrosa que compromete la oxigenación tisular; la meta segura en EPOC empieza en 88 %.', 'Es la meta para pacientes sin riesgo de hipercapnia; en la exacerbación de EPOC se usa 88–92 %.', 'Queda por debajo de la meta; con riesgo de hipercapnia se titula a 88–92 %, sin aceptar menos.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-07', dif: 2, stem: 'Paciente con exacerbación de EPOC con más disnea y esputo purulento abundante. ¿Qué incluye el tratamiento?', opts: ['SABA/SAMA + prednisona 40 mg 14 días + antibiótico', 'SABA/SAMA + prednisona 40 mg 5 días + antibiótico', 'SABA/SAMA + antibiótico, sin esteroide sistémico', 'SABA/SAMA + prednisona 40 mg 5 días, sin antibiótico', 'Meropenem IV + vancomicina + prednisona 5 días'], ans: 1,
      exp: 'Con purulencia y más síntomas se indica antibiótico (amoxicilina-clavulanato, doxiciclina o macrólido).', why: ['Cinco días de esteroide son tan eficaces como 14 (estudio REDUCE) y causan menos efectos adversos.', '', 'El esteroide sistémico acelera la recuperación y reduce recaídas; omitirlo en una exacerbación es un error.', 'Con esputo purulento y más disnea se cumplen los criterios de Anthonisen para dar antibiótico.', 'El amplio espectro IV se reserva para riesgo de Pseudomonas o gravedad; aquí basta amoxicilina-clavulanato o doxiciclina.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-08', dif: 2, stem: 'Hombre de 38 años no fumador con enfisema de predominio basal y elevación de transaminasas. ¿Qué estudio pides?', opts: ['Prueba de cloro en sudor', 'Niveles de alfa-1 antitripsina', 'Ceruloplasmina sérica', 'Ferritina y saturación de transferrina', 'Panel de anticuerpos ANCA'], ans: 1,
      exp: 'Enfisema panacinar de predominio basal en un joven no fumador con hepatopatía sugiere déficit de alfa-1 antitripsina: se miden niveles séricos y luego el fenotipo (PiZZ).', why: ['Es para fibrosis quística, que da bronquiectasias de predominio en lóbulos superiores, no enfisema panacinar basal.', '', 'Detecta la enfermedad de Wilson, que da hepatopatía en jóvenes pero no causa enfisema.', 'Buscan hemocromatosis, que afecta hígado y corazón, pero no causa enfisema panacinar basal.', 'Sirven en vasculitis como la GPA, que da nódulos o hemorragia alveolar, no enfisema basal.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-09', dif: 1, stem: '¿Qué intervención reduce la mortalidad en EPOC (además del O₂ en hipoxémicos)?', opts: ['Teofilina oral diaria', 'Dejar de fumar', 'Mucolíticos (N-acetilcisteína)', 'Antitusivos (codeína)', 'Esteroide oral crónico'], ans: 1,
      exp: 'Dejar de fumar frena la caída acelerada del FEV₁ y es, junto con el O₂ crónico en hipoxémicos, la intervención que reduce la mortalidad en EPOC.', why: ['Mejora poco la función pulmonar, tiene toxicidad y no ha demostrado reducir la mortalidad en EPOC.', '', 'Pueden reducir exacerbaciones en algunos pacientes, pero no disminuyen la mortalidad.', 'Suprimir la tos dificulta eliminar secreciones y no modifica la evolución ni la mortalidad de la EPOC.', 'Causa miopatía, osteoporosis e hiperglucemia sin beneficio en la supervivencia; no se usa en EPOC estable.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-10', dif: 2, stem: 'Paciente con EPOC grupo B sin exacerbaciones. ¿Tratamiento inicial?', opts: ['CSI + LABA', 'LAMA + LABA', 'LAMA + LABA + CSI', 'SABA a demanda solo', 'Roflumilast + LAMA'], ans: 1,
      exp: 'GOLD: en el grupo B (síntomas, sin exacerbaciones relevantes) se inicia doble broncodilatación de larga acción, LAMA + LABA.', why: ['GOLD no recomienda LABA + CSI en EPOC; el CSI se agrega dentro de la triple terapia en exacerbadores con eosinófilos elevados.', '', 'La triple terapia se indica en exacerbadores (grupo E) con eosinófilos altos, no en el grupo B.', 'El SABA es de rescate; en el grupo B con síntomas se inicia broncodilatación de larga acción.', 'El roflumilast se agrega en exacerbadores con bronquitis crónica y FEV₁ <50 %, no como inicio en el grupo B.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-11', dif: 2, stem: 'Paciente con EPOC y CSI que presenta neumonías de repetición, eosinófilos 70 y sin exacerbaciones recientes. ¿Qué haces?', opts: ['Aumentar la dosis del CSI', 'Considerar retirar el CSI', 'Agregar prednisona oral diaria', 'Agregar azitromicina crónica', 'Mantener el mismo esquema'], ans: 1,
      exp: 'El CSI aumenta el riesgo de neumonía; con eosinófilos bajos y sin exacerbaciones el beneficio es mínimo.', why: ['Más CSI eleva aún más el riesgo de neumonía sin beneficio con eosinófilos bajos y sin exacerbaciones.', '', 'El esteroide sistémico crónico no se usa en EPOC estable y aumenta infecciones y otros efectos adversos.', 'Se usa en exacerbadores frecuentes; este paciente no tiene exacerbaciones y su problema es el CSI.', 'Seguir con el CSI mantiene el riesgo de neumonía sin beneficio, pues con eosinófilos <100 casi no ayuda.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-12', dif: 2, stem: '¿Qué hallazgo de la RX de tórax es típico del enfisema?', opts: ['Consolidación lobar con broncograma aéreo', 'Hiperinsuflación con diafragmas aplanados', 'Infiltrado reticular basal con volúmenes bajos', 'Cardiomegalia con redistribución vascular', 'Patrón miliar de micronódulos difusos'], ans: 1,
      exp: 'Atrapamiento aéreo del enfisema: hiperinsuflación con diafragmas aplanados, aumento del espacio aéreo retroesternal, costillas horizontales, hiperlucencia y bulas.', why: ['Es el patrón de la neumonía, con alvéolos llenos de exudado, no de atrapamiento aéreo.', '', 'Sugiere fibrosis pulmonar, que es restrictiva y reduce los volúmenes, al revés que el enfisema.', 'Indica insuficiencia cardiaca con congestión venosa pulmonar, no el atrapamiento aéreo del enfisema.', 'Sugiere tuberculosis miliar o diseminación hematógena, no destrucción alveolar con atrapamiento de aire.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-13', dif: 2, stem: 'Paciente con EPOC grave, edema periférico, ingurgitación yugular y P pulmonar en el ECG. ¿Complicación?', opts: ['Insuficiencia cardiaca izquierda (FEVI baja)', 'Cor pulmonale (HP del grupo 3)', 'Pericarditis constrictiva (calcificación)', 'Cirrosis hepática (hipertensión portal)', 'TEP crónico (HP del grupo 4)'], ans: 1,
      exp: 'La hipoxemia crónica de la EPOC causa vasoconstricción pulmonar, hipertensión pulmonar del grupo 3 y falla del ventrículo derecho: edema, ingurgitación yugular y P pulmonar.', why: ['Daría congestión pulmonar y ortopnea; la P pulmonar en un paciente con EPOC grave apunta al ventrículo derecho.', '', 'Da ingurgitación y edema, pero no P pulmonar; aquí la hipoxemia crónica explica la falla derecha.', 'Da edema y ascitis sin ingurgitación yugular ni P pulmonar; aquí la congestión es de origen cardiaco derecho.', 'También causa falla derecha, pero por trombos pulmonares organizados; en EPOC grave con hipoxemia crónica lo esperado es el grupo 3.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-14', dif: 2, stem: 'Paciente con EPOC que fuma 1 cajetilla al día y quiere dejarlo. ¿Mejor opción farmacológica?', opts: ['Bupropión 150 mg cada 12 h', 'Vareniclina 1 mg cada 12 h', 'Nortriptilina 25 mg cada noche', 'Clonazepam 0.5 mg cada noche', 'Fluoxetina 20 mg al día'], ans: 1,
      exp: 'La vareniclina (agonista parcial nicotínico) es el fármaco más eficaz para dejar de fumar; puede combinarse con terapia de reemplazo de nicotina y siempre con consejería.', why: ['Es eficaz y de primera línea, pero menos que la vareniclina; es la alternativa si esta no se tolera.', '', 'Es de segunda línea por sus efectos anticolinérgicos y cardiacos; la vareniclina logra mayor abstinencia.', 'Las benzodiacepinas no ayudan a dejar de fumar y en EPOC deprimen el impulso respiratorio.', 'Los ISRS no aumentan la abstinencia del tabaco; entre los antidepresivos sirven el bupropión y la nortriptilina.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-15', dif: 2, stem: '¿Qué vacunas recomiendas a un paciente con EPOC de 66 años?', opts: ['Influenza anual, neumococo, COVID, hepatitis A y BCG', 'Influenza anual, neumococo, COVID, Tdap y VSR', 'Neumococo, COVID, hepatitis A, fiebre amarilla y VSR', 'COVID, VPH, meningococo, varicela e influenza', 'Tdap, hepatitis B, rabia, influenza y neumococo'], ans: 1,
      exp: 'GOLD recomienda en EPOC influenza anual, neumococo, COVID-19, Tdap (si no la recibió en la adolescencia) y VSR desde los 60 años; reducen exacerbaciones e infecciones graves.', why: ['La BCG no se aplica a adultos y la hepatitis A no depende de la EPOC; faltan Tdap y VSR.', '', 'Hepatitis A y fiebre amarilla dependen de viajes o riesgo, no de la EPOC; faltan influenza anual y Tdap.', 'VPH, meningococo y varicela no se indican por la EPOC; faltan neumococo, Tdap y VSR.', 'La rabia se aplica solo por exposición o riesgo laboral y la hepatitis B no depende de la EPOC; faltan COVID y VSR.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-16', dif: 3, stem: 'Paciente con EPOC GOLD 3, bronquitis crónica, exacerbaciones frecuentes pese a triple terapia, eosinófilos 80, exfumador. ¿Qué agregas?', opts: ['Dupilumab o mepolizumab subcutáneos', 'Azitromicina crónica o roflumilast', 'Prednisona oral o teofilina crónicas', 'Montelukast o cromoglicato', 'Fluticasona dosis alta o budesonida nebulizada'], ans: 1,
      exp: 'En exacerbadores con eosinófilos bajos: azitromicina (no fumadores actuales) o roflumilast (FEV₁ <50 % con bronquitis crónica).', why: ['Son biológicos para EPOC con fenotipo eosinofílico (eosinófilos ≥150–300); con 80 no hay inflamación tipo 2 que bloquear.', '', 'El esteroide oral crónico causa miopatía y osteoporosis sin beneficio, y la teofilina a dosis baja no reduce exacerbaciones.', 'Son controladores del asma alérgica; no tienen indicación en EPOC ni reducen sus exacerbaciones.', 'Con eosinófilos de 80 el CSI aporta poco y aumenta neumonías; intensificarlo no reduce las exacerbaciones.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-17', dif: 2, stem: '¿Qué patrón de gasometría esperas en un “abotagado azul” estable?', opts: ['PaO₂ normal, PaCO₂ baja y HCO₃ normal', 'PaO₂ baja, PaCO₂ alta y HCO₃ elevado', 'PaO₂ baja, PaCO₂ baja y HCO₃ bajo', 'PaO₂ baja, PaCO₂ alta y HCO₃ normal', 'PaO₂ normal, PaCO₂ normal y HCO₃ bajo'], ans: 1,
      exp: 'El abotagado azul (bronquitis crónica) tiene hipoxemia e hipercapnia crónicas con compensación renal: bicarbonato alto y pH casi normal.', why: ['Corresponde a un soplador rosado leve o a hiperventilación; el abotagado azul retiene CO₂.', '', 'Es alcalosis respiratoria crónica compensada, como en hipoxemia con hiperventilación, no retención de CO₂.', 'Es acidosis respiratoria aguda sin compensar; en el paciente crónico estable el riñón ya retuvo bicarbonato.', 'Es acidosis metabólica pura, que no corresponde a la hipoventilación crónica del bronquítico.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-18', dif: 1, stem: '¿Qué estudio confirma el diagnóstico de EPOC?', opts: ['RX de tórax posteroanterior y lateral', 'Espirometría posbroncodilatador', 'TC de tórax de alta resolución', 'Gasometría arterial en reposo', 'Difusión de monóxido de carbono (DLCO)'], ans: 1,
      exp: 'La EPOC se confirma con espirometría posbroncodilatador: FEV₁/FVC <0.70 en un paciente con síntomas y exposición a tabaco o biomasa.', why: ['Puede mostrar hiperinsuflación, pero es normal en la EPOC leve y no mide la obstrucción.', '', 'Muestra enfisema o bronquiectasias, pero no confirma la obstrucción funcional que define la EPOC.', 'Valora hipoxemia o hipercapnia en enfermedad avanzada; no diagnostica la obstrucción.', 'Una DLCO baja apoya enfisema, pero el diagnóstico exige FEV₁/FVC <0.70 tras broncodilatador.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-19', dif: 2, stem: 'Paciente con exacerbación de EPOC que recibe O₂ por mascarilla al 60 % y se vuelve somnoliento con PaCO₂ 85. ¿Qué pasó?', opts: ['Neumonía complicada con sepsis', 'Hipercapnia inducida por exceso de O₂', 'Hipoglucemia por estrés metabólico', 'Evento vascular cerebral isquémico', 'Intoxicación por salbutamol nebulizado'], ans: 1,
      exp: 'El O₂ alto empeora el V/Q, disminuye el impulso y desplaza CO₂ (efecto Haldane). Titula a 88–92 % (Venturi) y valora VMNI.', why: ['Una neumonía no explica que la somnolencia y la PaCO₂ de 85 aparezcan justo al subir el O₂ al 60 %.', '', 'Puede causar somnolencia, pero no eleva la PaCO₂; el cambio coincide con el oxígeno en exceso.', 'No hay datos focales y no explica la PaCO₂ de 85; la causa es el O₂ alto en un retenedor de CO₂.', 'El exceso de salbutamol da taquicardia, temblor e hipopotasemia, no somnolencia con hipercapnia.'], ref: 'GOLD 2025' }),
    q({ id: 'epoc-20', dif: 2, stem: 'Paciente con EPOC grave y enfisema heterogéneo de lóbulos superiores, sin respuesta a tratamiento óptimo y rehabilitación. ¿Opción?', opts: ['Bulectomía (resección de bula gigante)', 'Reducción de volumen pulmonar', 'Prednisona oral crónica', 'Azitromicina diaria por un año', 'Oxígeno nocturno sin hipoxemia'], ans: 1,
      exp: 'En enfisema heterogéneo de lóbulos superiores con hiperinsuflación pese a tratamiento óptimo y rehabilitación, la reducción de volumen pulmonar (quirúrgica o con válvulas endobronquiales) mejora disnea, función y, en casos seleccionados, la supervivencia.', why: ['Se indica cuando una bula ocupa más de un tercio del hemitórax; aquí el enfisema es heterogéneo sin bula gigante.', '', 'No mejora la función en el enfisema y añade efectos adversos graves; no es opción en EPOC estable.', 'Reduce exacerbaciones en exacerbadores frecuentes, pero no mejora la hiperinsuflación ni la disnea del enfisema.', 'El O₂ sin hipoxemia en reposo no mejora la disnea ni la supervivencia en EPOC estable.'], ref: 'GOLD 2025' })
  ]
};
