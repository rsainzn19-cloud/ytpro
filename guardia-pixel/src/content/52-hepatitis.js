// Tema 43 · Pruebas hepáticas y hepatitis (Gastroenterología, semana 9)
const T = { topic: 'hepatitis', subj: 'gastro' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Gastro', vs: 'tu guía', name: 'Guía Gastro · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/16oAVd4UCRwVvWLOsO8DuHlzTN2RKAGSIKTtHIAqqnq4/edit' };

export default {
  lessons: {
    hepatitis: {
      hook: 'Las pruebas hepáticas tienen dos patrones: hepatocelular (transaminasas) y colestásico (FA con GGT). En hepatitis B, el HBsAg dice que hay virus, el anti-HBc IgM que es aguda y el anti-HBs que hay inmunidad.',
      nn: [], yt: 'liver function tests patterns hepatitis B serology',
      video: [
        { ch: 'Leer las pruebas hepáticas', sc: [
          { v: { k: 'title', t: 'Hepatitis', s: 'Semana 9 · Gastroenterología' },
            say: 'Semana nueve: las hepatitis. Vas a entender por qué el hígado inflamado pone amarillo, cómo leer las pruebas hepáticas y la serología de la B.' },
          { v: { k: 'case', t: 'Ictericia en un joven', p: { name: 'Mauricio', age: 26, sex: 'H', skin: '#C98B62', hair: '#2A1A12', gown: '#FF9B3D' }, text: 'Una semana con malestar, náusea, fiebre y dolor articular. Ahora coluria, acolia, ictericia y dolor en hipocondrio derecho. Relaciones sexuales sin protección.', vit: { ALT: '2400', AST: '1900', Bili: '8.2', INR: '1.1' } },
            say: 'Mauricio, de veintiséis años, lleva una semana con malestar, náusea, fiebre y dolor de articulaciones; ahora tiene orina oscura, heces claras, ojos amarillos y dolor bajo las costillas derechas. Tuvo relaciones sin protección. Su alanino aminotransferasa es de dos mil cuatrocientos, la bilirrubina de ocho punto dos y el INR de uno punto uno.' },
          { v: { k: 'mech', t: 'Por qué Mauricio se pone amarillo',
              nodes: [{ id: 'vir', l: 'Virus B', ic: 'virus', at: [0, 0] }, { id: 'lt', l: 'Linfocitos T', ic: 'immune', st: 'up', at: [1, 0] }, { id: 'hep', l: 'Hepatocito', ic: 'liver', st: 'bad', at: [2, 0] },
                { id: 'alt', l: 'ALT en miles', ic: 'enzyme', st: 'up', at: [2, 1] }, { id: 'bil', l: 'Bili directa', ic: 'fluid', st: 'up', at: [1, 1] },
                { id: 'col', l: 'Orina oscura', ic: 'kidney', at: [0, 2] }, { id: 'aco', l: 'Heces claras', ic: 'gut', at: [1, 2] }],
              links: [['vir', 'lt'], ['lt', 'hep'], ['hep', 'alt'], ['hep', 'bil'], ['bil', 'col'], ['bil', 'aco']],
              beats: ['vir', 'lt', 'hep', 'alt', 'bil', 'col', 'aco'] },
            say: 'El virus B entra al hepatocito y se copia, pero por sí mismo casi no lo daña. El daño lo hacen los linfocitos T de Mauricio, que destruyen las células infectadas. Cada hepatocito destruido es hígado que muere: es la necrosis de la hepatitis. Al romperse, suelta sus enzimas a la sangre: por eso la alanino aminotransferasa sube a miles. El hepatocito enfermo tampoco saca la bilirrubina conjugada a la bilis, y esta regresa a la sangre: ictericia. Esa bilirrubina directa se disuelve en agua, pasa a la orina y la oscurece: coluria. Y como llega poca bilis al intestino, las heces pierden su color: acolia.' },
          { v: { k: 'range', t: 'ALT: cuánto sube orienta la causa', unit: 'U/L', min: 0, max: 5000,
              bands: [[40, 'Normal', 'ok'], [1000, 'Cientos', 'warn'], [5000, 'Miles', 'bad']], stops: [25, 300, 2400] },
            say: 'La alanino aminotransferasa normal es menor de unas cuarenta unidades. En cientos, piensa en hígado graso, hepatitis crónica, alcohol o fármacos. En miles hay pocas causas: virus agudo, paracetamol, isquemia o autoinmune; los miles de Mauricio caen aquí.' },
          { v: { k: 'mech', t: 'Colestasis: la bilis no sale',
              nodes: [{ id: 'obs', l: 'Piedra o tumor', ic: 'stone', st: 'bad', at: [0, 0] }, { id: 'duc', l: 'Vía dilatada', ic: 'liver', st: 'up', at: [1, 0] }, { id: 'fa', l: 'FA y GGT', ic: 'enzyme', st: 'up', at: [2, 0] },
                { id: 'bil', l: 'Bili directa', ic: 'fluid', st: 'up', at: [1, 1] }, { id: 'hue', l: 'Hueso: FA sola', ic: 'bone', at: [2, 2] }],
              links: [['obs', 'duc'], ['duc', 'fa'], ['duc', 'bil']],
              beats: ['obs', 'duc', 'fa', 'bil', 'hue'] },
            say: 'El otro patrón es el colestásico: una piedra en el colédoco o un tumor tapa la salida de la bilis. Detrás del tapón la vía biliar se dilata: lo ve el ultrasonido, el primer estudio; si no está dilatada, la causa está dentro del hígado. La bilis estancada hace que los conductos fabriquen más fosfatasa alcalina y gamma glutamil transferasa. La bilirrubina directa regresa a la sangre, y con ella las sales biliares: ictericia, coluria y comezón. El hueso también fabrica fosfatasa alcalina, pero no gamma glutamil transferasa: si solo sube la fosfatasa, viene del hueso.' },
          { v: { k: 'predict', q: 'Mauricio: ALT 2400, INR 1.1. ¿Qué dato dice si su hígado está fallando?', opts: ['La ALT', 'El INR', 'La bilirrubina'], a: 1,
              then: { k: 'mech', t: 'Daño no es lo mismo que función',
                nodes: [{ id: 'alt', l: 'ALT: daño', ic: 'enzyme', st: 'up', at: [0, 0] }, { id: 'hep', l: 'Hepatocitos', ic: 'liver', st: 'bad', at: [0, 1] }, { id: 'glu', l: 'Glucosa', ic: 'glucose', st: 'down', at: [1, 0] },
                  { id: 'fac', l: 'Factores', ic: 'clot', st: 'down', at: [1, 1] }, { id: 'inr', l: 'INR sube', ic: 'gauge', st: 'up', at: [2, 1] }, { id: 'alb', l: 'Albúmina', ic: 'fluid', st: 'down', at: [1, 2] }],
                links: [['hep', 'alt'], ['hep', 'fac'], ['fac', 'inr'], ['hep', 'alb'], ['hep', 'glu']],
                beats: [['hep', 'alt'], 'fac', 'inr', 'alb', 'glu'] } },
            say: 'Predice. Mauricio tiene una alanino aminotransferasa de dos mil cuatrocientos y un INR de uno punto uno. ¿Qué dato te dice si su hígado está fallando?',
            exp: 'El INR: las transaminasas miden cuántas células se rompen, no cuánto trabaja el hígado, y la bilirrubina también sube por un tapón o por hemólisis. El hígado fabrica los factores de coagulación, y algunos duran solo horas en la sangre. Si deja de fabricarlos, el INR se alarga en un día o dos: es el mejor marcador de función en el daño agudo. La albúmina dura unas tres semanas: tarda en bajar y refleja lo crónico. Y en la falla grave baja la glucosa, porque el hígado ya no la libera en ayuno.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Solo bilirrubina indirecta alta, con ayuno o estrés, y lo demás normal: Gilbert, benigno. Con anemia, piensa en hemólisis.' },
            say: 'Perla: solo bilirrubina indirecta alta, con ayuno o estrés y lo demás normal, es Gilbert: benigno. Con anemia, piensa en hemólisis.' }
        ] },
        { ch: 'Los cinco virus', sc: [
          { v: { k: 'vs', tab: 1, t: 'Los cinco virus: transmisión y clave', rows: [['A', 'Fecal-oral', 'No se cronifica; vacuna'], ['B (ADN)', 'Sexual, sangre, vertical', 'Crónica en 5% de adultos y 90% de neonatos'], ['C', 'Sangre, drogas IV', 'Crónica en 75 a 85%; curable'], ['D', 'Sangre', 'Solo con hepatitis B'], ['E', 'Fecal-oral', 'Fulminante en embarazadas']] },
            say: 'La A y la E se transmiten por vía fecal oral y no se cronifican, pero la E puede ser fulminante en embarazadas. La B se transmite por sexo, sangre y de madre a hijo. La C, por sangre: se cronifica en la mayoría y hoy se cura. La D solo existe junto con la B.' },
          { v: { k: 'range', t: 'INR: ¿el hígado está fallando?', min: 0.8, max: 5,
              bands: [[1.2, 'Normal', 'ok'], [1.5, 'Vigilar de cerca', 'warn'], [5, '1.5 o más: grave', 'bad']], stops: [1, 1.3, 2.4, 1.1] },
            say: 'En toda hepatitis aguda vigila el INR: lo normal es alrededor de uno. Si sube un poco, el hígado ya fabrica menos factores: se mide a diario. Con uno punto cinco o más y encefalopatía, sin hepatopatía previa, es falla hepática aguda: refiere a un centro de trasplante. Mauricio tiene uno punto uno y está orientado: hepatitis aguda sin falla.' }
        ] },
        { ch: 'Serología de la hepatitis B', sc: [
          { v: { k: 'mech', t: 'Cada marcador es una pieza del virus',
              nodes: [{ id: 'vir', l: 'Virus B', ic: 'virus', at: [1, 0] }, { id: 'sup', l: 'HBsAg cubierta', ic: 'virus', at: [0, 1] }, { id: 'core', l: 'Core: centro', ic: 'dna', at: [2, 1] },
                { id: 'hbe', l: 'HBeAg y ADN', ic: 'gauge', st: 'up', at: [2, 0] }, { id: 'ahbc', l: 'Anti-HBc', ic: 'antibody', at: [2, 2] },
                { id: 'ahbs', l: 'Anti-HBs', ic: 'antibody', st: 'ok', at: [0, 2] }, { id: 'vac', l: 'Vacuna', ic: 'syringe', at: [1, 2] }],
              links: [['vir', 'sup'], ['vir', 'core'], ['core', 'hbe'], ['core', 'ahbc'], ['sup', 'ahbs'], ['vac', 'ahbs']],
              beats: ['vir', 'sup', 'core', 'hbe', 'ahbc', 'ahbs', 'vac'] },
            say: 'Imagina el virus B como un caramelo: envoltura por fuera y centro por dentro. La envoltura es el antígeno de superficie: si está en la sangre, hay virus ahora. El centro es el core, que guarda el ADN; su antígeno se queda dentro del hepatocito y no se mide. Del gen del core sale el antígeno e: con el ADN viral, mide cuánto se copia el virus. Contra el core se hacen anticuerpos en toda infección: la IgM dice reciente, y el total, contacto alguna vez. El anticuerpo contra la superficie neutraliza al virus: significa inmunidad. La vacuna solo trae la envoltura: el vacunado tiene anticuerpo de superficie, pero nunca contra el core.' },
          { v: { k: 'quiz', q: 'HBsAg negativo, anti-HBs positivo, anti-HBc negativo. ¿Qué es?', opts: ['Inmune por infección', 'Inmune por vacuna', 'Infección en ventana'], a: 1 },
            say: 'Pausa. Antígeno de superficie negativo, anticuerpo de superficie positivo y anticuerpo contra el core negativo. ¿Qué es?',
            exp: 'Vacunado: la vacuna solo genera anticuerpo de superficie, nunca contra el core. Si el anticuerpo contra el core fuera positivo, sería una infección resuelta.' },
          { v: { k: 'predict', q: 'Semanas después: HBsAg −, anti-HBs −, anti-HBc IgM +. ¿Mauricio ya se curó?', opts: ['Sí, ya eliminó el virus', 'No, está en la ventana', 'No, ya es crónico'], a: 1,
              then: { k: 'mech', t: 'La ventana: un hueco entre marcadores',
                nodes: [{ id: 'sag', l: 'HBsAg +', ic: 'virus', st: 'up', at: [0, 0] }, { id: 'igm', l: 'Anti-HBc IgM', ic: 'antibody', st: 'up', at: [1, 0] }, { id: 'sva', l: 'HBsAg se va', ic: 'virus', st: 'down', at: [2, 0] },
                  { id: 'ven', l: 'Solo IgM +', ic: 'gauge', at: [2, 1] }, { id: 'hbs', l: 'Anti-HBs +', ic: 'antibody', st: 'ok', at: [2, 2] }],
                links: [['sag', 'igm'], ['igm', 'sva'], ['sva', 'ven'], ['ven', 'hbs']],
                beats: ['sag', 'igm', 'sva', 'ven', 'hbs'] } },
            say: 'Predice. Semanas después, Mauricio tiene antígeno y anticuerpo de superficie negativos, pero la IgM contra el core sigue positiva. ¿Ya se curó?',
            exp: 'Todavía no, es el periodo de ventana; míralo en orden: primero aparece el antígeno de superficie. Luego aparece la IgM contra el core, la señal de infección reciente. Cuando las defensas limpian el virus, el antígeno de superficie desaparece. Pero el primer anticuerpo de superficie se gasta pegado al antígeno, y por semanas no se detecta: solo la IgM es positiva. Cuando por fin aparece el anticuerpo de superficie, Mauricio está curado e inmune.' },
          { v: { k: 'mech', t: 'Por qué la B se queda y cómo se frena',
              nodes: [{ id: 'tol', l: 'Inmune tolera', ic: 'immune', st: 'down', at: [0, 0] }, { id: 'per', l: 'Virus persiste', ic: 'virus', st: 'bad', at: [1, 0] }, { id: 'dna', l: 'ADN en núcleo', ic: 'dna', at: [2, 0] },
                { id: 'rep', l: 'Replicación', ic: 'virus', st: 'up', at: [2, 1] }, { id: 'cir', l: 'Cirrosis', ic: 'liver', st: 'bad', at: [2, 2] }, { id: 'hcc', l: 'Cáncer hígado', ic: 'cell', st: 'bad', at: [1, 1] }],
              links: [['tol', 'per'], ['per', 'dna'], ['dna', 'rep'], ['rep', 'cir'], ['dna', 'hcc']],
              beats: ['tol', 'per', 'dna', 'rep', 'cir', 'hcc'],
              block: { at: 'dna>rep', by: 'Tenofovir o entecavir', ic: 'pill' } },
            say: 'Que la B se haga crónica depende de la edad: las defensas del recién nacido toleran al virus. Sin ataque, el virus se queda: se cronifica en noventa por ciento de los recién nacidos y en cinco por ciento de los adultos. Es un virus de ADN que guarda una copia en el núcleo del hepatocito, y a veces se pega al de la célula. Desde ahí sigue copiándose: el ADN viral alto en sangre mide esa replicación. Cada ronda inflama el hígado, y la cicatriz se acumula hasta la cirrosis. Por meterse al ADN celular, puede dar hepatocarcinoma aun sin cirrosis: por eso algunos portadores sin cirrosis también se vigilan con ultrasonido. Tenofovir o entecavir frenan la copia, pero no borran la del núcleo: el tratamiento dura años.' },
          { v: { k: 'list', t: 'Tratamiento de B y C', items: ['B: tenofovir o entecavir si ADN alto y daño', 'Antes de rituximab o quimio: buscar VHB', 'C: anti-VHC, luego carga viral', 'C: antivirales directos 8 a 12 semanas: cura'] },
            say: 'La B se trata si el ADN viral está alto con daño hepático, o si hay cirrosis. Antes de rituximab o quimioterapia busca la B: al bajar las defensas, se reactiva. La C se confirma con carga viral, y como no guarda copia en el núcleo, los antivirales de acción directa la curan en más de noventa y cinco por ciento, en ocho a doce semanas.' }
        ] },
        { ch: 'Alcohol, paracetamol y autoinmune', sc: [
          { v: { k: 'predict', q: 'Tío de Mauricio, bebedor: AST 260, ALT 95. ¿Qué sugiere?', opts: ['Hepatitis viral aguda', 'Hepatitis por alcohol', 'Hígado graso metabólico'], a: 1,
              then: { k: 'mech', t: 'Alcohol: por qué gana la AST',
                nodes: [{ id: 'alc', l: 'Alcohol', ic: 'toxin', at: [0, 1] }, { id: 'b6', l: 'Poca vit. B6', ic: 'pill', st: 'down', at: [1, 0] }, { id: 'altn', l: 'Menos ALT', ic: 'enzyme', st: 'down', at: [2, 0] },
                  { id: 'mit', l: 'Mitocondria', ic: 'cell', st: 'bad', at: [1, 2] }, { id: 'ast', l: 'Sale AST', ic: 'enzyme', st: 'up', at: [2, 2] }, { id: 'rat', l: 'AST/ALT >2', ic: 'gauge', st: 'up', at: [2, 1] }],
                links: [['alc', 'b6'], ['b6', 'altn'], ['alc', 'mit'], ['mit', 'ast'], ['altn', 'rat'], ['ast', 'rat']],
                beats: ['alc', ['b6', 'altn'], ['mit', 'ast'], 'rat'] } },
            say: 'Predice. El tío de Mauricio bebe a diario: tiene aspartato aminotransferasa de doscientos sesenta y alanino de noventa y cinco. ¿Qué sugiere?',
            exp: 'Alcohol: la aspartato duplica a la alanino y no pasa de unos cuatrocientos. El alcohol agota la vitamina B seis, que la alanino necesita más, y el hígado fabrica menos de ella. Además daña las mitocondrias, donde vive buena parte de la aspartato, y esta sale a la sangre. Por eso el cociente pasa de dos; en un virus, las dos estarían en miles.' },
          { v: { k: 'list', t: 'Hepatitis alcohólica', items: ['Ictericia, fiebre, hepatomegalia dolorosa', 'AST/ALT mayor de 2, AST menor de 400', 'Grave: Maddrey 32 o más o MELD mayor de 20', 'Grave: prednisolona', 'Abstinencia: lo que más cambia el pronóstico'] },
            say: 'La hepatitis alcohólica da ictericia, fiebre y hepatomegalia dolorosa. Es grave con Maddrey de treinta y dos o más, o MELD mayor de veinte: entonces, prednisolona. Pero lo que más cambia el pronóstico es dejar el alcohol.' },
          { v: { k: 'mech', t: 'Paracetamol: cuando se agota el glutatión',
              nodes: [{ id: 'par', l: 'Paracetamol', ic: 'pill', at: [0, 0] }, { id: 'seg', l: 'Vía segura', ic: 'liver', st: 'ok', at: [0, 1] }, { id: 'cyp', l: 'Citocromo P450', ic: 'enzyme', at: [1, 0] },
                { id: 'napq', l: 'NAPQI tóxico', ic: 'toxin', st: 'bad', at: [2, 0] }, { id: 'glu', l: 'Glutatión', ic: 'fluid', st: 'down', at: [1, 1] },
                { id: 'nec', l: 'Necrosis', ic: 'liver', st: 'bad', at: [2, 1] }, { id: 'alt', l: 'ALT en miles', ic: 'enzyme', st: 'up', at: [2, 2] }],
              links: [['par', 'seg'], ['par', 'cyp'], ['cyp', 'napq'], ['glu', 'napq', 'brake'], ['napq', 'nec'], ['nec', 'alt']],
              beats: [['par', 'seg'], ['cyp', 'napq'], 'glu', 'nec', 'alt'],
              block: { at: 'napq>nec', by: 'N-acetilcisteína', ic: 'syringe' }, at: [0, 2, 3, 4, 5, 6] },
            say: 'El paracetamol es de las primeras causas de falla hepática aguda. A dosis normales, el hígado lo procesa casi todo por una vía segura. Una parte pequeña pasa por el citocromo P cuatrocientos cincuenta y se vuelve un metabolito tóxico. El glutatión lo atrapa como una esponja, pero en una sobredosis la esponja se agota. Sin glutatión, el tóxico mata al hepatocito, sobre todo alrededor de la vena central. Las transaminasas empiezan a subir al primer día y llegan a miles hacia el tercero; las primeras horas pueden ser normales. La N acetilcisteína repone el glutatión y frena el daño, mejor en las primeras ocho horas.' },
          { v: { k: 'flow', t: 'Intoxicación por paracetamol', steps: ['Tóxica: más de 150 mg/kg o 7.5 a 10 g', 'Nivel desde las 4 h: nomograma', 'Nivel tóxico u hora desconocida: NAC'] },
            say: 'Es tóxica una dosis de más de ciento cincuenta miligramos por kilo, o de siete punto cinco a diez gramos. El nivel se mide desde las cuatro horas en el nomograma de Rumack Matthew. Si es tóxico o no se sabe la hora, N acetilcisteína sin esperar.' },
          { v: { k: 'quiz', q: 'Mujer de 19 años tomó 30 tabletas de paracetamol de 500 mg hace un tiempo que no sabe precisar. ¿Qué haces?', opts: ['Esperar el nivel de las 4 horas', 'Iniciar N-acetilcisteína ahora', 'Alta si las transaminasas salen bien'], a: 1 },
            say: 'Pausa. Una joven tomó treinta tabletas de quinientos miligramos de paracetamol y no sabe a qué hora. ¿Qué haces?',
            exp: 'N acetilcisteína de inmediato. Son quince gramos, dosis tóxica, y con la hora desconocida el nomograma no se puede usar.' },
          { v: { k: 'list', t: 'Otras', items: ['Autoinmune: mujer joven, IgG alta, ANA y antimúsculo liso', 'Autoinmune: prednisona ± azatioprina', 'Hígado graso metabólico: bajar 7 a 10% de peso', 'Wilson: joven, Kayser-Fleischer, ceruloplasmina baja', 'Hemocromatosis: saturación mayor de 45%'] },
            say: 'Otras causas: la autoinmune, en mujeres jóvenes con IgG alta, anticuerpos antinucleares y antimúsculo liso, se trata con prednisona y azatioprina. El hígado graso metabólico, bajando de siete a diez por ciento del peso. Wilson, con anillos de Kayser Fleischer y ceruloplasmina baja. Hemocromatosis, con saturación de transferrina mayor de cuarenta y cinco por ciento.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Mauricio: final del caso', items: ['HBsAg +, anti-HBc IgM +: hepatitis B aguda', 'INR 1.1, sin encefalopatía', 'Manejo de soporte, sin antiviral', 'Pareja: vacuna + inmunoglobulina', 'A los 6 meses: HBsAg −, anti-HBs +'] },
            say: 'Mauricio tiene antígeno de superficie e IgM contra el core positivos, hepatitis B aguda. Sin falla hepática, el manejo es de soporte, sin antiviral. Su pareja recibe vacuna e inmunoglobulina, y a él se le buscan virus de inmunodeficiencia humana y sífilis. A los seis meses ya tiene anticuerpo de superficie: se curó.' },
          { v: { k: 'tip', kind: 'trap', t: 'Anti-HBc IgM aislado = periodo de ventana: es infección aguda aunque el HBsAg sea negativo.' },
            say: 'Trampa: una IgM contra el core positiva con antígeno de superficie negativo no es infección resuelta: es el periodo de ventana de una infección aguda.' },
          { v: { k: 'mnemo', t: 'Superficie = virus · anti-superficie = inmune · anti-core = contacto · IgM = aguda', d: 'Vacunado: solo anti-HBs. Resuelta: anti-HBs + anti-HBc. Crónica: HBsAg >6 meses.' },
            say: 'Llévate la regla: antígeno de superficie, hay virus; anticuerpo de superficie, inmune; anticuerpo contra el core, hubo contacto; IgM, es aguda; y antígeno de superficie por más de seis meses, crónica.' }
        ] }
      ],
      sections: [
        { h: 'Pruebas hepáticas por patrón', html: `
<ul>
<li><b>Hepatocelular</b>: ALT y AST (ALT más específica del hígado). <b>Miles</b>: virus agudos, <b>paracetamol</b>, isquemia (“hígado de choque”), hepatitis autoinmune. <b>AST:ALT &gt;2</b> con AST &lt;300–400: <b>alcohol</b>. Cientos: hígado graso, hepatitis crónicas, fármacos.</li>
<li><b>Colestásico</b>: <b>FA</b> alta con <b>GGT</b> alta (si la GGT es normal, la FA es ósea). Causas: coledocolitiasis, tumor de páncreas o vía biliar, colangitis biliar primaria (mujer, antimitocondriales), colangitis esclerosante (CUCI), fármacos (amoxicilina-clavulanato, estrógenos). Primer estudio: <b>USG</b> (¿vía biliar dilatada?).</li>
<li><b>Bilirrubina</b>: indirecta sola → <b>Gilbert</b> (ayuno, estrés; benigno) o hemólisis; directa → colestasis o daño hepatocelular.</li>
<li><b>Función</b>: <b>albúmina</b> (crónica) e <b>INR/TP</b> (aguda, el mejor marcador pronóstico en falla hepática aguda); también glucosa y plaquetas.</li>
</ul>` },
        { h: 'Hepatitis virales', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Virus</th><th>Transmisión</th><th>Crónica</th><th>Puntos clave</th></tr>
<tr><td><b>A</b> (ARN)</td><td>Fecal-oral</td><td>No</td><td>Anti-VHA IgM; autolimitada; vacuna</td></tr>
<tr><td><b>B</b> (ADN)</td><td>Sexual, sangre, vertical</td><td>5 % adultos, 90 % neonatos</td><td>Cirrosis, <b>hepatocarcinoma aun sin cirrosis</b>; vacuna</td></tr>
<tr><td><b>C</b> (ARN)</td><td>Sangre (drogas IV, transfusiones antes de 1992)</td><td><b>75–85 %</b></td><td>Anti-VHC → carga viral; <b>curable</b> con antivirales de acción directa; crioglobulinemia, GN membranoproliferativa</td></tr>
<tr><td><b>D</b></td><td>Sangre</td><td>Sí</td><td>Solo con VHB (coinfección o sobreinfección)</td></tr>
<tr><td><b>E</b></td><td>Fecal-oral</td><td>No (salvo inmunosuprimidos)</td><td><b>Falla hepática fulminante en embarazadas</b></td></tr>
</table></div>
<ul>
<li>Clínica de la aguda: pródromo (malestar, náusea, artralgias, fiebre) → ictericia, coluria, acolia, dolor en hipocondrio derecho. Fulminante: encefalopatía + INR ≥1.5 en &lt;26 semanas → centro de trasplante.</li>
</ul>` },
        { h: 'Serología de la hepatitis B', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Situación</th><th>HBsAg</th><th>Anti-HBs</th><th>Anti-HBc total</th><th>Anti-HBc IgM</th></tr>
<tr><td>Nunca expuesto</td><td>−</td><td>−</td><td>−</td><td>−</td></tr>
<tr><td><b>Vacunado</b></td><td>−</td><td>+</td><td>−</td><td>−</td></tr>
<tr><td>Infección resuelta</td><td>−</td><td>+</td><td>+</td><td>−</td></tr>
<tr><td><b>Aguda</b></td><td>+</td><td>−</td><td>+</td><td>+</td></tr>
<tr><td>Periodo de ventana</td><td>−</td><td>−</td><td>+</td><td>+</td></tr>
<tr><td><b>Crónica</b></td><td>+ (&gt;6 meses)</td><td>−</td><td>+</td><td>−</td></tr>
</table></div>
<ul>
<li><b>HBeAg</b> y <b>ADN del VHB</b>: replicación e infectividad. Tratamiento de la crónica (si ADN alto + ALT alta o fibrosis/cirrosis): <b>tenofovir o entecavir</b>. Tamizaje de hepatocarcinoma con USG ± AFP cada 6 meses en cirróticos y algunos no cirróticos.</li>
<li>Profilaxis posexposición: vacuna + inmunoglobulina (HBIG) si no está inmunizado; recién nacido de madre HBsAg+: vacuna + HBIG en &lt;12 h.</li>
<li>Antes de quimioterapia o rituximab: tamizar VHB (reactivación).</li>
</ul>` },
        { h: 'Otras hepatitis y daño por fármacos', html: `
<ul>
<li><b>Alcohólica</b>: AST:ALT &gt;2, GGT alta, ictericia, fiebre, hepatomegalia dolorosa. Grave (función discriminante de Maddrey ≥32 o MELD &gt;20) → <b>prednisolona</b>; abstinencia.</li>
<li><b>Paracetamol</b>: dosis &gt;7.5–10 g o &gt;150 mg/kg; nomograma de Rumack-Matthew (desde las 4 h) → <b>N-acetilcisteína</b> (dar si la dosis es tóxica o el tiempo es desconocido; mejor en &lt;8 h).</li>
<li><b>Autoinmune</b>: mujer joven, IgG alta, ANA y anti-músculo liso (tipo 1), anti-LKM1 (tipo 2) → prednisona ± azatioprina.</li>
<li><b>Hígado graso (MASLD)</b>: obesidad, DM, síndrome metabólico; ALT &gt; AST leve; FIB-4 para fibrosis; tratamiento: bajar de peso 7–10 %.</li>
<li><b>Wilson</b> (joven, anillos de Kayser-Fleischer, ceruloplasmina baja) y <b>hemocromatosis</b> (saturación de transferrina &gt;45 %, ferritina alta, HFE C282Y; flebotomías).</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>ALT en miles + anti-HBc IgM positivo → <b>hepatitis B aguda</b>.</li>
<li>Solo anti-HBs positivo → <b>vacunado</b>.</li>
<li>HBsAg positivo por más de 6 meses → <b>crónica</b> → carga viral, tenofovir/entecavir.</li>
<li>Embarazada con hepatitis fulminante tras viaje → <b>hepatitis E</b>.</li>
<li>Bebedor con AST 240, ALT 90 → <b>alcohol</b>.</li>
<li>Intento suicida con paracetamol hace 6 h → <b>N-acetilcisteína</b>.</li>
<li>FA alta con GGT normal → origen <b>óseo</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'S = Sí hay virus · anti-S = Seguro · core IgM = reciente', d: 'HBsAg: infectado. Anti-HBs: inmune (solo él = vacuna). Anti-HBc IgM: aguda (puede ser el único en la ventana). HBeAg: replicando.' },
      pearl: 'El INR (TP) es el mejor marcador de función hepática en el daño agudo; la albúmina refleja la función en semanas.',
      trap: 'En el periodo de ventana de la hepatitis B el HBsAg ya desapareció y el anti-HBs aún no aparece: el único marcador positivo es el anti-HBc IgM.',
      guide: [
        'Hepatitis C: hoy se trata a todos con antivirales de acción directa (8–12 semanas, curación >95 %); tamizaje único a todo adulto ≥18 años.',
        'Tu guía usa “ALT > AST en miles” para viral; en la práctica también la isquemia y el paracetamol las suben a miles.'
      ],
      refs: [
        'Kwo PY, et al. ACG Clinical Guideline: Evaluation of abnormal liver chemistries. Am J Gastroenterol 2017.',
        'Terrault NA, et al. Update on prevention, diagnosis, and treatment of chronic hepatitis B: AASLD 2018 guidance. Hepatology 2018.',
        'AASLD-IDSA. HCV Guidance: Recommendations for testing, managing, and treating hepatitis C. 2023.',
        'Crabb DW, et al. Diagnosis and treatment of alcohol-associated liver diseases: AASLD Practice Guidance. Hepatology 2020.'
      ]
    }
  },

  guias: {
    hepatitis: { src: SRC,
      puntos: [
        'AST y ALT: daño. Alcohol AST &gt; ALT (2:1); viral ALT &gt; AST en miles; metabólica en cientos.',
        'FA alta con transaminasas: colestasis; GGT alta confirma origen hepático.',
        'Albúmina (síntesis) y TP (factores de coagulación) miden la función.',
        'Hepatitis aguda: viral (VHA la más común), alcohol, paracetamol; crónica: VHC, alcohol, autoinmune (ANA y anti-músculo liso).',
        'Tabla de serología de VHB: vacunado (solo anti-HBs), resuelta (anti-HBs + anti-HBc IgG), aguda (HBsAg + anti-HBc IgM), crónica (HBsAg + anti-HBc IgG).'
      ],
      ojo: ['El tratamiento de la hepatitis C crónica ya no es interferón: antivirales de acción directa (sofosbuvir/velpatasvir, glecaprevir/pibrentasvir) con curación &gt;95 %.'],
      cards: [['Hepatitis autoinmune tipo 1', 'ANA y anti-músculo liso; IgG alta']] }
  },

  cards: [
    ['Patrón hepatocelular', 'ALT/AST altas'],
    ['Patrón colestásico', 'FA alta con GGT alta → USG'],
    ['FA alta con GGT normal', 'Origen óseo'],
    ['AST:ALT >2', 'Hepatopatía alcohólica'],
    ['Transaminasas en miles', 'Virus, paracetamol, isquemia, autoinmune'],
    ['Mejor marcador de función en daño agudo', 'INR / tiempo de protrombina'],
    ['Bilirrubina indirecta aislada con ayuno', 'Síndrome de Gilbert'],
    ['HBsAg', 'Infección (aguda o crónica)'],
    ['Solo anti-HBs positivo', 'Vacunado'],
    ['Anti-HBs + anti-HBc IgG', 'Infección resuelta'],
    ['Anti-HBc IgM', 'Infección aguda (único marcador en la ventana)'],
    ['Hepatitis B crónica', 'HBsAg >6 meses; tenofovir o entecavir'],
    ['Hepatitis que más cronifica', 'C (75–85 %)'],
    ['Hepatitis grave en embarazadas', 'E'],
    ['Hepatitis D', 'Solo con VHB'],
    ['Antídoto del paracetamol', 'N-acetilcisteína'],
    ['Hepatitis autoinmune tipo 1', 'ANA, anti-músculo liso, IgG alta']
  ],

  questions: [
    q({ id: 'hepatitis-01', dif: 1, stem: 'Joven con ictericia, ALT 2,300 y AST 1,800. HBsAg positivo, anti-HBc IgM positivo, anti-HBs negativo. ¿Diagnóstico?', opts: ['Hepatitis B crónica', 'Hepatitis B aguda', 'Inmunidad por vacunación', 'Infección por VHB resuelta', 'Hepatitis aguda por virus A'], ans: 1,
      exp: 'HBsAg positivo con anti-HBc IgM positivo indica infección aguda por VHB; las transaminasas en miles apoyan la hepatitis aguda.', why: ['La hepatitis B crónica tiene anti-HBc IgG y HBsAg positivo por más de 6 meses, no anti-HBc IgM.', '', 'La vacuna solo induce anti-HBs; no da HBsAg ni anti-HBc positivos.', 'En la infección resuelta el HBsAg es negativo y el anti-HBs positivo, con anti-HBc IgG.', 'Requiere anti-VHA IgM positivo; esta serología es de virus B.'], ref: 'AASLD 2018' }),
    q({ id: 'hepatitis-02', dif: 1, stem: 'Trabajador de salud con HBsAg negativo, anti-HBs positivo y anti-HBc negativo. ¿Interpretación?', opts: ['Infección resuelta con inmunidad', 'Inmunidad por vacunación', 'Infección aguda por VHB', 'Portador crónico inactivo', 'Periodo de ventana'], ans: 1,
      exp: 'La vacuna solo induce anti-HBs; el anti-HBc indica contacto con el virus.', why: ['La infección resuelta tiene anti-HBs y también anti-HBc positivos, porque hubo contacto con el virus.', '', 'La infección aguda tiene HBsAg positivo y anti-HBc IgM positivo.', 'El portador crónico tiene HBsAg positivo por más de 6 meses y anti-HBc IgG.', 'En la ventana el único marcador positivo es el anti-HBc IgM; el anti-HBs aún es negativo.'], ref: 'AASLD 2018' }),
    q({ id: 'hepatitis-03', dif: 2, stem: 'Paciente con HBsAg negativo, anti-HBs negativo y anti-HBc IgM positivo. ¿Qué etapa es?', opts: ['Respuesta reciente a la vacuna', 'Ventana de la infección aguda', 'Hepatitis B crónica inactiva', 'Infección resuelta con inmunidad', 'Anti-HBc aislado por infección antigua'], ans: 1,
      exp: 'En la ventana el HBsAg ya desapareció y el anti-HBs aún no aparece: el único marcador positivo es el anti-HBc IgM, que confirma infección aguda reciente.', why: ['La vacuna solo genera anti-HBs, que aquí es negativo, y nunca produce anti-HBc.', '', 'La infección crónica exige HBsAg positivo por más de 6 meses.', 'La infección resuelta tiene anti-HBs positivo y anti-HBc IgG, no IgM.', 'El anti-HBc aislado de una infección antigua es de tipo IgG, no IgM.'], ref: 'AASLD 2018' }),
    q({ id: 'hepatitis-04', dif: 2, stem: 'Paciente con HBsAg positivo por 9 meses, ADN del VHB alto y ALT elevada. ¿Tratamiento?', opts: ['Lamivudina o telbivudina', 'Tenofovir o entecavir', 'Ribavirina con interferón pegilado', 'Vigilancia de ALT sin tratamiento', 'Sofosbuvir/velpatasvir'], ans: 1,
      exp: 'HBsAg por más de 6 meses con ADN alto y ALT elevada: hepatitis B crónica activa. Se trata con análogos de nucleós(t)idos de alta barrera de resistencia, tenofovir o entecavir, por tiempo prolongado.', why: ['Tienen baja barrera genética y alta tasa de resistencia; ya no son de primera línea.', '', 'Fue el tratamiento antiguo de hepatitis C; la ribavirina no sirve contra el VHB.', 'Con ADN alto y ALT elevada hay hepatitis B crónica activa con indicación de tratamiento.', 'Es un antiviral de acción directa para hepatitis C, sin actividad contra el VHB.'], ref: 'AASLD 2018' }),
    q({ id: 'hepatitis-05', dif: 2, stem: 'Hombre bebedor con AST 260, ALT 95, GGT 410, hepatomegalia dolorosa, ictericia y fiebre. ¿Diagnóstico?', opts: ['Hepatitis viral aguda', 'Hepatitis alcohólica', 'Colecistitis aguda', 'Hepatitis isquémica', 'Esteatohepatitis metabólica (MASH)'], ans: 1,
      exp: 'AST:ALT >2 con AST <300 y GGT alta, en bebedor: hepatitis alcohólica. Si es grave (Maddrey ≥32): prednisolona.', why: ['En la hepatitis viral aguda las transaminasas suben a miles y la ALT predomina sobre la AST.', '', 'La colecistitis da dolor en hipocondrio con Murphy positivo, sin AST:ALT mayor de 2 ni hepatomegalia dolorosa.', 'La isquemia hepática eleva las transaminasas a miles tras hipotensión, no con AST menor de 300.', 'La MASH se da sin consumo importante de alcohol, con ALT mayor que AST, y no causa fiebre ni ictericia aguda.'], ref: 'AASLD 2020' }),
    q({ id: 'hepatitis-06', dif: 2, stem: 'Adolescente que ingirió 15 g de paracetamol hace 5 horas, asintomática. ¿Conducta?', opts: ['Carbón activado y alta a domicilio', 'N-acetilcisteína IV de inmediato', 'Observar 24 h y tratar si sube la ALT', 'Vitamina K IV y vigilar el INR', 'Hemodiálisis de urgencia'], ans: 1,
      exp: 'Dosis claramente tóxica (15 g): iniciar N-acetilcisteína lo antes posible, ideal antes de 8 h. Se mide el nivel sérico (a partir de las 4 h) y se usa el nomograma de Rumack-Matthew para decidir si continuar.', why: ['El carbón sirve en las primeras horas y nunca sustituye al antídoto; dar de alta tras 15 g es peligroso.', '', 'El daño hepático aparece a las 24–72 h y la N-acetilcisteína pierde eficacia después de 8 h.', 'La vitamina K no es antídoto; el INR alto refleja daño hepático, no deficiencia de vitamina K.', 'Se reserva para intoxicación masiva con acidosis grave o coma; esta paciente está asintomática.'], ref: 'AASLD 2020' }),
    q({ id: 'hepatitis-07', dif: 2, stem: 'Embarazada de 30 semanas que regresó de la India con ictericia, encefalopatía e INR 2.8. ¿Virus más probable?', opts: ['Virus de la hepatitis A, fecal-oral', 'Virus de la hepatitis B, parenteral y sexual', 'Virus de la hepatitis C, parenteral', 'Virus de la hepatitis E, fecal-oral', 'Virus de la hepatitis D, solo con VHB'], ans: 3,
      exp: 'La hepatitis E (fecal-oral, endémica en Asia) causa falla hepática fulminante con alta mortalidad en embarazadas.', why: ['Comparte la vía fecal-oral, pero rara vez es fulminante y no tiene mortalidad especial en el embarazo.', 'Puede ser fulminante, pero el viaje a la India y el embarazo con falla hepática son típicos del VHE.', 'El VHC rara vez da hepatitis aguda grave; su problema es la cronicidad.', '', 'Requiere infección por VHB y no se asocia a falla hepática en embarazadas que regresan de Asia.'], ref: 'Kwo, ACG 2017' }),
    q({ id: 'hepatitis-08', dif: 1, stem: '¿Qué virus de hepatitis evoluciona con más frecuencia a la cronicidad en adultos?', opts: ['VHA (picornavirus de ARN)', 'VHB (hepadnavirus de ADN)', 'VHC (flavivirus de ARN)', 'VHE (hepevirus de ARN)', 'VHD en coinfección con VHB'], ans: 2,
      exp: 'El VHC cronifica en 75–85 %; el VHB solo en ~5 % de adultos (pero 90 % de neonatos).', why: ['El VHA nunca cronifica; da hepatitis aguda autolimitada en niños y adultos.', 'En adultos inmunocompetentes el VHB cronifica en menos de 5 %; en neonatos, en 90 %.', '', 'El VHE solo cronifica en inmunosuprimidos, como trasplantados.', 'La coinfección simultánea con VHB suele resolverse; la sobreinfección en un portador sí cronifica con frecuencia.'], ref: 'AASLD-IDSA 2023' }),
    q({ id: 'hepatitis-09', dif: 2, stem: 'Paciente con anti-VHC positivo. ¿Siguiente estudio?', opts: ['Genotipo del VHC', 'ARN del VHC por PCR', 'Repetir anti-VHC en 6 meses', 'Biopsia hepática percutánea', 'Western blot (RIBA) confirmatorio'], ans: 1,
      exp: 'El anti-VHC positivo no distingue infección actual de resuelta: el siguiente paso es el ARN del VHC (carga viral), que confirma viremia; cerca de 25 % elimina el virus de forma espontánea.', why: ['Se pide después de confirmar viremia y con los pangenotípicos actuales muchas veces ya no es necesario.', '', 'Repetir el anticuerpo no aporta: seguirá positivo y no distingue infección activa de resuelta.', 'La fibrosis se evalúa con métodos no invasivos y solo después de confirmar la infección activa.', 'El RIBA ya no está disponible; la confirmación actual de infección activa es la detección de ARN.'], ref: 'AASLD-IDSA 2023' }),
    q({ id: 'hepatitis-10', dif: 2, stem: 'Paciente con hepatitis C crónica con ARN positivo. ¿Tratamiento actual?', opts: ['Interferón pegilado y ribavirina por 48 semanas', 'Antivirales de acción directa por 8 a 12 semanas', 'Tenofovir hasta negativizar el ARN', 'Ribavirina en monoterapia por 24 semanas', 'Elastografía anual y tratar solo al llegar a cirrosis'], ans: 1,
      exp: 'Los antivirales de acción directa curan más de 95 % con pocos efectos: por ejemplo sofosbuvir/velpatasvir 12 semanas o glecaprevir/pibrentasvir 8 semanas.', why: ['Es un esquema obsoleto, con curación menor y muchos efectos adversos; fue sustituido por los antivirales directos.', '', 'El tenofovir es para hepatitis B; no tiene actividad útil contra el VHC.', 'La ribavirina sola no cura la hepatitis C; solo se usaba como complemento.', 'Las guías actuales recomiendan tratar a casi todos los infectados, sin esperar a que haya fibrosis avanzada.'], ref: 'AASLD-IDSA 2023' }),
    q({ id: 'hepatitis-11', dif: 2, stem: 'Paciente con FA 480 y GGT 520, bilirrubina directa alta, transaminasas poco elevadas. ¿Primer estudio de imagen?', opts: ['TC de abdomen con contraste', 'Ultrasonido abdominal', 'CPRE diagnóstica', 'Biopsia hepática percutánea', 'Gammagrama óseo'], ans: 1,
      exp: 'Patrón colestásico: el USG define si la vía biliar está dilatada (obstrucción extrahepática) o no (colestasis intrahepática).', why: ['Es útil después si se sospecha tumor, pero es más cara, irradia y no es el primer estudio.', '', 'La CPRE es invasiva y se reserva para tratar una obstrucción ya demostrada, no como primer estudio.', 'La biopsia se considera solo si la imagen y la serología no aclaran la colestasis intrahepática.', 'La GGT alta indica que la FA es de origen hepático, no óseo.'], ref: 'Kwo, ACG 2017' }),
    q({ id: 'hepatitis-12', dif: 2, stem: 'Joven sano con ictericia leve cuando ayuna o está enfermo. Bilirrubina indirecta 2.4, resto de pruebas y BH normales. ¿Diagnóstico?', opts: ['Anemia hemolítica', 'Síndrome de Gilbert', 'Crigler-Najjar tipo 1', 'Síndrome de Dubin-Johnson', 'Hepatitis aguda por virus A'], ans: 1,
      exp: 'Síndrome de Gilbert: deficiencia leve de UDP-glucuronosiltransferasa que eleva la bilirrubina indirecta con ayuno, estrés o enfermedad, con BH y pruebas hepáticas normales; es benigno y no requiere tratamiento.', why: ['La hemólisis alteraría la BH y elevaría reticulocitos y LDH; aquí la BH es normal.', '', 'Se manifiesta en el recién nacido con bilirrubina indirecta muy alta y kernícterus, no en un adulto sano.', 'El Dubin-Johnson eleva la bilirrubina directa, no la indirecta, y da hígado negro.', 'La hepatitis A eleva transaminasas y bilirrubina mixta; aquí el resto de pruebas es normal.'], ref: 'Kwo, ACG 2017' }),
    q({ id: 'hepatitis-13', dif: 2, stem: 'Mujer de 28 años con transaminasas en 800, IgG elevada, ANA y anticuerpos anti-músculo liso positivos. ¿Tratamiento?', opts: ['Tenofovir o entecavir indefinidos', 'Prednisona con o sin azatioprina', 'Flebotomías semanales', 'D-penicilamina o trientina', 'Ácido ursodesoxicólico a 15 mg/kg'], ans: 1,
      exp: 'Mujer joven con transaminasas altas, IgG elevada, ANA y anti-músculo liso: hepatitis autoinmune tipo 1. Se trata con inmunosupresión: prednisona con o sin azatioprina.', why: ['Son antivirales para hepatitis B; aquí no hay datos virales sino autoinmunidad.', '', 'Las flebotomías tratan la hemocromatosis, con ferritina y saturación de transferrina altas.', 'Los quelantes de cobre tratan la enfermedad de Wilson, con ceruloplasmina baja.', 'El ursodiol es el tratamiento de la colangitis biliar primaria, de patrón colestásico y antimitocondriales.'], ref: 'Kwo, ACG 2017' }),
    q({ id: 'hepatitis-14', dif: 2, stem: 'Recién nacido de madre HBsAg positivo. ¿Qué indicas?', opts: ['Vacuna anti-VHB sola a los 2 meses de edad', 'Vacuna anti-VHB e HBIG en las primeras 12 h', 'HBIG sola en las primeras 12 horas', 'Vacuna e HBIG solo si el bebé es HBsAg positivo', 'Suspender la lactancia materna y vacunar al alta'], ans: 1,
      exp: 'La inmunoprofilaxis combinada al nacer previene >90 % de la transmisión vertical.', why: ['Retrasar la vacuna deja expuesto al recién nacido, que cronifica en 90 % si se infecta.', '', 'La inmunoglobulina sola da protección pasiva breve; sin vacuna no hay inmunidad duradera.', 'La profilaxis se da a todo hijo de madre HBsAg positivo sin esperar resultados del bebé.', 'La lactancia no está contraindicada si el bebé recibe vacuna e HBIG.'], ref: 'AASLD 2018' }),
    q({ id: 'hepatitis-15', dif: 3, stem: 'Paciente que iniciará rituximab. Tiene HBsAg negativo y anti-HBc positivo. ¿Qué haces?', opts: ['Vacunar contra VHB antes de iniciar', 'Profilaxis con entecavir o tenofovir', 'Antiviral solo si se eleva la ALT', 'Suspender el rituximab definitivamente', 'Interferón pegilado durante el rituximab'], ans: 1,
      exp: 'El rituximab (anti-CD20) reactiva el VHB aun con HBsAg negativo y anti-HBc positivo: se recomienda profilaxis con entecavir o tenofovir durante el tratamiento y al menos 12 meses después; la vigilancia con ADN del VHB es alternativa en esquemas de menor riesgo.', why: ['Ya tiene contacto previo con el virus; la vacuna no evita la reactivación del VHB latente.', '', 'Esperar a que suba la ALT es tratar tarde; la reactivación por rituximab puede ser fulminante.', 'No es necesario suspenderlo: con profilaxis antiviral el rituximab puede darse con seguridad.', 'El interferón es inmunomodulador, mal tolerado y no se usa como profilaxis en inmunosupresión.'], ref: 'AASLD 2018' }),
    q({ id: 'hepatitis-16', dif: 2, stem: 'Paciente con ALT de 4,800 tras un episodio de choque séptico, con recuperación rápida de las cifras en 3 días. ¿Diagnóstico?', opts: ['Hepatitis viral aguda', 'Hepatitis isquémica', 'Hepatitis alcohólica', 'Enfermedad de Wilson fulminante', 'Hepatitis autoinmune aguda'], ans: 1,
      exp: 'Hepatitis isquémica (hígado de choque): tras hipotensión las transaminasas suben a miles con LDH muy alta y bajan rápido, en días, al restaurar la perfusión.', why: ['En la hepatitis viral las transaminasas bajan en semanas, no en 3 días, y no hay choque previo.', '', 'La hepatitis alcohólica rara vez eleva las transaminasas por arriba de 300 a 400; cifras en miles sugieren otra causa.', 'El Wilson fulminante da hemólisis y FA baja, sin relación con un episodio de choque.', 'La hepatitis autoinmune no se desencadena por un choque ni normaliza las transaminasas en 3 días; se apoya en autoanticuerpos e IgG alta.'], ref: 'Kwo, ACG 2017' }),
    q({ id: 'hepatitis-17', dif: 2, stem: 'Hombre de 45 años con DM, artralgias de 2ª-3ª MCF, piel bronceada, ferritina 1,800 y saturación de transferrina 78 %. ¿Diagnóstico y tratamiento?', opts: ['Enfermedad de Wilson; quelantes de cobre', 'Hemocromatosis hereditaria; flebotomías', 'Hepatitis C crónica; antivirales', 'Porfiria aguda intermitente; hemina IV', 'Hepatitis autoinmune; prednisona'], ans: 1,
      exp: 'Sobrecarga de hierro (HFE C282Y): “diabetes bronceada”, artropatía, cirrosis, miocardiopatía. Flebotomías periódicas.', why: ['El Wilson es de jóvenes, con ceruloplasmina baja y síntomas neuropsiquiátricos, no con ferritina alta.', '', 'El VHC puede elevar la ferritina, pero no explica una saturación de 78 % ni la piel bronceada.', 'La porfiria aguda da dolor abdominal y neuropatía en crisis, no sobrecarga de hierro.', 'La hepatitis autoinmune no causa diabetes, piel bronceada ni saturación de transferrina alta.'], ref: 'Kwo, ACG 2017' }),
    q({ id: 'hepatitis-18', dif: 1, stem: '¿Cuál es la vía de transmisión de la hepatitis A?', opts: ['Parenteral, por sangre y agujas compartidas', 'Fecal-oral, por agua y alimentos', 'Sexual, por contacto genital', 'Vertical, durante el parto', 'Respiratoria, por gotas'], ans: 1,
      exp: 'La hepatitis A se transmite por vía fecal-oral, con agua y alimentos contaminados; es autolimitada, no cronifica y existe vacuna.', why: ['La vía parenteral es la de los virus B, C y D, no la del virus A.', '', 'Puede ocurrir por contacto oral-anal, pero no es la vía principal de la hepatitis A.', 'La transmisión vertical es típica del virus B; el virus A casi no se transmite así.', 'Ningún virus de hepatitis se transmite por gotas respiratorias.'], ref: 'Kwo, ACG 2017' }),
    q({ id: 'hepatitis-19', dif: 2, stem: 'Paciente obeso con DM2, ALT 70, AST 45 y USG con hígado hiperecogénico; sin alcohol. ¿Tratamiento principal?', opts: ['Ácido ursodesoxicólico y suspender las estatinas', 'Bajar 7–10 % del peso y control metabólico', 'Prednisona en dosis baja por 6 meses', 'Flebotomías hasta ferritina menor de 50', 'Silimarina y dieta hipograsa estricta'], ans: 1,
      exp: 'Esteatosis asociada a disfunción metabólica (MASLD): bajar de peso es lo que mejora la inflamación y la fibrosis; evaluar fibrosis con FIB-4.', why: ['El ursodiol no ha demostrado beneficio y las estatinas son seguras en MASLD, así que no deben suspenderse.', '', 'Los esteroides empeoran la esteatosis y la resistencia a la insulina; no tienen papel en MASLD.', 'Las flebotomías tratan la hemocromatosis; aquí no hay sobrecarga de hierro.', 'La silimarina no tiene beneficio demostrado; lo que mejora la enfermedad es la pérdida de peso sostenida.'], ref: 'Kwo, ACG 2017' }),
    q({ id: 'hepatitis-20', dif: 2, stem: 'Joven de 19 años con temblor, cambios de conducta, hepatitis y anillos pardos en la córnea. ¿Estudio inicial?', opts: ['Ferritina sérica y saturación de transferrina', 'Ceruloplasmina y cobre urinario de 24 h', 'Anti-VHC y carga viral del VHC', 'Alfafetoproteína y USG hepático', 'ANA y anticuerpos anti-músculo liso'], ans: 1,
      exp: 'Enfermedad de Wilson: ceruloplasmina baja, cobre urinario alto, anillos de Kayser-Fleischer. Tratamiento: quelantes (penicilamina, trientina) y zinc.', why: ['Buscan hemocromatosis, que no da anillos corneales ni síntomas neuropsiquiátricos en un joven.', '', 'La hepatitis C no explica temblor, cambios de conducta ni anillos de Kayser-Fleischer.', 'Se usan para buscar hepatocarcinoma, que no explica los anillos corneales ni el temblor.', 'Buscan hepatitis autoinmune, que no explica los anillos corneales ni los síntomas neurológicos.'], ref: 'Kwo, ACG 2017' }),
    { topic: 'hepatitis', subj: 'gastro', id: 'hepatitis-21', dif: 3, stem: 'Mujer de 32 años sin enfermedad hepática previa, con hepatitis A aguda confirmada por anti-VHA IgM hace 6 días. Hoy su familia la nota somnolienta y confusa. T 37.2 °C, PA 108/66 mmHg, FC 98 lpm; asterixis presente, sin ascitis. ALT 3,850 U/L, bilirrubina total 9.6 mg/dL, INR 2.4, glucosa 62 mg/dL, Cr 1.0 mg/dL. ¿Cuál es la conducta más adecuada?', opts: ['Traslado a terapia intensiva de un centro con trasplante hepático', 'Lactulosa y alta con control de pruebas hepáticas en 48 h', 'Plasma fresco congelado hasta normalizar el INR antes de decidir', 'Prednisona 40 mg al día por hepatitis grave', 'Biopsia hepática transyugular para confirmar el diagnóstico'], ans: 0,
      exp: 'Encefalopatía más INR de 1.5 o más en un hígado previamente sano, en menos de 26 semanas: falla hepática aguda. La ALT en miles mide daño; el INR, la encefalopatía y la hipoglucemia miden falla de función. Se traslada a terapia intensiva de un centro con trasplante, porque parte de estos pacientes solo sobrevive con un hígado nuevo.', why: ['', 'Encefalopatía con INR mayor de 1.5 es falla hepática aguda; puede progresar a edema cerebral en horas y no se maneja en casa.', 'Sin sangrado, corregir el INR no mejora la función hepática y borra el mejor marcador pronóstico para decidir el trasplante.', 'Los esteroides no tienen papel en la falla hepática aguda por hepatitis A; se usan en la hepatitis autoinmune o la alcohólica grave.', 'El diagnóstico ya está confirmado con la IgM anti-VHA; la biopsia no cambia la conducta y retrasa el traslado.'], ref: 'AASLD 2011 falla hepática aguda' },
    { topic: 'hepatitis', subj: 'gastro', id: 'hepatitis-22', dif: 2, stem: 'Hombre de 71 años con dolor sordo en la pierna derecha y la pelvis desde hace 1 año, peor de noche; nota que sus sombreros ya no le quedan. Sin ictericia ni prurito, y no toma medicamentos. FA 620 U/L (normal hasta 120), GGT 28 U/L (normal hasta 60), bilirrubina 0.7 mg/dL, ALT 24 U/L, AST 22 U/L, Ca 9.4 mg/dL, albúmina 4.0 g/dL. ¿Qué indica este patrón de laboratorio?', opts: ['Colestasis intrahepática por colangitis biliar primaria', 'Obstrucción extrahepática de la vía biliar', 'Fosfatasa alcalina de origen óseo', 'Infiltración hepática por metástasis', 'Hepatitis colestásica por fármacos'], ans: 2,
      exp: 'La FA viene de los conductos biliares y del hueso; la GGT, solo del hígado. FA alta con GGT normal indica origen óseo; con dolor óseo nocturno y crecimiento del cráneo en un adulto mayor, lo más probable es enfermedad de Paget. Si la GGT también sube, la FA es hepatobiliar y el primer estudio es el ultrasonido.', why: ['La colangitis biliar primaria es de mujeres de edad media con prurito y antimitocondriales, y eleva la GGT junto con la FA.', 'Una obstrucción biliar elevaría la GGT y la bilirrubina directa, con ictericia; aquí ambas son normales.', '', 'Las metástasis hepáticas elevan FA y GGT juntas porque ambas salen de los conductos biliares comprimidos.', 'La colestasis por fármacos, como amoxicilina con clavulanato, eleva la FA con la GGT, y este paciente no toma medicamentos.'], ref: 'ACG 2017 pruebas hepáticas' },
    { topic: 'hepatitis', subj: 'gastro', id: 'hepatitis-23', dif: 3, stem: 'Hombre de 46 años que bebió 1 L de tequila al día hasta hace 1 semana. Llega con 3 semanas de ictericia progresiva, fiebre de 37.9 °C y hepatomegalia dolorosa, sin encefalopatía ni sangrado. AST 238 U/L, ALT 96 U/L, bilirrubina 16 mg/dL, TP 23 s (testigo 12 s), función discriminante de Maddrey 67, Cr 0.9 mg/dL, leucocitos 14,800/µL. Hemocultivos, urocultivo y radiografía de tórax sin infección. ¿Cuál es el tratamiento farmacológico indicado?', opts: ['Pentoxifilina 400 mg tres veces al día por 28 días', 'Prednisolona 40 mg al día por 28 días', 'N-acetilcisteína IV como monoterapia', 'Infliximab 5 mg/kg en dosis única', 'Abstinencia y apoyo nutricional, sin fármacos'], ans: 1,
      exp: 'Bebedor con ictericia, fiebre, hepatomegalia dolorosa y AST/ALT mayor de 2 con AST menor de 400: hepatitis alcohólica. Maddrey de 32 o más (aquí 67) o MELD mayor de 20 la vuelve grave; descartada la infección, se da prednisolona 40 mg diarios por 28 días. Se usa prednisolona porque no necesita activarse en el hígado; un Lille mayor de 0.45 al día 7 indica suspenderla.', why: ['La pentoxifilina no mejoró la sobrevida en el estudio STOPAH y ya no se recomienda en la hepatitis alcohólica grave.', '', 'La N-acetilcisteína solo se ha estudiado junto con prednisolona; sola no tiene beneficio demostrado en la hepatitis alcohólica.', 'Los anti-TNF aumentaron las infecciones graves y la mortalidad en la hepatitis alcohólica, así que no se usan.', 'La abstinencia y la nutrición son indispensables, pero con Maddrey de 32 o más y sin infección se agrega esteroide.'], ref: 'AASLD 2020 (Crabb)' },
    { topic: 'hepatitis', subj: 'gastro', id: 'hepatitis-24', dif: 3, stem: 'Hombre de 54 años que usó drogas IV en su juventud. Desde hace 2 meses tiene púrpura palpable en ambas piernas, artralgias, debilidad y edema maleolar. PA 152/94 mmHg. Proteinuria 2.8 g/24 h con eritrocitos dismórficos en el sedimento. Cr 1.7 mg/dL, ALT 92 U/L, AST 74 U/L, C4 muy bajo, C3 levemente bajo y factor reumatoide positivo. ¿Cuál es el diagnóstico más probable?', opts: ['Vasculitis por IgA (púrpura de Henoch-Schönlein)', 'Poliarteritis nodosa asociada a hepatitis B', 'Nefritis lúpica clase IV', 'Crioglobulinemia mixta asociada a hepatitis C', 'Poliangeítis microscópica con ANCA'], ans: 3,
      exp: 'Púrpura palpable, artralgias y glomerulonefritis con C4 muy bajo y factor reumatoide positivo es el cuadro de la crioglobulinemia mixta; en un exusuario de drogas IV con transaminasas altas, la causa es el virus de la hepatitis C. El riñón muestra glomerulonefritis membranoproliferativa. Se confirma con anti-VHC y carga viral, y los antivirales de acción directa controlan la vasculitis.', why: ['La vasculitis por IgA cursa con complemento normal y factor reumatoide negativo, y no explica transaminasas altas tras uso de drogas IV.', 'La poliarteritis nodosa respeta los glomérulos: da hipertensión e infartos renales, no glomerulonefritis con eritrocitos dismórficos y C4 muy bajo.', 'La nefritis lúpica suele bajar C3 y C4 a la par, predomina en mujeres jóvenes y no explica el antecedente de drogas IV con transaminasas altas.', '', 'La poliangeítis microscópica es una vasculitis pauciinmune con complemento normal; no baja el C4 ni da factor reumatoide positivo.'], ref: 'Harrison 21e · AASLD-IDSA 2023' }
  ]
};
