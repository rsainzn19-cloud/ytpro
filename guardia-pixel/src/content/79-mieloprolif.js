// Tema 64 · Neoplasias mieloproliferativas (Hematología, semana 8)
const T = { topic: 'mieloprolif', subj: 'hemato' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    mieloprolif: {
      hook: 'Demasiadas células maduras: leucocitos con mielocitos y basófilos → LMC (BCR::ABL1 → imatinib). Hematocrito alto → policitemia vera (JAK2 → flebotomía + aspirina). Plaquetas altas → trombocitemia esencial. Fibrosis con dacriocitos y bazo gigante → mielofibrosis.',
      nn: [], yt: 'myeloproliferative neoplasms CML polycythemia vera essential thrombocythemia myelofibrosis',
      video: [
        { ch: 'Qué son', sc: [
          { v: { k: 'title', t: 'Neoplasias mieloproliferativas', s: 'Semana 8 · Hematología' },
            say: 'Semana ocho de Hematología: las neoplasias mieloproliferativas. A diferencia de las leucemias agudas, aquí las células sí maduran, pero se producen de más. Son cuatro y cada una tiene su firma: leucemia mieloide crónica, policitemia vera, trombocitemia esencial y mielofibrosis primaria.' },
          { v: { k: 'case', t: 'Bazo grande en un chequeo', p: { name: 'Don Rubén', age: 54, sex: 'H', skin: '#C98B62', hair: '#5A4A3A', gown: '#FF8FD0' }, text: 'Tres meses con fatiga, sudoración nocturna y sensación de llenura temprana. Bazo palpable 8 cm debajo del reborde costal.', vit: { Leucos: '186 000', Hb: '11.2', Plaq: '520 000', Basófilos: '6%' } },
            say: 'Don Rubén tiene cincuenta y cuatro años y tres meses con cansancio, sudoración nocturna y llenura temprana al comer. Su bazo se palpa ocho centímetros debajo del reborde costal. Tiene ciento ochenta y seis mil leucocitos, con todas las formas de maduración en el frotis y basófilos altos.' },
          { v: { k: 'vs', tab: 1, t: 'Las cuatro clásicas: qué sobra y qué gen', rows: [['LMC', 'Granulocitos en todas sus etapas', 'BCR::ABL1 (Filadelfia)'], ['Policitemia vera', 'Eritrocitos (también leucos y plaquetas)', 'JAK2 V617F (95%)'], ['Trombocitemia esencial', 'Plaquetas', 'JAK2, CALR o MPL'], ['Mielofibrosis primaria', 'Fibrosis de la médula', 'JAK2, CALR o MPL']] },
            say: 'Las cuatro neoplasias clásicas. La leucemia mieloide crónica fabrica granulocitos en todas sus etapas y tiene el cromosoma Filadelfia, BCR ABL uno. Las otras tres son Filadelfia negativas y casi siempre tienen una mutación que enciende la vía JAK: la policitemia vera hace glóbulos rojos de más, la trombocitemia esencial hace plaquetas de más, y la mielofibrosis primaria llena la médula de fibras.' }
        ] },
        { ch: 'Leucemia mieloide crónica', sc: [
          { v: { k: 'mech', t: 'LMC: una cinasa sin apagador',
              nodes: [{ id: 'ph', l: 'Filadelfia', ic: 'dna', st: 'bad', at: [0, 0] }, { id: 'cin', l: 'Cinasa activa', ic: 'enzyme', st: 'up', at: [1, 0] },
                { id: 'med', l: 'Médula a tope', ic: 'marrow', st: 'up', at: [2, 0] }, { id: 'leu', l: '186 000 leucos', ic: 'immune', st: 'up', at: [2, 1] },
                { id: 'baz', l: 'Bazo grande', ic: 'spleen', st: 'up', at: [1, 1] }],
              links: [['ph', 'cin'], ['cin', 'med'], ['med', 'leu'], ['leu', 'baz']],
              beats: ['ph', 'cin', 'med', 'leu', 'baz'],
              block: { at: 'cin', by: 'Imatinib', ic: 'pill' } },
            say: 'En una célula madre de la médula de don Rubén, los cromosomas nueve y veintidós intercambiaron pedazos: es el cromosoma Filadelfia. Ahí se pegan dos genes, BCR y ABL uno, y forman una tirosina cinasa que nunca se apaga. Esa cinasa es un acelerador trabado: la médula fabrica granulocitos sin parar, pero todavía maduran. Por eso don Rubén tiene ciento ochenta y seis mil leucocitos de todas las edades, con basófilos y eosinófilos. Las células que sobran se acumulan en el bazo, que crece y le quita espacio al estómago. El imatinib tapa el bolsillo donde la cinasa toma su energía y la apaga: la médula deja de acelerar y el bazo se encoge.' },
          { v: { k: 'organ', t: 'El bazo de don Rubén', ids: ['spleen', 'stomach', 'left-kidney'], ls: ['Bazo: 8 cm bajo el reborde', 'Estómago: llenura temprana', 'Riñón izq.: no es el bazo'] },
            say: 'Ahora míralo dentro del abdomen de don Rubén. El bazo crece hacia abajo y hacia el ombligo, y por eso se palpa bajo el reborde costal izquierdo. Pegado a él está el estómago: el bazo lo aplasta y don Rubén se llena con pocos bocados. Detrás está el riñón izquierdo, que también da masa en el flanco; el bazo tiene escotadura y no le alcanzas el borde de arriba, el riñón se pelotea.' },
          { v: { k: 'vs', a: 'LMC', b: 'Reacción leucemoide', rows: [['Basófilos', 'Altos', 'Normales'], ['Fosfatasa alcalina leucocitaria', 'Baja', 'Alta'], ['Causa', 'BCR::ABL1', 'Infección grave, inflamación'], ['Bazo', 'Muy grande', 'Normal']] },
            say: 'Diferénciala de la reacción leucemoide, que es una leucocitosis por infección grave. La leucemia mieloide crónica tiene basófilos altos, fosfatasa alcalina leucocitaria baja, bazo grande y BCR ABL positivo. La reacción leucemoide tiene la fosfatasa alta y desaparece al tratar la causa.' },
          { v: { k: 'quiz', q: 'Don Rubén: 186 000 leucocitos con basófilos y bazo grande. ¿Qué prueba confirma?', opts: ['Biopsia del bazo', 'PCR de BCR::ABL1', 'Mutación JAK2 V617F'], a: 1 },
            say: 'Pausa. Don Rubén tiene leucocitosis con todas las etapas de maduración, basófilos y esplenomegalia. ¿Qué prueba confirma el diagnóstico?',
            exp: 'PCR de BCR ABL uno, que además sirve como línea basal para seguir la respuesta al imatinib. JAK dos es para las neoplasias Filadelfia negativas.' },
          { v: { k: 'flow', t: 'Diagnóstico y tratamiento', steps: ['PCR de BCR::ABL1 en sangre (o FISH)', 'Médula: fase y cariotipo', 'Inhibidor de tirosina cinasa: imatinib', 'Segunda generación: dasatinib, nilotinib', 'Seguir con PCR cuantitativa'] },
            say: 'Confirmado el BCR ABL, la médula define la fase y el cariotipo. El tratamiento es un inhibidor de tirosina cinasa: imatinib, o los de segunda generación, dasatinib y nilotinib. Se sigue con PCR cuantitativa, y la meta al año es la respuesta molecular mayor: cero punto uno por ciento o menos. Sin tratamiento pasa de fase crónica a acelerada y a crisis blástica, que se porta como leucemia aguda; con él, la esperanza de vida es casi normal.' }
        ] },
        { ch: 'Policitemia vera', sc: [
          { v: { k: 'mech', t: 'Policitemia vera: JAK2 encendido',
              nodes: [{ id: 'jak', l: 'JAK2 V617F', ic: 'dna', st: 'bad', at: [0, 1] }, { id: 'eri', l: 'Glóbulos rojos', ic: 'rbc', st: 'up', at: [1, 0] },
                { id: 'visc', l: 'Sangre espesa', ic: 'fluid', st: 'up', at: [2, 0] }, { id: 'plq', l: 'Plaquetas', ic: 'platelet', st: 'up', at: [1, 2] },
                { id: 'trom', l: 'Trombosis', ic: 'clot', st: 'bad', at: [2, 1] }],
              links: [['jak', 'eri'], ['jak', 'plq'], ['eri', 'visc'], ['visc', 'trom'], ['plq', 'trom']],
              beats: ['jak', 'eri', 'visc', 'plq', 'trom'],
              block: [{ at: 'eri>visc', by: 'Flebotomía: Hto <45%', ic: 'syringe' }, { at: 'plq>trom', by: 'Aspirina', ic: 'pill' }] },
            say: 'En la policitemia vera, una mutación de JAK dos deja encendida la señal de fabricar sangre, aunque nadie la pida. La médula hace glóbulos rojos de más: la hemoglobina sube y la cara se pone roja, la rubicundez. Con tantos glóbulos rojos la sangre se vuelve espesa como miel y circula lenta: da cefalea y mareo. La señal llega a las tres series, así que también suben las plaquetas y los leucocitos. Sangre espesa con plaquetas de más se coagula: trombosis arteriales y venosas, la gran amenaza. La flebotomía saca sangre hasta dejar el hematocrito por debajo de cuarenta y cinco por ciento, y la sangre vuelve a fluir. La aspirina en dosis baja frena a las plaquetas; juntas, las dos medidas reducen las trombosis.' },
          { v: { k: 'range', t: 'Hemoglobina en un hombre', unit: 'g/dL', min: 6, max: 22,
              bands: [[13, 'Anemia', 'warn'], [16.5, 'Normal', 'ok'], [22, 'Policitemia', 'bad']],
              stops: [15, 18.5, 11.2] },
            say: 'En un hombre, la hemoglobina normal llega hasta dieciséis punto cinco gramos por decilitro; en la mujer, hasta dieciséis. Por arriba hay policitemia: se mide la eritropoyetina y se busca JAK dos. Don Rubén tiene once punto dos: anemia, porque su médula está ocupada fabricando granulocitos.' },
          { v: { k: 'list', t: 'Clínica', items: ['Prurito con el baño de agua caliente', 'Eritromelalgia: ardor y rojez de manos y pies', 'Cefalea, rubicundez', 'Bazo moderadamente grande', 'Trombosis en sitios raros'] },
            say: 'Dos pistas muy típicas de la policitemia vera: comezón después del baño con agua caliente, porque los basófilos sueltan histamina, y eritromelalgia, ardor y enrojecimiento de manos y pies que mejora con aspirina. Además hay cefalea, rubicundez y un bazo moderadamente grande. Y lo que más asusta: trombosis en sitios raros.' },
          { v: { k: 'organ', t: 'Trombosis donde casi nadie se tapa', scale: 1, stage: 1, ids: ['inferior-vena-cava', 'portal-vein', 'splenic-mesenteric-veins'], ls: ['Cava y v. hepáticas: Budd-Chiari','Porta: trombosis sin cirrosis', 'Mesentérica: isquemia'] },
            say: 'Mira dónde se tapan las venas en estas neoplasias. Donde las venas hepáticas desembocan en la cava inferior, un trombo da Budd-Chiari: dolor, hígado grande y ascitis. En la vena porta, son de las primeras causas de trombosis cuando no hay cirrosis. En la mesentérica, el intestino se queda sin sangre: el dolor abdominal es mucho mayor que lo que encuentras al explorar. Por eso, ante una trombosis abdominal sin causa, se busca JAK dos aunque la biometría parezca casi normal.' },
          { v: { k: 'predict', q: 'Policitemia vera: Hb 19 y JAK2 positivo. ¿Cómo está la eritropoyetina?', opts: ['Alta', 'Baja', 'Normal'], a: 1,
              then: { k: 'mech', t: 'Por qué la EPO está baja en la PV',
                nodes: [{ id: 'jak', l: 'JAK2 mutado', ic: 'dna', st: 'bad', at: [0, 0] }, { id: 'eri', l: 'Glóbulos rojos', ic: 'rbc', st: 'up', at: [1, 0] },
                  { id: 'o2', l: 'Sobra oxígeno', ic: 'o2', st: 'up', at: [2, 0] }, { id: 'epo', l: 'EPO baja', ic: 'kidney', st: 'down', at: [2, 1] }],
                links: [['jak', 'eri'], ['eri', 'o2'], ['o2', 'epo']],
                beats: ['jak', 'eri', 'o2', 'epo'] } },
            say: 'Predice. En la policitemia vera sobran glóbulos rojos por la mutación de JAK dos. ¿Cómo estará la eritropoyetina?',
            exp: 'Baja: la mutación de JAK dos fabrica glóbulos rojos sin esperar la orden de la hormona. Esos glóbulos rojos de más llevan mucho oxígeno a los tejidos. El riñón detecta que sobra oxígeno. Entonces apaga la eritropoyetina, que queda baja aunque la médula siga produciendo.' },
          { v: { k: 'vs', a: 'Policitemia vera', b: 'Policitemia secundaria', rows: [['EPO', 'Baja', 'Alta'], ['JAK2', 'Positivo', 'Negativo'], ['Causa', 'Clonal', 'EPOC, apnea, altura, tabaco, tumor renal, testosterona'], ['Leucos y plaquetas', 'También altos', 'Normales']] },
            say: 'En la policitemia secundaria pasa al revés. La hipoxia de la EPOC, la apnea del sueño, la altura o el tabaco hace que el riñón suba la eritropoyetina, y la médula obedece. Un tumor renal o la testosterona también la causan. Ahí JAK dos es negativo y los leucocitos y las plaquetas son normales.' },
          { v: { k: 'flow', t: 'Tratamiento', steps: ['Flebotomías: hematocrito menor de 45%', 'Aspirina en dosis baja', 'Alto riesgo (60 o más o trombosis previa): hidroxiurea', 'O interferón; si fallan, ruxolitinib','Controlar factores cardiovasculares'] },
            say: 'El tratamiento, en orden. Todos llevan flebotomías hasta un hematocrito menor de cuarenta y cinco y aspirina en dosis baja. Alto riesgo es tener sesenta años o más o una trombosis previa: ahí se agrega hidroxiurea o interferón pegilado, y ruxolitinib si fallan. Y se controlan el tabaco, la presión y los lípidos.' },
          { v: { k: 'quiz', q: 'Fumador con EPOC, Hb 18.5, EPO alta, JAK2 negativo. ¿Qué es?', opts: ['Policitemia vera', 'Policitemia secundaria', 'Trombocitemia esencial'], a: 1 },
            say: 'Pausa. Un fumador con EPOC tiene hemoglobina de dieciocho punto cinco, eritropoyetina alta y JAK dos negativo. ¿Qué es?',
            exp: 'Policitemia secundaria por hipoxia. La eritropoyetina alta indica que la médula responde a un estímulo; en la policitemia vera estaría baja. Se trata la causa: dejar de fumar y oxígeno si hay hipoxemia.' }
        ] },
        { ch: 'Trombocitemia y mielofibrosis', sc: [
          { v: { k: 'list', t: 'Trombocitemia esencial', items: ['Plaquetas 450 000 o más persistentes', 'JAK2, CALR o MPL', 'Médula: megacariocitos grandes', 'Bajo riesgo: aspirina', 'Alto riesgo: hidroxiurea o anagrelida'] },
            say: 'La trombocitemia esencial es tener plaquetas de cuatrocientos cincuenta mil o más de forma persistente, sin otra causa. Tiene mutación de JAK dos, CALR o MPL, y la médula muestra megacariocitos grandes. Su riesgo principal es la trombosis: se da aspirina y, en alto riesgo, hidroxiurea o anagrelida.' },
          { v: { k: 'predict', q: 'Trombocitemia con 1 400 000 plaquetas. Además de trombosis, ¿qué riesgo aparece?', opts: ['Sangrado', 'Hemólisis', 'Infección'], a: 0,
              then: { k: 'mech', t: 'Más de un millón: por qué sangra',
                nodes: [{ id: 'plq', l: 'Plaquetas >1M', ic: 'platelet', st: 'up', at: [0, 0] }, { id: 'vwf', l: 'Von Willebrand', ic: 'enzyme', st: 'down', at: [1, 0] },
                  { id: 'sang', l: 'Sangrado', ic: 'vessel', st: 'bad', at: [2, 0] }],
                links: [['plq', 'vwf'], ['vwf', 'sang']],
                beats: ['plq', 'vwf', 'sang'] } },
            say: 'Predice. Una paciente con trombocitemia esencial llega a un millón cuatrocientas mil plaquetas. Además de trombosis, ¿qué riesgo aparece?',
            exp: 'Sangrado, aunque suene al revés: con más de un millón, las plaquetas sobran. Tantas plaquetas atrapan las moléculas grandes del factor de von Willebrand, que luego se destruyen. Sin ellas, las plaquetas no se pegan bien a la herida y sangran encías, nariz y tubo digestivo: es un von Willebrand adquirido. Con esas cifras la aspirina puede hacerla sangrar más, y se considera bajar las plaquetas con hidroxiurea.' },
          { v: { k: 'predict', q: 'Don Rubén tiene 520 000 plaquetas. ¿Tiene además trombocitemia esencial?', opts: ['Sí, por la cifra', 'No, es su LMC', 'No, es normal'], a: 1,
              then: { k: 'range', t: 'Plaquetas', unit: 'miles/µL', min: 0, max: 2000,
                bands: [[150, 'Bajas', 'warn'], [450, 'Normales', 'ok'], [1000, 'Trombocitosis', 'warn'], [2000, 'Riesgo de sangrar', 'bad']],
                stops: [520, 300, 700, 1300, 520] } },
            say: 'Predice. Don Rubén tiene quinientas veinte mil plaquetas. ¿Tiene además una trombocitemia esencial?',
            exp: 'No: sus quinientas veinte mil plaquetas son parte de su leucemia mieloide crónica, que es Filadelfia positiva. Lo normal va de ciento cincuenta a cuatrocientos cincuenta mil. De cuatrocientos cincuenta mil a un millón es trombocitosis, y tiene muchas causas posibles. Arriba de un millón, como acabas de ver, además puede sangrar. Así que antes de decir trombocitemia esencial, descarta lo reactivo y otras neoplasias, como la de don Rubén.' },
          { v: { k: 'tip', kind: 'trap', t: 'Plaquetas altas: lo más común es reactivo (ferropenia, inflamación, cáncer, esplenectomía), no trombocitemia esencial.' },
            say: 'Trampa: ver plaquetas altas y pensar de inmediato en trombocitemia esencial. Lo más común es la trombocitosis reactiva por ferropenia, inflamación, cáncer o esplenectomía. Primero mide ferritina y proteína C reactiva.' },
          { v: { k: 'mech', t: 'Mielofibrosis: la médula se vuelve cicatriz',
              nodes: [{ id: 'clon', l: 'Clon JAK2', ic: 'dna', st: 'bad', at: [0, 0] }, { id: 'meg', l: 'Megacariocitos', ic: 'platelet', st: 'up', at: [1, 0] },
                { id: 'fib', l: 'Aspirado seco', ic: 'marrow', st: 'bad', at: [2, 0] }, { id: 'dac', l: 'Dacriocitos', ic: 'rbc', st: 'bad', at: [2, 1] },
                { id: 'baz', l: 'Bazo masivo', ic: 'spleen', st: 'up', at: [1, 1] }],
              links: [['clon', 'meg'], ['meg', 'fib'], ['fib', 'dac'], ['fib', 'baz']],
              beats: ['clon', 'meg', 'fib', 'dac', 'baz'],
              block: { at: 'fib>baz', by: 'Ruxolitinib', ic: 'pill' } },
            say: 'La cuarta neoplasia es la mielofibrosis primaria, y su clon también lleva JAK dos, CALR o MPL. Sus megacariocitos, las células que hacen plaquetas, sueltan factores de crecimiento que despiertan a los fibroblastos. Los fibroblastos llenan la médula de fibras: al puncionar no sale nada, es el aspirado seco. Hay anemia, y los glóbulos rojos salen exprimidos en forma de lágrima, los dacriocitos, con formas inmaduras: la leucoeritroblastosis. Como la médula ya no sirve, la sangre se fabrica en el bazo, que crece de forma masiva: hematopoyesis extramedular. El ruxolitinib, inhibidor de JAK, encoge el bazo y quita los síntomas, pero no cura: solo el trasplante alogénico cura.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Don Rubén: final del caso', items: ['PCR BCR::ABL1 positiva', 'Médula: fase crónica', 'Imatinib 400 mg diario', 'Respuesta molecular mayor a los 12 meses', 'Vigilar interacciones y apego'] },
            say: 'La PCR de don Rubén es positiva para BCR ABL uno y la médula muestra fase crónica. Inicia imatinib cuatrocientos miligramos al día; en tres meses el bazo ya no se palpa y a los doce meses alcanza respuesta molecular mayor. El apego diario es la clave de su pronóstico.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Prurito con el baño caliente + eritromelalgia + Hb alta con EPO baja = policitemia vera. Flebotomía a Hto menor de 45% + aspirina.' },
            say: 'Perla: prurito con el agua caliente, eritromelalgia y hemoglobina alta con eritropoyetina baja es policitemia vera. Flebotomía hasta un hematocrito menor de cuarenta y cinco y aspirina.' },
          { v: { k: 'mnemo', t: 'LMC: Filadelfia → imatinib · PV, TE, MF: JAK2', d: 'PV: Hto <45% + aspirina (± hidroxiurea). TE: descartar reactiva. MF: dacriocitos, aspirado seco, ruxolitinib.' },
            say: 'Llévate esto: leucemia mieloide crónica, Filadelfia e imatinib; las otras tres, JAK dos. Policitemia vera, flebotomía y aspirina; trombocitemia, descarta lo reactivo; mielofibrosis, dacriocitos y aspirado seco. Ahora practica en el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Panorama', html: `
<ul>
<li>Neoplasias clonales de la célula madre mieloide con <b>maduración conservada</b> y sobreproducción de una o más líneas (frente a las leucemias agudas, donde no maduran).</li>
<li>Cuatro clásicas: <b>LMC</b> (BCR::ABL1 +) y las Filadelfia negativas: <b>policitemia vera</b>, <b>trombocitemia esencial</b>, <b>mielofibrosis primaria</b> (JAK2 V617F, CALR o MPL).</li>
<li>Comunes a todas: esplenomegalia, síntomas constitucionales, trombosis (arterial y venosa, en sitios atípicos como Budd-Chiari), hiperuricemia, riesgo de progresión a mielofibrosis o leucemia aguda.</li>
</ul>` },
        { h: 'Leucemia mieloide crónica', html: `
<ul>
<li><b>t(9;22)</b> → cromosoma Filadelfia → <b>BCR::ABL1</b>, tirosina cinasa constitutiva.</li>
<li>Leucocitosis (a menudo &gt;100 000) con <b>todas las etapas</b> de maduración (mielocitos, metamielocitos), <b>basofilia</b> y eosinofilia, trombocitosis, <b>esplenomegalia</b>. Fosfatasa alcalina leucocitaria baja (vs reacción leucemoide).</li>
<li>Fases: crónica (la mayoría al diagnóstico), acelerada, <b>blástica</b> (≥20 % blastos; mieloide o linfoide).</li>
<li>Diagnóstico: <b>PCR de BCR::ABL1</b> (o FISH); médula para fase y cariotipo.</li>
<li>Tratamiento: <b>inhibidores de tirosina cinasa</b>: imatinib; dasatinib (derrame pleural), nilotinib (QT, hiperglucemia, eventos vasculares); ponatinib para T315I. Seguimiento con PCR cuantitativa (respuesta molecular mayor ≤0.1 %). Trasplante en crisis blástica o resistencia.</li>
</ul>` },
        { h: 'Policitemia vera', html: `
<ul>
<li>Hb &gt;16.5 (H) o &gt;16 (M) o Hto &gt;49/48 %; <b>JAK2 V617F</b> (≈95 %) o exón 12; <b>EPO baja</b>; médula panmielosis.</li>
<li>Clínica: rubicundez, cefalea, <b>prurito acuagénico</b>, <b>eritromelalgia</b>, esplenomegalia, hipertensión, <b>trombosis</b>, gota.</li>
<li>Secundaria (EPO alta o normal, nunca baja): EPOC, apnea, altura, tabaco, cardiopatía cianógena, tumores (renal, hepatocarcinoma), <b>testosterona</b>, iSGLT2. Relativa: deshidratación.</li>
<li>Tratamiento: <b>flebotomía a Hto &lt;45 %</b> (CYTO-PV) + <b>aspirina en dosis baja</b>. Alto riesgo (≥60 años o trombosis): <b>hidroxiurea</b> (o interferón pegilado; ruxolitinib si intolerancia/resistencia).</li>
</ul>` },
        { h: 'Trombocitemia esencial y mielofibrosis', html: `
<ul>
<li><b>Trombocitemia esencial</b>: plaquetas ≥450 000 persistentes; JAK2, CALR o MPL; médula con megacariocitos grandes. <b>Descartar trombocitosis reactiva</b> (ferropenia, infección, inflamación, cáncer, esplenectomía, hemorragia) y otras NMP. Riesgo: trombosis; con &gt;1 000 000, <b>von Willebrand adquirido</b> (sangrado). Tratamiento: aspirina (bajo riesgo); hidroxiurea (o interferón pegilado) en alto riesgo, con anagrelida de segunda línea (trombosis previa o edad &gt;60; el JAK2 en un joven sin trombosis no basta).</li>
<li><b>Mielofibrosis primaria</b>: fibrosis reticulínica/colágena, <b>aspirado seco</b>, <b>dacriocitos</b>, <b>leucoeritroblastosis</b>, esplenomegalia masiva por hematopoyesis extramedular, anemia, síntomas B. Pronóstico con DIPSS. Tratamiento: <b>ruxolitinib</b> (u otros inhibidores de JAK: fedratinib, momelotinib si hay anemia); <b>trasplante alogénico</b> = único curativo.</li>
</ul>` },
        { h: 'Diferencial de las citosis', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Hallazgo</th><th>Piensa primero</th><th>Luego</th></tr>
<tr><td>Leucocitosis neutrofílica</td><td>Infección, esteroides, reacción leucemoide</td><td>LMC si hay basofilia y bazo: BCR::ABL1</td></tr>
<tr><td>Hb/Hto alto</td><td>Deshidratación, hipoxia, tabaco, testosterona</td><td>EPO baja + JAK2 → PV</td></tr>
<tr><td>Plaquetas altas</td><td>Ferropenia, inflamación, cáncer, esplenectomía</td><td>Persistente sin causa → JAK2/CALR/MPL</td></tr>
<tr><td>Dacriocitos + leucoeritroblastosis</td><td>Mielofibrosis</td><td>O infiltración medular (metástasis, TB)</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Leucocitosis de 150 000 con basofilia y esplenomegalia → <b>LMC</b> → BCR::ABL1 → imatinib.</li>
<li>Prurito tras la ducha caliente, rubicundez y Hb 19 con EPO baja → <b>PV</b> → flebotomía + aspirina.</li>
<li>Hb alta con EPO alta en fumador o con apnea → <b>secundaria</b>.</li>
<li>Plaquetas de 700 000 con ferritina de 8 → <b>trombocitosis reactiva</b> por ferropenia.</li>
<li>Aspirado seco, dacriocitos y bazo gigante → <b>mielofibrosis</b> → ruxolitinib.</li>
<li>Budd-Chiari en mujer joven → buscar <b>JAK2</b> (NMP oculta) y HPN.</li>
</ul>` }
      ],
      mnemo: { t: 'Filadelfia → imatinib · JAK2 → PV, TE, MF', d: 'PV: Hto <45% + aspirina. TE: descartar reactiva. MF: dacriocitos, aspirado seco, ruxolitinib.' },
      pearl: 'En policitemia vera, mantener el hematocrito por debajo de 45% con flebotomías reduce trombosis y muerte cardiovascular.',
      trap: 'Una trombocitosis casi siempre es reactiva (ferropenia, inflamación); y una leucocitosis por infección grave (reacción leucemoide) tiene fosfatasa alcalina leucocitaria alta y sin basofilia.',
      guide: [
        'OMS 2022 / ICC 2022: criterios de PV con Hb >16.5/16 g/dL; JAK2, CALR o MPL como criterios mayores en TE y MF.',
        'ELN 2020 para LMC (sus cortes siguen en ELN 2025): meta de respuesta molecular mayor (BCR::ABL1 ≤0.1%) a los 12 meses; algunos pacientes en respuesta profunda y sostenida pueden suspender el inhibidor bajo vigilancia.',
        'Tu guía de Hemato (Ximena) solo cubre anemias; este tema sigue guías internacionales. Si tu profesor tiene diapositivas, compártelas y ajusto los puntos.'
      ],
      refs: [
        'Khoury JD, et al. The 5th edition of the WHO Classification of Haematolymphoid Tumours: Myeloid and Histiocytic/Dendritic Neoplasms. Leukemia 2022.',
        'Hochhaus A, et al. European LeukemiaNet 2020 recommendations for treating CML. Leukemia 2020.',
        'Tefferi A, Barbui T. Polycythemia vera: 2024 update on diagnosis, risk-stratification, and management. Am J Hematol 2023.',
        'Marchioli R, et al. Cardiovascular events and intensity of treatment in polycythemia vera (CYTO-PV). N Engl J Med 2013.'
      ]
    }
  },

  cards: [
    ['Translocación de la LMC', 't(9;22): BCR::ABL1 (cromosoma Filadelfia)'],
    ['Tratamiento de la LMC', 'Inhibidor de tirosina cinasa: imatinib (dasatinib, nilotinib)'],
    ['LMC vs reacción leucemoide', 'LMC: basofilia, bazo grande, FAL baja, BCR::ABL1 +'],
    ['Mutación de la policitemia vera', 'JAK2 V617F (~95%)'],
    ['EPO en policitemia vera', 'Baja (en la secundaria, alta)'],
    ['Prurito tras baño caliente', 'Policitemia vera (prurito acuagénico)'],
    ['Eritromelalgia', 'Ardor y rojez de manos y pies en PV/TE; responde a aspirina'],
    ['Meta de hematocrito en PV', '<45% con flebotomías + aspirina'],
    ['Citorreducción en PV/TE de alto riesgo', 'Hidroxiurea (≥60 años o trombosis previa)'],
    ['Trombocitemia con >1 millón de plaquetas', 'Sangrado por von Willebrand adquirido'],
    ['Causa más común de trombocitosis', 'Reactiva: ferropenia, inflamación, cáncer, esplenectomía'],
    ['Mielofibrosis: frotis', 'Dacriocitos y leucoeritroblastosis; aspirado seco'],
    ['Tratamiento de la mielofibrosis', 'Ruxolitinib (anti-JAK); trasplante = único curativo'],
    ['Budd-Chiari en joven', 'Buscar JAK2 (NMP) y HPN']
  ],

  questions: [
    q({ id: 'mieloprolif-01', dif: 1, stem: 'Hombre de 54 años con fatiga, esplenomegalia y 186 000 leucocitos con mielocitos y basofilia. ¿Prueba confirmatoria?', opts: ['Mutación JAK2 V617F', 'PCR de BCR::ABL1 en sangre', 'Fosfatasa alcalina leucocitaria', 'Electroforesis de proteínas', 'Mutación de CALR exón 9'], ans: 1,
      exp: 'Leucocitosis con mielocitos, basofilia y esplenomegalia sugiere LMC; se confirma con PCR de BCR::ABL1 en sangre periférica (o FISH del cromosoma Filadelfia).', why: ['JAK2 V617F se busca en las neoplasias Filadelfia negativas como la policitemia vera; la basofilia y los mielocitos orientan a LMC.', '', 'La FAL leucocitaria baja apoya LMC frente a una reacción leucemoide, pero no confirma el diagnóstico.', 'La electroforesis de proteínas busca un componente monoclonal en el mieloma, no la translocación de la LMC.', 'CALR se busca en trombocitemia esencial y mielofibrosis JAK2 negativas, no en una leucocitosis con basofilia.'], ref: 'ELN 2020' }),
    q({ id: 'mieloprolif-02', dif: 1, stem: 'Tratamiento de primera línea de la LMC en fase crónica.', opts: ['Interferón alfa pegilado', 'Inhibidor de tirosina cinasa', 'Hidroxiurea indefinida', 'Quimioterapia de inducción 7+3', 'Trasplante alogénico de entrada'], ans: 1,
      exp: 'Los inhibidores de tirosina cinasa (imatinib, o de segunda generación como dasatinib o nilotinib) bloquean BCR::ABL1 y cambiaron la historia de la LMC: esperanza de vida casi normal.', why: ['El interferón fue el estándar antes de los ITC; hoy se reserva para casos especiales como el embarazo.', '', 'La hidroxiurea solo baja los leucocitos de forma transitoria mientras se confirma el diagnóstico; no elimina BCR::ABL1.', 'La inducción 7+3 es para la LMA; la LMC en fase crónica se controla con tratamiento oral dirigido.', 'El alotrasplante se reserva para la fase blástica o la resistencia a varios ITC, por su mortalidad.'], ref: 'ELN 2020' }),
    q({ id: 'mieloprolif-03', dif: 2, stem: 'Paciente con neumonía grave y 55 000 leucocitos con desviación izquierda. ¿Qué la distingue de una LMC?', opts: ['FAL leucocitaria alta', 'BCR::ABL1 positivo', 'Esplenomegalia masiva', 'Basofilia absoluta', 'Mielocitos en sangre periférica'], ans: 0,
      exp: 'Reacción leucemoide: fosfatasa alcalina leucocitaria (FAL) alta, sin basofilia y BCR::ABL1 negativo; se resuelve al tratar la infección. En la LMC la FAL es baja.', why: ['', 'El BCR::ABL1 positivo confirmaría LMC, no una reacción leucemoide.', 'La esplenomegalia masiva orienta a LMC o mielofibrosis; una neumonía no la explica.', 'La basofilia absoluta es típica de la LMC y casi no se ve en las reacciones leucemoides.', 'La desviación izquierda con mielocitos aparece tanto en la reacción leucemoide como en la LMC; no las distingue.'], ref: 'Hoffman' }),
    q({ id: 'mieloprolif-04', dif: 2, stem: 'Hombre de 58 años con rubicundez, prurito al bañarse con agua caliente, Hb 19.2 y esplenomegalia. ¿Qué esperas encontrar?', opts: ['EPO alta y carboxihemoglobina alta', 'EPO baja y JAK2 V617F positivo', 'EPO normal y BCR::ABL1 positivo', 'EPO normal y ferritina muy alta', 'EPO baja y mutación de CALR'], ans: 1,
      exp: 'Policitemia vera: EPO baja (la eritropoyesis es autónoma) y JAK2 V617F en ~95 %; casi todo el resto tiene mutación del exón 12 de JAK2.', why: ['Es el patrón de la policitemia secundaria del fumador; el prurito acuagénico y la esplenomegalia orientan a policitemia vera.', '', 'BCR::ABL1 define a la LMC, que cursa con leucocitosis y basofilia, no con Hb de 19.2 y prurito acuagénico.', 'La ferritina muy alta sugiere hemocromatosis, que no causa eritrocitosis; en la policitemia vera la ferritina suele estar baja.', 'CALR aparece en trombocitemia esencial y mielofibrosis, no en la policitemia vera, que es JAK2 positiva en ~95 %.'], ref: 'OMS 2022' }),
    q({ id: 'mieloprolif-05', dif: 2, stem: 'Tratamiento inicial de la policitemia vera de bajo riesgo.', opts: ['Hidroxiurea y aspirina en dosis baja', 'Flebotomía a Hto <45 % y aspirina', 'Flebotomía a Hto <55 % sin aspirina', 'Imatinib 400 mg al día', 'Warfarina y flebotomía a Hto <50 %'], ans: 1,
      exp: 'Bajo riesgo (menor de 60 años y sin trombosis): flebotomía para mantener el Hto menor de 45 % (CYTO-PV redujo eventos) y aspirina en dosis baja para todos sin contraindicación.', why: ['La hidroxiurea se agrega en alto riesgo, es decir, con 60 años o más o trombosis previa.', '', 'CYTO-PV mostró menos eventos con Hto menor de 45 % que entre 45 y 50 %, y la aspirina se da a todos sin contraindicación.', 'El imatinib es para la LMC con BCR::ABL1; no actúa en la policitemia vera, que depende de JAK2.', 'La anticoagulación se reserva para quien ya tuvo trombosis venosa; no es profilaxis en bajo riesgo.'], ref: 'Tefferi 2023' }),
    q({ id: 'mieloprolif-06', dif: 2, stem: 'Paciente con PV de 68 años con TVP previa. ¿Qué agregas a flebotomía y aspirina?', opts: ['Anagrelida', 'Hidroxiurea', 'Imatinib', 'Lenalidomida', 'Busulfán'], ans: 1,
      exp: 'Alto riesgo (60 años o más, o trombosis previa): a la flebotomía y la aspirina se agrega citorreducción con hidroxiurea (o interferón pegilado; ruxolitinib si hay intolerancia o resistencia).', why: ['La anagrelida solo baja las plaquetas y se usa en trombocitemia esencial; no controla el hematocrito en la policitemia vera.', '', 'El imatinib inhibe BCR::ABL1 en la LMC; no tiene eficacia en la policitemia vera JAK2 positiva.', 'La lenalidomida se usa en mieloma y SMD con del(5q), no para citorreducción en policitemia vera.', 'El busulfán se abandonó como primera línea por su riesgo de transformación leucémica y su toxicidad pulmonar.'], ref: 'ELN' }),
    q({ id: 'mieloprolif-07', dif: 2, stem: 'Fumador con EPOC, Hb 18.8, EPO alta, JAK2 negativo. ¿Diagnóstico?', opts: ['Policitemia vera', 'Policitemia secundaria', 'Leucemia mieloide crónica', 'Trombocitemia esencial', 'Policitemia relativa'], ans: 1,
      exp: 'EPOC y tabaquismo causan hipoxemia y carboxihemoglobina; la EPO alta con JAK2 negativo indica policitemia secundaria a hipoxia, no una neoplasia.', why: ['En la policitemia vera la EPO está baja y JAK2 suele ser positivo; aquí la EPO está alta.', '', 'La LMC da leucocitosis con basofilia y BCR::ABL1, no eritrocitosis con EPO alta.', 'La trombocitemia esencial eleva las plaquetas, no la hemoglobina, y no eleva la EPO.', 'La policitemia relativa se debe a menor volumen plasmático, con masa eritrocitaria y EPO normales.'], ref: 'OMS 2022' }),
    q({ id: 'mieloprolif-08', dif: 2, stem: 'Mujer con plaquetas de 680 000 y ferritina de 6. ¿Siguiente paso?', opts: ['Pedir JAK2 V617F y CALR', 'Dar hierro y repetir plaquetas', 'Iniciar hidroxiurea y aspirina', 'Aspirina en dosis baja indefinida', 'Aspirado y biopsia de médula'], ans: 1,
      exp: 'Trombocitosis reactiva por ferropenia: se repone hierro, se busca la causa de la pérdida (p. ej., sangrado digestivo o menstrual) y se repiten las plaquetas; si siguen altas, se estudia una NMP.', why: ['Con ferritina de 6 la trombocitosis es probablemente reactiva; las mutaciones se estudian si persiste tras reponer hierro.', '', 'La citorreducción es para neoplasias mieloproliferativas de alto riesgo, no para una trombocitosis reactiva.', 'La trombocitosis reactiva casi no causa trombosis, por lo que no justifica aspirina indefinida.', 'La médula se estudia si la trombocitosis persiste tras corregir la ferropenia, no como primer paso.'], ref: 'Hoffman' }),
    q({ id: 'mieloprolif-09', dif: 3, stem: 'Paciente con trombocitemia esencial y 1 600 000 plaquetas presenta epistaxis y equimosis. ¿Mecanismo?', opts: ['Disfunción plaquetaria por aspirina', 'Von Willebrand adquirido', 'Déficit de vitamina K', 'Coagulación intravascular diseminada', 'Hemofilia A adquirida'], ans: 1,
      exp: 'Con plaquetas muy altas (más de 1 millón), estas adsorben y degradan los multímeros grandes del FvW: Von Willebrand adquirido. Se mide la actividad del FvW y se evita la aspirina hasta bajar las plaquetas.', why: ['El caso no menciona aspirina, y con más de un millón de plaquetas el sangrado se explica por pérdida de multímeros del FvW.', '', 'El déficit de vitamina K prolonga el TP por menor síntesis de factores, sin relación con la cifra de plaquetas.', 'La CID consume plaquetas y fibrinógeno, lo contrario de una cifra de 1.6 millones de plaquetas.', 'La hemofilia A adquirida se debe a autoanticuerpos contra el factor VIII y no se asocia a trombocitosis extrema.'], ref: 'Hoffman' }),
    q({ id: 'mieloprolif-10', dif: 2, stem: 'Aspirado de médula "seco", dacriocitos, leucoeritroblastosis y esplenomegalia masiva. ¿Diagnóstico?', opts: ['Leucemia mieloide crónica', 'Mielofibrosis primaria', 'Anemia aplásica', 'Beta talasemia mayor', 'Leucemia de células peludas'], ans: 1,
      exp: 'Aspirado seco por fibrosis medular, dacriocitos y leucoeritroblastosis por hematopoyesis extramedular, con esplenomegalia masiva: mielofibrosis primaria. Se confirma con biopsia de médula (fibrosis por reticulina) y JAK2, CALR o MPL.', why: ['La LMC tiene leucocitosis con basofilia y aspirado celular; no causa médula seca con dacriocitos.', '', 'La anemia aplásica tiene médula vacía sin fibrosis, sin esplenomegalia ni leucoeritroblastosis.', 'La talasemia da microcitosis con dianocitos y hematopoyesis extramedular, pero su médula es hipercelular, no fibrótica.', 'También da aspirado seco y esplenomegalia, pero con pancitopenia, monocitopenia y células pilosas, sin leucoeritroblastosis.'], ref: 'OMS 2022' }),
    q({ id: 'mieloprolif-11', dif: 2, stem: 'Fármaco que reduce la esplenomegalia y los síntomas en mielofibrosis.', opts: ['Imatinib', 'Ruxolitinib', 'Talidomida con prednisona', 'Eritropoyetina', 'Anagrelida'], ans: 1,
      exp: 'El ruxolitinib inhibe JAK1/2 y reduce la esplenomegalia y los síntomas constitucionales de la mielofibrosis, aunque no la cura; el único tratamiento curativo es el trasplante alogénico.', why: ['El imatinib inhibe BCR::ABL1 en la LMC; no actúa sobre la vía JAK-STAT de la mielofibrosis.', '', 'La talidomida con prednisona puede mejorar la anemia de la mielofibrosis, pero no reduce el bazo como los inhibidores de JAK.', 'La eritropoyetina se usa para la anemia de la mielofibrosis con EPO baja y no reduce el bazo; incluso puede agrandarlo.', 'La anagrelida solo reduce las plaquetas en la trombocitemia esencial; no mejora el bazo ni los síntomas constitucionales.'], ref: 'NCCN' }),
    q({ id: 'mieloprolif-12', dif: 2, stem: 'Mujer de 32 años con síndrome de Budd-Chiari. ¿Qué estudios hematológicos pides?', opts: ['Ferritina y saturación de transferrina', 'JAK2 V617F y citometría para HPN', 'BCR::ABL1 por PCR y cariotipo en médula', 'Haptoglobina y Coombs directo', 'Electroforesis de hemoglobina'], ans: 1,
      exp: 'Las NMP (a veces ocultas) y la HPN son causas importantes de trombosis en sitios atípicos.', why: ['El perfil de hierro no identifica las causas mieloproliferativas ni la HPN, que son las que se buscan en una trombosis esplácnica.', '', 'La LMC rara vez causa trombosis esplácnica; las NMP asociadas a Budd-Chiari son las JAK2 positivas.', 'Documentan hemólisis y si es autoinmune, pero no confirman la HPN, que es Coombs negativa y se diagnostica por citometría.', 'La electroforesis busca hemoglobinopatías como la talasemia, que no son causa importante de Budd-Chiari.'], ref: 'Hoffman' }),
    q({ id: 'mieloprolif-13', dif: 2, stem: 'Efecto adverso típico del dasatinib.', opts: ['Derrame pleural', 'Edema periorbitario', 'Pancreatitis', 'Trombosis arterial', 'Fibrosis pulmonar'], ans: 0,
      exp: 'Dasatinib: derrame pleural (y, rara vez, hipertensión pulmonar); nilotinib: QT largo, pancreatitis y eventos vasculares; ponatinib: trombosis arterial; imatinib: edema periorbitario.', why: ['', 'El edema periorbitario es el efecto típico del imatinib; el dasatinib retiene líquido sobre todo en la pleura.', 'La elevación de lipasa y la pancreatitis se asocian al nilotinib, junto con QT largo e hiperglucemia.', 'La trombosis arterial es la toxicidad característica del ponatinib, que obliga a controlar los factores de riesgo cardiovascular.', 'La fibrosis pulmonar es la toxicidad típica de la bleomicina; la toxicidad pulmonar del dasatinib es sobre todo el derrame pleural.'], ref: 'ELN 2020' }),
    q({ id: 'mieloprolif-14', dif: 1, stem: 'Síntoma muy característico de la policitemia vera.', opts: ['Prurito tras baño caliente', 'Dolor óseo con lesiones líticas', 'Úlceras orales recurrentes', 'Fenómeno de Raynaud con el frío', 'Diarrea con rubor facial'], ans: 0,
      exp: 'Prurito acuagénico (tras el baño con agua caliente) por liberación de histamina de los basófilos: muy característico de la policitemia vera, junto con la eritromelalgia.', why: ['', 'El dolor óseo con lesiones líticas es típico del mieloma múltiple, no de la policitemia vera.', 'Las úlceras orales recurrentes orientan a lupus, Behçet o neutropenia, no a policitemia vera.', 'El fenómeno de Raynaud se asocia a esclerosis sistémica y crioglobulinas; la policitemia vera da eritromelalgia.', 'La diarrea con rubor facial sugiere síndrome carcinoide por liberación de serotonina, no policitemia vera.'], ref: 'Tefferi 2023' }),
    q({ id: 'mieloprolif-15', dif: 3, stem: 'LMC con 25% de blastos en sangre. ¿En qué fase está?', opts: ['Fase crónica', 'Fase acelerada', 'Fase blástica', 'Fase crónica de alto riesgo', 'Fase acelerada con evolución clonal'], ans: 2,
      exp: 'Con 20 % o más de blastos en sangre o médula (o infiltración blástica extramedular) la LMC está en fase blástica: se comporta como leucemia aguda, mieloide en ~70 % y linfoide en ~30 %. La OMS 2022 ya no reconoce fase acelerada; la ICC la mantiene con 10–19 % de blastos.', why: ['La fase crónica tiene menos de 10 % de blastos en sangre y médula; aquí hay 25 %.', 'La fase acelerada, que aún usa la ICC, se define por 10 a 19 % de blastos, no 25 %.', '', 'El riesgo Sokal o ELTS clasifica la fase crónica al diagnóstico; con 25 % de blastos ya no es fase crónica.', 'En la ICC, la evolución clonal o 10 a 19 % de blastos definen fase acelerada; con 20 % o más ya es fase blástica.'], ref: 'OMS' }),
    { topic: 'mieloprolif', subj: 'hemato', id: 'mieloprolif-16', dif: 3, stem: 'Hombre de 49 años con LMC en fase crónica que toma imatinib 400 mg al día desde hace 12 meses, con buen apego. Tiene edema periorbitario leve y calambres ocasionales. Bazo no palpable. Leucocitos 6,800/µL sin formas inmaduras, Hb 13.4 g/dL, plaquetas 210,000/µL. La PCR cuantitativa de BCR::ABL1 en escala internacional es de 0.06 % (a los 3 meses era 6 % y a los 6 meses, 0.8 %). ¿Cuál es la conducta?', opts: ['Suspender el imatinib por haber logrado respuesta molecular', 'Cambiar a dasatinib por respuesta subóptima', 'Continuar imatinib y PCR cuantitativa cada 3 meses', 'Aspirado de médula para buscar fase acelerada', 'Agregar interferón para lograr respuesta más profunda'], ans: 2,
      exp: 'A los 12 meses, BCR::ABL1 de 0.1 % o menos es respuesta molecular mayor: cumple la meta de ELN 2020 y la respuesta es óptima (también lo fueron los cortes de 3 y 6 meses). Se continúa el mismo inhibidor con PCR cada 3 meses, cuidando el apego y los efectos leves. Solo con respuesta profunda sostenida tras varios años se considera suspenderlo.', why: ['Suspender exige respuesta molecular profunda (0.01 % o menos) sostenida por años y varios años de tratamiento; lleva solo 12 meses.', 'Su respuesta es óptima: 0.06 % a los 12 meses cumple la meta de respuesta molecular mayor de 0.1 % o menos.', '', 'Con biometría normal y respuesta molecular mayor no hay sospecha de progresión; la médula se pide si falla la respuesta.', 'Agregar interferón no está indicado con respuesta óptima; en la LMC se reserva para casos especiales como el embarazo.'], ref: 'ELN 2020' },
    { topic: 'mieloprolif', subj: 'hemato', id: 'mieloprolif-17', dif: 3, stem: 'Mujer de 57 años con LMC en fase crónica. Perdió la respuesta a imatinib a los 2 años y cambió a dasatinib, pero 10 meses después la PCR de BCR::ABL1 subió de 0.5 % a 9 % con buen apego confirmado. Médula: 3 % de blastos, fase crónica. El análisis de mutaciones del dominio cinasa detecta T315I. No fuma; PA 122/76 mmHg, LDL 96 mg/dL. ¿Cuál es el tratamiento indicado?', opts: ['Nilotinib, inhibidor de segunda generación', 'Imatinib en dosis alta de 800 mg al día', 'Bosutinib, inhibidor de segunda generación', 'Ponatinib, inhibidor de tercera generación', 'Hidroxiurea con interferón alfa pegilado'], ans: 3,
      exp: 'Perdió la respuesta a dos inhibidores con buen apego, y la mutación T315I (el residuo “guardián” del bolsillo de ATP) hace inútiles a imatinib, dasatinib, nilotinib y bosutinib. El ponatinib está diseñado para inhibirla; como causa trombosis arterial, se controlan presión, lípidos y tabaco. El asciminib es otra opción, y el trasplante alogénico se considera si no responde.', why: ['La mutación T315I da resistencia a imatinib, dasatinib, nilotinib y bosutinib; el nilotinib no la supera.', 'Subir el imatinib no supera la T315I, que impide la unión de los inhibidores de primera y segunda generación.', 'El bosutinib tampoco actúa contra la T315I; sirve ante otras mutaciones o intolerancia a otros inhibidores.', '', 'Hidroxiurea e interferón solo controlan las cifras; no inhiben BCR::ABL1 ni evitan la progresión a fase blástica.'], ref: 'ELN 2020' },
    { topic: 'mieloprolif', subj: 'hemato', id: 'mieloprolif-18', dif: 3, stem: 'Hombre de 44 años, no fumador, con cefalea, rubicundez y prurito después de bañarse con agua caliente. No usa testosterona ni iSGLT2; no ronca ni tiene apneas. Bazo palpable a 2 cm del reborde costal. SpO₂ 98 % en reposo. Hb 19.4 g/dL, Hto 58 %, leucocitos 8,900/µL, plaquetas 310,000/µL. Eritropoyetina sérica baja. La mutación JAK2 V617F es negativa. Ecografía renal normal. ¿Cuál es el siguiente paso diagnóstico?', opts: ['Buscar mutaciones del exón 12 de JAK2', 'Buscar mutación de CALR en el exón 9', 'PCR de BCR::ABL1 en sangre periférica', 'Polisomnografía para descartar apnea del sueño', 'Repetir la eritropoyetina sérica en 3 meses'], ans: 0,
      exp: 'Eritrocitosis con EPO baja, prurito acuagénico y esplenomegalia es policitemia vera hasta demostrar lo contrario. JAK2 V617F está en cerca del 95 %; casi todo el resto tiene mutaciones del exón 12 de JAK2, que suelen dar eritrocitosis aislada como la suya. Un V617F negativo no descarta la enfermedad.', why: ['', 'CALR se busca en trombocitemia esencial y mielofibrosis JAK2 negativas; no aparece en la policitemia vera.', 'BCR::ABL1 se busca ante leucocitosis con basofilia; aquí los leucocitos y las plaquetas son normales y domina la eritrocitosis.', 'La apnea causa policitemia secundaria con EPO normal o alta; aquí la EPO baja indica producción autónoma.', 'La EPO baja ya orienta a policitemia vera; repetirla retrasa el diagnóstico de una eritrocitosis con alto riesgo de trombosis.'], ref: 'OMS 2022 · Tefferi 2023' },
    { topic: 'mieloprolif', subj: 'hemato', id: 'mieloprolif-19', dif: 2, stem: 'Mujer de 45 años con ardor y enrojecimiento intermitentes en los dedos de los pies, que empeoran con el calor y mejoran con agua fría. Sin trombosis ni sangrados previos; no fuma. Plaquetas de 720,000/µL persistentes por 6 meses, Hb 13.6 g/dL, leucocitos 7,400/µL. Ferritina 85 ng/mL, PCR normal. Mutación de CALR positiva, JAK2 V617F y BCR::ABL1 negativos. Médula con megacariocitos grandes, sin fibrosis. ¿Cuál es el tratamiento inicial?', opts: ['Hidroxiurea para llevar las plaquetas a menos de 400,000', 'Anagrelida para reducir la cifra de plaquetas', 'Anticoagulación con warfarina indefinida', 'Plaquetoféresis seguida de hidroxiurea', 'Aspirina en dosis baja de 81 a 100 mg al día'], ans: 4,
      exp: 'Tiene trombocitemia esencial (plaquetas altas persistentes, ferritina y PCR normales, CALR y megacariocitos grandes) de bajo riesgo: 45 años y sin trombosis, así que no lleva citorreducción. Su ardor y rojez distal es eritromelalgia, isquemia microvascular por plaquetas activadas, que responde de forma característica a la aspirina en dosis baja. Con menos de 1 millón de plaquetas no hay von Willebrand adquirido que la contraindique.', why: ['La hidroxiurea se reserva para alto riesgo, con trombosis previa o más de 60 años; ella tiene 45 años y no ha tenido trombosis.', 'La anagrelida también es citorreducción para alto riesgo; en bajo riesgo solo se trata el síntoma microvascular.', 'La anticoagulación es para quien ya tuvo trombosis venosa; como profilaxis primaria aumenta el sangrado sin beneficio.', 'La plaquetoféresis se usa en urgencias por trombosis o sangrado graves con trombocitosis extrema, no en una eritromelalgia.', ''], ref: 'Harrison 21e · OMS 2022' },
    { topic: 'mieloprolif', subj: 'hemato', id: 'mieloprolif-20', dif: 3, stem: 'Mujer de 67 años con antecedente de cáncer de mama tratado hace 8 años, ahora con 2 meses de dolor lumbar y costal y fatiga. Sin esplenomegalia ni hepatomegalia. Hb 8.6 g/dL, leucocitos 11,200/µL con mielocitos, metamielocitos y eritroblastos circulantes, dacriocitos y plaquetas 92,000/µL. Fosfatasa alcalina sérica 610 U/L, calcio 10.9 mg/dL. El aspirado de médula sale seco. ¿Cuál es el diagnóstico más probable?', opts: ['Mielofibrosis primaria con mutación de JAK2', 'Infiltración metastásica de la médula ósea', 'Leucemia mieloide crónica en fase acelerada', 'Síndrome mielodisplásico con fibrosis de la médula', 'Mieloma múltiple con lesiones líticas'], ans: 1,
      exp: 'Leucoeritroblastosis (precursores mieloides y eritroblastos en sangre) con dacriocitos y aspirado seco indica una médula ocupada o fibrosada. Sin esplenomegalia, con cáncer de mama previo, dolor óseo, fosfatasa alcalina alta e hipercalcemia, la causa es una infiltración metastásica (mieloptisis), no una mielofibrosis primaria. Se confirma con biopsia de médula.', why: ['La mielofibrosis primaria da la misma sangre, pero casi siempre con esplenomegalia por hematopoyesis extramedular; aquí no hay bazo y sí cáncer previo.', '', 'La LMC tiene leucocitosis importante con basofilia y bazo grande; aquí hay 11,200 leucocitos sin esplenomegalia.', 'El SMD con fibrosis da citopenias con displasia, pero no explica el dolor óseo, la fosfatasa alcalina alta ni la hipercalcemia.', 'El mieloma da dolor óseo e hipercalcemia, pero rara vez leucoeritroblastosis con dacriocitos, y sus lesiones líticas no elevan la fosfatasa alcalina.'], ref: 'Harrison 21e' },
    { topic: 'mieloprolif', subj: 'hemato', id: 'mieloprolif-21', dif: 3, stem: 'Hombre de 52 años con policitemia vera JAK2 positiva, sin trombosis previas, en tratamiento con aspirina 100 mg y flebotomías desde hace 1 año. Está asintomático, sin sangrado; sangre oculta en heces negativa y colonoscopia de hace 1 año normal. Hb 14.1 g/dL, Hto 43 %, VCM 72 fL, plaquetas 480,000/µL. Ferritina 7 ng/mL. ¿Cuál es la conducta más adecuada?', opts: ['Hierro oral diario hasta normalizar la ferritina', 'Hierro IV y suspender las flebotomías', 'Seguir flebotomías a Hto <45 % sin dar hierro', 'Agregar hidroxiurea y suspender las flebotomías', 'Cambiar la aspirina por clopidogrel'], ans: 2,
      exp: 'En la policitemia vera, la ferropenia que inducen las flebotomías es esperada y útil: limita la producción de eritrocitos del clon JAK2. Dar hierro hace que el hematocrito suba rápido y obliga a más flebotomías. Descartado el sangrado digestivo, se siguen las flebotomías para mantener el Hto menor de 45 % y la aspirina, sin hierro.', why: ['El hierro reactiva de inmediato la producción de eritrocitos del clon y obliga a más flebotomías; aquí la ferropenia es esperada y útil.', 'Suspender las flebotomías y dar hierro dispararía el hematocrito y el riesgo de trombosis.', '', 'La hidroxiurea es para alto riesgo o mala tolerancia a las flebotomías; él tiene 52 años, sin trombosis, y está asintomático.', 'No hay sangrado ni intolerancia que justifique cambiar la aspirina, que es el antiplaquetario estándar en la policitemia vera.'], ref: 'Tefferi 2023 · Harrison 21e' },
    { topic: 'mieloprolif', subj: 'hemato', id: 'mieloprolif-22', dif: 2, stem: 'Hombre de 66 años con 6 meses de fatiga, sudoración nocturna, pérdida de 8 kg y llenura temprana. Bazo palpable hasta la fosa ilíaca izquierda; sin estigmas de hepatopatía. Hb 8.9 g/dL, leucocitos 13,500/µL con mielocitos y eritroblastos circulantes, dacriocitos abundantes, plaquetas 160,000/µL. BCR::ABL1 negativo; mutación de CALR positiva. El aspirado sale seco y la biopsia muestra fibrosis reticulínica grado 3 con megacariocitos atípicos agrupados. ¿Qué mecanismo explica su esplenomegalia masiva?', opts: ['Hematopoyesis extramedular por la médula fibrosada', 'Congestión esplénica por hipertensión portal', 'Secuestro y destrucción de eritrocitos por anticuerpos', 'Infiltración del bazo por blastos de leucemia aguda', 'Hiperplasia de la pulpa blanca por linfocitos B clonales'], ans: 0,
      exp: 'Los megacariocitos clonales liberan factores de crecimiento (PDGF, TGF-β) que activan a los fibroblastos y fibrosan la médula. Sin espacio en la médula, la hematopoyesis se muda al bazo y al hígado: esplenomegalia masiva, con dacriocitos y precursores inmaduros en sangre (leucoeritroblastosis). El ruxolitinib reduce el bazo, pero solo el trasplante alogénico cura.', why: ['', 'No hay datos de hepatopatía; en la mielofibrosis el bazo crece sobre todo porque fabrica sangre, no por congestión.', 'La hemólisis autoinmune agranda el bazo de forma moderada, con esferocitos y Coombs positivo, no con dacriocitos y médula fibrosada.', 'No hay blastos circulantes que sugieran transformación a leucemia aguda; los precursores son mielocitos y eritroblastos.', 'Los linfocitos B clonales infiltran el bazo en la LLC o la zona marginal, no en una neoplasia mieloide CALR positiva.'], ref: 'Harrison 21e · OMS 2022' }
  ],

  cases: [
    { id: 'g-mieloprolif', topic: 'mieloprolif', subj: 'hemato',
      title: 'La sangre espesa', place: 'Urgencias',
      patient: { name: 'Don Héctor', age: 64, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#FF8FD0' },
      intro: 'Cefalea, mareo y ardor en las manos. Rubicundez facial. Prurito después de bañarse. Debilidad súbita del brazo derecho hace 2 horas.',
      extra: { label: 'Hto', unit: '%' },
      start: { FC: 88, PAS: 162, PAD: 94, SpO2: 96, FR: 16, X: 61 },
      nodes: [
        { tag: 'Llegada', ecg: 'normal',
          text: 'Hb 20.4, Hto 61%, plaquetas 640 000. TC: infarto pequeño; se activa el código cerebral.',
          q: '¿Qué medida hematológica urgente agregas?',
          A: { t: 'Flebotomía o eritroaféresis con reposición de volumen', ok: true, res: 'Hto baja a 52%.', vit: { X: 52 } },
          B: { t: 'Hidroxiurea 2 g/día para bajar las plaquetas', ok: false, res: 'La hidroxiurea tarda días a semanas en actuar; el Hto sigue en 61% y el infarto progresa.' },
          why: 'Hiperviscosidad por PV: reducir el hematocrito.' },
        { tag: 'Estudio', ecg: 'normal',
          text: 'SpO2 normal, no fuma.',
          q: '¿Qué pides para confirmar?',
          A: { t: 'JAK2 V617F y EPO sérica', ok: true, res: 'JAK2 positivo, EPO baja: policitemia vera.' },
          B: { t: 'CALR y MPL en sangre periférica', ok: false, res: 'Negativos: CALR y MPL no ocurren en la PV; faltó buscar JAK2.' },
          why: 'PV: JAK2 + EPO baja.' },
        { tag: 'Tratamiento', ecg: 'normal', vit: { FC: 78, PAS: 138, PAD: 82, X: 46 },
          text: '64 años y ya tuvo una trombosis.',
          q: '¿Qué indicas a largo plazo?',
          A: { t: 'Flebotomías a Hto <45%, aspirina e hidroxiurea', ok: true, res: 'Sin nuevos eventos al año.', vit: { X: 43 } },
          B: { t: 'Flebotomías a Hto <45%, aspirina e hidroxiurea si recae', ok: false, res: 'Alto riesgo sin citorreducción: nueva trombosis.' },
          why: 'PV de alto riesgo (≥60 años o trombosis): citorreducción.' }
      ] }
  ],

  algos: {
    citosis: {
      title: 'Citosis: ¿reactiva o mieloproliferativa?', topics: ['mieloprolif'], start: 'que',
      nodes: {
        que: { q: '¿Qué línea está alta?', opts: [{ t: 'Leucocitos con desviación izquierda', go: 'leu' }, { t: 'Hemoglobina/hematocrito', go: 'hb' }, { t: 'Plaquetas', go: 'plq' }] },
        leu: { q: '¿Basofilia y esplenomegalia?', opts: [{ t: 'Sí', go: 'lmc' }, { t: 'No; infección grave', go: 'leucemoide' }] },
        hb: { q: 'EPO sérica:', opts: [{ t: 'Baja', go: 'pv' }, { t: 'Alta o normal', go: 'sec' }] },
        plq: { q: '¿Ferropenia, inflamación, cáncer o esplenectomía?', opts: [{ t: 'Sí', go: 'reac' }, { t: 'No, persistente', go: 'te' }] },
        lmc: { end: 'LMC: PCR de BCR::ABL1', d: 'Confirma y trata con imatinib.' },
        leucemoide: { end: 'Reacción leucemoide', d: 'FAL alta, sin basofilia. Trata la causa.' },
        pv: { end: 'Policitemia vera probable: JAK2', d: 'Flebotomía a Hto <45% + aspirina; hidroxiurea si alto riesgo.' },
        sec: { end: 'Policitemia secundaria', d: 'Hipoxia (EPOC, apnea, altura, tabaco), tumor renal, testosterona.' },
        reac: { end: 'Trombocitosis reactiva', d: 'Trata la causa y repite.' },
        te: { end: 'Trombocitemia esencial probable', d: 'JAK2, CALR, MPL; médula. Aspirina ± hidroxiurea.' }
      },
      cases: [
        { t: 'Don Rubén con 186 000 leucocitos y bazo grande.', data: [['Basófilos', '6%'], ['Bazo', '8 cm']], path: { que: 0, leu: 0 }, end: 'lmc' },
        { t: 'Hombre con prurito acuagénico y Hb 19.2.', data: [['EPO', 'Baja'], ['SpO2', '97%']], path: { que: 1, hb: 0 }, end: 'pv' },
        { t: 'Hombre que usa testosterona inyectable.', data: [['Hb', '18.6'], ['EPO', 'Normal-alta']], path: { que: 1, hb: 1 }, end: 'sec' },
        { t: 'Mujer con menorragia y plaquetas de 680 000.', data: [['Ferritina', '6']], path: { que: 2, plq: 0 }, end: 'reac' },
        { t: 'Paciente séptico con 48 000 leucocitos.', data: [['Basófilos', 'Normales'], ['Bazo', 'Normal']], path: { que: 0, leu: 1 }, end: 'leucemoide' }
      ]
    }
  }
};
