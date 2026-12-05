// Tema 53 · Endocarditis infecciosa (Infectología, semana 9)
const T = { topic: 'endocarditis', subj: 'infecto' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Infecto', vs: 'tu guía', name: 'Guía Infecto · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1z8GAmFxqoyJtS21XWHwMlvykDNaoEMW07PgJh45aMwY/edit' };

export default {
  lessons: {
    endocarditis: {
      hook: 'Fiebre + soplo nuevo = endocarditis hasta demostrar lo contrario. Tres hemocultivos antes del antibiótico y ecocardiograma (transesofágico si el transtorácico no basta). Criterios de Duke. Cirugía si hay IC, absceso, vegetación grande con embolia o infección no controlada.',
      nn: [], yt: 'infective endocarditis Duke criteria treatment',
      video: [
        { ch: 'Quién y por qué', sc: [
          { v: { k: 'title', t: 'Endocarditis infecciosa', s: 'Semana 9 · Infectología' },
            say: 'Semana nueve: la endocarditis infecciosa, una infección del endocardio, casi siempre de una válvula. Vas a ver cómo nace la vegetación, por qué da cada signo, cómo se confirma con Duke y cuándo hay que operar.' },
          { v: { k: 'case', t: 'Fiebre y soplo', p: { name: 'Saúl', age: 29, sex: 'H', skin: '#D9A07A', hair: '#2A1A12', gown: '#5EEAD4' }, text: 'Usa heroína intravenosa. Dos semanas con fiebre, escalofríos, tos y dolor pleurítico. Soplo holosistólico en foco tricuspídeo que aumenta con la inspiración.', vit: { T: '39.4', FC: '116', PA: '104/62' } },
            say: 'Saúl tiene veintinueve años y se inyecta heroína. Lleva dos semanas con fiebre, escalofríos, tos y dolor al respirar. Tiene un soplo holosistólico en el foco tricuspídeo que aumenta con la inspiración. La radiografía muestra varios nódulos pulmonares, algunos cavitados.' },
          { v: { k: 'mech', t: 'Cómo nace una vegetación',
              nodes: [{ id: 'dan', l: 'Endotelio roto', ic: 'vessel', st: 'bad' }, { id: 'pla', l: 'Plaquetas', ic: 'platelet' }, { id: 'bac', l: 'Bacteriemia', ic: 'bacteria' },
                { id: 'veg', l: 'Vegetación', ic: 'clot', st: 'bad' }, { id: 'hc', l: 'Hemocultivo +', ic: 'syringe', st: 'up' }],
              links: [['dan', 'pla'], ['pla', 'veg'], ['bac', 'veg'], ['veg', 'hc']],
              beats: ['dan', 'pla', 'bac', 'veg', 'hc'] },
            say: 'Todo empieza con el endotelio de una válvula dañado, por un chorro turbulento o, en Saúl, por las partículas que se inyecta. Sobre ese daño se pegan plaquetas y fibrina, y forman un pequeño coágulo todavía sin bacterias. Cuando entran bacterias a la sangre, por una aguja, un catéter o la boca, se adhieren a ese coágulo. Ahí crecen escondidas en una red de fibrina sin vasos, donde los neutrófilos casi no llegan: eso es la vegetación. La vegetación suelta bacterias todo el tiempo, así que la bacteriemia es continua y salen positivos varios hemocultivos.' },
          { v: { k: 'list', t: 'Factores de riesgo', items: ['Válvula protésica', 'Endocarditis previa', 'Drogas intravenosas', 'Valvulopatía y cardiopatía congénita', 'Catéteres, hemodiálisis, dispositivos'] },
            say: 'Los factores de riesgo son una válvula protésica, una endocarditis previa, el uso de drogas intravenosas, las valvulopatías y cardiopatías congénitas, y la puerta de entrada hospitalaria: catéteres, hemodiálisis y dispositivos intracardiacos.' },
          { v: { k: 'vs', tab: 1, t: 'Cada germen, su pista', rows: [['S. aureus', 'La causa #1; aguda y destructiva', 'Drogas IV, catéteres'], ['Estreptococo viridans', 'Subaguda en válvula dañada', 'Después del dentista'], ['Enterococo', 'Ancianos', 'Procedimiento urinario'], ['S. gallolyticus', 'Buscar cáncer de colon', 'Colonoscopia'], ['Coagulasa negativo', 'Prótesis temprana', '—']] },
            say: 'El agente número uno es el estafilococo dorado, que da una endocarditis aguda y destructiva, típica de drogas intravenosas y catéteres. El estreptococo viridans da la forma subaguda en una válvula ya dañada, después de procedimientos dentales. El enterococo, en ancianos tras procedimientos urinarios. Streptococcus gallolyticus obliga a buscar cáncer de colon. Y el estafilococo coagulasa negativo, en prótesis recientes.' },
          { v: { k: 'list', t: 'Hemocultivos negativos', items: ['Antibiótico previo: lo más común', 'HACEK', 'Coxiella (fiebre Q): ganado', 'Bartonella: gatos, indigentes', 'Brucella: leche sin pasteurizar'] },
            say: 'Si los hemocultivos salen negativos, la causa más común es un antibiótico previo. Luego, gérmenes difíciles de cultivar: el grupo HACEK, Coxiella de la fiebre Q en quien trabaja con ganado, Bartonella en contacto con gatos o personas en situación de calle, y Brucella por leche sin pasteurizar.' }
        ] },
        { ch: 'Clínica', sc: [
          { v: { k: 'mech', t: 'Clínica: tres caminos de daño',
              nodes: [{ id: 'veg', l: 'Vegetación', ic: 'clot', st: 'bad', at: [0, 1] }, { id: 'val', l: 'Válvula rota', ic: 'heart', st: 'bad', at: [1, 0] }, { id: 'sop', l: 'Soplo · IC', ic: 'fluid', st: 'up', at: [2, 0] },
                { id: 'emb', l: 'Émbolos', ic: 'vessel', st: 'up', at: [1, 1] }, { id: 'inf', l: 'Infartos', ic: 'brain', st: 'bad', at: [2, 1] },
                { id: 'imm', l: 'Inmunocompl.', ic: 'antibody', st: 'up', at: [1, 2] }, { id: 'osl', l: 'Osler · riñón', ic: 'kidney', st: 'bad', at: [2, 2] }],
              links: [['veg', 'val'], ['val', 'sop'], ['veg', 'emb'], ['emb', 'inf'], ['veg', 'imm'], ['imm', 'osl']],
              beats: ['veg', 'val', 'sop', 'emb', 'inf', 'imm', 'osl'], at: [0, 2, 3, 4, 5, 6, 7] },
            say: 'La vegetación da fiebre en nueve de cada diez casos, y en las formas lentas, anemia y bazo grande. Además hace daño por tres caminos. Primero, las bacterias se comen la válvula: la perforan o rompen sus cuerdas. La sangre se regresa por donde no debe y aparece un soplo nuevo; si el reflujo es grande, insuficiencia cardiaca. Segundo, se desprenden pedazos de vegetación que viajan como émbolos. Donde se atoran, infartan: cerebro, bazo, riñón, y en la piel, las lesiones de Janeway. Tercero, el sistema inmune forma inmunocomplejos con las bacterias, y se depositan en vasos pequeños. De ahí salen los nódulos de Osler, las manchas de Roth y la glomerulonefritis con hematuria.' },
          { v: { k: 'vs', a: 'Lesiones de Janeway', b: 'Nódulos de Osler', rows: [['Dolor', 'Indoloras', 'Dolorosos'], ['Dónde', 'Palmas y plantas', 'Pulpejos de los dedos'], ['Mecanismo', 'Émbolos sépticos', 'Inmunocomplejos'], ['Duke', 'Fenómeno vascular', 'Fenómeno inmunológico']] },
            say: 'No los confundas. Janeway son máculas indoloras en palmas y plantas, por émbolos: fenómeno vascular. Osler son nódulos dolorosos en los pulpejos, por inmunocomplejos: fenómeno inmunológico. Con las manchas de Roth y las hemorragias en astilla completan los estigmas periféricos.' },
          { v: { k: 'predict', q: 'Saúl tiene la vegetación en la tricúspide. ¿A dónde van sus émbolos?', opts: ['Al cerebro', 'A los pulmones', 'Al bazo y riñón'], a: 1,
              then: { k: 'organ', t: 'Lado derecho: de la tricúspide al pulmón', stage: 1, ids: ['right-atrium', 'right-ventricle', 'pulmonary-trunk'],
                ls: ['Tricúspide: vegetación', 'Ventrículo derecho', 'Arteria pulmonar: émbolos'] } },
            say: 'Predice. La vegetación de Saúl está en la tricúspide, del lado derecho del corazón. ¿A dónde van sus émbolos?',
            exp: 'A los pulmones, no al cerebro. La vegetación cuelga de la tricúspide, la válvula entre la aurícula y el ventrículo derechos. Cada latido del ventrículo derecho lanza fragmentos hacia la arteria pulmonar. Se atoran en el pulmón como nódulos que se infectan y cavitan: eso mostró la radiografía de Saúl.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Drogas IV: válvula tricúspide, S. aureus, émbolos sépticos pulmonares (nódulos cavitados). Soplo que aumenta con la inspiración.' },
            say: 'Perla: en quien usa drogas intravenosas, la válvula más afectada es la tricúspide, por estafilococo dorado. Su soplo aumenta con la inspiración, porque al inspirar llega más sangre al lado derecho. En el resto de los pacientes la más afectada es la mitral, y los émbolos van al cerebro y al resto del cuerpo.' }
        ] },
        { ch: 'Diagnóstico con Duke', sc: [
          { v: { k: 'flow', t: 'Confirmar', steps: ['3 sets de hemocultivos de sitios distintos', 'Antes del antibiótico', 'Eco transtorácico', 'Transesofágico: prótesis, S. aureus, TT negativo', 'PET-CT en prótesis'] },
            say: 'El diagnóstico empieza con tres sets de hemocultivos de sitios distintos, antes del antibiótico. Luego, ecocardiograma transtorácico. Si sale negativo con sospecha alta, o hay prótesis, estafilococo dorado o sospecha de absceso, ecocardiograma transesofágico, que es mucho más sensible. En prótesis, el PET CT ayuda.' },
          { v: { k: 'vs', a: 'Duke mayores', b: 'Duke menores', rows: [['Microbiología', 'Germen típico en 2 sets o persistente', 'Hemocultivo que no cumple mayor'], ['Imagen', 'Vegetación, absceso, dehiscencia', '—'], ['Otros', '—', 'Predisposición, fiebre de 38'], ['Fenómenos', '—', 'Vasculares e inmunológicos']] },
            say: 'Los criterios de Duke modificados. Mayores: hemocultivos con un germen típico en dos sets, o bacteriemia persistente, y una imagen con vegetación, absceso o dehiscencia de prótesis. Menores: predisposición, fiebre de treinta y ocho o más, fenómenos vasculares, fenómenos inmunológicos y hemocultivos que no cumplen el criterio mayor.' },
          { v: { k: 'big', h: 'Endocarditis definitiva', t: '2 mayores', s: 'o 1 mayor + 3 menores, o 5 menores.' },
            say: 'La endocarditis es definitiva con dos criterios mayores, con uno mayor y tres menores, o con cinco menores.' },
          { v: { k: 'quiz', q: 'Fiebre, soplo nuevo y S. aureus en 3 hemocultivos. Eco transtorácico normal. ¿Siguiente paso?', opts: ['Descartar endocarditis', 'Ecocardiograma transesofágico', 'Repetir transtorácico en un mes'], a: 1 },
            say: 'Pausa. Paciente con fiebre, soplo nuevo y estafilococo dorado en tres hemocultivos. El ecocardiograma transtorácico es normal. ¿Qué sigue?',
            exp: 'Ecocardiograma transesofágico. El transtorácico no ve vegetaciones pequeñas ni abscesos. Con estafilococo dorado en sangre y sospecha, siempre se completa con transesofágico.' }
        ] },
        { ch: 'Tratamiento y cirugía', sc: [
          { v: { k: 'predict', q: 'A Saúl se le quita la fiebre al tercer día de antibiótico. ¿Cuánto tiempo lo tratas?', opts: ['3 días más', '10 días', '4 a 6 semanas'], a: 2,
              then: { k: 'mech', t: 'Por qué el antibiótico dura semanas',
                nodes: [{ id: 'veg', l: 'Vegetación', ic: 'clot', st: 'bad', at: [0, 1] }, { id: 'vas', l: 'Sin vasos', ic: 'vessel', st: 'down', at: [1, 0] },
                  { id: 'bac', l: 'Bact. dormidas', ic: 'bacteria', at: [1, 2] }, { id: 'tx', l: 'IV 4 a 6 sem', ic: 'syringe', st: 'ok', at: [2, 1] }],
                links: [['veg', 'vas'], ['veg', 'bac'], ['vas', 'tx'], ['bac', 'tx']],
                beats: ['veg', 'vas', 'bac', 'tx'] } },
            say: 'Predice. Con el antibiótico, a Saúl se le quita la fiebre al tercer día. ¿Cuánto tiempo lo tratas?',
            exp: 'De cuatro a seis semanas, aunque ya no tenga fiebre. La vegetación no tiene vasos, así que al antibiótico le cuesta entrar. Adentro hay millones de bacterias apretadas que casi no se dividen, y los betalactámicos matan sobre todo a las que se dividen. Por eso se dan dosis altas de un bactericida durante semanas, casi siempre por vena.' },
          { v: { k: 'vs', tab: 1, t: 'Antibiótico: empírico y dirigido', rows: [['Empírico, válvula nativa', 'Vancomicina + ceftriaxona', '—'], ['Empírico, prótesis', 'Vancomicina + gentamicina + rifampicina', '—'], ['S. aureus sensible', 'Cefazolina u oxacilina', '4 a 6 semanas'], ['MRSA', 'Vancomicina o daptomicina', '—'], ['Estreptococo', 'Penicilina G o ceftriaxona', '—'], ['Enterococo', 'Ampicilina + ceftriaxona', '—']] },
            say: 'El tratamiento empírico en válvula nativa es vancomicina más ceftriaxona; en prótesis, vancomicina, gentamicina y rifampicina. Con el cultivo se dirige: estafilococo sensible, cefazolina u oxacilina; resistente, vancomicina o daptomicina; estreptococo, penicilina G o ceftriaxona; enterococo, ampicilina más ceftriaxona. En prótesis son seis semanas, y en pacientes estables seleccionados se puede pasar a vía oral.' },
          { v: { k: 'range', t: 'Hemocultivos de control', unit: 'días', min: 0, max: 14,
              bands: [[7, 'Esperable', 'ok'], [14, 'Persiste: cirugía', 'bad']],
              stops: [2, 10, 4] },
            say: 'Para saber si el antibiótico funciona se repiten los hemocultivos, y lo esperado es que se negativicen en pocos días. Si siguen positivos más de siete días, la infección no está controlada: es indicación de cirugía. Los de Saúl se negativizaron al cuarto día, así que su tratamiento funciona.' },
          { v: { k: 'quiz', q: 'Endocarditis aórtica por S. aureus con edema pulmonar agudo por insuficiencia aórtica grave. ¿Qué haces?', opts: ['Solo antibiótico 6 semanas', 'Cirugía valvular urgente', 'Agregar rifampicina oral'], a: 1 },
            say: 'Pausa. Paciente con endocarditis aórtica por estafilococo que desarrolla edema pulmonar por insuficiencia aórtica grave. ¿Qué haces?',
            exp: 'Cirugía valvular urgente. La insuficiencia cardiaca por destrucción de la válvula es la indicación quirúrgica más común y la más urgente; el antibiótico no repara la válvula.' },
          { v: { k: 'mech', t: 'Válvula rota: por qué se opera',
              nodes: [{ id: 'val', l: 'Válvula rota', ic: 'heart', st: 'bad', at: [0, 0] }, { id: 'ref', l: 'Reflujo agudo', ic: 'fluid', st: 'up', at: [1, 0] }, { id: 'vi', l: 'VI sin adaptar', ic: 'heart', st: 'bad', at: [2, 0] },
                { id: 'pul', l: 'Edema pulmonar', ic: 'lung', st: 'bad', at: [2, 1] }, { id: 'cho', l: 'Choque', ic: 'gauge', st: 'down', at: [2, 2] }],
              links: [['val', 'ref'], ['ref', 'vi'], ['vi', 'pul'], ['pul', 'cho']],
              beats: ['val', 'ref', 'vi', 'pul', 'cho'],
              block: { at: 'val', by: 'Cirugía valvular', ic: 'scalpel' } },
            say: 'Mira por qué: en el lado izquierdo, la vegetación perfora la válvula aórtica o la mitral, y ya no cierra. En cada latido, parte de la sangre se regresa: es una insuficiencia aguda. El ventrículo no tuvo tiempo de agrandarse para recibir ese volumen extra, y su presión se dispara. Esa presión se transmite hacia atrás, al pulmón: edema agudo pulmonar. Y como poca sangre avanza hacia delante, cae el gasto y aparece el choque. El antibiótico mata bacterias, pero no cierra un agujero: solo la cirugía repara la válvula.' },
          { v: { k: 'list', t: 'Indicaciones de cirugía', items: ['Insuficiencia cardiaca: la más común', 'Absceso, bloqueo AV, fístula', 'Hongos o multirresistentes', 'Bacteriemia persistente más de 7 días', 'Vegetación mayor de 10 mm con embolia'] },
            say: 'Se opera por tres motivos. Insuficiencia cardiaca por destrucción valvular. Infección no controlada: absceso perivalvular, bloqueo auriculoventricular nuevo, fístula, hongos, gérmenes multirresistentes o bacteriemia de más de siete días. Y prevención de embolias en el lado izquierdo: vegetación de más de diez milímetros que ya embolizó.' },
          { v: { k: 'predict', q: 'Endocarditis mitral con un infarto cerebral por émbolo. ¿Inicias anticoagulación?', opts: ['Sí, heparina plena', 'No, puede sangrar', 'Sí, aspirina diaria'], a: 1,
              then: { k: 'mech', t: 'Émbolo séptico: por qué no anticoagular',
                nodes: [{ id: 'emb', l: 'Émbolo séptico', ic: 'bacteria', at: [0, 0] }, { id: 'inf', l: 'Infarto', ic: 'brain', st: 'bad', at: [1, 0] }, { id: 'art', l: 'Arteria frágil', ic: 'vessel', st: 'bad', at: [0, 1] },
                  { id: 'hem', l: 'Hemorragia', ic: 'brain', st: 'bad', at: [1, 1] }, { id: 'hep', l: 'Heparina', ic: 'syringe', st: 'up', at: [2, 1] }],
                links: [['emb', 'inf'], ['emb', 'art'], ['inf', 'hem'], ['art', 'hem'], ['hep', 'hem']],
                beats: ['emb', 'inf', 'art', ['hem', 'hep']] } },
            say: 'Predice. Otra paciente con endocarditis mitral tiene un infarto cerebral por un émbolo. ¿Le inicias anticoagulación para evitar otro?',
            exp: 'No, porque el émbolo de la endocarditis está infectado. Tapa una arteria del cerebro y produce un infarto. Además, las bacterias dañan la pared de esa arteria y la vuelven frágil, a veces con un aneurisma micótico. Ese infarto se transforma fácil en hemorragia, y la heparina lo empuja a sangrar. Lo que previene más émbolos es el antibiótico: el riesgo cae rápido en cuanto empieza.' },
          { v: { k: 'tip', kind: 'trap', t: 'No se anticoagula ni se da aspirina por la endocarditis: los émbolos cerebrales pueden sangrar.' },
            say: 'Trampa: ni anticoagulación ni aspirina para prevenir embolias en la endocarditis. No las reducen y aumentan el sangrado cerebral.' }
        ] },
        { ch: 'Profilaxis y cierre', sc: [
          { v: { k: 'list', t: 'Profilaxis: solo alto riesgo', items: ['Válvula o material protésico', 'Endocarditis previa', 'Cardiopatía congénita cianógena no reparada', 'Trasplante cardiaco con valvulopatía', 'Amoxicilina 2 g antes del dentista'] },
            say: 'La profilaxis antibiótica solo se da a pacientes de alto riesgo: válvula o material protésico, endocarditis previa, cardiopatía congénita cianógena no reparada o reparada con material, y trasplante cardiaco con valvulopatía. Solo antes de procedimientos dentales que manipulan la encía: amoxicilina dos gramos de treinta a sesenta minutos antes.' },
          { v: { k: 'list', t: 'Saúl: final del caso', items: ['3 hemocultivos: S. aureus resistente a meticilina', 'Eco: vegetación tricuspídea de 14 mm', 'Vancomicina, luego daptomicina', 'Hemocultivos negativos al día 4', '6 semanas; programa de reducción de daños'] },
            say: 'Cerremos el caso. Los tres hemocultivos de Saúl crecen estafilococo dorado resistente a meticilina, y el ecocardiograma muestra una vegetación de catorce milímetros en la tricúspide. Recibe vancomicina y luego daptomicina, y completa seis semanas. Además se le vincula a un programa de reducción de daños.' },
          { v: { k: 'mnemo', t: 'Duke: 2 mayores, o 1 + 3, o 5 menores', d: 'Mayores: hemocultivos + imagen. Cirugía: IC, infección no controlada, embolias. Profilaxis: prótesis, previa, cianógena.' },
            say: 'Llévate Duke: dos mayores, uno más tres, o cinco menores. Cirugía por insuficiencia cardiaca, infección no controlada o embolias. Y profilaxis solo en alto riesgo. Ahora practica en el algoritmo de Duke del taller y escucha el soplo de insuficiencia mitral.' }
        ] }
      ],
      sections: [
        { h: 'Factores de riesgo y agentes', html: `
<ul>
<li>Riesgo: <b>válvula protésica</b>, endocarditis previa, cardiopatía congénita, valvulopatía (reumática, degenerativa), <b>drogas IV</b> (tricúspide, <i>S. aureus</i>), catéteres, hemodiálisis, dispositivos intracardiacos, DM, inmunosupresión.</li>
<li><b><i>S. aureus</i></b>: la causa #1 (aguda, destructiva, embolias). <b>Estreptococos viridans</b>: subaguda en válvula dañada, tras procedimientos dentales. <b>Coagulasa negativo</b>: prótesis temprana. <b>Enterococo</b>: ancianos, procedimientos GU. <b><i>S. gallolyticus</i> (bovis)</b>: <b>cáncer de colon</b>. <b>Hongos</b>: drogas IV, NPT, prótesis.</li>
<li>Cultivo negativo: antibiótico previo, <b>HACEK</b> (<i>Haemophilus, Aggregatibacter, Cardiobacterium, Eikenella, Kingella</i>), <i>Coxiella</i> (fiebre Q), <i>Bartonella</i>, <i>Brucella</i>, <i>Tropheryma</i>.</li>
<li>Válvula más afectada: <b>mitral</b> &gt; aórtica; <b>tricúspide en drogas IV</b> (émbolos sépticos pulmonares).</li>
<li>No infecciosa (marántica): cáncer (mucinosos), lupus (Libman-Sacks).</li>
</ul>` },
        { h: 'Clínica y diagnóstico', html: `
<ul>
<li>Fiebre (90 %), <b>soplo nuevo</b> o cambiante, IC, embolias (EVC, renal, esplénica, pulmonar), esplenomegalia, anemia, hematuria.</li>
<li>Estigmas: hemorragias en astilla, <b>lesiones de Janeway</b> (máculas indoloras en palmas/plantas: émbolos), <b>nódulos de Osler</b> (dolorosos, pulpejos: inmunes), <b>manchas de Roth</b> (retina), glomerulonefritis, factor reumatoide positivo.</li>
<li><b>3 sets de hemocultivos</b> de sitios distintos (separados unos 30 min, sin esperar a que haya fiebre) <b>antes</b> del antibiótico.</li>
<li><b>Eco transtorácico</b> inicial; <b>transesofágico</b> si el TT es negativo con sospecha alta, prótesis, <i>S. aureus</i>, sospecha de absceso. PET-CT en prótesis.</li>
<li><b>Duke modificados</b> (2023): mayores = hemocultivos (típico en 2 sets, o persistente; <i>Coxiella</i> IgG &gt;1:800 o 1 cultivo) + imagen (vegetación, absceso, dehiscencia; PET/TC). Menores = predisposición, fiebre ≥38 °C, fenómenos vasculares, fenómenos inmunológicos, hemocultivo no mayor. Definitiva: 2 mayores, 1 mayor + 3 menores, o 5 menores.</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li>Empírico: <b>válvula nativa</b> → vancomicina + ceftriaxona (o ampicilina-sulbactam + gentamicina). <b>Prótesis</b> → vancomicina + gentamicina + rifampicina (± cefepime).</li>
<li>Dirigido (4–6 semanas IV; 6 en prótesis): MSSA → <b>cefazolina u oxacilina</b>; MRSA → vancomicina o daptomicina; estreptococos sensibles → penicilina G o ceftriaxona; enterococo → ampicilina + ceftriaxona (o + gentamicina). Paso a vía oral en pacientes estables seleccionados (POET).</li>
<li><b>Cirugía</b> (temprana): <b>IC</b> por disfunción valvular (la indicación más común), infección no controlada (absceso, bloqueo AV, fístula, vegetación creciente, hongos, gérmenes multirresistentes, bacteriemia persistente &gt;7 días), prevención de embolias (vegetación &gt;10 mm con embolia, o &gt;30 mm).</li>
<li>No anticoagular por la endocarditis (riesgo de hemorragia en embolias cerebrales); no se inicia aspirina.</li>
<li><b>Profilaxis</b> (amoxicilina 2 g 30–60 min antes de procedimientos dentales con manipulación gingival) solo en alto riesgo: <b>prótesis o material protésico</b>, endocarditis previa, cardiopatía congénita cianógena no reparada o reparada con material (6 meses o con defecto residual), trasplante cardiaco con valvulopatía.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Usuario de drogas IV con fiebre, soplo tricuspídeo y nódulos pulmonares → <b><i>S. aureus</i></b>, tricúspide.</li>
<li>Endocarditis por <i>S. gallolyticus</i> → <b>colonoscopia</b>.</li>
<li>Eco TT negativo con alta sospecha → <b>eco transesofágico</b>.</li>
<li>Endocarditis aórtica con IC aguda → <b>cirugía urgente</b>.</li>
<li>Prótesis valvular antes de extracción dental → <b>amoxicilina 2 g</b>.</li>
<li>Hemocultivos negativos y contacto con ganado → <i>Coxiella</i> (fiebre Q).</li>
</ul>` }
      ],
      mnemo: { t: 'Janeway indoloras (émbolos) · Osler dolorosos (inmunes) · Roth (retina)', d: 'Y siempre: 3 hemocultivos antes del antibiótico, eco (TE si hace falta), vancomicina + ceftriaxona empírico.' },
      pearl: 'S. gallolyticus (bovis) en hemocultivo o endocarditis = colonoscopia: se asocia a cáncer colorrectal.',
      trap: 'En la endocarditis tricuspídea por drogas IV los émbolos van al pulmón (nódulos cavitados), no al cerebro.',
      guide: [
        'ESC 2023: criterios de Duke actualizados incorporan PET/TC y TC cardiaca, y se acepta paso a vía oral en pacientes estables.',
        'Tu guía usa “cirugía si vegetación >10 mm”; la indicación es >10 mm con embolia (o >30 mm aislada), además de IC e infección no controlada.'
      ],
      refs: [
        'Delgado V, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J 2023.',
        'Fowler VG, et al. The 2023 Duke-ISCVID criteria for infective endocarditis. Clin Infect Dis 2023.',
        'Baddour LM, et al. Infective endocarditis in adults: AHA Scientific Statement. Circulation 2015.',
        'Iversen K, et al. Partial oral versus intravenous antibiotic treatment of endocarditis (POET). N Engl J Med 2019.'
      ]
    }
  },

  guias: {
    endocarditis: { src: SRC,
      puntos: [
        'Riesgo: fiebre reumática, valvulopatía, prótesis, procedimientos dentales, drogas IV, inmunocompromiso.',
        'S. aureus (drogas IV, nativa), viridans (dental en válvula dañada), epidermidis (prótesis), S. bovis (cáncer de colon), hongos (SIDA, trasplantes); cultivo negativo: Coxiella, Bartonella, Legionella.',
        'Mitral en general; tricúspide en drogas IV. Hemorragias en astilla, Janeway (palmas/plantas), Osler (dolorosos), Roth.',
        'Duke: 2 mayores, 1 mayor + 3 menores o 5 menores; 3 cultivos; eco TT.',
        'Nativa: vancomicina + ceftriaxona/cefepime; prótesis: vancomicina + betalactámico + gentamicina + rifampicina; cirugía si vegetación &gt;10 mm; profilaxis con amoxicilina dental, cefazolina en cirugía.'
      ],
      ojo: ['La profilaxis dental solo se da a pacientes de <b>alto riesgo</b> (prótesis, endocarditis previa, ciertas cardiopatías congénitas), no a toda valvulopatía.'],
      cards: [['HACEK', 'Haemophilus, Aggregatibacter, Cardiobacterium, Eikenella, Kingella: endocarditis con cultivo negativo']] }
  },

  cards: [
    ['Agente #1 de endocarditis', 'Staphylococcus aureus'],
    ['Endocarditis subaguda tras procedimiento dental', 'Estreptococo viridans'],
    ['Endocarditis de prótesis temprana', 'Estafilococo coagulasa negativo'],
    ['S. gallolyticus (bovis)', 'Colonoscopia (cáncer de colon)'],
    ['Válvula afectada en drogas IV', 'Tricúspide (émbolos pulmonares)'],
    ['Lesiones de Janeway', 'Máculas indoloras en palmas y plantas (émbolos)'],
    ['Nódulos de Osler', 'Dolorosos en pulpejos (inmunológicos)'],
    ['Hemocultivos en endocarditis', '3 sets antes del antibiótico'],
    ['Eco TT negativo con alta sospecha', 'Eco transesofágico'],
    ['Empírico en válvula nativa', 'Vancomicina + ceftriaxona'],
    ['Empírico en prótesis', 'Vancomicina + gentamicina + rifampicina'],
    ['Indicación quirúrgica más común', 'Insuficiencia cardiaca por disfunción valvular'],
    ['Profilaxis dental (alto riesgo)', 'Amoxicilina 2 g 30–60 min antes'],
    ['Cultivo negativo', 'Antibiótico previo, HACEK, Coxiella, Bartonella']
  ],

  questions: [
    q({ id: 'endocarditis-01', dif: 1, stem: 'Usuario de drogas IV con fiebre, soplo holosistólico que aumenta con la inspiración y nódulos pulmonares cavitados. ¿Agente y válvula?', opts: ['S. viridans; mitral', 'S. aureus; tricúspide', 'Enterococo; aórtica', 'Candida; pulmonar', 'S. aureus; aórtica'], ans: 1,
      exp: 'En usuarios de drogas IV la válvula típica es la tricúspide y el germen S. aureus; el soplo aumenta con la inspiración (signo de Carvallo) y los émbolos sépticos dan nódulos pulmonares cavitados.', why: ['Los estreptococos viridans dan endocarditis subaguda mitral tras procedimientos dentales; sus émbolos son sistémicos, no pulmonares.', '', 'El enterococo afecta válvulas izquierdas en ancianos con manipulación genitourinaria; no explica émbolos pulmonares.', 'Candida y la válvula pulmonar son causas raras; en drogas IV la válvula típica es la tricúspide.', 'S. aureus puede afectar la aórtica, pero el soplo que aumenta con la inspiración y los émbolos pulmonares indican tricúspide.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-02', dif: 2, stem: 'Paciente con fiebre, soplo nuevo y hemocultivos con S. gallolyticus. ¿Estudio adicional?', opts: ['TC de cráneo', 'Colonoscopia completa', 'Biopsia de médula ósea', 'Gammagrama óseo', 'Ultrasonido renal y pélvico'], ans: 1,
      exp: 'S. gallolyticus (antes S. bovis biotipo I) se asocia a adenomas y cáncer colorrectal: toda bacteriemia o endocarditis por este germen requiere colonoscopia.', why: ['La TC de cráneo se pide ante datos neurológicos por embolia; este germen obliga a buscar lesión de colon.', '', 'La biopsia de médula estudia fiebre de origen oscuro o neoplasia hematológica, no la asociación de este germen.', 'El gammagrama óseo busca osteomielitis o metástasis óseas; no detecta la neoplasia colorrectal asociada.', 'El ultrasonido no busca lo importante: S. gallolyticus se asocia a pólipos y cáncer de colon.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-03', dif: 2, stem: 'Sospecha clínica alta de endocarditis con eco transtorácico normal. ¿Siguiente paso?', opts: ['Descartar endocarditis y dar de alta', 'Ecocardiograma transesofágico', 'Radiografía de tórax', 'Repetir el transtorácico en 6 meses', 'Resonancia cardiaca'], ans: 1,
      exp: 'Con sospecha alta y transtorácico normal sigue el transesofágico, con sensibilidad mayor de 90 % para vegetaciones y abscesos; también se pide en prótesis y en bacteriemia por S. aureus.', why: ['Un transtorácico normal no descarta endocarditis: su sensibilidad para vegetaciones en válvula nativa es cercana al 70 %.', '', 'La radiografía de tórax no muestra vegetaciones ni abscesos; solo orienta a émbolos pulmonares o insuficiencia cardiaca.', 'Esperar meses con sospecha alta retrasa el diagnóstico de una infección que destruye la válvula en semanas.', 'La resonancia cardiaca no es estudio de rutina para vegetaciones; el siguiente paso validado es el transesofágico.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-04', dif: 2, stem: 'Paciente estable con sospecha de endocarditis de válvula nativa, en un hospital con MRSA frecuente; ya se tomaron 3 sets de hemocultivos. ¿Tratamiento empírico?', opts: ['Ampicilina + ceftriaxona', 'Vancomicina + ceftriaxona', 'Vancomicina + gentamicina + rifampicina', 'Ceftriaxona + azitromicina', 'Cefazolina + gentamicina'], ans: 1,
      exp: 'Válvula nativa con riesgo de MRSA: vancomicina (MRSA, estreptococos, enterococo) más ceftriaxona (estreptococos y HACEK). En prótesis: vancomicina + gentamicina + rifampicina. Sin riesgo de MRSA, ESC 2023 usa esquemas basados en ampicilina.', why: ['Los esquemas con ampicilina sirven en endocarditis comunitaria sin riesgo de MRSA, pero aquí no cubrirían el MRSA frecuente.', '', 'Es el empírico de válvula protésica; la rifampicina se reserva para infección sobre material protésico.', 'Es el esquema de neumonía adquirida en la comunidad; no cubre MRSA ni enterococo.', 'La cefazolina no cubre MRSA; es tratamiento dirigido de S. aureus sensible a meticilina, no empírico aquí.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-05', dif: 2, stem: 'Endocarditis aórtica por S. aureus con edema pulmonar agudo por insuficiencia aórtica grave. ¿Conducta?', opts: ['Antibiótico 6 semanas y luego cirugía electiva', 'Cirugía urgente y antibiótico IV', 'Furosemida IV sin cirugía', 'Anticoagular y seguir antibiótico', 'Balón de contrapulsación y antibiótico'], ans: 1,
      exp: 'La insuficiencia cardiaca por disfunción valvular aguda es la principal indicación quirúrgica en endocarditis; con edema pulmonar refractario o choque la cirugía se hace de inmediato (emergente, en las primeras 24 h según ESC 2023), sin esperar a terminar el antibiótico.', why: ['Esperar a terminar el antibiótico con edema pulmonar por insuficiencia aórtica aguda tiene mortalidad muy alta.', '', 'El diurético alivia la congestión, pero la causa es mecánica: sin reemplazo valvular el edema persiste.', 'La anticoagulación no previene embolias en endocarditis y aumenta el riesgo de hemorragia cerebral.', 'El balón de contrapulsación está contraindicado en insuficiencia aórtica grave porque aumenta el reflujo diastólico.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-06', dif: 1, stem: '¿Qué hallazgo es una lesión indolora en palmas y plantas en la endocarditis?', opts: ['Nódulos de Osler', 'Lesiones de Janeway', 'Manchas de Roth', 'Hemorragias en astilla', 'Petequias conjuntivales'], ans: 1,
      exp: 'Las lesiones de Janeway son máculas hemorrágicas indoloras en palmas y plantas por microémbolos sépticos (fenómeno vascular); los nódulos de Osler, en cambio, son dolorosos e inmunológicos.', why: ['Los nódulos de Osler son dolorosos, aparecen en los pulpejos y son un fenómeno inmunológico.', '', 'Las manchas de Roth son hemorragias retinianas con centro pálido que se ven en el fondo de ojo.', 'Las hemorragias en astilla aparecen bajo las uñas, no en palmas y plantas, y son poco específicas.', 'Las petequias conjuntivales se ven en la conjuntiva palpebral; son fenómeno vascular, pero no en palmas.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-07', dif: 2, stem: 'Paciente con válvula aórtica mecánica que se realizará extracción dental. ¿Profilaxis?', opts: ['Ninguna; basta con higiene dental', 'Amoxicilina 2 g VO 30–60 min antes', 'Vancomicina 1 g IV diaria por 7 días', 'Azitromicina 500 mg VO 30–60 min antes', 'Amoxicilina 500 mg VO cada 8 h por 5 días'], ans: 1,
      exp: 'Prótesis valvular = alto riesgo: amoxicilina 2 g VO dosis única 30–60 min antes. En alergia: azitromicina o claritromicina 500 mg, doxiciclina 100 mg o cefalexina 2 g; la clindamicina ya no se recomienda (AHA 2021).', why: ['La válvula mecánica es de alto riesgo y la extracción manipula la encía: la profilaxis sí está indicada.', '', 'La profilaxis es una dosis única previa; una semana de vancomicina IV es excesiva y sin indicación.', 'La azitromicina es la alternativa en alergia a penicilina; sin alergia, la elección es la amoxicilina.', 'La profilaxis es una dosis única antes del procedimiento; un curso posterior de días no protege y favorece resistencias.'], ref: 'AHA 2021' }),
    q({ id: 'endocarditis-08', dif: 2, stem: 'Paciente con prolapso mitral sin insuficiencia que se hará limpieza dental. ¿Profilaxis?', opts: ['Amoxicilina', 'Sin profilaxis', 'Clindamicina', 'Azitromicina', 'Amoxicilina-clavulanato'], ans: 1,
      exp: 'La profilaxis dental solo se da en alto riesgo: prótesis o material protésico valvular, endocarditis previa y cardiopatía congénita cianógena no reparada o reparada con material; el prolapso mitral no está en la lista.', why: ['La amoxicilina es la profilaxis de elección, pero solo en alto riesgo; el prolapso mitral no lo es.', '', 'La clindamicina ya no se recomienda ni en alergia a penicilina, y este paciente no requiere profilaxis.', 'La azitromicina es la alternativa en alergia, pero el prolapso sin otros factores no amerita profilaxis.', 'La amoxicilina-clavulanato no es esquema de profilaxis dental y el prolapso mitral no es de alto riesgo.'], ref: 'AHA 2021' }),
    q({ id: 'endocarditis-09', dif: 2, stem: 'Endocarditis por MSSA confirmada. ¿Antibiótico de elección?', opts: ['Vancomicina o daptomicina', 'Cefazolina u oxacilina', 'Ceftriaxona o cefotaxima', 'Linezolid o tedizolid', 'Ciprofloxacino o levofloxacino'], ans: 1,
      exp: 'En endocarditis por MSSA los betalactámicos antiestafilocócicos (cefazolina u oxacilina) son superiores a la vancomicina; en válvula nativa se dan 4 a 6 semanas.', why: ['Son para MRSA; en S. aureus sensible la vancomicina tiene más fracasos que un betalactámico antiestafilocócico.', '', 'Las cefalosporinas de tercera generación tienen menor actividad antiestafilocócica que la cefazolina.', 'Las oxazolidinonas son bacteriostáticas y no son primera línea en endocarditis; se reservan para rescate.', 'Las quinolonas no tratan la endocarditis estafilocócica por su actividad limitada y su rápida resistencia.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-10', dif: 2, stem: 'Endocarditis con hemocultivos negativos en un ganadero (sin antibiótico previo). ¿Agente a buscar?', opts: ['Bartonella quintana', 'Coxiella burnetii', 'Tropheryma whipplei', 'Cardiobacterium hominis', 'Candida albicans'], ans: 1,
      exp: 'Endocarditis con cultivos negativos y contacto con ganado: Coxiella burnetii (fiebre Q); su serología IgG fase I >1:800 es criterio mayor de Duke. En ese contexto también se considera Brucella.', why: ['Bartonella quintana da endocarditis con cultivos negativos en personas sin hogar con piojos, no por contacto con ganado.', '', 'Tropheryma whipplei es causa rara de endocarditis con cultivo negativo, sin relación con el ganado.', 'Cardiobacterium es del grupo HACEK, de la flora oral, y crece en los sistemas actuales de hemocultivo.', 'Candida crece en los hemocultivos y se asocia a catéteres o drogas IV, no al contacto con ganado.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-11', dif: 2, stem: 'Paciente con endocarditis mitral, vegetación de 14 mm y un EVC embólico previo. ¿Conducta?', opts: ['Anticoagulación con heparina', 'Cirugía valvular temprana', 'Completar antibiótico sin cirugía', 'Aspirina más antibiótico', 'Trombólisis intravenosa'], ans: 1,
      exp: 'Vegetación ≥10 mm con un evento embólico es indicación de cirugía temprana (urgente) para prevenir nuevas embolias; antes se descarta hemorragia cerebral con TC, porque el sangrado intracraneal obliga a valorar diferirla.', why: ['La anticoagulación no previene embolias sépticas y aumenta el riesgo de transformación hemorrágica del infarto cerebral.', '', 'Con vegetación ≥10 mm y una embolia ya ocurrida, el antibiótico solo deja alto riesgo de nuevas embolias.', 'La aspirina no reduce las embolias en endocarditis y aumenta el sangrado; no se inicia con esta indicación.', 'La trombólisis está contraindicada en el infarto cerebral por endocarditis por el alto riesgo de hemorragia.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-12', dif: 2, stem: '¿Cuántos sets de hemocultivos se toman ante la sospecha de endocarditis?', opts: ['1 set de una vena periférica', '3 sets de sitios distintos', '6 sets en 24 horas', '2 sets del mismo sitio', '2 sets durante el pico febril'], ans: 1,
      exp: 'Tres sets de hemocultivos de punciones distintas, separados unos 30 minutos y sin esperar fiebre, antes del antibiótico (ESC 2023); como la bacteriemia es continua, así se demuestra el criterio mayor de Duke.', why: ['Un solo set no permite distinguir contaminación ni demostrar bacteriemia continua, criterio mayor de Duke.', '', 'Más de tres sets casi no aumenta el rendimiento y extrae sangre de más; tres detectan la gran mayoría.', 'Dos sets del mismo sitio no permiten distinguir contaminación; se toman de punciones distintas.', 'La bacteriemia en endocarditis es continua: los cultivos se toman sin esperar el pico de fiebre.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-13', dif: 2, stem: 'Paciente con endocarditis aórtica que desarrolla bloqueo AV de primer grado progresivo. ¿Qué sospechas?', opts: ['Toxicidad del antibiótico', 'Absceso perivalvular', 'Hipotiroidismo', 'Embolia coronaria séptica', 'Pericarditis purulenta'], ans: 1,
      exp: 'Un bloqueo AV nuevo en endocarditis aórtica indica absceso del anillo que invade el sistema de conducción: se confirma con ecocardiograma transesofágico y es indicación de cirugía.', why: ['Un bloqueo AV nuevo y progresivo en endocarditis aórtica se atribuye a extensión perivalvular, no al antibiótico.', '', 'El hipotiroidismo causa bradicardia sinusal, no un bloqueo AV progresivo durante una endocarditis aórtica.', 'La embolia coronaria da infarto con dolor y cambios del ST, no un PR que se alarga progresivamente.', 'La pericarditis da dolor pleurítico y elevación difusa del ST; el bloqueo AV sugiere absceso del anillo.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-14', dif: 2, stem: 'Paciente con lupus y vegetaciones estériles en la mitral. ¿Diagnóstico?', opts: ['Endocarditis bacteriana subaguda', 'Endocarditis de Libman-Sacks', 'Cardiopatía reumática crónica', 'Mixoma auricular izquierdo', 'Prolapso mitral mixomatoso'], ans: 1,
      exp: 'Libman-Sacks es una endocarditis no infecciosa (verrugosa) con vegetaciones estériles, sobre todo mitrales, asociada a lupus y síndrome antifosfolípido; puede embolizar.', why: ['La endocarditis bacteriana tiene hemocultivos positivos y vegetaciones infectadas; aquí son estériles y hay lupus.', '', 'La cardiopatía reumática crónica fusiona comisuras y engrosa valvas tras fiebre reumática; no se asocia con lupus.', 'El mixoma es un tumor auricular pediculado, no una vegetación valvular; da síntomas constitucionales y embolias.', 'El prolapso mitral es degeneración mixomatosa de las valvas, sin vegetaciones, aunque predispone a endocarditis infecciosa.'], ref: 'ESC 2023' }),
    q({ id: 'endocarditis-15', dif: 1, stem: 'Paciente con cardiopatía reumática que desarrolla endocarditis de válvula nativa. ¿Qué válvula se afecta con más frecuencia?', opts: ['Válvula tricúspide', 'Válvula mitral', 'Válvula pulmonar', 'Válvula aórtica', 'Válvula aórtica bicúspide'], ans: 1,
      exp: 'La cardiopatía reumática daña sobre todo la mitral, y en la enseñanza clásica la endocarditis nativa afecta más la mitral que la aórtica (en registros recientes la aórtica la iguala); la tricúspide es la de drogas IV.', why: ['La tricúspide es la típica de los usuarios de drogas IV; en cardiopatía reumática predomina la mitral.', '', 'La válvula pulmonar es la menos afectada en endocarditis y suele asociarse a cardiopatía congénita o drogas IV.', 'La aórtica es la segunda en frecuencia en la enseñanza clásica; la fiebre reumática daña sobre todo la mitral.', 'La aórtica bicúspide es una predisposición congénita, no reumática, y no es la más afectada aquí.'], ref: 'ESC 2023' })
  ]
};
