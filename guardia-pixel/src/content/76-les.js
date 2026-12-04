// Tema 61 · LES y síndrome antifosfolípidos (Reumatología, semana 8)
const T = { topic: 'les', subj: 'reuma' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    les: {
      hook: 'Mujer joven con artritis, eritema malar, citopenias y proteinuria: ANA (la entrada) → anti-DNAdc y anti-Sm (específicos) → complemento bajo (actividad). Todos llevan hidroxicloroquina. Si hay trombosis o abortos: busca antifosfolípidos; trombosis → warfarina, embarazo → HBPM + aspirina.',
      nn: [], yt: 'systemic lupus erythematosus antiphospholipid syndrome',
      video: [
        { ch: 'La enfermedad de los mil disfraces', sc: [
          { v: { k: 'title', t: 'Lupus y antifosfolípidos', s: 'Semana 8 · Reumatología' },
            say: 'Semana ocho de Reumatología: el lupus eritematoso sistémico y el síndrome antifosfolípidos. El lupus puede tocar cualquier órgano: por eso lo llaman la gran simuladora. Afecta a nueve mujeres por cada hombre, sobre todo en edad fértil, y es más grave en hispanas y afrodescendientes.' },
          { v: { k: 'case', t: 'Dolor de articulaciones y manchas', p: { name: 'Valeria', age: 24, sex: 'M', skin: '#D9A07A', hair: '#2A1A12', gown: '#C6E84A' }, text: 'Tres meses con dolor e inflamación de manos y muñecas, fatiga, úlceras orales indoloras y eritema en mejillas que respeta los surcos nasogenianos; empeora con el sol. Edema de piernas.', vit: { PA: '148/94', Leucos: '3200', Plaq: '96 000', EGO: 'Prot 3+, eritrocitos' } },
            say: 'Valeria tiene veinticuatro años y tres meses con dolor e inflamación de manos y muñecas, cansancio, úlceras en el paladar que no le duelen y un eritema en las mejillas que respeta los surcos nasogenianos y empeora con el sol. Ahora tiene las piernas hinchadas y la presión alta. Tiene leucopenia, plaquetas bajas y proteínas y sangre en la orina.' },
          { v: { k: 'mech', t: 'Cómo el lupus ataca: anticuerpos contra el núcleo',
              nodes: [{ id: 'cel', l: 'Restos núcleo', ic: 'dna', at: [0, 0] }, { id: 'ana', l: 'Antinucleares', ic: 'antibody', st: 'up', at: [1, 0] }, { id: 'cit', l: 'Citopenias', ic: 'rbc', st: 'down', at: [2, 0] },
                { id: 'icx', l: 'Inmunocomplejo', ic: 'immune', at: [1, 1] }, { id: 'com', l: 'C3 y C4 bajan', ic: 'enzyme', st: 'down', at: [0, 1] },
                { id: 'rin', l: 'Nefritis', ic: 'kidney', st: 'bad', at: [0, 2] }, { id: 'art', l: 'Piel, artic.', ic: 'joint', st: 'bad', at: [1, 2] }],
              links: [['cel', 'ana'], ['ana', 'icx'], ['icx', 'com'], ['com', 'rin'], ['com', 'art'], ['ana', 'cit']],
              beats: ['cel', 'ana', 'icx', 'com', ['rin', 'art'], 'cit'] },
            say: 'El sol o una infección matan células, y en el lupus sus restos, llenos de material del núcleo, no se limpian bien. El sistema inmune pierde la tolerancia y fabrica anticuerpos contra el núcleo: los antinucleares. Cada anticuerpo se pega a su pedazo de núcleo y forma un inmunocomplejo. Los inmunocomplejos se atoran en los tejidos y encienden el complemento, que se gasta: bajan el C tres y el C cuatro. Donde se atoran hay inflamación: en el glomérulo, la nefritis de Valeria; en piel y articulaciones, eritema y artritis. Otros anticuerpos atacan directo a glóbulos blancos y plaquetas: de ahí su leucopenia y sus plaquetas bajas.' },
          { v: { k: 'list', t: 'Lupus inducido por fármacos', items: ['Hidralazina, procainamida, isoniazida', 'Minociclina, anti-TNF', 'Anticuerpos antihistona', 'Rara vez riñón o SNC', 'Mejora al suspender el fármaco'] },
            say: 'Ojo con el lupus inducido por fármacos: hidralazina, procainamida, isoniazida, minociclina y anti TNF. Tiene anticuerpos antihistona, casi nunca afecta riñón ni sistema nervioso, y mejora al suspender el fármaco.' }
        ] },
        { ch: 'La clínica por órganos', sc: [
          { v: { k: 'vs', a: 'Órgano', b: 'Cómo se ve', rows: [['Piel', 'Eritema malar, discoide, fotosensibilidad', 'Alopecia, úlceras orales indoloras'], ['Articulaciones', 'Artritis no erosiva', 'Jaccoud: deformidad reductible'], ['Corazón y serosas', 'Pericarditis (la más común), pleuritis', 'Libman-Sacks, aterosclerosis'], ['Sangre', 'Leucopenia, linfopenia', 'Trombocitopenia, hemólisis Coombs +'], ['Riñón', 'Proteinuria, hematuria, cilindros', 'Nefritis lúpica'], ['SNC', 'Convulsiones, psicosis', '—']] },
            say: 'Por órganos: en la piel, eritema malar, lupus discoide que deja cicatriz, fotosensibilidad, alopecia y úlceras orales indoloras. En el corazón, lo más común es la pericarditis; además, endocarditis estéril de Libman Sacks en la mitral y aterosclerosis acelerada, hoy una causa importante de muerte. En la sangre, leucopenia, linfopenia, plaquetas bajas y anemia hemolítica con Coombs positivo. Nefritis en el riñón; convulsiones y psicosis en el sistema nervioso. Y una artritis muy particular.' },
          { v: { k: 'organ', t: 'La artritis del lupus no erosiona', scale: 1,
              ids: ['articular-capsules-of-metacarpophalangeal-joints', 'articular-capsules-of-proximal-interphalangeal-joints', 'articular-capsule-of-hip-joint'],
              ls: ['MCF: artritis sin erosión', 'Dedos: Jaccoud reductible', 'Cadera: osteonecrosis'], at: [0, 1, 2, 4] },
            say: 'Mira las articulaciones de Valeria: el lupus inflama manos y muñecas, de los dos lados. En las metacarpofalángicas hay dolor e hinchazón, pero el hueso no se erosiona, al revés que en la artritis reumatoide. En los dedos puede haber desviación cubital y cuello de cisne que se corrigen con la mano: es la artropatía de Jaccoud. Se corrigen porque lo flojo son tendones y ligamentos, no el hueso. Y si una lúpica que tomó esteroides tiene dolor en la ingle, piensa en osteonecrosis de la cabeza del fémur.' },
          { v: { k: 'predict', q: 'Valeria en pleno brote, VSG de 70. ¿Cómo esperas su PCR?', opts: ['Muy alta', 'Normal o casi'], a: 1,
              then: { k: 'tip', kind: 'pearl', t: 'En lupus, la leucopenia y la PCR normal con VSG alta son típicas. Si la PCR está muy alta, piensa en infección o serositis.' } },
            say: 'Predice. Valeria está en brote y su sedimentación es de setenta. ¿Cómo esperas su proteína C reactiva?',
            exp: 'Normal o casi normal. La sedimentación sube por los muchos anticuerpos que flotan en su sangre. La proteína C reactiva la fabrica el hígado, y en el lupus el interferón frena esa fábrica. Por eso, si en una lúpica la proteína C reactiva sube mucho, piensa primero en infección, o en serositis.' }
        ] },
        { ch: 'Los anticuerpos', sc: [
          { v: { k: 'flow', t: 'Del tamizaje a la especificidad', steps: ['ANA 1:80 o más: entrada (sensible 98%)', 'Anti-DNAdc: específico, sigue actividad y nefritis', 'Anti-Sm: el más específico', 'C3 y C4 bajos: actividad', 'Antifosfolípidos: riesgo de trombosis'] },
            say: 'Los antinucleares, ANA, son la puerta de entrada: un ANA negativo casi descarta lupus, pero uno positivo no lo confirma. Los anti DNA de doble cadena son específicos, suben con la actividad y se asocian a nefritis. Los anti Smith son los más específicos, pero poco sensibles. El complemento baja con la actividad, y los antifosfolípidos marcan riesgo de trombosis.' },
          { v: { k: 'vs', a: 'Anticuerpo', b: 'Asociación', rows: [['Anti-Ro (SSA)', 'Lupus neonatal, bloqueo AV congénito', 'Lupus cutáneo subagudo, Sjögren'], ['Antihistona', 'Lupus inducido por fármacos', '—'], ['Anti-RNP (U1)', 'Enfermedad mixta del tejido conectivo', '—'], ['Anti-P ribosomal', 'Psicosis lúpica', '—']] },
            say: 'Otros que preguntan: anti Ro, lupus neonatal, lupus cutáneo subagudo y Sjögren. Antihistona, lupus por fármacos. Anti RNP, enfermedad mixta del tejido conectivo. Y anti P ribosomal, psicosis lúpica.' },
          { v: { k: 'mech', t: 'Anti-Ro: el corazón del bebé',
              nodes: [{ id: 'ro', l: 'Anti-Ro madre', ic: 'antibody', at: [0, 0] }, { id: 'pla', l: 'Cruza placenta', ic: 'vessel', at: [1, 0] }, { id: 'nod', l: 'Nodo AV fetal', ic: 'heart', at: [2, 0] },
                { id: 'fib', l: 'Fibrosis', ic: 'cell', st: 'bad', at: [2, 1] }, { id: 'blo', l: 'Bloqueo AV', ic: 'heart', st: 'bad', at: [2, 2] }],
              links: [['ro', 'pla'], ['pla', 'nod'], ['nod', 'fib'], ['fib', 'blo']],
              beats: ['ro', 'pla', 'nod', 'fib', 'blo'] },
            say: 'Por qué el anti Ro da bloqueo: la madre puede estar sana y tener anti Ro sin saberlo. Es inmunoglobulina G, la única que cruza la placenta, y llega al bebé desde el segundo trimestre. En el corazón del feto se pega al tejido de conducción, sobre todo al nodo auriculoventricular. Ahí causa inflamación y luego fibrosis, que ya no se revierte. El impulso no pasa a los ventrículos: el bebé nace con bloqueo completo y bradicardia. Por eso a la embarazada con anti Ro se le vigila el ritmo del feto.' },
          { v: { k: 'big', h: 'Criterios EULAR/ACR 2019', t: 'ANA ≥1:80 + 10 puntos', s: 'El ANA es criterio de entrada. Luego se suman dominios clínicos e inmunológicos; se cuenta solo el de mayor peso por dominio.' },
            say: 'Para clasificar se usan los criterios europeos y americanos de dos mil diecinueve. El ANA de uno en ochenta o más es la entrada, y luego se suman al menos diez puntos de dominios clínicos e inmunológicos. Una biopsia con nefritis clase tres o cuatro vale diez por sí sola.' },
          { v: { k: 'quiz', q: 'Mujer de 30 años con artralgias y ANA 1:160 moteado, sin otros datos. ¿Tiene lupus?', opts: ['Sí: el ANA lo confirma', 'No: el ANA solo no basta', 'Sí: el título es alto'], a: 1 },
            say: 'Pausa. Mujer de treinta años con dolor articular y ANA de uno en ciento sesenta, sin otros datos. ¿Tiene lupus?',
            exp: 'No necesariamente. El ANA es muy sensible pero poco específico: hasta diez a quince por ciento de personas sanas lo tienen positivo a títulos bajos. Se necesitan manifestaciones clínicas y anticuerpos específicos como anti DNA de doble cadena o anti Smith.' }
        ] },
        { ch: 'Nefritis lúpica y tratamiento', sc: [
          { v: { k: 'range', t: 'Proteinuria: cuándo biopsiar', unit: 'g/día', min: 0, max: 6,
              bands: [[0.15, 'Normal', 'ok'], [0.5, 'Vigilar', 'warn'], [3.5, 'Biopsia renal', 'bad'], [6, 'Nefrótico: biopsia', 'bad']],
              stops: [0.1, 0.3, 1.2, 4.8, 2.8] },
            say: 'Para ver el riñón, mide la proteína en orina de veinticuatro horas: lo normal es menos de ciento cincuenta miligramos. Por debajo de medio gramo, con el sedimento limpio, se vigila de cerca. Medio gramo o más, o sedimento activo con cilindros, pide biopsia renal. Arriba de tres punto cinco gramos es rango nefrótico, típico de la clase cinco. Valeria orina dos punto ocho gramos al día, con cilindros: va a biopsia.' },
          { v: { k: 'list', t: 'La biopsia da la clase (ISN/RPS)', items: ['I y II: mesangial, leve', 'III focal y IV difusa: graves', 'V membranosa: nefrótico', 'VI esclerosante: cicatriz'] },
            say: 'La biopsia clasifica la nefritis de uno a seis. Las clases uno y dos son mesangiales y leves. La tres y la cuatro, proliferativas focal y difusa, son las graves. La cinco es membranosa y da síndrome nefrótico. La seis es esclerosante: riñón ya cicatrizado, camino a la diálisis.' },
          { v: { k: 'mech', t: 'Inducción: tres frenos a la fábrica de anticuerpos',
              nodes: [{ id: 'bly', l: 'Señal BLyS', ic: 'hormone', st: 'up', at: [0, 0] }, { id: 'lb', l: 'Linfocito B', ic: 'immune', st: 'up', at: [1, 0] }, { id: 'ac', l: 'Anti-DNAdc', ic: 'antibody', st: 'up', at: [2, 0] },
                { id: 'glo', l: 'Glomérulo', ic: 'kidney', st: 'bad', at: [2, 1] }, { id: 'pro', l: 'Proteinuria', ic: 'fluid', st: 'up', at: [2, 2] }],
              links: [['bly', 'lb'], ['lb', 'ac'], ['ac', 'glo'], ['glo', 'pro']],
              beats: ['bly', 'lb', 'ac', 'glo', 'pro'],
              block: [{ at: 'glo', by: 'Pulsos de esteroide', ic: 'syringe' }, { at: 'lb', by: 'Micofenolato', ic: 'pill' }, { at: 'bly>lb', by: 'Belimumab', ic: 'syringe' }],
              at: [0, 1, 2, 3, 4, 5, 6, 7] },
            say: 'Para entender la inducción, sigue la fábrica de anticuerpos: arranca con una señal que mantiene vivos a los linfocitos B. Con esa señal, los linfocitos B que atacan lo propio sobreviven y se multiplican. Se vuelven células plasmáticas que fabrican anti DNA sin parar. Esos anticuerpos forman inmunocomplejos que inflaman el glomérulo de Valeria. El glomérulo inflamado deja escapar proteína y sangre: su proteinuria y sus cilindros. Primero, pulsos de metilprednisolona, que apagan rápido el incendio. Luego micofenolato, o ciclofosfamida, que frena la multiplicación de los linfocitos. Y belimumab, que bloquea la señal de supervivencia; la otra opción es la voclosporina. Se agrega un IECA, y se mantiene años con micofenolato o azatioprina.' },
          { v: { k: 'big', h: 'Todos los pacientes', t: 'Hidroxicloroquina', s: 'Baja brotes, trombosis y mortalidad. Máximo 5 mg/kg/día. Fondo de ojo basal y anual desde los 5 años (retinopatía).' },
            say: 'La regla más importante: todo paciente con lupus lleva hidroxicloroquina, salvo contraindicación. Reduce brotes, daño, trombosis y mortalidad. Máximo cinco miligramos por kilo al día, y se revisa la retina al inicio y cada año a partir de los cinco años.' },
          { v: { k: 'vs', a: 'Gravedad', b: 'Tratamiento', rows: [['Leve: piel, artritis', 'Hidroxicloroquina, AINE, esteroide tópico', 'Fotoprotección'], ['Moderado', '+ prednisona baja, metotrexato o azatioprina', 'Belimumab'], ['Grave: riñón, SNC, hematológico', 'Pulsos de esteroide', 'Micofenolato, ciclofosfamida, rituximab']] },
            say: 'Fuera del riñón se escala por gravedad. Leve, con piel y articulaciones: hidroxicloroquina, antiinflamatorios, esteroide tópico y fotoprotección. Moderado: prednisona baja, metotrexato o azatioprina, y belimumab. Grave: pulsos de esteroide con micofenolato, ciclofosfamida o rituximab. La meta es dejar la prednisona en cinco miligramos o menos.' },
          { v: { k: 'quiz', q: 'Valeria: proteinuria 2.8 g/día, biopsia clase IV, anti-DNAdc alto, C3 bajo. ¿Tratamiento?', opts: ['Hidroxicloroquina sola', 'Pulsos de esteroide + micofenolato', 'AINE + prednisona baja', 'Azatioprina sola'], a: 1 },
            say: 'Pausa. Valeria tiene proteinuria de dos punto ocho gramos al día y la biopsia muestra nefritis clase cuatro. ¿Cómo la tratas?',
            exp: 'Pulsos de metilprednisolona con micofenolato o ciclofosfamida para inducir, más hidroxicloroquina e IECA. Considera agregar belimumab o voclosporina. Los antiinflamatorios están contraindicados en nefritis.' },
          { v: { k: 'predict', q: 'Valeria responde a la inducción. ¿Qué le pasa a su C3?', opts: ['Sube', 'Baja más', 'No cambia'], a: 0,
              then: { k: 'mech', t: 'Remisión: el complemento se recupera',
                nodes: [{ id: 'ac', l: 'Anti-DNAdc', ic: 'antibody', st: 'down', at: [0, 0] }, { id: 'icx', l: 'Inmunocomplejo', ic: 'immune', st: 'down', at: [1, 0] },
                  { id: 'c3', l: 'C3 y C4', ic: 'enzyme', st: 'up', at: [2, 0] }, { id: 'pro', l: 'Proteinuria', ic: 'fluid', st: 'ok', at: [1, 1] }],
                links: [['ac', 'icx'], ['icx', 'c3', 'brake'], ['icx', 'pro']],
                beats: ['ac', 'icx', 'c3', 'pro'] } },
            say: 'Predice. Seis meses después, Valeria responde a la inducción. ¿Qué le pasa a su complemento C tres?',
            exp: 'Sube, porque el tratamiento apagó la fábrica de anti DNA. Con menos anti DNA se forman menos inmunocomplejos. Sin inmunocomplejos que lo gasten, el C tres y el C cuatro vuelven a lo normal. Y el glomérulo se desinflama: su proteinuria baja a cero punto cuatro gramos al día.' }
        ] },
        { ch: 'Síndrome antifosfolípidos', sc: [
          { v: { k: 'organ', t: 'Dónde coagula el antifosfolípido', scale: 2, ids: ['femoral-veins', 'pulmonary-arteries', 'carotid-arteries'],
              ls: ['Venas de la pierna: TVP', 'Arterias del pulmón: TEP', 'Arterias al cerebro: EVC'], at: [0, 1, 2, 3] },
            say: 'El síndrome antifosfolípidos, primario o secundario a lupus, hace que la sangre coagule de más. Lo más común es la trombosis venosa profunda de la pierna. Ese coágulo puede soltarse y tapar las arterias del pulmón: tromboembolia pulmonar. También tapa arterias, sobre todo del cerebro: un evento vascular cerebral en una persona joven obliga a buscarlo. En el embarazo da pérdidas fetales recurrentes, preeclampsia grave e insuficiencia placentaria, y se acompaña de livedo reticularis y plaquetas bajas.' },
          { v: { k: 'predict', q: 'El anticoagulante lúpico alarga el TTPa. ¿Qué le causa al paciente?', opts: ['Sangrados', 'Trombosis'], a: 1,
              then: { k: 'mech', t: 'La paradoja: TTPa largo, sangre que coagula',
                nodes: [{ id: 'ac', l: 'Antifosfolíp.', ic: 'antibody', st: 'up', at: [1, 0] }, { id: 'tt', l: 'TTPa largo', ic: 'gauge', st: 'up', at: [0, 1] },
                  { id: 'end', l: 'Endotelio', ic: 'vessel', st: 'bad', at: [2, 1] }, { id: 'pla', l: 'Plaquetas', ic: 'platelet', st: 'up', at: [1, 2] }, { id: 'clo', l: 'Trombo', ic: 'clot', st: 'bad', at: [2, 2] }],
                links: [['ac', 'tt'], ['ac', 'end'], ['ac', 'pla'], ['end', 'clo'], ['pla', 'clo']],
                beats: ['ac', 'tt', 'end', 'pla', 'clo'] } },
            say: 'Predice. El anticoagulante lúpico alarga el tiempo de tromboplastina parcial. ¿Qué le causa al paciente: sangrados o trombosis?',
            exp: 'Trombosis: estos anticuerpos atacan proteínas pegadas a los fosfolípidos, como la beta dos glicoproteína uno. En el tubo de ensayo acaparan los fosfolípidos del reactivo y el tiempo se alarga: es un artefacto del laboratorio. En el cuerpo, en cambio, activan el endotelio, que se vuelve pegajoso. También activan las plaquetas, que se agregan. El resultado son coágulos en venas, arterias y placenta.' },
          { v: { k: 'list', t: 'Laboratorio (2 veces, 12 semanas aparte)', items: ['Anticoagulante lúpico: alarga el TTPa', 'Anticardiolipina IgG o IgM', 'Anti-beta 2 glicoproteína I', 'Triple positivo: el mayor riesgo', 'VDRL falso positivo'] },
            say: 'Los anticuerpos deben salir positivos dos veces, con doce semanas de diferencia, porque una infección puede darlos de paso. Son tres: anticoagulante lúpico, anticardiolipinas y anti beta dos glicoproteína uno. Ser triple positivo es el mayor riesgo. Y como la prueba de sífilis usa cardiolipina, el VDRL puede salir falso positivo.' },
          { v: { k: 'vs', a: 'Situación', b: 'Tratamiento', rows: [['Trombosis (SAF trombótico)', 'Warfarina INR 2 a 3, indefinida', 'NO anticoagulantes directos si es triple positivo'], ['Embarazo con SAF', 'Heparina BPM + aspirina', 'Warfarina teratogénica'], ['Anticuerpos sin eventos', 'Aspirina en dosis baja (alto riesgo)', '—'], ['SAF catastrófico', 'Anticoagular + esteroide + recambio plasmático', 'O IgIV']] },
            say: 'Tratamiento: tras una trombosis, warfarina con INR de dos a tres, indefinida. En el embarazo, heparina de bajo peso más aspirina, porque la warfarina es teratogénica. Con anticuerpos de alto riesgo sin eventos, aspirina a dosis baja. Y el síndrome catastrófico, con trombosis en tres órganos o más en menos de una semana: anticoagulación, esteroide y recambio plasmático o inmunoglobulina.' },
          { v: { k: 'tip', kind: 'trap', t: 'SAF triple positivo con trombosis: warfarina, NO rivaroxabán ni apixabán (más eventos arteriales en TRAPS).' },
            say: 'Trampa: dar rivaroxabán o apixabán a un síndrome antifosfolípidos triple positivo con trombosis. En el estudio TRAPS fallaron y hubo más eventos arteriales. El tratamiento es warfarina.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Valeria: final del caso', items: ['ANA 1:640, anti-DNAdc y anti-Sm positivos, C3 y C4 bajos', 'Biopsia renal: clase IV', 'Pulsos de metilprednisolona + micofenolato + belimumab', 'Hidroxicloroquina, IECA, fotoprotección', 'Anticoncepción sin estrógenos; vacunas inactivadas'] },
            say: 'Valeria tiene ANA de uno en seiscientos cuarenta, anti DNA y anti Smith positivos y complemento bajo: lupus con nefritis clase cuatro. Recibe pulsos de metilprednisolona, micofenolato y belimumab, más hidroxicloroquina, IECA y fotoprotección. Como el micofenolato es teratogénico, usa anticoncepción sin estrógenos, y recibe vacunas inactivadas.' },
          { v: { k: 'mnemo', t: 'ANA entra · DNA y Sm confirman · complemento mide · HCQ para todos', d: 'Nefritis III–IV: esteroide + micofenolato o ciclofosfamida. SAF: warfarina (no ACOD si triple +); embarazo: HBPM + aspirina.' },
            say: 'Llévate esto: el ANA abre la puerta, anti DNA y anti Smith confirman, el complemento mide la actividad, e hidroxicloroquina para todos. En el antifosfolípido, warfarina, o heparina con aspirina en el embarazo.' }
        ] }
      ],
      sections: [
        { h: 'Epidemiología y patogenia', html: `
<ul>
<li>Mujeres en edad fértil (9:1); más grave en hispanas y afrodescendientes. Pérdida de tolerancia a antígenos nucleares → autoanticuerpos e <b>inmunocomplejos</b> que activan el complemento (hipersensibilidad tipo III) y algunos citotóxicos (tipo II: citopenias).</li>
<li>Desencadenantes: luz UV, infecciones (VEB), estrógenos. Déficit de C1q, C2 y C4 predispone.</li>
<li><b>Lupus inducido por fármacos</b>: hidralazina, procainamida, isoniazida, minociclina, anti-TNF; <b>antihistona</b> positivos, rara vez riñón o SNC, remite al suspender.</li>
</ul>` },
        { h: 'Clínica', html: `
<ul>
<li>Constitucionales: fiebre, fatiga, pérdida de peso.</li>
<li>Piel: <b>eritema malar</b> (respeta surcos nasogenianos), <b>discoide</b> (cicatriz), subagudo (anti-Ro), fotosensibilidad, alopecia no cicatricial, <b>úlceras orales indoloras</b>.</li>
<li>Articular: <b>artritis no erosiva</b>; artropatía de Jaccoud (deformidades reductibles). Osteonecrosis por esteroides.</li>
<li>Serositis: pleuritis, <b>pericarditis</b> (la manifestación cardiaca más común). Endocarditis de <b>Libman-Sacks</b>. Aterosclerosis acelerada.</li>
<li>Hematológico: leucopenia, <b>linfopenia</b>, trombocitopenia, anemia hemolítica <b>Coombs +</b>.</li>
<li>Renal: proteinuria, hematuria con cilindros eritrocitarios. Neuropsiquiátrico: convulsiones, psicosis (anti-P ribosomal), mielitis.</li>
<li>Laboratorio de actividad: <b>VSG alta con PCR normal</b> (si la PCR sube mucho, infección o serositis), C3/C4 bajos, anti-DNAdc alto.</li>
</ul>` },
        { h: 'Anticuerpos y criterios', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Anticuerpo</th><th>Valor</th></tr>
<tr><td><b>ANA</b></td><td>Muy sensible (~98 %): negativo casi descarta; positivo no confirma. Criterio de entrada ≥1:80.</td></tr>
<tr><td><b>Anti-DNAdc</b></td><td>Específico; sigue la actividad; nefritis.</td></tr>
<tr><td><b>Anti-Sm</b></td><td>El más específico; poco sensible.</td></tr>
<tr><td>Anti-Ro/SSA</td><td>Lupus neonatal y <b>bloqueo AV congénito</b>; cutáneo subagudo; Sjögren.</td></tr>
<tr><td>Antihistona</td><td>Lupus inducido por fármacos.</td></tr>
<tr><td>Anti-U1 RNP</td><td>Enfermedad mixta del tejido conectivo.</td></tr>
<tr><td>Antifosfolípidos</td><td>Trombosis, pérdidas fetales; VDRL falso +, TTPa largo.</td></tr>
</table></div>
<ul><li><b>EULAR/ACR 2019</b>: ANA ≥1:80 (entrada) + ≥10 puntos de dominios clínicos (fiebre, hematológico, neuropsiquiátrico, mucocutáneo, serosas, musculoesquelético, renal) e inmunológicos (antifosfolípidos, complemento, anti-DNAdc/anti-Sm). Nefritis clase III/IV en biopsia = 10 puntos.</li></ul>` },
        { h: 'Nefritis lúpica', html: `
<ul>
<li>Biopsia si proteinuria ≥0.5 g/día o sedimento activo. Clases ISN/RPS: I–II mesangial (leve), <b>III focal y IV difusa proliferativas</b> (graves), <b>V membranosa</b> (nefrótico), VI esclerosante (diálisis).</li>
<li>III/IV: inducción con <b>pulsos de metilprednisolona + micofenolato o ciclofosfamida IV</b> (Euro-Lupus); agregar <b>belimumab</b> o <b>voclosporina</b> (KDIGO 2024). Mantenimiento: micofenolato o azatioprina ≥3 años.</li>
<li>Todos: hidroxicloroquina, IECA/ARA II, control de PA y lípidos. Micofenolato y ciclofosfamida son teratogénicos.</li>
</ul>` },
        { h: 'Tratamiento general', html: `
<ul>
<li><b>Hidroxicloroquina en todos</b> (≤5 mg/kg/día): menos brotes, daño, trombosis y mortalidad; fondo de ojo basal y anual desde los 5 años.</li>
<li>Glucocorticoides a la menor dosis y tiempo posible (meta ≤5 mg/día de prednisona). Ahorradores: metotrexato (artritis, piel), azatioprina (segura en embarazo), micofenolato.</li>
<li>Biológicos: <b>belimumab</b> (anti-BLyS), <b>anifrolumab</b> (anti-interferón tipo I), rituximab en refractarios.</li>
<li>Fotoprotección, vacunas inactivadas, anticoncepción sin estrógenos si hay antifosfolípidos, control cardiovascular y óseo.</li>
<li>Embarazo: planear en remisión ≥6 meses; continuar hidroxicloroquina; aspirina desde la semana 12 (preeclampsia); anti-Ro → vigilar el PR fetal.</li>
</ul>` },
        { h: 'Síndrome antifosfolípidos', html: `
<ul>
<li>Clínica: trombosis venosa o arterial, pérdidas fetales (≥3 tempranas o 1 tardía), preeclampsia grave, insuficiencia placentaria; livedo, trombocitopenia, valvulopatía.</li>
<li>Laboratorio (2 veces, ≥12 semanas aparte): <b>anticoagulante lúpico</b> (TTPa largo que no corrige con plasma), <b>anticardiolipinas</b>, <b>anti-β2 glicoproteína I</b>. Triple positivo = mayor riesgo.</li>
<li>Trombosis: <b>warfarina INR 2–3</b> indefinida (INR 3–4 o + aspirina en arterial recurrente según el caso). <b>Evitar ACOD</b> en triple positivos o con trombosis arterial.</li>
<li>Embarazo: <b>HBPM + aspirina</b> (dosis terapéutica si hubo trombosis). Asintomático de alto riesgo: aspirina en dosis baja.</li>
<li><b>Catastrófico</b>: ≥3 órganos en &lt;1 semana con microtrombosis → anticoagulación + glucocorticoide + recambio plasmático o IgIV.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Mujer joven con eritema malar, artritis, citopenias y proteinuria → <b>ANA y anti-DNAdc</b>; biopsia renal.</li>
<li>Anticuerpo más específico → <b>anti-Sm</b>. El que sigue la actividad → <b>anti-DNAdc</b> (y complemento).</li>
<li>Lupus por hidralazina → <b>antihistona</b>; suspender.</li>
<li>Recién nacido con bloqueo AV completo → madre con <b>anti-Ro</b>.</li>
<li>Mujer con 3 abortos y TTPa largo → <b>SAF</b>: en el embarazo, HBPM + aspirina.</li>
<li>SAF triple positivo con TVP → <b>warfarina</b>, no rivaroxabán.</li>
</ul>` }
      ],
      mnemo: { t: 'ANA entra, DNA y Sm confirman, complemento mide', d: 'Hidroxicloroquina para todos. Nefritis III–IV: esteroide + micofenolato/ciclofosfamida. SAF: warfarina; embarazo: HBPM + aspirina.' },
      pearl: 'La hidroxicloroquina es el único fármaco que se da a todo paciente con lupus: reduce brotes, trombosis y mortalidad.',
      trap: 'Un ANA positivo a título bajo en una persona sin síntomas no es lupus; y en el SAF triple positivo los anticoagulantes directos fallan: usa warfarina.',
      guide: [
        'EULAR 2023 (LES): hidroxicloroquina en todos; glucocorticoide ≤5 mg/día de mantenimiento; belimumab o anifrolumab en enfermedad activa.',
        'KDIGO 2024 (nefritis lúpica): inducción con glucocorticoide + micofenolato o ciclofosfamida en dosis baja, con belimumab o un inhibidor de calcineurina (voclosporina) como terapia triple.',
        'EULAR 2019 (SAF) y estudio TRAPS: warfarina, no rivaroxabán, en el SAF triple positivo.',
        'No encontré una guía de Reuma de tu rotación en Drive; si tu profesor tiene diapositivas, compártelas y ajusto los puntos.'
      ],
      refs: [
        'Aringer M, et al. 2019 EULAR/ACR classification criteria for SLE. Arthritis Rheumatol 2019.',
        'Fanouriakis A, et al. EULAR recommendations for the management of SLE: 2023 update. Ann Rheum Dis 2024.',
        'KDIGO 2024 Clinical Practice Guideline for the Management of Lupus Nephritis. Kidney Int 2024.',
        'Tektonidou MG, et al. EULAR recommendations for the management of antiphospholipid syndrome in adults. Ann Rheum Dis 2019.',
        'Pengo V, et al. Rivaroxaban vs warfarin in high-risk patients with antiphospholipid syndrome (TRAPS). Blood 2018.'
      ]
    }
  },

  cards: [
    ['Anticuerpo de entrada del LES', 'ANA ≥1:80 (muy sensible, poco específico)'],
    ['Anticuerpo más específico del LES', 'Anti-Sm'],
    ['Anticuerpo que sigue la actividad y la nefritis', 'Anti-DNA de doble cadena (con C3/C4 bajos)'],
    ['Lupus inducido por fármacos: anticuerpo', 'Antihistona (hidralazina, procainamida, isoniazida)'],
    ['Bloqueo AV congénito', 'Madre con anti-Ro/SSA'],
    ['Fármaco para todo paciente con LES', 'Hidroxicloroquina ≤5 mg/kg/día; fondo de ojo anual tras 5 años'],
    ['Nefritis lúpica graves', 'Clases III y IV (proliferativas): esteroide + micofenolato o ciclofosfamida'],
    ['Nefritis clase V', 'Membranosa: síndrome nefrótico'],
    ['VSG alta y PCR muy alta en un lúpico', 'Piensa en infección o serositis'],
    ['Endocarditis de Libman-Sacks', 'Vegetaciones estériles (mitral) en LES/SAF'],
    ['Laboratorio del SAF', 'Anticoagulante lúpico, anticardiolipina, anti-β2GPI; 2 veces con 12 semanas'],
    ['SAF trombótico: anticoagulante', 'Warfarina INR 2–3 indefinida; no ACOD si triple +'],
    ['SAF en embarazo', 'HBPM + aspirina en dosis baja'],
    ['SAF catastrófico', '≥3 órganos en <1 semana: anticoagular + esteroide + recambio plasmático/IgIV'],
    ['Artropatía de Jaccoud', 'Deformidades reductibles, no erosivas (LES)'],
    ['Anti-P ribosomal', 'Psicosis lúpica']
  ],

  questions: [
    q({ id: 'les-01', dif: 1, stem: 'Mujer de 24 años con artritis de manos, eritema malar, úlceras orales y leucopenia. ¿Primer estudio inmunológico?', opts: ['Factor reumatoide', 'Anticuerpos antinucleares (ANA)', 'Anti-CCP', 'HLA-B27', 'Anti-Jo-1'], ans: 1,
      exp: 'El ANA es la prueba de entrada en la sospecha de LES por su altísima sensibilidad (~98 %).', why: ['Poco útil para LES.', '', 'Para AR.', 'Para espondiloartritis.', 'Para miopatía inflamatoria con síndrome antisintetasa.'], ref: 'EULAR/ACR 2019' }),
    q({ id: 'les-02', dif: 1, stem: '¿Cuál es el anticuerpo más específico de lupus eritematoso sistémico?', opts: ['ANA', 'Anti-Ro', 'Anti-Sm', 'Antihistona', 'Anticardiolipina'], ans: 2,
      exp: 'Anti-Smith: el más específico (poco sensible). El anti-DNAdc también es específico y sigue la actividad.', why: ['Sensible, no específico.', 'También en Sjögren.', '', 'Lupus por fármacos.', 'SAF.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-03', dif: 2, stem: 'Hombre de 62 años tratado con hidralazina desde hace un año con artralgias, pleuritis y ANA positivo. ¿Qué anticuerpo esperas y qué haces?', opts: ['Anti-DNAdc; ciclofosfamida', 'Antihistona; suspender la hidralazina', 'Anti-Sm; rituximab', 'Anti-Jo-1; esteroide', 'Anti-Scl-70; nada'], ans: 1,
      exp: 'Lupus inducido por fármacos: antihistona +, sin riñón ni SNC; remite al suspender.', why: ['No típico ni necesario.', '', 'Raro en inducido.', 'No.', 'Esclerosis sistémica.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-04', dif: 2, stem: 'Recién nacido con bradicardia por bloqueo AV completo. La madre es asintomática. ¿Qué anticuerpo materno buscas?', opts: ['Anti-DNAdc', 'Anti-Ro/SSA', 'Anti-Sm', 'Anticardiolipina', 'Antihistona'], ans: 1,
      exp: 'Los anti-Ro cruzan la placenta y dañan el sistema de conducción fetal: lupus neonatal.', why: ['No.', '', 'No.', 'Pérdida fetal, no bloqueo.', 'No.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-05', dif: 1, stem: '¿Qué fármaco deben recibir prácticamente todos los pacientes con LES?', opts: ['Prednisona 1 mg/kg', 'Hidroxicloroquina', 'Ciclofosfamida', 'Metotrexato', 'Rituximab'], ans: 1,
      exp: 'Hidroxicloroquina en todos (salvo contraindicación): baja brotes, trombosis y mortalidad.', why: ['Solo en brotes y a la menor dosis.', '', 'Para enfermedad grave.', 'Ahorrador de esteroide.', 'Refractarios.'], ref: 'EULAR 2023' }),
    q({ id: 'les-06', dif: 2, stem: '¿Qué vigilancia requiere la hidroxicloroquina?', opts: ['Audiometría', 'Fondo de ojo basal y anual desde los 5 años', 'Biometría semanal', 'Espirometría', 'Densitometría'], ans: 1,
      exp: 'Riesgo de retinopatía (maculopatía en ojo de buey), dependiente de dosis (≤5 mg/kg/día) y tiempo.', why: ['No.', '', 'Rara mielotoxicidad.', 'No.', 'No.'], ref: 'AAO 2016' }),
    q({ id: 'les-07', dif: 2, stem: 'Lúpica con proteinuria de 2.5 g/día, hematuria y cilindros eritrocitarios. ¿Siguiente paso?', opts: ['Aumentar la hidroxicloroquina', 'Biopsia renal', 'Diálisis', 'AINE', 'Solo IECA y observar'], ans: 1,
      exp: 'Proteinuria ≥0.5 g/día o sedimento activo: biopsia para clasificar (ISN/RPS) y decidir la inducción.', why: ['Insuficiente.', '', 'No hay indicación.', 'Contraindicados.', 'Puede ser clase IV: requiere inmunosupresión.'], ref: 'KDIGO 2024' }),
    q({ id: 'les-08', dif: 2, stem: 'Biopsia renal de lupus con nefritis proliferativa difusa (clase IV). ¿Inducción?', opts: ['Hidroxicloroquina sola', 'Metilprednisolona + micofenolato o ciclofosfamida (± belimumab o voclosporina)', 'Azatioprina sola', 'Plasmaféresis', 'Prednisona 5 mg'], ans: 1,
      exp: 'Clase III/IV: glucocorticoide + micofenolato o ciclofosfamida IV; KDIGO 2024 sugiere terapia triple con belimumab o voclosporina.', why: ['Insuficiente.', '', 'Para mantenimiento.', 'No de rutina.', 'Insuficiente.'], ref: 'KDIGO 2024' }),
    q({ id: 'les-09', dif: 2, stem: '¿Qué clase de nefritis lúpica produce típicamente síndrome nefrótico?', opts: ['I', 'II', 'IV', 'V', 'VI'], ans: 3,
      exp: 'Clase V: membranosa, proteinuria nefrótica.', why: ['Mesangial mínima.', 'Mesangial proliferativa.', 'Nefrítica predominante.', '', 'Esclerosante: ERC.'], ref: 'ISN/RPS' }),
    q({ id: 'les-10', dif: 2, stem: 'Lúpica con fiebre, VSG 80 y PCR 180 mg/L. ¿Qué piensas primero?', opts: ['Brote articular', 'Infección (o serositis)', 'Nefritis', 'Lupus discoide', 'Fibromialgia'], ans: 1,
      exp: 'En el brote de LES la PCR suele estar normal; una PCR muy alta sugiere infección o serositis.', why: ['No eleva tanto la PCR.', '', 'No eleva tanto la PCR.', 'No.', 'No.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-11', dif: 1, stem: '¿Cuál es la manifestación cardiaca más común del LES?', opts: ['Endocarditis de Libman-Sacks', 'Pericarditis', 'Miocarditis', 'Bloqueo AV', 'Estenosis aórtica'], ans: 1,
      exp: 'La pericarditis es la más frecuente.', why: ['Menos común; estéril.', '', 'Rara.', 'En el neonato con anti-Ro.', 'No.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-12', dif: 2, stem: 'Para clasificar LES según EULAR/ACR 2019, ¿qué se requiere como criterio de entrada?', opts: ['Anti-DNAdc positivo', 'ANA ≥1:80', 'Complemento bajo', 'Biopsia renal', 'Eritema malar'], ans: 1,
      exp: 'ANA ≥1:80 alguna vez es el criterio de entrada; luego ≥10 puntos.', why: ['Es un criterio con peso, no la entrada.', '', 'Suma puntos.', 'Suma 10 si es III/IV.', 'Suma puntos.'], ref: 'EULAR/ACR 2019' }),
    q({ id: 'les-13', dif: 2, stem: 'Mujer de 30 años con 3 abortos tempranos, livedo y TTPa prolongado que no corrige con plasma normal. ¿Diagnóstico probable?', opts: ['Hemofilia A', 'Síndrome antifosfolípidos', 'Déficit de vitamina K', 'CID', 'Von Willebrand'], ans: 1,
      exp: 'Anticoagulante lúpico: TTPa largo que no corrige, con trombosis y pérdidas fetales.', why: ['Corrige con plasma; hombres.', '', 'Alarga sobre todo TP.', 'Plaquetas y fibrinógeno bajos.', 'Sangrado mucoso.'], ref: 'EULAR 2019 SAF' }),
    q({ id: 'les-14', dif: 2, stem: '¿Cuántas veces y con qué separación deben ser positivos los anticuerpos antifosfolípidos?', opts: ['Una vez', 'Dos veces con ≥12 semanas de diferencia', 'Tres veces en una semana', 'Dos veces en 24 h', 'No importa'], ans: 1,
      exp: 'Persistencia: dos determinaciones separadas al menos 12 semanas.', why: ['Pueden ser transitorios (infección).', '', 'No.', 'No.', 'Sí importa.'], ref: 'Sydney 2006' }),
    q({ id: 'les-15', dif: 3, stem: 'Hombre de 40 años con TVP y SAF triple positivo. ¿Anticoagulante a largo plazo?', opts: ['Rivaroxabán', 'Apixabán', 'Warfarina INR 2–3', 'Aspirina sola', 'Enoxaparina 3 meses y suspender'], ans: 2,
      exp: 'En SAF triple positivo, los ACOD tienen más eventos (TRAPS): warfarina indefinida.', why: ['Más eventos arteriales.', 'Igual.', '', 'Insuficiente.', 'La anticoagulación es indefinida.'], ref: 'TRAPS 2018' }),
    q({ id: 'les-16', dif: 2, stem: 'Embarazada con SAF y pérdidas fetales previas. ¿Tratamiento?', opts: ['Warfarina', 'Heparina de bajo peso molecular + aspirina en dosis baja', 'Rivaroxabán', 'Nada', 'Prednisona alta'], ans: 1,
      exp: 'HBPM + aspirina mejora el pronóstico del embarazo; la warfarina es teratogénica.', why: ['Teratogénica.', '', 'Contraindicado.', 'Alto riesgo de pérdida.', 'No mejora resultados.'], ref: 'EULAR 2019 SAF' }),
    q({ id: 'les-17', dif: 3, stem: 'Paciente con SAF que en 5 días desarrolla falla renal, SDRA, infartos cerebrales y trombocitopenia. ¿Manejo?', opts: ['Aspirina', 'Anticoagulación + glucocorticoides + recambio plasmático o IgIV', 'Solo ciclofosfamida', 'Esplenectomía', 'Plaquetas'], ans: 1,
      exp: 'SAF catastrófico: triple terapia.', why: ['Insuficiente.', '', 'No es de primera línea.', 'No.', 'Empeora la trombosis.'], ref: 'EULAR 2019 SAF' }),
    q({ id: 'les-18', dif: 2, stem: 'Lúpica con anemia, reticulocitos altos, LDH alta y haptoglobina baja. ¿Qué prueba confirma el mecanismo?', opts: ['Ferritina', 'Coombs directo', 'Electroforesis de Hb', 'B12', 'Frotis para blastos'], ans: 1,
      exp: 'Anemia hemolítica autoinmune (Coombs directo +), un criterio hematológico del LES.', why: ['Ferropenia.', '', 'Hemoglobinopatías.', 'Megaloblástica.', 'Leucemia.'], ref: 'EULAR/ACR 2019' }),
    q({ id: 'les-19', dif: 2, stem: '¿Qué ahorrador de esteroide es seguro en el embarazo de una paciente con LES?', opts: ['Micofenolato', 'Metotrexato', 'Azatioprina', 'Ciclofosfamida', 'Leflunomida'], ans: 2,
      exp: 'Azatioprina, hidroxicloroquina y tacrolimus son compatibles con el embarazo.', why: ['Teratogénico.', 'Teratogénico.', '', 'Teratogénica.', 'Teratogénica.'], ref: 'EULAR 2016 embarazo' }),
    q({ id: 'les-20', dif: 3, stem: 'Lúpica con brote: anti-DNAdc subió y C3 bajó. ¿Qué indican?', opts: ['Remisión', 'Actividad de la enfermedad (sobre todo renal)', 'Infección', 'Lupus por fármacos', 'Nada'], ans: 1,
      exp: 'Anti-DNAdc alto y complemento bajo correlacionan con actividad, especialmente nefritis.', why: ['Lo contrario.', '', 'No específico de infección.', 'No.', 'Sí son útiles.'], ref: 'Fanouriakis 2024' })
  ],


  cases: [
    { id: 'g-les', topic: 'les', subj: 'reuma',
      title: 'Las piernas hinchadas', place: 'Urgencias',
      patient: { name: 'Valeria', age: 24, sex: 'M', skin: '#D9A07A', hair: '#2A1A12', gown: '#C6E84A' },
      intro: 'Tres meses con artritis de manos, eritema malar fotosensible y úlceras orales. Ahora edema de piernas y PA alta.',
      extra: { label: 'Prot', unit: 'g/día' },
      start: { FC: 96, PAS: 148, PAD: 94, SpO2: 97, FR: 18, X: 2.8 },
      nodes: [
        { tag: 'Llegada', ecg: 'normal',
          text: 'Leucocitos 3200, plaquetas 96 000. EGO con eritrocitos dismórficos y cilindros.',
          q: '¿Qué pides?',
          A: { t: 'ANA, anti-DNAdc, anti-Sm, C3, C4 y proteinuria de 24 h', ok: true, res: 'ANA 1:640, anti-DNAdc y anti-Sm +, C3 y C4 bajos. Proteinuria 2.8 g.' },
          B: { t: 'Factor reumatoide, anti-CCP, VSG y PCR', ok: false, res: 'Negativos: no explican el cuadro.' },
          why: 'Sospecha de LES con riñón: ANA de entrada y anticuerpos específicos, complemento.' },
        { tag: 'Riñón', ecg: 'normal',
          text: 'Proteinuria 2.8 g/día con sedimento activo.',
          q: '¿Siguiente paso?',
          A: { t: 'Biopsia renal para definir la clase antes de tratar', ok: true, res: 'Nefritis lúpica clase IV.' },
          B: { t: 'Iniciar micofenolato y prednisona sin esperar la biopsia', ok: false, res: 'Tratas a ciegas: sin la clase histológica no sabes si es proliferativa ni cuánta cronicidad hay.', vit: { PAS: 162 } },
          why: 'Proteinuria ≥0.5 g o sedimento activo: biopsia.' },
        { tag: 'Inducción', ecg: 'normal',
          text: 'Clase IV.',
          q: '¿Tratamiento?',
          A: { t: 'Pulsos de metilprednisolona y micofenolato, con hidroxicloroquina', ok: true, res: 'A los 6 meses: proteinuria 0.4 g, creatinina normal.', vit: { PAS: 124, PAD: 78, X: 0.4 } },
          B: { t: 'Pulsos de metilprednisolona y azatioprina, con hidroxicloroquina', ok: false, res: 'La azatioprina es de mantenimiento: la inducción es insuficiente y progresa a ERC.', vit: { X: 4.2 } },
          why: 'Nefritis III/IV: inducción con esteroide + micofenolato o ciclofosfamida.' },
        { tag: 'Un año después', ecg: 'normal', vit: { FC: 78, PAS: 118, PAD: 74, X: 0.3 },
          text: 'Quiere embarazarse. Anticardiolipinas negativas. En remisión 8 meses con micofenolato.',
          q: '¿Qué le indicas?',
          A: { t: 'Cambiar a azatioprina, seguir hidroxicloroquina y aspirina desde la semana 12', ok: true, res: 'Embarazo sin complicaciones.' },
          B: { t: 'Suspender micofenolato e hidroxicloroquina 6 semanas antes y concebir sin fármacos', ok: false, res: 'Sin hidroxicloroquina ni mantenimiento, el lupus se reactiva en el segundo trimestre.' },
          why: 'Embarazo planeado en remisión con fármacos compatibles.' }
      ] }
  ],

  algos: {
    lesalgo: {
      title: 'Sospecha de lupus: anticuerpos, riñón y trombosis', topics: ['les'], start: 'ana',
      nodes: {
        ana: { q: 'ANA:', opts: [{ t: 'Negativo', go: 'noles' }, { t: 'Positivo ≥1:80', go: 'clin' }] },
        clin: { q: '¿Hay clínica compatible y anti-DNAdc o anti-Sm positivos?', opts: [{ t: 'No: ANA aislado sin síntomas', go: 'aislado' }, { t: 'Sí', go: 'org' }] },
        org: { q: 'LES: ¿qué domina?', opts: [{ t: 'Piel y articulaciones', go: 'leve' }, { t: 'Proteinuria ≥0.5 g o sedimento activo', go: 'renal' }, { t: 'Trombosis o pérdidas fetales', go: 'saf' }] },
        saf: { q: 'Antifosfolípidos persistentes: ¿está embarazada?', opts: [{ t: 'No: tuvo trombosis', go: 'warf' }, { t: 'Sí', go: 'hbpm' }] },
        noles: { end: 'LES muy poco probable', d: 'Un ANA negativo casi descarta LES. Busca otra causa.' },
        aislado: { end: 'ANA positivo aislado', d: 'Hasta 15% de sanos lo tienen. No es lupus: vigilar.' },
        leve: { end: 'Hidroxicloroquina ± AINE, esteroide tópico, fotoprotección', d: 'Metotrexato si la artritis persiste; prednisona baja y breve.' },
        renal: { end: 'Biopsia renal', d: 'Clase III/IV: metilprednisolona + micofenolato o ciclofosfamida (± belimumab o voclosporina) + IECA.' },
        warf: { end: 'Warfarina INR 2–3 indefinida', d: 'No ACOD si es triple positivo o la trombosis fue arterial.' },
        hbpm: { end: 'HBPM + aspirina en dosis baja', d: 'Warfarina contraindicada en el embarazo.' }
      },
      cases: [
        { t: 'Valeria, 24 años, con edema y proteinuria.', data: [['ANA', '1:640'], ['Anti-DNAdc', '+'], ['Proteinuria', '2.8 g/día']], path: { ana: 1, clin: 1, org: 1 }, end: 'renal' },
        { t: 'Mujer de 35 años con artritis de manos y eritema malar; riñón normal.', data: [['ANA', '1:320'], ['Anti-Sm', '+'], ['EGO', 'Normal']], path: { ana: 1, clin: 1, org: 0 }, end: 'leve' },
        { t: 'Mujer de 40 años, chequeo, sin síntomas.', data: [['ANA', '1:80'], ['Anti-DNAdc', '−']], path: { ana: 1, clin: 0 }, end: 'aislado' },
        { t: 'Lúpica con TVP y anticoagulante lúpico, anticardiolipina y anti-β2GPI positivos dos veces.', data: [['Embarazo', 'No']], path: { ana: 1, clin: 1, org: 2, saf: 0 }, end: 'warf' },
        { t: 'Mujer con fatiga y artralgias.', data: [['ANA', 'Negativo']], path: { ana: 0 }, end: 'noles' }
      ]
    }
  }
};
