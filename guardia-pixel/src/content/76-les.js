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
            say: 'Semana ocho de Reumatología: lupus eritematoso sistémico y síndrome antifosfolípidos. El lupus puede tocar cualquier órgano: es la gran simuladora. Afecta a nueve mujeres por cada hombre, sobre todo en edad fértil, y es más grave en hispanas y afrodescendientes.' },
          { v: { k: 'case', t: 'Dolor de articulaciones y manchas', p: { name: 'Valeria', age: 24, sex: 'M', skin: '#D9A07A', hair: '#2A1A12', gown: '#C6E84A' }, text: 'Tres meses con dolor e inflamación de manos y muñecas, fatiga, úlceras orales indoloras y eritema en mejillas que respeta los surcos nasogenianos; empeora con el sol. Edema de piernas.', vit: { PA: '148/94', Leucos: '3200', Plaq: '96 000', EGO: 'Prot 3+, eritrocitos' } },
            say: 'Valeria tiene veinticuatro años y tres meses con dolor e inflamación de manos y muñecas, cansancio, úlceras en el paladar que no le duelen y un eritema en las mejillas que respeta los surcos nasogenianos y empeora con el sol. Ahora tiene las piernas hinchadas y la presión alta. Tiene leucopenia, plaquetas bajas y proteínas y sangre en la orina.' },
          { v: { k: 'mech', t: 'Cómo el lupus ataca: anticuerpos contra el núcleo',
              nodes: [{ id: 'cel', l: 'Restos núcleo', ic: 'dna', at: [0, 0] }, { id: 'ana', l: 'Anticuerpos', ic: 'antibody', st: 'up', at: [1, 0] }, { id: 'cit', l: 'Citopenias', ic: 'platelet', st: 'down', at: [2, 0] },
                { id: 'icx', l: 'Inmunocomplejo', ic: 'immune', at: [1, 1] }, { id: 'com', l: 'C3 y C4 bajan', ic: 'enzyme', st: 'down', at: [0, 1] },
                { id: 'rin', l: 'Nefritis', ic: 'kidney', st: 'bad', at: [0, 2] }, { id: 'art', l: 'Piel, artic.', ic: 'joint', st: 'bad', at: [1, 2] }],
              links: [['cel', 'ana'], ['ana', 'icx'], ['icx', 'com'], ['icx', 'rin'], ['icx', 'art'], ['ana', 'cit']],
              beats: ['cel', 'ana', 'icx', 'com', ['rin', 'art'], 'cit'] },
            say: 'El sol o una infección matan células, y en el lupus sus restos, llenos de material del núcleo, no se limpian bien. El sistema inmune pierde la tolerancia y fabrica anticuerpos contra el núcleo: los antinucleares. Cada anticuerpo se pega a su pedazo de núcleo y forma un inmunocomplejo. Los inmunocomplejos encienden el complemento, que se gasta: en la sangre bajan el C tres y el C cuatro. Donde los inmunocomplejos se atoran hay inflamación: en el glomérulo, la nefritis de Valeria; en piel y articulaciones, eritema y artritis. Otros anticuerpos atacan directo a glóbulos blancos y plaquetas: de ahí su leucopenia y sus plaquetas bajas.' },
          { v: { k: 'list', t: 'Lupus inducido por fármacos', items: ['Hidralazina, procainamida, isoniazida', 'Minociclina, anti-TNF', 'Anticuerpos antihistona', 'Rara vez riñón o SNC', 'Mejora al suspender el fármaco'] },
            say: 'Ojo con el lupus inducido por fármacos: hidralazina, procainamida, isoniazida, minociclina y anti TNF. Tiene anticuerpos antihistona, casi nunca afecta riñón ni sistema nervioso, y mejora al suspender el fármaco.' }
        ] },
        { ch: 'La clínica por órganos', sc: [
          { v: { k: 'vs', tab: 1, t: 'El lupus, órgano por órgano', rows: [['Piel', 'Eritema malar, discoide, fotosensibilidad', 'Alopecia, úlceras orales indoloras'], ['Corazón y serosas', 'Pericarditis (la más común), pleuritis', 'Libman-Sacks, aterosclerosis'], ['Sangre', 'Leucopenia, linfopenia', 'Trombocitopenia, hemólisis Coombs +'], ['Riñón', 'Proteinuria, hematuria, cilindros', 'Nefritis lúpica'], ['SNC', 'Convulsiones, psicosis', '—']] },
            say: 'Por órganos: en la piel, eritema malar, lupus discoide que deja cicatriz, fotosensibilidad, alopecia y úlceras orales indoloras. En el corazón, lo más común es la pericarditis; además, endocarditis estéril de Libman Sacks en la mitral y aterosclerosis acelerada. En la sangre, leucopenia, linfopenia, plaquetas bajas y anemia hemolítica con Coombs positivo. Nefritis en el riñón; convulsiones y psicosis en el sistema nervioso.' },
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
          { v: { k: 'vs', tab: 1, t: 'Otros anticuerpos que preguntan', rows: [['Anti-Ro (SSA)', 'Lupus neonatal, bloqueo AV congénito', 'Lupus cutáneo subagudo, Sjögren'], ['Antihistona', 'Lupus inducido por fármacos', '—'], ['Anti-RNP (U1)', 'Enfermedad mixta del tejido conectivo', '—'], ['Anti-P ribosomal', 'Psicosis lúpica', '—']] },
            say: 'Otros que preguntan: anti Ro, lupus neonatal, lupus cutáneo subagudo y Sjögren. Antihistona, lupus por fármacos. Anti RNP, enfermedad mixta del tejido conectivo. Y anti P ribosomal, psicosis lúpica.' },
          { v: { k: 'mech', t: 'Anti-Ro: el corazón del bebé',
              nodes: [{ id: 'ro', l: 'Anti-Ro madre', ic: 'antibody', at: [0, 0] }, { id: 'pla', l: 'Cruza placenta', ic: 'vessel', at: [1, 0] }, { id: 'nod', l: 'Nodo AV fetal', ic: 'heart', at: [2, 0] },
                { id: 'fib', l: 'Fibrosis', ic: 'cell', st: 'bad', at: [2, 1] }, { id: 'blo', l: 'Bloqueo AV', ic: 'heart', st: 'bad', at: [2, 2] }],
              links: [['ro', 'pla'], ['pla', 'nod'], ['nod', 'fib'], ['fib', 'blo']],
              beats: ['ro', 'pla', 'nod', 'fib', 'blo'] },
            say: 'La madre puede tener anti Ro y estar sana, sin saberlo. Es inmunoglobulina G, la única que cruza la placenta, y llega al feto en el segundo trimestre. En el corazón del feto se pega al tejido de conducción, sobre todo al nodo auriculoventricular. Ahí causa inflamación y luego fibrosis, que ya no se revierte. El impulso no pasa a los ventrículos: el bebé nace con bloqueo completo y bradicardia. Por eso a la embarazada con anti Ro se le vigila el ritmo del feto.' },
          { v: { k: 'big', h: 'Criterios EULAR/ACR 2019', t: 'ANA ≥1:80 + 10 puntos', s: 'El ANA es criterio de entrada. Luego se suman dominios clínicos e inmunológicos; se cuenta solo el de mayor peso por dominio.' },
            say: 'En los criterios europeos y americanos de dos mil diecinueve, el ANA de uno en ochenta o más es la entrada, y se suman al menos diez puntos clínicos e inmunológicos. Una biopsia con nefritis clase tres o cuatro vale diez por sí sola.' },
          { v: { k: 'quiz', q: 'Mujer de 30 años con artralgias y ANA 1:160 moteado, sin otros datos. ¿Tiene lupus?', opts: ['Sí: el ANA lo confirma', 'No: el ANA solo no basta', 'Sí: el título es alto', 'No: el moteado lo descarta'], a: 1 },
            say: 'Pausa. Mujer de treinta años con dolor articular y ANA de uno en ciento sesenta, sin otros datos. ¿Tiene lupus?',
            exp: 'No necesariamente. El ANA es muy sensible pero poco específico: hasta diez a quince por ciento de los sanos lo tienen positivo a títulos bajos. Faltan clínica y anticuerpos específicos, como anti DNA o anti Smith.' }
        ] },
        { ch: 'Nefritis lúpica y tratamiento', sc: [
          { v: { k: 'range', t: 'Proteinuria: cuándo biopsiar', unit: 'g/día', min: 0, max: 6,
              bands: [[0.15, 'Normal', 'ok'], [0.5, 'Vigilar', 'warn'], [3.5, 'Biopsia renal', 'bad'], [6, 'Nefrótico: biopsia', 'bad']],
              stops: [0.1, 0.3, 1.2, 4.8, 2.8] },
            say: 'Mide la proteína en orina de veinticuatro horas: lo normal es menos de ciento cincuenta miligramos. Por debajo de medio gramo, con el sedimento limpio, se vigila de cerca. Medio gramo o más, o sedimento activo con cilindros, pide biopsia renal. Arriba de tres punto cinco gramos es rango nefrótico, típico de la clase cinco. Valeria orina dos punto ocho gramos al día, con cilindros: va a biopsia.' },
          { v: { k: 'list', t: 'La biopsia da la clase (ISN/RPS)', items: ['I y II: mesangial, leve', 'III focal y IV difusa: graves', 'V membranosa: nefrótico', 'VI esclerosante: cicatriz'] },
            say: 'La biopsia clasifica la nefritis de uno a seis. Las clases uno y dos son mesangiales y leves. La tres y la cuatro, proliferativas focal y difusa, son las graves. La cinco es membranosa y da síndrome nefrótico. La seis es esclerosante: riñón ya cicatrizado, camino a la diálisis.' },
          { v: { k: 'quiz', q: 'Valeria: proteinuria 2.8 g/día, biopsia clase IV, anti-DNAdc alto, C3 bajo. ¿Tratamiento?', opts: ['Hidroxicloroquina sola', 'Esteroide IV + micofenolato', 'Prednisona oral + AINE', 'Metotrexato + leflunomida'], a: 1 },
            say: 'Pausa. Valeria tiene proteinuria de dos punto ocho gramos al día y la biopsia muestra nefritis clase cuatro. ¿Cómo la tratas?',
            exp: 'Pulsos de metilprednisolona con micofenolato o ciclofosfamida para inducir, más hidroxicloroquina e IECA. Los antiinflamatorios están contraindicados en la nefritis.' },
          { v: { k: 'mech', t: 'Inducción: tres frenos a la fábrica de anticuerpos',
              nodes: [{ id: 'bly', l: 'Señal BLyS', ic: 'hormone', st: 'up', at: [0, 0] }, { id: 'lb', l: 'Linfocito B', ic: 'immune', st: 'up', at: [1, 0] }, { id: 'ac', l: 'Anti-DNAdc', ic: 'antibody', st: 'up', at: [2, 0] },
                { id: 'glo', l: 'Glomérulo', ic: 'kidney', st: 'bad', at: [2, 1] }, { id: 'pro', l: 'Proteinuria', ic: 'fluid', st: 'up', at: [2, 2] }],
              links: [['bly', 'lb'], ['lb', 'ac'], ['ac', 'glo'], ['glo', 'pro']],
              beats: ['bly', 'lb', 'ac', 'glo', 'pro'],
              block: [{ at: 'glo', by: 'Pulsos de esteroide', ic: 'syringe' }, { at: 'lb', by: 'Micofenolato', ic: 'pill' }, { at: 'bly>lb', by: 'Belimumab', ic: 'syringe' }],
              at: [0, 1, 2, 3, 4, 5, 6, 7] },
            say: 'En el lupus sobra una señal que mantiene vivos a los linfocitos B. Con esa señal, los linfocitos B que atacan lo propio sobreviven y se multiplican. Se vuelven células plasmáticas que fabrican anti DNA sin parar. Esos anticuerpos forman inmunocomplejos que inflaman el glomérulo de Valeria. El glomérulo inflamado deja escapar proteína y sangre: su proteinuria y sus cilindros. Primero, pulsos de metilprednisolona, que apagan rápido el incendio. Junto con ellos, micofenolato, o ciclofosfamida, que frena la multiplicación de los linfocitos. Y belimumab, que bloquea la señal de supervivencia; la otra opción es la voclosporina. Se agrega un IECA, y se mantiene años con micofenolato o azatioprina.' },
          { v: { k: 'big', h: 'Todos los pacientes', t: 'Hidroxicloroquina', s: 'Baja brotes, trombosis y mortalidad. Máximo 5 mg/kg/día. Fondo de ojo basal y anual desde los 5 años (retinopatía).' },
            say: 'La regla de oro: todo paciente con lupus lleva hidroxicloroquina, salvo contraindicación. Reduce brotes, daño, trombosis y mortalidad. Máximo cinco miligramos por kilo al día, y se revisa la retina al inicio y cada año a partir de los cinco años.' },
          { v: { k: 'vs', tab: 1, t: 'Tratamiento según la gravedad', rows: [['Leve: piel, artritis', 'Hidroxicloroquina, AINE, esteroide tópico', 'Fotoprotección'], ['Moderado', '+ prednisona baja, metotrexato o azatioprina', 'Belimumab'], ['Grave: riñón, SNC, hematológico', 'Pulsos de esteroide', 'Micofenolato, ciclofosfamida, rituximab']] },
            say: 'Fuera del riñón se escala por gravedad. Leve, con piel y articulaciones: hidroxicloroquina, antiinflamatorios, esteroide tópico y fotoprotección. Moderado: prednisona baja, metotrexato o azatioprina, y belimumab. Grave: pulsos de esteroide con micofenolato, ciclofosfamida o rituximab. La meta es dejar la prednisona en cinco miligramos o menos.' },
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
          { v: { k: 'vs', tab: 1, t: 'Antifosfolípidos: tratamiento según el caso', rows: [['Trombosis (SAF trombótico)', 'Warfarina INR 2 a 3, indefinida', 'NO anticoagulantes directos si es triple positivo'], ['Embarazo con SAF', 'Heparina BPM + aspirina', 'Warfarina teratogénica'], ['Anticuerpos sin eventos', 'Aspirina en dosis baja (alto riesgo)', '—'], ['SAF catastrófico', 'Anticoagular + esteroide + recambio plasmático', 'O IgIV']] },
            say: 'Tratamiento: tras una trombosis, warfarina con INR de dos a tres, indefinida. En el embarazo, heparina de bajo peso más aspirina, porque la warfarina es teratogénica. Con anticuerpos de alto riesgo sin eventos, aspirina a dosis baja. Y el síndrome catastrófico, con trombosis en tres órganos o más en menos de una semana: anticoagulación, esteroide y recambio plasmático o inmunoglobulina.' },
          { v: { k: 'tip', kind: 'trap', t: 'SAF triple positivo con trombosis: warfarina, NO rivaroxabán ni apixabán (más infartos y EVC: TRAPS, ASTRO-APS).' },
            say: 'Trampa: rivaroxabán o apixabán en un antifosfolípido triple positivo con trombosis. Los dos fallaron contra la warfarina, con más infartos y eventos cerebrales: usa warfarina.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Valeria: final del caso', items: ['ANA 1:640, anti-DNAdc y anti-Sm positivos, C3 y C4 bajos', 'Biopsia renal: clase IV', 'Pulsos de metilprednisolona + micofenolato + belimumab', 'Hidroxicloroquina, IECA, fotoprotección', 'Anticoncepción sin estrógenos; vacunas inactivadas'] },
            say: 'Valeria tiene ANA de uno en seiscientos cuarenta, anti DNA y anti Smith positivos y complemento bajo: lupus con nefritis clase cuatro. Recibe la inducción triple, más hidroxicloroquina, IECA y fotoprotección. El micofenolato es teratogénico, así que necesita un anticonceptivo eficaz, y mientras su lupus esté activo, sin estrógenos. Y vacunas inactivadas.' },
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
<li>III/IV: inducción con <b>pulsos de metilprednisolona + micofenolato o ciclofosfamida IV</b> (Euro-Lupus); terapia triple: agregar <b>belimumab</b> o <b>voclosporina</b> (esta, solo con micofenolato); KDIGO 2024 la acepta como opción y el ACR 2024 la prefiere. Mantenimiento: micofenolato o azatioprina ≥3 años.</li>
<li>Todos: hidroxicloroquina, IECA/ARA II, control de PA y lípidos. Micofenolato y ciclofosfamida son teratogénicos.</li>
</ul>` },
        { h: 'Tratamiento general', html: `
<ul>
<li><b>Hidroxicloroquina en todos</b> (≤5 mg/kg/día): menos brotes, daño, trombosis y mortalidad; revisión de retina (fondo de ojo con tomografía de coherencia óptica y campimetría) basal y anual desde los 5 años.</li>
<li>Glucocorticoides a la menor dosis y tiempo posible (meta ≤5 mg/día de prednisona). Ahorradores: metotrexato (artritis, piel), azatioprina (segura en embarazo), micofenolato.</li>
<li>Biológicos: <b>belimumab</b> (anti-BLyS), <b>anifrolumab</b> (bloquea el receptor del interferón tipo I), rituximab en refractarios.</li>
<li>Fotoprotección, vacunas inactivadas, anticoncepción sin estrógenos si hay antifosfolípidos (DIU de levonorgestrel o de cobre, o píldora de progestina; no medroxiprogesterona de depósito, ACR 2020), control cardiovascular y óseo.</li>
<li>Embarazo: planear en remisión ≥6 meses; continuar hidroxicloroquina; aspirina desde la semana 12 (preeclampsia); anti-Ro → vigilar el PR fetal.</li>
</ul>` },
        { h: 'Síndrome antifosfolípidos', html: `
<ul>
<li>Clínica: trombosis venosa o arterial, pérdidas fetales (≥3 tempranas o 1 tardía), preeclampsia grave, insuficiencia placentaria; livedo, trombocitopenia, valvulopatía.</li>
<li>Laboratorio (2 veces, ≥12 semanas aparte): <b>anticoagulante lúpico</b> (TTPa largo que no corrige con plasma), <b>anticardiolipinas</b>, <b>anti-β2 glicoproteína I</b>. Triple positivo = mayor riesgo.</li>
<li>Trombosis: <b>warfarina INR 2–3</b>, indefinida si la trombosis venosa no fue provocada (INR 3–4 o + aspirina en arterial recurrente según el caso). <b>Evitar ACOD</b> en triple positivos o con trombosis arterial.</li>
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
    q({ id: 'les-01', dif: 1, stem: 'Mujer de 24 años con artritis de manos, eritema malar, úlceras orales y leucopenia. ¿Primer estudio inmunológico?', opts: ['Factor reumatoide IgM', 'Anticuerpos antinucleares (ANA)', 'Anti-péptido cíclico citrulinado (anti-CCP)', 'Antígeno HLA-B27', 'Anticuerpos anti-Jo-1 (antisintetasa)'], ans: 1,
      exp: 'El ANA es la prueba de entrada en la sospecha de LES por su altísima sensibilidad (~98 %).', why: ['El FR es poco útil en el LES: aparece en AR, Sjögren, hepatitis C y adultos sanos.', '', 'El anti-CCP es el anticuerpo más específico de artritis reumatoide, no la prueba de entrada del lupus.', 'El HLA-B27 se asocia a espondiloartritis y no se pide ante la sospecha de lupus.', 'El anti-Jo-1 orienta a miopatía inflamatoria con síndrome antisintetasa: miositis, enfermedad intersticial y manos de mecánico.'], ref: 'EULAR/ACR 2019' }),
    q({ id: 'les-02', dif: 1, stem: '¿Cuál es el anticuerpo más específico de lupus eritematoso sistémico?', opts: ['ANA', 'Anti-Ro', 'Anti-Sm', 'Antihistona', 'Anticardiolipina'], ans: 2,
      exp: 'Anti-Smith: el más específico (poco sensible). El anti-DNAdc también es específico y sigue la actividad.', why: ['El ANA es muy sensible para LES pero poco específico; es la prueba de entrada, no la confirmatoria.', 'El anti-Ro también aparece en Sjögren y en el lupus neonatal, por lo que no es específico de LES.', '', 'El antihistona es típico del lupus inducido por fármacos, como hidralazina o procainamida.', 'La anticardiolipina define el síndrome antifosfolípidos y aparece también en infecciones; no es específica de LES.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-03', dif: 2, stem: 'Hombre de 62 años tratado con hidralazina desde hace un año con artralgias, pleuritis y ANA positivo. ¿Qué anticuerpo esperas y qué haces?', opts: ['Anti-DNAdc; ciclofosfamida intravenosa', 'Antihistona; suspender la hidralazina', 'Anti-Sm; rituximab con prednisona', 'Antihistona; prednisona sin suspender la hidralazina', 'Anti-Ro; hidroxicloroquina de por vida'], ans: 1,
      exp: 'Lupus inducido por fármacos (hidralazina, procainamida, isoniazida, anti-TNF): antihistona positivo, sin afección renal ni del SNC; remite al suspender el fármaco.', why: ['El anti-DNAdc es raro en el lupus inducido por fármacos, que no suele dar nefritis que requiera ciclofosfamida.', '', 'El anti-Sm es casi exclusivo del LES idiopático y es raro en el lupus inducido por fármacos.', 'El anticuerpo es correcto, pero la medida clave es retirar la hidralazina; el esteroide se agrega solo si los síntomas persisten.', 'El anti-Ro se asocia a lupus cutáneo subagudo y Sjögren; el lupus por hidralazina remite al suspenderla.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-04', dif: 2, stem: 'Recién nacido con bradicardia por bloqueo AV completo. La madre es asintomática. ¿Qué anticuerpo materno buscas?', opts: ['Anti-DNAdc', 'Anti-Ro/SSA', 'Anti-Sm', 'Anticardiolipina', 'Antihistona'], ans: 1,
      exp: 'Los anti-Ro/SSA (y anti-La) maternos cruzan la placenta y dañan el sistema de conducción fetal: lupus neonatal con bloqueo AV completo, aunque la madre esté asintomática.', why: ['El anti-DNAdc refleja actividad y nefritis del lupus materno, pero no se asocia a bloqueo cardiaco congénito.', '', 'El anti-Sm es específico del LES materno, pero no se relaciona con el bloqueo AV congénito.', 'La anticardiolipina se asocia a pérdidas fetales, trombosis e insuficiencia placentaria, no a bloqueo AV.', 'El antihistona es propio del lupus inducido por fármacos y no causa lupus neonatal.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-05', dif: 1, stem: '¿Qué fármaco deben recibir prácticamente todos los pacientes con LES?', opts: ['Prednisona 1 mg/kg/día como mantenimiento', 'Hidroxicloroquina ≤5 mg/kg/día', 'Ciclofosfamida 500 mg IV quincenal', 'Metotrexato 15 mg por semana', 'Belimumab 10 mg/kg IV mensual'], ans: 1,
      exp: 'La hidroxicloroquina se indica a todos los pacientes con LES salvo contraindicación, a ≤5 mg/kg/día de peso real: reduce brotes, trombosis, daño acumulado y mortalidad.', why: ['Las dosis altas de prednisona se reservan para brotes graves y se reducen pronto; la meta es ≤5 mg/día.', '', 'La ciclofosfamida se reserva para enfermedad grave, como nefritis proliferativa o lupus neuropsiquiátrico.', 'El metotrexato es ahorrador de esteroide para lupus articular o cutáneo, no un fármaco para todos.', 'El belimumab se agrega en lupus activo pese al tratamiento estándar o en nefritis, no a todos.'], ref: 'EULAR 2023' }),
    q({ id: 'les-06', dif: 2, stem: '¿Qué vigilancia requiere la hidroxicloroquina?', opts: ['Audiometría basal y cada año', 'Fondo de ojo basal y anual tras 5 años', 'Biometría hemática y pruebas hepáticas semanales', 'Espirometría y DLCO basal y cada 6 meses', 'Densitometría ósea basal y cada 2 años'], ans: 1,
      exp: 'Riesgo de retinopatía (maculopatía en ojo de buey), dependiente de dosis (≤5 mg/kg/día) y tiempo: examen oftalmológico basal (con OCT y campimetría) y anual a partir de los 5 años de uso, o antes si hay factores de riesgo.', why: ['La ototoxicidad no es un efecto relevante de la hidroxicloroquina y no se vigila con audiometría.', '', 'La mielotoxicidad y la hepatotoxicidad son raras con hidroxicloroquina; esa vigilancia es propia de azatioprina o metotrexato.', 'La hidroxicloroquina no daña el pulmón, por lo que no requiere vigilancia con pruebas de función respiratoria.', 'La densitometría se vigila por el uso crónico de glucocorticoides, no por la hidroxicloroquina.'], ref: 'AAO 2016' }),
    q({ id: 'les-07', dif: 2, stem: 'Lúpica con proteinuria de 2.5 g/día, hematuria y cilindros eritrocitarios. ¿Siguiente paso?', opts: ['Aumentar la hidroxicloroquina', 'Biopsia renal', 'Micofenolato empírico sin biopsia', 'Repetir proteinuria en 6 meses', 'IECA y observar'], ans: 1,
      exp: 'Proteinuria ≥0.5 g/día o sedimento activo: biopsia para clasificar (ISN/RPS) y decidir la inducción.', why: ['Subir la hidroxicloroquina no trata la nefritis y aumenta el riesgo de retinopatía; primero hay que clasificar la lesión.', '', 'La biopsia define clase y actividad y cambia el tratamiento; no se inicia inducción a ciegas si puede biopsiarse.', 'Esperar 6 meses con sedimento activo permite daño renal irreversible; la biopsia se hace ya.', 'El IECA reduce la proteinuria, pero una clase III o IV requiere inmunosupresión guiada por biopsia.'], ref: 'KDIGO 2024' }),
    q({ id: 'les-08', dif: 2, stem: 'Biopsia renal de lupus con nefritis proliferativa difusa (clase IV). ¿Inducción?', opts: ['Hidroxicloroquina más IECA, sin inmunosupresor', 'Glucocorticoide más micofenolato o ciclofosfamida', 'Azatioprina más prednisona a dosis baja como inducción', 'Plasmaféresis más rituximab como primera línea de inducción', 'Glucocorticoide en monoterapia por 6 meses'], ans: 1,
      exp: 'Clase III/IV: inducción con glucocorticoide (pulsos de metilprednisolona y luego prednisona) más micofenolato o ciclofosfamida IV; KDIGO 2024 sugiere terapia triple agregando belimumab o voclosporina. Se suman hidroxicloroquina e IECA.', why: ['Hidroxicloroquina e IECA son coadyuvantes; una nefritis clase IV sin inmunosupresión progresa a ERC.', '', 'La azatioprina es una opción de mantenimiento, no de inducción, en la nefritis proliferativa.', 'La plasmaféresis no mejora la nefritis lúpica y el rituximab se reserva para casos refractarios.', 'El glucocorticoide solo no basta en clase IV; se combina con micofenolato o ciclofosfamida.'], ref: 'KDIGO 2024' }),
    q({ id: 'les-09', dif: 2, stem: '¿Qué clase de nefritis lúpica produce típicamente síndrome nefrótico?', opts: ['Clase I', 'Clase II', 'Clase IV', 'Clase V', 'Clase VI'], ans: 3,
      exp: 'La clase V (membranosa) se debe a depósitos subepiteliales y da típicamente síndrome nefrótico: proteinuria masiva con poco sedimento activo. Las clases III y IV son las que dan sedimento nefrítico.', why: ['La clase I es mesangial mínima: glomérulos normales al microscopio de luz y sin proteinuria importante.', 'La clase II es mesangial proliferativa y suele dar hematuria o proteinuria leve, no síndrome nefrótico.', 'La clase IV es proliferativa difusa y da un cuadro nefrítico con sedimento activo, aunque puede acompañarse de proteinuria.', '', 'La clase VI es esclerosante avanzada, con más de 90% de glomérulos esclerosados y ERC, no nefrosis.'], ref: 'ISN/RPS' }),
    q({ id: 'les-10', dif: 2, stem: 'Lúpica con fiebre, VSG 80 y PCR 180 mg/L. ¿Qué piensas primero?', opts: ['Brote articular del lupus', 'Infección bacteriana', 'Nefritis lúpica activa', 'Lupus discoide', 'Brote hematológico'], ans: 1,
      exp: 'En el brote de LES la PCR suele estar normal o poco elevada aunque la VSG suba; una PCR muy alta con fiebre sugiere infección (o, con menos frecuencia, serositis): busca el foco antes de subir la inmunosupresión.', why: ['En los brotes del LES, salvo la serositis, la PCR suele estar normal o poco elevada, no en 180 mg/L.', '', 'La nefritis activa eleva la VSG y baja el complemento, pero no suele subir tanto la PCR.', 'El lupus discoide es una afección cutánea crónica que no explica fiebre ni una PCR de 180 mg/L.', 'Las citopenias del lupus no causan fiebre con PCR muy alta; esa combinación obliga a buscar infección.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-11', dif: 1, stem: '¿Cuál es la manifestación cardiaca más común del LES?', opts: ['Endocarditis de Libman-Sacks', 'Pericarditis', 'Miocarditis', 'Bloqueo AV', 'Cardiopatía isquémica prematura'], ans: 1,
      exp: 'La pericarditis es la manifestación cardiaca más frecuente del LES (forma parte de la serositis), a menudo con derrame pequeño; responde a AINE o glucocorticoide.', why: ['La endocarditis de Libman-Sacks es estéril y suele ser asintomática; es menos frecuente que la pericarditis.', '', 'La miocarditis lúpica es rara y se sospecha con insuficiencia cardiaca o arritmias sin otra causa.', 'El bloqueo AV completo es típico del lupus neonatal por anti-Ro materno, no del adulto con LES.', 'La aterosclerosis acelerada es causa importante de muerte tardía en el LES, pero no la manifestación más común.'], ref: 'Fanouriakis 2024' }),
    q({ id: 'les-12', dif: 2, stem: 'Para clasificar LES según EULAR/ACR 2019, ¿qué se requiere como criterio de entrada?', opts: ['Anti-DNAdc positivo', 'ANA ≥1:80 alguna vez', 'Complemento C3 o C4 bajo', 'Biopsia renal con nefritis', 'Eritema malar agudo'], ans: 1,
      exp: 'En los criterios EULAR/ACR 2019 la entrada es un ANA ≥1:80 alguna vez; después se requieren ≥10 puntos con al menos un criterio clínico.', why: ['El anti-DNAdc es un criterio inmunológico que suma 6 puntos, pero no es el criterio de entrada.', '', 'El complemento bajo suma 3 o 4 puntos dentro del dominio inmunológico; no es la entrada.', 'La nefritis clase III o IV en biopsia suma 10 puntos, pero solo cuenta si antes hay ANA ≥1:80.', 'El lupus cutáneo agudo, como el eritema malar, suma 6 puntos; no es el criterio de entrada.'], ref: 'EULAR/ACR 2019' }),
    q({ id: 'les-13', dif: 2, stem: 'Mujer de 30 años con 3 abortos tempranos, livedo y TTPa prolongado que no corrige con plasma normal. ¿Diagnóstico probable?', opts: ['Hemofilia A adquirida', 'Síndrome antifosfolípidos', 'Déficit de vitamina K', 'Coagulación intravascular diseminada', 'Enfermedad de von Willebrand'], ans: 1,
      exp: 'Abortos de repetición, livedo reticularis y TTPa prolongado que no corrige con plasma normal (anticoagulante lúpico) = síndrome antifosfolípidos, que paradójicamente causa trombosis, no sangrado.', why: ['La hemofilia adquirida también tiene un inhibidor que impide corregir el TTPa, pero causa sangrado, no abortos ni livedo.', '', 'El déficit de vitamina K alarga sobre todo el TP y corrige con plasma normal.', 'La CID da consumo de plaquetas y fibrinógeno en un paciente grave, no abortos recurrentes con livedo.', 'La enfermedad de von Willebrand da sangrado mucocutáneo, y el TTPa, si se alarga, corrige con plasma.'], ref: 'EULAR 2019 SAF' }),
    q({ id: 'les-14', dif: 2, stem: '¿Cuántas veces y con qué separación deben ser positivos los anticuerpos antifosfolípidos?', opts: ['Una vez, al momento de la trombosis', 'Dos veces, separadas ≥12 semanas', 'Tres veces en la misma semana del evento', 'Dos veces, separadas 24 horas', 'Dos veces, separadas ≥6 semanas'], ans: 1,
      exp: 'Los anticuerpos antifosfolípidos deben persistir: dos determinaciones positivas separadas al menos 12 semanas (criterios de Sydney y ACR/EULAR 2023), porque infecciones y fármacos causan positividad transitoria.', why: ['Una sola determinación no basta: infecciones, fármacos y la trombosis aguda causan positividad transitoria.', '', 'Varias pruebas en una semana no demuestran persistencia, que exige al menos 12 semanas entre determinaciones.', 'Repetir a las 24 horas no distingue anticuerpos transitorios de persistentes; se requieren ≥12 semanas.', 'Seis semanas era el intervalo de los criterios de Sapporo; los criterios revisados exigen al menos 12 semanas.'], ref: 'Sydney 2006' }),
    q({ id: 'les-15', dif: 3, stem: 'Hombre de 40 años con TVP y SAF triple positivo. ¿Anticoagulante a largo plazo?', opts: ['Rivaroxabán 20 mg cada 24 h', 'Apixabán 5 mg cada 12 h', 'Warfarina con INR de 2 a 3', 'Aspirina 100 mg al día', 'Enoxaparina por 3 meses y suspender'], ans: 2,
      exp: 'En SAF triple positivo con trombosis, los ACOD tienen más eventos que la warfarina (TRAPS): se usa warfarina con INR 2–3 de forma indefinida.', why: ['En SAF triple positivo el rivaroxabán tuvo más trombosis arteriales que la warfarina en el estudio TRAPS.', 'Los ACOD, incluido el apixabán, no se recomiendan en SAF triple positivo por mayor riesgo de trombosis arterial.', '', 'La aspirina sola no previene la recurrencia de trombosis venosa en el SAF; se usa en portadores sin eventos.', 'En SAF con trombosis la anticoagulación es indefinida; suspenderla a los 3 meses aumenta mucho la recurrencia.'], ref: 'TRAPS 2018' }),
    q({ id: 'les-16', dif: 2, stem: 'Embarazada con SAF y pérdidas fetales previas. ¿Tratamiento?', opts: ['Warfarina con INR de 2 a 3 durante todo el embarazo', 'HBPM profiláctica más aspirina en dosis baja', 'Rivaroxabán 10 mg al día más aspirina', 'Aspirina en dosis baja sin agregar anticoagulante', 'Prednisona a dosis altas más aspirina'], ans: 1,
      exp: 'En SAF obstétrico con pérdidas fetales previas, la heparina de bajo peso molecular (a dosis profiláctica si no hay trombosis previa) más aspirina en dosis baja mejora el pronóstico del embarazo; la warfarina es teratogénica.', why: ['La warfarina es teratogénica entre las semanas 6 y 12 y no se usa en el embarazo; se cambia a HBPM.', '', 'Los ACOD están contraindicados en el embarazo porque cruzan la placenta y no hay datos de seguridad.', 'Con pérdidas fetales previas la aspirina sola es insuficiente; se combina con heparina profiláctica.', 'Los glucocorticoides a dosis altas no mejoran el pronóstico del embarazo en el SAF y aumentan la prematurez.'], ref: 'EULAR 2019 SAF' }),
    q({ id: 'les-17', dif: 3, stem: 'Paciente con SAF que en 5 días desarrolla falla renal, SDRA, infartos cerebrales y trombocitopenia. ¿Manejo?', opts: ['Aspirina, esteroide y antibiótico de amplio espectro', 'Heparina, esteroide y recambio plasmático o IgIV', 'Ciclofosfamida, esteroide y transfusión de plaquetas', 'Rituximab y esplenectomía urgente', 'Transfusión de plaquetas, plasma y vitamina K'], ans: 1,
      exp: 'SAF catastrófico (trombosis en ≥3 órganos en menos de una semana, con microangiopatía): triple terapia con anticoagulación con heparina, glucocorticoides y recambio plasmático o IgIV. Rituximab o eculizumab en casos refractarios.', why: ['La aspirina no detiene la trombosis multiorgánica; el SAF catastrófico requiere anticoagulación plena con heparina.', '', 'Sin anticoagulación no se frena la trombosis, y transfundir plaquetas puede agravarla.', 'La esplenectomía no tiene papel; el rituximab o el eculizumab se reservan para casos refractarios a la triple terapia.', 'Plaquetas, plasma y vitamina K corrigen una coagulopatía hemorrágica, pero aquí el problema es trombosis difusa.'], ref: 'EULAR 2019 SAF' }),
    q({ id: 'les-18', dif: 2, stem: 'Lúpica con anemia, reticulocitos altos, LDH alta y haptoglobina baja. ¿Qué prueba confirma el mecanismo?', opts: ['Ferritina', 'Coombs directo', 'Electroforesis de hemoglobina', 'Vitamina B12', 'Frotis para blastos'], ans: 1,
      exp: 'Reticulocitos altos, LDH alta y haptoglobina baja = hemólisis; en el LES el mecanismo es autoinmune y se confirma con Coombs directo positivo. La anemia hemolítica es un criterio hematológico del LES.', why: ['La ferritina evalúa ferropenia, que da reticulocitos bajos, no hemólisis con LDH alta y haptoglobina baja.', '', 'La electroforesis busca hemoglobinopatías hereditarias; aquí la hemólisis aparece en una paciente con lupus.', 'El déficit de B12 da anemia megaloblástica con reticulocitos bajos, aunque puede elevar la LDH.', 'Buscar blastos orienta a leucemia; la reticulocitosis con haptoglobina baja indica hemólisis periférica.'], ref: 'EULAR/ACR 2019' }),
    q({ id: 'les-19', dif: 2, stem: '¿Qué ahorrador de esteroide es seguro en el embarazo de una paciente con LES?', opts: ['Micofenolato', 'Metotrexato', 'Azatioprina', 'Ciclofosfamida', 'Leflunomida'], ans: 2,
      exp: 'Azatioprina, hidroxicloroquina, tacrolimus y ciclosporina son compatibles con el embarazo; micofenolato, metotrexato, leflunomida y ciclofosfamida deben suspenderse antes.', why: ['El micofenolato es teratogénico; se suspende al menos 6 semanas antes de buscar el embarazo.', 'El metotrexato es abortivo y teratogénico; se suspende 1 a 3 meses antes de la concepción.', '', 'La ciclofosfamida es teratogénica y gonadotóxica; en el embarazo solo se considera ante enfermedad que amenaza la vida.', 'La leflunomida es teratogénica y persiste meses; requiere lavado con colestiramina antes del embarazo.'], ref: 'EULAR 2016 embarazo' }),
    q({ id: 'les-20', dif: 3, stem: 'Lúpica con brote: anti-DNAdc subió y C3 bajó. ¿Qué indican?', opts: ['Crioglobulinemia mixta por hepatitis C', 'Lupus activo con riesgo de nefritis', 'Infección bacteriana con sepsis inminente', 'Lupus inducido por fármacos', 'Síndrome antifosfolípidos secundario al lupus'], ans: 1,
      exp: 'Anti-DNAdc en ascenso y C3/C4 en descenso correlacionan con actividad del LES, especialmente nefritis: obligan a revisar sedimento urinario y proteinuria.', why: ['La crioglobulinemia consume sobre todo C4 y da FR positivo, pero no eleva el anti-DNAdc.', '', 'Las infecciones elevan la PCR pero no suben el anti-DNAdc; la combinación con C3 bajo indica actividad.', 'El lupus por fármacos tiene antihistona positivo, rara vez anti-DNAdc, y complemento normal.', 'El SAF se diagnostica con anticuerpos antifosfolípidos y trombosis, no con anti-DNAdc alto y C3 bajo.'], ref: 'Fanouriakis 2024' }),
    { topic: 'les', subj: 'reuma', id: 'les-21', dif: 3, stem: 'Mujer de 31 años con LES de 2 años, que recibió prednisona 40 mg/día por 3 meses en un brote renal y hoy toma 7.5 mg/día con micofenolato e hidroxicloroquina. Desde hace 6 semanas tiene dolor en la ingle derecha al caminar. Afebril. La rotación interna de la cadera derecha es dolorosa. Anti-DNAdc y C3 estables. Radiografía de cadera normal. ¿Cuál es el siguiente paso?', opts: ['Resonancia magnética de ambas caderas', 'Repetir la radiografía de cadera en 6 meses', 'Artrocentesis de cadera guiada por ultrasonido', 'Densitometría ósea de columna y cadera', 'Aumentar la prednisona por artritis lúpica de cadera'], ans: 0,
      exp: 'Lúpica con dosis altas de esteroide y dolor inguinal con rotación interna dolorosa: osteonecrosis de la cabeza femoral hasta demostrar lo contrario. La radiografía es normal en fases tempranas; la RM es la prueba más sensible y se piden ambas caderas porque a menudo es bilateral. Detectarla antes del colapso permite descarga y descompresión.', why: ['', 'Esperar meses deja avanzar la necrosis hasta el colapso de la cabeza femoral, cuando ya no sirven los tratamientos conservadores.', 'La artrocentesis se hace si se sospecha artritis séptica; esta paciente está afebril y su dolor es mecánico.', 'La densitometría mide la osteoporosis que se vigila con esteroides, pero no detecta la osteonecrosis de la cabeza femoral.', 'La artritis lúpica suele ser simétrica de manos y muñecas; una cadera aislada con anti-DNAdc y C3 estables tras esteroide sugiere osteonecrosis.'], ref: 'Harrison 21e' },
    { topic: 'les', subj: 'reuma', id: 'les-22', dif: 3, stem: 'Mujer de 26 años con nefritis lúpica clase IV en mantenimiento con micofenolato 2 g/día, hidroxicloroquina y enalapril. Tiene anticoagulante lúpico y anticardiolipinas IgG positivos en dos ocasiones con 12 semanas de diferencia, sin trombosis previa. No desea embarazarse por ahora y pide un método anticonceptivo. PA 118/74 mmHg. ¿Cuál es el método más adecuado?', opts: ['Anticonceptivo oral combinado con etinilestradiol', 'Anillo vaginal de etinilestradiol y etonogestrel', 'Dispositivo intrauterino liberador de levonorgestrel', 'Preservativo masculino como único método', 'Método del calendario con registro de ciclos'], ans: 2,
      exp: 'Dos datos deciden: el micofenolato es teratogénico y exige un método muy eficaz, y los antifosfolípidos positivos contraindican los estrógenos por riesgo de trombosis. El DIU (de levonorgestrel o de cobre) cumple ambas condiciones. Si planea embarazo, se cambia el micofenolato por azatioprina meses antes y se busca remisión de al menos 6 meses.', why: ['Los estrógenos aumentan el riesgo de trombosis y la ACR recomienda fuertemente en contra en pacientes con antifosfolípidos positivos.', 'El anillo también libera estrógeno, con el mismo riesgo trombótico que la píldora combinada en una paciente con antifosfolípidos.', '', 'El preservativo como único método tiene una falla alta con el uso real, inaceptable mientras toma micofenolato, que es teratogénico.', 'El método del calendario falla con frecuencia y no protege del efecto teratogénico del micofenolato.'], ref: 'ACR 2020 salud reproductiva' },
    { topic: 'les', subj: 'reuma', id: 'les-23', dif: 2, stem: 'Hombre de 38 años con trombosis venosa profunda femoral izquierda sin factor desencadenante. Antes de anticoagularlo, el TTPa es de 58 s (control 30 s) y no se corrige al mezclar su plasma con plasma normal; TP y plaquetas normales. No tiene sangrados. Anticuerpos anti-β2 glicoproteína I positivos. ¿Qué mecanismo explica que tenga un TTPa prolongado y, a la vez, trombosis?', opts: ['Déficit de antitrombina que alarga el TTPa y deja libre la trombina circulante', 'Anticuerpos que roban fosfolípidos al reactivo y activan endotelio y plaquetas', 'Inhibidor adquirido del factor VIII con hipercoagulabilidad de rebote', 'Coagulación intravascular diseminada crónica que alarga el TTPa y forma microtrombos', 'Mutación del factor V Leiden que alarga el TTPa y resiste a la proteína C activada'], ans: 1,
      exp: 'TTPa largo que no corrige con plasma normal, sin sangrado y con trombosis: anticoagulante lúpico. In vitro, los anticuerpos contra proteínas unidas a fosfolípidos (como la β2 glicoproteína I) acaparan los fosfolípidos del reactivo y alargan el tiempo: es un artefacto. In vivo activan endotelio, plaquetas y complemento, y forman trombos. Se confirma repitiendo los anticuerpos a las 12 semanas.', why: ['El déficit de antitrombina causa trombosis, pero no alarga el TTPa; se identifica midiendo la actividad de la antitrombina.', '', 'El inhibidor del factor VIII alarga el TTPa sin corregir, pero causa sangrados graves, no trombosis; aquí no hay sangrado.', 'La CID consume plaquetas y alarga también el TP; este paciente tiene TP y plaquetas normales.', 'El factor V Leiden causa trombosis por resistencia a la proteína C activada, pero no alarga el TTPa ni impide que la mezcla corrija.'], ref: 'EULAR 2019 SAF · Harrison 21e' },
    { topic: 'les', subj: 'reuma', id: 'les-24', dif: 2, stem: 'Mujer de 34 años con LES de 9 años, tratada con hidroxicloroquina. Refiere que sus dedos “se tuercen” al usar las manos. Hay desviación cubital de los dedos y cuello de cisne en ambas manos que se corrigen por completo al empujarlos con suavidad; no hay sinovitis activa. La radiografía de manos no muestra erosiones ni estrechamiento del espacio articular. Anti-CCP negativo. ¿Cuál es el diagnóstico más probable?', opts: ['Artritis reumatoide erosiva asociada al lupus', 'Osteoartritis erosiva de las interfalángicas', 'Artritis psoriásica con mano en catalejo', 'Artropatía por depósito de pirofosfato', 'Artropatía deformante de Jaccoud'], ans: 4,
      exp: 'En el lupus la artritis no erosiona. La artropatía de Jaccoud da desviación cubital y cuello de cisne que se corrigen con la mano, porque lo que falla es la laxitud de tendones, ligamentos y cápsula, no el hueso; por eso la radiografía no muestra erosiones. En la AR, las mismas deformidades son fijas y erosivas.', why: ['La AR asociada al lupus produce erosiones y deformidades fijas, a menudo con anti-CCP positivo; aquí no hay erosiones y el anti-CCP es negativo.', 'La OA erosiva da erosiones centrales en “alas de gaviota” en IFP e IFD, no desviación cubital reductible con radiografía normal.', 'La mano en catalejo de la psoriásica se debe a osteólisis grave visible en la radiografía; aquí el hueso está intacto.', 'El pirofosfato produce condrocalcinosis y cambios degenerativos en muñeca y MCF, no deformidades que se corrigen al empujar.', ''], ref: 'Harrison 21e' }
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
