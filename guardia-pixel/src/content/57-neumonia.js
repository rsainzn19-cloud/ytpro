// Tema 58 · Neumonía (Neumología, semana 9)
const T = { topic: 'neumonia', subj: 'neumo' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Neumo', vs: 'tu guía', name: 'Guía Neumo · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1by5z7_drpzSNZPiEH1e9SHIx5ui6osaTPySJ1mnDAWg/edit' };

export default {
  lessons: {
    neumonia: {
      hook: 'Tos + fiebre + infiltrado nuevo = neumonía. CURB-65 decide dónde se trata; el sitio (casa, piso, UCI) y los factores de riesgo (MRSA, Pseudomonas) deciden el antibiótico. El neumococo es el #1 en todos lados.',
      nn: [], yt: 'community acquired pneumonia CURB-65 antibiotic treatment',
      video: [
        { ch: 'Qué es y quién la causa', sc: [
          { v: { k: 'title', t: 'Neumonía', s: 'Semana 9 · Neumología' },
            say: 'Semana nueve: la neumonía, la infección que más vas a ver en el internado. Vas a entender qué pasa en el alvéolo, a decidir dónde se trata con CURB sesenta y cinco y a elegir el antibiótico correcto.' },
          { v: { k: 'case', t: 'Fiebre y tos con flema', p: { name: 'Ofelia', age: 72, sex: 'M', skin: '#E2B08A', hair: '#B0B0B0', gown: '#9FD8FF' }, text: 'Diabética. 3 días con fiebre, tos con esputo herrumbroso y dolor pleurítico. Hoy está confundida.', vit: { FR: '32', PA: '88/56', T: '39.1', SpO2: '88%' } },
            say: 'Conoce a Ofelia, de setenta y dos años y diabética. Lleva tres días con fiebre, tos con esputo color óxido y dolor al respirar en el costado derecho. Hoy su hija la nota confundida. Respira treinta y dos veces por minuto, la presión es de ochenta y ocho sobre cincuenta y seis y satura ochenta y ocho por ciento.' },
          { v: { k: 'mech', t: 'Del alvéolo a la sepsis',
              nodes: [{ id: 'bac', ic: 'bacteria', l: 'Neumococo', at: [0, 0] }, { id: 'alv', ic: 'alveolus', l: 'Pus en alvéolo', st: 'bad', at: [1, 0] }, { id: 'con', ic: 'lung', l: 'Lóbulo sólido', st: 'bad', at: [2, 0] },
                { id: 'hip', ic: 'o2', l: 'Hipoxemia', st: 'down', at: [2, 1] }, { id: 'ple', ic: 'lung', l: 'Dolor pleural', at: [1, 1] }, { id: 'cit', ic: 'immune', l: 'Citocinas', st: 'up', at: [0, 1] }, { id: 'sep', ic: 'vessel', l: 'Sepsis', st: 'bad', at: [0, 2] }],
              links: [['bac', 'alv'], ['alv', 'con'], ['con', 'hip'], ['con', 'ple'], ['alv', 'cit'], ['cit', 'sep']],
              beats: ['bac', 'alv', 'con', 'hip', 'ple', 'cit', 'sep'],
              block: { at: 'bac', by: 'Antibiótico temprano', ic: 'syringe' } },
            say: 'Todo empieza cuando Ofelia aspira, sin darse cuenta, neumococos que vivían en su garganta. En el alvéolo, los neutrófilos atacan y lo llenan de pus, fibrina y líquido. Sin aire en sus alvéolos, el lóbulo se vuelve sólido: es la consolidación. La sangre cruza ese lóbulo sin oxigenarse, y la saturación de Ofelia cae a ochenta y ocho. Donde la consolidación toca la pleura, la irrita: dolor punzante al respirar en el costado. Desde el pulmón, la inflamación suelta citocinas a la sangre: fiebre y escalofríos. Las citocinas abren los vasos de todo el cuerpo, la presión cae y el cerebro sufre: es la sepsis, y explica su confusión. El antibiótico en la primera hora mata a la bacteria y apaga toda la cadena.' },
          { v: { k: 'vs', a: 'Típica', b: 'Atípica', rows: [['Agentes', 'Neumococo, H. influenzae, Moraxella', 'Mycoplasma, Chlamydophila, Legionella'], ['Inicio', 'Súbito, fiebre alta', 'Gradual, tos seca'], ['Rx', 'Consolidación lobar', 'Infiltrado intersticial'], ['Cobertura', 'Betalactámico', 'Macrólido, doxiciclina o quinolona']] },
            say: 'El neumococo es el agente número uno en todos los escenarios. Da la neumonía típica: inicio súbito, fiebre alta, esputo herrumbroso y consolidación lobar. Los atípicos, Mycoplasma, Chlamydophila y Legionella, dan un cuadro gradual con tos seca e infiltrado intersticial, y no responden a betalactámicos.' },
          { v: { k: 'list', t: 'Pistas de agente en el examen', items: ['Legionella: diarrea, hiponatremia, confusión', 'Mycoplasma: joven, anemia hemolítica, miringitis', 'S. aureus: después de influenza, cavita', 'Klebsiella: alcohólico, jalea de grosella', 'Anaerobios: aspiración, lóbulo inferior derecho'] },
            say: 'Las pistas que pregunta el examen: Legionella da diarrea, hiponatremia y confusión, y se pide antígeno urinario. Mycoplasma, jóvenes con anemia hemolítica por crioaglutininas. Estafilococo dorado, después de influenza y con cavitaciones. Klebsiella, alcohólicos con esputo en jalea de grosella en el lóbulo superior. Y anaerobios por aspiración, en el pulmón derecho.' },
          { v: { k: 'predict', q: 'Un alcohólico convulsiona y aspira acostado boca arriba. ¿Qué segmentos se afectan?', opts: ['Ápices anteriores', 'Segmentos posteriores', 'Bases anteriores'], a: 1,
              then: { k: 'organ', t: 'Adónde cae lo aspirado', stage: 1, ids: ['FMA26661', 'FMA7366', 'FMA7339'],
                ls: ['Bronquio der.: la entrada', 'Superior del lóbulo inf.', 'Posterior del lóbulo sup.'] } },
            say: 'Predice. Un alcohólico convulsiona y aspira contenido de la boca mientras está acostado boca arriba. ¿Qué segmentos del pulmón se afectan?',
            exp: 'Los segmentos posteriores del pulmón derecho. Lo aspirado entra por el bronquio derecho, más corto, ancho y vertical que el izquierdo. Acostado boca arriba cae hacia atrás: al segmento superior del lóbulo inferior derecho. O al segmento posterior del lóbulo superior derecho; de pie, en cambio, cae a las bases.' }
        ] },
        { ch: 'Diagnóstico y gravedad', sc: [
          { v: { k: 'list', t: 'Diagnóstico', items: ['Clínica: fiebre, tos, disnea, dolor pleurítico', 'Exploración: estertores, soplo tubario, egofonía', 'Rx de tórax: infiltrado NUEVO', 'Ancianos: confusión o caídas sin fiebre'] },
            say: 'El diagnóstico une la clínica con la imagen: fiebre, tos, falta de aire y dolor pleurítico, con estertores, más un infiltrado nuevo en la radiografía. Ojo con los ancianos: pueden presentarse solo con confusión o caídas, sin fiebre.' },
          { v: { k: 'organ', t: 'La neumonía de Ofelia', ids: ['FMA7362', 'FMA26661', 'FMA7364', 'FMA7360'],
              ls: ['Base der.: llena de pus', 'Bronquios: broncograma', 'Toca el diafragma', 'Lóbulo medio: respetado'] },
            say: 'Ahora mira dónde está la neumonía de Ofelia: en el lóbulo inferior derecho. Sus alvéolos están llenos de pus: al percutir suena mate y se oyen estertores, soplo tubario y egofonía. Los bronquios conservan su aire dentro del lóbulo blanco: en la radiografía se ven como ramas oscuras, el broncograma aéreo. Como este lóbulo toca el diafragma, borra su contorno en la radiografía: es el signo de la silueta. El lóbulo medio está respetado, y por eso el borde derecho del corazón se sigue viendo.' },
          { v: { k: 'mech', t: 'CURB-65: cada letra, un órgano que falla',
              nodes: [{ id: 'neu', ic: 'bacteria', l: 'Neumonía grave', st: 'bad', at: [1, 0] }, { id: 'con', ic: 'brain', l: 'C: confusión', st: 'bad', at: [0, 1] },
                { id: 'ure', ic: 'kidney', l: 'U: urea >7', st: 'up', at: [2, 1] }, { id: 'fr', ic: 'lung', l: 'R: FR ≥30', st: 'up', at: [0, 0] },
                { id: 'pa', ic: 'vessel', l: 'B: PA <90/60', st: 'down', at: [1, 2] }, { id: 'edad', ic: 'gauge', l: '65: edad ≥65', at: [2, 0] }],
              links: [['neu', 'con'], ['neu', 'ure'], ['neu', 'fr'], ['neu', 'pa']],
              beats: ['neu', 'con', 'ure', 'fr', 'pa', 'edad'] },
            say: 'CURB sesenta y cinco no es una lista al azar: cada letra es un órgano que la infección ya está dañando. La C es confusión: al cerebro de Ofelia le llegan poca sangre y poco oxígeno. La U es urea mayor de siete milimoles por litro: el riñón recibe menos sangre y filtra menos. La R es respirar treinta veces o más por minuto: el pulmón consolidado no oxigena y Ofelia respira rápido para compensar. La B es presión baja, sistólica menor de noventa o diastólica de sesenta o menos: las citocinas abrieron los vasos. Y el sesenta y cinco es la edad: con más años hay menos reserva para aguantar. Cada letra vale un punto.' },
          { v: { k: 'range', t: 'CURB-65: dónde se trata', unit: 'puntos', min: 0, max: 5,
              bands: [[1.5, 'Casa', 'ok'], [2.5, 'Hospital', 'warn'], [5, 'Valorar UCI', 'bad']],
              stops: [1, 2, 5] },
            say: 'Con cero o un punto, el tratamiento es en casa. Con dos puntos, el paciente se hospitaliza en piso. Con tres o más se valora terapia intensiva, y Ofelia tiene cinco: confusión, urea alta, respiración de treinta y dos, presión baja y setenta y dos años. Aparte, el choque con vasopresor o la ventilación mecánica mandan a terapia intensiva sin discusión: son los criterios mayores.' },
          { v: { k: 'quiz', q: 'Hombre de 30 años, sano, CURB-65 de 0. ¿Dónde y con qué?', opts: ['Hospital y ceftriaxona', 'Casa y amoxicilina', 'Casa y levofloxacino'], a: 1 },
            say: 'Pausa. Hombre de treinta años, sano, con neumonía y CURB sesenta y cinco de cero. ¿Dónde lo tratas y con qué?',
            exp: 'En casa con amoxicilina un gramo cada ocho horas, o doxiciclina. Las quinolonas se reservan para quien tiene comorbilidades o alergia, y el macrólido solo sirve si la resistencia local del neumococo es baja, cosa que en México no suele pasar.' }
        ] },
        { ch: 'El antibiótico correcto', sc: [
          { v: { k: 'vs', tab: 1, t: 'Antibiótico según dónde se trata', rows: [['Casa, sano', 'Amoxicilina o doxiciclina', 'Macrólido si resistencia baja'], ['Casa, comorbilidad', 'Amoxi-clav + macrólido', 'O quinolona respiratoria'], ['Piso', 'Ceftriaxona + azitromicina', 'O quinolona sola'], ['UCI', 'Ceftriaxona + azitromicina', 'O ceftriaxona + quinolona']] },
            say: 'En casa y sano: amoxicilina o doxiciclina. En casa con comorbilidades como diabetes, EPOC o insuficiencia cardiaca: amoxicilina con clavulanato más un macrólido, o una quinolona respiratoria sola. Hospitalizado en piso: ceftriaxona más azitromicina, o una quinolona respiratoria sola. En terapia intensiva siempre son dos: ceftriaxona con azitromicina o ceftriaxona con quinolona.' },
          { v: { k: 'list', t: 'Agrega cobertura si hay riesgo', items: ['MRSA previo o neumonía necrotizante: vancomicina o linezolid', 'Pseudomonas previa, bronquiectasias: piperacilina-tazobactam, cefepime o meropenem', 'Aspiración con absceso: ampicilina-sulbactam', 'Influenza: oseltamivir'] },
            say: 'Agrega cobertura solo si hay riesgo: si ya tuvo estafilococo resistente o la neumonía es necrotizante, vancomicina o linezolid. Si tuvo pseudomonas o tiene bronquiectasias, piperacilina con tazobactam, cefepime o meropenem. Si hubo aspiración con absceso, ampicilina con sulbactam. Y si hay influenza, oseltamivir.' },
          { v: { k: 'predict', q: 'Un hospitalizado con Legionella recibe solo ceftriaxona. ¿Qué pasa a las 72 h?', opts: ['Mejora del todo', 'Igual o peor', 'Mejora y recae'], a: 1,
              then: { k: 'mech', t: 'Por qué el betalactámico no basta',
                nodes: [{ id: 'bl', ic: 'pill', l: 'Betalactámico', at: [0, 0] }, { id: 'pa', ic: 'bacteria', l: 'Rompe la pared', st: 'ok', at: [1, 0] },
                  { id: 'ati', ic: 'bacteria', l: 'Atípicos', at: [0, 1] }, { id: 'esc', ic: 'cell', l: 'Se le escapan', at: [1, 1] }, { id: 'sig', ic: 'lung', l: 'Neumonía sigue', st: 'bad', at: [2, 1] }],
                links: [['bl', 'pa'], ['ati', 'esc'], ['esc', 'sig']],
                beats: [['bl', 'pa'], 'ati', 'esc', 'sig'],
                block: { at: 'ati', by: 'Macrólido o quinolona', ic: 'pill' } } },
            say: 'Predice. Un paciente hospitalizado con Legionella recibe solo ceftriaxona. ¿Cómo estará a las setenta y dos horas?',
            exp: 'Igual o peor: la ceftriaxona, como todo betalactámico, mata rompiendo la pared de la bacteria, y eso sirve contra el neumococo. Pero los atípicos, Mycoplasma, Chlamydophila y Legionella, juegan con otras reglas. Mycoplasma no tiene pared, y Legionella y Chlamydophila viven escondidas dentro de las células. El betalactámico no tiene qué romper ni dónde llegar, y la neumonía sigue avanzando. El macrólido o la quinolona sí entran a la célula y frenan a la bacteria por dentro.' },
          { v: { k: 'tip', kind: 'trap', t: 'La ceftriaxona sola no cubre atípicos. Hospitalizado = betalactámico + macrólido, o quinolona respiratoria sola.' },
            say: 'Por eso la trampa clásica es dejar ceftriaxona sola al hospitalizado. Siempre betalactámico más macrólido, o una quinolona respiratoria sola.' },
          { v: { k: 'big', h: 'Duración', t: '5 días', s: 'Mínimo, y 48 a 72 h afebril y estable. 7 días si es MRSA o Pseudomonas. Pasa a vía oral al mejorar.' },
            say: 'La duración mínima es de cinco días, siempre que lleve cuarenta y ocho a setenta y dos horas afebril y estable. Siete días si hubo estafilococo resistente o pseudomonas. En cuanto mejore y tolere la vía oral, cambia a pastillas.' }
        ] },
        { ch: 'Nosocomial y complicaciones', sc: [
          { v: { k: 'vs', a: 'Intrahospitalaria', b: 'Asociada a ventilador', rows: [['Definición', '48 h o más de hospitalizado', '48 h o más intubado'], ['Agentes', 'Pseudomonas, enterobacterias', 'Igual, más Acinetobacter y MRSA'], ['Tratamiento', 'Antipseudomonas', 'Antipseudomonas ± anti-MRSA'], ['Duración', '7 días', '7 días']] },
            say: 'La neumonía intrahospitalaria aparece cuarenta y ocho horas o más después de ingresar, y la asociada a ventilador, cuarenta y ocho horas o más después de intubar. Las dos comparten gérmenes y tratamiento, y el porqué está en la garganta del paciente.' },
          { v: { k: 'mech', t: 'En el hospital cambian los gérmenes',
              nodes: [{ id: 'atb', ic: 'pill', l: 'Antibióticos', at: [0, 0] }, { id: 'flo', ic: 'bacteria', l: 'Flora resist.', st: 'up', at: [1, 0] },
                { id: 'tub', ic: 'ventilator', l: 'Tubo, sedación', at: [0, 1] }, { id: 'asp', ic: 'fluid', l: 'Secreción baja', at: [1, 1] }, { id: 'neu', ic: 'lung', l: 'Neumonía hosp.', st: 'bad', at: [2, 1] }],
              links: [['atb', 'flo'], ['flo', 'asp'], ['tub', 'asp'], ['asp', 'neu']],
              beats: ['atb', 'flo', 'tub', 'asp', 'neu'],
              block: { at: 'flo', by: 'Antipseudomonas ± vanco', ic: 'syringe' } },
            say: 'En el hospital, los antibióticos que recibe el paciente matan la flora normal de su garganta. En su lugar crecen gérmenes resistentes: pseudomonas, enterobacterias, Acinetobacter y estafilococo resistente. Si además está intubado, el tubo mantiene abierta la vía y la sedación le quita la tos. Las secreciones de la garganta escurren junto al tubo y bajan al pulmón: es la microaspiración. Así nace la neumonía nosocomial, con gérmenes que el esquema de la comunidad no cubre. Por eso se trata con un antipseudomonas, más vancomicina o linezolid si hay riesgo de estafilococo resistente, por siete días.' },
          { v: { k: 'predict', q: 'Ofelia sigue con fiebre a las 72 h con el antibiótico correcto. ¿Qué haces primero?', opts: ['Cambiar de antibiótico', 'Buscar una complicación', 'Agregar un antifúngico'], a: 1,
              then: { k: 'mech', t: 'Fiebre a las 72 h: el empiema',
                nodes: [{ id: 'neu', ic: 'lung', l: 'Toca la pleura', st: 'bad', at: [0, 0] }, { id: 'der', ic: 'fluid', l: 'Derrame', st: 'up', at: [1, 0] },
                  { id: 'emp', ic: 'bacteria', l: 'Empiema: pus', st: 'bad', at: [2, 0] }, { id: 'fie', ic: 'gauge', l: 'Fiebre sigue', st: 'bad', at: [2, 1] }],
                links: [['neu', 'der'], ['der', 'emp'], ['emp', 'fie']],
                beats: ['neu', 'der', 'emp', 'fie'],
                block: { at: 'emp', by: 'Drenaje con sonda', ic: 'catheter' } } },
            say: 'Predice. A las setenta y dos horas, Ofelia sigue con fiebre aunque recibe el antibiótico correcto. ¿Qué haces primero?',
            exp: 'Buscar una complicación: su neumonía toca la pleura y la inflama. La pleura inflamada deja escapar líquido: es el derrame paraneumónico. Si las bacterias invaden ese líquido, se llena de pus: es el empiema. El antibiótico penetra mal en esa bolsa cerrada de pus, y por eso la fiebre sigue. La solución no es otro antibiótico, sino drenar el pus con una sonda pleural.' },
          { v: { k: 'list', t: 'Si no mejora en 72 h, busca', items: ['Derrame paraneumónico o empiema', 'Absceso pulmonar', 'Germen no cubierto o resistente', 'Otro diagnóstico: TEP, cáncer, TB'] },
            say: 'Si a las setenta y dos horas no mejora, no cambies el antibiótico a ciegas. Busca derrame paraneumónico o empiema, como Ofelia, o un absceso. Piensa en un germen no cubierto o resistente, o en otro diagnóstico, como tromboembolia, cáncer o tuberculosis.' },
          { v: { k: 'quiz', q: 'Hombre de 50 años con neumonía, diarrea, sodio de 126 y confusión. ¿Qué pides y qué das?', opts: ['Coprocultivo; metronidazol', 'Antígeno urinario; azitromicina', 'Hemocultivo; ceftriaxona sola'], a: 1 },
            say: 'Pausa. Hombre de cincuenta años con neumonía, diarrea, sodio de ciento veintiséis y confusión. ¿Qué pides y con qué tratas?',
            exp: 'Antígeno urinario de Legionella, y azitromicina o levofloxacino. Neumonía con diarrea, hiponatremia y confusión es Legionella hasta demostrar lo contrario, y los betalactámicos no la cubren.' }
        ] },
        { ch: 'Cierre y perlas', sc: [
          { v: { k: 'list', t: 'Ofelia: final del caso', items: ['CURB-65 de 5: UCI', 'Hemocultivos y antígenos urinarios', 'Ceftriaxona + azitromicina', 'Líquidos y norepinefrina: sepsis', 'Hidrocortisona por NAC grave', 'Día 3: empiema → sonda pleural'] },
            say: 'Repasemos a Ofelia. Con CURB de cinco y choque fue a terapia intensiva. Se tomaron hemocultivos y antígenos urinarios, recibió ceftriaxona con azitromicina en la primera hora, líquidos y norepinefrina, y por ser neumonía grave sin influenza, hidrocortisona. El antígeno urinario salió positivo para neumococo. Al tercer día el empiema explicó su fiebre, y mejoró con la sonda pleural.' },
          { v: { k: 'tip', kind: 'pearl', t: 'En fumadores mayores de 50, Rx de control a las 6 a 8 semanas: la neumonía que no se resuelve puede esconder un cáncer.' },
            say: 'Perla: en fumadores mayores de cincuenta años se repite la radiografía a las seis u ocho semanas. Una neumonía que no se resuelve puede estar escondiendo un cáncer de pulmón.' },
          { v: { k: 'mnemo', t: 'CURB-65: 0–1 casa, 2 hospital, ≥3 UCI', d: 'Casa: amoxicilina. Piso: ceftriaxona + azitromicina. Riesgo: MRSA → vancomicina; Pseudomonas → pip-tazo.' },
            say: 'Llévate esto: CURB sesenta y cinco decide dónde, el sitio y los factores de riesgo deciden el antibiótico. Casa, amoxicilina. Piso, ceftriaxona con azitromicina. Ahora practica en la guardia con Ofelia y en el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Microbiología', html: `
<ul>
<li><b>NAC</b>: <b><i>S. pneumoniae</i></b> (#1; esputo herrumbroso, lobar), virus (influenza, VSR, SARS-CoV-2), <i>H. influenzae</i> (EPOC), <i>M. catarrhalis</i>, <b>atípicos</b>: <i>Mycoplasma</i> (jóvenes, tos seca, anemia hemolítica por crioaglutininas, miringitis bullosa), <i>Chlamydophila</i>, <b><i>Legionella</i></b> (agua/aire acondicionado; diarrea, <b>hiponatremia</b>, confusión; antígeno urinario).</li>
<li><i>S. aureus</i> tras influenza (cavitación, neumatoceles); <i>Klebsiella</i> en alcohólicos (“jalea de grosella”, lóbulo superior, cavitación); anaerobios en aspiración (alcohol, convulsiones, disfagia: lóbulo inferior derecho o segmentos posteriores).</li>
<li><b>Nosocomial (NIH, ≥48 h)</b> y <b>asociada a ventilador (NAV)</b>: <i>Pseudomonas</i>, enterobacterias, <i>Acinetobacter</i>, <b>MRSA</b>.</li>
<li>Inmunosuprimidos: <i>Pneumocystis</i> (VIH CD4 &lt;200), hongos, CMV, Nocardia.</li>
</ul>` },
        { h: 'Diagnóstico y gravedad', html: `
<ul>
<li>Clínica: fiebre, tos, esputo, disnea, dolor pleurítico; estertores, matidez, soplo tubario, egofonía, aumento de vibraciones. Ancianos: confusión o caídas sin fiebre.</li>
<li><b>RX de tórax</b> (infiltrado nuevo) confirma. TC si hay duda. Labs: BH, química, PCR, procalcitonina (ayuda a suspender antibiótico), gasometría si hay hipoxemia.</li>
<li>Microbiología: no de rutina en NAC ambulatoria; en hospitalizados graves o con riesgo de MRSA/Pseudomonas: hemocultivos, esputo (≥25 PMN y &lt;10 células epiteliales), antígenos urinarios (neumococo, Legionella), PCR de virus (influenza/COVID).</li>
<li><b>CURB-65</b>: Confusión, Urea &gt;7 mmol/L (BUN &gt;19–20), FR ≥30, PAS &lt;90 o PAD ≤60, edad ≥65. <b>0–1 ambulatorio · 2 hospital · ≥3 considerar UCI</b>. PSI/PORT es más completo.</li>
<li>Criterios de <b>UCI (IDSA/ATS)</b>: mayores = choque con vasopresor o ventilación mecánica; o ≥3 menores (FR ≥30, PaO₂/FiO₂ ≤250, multilobar, confusión, BUN ≥20, leucocitos &lt;4000, plaquetas &lt;100,000, T &lt;36 °C, hipotensión que requiere líquidos agresivos).</li>
</ul>` },
        { h: 'Tratamiento empírico (IDSA/ATS 2019)', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Escenario</th><th>Antibiótico</th></tr>
<tr><td>Ambulatorio sano</td><td><b>Amoxicilina</b> 1 g c/8 h o doxiciclina (macrólido solo si resistencia de neumococo &lt;25 %)</td></tr>
<tr><td>Ambulatorio con comorbilidades</td><td><b>Amoxicilina-clavulanato o cefalosporina + macrólido/doxiciclina</b>, o <b>quinolona respiratoria</b> (levofloxacino, moxifloxacino) sola</td></tr>
<tr><td>Hospitalizado (piso)</td><td><b>Ceftriaxona + azitromicina</b> o quinolona respiratoria sola</td></tr>
<tr><td>UCI</td><td>Ceftriaxona + azitromicina <b>o</b> ceftriaxona + quinolona</td></tr>
<tr><td>Riesgo de MRSA</td><td>+ <b>vancomicina o linezolid</b></td></tr>
<tr><td>Riesgo de Pseudomonas</td><td><b>Piperacilina-tazobactam, cefepime, ceftazidima o meropenem</b></td></tr>
<tr><td>NIH/NAV</td><td>Antipseudomonas ± anti-MRSA según riesgo local</td></tr>
</table></div>
<ul>
<li>Duración: <b>≥5 días</b> y estabilidad clínica 48–72 h (7 días en MRSA/Pseudomonas). Cambio a vía oral al mejorar.</li>
<li>Esteroides: considerar en NAC grave (hidrocortisona) sin influenza.</li>
<li>Oseltamivir si hay influenza. Seguimiento con RX a 6–8 semanas en fumadores &gt;50 años (descartar cáncer).</li>
<li>Complicaciones: derrame paraneumónico, empiema, absceso, SDRA, sepsis.</li>
<li>Prevención: vacunas antineumocócica (PCV20 o PCV15 + PPSV23) e influenza.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Joven sano con NAC ambulatoria → <b>amoxicilina</b> (o doxiciclina).</li>
<li>CURB-65 de 3 → <b>hospitalizar/UCI</b>; ceftriaxona + azitromicina.</li>
<li>Neumonía con diarrea, hiponatremia y confusión → <b>Legionella</b> → antígeno urinario; macrólido o quinolona.</li>
<li>Neumonía cavitada tras influenza → <b><i>S. aureus</i></b>.</li>
<li>Alcohólico con neumonía de lóbulo superior y esputo en jalea de grosella → <b>Klebsiella</b>.</li>
<li>Paciente intubado 5 días con nueva neumonía → <b>NAV</b>: antipseudomonas ± vancomicina.</li>
</ul>` }
      ],
      mnemo: { t: 'CURB-65', d: 'Confusión, Urea >7 mmol/L, Respiración ≥30, Baja PA (<90/≤60), ≥65 años. 0–1 casa · 2 hospital · ≥3 UCI.' },
      pearl: 'Legionella: neumonía grave con diarrea, hiponatremia, confusión y transaminasas altas; los betalactámicos no la cubren (macrólido o quinolona).',
      trap: 'Los atípicos (Mycoplasma, Chlamydophila, Legionella) no responden a betalactámicos: por eso el paciente hospitalizado recibe macrólido o quinolona además de la ceftriaxona.',
      guide: [
        'IDSA/ATS 2019: ya no existe la categoría de “neumonía asociada a cuidados de la salud”; la cobertura de MRSA/Pseudomonas depende de factores de riesgo y aislamientos previos.',
        'Tu guía pone el macrólido de primera línea en ambulatorio sano; IDSA prefiere amoxicilina o doxiciclina y el macrólido solo si la resistencia local del neumococo es <25 % (en México suele ser mayor).'
      ],
      refs: [
        'Metlay JP, et al. Diagnosis and treatment of adults with community-acquired pneumonia: ATS/IDSA guideline. Am J Respir Crit Care Med 2019.',
        'Kalil AC, et al. Management of adults with hospital-acquired and ventilator-associated pneumonia: IDSA/ATS guideline. Clin Infect Dis 2016.',
        'Lim WS, et al. Defining CAP severity on presentation (CURB-65). Thorax 2003.',
        'Dequin PF, et al. Hydrocortisone in severe community-acquired pneumonia (CAPE COD). N Engl J Med 2023.'
      ]
    }
  },

  guias: {
    neumonia: { src: SRC,
      puntos: [
        'NAC típica: <i>S. pneumoniae</i> (+), <i>H. influenzae</i>, <i>Moraxella</i>, <i>Klebsiella</i>, <i>S. aureus</i> tras influenza; atípica: Mycoplasma, Chlamydophila, Legionella, virus.',
        'Legionella: diarrea e hiponatremia; Mycoplasma: tos paroxística no productiva; neumococo: esputo herrumbroso.',
        'Esputo adecuado: ≥25 PMN y &lt;10 epiteliales; procalcitonina ≥0.25 guía antibiótico.',
        'CURB-65: hospitalizar con ≥2, UCI con ≥3; criterios IDSA/ATS (1 mayor o ≥3 menores).',
        'Ambulatorio sano: macrólido, doxiciclina o amoxicilina; comorbilidades: quinolona o betalactámico + macrólido; UCI: betalactámico + azitromicina o quinolona; Pseudomonas: antipseudomonas; MRSA: vancomicina o linezolid.'
      ],
      ojo: ['IDSA prefiere <b>amoxicilina o doxiciclina</b> en el ambulatorio sano; el macrólido solo si la resistencia del neumococo es &lt;25 %.'],
      cards: [['Esputo en jalea de grosella', 'Klebsiella (alcohólicos, lóbulo superior)']] }
  },

  cards: [
    ['Agente #1 de NAC', 'Streptococcus pneumoniae'],
    ['Neumonía + diarrea + hiponatremia', 'Legionella (antígeno urinario)'],
    ['Neumonía en joven con tos seca y crioaglutininas', 'Mycoplasma'],
    ['Neumonía cavitada tras influenza', 'S. aureus'],
    ['CURB-65', 'Confusión, Urea, FR ≥30, PA baja, ≥65 años'],
    ['CURB-65 0–1 / 2 / ≥3', 'Ambulatorio / hospital / UCI'],
    ['NAC ambulatoria sana', 'Amoxicilina o doxiciclina'],
    ['NAC ambulatoria con comorbilidades', 'Amoxi-clav + macrólido, o quinolona respiratoria'],
    ['NAC hospitalizada', 'Ceftriaxona + azitromicina, o quinolona respiratoria'],
    ['Cobertura de MRSA', 'Vancomicina o linezolid'],
    ['Cobertura de Pseudomonas', 'Pip-tazo, cefepime, ceftazidima o meropenem'],
    ['Neumonía nosocomial', '≥48 h de hospitalización'],
    ['Duración del antibiótico en NAC', '≥5 días y 48–72 h estable y afebril'],
    ['Neumonía por aspiración', 'Anaerobios; lóbulo inferior derecho; ampicilina-sulbactam']
  ],

  questions: [
    q({ id: 'neumonia-01', dif: 1, stem: 'Hombre de 30 años sano con fiebre, tos productiva y consolidación en RX. CURB-65 de 0. ¿Tratamiento?', opts: ['Ceftriaxona 1 g IV al día hospitalizado', 'Amoxicilina oral 1 g c/8 h en casa', 'Levofloxacino 750 mg al día en casa', 'Azitromicina 500 mg al día en casa', 'Vigilancia en casa sin antibiótico'], ans: 1,
      exp: 'NAC ambulatoria sin comorbilidades (CURB-65 de 0): amoxicilina en dosis altas (1 g c/8 h) o doxiciclina; el macrólido solo si la resistencia del neumococo es <25 %.', why: ['Con CURB-65 de 0 no requiere hospital; la ceftriaxona IV se reserva para pacientes que se internan.', '', 'Por sus efectos adversos, las quinolonas se reservan para comorbilidades o alergia a betalactámicos; no son primera línea en el sano.', 'El macrólido solo es alternativa donde la resistencia local del neumococo a macrólidos es <25 %; la primera línea es amoxicilina.', 'Fiebre, tos productiva y consolidación indican neumonía bacteriana probable, que sí requiere antibiótico.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-02', dif: 2, stem: 'Mujer de 70 años con NAC, confusa, FR 32, BUN 30, PA 100/70. ¿CURB-65 y destino?', opts: ['3; hospitalización en piso', '5; ingreso directo a UCI', '4; hospitalización y valorar UCI', '2; observación corta en urgencias', '1; tratamiento ambulatorio'], ans: 2,
      exp: 'Confusión (1) + urea (1) + FR ≥30 (1) + edad ≥65 (1) = 4: hospitalizar y valorar UCI.', why: ['Suman 4 puntos (confusión, urea, FR ≥30 y edad ≥65); la PA 100/70 no cumple el criterio de presión.', 'No hay hipotensión (PAS <90 o PAD ≤60), así que no se suma el quinto punto.', '', 'Se omitieron puntos: confusión, urea alta (BUN >19 mg/dL), FR ≥30 y edad ≥65 suman 4.', 'Solo contaría la edad; con confusión, BUN 30 y FR 32 el puntaje es 4 y requiere hospital.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-03', dif: 2, stem: 'Paciente hospitalizado en piso por NAC, sin riesgo de MRSA ni Pseudomonas. ¿Esquema?', opts: ['Ceftriaxona + azitromicina', 'Vancomicina + meropenem', 'Ceftriaxona + clindamicina', 'Cefepime + amikacina', 'Azitromicina sola por 3 días'], ans: 0,
      exp: 'NAC en piso sin riesgo de MRSA ni Pseudomonas: betalactámico (ceftriaxona, cefotaxima o ampicilina-sulbactam) más macrólido, o una quinolona respiratoria sola.', why: ['', 'Es cobertura de MRSA y Pseudomonas, reservada para quien tiene factores de riesgo o aislamiento previo.', 'La clindamicina cubre anaerobios, no atípicos; en NAC de piso el betalactámico se combina con un macrólido.', 'Es un esquema antipseudomonas para pacientes con riesgo de Pseudomonas, que este paciente no tiene.', 'La monoterapia con macrólido no basta en el hospitalizado; necesita betalactámico o una quinolona respiratoria.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-04', dif: 2, stem: 'Hombre de 58 años con neumonía grave, diarrea, confusión, Na 126 y transaminasas altas tras usar un jacuzzi. ¿Agente y estudio?', opts: ['Neumococo; tinción de Gram de esputo', 'Legionella; antígeno urinario', 'Mycoplasma; crioaglutininas', 'Pneumocystis; tinción de plata', 'Coxiella burnetii; serología'], ans: 1,
      exp: 'Legionella: agua contaminada, diarrea, hiponatremia, confusión. Antígeno urinario (serogrupo 1). Tratamiento: azitromicina o levofloxacino.', why: ['El neumococo no explica la diarrea, la hiponatremia ni el antecedente de agua aerosolizada del jacuzzi.', '', 'Da neumonía leve en jóvenes con miringitis o hemólisis, no un cuadro grave con hiponatremia y diarrea.', 'Ocurre en inmunosuprimidos con CD4 <200 e infiltrado en vidrio despulido, no tras exposición a agua.', 'La fiebre Q se adquiere de ganado o partos animales; la fuente de agua aerosolizada apunta a Legionella.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-05', dif: 2, stem: 'Paciente intubado hace 6 días que desarrolla fiebre, secreciones purulentas e infiltrado nuevo. ¿Cobertura empírica?', opts: ['Ceftriaxona + azitromicina', 'Piperacilina-tazobactam ± vancomicina', 'Ampicilina-sulbactam + clindamicina IV', 'Fluconazol ± vancomicina', 'Ertapenem ± linezolid'], ans: 1,
      exp: 'NAV (>48 h de intubación): cubrir Pseudomonas con piperacilina-tazobactam, cefepime o meropenem, y agregar vancomicina o linezolid según el riesgo local de MRSA.', why: ['Es un esquema de NAC; la neumonía asociada al ventilador a los 6 días exige cubrir Pseudomonas.', '', 'Cubre anaerobios y grampositivos, pero no Pseudomonas, el patógeno clave en la NAV tardía.', 'Candida en secreciones suele ser colonización; los antifúngicos empíricos no se indican en la NAV y no cubren Pseudomonas.', 'El ertapenem no cubre Pseudomonas, a diferencia de meropenem o imipenem; agregar linezolid solo cubriría MRSA.'], ref: 'IDSA/ATS 2016' }),
    q({ id: 'neumonia-06', dif: 2, stem: 'Paciente alcohólico con convulsión reciente, fiebre, esputo fétido y neumonía en segmento posterior del lóbulo superior derecho. ¿Causa y tratamiento?', opts: ['Neumococo; amoxicilina', 'Aspiración; ampicilina-sulbactam', 'Tuberculosis; RIPE por 6 meses', 'Legionella; azitromicina', 'Klebsiella pneumoniae; ceftriaxona'], ans: 1,
      exp: 'Convulsión y alcoholismo con esputo fétido en el segmento posterior del lóbulo superior derecho: aspiración con anaerobios orales (posible absceso). Ampicilina-sulbactam o amoxicilina-clavulanato cubren anaerobios productores de betalactamasa.', why: ['El esputo fétido tras una convulsión sugiere aspiración, y la amoxicilina sola no cubre anaerobios productores de betalactamasa.', '', 'Los segmentos posteriores también son típicos de TB, pero el esputo fétido tras una convulsión sugiere aspiración.', 'No explica el esputo fétido ni la aspiración tras convulsión; daría diarrea e hiponatremia.', 'Afecta a alcohólicos y lóbulos superiores, pero da esputo en jalea de grosella, no fétido.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-07', dif: 2, stem: 'Paciente con neumonía cavitada y neumatoceles semanas después de una influenza. ¿Agente más probable?', opts: ['Mycoplasma pneumoniae', 'Staphylococcus aureus', 'Haemophilus influenzae', 'Legionella pneumophila', 'Klebsiella pneumoniae'], ans: 1,
      exp: 'La influenza predispone a neumonía por S. aureus (incluso MRSA), necrotizante con cavitación.', why: ['Da neumonía atípica leve con infiltrado intersticial y no forma cavidades ni neumatoceles.', '', 'Es causa frecuente de neumonía en EPOC, pero rara vez necrotiza o forma neumatoceles tras influenza.', 'Se adquiere de agua contaminada y da diarrea e hiponatremia; no es la sobreinfección típica posinfluenza.', 'También cava, pero en alcohólicos o diabéticos con esputo en jalea; los neumatoceles tras influenza son de S. aureus.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-08', dif: 1, stem: '¿Qué estudio confirma el diagnóstico de neumonía en un paciente con fiebre y tos?', opts: ['BH con leucocitosis y bandemia', 'RX de tórax con infiltrado nuevo', 'Procalcitonina mayor de 0.25 ng/mL', 'Hemocultivos con neumococo', 'Esputo con ≥25 PMN por campo'], ans: 1,
      exp: 'La neumonía se confirma con un infiltrado nuevo en la RX de tórax en un paciente con clínica compatible; si la RX es dudosa, se recurre a la TC.', why: ['Apoya una infección bacteriana, pero es inespecífica y no localiza el proceso en el pulmón.', '', 'Apoya un origen bacteriano y guía la suspensión del antibiótico, pero no confirma neumonía ni la localiza.', 'Son positivos en una minoría y confirman bacteriemia, no la presencia de neumonía.', 'Indica una muestra de buena calidad para cultivo, pero no confirma el diagnóstico de neumonía.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-09', dif: 2, stem: 'Paciente con NAC hospitalizado con ceftriaxona + azitromicina, afebril y estable desde hace 72 h al día 5. ¿Qué haces?', opts: ['Completar 14 días de antibiótico IV', 'Suspender el antibiótico y egresar', 'Cambiar a amoxicilina oral por 7 días más', 'Escalar a meropenem por 7 días', 'Mantenerlo internado hasta RX normal'], ans: 1,
      exp: 'NAC: mínimo 5 días de antibiótico y suspender cuando hay 48–72 h de estabilidad clínica; al día 5, afebril y estable, se suspende (o se completan los 5 días) y se egresa.', why: ['La NAC no complicada no requiere 14 días; bastan 5 días con 48–72 h de estabilidad clínica.', '', 'Ya cumplió 5 días y está estable; prolongar el antibiótico solo agrega efectos adversos y resistencia.', 'Escalar se reserva para deterioro o aislamiento resistente; este paciente mejoró con el esquema inicial.', 'La RX tarda semanas en normalizarse; el alta se decide por estabilidad clínica, no por la imagen.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-10', dif: 2, stem: 'Paciente con NAC con choque séptico que requiere norepinefrina. ¿Dónde y con qué?', opts: ['Piso; ceftriaxona + azitromicina', 'UCI; ceftriaxona + azitromicina', 'UCI; vancomicina sola', 'UCI; amoxicilina oral + doxiciclina', 'Piso; levofloxacino IV solo'], ans: 1,
      exp: 'Vasopresor = criterio mayor de NAC grave: UCI con betalactámico + macrólido (o + quinolona respiratoria), y ampliar a MRSA o Pseudomonas si hay factores de riesgo.', why: ['El esquema es correcto, pero requerir vasopresor es criterio mayor de NAC grave y obliga a UCI.', '', 'Cubre grampositivos, pero no atípicos ni gramnegativos; la NAC grave requiere betalactámico más macrólido.', 'La vía oral no es adecuada en choque séptico; se necesita betalactámico IV más macrólido o quinolona.', 'La quinolona sola sirve en piso, pero con choque séptico el paciente va a UCI con terapia combinada.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-11', dif: 2, stem: 'Joven con tos seca de 2 semanas, febrícula, miringitis bullosa e infiltrado intersticial. ¿Agente y tratamiento?', opts: ['Neumococo; amoxicilina', 'Mycoplasma; azitromicina', 'Legionella; levofloxacino', 'Chlamydophila; amoxicilina', 'Virus influenza; oseltamivir'], ans: 1,
      exp: 'Miringitis bullosa, tos seca prolongada y febrícula en un joven: Mycoplasma. No tiene pared, así que no responde a betalactámicos; se trata con azitromicina o doxiciclina.', why: ['El neumococo da inicio súbito con esputo herrumbroso; la amoxicilina no actúa sobre Mycoplasma, que no tiene pared.', '', 'Legionella da un cuadro grave con diarrea e hiponatremia, no miringitis bullosa en un joven con tos seca.', 'Es otro atípico, pero no se asocia a miringitis bullosa, y la amoxicilina no cubre atípicos.', 'La influenza da fiebre alta y mialgias de inicio brusco; la miringitis bullosa con tos de 2 semanas sugiere Mycoplasma.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-12', dif: 2, stem: 'Paciente con neumonía y derrame pleural. Toracocentesis: pH 6.9, glucosa 30, Gram con cocos grampositivos. ¿Conducta?', opts: ['Antibiótico IV solo, sin drenaje', 'Antibiótico + sonda pleural (drenaje)', 'Antibiótico + furosemida IV', 'Antibiótico + toracocentesis repetidas', 'Antibiótico + decorticación inmediata'], ans: 1,
      exp: 'Derrame paraneumónico complicado o empiema (pH <7.2, glucosa <60 mg/dL o Gram/cultivo positivo): antibiótico más drenaje con sonda pleural.', why: ['Con pH <7.2, glucosa <60 y Gram positivo es derrame complicado; el antibiótico solo no lo resuelve sin drenaje.', '', 'El diurético sirve para trasudados por insuficiencia cardiaca, no para un exudado infectado que requiere drenaje.', 'Las punciones repetidas drenan mal un empiema; se prefiere sonda pleural, y cirugía si se tabica.', 'La cirugía se reserva para el empiema tabicado que no drena con sonda y fibrinolíticos.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-13', dif: 2, stem: 'Fumador de 62 años (40 paquetes-año) tratado por NAC del lóbulo superior derecho; al día 10 ya no tiene fiebre, pero persisten tos y estertores en esa zona. ¿Qué seguimiento recomiendas?', opts: ['Alta sin estudios de control', 'RX de tórax a las 6–8 semanas', 'TC de tórax mensual por 6 meses', 'Broncoscopia inmediata al egreso', 'Antibiótico profiláctico 3 meses'], ans: 1,
      exp: 'ATS/IDSA 2019 no recomienda imagen de control rutinaria si los síntomas se resolvieron; se indica cuando persisten síntomas o signos, sobre todo en fumadores mayores de 50 años, para descartar una lesión subyacente (cáncer obstructivo). Se repite a las 6–8 semanas porque antes la RX puede seguir anormal; si califica, también entra a tamizaje con TC de baja dosis.', why: ['Con signos persistentes y alto riesgo de cáncer, no verificar la resolución puede dejar pasar un tumor obstructivo.', '', 'Es radiación y costo innecesarios; basta una RX a las 6–8 semanas y TC solo si la opacidad no se resolvió.', 'Es prematura: la RX tarda semanas en limpiar; se indica si a las 6–8 semanas persiste la opacidad.', 'No existe profilaxis antibiótica tras una NAC; la persistencia de signos se evalúa con imagen, no con antibiótico.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-14', dif: 2, stem: 'Alcohólico con neumonía del lóbulo superior derecho, esputo “en jalea de grosella” y abombamiento de la cisura. ¿Agente?', opts: ['Streptococcus pneumoniae', 'Klebsiella pneumoniae', 'Mycoplasma pneumoniae', 'Legionella pneumophila', 'Staphylococcus aureus'], ans: 1,
      exp: 'Klebsiella pneumoniae: alcohólicos y diabéticos; neumonía necrotizante de lóbulos superiores con esputo en jalea de grosella y abombamiento de la cisura.', why: ['Da esputo herrumbroso y consolidación lobar sin abombar la cisura; es más frecuente, pero no explica la jalea.', '', 'Da neumonía atípica con tos seca e infiltrado intersticial, no consolidación lobar con esputo en jalea.', 'Se asocia a agua contaminada con diarrea e hiponatremia; no produce esputo en jalea de grosella.', 'Da neumonía necrotizante con neumatoceles tras influenza o en usuarios de drogas IV, no esputo en jalea.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-15', dif: 2, stem: 'Paciente con bronquiectasias y cultivos previos con Pseudomonas que se interna por neumonía. ¿Antibiótico?', opts: ['Ceftriaxona o cefotaxima + azitromicina', 'Cefepime o piperacilina-tazobactam', 'Ampicilina-sulbactam o amoxicilina-clavulanato', 'Ertapenem o ceftarolina', 'Vancomicina o linezolid'], ans: 1,
      exp: 'El aislamiento respiratorio previo de Pseudomonas obliga a cubrirla empíricamente con cefepime, piperacilina-tazobactam o un carbapenémico antipseudomonas, más cobertura atípica (macrólido o quinolona), y desescalar con los cultivos.', why: ['Las cefalosporinas de tercera generación no cubren Pseudomonas, que este paciente ya tuvo en cultivos previos.', '', 'Cubren neumococo y anaerobios, pero no Pseudomonas; servirían para aspiración, no para bronquiectasias colonizadas.', 'Ninguno cubre Pseudomonas: el ertapenem carece de actividad y la ceftarolina está pensada para MRSA.', 'Cubren solo grampositivos como MRSA; no actúan contra Pseudomonas aeruginosa.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-16', dif: 2, stem: '¿Qué hallazgo de la exploración física sugiere consolidación?', opts: ['Hiperresonancia, vibraciones disminuidas y murmullo abolido', 'Matidez, vibraciones aumentadas y soplo tubario', 'Matidez y vibraciones abolidas', 'Sibilancias espiratorias difusas y espiración prolongada', 'Tórax en tonel, hiperresonancia y murmullo disminuido'], ans: 1,
      exp: 'El pulmón consolidado conduce mejor el sonido: matidez, vibraciones vocales aumentadas, soplo tubario, egofonía y pectoriloquia; el derrame, en cambio, las disminuye.', why: ['Es el patrón del neumotórax: el aire pleural separa el pulmón y no transmite el sonido.', '', 'Es el patrón del derrame pleural: el líquido separa el pulmón y amortigua las vibraciones.', 'Indican obstrucción de la vía aérea, como en asma o EPOC, no consolidación del parénquima.', 'Es el patrón del enfisema por hiperinsuflación, no de un pulmón consolidado lleno de exudado.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-17', dif: 2, stem: 'Paciente con NAC y comorbilidades (DM, IC) que se tratará en casa. ¿Esquema?', opts: ['Amoxicilina en dosis altas como monoterapia', 'Amoxicilina-clavulanato + azitromicina', 'Azitromicina sola por 3 días', 'Amoxicilina + metronidazol', 'Ciprofloxacino + clindamicina'], ans: 1,
      exp: 'NAC ambulatoria con comorbilidades (DM, IC, EPOC, ERC): amoxicilina-clavulanato o cefalosporina más macrólido (o doxiciclina), o una quinolona respiratoria sola como levofloxacino.', why: ['Es el esquema del paciente sano; con DM e IC se amplía la cobertura con betalactámico más macrólido o quinolona.', '', 'La monoterapia con macrólido no se recomienda con comorbilidades; se combina con un betalactámico o se usa una quinolona respiratoria.', 'El metronidazol cubre anaerobios, no atípicos ni H. influenzae productor de betalactamasa.', 'El ciprofloxacino no es quinolona respiratoria porque cubre mal el neumococo, y la clindamicina no cubre atípicos.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-18', dif: 3, stem: 'Paciente con VIH (CD4 90) con disnea progresiva, hipoxemia, LDH alta e infiltrado en vidrio despulido bilateral. ¿Diagnóstico y tratamiento?', opts: ['Neumococo; ceftriaxona', 'Pneumocystis; TMP-SMX', 'Tuberculosis; RIPE', 'Citomegalovirus; ganciclovir', 'Legionella; azitromicina'], ans: 1,
      exp: 'PCP en VIH con CD4 <200: disnea progresiva, hipoxemia, LDH alta y vidrio despulido bilateral. TMP-SMX por 21 días; agregar prednisona si la PaO₂ es <70 mmHg o el gradiente A-a ≥35.', why: ['Daría consolidación lobar de inicio agudo, no vidrio despulido bilateral con LDH alta y CD4 de 90.', '', 'Es frecuente en VIH, pero suele dar consolidación, adenopatías o cavernas, no vidrio despulido difuso con LDH alta.', 'La neumonitis por CMV es rara en VIH y aparece con CD4 <50; el cuadro clásico con LDH alta es PCP.', 'Daría consolidación con diarrea e hiponatremia, no disnea progresiva con vidrio despulido y CD4 bajos.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-19', dif: 2, stem: '¿Cuál es la utilidad principal de la procalcitonina en neumonía?', opts: ['Distinguir con certeza neumonía viral de bacteriana', 'Apoyar la decisión de suspender antibiótico', 'Sustituir a la RX en el diagnóstico', 'Identificar el agente causal específico', 'Calcular la gravedad en lugar del CURB-65'], ans: 1,
      exp: 'Niveles bajos o en descenso apoyan acortar o suspender el antibiótico; no debe retrasar el inicio en NAC.', why: ['Su sensibilidad es insuficiente: un valor bajo no excluye bacteria y no debe retrasar el antibiótico inicial en NAC.', '', 'La neumonía se confirma con un infiltrado nuevo en imagen; la procalcitonina no localiza la infección.', 'No distingue entre bacterias; el agente se busca con cultivos, antígenos urinarios o PCR.', 'La gravedad y el sitio de atención se deciden con CURB-65 o PSI, no con la procalcitonina.'], ref: 'ATS/IDSA 2019' }),
    q({ id: 'neumonia-20', dif: 1, stem: '¿Qué vacuna previene neumonía neumocócica en adultos mayores de 65 años?', opts: ['PPSV23 sola, con refuerzo cada 5 años', 'PCV20 (o PCV15 seguida de PPSV23)', 'Hib conjugada en dosis única', 'Influenza de alta dosis anual', 'BCG en dosis única de refuerzo'], ans: 1,
      exp: 'Adultos de 65 años o más (desde los 50 según ACIP 2024) o con factores de riesgo: una conjugada, PCV20 o PCV21 en dosis única, o PCV15 seguida de PPSV23.', why: ['La polisacárida sola genera poca memoria inmune y ya no es el esquema inicial; se prefiere una conjugada.', '', 'Previene Haemophilus influenzae tipo b, no neumococo; en adultos se reserva para asplenia o trasplante.', 'Previene la influenza y sus complicaciones, pero no induce inmunidad contra el neumococo; se aplica además de la antineumocócica.', 'La BCG protege a niños contra formas graves de tuberculosis; no se aplica a adultos ni previene neumococo.'], ref: 'CDC 2024' })
  ]
};
