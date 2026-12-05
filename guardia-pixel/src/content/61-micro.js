// Tema 47 · Laboratorio de microbiología (Infectología, semana 3)
const T = { topic: 'micro', subj: 'infecto' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Infecto', vs: 'tu guía', name: 'Guía Infecto · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1z8GAmFxqoyJtS21XWHwMlvykDNaoEMW07PgJh45aMwY/edit' };

export default {
  lessons: {
    micro: {
      hook: 'El laboratorio de micro se pregunta por asociaciones: qué tinción ve qué bicho, qué medio lo cultiva y cómo se lee un antibiograma (CMI). Y las reglas de oro: cultivos antes del antibiótico y hemocultivos pareados.',
      nn: [], yt: 'gram stain culture media microbiology lab',
      video: [
        { ch: 'El viaje de una muestra', sc: [
          { v: { k: 'title', t: 'Laboratorio de microbiología', s: 'Semana 3 · Infectología' },
            say: 'Semana tres: el laboratorio de microbiología. Cuando pides un cultivo, la muestra pasa por tres estaciones: la tinción, que da una pista en minutos; el cultivo, que identifica en uno o dos días; y el antibiograma, que dice qué sirve. Vamos a recorrerlas con un caso.' },
          { v: { k: 'case', t: 'Uretritis', p: { name: 'Iván', age: 24, sex: 'H', skin: '#D9A07A', hair: '#2A1A12', gown: '#5EEAD4' }, text: 'Secreción uretral purulenta y disuria de 3 días. Relaciones sin condón hace una semana.', vit: { T: '37.2' } },
            say: 'Iván, de veinticuatro años, tiene tres días con secreción purulenta por la uretra y ardor al orinar. Hace una semana tuvo relaciones sin condón. Tomas la secreción. ¿Qué tinción pides y en qué medio se cultiva?' },
          { v: { k: 'mech', t: 'Iván: del gonococo a la secreción',
              nodes: [{ id: 'gc', l: 'Gonococo', ic: 'bacteria', at: [0, 0] }, { id: 'pil', l: 'Se pega (pili)', ic: 'receptor', at: [1, 0] },
                { id: 'neu', l: 'Neutrófilos', ic: 'immune', st: 'up', at: [2, 0] }, { id: 'pus', l: 'Pus uretral', ic: 'fluid', st: 'bad', at: [2, 1] }],
              links: [['gc', 'pil'], ['pil', 'neu'], ['neu', 'pus']],
              beats: ['gc', 'pil', 'neu', 'pus'],
              block: { at: 'gc', by: 'Ceftriaxona 500 mg IM', ic: 'syringe' } },
            say: 'Todo empieza cuando el gonococo llega a la uretra de Iván durante la relación sexual. Con unos pelitos llamados pili se pega a las células de la uretra, y la orina ya no lo arrastra. Su pared enciende la inflamación y llegan neutrófilos en masa a comérselo. Neutrófilos y bacterias forman el pus: la secreción purulenta y el ardor al orinar. La ceftriaxona mata al gonococo en el origen, y con él se apagan la inflamación y la secreción.' },
          { v: { k: 'predict', q: 'Si Iván tomó un antibiótico ayer, ¿qué pasa con su cultivo?', opts: ['Sale igual de útil', 'Puede salir negativo', 'Crece más rápido'], a: 1,
              then: { k: 'mech', t: 'Antibiótico antes de la muestra',
                nodes: [{ id: 'atb', l: 'Antibiótico', ic: 'pill', at: [0, 0] }, { id: 'bac', l: 'Bacterias', ic: 'bacteria', st: 'down', at: [1, 0] },
                  { id: 'cul', l: 'Cultivo vacío', ic: 'cell', st: 'bad', at: [2, 0] }, { id: 'abg', l: 'Sin antibiogr.', ic: 'gauge', st: 'bad', at: [2, 1] }],
                links: [['atb', 'bac', 'brake'], ['bac', 'cul'], ['cul', 'abg']],
                beats: ['atb', 'bac', 'cul', 'abg'] } },
            say: 'Predice. Si Iván se hubiera tomado un antibiótico ayer, ¿qué pasa con su cultivo?',
            exp: 'Puede salir negativo aunque la infección siga ahí. Una sola dosis de antibiótico mata o frena a buena parte de las bacterias de la muestra. En el medio ya no crece nada, o casi nada: es un falso negativo. Y sin bacteria que crezca no hay antibiograma, así que el tratamiento se elige a ciegas. Por eso la regla de oro: primero la muestra, después el antibiótico.' },
          { v: { k: 'list', t: 'Antes de tomar la muestra', items: ['Antes del antibiótico', 'Hemocultivos: 2 a 3 sets de sitios distintos', '20 a 30 mL por set, aerobio + anaerobio', 'Orina: chorro medio', 'Esputo: más de 25 PMN, menos de 10 epiteliales'] },
            say: 'Las otras reglas de la muestra. Los hemocultivos se toman en dos o tres sets de sitios distintos, con veinte a treinta mililitros cada uno, en frasco aerobio y anaerobio. La orina, del chorro medio. Y el esputo es adecuado si tiene más de veinticinco neutrófilos y menos de diez células epiteliales por campo; si no, es saliva.' }
        ] },
        { ch: 'Tinciones', sc: [
          { v: { k: 'mech', t: 'Gram: por qué morado o rosa',
              nodes: [{ id: 'cv', l: 'Violeta tiñe', ic: 'cell', at: [0, 0] }, { id: 'lug', l: 'Lugol fija', ic: 'crystal', at: [1, 0] },
                { id: 'alc', l: 'Alcohol lava', ic: 'fluid', at: [2, 0] }, { id: 'pos', l: 'G+ morado', ic: 'bacteria', st: 'ok', at: [2, 1] },
                { id: 'neg', l: 'G− se lava', ic: 'bacteria', st: 'down', at: [1, 1] }, { id: 'saf', l: 'Safranina rosa', ic: 'fluid', at: [1, 2] }],
              links: [['cv', 'lug'], ['lug', 'alc'], ['alc', 'pos'], ['alc', 'neg'], ['neg', 'saf']],
              beats: ['cv', 'lug', 'alc', 'pos', 'neg', 'saf'] },
            say: 'Primero, el cristal violeta tiñe de morado a todas las bacterias. Luego el lugol se une al violeta y forma un grumo grande que se queda atorado en la pared. Después se lava con alcohol acetona, y aquí decide el grosor de la pared. La grampositiva tiene un peptidoglucano grueso; el alcohol lo seca, sus poros se cierran y el violeta queda atrapado: se ve morada. La gramnegativa tiene una pared delgada y una membrana externa de lípidos que el alcohol disuelve, así que el violeta se escapa. Al final, la safranina pinta de rosa a las que quedaron sin color: las gramnegativas.' },
          { v: { k: 'vs', a: 'Grampositivo', b: 'Gramnegativo', rows: [['Color', 'Morado', 'Rosa'], ['Pared', 'Peptidoglucano grueso', 'Delgado + membrana externa'], ['Molécula clave', 'Ácido teicoico', 'Lipopolisacárido (endotoxina)'], ['Ejemplos', 'Estafilococo, estreptococo', 'E. coli, Neisseria, Pseudomonas']] },
            say: 'Además del color, cada pared tiene su molécula clave. La grampositiva lleva ácido teicoico: estafilococo y estreptococo. La gramnegativa lleva lipopolisacárido, la endotoxina que dispara la fiebre y el choque: Escherichia coli, Neisseria y pseudomonas.' },
          { v: { k: 'predict', q: 'Mycoplasma en el Gram: ¿de qué color se ve?', opts: ['Morado', 'Rosa', 'No se ve'], a: 2,
              then: { k: 'mech', t: 'Mycoplasma: una bacteria sin pared',
                nodes: [{ id: 'myc', l: 'Mycoplasma', ic: 'bacteria', at: [0, 1] }, { id: 'sinp', l: 'Sin pared', ic: 'cell', st: 'down', at: [1, 1] },
                  { id: 'gram', l: 'Gram: no se ve', ic: 'crystal', st: 'bad', at: [2, 0] }, { id: 'pen', l: 'Penicilina: no', ic: 'pill', st: 'bad', at: [2, 2] }],
                links: [['myc', 'sinp'], ['sinp', 'gram'], ['sinp', 'pen']],
                beats: ['myc', 'sinp', 'gram', 'pen'],
                block: { at: 'myc', by: 'Macrólido o doxiciclina', ic: 'pill' } } },
            say: 'Predice. Mycoplasma, una causa de neumonía atípica, en la tinción de Gram. ¿De qué color se ve?',
            exp: 'No se ve en el Gram. Mycoplasma no tiene pared celular: le falta el peptidoglucano. Sin pared, no hay dónde atrapar el violeta ni la safranina, así que no se tiñe. Por la misma razón, la penicilina y las cefalosporinas no le hacen nada: no hay pared que atacar. Se trata con un macrólido o doxiciclina, que actúan en el ribosoma.' },
          { v: { k: 'list', t: 'No se ven bien con Gram', items: ['Micobacterias: Ziehl-Neelsen', 'Mycoplasma: no tiene pared', 'Treponema y Leptospira: campo oscuro', 'Intracelulares: Chlamydia, Rickettsia', 'Legionella: plata'] },
            say: 'Mycoplasma no es la única que el Gram no ve. Las micobacterias tienen ácidos micólicos y se tiñen con Ziehl Neelsen. Treponema y Leptospira son tan delgadas que se ven en campo oscuro. Chlamydia y Rickettsia viven dentro de las células. Y Legionella se ve mejor con plata.' },
          { v: { k: 'vs', tab: 1, t: 'Las otras tinciones: qué busca cada una', rows: [['Ziehl-Neelsen', 'Micobacterias, Nocardia débil', 'Cryptosporidium'], ['Tinta china', 'Cryptococcus', 'Cápsula'], ['Plata', 'Pneumocystis, hongos', 'Legionella, H. pylori'], ['Giemsa', 'Plasmodium, Babesia', 'Trypanosoma'], ['KOH', 'Hongos de piel y uñas', 'Hifas']] },
            say: 'Las otras tinciones: Ziehl Neelsen para ácido alcohol resistentes. Tinta china para la cápsula de Cryptococcus en líquido cefalorraquídeo. Plata para Pneumocystis, hongos, Legionella y Helicobacter. Giemsa para parásitos de la sangre como el plasmodio. Y hidróxido de potasio para hifas en piel y uñas.' },
          { v: { k: 'quiz', q: 'Iván: diplococos gramnegativos dentro de neutrófilos. ¿Qué es?', opts: ['Chlamydia trachomatis', 'Neisseria gonorrhoeae', 'Treponema pallidum'], a: 1 },
            say: 'Pausa. En el Gram de Iván se ven diplococos gramnegativos dentro de los neutrófilos. ¿Qué es?',
            exp: 'Neisseria gonorrhoeae. Diplococos gramnegativos intracelulares en una uretritis purulenta son gonococo. Chlamydia no se ve con Gram porque es intracelular obligada, y suele coexistir, por eso se tratan ambas.' }
        ] },
        { ch: 'Medios de cultivo', sc: [
          { v: { k: 'list', t: 'Agar sangre: hemólisis', items: ['Alfa (verde): neumococo, viridans', 'Beta (total): S. pyogenes, agalactiae, aureus', 'Gamma (ninguna): enterococo'] },
            say: 'En agar sangre se ve la hemólisis. Alfa es parcial y deja un halo verde: neumococo y estreptococos viridans. Beta es total y deja un halo transparente: Streptococcus pyogenes, agalactiae y estafilococo dorado. Gamma es ninguna: enterococo.' },
          { v: { k: 'vs', tab: 1, t: 'Los medios de cultivo que preguntan', rows: [['Chocolate', 'H. influenzae, Neisseria', 'Factores V y X'], ['Thayer-Martin', 'Gonococo', 'Selectivo'], ['MacConkey', 'Gramnegativos', 'Lactosa positivo: rosa'], ['BCYE', 'Legionella', 'Carbón y cisteína'], ['Löwenstein-Jensen', 'M. tuberculosis', '2 a 6 semanas'], ['Sabouraud', 'Hongos', '—']] },
            say: 'Los medios que preguntan: agar chocolate para Haemophilus, que necesita los factores cinco y diez, y para Neisseria. Thayer Martin es un chocolate con antibióticos que matan a la flora y dejan crecer al gonococo: es selectivo. MacConkey, para gramnegativos. BCYE con carbón y cisteína para Legionella. Löwenstein Jensen para tuberculosis. Y Sabouraud para hongos.' },
          { v: { k: 'mech', t: 'MacConkey: por qué E. coli sale rosa',
              nodes: [{ id: 'sal', l: 'Sales biliares', ic: 'liver', at: [0, 0] }, { id: 'gpos', l: 'Grampositivos', ic: 'bacteria', st: 'down', at: [1, 0] },
                { id: 'ec', l: 'E. coli', ic: 'bacteria', at: [0, 1] }, { id: 'lac', l: 'Come lactosa', ic: 'glucose', at: [1, 1] },
                { id: 'aci', l: 'Ácido', ic: 'acid', st: 'up', at: [2, 1] }, { id: 'ros', l: 'Colonia rosa', ic: 'cell', at: [2, 2] }],
              links: [['sal', 'gpos', 'brake'], ['ec', 'lac'], ['lac', 'aci'], ['aci', 'ros']],
              beats: ['sal', 'gpos', 'ec', 'lac', 'aci', 'ros'] },
            say: 'MacConkey lleva sales biliares y cristal violeta. Esas sustancias frenan a los grampositivos, así que solo crecen gramnegativos: por eso es selectivo. Ahora siembras una orina con Escherichia coli. Esta bacteria fermenta la lactosa del medio, igual que Klebsiella. Al fermentarla produce ácido, que acidifica el medio alrededor de la colonia. Un indicador vira con ese ácido y la colonia se ve rosa; las que no fermentan, como pseudomonas, quedan pálidas.' },
          { v: { k: 'list', t: 'Pistas de color y olor', items: ['Pseudomonas: azul-verde, olor a uvas', 'S. aureus: colonias doradas', 'Serratia: rojo', 'E. coli en EMB: verde metálico', 'Actinomyces: gránulos de azufre'] },
            say: 'Y pistas de color: pseudomonas da pigmento azul verde y huele a uvas; el estafilococo dorado hace colonias doradas; Serratia, rojas; E. coli brilla verde metálico en EMB; y Actinomyces forma gránulos amarillos como de azufre.' }
        ] },
        { ch: 'Antibiograma', sc: [
          { v: { k: 'mech', t: 'Cómo se mide la CMI',
              nodes: [{ id: 'dil', l: 'Diluciones', ic: 'fluid', at: [0, 0] }, { id: 'tur', l: 'Turbio: crece', ic: 'bacteria', st: 'up', at: [1, 0] },
                { id: 'cla', l: 'Tubo claro', ic: 'cell', st: 'ok', at: [0, 1] }, { id: 'cmi', l: 'CMI: 1.º claro', ic: 'gauge', at: [1, 1] },
                { id: 'cor', l: 'Punto de corte', ic: 'pill', at: [2, 0] }, { id: 'sir', l: 'S, I o R', ic: 'crystal', at: [2, 1] }],
              links: [['dil', 'tur'], ['dil', 'cla'], ['cla', 'cmi'], ['cmi', 'sir'], ['cor', 'sir']],
              beats: ['dil', 'tur', 'cla', 'cmi', 'cor', 'sir'] },
            say: 'El antibiograma pone la bacteria en tubos con cantidades crecientes del antibiótico, cada uno con el doble del anterior. Donde hay poco antibiótico, la bacteria crece y el tubo se ve turbio. A partir de cierta cantidad ya no crece, y el tubo queda claro. La concentración del primer tubo claro es la concentración mínima inhibitoria: la menor que frena el crecimiento. Ese número se compara con el punto de corte del antibiótico, que depende de cuánto fármaco llega al sitio sin dañar al paciente. Con esa comparación se reporta sensible, intermedio o resistente.' },
          { v: { k: 'range', t: 'Ceftriaxona: el gonococo de Iván', unit: 'mg/L', min: 0, max: 1,
              bands: [[0.25, 'Sensible', 'ok'], [1, 'No sensible', 'bad']],
              stops: [0.03, 0.5, 0.06] },
            say: 'Para la ceftriaxona contra el gonococo, el punto de corte estadounidense es cero punto veinticinco miligramos por litro: a esa cifra o por debajo es sensible. Una cepa que necesita cero punto cinco ya rebasa el corte: no es sensible, y la dosis habitual no garantiza la cura. El gonococo de Iván se frena con cero punto cero seis, muy por debajo del corte: la ceftriaxona le sirve.' },
          { v: { k: 'predict', q: 'Antibiograma: fármaco A con CMI 0.5 y fármaco B con CMI 2. ¿Cuál es mejor?', opts: ['El A: CMI menor', 'El B: CMI mayor', 'No se sabe así'], a: 2,
              then: { k: 'tip', kind: 'trap', t: 'No compares la CMI de un antibiótico con la de otro: cada uno tiene su punto de corte. Elige por S/I/R, sitio y toxicidad.' } },
            say: 'Predice. Imagina que el antibiograma de Iván trae dos fármacos: uno con concentración mínima inhibitoria de cero punto cinco y otro de dos. ¿Cuál es mejor?',
            exp: 'No se sabe así. Cada antibiótico tiene su propio punto de corte, según cuánto alcanza en la sangre y en el tejido. Un dos puede ser sensible para un fármaco que llega a niveles altos, y un cero punto cinco resistente para otro que llega poco. Lee la letra, no el número, y entre los sensibles elige por sitio, toxicidad y espectro.' },
          { v: { k: 'list', t: '¿Contaminante o real?', items: ['1 de 2 sets con estafilococo coagulasa negativo: contaminante', 'S. aureus: nunca contaminante', 'Candida: nunca contaminante', 'Gramnegativos: nunca contaminantes'] },
            say: 'Un hemocultivo positivo en un solo set con estafilococo coagulasa negativo suele ser contaminante de la piel. Pero estafilococo dorado, Candida o un gramnegativo en sangre nunca se consideran contaminantes: siempre se tratan.' },
          { v: { k: 'quiz', q: 'Hemocultivo: 1 de 2 sets con S. aureus. ¿Qué haces?', opts: ['Contaminante: no tratar', 'Bacteriemia real: tratar', 'Dudoso: esperar 3.er set'], a: 1 },
            say: 'Pausa. Uno de dos sets de hemocultivo creció estafilococo dorado. ¿Contaminante?',
            exp: 'No. El estafilococo dorado en sangre siempre es real: se trata como bacteriemia, se repiten hemocultivos para ver que se negativicen y se pide ecocardiograma para descartar endocarditis.' }
        ] },
        { ch: 'Cierre', sc: [
          { v: { k: 'list', t: 'Iván: final del caso', items: ['Gram: diplococos gramnegativos intracelulares', 'Cultivo en Thayer-Martin o NAAT', 'Ceftriaxona 500 mg IM dosis única', '+ doxiciclina por Chlamydia', 'Tratar a la pareja; VIH y sífilis'] },
            say: 'Iván tiene gonorrea. Se confirma con cultivo en Thayer Martin o con prueba de amplificación de ácidos nucleicos. Recibe ceftriaxona quinientos miligramos intramuscular en dosis única, más doxiciclina siete días para cubrir Chlamydia. Se trata a su pareja y se le ofrecen pruebas de VIH y sífilis.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Tinta china en LCR = Cryptococcus en VIH con CD4 <100. Hoy se prefiere el antígeno criptocócico, más sensible.' },
            say: 'Perla: levaduras encapsuladas con tinta china en el líquido cefalorraquídeo de un paciente con VIH avanzado es Cryptococcus. Hoy se prefiere medir el antígeno criptocócico, que es más sensible.' },
          { v: { k: 'mnemo', t: 'Chocolate para Haemophilus, carbón para Legionella', d: 'Thayer-Martin: gonococo. MacConkey rosa: fermenta lactosa. Löwenstein: TB. Tinta china: Cryptococcus.' },
            say: 'Llévate los pares: chocolate para Haemophilus, carbón para Legionella, Thayer Martin para gonococo, Löwenstein para tuberculosis y tinta china para Cryptococcus. Ahora prueba el algoritmo del Gram en el taller.' }
        ] }
      ],
      sections: [
        { h: 'Tinciones', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Tinción</th><th>Qué ve</th></tr>
<tr><td><b>Gram</b> (cristal violeta, lugol, alcohol-acetona, safranina)</td><td>Grampositivos morados (peptidoglucano grueso, ácido teicoico); gramnegativos rosas (LPS, membrana externa). No tiñen bien: micobacterias, <i>Mycoplasma</i> (sin pared), <i>Treponema</i>, <i>Legionella</i>, <i>Rickettsia</i>, <i>Chlamydia</i> (intracelulares)</td></tr>
<tr><td><b>Ziehl-Neelsen</b> / Kinyoun / auramina-rodamina</td><td>Ácido-alcohol resistentes: <i>Mycobacterium</i>, <i>Nocardia</i> (débil), <i>Cryptosporidium</i></td></tr>
<tr><td><b>Tinta china</b></td><td><i>Cryptococcus</i> (cápsula); hoy se prefiere antígeno criptocócico</td></tr>
<tr><td><b>Plata</b> (Grocott/metenamina)</td><td>Hongos, <i>Pneumocystis</i>, <i>Legionella</i>, <i>H. pylori</i>, <i>Bartonella</i></td></tr>
<tr><td><b>Giemsa/Wright</b></td><td><i>Plasmodium</i>, <i>Babesia</i>, <i>Trypanosoma</i>, <i>Borrelia</i>, <i>Chlamydia</i>, <i>Rickettsia</i></td></tr>
<tr><td><b>KOH</b></td><td>Hongos en piel, uñas y secreción vaginal</td></tr>
<tr><td><b>PAS</b></td><td><i>Tropheryma whipplei</i> (Whipple), hongos</td></tr>
<tr><td><b>Campo oscuro</b></td><td><i>Treponema pallidum</i>, <i>Leptospira</i></td></tr>
</table></div>` },
        { h: 'Medios de cultivo', html: `
<ul>
<li><b>Agar sangre</b>: hemólisis α (verde, parcial: <i>S. pneumoniae</i>, viridans), β (total: <i>S. pyogenes</i>, <i>S. agalactiae</i>, <i>S. aureus</i>), γ (ninguna: enterococo).</li>
<li><b>Chocolate</b> (factores V y X): <i>H. influenzae</i>, <i>Neisseria</i>. <b>Thayer-Martin</b> (selectivo: vancomicina, colistina, nistatina): <i>Neisseria</i> (gonococo).</li>
<li><b>MacConkey</b>: gramnegativos; fermentadores de lactosa rosas (<i>E. coli</i>, <i>Klebsiella</i>, <i>Enterobacter</i>). <b>EMB</b>: <i>E. coli</i> verde metálico. <b>Hektoen/XLD</b>: <i>Salmonella</i> y <i>Shigella</i>. <b>TCBS</b>: <i>Vibrio</i>.</li>
<li><b>Sal-manitol</b>: <i>S. aureus</i> (amarillo). <b>Löwenstein-Jensen/Middlebrook</b>: <i>M. tuberculosis</i>. <b>BCYE</b> (carbón, cisteína, hierro): <i>Legionella</i>, <i>Francisella</i>, <i>Brucella</i>. <b>Bordet-Gengou/Regan-Lowe</b>: <i>B. pertussis</i>. <b>Löffler/telurito</b>: <i>C. diphtheriae</i>. <b>Sabouraud</b>: hongos. <b>Eaton</b>: <i>Mycoplasma</i>. <b>Mueller-Hinton</b>: antibiogramas.</li>
<li>Pigmentos: <i>Pseudomonas</i> azul-verde (piocianina, olor a uvas), <i>S. aureus</i> dorado, <i>Serratia</i> rojo, <i>Actinomyces</i> gránulos de azufre.</li>
</ul>` },
        { h: 'Antibiograma y toma de muestras', html: `
<ul>
<li><b>CMI</b> (concentración mínima inhibitoria): la menor concentración que inhibe el crecimiento visible; se compara con <b>puntos de corte</b> (CLSI/EUCAST) → sensible, intermedio (sensible a dosis aumentada), resistente. No se comparan CMI de distintos antibióticos entre sí. <b>CMB</b>: concentración bactericida.</li>
<li>Métodos: dilución (en caldo/agar), difusión en disco (Kirby-Bauer, halo), E-test, automatizados (VITEK); identificación rápida por <b>MALDI-TOF</b> y PCR multiplex.</li>
<li><b>Hemocultivos</b>: 2–3 sets (aerobio + anaerobio) de sitios distintos, <b>antes del antibiótico</b>, 20–30 mL por set. Un solo set con estafilococo coagulasa negativo suele ser contaminante; <i>S. aureus</i>, <i>Candida</i> o gramnegativos nunca se consideran contaminantes.</li>
<li><b>Urocultivo</b> del chorro medio; &gt;10⁵ UFC/mL en mujer sintomática (menos en sondas o con piuria). <b>Esputo</b> adecuado: &gt;25 PMN y &lt;10 células epiteliales por campo.</li>
<li>Serología: IgM aguda, IgG pasada; seroconversión ×4 en sueros pareados. PCR: rápida, no distingue organismo vivo de muerto.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Diplococos gramnegativos en uretritis → <i>N. gonorrhoeae</i>; cultivo en <b>Thayer-Martin</b>.</li>
<li>Cocobacilo gramnegativo que crece en <b>chocolate</b> → <i>H. influenzae</i>.</li>
<li>LCR con levaduras encapsuladas en <b>tinta china</b> → <i>Cryptococcus</i>.</li>
<li>Neumonía grave con antígeno urinario + y cultivo en <b>BCYE</b> → <i>Legionella</i>.</li>
<li>Colonias verde metálico en EMB → <i>E. coli</i>.</li>
<li>Un hemocultivo con <i>S. epidermidis</i> de 2 sets → probable <b>contaminante</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Gram morado = grueso; rosa = LPS', d: 'Grampositivos: peptidoglucano grueso. Gramnegativos: membrana externa con LPS (endotoxina). Ziehl-Neelsen: micobacterias. Tinta china: Cryptococcus. Plata: Pneumocystis.' },
      pearl: 'Toma los hemocultivos (2 sets de sitios distintos) antes de la primera dosis de antibiótico: una sola dosis puede negativizarlos.',
      trap: 'S. aureus en un solo hemocultivo nunca es contaminante: requiere tratamiento, eco y búsqueda de foco.',
      guide: [
        'EUCAST (2019): la categoría “I” ahora significa “sensible a exposición aumentada” (dosis altas), no “dudoso”; CLSI conserva “intermedio” y “sensible dependiente de dosis”.',
        'Tu guía incluye medios clásicos; en la práctica la identificación se hace cada vez más por MALDI-TOF y PCR.'
      ],
      refs: [
        'Murray PR, Rosenthal KS, Pfaller MA. Medical Microbiology, 9th ed.',
        'Miller JM, et al. Guide to utilization of the microbiology laboratory for diagnosis of infectious diseases: IDSA/ASM 2024. Clin Infect Dis 2024.',
        'CLSI M100: Performance Standards for Antimicrobial Susceptibility Testing, 2024.'
      ]
    }
  },

  guias: {
    micro: { src: SRC,
      puntos: [
        'Gram: cristal violeta → lugol → alcohol → safranina; positivos con peptidoglucano grueso, negativos con LPS y 2 membranas.',
        'Ziehl-Neelsen (TB), Giemsa (Chlamydia, Rickettsia, Plasmodium, Borrelia), plata (hongos, Pneumocystis, Legionella, H. pylori), tinta china (Cryptococcus), campo oscuro (sífilis).',
        'Medios: sangre (hemólisis α/β/γ), chocolate (H. flu, Neisseria), Thayer-Martin, Bordet-Gengou, Löffler, Löwenstein-Jensen, MacConkey, EMB, TCBS, XLD, Sabouraud, Mueller-Hinton.',
        'Pigmentos: Actinomyces (azufre), S. aureus (oro), Pseudomonas (azul-verde), Serratia (rojo).',
        'CMI: concentración más baja que inhibe; inóculo 5 × 10⁵ UFC/mL; a mayor inóculo, mayor CMI. CMB: bactericida.'
      ],
      ojo: ['Para Cryptococcus hoy se prefiere el <b>antígeno criptocócico</b> en LCR o sangre sobre la tinta china (más sensible).'],
      cards: [['Gránulos de azufre', 'Actinomyces']] }
  },

  cards: [
    ['Grampositivo', 'Morado; peptidoglucano grueso'],
    ['Gramnegativo', 'Rosa; membrana externa con LPS'],
    ['Ziehl-Neelsen', 'Micobacterias, Nocardia (débil)'],
    ['Tinta china', 'Cryptococcus'],
    ['Tinción de plata', 'Pneumocystis, hongos, Legionella'],
    ['Giemsa', 'Plasmodium, Babesia, Borrelia, Chlamydia'],
    ['Campo oscuro', 'Treponema pallidum'],
    ['Thayer-Martin', 'Neisseria gonorrhoeae'],
    ['Agar chocolate', 'Haemophilus influenzae (factores V y X)'],
    ['BCYE', 'Legionella'],
    ['Löwenstein-Jensen', 'M. tuberculosis'],
    ['TCBS', 'Vibrio cholerae'],
    ['MacConkey', 'Gramnegativos; fermentadores de lactosa rosas'],
    ['Hemólisis α', 'S. pneumoniae, viridans'],
    ['Hemólisis β', 'S. pyogenes, S. agalactiae, S. aureus'],
    ['CMI', 'Menor concentración que inhibe el crecimiento'],
    ['Esputo adecuado', '>25 PMN y <10 células epiteliales']
  ],

  questions: [
    q({ id: 'micro-01', dif: 1, stem: 'Hombre con uretritis purulenta. Gram: diplococos gramnegativos intracelulares. ¿En qué medio se cultiva el agente?', opts: ['MacConkey', 'Thayer-Martin', 'Löwenstein-Jensen', 'TCBS', 'Sabouraud'], ans: 1,
      exp: 'Diplococos gramnegativos intracelulares en uretritis indican N. gonorrhoeae; se cultiva en Thayer-Martin, agar chocolate con vancomicina, colistina y nistatina que inhiben la flora. Hoy el diagnóstico de rutina es por amplificación de ácidos nucleicos.', why: ['MacConkey selecciona bacilos gramnegativos entéricos y distingue fermentadores de lactosa; Neisseria no crece bien en él.', '', 'Löwenstein-Jensen es el medio de huevo para Mycobacterium tuberculosis, de crecimiento lento.', 'El TCBS es selectivo para Vibrio cholerae y otros vibrios, no para Neisseria.', 'El agar Sabouraud se usa para aislar hongos, como Candida y dermatofitos.'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-02', dif: 1, stem: 'Paciente con VIH y meningitis; en el LCR se ven levaduras con cápsula en tinta china. ¿Agente?', opts: ['Candida albicans', 'Cryptococcus neoformans', 'Histoplasma capsulatum', 'Aspergillus fumigatus', 'Mycobacterium tuberculosis'], ans: 1,
      exp: 'Levadura con cápsula en tinta china en VIH avanzado (CD4 <100) es Cryptococcus neoformans; el antígeno criptocócico en LCR o suero es más sensible que la tinta china.', why: ['Candida es una levadura sin cápsula, rara vez causa meningitis en VIH y no muestra halo en tinta china.', '', 'Histoplasma es una levadura pequeña dentro de macrófagos, sin cápsula visible en tinta china.', 'Aspergillus es un moho con hifas septadas en ángulo agudo, no una levadura encapsulada.', 'La meningitis tuberculosa da LCR con linfocitos y glucosa baja, pero se ve con Ziehl-Neelsen, no con tinta china.'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-03', dif: 2, stem: '¿Qué tinción usarías para identificar Pneumocystis jirovecii en lavado broncoalveolar?', opts: ['Tinción de Gram', 'Metenamina de plata (Grocott)', 'Ziehl-Neelsen', 'Tinta china', 'Auramina-rodamina fluorescente'], ans: 1,
      exp: 'Los quistes de Pneumocystis jirovecii se tiñen con metenamina de plata (Grocott); también sirven la inmunofluorescencia directa con anticuerpos y la PCR del lavado broncoalveolar, que es la más sensible.', why: ['Pneumocystis es un hongo atípico que no se tiñe con Gram; esta tinción sirve para bacterias.', '', 'Ziehl-Neelsen tiñe bacilos ácido-alcohol resistentes como Mycobacterium tuberculosis, no quistes de Pneumocystis.', 'La tinta china resalta la cápsula de Cryptococcus en LCR; no sirve para Pneumocystis en lavado broncoalveolar.', 'La auramina-rodamina es fluorescente para micobacterias; la inmunofluorescencia útil aquí usa anticuerpos contra Pneumocystis.'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-04', dif: 2, stem: 'Organismo que no se ve en la tinción de Gram porque carece de pared celular.', opts: ['Staphylococcus aureus', 'Mycoplasma pneumoniae', 'Escherichia coli', 'Pseudomonas aeruginosa', 'Klebsiella pneumoniae'], ans: 1,
      exp: 'Mycoplasma no tiene pared de peptidoglucano: no se ve en el Gram y es intrínsecamente resistente a betalactámicos; se trata con macrólido, doxiciclina o quinolona respiratoria.', why: ['Staphylococcus aureus tiene pared gruesa de peptidoglucano y se ve como cocos grampositivos en racimos.', '', 'Escherichia coli tiene peptidoglucano delgado y membrana externa; se ve como bacilo gramnegativo.', 'Pseudomonas aeruginosa tiene pared celular y se tiñe como bacilo gramnegativo no fermentador.', 'Klebsiella pneumoniae tiene pared y cápsula; se ve como bacilo gramnegativo grueso y encapsulado.'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-05', dif: 2, stem: 'Colonias con pigmento azul-verde y olor a uvas en un paciente quemado. ¿Agente?', opts: ['Staphylococcus aureus', 'Pseudomonas aeruginosa', 'Serratia marcescens', 'Acinetobacter baumannii', 'Proteus mirabilis'], ans: 1,
      exp: 'Pseudomonas aeruginosa produce piocianina (azul) y pioverdina (verde) y huele a uvas; es oxidasa positiva y típica de quemados, fibrosis quística y ventilación mecánica.', why: ['Staphylococcus aureus forma colonias doradas y causa infección en quemados, pero sin pigmento azul-verde.', '', 'Serratia marcescens produce pigmento rojo (prodigiosina), no azul-verde, y no huele a uvas.', 'Acinetobacter baumannii infecta quemados y pacientes de UCI, pero forma colonias sin pigmento ni olor a uvas.', 'Proteus mirabilis crece en enjambre (swarming) y produce ureasa, sin pigmento azul-verde ni olor a uvas.'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-06', dif: 2, stem: 'Neumonía grave con hiponatremia; el laboratorio usa agar con carbón, cisteína y hierro. ¿Agente?', opts: ['Streptococcus pneumoniae', 'Legionella pneumophila', 'Mycoplasma pneumoniae', 'Klebsiella pneumoniae', 'Haemophilus influenzae'], ans: 1,
      exp: 'El agar BCYE (extracto de levadura con carbón) aporta cisteína y hierro, que Legionella requiere; neumonía grave con hiponatremia, diarrea o transaminasas altas sugiere Legionella, y el antígeno urinario es la prueba rápida.', why: ['El neumococo crece en agar sangre con hemólisis alfa; no requiere carbón, cisteína ni hierro.', '', 'Mycoplasma se cultiva en medio de Eaton con colesterol; casi no se cultiva y se diagnostica por PCR.', 'Klebsiella crece fácilmente en MacConkey como colonia mucoide fermentadora de lactosa, sin requerimientos especiales.', 'Haemophilus influenzae crece en agar chocolate porque requiere factores X (hemina) y V (NAD).'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-07', dif: 2, stem: 'Hemocultivos: 1 de 2 sets con Staphylococcus epidermidis, paciente sin catéter ni prótesis y asintomático. ¿Interpretación?', opts: ['Bacteriemia verdadera; iniciar vancomicina', 'Contaminante de la piel; no tratar', 'Endocarditis; ecocardiograma transesofágico', 'Sepsis; iniciar meropenem', 'Bacteriemia; antibiótico oral 7 días'], ans: 1,
      exp: 'Un estafilococo coagulasa negativo en 1 de 2 sets, sin catéter ni prótesis y en un paciente asintomático, suele ser contaminación de la piel; sería significativo si crece en varios sets o hay un dispositivo intravascular.', why: ['Un solo set de 2 con estafilococo coagulasa negativo, sin dispositivos ni síntomas, no basta para diagnosticar bacteriemia verdadera.', '', 'No hay soplo, fiebre ni prótesis valvular; un solo hemocultivo con S. epidermidis no sugiere endocarditis.', 'El paciente está asintomático, sin datos de sepsis, y no se inicia meropenem por un hemocultivo contaminado.', 'Tratar un contaminante expone a efectos adversos y resistencia; si hay duda, se repiten hemocultivos antes de tratar.'], ref: 'IDSA/ASM 2024' }),
    q({ id: 'micro-08', dif: 2, stem: 'Hemocultivo positivo en 1 de 2 sets con Staphylococcus aureus. ¿Conducta?', opts: ['Contaminante; no tratar y repetir solo si hay fiebre', 'Bacteriemia verdadera; tratar IV y ecocardiograma', 'Probable contaminante; repetir cultivo en 1 semana y observar', 'Bacteriemia leve; antibiótico oral 3 días y alta', 'Colonización; mupirocina nasal y baño con clorhexidina'], ans: 1,
      exp: 'Staphylococcus aureus en sangre nunca se considera contaminante: se trata como bacteriemia verdadera con antibiótico IV, se repiten hemocultivos hasta que sean negativos y se hace ecocardiograma para buscar endocarditis.', why: ['Staphylococcus aureus en sangre nunca se considera contaminante, aunque crezca en un solo set y no haya fiebre.', '', 'Esperar una semana sin tratar una bacteriemia por S. aureus permite metástasis sépticas y endocarditis.', 'Tres días de antibiótico oral desde el inicio son insuficientes; la bacteriemia por S. aureus se inicia IV y dura al menos 14 días.', 'La mupirocina y la clorhexidina descolonizan portadores, pero no tratan una bacteriemia por S. aureus ya documentada.'], ref: 'IDSA/ASM 2024' }),
    q({ id: 'micro-09', dif: 2, stem: '¿Qué indica una CMI por debajo del punto de corte?', opts: ['Tolerancia al antibiótico', 'Sensibilidad al antibiótico', 'Mayor potencia que otros antibióticos', 'Actividad bactericida asegurada', 'Contaminación de la muestra'], ans: 1,
      exp: 'La CMI es la menor concentración que inhibe el crecimiento visible; si queda en o por debajo del punto de corte de ese antibiótico la bacteria es sensible, y por arriba deja de serlo (intermedia o resistente). No se comparan CMI entre antibióticos distintos.', why: ['La tolerancia significa que la CMB supera mucho a la CMI (cociente de 32 o más); no se deduce del punto de corte.', '', 'Las CMI de antibióticos distintos no se comparan entre sí; cada una se interpreta con su propio punto de corte.', 'La CMI mide inhibición del crecimiento, no muerte bacteriana; el efecto bactericida se mide con la concentración bactericida mínima.', 'La CMI interpreta la sensibilidad de un aislado; no informa si el cultivo está contaminado.'], ref: 'CLSI 2024' }),
    q({ id: 'micro-10', dif: 1, stem: '¿Qué tipo de hemólisis produce Streptococcus pneumoniae en agar sangre?', opts: ['Beta, con halo claro de lisis completa', 'Alfa, con halo verde de lisis parcial', 'Gamma, sin halo de hemólisis', 'Doble halo de hemólisis beta', 'No crece en agar sangre'], ans: 1,
      exp: 'Streptococcus pneumoniae produce hemólisis alfa (parcial, verde); se distingue de los estreptococos viridans porque es sensible a optoquina y soluble en bilis.', why: ['La hemólisis beta, con lisis completa, es de Streptococcus pyogenes y S. agalactiae, no del neumococo.', '', 'La ausencia de hemólisis (gamma) es típica del enterococo y de S. gallolyticus (bovis).', 'El doble halo de hemólisis beta es característico de Clostridium perfringens en agar sangre anaerobio.', 'El neumococo crece bien en agar sangre; el que requiere agar chocolate es Haemophilus influenzae.'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-11', dif: 2, stem: '¿Qué muestra de esputo es adecuada para cultivo?', opts: ['>25 PMN y >25 epiteliales por campo', '>25 PMN y <10 epiteliales por campo', '<10 PMN y >25 epiteliales por campo', 'Cualquiera tomada antes del antibiótico', 'Más de 10 bacterias por campo de inmersión'], ans: 1,
      exp: 'Un esputo adecuado tiene >25 PMN y <10 células epiteliales escamosas por campo de bajo aumento (100x); muchas células epiteliales indican contaminación con saliva y la muestra se rechaza.', why: ['Más de 25 células epiteliales indica contaminación con saliva, aunque haya muchos PMN; la muestra se rechaza.', '', 'Pocos PMN y muchas células epiteliales corresponden a saliva, no a esputo de vía respiratoria baja.', 'Tomarla antes del antibiótico mejora el rendimiento, pero no garantiza que sea esputo y no saliva.', 'El número de bacterias no define la calidad; se juzga por células epiteliales y PMN a bajo aumento.'], ref: 'IDSA/ASM 2024' }),
    q({ id: 'micro-12', dif: 2, stem: 'Absceso con gránulos amarillos (“de azufre”) y fístulas en la mandíbula. ¿Agente?', opts: ['Nocardia asteroides', 'Actinomyces israelii', 'Staphylococcus aureus', 'Mycobacterium tuberculosis', 'Candida albicans'], ans: 1,
      exp: 'Actinomyces israelii es un bacilo grampositivo ramificado anaerobio de la boca; tras manipulación dental causa abscesos cervicofaciales con fístulas y gránulos de azufre, y se trata con penicilina por tiempo prolongado.', why: ['Nocardia es aerobia, ácido-alcohol débil y causa infección pulmonar y cerebral en inmunosuprimidos, no actinomicosis cervicofacial.', '', 'Staphylococcus aureus causa abscesos, pero no forma gránulos de azufre ni fístulas crónicas en la mandíbula.', 'La tuberculosis cervical (escrófula) da adenopatías que fistulizan, pero sin gránulos de azufre amarillos.', 'Candida albicans causa candidiasis oral o invasiva, no abscesos mandibulares con gránulos y fístulas.'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-13', dif: 2, stem: '¿Qué medio se usa para Vibrio cholerae?', opts: ['Agar TCBS', 'Agar Thayer-Martin', 'Medio de Löffler', 'Medio de Eaton', 'Agar XLD'], ans: 0,
      exp: 'El agar TCBS (tiosulfato, citrato, sales biliares y sacarosa) es alcalino y selectivo para Vibrio; V. cholerae fermenta la sacarosa y forma colonias amarillas.', why: ['', 'Thayer-Martin es agar chocolate selectivo para Neisseria gonorrhoeae y N. meningitidis.', 'El medio de Löffler se usa para Corynebacterium diphtheriae, que luego se pasa a agar telurito.', 'El medio de Eaton, enriquecido con esteroles, se usa para cultivar Mycoplasma pneumoniae.', 'El agar XLD aísla Salmonella y Shigella en heces; Vibrio se busca en TCBS por su alcalinidad y sales biliares.'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-14', dif: 2, stem: 'Paciente inmunosuprimido con absceso cerebral y pulmonar; bacilos grampositivos ramificados que se tiñen débilmente con ácido-alcohol. ¿Agente y tratamiento?', opts: ['Actinomyces; penicilina', 'Nocardia; TMP-SMX', 'TB; RIPE', 'Aspergillus; voriconazol', 'Listeria; ampicilina'], ans: 1,
      exp: 'Nocardia es un bacilo grampositivo ramificado, aerobio y débilmente ácido-alcohol resistente que causa abscesos pulmonares y cerebrales en inmunosuprimidos; se trata con TMP-SMX en dosis altas por meses.', why: ['Actinomyces es anaerobio, no es ácido-alcohol resistente y causa infección cervicofacial en inmunocompetentes.', '', 'Mycobacterium tuberculosis es ácido-alcohol resistente fuerte y no forma bacilos ramificados.', 'Aspergillus es un hongo con hifas septadas, no un bacilo grampositivo; se ve con plata o PAS.', 'Listeria es un bacilo grampositivo corto, no ramificado ni ácido-alcohol resistente, que causa meningitis y bacteriemia.'], ref: 'Murray 9ª ed.' }),
    q({ id: 'micro-15', dif: 1, stem: '¿Cuándo se deben tomar los hemocultivos en un paciente con sospecha de sepsis?', opts: ['Después de 72 h de antibiótico empírico', 'Antes de la primera dosis de antibiótico', 'Cuando la temperatura supere 39 °C', 'Cuando falle el tratamiento empírico', 'Tras confirmar el foco con imagen'], ans: 1,
      exp: 'Los hemocultivos se toman antes de la primera dosis de antibiótico porque aumenta mucho su rendimiento, pero sin retrasarlo más de unos 45 min: en choque séptico el antibiótico va en la primera hora.', why: ['Tras 72 h de antibiótico el rendimiento de los hemocultivos cae mucho y se puede perder el agente causal.', '', 'No hay que esperar un umbral de temperatura; se toman ante sospecha de sepsis, con o sin fiebre alta.', 'Esperar la falla terapéutica retrasa el diagnóstico; los cultivos se toman al inicio, antes del primer antibiótico.', 'Buscar el foco con imagen no debe retrasar cultivos ni antibiótico, que van en la primera hora.'], ref: 'IDSA/ASM 2024' })
  ]
};
