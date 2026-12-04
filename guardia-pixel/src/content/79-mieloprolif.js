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
          { v: { k: 'vs', a: 'Neoplasia', b: 'Lo que sobra · gen', rows: [['LMC', 'Granulocitos en todas sus etapas', 'BCR::ABL1 (Filadelfia)'], ['Policitemia vera', 'Eritrocitos (también leucos y plaquetas)', 'JAK2 V617F (95%)'], ['Trombocitemia esencial', 'Plaquetas', 'JAK2, CALR o MPL'], ['Mielofibrosis primaria', 'Fibrosis de la médula', 'JAK2, CALR o MPL']] },
            say: 'Las cuatro neoplasias clásicas. La leucemia mieloide crónica produce granulocitos en todas sus etapas y tiene el cromosoma Filadelfia, BCR ABL uno. Las otras tres son Filadelfia negativas y casi siempre tienen mutaciones que activan la vía JAK: la policitemia vera produce de más eritrocitos, con JAK dos en noventa y cinco por ciento; la trombocitemia esencial, plaquetas; y la mielofibrosis primaria llena la médula de fibrosis.' }
        ] },
        { ch: 'Leucemia mieloide crónica', sc: [
          { v: { k: 'list', t: 'LMC', items: ['Translocación 9;22: BCR::ABL1', 'Tirosina cinasa siempre encendida', 'Leucocitosis con mielocitos, basófilos, eosinófilos', 'Esplenomegalia', 'Fases: crónica, acelerada, blástica'] },
            say: 'La leucemia mieloide crónica nace de la translocación entre los cromosomas nueve y veintidós: el cromosoma Filadelfia, que fusiona BCR con ABL uno y crea una tirosina cinasa siempre encendida. Da leucocitosis con mielocitos, metamielocitos, basófilos y eosinófilos, y esplenomegalia. Sin tratamiento pasa de fase crónica a acelerada y a crisis blástica, que se comporta como leucemia aguda.' },
          { v: { k: 'vs', a: 'LMC', b: 'Reacción leucemoide', rows: [['Basófilos', 'Altos', 'Normales'], ['Fosfatasa alcalina leucocitaria', 'Baja', 'Alta'], ['Causa', 'BCR::ABL1', 'Infección grave, inflamación'], ['Bazo', 'Muy grande', 'Normal']] },
            say: 'Diferénciala de la reacción leucemoide, que es una leucocitosis por infección grave. La leucemia mieloide crónica tiene basófilos altos, fosfatasa alcalina leucocitaria baja, bazo grande y BCR ABL positivo. La reacción leucemoide tiene la fosfatasa alta y desaparece al tratar la causa.' },
          { v: { k: 'flow', t: 'Diagnóstico y tratamiento', steps: ['PCR de BCR::ABL1 en sangre (o FISH)', 'Médula: fase y cariotipo', 'Inhibidor de tirosina cinasa: imatinib', 'Segunda generación: dasatinib, nilotinib', 'Seguir con PCR cuantitativa'] },
            say: 'Se confirma con PCR de BCR ABL uno en sangre periférica, y la médula define la fase. El tratamiento es un inhibidor de tirosina cinasa: imatinib, o los de segunda generación dasatinib y nilotinib. Se sigue con PCR cuantitativa; la meta es la respuesta molecular mayor. Con esto, la esperanza de vida es casi normal.' },
          { v: { k: 'quiz', q: 'Don Rubén: 186 000 leucocitos con basófilos y bazo grande. ¿Qué prueba confirma?', opts: ['Biopsia de bazo', 'PCR de BCR::ABL1', 'JAK2 V617F'], a: 1 },
            say: 'Pausa. Don Rubén tiene leucocitosis con todas las etapas de maduración, basófilos y esplenomegalia. ¿Qué prueba confirma el diagnóstico?',
            exp: 'PCR de BCR ABL uno, que además sirve como línea basal para seguir la respuesta al imatinib. JAK dos es para las neoplasias Filadelfia negativas.' }
        ] },
        { ch: 'Policitemia vera', sc: [
          { v: { k: 'list', t: 'Clínica', items: ['Hb mayor de 16.5 (H) o 16 (M)', 'Prurito con el baño de agua caliente', 'Eritromelalgia: ardor y rojez de manos y pies', 'Cefalea, rubicundez, esplenomegalia', 'Trombosis: Budd-Chiari, IAM, EVC'] },
            say: 'La policitemia vera da hemoglobina mayor de dieciséis punto cinco en hombres o dieciséis en mujeres, rubicundez, cefalea y esplenomegalia. Dos pistas muy típicas: prurito después del baño con agua caliente, por liberación de histamina de los basófilos, y eritromelalgia, ardor y enrojecimiento de manos y pies que mejora con aspirina. El gran riesgo es la trombosis, incluso en sitios raros como las venas hepáticas.' },
          { v: { k: 'vs', a: 'Policitemia vera', b: 'Policitemia secundaria', rows: [['EPO', 'Baja', 'Alta'], ['JAK2', 'Positivo', 'Negativo'], ['Causa', 'Clonal', 'EPOC, apnea, altura, tabaco, tumor renal, testosterona'], ['Leucos y plaquetas', 'También altos', 'Normales']] },
            say: 'Lo primero es distinguirla de la policitemia secundaria. En la vera la eritropoyetina está baja, porque la médula produce sola, y JAK dos es positivo; además suben leucocitos y plaquetas. En la secundaria la eritropoyetina está alta por hipoxia, como en EPOC, apnea del sueño, altura y tabaco, o por un tumor renal, o por testosterona exógena.' },
          { v: { k: 'flow', t: 'Tratamiento', steps: ['Flebotomías: hematocrito menor de 45%', 'Aspirina en dosis baja', 'Alto riesgo (60 o más o trombosis previa): hidroxiurea', 'Alternativas: interferón, ruxolitinib', 'Controlar factores cardiovasculares'] },
            say: 'El tratamiento: flebotomías para mantener el hematocrito por debajo de cuarenta y cinco por ciento, lo que reduce trombosis y muerte, más aspirina en dosis baja. Si el paciente es de alto riesgo, con sesenta años o más o una trombosis previa, se agrega citorreducción con hidroxiurea; las alternativas son interferón pegilado o ruxolitinib.' },
          { v: { k: 'quiz', q: 'Fumador con EPOC, Hb 18.5, EPO alta, JAK2 negativo. ¿Qué es?', opts: ['Policitemia vera', 'Policitemia secundaria por hipoxia', 'Trombocitemia esencial'], a: 1 },
            say: 'Pausa. Un fumador con EPOC tiene hemoglobina de dieciocho punto cinco, eritropoyetina alta y JAK dos negativo. ¿Qué es?',
            exp: 'Policitemia secundaria por hipoxia. La eritropoyetina alta indica que la médula responde a un estímulo; en la policitemia vera estaría baja. Se trata la causa: dejar de fumar y oxígeno si hay hipoxemia.' }
        ] },
        { ch: 'Trombocitemia y mielofibrosis', sc: [
          { v: { k: 'list', t: 'Trombocitemia esencial', items: ['Plaquetas 450 000 o más persistentes', 'Descartar reactiva: ferropenia, inflamación, esplenectomía', 'JAK2, CALR o MPL', 'Trombosis y, con más de 1 millón, sangrado', 'Aspirina; hidroxiurea si alto riesgo'] },
            say: 'La trombocitemia esencial tiene plaquetas de cuatrocientos cincuenta mil o más de forma persistente. Antes hay que descartar trombocitosis reactiva, que es mucho más común: ferropenia, inflamación, infección o falta de bazo. Tiene JAK dos, CALR o MPL. Da trombosis, y con más de un millón de plaquetas, paradójicamente sangrado, porque se consume el factor de von Willebrand. Se trata con aspirina y, en alto riesgo, hidroxiurea.' },
          { v: { k: 'list', t: 'Mielofibrosis primaria', items: ['Médula fibrosa: aspirado seco', 'Dacriocitos y leucoeritroblastosis', 'Esplenomegalia masiva (hematopoyesis extramedular)', 'Anemia, síntomas constitucionales', 'Ruxolitinib; trasplante el único curativo'] },
            say: 'En la mielofibrosis primaria la médula se llena de fibras y el aspirado sale seco. Las células salen deformadas en forma de lágrima, los dacriocitos, y aparecen formas inmaduras de las dos series en sangre, la leucoeritroblastosis. La hematopoyesis se muda al bazo, que crece de forma masiva. El ruxolitinib, inhibidor de JAK, reduce el bazo y los síntomas, y el trasplante alogénico es el único tratamiento curativo.' },
          { v: { k: 'tip', kind: 'trap', t: 'Plaquetas altas: lo más común es reactivo (ferropenia, inflamación, cáncer, esplenectomía), no trombocitemia esencial.' },
            say: 'Trampa: ver plaquetas altas y pensar de inmediato en trombocitemia esencial. Lo más común es la trombocitosis reactiva por ferropenia, inflamación, cáncer o esplenectomía. Primero mide ferritina y proteína C reactiva.' }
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
<li>Secundaria (EPO alta): EPOC, apnea, altura, tabaco, cardiopatía cianógena, tumores (renal, hepatocarcinoma), <b>testosterona</b>, iSGLT2. Relativa: deshidratación.</li>
<li>Tratamiento: <b>flebotomía a Hto &lt;45 %</b> (CYTO-PV) + <b>aspirina en dosis baja</b>. Alto riesgo (≥60 años o trombosis): <b>hidroxiurea</b> (o interferón pegilado; ruxolitinib si intolerancia/resistencia).</li>
</ul>` },
        { h: 'Trombocitemia esencial y mielofibrosis', html: `
<ul>
<li><b>Trombocitemia esencial</b>: plaquetas ≥450 000 persistentes; JAK2, CALR o MPL; médula con megacariocitos grandes. <b>Descartar trombocitosis reactiva</b> (ferropenia, infección, inflamación, cáncer, esplenectomía, hemorragia) y otras NMP. Riesgo: trombosis; con &gt;1 000 000, <b>von Willebrand adquirido</b> (sangrado). Tratamiento: aspirina (bajo riesgo); hidroxiurea o anagrelida en alto riesgo (edad &gt;60, trombosis, JAK2).</li>
<li><b>Mielofibrosis primaria</b>: fibrosis reticulínica/colágena, <b>aspirado seco</b>, <b>dacriocitos</b>, <b>leucoeritroblastosis</b>, esplenomegalia masiva por hematopoyesis extramedular, anemia, síntomas B. Pronóstico con DIPSS. Tratamiento: <b>ruxolitinib</b> (u otros inhibidores de JAK: fedratinib, momelotinib si hay anemia); <b>trasplante alogénico</b> = único curativo.</li>
</ul>` },
        { h: 'Diferencial de las citosis', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Hallazgo</th><th>Piensa primero</th><th>Luego</th></tr>
<tr><td>Leucocitosis con desviación izquierda</td><td>Infección, esteroides, reacción leucemoide</td><td>LMC si hay basofilia y bazo: BCR::ABL1</td></tr>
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
        'ELN 2020 para LMC: meta de respuesta molecular mayor (BCR::ABL1 ≤0.1%) a los 12 meses; algunos pacientes en respuesta profunda y sostenida pueden suspender el inhibidor bajo vigilancia.',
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
      exp: 'Con 20 % o más de blastos en sangre o médula (o infiltración blástica extramedular) la LMC está en fase blástica: se comporta como leucemia aguda, mieloide en ~70 % y linfoide en ~30 %. La OMS 2022 ya no reconoce fase acelerada; la ICC la mantiene con 10–19 % de blastos.', why: ['La fase crónica tiene menos de 10 % de blastos en sangre y médula; aquí hay 25 %.', 'La fase acelerada, que aún usa la ICC, se define por 10 a 19 % de blastos, no 25 %.', '', 'El riesgo Sokal o ELTS clasifica la fase crónica al diagnóstico; con 25 % de blastos ya no es fase crónica.', 'En la ICC, la evolución clonal o 10 a 19 % de blastos definen fase acelerada; con 20 % o más ya es fase blástica.'], ref: 'OMS' })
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
