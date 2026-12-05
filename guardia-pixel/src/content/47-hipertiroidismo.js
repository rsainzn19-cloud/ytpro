// Tema 38 · Hipertiroidismo y tormenta tiroidea (Endocrinología, semana 9)
const T = { topic: 'hipertiroidismo', subj: 'endo' };
const q = (o) => ({ ...T, ...o });
const ENDO = { short: 'De tu Guía Endocrino', vs: 'tu guía', name: 'Guía Endocrino · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1ng1BpGOd1JywQaChMt0YWLQIRemXzi5hyUV_XVmYpsM/edit' };

export default {
  lessons: {
    hipertiroidismo: {
      hook: 'TSH baja y T4 libre alta = tirotoxicosis. La captación de yodo separa lo que fabrica de más (Graves, nódulos: captación alta) de lo que solo se derrama (tiroiditis, hormona exógena: captación baja). La tormenta tiroidea mata: propranolol, antitiroideo, yodo y esteroide.',
      nn: [], yt: 'hyperthyroidism Graves disease thyroid storm',
      video: [
        { ch: 'Tirotoxicosis', sc: [
          { v: { k: 'title', t: 'Hipertiroidismo', s: 'Semana 9 · Endocrinología' },
            say: 'Semana nueve: el hipertiroidismo, el espejo del hipotiroidismo, porque aquí todo va rápido. Vas a ver cómo unos anticuerpos encienden la tiroides, por qué se acelera el corazón, dónde actúa cada fármaco y cómo se apaga una tormenta tiroidea.' },
          { v: { k: 'case', t: 'Ojos saltones', p: { name: 'Daniela', age: 29, sex: 'M', skin: '#E2B08A', hair: '#2A1A12', gown: '#F2A0B8' }, text: 'Tres meses: bajó 6 kg comiendo más, palpitaciones, temblor fino, calor, diarrea. Exoftalmos y bocio difuso con soplo.', vit: { FC: '118', TSH: '<0.01', 'T4L': '4.8' } },
            say: 'Daniela tiene veintinueve años. En tres meses bajó seis kilos aunque come más, tiene palpitaciones, temblor fino, no tolera el calor y tiene diarrea. Sus ojos se ven saltones y tiene un bocio difuso con soplo. La TSH está suprimida y la T cuatro libre alta.' },
          { v: { k: 'mech', t: 'Graves: una llave falsa enciende la tiroides',
              nodes: [{ id: 'trab', ic: 'antibody', l: 'TRAb', st: 'up', at: [0, 0] }, { id: 'rec', ic: 'receptor', l: 'Receptor TSH', at: [1, 0] }, { id: 'tir', ic: 'thyroid', l: 'Tiroides', st: 'up', at: [2, 0] },
                { id: 't4', ic: 'hormone', l: 'T4 y T3', st: 'up', at: [2, 1] }, { id: 'hip', ic: 'pituitary', l: 'Hipófisis', at: [1, 1] }, { id: 'tsh', ic: 'gauge', l: 'TSH suprimida', st: 'down', at: [1, 2] },
                { id: 'exo', ic: 'fat', l: 'Exoftalmos', st: 'bad', at: [0, 1] }],
              links: [['trab', 'rec'], ['rec', 'tir'], ['tir', 't4'], ['t4', 'hip', 'brake'], ['hip', 'tsh'], ['trab', 'exo']],
              beats: ['trab', 'rec', 'tir', 't4', 'hip', 'tsh', 'exo'] },
            say: 'En Graves, el sistema inmune fabrica anticuerpos contra el receptor de TSH: se llaman TRAb. Esos anticuerpos encajan en el receptor como una llave falsa y lo dejan encendido todo el tiempo. La tiroides entera se activa: crece de forma difusa y le llega tanta sangre que se oye un soplo. Fabrica T cuatro y T tres de más, y todo el cuerpo se acelera. Esa hormona de sobra frena con fuerza a la hipófisis. Por eso la TSH queda suprimida, como la de Daniela, menor de cero punto cero uno. Los mismos anticuerpos inflaman la grasa y los músculos detrás del ojo, que lo empujan hacia fuera: el exoftalmos, propio de Graves.' },
          { v: { k: 'organ', t: 'El corazón de Daniela', scale: 1, ids: ['right-atrium', 'left-atrium', 'left-ventricle'] },
            say: 'El órgano que más sufre es el corazón, porque la T tres lo vuelve más sensible a la adrenalina. En la aurícula derecha, el nodo sinusal se acelera: taquicardia, los ciento dieciocho latidos de Daniela. La aurícula izquierda se vuelve irritable y puede fibrilar, sobre todo en ancianos: pide TSH en toda fibrilación auricular nueva. Y el ventrículo izquierdo trabaja con gasto alto todo el tiempo; si dura, termina en insuficiencia cardiaca.' },
          { v: { k: 'mech', t: 'Todo va rápido: de la T3 a los síntomas',
              nodes: [{ id: 't3', ic: 'hormone', l: 'T3 de más', st: 'up', at: [1, 0] }, { id: 'met', ic: 'cell', l: 'Metabolismo', st: 'up', at: [1, 1] }, { id: 'cal', ic: 'gauge', l: 'Calor y sudor', at: [0, 1] },
                { id: 'peso', ic: 'fat', l: 'Baja de peso', st: 'down', at: [0, 2] }, { id: 'int', ic: 'gut', l: 'Diarrea', at: [1, 2] }, { id: 'mus', ic: 'muscle', l: 'Temblor fino', at: [2, 2] },
                { id: 'cer', ic: 'brain', l: 'Ansiedad', at: [2, 1] }],
              links: [['t3', 'met'], ['met', 'cal'], ['met', 'peso'], ['met', 'int'], ['met', 'mus'], ['met', 'cer']],
              beats: ['t3', 'met', 'cal', 'peso', 'int', 'mus', 'cer'] },
            say: 'Ahora el resto del cuerpo: la T tres de más pisa el acelerador de cada célula. El metabolismo se dispara y el cuerpo quema energía sin parar. Sobra calor: no tolera el calor y suda. Quema más de lo que come: Daniela bajó seis kilos aunque tiene más hambre. El intestino se apresura: evacuaciones frecuentes o diarrea. Los músculos tiemblan fino y se debilitan, sobre todo los de hombros y caderas. Y el cerebro se acelera: ansiedad e insomnio. Ojo: el anciano puede ser apático, solo con pérdida de peso, fibrilación auricular y depresión.' },
          { v: { k: 'big', h: 'Laboratorio', t: 'TSH ↓ · T4L ↑', s: 'Subclínico: TSH baja con T4 y T3 normales. TSH alta con T4 alta: adenoma productor de TSH (raro).' },
            say: 'En el laboratorio: TSH suprimida con T cuatro libre alta. Si la TSH está baja con T cuatro y T tres normales, es subclínico. Y si la TSH está alta con la T cuatro alta, piensa en un raro adenoma hipofisario productor de TSH.' }
        ] },
        { ch: '¿Cuál es la causa?', sc: [
          { v: { k: 'predict', q: 'Si lo de Daniela fuera una tiroiditis, ¿cómo saldría la captación de yodo?', opts: ['Alta y difusa', 'Baja', 'Alta en nódulos'], a: 1,
              then: { k: 'mech', t: 'Tiroiditis: no fabrica, derrama',
                nodes: [{ id: 'inf', ic: 'immune', l: 'Inflamación', st: 'up', at: [0, 0] }, { id: 'fol', ic: 'thyroid', l: 'Folículo roto', st: 'bad', at: [1, 0] },
                  { id: 'hor', ic: 'hormone', l: 'Hormona hecha', st: 'up', at: [2, 0] }, { id: 'cap', ic: 'gauge', l: 'Captación baja', st: 'down', at: [2, 1] }],
                links: [['inf', 'fol'], ['fol', 'hor'], ['hor', 'cap']],
                beats: ['inf', 'fol', 'hor', 'cap'], at: [0, 1, 2, 3] } },
            say: 'Predice. Si lo de Daniela fuera una tiroiditis, ¿cómo saldría la captación de yodo?',
            exp: 'Baja, porque una tiroiditis no fabrica hormona: solo derrama la que tenía guardada. La inflamación rompe los folículos, como un almacén con la pared rota. La hormona guardada sale de golpe a la sangre: tirotoxicosis. Esa hormona apaga la TSH, y sin TSH la glándula deja de atrapar yodo: la captación sale baja. Por eso los antitiroideos no sirven: no hay fabricación que bloquear.' },
          { v: { k: 'vs', tab: 1, t: 'Causas de tirotoxicosis y sus pistas', rows: [['Graves', 'Mujer joven, bocio difuso, oftalmopatía', 'TRAb positivos'], ['Bocio multinodular tóxico', 'Anciano, varios nódulos', 'Captación en parches'], ['Adenoma tóxico', 'Un nódulo caliente', 'Resto suprimido'], ['Tiroiditis', 'De Quervain dolorosa o silente', 'Captación baja'], ['Exógena', 'Toma levotiroxina', 'Tiroglobulina baja']] },
            say: 'Graves es la causa más común: mujer joven, bocio difuso con soplo, oftalmopatía y mixedema pretibial. En ancianos, el bocio multinodular tóxico; un solo nódulo caliente es el adenoma tóxico. Las tiroiditis tienen captación baja. Y quien toma levotiroxina a escondidas también tiene captación baja, pero con tiroglobulina baja, porque su glándula está apagada.' },
          { v: { k: 'flow', t: 'Encontrar la causa', steps: ['TRAb positivos: Graves', 'Dudoso: gammagrama con captación', 'Alta difusa: Graves', 'Alta en nódulos: BMNT o adenoma', 'Baja: tiroiditis o exógena'] },
            say: 'Para encontrar la causa: si los anticuerpos contra el receptor de TSH son positivos, es Graves. Si no queda claro, gammagrama con captación: alta y difusa en Graves, alta en nódulos en el bocio multinodular o el adenoma, y baja en tiroiditis o hormona exógena. Los de Daniela salen positivos: es Graves.' },
          { v: { k: 'quiz', q: 'Tirotoxicosis con tiroides dolorosa tras una gripa, VSG alta y captación baja. ¿Tratamiento?', opts: ['Metimazol y propranolol', 'Propranolol y AINE', 'Yodo radiactivo y AINE'], a: 1 },
            say: 'Pausa. Tirotoxicosis con la tiroides dolorosa después de una gripa, sedimentación alta y captación baja. ¿Qué das?',
            exp: 'Propranolol y antiinflamatorio, o prednisona si el dolor es intenso. Es una tiroiditis de De Quervain: la glándula derrama hormona ya hecha, así que ni el metimazol ni el yodo radiactivo tienen nada que bloquear.' }
        ] },
        { ch: 'Tratamiento', sc: [
          { v: { k: 'mech', t: 'Dónde actúa cada fármaco',
              nodes: [{ id: 'iod', ic: 'crystal', l: 'Yodo', at: [0, 0] }, { id: 'tpo', ic: 'enzyme', l: 'Peroxidasa', at: [1, 0] }, { id: 't4', ic: 'thyroid', l: 'Tiroides: T4', st: 'up', at: [2, 0] },
                { id: 't3', ic: 'hormone', l: 'T3 activa', st: 'up', at: [2, 1] }, { id: 'cor', ic: 'heart', l: 'Taquicardia', st: 'up', at: [1, 1] }],
              links: [['iod', 'tpo'], ['tpo', 't4'], ['t4', 't3'], ['t3', 'cor']],
              beats: ['iod', 'tpo', 't4', 't3', 'cor'],
              block: [{ at: 'cor', by: 'Propranolol', ic: 'pill' }, { at: 't4>t3', by: 'PTU', ic: 'pill' }, { at: 'tpo', by: 'Metimazol o PTU', ic: 'pill' }] },
            say: 'Para fabricar hormona, la tiroides atrapa yodo de la sangre. La enzima peroxidasa pega ese yodo a la tiroglobulina y arma la hormona. Así sale sobre todo T cuatro, la forma de reserva. En los tejidos, la T cuatro se convierte en T tres, la forma activa. La T tres hace al corazón más sensible a la adrenalina: palpitaciones, temblor y taquicardia. El betabloqueador, como el propranolol, frena esos síntomas en horas, y se da a todos. El propiltiouracilo, además, frena la conversión de T cuatro a T tres: por eso se prefiere en la tormenta. Y el metimazol y el propiltiouracilo bloquean la peroxidasa: ya no se fabrica hormona nueva, pero tardan semanas porque la glándula tiene reserva.' },
          { v: { k: 'vs', a: 'Metimazol', b: 'PTU', rows: [['Cuándo', 'De elección', '1er trimestre y tormenta'], ['Extra', '—', 'Bloquea conversión de T4 a T3'], ['Riesgo', 'Agranulocitosis, embriopatía', 'Agranulocitosis, hepatitis grave'], ['Duración en Graves', '12 a 18 meses', '—']] },
            say: 'De los dos, el de elección es el metimazol, por doce a dieciocho meses en Graves. El propiltiouracilo se reserva para la tormenta y para el primer trimestre del embarazo, porque en esas semanas el metimazol puede causar embriopatía. Ambos pueden dar agranulocitosis, y el propiltiouracilo, hepatitis grave.' },
          { v: { k: 'tip', kind: 'trap', t: 'Fiebre y dolor de garganta con metimazol o PTU: suspender y pedir biometría. Puede ser agranulocitosis.' },
            say: 'Trampa que preguntan mucho: paciente con metimazol que presenta fiebre y dolor de garganta. No es una faringitis cualquiera: se suspende el fármaco y se pide biometría hemática de inmediato, porque puede ser agranulocitosis.' },
          { v: { k: 'predict', q: 'Daniela tiene oftalmopatía. Si recibiera yodo radiactivo, ¿qué pasaría con sus ojos?', opts: ['Mejorarían', 'Empeorarían', 'No cambiarían'], a: 1,
              then: { k: 'mech', t: 'Yodo radiactivo: por qué empeora los ojos',
                nodes: [{ id: 'rai', ic: 'crystal', l: 'Yodo 131', at: [0, 0] }, { id: 'tir', ic: 'thyroid', l: 'Tiroides rota', st: 'bad', at: [1, 0] },
                  { id: 'trab', ic: 'antibody', l: 'TRAb suben', st: 'up', at: [2, 0] }, { id: 'ojo', ic: 'fat', l: 'Exoftalmos', st: 'bad', at: [2, 1] }],
                links: [['rai', 'tir'], ['tir', 'trab'], ['trab', 'ojo']],
                beats: ['rai', 'tir', 'trab', 'ojo'],
                block: { at: 'trab>ojo', by: 'Prednisona', ic: 'pill' } } },
            say: 'Predice. Daniela tiene oftalmopatía. Si recibiera yodo radiactivo, ¿qué pasaría con sus ojos?',
            exp: 'Podrían empeorar: el yodo radiactivo agrava la oftalmopatía de Graves. La radiación destruye la glándula, y al romperse suelta sus proteínas a la sangre. El sistema inmune las ve y fabrica todavía más anticuerpos contra el receptor de TSH. Esos anticuerpos inflaman más la grasa detrás del ojo, y el exoftalmos empeora. Si la oftalmopatía es leve, se cubre con prednisona; si es activa y grave, mejor metimazol o cirugía.' },
          { v: { k: 'vs', a: 'Yodo radiactivo', b: 'Tiroidectomía', rows: [['Para', 'BMNT, adenoma, Graves que recae', 'Bocio grande, nódulo sospechoso, oftalmopatía grave'], ['No en', 'Embarazo y lactancia', '—'], ['Problema', 'Empeora la oftalmopatía', 'Hipocalcemia, nervio laríngeo'], ['Resultado', 'Hipotiroidismo: levotiroxina', 'Hipotiroidismo: levotiroxina']] },
            say: 'El tratamiento definitivo es yodo radiactivo o cirugía. El yodo es para el bocio multinodular, el adenoma tóxico y el Graves que recae, y está prohibido en embarazo y lactancia. La tiroidectomía es para bocios grandes que comprimen, nódulos sospechosos, oftalmopatía grave o embarazo en el segundo trimestre; puede dejar hipocalcemia o lesionar el laríngeo recurrente. Ambos dejan hipotiroidismo, que se trata con levotiroxina.' }
        ] },
        { ch: 'Tormenta tiroidea', sc: [
          { v: { k: 'case', t: 'De vuelta en urgencias', p: { name: 'Daniela', age: 29, sex: 'M', skin: '#E2B08A', hair: '#2A1A12', gown: '#F2A0B8' }, text: 'Dejó el metimazol hace 3 semanas. Apendicitis. Fiebre, FA rápida, diarrea, agitada y confusa.', vit: { 'T °C': '39.2', FC: '132 FA', TA: '95/50' } },
            say: 'Un mes después, Daniela deja el metimazol porque ya se sentía bien. Tres semanas más tarde llega a urgencias con apendicitis, fiebre de treinta y nueve punto dos, fibrilación auricular a ciento treinta y dos y diarrea, y está agitada y confusa.' },
          { v: { k: 'mech', t: 'Tormenta: la tirotoxicosis se desborda',
              nodes: [{ id: 'trig', ic: 'bacteria', l: 'Apendicitis', at: [0, 0] }, { id: 'hor', ic: 'hormone', l: 'Hormona libre', st: 'up', at: [1, 0] }, { id: 'fie', ic: 'gauge', l: 'Fiebre', st: 'bad', at: [2, 0] },
                { id: 'cor', ic: 'heart', l: 'FA e IC', st: 'bad', at: [1, 1] }, { id: 'cer', ic: 'brain', l: 'Delirio', st: 'bad', at: [0, 1] }, { id: 'gi', ic: 'gut', l: 'Vómito/diarrea', at: [2, 1] },
                { id: 'hig', ic: 'liver', l: 'Ictericia', st: 'bad', at: [1, 2] }],
              links: [['trig', 'hor'], ['hor', 'fie'], ['hor', 'cor'], ['hor', 'cer'], ['hor', 'gi'], ['cor', 'hig']],
              beats: ['trig', 'hor', 'fie', 'cor', 'cer', 'gi', 'hig'] },
            say: 'Cirugía, parto, yodo o una infección como la apendicitis desatan la tormenta, y Daniela ya no tiene metimazol que la frene. La hormona libre sube de golpe, y los tejidos, sensibles a la adrenalina, se disparan. El metabolismo hierve: fiebre alta, desproporcionada para la infección. El corazón no aguanta el ritmo: fibrilación auricular rápida y, si sigue, insuficiencia cardiaca. El cerebro se intoxica: agitación, delirio y hasta coma. El intestino se acelera: vómito y diarrea, que la deshidratan más. Y el hígado, congestionado y mal perfundido, falla: la ictericia es un dato de mal pronóstico.' },
          { v: { k: 'range', t: 'Escala de Burch-Wartofsky', unit: 'puntos', min: 0, max: 140,
              bands: [[24, 'Improbable', 'ok'], [44, 'Tormenta inminente', 'warn'], [140, 'Tormenta', 'bad']],
              stops: [15, 35, 90] },
            say: 'La escala de Burch Wartofsky suma fiebre, pulso, fibrilación, cerebro, intestino, falla cardiaca y desencadenante: menos de veinticinco hace improbable la tormenta. De veinticinco a cuarenta y cuatro, la tormenta es inminente y decide la clínica. Con cuarenta y cinco o más es tormenta: Daniela suma noventa, y va a terapia intensiva.' },
          { v: { k: 'predict', q: 'Fiebre de 39.2 en la tormenta. ¿Qué antipirético le das a Daniela?', opts: ['Aspirina', 'Paracetamol'], a: 1,
              then: { k: 'mech', t: 'Aspirina: suelta más hormona',
                nodes: [{ id: 'asa', ic: 'pill', l: 'Aspirina', at: [0, 0] }, { id: 'tbg', ic: 'receptor', l: 'TBG suelta T4', at: [1, 0] },
                  { id: 'lib', ic: 'hormone', l: 'T4 libre', st: 'up', at: [2, 0] }, { id: 'tor', ic: 'heart', l: 'Tormenta peor', st: 'bad', at: [2, 1] }],
                links: [['asa', 'tbg'], ['tbg', 'lib'], ['lib', 'tor']],
                beats: ['asa', 'tbg', 'lib', 'tor'] } },
            say: 'Predice. Daniela tiene treinta y nueve punto dos de fiebre en plena tormenta. ¿Qué antipirético le das?',
            exp: 'Paracetamol, porque la aspirina puede avivar la tormenta. La aspirina desplaza a la hormona de la proteína que la lleva en la sangre. Queda más T cuatro libre, que es la que entra a las células y actúa. Más hormona libre es echarle leña al fuego: la tormenta empeora.' },
          { v: { k: 'flow', t: 'Tratamiento en UCI', steps: ['Propranolol', 'PTU (o metimazol)', 'Yodo (Lugol) 1 hora DESPUÉS del antitiroideo', 'Hidrocortisona', 'Enfriar con paracetamol, no aspirina'] },
            say: 'En terapia intensiva, en este orden: propranolol, propiltiouracilo, y una hora después yoduro de potasio o Lugol, que frena la salida de hormona de la glándula. Además hidrocortisona, que también frena la conversión a T tres, líquidos, paracetamol y tratar el desencadenante.' },
          { v: { k: 'quiz', q: '¿En qué orden van el yodo y el PTU en la tormenta tiroidea?', opts: ['Yodo y una hora después PTU', 'PTU y una hora después yodo', 'Los dos al mismo tiempo'], a: 1 },
            say: 'Pausa. En la tormenta tiroidea, ¿qué va primero, el yodo o el propiltiouracilo?',
            exp: 'Primero el propiltiouracilo y una hora después el yodo. El antitiroideo bloquea la síntesis; si el yodo llega antes, la glándula lo usa como materia prima para fabricar más hormona.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Daniela: final del caso', items: ['Sale de la tormenta en 5 días', 'Propranolol + metimazol, sin suspender', 'BH basal y alarma por fiebre', 'Oftalmopatía leve: dejar de fumar, selenio', 'Metimazol 12 a 18 meses'] },
            say: 'Daniela sale de la tormenta en cinco días. Sigue con propranolol y metimazol, y aprende que no debe suspenderlo por su cuenta, pero sí acudir si tiene fiebre o dolor de garganta. Su oftalmopatía es leve: deja de fumar y recibe selenio. Seguirá con metimazol de doce a dieciocho meses.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Embarazo con Graves: PTU en el 1er trimestre, metimazol del 2o en adelante. Nunca yodo radiactivo.' },
            say: 'Perla: si una mujer con Graves se embaraza, propiltiouracilo en el primer trimestre y metimazol del segundo en adelante. El yodo radiactivo está prohibido.' },
          { v: { k: 'mnemo', t: 'Metimazol de elección · PTU en 1er trimestre y tormenta', d: 'Todos: betabloqueador. Tiroiditis: solo BB (+ AINE). Tormenta: BB → PTU → yodo 1 h después → hidrocortisona.' },
            say: 'Llévate esto: metimazol de elección, propiltiouracilo en el primer trimestre y la tormenta, betabloqueador para todos, y en la tormenta, el yodo siempre después del antitiroideo. Ahora practica en el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Causas y diagnóstico', html: `
<ul>
<li><b>Graves</b> (60–80 %): TRAb estimulantes; mujer joven; bocio difuso con soplo, <b>oftalmopatía</b>, mixedema pretibial, acropaquia.</li>
<li><b>Bocio multinodular tóxico</b> (ancianos) y <b>adenoma tóxico</b> (nódulo “caliente”).</li>
<li>Tirotoxicosis sin hiperproducción: <b>tiroiditis</b> (De Quervain dolorosa, silente/posparto indolora), <b>levotiroxina exógena</b> (tiroglobulina baja), yodo (amiodarona, contraste: Jod-Basedow), struma ovarii, mola/coriocarcinoma (hCG).</li>
<li>Laboratorio: <b>TSH suprimida, T4 libre (y T3) alta</b>. Subclínico: TSH baja con T4/T3 normales. TSH alta con T4 alta → adenoma productor de TSH.</li>
<li>Para la causa: <b>TRAb</b> (si es positivo, es Graves); si no es claro, <b>gammagrama/captación</b>: difusa alta (Graves), varios nódulos calientes (BMNT), un nódulo caliente (adenoma), baja (tiroiditis o exógena).</li>
</ul>` },
        { h: 'Clínica', html: `
<ul>
<li>Pérdida de peso con hiperfagia, intolerancia al calor, sudoración, palpitaciones, <b>taquicardia sinusal o FA</b>, temblor fino, hiperreflexia, diarrea, ansiedad, insomnio, oligomenorrea, debilidad proximal, retracción palpebral.</li>
<li>Ancianos: <b>“apático”</b> (pérdida de peso, FA, IC, depresión sin síntomas adrenérgicos).</li>
<li>Laboratorio acompañante: hipercalcemia leve, FA alta, hiperglucemia, leucopenia; a largo plazo <b>osteoporosis</b>.</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li><b>Betabloqueador</b> (propranolol, atenolol) para los síntomas en todos (salvo contraindicación).</li>
<li><b>Metimazol</b> de elección (12–18 meses en Graves). <b>PTU</b> solo en el <b>1er trimestre del embarazo</b> y en la tormenta (además bloquea la conversión de T4 a T3). Efectos: <b>agranulocitosis</b> (ambos), hepatotoxicidad grave (PTU), colestasis y embriopatía (metimazol en el 1er trimestre).</li>
<li><b>Yodo radiactivo</b>: definitivo en BMNT, adenoma tóxico y Graves que recae; contraindicado en embarazo/lactancia; <b>empeora la oftalmopatía</b> (dar prednisona profiláctica si hay oftalmopatía leve; evitar si es activa grave). Casi siempre deja hipotiroidismo → levotiroxina.</li>
<li><b>Tiroidectomía</b>: bocio grande compresivo, nódulo sospechoso, oftalmopatía grave, embarazo (2º trimestre) o preferencia. Antes: eutiroideo con metimazol (+ yoduro de potasio en Graves). Complicaciones: <b>hipocalcemia</b> (hipoparatiroidismo) y lesión del laríngeo recurrente.</li>
<li>Tiroiditis: solo <b>BB</b> (y AINE/esteroide en De Quervain); los antitiroideos no sirven.</li>
<li>Oftalmopatía: dejar de fumar, selenio (leve), esteroides IV (moderada-grave activa), teprotumumab.</li>
</ul>` },
        { h: 'Tormenta tiroidea', html: `
<ul>
<li>Tirotoxicosis descompensada (cirugía, infección, parto, yodo, suspensión del antitiroideo): <b>fiebre</b>, taquicardia/FA, IC, náusea-vómito-diarrea, ictericia, <b>delirio</b>, coma. Escala de <b>Burch-Wartofsky ≥45</b>.</li>
<li>Tratamiento en UCI: <b>propranolol</b> (también bloquea la conversión periférica), <b>PTU</b> (o metimazol), <b>yoduro de potasio/Lugol 1 h después</b> del antitiroideo, <b>hidrocortisona</b> (bloquea conversión y cubre insuficiencia suprarrenal relativa), enfriamiento (paracetamol, no aspirina), líquidos, tratar el desencadenante.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Mujer joven con exoftalmos y bocio difuso → Graves → <b>metimazol + BB</b>.</li>
<li>Embarazada en el 1er trimestre con Graves → <b>PTU</b>.</li>
<li>Tirotoxicosis con tiroides dolorosa y captación baja → De Quervain → <b>BB + AINE</b>.</li>
<li>Tirotoxicosis con tiroglobulina baja y captación baja → <b>levotiroxina facticia</b>.</li>
<li>Fiebre y faringitis con metimazol → <b>suspender y BH</b> (agranulocitosis).</li>
<li>Fiebre de 40, FA y delirio en Graves tras cirugía → tormenta → <b>las 4 P</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Las 4 P de la tormenta: Propranolol, PTU, Potasio yoduro, Prednisona', d: 'Y el yodo siempre 1 h después del antitiroideo para no darle materia prima a la glándula.' },
      pearl: 'La captación de yodo separa lo que fabrica de más (alta: Graves, nódulos) de lo que se derrama o viene de fuera (baja: tiroiditis, exógena). Solo en la primera sirven los antitiroideos.',
      trap: 'El yodo radiactivo empeora la oftalmopatía de Graves: si es activa y moderada-grave, prefiere metimazol o cirugía; si es leve, cúbrelo con prednisona.',
      guide: [
        'ATA 2016: metimazol es de elección salvo 1er trimestre del embarazo, tormenta tiroidea o reacción al metimazol.',
        'Tu guía menciona PTU “1º, metimazol 2º, PTU 3º” en embarazo; la recomendación actual es PTU en el 1er trimestre y metimazol desde el 2º.'
      ],
      refs: [
        'Ross DS, et al. 2016 ATA Guidelines for diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis. Thyroid 2016.',
        'Kahaly GJ, et al. 2018 ETA Guideline for the management of Graves’ hyperthyroidism. Eur Thyroid J 2018.',
        'Burch HB, Wartofsky L. Life-threatening thyrotoxicosis: thyroid storm. Endocrinol Metab Clin North Am 1993.',
        'Bartalena L, et al. 2021 EUGOGO guidelines for Graves’ orbitopathy. Eur J Endocrinol 2021.'
      ]
    }
  },

  guias: {
    hipertiroidismo: { src: ENDO,
      puntos: [
        'Graves (anti-receptor de TSH) 60–80 %; adenoma tóxico y bocio multinodular; tiroiditis transitoria.',
        'Exoftalmos, mixedema pretibial y soplo tiroideo: solo Graves. Tormenta: FA, fiebre, delirio.',
        'Captación de yodo: Graves difusa alta, BMN múltiples nódulos, adenoma un área, tiroiditis y hormona exógena baja.',
        'Metimazol (inhibe peroxidasa) o PTU (además inhibe la desyodinasa); BB para síntomas; yodo 131 o tiroidectomía como definitivos.',
        'Tormenta: escala de Burch-Wartofsky &gt;45; propranolol, antipiréticos, líquidos IV con dextrosa, PTU, yoduro de potasio, glucocorticoides.'
      ],
      ojo: ['En embarazo: <b>PTU en el 1er trimestre y metimazol a partir del 2º</b> (ATA 2016), por la hepatotoxicidad del PTU.'],
      cards: [['Hipocalcemia tras tiroidectomía', 'Hipoparatiroidismo: gluconato de calcio']] }
  },

  cards: [
    ['Tirotoxicosis', 'TSH suprimida + T4/T3 libres altas'],
    ['Causa #1 de hipertiroidismo', 'Enfermedad de Graves'],
    ['Anticuerpo de Graves', 'TRAb (anti-receptor de TSH, estimulante)'],
    ['Hallazgos exclusivos de Graves', 'Oftalmopatía, mixedema pretibial, acropaquia'],
    ['Captación alta difusa', 'Graves'],
    ['Captación baja + tiroglobulina baja', 'Levotiroxina exógena (facticia)'],
    ['Captación baja + tiroides dolorosa', 'Tiroiditis de De Quervain'],
    ['Antitiroideo de elección', 'Metimazol'],
    ['Cuándo PTU', 'Embarazo 1er trimestre y tormenta tiroidea'],
    ['Efecto grave de ambos antitiroideos', 'Agranulocitosis (fiebre + faringitis → BH)'],
    ['Efecto específico del PTU', 'Hepatotoxicidad grave'],
    ['Yodo radiactivo: contraindicación', 'Embarazo y lactancia; empeora oftalmopatía activa'],
    ['Las 4 P de la tormenta', 'Propranolol, PTU, Potasio yoduro (1 h después), Prednisona/hidrocortisona'],
    ['Hipertiroidismo apático', 'Anciano con pérdida de peso, FA e IC sin síntomas adrenérgicos'],
    ['Complicaciones de tiroidectomía', 'Hipocalcemia (hipoparatiroidismo) y lesión del laríngeo recurrente']
  ],

  questions: [
    q({ id: 'hipertiroidismo-01', dif: 1, stem: 'Mujer de 28 años con pérdida de peso, palpitaciones, temblor, exoftalmos y bocio difuso con soplo. TSH <0.01, T4 libre alta. ¿Diagnóstico?', opts: ['Bocio multinodular tóxico', 'Enfermedad de Graves', 'Tiroiditis de De Quervain', 'Adenoma tóxico', 'Tiroiditis de Hashimoto'], ans: 1,
      exp: 'Bocio difuso con soplo y oftalmopatía son característicos de Graves; se confirma con TRAb positivos, sin necesidad de gammagrama.', why: ['El bocio multinodular tóxico suele presentarse en ancianos, es nodular y no causa oftalmopatía.', '', 'La De Quervain duele, tiene VSG alta y no causa exoftalmos ni bocio con soplo.', 'El adenoma tóxico es un nódulo único hiperfuncionante, sin oftalmopatía ni bocio difuso.', 'Hashimoto suele dar hipotiroidismo; su fase tóxica transitoria no explica el bocio difuso con soplo.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-02', dif: 2, stem: 'Paciente con tirotoxicosis, tiroides no dolorosa, tiroglobulina baja y captación de yodo baja. ¿Causa?', opts: ['Enfermedad de Graves', 'Ingesta de levotiroxina exógena', 'Tiroiditis silente indolora', 'Tirotoxicosis inducida por yodo', 'Struma ovarii (teratoma ovárico)'], ans: 1,
      exp: 'La hormona exógena suprime la glándula: captación baja y tiroglobulina baja. En la tiroiditis la tiroglobulina está alta.', why: ['En Graves la captación de yodo está alta y difusa, y la tiroglobulina no está suprimida.', '', 'La tiroiditis silente también tiene captación baja, pero la tiroglobulina está alta por destrucción folicular.', 'La captación es baja por la carga de yodo, pero la tiroglobulina estaría alta, no baja.', 'En la struma ovarii la captación aparece en la pelvis y la tiroglobulina no está suprimida.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-03', dif: 2, stem: 'Mujer con Graves en la semana 8 de embarazo. ¿Antitiroideo de elección?', opts: ['Metimazol', 'Propiltiouracilo', 'Carbimazol', 'Yoduro de potasio', 'Perclorato de potasio'], ans: 1,
      exp: 'En el 1er trimestre se prefiere PTU (el metimazol se asocia a embriopatía); desde el 2º trimestre se cambia a metimazol.', why: ['En el primer trimestre el metimazol se asocia a embriopatía (aplasia cutis, atresia de coanas); se usa desde el segundo.', '', 'El carbimazol es profármaco del metimazol y comparte su riesgo de embriopatía en el primer trimestre.', 'El yoduro solo se usa por periodos cortos, como en la preparación quirúrgica, y puede causar bocio fetal.', 'El perclorato bloquea la captación de yodo y se reserva para casos especiales, como la tirotoxicosis por amiodarona.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-04', dif: 1, stem: 'Paciente con Graves tratada con metimazol que presenta fiebre y odinofagia. ¿Qué haces?', opts: ['Continuar el metimazol y dar amoxicilina', 'Suspender el metimazol y medir neutrófilos', 'Cambiar a propiltiouracilo y pedir BH', 'Bajar la dosis de metimazol a la mitad y vigilar', 'Continuar el metimazol y agregar propranolol'], ans: 1,
      exp: 'Fiebre y odinofagia con tionamidas sugieren agranulocitosis (neutrófilos <500): suspender el fármaco y pedir BH con diferencial de inmediato. No cambiar a PTU por la reacción cruzada.', why: ['Fiebre con odinofagia en usuaria de metimazol obliga a descartar agranulocitosis antes de seguir el fármaco.', '', 'La agranulocitosis puede repetirse con propiltiouracilo por reacción cruzada; no se cambia de tionamida.', 'Ante sospecha de agranulocitosis el antitiroideo se suspende por completo, no se reduce la dosis.', 'El propranolol controla síntomas adrenérgicos, pero no atiende la posible agranulocitosis.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-05', dif: 2, stem: 'Hombre de 75 años con FA nueva, pérdida de peso e IC, sin temblor ni ansiedad. TSH suprimida. ¿Cómo se llama esta presentación?', opts: ['Tormenta tiroidea', 'Hipertiroidismo apático', 'Tiroiditis subaguda granulomatosa', 'Coma mixedematoso', 'Síndrome del eutiroideo enfermo'], ans: 1,
      exp: 'En ancianos el hipertiroidismo se presenta con pérdida de peso, FA o IC y pocos síntomas adrenérgicos.', why: ['La tormenta tiroidea cursa con fiebre alta, delirio y falla multiorgánica, que este paciente no tiene.', '', 'La tiroiditis granulomatosa causa dolor cervical, fiebre y VSG alta, ausentes en este caso.', 'El coma mixedematoso es hipotiroidismo grave con hipotermia y bradicardia, lo contrario de esta presentación.', 'En el eutiroideo enfermo la T3 está baja y no hay tirotoxicosis con FA y pérdida de peso.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-06', dif: 3, stem: 'Paciente con Graves no controlado operado de apendicitis que presenta T 40.5 °C, FA a 160, ictericia y agitación. ¿Tratamiento?', opts: ['Propranolol y paracetamol, sin antitiroideos ni yodo', 'PTU, luego yoduro, propranolol e hidrocortisona', 'PTU, luego yoduro, propranolol y aspirina', 'Yodo radiactivo urgente, propranolol e hidrocortisona', 'Yoduro de potasio sin PTU, propranolol e hidrocortisona'], ans: 1,
      exp: 'Tormenta tiroidea: propranolol, PTU, yoduro de potasio al menos 1 h después del PTU, hidrocortisona, enfriamiento y medidas de soporte. El yodo antes del antitiroideo da materia prima a la glándula y la aspirina se evita (desplaza la hormona de su proteína).', why: ['Sin antitiroideo ni yodo no se frena la síntesis ni la liberación hormonal, y la tormenta tiene alta mortalidad.', '', 'La aspirina desplaza la T4 de su proteína transportadora y aumenta la hormona libre; para la fiebre se usa paracetamol.', 'El yodo radiactivo tarda semanas en actuar y puede liberar más hormona; no sirve en la urgencia.', 'El yoduro sin antitiroideo previo da sustrato para sintetizar más hormona; primero va el PTU.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-07', dif: 2, stem: 'Mujer de 68 años con bocio multinodular tóxico. ¿Tratamiento definitivo preferido?', opts: ['Metimazol de por vida', 'Yodo radiactivo o tiroidectomía', 'Propranolol o diltiazem de por vida', 'Metimazol 12 a 18 meses y suspender', 'Observación con TSH cada 6 meses'], ans: 1,
      exp: 'Los nódulos autónomos no remiten con antitiroideos: el tratamiento definitivo es yodo radiactivo o cirugía (esta si es compresivo).', why: ['El metimazol controla pero no cura; a largo plazo se reserva para quien no acepta o no puede recibir tratamiento definitivo.', '', 'Los betabloqueadores y calcioantagonistas solo controlan síntomas y no frenan la producción de hormona.', 'El esquema de 12 a 18 meses busca remisión en Graves; los nódulos autónomos recaen al suspender.', 'El hipertiroidismo franco en una mujer de 68 años aumenta el riesgo de FA y osteoporosis; debe tratarse.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-08', dif: 2, stem: 'Paciente con Graves y oftalmopatía activa moderada-grave que fuma. ¿Qué tratamiento definitivo debe evitarse?', opts: ['Metimazol', 'Yodo radiactivo', 'Tiroidectomía total', 'Propranolol', 'Metilprednisolona IV'], ans: 1,
      exp: 'El yodo radiactivo puede empeorar la oftalmopatía (más con tabaquismo). Se prefieren metimazol o cirugía; los esteroides IV tratan la órbita.', why: ['El metimazol no empeora la oftalmopatía y es una opción adecuada mientras está activa.', '', 'La tiroidectomía total no agrava la oftalmopatía y es una opción definitiva adecuada en este caso.', 'El propranolol solo controla síntomas y no tiene efecto negativo sobre la órbita.', 'La metilprednisolona IV es el tratamiento de primera línea de la oftalmopatía activa moderada a grave.'], ref: 'EUGOGO 2021' }),
    q({ id: 'hipertiroidismo-09', dif: 2, stem: 'Dos días después de una tiroidectomía total la paciente refiere parestesias peribucales y espasmo carpopedal. ¿Qué das?', opts: ['Levotiroxina IV', 'Gluconato de calcio IV', 'Sulfato de magnesio IV', 'Bicarbonato de sodio IV', 'Calcitriol oral'], ans: 1,
      exp: 'Hipocalcemia por lesión o resección de paratiroides: calcio IV, después calcio oral y calcitriol.', why: ['La levotiroxina se repone tras la tiroidectomía, pero no corrige la hipocalcemia sintomática.', '', 'El magnesio se repone solo si hay hipomagnesemia; esta tetania es por hipoparatiroidismo posquirúrgico.', 'La alcalinización reduce el calcio ionizado y empeora la tetania.', 'El calcitriol no corrige de inmediato la hipocalcemia; con tetania primero va calcio IV y después calcio oral con calcitriol.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-10', dif: 2, stem: 'Paciente con palpitaciones, tiroides dolorosa a la palpación, fiebre, VSG 90 y captación de yodo baja. ¿Tratamiento?', opts: ['Metimazol y propranolol', 'Betabloqueador y un AINE', 'Yodo radiactivo y AINE', 'Levotiroxina y prednisona oral', 'Antibiótico IV y drenaje quirúrgico'], ans: 1,
      exp: 'Tiroiditis de De Quervain: la tirotoxicosis es por liberación, no por síntesis, y los antitiroideos no sirven. Se trata con betabloqueador y AINE; prednisona si el dolor es intenso o no responde.', why: ['El metimazol inhibe la síntesis, y aquí la tirotoxicosis es por liberación de hormona preformada.', '', 'Con captación baja la glándula no concentra el yodo radiactivo, y la tiroiditis además es transitoria.', 'La levotiroxina no se da en la fase tirotóxica; solo se usa si después aparece hipotiroidismo sintomático.', 'Es el manejo de la tiroiditis supurativa con absceso; la VSG alta con captación baja indica De Quervain.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-11', dif: 2, stem: '¿Qué antitiroideo además de inhibir la síntesis bloquea la conversión periférica de T4 a T3?', opts: ['Metimazol', 'Propiltiouracilo', 'Carbimazol', 'Yoduro de potasio', 'Perclorato de potasio'], ans: 1,
      exp: 'El PTU inhibe la desyodinasa tipo 1 periférica; por eso se prefiere en la tormenta. Los BB (propranolol) y los esteroides también la bloquean.', why: ['El metimazol inhibe la peroxidasa tiroidea, pero no bloquea la desyodinasa periférica.', '', 'El carbimazol es profármaco del metimazol y comparte su mecanismo, sin efecto periférico.', 'El yoduro en dosis altas bloquea sobre todo la liberación hormonal y, de forma transitoria, la síntesis.', 'El perclorato bloquea la captación de yodo por el simportador, no la conversión periférica de T4.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-12', dif: 1, stem: 'Paciente con hipertiroidismo y palpitaciones. ¿Qué fármaco das para el control sintomático mientras actúa el antitiroideo?', opts: ['Propranolol oral', 'Digoxina oral', 'Amiodarona oral', 'Adenosina IV', 'Diltiazem IV en bolo'], ans: 0,
      exp: 'El betabloqueador controla temblor, taquicardia y ansiedad; el propranolol además reduce la conversión de T4 a T3.', why: ['', 'La digoxina es poco eficaz en la tirotoxicosis por su mayor depuración y el tono adrenérgico aumentado.', 'La amiodarona aporta gran cantidad de yodo y puede empeorar la tirotoxicosis; no está indicada.', 'La adenosina termina taquicardias supraventriculares por reentrada, no controla una taquicardia sinusal.', 'Los calcioantagonistas orales son alternativa solo si el betabloqueador está contraindicado; el bolo IV no aplica aquí.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-13', dif: 2, stem: 'Paciente con TSH alta y T4 libre alta, con síntomas de tirotoxicosis y macroadenoma hipofisario. ¿Diagnóstico?', opts: ['Enfermedad de Graves', 'Adenoma hipofisario productor de TSH', 'Resistencia a hormona tiroidea', 'Hipertiroidismo facticio por levotiroxina', 'Síndrome del eutiroideo enfermo'], ans: 1,
      exp: 'TSH inapropiadamente alta con T4 alta indica hipertiroidismo central (TSHoma) o resistencia a hormona tiroidea.', why: ['En Graves la TSH está suprimida por la retroalimentación negativa de la T4 alta.', '', 'También da TSH y T4 altas, pero suele ser poco sintomática y no explica el macroadenoma.', 'La levotiroxina exógena suprime la TSH; no puede estar alta en la tirotoxicosis facticia.', 'En el eutiroideo enfermo la T3 baja y no hay T4 libre alta con tirotoxicosis clínica.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-14', dif: 3, stem: 'Paciente con bocio multinodular que recibe contraste yodado para una TC y 3 semanas después desarrolla tirotoxicosis. ¿Fenómeno?', opts: ['Efecto Wolff-Chaikoff', 'Fenómeno de Jod-Basedow', 'Fenómeno de escape tiroideo', 'Efecto Somogyi', 'Tiroiditis de De Quervain'], ans: 1,
      exp: 'Jod-Basedow: el exceso de yodo en una glándula con nódulos autónomos aumenta la síntesis hormonal.', why: ['Wolff-Chaikoff es la inhibición transitoria de la síntesis por exceso de yodo; tiende a hipotiroidismo, no a tirotoxicosis.', '', 'El escape es la recuperación de la síntesis normal tras el bloqueo de Wolff-Chaikoff; no causa tirotoxicosis.', 'El efecto Somogyi es hiperglucemia matutina de rebote tras hipoglucemia nocturna por insulina.', 'La De Quervain es dolorosa y posviral; el contraste yodado sobre un bocio nodular orienta a Jod-Basedow.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-15', dif: 2, stem: 'Paciente con Graves tratada con yodo radiactivo. 4 meses después tiene fatiga y TSH de 18. ¿Qué pasó y qué haces?', opts: ['Recaída de Graves: segunda dosis de yodo', 'Hipotiroidismo posablación: levotiroxina', 'Tormenta tiroidea tardía: PTU y propranolol', 'Eutiroideo enfermo: repetir en 6 semanas', 'Tiroiditis por radiación: prednisona'], ans: 1,
      exp: 'El hipotiroidismo es la consecuencia esperada (y buscada) del yodo radiactivo en Graves; se trata con levotiroxina.', why: ['Una TSH de 18 indica hipotiroidismo; en la recaída de Graves la TSH seguiría suprimida.', '', 'No hay fiebre, taquicardia ni delirio, y la TSH alta descarta tirotoxicosis.', 'No hay enfermedad grave aguda que explique el perfil; la TSH alta tras yodo radiactivo es hipotiroidismo.', 'La tiroiditis por radiación aparece en las primeras semanas con dolor y tirotoxicosis transitoria, no con TSH alta a los 4 meses.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-16', dif: 2, stem: 'Paciente con tirotoxicosis y TRAb positivos. ¿Es necesario el gammagrama para diagnosticar Graves?', opts: ['Sí; para confirmar Graves antes de tratar', 'No; los TRAb positivos ya confirman Graves', 'No; la TSH suprimida por sí sola confirma Graves', 'Sí; si además hay oftalmopatía', 'Sí; para diferenciarlo de una tiroiditis silente'], ans: 1,
      exp: 'Los TRAb positivos con clínica típica confirman Graves; la captación o el gammagrama se reservan para cuando la causa no es clara o se planea yodo radiactivo.', why: ['Con TRAb positivos y cuadro típico el diagnóstico está hecho, y el metimazol puede iniciarse sin gammagrama.', '', 'La TSH suprimida indica tirotoxicosis de cualquier causa; lo que confirma Graves en este caso son los TRAb positivos.', 'La oftalmopatía apoya todavía más el diagnóstico de Graves; no es indicación de pedir gammagrama.', 'Los TRAb positivos ya distinguen Graves de la tiroiditis silente, que cursa con TRAb negativos.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-17', dif: 2, stem: '¿Qué efecto adverso es característico del propiltiouracilo y limita su uso?', opts: ['Embriopatía por aplasia cutis', 'Falla hepática fulminante', 'Hipoglucemia autoinmune', 'Nefritis intersticial aguda', 'Fibrosis pulmonar'], ans: 1,
      exp: 'El PTU puede causar falla hepática fulminante; por eso solo se usa en el 1er trimestre y en la tormenta.', why: ['La embriopatía (aplasia cutis, atresia de coanas) es del metimazol; por eso se prefiere PTU en el 1er trimestre.', '', 'La hipoglucemia autoinmune por anticuerpos contra insulina se describe con metimazol, no con PTU.', 'La nefritis intersticial no es un efecto característico de las tionamidas; se asocia a AINE, penicilinas e IBP.', 'La fibrosis pulmonar es efecto adverso de la amiodarona, no de los antitiroideos.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-18', dif: 1, stem: '¿Qué arritmia es la complicación cardiaca más común del hipertiroidismo?', opts: ['Bloqueo AV completo', 'Fibrilación auricular', 'Taquicardia ventricular', 'Bradicardia sinusal', 'Torsade de pointes'], ans: 1,
      exp: 'La FA aparece en 10–15 % de los hipertiroideos, sobre todo ancianos. Pide TSH en toda FA nueva.', why: ['El bloqueo AV completo no es típico del hipertiroidismo; sugiere enfermedad del sistema de conducción o fármacos.', '', 'La taquicardia ventricular es rara en el hipertiroidismo y sugiere cardiopatía estructural subyacente.', 'La bradicardia sinusal es típica del hipotiroidismo; el hipertiroidismo causa taquicardia.', 'La torsade se asocia a QT largo, hipokalemia o fármacos, no al exceso de hormona tiroidea.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-19', dif: 2, stem: 'Antes de una tiroidectomía por Graves se administra yoduro de potasio (Lugol) por 10 días. ¿Para qué?', opts: ['Bloquear la conversión periférica de T4 a T3', 'Reducir la vascularidad y la liberación hormonal', 'Prevenir la hipocalcemia y la tetania posoperatorias', 'Reducir la oftalmopatía y el edema orbitario', 'Evitar la agranulocitosis y la hepatotoxicidad'], ans: 1,
      exp: 'El yodo en dosis altas reduce la liberación hormonal y la vascularidad de la tiroides (menos sangrado); se da con el paciente ya eutiroideo con metimazol.', why: ['Bloquean la conversión periférica el PTU, el propranolol, los esteroides y los contrastes yodados, no el Lugol.', '', 'La hipocalcemia posoperatoria depende del daño a las paratiroides; el yodo no la previene.', 'El yodo no trata la oftalmopatía; esta responde a esteroides IV u otras terapias inmunomoduladoras.', 'El yoduro no previene los efectos adversos de las tionamidas; esos dependen del fármaco y se vigilan.'], ref: 'ATA 2016' }),
    q({ id: 'hipertiroidismo-20', dif: 2, stem: 'Paciente con hipertiroidismo subclínico persistente (TSH <0.1, T4 normal) de 70 años con osteoporosis. ¿Conducta?', opts: ['Observar porque la T4 libre es normal', 'Tratar por el riesgo de FA y fracturas', 'Dar calcio y vitamina D y vigilar la TSH', 'Repetir TSH en 12 meses sin tratar', 'Iniciar alendronato y repetir TSH en 1 año'], ans: 1,
      exp: 'En mayores de 65 años con TSH <0.1 se recomienda tratar por el riesgo de FA, osteoporosis y mortalidad cardiovascular.', why: ['Con TSH menor de 0.1 persistente y edad mayor de 65 años, el riesgo de FA y fracturas justifica tratar.', '', 'Calcio y vitamina D no corrigen el exceso de hormona tiroidea que acelera la pérdida ósea y favorece la FA.', 'La TSH suprimida ya es persistente; posponer un año mantiene el riesgo de FA y fracturas.', 'El alendronato no corrige el exceso de hormona tiroidea; primero se trata la causa de la pérdida ósea.'], ref: 'ATA 2016' })
  ]
};
