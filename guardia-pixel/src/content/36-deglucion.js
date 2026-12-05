// Tema 27 · Trastornos de la deglución (Gastroenterología, semana 1)
const T = { topic: 'deglucion', subj: 'gastro' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    deglucion: {
      hook: 'Tres preguntas resuelven casi toda disfagia: ¿cuesta iniciar el trago o se atora abajo?, ¿solo sólidos o sólidos y líquidos?, ¿progresiva o intermitente?',
      nn: [['dysphagia', 'Dysphagia'], ['esophageal-motility-disorders', 'Esophageal Motility Disorders']],
      yt: 'dysphagia achalasia',
      anim: 'deglucion',
      video: [
        { ch: 'Dos tipos de disfagia', sc: [
          { v: { k: 'title', t: 'Trastornos de la deglución', s: 'Tema 27 · Gastroenterología' },
            say: 'Bienvenido a la guardia. En este video vas a resolver casi cualquier disfagia con tres preguntas, a reconocer la acalasia y a no caer en la trampa de la pseudoacalasia. Disfagia es dificultad para tragar; odinofagia, dolor al tragar.' },
          { v: { k: 'anim', id: 'deglucion', step: 0 },
            say: 'Primero, cómo debe funcionar. Al tragar, una onda peristáltica empuja el bolo hacia abajo. Al mismo tiempo, el esfínter esofágico inferior se relaja gracias a neuronas inhibitorias que liberan óxido nítrico. Abajo ves la manometría: la onda avanza y la presión del esfínter cae.' },
          { v: { k: 'list', t: 'Tres preguntas', items: ['¿Cuesta iniciar el trago o se atora abajo?', '¿Solo sólidos o sólidos y líquidos?', '¿Intermitente o progresiva?'] },
            say: 'Ahora las tres preguntas. ¿Le cuesta iniciar el trago o siente que la comida se atora más abajo? ¿Le pasa solo con sólidos o con sólidos y líquidos? ¿Es intermitente o progresiva? Con eso tienes la mitad del diagnóstico.' },
          { v: { k: 'vs', cmp: 'disfagia-oro-eso', rows: [0, 2, 3] },
            say: 'La disfagia orofaríngea es para iniciar el trago: tos, atragantamiento, regurgitación por la nariz y voz húmeda. Casi siempre es neurológica, como después de un evento vascular cerebral, y se estudia con videofluoroscopia. La esofágica aparece segundos después, detrás del esternón, y se estudia con endoscopia.' }
        ] },
        { ch: 'Orofaríngea y Zenker', sc: [
          { v: { k: 'anim', id: 'deglucion', step: 4 },
            say: 'Una causa estructural de disfagia orofaríngea es el divertículo de Zenker. El músculo cricofaríngeo no se relaja bien, la presión empuja la mucosa por un punto débil de la pared posterior y se forma una bolsa justo arriba del esfínter.' },
          { v: { k: 'case', t: 'Consulta', p: { name: 'Ramón', age: 76, sex: 'H', skin: '#C98E66', hair: '#D8D8E0', gown: '#7FC8A9' }, text: 'Halitosis, gorgoteo en el cuello al tragar y regurgita comida que comió hace días. Tose al acostarse.' },
            say: 'Imagina a don Ramón, de setenta y seis años. Tiene mal aliento, siente un gorgoteo en el cuello al tragar y regurgita comida sin digerir que comió días antes. Es el cuadro clásico de un Zenker.' },
          { v: { k: 'predict', q: 'Ramón tose cada vez que se acuesta. ¿De dónde viene lo que aspira?', opts: ['De la bolsa del divertículo', 'Del estómago, por reflujo'], a: 0,
              then: { k: 'mech', t: 'Zenker: de la bolsa a la tos',
                nodes: [{ id: 'cri', ic: 'muscle', l: 'Cricofaríngeo', st: 'up', at: [0, 0] }, { id: 'bol', ic: 'gut', l: 'Bolsa faríngea', at: [1, 0] },
                  { id: 'com', ic: 'fluid', l: 'Comida de días', st: 'up', at: [2, 0] }, { id: 'hal', ic: 'bacteria', l: 'Mal aliento', at: [2, 1] },
                  { id: 'asp', ic: 'lung', l: 'Aspiración', st: 'bad', at: [1, 1] }],
                links: [['cri', 'bol'], ['bol', 'com'], ['com', 'hal'], ['com', 'asp']],
                beats: [['cri', 'bol'], 'com', 'hal', 'asp'] } },
            say: 'Predice. Don Ramón tose cada vez que se acuesta. ¿De dónde viene lo que aspira: de la bolsa del divertículo o del estómago por reflujo?',
            exp: 'De la bolsa del divertículo, que se forma arriba del cricofaríngeo apretado. Ahí se queda comida por días, sin llegar al estómago. Esa comida se descompone: de ahí el mal aliento de Ramón. Al acostarse, la bolsa se vacía hacia la faringe y la comida se va a la vía aérea: tos y neumonía por aspiración.' },
          { v: { k: 'quiz', q: 'Sospechas un divertículo de Zenker. ¿Primer estudio?', opts: ['Esofagograma con bario', 'Endoscopia de entrada', 'Manometría esofágica'], a: 0 },
            say: 'Pausa. Sospechas un divertículo de Zenker. ¿Cuál es el primer estudio?',
            exp: 'El esofagograma con bario: muestra la bolsa sin riesgo. Una endoscopia a ciegas puede meterse al divertículo y perforarlo. El tratamiento es la miotomía del cricofaríngeo, endoscópica o quirúrgica.' }
        ] },
        { ch: 'Esofágica: mecánica o motora', sc: [
          { v: { k: 'flow', t: 'Disfagia esofágica', steps: ['Solo sólidos → mecánica', 'Progresiva + peso ↓ → cáncer', 'Intermitente → Schatzki o EoE', 'Sólidos y líquidos → motora', 'Progresiva + regurgitación → acalasia'] },
            say: 'En la esofágica, la segunda pregunta decide. Si solo pasan mal los sólidos, algo físico estorba. Progresiva con pérdida de peso: cáncer. Intermitente: anillo de Schatzki o esofagitis eosinofílica. Si fallan sólidos y líquidos desde el inicio, el problema es motor, y la causa clásica es la acalasia.' },
          { v: { k: 'anim', id: 'deglucion', step: 3 },
            say: 'Mira por qué. Un tumor o un anillo estrecha la luz. Los líquidos pasan por el hueco, pero el bolo sólido se atora arriba. En cambio, en un trastorno motor no hay onda que empuje, y fallan los dos desde el principio.' },
          { v: { k: 'list', t: 'Obstrucción mecánica', items: ['Epidermoide: tabaco y alcohol', 'Adenocarcinoma: ERGE, Barrett, obesidad', 'Estenosis péptica: pirosis de años', 'Schatzki: disfagia intermitente a la carne', 'EoE: joven atópico con impactación'] },
            say: 'Las causas mecánicas que debes conocer. El cáncer epidermoide, ligado a tabaco y alcohol, y el adenocarcinoma, ligado a reflujo, Barrett y obesidad. La estenosis péptica en quien tuvo pirosis por años. El anillo de Schatzki, con disfagia intermitente a la carne. Y la esofagitis eosinofílica en jóvenes con alergias.' },
          { v: { k: 'quiz', q: 'Hombre de 66 años, fumador: disfagia a sólidos y luego a líquidos en 3 meses; bajó 9 kg. ¿Primer estudio?', opts: ['Manometría esofágica', 'Endoscopia con biopsias', 'Prueba terapéutica con IBP'], a: 1 },
            say: 'Pausa. Hombre de sesenta y seis años, fumador, con disfagia a sólidos que en tres meses avanzó a líquidos, y bajó nueve kilos. ¿Qué estudio pides primero?',
            exp: 'Endoscopia con biopsias. Disfagia mecánica progresiva con pérdida de peso en un adulto mayor es cáncer de esófago hasta demostrar lo contrario. La manometría solo se pide si la endoscopia es normal.' }
        ] },
        { ch: 'Acalasia', sc: [
          { v: { k: 'anim', id: 'deglucion', step: 1 },
            say: 'Ahora la acalasia. Se pierden las neuronas inhibitorias del plexo mientérico. El esfínter esofágico inferior no se relaja y el cuerpo pierde la peristalsis. La comida se queda arriba, el esófago se dilata y el paciente regurgita comida sin digerir.' },
          { v: { k: 'organ', t: 'Por qué se ve un pico de pájaro', ids: ['esophagus', 'stomach'],
              ls: ['Esófago: se ensancha arriba', 'EEI, al llegar al estómago: pico'] },
            say: 'En el esofagograma con bario de la acalasia verás la imagen clásica en pico de pájaro. Arriba, el cuerpo del esófago se ensancha porque la comida y el bario se quedan detenidos. Abajo, el esfínter que no se relaja lo afila justo al llegar al estómago: ese es el pico. Pero el estándar de oro para el diagnóstico es la manometría de alta resolución.' },
          { v: { k: 'list', t: 'Manometría · Chicago 4.0', items: ['IRP alta: el EEI no se relaja', 'Tipo I: cuerpo sin contracciones', 'Tipo II: presurización panesofágica', 'Tipo III: contracciones prematuras', 'El tipo II es el que mejor responde'] },
            say: 'En la manometría, la presión de relajación integrada está alta, es decir, el esfínter no se relaja, y no hay peristalsis normal. La clasificación de Chicago describe tres tipos: el uno, sin contracciones; el dos, con presurización de todo el esófago, que es el que mejor responde; y el tres, espástico.' },
          { v: { k: 'tip', kind: 'trap', t: 'Adulto mayor con “acalasia”, pocos meses de evolución y pérdida de peso rápida: endoscopia ± USE o TC. Puede ser pseudoacalasia por cáncer.' },
            say: 'La trampa más famosa del tema: un adulto mayor con aparente acalasia, pocos meses de evolución y pérdida de peso rápida. Puede ser una pseudoacalasia por un cáncer de la unión esofagogástrica. Antes de tratar, siempre endoscopia, y si hay duda, ultrasonido endoscópico o tomografía.' },
          { v: { k: 'anim', id: 'deglucion', step: 2 },
            say: 'El tratamiento no recupera la peristalsis. Lo que hace es abrir el esfínter para que la comida pase por gravedad. Hay tres opciones con eficacia parecida: la dilatación neumática, la miotomía de Heller por laparoscopia con funduplicatura parcial y la miotomía endoscópica por vía oral, llamada POEM.' },
          { v: { k: 'mech', t: 'Acalasia: tratamiento',
              nodes: [{ id: 'neu', ic: 'cell', l: 'Sin neuronas', st: 'down', at: [0, 0] }, { id: 'ach', ic: 'hormone', l: 'Acetilcolina', st: 'up', at: [0, 1] },
                { id: 'eei', ic: 'muscle', l: 'EEI cerrado', st: 'up', at: [1, 1] }, { id: 'ret', ic: 'fluid', l: 'Comida atorada', st: 'bad', at: [2, 1] }],
              links: [['neu', 'ach'], ['ach', 'eei'], ['eei', 'ret']],
              beats: ['neu', 'ach', ['eei', 'ret']],
              block: [{ at: 'ach>eei', by: 'Toxina botulínica', ic: 'syringe' }, { at: 'eei', by: 'Dilatación, Heller, POEM', ic: 'scalpel' }],
              at: [0, 1, 2, 3, 4] },
            say: 'Para elegir, vuelve a la cadena: en la acalasia faltan las neuronas que relajan el esfínter. Sin ellas, nadie se opone a la acetilcolina, que lo sigue apretando. El esfínter queda cerrado y la comida se retiene arriba. La toxina botulínica impide que salga la acetilcolina y el esfínter se afloja, pero su efecto dura meses: es para quien no tolera un procedimiento invasivo. La dilatación, la miotomía de Heller y el POEM rompen o cortan el músculo del esfínter, y en los tipos uno y dos funcionan parecido. En el tipo tres se prefiere el POEM, porque permite una miotomía más larga. Y como el esfínter ya no cierra, después del POEM vigila el reflujo.' },
          { v: { k: 'mnemo', t: 'Sólidos = Sólido · Ambos = Ambos', d: 'Solo sólidos: algo sólido estorba (mecánica). Sólidos y líquidos desde el inicio: falla el motor (motora).' },
            say: 'Para no olvidarlo: si solo pasan mal los sólidos, algo sólido estorba, y es mecánica. Si fallan sólidos y líquidos desde el principio, falla el motor, y es motora.' }
        ] },
        { ch: 'Otras causas y perlas', sc: [
          { v: { k: 'predict', q: 'Esclerodermia: fibrosis del músculo liso del esófago. ¿Cómo queda el esfínter inferior?', opts: ['Apretado: no se relaja', 'Flojo: ya no cierra'], a: 1,
              then: { k: 'mech', t: 'Esclerodermia: lo contrario de la acalasia',
                nodes: [{ id: 'fib', ic: 'muscle', l: 'Fibrosis', st: 'bad', at: [1, 0] }, { id: 'cue', ic: 'gauge', l: 'Cuerpo débil', st: 'down', at: [0, 1] },
                  { id: 'eei', ic: 'gauge', l: 'EEI sin tono', st: 'down', at: [2, 1] }, { id: 'dis', ic: 'fluid', l: 'Disfagia', st: 'bad', at: [0, 2] },
                  { id: 'aci', ic: 'acid', l: 'Reflujo grave', st: 'up', at: [2, 2] }],
                links: [['fib', 'cue'], ['fib', 'eei'], ['cue', 'dis'], ['eei', 'aci']],
                beats: ['fib', ['cue', 'dis'], 'eei', 'aci'], at: [0, 2, 3, 4] } },
            say: 'Predice. En la esclerodermia, el músculo liso del esófago se llena de fibrosis. ¿Cómo queda el esfínter esofágico inferior: apretado como en la acalasia, o flojo?',
            exp: 'Flojo, justo lo contrario de la acalasia. La fibrosis reemplaza al músculo liso de los dos tercios inferiores del esófago. El cuerpo pierde fuerza y no empuja: disfagia a sólidos y líquidos. El esfínter pierde su tono y ya no cierra. El ácido sube sin freno: reflujo grave con esofagitis, que se trata con inhibidor de bomba de protones.' },
          { v: { k: 'list', t: 'Más causas que preguntan', items: ['Espasmo distal: disfagia + dolor torácico', 'Chagas: acalasia secundaria', 'Odinofagia: Candida, CMV, herpes, pastillas'] },
            say: 'Otras causas que preguntan. El espasmo esofágico distal da disfagia con dolor torácico que imita un infarto. La enfermedad de Chagas causa acalasia secundaria. Y el dolor al tragar sugiere infección o pastillas como doxiciclina o bisfosfonatos.' },
          { v: { k: 'quiz', q: 'Joven con asma y rinitis, carne impactada por segunda vez. ¿Qué esperas en la biopsia?', opts: ['≥15 eosinófilos por campo', 'Metaplasia intestinal', 'Células en anillo de sello'], a: 0 },
            say: 'Pausa. Hombre joven con asma y rinitis llega con un trozo de carne atorado, y ya le había pasado. ¿Qué esperas en las biopsias?',
            exp: 'Quince o más eosinófilos por campo de alto poder: esofagitis eosinofílica. Se trata con inhibidor de bomba de protones, esteroides deglutidos o dieta de eliminación, y se dilata si hay estenosis.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Solo sólidos, progresiva y con pérdida de peso: endoscopia con biopsias. La acalasia se confirma con manometría, pero nunca la trates sin endoscopia.' },
            say: 'La perla para el examen: disfagia solo a sólidos, progresiva y con pérdida de peso, es cáncer hasta demostrar lo contrario, y el primer estudio es la endoscopia. La acalasia se confirma con manometría, pero nunca la trates sin endoscopia. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      compare: ['disfagia-oro-eso'],
      sections: [
        { h: 'Orofaríngea vs esofágica', html: `
<ul>
<li><b>Orofaríngea</b>: dificultad para <b>iniciar</b> el trago, tos o atragantamiento, regurgitación nasal, voz húmeda. Causas neurológicas (EVC, Parkinson, ELA, miastenia) y estructurales (divertículo de Zenker). Estudio: videofluoroscopia.</li>
<li><b>Divertículo de Zenker</b>: adulto mayor, halitosis, regurgitación de comida sin digerir, ruido al tragar. Diagnóstico con esofagograma con bario. Tratamiento: miotomía cricofaríngea (endoscópica o quirúrgica).</li>
<li><b>Esofágica</b>: sensación de comida “atorada” detrás del esternón segundos después de tragar.</li>
</ul>` },
        { h: 'Esofágica: el algoritmo', html: `
<ul>
<li><b>Solo sólidos</b> → <b>obstrucción mecánica</b>:
  <ul>
  <li><b>Progresiva + pérdida de peso + &gt;50 años</b> → <b>cáncer</b> (epidermoide: tabaco y alcohol; adenocarcinoma: ERGE, Barrett, obesidad).</li>
  <li>Progresiva con pirosis crónica → estenosis péptica.</li>
  <li><b>Intermitente</b> → anillo de Schatzki (“síndrome del asador”) o <b>esofagitis eosinofílica</b>.</li>
  </ul></li>
<li><b>Sólidos y líquidos desde el inicio</b> → <b>trastorno motor</b>:
  <ul>
  <li>Progresiva con regurgitación y pérdida de peso → <b>acalasia</b>.</li>
  <li>Con dolor torácico → espasmo esofágico distal, esófago hipercontráctil.</li>
  <li>Con pirosis y Raynaud → esclerodermia (hipomotilidad y esfínter hipotónico).</li>
  </ul></li>
<li>Estudio inicial de la disfagia esofágica: <b>endoscopia</b> (diagnostica, toma biopsias y permite dilatar). Si es normal y persiste: <b>manometría de alta resolución</b>.</li>
<li><b>Odinofagia</b> (dolor al tragar): esofagitis infecciosa (Candida, CMV, herpes) o por pastillas (doxiciclina, AINE, bisfosfonatos, cloruro de potasio).</li>
</ul>` },
        { h: 'Acalasia', html: `
<ul>
<li>Pérdida de neuronas inhibitorias del plexo mientérico: el esfínter esofágico inferior <b>no se relaja</b> y <b>no hay peristalsis</b>.</li>
<li>Esofagograma: dilatación con imagen en <b>“pico de pájaro”</b>.</li>
<li><b>Manometría de alta resolución</b> (diagnóstica): presión de relajación integrada alta + ausencia de peristalsis. Clasificación de Chicago: tipo I (clásica), II (presurización panesofágica, la de mejor respuesta), III (espástica).</li>
<li>Siempre <b>endoscopia</b> para descartar <b>pseudoacalasia</b> (cáncer de la unión esofagogástrica), sobre todo en adultos mayores con pérdida de peso rápida.</li>
<li>Enfermedad de Chagas: acalasia secundaria (y megacolon, miocardiopatía).</li>
<li>Tratamiento: dilatación neumática, <b>miotomía de Heller</b> laparoscópica con funduplicatura parcial, o <b>POEM</b> (de elección en el tipo III). Toxina botulínica en quien no tolera procedimientos invasivos.</li>
</ul>` },
        { h: 'Esofagitis eosinofílica', html: `
<ul>
<li>Hombre joven con atopia (asma, rinitis, dermatitis), disfagia intermitente e <b>impactación de alimentos</b>.</li>
<li>Endoscopia: anillos concéntricos (“traquealización”), surcos longitudinales, exudados blancos. Biopsias: <b>≥15 eosinófilos por campo</b>.</li>
<li>Tratamiento: IBP, esteroides deglutidos (budesonida, fluticasona), dieta de eliminación, dupilumab; dilatación si hay estenosis.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Tres fases</b>: oral (voluntaria), faríngea (refleja: se cierra la nasofaringe, la epiglotis protege la vía aérea y se abre el esfínter superior) y esofágica (peristalsis).</li>
<li>El <b>tercio superior</b> del esófago es músculo estriado (por eso miastenia, ELA y miopatías dan disfagia alta); los dos tercios inferiores son músculo liso controlado por el plexo mientérico (de Auerbach).</li>
<li><b>Esfínter superior</b> = cricofaríngeo. <b>Esfínter inferior (EEI)</b>: tono basal alto que se relaja al tragar por neuronas inhibitorias (óxido nítrico y VIP).</li>
<li><b>Acalasia</b>: se pierden esas neuronas → EEI que no relaja + aperistalsis. <b>Esclerodermia</b>: fibrosis del músculo liso → cuerpo débil y EEI hipotónico. <b>Mecánica</b>: luz de &lt;13 mm aprox. → se atoran los sólidos.</li>
</ul>
<div class="tablewrap"><table class="mini">
<tr><th>Trastorno motor (Chicago 4.0)</th><th>Relajación del EEI (IRP)</th><th>Cuerpo esofágico</th></tr>
<tr><td>Acalasia I · II · III</td><td>Alta</td><td>I sin contracción · II presurización panesofágica · III contracciones prematuras</td></tr>
<tr><td>Obstrucción del flujo de la unión EG</td><td>Alta</td><td>Peristalsis presente</td></tr>
<tr><td>Espasmo esofágico distal</td><td>Normal</td><td>≥20% contracciones prematuras (“sacacorchos”)</td></tr>
<tr><td>Esófago hipercontráctil</td><td>Normal</td><td>≥20% contracciones de vigor excesivo</td></tr>
<tr><td>Contractilidad ausente</td><td>Normal</td><td>Sin peristalsis (esclerodermia)</td></tr>
</table></div>` },
        { h: 'Tratamientos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Tratamiento</th><th>Cómo actúa</th><th>Riesgo o efecto adverso clave</th><th>Cuándo o cuidado</th></tr>
<tr><td>Dilatación neumática</td><td>Rompe las fibras del EEI con un balón</td><td>Perforación esofágica</td><td>Acalasia I–II; el paciente debe ser candidato a cirugía si perfora</td></tr>
<tr><td>Miotomía de Heller + funduplicatura parcial</td><td>Corta el EEI por laparoscopia; la funduplicatura limita el reflujo</td><td>Reflujo, perforación</td><td>Acalasia I–II</td></tr>
<tr><td>POEM</td><td>Miotomía endoscópica por túnel submucoso; puede ser larga</td><td>Reflujo frecuente</td><td>De elección en acalasia III</td></tr>
<tr><td>Toxina botulínica</td><td>Bloquea la liberación de acetilcolina en el EEI</td><td>Efecto de meses; fibrosis que dificulta una cirugía posterior</td><td>Ancianos o alto riesgo quirúrgico</td></tr>
<tr><td>Nifedipino o nitratos</td><td>Relajan el músculo liso del EEI</td><td>Hipotensión, cefalea, edema</td><td>Poca eficacia; solo si no hay otra opción</td></tr>
<tr><td>IBP</td><td>Inhibe la bomba H⁺/K⁺</td><td>Bien tolerado</td><td>EoE (primera línea) y estenosis péptica</td></tr>
<tr><td>Budesonida o fluticasona deglutidas</td><td>Esteroide tópico sobre la mucosa</td><td>Candidiasis esofágica</td><td>EoE; no comer ni beber 30 min después</td></tr>
<tr><td>Dupilumab</td><td>Anticuerpo contra el receptor de IL-4 (bloquea IL-4 e IL-13)</td><td>Conjuntivitis, reacción local</td><td>EoE que no responde</td></tr>
<tr><td>Fluconazol</td><td>Azol antifúngico</td><td>QT largo, interacciones (CYP)</td><td>Candidiasis esofágica (empírico en VIH)</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Adulto mayor después de un EVC que tose al tragar → <b>orofaríngea neurológica</b>: videofluoroscopia.</li>
<li>Anciano con halitosis, gorgoteo y regurgitación de comida de días → <b>Zenker</b>: esofagograma; miotomía del cricofaríngeo.</li>
<li>Fumador y bebedor &gt;50 años con disfagia progresiva de sólidos a líquidos y pérdida de peso → <b>cáncer</b>: endoscopia con biopsias.</li>
<li>Disfagia intermitente a la carne, sin pérdida de peso → <b>anillo de Schatzki</b>: dilatación.</li>
<li>Joven atópico con impactación de alimento → <b>esofagitis eosinofílica</b>: ≥15 eos/campo; IBP o esteroides deglutidos.</li>
<li>Sólidos y líquidos + regurgitación + pico de pájaro → <b>acalasia</b>: manometría y endoscopia antes de tratar.</li>
<li>Raynaud, esclerodactilia y pirosis intensa → <b>esclerodermia</b>: hipomotilidad con EEI hipotónico; IBP.</li>
<li>Mujer con anemia ferropénica, glositis y membrana esofágica alta → <b>Plummer-Vinson</b>: hierro y dilatación; vigilar carcinoma epidermoide.</li>
<li>VIH con CD4 bajos y odinofagia → <b>Candida</b>: fluconazol empírico; si no mejora, endoscopia (CMV, herpes).</li>
</ul>` }
      ],
      mnemo: { t: 'Sólidos = Sólido (algo físico) · Ambos = Ambos (motor)', d: 'Si solo pasan mal los sólidos, hay algo físico que estorba. Si sólidos y líquidos fallan desde el inicio, el que falla es el motor del esófago.' },
      pearl: 'Hombre de 65 años, fumador y bebedor, con disfagia progresiva de sólidos a líquidos en 3 meses y pérdida de 8 kg: cáncer de esófago hasta demostrar lo contrario.',
      trap: 'Acalasia en un adulto mayor con pérdida de peso rápida: no la trates sin endoscopia; puede ser pseudoacalasia por cáncer.',
      guide: [
        'Primer estudio: la ACG prefiere endoscopia en disfagia esofágica; algunos libros proponen esofagograma primero si se sospecha lesión proximal compleja, Zenker o acalasia.',
        'Esofagitis eosinofílica: el IBP ya se considera tratamiento (no solo prueba diagnóstica) desde el consenso AGREE 2018.'
      ],
      refs: [
        'Vaezi MF, et al. ACG Clinical Guidelines: Diagnosis and Management of Achalasia. Am J Gastroenterol 2020.',
        'Yadlapati R, et al. Esophageal motility disorders on HRM: Chicago Classification 4.0. Neurogastroenterol Motil 2021.',
        'Dellon ES, et al. ACG Clinical Guideline: Eosinophilic Esophagitis. Am J Gastroenterol 2025.',
        'Oude Nijhuis RAB, et al. European guidelines on achalasia (UEG/ESNM). United European Gastroenterol J 2020.'
      ]
    }
  },

  compares: {
    'disfagia-oro-eso': {
      topic: 'deglucion', a: 'Orofaríngea', b: 'Esofágica',
      rows: [
        ['Cuándo', 'Al iniciar el trago', 'Segundos después: “se atora”'],
        ['Síntomas', 'Tos, regurgitación nasal, voz húmeda', 'Opresión retroesternal, regurgitación'],
        ['Causas', 'EVC, Parkinson, ELA, miastenia, Zenker', 'Obstrucción mecánica o trastorno motor'],
        ['Primer estudio', 'Videofluoroscopia', 'Endoscopia']
      ]
    }
  },

  anims: {
    deglucion: {
      title: 'Del trago al estómago',
      steps: [
        { cap: '<b>Deglución normal.</b> Una onda peristáltica empuja el bolo y el esfínter esofágico inferior (EEI) se relaja a tiempo gracias a neuronas inhibitorias (óxido nítrico y VIP). En la manometría, la onda avanza y la presión del EEI cae.',
          labels: [[50, 34, 'Onda peristáltica'], [122, 34, 'EEI se relaja'], [146, 70, 'Estómago'], [28, 89, 'Manometría']] },
        { cap: '<b>Acalasia.</b> Se pierden las neuronas inhibitorias del plexo mientérico: el EEI no se relaja y el cuerpo pierde la peristalsis. La comida se queda arriba, el esófago se dilata y se afila en “pico de pájaro”.',
          labels: [[56, 27, 'Sin peristalsis'], [124, 36, 'EEI cerrado'], [56, 58, 'Comida retenida'], [60, 77, 'Plexo sin neuronas'], [28, 89, 'Manometría']] },
        { cap: '<b>Tratamiento: miotomía.</b> La dilatación neumática, la miotomía de Heller o el POEM rompen o cortan las fibras del EEI. La peristalsis no regresa, pero el esófago se vacía por gravedad. El riesgo después es el reflujo.',
          labels: [[122, 36, 'Miotomía'], [56, 27, 'Sigue sin peristalsis'], [146, 70, 'Se vacía'], [28, 89, 'Manometría']] },
        { cap: '<b>Obstrucción mecánica.</b> Un tumor, un anillo o una estenosis estrechan la luz: el bolo sólido se atora, pero los líquidos pasan. Por eso la disfagia es solo a sólidos; si es progresiva con pérdida de peso, piensa en cáncer.',
          labels: [[80, 33, 'Tumor o anillo'], [40, 113, 'Sólidos'], [118, 113, 'Líquidos']] },
        { cap: '<b>Divertículo de Zenker.</b> El cricofaríngeo no se relaja bien y la presión empuja la mucosa por el triángulo de Killian, arriba del esfínter. La bolsa guarda comida: halitosis, gorgoteo y regurgitación de comida sin digerir.',
          labels: [[30, 22, 'Faringe'], [32, 70, 'Cricofaríngeo'], [90, 46, 'Divertículo'], [126, 10, 'Halitosis'], [34, 104, 'Esófago']] }
      ]
    }
  },

  cards: [
    ['Dificultad para iniciar el trago con tos', 'Disfagia orofaríngea'],
    ['Halitosis + regurgitación de comida sin digerir', 'Divertículo de Zenker'],
    ['Disfagia solo a sólidos', 'Obstrucción mecánica'],
    ['Disfagia a sólidos y líquidos desde el inicio', 'Trastorno motor'],
    ['Disfagia progresiva + pérdida de peso en adulto mayor', 'Cáncer de esófago'],
    ['Disfagia intermitente a carne', 'Anillo de Schatzki'],
    ['Hombre joven atópico con impactación alimentaria', 'Esofagitis eosinofílica (≥15 eos/campo)'],
    ['Acalasia: estudio diagnóstico', 'Manometría de alta resolución'],
    ['Esofagograma en acalasia', 'Pico de pájaro'],
    ['Acalasia: estudio obligatorio', 'Endoscopia para descartar pseudoacalasia'],
    ['Tratamientos de acalasia', 'Dilatación neumática, miotomía de Heller o POEM'],
    ['Odinofagia por pastillas', 'Doxiciclina, AINE, bisfosfonatos, KCl'],
    ['Infección que causa acalasia secundaria', 'Enfermedad de Chagas'],
    ['Membrana esofágica + anemia ferropénica + glositis', 'Plummer-Vinson: riesgo de carcinoma epidermoide'],
    ['Esofagograma en “sacacorchos” con dolor torácico', 'Espasmo esofágico distal (≥20% contracciones prematuras, EEI relaja normal)'],
    ['Sospecha de perforación esofágica: estudio', 'TC o esofagograma con contraste hidrosoluble (no bario)'],
    ['Qué relaja el EEI al tragar', 'Neuronas inhibitorias del plexo mientérico (óxido nítrico y VIP)'],
    ['Acalasia en la radiografía de tórax', 'Sin burbuja gástrica, mediastino ensanchado, nivel hidroaéreo en el esófago']
  ],

  questions: [
    q({ id: 'deglucion-01', dif: 1,
      stem: 'Hombre de 72 años con EVC previo que tose al tragar líquidos y tiene regurgitación nasal. ¿Tipo de disfagia y estudio?',
      opts: ['Esofágica; endoscopia alta con biopsias', 'Orofaríngea; videofluoroscopia de la deglución', 'Esofágica; manometría esofágica de alta resolución', 'Orofaríngea; pH-metría de 24 horas', 'Funcional; prueba terapéutica con IBP'],
      ans: 1,
      exp: 'Tos al tragar y regurgitación nasal tras un EVC: disfagia orofaríngea neurológica. La videofluoroscopia evalúa la fase oral y faríngea y el riesgo de aspiración.',
      why: ['La tos al tragar y la regurgitación nasal tras un EVC indican disfagia orofaríngea, no esofágica.', '', 'La manometría estudia la motilidad del esófago; aquí el problema está en la fase faríngea de la deglución.', 'La pH-metría mide reflujo ácido y no evalúa la deglución ni el riesgo de aspiración.', 'Hay una causa neurológica clara y riesgo de aspiración, así que no es funcional y sí requiere estudio.'],
      ref: 'ACG · Harrison 21e' }),

    q({ id: 'deglucion-02', dif: 1,
      stem: 'Mujer de 40 años con disfagia a sólidos y líquidos desde el inicio, regurgitación de comida sin digerir y pérdida de 5 kg en un año. Esofagograma: dilatación con estrechamiento distal en “pico de pájaro”. ¿Diagnóstico?',
      opts: ['Cáncer de esófago', 'Acalasia', 'Esofagitis eosinofílica', 'Anillo de Schatzki', 'Esclerodermia'],
      ans: 1,
      exp: 'Disfagia motora (sólidos y líquidos) + regurgitación + pico de pájaro: acalasia. Se confirma con manometría y se hace endoscopia para descartar pseudoacalasia.',
      why: ['El cáncer da disfagia progresiva que inicia con sólidos; la disfagia a sólidos y líquidos desde el inicio sugiere trastorno motor.', '', 'La esofagitis eosinofílica da disfagia intermitente a sólidos e impactación, con anillos o surcos, no pico de pájaro.', 'El anillo de Schatzki da disfagia intermitente a sólidos, sobre todo carne, sin dilatación del esófago.', 'La esclerodermia da esfínter hipotónico con reflujo grave; el esófago no termina en pico de pájaro.'],
      ref: 'ACG 2020 Acalasia' }),

    q({ id: 'deglucion-03', dif: 2,
      stem: 'Hombre de 66 años, fumador, con disfagia de 3 meses primero a sólidos y ahora a líquidos, con pérdida de 9 kg. ¿Estudio inicial?',
      opts: ['Manometría de alta resolución', 'Endoscopia alta con biopsias', 'pH-metría de 24 horas', 'Prueba terapéutica con IBP', 'Videofluoroscopia de la deglución'],
      ans: 1,
      exp: 'Disfagia mecánica progresiva + pérdida de peso: sospecha de cáncer. Endoscopia con biopsias primero.',
      why: ['La manometría se hace después de descartar obstrucción mecánica con endoscopia, no como primer estudio.', '', 'La pH-metría cuantifica reflujo ácido y no evalúa una obstrucción progresiva.', 'Una prueba con IBP retrasa el diagnóstico de un probable cáncer en un fumador con pérdida de peso.', 'La videofluoroscopia es para disfagia orofaríngea; aquí la disfagia es esofágica y progresiva.'],
      ref: 'ACG' }),

    q({ id: 'deglucion-04', dif: 2,
      stem: 'Hombre de 24 años con asma y rinitis alérgica llega a urgencias con un trozo de carne atorado; ya le pasó antes. ¿Qué esperas en las biopsias?',
      opts: ['Metaplasia intestinal con células caliciformes', '≥15 eosinófilos por campo de alto poder', 'Células en anillo de sello', 'Granulomas no caseificantes', '≥25 linfocitos intraepiteliales por 100 células'],
      ans: 1,
      exp: 'Esofagitis eosinofílica: hombre joven, atopia e impactación alimentaria. Se diagnostica con ≥15 eosinófilos por campo en biopsias esofágicas.',
      why: ['La metaplasia intestinal con células caliciformes define el esófago de Barrett, consecuencia de ERGE crónica.', '', 'Las células en anillo de sello son del adenocarcinoma de tipo difuso, sobre todo gástrico.', 'Los granulomas no caseificantes orientan a Crohn o sarcoidosis, no a impactación en un joven atópico.', 'La linfocitosis intraepitelial es típica de la mucosa duodenal en la celiaca, no del esófago de un paciente atópico.'],
      ref: 'ACG 2025 EoE' }),

    q({ id: 'deglucion-05', dif: 2,
      stem: 'Hombre de 75 años con halitosis, regurgitación de comida que comió días antes y gorgoteo al tragar. ¿Diagnóstico y estudio?',
      opts: ['Acalasia; manometría esofágica', 'Divertículo de Zenker; esofagograma', 'Cáncer de esófago; endoscopia', 'ERGE; prueba terapéutica con IBP', 'Divertículo epifrénico; manometría esofágica'],
      ans: 1,
      exp: 'El Zenker es una bolsa de pulsión sobre el cricofaríngeo: halitosis, regurgitación de comida de días y gorgoteo. El esofagograma con bario lo muestra; la endoscopia a ciegas tiene riesgo de perforarlo.',
      why: ['La acalasia da regurgitación y disfagia, pero la halitosis y el gorgoteo cervical apuntan a una bolsa faríngea.', '', 'El cáncer da disfagia progresiva y pérdida de peso; la halitosis, el gorgoteo y la comida de días sugieren Zenker.', 'El reflujo no explica la regurgitación de comida de días antes ni el gorgoteo al tragar.', 'El divertículo epifrénico es distal y suele asociarse a acalasia; los síntomas cervicales sugieren Zenker.'],
      ref: 'Harrison 21e' }),

    q({ id: 'deglucion-06', dif: 2,
      stem: 'Hombre de 50 años con disfagia intermitente a carne desde hace 2 años, sin pérdida de peso. Endoscopia: anillo delgado en la unión esofagogástrica. ¿Diagnóstico y tratamiento?',
      opts: ['Acalasia; miotomía de Heller laparoscópica', 'Anillo de Schatzki; dilatación endoscópica', 'Cáncer de la unión esofagogástrica; esofagectomía', 'Divertículo de Zenker; miotomía', 'Espasmo esofágico distal; nitratos'],
      ans: 1,
      exp: 'El anillo de Schatzki causa disfagia intermitente a sólidos (sobre todo carne). Se trata con dilatación y IBP.',
      why: ['No hay trastorno motor: la disfagia es intermitente y solo a sólidos, y la endoscopia muestra un anillo.', '', 'Un anillo delgado con 2 años de disfagia intermitente y sin pérdida de peso es benigno, no un tumor.', 'El Zenker es una bolsa faríngea proximal con halitosis y regurgitación, no un anillo en la unión esofagogástrica.', 'El espasmo da dolor torácico y disfagia a sólidos y líquidos con manometría alterada, no un anillo.'],
      ref: 'Harrison 21e' }),

    q({ id: 'deglucion-07', dif: 3,
      stem: 'Hombre de 70 años con “acalasia” en la manometría pero con disfagia de 2 meses y pérdida de 12 kg. ¿Qué haces antes de tratar?',
      opts: ['POEM en las próximas semanas', 'Endoscopia con ultrasonido o TC', 'Toxina botulínica en el EEI', 'Dilatación neumática de 30 mm', 'Miotomía de Heller con funduplicatura'],
      ans: 1,
      exp: 'Edad avanzada, evolución corta y pérdida de peso marcada sugieren pseudoacalasia por cáncer de la unión esofagogástrica que infiltra el plexo. Antes de cualquier tratamiento se hace endoscopia y, si hay duda, ultrasonido endoscópico o TC para descartarlo.',
      why: ['El POEM trata la acalasia primaria; antes hay que descartar un tumor que la imite.', '', 'La toxina botulínica no trata un cáncer y retrasaría su diagnóstico en un paciente con datos de alarma.', 'Dilatar un posible tumor de la unión esofagogástrica tiene alto riesgo de perforación y retrasa el diagnóstico.', 'La miotomía de Heller trata la acalasia primaria; operar sin descartar cáncer sería un error grave.'],
      ref: 'ACG 2020 Acalasia' }),

    q({ id: 'deglucion-08', dif: 2,
      stem: 'Paciente con VIH y CD4 de 80 refiere dolor intenso al tragar. ¿Causa más probable?',
      opts: ['Esofagitis por reflujo', 'Esofagitis por Candida', 'Esofagitis eosinofílica', 'Divertículo de Zenker', 'Esófago de Barrett'],
      ans: 1,
      exp: 'Odinofagia en inmunosupresión: Candida (la más común; tratamiento empírico con fluconazol), luego CMV (úlceras grandes) y herpes (úlceras pequeñas).',
      why: ['El reflujo causa pirosis y rara vez odinofagia intensa; con CD4 de 80 la causa más probable es infecciosa.', '', 'La esofagitis eosinofílica da disfagia e impactación en jóvenes atópicos, no odinofagia en inmunosupresión.', 'El Zenker causa halitosis, regurgitación y gorgoteo, no dolor al tragar.', 'El Barrett es una metaplasia por reflujo crónico, casi siempre asintomática, que no causa odinofagia.'],
      ref: 'Guías de infecciones oportunistas en VIH' }),

    q({ id: 'deglucion-09', dif: 2,
      stem: 'Mujer con acalasia tipo III (espástica) confirmada por manometría. ¿Tratamiento de elección?',
      opts: ['Dilatación neumática progresiva', 'POEM (miotomía endoscópica peroral)', 'Miotomía de Heller laparoscópica con Dor', 'Toxina botulínica en el EEI', 'Nifedipino sublingual antes de cada comida'],
      ans: 1,
      exp: 'En el tipo III, la miotomía debe ser larga (incluye el segmento espástico): el POEM la permite y tiene mejores resultados que la dilatación o Heller.',
      why: ['La dilatación neumática es menos eficaz en el tipo III porque no alcanza el segmento espástico del cuerpo.', '', 'La miotomía de Heller es más corta y no cubre todo el segmento espástico; en el tipo III el POEM da mejores resultados.', 'La toxina botulínica tiene efecto transitorio y se reserva para quien no es candidato a tratamientos definitivos.', 'Los bloqueadores de calcio tienen eficacia pobre y pasajera; solo se usan si no hay otra opción.'],
      ref: 'ACG 2020 Acalasia' }),

    q({ id: 'deglucion-10', dif: 1,
      stem: 'Mujer de 52 años con fenómeno de Raynaud, esclerodactilia y pirosis intensa. Disfagia a sólidos y líquidos. ¿Hallazgo manométrico esperado?',
      opts: ['Contracciones prematuras con EEI normal', 'Peristalsis ausente con EEI hipotónico', 'Contracciones de vigor excesivo con EEI normal', 'Peristalsis normal con EEI normal', 'Presurización panesofágica con EEI que no relaja'],
      ans: 1,
      exp: 'En la esclerodermia, la fibrosis del músculo liso causa hipomotilidad del cuerpo esofágico (peristalsis débil o ausente) y un esfínter inferior hipotónico e incompetente: reflujo grave y estenosis.',
      why: ['Las contracciones prematuras con relajación normal del EEI definen el espasmo esofágico distal, no la esclerodermia.', '', 'Las contracciones de vigor excesivo definen el esófago hipercontráctil, no la fibrosis del músculo liso.', 'En la esclerodermia con disfagia y pirosis intensa la manometría muestra peristalsis débil o ausente.', 'La presurización panesofágica con un EEI que no se relaja define la acalasia tipo II.'],
      ref: 'Chicago 4.0' }),

    q({ id: 'deglucion-11', dif: 2,
      stem: 'Mujer de 46 años con acalasia tipo II. Seis horas después de una dilatación neumática presenta dolor torácico intenso, fiebre de 38.6 °C, taquicardia y crepitación en el cuello. ¿Siguiente paso?',
      opts: ['Esofagograma con sulfato de bario', 'TC de tórax con contraste hidrosoluble oral', 'Repetir la dilatación neumática', 'ECG y troponinas seriadas; alta si son normales', 'IBP IV, analgesia y vigilancia 24 h'],
      ans: 1,
      exp: 'La complicación más temida de la dilatación neumática es la perforación esofágica: dolor, fiebre y enfisema subcutáneo. Se confirma con TC o esofagograma con contraste hidrosoluble. Manejo: ayuno, antibióticos de amplio espectro, IBP y valoración quirúrgica o endoscópica urgente.',
      why: ['El bario que se fuga al mediastino causa mediastinitis química; primero se usa contraste hidrosoluble.', '', 'Repetir la dilatación empeoraría una perforación esofágica, que es lo que sugieren el dolor, la fiebre y la crepitación.', 'El antecedente de dilatación y el enfisema cervical apuntan a perforación; un ECG normal no la descarta.', 'Tratar solo los síntomas retrasa el diagnóstico de una urgencia con alta mortalidad.'],
      ref: 'ACG 2020 Acalasia' }),

    q({ id: 'deglucion-12', dif: 2,
      stem: 'Mujer de 50 años con episodios de dolor retroesternal opresivo y disfagia intermitente a sólidos y líquidos. Coronariografía normal. Esofagograma en “sacacorchos”. Manometría: relajación normal del EEI y ≥20% de contracciones prematuras. ¿Diagnóstico?',
      opts: ['Acalasia tipo III (espástica)', 'Espasmo esofágico distal', 'Esófago hipercontráctil (en martillo neumático)', 'Esclerodermia esofágica', 'Anillo de Schatzki'],
      ans: 1,
      exp: 'Espasmo esofágico distal (Chicago 4.0): relajación normal del EEI con ≥20% de contracciones prematuras (latencia distal corta). Da dolor torácico que imita angina y disfagia intermitente. Tratamiento: IBP si hay reflujo, relajantes del músculo liso (nitratos, bloqueadores de calcio), tricíclico en dosis baja o POEM en casos graves.',
      why: ['En la acalasia tipo III el EEI no se relaja (IRP alta); aquí la relajación es normal.', '', 'El esófago hipercontráctil tiene contracciones de vigor excesivo, pero no contracciones prematuras.', 'La esclerodermia da hipomotilidad con EEI hipotónico, no contracciones prematuras con esofagograma en sacacorchos.', 'El anillo de Schatzki es mecánico y da disfagia intermitente solo a sólidos, sin dolor torácico.'],
      ref: 'Chicago 4.0' }),

    q({ id: 'deglucion-13', dif: 1,
      stem: 'Mujer de 19 años que toma doxiciclina para acné. La toma por la noche con poca agua y se acuesta. Desde ayer tiene dolor intenso al tragar. Endoscopia: úlcera única bien delimitada en el tercio medio del esófago. ¿Diagnóstico?',
      opts: ['Esofagitis por Candida', 'Esofagitis por pastillas', 'Esofagitis eosinofílica', 'Esofagitis erosiva por reflujo', 'Esofagitis por citomegalovirus'],
      ans: 1,
      exp: 'Esofagitis por pastillas: la tableta se detiene en el tercio medio (donde el arco aórtico comprime el esófago) y causa una úlcera local. Clásicas: doxiciclina y tetraciclinas, AINE, bisfosfonatos, cloruro de potasio y hierro. Se suspende o cambia el fármaco y se toma con abundante agua, de pie, sin acostarse en 30 minutos.',
      why: ['La candidiasis esofágica da placas blancas y ocurre sobre todo en inmunosupresión, no una úlcera única.', '', 'La esofagitis eosinofílica da disfagia e impactación crónica, no una úlcera aguda tras tomar una pastilla.', 'La esofagitis por reflujo es distal, no una úlcera aislada en el tercio medio.', 'El citomegalovirus causa úlceras grandes en inmunosupresión grave, que esta joven no tiene.'],
      ref: 'Harrison 21e' }),

    q({ id: 'deglucion-14', dif: 2,
      stem: 'Mujer de 88 años con insuficiencia cardiaca (FEVI 20%) y EPOC grave, con acalasia tipo II confirmada y endoscopia sin tumor. No es candidata a anestesia general ni a cirugía. ¿Tratamiento más adecuado?',
      opts: ['Miotomía de Heller laparoscópica', 'Toxina botulínica intraesfinteriana', 'Miotomía endoscópica peroral (POEM)', 'Dilatación neumática de 30 mm', 'Nifedipino 10 mg sublingual antes de comer'],
      ans: 1,
      exp: 'La toxina botulínica inyectada por endoscopia en el EEI bloquea la liberación de acetilcolina. Es segura y rápida, pero su efecto dura meses y hay que repetirla: se reserva para quien no es candidato a tratamientos definitivos. La dilatación neumática exige poder operar al paciente si se perfora.',
      why: ['La miotomía de Heller requiere anestesia general y cirugía, que esta paciente no tolera.', '', 'El POEM requiere anestesia general e intubación, por lo que no es opción en esta paciente.', 'Si la dilatación perfora, se necesita una cirugía urgente que esta paciente no podría tolerar.', 'Los bloqueadores de calcio son poco eficaces y pueden causar hipotensión, más con una FEVI de 20 %.'],
      ref: 'ACG 2020 Acalasia' }),

    q({ id: 'deglucion-15', dif: 2,
      stem: 'Mujer de 45 años con disfagia alta intermitente a sólidos, fatiga, glositis, queilitis angular y uñas en cuchara. Hb 8.9 g/dL, VCM 68 fL. El esofagograma muestra una membrana en el esófago cervical. ¿Diagnóstico y riesgo a largo plazo?',
      opts: ['Anillo de Schatzki; adenocarcinoma', 'Plummer-Vinson; carcinoma epidermoide', 'Divertículo de Zenker; neumonía por aspiración', 'Acalasia; carcinoma epidermoide', 'Esofagitis eosinofílica; estenosis'],
      ans: 1,
      exp: 'Plummer-Vinson (Paterson-Kelly): membrana esofágica proximal + anemia ferropénica + glositis o queilitis, casi siempre en mujeres. Se trata con hierro y dilatación de la membrana. Aumenta el riesgo de carcinoma epidermoide de hipofaringe y esófago, por lo que requiere vigilancia.',
      why: ['El anillo de Schatzki está en la unión esofagogástrica y no se asocia a anemia ferropénica ni a glositis.', '', 'El Zenker da halitosis, regurgitación y gorgoteo, no una membrana cervical con anemia ferropénica.', 'La acalasia da disfagia a sólidos y líquidos con pico de pájaro, no una membrana cervical con anemia.', 'La esofagitis eosinofílica no explica la anemia ferropénica, la glositis ni la membrana cervical.'],
      ref: 'Harrison 21e' }),
    { topic: 'deglucion', subj: 'gastro', id: 'deglucion-16', dif: 2, stem: 'Mujer de 38 años con disfagia a sólidos y líquidos desde hace 2 años, regurgitación nocturna de comida sin digerir y pérdida de 6 kg. Esofagograma: esófago dilatado con afilamiento distal en “pico de pájaro”. Endoscopia sin tumor ni lesiones de la mucosa. Manometría de alta resolución: presión de relajación integrada alta y ausencia de peristalsis. ¿Qué mecanismo explica su enfermedad?', opts: ['Pérdida de neuronas inhibitorias del plexo mientérico del esófago', 'Fibrosis del músculo liso que deja al esfínter inferior sin tono', 'Hipertrofia del músculo cricofaríngeo que no se relaja al tragar', 'Infiltración eosinofílica que engruesa y endurece la pared del esófago', 'Tumor de la unión esofagogástrica que infiltra el esfínter inferior'], ans: 0,
      exp: 'Disfagia a sólidos y líquidos, regurgitación, pico de pájaro, presión de relajación alta y aperistalsis son acalasia. Se pierden las neuronas inhibitorias del plexo de Auerbach, que liberan óxido nítrico y VIP: sin ellas, nadie se opone a la acetilcolina, el esfínter no se relaja y el cuerpo pierde la peristalsis. Los tratamientos no recuperan las neuronas; solo abren el esfínter.', why: ['', 'Es el mecanismo de la esclerodermia, que deja el esfínter hipotónico con reflujo grave; aquí la presión de relajación está alta.', 'La falta de relajación del cricofaríngeo produce el divertículo de Zenker y disfagia alta, no un pico de pájaro distal.', 'La esofagitis eosinofílica da disfagia intermitente a sólidos con impactación, y la endoscopia mostraría anillos y surcos.', 'Es la pseudoacalasia, que se sospecha en mayores con pérdida de peso rápida; aquí la endoscopia no mostró tumor.'], ref: 'ACG 2020 Acalasia' },
    { topic: 'deglucion', subj: 'gastro', id: 'deglucion-17', dif: 3, stem: 'Hombre de 45 años con disfagia a sólidos y líquidos de 18 meses, regurgitación nocturna y pérdida de 5 kg. Endoscopia: restos de comida en el esófago, sin tumor en la unión esofagogástrica. Manometría de alta resolución: presión de relajación integrada de 28 mmHg (normal <15), 100 % de degluciones sin peristalsis y presurización panesofágica en 70 % de ellas; ninguna contracción prematura. ¿Cómo interpretas la manometría?', opts: ['Acalasia tipo I, sin contractilidad del cuerpo', 'Acalasia tipo II, la que mejor responde', 'Acalasia tipo III, mejor tratada con POEM', 'Obstrucción del flujo de la unión esofagogástrica', 'Contractilidad ausente, como en la esclerodermia'], ans: 1,
      exp: 'Presión de relajación integrada alta (28 mmHg) con 100 % de degluciones fallidas define acalasia; la presurización panesofágica en al menos 20 % de las degluciones la clasifica como tipo II según Chicago 4.0. Es el subtipo con mejor respuesta, y en los tipos I y II la dilatación, el Heller y el POEM funcionan de forma parecida.', why: ['El tipo I tiene relajación alterada sin presurización ni contracciones; aquí hay presurización panesofágica en 70 % de las degluciones.', '', 'El tipo III exige contracciones prematuras (espásticas) en al menos 20 % de las degluciones, y aquí no hay ninguna.', 'La obstrucción del flujo de la unión esofagogástrica tiene relajación alterada pero conserva la peristalsis, que aquí falta por completo.', 'La contractilidad ausente tiene presión de relajación normal porque el esfínter sí se abre; aquí está alta, en 28 mmHg.'], ref: 'Chicago 4.0' },
    { topic: 'deglucion', subj: 'gastro', id: 'deglucion-18', dif: 2, stem: 'Hombre de 22 años con asma y dermatitis atópica, con disfagia intermitente a sólidos desde hace 3 años y dos impactaciones de carne que cedieron solas. Endoscopia: anillos concéntricos, surcos longitudinales y exudados blancos, sin estenosis; el endoscopio pasa sin resistencia. Biopsias del esófago proximal y distal: 40 eosinófilos por campo de alto poder. ¿Cuál es el tratamiento inicial más adecuado?', opts: ['Dilatación endoscópica con balón cada 6 meses', 'Prednisona oral 40 mg al día por 4 semanas', 'Funduplicatura de Nissen por laparoscopia', 'Montelukast 10 mg al día de forma continua', 'Omeprazol 20 mg cada 12 horas por 8 semanas'], ans: 4,
      exp: 'Joven atópico con disfagia intermitente, impactaciones, anillos y surcos, y 15 o más eosinófilos por campo es esofagitis eosinofílica. El IBP en dosis doble por 8 semanas es tratamiento de primera línea, igual que los esteroides deglutidos o la dieta de eliminación; después se repiten biopsias para confirmar remisión. La dilatación solo se agrega si hay estenosis.', why: ['La dilatación trata la estenosis fija, que aquí no existe, y no controla la inflamación eosinofílica que causa la enfermedad.', 'Los esteroides sistémicos no se usan por sus efectos adversos; se prefieren esteroides deglutidos de acción tópica sobre la mucosa.', 'La funduplicatura trata el reflujo refractario y no controla la inflamación eosinofílica; no tiene papel en esta enfermedad.', 'El montelukast no ha demostrado inducir remisión histológica en la esofagitis eosinofílica y las guías no lo recomiendan.', ''], ref: 'ACG 2025 EoE' },
    { topic: 'deglucion', subj: 'gastro', id: 'deglucion-19', dif: 2, stem: 'Mujer de 41 años con acalasia tipo III a la que se le realizó POEM hace 10 meses. Ya traga sólidos y líquidos sin dificultad y recuperó 4 kg. Desde hace 3 meses refiere pirosis diaria y regurgitación ácida que empeoran al acostarse, síntomas que antes no tenía. Niega disfagia, odinofagia y pérdida de peso. Signos vitales normales. ¿Qué complicación explica mejor sus síntomas actuales?', opts: ['Recurrencia de la acalasia por miotomía incompleta', 'Reflujo gastroesofágico por esfínter incompetente', 'Perforación esofágica tardía del túnel submucoso', 'Pseudoacalasia por un tumor no visto antes del POEM', 'Estenosis cicatricial en el sitio de la miotomía'], ans: 1,
      exp: 'El POEM corta el esfínter esofágico inferior sin agregar funduplicatura, así que el esfínter ya no cierra y el reflujo es su efecto adverso más frecuente: hasta cerca de la mitad de los pacientes tiene exposición ácida anormal. Con buena deglución y pirosis nueva, se trata con IBP y se busca esofagitis con endoscopia.', why: ['La recurrencia daría de nuevo disfagia a sólidos y líquidos con regurgitación de comida, y ella traga sin dificultad.', '', 'La perforación aparece en las primeras horas con dolor torácico, fiebre y enfisema, no meses después con pirosis.', 'La pseudoacalasia daría disfagia progresiva y pérdida de peso; ella recuperó peso y traga sin dificultad.', 'Una estenosis cicatricial daría disfagia a sólidos, que ella no tiene; la pirosis y la regurgitación ácida apuntan a reflujo.'], ref: 'ACG 2020 Acalasia' },
    { topic: 'deglucion', subj: 'gastro', id: 'deglucion-20', dif: 3, stem: 'Hombre de 52 años originario de una zona rural de Oaxaca, donde vivió en una casa de adobe con techo de palma. Tiene disfagia a sólidos y líquidos de 3 años con regurgitación, estreñimiento crónico de hasta 10 días y palpitaciones. ECG: bloqueo de rama derecha y hemibloqueo anterior izquierdo. Esofagograma: esófago dilatado con afilamiento distal en “pico de pájaro”. Endoscopia sin tumor. ¿Cuál es el diagnóstico más probable?', opts: ['Acalasia idiopática con estreñimiento funcional', 'Esclerosis sistémica con afección esofágica', 'Pseudoacalasia por adenocarcinoma de la unión', 'Enfermedad de Chagas crónica con megaesófago', 'Esofagitis eosinofílica con estenosis distal'], ans: 3,
      exp: 'Megaesófago tipo acalasia, estreñimiento por megacolon y bloqueo de rama derecha con hemibloqueo anterior izquierdo en alguien que vivió en una vivienda rural de adobe son enfermedad de Chagas crónica. Trypanosoma cruzi destruye las neuronas del plexo mientérico del esófago y del colon y daña el sistema de conducción. Se confirma con dos pruebas serológicas distintas para T. cruzi.', why: ['La acalasia idiopática no explica los bloqueos de conducción; la tríada esófago, colon y corazón en zona endémica sugiere otra causa.', 'La esclerosis sistémica da esfínter hipotónico con reflujo grave, Raynaud y esclerodactilia, no un pico de pájaro.', 'La pseudoacalasia se sospecha con evolución corta y pérdida de peso rápida; aquí lleva 3 años y la endoscopia no mostró tumor.', '', 'La esofagitis eosinofílica da disfagia intermitente a sólidos en jóvenes atópicos, sin pico de pájaro ni bloqueos cardiacos.'], ref: 'Harrison 21e · ACG 2020 Acalasia' },
    { topic: 'deglucion', subj: 'gastro', id: 'deglucion-21', dif: 2, stem: 'Hombre de 36 años con VIH sin tratamiento antirretroviral y CD4 de 40 células/µL. Tiene odinofagia intensa de 2 semanas; recibió fluconazol 400 mg el primer día y luego 200 mg al día, durante 7 días, sin ninguna mejoría. Temperatura 37.8 °C. No hay placas en la orofaringe. Puede tragar líquidos con dolor y no tiene datos de sangrado. ¿Cuál es el siguiente paso?', opts: ['Aumentar fluconazol a 800 mg al día por 14 días más', 'Esofagograma con bario de doble contraste', 'Iniciar ganciclovir IV de forma empírica sin biopsiar', 'Manometría esofágica de alta resolución', 'Endoscopia con biopsias para CMV, herpes y hongos'], ans: 4,
      exp: 'En VIH con CD4 bajos, la odinofagia se trata primero de forma empírica con fluconazol porque Candida es la causa más común. Si no mejora en pocos días, se hace endoscopia con biopsias: CMV da úlceras grandes y profundas, herpes úlceras pequeñas en sacabocado, y cada uno tiene tratamiento distinto (ganciclovir o aciclovir).', why: ['Sin ninguna respuesta tras una semana es poco probable una Candida sensible; subir la dosis retrasa el diagnóstico de CMV o herpes.', 'El esofagograma no permite tomar biopsias ni distinguir CMV de herpes, que requieren tratamientos diferentes.', 'El ganciclovir tiene toxicidad medular importante; antes hay que confirmar CMV con biopsia, porque el herpes se trata con aciclovir.', 'La manometría estudia trastornos motores que causan disfagia, no la odinofagia infecciosa de un paciente inmunosuprimido.', ''], ref: 'Guías de infecciones oportunistas en VIH' },
    { topic: 'deglucion', subj: 'gastro', id: 'deglucion-22', dif: 2, stem: 'Mujer de 34 años con 2 meses de dificultad para iniciar el trago, regurgitación nasal de líquidos y voz nasal, que empeoran al final de las comidas y por la tarde. Refiere visión doble al leer de noche. Exploración: ptosis palpebral derecha que aumenta tras mirar hacia arriba durante 1 minuto; fuerza, reflejos y sensibilidad normales, sin fasciculaciones ni atrofia de la lengua. ¿Cuál es el diagnóstico más probable?', opts: ['Esclerosis lateral amiotrófica de inicio bulbar', 'Divertículo de Zenker', 'Miastenia gravis con afección bulbar', 'Acalasia idiopática tipo I', 'Evento vascular cerebral del tallo'], ans: 2,
      exp: 'Disfagia orofaríngea con regurgitación nasal y voz nasal que empeoran con el uso repetido, más ptosis fatigable y diplopía vespertina, es miastenia gravis. Afecta la placa neuromuscular del músculo estriado, por eso da disfagia alta: faringe y tercio superior del esófago. Se confirma con anticuerpos contra el receptor de acetilcolina.', why: ['La ELA bulbar da fasciculaciones y atrofia de la lengua sin fluctuación, y no produce ptosis ni diplopía.', 'El Zenker da halitosis, gorgoteo y regurgitación de comida de días en adultos mayores, sin ptosis ni diplopía.', '', 'La acalasia es disfagia esofágica, detrás del esternón y segundos después de tragar, sin regurgitación nasal ni ptosis.', 'Un evento vascular de tallo inicia de forma súbita con déficit fijo, no con síntomas que fluctúan y empeoran con la fatiga.'], ref: 'Harrison 21e' }
  ]
};
