// Tema 40 · Hipercalcemia y osteoporosis (Endocrinología, semana 11)
const T = { topic: 'calcio', subj: 'endo' };
const q = (o) => ({ ...T, ...o });
const ENDO = { short: 'De tu Guía Endocrino', vs: 'tu guía', name: 'Guía Endocrino · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1ng1BpGOd1JywQaChMt0YWLQIRemXzi5hyUV_XVmYpsM/edit' };

export default {
  lessons: {
    calcio: {
      hook: 'Calcio alto: mide la PTH. Alta = hiperparatiroidismo primario (ambulatorio). Baja = cáncer (hospitalizado) u otras causas. La osteoporosis se diagnostica con DXA (T ≤ −2.5) o con una fractura por fragilidad, y se trata con bisfosfonatos.',
      nn: [], yt: 'hypercalcemia approach PTH osteoporosis treatment',
      video: [
        { ch: 'El calcio y quién lo regula', sc: [
          { v: { k: 'title', t: 'Hipercalcemia y osteoporosis', s: 'Semana 11 · Endocrinología' },
            say: 'Semana once: el calcio. La hipercalcemia, que en consulta casi siempre es por paratiroides y en el hospital por cáncer, y la osteoporosis, que se trata para evitar fracturas.' },
          { v: { k: 'case', t: 'Piedras y huesos', p: { name: 'Leticia', age: 58, sex: 'M', skin: '#E2B08A', hair: '#5A4A3A', gown: '#B48CFF' }, text: 'Tercer cálculo renal en dos años. Estreñimiento, cansancio y algo de tristeza. DXA de cadera con T-score de −2.7.', vit: { Ca: '11.4', P: '2.2', PTH: '128', Alb: '4.0' } },
            say: 'Leticia tiene cincuenta y ocho años y va por su tercer cálculo renal en dos años. Tiene estreñimiento, cansancio y se siente triste. Su calcio es de once punto cuatro, el fósforo está bajo y la paratohormona alta. Su densitometría de cadera da una T de menos dos punto siete.' },
          { v: { k: 'mech', t: 'Hiperparatiroidismo: la PTH mueve el calcio',
              nodes: [{ id: 'ade', ic: 'cell', l: 'Adenoma', st: 'bad', at: [0, 0] }, { id: 'pth', ic: 'hormone', l: 'PTH alta', st: 'up', at: [1, 0] },
                { id: 'hue', ic: 'bone', l: 'Hueso suelta', st: 'down', at: [0, 1] }, { id: 'rin', ic: 'kidney', l: 'Riñón: bota P', at: [2, 1] }, { id: 'vitd', ic: 'gut', l: 'Vitamina D', st: 'up', at: [1, 1] },
                { id: 'ca', ic: 'ca', l: 'Calcio alto', st: 'up', at: [1, 2] }, { id: 'lito', ic: 'stone', l: 'Cálculos', st: 'bad', at: [2, 2] }],
              links: [['ade', 'pth'], ['pth', 'hue'], ['pth', 'rin'], ['pth', 'vitd'], ['hue', 'ca'], ['rin', 'ca'], ['vitd', 'ca'], ['ca', 'lito']],
              beats: ['ade', 'pth', 'hue', 'rin', 'vitd', 'ca', 'lito'] },
            say: 'En Leticia, una de las cuatro paratiroides, detrás de la tiroides, creció como un adenoma. El adenoma escucha mal al calcio: sigue soltando paratohormona aunque el calcio ya esté alto. La PTH saca calcio del hueso, y con los años el hueso se adelgaza: la osteoporosis de Leticia. En el riñón retiene calcio y bota fósforo: por eso su fósforo está bajo. Además activa la vitamina D, que absorbe más calcio en el intestino. Las tres vías suben el calcio de la sangre: once punto cuatro. Y llega tanto calcio al riñón que la orina se satura y forma piedras: sus tres cálculos.' },
          { v: { k: 'big', h: 'Calcio corregido', t: 'Ca + 0.8 × (4 − Alb)', s: 'Hipercalcemia: más de 10.5 mg/dL. Grave: 14 o más. Si hay duda, mide calcio iónico.' },
            say: 'Antes de interpretar, corrige el calcio por la albúmina: al calcio medido súmale cero punto ocho por cada gramo que la albúmina esté por debajo de cuatro. Si hay duda, mide el calcio iónico.' },
          { v: { k: 'range', t: 'Calcio sérico (corregido)', unit: 'mg/dL', min: 8.5, max: 18,
              bands: [[10.5, 'Normal', 'ok'], [14, 'Hipercalcemia', 'warn', 1], [18, 'Grave: urgencia', 'bad']],
              stops: [9.5, 12.5, 15, 11.4] },
            say: 'Lo normal va de ocho punto cinco a diez punto cinco miligramos por decilitro. Arriba de diez punto cinco es hipercalcemia. Con catorce o más es grave, con deshidratación, confusión y arritmias: es una urgencia. Leticia tiene once punto cuatro con albúmina normal: una hipercalcemia leve, de consulta.' }
        ] },
        { ch: 'Hipercalcemia: la causa', sc: [
          { v: { k: 'mech', t: 'Huesos, piedras, quejas y gemidos',
              nodes: [{ id: 'ca', ic: 'ca', l: 'Calcio alto', st: 'up', at: [1, 0] }, { id: 'cor', ic: 'heart', l: 'QT corto', at: [2, 0] }, { id: 'hue', ic: 'bone', l: 'Huesos', st: 'bad', at: [0, 1] },
                { id: 'pie', ic: 'stone', l: 'Piedras', st: 'bad', at: [1, 1] }, { id: 'gut', ic: 'gut', l: 'Quejas', st: 'down', at: [2, 1] }, { id: 'cer', ic: 'brain', l: 'Gemidos', st: 'down', at: [0, 0] }],
              links: [['ca', 'cor'], ['ca', 'hue'], ['ca', 'pie'], ['ca', 'gut'], ['ca', 'cer']],
              beats: ['ca', 'cor', 'hue', 'pie', 'gut', 'cer'] },
            say: 'El calcio alto vuelve menos excitables al nervio, al músculo y al intestino: todo se apaga un poco. En el corazón acorta la repolarización: QT corto en el electrocardiograma. Huesos: la PTH los descalcifica y duelen. Piedras: cálculos renales, como los de Leticia. Quejas abdominales: intestino lento con estreñimiento y náusea, úlcera y pancreatitis. Gemidos psíquicos: el cerebro también se apaga, desde el cansancio y la tristeza de Leticia hasta la confusión y el coma.' },
          { v: { k: 'organ', t: 'El riñón con calcio de más', scale: 0, ids: ['right-kidney', 'right-ureter', 'left-kidney'], at: [0, 1, 2, 3] },
            say: 'Míralo en los riñones. El calcio se deposita en el riñón: cálculos y nefrocalcinosis, que con los años bajan el filtrado. Cuando una piedra baja por el uréter da el cólico: por eso en la litiasis recurrente se piden calcio y PTH. Y el calcio alto impide que el riñón concentre la orina, como una diabetes insípida nefrogénica: poliuria y deshidratación.' },
          { v: { k: 'predict', q: 'Si el calcio sube por un cáncer, ¿qué hace una paratiroides sana?', opts: ['Suelta más PTH', 'Apaga la PTH', 'No se entera'], a: 1,
              then: { k: 'mech', t: 'Paratiroides sana: el sensor la apaga',
                nodes: [{ id: 'tum', ic: 'cell', l: 'Tumor', st: 'bad', at: [0, 0] }, { id: 'ca', ic: 'ca', l: 'Calcio alto', st: 'up', at: [1, 0] },
                  { id: 'sen', ic: 'receptor', l: 'Sensor de Ca', at: [2, 0] }, { id: 'pth', ic: 'hormone', l: 'PTH suprimida', st: 'down', at: [2, 1] }],
                links: [['tum', 'ca'], ['ca', 'sen'], ['sen', 'pth', 'brake']],
                beats: [['tum', 'ca'], 'sen', 'pth'] } },
            say: 'Predice. Si el calcio sube por un cáncer y no por un adenoma, ¿qué hace una paratiroides sana?',
            exp: 'Apaga la PTH. Cada paratiroides tiene un sensor de calcio: cuando el calcio sube, deja de soltar hormona. Por eso, con calcio alto, una PTH suprimida dice que el calcio viene de otro lado. Y una PTH alta, o aun normal, dice que la glándula ya no escucha bien a su sensor.' },
          { v: { k: 'vs', a: 'PTH alta o normal', b: 'PTH baja', rows: [['Causa #1', 'Hiperparatiroidismo primario', 'Cáncer'], ['Dónde', 'Paciente ambulatorio', 'Paciente hospitalizado'], ['Mecanismo', 'Adenoma en 85%', 'PTHrP, metástasis, calcitriol'], ['Siguiente estudio', 'Calciuria', 'PTHrP, vitamina D, electroforesis']] },
            say: 'El primer estudio es la PTH. Alta o inapropiadamente normal es hiperparatiroidismo primario, la causa número uno en consulta, casi siempre por un adenoma único. Suprimida, piensa en cáncer, la causa número uno en hospitalizados. Lo hace con péptido relacionado con PTH en el epidermoide, con metástasis óseas o mieloma, o con calcitriol en linfomas. Ahí se piden PTHrP, vitamina D y electroforesis de proteínas.' },
          { v: { k: 'list', t: 'Otras con PTH baja', items: ['Granulomatosas: sarcoidosis, TB (calcitriol)', 'Intoxicación por vitamina D', 'Tiazidas', 'Inmovilización', 'Síndrome de leche y alcalinos'] },
            say: 'Otras causas con PTH baja: sarcoidosis y tuberculosis, cuyos macrófagos fabrican calcitriol; intoxicación por vitamina D; tiazidas; inmovilización prolongada; y el síndrome de leche y alcalinos.' },
          { v: { k: 'mech', t: 'Hipercalcemia hipocalciúrica familiar',
              nodes: [{ id: 'sen', ic: 'receptor', l: 'Sensor falla', st: 'bad', at: [1, 0] }, { id: 'pth', ic: 'hormone', l: 'PTH normal', at: [0, 1] }, { id: 'rin', ic: 'kidney', l: 'Riñón retiene', st: 'up', at: [2, 1] },
                { id: 'ca', ic: 'ca', l: 'Calcio alto', st: 'up', at: [0, 2] }, { id: 'ori', ic: 'fluid', l: 'Calciuria baja', st: 'down', at: [2, 2] }],
              links: [['sen', 'pth'], ['sen', 'rin'], ['pth', 'ca'], ['rin', 'ca'], ['rin', 'ori']],
              beats: ['sen', 'pth', 'ca', 'rin', 'ori'], at: [0, 2, 3, 4, 5] },
            say: 'Una enfermedad imita al adenoma: la hipercalcemia hipocalciúrica familiar. El sensor de calcio nace defectuoso, y necesita más calcio para darse por enterado. La paratiroides cree que falta calcio y sigue soltando PTH, normal o algo alta. Así el calcio se queda alto toda la vida, pero sin daño. El riñón usa el mismo sensor, y retiene casi todo el calcio. La orina casi no lleva calcio: la depuración de calcio entre creatinina es menor de cero punto cero uno.' },
          { v: { k: 'tip', kind: 'trap', t: 'Calcio alto con PTH normal y calciuria MUY baja = hipercalcemia hipocalciúrica familiar. No se opera.' },
            say: 'Trampa: calcio alto, PTH normal y calcio en orina muy bajo es hipercalcemia hipocalciúrica familiar, y no se opera. Por eso a Leticia se le mide el calcio en orina antes de la cirugía.' },
          { v: { k: 'quiz', q: 'Fumador con masa pulmonar central, Ca 14.8, PTH suprimida. ¿Mecanismo?', opts: ['PTH de un adenoma', 'PTHrP del tumor', 'Calcitriol del tumor'], a: 1 },
            say: 'Pausa. Fumador con una masa pulmonar central, calcio de catorce punto ocho y PTH suprimida. ¿Cuál es el mecanismo?',
            exp: 'Péptido relacionado con la PTH secretado por un carcinoma epidermoide. Imita a la PTH en hueso y riñón, pero la PTH real queda suprimida.' }
        ] },
        { ch: 'Tratar la hipercalcemia', sc: [
          { v: { k: 'mech', t: 'Hipercalcemia grave: dónde actúa cada fármaco',
              nodes: [{ id: 'ost', ic: 'bone', l: 'Osteoclasto', st: 'bad', at: [0, 0] }, { id: 'ca', ic: 'ca', l: 'Calcio 14.8', st: 'up', at: [1, 0] }, { id: 'pol', ic: 'kidney', l: 'Poliuria', st: 'up', at: [2, 0] },
                { id: 'des', ic: 'fluid', l: 'Deshidratado', st: 'bad', at: [2, 1] }, { id: 'tfg', ic: 'kidney', l: 'Filtra menos', st: 'down', at: [1, 1] }],
              links: [['ost', 'ca'], ['ca', 'pol'], ['pol', 'des'], ['des', 'tfg'], ['tfg', 'ca']],
              beats: ['ost', 'ca', 'pol', 'des', 'tfg'],
              block: [{ at: 'des', by: 'Salina 0.9%', ic: 'fluid' }, { at: 'ost>ca', by: 'Calcitonina: horas', ic: 'syringe' }, { at: 'ost', by: 'Zoledronato: días', ic: 'syringe' }],
              at: [0, 2, 3, 4, 5, 6, 7, 8] },
            say: 'Volvamos al fumador con calcio de catorce punto ocho. El tumor activa a los osteoclastos, que disuelven el hueso sin parar. El calcio sube a niveles graves. El calcio alto impide concentrar la orina, y el paciente orina de más. Así se deshidrata, y su filtrado cae. Con menos filtrado elimina menos calcio, y sube más: un círculo vicioso. Por eso lo primero es salina al cero punto nueve, de doscientos a trescientos mililitros por hora. La calcitonina frena al osteoclasto en horas, pero a las cuarenta y ocho horas deja de funcionar. El zoledronato tarda de dos a cuatro días, pero apaga al osteoclasto por semanas. Con enfermedad renal o si no responde, denosumab; si es granulomatosa o linfoma, esteroide; con falla renal, hemodiálisis. El diurético de asa, solo con sobrecarga.' },
          { v: { k: 'predict', q: 'Calcitonina y zoledronato el día uno. ¿Cuál sigue bajando el calcio al día cuatro?', opts: ['La calcitonina', 'El zoledronato', 'Ninguno de los dos'], a: 1,
              then: { k: 'mech', t: 'Uno cubre las horas, el otro los días',
                nodes: [{ id: 'cal', ic: 'syringe', l: 'Calcitonina', at: [0, 0] }, { id: 'rec', ic: 'receptor', l: 'Se agota: 48 h', st: 'down', at: [1, 0] },
                  { id: 'zol', ic: 'syringe', l: 'Zoledronato', at: [0, 1] }, { id: 'ost', ic: 'bone', l: 'Osteoclasto', st: 'down', at: [1, 1] }, { id: 'ca', ic: 'ca', l: 'Calcio baja', st: 'ok', at: [2, 1] }],
                links: [['cal', 'rec'], ['zol', 'ost', 'brake'], ['ost', 'ca']],
                beats: ['zol', ['cal', 'rec'], 'ost', 'ca'] } },
            say: 'Predice. Al fumador le pusiste calcitonina y zoledronato el primer día. ¿Cuál sigue bajando el calcio al cuarto día?',
            exp: 'El zoledronato. La calcitonina actúa en horas, pero sus receptores se agotan en unas cuarenta y ocho horas: eso es la taquifilaxia. El zoledronato apenas empieza a los dos días, y apaga al osteoclasto por semanas. Por eso se dan juntos: uno cubre las primeras horas y el otro los días siguientes.' }
        ] },
        { ch: 'Leticia: ¿cirugía?', sc: [
          { v: { k: 'list', t: 'Paratiroidectomía si', items: ['Síntomas', 'Ca más de 1 mg/dL sobre lo normal', 'Osteoporosis o fractura vertebral', 'TFG menor de 60 o litiasis', 'Menor de 50 años'] },
            say: 'En el hiperparatiroidismo primario se operan todos los sintomáticos. En asintomáticos se opera si el calcio está más de uno por encima de lo normal, si hay osteoporosis o fractura vertebral, filtrado menor de sesenta o litiasis, o si tiene menos de cincuenta años. Si no se opera, cinacalcet, bisfosfonato y vigilancia.' },
          { v: { k: 'predict', q: 'Leticia: Ca 11.4, tres cálculos, T −2.7. ¿Se opera?', opts: ['Sí, ya cumple criterios', 'No, su calcio es leve', 'Solo si llega a catorce'], a: 0,
              then: { k: 'mech', t: 'Quitar el adenoma apaga todo',
                nodes: [{ id: 'ade', ic: 'cell', l: 'Adenoma', st: 'bad', at: [0, 0] }, { id: 'pth', ic: 'hormone', l: 'PTH alta', st: 'up', at: [1, 0] },
                  { id: 'ca', ic: 'ca', l: 'Calcio alto', st: 'up', at: [2, 0] }, { id: 'hue', ic: 'bone', l: 'Hueso frágil', st: 'bad', at: [1, 1] }, { id: 'lito', ic: 'stone', l: 'Cálculos', st: 'bad', at: [2, 1] }],
                links: [['ade', 'pth'], ['pth', 'ca'], ['pth', 'hue'], ['ca', 'lito']],
                beats: [['ade', 'pth'], ['ca', 'hue', 'lito']],
                block: { at: 'ade', by: 'Paratiroidectomía', ic: 'scalpel' }, at: [0, 1, 3] } },
            say: 'Predice. Leticia tiene calcio de once punto cuatro, tres cálculos y una T de menos dos punto siete. ¿Se opera?',
            exp: 'Sí, ya cumple criterios. La litiasis basta para operar, y la osteoporosis también, aunque el calcio sea leve. Sus cálculos ya son daño de la PTH. Al quitar el adenoma se corta la PTH de raíz, y el calcio, el hueso y el riñón dejan de sufrir.' }
        ] },
        { ch: 'Osteoporosis', sc: [
          { v: { k: 'list', t: 'Factores de riesgo', items: ['Edad, mujer, menopausia', 'Glucocorticoides 3 meses o más', 'Bajo peso, tabaco, alcohol', 'Fractura previa o de cadera en la madre', 'AR, hipertiroidismo, IBP, heparina'] },
            say: 'Factores de riesgo de osteoporosis: la edad, ser mujer y la menopausia, los glucocorticoides por tres meses o más, el bajo peso, el tabaco y el alcohol, una fractura previa o de cadera en la madre, la artritis reumatoide, el hipertiroidismo, los inhibidores de bomba y la heparina. En Leticia pesan la menopausia y, sobre todo, la PTH alta.' },
          { v: { k: 'range', t: 'T-score de la densitometría', min: -4, max: 1,
              bands: [[-2.5, 'Osteoporosis', 'bad'], [-1, 'Osteopenia', 'warn'], [1, 'Normal', 'ok']],
              stops: [0, -1.8, -3.3, -2.7], at: [0, 2, 3, 4] },
            say: 'El T score compara el hueso, en columna y cadera, con el de un adulto joven. Mayor de menos uno es normal. De menos uno a menos dos punto cinco es osteopenia, y se trata si el FRAX es alto: tres por ciento de cadera o veinte de fractura mayor. Menos dos punto cinco o menos es osteoporosis, y se trata. Leticia tiene menos dos punto siete: osteoporosis. Ojo: una fractura de cadera o vertebral por fragilidad ya es osteoporosis, sin importar el T score. Se tamiza a mujeres de sesenta y cinco años o más y a hombres de setenta o más.' },
          { v: { k: 'mech', t: 'Osteoporosis: dónde actúa cada fármaco',
              nodes: [{ id: 'rkl', ic: 'hormone', l: 'RANKL', at: [0, 0] }, { id: 'ost', ic: 'cell', l: 'Osteoclasto', st: 'up', at: [1, 0] }, { id: 'per', ic: 'bone', l: 'Hueso frágil', st: 'bad', at: [2, 0] },
                { id: 'tpt', ic: 'syringe', l: 'Teriparatida', at: [0, 1] }, { id: 'obl', ic: 'cell', l: 'Osteoblasto', st: 'up', at: [1, 1] }, { id: 'fx', ic: 'bone', l: 'Fractura', st: 'bad', at: [2, 1] }],
              links: [['rkl', 'ost'], ['ost', 'per'], ['per', 'fx'], ['tpt', 'obl'], ['obl', 'per', 'brake']],
              beats: ['rkl', 'ost', 'per', 'fx', ['tpt', 'obl']],
              block: [{ at: 'ost', by: 'Bisfosfonato', ic: 'pill' }, { at: 'rkl>ost', by: 'Denosumab', ic: 'syringe' }],
              at: [0, 1, 2, 3, 4, 5, 7] },
            say: 'Una señal llamada RANKL despierta a los osteoclastos. Los osteoclastos comen hueso, y tras la menopausia comen más de lo que se repone. El hueso queda delgado y poroso. Una caída de su altura rompe la cadera, una vértebra o la muñeca. Los osteoblastos fabrican hueso nuevo, y la teriparatida los estimula: es para el riesgo muy alto. Los bisfosfonatos se pegan al hueso y apagan al osteoclasto que lo come: son la primera línea. Alendronato oral semanal, en ayunas y de pie media hora, o ácido zoledrónico intravenoso anual, por tres a cinco años. El denosumab bloquea al RANKL; sirve en la enfermedad renal avanzada, pero no se suspende sin cubrir. A todos: calcio de mil a mil doscientos miligramos, vitamina D de ochocientas a mil unidades, ejercicio, evitar caídas y dejar de fumar.' },
          { v: { k: 'quiz', q: 'Mujer con alendronato desde hace 6 años, dolor en el muslo al caminar. ¿Qué sospechas?', opts: ['Artrosis de la cadera', 'Fractura atípica femoral', 'Bursitis del trocánter'], a: 1 },
            say: 'Pausa. Una mujer que toma alendronato desde hace seis años refiere dolor en el muslo al caminar. ¿Qué sospechas?',
            exp: 'Fractura atípica de fémur, una complicación del uso prolongado de bisfosfonatos. Por eso, después de tres a cinco años se valoran unas vacaciones del fármaco. Pide radiografía de ambos fémures.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Leticia: final del caso', items: ['Ca alto, PTH alta, P bajo: hiperparatiroidismo primario', 'Calciuria alta: no es HHF', 'Litiasis + osteoporosis: cirugía', 'Sestamibi: adenoma inferior derecho', 'Tras la cirugía: calcio normal; alendronato'] },
            say: 'Leticia tiene hiperparatiroidismo primario; su calcio en orina alto descarta la forma hipocalciúrica familiar. Con litiasis y osteoporosis tiene indicación de cirugía. El gammagrama con sestamibi localiza un adenoma inferior derecho. Después de la cirugía, su calcio se normaliza, y para la osteoporosis recibe alendronato con calcio y vitamina D.' },
          { v: { k: 'tip', kind: 'pearl', t: 'El sestamibi o el USG NO diagnostican el hiperparatiroidismo: el diagnóstico es bioquímico. La imagen solo planea la cirugía.' },
            say: 'Perla: el gammagrama con sestamibi y el ultrasonido no diagnostican el hiperparatiroidismo. El diagnóstico es con calcio y PTH; la imagen solo sirve para planear la cirugía.' },
          { v: { k: 'mnemo', t: 'PTH alta en consulta · cáncer en hospital', d: 'Grave: salina → calcitonina → zoledronato. T ≤ −2.5 = osteoporosis: calcio, vitamina D y bisfosfonato.' },
            say: 'Llévate esto: PTH alta en consulta, cáncer en hospital; salina, calcitonina y zoledronato en la grave; y en la osteoporosis, bisfosfonato con calcio y vitamina D. Ahora mueve el T score en el simulador del taller.' }
        ] }
      ],
      sections: [
        { h: 'Causas de hipercalcemia', html: `
<ul>
<li><b>Calcio corregido</b> = Ca medido + 0.8 × (4 − albúmina). Hipercalcemia &gt;10.5 mg/dL; grave ≥14.</li>
<li><b>Hiperparatiroidismo primario</b> (la #1 en ambulatorios): adenoma único (85 %), hiperplasia (MEN 1 y 2A), carcinoma. Ca alto, <b>PTH alta o inapropiadamente normal</b>, fósforo bajo, calciuria normal-alta.</li>
<li><b>Cáncer</b> (la #1 en hospitalizados): <b>PTHrP</b> (carcinoma epidermoide de pulmón, mama, riñón), metástasis osteolíticas (mama, <b>mieloma</b>), calcitriol (linfoma). PTH suprimida.</li>
<li>Otras con PTH baja: <b>granulomatosas</b> (sarcoidosis, TB: calcitriol alto), intoxicación por vitamina D, tiazidas, litio (PTH alta), inmovilización, hipertiroidismo, síndrome de leche y alcalinos, insuficiencia suprarrenal.</li>
<li><b>Hipercalcemia hipocalciúrica familiar</b> (receptor CaSR): PTH normal-alta, <b>calciuria muy baja</b> (cociente de depuración Ca/Cr &lt;0.01); benigna, no se opera.</li>
<li><b>Hiperparatiroidismo terciario</b>: ERC con PTH autónoma (Ca alto).</li>
</ul>` },
        { h: 'Clínica y estudio', html: `
<ul>
<li>“Huesos, piedras, quejas abdominales y gemidos psíquicos”: dolor óseo, osteoporosis, osteítis fibrosa quística; nefrolitiasis, nefrocalcinosis, <b>poliuria</b> (DI nefrogénica); estreñimiento, náusea, úlcera, pancreatitis; confusión, depresión, coma. <b>QT corto</b>.</li>
<li>Estudio: Ca corregido (o iónico) → <b>PTH</b>. Alta → hiperparatiroidismo (calciuria para descartar HHF; gammagrama sestamibi/USG solo para planear cirugía). Baja → <b>PTHrP</b>, 25-OH vitamina D, 1,25-(OH)₂ vitamina D, electroforesis de proteínas (mieloma).</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li><b>Grave (≥14) o sintomática</b>: <b>salina 0.9 %</b> (200–300 mL/h) → <b>calcitonina</b> SC/IM (rápida, taquifilaxia en 48 h) → <b>ácido zoledrónico</b> IV (efecto en 2–4 días); <b>denosumab</b> si hay ERC o refractaria; glucocorticoides en granulomatosas/linfoma/vitamina D; <b>hemodiálisis</b> si hay falla renal. Diurético de asa solo si hay sobrecarga.</li>
<li><b>Hiperparatiroidismo primario</b>: <b>paratiroidectomía</b> si hay síntomas, o asintomático con: Ca &gt;1 mg/dL sobre el normal, osteoporosis (T ≤ −2.5) o fractura vertebral, TFG &lt;60, litiasis/nefrocalcinosis o calciuria alta, edad &lt;50. Si no se opera: cinacalcet, bisfosfonato, vigilancia.</li>
</ul>` },
        { h: 'Osteoporosis', html: `
<ul>
<li>Factores de riesgo: edad, sexo femenino, menopausia, bajo peso, <b>glucocorticoides ≥3 meses</b>, tabaquismo, alcohol, antecedente de fractura (personal o materna de cadera), AR, hipogonadismo, hipertiroidismo, IBP, anticonvulsivos, heparina.</li>
<li><b>DXA</b> (columna y cadera): <b>T-score</b> &gt;−1 normal · −1 a −2.5 osteopenia · <b>≤ −2.5 osteoporosis</b>. Z-score en premenopáusicas y hombres &lt;50. Tamizaje: mujeres ≥65 años (o antes con riesgo) y hombres ≥70.</li>
<li>También es osteoporosis: <b>fractura de cadera o vertebral por fragilidad</b> (sin importar el T-score), u osteopenia con <b>FRAX</b> alto (cadera ≥3 % o mayor ≥20 % a 10 años).</li>
<li>Estudio de causas secundarias: Ca, P, creatinina, FA, 25-OH vitamina D, TSH, PTH, BH, EPS (mieloma), testosterona en hombres.</li>
<li>Tratamiento: calcio (1000–1200 mg/día) + <b>vitamina D</b> (800–1000 UI), ejercicio, evitar caídas, dejar de fumar. Fármaco de 1ª línea: <b>bisfosfonatos</b> (alendronato oral semanal en ayunas y de pie 30 min; ácido zoledrónico IV anual) por 3–5 años y “vacaciones”. Efectos: esofagitis, osteonecrosis de mandíbula, fractura atípica de fémur; no con TFG &lt;30–35.</li>
<li>Alternativas: <b>denosumab</b> (anti-RANKL c/6 meses; sirve en ERC; no suspender sin cubrir), raloxifeno (SERM; riesgo de TEV), <b>teriparatida/abaloparatida</b> (anabólicos, máximo 2 años, en riesgo muy alto), romosozumab.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Mujer de 58 años con litiasis, Ca 11.4, PTH alta, P bajo → <b>adenoma paratiroideo</b> → cirugía.</li>
<li>Fumador con masa pulmonar, Ca 14.8, PTH baja → <b>PTHrP</b> (epidermoide) → salina + calcitonina + zoledronato.</li>
<li>Ca alto, PTH normal y calciuria muy baja → <b>HHF</b>: no operar.</li>
<li>Sarcoidosis con Ca alto → calcitriol por macrófagos → <b>esteroides</b>.</li>
<li>T-score −2.8 → osteoporosis → <b>alendronato</b> + calcio + vitamina D.</li>
</ul>` }
      ],
      mnemo: { t: 'Huesos, piedras, quejas y gemidos', d: 'Dolor óseo, litiasis renal, síntomas abdominales y psiquiátricos: la clínica de la hipercalcemia. PTH alta en ambulatorio; cáncer en hospitalizado.' },
      pearl: 'La calcitonina actúa en horas pero se agota en 48 h; el zoledronato tarda 2–4 días pero dura semanas: se dan juntos en la hipercalcemia grave.',
      trap: 'Hipercalcemia con PTH “normal” no es normal: una PTH no suprimida con calcio alto es hiperparatiroidismo primario (o HHF si la calciuria es muy baja).',
      guide: [
        'Quinto taller internacional de hiperparatiroidismo (2022): cirugía en asintomáticos con Ca >1 mg/dL sobre el normal, osteoporosis, TFG <60, litiasis o hipercalciuria, o edad <50.',
        'Tu guía usa FRAX ≥3 % (cadera) o ≥20 % (mayor) para tratar osteopenia; coincide con la NOF/BHOF.'
      ],
      refs: [
        'Walker MD, Shane E. Hypercalcemia: a review. JAMA 2022.',
        'Bilezikian JP, et al. Evaluation and management of primary hyperparathyroidism: Fifth International Workshop. J Bone Miner Res 2022.',
        'Eastell R, et al. Pharmacological management of osteoporosis in postmenopausal women: Endocrine Society Guideline. J Clin Endocrinol Metab 2019 (actualización 2020).',
        'LeBoff MS, et al. The clinician’s guide to prevention and treatment of osteoporosis (BHOF). Osteoporos Int 2022.'
      ]
    }
  },

  guias: {
    calcio: { src: ENDO,
      puntos: [
        'Hiperparatiroidismo primario: la #1 en ambulatorios (adenoma 85 %, hiperplasia 15 %, MEN, litio). Neoplasias: PTHrP (epidermoides), vitamina D (linfomas). Granulomas: vitamina D.',
        'HHF (receptor CaSR): hipocalciuria con cociente de depuración &lt;0.01.',
        'Clínica: osteoporosis, osteítis fibrosa, nefrolitiasis, nefrocalcinosis, dolor abdominal, estreñimiento, pancreatitis; crisis con poliuria y deshidratación.',
        'Tratamiento agudo: salina + calcitonina SC + bisfosfonato (pamidronato o zoledronato); denosumab en falla renal.',
        'Osteoporosis: DXA en mujeres ≥65 y hombres ≥70; T &lt;−2.5; tratar si fractura, T ≤−2.5 o FRAX alto; calcio 1000 mg, vitamina D 800 UI, bisfosfonatos 5 años, raloxifeno, teriparatida (&lt;2 años), denosumab.'
      ],
      ojo: ['El diurético de asa ya no es parte del tratamiento rutinario de la hipercalcemia: solo si hay sobrecarga de volumen tras hidratar.'],
      cards: [['Calcio corregido', 'Ca + 0.8 × (4 − albúmina)']] }
  },

  cards: [
    ['Causa #1 de hipercalcemia ambulatoria', 'Hiperparatiroidismo primario (adenoma)'],
    ['Causa #1 de hipercalcemia hospitalaria', 'Cáncer'],
    ['Primer estudio en hipercalcemia', 'PTH'],
    ['Hiperparatiroidismo primario: labs', 'Ca alto, PTH alta/normal, fósforo bajo'],
    ['PTHrP', 'Carcinoma epidermoide (pulmón, cabeza y cuello), mama, riñón'],
    ['Hipercalcemia en sarcoidosis', 'Calcitriol por granulomas → esteroides'],
    ['HHF', 'Ca alto, PTH normal, calciuria muy baja (Ca/Cr <0.01); no operar'],
    ['Clínica de hipercalcemia', 'Huesos, piedras, quejas abdominales, gemidos psíquicos; QT corto'],
    ['Hipercalcemia grave: tratamiento', 'Salina 0.9 % + calcitonina + ácido zoledrónico'],
    ['Hipercalcemia con ERC', 'Denosumab (o diálisis)'],
    ['Osteoporosis por DXA', 'T-score ≤ −2.5'],
    ['Osteopenia', 'T-score −1 a −2.5'],
    ['Tamizaje de osteoporosis', 'Mujeres ≥65 años, hombres ≥70'],
    ['1ª línea en osteoporosis', 'Bisfosfonatos (alendronato, zoledronato) + calcio + vitamina D'],
    ['Efectos raros de bisfosfonatos', 'Osteonecrosis de mandíbula, fractura atípica de fémur'],
    ['Anabólico para osteoporosis', 'Teriparatida (máx 2 años)']
  ],

  questions: [
    q({ id: 'calcio-01', dif: 1, stem: 'Mujer de 58 años con litiasis renal recurrente. Ca 11.6, P 2.2, PTH 140 pg/mL (alta). ¿Diagnóstico?', opts: ['Hipercalcemia humoral maligna', 'Hiperparatiroidismo primario', 'Intoxicación por vitamina D', 'Sarcoidosis', 'Hipercalcemia hipocalciúrica familiar'], ans: 1,
      exp: 'Ca alto con PTH alta y fósforo bajo: hiperparatiroidismo primario, casi siempre por adenoma único.', why: ['La hipercalcemia humoral maligna (PTHrP) cursa con PTH suprimida; aquí la PTH está alta.', '', 'El exceso de vitamina D suprime la PTH; con calcio y PTH altos la causa es paratiroidea.', 'La sarcoidosis eleva el calcio por calcitriol granulomatoso y deja la PTH suprimida, no alta.', 'La HHF tiene calciuria muy baja (cociente Ca/Cr menor de 0.01) y rara vez causa litiasis renal recurrente.'], ref: 'Walker, JAMA 2022' }),
    q({ id: 'calcio-02', dif: 2, stem: 'Hombre de 66 años fumador con masa pulmonar central y confusión. Ca 14.9, PTH suprimida. ¿Mecanismo más probable?', opts: ['PTH autónoma (adenoma paratiroideo)', 'PTHrP (carcinoma epidermoide)', 'Calcitriol ectópico (linfoma)', 'Mutación del CaSR (HHF)', 'Osteólisis local (metástasis óseas)'], ans: 1,
      exp: 'El carcinoma epidermoide de pulmón produce PTHrP (hipercalcemia humoral maligna), con PTH suprimida.', why: ['Un adenoma paratiroideo cursa con PTH alta o inapropiadamente normal; aquí la PTH está suprimida.', '', 'El calcitriol ectópico es típico de linfomas y granulomatosis, no del carcinoma epidermoide de pulmón.', 'La HHF da hipercalcemia leve con PTH normal o alta; no produce Ca de 14.9 con PTH suprimida.', 'La osteólisis por metástasis predomina en cáncer de mama y mieloma; en el epidermoide pulmonar el mecanismo habitual es la PTHrP.'], ref: 'Walker, JAMA 2022' }),
    q({ id: 'calcio-03', dif: 2, stem: 'Paciente con Ca 15.2, deshidratación y somnolencia. ¿Manejo inicial?', opts: ['Furosemida IV en bolo + calcitonina + ácido zoledrónico', 'Salina 0.9 % IV + calcitonina + ácido zoledrónico', 'Hemodiálisis urgente con baño bajo en calcio', 'Alendronato oral + calcitonina nasal', 'Salina 0.9 % IV + prednisona + cinacalcet'], ans: 1,
      exp: 'Hidratación (la hipercalcemia causa poliuria y depleción), calcitonina para el efecto rápido y bisfosfonato para el sostenido.', why: ['Dar furosemida antes de hidratar agrava la depleción de volumen; solo se añade si hay sobrecarga tras reponer líquidos.', '', 'La hemodiálisis se reserva para Ca mayor de 18 o falla renal o cardiaca que impide hidratar; no es el paso inicial.', 'El alendronato oral y la calcitonina nasal son de osteoporosis; en la crisis se usan calcitonina SC o IM y zoledronato IV.', 'Prednisona y cinacalcet sirven en causas específicas (calcitriol granulomatoso, carcinoma paratiroideo); no sustituyen a calcitonina ni zoledronato.'], ref: 'Walker, JAMA 2022' }),
    q({ id: 'calcio-04', dif: 2, stem: 'Paciente con Ca 10.9 asintomático, PTH en rango normal-alto y calciuria de 24 h muy baja (cociente Ca/Cr 0.006). Su madre tiene lo mismo. ¿Conducta?', opts: ['Paratiroidectomía por adenoma paratiroideo', 'No operar por hipercalcemia hipocalciúrica familiar', 'Gammagrama con sestamibi para localizar adenoma', 'Bisfosfonato IV por hipercalcemia persistente', 'Paratiroidectomía subtotal por hiperplasia familiar'], ans: 1,
      exp: 'La calciuria muy baja (cociente de depuración Ca/Cr menor de 0.01) con antecedente familiar indica HHF, por mutación inactivante del receptor sensor de calcio: es benigna y la cirugía no la corrige.', why: ['La calciuria muy baja y el antecedente familiar indican HHF, no adenoma; la paratiroidectomía no corrige la hipercalcemia.', '', 'El sestamibi solo localiza un adenoma cuando ya se decidió operar un hiperparatiroidismo primario; la HHF no se opera.', 'Un Ca de 10.9 asintomático no requiere bisfosfonato; en la HHF la hipercalcemia es leve, estable y benigna.', 'La paratiroidectomía subtotal es para la hiperplasia del MEN1; en la HHF el defecto está en el CaSR y operar no cura.'], ref: 'Bilezikian 2022' }),
    q({ id: 'calcio-05', dif: 2, stem: 'Mujer de 45 años con hiperparatiroidismo primario asintomático, Ca 11.0, DXA con T −1.2, TFG normal. ¿Tiene indicación quirúrgica?', opts: ['No: es asintomática y el Ca es leve', 'Sí: por edad menor de 50 años', 'Sí: por osteopenia con T −1.2', 'Sí: por Ca mayor de 10.5 mg/dL', 'No: se vigila hasta que haya litiasis'], ans: 1,
      exp: 'Indicaciones en asintomáticos: Ca >1 mg/dL sobre el normal, osteoporosis o fractura vertebral, TFG <60, litiasis o hipercalciuria, o edad <50.', why: ['Ser asintomática no excluye la cirugía; basta un criterio, y la edad menor de 50 años lo es.', '', 'La osteopenia no es criterio quirúrgico; el criterio óseo es T ≤ −2.5 o fractura vertebral.', 'Un Ca de 11.0 apenas rebasa el límite normal; el criterio quirúrgico es Ca más de 1 mg/dL sobre el límite superior.', 'La litiasis es un criterio, pero no hay que esperarla: la edad menor de 50 años ya indica cirugía.'], ref: 'Bilezikian 2022' }),
    q({ id: 'calcio-06', dif: 2, stem: 'Paciente con sarcoidosis con Ca 12.4, PTH baja y 1,25-(OH)₂ vitamina D alta. ¿Tratamiento?', opts: ['Paratiroidectomía', 'Glucocorticoides', 'Colecalciferol oral', 'Hidroclorotiazida', 'Cinacalcet oral'], ans: 1,
      exp: 'Los granulomas de la sarcoidosis expresan 1-alfa-hidroxilasa y producen calcitriol (PTH baja con 1,25-(OH)₂D alta), que aumenta la absorción intestinal de calcio; los glucocorticoides inhiben esa enzima y bajan el calcio.', why: ['La PTH baja descarta origen paratiroideo; operar no frena el calcitriol que producen los granulomas.', '', 'Más vitamina D da sustrato a la 1-alfa-hidroxilasa de los granulomas y sube aún más el calcio.', 'Las tiazidas aumentan la reabsorción tubular de calcio y empeoran la hipercalcemia.', 'El cinacalcet baja la PTH al activar el receptor sensor de calcio; aquí la PTH ya está suprimida.'], ref: 'Walker, JAMA 2022' }),
    q({ id: 'calcio-07', dif: 1, stem: '¿Qué hallazgo del ECG es típico de la hipercalcemia?', opts: ['Ondas U prominentes', 'Intervalo QT corto', 'Ondas T picudas', 'Onda delta con PR corto', 'Elevación difusa del ST'], ans: 1,
      exp: 'El calcio alto acorta la fase de meseta del potencial de acción y con ello el intervalo QT; la hipocalcemia hace lo contrario y alarga el QT.', why: ['Las ondas U prominentes son típicas de la hipokalemia, no de la hipercalcemia.', '', 'Las ondas T picudas y estrechas son el primer signo electrocardiográfico de la hiperkalemia.', 'La onda delta con PR corto indica preexcitación por vía accesoria (Wolff-Parkinson-White).', 'La elevación difusa del ST con depresión del PR sugiere pericarditis aguda; lo típico de la hipercalcemia es el QT corto.'], ref: 'Walker, JAMA 2022' }),
    q({ id: 'calcio-08', dif: 1, stem: 'Mujer de 67 años con DXA: T-score de columna −2.9. ¿Diagnóstico?', opts: ['Densidad ósea normal', 'Osteopenia', 'Osteoporosis', 'Osteomalacia', 'Enfermedad de Paget ósea'], ans: 2,
      exp: 'Por DXA, un T-score ≤ −2.5 en columna o cadera define osteoporosis; entre −1 y −2.5 es osteopenia y mayor de −1 es normal.', why: ['Un T-score normal es mayor de −1; aquí es de −2.9, muy por debajo de ese límite.', 'La osteopenia corresponde a un T-score entre −1 y −2.5; un valor de −2.9 ya rebasa ese rango.', '', 'La osteomalacia es un defecto de mineralización por déficit de vitamina D; se diagnostica con 25-OH-D, fósforo y fosfatasa alcalina, no con el T-score.', 'El Paget da remodelado desordenado con fosfatasa alcalina alta y lesiones focales en radiografía, no un T-score bajo difuso.'], ref: 'BHOF 2022' }),
    q({ id: 'calcio-09', dif: 2, stem: 'La paciente anterior, con función renal normal. ¿Tratamiento de primera línea?', opts: ['Calcio + vitamina D sin antirresortivo', 'Alendronato semanal + calcio + vitamina D', 'Teriparatida diaria + calcio + vitamina D', 'Terapia hormonal con estrógenos + calcio', 'Calcitonina nasal diaria + calcio + vitamina D'], ans: 1,
      exp: 'Los bisfosfonatos (alendronato oral semanal o ácido zoledrónico IV anual) son la primera línea: reducen fracturas vertebrales, no vertebrales y de cadera, siempre con calcio y vitamina D suficientes.', why: ['Calcio y vitamina D son coadyuvantes; solos no reducen fracturas de forma suficiente en una osteoporosis con T −2.9.', '', 'Los anabólicos se reservan para riesgo muy alto (fracturas múltiples o recientes, T ≤ −3); no son la primera línea aquí.', 'La terapia hormonal no se inicia a los 67 años para osteoporosis por su riesgo cardiovascular, trombótico y de cáncer de mama.', 'La calcitonina tiene poca eficacia antifractura (solo vertebral) y queda como opción de última línea, no como inicio.'], ref: 'Endocrine Society 2019' }),
    q({ id: 'calcio-10', dif: 2, stem: '¿Cómo se debe tomar el alendronato oral?', opts: ['Con la comida principal y luego recostarse 30 min', 'En ayunas, con agua simple y de pie 30 min', 'En ayunas, con un vaso de leche y de pie 30 min', 'En la noche, junto con el suplemento de calcio', 'En ayunas, con café o jugo y de pie 30 min'], ans: 1,
      exp: 'Se absorbe mal y causa esofagitis: se toma en ayunas, con un vaso de agua simple, y se permanece erguido (de pie) 30 minutos antes de comer, beber otra cosa o tomar otros medicamentos.', why: ['Con alimento casi no se absorbe, y recostarse favorece que la tableta irrite el esófago y cause esofagitis.', '', 'El calcio de la leche se une al bisfosfonato y bloquea su absorción; debe tomarse solo con agua simple.', 'El calcio impide la absorción del alendronato; el suplemento se toma en otro momento del día, separado del fármaco.', 'El café y el jugo de naranja reducen mucho la absorción del alendronato; solo se acepta agua simple.'], ref: 'BHOF 2022' }),
    q({ id: 'calcio-11', dif: 2, stem: 'Mujer de 72 años con fractura de cadera tras caerse de su propia altura y DXA con T −2.1. ¿Tiene osteoporosis?', opts: ['No: su T-score es mayor de −2.5', 'Sí: por la fractura de cadera por fragilidad', 'No: con T −2.1 es solo osteopenia', 'Depende: requiere biopsia ósea para confirmarla', 'Depende: debe decidirse con el Z-score'], ans: 1,
      exp: 'Una fractura de cadera o vertebral por fragilidad establece el diagnóstico clínico de osteoporosis y la indicación de tratamiento.', why: ['El T-score no es el único criterio; una fractura de cadera o vertebral por fragilidad basta para diagnosticar osteoporosis.', '', 'Por densitometría sería osteopenia, pero la fractura por fragilidad establece osteoporosis clínica, sea cual sea el T-score.', 'La biopsia ósea se reserva para sospecha de osteomalacia u otra osteopatía rara; no se necesita para diagnosticar osteoporosis.', 'El Z-score se usa en premenopáusicas y hombres menores de 50 años; en una mujer de 72 años se usa el T-score.'], ref: 'BHOF 2022' }),
    q({ id: 'calcio-12', dif: 2, stem: 'Paciente con osteoporosis y TFG de 25 mL/min. ¿Qué fármaco prefieres?', opts: ['Alendronato 70 mg oral semanal', 'Ácido zoledrónico 5 mg IV anual', 'Denosumab 60 mg SC cada 6 meses', 'Risedronato 150 mg oral mensual', 'Ibandronato 3 mg IV cada 3 meses'], ans: 2,
      exp: 'Los bisfosfonatos se evitan con TFG <30–35; el denosumab no se elimina por riñón (vigilar hipocalcemia).', why: ['Los bisfosfonatos se eliminan por riñón; el alendronato no se recomienda con depuración menor de 35 mL/min.', 'El zoledronato IV está contraindicado con depuración menor de 35 mL/min por riesgo de nefrotoxicidad aguda.', '', 'El risedronato no se recomienda con depuración de creatinina menor de 30 mL/min porque se elimina por riñón.', 'El ibandronato, oral o IV, no se recomienda con depuración menor de 30 mL/min porque se elimina por riñón.'], ref: 'Endocrine Society 2019' }),
    q({ id: 'calcio-13', dif: 3, stem: 'Paciente que usó denosumab 4 años y lo suspendió sin otro tratamiento; a los 9 meses presenta múltiples fracturas vertebrales. ¿Qué ocurrió?', opts: ['Osteonecrosis mandibular por antirresortivo', 'Efecto rebote tras suspender denosumab', 'Fractura atípica por supresión del remodelado', 'Mieloma múltiple con lesiones líticas', 'Osteomalacia por déficit de vitamina D'], ans: 1,
      exp: 'Al suspender el denosumab hay rebote de la resorción con fracturas vertebrales múltiples; se debe continuar con un bisfosfonato.', why: ['La osteonecrosis afecta la mandíbula con hueso expuesto; no causa fracturas vertebrales múltiples.', '', 'Las fracturas atípicas son subtrocantéricas o diafisarias de fémur, no vertebrales múltiples.', 'El mieloma puede fracturar vértebras, pero la suspensión reciente de denosumab explica mejor este patrón típico.', 'La osteomalacia da dolor óseo difuso y seudofracturas (zonas de Looser), no fracturas vertebrales múltiples tras suspender un fármaco.'], ref: 'Endocrine Society 2019' }),
    q({ id: 'calcio-14', dif: 2, stem: 'Paciente con Ca 13 y anemia, insuficiencia renal y dolor lumbar. ¿Qué estudio pides para la causa?', opts: ['PTHrP sérica y tomografía de tórax', 'Electroforesis e inmunofijación', 'Gammagrama paratiroideo con sestamibi', 'Gammagrama óseo con tecnecio', '1,25-dihidroxivitamina D sérica'], ans: 1,
      exp: 'Hipercalcemia con anemia, insuficiencia renal y dolor óseo (CRAB: calcio, renal, anemia, huesos) sugiere mieloma múltiple; se estudia con electroforesis e inmunofijación de proteínas en suero y orina, más cadenas ligeras libres.', why: ['Busca hipercalcemia humoral por tumor sólido; la combinación de anemia, falla renal y dolor óseo apunta a mieloma.', '', 'El sestamibi solo localiza adenomas una vez confirmado el hiperparatiroidismo; no sirve para buscar la causa de este cuadro.', 'En el mieloma las lesiones son puramente líticas y el gammagrama óseo suele salir negativo; se prefieren TC o RM.', 'Sirve si se sospecha granulomatosis o linfoma con PTH baja; la tríada de anemia, falla renal y dolor óseo orienta a mieloma.'], ref: 'Walker, JAMA 2022' }),
    q({ id: 'calcio-15', dif: 2, stem: 'Paciente con litio crónico y Ca alto con PTH alta. ¿Qué explica el cuadro?', opts: ['Hipotiroidismo inducido por litio', 'Hiperparatiroidismo por litio', 'PTHrP de un tumor oculto', 'Diabetes insípida nefrogénica por litio', 'Intoxicación por vitamina D'], ans: 1,
      exp: 'El litio sube el punto de ajuste del receptor sensor de calcio en la paratiroides: se necesita más calcio para frenar la PTH y aparece hipercalcemia con PTH alta (hiperparatiroidismo), que a veces persiste al suspenderlo.', why: ['El litio sí causa hipotiroidismo, pero este no eleva el calcio ni la PTH.', '', 'La PTHrP suprime la PTH; aquí la PTH alta indica un origen paratiroideo.', 'El litio causa DI nefrogénica y la deshidratación puede subir el calcio, pero la PTH estaría suprimida, no alta.', 'El exceso de vitamina D suprime la PTH; con calcio y PTH altos la causa es paratiroidea.'], ref: 'Walker, JAMA 2022' })
  ]
};
