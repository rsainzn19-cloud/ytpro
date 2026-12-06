// Tema 67 · Urgencias oncohematológicas y transfusión (Hematología, semana 11)
const T = { topic: 'urgonco', subj: 'hemato' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    urgonco: {
      hook: 'Fiebre con neutrófilos <500: hemocultivos y cefepime (o pip-tazo/meropenem) en <60 min. Lisis tumoral: hidratar + alopurinol (rasburicasa si alto riesgo, no en G6PD). Dolor de espalda en cáncer + déficit: dexametasona y RM urgente. Transfundir con Hb <7 (8 en cardiópatas); plaquetas <10 000 profilácticas.',
      nn: [], yt: 'febrile neutropenia tumor lysis syndrome spinal cord compression transfusion reactions',
      video: [
        { ch: 'Neutropenia febril', sc: [
          { v: { k: 'title', t: 'Urgencias oncohematológicas', s: 'Semana 11 · Hematología' },
            say: 'Semana once de Hematología: las urgencias oncohematológicas y la medicina transfusional. Son situaciones en las que el reloj manda: la neutropenia febril, la lisis tumoral, la leucostasis, la compresión medular, la vena cava superior, y las decisiones de transfundir y sus reacciones.' },
          { v: { k: 'case', t: 'Fiebre en quimioterapia', p: { name: 'Sra. Mónica', age: 52, sex: 'M', skin: '#E2B08A', hair: '#3A2A1E', gown: '#FF8FD0' }, text: 'Cáncer de mama, día 10 del segundo ciclo de quimioterapia. Fiebre de 38.6 desde hace 2 horas, escalofríos. Catéter puerto.', vit: { T: '38.6', FC: '112', PA: '104/66', Neutros: '220' } },
            say: 'La señora Mónica tiene cincuenta y dos años y cáncer de mama. Está en el día diez de su segundo ciclo de quimioterapia y desde hace dos horas tiene fiebre de treinta y ocho punto seis con escalofríos. Tiene un catéter puerto. Sus neutrófilos son de doscientos veinte y su hemoglobina de diez punto seis.' },
          { v: { k: 'mech', t: 'Sin neutrófilos: la puerta abierta',
              nodes: [{ id: 'qt', l: 'Quimioterapia', ic: 'syringe', at: [0, 0] }, { id: 'neu', l: 'Neutros 220', ic: 'immune', st: 'down', at: [1, 0] },
                { id: 'cat', l: 'Catéter y boca', ic: 'catheter', at: [0, 1] }, { id: 'bac', l: 'Bacteriemia', ic: 'bacteria', st: 'bad', at: [1, 1] },
                { id: 'fie', l: 'Solo fiebre', ic: 'gauge', st: 'up', at: [2, 0] }, { id: 'sep', l: 'Sepsis', ic: 'heart', st: 'bad', at: [2, 2] }],
              links: [['qt', 'neu'], ['neu', 'bac'], ['cat', 'bac'], ['bac', 'fie'], ['bac', 'sep']],
              beats: ['qt', 'neu', 'cat', 'bac', 'fie', 'sep'],
              block: { at: 'bac', by: 'Cefepime en <60 min', ic: 'syringe' } },
            say: 'La quimioterapia de Mónica ataca a las células que se dividen rápido, y en la médula eso incluye a los neutrófilos. Hacia el día diez llega el punto más bajo: Mónica tiene solo doscientos veinte neutrófilos. Mientras tanto, las bacterias de la piel, del intestino y del catéter puerto encuentran la puerta abierta. Sin neutrófilos nadie las detiene, y pasan a la sangre: bacteriemia. Como el pus está hecho de neutrófilos, no hay pus ni infiltrado claro: la fiebre es la única señal. En horas, la bacteriemia puede volverse choque séptico; Mónica ya tiene ciento doce de frecuencia. Por eso un antibiótico antipseudomonas, como el cefepime, entra en menos de sesenta minutos, sin esperar estudios.' },
          { v: { k: 'range', t: 'Neutrófilos', unit: '/µL', min: 0, max: 6000,
              bands: [[500, 'Grave', 'bad'], [1000, 'Moderada', 'warn'], [1500, 'Leve', 'warn'], [6000, 'Normal', 'ok']],
              stops: [3000, 1200, 700, 220], at: [0, 1, 2, 3] },
            say: 'Lo normal es tener más de mil quinientos neutrófilos por microlitro. De mil a mil quinientos es neutropenia leve. De quinientos a mil es moderada; si se espera que baje de quinientos, ya cuenta para neutropenia febril. Menos de quinientos es grave: Mónica tiene doscientos veinte. Con fiebre de treinta y ocho punto tres una vez, o de treinta y ocho sostenida una hora, es neutropenia febril.' },
          { v: { k: 'flow', t: 'Primera hora', steps: ['Hemocultivos: periférico y del catéter', 'Cefepime, pip-tazo o meropenem', '+ vancomicina si: catéter infectado, piel, neumonía, choque, MRSA', 'Sin choque: no agregar vancomicina de rutina', 'MASCC 21 o más: considerar manejo ambulatorio'] },
            say: 'En la primera hora: hemocultivos, uno periférico y otro del catéter, y un betalactámico antipseudomonas: cefepime, piperacilina con tazobactam o meropenem. Se agrega vancomicina solo si hay infección del catéter o de piel, neumonía, choque o colonización por estafilococo resistente. Con riesgo bajo por la escala MASCC, de veintiuno o más, se puede valorar manejo oral ambulatorio.' },
          { v: { k: 'list', t: 'Si la fiebre persiste', items: ['4 a 7 días con fiebre: buscar hongos', 'TC de tórax, galactomanano', 'Antifúngico: voriconazol o equinocandina', 'Retirar catéter si S. aureus, Candida, Pseudomonas', 'Filgrastim no de rutina en el tratamiento'] },
            say: 'Si la fiebre sigue de cuatro a siete días con antibiótico, busca hongos con tomografía de tórax y galactomanano, e inicia antifúngico. Retira el catéter si crece estafilococo dorado, Candida o pseudomonas. El filgrastim se usa para prevenir, no de rutina para tratar.' },
          { v: { k: 'quiz', q: 'Mónica: neutrófilos 220 y fiebre. ¿Qué haces en la primera hora?', opts: ['Radiografía y EGO, luego decidir', 'Hemocultivos y cefepime ya', 'Paracetamol y vigilar la curva'], a: 1 },
            say: 'Pausa. Mónica tiene neutrófilos de doscientos veinte y fiebre. ¿Qué haces en la primera hora?',
            exp: 'Hemocultivos y cefepime, o piperacilina con tazobactam, en menos de sesenta minutos. No se espera ningún estudio para dar el antibiótico.' }
        ] },
        { ch: 'Lisis tumoral y leucostasis', sc: [
          { v: { k: 'mech', t: 'Lisis tumoral: la célula rota suelta todo',
              nodes: [{ id: 'lis', l: 'Células rotas', ic: 'cell', st: 'bad', at: [0, 1] }, { id: 'k', l: 'Potasio alto', ic: 'k', st: 'up', at: [1, 0] },
                { id: 'arr', l: 'Arritmia', ic: 'heart', st: 'bad', at: [2, 0] }, { id: 'p', l: 'Fósforo alto', ic: 'crystal', st: 'up', at: [1, 1] },
                { id: 'ca', l: 'Calcio bajo', ic: 'ca', st: 'down', at: [2, 1] }, { id: 'uric', l: 'Ácido úrico', ic: 'acid', st: 'up', at: [1, 2] },
                { id: 'lra', l: 'Riñón tapado', ic: 'kidney', st: 'bad', at: [2, 2] }],
              links: [['lis', 'k'], ['k', 'arr'], ['lis', 'p'], ['p', 'ca'], ['lis', 'uric'], ['uric', 'lra'], ['p', 'lra']],
              beats: ['lis', 'k', 'arr', 'p', 'ca', 'uric', 'lra'],
              block: { at: 'lis>uric', by: 'Alopurinol o rasburicasa', ic: 'pill' } },
            say: 'En un tumor que crece muy rápido, como el linfoma de Burkitt o una leucemia con muchos blastos, la quimioterapia rompe millones de células en pocas horas. Cada célula rota suelta su potasio, y el potasio de la sangre se dispara. El potasio alto altera el corazón: arritmias que pueden matar. También sueltan fósforo, que dentro de la célula abunda. El fósforo atrapa al calcio y lo baja: calambres, tetania y convulsiones. Sus ácidos nucleicos se degradan hasta ácido úrico. El ácido úrico y el fosfato de calcio cristalizan en los túbulos y tapan el riñón: lesión renal aguda. Por eso se hidrata con dos a tres litros por metro cuadrado al día y se da alopurinol, o rasburicasa si el riesgo es alto.' },
          { v: { k: 'predict', q: 'Lisis tumoral con calcio de 6.8 sin síntomas. ¿Repones calcio?', opts: ['Sí, IV en bolo', 'No reponerlo', 'Sí, por vía oral'], a: 1,
              then: { k: 'mech', t: 'Calcio contra fósforo alto: cristales',
                nodes: [{ id: 'cai', l: 'Calcio IV', ic: 'ca', st: 'up', at: [0, 0] }, { id: 'p', l: 'Fósforo alto', ic: 'crystal', st: 'up', at: [0, 1] },
                  { id: 'cr', l: 'Fosfato de Ca', ic: 'crystal', st: 'bad', at: [1, 0] }, { id: 'ren', l: 'Riñón', ic: 'kidney', st: 'bad', at: [2, 0] },
                  { id: 'cor', l: 'Corazón', ic: 'heart', st: 'bad', at: [2, 1] }],
                links: [['cai', 'cr'], ['p', 'cr'], ['cr', 'ren'], ['cr', 'cor']],
                beats: ['cai', 'p', 'cr', ['ren', 'cor']] } },
            say: 'Predice. Un paciente con lisis tumoral tiene calcio de seis punto ocho y ningún síntoma. ¿Le repones calcio?',
            exp: 'No: si no hay síntomas, el calcio no se repone. El fósforo está altísimo y atrapa al calcio que entra. Juntos forman cristales de fosfato de calcio. Esos cristales se depositan en el riñón y empeoran la lesión renal, y también en otros tejidos, como el corazón. Solo se da calcio si hay tetania, convulsiones o arritmia.' },
          { v: { k: 'vs', tab: 1, t: 'Lisis tumoral: prevención según el riesgo', rows: [['Bajo', 'Hidratación + alopurinol', '—'], ['Intermedio', 'Hidratación + alopurinol', 'Vigilar labs c/8–12 h'], ['Alto', 'Hidratación + rasburicasa', 'NO en déficit de G6PD'], ['Establecido', 'Rasburicasa, corregir K, diálisis si falla', 'No dar calcio si no hay síntomas']] },
            say: 'La prevención depende del riesgo: hidratación intensa con alopurinol en riesgo bajo e intermedio, y rasburicasa en riesgo alto. La rasburicasa degrada el ácido úrico de inmediato, pero en el déficit de G6PD causa hemólisis. Si la lisis ya está establecida, se corrige el potasio y se dializa si hace falta. Ya no se alcaliniza la orina.' },
          { v: { k: 'predict', q: 'LMA con 150 000 blastos, disnea y Hb 6.5. ¿Transfundes eritrocitos ya?', opts: ['Sí, dos unidades', 'No, bajar blastos', 'Sí, una unidad'], a: 1,
              then: { k: 'mech', t: 'Leucostasis: sangre llena de blastos',
                nodes: [{ id: 'bla', l: 'Blastos', ic: 'cell', st: 'up', at: [0, 0] }, { id: 'vis', l: 'Sangre espesa', ic: 'fluid', st: 'up', at: [1, 0] },
                  { id: 'pul', l: 'Hipoxemia', ic: 'lung', st: 'bad', at: [2, 0] }, { id: 'cer', l: 'Confusión', ic: 'brain', st: 'bad', at: [2, 1] },
                  { id: 'tra', l: 'Transfundir', ic: 'rbc', st: 'up', at: [0, 1] }],
                links: [['bla', 'vis'], ['vis', 'pul'], ['vis', 'cer'], ['tra', 'vis']],
                beats: ['bla', 'vis', ['pul', 'cer'], 'tra'],
                block: { at: 'bla', by: 'Hidroxiurea o inducción', ic: 'pill' } } },
            say: 'Predice. Un paciente con leucemia mieloide aguda tiene ciento cincuenta mil blastos, falta de aire y hemoglobina de seis punto cinco. ¿Le transfundes eritrocitos ya?',
            exp: 'No todavía: los blastos, grandes y rígidos, ya son más de cien mil. Con tantos, la sangre se vuelve espesa y lenta, y eso es la leucostasis. Los blastos se atoran en los capilares del pulmón y del cerebro: hipoxemia, confusión y alteraciones visuales. Si agregas glóbulos rojos, la sangre se espesa todavía más. Primero se bajan los blastos con hidroxiurea o con la inducción, y luego se transfunde si hace falta.' }
        ] },
        { ch: 'Compresión y obstrucción', sc: [
          { v: { k: 'organ', t: 'Dónde aprieta la metástasis', scale: 2, ids: ['posterior-longitudinal-ligament', 'ligamenta-flava', 'thoracic-intervertebral-discs'], ls: ['Pared anterior del canal', 'Ligamento amarillo: atrás', 'Disco: respetado'] },
            say: 'Ahora imagina que Mónica, con cáncer de mama, llega meses después con dolor de espalda nuevo. La metástasis crece en el cuerpo de la vértebra y empuja hacia atrás, por la pared anterior del canal, contra la médula. Por detrás, el ligamento amarillo cierra el canal: la médula no tiene a dónde escapar. El disco se respeta: un disco destruido con fiebre sugiere infección, no tumor.' },
          { v: { k: 'mech', t: 'Compresión medular: el reloj corre',
              nodes: [{ id: 'met', l: 'Metástasis', ic: 'bone', st: 'bad', at: [0, 0] }, { id: 'dol', l: 'Dolor nuevo', ic: 'gauge', st: 'up', at: [0, 1] },
                { id: 'ede', l: 'Edema medular', ic: 'fluid', st: 'up', at: [1, 0] }, { id: 'isq', l: 'Isquemia', ic: 'vessel', st: 'bad', at: [2, 0] },
                { id: 'def', l: 'Debilidad', ic: 'muscle', st: 'bad', at: [2, 1] }, { id: 'esf', l: 'Esfínteres', ic: 'kidney', st: 'bad', at: [2, 2] }],
              links: [['met', 'dol'], ['met', 'ede'], ['ede', 'isq'], ['isq', 'def'], ['def', 'esf']],
              beats: ['met', 'dol', 'ede', 'isq', 'def', 'esf'],
              block: [{ at: 'ede', by: 'Dexametasona IV', ic: 'syringe' }, { at: 'met', by: 'Radioterapia o cirugía', ic: 'scalpel' }] },
            say: 'La metástasis puede venir de mama, pulmón, próstata, riñón o mieloma, y crece en el cuerpo vertebral. Lo primero es dolor de espalda nuevo, que empeora acostado: ahí ya hay que actuar. Al apretar la médula, el tumor le causa edema, y la médula se hincha dentro de un canal que no cede. El edema aprieta los vasos y la médula se queda sin sangre: isquemia. Aparecen debilidad de piernas y un nivel sensitivo. Al final se pierden los esfínteres, y una paraplejía establecida rara vez se recupera. La dexametasona intravenosa, de inmediato, desinflama la médula y gana tiempo mientras se hace resonancia de toda la columna. La radioterapia o la cirugía descompresiva quitan la causa; el pronóstico depende de si todavía camina al diagnóstico.' },
          { v: { k: 'list', t: 'Síndrome de vena cava superior', items: ['Edema de cara y brazos, plétora', 'Venas colaterales en tórax', 'Peor al agacharse', 'Cáncer de pulmón y linfoma', 'Biopsia antes de esteroide si es linfoma probable'] },
            say: 'El síndrome de vena cava superior da edema de cara y brazos, plétora y venas colaterales en el tórax, peor al agacharse. Lo causan sobre todo el cáncer de pulmón y los linfomas. Salvo que haya estridor o edema cerebral, primero se obtiene biopsia, porque el esteroide puede borrar el diagnóstico de un linfoma; luego se trata la causa o se coloca un stent.' },
          { v: { k: 'tip', kind: 'trap', t: 'Paciente con cáncer y dolor de espalda: no esperes el déficit neurológico. Dexametasona y RM urgente.' },
            say: 'Trampa: esperar a que aparezca debilidad. En un paciente con cáncer, el dolor de espalda nuevo ya justifica dexametasona y resonancia urgente.' }
        ] },
        { ch: 'Transfusión', sc: [
          { v: { k: 'range', t: 'Hemoglobina: ¿transfundir?', unit: 'g/dL', min: 4, max: 14,
              bands: [[7, 'Transfundir', 'bad'], [8, 'Solo cardiópata', 'warn'], [14, 'No transfundir', 'ok']],
              stops: [6.2, 7.5, 10.6] },
            say: 'En un paciente estable, se transfunden eritrocitos con hemoglobina menor de siete gramos por decilitro. Entre siete y ocho, solo si tiene cardiopatía o va a cirugía cardiaca u ortopédica. Mónica tiene diez punto seis: aunque esté en quimioterapia, no se transfunde.' },
          { v: { k: 'vs', tab: 1, t: 'Cuándo transfundir cada componente', rows: [['Eritrocitos', 'Hb menor de 7 (8 en cardiópatas o cirugía cardiaca)', 'Cada unidad sube 1 g/dL'], ['Plaquetas', 'Menor de 10 000 profiláctico; menor de 50 000 con sangrado o cirugía', 'No en PTT ni HIT'], ['Plasma fresco', 'Sangrado con TP o TTPa alargados', 'No para corregir un INR sin sangrado'], ['Crioprecipitado', 'Fibrinógeno menor de 150 con sangrado', 'CID, LPA']] },
            say: 'Cada unidad de eritrocitos sube cerca de un gramo. Plaquetas de forma profiláctica con menos de diez mil, o menos de cincuenta mil si sangra o va a cirugía; no se transfunden en púrpura trombocitopénica trombótica ni en trombocitopenia por heparina. Plasma fresco solo si sangra con tiempos alargados. Y crioprecipitado si el fibrinógeno baja de ciento cincuenta con sangrado.' },
          { v: { k: 'vs', tab: 1, t: 'Reacciones transfusionales: pista y manejo', rows: [['Hemolítica (ABO)', 'Fiebre, dolor lumbar, orina oscura', 'Suspender ya'], ['Febril', 'Fiebre aislada', 'Paracetamol'], ['Alérgica', 'Urticaria; anafilaxia si déficit IgA', 'Antihistamínico, epinefrina'], ['TRALI', 'Edema no cardiogénico en 6 h', 'Soporte'], ['TACO', 'Edema con HTA, sobrecarga', 'Diurético']] },
            say: 'Las reacciones. Hemolítica aguda por error ABO: en minutos, fiebre, dolor lumbar, hipotensión y orina oscura; se suspende la transfusión. Febril no hemolítica: fiebre aislada, la más común. Alérgica: urticaria; y anafilaxia en déficit de IgA. TRALI: hipoxemia con edema pulmonar no cardiogénico en las primeras seis horas, sin sobrecarga. Y TACO: edema por sobrecarga, con hipertensión y péptido natriurético alto, que mejora con diurético.' },
          { v: { k: 'quiz', q: 'A los 10 minutos de transfundir: fiebre, dolor lumbar, hipotensión y orina oscura. ¿Qué haces primero?', opts: ['Paracetamol y seguir más lento', 'Suspender la transfusión ya', 'Furosemida y seguir transfundiendo'], a: 1 },
            say: 'Pausa. A los diez minutos de iniciar una transfusión, el paciente tiene fiebre, dolor lumbar, hipotensión y orina oscura. ¿Qué haces primero?',
            exp: 'Suspender la transfusión de inmediato: es una reacción hemolítica aguda, casi siempre por error ABO. Mantén la vía con salina, da líquidos para proteger el riñón, verifica identidad y unidad, y pide Coombs directo, LDH, bilirrubina y haptoglobina.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Mónica: final del caso', items: ['Hemocultivos y cefepime a los 35 minutos', 'Catéter limpio: sin vancomicina', 'Día 2: afebril; neutrófilos subiendo', 'Hemocultivos negativos', 'Filgrastim profiláctico en el siguiente ciclo'] },
            say: 'A Mónica le toman hemocultivos y recibe cefepime a los treinta y cinco minutos. El catéter no tiene datos de infección y no está en choque, así que no se agrega vancomicina. Al segundo día está sin fiebre y sus neutrófilos se recuperan. Los hemocultivos salen negativos, y en el siguiente ciclo recibirá filgrastim profiláctico.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Rasburicasa en déficit de G6PD: hemólisis y metahemoglobinemia. Mide G6PD antes si hay riesgo.' },
            say: 'Perla: la rasburicasa causa hemólisis y metahemoglobinemia en el déficit de G6PD. Si hay riesgo, mide la enzima antes de darla.' },
          { v: { k: 'mnemo', t: 'Neutropenia febril: antibiótico <60 min · Lisis: agua + alopurinol (o rasburicasa) · Espalda + cáncer: dexa + RM', d: 'Transfundir Hb <7 (8 cardiópatas), plaquetas <10 000. Reacción hemolítica: suspender ya.' },
            say: 'Llévate tres reflejos: neutropenia febril, antibiótico en menos de una hora; lisis, agua y alopurinol o rasburicasa; dolor de espalda con cáncer, dexametasona y resonancia. Ahora practica en la guardia de Mónica y en el algoritmo de transfusión del taller.' }
        ] }
      ],
      sections: [
        { h: 'Neutropenia febril', html: `
<ul>
<li>Definición: neutrófilos <b>&lt;500/µL</b> (o &lt;1000 con descenso esperado a &lt;500) + T <b>≥38.3 °C</b> una vez o ≥38.0 °C sostenida 1 h. Pocos signos inflamatorios (sin pus, sin infiltrado).</li>
<li>Evaluación: hemocultivos (periférico + cada lumen del catéter), EGO/urocultivo, Rx de tórax, cultivos dirigidos; <b>MASCC</b> (≥21 = bajo riesgo).</li>
<li>Empírico en <b>&lt;60 minutos</b>: <b>cefepime</b>, piperacilina-tazobactam o meropenem (o carbapenémico si BLEE). <b>Vancomicina</b> solo si: inestabilidad hemodinámica, infección del catéter o de piel/tejidos blandos, neumonía, colonización por MRSA, mucositis grave con quinolona previa.</li>
<li>Bajo riesgo (MASCC ≥21, adherente, cerca del hospital): amoxicilina-clavulanato + ciprofloxacino oral.</li>
<li>Fiebre persistente 4–7 días: TC de tórax, galactomanano/β-D-glucano → antifúngico (voriconazol, equinocandina, anfotericina liposomal).</li>
<li>Prevención: <b>G-CSF</b> (filgrastim) si el riesgo de neutropenia febril del esquema es ≥20 %; profilaxis con quinolona en neutropenia profunda prolongada.</li>
</ul>` },
        { h: 'Síndrome de lisis tumoral', html: `
<ul>
<li>Tumores de alta proliferación o gran carga: Burkitt, LLA, LMA con leucocitos altos, LDCBG voluminoso; venetoclax en LLC.</li>
<li><b>Cairo-Bishop</b> de laboratorio (≥2, de 3 días antes a 7 después del tratamiento): ácido úrico ≥8, K ≥6, fósforo ≥4.5, calcio ≤7 mg/dL. Clínico: + creatinina ≥1.5 × LSN, arritmia o convulsión.</li>
<li>Prevención: <b>hidratación</b> (2–3 L/m²/día, uresis ≥80–100 mL/m²/h) + <b>alopurinol</b>; <b>rasburicasa</b> en alto riesgo o ácido úrico alto (<b>contraindicada en déficit de G6PD</b>). No alcalinizar la orina.</li>
<li>Tratamiento: manejo de hiperkalemia, fosfato bajo en dieta y quelantes, no reponer calcio si no hay síntomas; <b>hemodiálisis</b> si hay oliguria, hiperkalemia o hiperfosfatemia refractarias.</li>
</ul>` },
        { h: 'Otras urgencias', html: `
<ul>
<li><b>Leucostasis</b> (blastos &gt;50–100 mil; LMA, LMC en crisis): disnea, hipoxemia, infiltrados, alteración neurológica, priapismo. Citorreducción urgente (hidroxiurea, inducción; leucoaféresis en casos selectos). Evitar transfundir eritrocitos.</li>
<li><b>Compresión medular</b> (pulmón, mama, próstata, mieloma, riñón): dolor de espalda nuevo → debilidad, nivel sensitivo, esfínteres. <b>Dexametasona IV</b> (16 mg al día; indispensable si ya hay síntomas o signos neurológicos, NICE 2023) + <b>RM de toda la columna</b> urgente → radioterapia o cirugía descompresiva.</li>
<li><b>Síndrome de vena cava superior</b> (pulmón, linfoma): edema facial y de brazos, colaterales, peor al agacharse. Biopsia antes de esteroide si se sospecha linfoma (salvo estridor o edema cerebral); stent endovascular; tratar la causa.</li>
<li><b>Hipercalcemia maligna</b> (ver tema Calcio): salina, calcitonina, zoledronato/denosumab.</li>
<li><b>Hiperviscosidad</b> (Waldenström, mieloma IgA): plasmaféresis.</li>
<li><b>CID</b> en LPA: ATRA ya + crioprecipitado y plaquetas.</li>
</ul>` },
        { h: 'Indicaciones de transfusión', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Componente</th><th>Umbral</th><th>Notas</th></tr>
<tr><td>Concentrado eritrocitario</td><td><b>Hb &lt;7</b> (estable); &lt;7.5 en cirugía cardiaca; &lt;8 en cardiopatía previa o cirugía ortopédica; &lt;10 en el infarto agudo (AABB 2025)</td><td>1 unidad ↑ Hb ~1 g/dL. Una unidad a la vez y reevaluar</td></tr>
<tr><td>Plaquetas</td><td><b>&lt;10 000</b> profiláctico; &lt;20 000 con fiebre/procedimiento menor; &lt;50 000 con sangrado o cirugía mayor; &lt;100 000 en neurocirugía</td><td>Evitar en PTT y HIT; en PTI solo si sangrado grave</td></tr>
<tr><td>Plasma fresco congelado</td><td>Sangrado con TP/TTPa &gt;1.5 × o transfusión masiva</td><td>No para revertir warfarina si hay CCP</td></tr>
<tr><td>Crioprecipitado</td><td>Fibrinógeno &lt;150 mg/dL con sangrado</td><td>CID, LPA, hemorragia obstétrica</td></tr>
</table></div>
<ul><li>Productos irradiados (trasplante, Hodgkin, análogos de purina: evitan EICH asociada a transfusión); leucorreducidos (menos reacciones febriles y CMV); lavados (déficit de IgA con anafilaxia previa).</li></ul>` },
        { h: 'Reacciones transfusionales', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Reacción</th><th>Tiempo y clínica</th><th>Manejo</th></tr>
<tr><td><b>Hemolítica aguda</b> (ABO)</td><td>Minutos: fiebre, escalofríos, dolor lumbar/torácico, hipotensión, hemoglobinuria, CID</td><td><b>Suspender</b>, salina, verificar identidad, Coombs directo, LDH, haptoglobina; diuresis</td></tr>
<tr><td>Febril no hemolítica</td><td>1–6 h: fiebre aislada (citocinas de leucocitos)</td><td>Suspender, descartar hemólisis; paracetamol; leucorreducción</td></tr>
<tr><td>Alérgica / anafiláctica</td><td>Urticaria / hipotensión y broncoespasmo (déficit de IgA)</td><td>Antihistamínico / epinefrina; productos lavados o de donador IgA−</td></tr>
<tr><td><b>TRALI</b></td><td>&lt;6 h: hipoxemia, edema pulmonar bilateral <b>no cardiogénico</b>, fiebre, hipotensión</td><td>Soporte ventilatorio; sin diuréticos</td></tr>
<tr><td><b>TACO</b></td><td>&lt;12 h: edema por sobrecarga, <b>HTA</b>, BNP alto</td><td>Diurético, transfundir lento</td></tr>
<tr><td>Hemolítica tardía</td><td>3–10 días: anemia, ictericia (aloanticuerpos)</td><td>Coombs; anticuerpos irregulares</td></tr>
<tr><td>Sepsis por contaminación</td><td>Fiebre alta, choque (sobre todo plaquetas)</td><td>Suspender, cultivos, antibiótico</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Quimioterapia + fiebre + neutrófilos 300 → <b>cefepime</b> (o pip-tazo/meropenem) en &lt;1 h.</li>
<li>Burkitt al día 2 de tratamiento: K 6.8, fósforo alto, calcio bajo, creatinina en ascenso → <b>lisis tumoral</b>.</li>
<li>Paciente con déficit de G6PD y lisis → <b>no rasburicasa</b>.</li>
<li>Cáncer de próstata con dolor dorsal nuevo y debilidad de piernas → <b>dexametasona + RM urgente</b>.</li>
<li>Disnea e hipoxemia a las 2 h de transfundir plasma, con PVC normal y sin HTA → <b>TRALI</b>; con HTA y edema → <b>TACO</b>.</li>
<li>Anafilaxia al transfundir en paciente con déficit de IgA → productos lavados.</li>
<li>Paciente estable con Hb 7.8 sin cardiopatía → <b>no transfundir</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Neutropenia febril <60 min · Lisis: agua + alopurinol · Espalda + cáncer: dexa + RM', d: 'Transfundir Hb <7 (8 cardiópatas), plaquetas <10 000. Reacción hemolítica: suspender ya. TRALI no cardiogénico; TACO con HTA.' },
      pearl: 'En neutropenia febril no hay pus ni infiltrados claros: la fiebre puede ser el único signo de una sepsis grave. El antibiótico no espera estudios.',
      trap: 'Rasburicasa en déficit de G6PD (hemólisis y metahemoglobinemia); transfundir plaquetas en PTT o HIT; y reponer calcio asintomático en lisis tumoral (precipita con el fósforo).',
      guide: [
        'IDSA/ASCO 2018: betalactámico antipseudomonas en <60 min; vancomicina solo con indicaciones específicas; manejo ambulatorio en bajo riesgo (MASCC ≥21).',
        'AABB 2023: umbral restrictivo de Hb 7 g/dL en adultos estables (7.5 en cirugía cardiaca; 8 en cirugía ortopédica o cardiopatía preexistente). AABB 2025: en el infarto agudo con anemia, estrategia liberal (transfundir con Hb <10).',
        'Tu guía de Hemato (Ximena) solo cubre anemias; este tema sigue guías internacionales. Si tu profesor tiene diapositivas, compártelas y ajusto los puntos.'
      ],
      refs: [
        'Taplitz RA, et al. Outpatient management of fever and neutropenia: ASCO/IDSA guideline update. J Clin Oncol 2018.',
        'Freifeld AG, et al. Clinical practice guideline for antimicrobial agents in neutropenic patients with cancer (IDSA). Clin Infect Dis 2011.',
        'Cairo MS, Bishop M. Tumour lysis syndrome: new therapeutic strategies and classification. Br J Haematol 2004.',
        'Carson JL, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA 2023.',
        'Lewis MA, et al. Metastatic spinal cord compression. BMJ 2016.'
      ]
    }
  },

  cards: [
    ['Neutropenia febril', 'Neutrófilos <500 + T ≥38.3 °C (o ≥38 por 1 h)'],
    ['Antibiótico en neutropenia febril', 'Cefepime, pip-tazo o meropenem en <60 min'],
    ['Cuándo agregar vancomicina', 'Choque, catéter/piel infectados, neumonía, MRSA'],
    ['Fiebre neutropénica 4–7 días', 'Buscar hongos: TC, galactomanano; antifúngico'],
    ['Lisis tumoral: laboratorio', 'K, fósforo y ácido úrico altos; calcio bajo'],
    ['Prevención de lisis tumoral', 'Hidratación + alopurinol; rasburicasa si alto riesgo'],
    ['Contraindicación de rasburicasa', 'Déficit de G6PD'],
    ['Leucostasis', 'Blastos muy altos: disnea, hipoxemia, confusión → citorreducción'],
    ['Compresión medular maligna', 'Dexametasona IV + RM de toda la columna urgente'],
    ['Vena cava superior', 'Pulmón y linfoma; biopsia antes del esteroide'],
    ['Umbral de transfusión de eritrocitos', 'Hb <7 (8 en cardiópatas)'],
    ['Plaquetas profilácticas', '<10 000'],
    ['Reacción hemolítica aguda', 'Fiebre, dolor lumbar, hipotensión, hemoglobinuria: suspender ya'],
    ['TRALI vs TACO', 'TRALI: edema no cardiogénico, sin HTA; TACO: sobrecarga con HTA y BNP alto'],
    ['Anafilaxia transfusional', 'Déficit de IgA: productos lavados'],
    ['Productos irradiados', 'Prevenir EICH transfusional (trasplante, Hodgkin)']
  ],

  questions: [
    q({ id: 'urgonco-01', dif: 1, stem: 'Paciente en quimioterapia con fiebre de 38.6 y neutrófilos de 220. ¿Conducta inicial?', opts: ['Esperar hemocultivos antes de dar antibiótico', 'Hemocultivos y cefepime en la primera hora', 'Paracetamol y vigilar la curva térmica', 'Filgrastim SC diario como única medida', 'Vancomicina IV como monoterapia'], ans: 1,
      exp: 'Neutropenia febril (fiebre ≥38.3 °C, o ≥38 °C sostenida, con neutrófilos <500): hemocultivos y betalactámico antipseudomonas como cefepime, piperacilina-tazobactam o meropenem en la primera hora.', why: ['Retrasar el antibiótico hasta tener cultivos aumenta la mortalidad; se toman hemocultivos y se inicia en la primera hora.', '', 'Bajar la fiebre sin antibiótico oculta una posible sepsis por gramnegativos, que en neutropenia progresa en horas.', 'El G-CSF no trata la infección; a lo sumo complementa al antibiótico en casos de alto riesgo, nunca lo sustituye.', 'La vancomicina no cubre gramnegativos como Pseudomonas, que son la principal amenaza en la neutropenia febril.'], ref: 'IDSA/ASCO 2018' }),
    q({ id: 'urgonco-02', dif: 2, stem: 'En neutropenia febril, ¿cuándo se agrega vancomicina?', opts: ['En todo paciente desde el inicio', 'Choque, infección de catéter o piel, o neumonía', 'Si la fiebre supera 39 °C o persiste más de 48 horas', 'Si los neutrófilos son menores de 100/µL', 'Si hay dolor abdominal y diarrea (tiflitis)'], ans: 1,
      exp: 'La vancomicina no es de rutina: se agrega con inestabilidad hemodinámica, sospecha de infección de catéter, piel o tejidos blandos, neumonía, colonización por MRSA o hemocultivo con cocos grampositivos.', why: ['La vancomicina de rutina no reduce la mortalidad y aumenta la nefrotoxicidad y la resistencia bacteriana.', '', 'La fiebre alta o persistente sola no indica vancomicina; obliga a buscar otro foco o una infección fúngica.', 'La neutropenia profunda aumenta el riesgo general, pero no justifica por sí sola cubrir grampositivos resistentes.', 'La tiflitis requiere cobertura de gramnegativos y anaerobios, como piperacilina-tazobactam o meropenem, no vancomicina IV.'], ref: 'IDSA 2011' }),
    q({ id: 'urgonco-03', dif: 2, stem: 'Neutropenia febril con fiebre que persiste 6 días a pesar de cefepime. ¿Qué agregas a tu estudio?', opts: ['Hemocultivos de control y amikacina IV', 'TC de tórax, galactomanano y antifúngico', 'Cultivos de control y suspender antibióticos', 'Biometría diaria y doble dosis de filgrastim', 'Urocultivo y vancomicina empírica'], ans: 1,
      exp: 'Fiebre que persiste 4 a 7 días pese a betalactámico en neutropenia de alto riesgo sugiere infección fúngica invasiva: TC de tórax, galactomanano y antifúngico empírico o anticipado.', why: ['Repetir cultivos es razonable, pero un aminoglucósido no cubre hongos, la causa a buscar tras 4 a 7 días de fiebre.', '', 'Suspender antibióticos en un neutropénico febril es peligroso; se mantienen al menos hasta la recuperación de neutrófilos.', 'Más filgrastim no trata una infección fúngica invasiva, y la biometría no la busca; la fiebre persistente obliga a buscarla.', 'La vancomicina se agrega por indicaciones específicas de grampositivos, no por fiebre persistente aislada en un paciente estable.'], ref: 'IDSA 2011' }),
    q({ id: 'urgonco-04', dif: 2, stem: 'Al día 2 de quimioterapia por Burkitt: K 6.8, fósforo 8, Ca 6.6, ácido úrico 12 y creatinina en ascenso. ¿Diagnóstico?', opts: ['Hipoparatiroidismo agudo', 'Síndrome de lisis tumoral', 'Rabdomiólisis por estatina', 'Nefropatía por metotrexato', 'Insuficiencia suprarrenal aguda'], ans: 1,
      exp: 'Burkitt es el tumor con más riesgo de lisis: al iniciar quimioterapia la destrucción celular libera potasio, fósforo y ácido úrico, el fósforo atrapa al calcio y aparece lesión renal (criterios de Cairo-Bishop).', why: ['El hipoparatiroidismo da calcio bajo y fósforo alto, pero no hiperpotasemia ni ácido úrico de 12 al iniciar quimioterapia.', '', 'La rabdomiólisis puede dar un patrón similar, pero el contexto de Burkitt al iniciar quimioterapia apunta a lisis tumoral.', 'El metotrexato causa nefrotoxicidad, pero no libera el contenido celular que eleva potasio, fósforo y ácido úrico.', 'La insuficiencia suprarrenal causa hiperpotasemia con hiponatremia, pero no hiperfosfatemia, hipocalcemia ni hiperuricemia.'], ref: 'Cairo-Bishop' }),
    q({ id: 'urgonco-05', dif: 2, stem: 'Paciente de alto riesgo de lisis tumoral con déficit de G6PD. ¿Qué evitas?', opts: ['Alopurinol oral', 'Rasburicasa IV', 'Hidratación IV intensa', 'Febuxostat oral', 'Hemodiálisis'], ans: 1,
      exp: 'La rasburicasa convierte el ácido úrico en alantoína y genera peróxido de hidrógeno, que en el déficit de G6PD causa hemólisis y metahemoglobinemia; se busca el déficit antes de darla.', why: ['El alopurinol es seguro en el déficit de G6PD y es la opción para reducir la formación de ácido úrico.', '', 'La hidratación intensa es la base de la prevención de lisis tumoral y no tiene relación con la G6PD.', 'El febuxostat es una alternativa al alopurinol, por ejemplo en alergia, y no causa hemólisis por G6PD.', 'La hemodiálisis puede necesitarse en lisis grave con falla renal o hiperpotasemia refractaria; la G6PD no la contraindica.'], ref: 'Cairo-Bishop' }),
    q({ id: 'urgonco-06', dif: 3, stem: 'Lisis tumoral con calcio de 6.8 sin síntomas ni cambios en el ECG. ¿Repones calcio?', opts: ['Sí; gluconato de calcio IV en bolo', 'No; solo si hay síntomas o cambios en ECG', 'Sí; carbonato de calcio oral cada 8 h', 'No; salvo que el calcio baje de 6 mg/dL', 'Sí; calcitriol y calcio oral hasta normalizarlo'], ans: 1,
      exp: 'En la lisis tumoral la hipocalcemia es secundaria a la hiperfosfatemia: reponer calcio sin síntomas favorece que el fosfato de calcio precipite en riñón y tejidos; se trata el fósforo y solo se da gluconato si hay tetania, convulsiones o arritmia.', why: ['Dar calcio IV con fósforo alto favorece que el fosfato de calcio precipite en riñón y tejidos; se reserva para síntomas.', '', 'El calcio oral también eleva el producto calcio-fósforo y empeora la nefropatía por precipitación de fosfato de calcio.', 'La decisión no depende de una cifra sino de síntomas como tetania o convulsiones, o de cambios en el ECG.', 'El calcitriol aumenta la absorción de calcio y fósforo, elevando el producto calcio-fósforo y el riesgo de precipitación.'], ref: 'Cairo-Bishop' }),
    q({ id: 'urgonco-07', dif: 2, stem: 'LMA con 180 000 blastos, disnea, hipoxemia y confusión. ¿Diagnóstico y conducta?', opts: ['Neumonía; antibiótico de amplio espectro', 'Leucostasis; citorreducción urgente', 'TEP; anticoagulación con heparina', 'Edema pulmonar cardiogénico; furosemida IV', 'Lisis tumoral; rasburicasa'], ans: 1,
      exp: 'Blastos >100 000 con síntomas pulmonares o neurológicos es leucostasis, una urgencia: citorreducción inmediata con hidroxiurea o inducción (leucoféresis en casos seleccionados) y evitar transfundir eritrocitos, que aumentan la viscosidad.', why: ['Con 180 000 blastos, la hipoxemia y la confusión juntas se deben a blastos que obstruyen la microcirculación, no a una neumonía.', '', 'Con hiperleucocitosis de blastos, el cuadro pulmonar y neurológico simultáneo corresponde a leucostasis; anticoagular no reduce los blastos.', 'No hay datos de cardiopatía, y la furosemida no reduce los blastos que causan la hipoxemia y la confusión.', 'La lisis tumoral se manifiesta con alteraciones de potasio, fósforo, calcio y ácido úrico, no con hipoxemia y confusión.'], ref: 'NCCN' }),
    q({ id: 'urgonco-08', dif: 2, stem: 'Hombre con cáncer de próstata con dolor dorsal nuevo y debilidad de piernas. ¿Qué haces primero?', opts: ['Rx simple de columna lumbar y analgesia oral', 'Dexametasona IV y RM urgente de columna', 'Gammagrafía ósea en las próximas semanas', 'Opioide oral y RM de forma ambulatoria', 'Radioterapia empírica sin estudio de imagen'], ans: 1,
      exp: 'Cáncer con dolor dorsal nuevo y debilidad es compresión medular maligna hasta demostrar lo contrario: dexametasona IV y RM urgente de toda la columna (puede haber varios niveles); luego radioterapia o cirugía descompresiva.', why: ['La radiografía no muestra la compresión del canal medular y retrasa el diagnóstico de una urgencia neurológica.', '', 'La gammagrafía no evalúa el canal medular, y esperar semanas arriesga una paraplejia irreversible.', 'La analgesia es necesaria, pero la RM ambulatoria retrasa el diagnóstico; la debilidad obliga a estudiarla hoy.', 'La radioterapia es el tratamiento definitivo, pero se planea con la RM, que define niveles y descarta inestabilidad.'], ref: 'Lewis 2016' }),
    q({ id: 'urgonco-09', dif: 2, stem: 'Joven con masa mediastinal, edema facial y venas colaterales, sin estridor. ¿Qué haces antes del esteroide?', opts: ['Quimioterapia empírica con esquema CHOP', 'Biopsia de la masa mediastinal', 'Radioterapia empírica al mediastino', 'Colocar stent endovascular de inmediato', 'Trombólisis sistémica con alteplasa'], ans: 1,
      exp: 'El esteroide puede borrar el diagnóstico de linfoma; si no hay compromiso de vía aérea, biopsia primero.', why: ['Sin diagnóstico histológico no se puede elegir quimioterapia: el tipo de linfoma o tumor define el esquema.', '', 'La radioterapia empírica también altera la histología y no se justifica sin diagnóstico si la vía aérea está libre.', 'El stent se reserva para síndrome de cava grave con estridor, edema cerebral o compromiso hemodinámico.', 'La trombólisis solo se considera si la obstrucción se debe a un trombo, por ejemplo por catéter, no por compresión tumoral.'], ref: 'NCCN' }),
    q({ id: 'urgonco-10', dif: 1, stem: 'Umbral de Hb para transfundir a un adulto estable sin cardiopatía.', opts: ['<6 g/dL', '<9 g/dL', '<7 g/dL', '<10 g/dL', '<8 g/dL'], ans: 2,
      exp: 'En adultos hospitalizados estables se transfunde con Hb <7 g/dL (estrategia restrictiva, AABB 2023); <7.5 en cirugía cardiaca y <8 en cirugía ortopédica o enfermedad cardiovascular previa.', why: ['Esperar a 6 g/dL es demasiado restrictivo y expone a hipoxia tisular; el umbral validado es 7 g/dL.', 'Transfundir con 9 g/dL es una estrategia liberal: más exposición y riesgos sin mejores desenlaces que el umbral de 7.', '', 'La antigua regla de 10 g/dL se abandonó; los ensayos mostraron que la estrategia restrictiva es igual de segura.', 'El umbral de 8 g/dL se usa en cirugía ortopédica o enfermedad cardiovascular previa; este paciente no tiene cardiopatía.'], ref: 'AABB 2023' }),
    q({ id: 'urgonco-11', dif: 2, stem: 'Umbral de plaquetas para transfusión profiláctica en paciente estable sin sangrado.', opts: ['<100 000', '<50 000', '<10 000', '<5000', '<20 000'], ans: 2,
      exp: 'En el paciente estable con falla de producción (por ejemplo, por quimioterapia) la transfusión profiláctica de plaquetas se da con <10 000/µL; umbrales más altos antes de algunos procedimientos, <50 000 si sangra o va a cirugía mayor y <100 000 en neurocirugía.', why: ['Se busca más de 100 000 en neurocirugía o cirugía ocular, no como profilaxis en un paciente estable.', 'Se mantiene arriba de 50 000 con sangrado activo o cirugía mayor; aquí no hay ninguno de los dos.', '', 'Esperar a 5000 aumenta el riesgo de sangrado espontáneo grave; el corte profiláctico estudiado es 10 000.', 'Cifras como 20 000 se reservan para algunos procedimientos invasivos o mayor riesgo de sangrado; en el paciente estable basta 10 000.'], ref: 'AABB 2015' }),
    q({ id: 'urgonco-12', dif: 2, stem: 'A los 10 minutos de iniciar eritrocitos: fiebre, dolor lumbar, hipotensión y orina oscura. ¿Primer paso?', opts: ['Paracetamol y continuar a menor velocidad', 'Suspender la transfusión de inmediato', 'Furosemida IV y continuar la transfusión', 'Difenhidramina IV y reanudar', 'Tomar Coombs y esperar el resultado'], ans: 1,
      exp: 'Fiebre, dolor lumbar, hipotensión y orina oscura a minutos de iniciar eritrocitos es reacción hemolítica aguda (casi siempre por error ABO): suspender ya, dar salina, verificar la identidad del paciente y de la unidad y enviarla al banco.', why: ['Fiebre con dolor lumbar, hipotensión y orina oscura es hemólisis aguda; continuar la transfusión aumenta el daño.', '', 'La furosemida puede apoyar la diuresis después, pero primero hay que detener la transfusión incompatible.', 'El antihistamínico trata la reacción alérgica leve con urticaria, no una hemólisis aguda con hipotensión.', 'El Coombs directo forma parte del estudio, pero esperar su resultado mientras sigue la transfusión es peligroso.'], ref: 'AABB' }),
    q({ id: 'urgonco-13', dif: 2, stem: 'A las 2 h de transfundir plasma: hipoxemia y edema pulmonar bilateral, PA normal, BNP normal. ¿Qué es?', opts: ['Sobrecarga circulatoria (TACO)', 'Lesión pulmonar aguda (TRALI)', 'Reacción febril no hemolítica', 'Anafilaxia por anti-IgA', 'Reacción hemolítica tardía'], ans: 1,
      exp: 'TRALI: hipoxemia y edema pulmonar bilateral no cardiogénico dentro de las 6 h de transfundir (sobre todo plasma), por anticuerpos anti-HLA o anti-HNA del donador; la PA y el BNP normales lo separan de TACO.', why: ['En TACO habría hipertensión, BNP alto y respuesta al diurético; aquí la PA y el BNP son normales.', '', 'La reacción febril no hemolítica da fiebre y escalofríos sin edema pulmonar ni hipoxemia importante.', 'La anafilaxia aparece en minutos con urticaria, broncoespasmo e hipotensión, no como edema pulmonar a las 2 h.', 'La hemolítica tardía aparece días después con caída de Hb e ictericia, no con edema pulmonar en horas.'], ref: 'AABB' }),
    q({ id: 'urgonco-14', dif: 2, stem: 'Anciana con IC que tras 3 unidades rápidas presenta disnea, HTA y crepitantes; BNP alto. ¿Qué es y qué haces?', opts: ['TRALI; oxígeno y ventilación de soporte', 'TACO; diurético y transfundir más lento', 'Hemolítica aguda; suspender y salina', 'Anafilaxia; adrenalina IM', 'Sepsis por bacterias de la unidad; antibiótico'], ans: 1,
      exp: 'Anciana con IC que recibe varias unidades rápido y presenta disnea, hipertensión, crepitantes y BNP alto: sobrecarga circulatoria asociada a transfusión (TACO); se da diurético y se transfunde más lento, una unidad a la vez.', why: ['TRALI cursa con PA normal o baja y BNP normal; aquí hay hipertensión, cardiopatía y BNP alto.', '', 'La hemolítica aguda da fiebre, dolor lumbar, hipotensión y orina oscura, no hipertensión con crepitantes.', 'La anafilaxia cursa con hipotensión, urticaria y broncoespasmo, no con hipertensión y BNP elevado.', 'La contaminación bacteriana de la unidad da fiebre alta, escalofríos e hipotensión, no hipertensión con BNP alto.'], ref: 'AABB' }),
    q({ id: 'urgonco-15', dif: 2, stem: 'Paciente con déficit de IgA que tuvo anafilaxia en una transfusión previa. ¿Qué productos usas?', opts: ['Componentes irradiados', 'Lavados o de donador sin IgA', 'Componentes solo leucorreducidos', 'Plasma fresco de donador habitual', 'Habituales con premedicación antihistamínica'], ans: 1,
      exp: 'En el déficit de IgA con anticuerpos anti-IgA, la IgA del plasma del donador causa anafilaxia: se usan eritrocitos lavados o componentes de donadores que también carecen de IgA.', why: ['La irradiación inactiva linfocitos para prevenir la EICH asociada a transfusión, pero no elimina la IgA del plasma.', '', 'La leucorreducción previene reacciones febriles y aloinmunización a HLA, pero deja la IgA del plasma residual.', 'El plasma de un donador habitual contiene mucha IgA y provocaría otra anafilaxia por los anticuerpos anti-IgA.', 'La premedicación no previene la anafilaxia por anticuerpos anti-IgA; hay que retirar la IgA del producto.'], ref: 'AABB' }),
    q({ id: 'urgonco-16', dif: 2, stem: 'Reacción transfusional más frecuente.', opts: ['Reacción hemolítica aguda por ABO', 'Reacción febril no hemolítica', 'Lesión pulmonar aguda (TRALI)', 'Reacción anafiláctica', 'EICH asociada a transfusión'], ans: 1,
      exp: 'La reacción febril no hemolítica es la más frecuente: la causan citocinas y leucocitos del donador acumulados en la unidad, y disminuye con la leucorreducción.', why: ['La hemolítica aguda por ABO es grave pero rara, y casi siempre se debe a un error de identificación.', '', 'TRALI es una causa importante de muerte por transfusión, pero su frecuencia es mucho menor.', 'La anafilaxia es rara y se asocia sobre todo al déficit de IgA con anticuerpos anti-IgA.', 'La EICH asociada a transfusión es rarísima y casi siempre mortal; se previene con productos irradiados.'], ref: 'AABB' }),
    q({ id: 'urgonco-17', dif: 3, stem: '¿En qué paciente se usan productos irradiados?', opts: ['Todo paciente politransfundido', 'Receptor de trasplante de células madre', 'Paciente con déficit de IgA y anafilaxia previa', 'Adulto sano en cirugía electiva', 'Embarazada con hemorragia obstétrica masiva'], ans: 1,
      exp: 'La irradiación inactiva los linfocitos del donador y previene la EICH asociada a transfusión en inmunodeprimidos graves: trasplante de progenitores hematopoyéticos, linfoma de Hodgkin, tratamiento con análogos de purina, inmunodeficiencias congénitas, transfusión intrauterina y donaciones de familiares.', why: ['Al politransfundido se le dan productos leucorreducidos para evitar aloinmunización; la irradiación es para inmunodeprimidos graves.', '', 'El déficit de IgA con anafilaxia requiere productos lavados o de donador sin IgA, no irradiados.', 'Un inmunocompetente elimina los linfocitos del donador, así que no tiene riesgo de EICH asociada a transfusión.', 'La hemorragia obstétrica en una inmunocompetente no requiere irradiar; la irradiación sí se usa en la transfusión intrauterina del feto.'], ref: 'AABB' }),
    q({ id: 'urgonco-18', dif: 2, stem: 'Paciente con PTT y plaquetas de 12 000 sin sangrado. ¿Transfundes plaquetas?', opts: ['Sí; transfundir hasta superar 50 000', 'No; iniciar recambio plasmático', 'Sí; plaquetas por aféresis antes del recambio', 'No; anticoagular con heparina IV', 'Sí; junto con crioprecipitado'], ans: 1,
      exp: 'En la PTT las plaquetas transfundidas pueden empeorar la trombosis porque alimentan los microtrombos; solo se dan ante sangrado que amenaza la vida. El tratamiento es recambio plasmático urgente con esteroides.', why: ['En la PTT las plaquetas alimentan los microtrombos y se asocian a más trombosis; no se persigue una cifra objetivo.', '', 'Transfundir antes del recambio no aporta y puede precipitar eventos trombóticos; el recambio no debe retrasarse.', 'La PTT se debe a déficit de ADAMTS13 con microtrombos ricos en plaquetas; la heparina no la trata y aumenta el sangrado.', 'El crioprecipitado aporta fibrinógeno, que aquí no falta, y sumar plaquetas alimenta los microtrombos.'], ref: 'ISTH 2020' }),
    q({ id: 'urgonco-19', dif: 2, stem: 'Fármaco que reduce el riesgo de neutropenia febril en un esquema con riesgo ≥20%.', opts: ['Eritropoyetina subcutánea semanal', 'Filgrastim (G-CSF) profiláctico', 'Rituximab de mantenimiento', 'Dexametasona en cada ciclo', 'Inmunoglobulina IV mensual de reposición'], ans: 1,
      exp: 'G-CSF primario cuando el riesgo del esquema es ≥20% (o 10–20% con factores de riesgo).', why: ['La eritropoyetina estimula la serie roja para la anemia por quimioterapia; no aumenta los neutrófilos.', '', 'El rituximab es un anti-CD20 que no previene la neutropenia y puede incluso causar neutropenia tardía.', 'La dexametasona se usa como antiemético o antitumoral, pero no reduce la neutropenia febril y aumenta las infecciones.', 'La inmunoglobulina IV se repone en hipogammaglobulinemia con infecciones recurrentes, no para prevenir neutropenia febril.'], ref: 'ASCO 2015' }),
    q({ id: 'urgonco-20', dif: 2, stem: 'Prevención de lisis tumoral en paciente de riesgo intermedio.', opts: ['Vigilancia clínica sin profilaxis', 'Hidratación IV intensa y alopurinol', 'Hidratación IV y bicarbonato para alcalinizar', 'Restricción de líquidos y furosemida', 'Rasburicasa y hemodiálisis profiláctica'], ans: 1,
      exp: 'Riesgo intermedio de lisis tumoral: hidratación IV intensa más alopurinol; la rasburicasa se usa en riesgo alto y la alcalinización con bicarbonato ya no se recomienda.', why: ['La vigilancia sola basta en riesgo bajo; en riesgo intermedio se agregan hidratación y alopurinol.', '', 'La alcalinización ya no se recomienda: favorece la precipitación de fosfato de calcio y no mejora desenlaces.', 'Restringir líquidos reduce el flujo urinario y favorece que el ácido úrico y el fosfato precipiten en los túbulos.', 'La rasburicasa se reserva para riesgo alto o hiperuricemia, y la diálisis no se usa de forma profiláctica.'], ref: 'Cairo-Bishop' }),
    { topic: 'urgonco', subj: 'hemato', id: 'urgonco-21', dif: 3, stem: 'Mujer de 44 años con cáncer de mama en quimioterapia adyuvante, sin otras enfermedades. En el día 9 del ciclo tiene fiebre de 38.5 °C sin otros síntomas. PA 122/78 mmHg, FC 96 lpm, mucosas hidratadas, sin catéter central y tolera la vía oral. Neutrófilos 380/µL. Radiografía de tórax y EGO normales. MASCC de 24 puntos. Vive a 15 minutos del hospital con su esposo. Ya se tomaron hemocultivos. ¿Cuál es el tratamiento más adecuado?', opts: ['Cefepime IV con hospitalización hasta recuperar los neutrófilos', 'Meropenem con vancomicina IV en hospitalización', 'Ciprofloxacino con amoxicilina-clavulanato orales en casa', 'Ciprofloxacino oral solo en casa con revisión en 72 h', 'Filgrastim subcutáneo y vigilancia en casa sin antibiótico'], ans: 2,
      exp: 'Neutropenia febril estable con MASCC de 21 o más, sin comorbilidades, que tolera la vía oral y vive cerca con un cuidador: es de bajo riesgo. Tras los hemocultivos y la primera dosis observada en urgencias puede irse a casa con ciprofloxacino y amoxicilina-clavulanato orales, con vigilancia estrecha y regreso inmediato si empeora.', why: ['El cefepime con hospitalización es para MASCC menor de 21 o inestabilidad; con riesgo bajo y buenas condiciones puede tratarse en casa.', 'La vancomicina y el meropenem se reservan para choque, catéter o piel infectados, neumonía o resistencia; esta paciente está estable.', '', 'La quinolona sola no cubre bien estreptococos y otros grampositivos; en el manejo oral se combina con amoxicilina-clavulanato.', 'Toda neutropenia febril recibe antibiótico empírico; el filgrastim no sustituye al antibiótico ni se usa de rutina para tratar.'], ref: 'ASCO/IDSA 2018' },
    { topic: 'urgonco', subj: 'hemato', id: 'urgonco-22', dif: 3, stem: 'Mujer de 62 años con 3 embarazos previos y una transfusión hace 10 años. Hace 7 días recibió 2 unidades de eritrocitos tras una artroplastia de cadera, sin incidentes. Hoy tiene ictericia leve y Hb 7.6 g/dL (era de 10.4 g/dL tras la transfusión). Bilirrubina indirecta 3.2 mg/dL, LDH 610 U/L, haptoglobina baja, Coombs directo positivo con IgG y un anticuerpo anti-Jka nuevo en el rastreo. PA 124/72 mmHg. ¿Cuál es el diagnóstico más probable?', opts: ['Reacción hemolítica aguda por incompatibilidad ABO', 'Anemia hemolítica autoinmune por anticuerpos calientes', 'Hemólisis por déficit de G6PD desencadenada por fármacos', 'Reacción hemolítica tardía por aloanticuerpos', 'Hemorragia oculta en el sitio de la artroplastia'], ans: 3,
      exp: 'Una paciente sensibilizada por embarazos y transfusiones previas reactiva un aloanticuerpo, típicamente anti-Kidd, que era indetectable antes de transfundir. Este destruye fuera de los vasos los eritrocitos transfundidos: anemia, ictericia y Coombs directo positivo de 3 a 10 días después. Suele ser leve; se identifica el anticuerpo y se transfunden unidades negativas para ese antígeno.', why: ['La reacción ABO aparece en minutos durante la transfusión, con fiebre, dolor lumbar e hipotensión; esta transfusión ocurrió sin incidentes.', 'La anemia autoinmune caliente produce un autoanticuerpo panreactivo; aquí hay un aloanticuerpo específico anti-Jka que apareció tras transfundir.', 'La hemólisis por déficit de G6PD tiene Coombs directo negativo y cuerpos de Heinz; aquí el Coombs es positivo con IgG.', '', 'Una hemorragia baja la Hb, pero no explica la bilirrubina indirecta alta, la haptoglobina baja ni el Coombs positivo.'], ref: 'Harrison 21e, biología transfusional' },
    { topic: 'urgonco', subj: 'hemato', id: 'urgonco-23', dif: 2, stem: 'Hombre de 78 años con cardiopatía isquémica estable (infarto hace 4 años), operado de fractura de cadera hace 2 días. Hoy está asintomático, sin dolor torácico ni disnea, con PA 128/74 mmHg y FC 84 lpm, y sin sangrado activo. Hb 7.6 g/dL (8.3 g/dL ayer). ECG sin cambios nuevos. ¿Cuál es la conducta más adecuada?', opts: ['Transfundir 1 unidad de eritrocitos y reevaluar la Hb', 'No transfundir mientras la Hb siga por arriba de 7 g/dL', 'Transfundir 2 unidades para alcanzar Hb de 10 g/dL', 'Hierro intravenoso sin transfusión y Hb en 1 semana', 'Eritropoyetina subcutánea y Hb de control en 72 h'], ans: 0,
      exp: 'La estrategia restrictiva transfunde con Hb menor de 7 g/dL en adultos estables, pero el umbral sube a 8 g/dL con enfermedad cardiovascular previa o cirugía ortopédica (estudio FOCUS, fractura de cadera). Con Hb de 7.6 g/dL se transfunde una sola unidad, que sube cerca de 1 g/dL, y se reevalúa antes de dar otra.', why: ['', 'El umbral de 7 g/dL es para adultos estables sin cardiopatía; con enfermedad coronaria o cirugía ortopédica el umbral es de 8 g/dL.', 'Buscar 10 g/dL es una estrategia liberal sin beneficio en este paciente; se transfunde una unidad a la vez y se reevalúa.', 'El hierro intravenoso tarda semanas en subir la Hb; no corrige una Hb por debajo del umbral en un paciente coronario.', 'La eritropoyetina tarda semanas en actuar y aumenta el riesgo de trombosis en el posoperatorio; no sustituye a la transfusión.'], ref: 'AABB 2023 · FOCUS, NEJM 2011' },
    { topic: 'urgonco', subj: 'hemato', id: 'urgonco-24', dif: 2, stem: 'Hombre de 58 años con cirrosis por alcohol y ascitis a tensión que le causa disnea; se programa paracentesis evacuadora. No tiene sangrado activo ni antecedente de hemorragia tras procedimientos. PA 112/70 mmHg, FC 88 lpm. Hb 10.8 g/dL, plaquetas 64 000/µL, INR 2.0, fibrinógeno 190 mg/dL. ¿Cuál es el siguiente paso?', opts: ['Plasma fresco congelado 15 mL/kg antes de la punción abdominal', 'Transfundir plaquetas hasta superar 100 000/µL', 'Vitamina K IV y diferir la paracentesis hasta INR de 1.5', 'Crioprecipitado y plasma antes de la paracentesis', 'Realizar la paracentesis sin transfundir hemoderivados'], ans: 4,
      exp: 'El plasma se usa para tratar un sangrado con TP o TTPa alargados, no para corregir un INR antes de un procedimiento de bajo riesgo. En la cirrosis el INR no mide bien el riesgo de sangrar porque también faltan anticoagulantes naturales; la paracentesis se hace sin plasma ni plaquetas.', why: ['El plasma no se da para corregir un INR sin sangrado; en la cirrosis no previene hemorragias y aumenta la presión portal.', 'Las plaquetas profilácticas no se indican para una paracentesis; el riesgo de sangrado es muy bajo aun con 64 000/µL.', 'El INR de la cirrosis no refleja el riesgo de sangrado y apenas cambia con vitamina K; retrasar la paracentesis prolonga la disnea.', 'El crioprecipitado se usa con fibrinógeno menor de 150 mg/dL y sangrado; aquí es de 190 mg/dL y no hay sangrado.', ''], ref: 'AASLD 2021 (ascitis) · AABB' }
  ],

  cases: [
    { id: 'g-urgonco', topic: 'urgonco', subj: 'hemato',
      title: 'Fiebre en el día 10', place: 'Urgencias',
      patient: { name: 'Sra. Mónica', age: 52, sex: 'M', skin: '#E2B08A', hair: '#3A2A1E', gown: '#FF8FD0' },
      intro: 'Cáncer de mama en quimioterapia, día 10 del ciclo 2. Fiebre de 38.6 y escalofríos desde hace 2 horas. Catéter puerto.',
      extra: { label: 'Neutros', unit: '/µL' },
      start: { FC: 112, PAS: 104, PAD: 66, SpO2: 96, FR: 20, X: 220 },
      nodes: [
        { tag: 'Minuto 0', ecg: 'tachy',
          text: 'Neutrófilos 220. Sin foco evidente.',
          q: '¿Qué haces?',
          A: { t: 'Hemocultivos (periférico y del catéter) y cefepime en <60 min', ok: true, res: 'Antibiótico a los 35 minutos.' },
          B: { t: 'Hemocultivos y esperar Rx de tórax y EGO para elegir el antibiótico', ok: false, res: 'A las 4 h: PA 78/40.', vit: { PAS: 78, PAD: 40, FC: 130 } },
          why: 'Neutropenia febril: el antibiótico no espera.' },
        { tag: 'Vancomicina', ecg: 'tachy',
          text: 'Catéter sin datos de infección, sin choque, sin neumonía.',
          q: '¿Agregas vancomicina?',
          A: { t: 'No: cefepime solo, sin cobertura de grampositivos', ok: true, res: 'Sigue estable.' },
          B: { t: 'Sí: vancomicina por tener catéter puerto', ok: false, res: 'Sube la creatinina sin beneficio.' },
          why: 'Vancomicina solo con indicaciones específicas.' },
        { tag: 'Día 2', ecg: 'normal', vit: { FC: 90, PAS: 118, PAD: 72, X: 600 },
          text: 'Afebril; hemocultivos sin crecimiento a 48 h.',
          q: '¿Qué indicas para el siguiente ciclo?',
          A: { t: 'Filgrastim profiláctico en los siguientes ciclos', ok: true, res: 'Sin nueva neutropenia febril.' },
          B: { t: 'Levofloxacino profiláctico en los siguientes ciclos', ok: false, res: 'La quinolona no evita la neutropenia: nueva neutropenia febril en el ciclo 3.' },
          why: 'Tras neutropenia febril, profilaxis secundaria con G-CSF.' },
        { tag: 'Ciclo 4', ecg: 'normal', vit: { FC: 82, PAS: 124, PAD: 74, SpO2: 97, FR: 16, X: 3200 },
          text: 'Hb 6.8, asintomática, sin cardiopatía. Le transfunden y a los 10 minutos: fiebre, dolor lumbar, hipotensión, orina oscura.',
          q: '¿Qué haces?',
          A: { t: 'Suspenderla, salina IV, revisar identidad y pedir Coombs y LDH', ok: true, res: 'Error de identificación: se corrige y se recupera.', vit: { PAS: 110 } },
          B: { t: 'Pausarla, dar paracetamol y difenhidramina, y reanudar lento', ok: false, res: 'CID y lesión renal aguda.', vit: { PAS: 72, PAD: 40 } },
          why: 'Reacción hemolítica aguda: suspender de inmediato.' }
      ] }
  ],

  algos: {
    transfusion: {
      title: 'Transfusión: ¿qué, cuándo y qué reacción?', topics: ['urgonco', 'anemias'], start: 'que',
      nodes: {
        que: { q: '¿Qué se necesita?', opts: [{ t: 'Eritrocitos', go: 'hb' }, { t: 'Plaquetas', go: 'plq' }, { t: 'Hubo una reacción durante la transfusión', go: 'reac' }] },
        hb: { q: 'Paciente estable: ¿Hb y comorbilidad?', opts: [{ t: 'Hb <7, o <8 con cardiopatía', go: 'trans' }, { t: 'Hb ≥7 sin cardiopatía ni síntomas', go: 'notrans' }] },
        plq: { q: '¿Contexto?', opts: [{ t: '<10 000 sin sangrado', go: 'plqsi' }, { t: 'PTT o HIT', go: 'plqno' }, { t: '35 000 sin sangrado ni procedimiento', go: 'notrans' }] },
        reac: { q: 'Clínica:', opts: [{ t: 'Minutos: fiebre, dolor lumbar, hipotensión, orina oscura', go: 'hemol' }, { t: 'Hipoxemia y edema sin HTA en <6 h', go: 'trali' }, { t: 'Edema con HTA y BNP alto', go: 'taco' }, { t: 'Fiebre aislada', go: 'febril' }] },
        trans: { end: 'Transfundir 1 unidad y reevaluar', d: 'Cada unidad ↑ ~1 g/dL.' },
        notrans: { end: 'No transfundir', d: 'Estrategia restrictiva; trata la causa (hierro, B12, etc.).' },
        plqsi: { end: 'Transfundir plaquetas profilácticas', d: '<10 000; <50 000 si sangrado o cirugía.' },
        plqno: { end: 'Evitar plaquetas', d: 'Empeoran la trombosis; solo si sangrado que amenaza la vida.' },
        hemol: { end: 'Hemolítica aguda: suspender ya', d: 'Salina, verificar identidad, Coombs, LDH; vigilar CID y riñón.' },
        trali: { end: 'TRALI', d: 'Soporte ventilatorio; sin diurético.' },
        taco: { end: 'TACO', d: 'Diurético; transfundir lento.' },
        febril: { end: 'Febril no hemolítica', d: 'Suspender, descartar hemólisis, paracetamol; leucorreducción.' }
      },
      cases: [
        { t: 'Mujer de 40 años estable con Hb 7.8 por menorragia.', data: [['Cardiopatía', 'No'], ['Síntomas', 'Leves']], path: { que: 0, hb: 1 }, end: 'notrans' },
        { t: 'Hombre con IAM y Hb 7.6.', data: [['Cardiopatía', 'Sí']], path: { que: 0, hb: 0 }, end: 'trans' },
        { t: 'Paciente con LMA en inducción, plaquetas 6000, sin sangrado.', data: [['Plaquetas', '6000']], path: { que: 1, plq: 0 }, end: 'plqsi' },
        { t: 'Paciente con PTT, plaquetas 14 000.', data: [['ADAMTS13', '<5%']], path: { que: 1, plq: 1 }, end: 'plqno' },
        { t: 'A las 2 h de plasma: hipoxemia, sin hipertensión, BNP normal.', data: [['Rx', 'Infiltrados bilaterales']], path: { que: 2, reac: 1 }, end: 'trali' }
      ]
    }
  },

  sliders: {
    neutros: { title: 'Neutrófilos absolutos', topics: ['urgonco', 'leucemias'], label: 'Neutrófilos absolutos', unit: '/µL', min: 0, max: 3000, step: 50, start: 400,
      intro: 'Cifra absoluta = leucocitos × (% segmentados + % bandas). Con fiebre, la cifra decide la urgencia.',
      bands: [[99, 'Neutropenia profunda', 'bad', '<100: máximo riesgo de bacteriemia y hongos. Con fiebre: antibiótico en <60 min; considerar profilaxis con quinolona y antifúngica.'], [499, 'Neutropenia grave', 'bad', '<500: con fiebre es neutropenia febril → hemocultivos + cefepime/pip-tazo/meropenem en <60 min.'], [999, 'Neutropenia moderada', 'warn', '500–999: si se espera que baje, con fiebre se trata igual que <500.'], [1499, 'Neutropenia leve', 'warn', '1000–1499: riesgo bajo; busca la causa (fármacos, virus, B12, etnia: neutropenia constitucional).'], [3000, 'Normal', 'ok', '≥1500.']] }
  }
};
