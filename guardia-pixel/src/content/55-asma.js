// Tema 56 · Asma (Neumología, semana 7)
const T = { topic: 'asma', subj: 'neumo' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Neumo', vs: 'tu guía', name: 'Guía Neumo · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1by5z7_drpzSNZPiEH1e9SHIx5ui6osaTPySJ1mnDAWg/edit' };

export default {
  lessons: {
    asma: {
      hook: 'El asma es obstrucción reversible: la espirometría con broncodilatador lo demuestra. Hoy nadie con asma debe usar solo salbutamol: el rescate preferido es budesonida-formoterol. Y en la crisis: O₂, SABA, esteroide sistémico y magnesio si no responde.',
      nn: [], yt: 'asthma GINA steps exacerbation management',
      video: [
        { ch: 'Qué es el asma', sc: [
          { v: { k: 'title', t: 'Asma', s: 'Semana 7 · Neumología' },
            say: 'Semana siete: el asma. El examen pregunta tres cosas: cómo se diagnostica, qué escalón toca y qué hacer en la crisis. Vamos con una paciente.' },
          { v: { k: 'case', t: 'Crisis en urgencias', p: { name: 'Karla', age: 23, sex: 'M', skin: '#E2B08A', hair: '#2A1A12', gown: '#9FD8FF' }, text: 'Asmática desde niña, solo usa salbutamol. Lleva 2 días con gripa. Hoy habla en frases cortas, usa músculos accesorios y tiene sibilancias difusas.', vit: { FR: '30', FC: '122', SpO2: '89%', FEP: '40%' } },
            say: 'Conoce a Karla, de veintitrés años. Es asmática desde niña y solo usa salbutamol cuando se ahoga. Hace dos días le dio gripa y hoy llega hablando en frases cortas, con músculos accesorios, sibilancias en ambos campos, frecuencia respiratoria de treinta y saturación de ochenta y nueve por ciento. Antes de tratarla, entendamos qué le pasa a su bronquio.' },
          { v: { k: 'mech', t: 'Por qué se cierra el bronquio',
              nodes: [{ id: 'dis', ic: 'virus', l: 'Virus/alérgeno', at: [0, 0] }, { id: 'th2', ic: 'immune', l: 'Linfocitos Th2', st: 'up', at: [1, 0] }, { id: 'eos', ic: 'cell', l: 'Eosinófilo/IgE', st: 'up', at: [2, 0] },
                { id: 'esp', ic: 'muscle', l: 'Espasmo', st: 'up', at: [2, 1] }, { id: 'moc', ic: 'fluid', l: 'Edema y moco', st: 'up', at: [1, 1] }, { id: 'obs', ic: 'airway', l: 'Obstrucción', st: 'bad', at: [1, 2] }, { id: 'sib', ic: 'lung', l: 'Sibilancias', at: [0, 2] }],
              links: [['dis', 'th2'], ['th2', 'eos'], ['eos', 'esp'], ['eos', 'moc'], ['esp', 'obs'], ['moc', 'obs'], ['obs', 'sib']],
              beats: ['dis', 'th2', 'eos', ['esp', 'moc'], 'obs', 'sib'],
              block: { at: 'th2', by: 'Corticoide inhalado', ic: 'pill' } },
            say: 'Todo empieza con un desencadenante: un virus como la gripa de Karla, o un alérgeno como los ácaros. En el asmático, el sistema inmune responde de más con linfocitos de tipo dos y sus interleucinas. Esas interleucinas llenan de eosinófilos la pared del bronquio y suben la inmunoglobulina E. El músculo liso se vuelve hiperreactivo y se aprieta, y la pared se hincha y se llena de moco. El tubo se estrecha: el aire entra, pero le cuesta salir, y eso es la obstrucción. Al salir por un tubo tan estrecho, el aire silba: son las sibilancias de Karla. El corticoide inhalado apaga esa inflamación desde la raíz: por eso es la base del tratamiento. Si sigue encendida por años, la pared se engruesa y la obstrucción ya no revierte: es la remodelación.' },
          { v: { k: 'list', t: 'Desencadenantes', items: ['Virus respiratorios (el más común en crisis)', 'Alérgenos: ácaros, polen, mascotas', 'Ejercicio y aire frío', 'Humo, contaminación', 'AINE y aspirina; betabloqueadores'] },
            say: 'Lo que dispara una crisis: sobre todo los virus, como en Karla. También ácaros, polen y mascotas, el ejercicio con aire frío, el humo y la contaminación. Y dos fármacos que el examen adora.' },
          { v: { k: 'mech', t: 'Dos fármacos que cierran el bronquio',
              nodes: [{ id: 'aine', ic: 'pill', l: 'AINE/aspirina', at: [0, 0] }, { id: 'cox', ic: 'enzyme', l: 'COX frenada', st: 'down', at: [1, 0] }, { id: 'leu', ic: 'hormone', l: 'Leucotrienos', st: 'up', at: [2, 0] },
                { id: 'sam', ic: 'airway', l: 'Asma y pólipos', st: 'bad', at: [2, 1] }, { id: 'bb', ic: 'pill', l: 'Betabloqueador', at: [0, 1] }, { id: 'b2', ic: 'receptor', l: 'Beta 2 tapado', st: 'down', at: [1, 1] }, { id: 'esp', ic: 'muscle', l: 'Espasmo', st: 'bad', at: [1, 2] }],
              links: [['aine', 'cox'], ['cox', 'leu'], ['leu', 'sam'], ['bb', 'b2'], ['b2', 'esp']],
              beats: ['aine', 'cox', 'leu', 'sam', ['bb', 'b2'], 'esp'],
              block: { at: 'leu', by: 'Montelukast', ic: 'pill' } },
            say: 'El primero son la aspirina y los antiinflamatorios no esteroideos. Frenan la enzima ciclooxigenasa, que convierte el ácido araquidónico en prostaglandinas. Ese ácido se desvía por el otro camino y se fabrican leucotrienos de más. Los leucotrienos cierran el bronquio e inflaman la nariz: asma, pólipos nasales y reacción a la aspirina, la tríada de Samter. El segundo son los betabloqueadores, que tapan el receptor beta dos, el que mantiene abierto el bronquio. Sin ese receptor el músculo se aprieta y llega la crisis, incluso con gotas de timolol para el glaucoma. En la tríada de Samter, además de evitarlos, sirve el montelukast, que bloquea el receptor de los leucotrienos.' }
        ] },
        { ch: 'Cómo se diagnostica', sc: [
          { v: { k: 'list', t: 'Sospecha clínica', items: ['Tos, sibilancias, disnea, opresión', 'Variables: van y vienen', 'Peor de noche o en la madrugada', 'Con desencadenantes claros', 'Atopia: rinitis, dermatitis'] },
            say: 'Sospechas asma cuando los síntomas son variables: tos, sibilancias, falta de aire y opresión que van y vienen, empeoran en la noche o en la madrugada y aparecen con desencadenantes. Si además hay rinitis o dermatitis atópica, la sospecha sube.' },
          { v: { k: 'mech', t: 'Por qué la espirometría lo confirma',
              nodes: [{ id: 'esp', ic: 'muscle', l: 'Espasmo', st: 'up' }, { id: 'tub', ic: 'airway', l: 'Tubo angosto', st: 'bad' }, { id: 'fev', ic: 'gauge', l: 'FEV1 bajo', st: 'down' }, { id: 'coc', ic: 'gauge', l: 'FEV1/FVC <0.7', st: 'bad' }],
              links: [['esp', 'tub'], ['tub', 'fev'], ['fev', 'coc']],
              beats: ['esp', 'tub', 'fev', 'coc'],
              block: { at: 'esp', by: 'Salbutamol', ic: 'pill' }, at: [0, 2, 3, 4, 5] },
            say: 'Se confirma con espirometría antes y después de salbutamol. En el asma, el músculo liso del bronquio está apretado y la pared, inflamada. El tubo queda angosto, como soplar con fuerza por un popote. En el primer segundo del soplido sale menos aire: baja el volumen espirado en el primer segundo. La capacidad vital forzada baja mucho menos, así que el cociente cae por debajo de cero punto siete: obstrucción. Ahora das salbutamol: el músculo se relaja, el tubo se abre y ese volumen sube, porque la obstrucción es reversible.' },
          { v: { k: 'range', t: 'Reversibilidad: cuánto sube el FEV1', unit: '% de cambio', min: 0, max: 40,
              bands: [[12, 'No significativo', 'info'], [40, 'Reversible: asma', 'ok']],
              stops: [6, 14, 18] },
            say: 'Si con el salbutamol el volumen del primer segundo sube menos de doce por ciento, el cambio no cuenta. Si sube doce por ciento o más, y al menos doscientos mililitros, la obstrucción es reversible: apoya el asma. Así se confirmó el asma de Karla de niña: su volumen subió dieciocho por ciento.' },
          { v: { k: 'vs', a: 'Asma', b: 'EPOC', rows: [['Edad', 'Joven, desde la infancia', 'Mayor de 40, fumador'], ['Síntomas', 'Variables, nocturnos', 'Progresivos, diarios'], ['Reversibilidad', 'Sí, puede normalizar', 'Persistente tras broncodilatador'], ['Inflamación', 'Eosinófilos', 'Neutrófilos'], ['Base del tratamiento', 'Corticoide inhalado', 'Broncodilatador de acción larga']] },
            say: 'Compáralo con la EPOC. El asma empieza joven, con síntomas variables, obstrucción que revierte y eosinófilos: su base es el corticoide inhalado. La EPOC aparece después de los cuarenta en fumadores, con obstrucción que persiste y neutrófilos: su base son los broncodilatadores de acción larga.' },
          { v: { k: 'quiz', q: 'Tos nocturna y sibilancias. Espirometría normal. ¿Siguiente paso?', opts: ['Descartar asma', 'Reto con metacolina', 'Tomografía de tórax'], a: 1 },
            say: 'Pausa. Paciente con tos nocturna y sibilancias, pero la espirometría salió normal. ¿Qué sigue?',
            exp: 'Reto con metacolina. Una espirometría normal no descarta el asma porque entre crisis el bronquio puede estar abierto. La metacolina provoca al músculo: si el volumen del primer segundo cae veinte por ciento o más, hay hiperreactividad. Un reto negativo, en cambio, casi descarta el asma. También sirve medir la variabilidad del flujo pico.' }
        ] },
        { ch: 'Tratamiento crónico por escalones', sc: [
          { v: { k: 'predict', q: 'Karla solo usa salbutamol y se alivia en minutos. ¿Qué pasa con la inflamación?', opts: ['Se apaga también', 'Sigue encendida', 'Desaparece sola'], a: 1,
              then: { k: 'mech', t: 'Salbutamol contra corticoide inhalado',
                nodes: [{ id: 'inf', ic: 'immune', l: 'Inflamación', st: 'up', at: [1, 0] }, { id: 'esp', ic: 'muscle', l: 'Espasmo', st: 'up', at: [0, 1] }, { id: 'moc', ic: 'fluid', l: 'Edema y moco', st: 'up', at: [2, 1] },
                  { id: 'obs', ic: 'airway', l: 'Obstrucción', st: 'bad', at: [1, 2] }, { id: 'sal', ic: 'pill', l: 'Salbutamol', at: [0, 0] }],
                links: [['inf', 'esp'], ['inf', 'moc'], ['esp', 'obs'], ['moc', 'obs'], ['sal', 'esp', 'brake']],
                beats: ['inf', ['esp', 'moc'], 'obs', 'sal'],
                block: { at: 'inf', by: 'Corticoide inhalado', ic: 'pill' } } },
            say: 'Predice. Karla solo usa salbutamol y siente alivio en minutos. ¿Qué le pasa a la inflamación de su bronquio?',
            exp: 'Sigue encendida: la inflamación es la raíz, y el salbutamol no la toca. Esa inflamación aprieta el músculo y, al mismo tiempo, hincha la pared y la llena de moco. Las dos cosas juntas estrechan el bronquio y causan la obstrucción. El salbutamol solo frena el espasmo: alivia rápido, pero el edema y el moco siguen ahí y preparan la siguiente crisis. El corticoide inhalado apaga la raíz, y con ella se van el espasmo, el edema y el moco.' },
          { v: { k: 'big', h: 'Regla de oro de GINA', t: 'Nunca SABA solo', s: 'Todo asmático lleva corticoide inhalado. El salbutamol solo aumenta crisis graves y muertes.' },
            say: 'Por eso la regla más importante de la guía GINA es que ningún asmático debe usar salbutamol solo: se asocia a más crisis graves y más muertes. Todo asmático lleva corticoide inhalado, aunque sea a demanda.' },
          { v: { k: 'flow', t: 'Vía 1 de GINA', steps: ['Pasos 1 y 2: budesonida-formoterol a demanda', 'Paso 3: MART dosis baja', 'Paso 4: MART dosis media', 'Paso 5: + tiotropio, fenotipo y biológico'] },
            say: 'La vía preferida usa budesonida con formoterol. El formoterol abre el bronquio en minutos, igual que el salbutamol, pero dura horas: por eso sirve de rescate, y cada disparo lleva corticoide. En los pasos uno y dos se usa solo a demanda. En el paso tres, la misma combinación como mantenimiento y rescate, llamada MART, a dosis baja. En el cuatro, MART a dosis media. En el cinco se agrega tiotropio, se estudia el fenotipo y se considera un biológico.' },
          { v: { k: 'list', t: 'Biológicos en asma grave', items: ['Anti-IgE: omalizumab (alérgico)', 'Anti-IL-5: mepolizumab, benralizumab', 'Anti-IL-4R: dupilumab', 'Anti-TSLP: tezepelumab', 'Requisito: técnica y apego revisados'] },
            say: 'Los biológicos son para el asma grave sin control en el paso cinco, y cada uno corta un eslabón de la cadena tipo dos. Omalizumab, contra la inmunoglobulina E, en el asma alérgica. Mepolizumab y benralizumab, contra la interleucina cinco o su receptor, que recluta eosinófilos. Dupilumab bloquea el receptor de interleucina cuatro, y tezepelumab actúa más arriba, contra la alarma del epitelio.' },
          { v: { k: 'list', t: 'Antes de subir un escalón', items: ['Técnica de inhalación', 'Apego real', 'Desencadenantes en casa o trabajo', 'Rinitis, ERGE, obesidad', 'Bajar escalón tras 3 meses controlado'] },
            say: 'Antes de subir un escalón, revisa la técnica del inhalador, que lo use de verdad, los desencadenantes en casa o en el trabajo, y la rinitis, el reflujo y la obesidad. Y tras tres meses controlado, intenta bajar.' }
        ] },
        { ch: 'La crisis asmática', sc: [
          { v: { k: 'list', t: 'Crisis grave', items: ['Habla en palabras o frases cortas', 'FR mayor de 30, FC mayor de 120', 'SpO2 menor de 90%', 'FEP 50% o menos', 'Músculos accesorios'] },
            say: 'Volvamos con Karla. Habla en frases cortas, respira treinta veces por minuto, su frecuencia cardiaca pasa de ciento veinte, satura menos de noventa y su flujo pico es de cuarenta por ciento. Es una crisis grave.' },
          { v: { k: 'organ', t: 'La crisis de Karla en sus pulmones', stage: 1, ids: ['FMA7394', 'FMA26661', 'FMA26662', 'FMA7362'],
              ls: ['Tráquea: abierta', 'Bronquios der.: cerrados', 'Bronquios izq.: cerrados', 'Base der.: aire atrapado'] },
            say: 'Mira los pulmones de Karla en plena crisis. La tráquea está abierta: en el asma no se cierra la vía grande, sino los bronquios medianos y pequeños. Los bronquios derechos están cerrados por espasmo, edema y tapones de moco. Los izquierdos también: la obstrucción es difusa, por eso hay sibilancias en ambos campos. Mira una base: el aire entra con esfuerzo pero no alcanza a salir, queda atrapado y todo el pulmón se infla de más.' },
          { v: { k: 'predict', q: 'Karla respira 30 veces por minuto. ¿Cómo esperas su CO2 al llegar?', opts: ['Bajo', 'Normal', 'Alto'], a: 0,
              then: { k: 'range', t: 'PaCO2 en la crisis asmática', unit: 'mmHg', min: 20, max: 70,
                bands: [[34, 'Bajo: esperado', 'ok'], [45, 'Normal: alarma', 'warn'], [70, 'Alto: agotamiento', 'bad']],
                stops: [30, 40, 50], at: [0, 2, 3] } },
            say: 'Predice. Karla respira treinta veces por minuto. ¿Cómo esperas su dióxido de carbono al llegar a urgencias?',
            exp: 'Bajo, y eso es lo esperado en una crisis. Al respirar tan rápido, Karla saca más dióxido de carbono del que produce: llegó con treinta. Si con las horas sube a un valor normal, como cuarenta, no es mejoría: sus músculos se están cansando. Y si pasa de cuarenta y cinco, ya hay agotamiento y la falla respiratoria está encima.' },
          { v: { k: 'mech', t: 'Amenaza vital: el músculo se agota',
              nodes: [{ id: 'atr', ic: 'lung', l: 'Aire atrapado', st: 'up', at: [0, 0] }, { id: 'mus', ic: 'muscle', l: 'Se agota', st: 'bad', at: [1, 0] }, { id: 'ven', ic: 'airway', l: 'Poco aire', st: 'down', at: [1, 1] },
                { id: 'sil', ic: 'lung', l: 'Tórax silente', st: 'bad', at: [0, 1] }, { id: 'co2', ic: 'co2', l: 'CO2 sube', st: 'up', at: [2, 1] }, { id: 'som', ic: 'brain', l: 'Somnolencia', st: 'bad', at: [2, 2] }, { id: 'bra', ic: 'heart', l: 'Bradicardia', st: 'bad', at: [1, 2] }],
              links: [['atr', 'mus'], ['mus', 'ven'], ['ven', 'sil'], ['ven', 'co2'], ['co2', 'som'], ['ven', 'bra']],
              beats: ['atr', 'mus', 'ven', 'sil', 'co2', 'som', 'bra'] },
            say: 'Todos los datos de amenaza vital salen de una cadena: empieza con el aire atrapado de Karla. Respirar así es como correr sin parar: el diafragma y los músculos accesorios se agotan. Un músculo agotado mueve cada vez menos aire. Por eso dejan de oírse las sibilancias: es el tórax silencioso, y no significa mejoría. Con tan poca ventilación, el dióxido de carbono ya no sale y sube. El dióxido de carbono alto duerme al cerebro: somnolencia y confusión. Y la falta de oxígeno termina por frenar el corazón: bradicardia e hipotensión, el aviso de un paro.' },
          { v: { k: 'flow', t: 'Tratamiento en urgencias', steps: ['O2 para SpO2 93 a 95%', 'Salbutamol c/20 min la 1a hora', 'Ipratropio si es grave', 'Esteroide sistémico temprano', 'Sin respuesta: sulfato de magnesio 2 g IV', 'Deterioro: UCI e intubación'] },
            say: 'El tratamiento: oxígeno para una saturación de noventa y tres a noventa y cinco. Salbutamol inhalado cada veinte minutos durante la primera hora, con ipratropio si la crisis es grave. Esteroide sistémico temprano, como prednisona cuarenta a cincuenta miligramos por cinco a siete días. Si no responde, sulfato de magnesio dos gramos intravenoso. Y si se deteriora, terapia intensiva e intubación.' },
          { v: { k: 'quiz', q: 'Karla, a la hora: somnolienta, tórax silencioso, PaCO2 46. ¿Qué haces?', opts: ['Otra nebulización y observar', 'Intubar y llevar a UCI', 'Alta con prednisona'], a: 1 },
            say: 'Pausa. Una hora después, Karla está somnolienta, ya casi no se escuchan sibilancias y su dióxido de carbono es de cuarenta y seis. ¿Qué haces?',
            exp: 'Intubar y llevar a terapia intensiva. Karla tiene la cadena de amenaza vital completa: somnolencia, tórax silencioso y dióxido de carbono alto. Sus músculos ya no pueden.' }
        ] },
        { ch: 'Cierre y trampas', sc: [
          { v: { k: 'list', t: 'Karla: al egreso', items: ['Inicia corticoide inhalado (nunca SABA solo)', 'Budesonida-formoterol: MART', 'Prednisona 5 a 7 días', 'Plan de acción escrito', 'Revisión en 2 a 7 días'] },
            say: 'Karla mejora en terapia intensiva. Al egreso ya no se va solo con salbutamol: inicia budesonida con formoterol diario y de rescate, termina cinco a siete días de prednisona y se lleva un plan escrito y una cita en dos a siete días.' },
          { v: { k: 'tip', kind: 'trap', t: 'Tórax silencioso NO es mejoría: ya no entra aire. Con PaCO2 normal o alta en crisis, el paciente se está agotando.' },
            say: 'La trampa típica: un tórax silencioso y un dióxido de carbono normal en plena crisis no son alivio. Son agotamiento.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Asma + pólipos nasales + reacción a aspirina = enfermedad respiratoria exacerbada por AINE (Samter): montelukast y evitar AINE.' },
            say: 'Perla: asma, pólipos nasales y reacción a la aspirina es la tríada de Samter, la enfermedad respiratoria exacerbada por antiinflamatorios. Recuerda el dibujo de los leucotrienos: montelukast y nada de antiinflamatorios.' },
          { v: { k: 'mnemo', t: 'Nunca SABA solo', d: 'Diagnóstico: reversibilidad ≥12% y 200 mL. Crónico: budesonida-formoterol. Crisis: O2, salbutamol, ipratropio, esteroide, magnesio.' },
            say: 'Llévate esto: nunca salbutamol solo. Reversibilidad de doce por ciento y doscientos mililitros. Budesonida con formoterol. Y en la crisis: oxígeno, salbutamol, ipratropio, esteroide y magnesio. Ahora practica el algoritmo en el taller.' }
        ] }
      ],
      sections: [
        { h: 'Diagnóstico', html: `
<ul>
<li>Síntomas variables (tos, sibilancias, disnea, opresión), de noche o madrugada, con desencadenantes (alérgenos, virus, ejercicio, frío, humo, AINE/aspirina, betabloqueadores, ERGE).</li>
<li><b>Espirometría</b>: obstrucción (FEV₁/FVC &lt;0.7 o &lt;LIN) con <b>reversibilidad</b>: FEV₁ ↑ ≥12 % y ≥200 mL tras salbutamol. Si es normal: <b>reto con metacolina</b> (caída de FEV₁ ≥20 %) o variabilidad del flujo espiratorio pico &gt;10 %.</li>
<li>Fenotipo T2: eosinófilos en sangre ≥150–300, FeNO alto, IgE; atopia (rinitis, dermatitis).</li>
<li>Triada de Samter (EREA): asma + pólipos nasales + sensibilidad a aspirina/AINE.</li>
<li>Diferencial: EPOC, IC, disfunción de cuerdas vocales, bronquiectasias, aspergilosis broncopulmonar alérgica (eosinofilia, IgE muy alta, bronquiectasias centrales).</li>
</ul>` },
        { h: 'Tratamiento crónico (GINA)', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Paso</th><th>Vía 1 (preferida)</th><th>Vía 2</th></tr>
<tr><td>1–2</td><td><b>Budesonida-formoterol a demanda</b> (dosis baja)</td><td>CSI dosis baja cada vez que use SABA, o diario + SABA</td></tr>
<tr><td>3</td><td>Budesonida-formoterol dosis baja de <b>mantenimiento y rescate</b> (MART)</td><td>CSI-LABA dosis baja + SABA</td></tr>
<tr><td>4</td><td>MART dosis media</td><td>CSI-LABA dosis media-alta</td></tr>
<tr><td>5</td><td>+ <b>LAMA</b> (tiotropio), referir; fenotipo → <b>biológico</b> (anti-IgE omalizumab, anti-IL-5 mepolizumab/benralizumab, anti-IL-4R dupilumab, anti-TSLP tezepelumab); azitromicina; esteroide oral como último recurso</td><td>Igual</td></tr>
</table></div>
<ul>
<li><b>No se recomienda SABA solo</b> sin corticoide inhalado (aumenta la mortalidad).</li>
<li>Control: síntomas diurnos o uso de rescate &gt;2/semana, despertares, limitación → no controlado. Antes de subir: técnica de inhalación, apego, desencadenantes, comorbilidades (rinitis, ERGE, obesidad). Bajar escalón tras 3 meses de control.</li>
<li>Efectos: candidiasis oral (enjuagar), disfonía; SABA: temblor, taquicardia, hipokalemia; LABA nunca sin CSI.</li>
</ul>` },
        { h: 'Crisis asmática', html: `
<ul>
<li>Gravedad: <b>grave</b> = habla en palabras, agitado, FR &gt;30, FC &gt;120, SatO₂ &lt;90 %, FEP ≤50 %. <b>Amenaza vital</b>: somnolencia, confusión, <b>tórax silencioso</b>, bradicardia, hipotensión, <b>PaCO₂ normal o alta</b> (agotamiento).</li>
<li>Tratamiento: <b>O₂</b> (meta SatO₂ 93–95 %), <b>salbutamol</b> inhalado (IDM con espaciador o nebulizado) cada 20 min la 1ª hora, <b>ipratropio</b> en crisis grave, <b>esteroide sistémico</b> temprano (prednisona 40–50 mg 5–7 días o metilprednisolona IV), <b>sulfato de magnesio 2 g IV</b> si es grave o no responde.</li>
<li>Sin respuesta o deterioro: UCI, VMNI con cuidado o <b>intubación</b>. Gasometría: al inicio alcalosis respiratoria; la normalización del PaCO₂ es alarma.</li>
<li>Al egreso: iniciar o escalar CSI, plan escrito, revisión en 2–7 días.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Tos nocturna y sibilancias, FEV₁ mejora 18 % con salbutamol → <b>asma</b>.</li>
<li>Espirometría normal con sospecha → <b>metacolina</b>.</li>
<li>Asma leve → <b>budesonida-formoterol a demanda</b> (no SABA solo).</li>
<li>Crisis con PaCO₂ de 45 y somnolencia → <b>intubar</b>.</li>
<li>Crisis que no responde a salbutamol y esteroide → <b>sulfato de magnesio</b>.</li>
<li>Asma + pólipos + reacción a aspirina → <b>Samter</b> (montelukast, evitar AINE).</li>
</ul>` }
      ],
      mnemo: { t: 'Nunca SABA solo', d: 'Todo asmático lleva corticoide inhalado; el rescate preferido es budesonida-formoterol. En la crisis: O₂, salbutamol, ipratropio, esteroide sistémico, magnesio.' },
      pearl: 'En la crisis asmática, un PaCO₂ “normal” no es tranquilizador: el paciente debería tener hipocapnia por la taquipnea; si sube, se está agotando.',
      trap: 'Los betabloqueadores (incluso en gotas oftálmicas) y los AINE en asma sensible a aspirina pueden precipitar broncoespasmo grave.',
      guide: [
        'GINA 2024: SABA solo ya no se recomienda en ningún paso; la vía preferida usa budesonida-formoterol como rescate (y mantenimiento desde el paso 3).',
        'Tu guía describe la clasificación clásica por gravedad (intermitente/persistente) y el paso 1 con SABA; GINA ahora clasifica por control y por el tratamiento que necesita.'
      ],
      refs: [
        'Global Initiative for Asthma (GINA). Global Strategy for Asthma Management and Prevention, 2024.',
        'Reddel HK, et al. GINA 2022 executive summary. Eur Respir J 2022.',
        'Cloutier MM, et al. 2020 Focused Updates to the Asthma Management Guidelines (NAEPP). J Allergy Clin Immunol 2020.'
      ]
    }
  },

  guias: {
    asma: { src: SRC,
      puntos: [
        'Alérgica (extrínseca) la más común, atopia, buena respuesta; no alérgica (intrínseca) en &gt;40 años.',
        'Fisiopatología Th2: IL-4, IL-5, IL-13 → eosinófilos e IgE; triada de Samter (asma + pólipos + aspirina).',
        'Espirometría: FEV₁/FVC &lt;70 %, reversibilidad &gt;12 % con SABA; metacolina con caída &gt;20 %. Esputo: espirales de Curschmann, cristales de Charcot-Leyden.',
        'Escalones: ICS baja → ICS-formoterol → dosis media → + LAMA → + esteroide oral; biológicos (omalizumab, mepolizumab).',
        'Exacerbación: O₂, SABA c/20 min × 3, esteroide sistémico, magnesio en refractarios.'
      ],
      ojo: ['GINA ya no recomienda <b>SABA solo</b> en el paso 1: el rescate preferido es <b>budesonida-formoterol a demanda</b>.'],
      cards: [['Espirales de Curschmann', 'Moldes de moco en el esputo del asmático']] }
  },

  cards: [
    ['Reversibilidad en espirometría', 'FEV₁ ↑ ≥12 % y ≥200 mL tras broncodilatador'],
    ['Espirometría normal con sospecha de asma', 'Reto con metacolina (caída de FEV₁ ≥20 %)'],
    ['GINA pasos 1–2 (preferido)', 'Budesonida-formoterol a demanda'],
    ['GINA paso 3', 'Mantenimiento y rescate con budesonida-formoterol (MART)'],
    ['SABA solo', 'No se recomienda (más mortalidad)'],
    ['LABA sin corticoide inhalado', 'Contraindicado en asma'],
    ['Biológicos en asma grave', 'Omalizumab (IgE), mepolizumab (IL-5), dupilumab (IL-4R), tezepelumab (TSLP)'],
    ['Crisis: tratamiento', 'O₂, salbutamol c/20 min, ipratropio, esteroide sistémico, magnesio IV'],
    ['Signos de amenaza vital', 'Tórax silencioso, confusión, bradicardia, PaCO₂ normal o alta'],
    ['Triada de Samter', 'Asma + pólipos nasales + sensibilidad a aspirina'],
    ['Efecto adverso del corticoide inhalado', 'Candidiasis oral (enjuagar la boca)'],
    ['ABPA', 'Asma + eosinofilia + IgE muy alta + bronquiectasias centrales (Aspergillus)']
  ],

  questions: [
    q({ id: 'asma-01', dif: 1, stem: 'Mujer de 24 años con tos nocturna y sibilancias con el ejercicio. Espirometría: FEV₁/FVC 0.66, FEV₁ mejora 17 % (300 mL) tras salbutamol. ¿Diagnóstico?', opts: ['EPOC', 'Asma bronquial', 'Bronquiectasias', 'Fibrosis pulmonar', 'Disfunción de cuerdas vocales'], ans: 1,
      exp: 'Obstrucción (FEV₁/FVC <0.70) que mejora ≥12 % y ≥200 mL tras salbutamol, en una joven con tos nocturna y sibilancias con el ejercicio, es asma.', why: ['La EPOC aparece después de los 40 años con exposición a tabaco o leña; no explica estos síntomas en una joven de 24.', '', 'Dan tos con esputo abundante y obstrucción poco reversible; no explican síntomas variables con 17 % de reversibilidad.', 'Produce un patrón restrictivo con FEV₁/FVC normal o alto, no obstrucción que mejora con salbutamol.', 'Da estridor inspiratorio con aplanamiento de la curva inspiratoria, sin obstrucción que mejore con broncodilatador.'], ref: 'GINA 2024' }),
    q({ id: 'asma-02', dif: 2, stem: 'Paciente con síntomas sugestivos de asma y espirometría normal. ¿Siguiente estudio?', opts: ['TC de tórax de alta resolución', 'Prueba de reto con metacolina', 'Gasometría arterial', 'Prueba cutánea de alergenos (prick)', 'Biopsia bronquial por broncoscopia'], ans: 1,
      exp: 'La prueba de broncoprovocación demuestra hiperreactividad (caída ≥20 % del FEV₁); un resultado negativo hace muy improbable el asma.', why: ['No diagnostica asma; se reserva para sospecha de bronquiectasias, ABPA u otra enfermedad estructural.', '', 'Es normal en el asma estable y no demuestra hiperreactividad bronquial; se usa para valorar crisis graves.', 'Demuestra sensibilización alérgica, pero no confirma asma: la atopia es frecuente en personas sin asma.', 'Es invasiva y no forma parte del diagnóstico de asma; la hiperreactividad se demuestra con broncoprovocación.'], ref: 'GINA 2024' }),
    q({ id: 'asma-03', dif: 2, stem: 'Joven con asma y síntomas 1 vez por semana, sin despertares. ¿Tratamiento preferido según GINA?', opts: ['Salbutamol a demanda como único fármaco', 'Budesonida-formoterol a demanda', 'Montelukast 10 mg diario', 'Prednisona oral en ciclos cortos', 'Fluticasona-salmeterol dosis alta diaria'], ans: 1,
      exp: 'GINA pasos 1–2: corticoide inhalado-formoterol a demanda reduce crisis graves frente a SABA solo.', why: ['GINA ya no recomienda SABA sin corticoide inhalado porque aumenta las crisis graves y las muertes por asma.', '', 'Es una alternativa menos eficaz que el CSI para prevenir crisis y tiene alerta por efectos neuropsiquiátricos.', 'El esteroide sistémico se reserva para las crisis; en asma leve sus efectos adversos superan cualquier beneficio.', 'Corresponde a los escalones altos (pasos 4–5); con síntomas una vez por semana sería sobretratamiento.'], ref: 'GINA 2024' }),
    q({ id: 'asma-04', dif: 2, stem: 'Paciente con asma no controlada pese a CSI dosis baja. Antes de subir el escalón, ¿qué revisas?', opts: ['Eosinófilos en sangre, IgE total y ANCA', 'Técnica del inhalador, apego y desencadenantes', 'TC de tórax, ecocardiograma y pletismografía', 'Función tiroidea, BH y química sanguínea', 'Esputo inducido, FeNO y prueba de reto con metacolina'], ans: 1,
      exp: 'La mala técnica y el bajo apego son las causas más frecuentes de falta de control.', why: ['Se piden al estudiar asma grave o al sospechar GEPA; antes de escalar se corrigen técnica, apego y desencadenantes.', '', 'No son el primer paso: la mala técnica y el bajo apego explican la mayoría de los casos no controlados.', 'No explican el mal control del asma; primero se revisa cómo usa el inhalador y si cumple el tratamiento.', 'Son pruebas diagnósticas o de fenotipo; el diagnóstico ya está hecho y lo primero es revisar técnica y apego.'], ref: 'GINA 2024' }),
    q({ id: 'asma-05', dif: 2, stem: 'Paciente en crisis asmática que habla en palabras, FR 34, SatO₂ 88 %. ¿Tratamiento inicial?', opts: ['O₂, salbutamol + ipratropio y antibiótico IV', 'O₂, salbutamol + ipratropio y esteroide sistémico', 'Aminofilina IV, salbutamol y sedación ligera', 'Salbutamol nebulizado y alta con esteroide inhalado', 'Intubación orotraqueal inmediata y ventilación mecánica'], ans: 1,
      exp: 'Crisis grave (habla en palabras, FR >30, SatO₂ <90 %): O₂ para SatO₂ 93–95 %, salbutamol cada 20 min la primera hora con ipratropio, y esteroide sistémico temprano.', why: ['Sin datos de infección bacteriana el antibiótico no ayuda, y falta el esteroide sistémico que reduce recaídas y hospitalización.', '', 'La sedación en una crisis puede precipitar paro respiratorio y la aminofilina no es primera línea por su toxicidad.', 'Hablar en palabras, FR 34 y SatO₂ 88 % es crisis grave: requiere tratamiento intensivo y vigilancia, no alta.', 'Se reserva para somnolencia, agotamiento o hipercapnia; esta paciente aún responde y debe recibir tratamiento médico completo.'], ref: 'GINA 2024' }),
    q({ id: 'asma-06', dif: 3, stem: 'Paciente en crisis asmática de 2 horas que ahora está somnoliento con tórax silencioso. Gasometría: pH 7.30, PaCO₂ 48. ¿Conducta?', opts: ['Más salbutamol y observación estrecha', 'Intubación y ventilación mecánica', 'Ventilación no invasiva con BiPAP', 'Sulfato de magnesio y aminofilina IV', 'O₂ por puntas nasales y reevaluar'], ans: 1,
      exp: 'Hipercapnia, alteración del estado de alerta y tórax silencioso indican agotamiento: falla respiratoria inminente.', why: ['Con tórax silencioso, somnolencia e hipercapnia ya hay agotamiento; seguir solo con broncodilatador retrasa una intubación necesaria.', '', 'La somnolencia contraindica la VMNI porque no protege la vía aérea; además, en asma su evidencia es limitada.', 'Son adyuvantes para la crisis grave que no responde, pero no corrigen una falla respiratoria inminente con somnolencia.', 'El oxígeno no corrige la hipoventilación; una PaCO₂ en ascenso con somnolencia exige asegurar la vía aérea.'], ref: 'GINA 2024' }),
    q({ id: 'asma-07', dif: 2, stem: 'Paciente con crisis grave que no mejora tras 1 hora de salbutamol, ipratropio y esteroide. ¿Qué agregas?', opts: ['Sulfato de magnesio 2 g IV', 'Ceftriaxona 1 g IV cada 24 h', 'Furosemida 40 mg IV', 'Aminofilina 5 mg/kg IV en bolo', 'Adrenalina 0.5 mg IM'], ans: 0,
      exp: 'En la crisis grave que no responde a la primera hora de tratamiento, el sulfato de magnesio 2 g IV en 20 min relaja el músculo liso bronquial y reduce hospitalizaciones.', why: ['', 'Los antibióticos no se recomiendan en la crisis asmática salvo evidencia clara de infección bacteriana.', 'No es broncodilatador; se usaría en edema pulmonar cardiogénico, no en un broncoespasmo refractario.', 'La aminofilina no supera al tratamiento estándar y tiene toxicidad cardiaca y neurológica; GINA no la recomienda.', 'Se usa cuando la crisis se asocia a anafilaxia o angioedema; no es el adyuvante habitual del asma refractaria.'], ref: 'GINA 2024' }),
    q({ id: 'asma-08', dif: 2, stem: 'Paciente con asma, poliposis nasal y broncoespasmo tras tomar ibuprofeno. ¿Síndrome?', opts: ['Granulomatosis eosinofílica con poliangitis', 'Enfermedad respiratoria exacerbada por aspirina', 'Aspergilosis broncopulmonar alérgica', 'Anafilaxia mediada por IgE al ibuprofeno', 'Discinesia ciliar primaria (síndrome de Kartagener)'], ans: 1,
      exp: 'Tríada de Samter: asma, poliposis nasal e intolerancia a aspirina/AINE. La inhibición de COX-1 desvía el ácido araquidónico a leucotrienos. Evitar AINE; montelukast útil; desensibilización con aspirina.', why: ['También cursa con asma y pólipos, pero agrega eosinofilia marcada, vasculitis y neuropatía, no reacción a AINE.', '', 'Da IgE muy alta, bronquiectasias centrales y tapones de moco, no broncoespasmo desencadenado por ibuprofeno.', 'La anafilaxia da urticaria e hipotensión; la tríada asma, pólipos e intolerancia a AINE se debe a inhibición de COX-1.', 'Combina situs inversus, sinusitis y bronquiectasias por cilios inmóviles; no se relaciona con los AINE.'], ref: 'GINA 2024' }),
    q({ id: 'asma-09', dif: 2, stem: 'Paciente asmático con hipertensión al que se le inició propranolol y empeoró su asma. ¿Explicación?', opts: ['Reacción alérgica IgE mediada al fármaco', 'Bloqueo β2 que causa broncoconstricción', 'Bloqueo β1 cardiaco que reduce el gasto', 'Tos por acumulación de bradicinina', 'Liberación de leucotrienos por inhibir COX'], ans: 1,
      exp: 'Los BB no selectivos bloquean β2 bronquiales; incluso el timolol oftálmico puede desencadenar crisis.', why: ['Los betabloqueadores empeoran el asma por un efecto farmacológico predecible, no por alergia al medicamento.', '', 'El bloqueo β1 explica bradicardia y menor gasto, pero el broncoespasmo se debe al bloqueo de receptores β2 bronquiales.', 'Ese mecanismo explica la tos por IECA, no el broncoespasmo causado por el propranolol.', 'Es el mecanismo del asma exacerbada por AINE; el propranolol no inhibe la ciclooxigenasa.'], ref: 'GINA 2024' }),
    q({ id: 'asma-10', dif: 1, stem: '¿Qué efecto adverso local es frecuente con los corticoides inhalados?', opts: ['Hiperglucemia y aumento de peso', 'Candidiasis oral y disfonía', 'Taquicardia y temblor fino', 'Sequedad de boca y retención urinaria', 'Supresión suprarrenal y Cushing'], ans: 1,
      exp: 'El depósito orofaríngeo del CSI causa candidiasis oral y disfonía; se previenen usando espaciador y enjuagándose la boca después de cada inhalación.', why: ['Son efectos de los esteroides sistémicos; con dosis inhaladas habituales la absorción sistémica es baja.', '', 'Son efectos de los agonistas β2 como el salbutamol, no del corticoide inhalado.', 'Son efectos anticolinérgicos de tiotropio o ipratropio, no del corticoide inhalado.', 'Son raros y sistémicos, con dosis altas prolongadas; la pregunta pide el efecto local frecuente.'], ref: 'GINA 2024' }),
    q({ id: 'asma-11', dif: 2, stem: 'Paciente con asma grave eosinofílica (eosinófilos 600) con crisis frecuentes pese a CSI-LABA dosis alta + LAMA. ¿Qué agregas?', opts: ['Prednisona oral 10 mg al día indefinida', 'Anti-IL-5 (mepolizumab o benralizumab)', 'Azitromicina 500 mg tres veces por semana', 'Montelukast 10 mg cada noche', 'Teofilina de liberación prolongada'], ans: 1,
      exp: 'En asma grave T2 con eosinofilia, los anti-IL-5 reducen exacerbaciones y el uso de esteroide oral.', why: ['El esteroide oral de mantenimiento es el último recurso por sus efectos adversos; los biológicos reducen su necesidad.', '', 'Es un complemento posible en asma persistente, pero con eosinófilos de 600 un anti-IL-5 reduce más las crisis.', 'Es un complemento de poca eficacia en asma grave; no controla una inflamación eosinofílica intensa.', 'Es un broncodilatador débil con margen terapéutico estrecho y no reduce exacerbaciones en asma grave T2.'], ref: 'GINA 2024' }),
    q({ id: 'asma-12', dif: 2, stem: '¿Cuál es el criterio espirométrico de reversibilidad?', opts: ['FEV₁ ↑ ≥5 % y ≥50 mL', 'FEV₁ ↑ ≥12 % y ≥200 mL', 'FEV₁ ↓ ≥20 % con metacolina', 'FEV₁/FVC ↑ a más de 0.70', 'FVC ↑ ≥5 % y ≥100 mL'], ans: 1,
      exp: 'Reversibilidad (criterio que usa GINA): aumento del FEV₁ ≥12 % y ≥200 mL respecto al basal tras el broncodilatador; en cambio, una caída ≥20 % con metacolina indica hiperreactividad.', why: ['Ese cambio cae dentro de la variabilidad normal de la prueba y no demuestra reversibilidad.', '', 'Es el criterio de prueba de broncoprovocación positiva, no de respuesta al broncodilatador.', 'Normalizar el cociente no es el criterio; se mide el cambio absoluto y porcentual del FEV₁ tras broncodilatador.', 'Un aumento de la FVC de solo 5 % y 100 mL es insuficiente; el umbral de reversibilidad es ≥12 % y ≥200 mL.'], ref: 'GINA 2024' }),
    q({ id: 'asma-13', dif: 2, stem: 'Asmático con eosinofilia, IgE >1000, bronquiectasias centrales y tapones de moco café. ¿Diagnóstico?', opts: ['Asma alérgica no complicada', 'Aspergilosis broncopulmonar alérgica', 'Granulomatosis eosinofílica con poliangitis', 'Tuberculosis pulmonar posprimaria', 'Neumonía eosinofílica crónica'], ans: 1,
      exp: 'ABPA: hipersensibilidad a Aspergillus en asma o FQ; tratamiento con esteroides ± itraconazol.', why: ['Puede elevar la IgE, pero no explica las bronquiectasias centrales ni los tapones de moco café.', '', 'Tiene asma y eosinofilia, pero con vasculitis, neuropatía o ANCA, no bronquiectasias centrales con tapones de moco.', 'Da cavernas apicales con BAAR positivo, no IgE mayor de 1000 ni tapones de moco café en un asmático.', 'Da infiltrados periféricos con eosinofilia, pero no bronquiectasias centrales ni tapones mucosos.'], ref: 'GINA 2024' }),
    q({ id: 'asma-14', dif: 2, stem: 'En un adulto con asma, ¿qué esquema inhalado de mantenimiento está contraindicado porque aumenta las muertes por asma?', opts: ['CSI solo en dosis baja (budesonida diaria)', 'LABA solo (salmeterol o formoterol sin CSI)', 'CSI-formoterol como mantenimiento y rescate', 'Tiotropio añadido a CSI-LABA en asma grave', 'CSI-LABA a dosis media (fluticasona-salmeterol)'], ans: 1,
      exp: 'La monoterapia con LABA (salmeterol o formoterol sin CSI) aumenta las muertes por asma porque broncodilata sin tratar la inflamación; en asma el LABA siempre va con CSI, idealmente en el mismo inhalador.', why: ['Es un tratamiento de control válido en asma leve; el CSI es la base del tratamiento, no un riesgo.', '', 'Es el esquema MART que GINA prefiere en los pasos 3–5; ahí el formoterol siempre va unido al CSI.', 'El LAMA añadido a CSI-LABA es un complemento aceptado en asma grave no controlada y no aumenta la mortalidad.', 'Combinado con CSI el salmeterol es seguro; el riesgo de muerte aparece cuando el LABA se usa sin corticoide.'], ref: 'GINA 2024' }),
    q({ id: 'asma-15', dif: 2, stem: 'Paciente dado de alta tras una crisis asmática. ¿Qué indicas?', opts: ['Salbutamol a demanda solo y revisión en 3 meses', 'Prednisona 5–7 días + iniciar o subir CSI + plan escrito', 'Prednisona 21 días con reducción gradual + salbutamol a demanda', 'Antibiótico 7 días + salbutamol + plan escrito', 'Montelukast diario + salbutamol + cita en 6 meses'], ans: 1,
      exp: 'Tras una crisis: completar 5–7 días de esteroide sistémico, iniciar o escalar el controlador con CSI, dar un plan de acción escrito y revisar al paciente en 2–7 días.', why: ['Egresar solo con SABA tras una crisis deja la inflamación sin tratar y aumenta mucho el riesgo de recaída.', '', 'Cinco a siete días son igual de eficaces y no requieren reducción gradual; además falta iniciar el controlador con CSI.', 'Sin datos de infección bacteriana no se indica antibiótico; falta el esteroide sistémico y el controlador con CSI.', 'El montelukast es un controlador menos eficaz que el CSI y la revisión debe ser en días, no en meses.'], ref: 'GINA 2024' }),
    q({ id: 'asma-16', dif: 1, stem: '¿Qué célula domina la inflamación típica del asma alérgica?', opts: ['Neutrófilo', 'Eosinófilo', 'Linfocito B', 'Macrófago alveolar', 'Linfocito T CD8'], ans: 1,
      exp: 'Inflamación tipo 2 (Th2: IL-4, IL-5, IL-13) con eosinófilos; en EPOC predominan neutrófilos.', why: ['Predomina en la EPOC y en el asma neutrofílica grave, no en el asma alérgica típica.', '', 'Produce la IgE de la sensibilización, pero la célula efectora que domina la inflamación es el eosinófilo.', 'Abunda en la EPOC del fumador, donde libera proteasas; no define la inflamación tipo 2 del asma.', 'Es característico de la EPOC; en el asma alérgica dominan los linfocitos Th2 y los eosinófilos.'], ref: 'GINA 2024' }),
    q({ id: 'asma-17', dif: 2, stem: 'Paciente con asma bien controlada por 3 meses con CSI-LABA dosis media. ¿Qué haces?', opts: ['Suspender CSI-LABA y dejar salbutamol', 'Bajar de escalón (reducir la dosis de CSI)', 'Subir a CSI-LABA en dosis alta', 'Mantener igual de forma indefinida', 'Cambiar a montelukast como único controlador'], ans: 1,
      exp: 'Con control sostenido se reduce a la dosis mínima eficaz, sin suspender el CSI.', why: ['Suspender el CSI aumenta el riesgo de crisis; se reduce a la dosis mínima eficaz sin retirarlo.', '', 'El asma está controlada; subir de escalón se reserva para el mal control tras revisar técnica y apego.', 'Tras 3 meses de control estable GINA recomienda intentar bajar de escalón para usar la dosis mínima eficaz.', 'El montelukast solo controla peor que el CSI; al bajar de escalón se conserva el corticoide inhalado.'], ref: 'GINA 2024' }),
    q({ id: 'asma-18', dif: 2, stem: 'En una crisis asmática, ¿cuál es la meta de saturación de O₂ en adultos?', opts: ['98–100 %', '93–95 %', '88–92 %', '85–88 %', '80–85 %'], ans: 1,
      exp: 'GINA: en la crisis asmática del adulto se titula el O₂ a una SatO₂ de 93–95 % (94–98 % en niños); la hiperoxia no aporta beneficio.', why: ['La hiperoxia no da beneficio y en crisis graves puede elevar la PaCO₂; no se busca saturar al 100 %.', '', 'Es la meta en EPOC u otros pacientes con riesgo de hipercapnia, no en la crisis asmática del adulto.', 'Es hipoxemia significativa; ni siquiera en el EPOC hipercápnico se acepta una meta tan baja.', 'Es hipoxemia grave que pone en riesgo al paciente; la meta en la crisis asmática del adulto es 93–95 %.'], ref: 'GINA 2024' }),
    q({ id: 'asma-19', dif: 2, stem: 'Joven con disnea y sibilancias solo con el ejercicio. ¿Tratamiento?', opts: ['Prednisona oral diaria en temporada deportiva', 'Budesonida-formoterol antes del ejercicio', 'Salmeterol solo 30 min antes del ejercicio', 'Teofilina oral diaria de mantenimiento', 'Ipratropio inhalado al terminar el ejercicio'], ans: 1,
      exp: 'El broncoespasmo inducido por ejercicio se previene inhalando budesonida-formoterol (o SABA con CSI de base) 5–20 min antes del ejercicio; el calentamiento ayuda y, si hay asma de base, se agrega controlador.', why: ['El esteroide sistémico no se usa para prevenir broncoespasmo por ejercicio; sus efectos adversos superan el beneficio.', '', 'El LABA sin CSI está contraindicado en asma y su uso diario genera tolerancia a su efecto protector.', 'Es un broncodilatador débil y tóxico; no se usa para prevenir el broncoespasmo inducido por ejercicio.', 'El anticolinérgico es poco eficaz en el broncoespasmo por ejercicio y darlo después no lo previene.'], ref: 'GINA 2024' }),
    q({ id: 'asma-20', dif: 2, stem: '¿Qué hallazgo de laboratorio esperas al inicio de una crisis asmática moderada?', opts: ['Acidosis respiratoria (PaCO₂ alta)', 'Alcalosis respiratoria (PaCO₂ baja)', 'Acidosis metabólica láctica (HCO₃ bajo)', 'Gasometría normal (PaCO₂ 40)', 'Alcalosis metabólica (HCO₃ alto)'], ans: 1,
      exp: 'La taquipnea baja el CO₂; un PaCO₂ que se normaliza o sube indica agotamiento.', why: ['Aparece tarde, cuando el paciente se agota; en una crisis indica gravedad y falla respiratoria inminente.', '', 'Puede verse en crisis muy graves o por dosis altas de salbutamol, pero no es lo típico al inicio.', 'Una PaCO₂ normal en plena crisis no tranquiliza: con taquipnea indica fatiga y retención incipiente de CO₂.', 'No hay pérdida de ácido ni ganancia de bicarbonato; el trastorno inicial es respiratorio por la taquipnea.'], ref: 'GINA 2024' })
  ]
};
