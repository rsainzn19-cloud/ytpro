// Tema 19 · Enfermedad por reflujo gastroesofágico (Gastroenterología, semana 2)
const T = { topic: 'erge', subj: 'gastro' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    erge: {
      hook: 'Pirosis sin datos de alarma: prueba con IBP y no pidas endoscopia. Aprende cuándo sí, cómo se clasifica la esofagitis y qué hacer con un Barrett.',
      nn: [['gerd', 'Gastroesophageal Reflux Disease (GERD)'], ['esophagitis', 'Esophagitis']],
      yt: 'GERD Barrett esophagus',
      anim: 'erge',
      compare: ['erge-eeo'],
      video: [
        { ch: 'Por qué refluye', sc: [
          { v: { k: 'title', t: 'Reflujo gastroesofágico (ERGE)', s: 'Tema 19 · Gastroenterología' },
            say: 'Bienvenido a la guardia. Hoy toca la enfermedad por reflujo gastroesofágico, o ERGE. Vas a aprender cuándo basta una prueba con inhibidor de la bomba de protones, cuándo pedir endoscopia y qué hacer con un esófago de Barrett.' },
          { v: { k: 'case', t: 'Consulta externa', p: { name: 'Julián', age: 54, sex: 'H', skin: '#C9956B', hair: '#3A2A1A', gown: '#8FB8E8' }, text: 'Pirosis y regurgitación tras cenar y al acostarse, desde hace 6 meses. Obesidad y tabaquismo. Sin disfagia ni pérdida de peso.', vit: { IMC: '33', FC: '76' } },
            say: 'Conoce a Julián, de cincuenta y cuatro años, con obesidad y tabaquismo. Desde hace seis meses tiene ardor retroesternal y regurgitación después de cenar y al acostarse. No tiene disfagia ni ha bajado de peso. Veamos por qué le sube el ácido.' },
          { v: { k: 'anim', id: 'erge', step: 0 },
            say: 'Normalmente, el esfínter esofágico inferior se mantiene cerrado y solo se abre para dejar pasar el bolo. El diafragma lo abraza desde afuera y refuerza la barrera. Así, el ácido se queda en el estómago.' },
          { v: { k: 'anim', id: 'erge', step: 1 },
            say: 'En la ERGE, el esfínter se relaja sin que haya deglución. Son las relajaciones transitorias, el mecanismo más frecuente. Si además hay hernia hiatal, el esfínter sube al tórax y pierde el apoyo del diafragma. Entonces el ácido sube al esófago.' },
          { v: { k: 'mech', t: 'Qué abre la barrera de Julián',
              nodes: [{ id: 'obe', l: 'Obesidad', ic: 'fat', st: 'up', at: [0, 0] }, { id: 'her', l: 'Hernia hiatal', ic: 'stomach', at: [1, 0] },
                { id: 'cen', l: 'Cena copiosa', ic: 'stomach', at: [0, 1] }, { id: 'rtr', l: 'Relajaciones', ic: 'muscle', st: 'up', at: [1, 1] },
                { id: 'far', l: 'Tabaco/fármaco', ic: 'smoke', at: [0, 2] }, { id: 'eei', l: 'EEI abierto', ic: 'gauge', st: 'down', at: [2, 1] },
                { id: 'pir', l: 'Pirosis', ic: 'acid', st: 'bad', at: [2, 2] }],
              links: [['obe', 'her'], ['her', 'eei'], ['cen', 'rtr'], ['rtr', 'eei'], ['far', 'eei'], ['eei', 'pir']],
              beats: ['obe', 'her', ['cen', 'rtr'], 'far', ['eei', 'pir']] },
            say: 'La obesidad de Julián, igual que el embarazo, aprieta el abdomen y empuja el estómago hacia arriba. Con los años, esa presión cuela parte del estómago por el hiato: es la hernia hiatal que acabas de ver. Una cena abundante distiende el estómago, y esa distensión dispara más relajaciones transitorias del esfínter. El tabaco de Julián, y fármacos como los calcioantagonistas, los nitratos y los anticolinérgicos, aflojan todavía más el esfínter. Con la barrera abierta, y más si se acuesta, el ácido sube al esófago: pirosis y regurgitación.' }
        ] },
        { ch: 'Síntomas y datos de alarma', sc: [
          { v: { k: 'organ', t: 'Hasta dónde llega el ácido', ids: ['stomach', 'esophagus', 'trachea', 'esophagus'],
              ls: ['De aquí sale el ácido', 'Esófago: pirosis', 'Laringe y bronquios', 'Dolor que imita angina'], at: [0, 1, 2, 3, 5] },
            say: 'Ahora sigue al ácido para entender los síntomas. Sale del estómago por la unión esofagogástrica, donde falla la barrera. En el esófago distal quema: es la pirosis, y lo que sube hasta la boca es la regurgitación. Si sube hasta la garganta, irrita la laringe y da ronquera, y en la boca, erosiones dentales. Si unas gotas se aspiran, o por un reflejo del nervio vago, se cierran los bronquios: tos crónica y asma de difícil control. Y el esófago irritado puede doler como el corazón: es el dolor torácico no cardiaco.' },
          { v: { k: 'tip', kind: 'trap', t: 'Dolor torácico “por reflujo” en un hombre de 58 años con factores de riesgo: primero descarta isquemia (ECG y troponina).' },
            say: 'Ojo con esta trampa. Si un hombre de cincuenta y ocho años con factores de riesgo dice que su dolor torácico es por reflujo, primero descarta isquemia con electrocardiograma y troponina. Después piensa en el esófago.' },
          { v: { k: 'mnemo', t: 'Alarma = “DOPA-V”', d: 'Disfagia · Odinofagia · Pérdida de peso · Anemia o sangrado · Vómito persistente → endoscopia.' },
            say: 'Ahora, los datos de alarma. Recuerda DOPA-V: disfagia, odinofagia, pérdida de peso, anemia o sangrado, y vómito persistente. Cualquiera de ellos manda directo a endoscopia, no a una prueba con inhibidor de bomba.' },
          { v: { k: 'quiz', q: 'Pirosis de años; ahora disfagia a sólidos y pérdida de 6 kg. ¿Qué sigue?', opts: ['Doble dosis de IBP 8 sem', 'Endoscopia con biopsias'], a: 1 },
            say: 'Pausa. Un hombre con pirosis de años ahora tiene disfagia progresiva a sólidos y bajó seis kilos. ¿Qué sigue?',
            exp: 'Endoscopia con biopsias. La disfagia y la pérdida de peso son datos de alarma. Hay que descartar una estenosis péptica o un adenocarcinoma sobre Barrett.' }
        ] },
        { ch: 'La prueba con IBP', sc: [
          { v: { k: 'flow', t: 'Sin datos de alarma', steps: ['IBP 1 vez al día por 8 semanas', '30–60 min antes del desayuno', 'Peso, cabecera alta, no cenar tarde', '¿Responde? → dosis mínima eficaz', '¿No responde? → endoscopia'] },
            say: 'Julián no tiene datos de alarma, así que empiezas una prueba con inhibidor de bomba. Una vez al día por ocho semanas, de treinta a sesenta minutos antes del desayuno. Además, que baje de peso, eleve la cabecera y no cene dos o tres horas antes de acostarse. Si responde, bajas a la dosis mínima eficaz. Si no responde, endoscopia.' },
          { v: { k: 'predict', q: 'Julián mejora con omeprazol en 2 semanas. ¿Eso confirma que tiene ERGE?', opts: ['Sí, lo confirma', 'No, solo lo apoya'], a: 1,
              then: { k: 'big', h: 'Prueba con IBP', t: '≈70%', u: 'de sensibilidad', s: 'Y poca especificidad: apoya el diagnóstico, no lo confirma.' } },
            say: 'Predice. Julián mejora con el omeprazol en dos semanas. ¿Eso confirma que tiene ERGE?',
            exp: 'No: solo lo apoya. El inhibidor de bomba también calma el ardor de una úlcera o de una dispepsia, y el efecto placebo ayuda. Por eso da muchos falsos positivos, y además solo detecta unos siete de cada diez casos de reflujo.Para confirmar hay que ver el daño en la endoscopia o medir el ácido en el esófago.' },
          { v: { k: 'quiz', q: 'Toma omeprazol en la noche y sigue con pirosis. ¿Primer ajuste?', opts: ['Agregar cirugía antirreflujo', 'Tomarlo antes del desayuno'], a: 1 },
            say: 'Pausa. Una paciente toma omeprazol en la noche, antes de dormir, y sigue con pirosis. ¿Cuál es el primer ajuste?',
            exp: 'Tomarlo de treinta a sesenta minutos antes del desayuno, y revisar que lo tome diario. El inhibidor de bomba solo bloquea las bombas activas, y estas se activan con la comida.' }
        ] },
        { ch: 'Endoscopia y Los Ángeles', sc: [
          { v: { k: 'list', t: 'Endoscopia si…', items: ['Datos de alarma', 'Sin respuesta a 8 semanas de IBP', 'Tamizaje de Barrett: ≥3 factores de riesgo', 'Antes de cirugía antirreflujo'] },
            say: 'Pides endoscopia si hay datos de alarma, si no responde a ocho semanas de inhibidor de bomba o antes de una cirugía antirreflujo. También para tamizaje de Barrett, si hay reflujo crónico y tres o más factores de riesgo. Por ejemplo: hombre, mayor de cincuenta años, raza blanca, obesidad central, tabaquismo o un familiar con Barrett o adenocarcinoma.' },
          { v: { k: 'anim', id: 'erge', step: 2 },
            say: 'En la endoscopia, la esofagitis se clasifica con Los Ángeles. Grado A: erosiones de cinco milímetros o menos. Grado B: más de cinco milímetros, sin unirse entre pliegues. Grado C: confluyen, pero en menos del setenta y cinco por ciento de la circunferencia. Grado D: setenta y cinco por ciento o más.' },
          { v: { k: 'list', t: 'Confirman ERGE', items: ['Esofagitis LA B, C o D (Lyon 2.0)', 'Barrett largo (≥3 cm) en la biopsia', 'Estenosis péptica'] },
            say: 'Hay hallazgos que confirman la ERGE: esofagitis Los Ángeles B, C o D, un Barrett largo y una estenosis péptica.' },
          { v: { k: 'range', t: 'pH-impedancia: % del día con ácido', unit: '% tiempo', min: 0, max: 12,
              bands: [[4, 'Normal', 'ok', 1], [6, 'No concluyente', 'warn'], [12, 'ERGE confirmada', 'bad']],
              stops: [2, 5, 8], at: [0, 2, 3] },
            say: 'Si la endoscopia es normal y hay duda, pide pH-impedancia de veinticuatro horas sin inhibidor de bomba. Mide qué parte del día pasa el esófago con ácido: menos de cuatro por ciento es normal. De cuatro a seis por ciento no es concluyente. Más de seis por ciento confirma la ERGE: si Julián no respondiera y midiera ocho, quedaría confirmada.' },
          { v: { k: 'vs', cmp: 'erge-eeo', rows: [0, 1, 3] },
            say: 'Un diferencial que siempre preguntan es la esofagitis eosinofílica. Piensa en ella en un hombre joven con atopia, disfagia e impactación de alimento. En la endoscopia hay anillos y surcos, y la biopsia muestra quince o más eosinófilos por campo de alto poder.' }
        ] },
        { ch: 'Esófago de Barrett', sc: [
          { v: { k: 'anim', id: 'erge', step: 3 },
            say: 'Con años de reflujo, el epitelio escamoso del esófago distal puede cambiar a epitelio columnar con células caliciformes. Eso es Barrett: metaplasia intestinal de un centímetro o más por arriba de la unión esofagogástrica. Se ve como lengüetas color salmón y es el precursor del adenocarcinoma.' },
          { v: { k: 'mech', t: 'Barrett: los escalones hacia el cáncer',
              nodes: [{ id: 'bar', l: 'Barrett', ic: 'cell', at: [0, 0] }, { id: 'dbg', l: 'Displasia baja', ic: 'dna', at: [1, 0] },
                { id: 'dag', l: 'Displasia alta', ic: 'dna', st: 'bad', at: [2, 0] }, { id: 'ade', l: 'Adenocarcinoma', ic: 'cell', st: 'bad', at: [2, 2] }],
              links: [['bar', 'dbg'], ['dbg', 'dag'], ['dag', 'ade']],
              beats: ['bar', 'dbg', 'dag', 'ade'],
              block: [{ at: 'dbg>dag', by: 'Ablación', ic: 'catheter' }, { at: 'dag>ade', by: 'Resección + ablación', ic: 'scalpel' }],
              at: [0, 2, 3, 4, 5, 6] },
            say: 'El Barrett sube hacia el cáncer por escalones, y el manejo depende del escalón. Sin displasia, inhibidor de bomba y endoscopia cada cinco años si mide menos de tres centímetros, y cada tres si mide tres o más. El siguiente escalón es la displasia de bajo grado, que debe confirmar un segundo patólogo. Después viene la displasia de alto grado. Y al final, el adenocarcinoma. Con displasia de bajo grado confirmada, la ablación frena el paso al alto grado, aunque también se acepta vigilar cada año. Con displasia de alto grado, se reseca por endoscopia lo visible y se quema el resto, antes de que llegue el cáncer.' },
          { v: { k: 'quiz', q: 'Barrett de 4 cm, metaplasia intestinal sin displasia. ¿Qué haces?', opts: ['Esofagectomía programada', 'IBP y endoscopia c/3 años', 'Ablación endoscópica ya'], a: 1 },
            say: 'Pausa. En la endoscopia hay una lengüeta color salmón de cuatro centímetros. La biopsia muestra metaplasia intestinal sin displasia. ¿Qué haces?',
            exp: 'Inhibidor de bomba y vigilancia endoscópica cada tres años, porque mide tres centímetros o más. Sin displasia no se opera ni se hace ablación.' }
        ] },
        { ch: 'Tratamiento a largo plazo', sc: [
          { v: { k: 'anim', id: 'erge', step: 4 },
            say: 'Los inhibidores de bomba bloquean la bomba de hidrógeno y potasio de la célula parietal. Por eso se toman antes del desayuno, cuando las bombas se activan. La funduplicatura de Nissen, en cambio, envuelve el esófago distal con el fondo gástrico y rehace la barrera.' },
          { v: { k: 'list', t: 'Mantenimiento y cirugía', items: ['IBP indefinido: LA C o D y Barrett', 'Resto: dosis mínima o a demanda', 'Cirugía: ERGE confirmada y no controlada', 'Antes: pH-impedancia + manometría'] },
            say: 'Si tuvo esofagitis Los Ángeles C o D, o Barrett, el inhibidor de bomba se mantiene de forma indefinida. En los demás, la dosis mínima eficaz o a demanda. La cirugía es para la ERGE confirmada que no se controla, o si el paciente no quiere medicamento de por vida. Antes de operar, confirma el reflujo con pH-impedancia y descarta acalasia con manometría.' },
          { v: { k: 'predict', q: 'Si Julián tuviera obesidad mórbida y ERGE sin control, ¿qué cirugía le conviene?', opts: ['Funduplicatura de Nissen', 'Manga gástrica vertical', 'Bypass gástrico en Y'], a: 2,
              then: { k: 'mech', t: 'Bypass: dos caminos contra el reflujo',
                nodes: [{ id: 'byp', l: 'Bypass en Y', ic: 'scalpel', at: [0, 1] }, { id: 'bol', l: 'Bolsa pequeña', ic: 'stomach', at: [1, 0] },
                  { id: 'pes', l: 'Baja de peso', ic: 'fat', st: 'down', at: [1, 2] }, { id: 'ref', l: 'Menos reflujo', ic: 'acid', st: 'ok', at: [2, 1] }],
                links: [['byp', 'bol'], ['byp', 'pes'], ['bol', 'ref'], ['pes', 'ref']],
                beats: ['byp', 'bol', 'pes', 'ref'] } },
            say: 'Predice. Si Julián tuviera obesidad mórbida y un reflujo que no se controla, ¿qué cirugía le conviene?',
            exp: 'El bypass gástrico en Y de Roux. Deja una bolsa de estómago pequeña, con muy pocas células que fabrican ácido: lo que refluye casi no quema. Además, Julián bajaría mucho de peso, y su abdomen dejaría de apretar al estómago. Por los dos caminos cae el reflujo. En la obesidad mórbida la funduplicatura falla más seguido, y la manga gástrica empeora el reflujo.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Sin alarma: IBP 8 semanas antes del desayuno, sin endoscopia. Con alarma o sin respuesta: endoscopia. Barrett se vigila; la displasia se trata por endoscopia.' },
            say: 'La perla para el examen: la pirosis sin datos de alarma se trata con inhibidor de bomba por ocho semanas, sin endoscopia. Con alarma o sin respuesta, endoscopia. Y el Barrett se vigila; la displasia se trata por endoscopia. Ahora ve a las preguntas del tema.' }
        ] }
      ],
      sections: [
        { h: 'Clínica', html: `
<ul>
<li><b>Típicos</b>: pirosis y regurgitación, peor después de comer y al acostarse.</li>
<li><b>Atípicos y extraesofágicos</b>: tos crónica, ronquera (laringitis), asma de difícil control, erosiones dentales, <b>dolor torácico no cardiaco</b> (descarta primero origen cardiaco).</li>
<li><b>Fisiopatología</b>: falla la barrera antirreflujo (EEI + crura diafragmáticas + ángulo de His). El mecanismo más frecuente son las <b>relajaciones transitorias del EEI</b> no deglutorias; la hernia hiatal separa el EEI del diafragma y atrapa ácido; un EEI hipotenso y el mal aclaramiento esofágico aumentan el daño.</li>
<li>Factores: obesidad, hernia hiatal, embarazo, tabaco, comidas abundantes o nocturnas, fármacos que relajan el esfínter (calcioantagonistas, nitratos, anticolinérgicos).</li>
</ul>` },
        { h: 'Datos de alarma → endoscopia', html: `
<ul>
<li><b>Disfagia</b>, odinofagia, pérdida de peso no intencional, sangrado digestivo o anemia ferropénica, vómito persistente, masa.</li>
<li>Síntomas que no responden a IBP en 8 semanas.</li>
<li>Tamizaje de <b>Barrett</b> (ACG 2022): ERGE crónica + ≥3 factores: hombre, &gt;50 años, raza blanca, obesidad central, tabaquismo, familiar de primer grado con Barrett o adenocarcinoma.</li>
<li><b>Clasificación de Los Ángeles</b> (A–D según la extensión de las erosiones). LA B, C o D (Lyon 2.0; Lyon 1.0 solo aceptaba C o D), Barrett largo (≥3 cm) o estenosis péptica confirman ERGE.</li>
<li><b>pH-impedancia ambulatoria</b> (sin IBP): cuando el diagnóstico es dudoso, endoscopia normal con síntomas refractarios, o antes de cirugía. Tiempo de exposición al ácido &gt;6% es concluyente.</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li>Bajar de peso, elevar la cabecera de la cama, no cenar 2–3 h antes de acostarse, dejar de fumar. Excluir alimentos solo si provocan síntomas.</li>
<li><b>IBP</b> una vez al día, 30–60 min antes del desayuno, por 8 semanas. Si la respuesta es parcial: ajustar el horario o dar dos dosis.</li>
<li>Después: bajar a la dosis mínima eficaz o a demanda. <b>Mantenimiento</b> indefinido en esofagitis LA C/D y Barrett.</li>
<li><b>Cirugía</b> (funduplicatura de Nissen, esfínter magnético): ERGE confirmada que no se controla o el paciente no quiere IBP de por vida; útil sobre todo para regurgitación. Obesidad mórbida: bypass gástrico en Y de Roux.</li>
<li>Vonoprazán (bloqueador de ácido competitivo con el potasio): opción en esofagitis erosiva grave.</li>
</ul>` },
        { h: 'Esófago de Barrett', html: `
<ul>
<li>Metaplasia <b>intestinal</b> (células caliciformes) que reemplaza al epitelio escamoso ≥1 cm por arriba de la unión esofagogástrica. Precursor de <b>adenocarcinoma</b>.</li>
<li>Sin displasia: vigilancia endoscópica cada 5 años si mide &lt;3 cm y cada 3 años si ≥3 cm (ACG 2022), con IBP.</li>
<li>Displasia de bajo grado (confirmada por segundo patólogo): terapia endoscópica de erradicación (ablación) o vigilancia a 12 meses.</li>
<li>Displasia de alto grado o cáncer intramucoso: resección endoscópica de lesiones visibles + ablación.</li>
</ul>` },
        { h: 'Diagnóstico diferencial', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Diagnóstico</th><th>Pista</th><th>Cómo se confirma</th></tr>
<tr><td>Cardiopatía isquémica</td><td>Dolor torácico con esfuerzo, factores de riesgo</td><td>ECG y troponina: descártala primero</td></tr>
<tr><td>Esofagitis eosinofílica</td><td>Hombre joven atópico, disfagia, impactación de alimento</td><td>Biopsias: ≥15 eosinófilos por campo de alto poder</td></tr>
<tr><td>Esofagitis infecciosa</td><td>Inmunosupresión (VIH, esteroides); <b>odinofagia</b></td><td>Endoscopia: placas blancas (<i>Candida</i>), úlceras grandes y superficiales (CMV) o pequeñas en sacabocado (VHS)</td></tr>
<tr><td>Esofagitis por pastilla</td><td>Doxiciclina, AINE, bisfosfonatos o KCl con poca agua, al acostarse</td><td>Clínica; úlcera en el esófago medio</td></tr>
<tr><td>Acalasia</td><td>Disfagia a sólidos <b>y</b> líquidos, regurgitación de comida sin digerir</td><td>Manometría; esofagograma en “pico de pájaro”</td></tr>
<tr><td>Hipersensibilidad al reflujo o pirosis funcional</td><td>Pirosis con endoscopia normal y exposición al ácido normal</td><td>pH-impedancia (Roma IV)</td></tr>
<tr><td>Úlcera péptica o dispepsia</td><td>Dolor epigástrico más que retroesternal</td><td>Probar y tratar <i>H. pylori</i> o endoscopia</td></tr>
</table></div>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Ojo</th></tr>
<tr><td>IBP (omeprazol, pantoprazol, esomeprazol)</td><td>Bloqueo irreversible de la H⁺/K⁺ ATPasa activa</td><td>Uso prolongado: hipomagnesemia, déficit de B12, <i>C. difficile</i>, fracturas (asociación)</td><td>30–60 min antes del desayuno; usar la dosis mínima eficaz</td></tr>
<tr><td>Vonoprazán</td><td>Bloqueador de ácido competitivo con el potasio; no necesita comida</td><td>Hipergastrinemia</td><td>Opción en esofagitis erosiva grave</td></tr>
<tr><td>Antagonistas H2 (famotidina)</td><td>Bloquean el receptor H2 de la célula parietal</td><td>Taquifilaxia en semanas</td><td>Menos potentes que el IBP; síntomas leves o nocturnos</td></tr>
<tr><td>Antiácidos y alginatos</td><td>Neutralizan el ácido o forman una balsa sobre el contenido gástrico</td><td>Mg: diarrea · Al: estreñimiento</td><td>Alivio rápido a demanda; útiles en el embarazo</td></tr>
<tr><td>Baclofeno</td><td>Agonista GABA-B: reduce las relajaciones transitorias del EEI</td><td>Somnolencia, mareo</td><td>Solo casos seleccionados</td></tr>
<tr><td>Metoclopramida</td><td>Procinético (antagonista D2)</td><td>Discinesia tardía</td><td>No se recomienda en ERGE sin gastroparesia</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li><b>Pirosis típica, sin alarma</b> → IBP 8 semanas antes del desayuno. La trampa: endoscopia o pH-metría de entrada.</li>
<li><b>Pirosis + disfagia, pérdida de peso o anemia</b> → endoscopia con biopsias.</li>
<li><b>“No responde al IBP”</b> → primero revisa horario y apego; luego dos dosis; luego endoscopia y pH-impedancia sin IBP.</li>
<li><b>Lengüeta color salmón con células caliciformes</b> → Barrett: vigilancia (sin displasia) o terapia endoscópica (con displasia). La trampa: esofagectomía.</li>
<li><b>Hombre joven con asma, disfagia e impactación de bolo</b> → esofagitis eosinofílica (biopsias); no es ERGE.</li>
<li><b>Antes de una funduplicatura</b> → pH-impedancia y manometría (descartar acalasia). Con obesidad mórbida → bypass en Y de Roux, no manga gástrica.</li>
</ul>` }
      ],
      mnemo: { t: 'Alarma = “DOPA-V”', d: 'Disfagia, Odinofagia, Pérdida de peso, Anemia o sangrado, Vómito persistente: cualquiera manda a endoscopia.' },
      pearl: 'La respuesta a la prueba con IBP apoya el diagnóstico pero no lo confirma: sensibilidad ~70% y especificidad baja.',
      trap: 'Dolor torácico “por reflujo” en un hombre de 58 años con factores de riesgo: primero descarta isquemia, luego piensa en el esófago.',
      guide: [
        'Vigilancia de Barrett sin displasia: ACG 2022 propone 3–5 años según longitud; la BSG 2013 usa 2–5 años. Dato de examen: Barrett se vigila con endoscopia y biopsias, no se opera.',
        'Tamizaje de Barrett: ACG 2022 pide ≥3 factores de riesgo; guías previas solo pedían hombre >50 años con ERGE crónica.',
        'Esofagitis que confirma ERGE: el consenso de Lyon 1.0 (2018) solo aceptaba LA C o D; Lyon 2.0 (2024) ya incluye LA B. ⚠️ Depende de la guía: con la versión antigua, la respuesta es C o D.'
      ],
      refs: [
        'Katz PO, et al. ACG Clinical Guideline for the Diagnosis and Management of GERD. Am J Gastroenterol 2022.',
        'Shaheen NJ, et al. ACG Clinical Guideline: Diagnosis and Management of Barrett\'s Esophagus. Am J Gastroenterol 2022.',
        'Gyawali CP, et al. Lyon Consensus 2.0. Gut 2024.'
      ]
    }
  },

  cards: [
    ['Síntomas típicos de ERGE', 'Pirosis y regurgitación'],
    ['Prueba inicial sin datos de alarma', 'IBP por 8 semanas antes del desayuno'],
    ['Datos de alarma', 'Disfagia, odinofagia, pérdida de peso, sangrado/anemia, vómito persistente'],
    ['Clasificación endoscópica de esofagitis', 'Los Ángeles A–D'],
    ['Hallazgos que confirman ERGE en endoscopia', 'Esofagitis LA B, C o D (Lyon 2.0), Barrett largo, estenosis péptica'],
    ['pH-impedancia: valor concluyente', 'Exposición al ácido >6% del tiempo'],
    ['Esófago de Barrett', 'Metaplasia intestinal (células caliciformes) ≥1 cm sobre la unión esofagogástrica'],
    ['Cáncer asociado a Barrett', 'Adenocarcinoma de esófago distal'],
    ['Barrett sin displasia <3 cm', 'Vigilancia cada 5 años + IBP'],
    ['Barrett con displasia de alto grado', 'Resección endoscópica + ablación'],
    ['Cirugía antirreflujo clásica', 'Funduplicatura de Nissen'],
    ['ERGE en obesidad mórbida', 'Bypass gástrico en Y de Roux'],
    ['Mecanismo más frecuente de la ERGE', 'Relajaciones transitorias del EEI (no deglutorias)'],
    ['Hombre joven atópico con disfagia e impactación de alimento', 'Esofagitis eosinofílica: biopsias con ≥15 eosinófilos por campo'],
    ['Efectos adversos del IBP a largo plazo', 'Hipomagnesemia, déficit de B12, C. difficile, fracturas (asociación)'],
    ['Barrett con displasia de bajo grado confirmada', 'Ablación endoscópica (vigilancia cada 12 meses es alternativa)'],
    ['Antes de una funduplicatura', 'pH-impedancia (confirma reflujo) + manometría (descarta acalasia)']
  ],

  questions: [
    q({ id: 'erge-01', dif: 1,
      stem: 'Mujer de 32 años con pirosis postprandial 3 veces por semana, sin disfagia ni pérdida de peso. ¿Siguiente paso?',
      opts: ['Endoscopia alta con biopsias antes de tratar', 'IBP por 8 semanas y medidas generales', 'pH-metría de 24 h sin IBP', 'Manometría esofágica de alta resolución', 'Antagonista H2 a demanda por 2 semanas'],
      ans: 1,
      exp: 'ERGE típica sin datos de alarma: tratamiento empírico con IBP. La endoscopia se reserva para alarma, falta de respuesta o tamizaje de Barrett.',
      why: ['Sin datos de alarma no se necesita endoscopia inicial; se indica si no responde o si aparece alarma.', '', 'La pH-metría se usa si hay duda diagnóstica, refractariedad o antes de cirugía, no de inicio.', 'La manometría evalúa la disfagia sin obstrucción o se hace antes de cirugía; no diagnostica ERGE.', 'Con síntomas tres veces por semana el antagonista H2 es menos eficaz; la prueba terapéutica se hace con IBP.'],
      ref: 'ACG 2022 ERGE' }),

    q({ id: 'erge-02', dif: 1,
      stem: 'Hombre de 62 años con pirosis de años que ahora tiene disfagia a sólidos progresiva y pérdida de 6 kg. ¿Qué haces?',
      opts: ['IBP a doble dosis', 'Endoscopia con biopsias', 'Funduplicatura de Nissen', 'Esofagograma con bario y TC de tórax', 'Manometría esofágica'],
      ans: 1,
      exp: 'Disfagia y pérdida de peso son datos de alarma: estenosis péptica o adenocarcinoma sobre Barrett. Se requiere endoscopia con biopsias.',
      why: ['Subir el IBP antes de estudiar retrasa el diagnóstico de cáncer; disfagia con pérdida de peso es dato de alarma.', '', 'No se opera sin diagnóstico; primero hay que descartar una estenosis o un adenocarcinoma.', 'Ninguno permite tomar biopsias; ante datos de alarma el estudio de elección es la endoscopia.', 'La manometría se hace después de descartar obstrucción con endoscopia; no excluye cáncer.'],
      ref: 'ACG 2022 ERGE' }),

    q({ id: 'erge-03', dif: 2,
      stem: 'Endoscopia en un hombre de 55 años con ERGE: lengüeta de mucosa color salmón de 4 cm sobre la unión esofagogástrica. Biopsia con metaplasia intestinal sin displasia. ¿Manejo?',
      opts: ['Ablación con radiofrecuencia e IBP', 'IBP y vigilancia endoscópica cada 3 años', 'IBP y vigilancia endoscópica cada 5 años', 'IBP y endoscopia cada 6 meses con biopsias', 'Esofagectomía transhiatal programada'],
      ans: 1,
      exp: 'Barrett largo (≥3 cm) sin displasia: IBP y vigilancia cada 3 años (cada 5 si mide menos de 3 cm). La ablación se reserva para displasia.',
      why: ['La ablación se reserva para displasia confirmada; en Barrett sin displasia no está indicada.', '', 'Cada 5 años es el intervalo del Barrett corto, menor de 3 cm; este mide 4 cm.', 'Cada 6 meses es excesivo sin displasia y aumenta costos y riesgos sin ningún beneficio.', 'La esofagectomía se reserva para cáncer invasor profundo; es excesiva en Barrett sin displasia.'],
      ref: 'ACG 2022 Barrett' }),

    q({ id: 'erge-04', dif: 2,
      stem: 'Paciente con Barrett y displasia de alto grado confirmada, con una lesión nodular visible. ¿Tratamiento?',
      opts: ['Vigilancia endoscópica a los 12 meses', 'Resección endoscópica y ablación del resto', 'Esofagectomía y linfadenectomía', 'IBP a doble dosis y nueva endoscopia en 3 meses', 'Quimiorradioterapia neoadyuvante'],
      ans: 1,
      exp: 'En displasia de alto grado, la terapia endoscópica de erradicación es el estándar: resección mucosa de la lesión visible (diagnostica y estadifica) y ablación por radiofrecuencia del Barrett restante.',
      why: ['La displasia de alto grado progresa a cáncer con frecuencia; vigilar sin tratar no es aceptable.', '', 'La esofagectomía se reserva para invasión profunda o falla endoscópica y tiene mucha más morbimortalidad.', 'Subir el IBP no revierte la displasia, y repetir la endoscopia solo retrasa el tratamiento.', 'La quimiorradioterapia es para cáncer localmente avanzado, no para displasia.'],
      ref: 'ACG 2022 Barrett' }),

    q({ id: 'erge-05', dif: 2,
      stem: 'Mujer de 45 años con pirosis que persiste pese a omeprazol 20 mg que toma por la noche. Endoscopia normal. ¿Primer ajuste?',
      opts: ['Cambiar a esomeprazol nocturno', 'Tomarlo 30–60 min antes del desayuno', 'Agregar famotidina 20 mg al acostarse', 'Suspenderlo 2 semanas y pedir pH-metría', 'Subirlo a 40 mg cada 12 h sin cambiar horario'],
      ans: 1,
      exp: 'El IBP actúa sobre bombas de protones activas: se toma 30–60 min antes de la primera comida y hay que verificar la adherencia. Muchas “refractariedades” son por mal horario o mala adherencia. Si persiste: dos dosis diarias y luego pH-impedancia.',
      why: ['Cambiar de IBP sin corregir el horario no resuelve nada; tomado de noche actúa sobre pocas bombas activas.', '', 'El antagonista H2 nocturno se considera después, si persisten síntomas nocturnos pese a un IBP bien tomado.', 'Primero se optimiza el IBP; la pH-metría se pide si persisten los síntomas pese a tomarlo bien.', 'Doblar la dosis es el paso siguiente, solo después de corregir el horario y confirmar la adherencia.'],
      ref: 'ACG 2022 ERGE' }),

    q({ id: 'erge-06', dif: 2,
      stem: 'Hombre con pirosis refractaria y endoscopia normal. Se planea cirugía antirreflujo. ¿Qué estudio es indispensable antes?',
      opts: ['pH-impedancia sin IBP y manometría esofágica', 'TC de abdomen y serie esofagogastroduodenal', 'Prueba de aliento para H. pylori y endoscopia', 'Gammagrafía de vaciamiento gástrico y prueba con IBP', 'pH-metría con IBP y esofagograma con bario'],
      ans: 0,
      exp: 'Antes de operar hay que confirmar reflujo patológico (pH-impedancia) y descartar acalasia u otro trastorno motor (manometría), que empeorarían con una funduplicatura.',
      why: ['', 'La TC no evalúa el reflujo, y la serie con bario no confirma ni descarta reflujo patológico.', 'H. pylori no causa ERGE y la endoscopia normal ya se tiene; ninguna confirma el reflujo.', 'El vaciamiento gástrico no confirma reflujo patológico ni descarta acalasia antes de la funduplicatura.', 'Con IBP la pH-metría puede salir falsamente normal, y el esofagograma no sustituye a la manometría.'],
      ref: 'ACG 2022 ERGE' }),

    q({ id: 'erge-07', dif: 1,
      stem: '¿Cuál de estos pacientes con ERGE crónica cumple criterios de tamizaje de Barrett según la ACG 2022?',
      opts: ['Mujer de 30 años, sin otros factores de riesgo', 'Hombre de 58 años, fumador, con obesidad central', 'Mujer de 40 años, delgada, con pirosis diaria', 'Hombre de 25 años, fumador, con pirosis ocasional', 'Mujer de 45 años, con obesidad central y fumadora'],
      ans: 1,
      exp: 'Se tamiza a quien tiene ERGE crónica y ≥3 factores: hombre, >50 años, raza blanca, obesidad central, tabaquismo, antecedente familiar. Este paciente reúne cuatro.',
      why: ['Es mujer, joven y sin factores adicionales; no reúne los tres factores de riesgo necesarios.', '', 'Solo tiene la ERGE; ser mujer de 40 años y delgada no suma factores de riesgo.', 'Solo suma ser hombre y fumar; le faltan la edad mayor de 50 años y otros factores.', 'Reúne solo dos factores, obesidad central y tabaquismo; ser mujer de 45 años no suma.'],
      ref: 'ACG 2022 Barrett' }),

    q({ id: 'erge-08', dif: 2,
      stem: 'Hombre de 50 años con tos crónica nocturna y ronquera. Rx de tórax normal, sin asma ni goteo posnasal, no usa IECA. ¿Qué causa consideras?',
      opts: ['Cáncer de pulmón en etapa temprana', 'ERGE con manifestaciones extraesofágicas', 'Insuficiencia cardiaca con FEVI preservada', 'Tuberculosis pulmonar', 'Sarcoidosis pulmonar estadio I'],
      ans: 1,
      exp: 'Tos crónica con Rx normal: las tres causas principales son goteo posnasal, asma y ERGE. Excluidas las otras, el reflujo es probable. Si hay pirosis, prueba con IBP; si no, confirma con pH-impedancia.',
      why: ['Con Rx de tórax normal y la ronquera nocturna, el cáncer de pulmón no es la primera sospecha.', '', 'No hay disnea, edema ni otros datos de falla cardiaca, y la Rx de tórax es normal.', 'La tuberculosis suele dar fiebre, diaforesis, pérdida de peso y alteraciones en la Rx de tórax.', 'El estadio I muestra adenopatías hiliares en la Rx, y aquí la radiografía es normal.'],
      ref: 'ACG 2022 ERGE' }),

    q({ id: 'erge-09', dif: 1,
      stem: 'Endoscopia: erosiones confluentes que abarcan más del 75% de la circunferencia del esófago. ¿Grado de Los Ángeles?',
      opts: ['Grado A', 'Grado B', 'Grado C', 'Grado D', 'Grado E'],
      ans: 3,
      exp: 'LA A: erosiones <5 mm. B: >5 mm sin confluir. C: confluyen pero <75% de la circunferencia. D: ≥75% de la circunferencia.',
      why: ['El grado A son erosiones menores de 5 mm que no se extienden entre los pliegues.', 'El grado B son erosiones mayores de 5 mm que no se extienden entre los pliegues.', 'El grado C confluye entre pliegues, pero abarca menos del 75 % de la circunferencia.', '', 'La clasificación de Los Ángeles solo tiene cuatro grados, de A a D; no existe un grado E.'],
      ref: 'Clasificación de Los Ángeles' }),

    q({ id: 'erge-10', dif: 2,
      stem: 'Paciente con esofagitis LA grado C que cicatrizó tras 8 semanas de IBP. ¿Qué sigue?',
      opts: ['Suspender el IBP y reiniciar si recae', 'IBP de mantenimiento a largo plazo', 'IBP solo a demanda cuando haya síntomas', 'Antagonista H2 de mantenimiento', 'IBP a doble dosis por 8 semanas más'],
      ans: 1,
      exp: 'La esofagitis grave (LA C/D) recae casi siempre al suspender: se mantiene IBP a la dosis mínima eficaz de forma indefinida (o cirugía si el paciente lo prefiere).',
      why: ['La esofagitis LA C recae casi siempre al suspender el IBP; no se espera a la recaída.', '', 'El IBP a demanda se usa en la ERGE no erosiva; la esofagitis grave cicatrizada necesita mantenimiento continuo.', 'Los antagonistas H2 pierden eficacia por taquifilaxia y no mantienen cicatrizada una esofagitis grave.', 'Ya cicatrizó; lo que sigue es mantener la dosis mínima eficaz, no intensificar el tratamiento.'],
      ref: 'ACG 2022 ERGE' }),
    q({ id: 'erge-11', dif: 2,
      stem: 'Hombre de 24 años con asma y rinitis alérgica. Tiene disfagia a sólidos intermitente desde hace 2 años y hoy llega por un bolo de carne impactado. Endoscopia: anillos concéntricos y surcos longitudinales. ¿Qué confirma el diagnóstico más probable?',
      opts: ['pH-impedancia con exposición al ácido >6%', 'Biopsias con ≥15 eosinófilos por campo de alto poder', 'Manometría con aperistalsis y falta de relajación del EEI', 'Esofagograma con estrechamiento en “pico de pájaro”', 'Biopsias duodenales con atrofia de vellosidades'],
      ans: 1,
      exp: 'Hombre joven atópico con disfagia, impactación de alimento, anillos y surcos = esofagitis eosinofílica. Se confirma con biopsias de varios niveles del esófago (≥15 eosinófilos por campo de alto poder). Tratamiento: IBP, budesonida deglutida, dieta de eliminación o dupilumab; dilatación si hay estenosis.',
      why: ['Confirmaría ERGE, que no explica los anillos ni la impactación de alimento en un joven atópico.', '', 'Es el patrón manométrico de la acalasia, que da disfagia a sólidos y líquidos sin anillos.', 'Es la imagen típica de la acalasia, no la de un esófago con anillos y surcos.', 'La atrofia de vellosidades indica enfermedad celiaca, que no causa anillos esofágicos ni impactación.'],
      ref: 'Consenso AGREE 2018 · AGA/JTF 2020' }),

    q({ id: 'erge-12', dif: 2,
      stem: 'Mujer de 22 años que toma doxiciclina para acné. Anoche tomó la cápsula con un sorbo de agua y se acostó. Hoy tiene dolor intenso al tragar. Sin fiebre ni inmunosupresión. ¿Diagnóstico más probable?',
      opts: ['ERGE con esofagitis erosiva LA grado D', 'Esofagitis por pastilla', 'Esofagitis por Candida', 'Esofagitis herpética por VHS-1', 'Esofagitis eosinofílica'],
      ans: 1,
      exp: 'La odinofagia súbita tras tomar doxiciclina, AINE, bisfosfonatos o cloruro de potasio con poca agua y acostarse es típica de esofagitis por pastilla (úlcera en el esófago medio). Se indica tomar el fármaco con un vaso de agua y permanecer erguida 30 min, o cambiarlo; suele curar en días.',
      why: ['La ERGE da pirosis crónica, no odinofagia súbita tras tomar una cápsula y acostarse.', '', 'Aparece en inmunosupresión (VIH, esteroides, diabetes descontrolada), y ella no tiene ninguna.', 'La herpética aparece sobre todo en inmunosuprimidos; aquí la odinofagia surgió tras tragar la cápsula y acostarse.', 'Da disfagia e impactación de alimento, no odinofagia aguda después de una pastilla.'],
      ref: 'Sleisenger y Fordtran, 11.ª ed.' }),

    q({ id: 'erge-13', dif: 2,
      stem: 'Hombre de 70 años que toma omeprazol 40 mg diarios desde hace 8 años “por gastritis”. Presenta calambres, temblor y QT prolongado. Calcio 7.6 mg/dL y K 3.1 mEq/L que no corrigen con reposición. ¿Qué alteración buscas primero?',
      opts: ['Hipermagnesemia', 'Hipomagnesemia por IBP', 'Hiperparatiroidismo primario', 'Déficit de vitamina B12 por IBP', 'Hipernatremia'],
      ans: 1,
      exp: 'El uso prolongado de IBP puede causar hipomagnesemia (menor absorción intestinal de Mg). La hipomagnesemia baja la secreción y el efecto de la PTH (hipocalcemia) y causa hipokalemia refractaria. Se repone Mg y se replantea el IBP: dosis mínima eficaz o suspenderlo si no hay indicación.',
      why: ['Es al revés: el IBP prolongado baja el magnesio al reducir su absorción intestinal.', '', 'Causa hipercalcemia, y aquí el calcio está bajo, en 7.6 mg/dL.', 'El IBP sí puede bajar la B12, pero eso da anemia y neuropatía, no hipocalcemia ni hipokalemia.', 'No explica la hipocalcemia ni la hipokalemia que no corrigen con reposición.'],
      ref: 'Alerta FDA 2011 · ACG 2022 ERGE' }),

    q({ id: 'erge-14', dif: 2,
      stem: 'Mujer de 41 años con IMC 43, DM2 y ERGE confirmada con esofagitis LA C. Quiere cirugía bariátrica. ¿Qué procedimiento conviene más?',
      opts: ['Manga gástrica (gastrectomía vertical)', 'Bypass gástrico en Y de Roux', 'Funduplicatura de Nissen sola', 'Banda gástrica ajustable', 'Balón intragástrico'],
      ans: 1,
      exp: 'En obesidad grave con ERGE, el bypass gástrico en Y de Roux controla el reflujo (deja un reservorio pequeño con poco ácido y desvía la bilis) y además trata la obesidad y la DM2. La manga gástrica puede empeorar o provocar ERGE.',
      why: ['Aumenta la presión intragástrica y suele empeorar o provocar el reflujo.', '', 'Con IMC alto falla más a menudo y no trata la obesidad ni la DM2.', 'Es menos eficaz y tiene más complicaciones; hoy está casi en desuso.', 'Es temporal, con pérdida de peso modesta, y no corrige el reflujo.'],
      ref: 'ACG 2022 ERGE' }),

    q({ id: 'erge-15', dif: 2,
      stem: 'Hombre de 63 años con Barrett de 2 cm. Un segundo patólogo experto confirma displasia de bajo grado, sin lesiones visibles. ¿Manejo preferido según la ACG?',
      opts: ['IBP y endoscopia de vigilancia en 5 años', 'Ablación endoscópica por radiofrecuencia', 'Esofagectomía mínimamente invasiva', 'Funduplicatura para hacer regresar el Barrett', 'Quimiorradioterapia definitiva'],
      ans: 1,
      exp: 'La displasia de bajo grado confirmada puede progresar: la ACG 2022 sugiere terapia endoscópica de erradicación (ablación), con la vigilancia endoscópica cada 12 meses como alternativa aceptable. La esofagectomía se reserva para cáncer invasor profundo.',
      why: ['Cada 5 años es para Barrett corto sin displasia; con displasia de bajo grado se trata o se vigila cada año.', '', 'La esofagectomía se reserva para cáncer invasor profundo; es excesiva en displasia de bajo grado.', 'La cirugía antirreflujo controla el reflujo, pero no hace regresar el Barrett ni la displasia.', 'La quimiorradioterapia se usa en cáncer de esófago avanzado, no en displasia.'],
      ref: 'ACG 2022 Barrett' }),
    { topic: 'erge', subj: 'gastro', id: 'erge-16', dif: 3, stem: 'Hombre de 58 años con hipertensión, DM2 y tabaquismo, con ERGE conocida que trata con omeprazol. Hoy en la mañana, en reposo, tuvo 30 minutos de ardor retroesternal opresivo con sudoración, que él atribuye a su reflujo; un antiácido no lo alivió. Ahora tiene molestia leve. PA 152/88 mmHg, FC 94 lpm, SatO2 97%. Exploración cardiopulmonar normal. ¿Cuál es el siguiente paso?', opts: ['ECG de 12 derivaciones y troponina de alta sensibilidad', 'Duplicar la dosis de omeprazol y revalorar en 8 semanas', 'Endoscopia alta programada en las próximas 2 semanas', 'pH-impedancia de 24 h tras suspender el omeprazol', 'Antiácido con lidocaína viscosa como prueba terapéutica'], ans: 0,
      exp: 'Dolor torácico en reposo con sudoración en un hombre de 58 años con hipertensión, diabetes y tabaquismo es un síndrome coronario hasta demostrar lo contrario, aunque él lo atribuya al reflujo. Primero ECG en menos de 10 minutos y troponina de alta sensibilidad. Solo con la isquemia descartada se piensa en dolor torácico no cardiaco por ERGE.', why: ['', 'Ajustar el IBP procede solo cuando ya se descartó isquemia; el dolor en reposo con sudoración puede ser un síndrome coronario.', 'La endoscopia valora el esófago, pero no antes de descartar un síndrome coronario agudo, que pone en riesgo la vida hoy.', 'La pH-impedancia confirma reflujo en casos dudosos; no tiene lugar mientras no se descarte un infarto.', 'El alivio con antiácido y lidocaína no distingue el dolor esofágico del coronario, así que no descarta isquemia.'], ref: 'ACG 2022 ERGE · ESC 2023 SCA' },
    { topic: 'erge', subj: 'gastro', id: 'erge-17', dif: 2, stem: 'Mujer de 47 años con pirosis y regurgitación que mejoraron solo en parte tras 8 semanas de omeprazol antes del desayuno, con buen apego. Endoscopia, hecha tras 2 semanas sin IBP, sin esofagitis ni Barrett; biopsias esofágicas sin eosinófilos. pH-impedancia de 24 h, 7 días sin IBP: tiempo de exposición al ácido 8.5% (normal menos de 4%), y sus síntomas coinciden con los episodios de reflujo. ¿Cómo interpretas el estudio?', opts: ['Hipersensibilidad al reflujo con exposición ácida normal', 'Pirosis funcional sin relación entre síntomas y reflujo', 'Resultado limítrofe que obliga a repetir el estudio con IBP', 'Esofagitis eosinofílica con reflujo ácido secundario', 'ERGE no erosiva confirmada por exposición ácida anormal'], ans: 4,
      exp: 'Con endoscopia normal, la pH-impedancia sin IBP decide: una exposición al ácido mayor de 6% confirma la ERGE, menor de 4% es normal y de 4 a 6% no es concluyente. Con 8.5% y síntomas asociados al reflujo, es ERGE no erosiva, la forma más frecuente de la enfermedad.', why: ['La hipersensibilidad al reflujo exige una exposición ácida normal, menor de 4%; aquí es de 8.5%.', 'En la pirosis funcional la exposición ácida es normal y los síntomas no coinciden con el reflujo; aquí ocurre lo contrario.', 'La zona no concluyente va de 4% a 6%; un valor de 8.5% ya confirma la ERGE.', 'Las biopsias no muestran eosinófilos, y la esofagitis eosinofílica requiere 15 o más por campo de alto poder.', ''], ref: 'Lyon 2.0, 2024 · ACG 2022 ERGE' },
    { topic: 'erge', subj: 'gastro', id: 'erge-18', dif: 2, stem: 'Hombre de 35 años con IMC 23 que desde hace 1 año tiene pirosis y regurgitación, sobre todo después de comidas abundantes. No fuma ni toma fármacos. Endoscopia: esofagitis Los Ángeles A, sin hernia hiatal. Manometría esofágica: presión basal del esfínter esofágico inferior normal y peristalsis normal. ¿Qué mecanismo explica con más probabilidad su reflujo?', opts: ['Hipotonía basal permanente del esfínter esofágico inferior', 'Separación del esfínter y la crura diafragmática por una hernia', 'Relajaciones transitorias del esfínter no inducidas por la deglución', 'Hipersecreción ácida gástrica por un exceso de gastrina', 'Peristalsis esofágica ineficaz que retrasa el aclaramiento del ácido'], ans: 2,
      exp: 'El mecanismo más frecuente de la ERGE son las relajaciones transitorias del EEI, que ocurren sin deglución. La distensión del fondo gástrico tras una comida abundante las dispara por un reflejo vagal, por eso el reflujo es posprandial. La manometría basal es normal porque entre esos episodios el esfínter conserva su tono.', why: ['La manometría muestra presión basal normal; la hipotonía permanente del esfínter se ve en la esclerodermia y en la ERGE grave.', 'La endoscopia descartó hernia hiatal, que es lo que separa el esfínter del apoyo de la crura diafragmática.', '', 'La ERGE no se debe a más ácido sino a una barrera que falla; la hipergastrinemia del gastrinoma daría úlceras múltiples.', 'La manometría muestra peristalsis normal, así que el aclaramiento esofágico del ácido está conservado.'], ref: 'Harrison 21e · ACG 2022 ERGE' },
    { topic: 'erge', subj: 'gastro', id: 'erge-19', dif: 3, stem: 'Mujer de 36 años enviada por “ERGE refractaria”. Desde hace 1 año tiene disfagia a sólidos y líquidos, regurgitación de comida sin digerir al acostarse y pérdida de 5 kg. No mejoró con omeprazol 40 mg cada 12 h. Endoscopia: esófago dilatado con restos de alimento, sin esofagitis, estenosis ni masas; el endoscopio cruza la unión esofagogástrica con leve resistencia. Biopsias sin eosinófilos. ¿Qué estudio confirma el diagnóstico más probable?', opts: ['pH-impedancia esofágica de 24 h, sin IBP 7 días', 'Manometría esofágica de alta resolución', 'Gammagrama de vaciamiento gástrico de 4 h', 'TC de tórax y abdomen con contraste IV', 'Serología para Trypanosoma cruzi'], ans: 1,
      exp: 'Disfagia a sólidos y líquidos desde el inicio, regurgitación de comida sin digerir, esófago dilatado con restos y una unión esofagogástrica que se vence con leve resistencia sugieren acalasia, no ERGE. La manometría de alta resolución la confirma: relajación incompleta del EEI y ausencia de peristalsis. Por eso se pide antes de una funduplicatura, que en la acalasia empeoraría la disfagia.', why: ['En la acalasia la comida que fermenta en el esófago puede dar una pH-metría falsamente positiva, y el estudio no evalúa la motilidad.', '', 'La gastroparesia da vómito de comida retenida en el estómago, no disfagia a líquidos con un esófago dilatado.', 'La TC busca una pseudoacalasia por tumor, sobre todo en mayores de 60 años; no confirma el trastorno motor.', 'El Chagas puede dar un esófago igual al de la acalasia, pero la serología no demuestra el trastorno motor; la manometría sí.'], ref: 'ACG 2020 acalasia · ACG 2022 ERGE' },
    { topic: 'erge', subj: 'gastro', id: 'erge-20', dif: 2, stem: 'Hombre de 38 años con VIH sin tratamiento antirretroviral y CD4 de 35 células/µL. Desde hace 2 semanas tiene odinofagia intensa, fiebre de 38 °C y pérdida de 3 kg. Recibió fluconazol por 7 días sin mejoría. No toma doxiciclina ni AINE. Endoscopia: sin placas blanquecinas; úlceras grandes, serpiginosas y lineales en el esófago distal, sobre mucosa por lo demás normal. ¿Cuál es el diagnóstico más probable?', opts: ['Esofagitis por virus del herpes simple', 'Esofagitis por Candida albicans', 'Esofagitis por pastilla', 'Esofagitis por citomegalovirus', 'Esofagitis eosinofílica'], ans: 3,
      exp: 'Con CD4 menores de 50, la odinofagia es infecciosa hasta demostrar lo contrario. Placas blancas sugieren Candida; úlceras pequeñas en sacabocado, herpes; úlceras grandes, serpiginosas y lineales, citomegalovirus. Se confirma con biopsia (inclusiones en células endoteliales) y se trata con ganciclovir.', why: ['El herpes simple da vesículas y úlceras pequeñas en sacabocado, no úlceras grandes y serpiginosas.', 'Candida produce placas blanquecinas, que aquí no hay, y el cuadro no mejoró con fluconazol.', 'La esofagitis por pastilla requiere un fármaco irritante como doxiciclina o AINE, que el paciente no toma.', '', 'La esofagitis eosinofílica da disfagia e impactación en un joven atópico, no odinofagia febril con CD4 muy bajos.'], ref: 'Harrison 21e' },
    { topic: 'erge', subj: 'gastro', id: 'erge-21', dif: 2, stem: 'Mujer de 27 años con embarazo de 26 semanas. Tiene pirosis leve después de cenar 3 veces por semana, sin disfagia, vómito persistente, sangrado ni pérdida de peso. Ya eleva la cabecera de la cama y cena 3 horas antes de acostarse, pero persisten las molestias. PA 108/68 mmHg. ¿Cuál es el tratamiento inicial más adecuado?', opts: ['Alginato o carbonato de calcio a demanda después de comer', 'Omeprazol 40 mg cada 12 h por 8 semanas, antes de los alimentos', 'Metoclopramida 10 mg antes de cada comida por tiempo prolongado', 'Misoprostol 200 µg cada 6 h para proteger la mucosa esofágica', 'Bicarbonato de sodio oral varias veces al día según los síntomas'], ans: 0,
      exp: 'En el embarazo la ERGE es muy frecuente: la progesterona relaja el EEI y el útero aumenta la presión abdominal. Tras las medidas generales, el primer escalón son los antiácidos de calcio o los alginatos, que forman una balsa sobre el contenido gástrico. Si no bastan, se escala a antagonista H2 o IBP a dosis estándar.', why: ['', 'Los IBP se reservan para síntomas que no ceden con antiácidos o alginatos, y a dosis estándar una vez al día, no doble.', 'La metoclopramida no se recomienda en la ERGE sin gastroparesia y su uso prolongado causa discinesia tardía.', 'El misoprostol es un análogo de prostaglandina abortivo, contraindicado en el embarazo, y no trata la ERGE.', 'El bicarbonato de sodio puede causar alcalosis metabólica y sobrecarga de sodio, por lo que se evita en el embarazo.'], ref: 'Harrison 21e · ACG 2022 ERGE' },
    { topic: 'erge', subj: 'gastro', id: 'erge-22', dif: 3, stem: 'Mujer de 72 años con ERGE a la que hace 9 meses otro médico indicó metoclopramida 10 mg antes de cada comida además de omeprazol 20 mg diarios; sigue con ambos. Desde hace 6 semanas presenta movimientos involuntarios de masticación, chasquido de labios y protrusión de la lengua. Afebril, sin rigidez ni bradicinesia; marcha normal. Mg 2.0 mg/dL y vitamina B12 normales. ¿Cuál es la complicación más probable?', opts: ['Hipomagnesemia por el uso prolongado de omeprazol', 'Síndrome neuroléptico maligno por la metoclopramida', 'Neuropatía por déficit de vitamina B12 inducido por IBP', 'Parkinsonismo inducido por la metoclopramida', 'Discinesia tardía por bloqueo de receptores D2'], ans: 4,
      exp: 'Movimientos orolinguales involuntarios tras meses de metoclopramida en una mujer mayor son discinesia tardía, por el bloqueo crónico de receptores D2; el riesgo crece con la edad y con más de 12 semanas de uso, y puede ser irreversible. Se suspende el fármaco. Por eso la metoclopramida no se recomienda en la ERGE sin gastroparesia.', why: ['El magnesio es normal, de 2.0 mg/dL; la hipomagnesemia daría temblor, calambres o arritmias, no discinesias orofaciales.', 'El síndrome neuroléptico maligno cursa con fiebre, rigidez y alteración mental; esta paciente está afebril y sin rigidez.', 'La vitamina B12 es normal, y su déficit da neuropatía sensitiva o mielopatía, no movimientos orofaciales involuntarios.', 'El parkinsonismo produce rigidez, bradicinesia y temblor de reposo, que no tiene; aquí los movimientos son hipercinéticos.', ''], ref: 'Alerta FDA 2009 · ACG 2022 ERGE' }
  ],

  compares: {
    'erge-eeo': {
      topic: 'erge', a: 'ERGE', b: 'Esofagitis eosinofílica',
      rows: [
        ['Paciente típico', 'Adulto con obesidad o hernia hiatal', 'Hombre joven con atopia (asma, rinitis)'],
        ['Síntoma clave', 'Pirosis y regurgitación', 'Disfagia e impactación de alimento'],
        ['Endoscopia', 'Erosiones distales (Los Ángeles)', 'Anillos, surcos y exudados blancos'],
        ['Biopsia', 'Inflamación; Barrett si hay metaplasia', '≥15 eosinófilos por campo de alto poder'],
        ['Tratamiento', 'IBP y medidas generales', 'IBP, budesonida deglutida, dieta o dupilumab']
      ]
    }
  },

  anims: {
    erge: {
      title: 'Del reflujo al Barrett',
      steps: [
        { cap: '<b>Barrera competente.</b> El esfínter esofágico inferior (EEI) está cerrado y solo se abre para dejar pasar el bolo. El diafragma lo abraza y refuerza la barrera: el ácido se queda en el estómago.',
          labels: [[80, 14, 'Esófago'], [80, 52, 'EEI'], [24, 55, 'Diafragma'], [112, 94, 'Ácido gástrico']] },
        { cap: '<b>Relajación transitoria y hernia hiatal.</b> El EEI se abre sin que haya deglución (el mecanismo más frecuente). Con hernia hiatal, el EEI sube al tórax, pierde el apoyo del diafragma y el ácido refluye al esófago.',
          labels: [[80, 8, 'Reflujo ácido'], [80, 26, 'EEI se relaja'], [80, 42, 'Hernia hiatal'], [24, 55, 'Diafragma']] },
        { cap: '<b>Esofagitis erosiva (Los Ángeles).</b> El ácido erosiona la mucosa. A: erosiones ≤5 mm · B: >5 mm sin unirse entre pliegues · C: confluyen en <75% de la circunferencia · D: ≥75%.',
          labels: [[22, 78, 'A ≤5 mm'], [61, 78, 'B >5 mm'], [100, 78, 'C <75%'], [139, 78, 'D ≥75%']] },
        { cap: '<b>Esófago de Barrett.</b> Con años de reflujo, el epitelio escamoso (rosa pálido) se reemplaza por epitelio columnar color salmón con células caliciformes: metaplasia intestinal ≥1 cm sobre la unión esofagogástrica. Es precursor de adenocarcinoma.',
          labels: [[80, 14, 'Epitelio escamoso'], [80, 56, 'Barrett (salmón)'], [80, 80, 'Células caliciformes'], [80, 108, 'Mucosa gástrica']] },
        { cap: '<b>Tratamiento.</b> El IBP bloquea la bomba H⁺/K⁺ ATPasa de la célula parietal: menos ácido y la mucosa cicatriza. La funduplicatura de Nissen envuelve el esófago distal con el fondo gástrico y rehace la barrera.',
          labels: [[40, 14, 'Menos ácido'], [40, 50, 'Bomba H⁺/K⁺ ✕'], [40, 104, 'IBP'], [120, 52, 'Nissen'], [120, 94, 'Estómago']] }
      ]
    }
  }
};
