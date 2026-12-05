// Tema 18 · Leucemias agudas y síndrome mielodisplásico (Hematología, semana 7)
const T = { topic: 'leucemias', subj: 'hemato' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    leucemias: {
      hook: 'Pancitopenia con blastos: es una leucemia aguda hasta demostrar lo contrario. Distingue LMA de LLA, reconoce la LPA (urgencia por CID) y el SMD del adulto mayor.',
      compare: ['lma-lla'],
      nn: [['acute-leukemia', 'Acute Leukemia'], ['acute-myelogenous-leukemia', 'Acute Myelogenous Leukemia'], ['acute-lymphoblastic-leukemia', 'Acute Lymphoblastic Leukemia']],
      yt: 'acute leukemia AML ALL',
      anim: 'leucemias',
      video: [
        { ch: 'De la médula a la sangre', sc: [
          { v: { k: 'title', t: 'Leucemias agudas y SMD', s: 'Tema 18 · Hematología' },
            say: 'Bienvenido a la guardia de hematología. En este video vas a reconocer una leucemia aguda y a distinguir la mieloide de la linfoblástica. También vas a actuar rápido ante la leucemia promielocítica y a entender el síndrome mielodisplásico.' },
          { v: { k: 'case', t: 'Consulta de urgencias', p: { name: 'Rosa', age: 67, sex: 'M', skin: '#D9A07A', hair: '#8C8C96', gown: '#7FC8A9' }, text: 'Tres semanas de fatiga, fiebre y moretones. Hb 7.2, leucocitos 2,300, plaquetas 21,000. En el frotis hay blastos.', vit: { FC: '108', Temp: '38.4 °C', SpO2: '97%' } },
            say: 'Conoce a Rosa, de sesenta y siete años. Lleva tres semanas con cansancio, fiebre y moretones. Su biometría muestra anemia, leucocitos bajos y plaquetas muy bajas, y en el frotis aparecen blastos. Antes de ponerle nombre, entremos a su médula.' },
          { v: { k: 'anim', id: 'leucemias', step: 0 },
            say: 'Así funciona una médula sana. La célula madre se divide y madura en tres líneas: eritrocitos que llevan oxígeno, neutrófilos que combaten infecciones y megacariocitos que liberan plaquetas. Solo las células maduras salen a la sangre.' },
          { v: { k: 'anim', id: 'leucemias', step: 2 },
            say: 'En la leucemia aguda, un clon de blastos pierde la capacidad de madurar y se multiplica sin control. Llena la médula y desplaza a las células normales. Por eso el cuadro es de falla medular: anemia con fatiga, neutropenia con infecciones y trombocitopenia con sangrado.' },
          { v: { k: 'predict', q: 'Los leucocitos de Rosa están en 2,300, bajos. ¿Eso descarta una leucemia?', opts: ['Sí: faltan leucocitos', 'No: cuentan los blastos', 'Sí: sería una aplasia'], a: 1,
              then: { k: 'range', t: 'Leucocitos en la leucemia aguda', unit: '/µL', min: 0, max: 200000,
                bands: [[4000, 'Bajos', 'info'], [11000, 'Normales', 'ok'], [100000, 'Altos', 'warn'], [200000, 'Hiperleucocitosis', 'bad']],
                stops: [2300, 150000, 7000, 2300] } },
            say: 'Predice. Los leucocitos de Rosa están bajos, en dos mil trescientos. ¿Eso descarta una leucemia?',
            exp: 'No la descarta: lo que define a la leucemia son los blastos, no el número de leucocitos. Si los blastos salen en masa a la sangre, los leucocitos pueden pasar de cien mil. Si se quedan en la médula, la cuenta total puede ser normal. O puede estar baja, como la de Rosa, porque los blastos desplazaron a los leucocitos sanos. En los tres casos hay falla medular, y por eso Rosa tiene anemia y plaquetas bajas.' },
          { v: { k: 'range', t: 'Blastos en la médula', unit: '%', min: 0, max: 100,
              bands: [[5, 'Normal', 'ok', 1], [20, 'SMD, blastos altos', 'warn', 1], [100, 'Leucemia aguda', 'bad']],
              stops: [2, 12, 30, 60] },
            say: 'El número que decide es el porcentaje de blastos en la médula: en una médula sana son menos del cinco por ciento. Del cinco al diecinueve por ciento, con citopenias y displasia, es un síndrome mielodisplásico con exceso de blastos. Con veinte por ciento o más, en la médula o en la sangre, ya es leucemia aguda. La médula de Rosa tiene sesenta por ciento de blastos: es una leucemia aguda. Hay excepciones: con ciertas translocaciones, como la quince diecisiete, se diagnostica con menos; para el examen, recuerda veinte por ciento.' }
        ] },
        { ch: 'Mieloide o linfoblástica', sc: [
          { v: { k: 'flow', t: 'Confirmar el diagnóstico', steps: ['BH y frotis: blastos', 'Aspirado y biopsia de médula', 'Citometría: mieloide o linfoide', 'Citogenética y molecular', 'Riesgo ELN 2022 → tratamiento'] },
            say: 'El camino diagnóstico es siempre el mismo. Biometría y frotis para ver blastos. Aspirado y biopsia de médula. Citometría de flujo para saber si son mieloides o linfoides. Y citogenética con biología molecular, que definen el riesgo y el tratamiento.' },
          { v: { k: 'vs', cmp: 'lma-lla', rows: [0, 1, 2, 3] },
            say: 'Compara las dos. La mieloide aguda es del adulto, con mediana cercana a los setenta años. Es mieloperoxidasa positiva y puede tener bastones de Auer. La linfoblástica es la leucemia más común en niños, con blastos TdT positivos. Las monocíticas infiltran encías y piel; la linfoblástica, sistema nervioso y testículo.' },
          { v: { k: 'quiz', q: 'Niño de 4 años con dolor óseo y hepatoesplenomegalia. Blastos TdT+, CD10+, CD19+. ¿Diagnóstico?', opts: ['LMA monocítica', 'LLA de precursores B', 'LLA de precursores T'], a: 1 },
            say: 'Pausa. Un niño de cuatro años con dolor óseo, hepatoesplenomegalia y blastos TdT positivos, CD diez y CD diecinueve positivos. ¿Cuál es el diagnóstico?',
            exp: 'Leucemia linfoblástica aguda de precursores B. La TdT marca blastos linfoides inmaduros, y el CD diez con el CD diecinueve indican estirpe B. Es la leucemia más común de la infancia.' }
        ] },
        { ch: 'LPA: la leucemia que sangra', sc: [
          { v: { k: 'case', t: 'Encías que no paran', p: { name: 'Andrés', age: 38, sex: 'H', skin: '#C98E66', hair: '#1A1412', gown: '#FF8FD0' }, text: 'Gingivorragia y equimosis. Plaquetas 16,000, fibrinógeno 88, TP y TTPa largos, dímero D alto. Promielocitos con muchos bastones de Auer.', vit: { FC: '104', PA: '118/70' } },
            say: 'Ahora conoce a Andrés, de treinta y ocho años. Le sangran las encías y tiene moretones. Tiene plaquetas muy bajas, fibrinógeno bajo, tiempos de coagulación prolongados y dímero D alto. En el frotis hay promielocitos llenos de bastones de Auer.' },
          { v: { k: 'anim', id: 'leucemias', step: 3 },
            say: 'Es una leucemia promielocítica aguda, con la translocación quince diecisiete que forma el gen de fusión PML RARA. Los promielocitos liberan procoagulantes y activan la fibrinólisis. Se consumen plaquetas y fibrinógeno: es una coagulación intravascular diseminada, y la primera causa de muerte temprana es la hemorragia.' },
          { v: { k: 'predict', q: 'Andrés recibe ácido transretinoico. ¿Qué les hace a sus promielocitos?', opts: ['Los mata de golpe', 'Los hace madurar', 'Los saca de la sangre'], a: 1,
              then: { k: 'mech', t: 'Ácido transretinoico: quita el freno',
                nodes: [{ id: 'pml', l: 'PML::RARA', ic: 'dna', st: 'bad', at: [0, 1] },
                  { id: 'pro', l: 'Promielocitos', ic: 'cell', st: 'up', at: [1, 1] },
                  { id: 'cid', l: 'CID: sangra', ic: 'clot', st: 'bad', at: [2, 1] }],
                links: [['pml', 'pro'], ['pro', 'cid']],
                beats: ['pml', 'pro', 'cid'],
                block: { at: 'pml', by: 'Ácido transretinoico', ic: 'pill' } } },
            say: 'Predice. El ácido transretinoico es lo primero que recibe Andrés. ¿Qué les hace a sus promielocitos?',
            exp: 'Los hace madurar, no los mata: el problema de esta leucemia es un freno en la maduración, la proteína PML RARA. Por ese freno, los promielocitos se quedan atorados y se acumulan. Esos promielocitos sueltan procoagulantes y activan la fibrinólisis: coagulación intravascular, y Andrés sangra. El ácido transretinoico en dosis altas quita el freno: los promielocitos maduran a neutrófilos y la coagulación se corrige en pocos días. Pero esa ola de células que maduran puede inflamar el pulmón: es el síndrome de diferenciación.' },
          { v: { k: 'list', t: 'LPA: qué hacer hoy', items: ['ATRA desde la sospecha, sin esperar PML::RARA', 'Plaquetas >30–50 mil · fibrinógeno >100–150', 'Crioprecipitado y plasma; nada de heparina', 'Riesgo bajo: ATRA + arsénico, sin quimio', 'Evita punción lumbar y catéteres centrales'] },
            say: 'El tratamiento empieza en cuanto sospechas, sin esperar la confirmación genética: ácido transretinoico. Repón plaquetas para mantenerlas arriba de treinta a cincuenta mil, y fibrinógeno arriba de cien a ciento cincuenta con crioprecipitado. En riesgo bajo, ácido transretinoico más trióxido de arsénico cura a más del noventa por ciento sin quimioterapia.' },
          { v: { k: 'mnemo', t: 'LPA = “ATRA ya”', d: 'Promielocitos + CID: no esperes el PML::RARA. El ácido transretinoico salva la vida en las primeras horas.' },
            say: 'Para recordarlo: leucemia promielocítica, ATRA ya. Si ves promielocitos y coagulación intravascular, no esperes el resultado genético para empezar.' },
          { v: { k: 'quiz', q: 'Día 6 de ATRA: fiebre, disnea, infiltrados, derrame pleural y +4 kg. ¿Qué das?', opts: ['Meropenem solo', 'Dexametasona', 'Leucoféresis'], a: 1 },
            say: 'Pausa. Al sexto día de ácido transretinoico, Andrés tiene fiebre, disnea, infiltrados pulmonares, derrame pleural y subió cuatro kilos. ¿Qué le das?',
            exp: 'Dexametasona, diez miligramos intravenosos cada doce horas. Es el síndrome de diferenciación. El ácido transretinoico solo se pausa si el cuadro es grave, y se reanuda al mejorar.' }
        ] },
        { ch: 'Tratar la LMA y la LLA', sc: [
          { v: { k: 'list', t: 'LMA: ¿es apto?', items: ['Apto: inducción “7+3” (citarabina + antraciclina)', 'FLT3 mutado: agrega midostaurina', 'Consolidación: citarabina o alo-TPH según riesgo', 'No apto: venetoclax + azacitidina', 'Favorable: t(8;21), inv(16), NPM1 sin FLT3-ITD'] },
            say: 'En la leucemia mieloide aguda, la pregunta es si el paciente aguanta quimioterapia intensiva. Si es apto, inducción siete más tres: siete días de citarabina y tres de una antraciclina. Si tiene mutación de FLT3, se agrega midostaurina. Si no es apto, venetoclax con azacitidina.' },
          { v: { k: 'list', t: 'LLA: por fases', items: ['Inducción, consolidación y mantenimiento (~2–3 años)', 'Profilaxis del SNC: quimioterapia intratecal', 'Filadelfia t(9;22): agrega dasatinib o ponatinib', 'Recaída o EMR+: blinatumomab, inotuzumab, CAR-T'] },
            say: 'La leucemia linfoblástica se trata por fases: inducción, consolidación y un mantenimiento de dos a tres años. Siempre lleva profilaxis del sistema nervioso central con quimioterapia intratecal, porque es un santuario. Si tiene cromosoma Filadelfia, común en adultos, se agrega un inhibidor de tirosina cinasa.' }
        ] },
        { ch: 'Urgencias en leucemia', sc: [
          { v: { k: 'anim', id: 'leucemias', step: 4 },
            say: 'Al iniciar la quimioterapia, sobre todo con muchos blastos, las células se rompen de golpe. Liberan potasio, fósforo y ácidos nucleicos que se convierten en ácido úrico. Es el síndrome de lisis tumoral.' },
          { v: { k: 'mech', t: 'Lisis tumoral: qué daña cada sustancia',
              nodes: [{ id: 'lis', l: 'Blastos rotos', ic: 'cell', st: 'bad', at: [0, 1] },
                { id: 'k', l: 'Potasio', ic: 'k', st: 'up', at: [1, 0] }, { id: 'cor', l: 'Arritmias', ic: 'heart', st: 'bad', at: [2, 0] },
                { id: 'p', l: 'Fósforo', ic: 'stone', st: 'up', at: [1, 1] }, { id: 'ca', l: 'Calcio', ic: 'ca', st: 'down', at: [2, 1] },
                { id: 'uri', l: 'Ácido úrico', ic: 'crystal', st: 'up', at: [1, 2] }, { id: 'rin', l: 'Riñón: LRA', ic: 'kidney', st: 'bad', at: [2, 2] }],
              links: [['lis', 'k'], ['k', 'cor'], ['lis', 'p'], ['p', 'ca'], ['lis', 'uri'], ['uri', 'rin']],
              beats: ['lis', 'k', 'cor', 'p', 'ca', 'uri', 'rin'],
              block: [{ at: 'uri>rin', by: 'Hidratación IV', ic: 'syringe' }, { at: 'lis>uri', by: 'Alopurinol', ic: 'pill' }, { at: 'uri', by: 'Rasburicasa', ic: 'syringe' }] },
            say: 'Sigue cada sustancia que sale de los blastos rotos, porque cada una daña algo distinto. El potasio que estaba dentro de las células pasa a la sangre: hiperkalemia. El potasio alto altera la electricidad del corazón y puede dar arritmias mortales. Los blastos también guardan mucho fósforo, y al romperse lo sueltan: hiperfosfatemia. El fósforo atrapa al calcio y lo precipita, así que el calcio baja: tetania y convulsiones. Los ácidos nucleicos se degradan hasta ácido úrico, que forma cristales. Esos cristales tapan los túbulos del riñón: lesión renal aguda. La hidratación intravenosa abundante lava los túbulos y es la base de la prevención. El alopurinol frena la formación de ácido úrico nuevo. En alto riesgo, la rasburicasa destruye el que ya se formó, pero en deficiencia de glucosa seis fosfato deshidrogenasa causa hemólisis.' },
          { v: { k: 'predict', q: 'Lisis tumoral: calcio 6.5 mg/dL, sin ningún síntoma. ¿Le repones calcio?', opts: ['Sí, calcio IV', 'No, aún no', 'Sí, calcio oral'], a: 1,
              then: { k: 'mech', t: 'Calcio de más en la lisis tumoral',
                nodes: [{ id: 'p', l: 'Fósforo alto', ic: 'stone', st: 'up', at: [0, 0] }, { id: 'cai', l: 'Calcio IV', ic: 'syringe', at: [0, 2] },
                  { id: 'cap', l: 'Fosfato de Ca', ic: 'crystal', st: 'up', at: [1, 1] }, { id: 'rin', l: 'Túbulo tapado', ic: 'kidney', st: 'bad', at: [2, 1] }],
                links: [['p', 'cap'], ['cai', 'cap'], ['cap', 'rin']],
                beats: ['p', ['cai', 'cap'], 'rin'], at: [0, 2, 3] } },
            say: 'Predice. Un paciente con lisis tumoral tiene el calcio en seis punto cinco, pero no tiene ningún síntoma. ¿Le repones calcio?',
            exp: 'No, mientras no tenga síntomas. Su sangre ya está llena del fósforo que salió de los blastos. Si le das calcio, se une a ese fósforo y forma fosfato de calcio. Esos cristales precipitan en los túbulos y empeoran la lesión renal. Solo se repone si hay tetania, convulsiones o arritmia.' },
          { v: { k: 'range', t: 'Neutrófilos y fiebre', unit: '/µL', min: 0, max: 3000,
              bands: [[500, 'Grave: urgencia', 'bad', 1], [1500, 'Neutropenia', 'warn', 1], [3000, 'Normal', 'ok']],
              stops: [2200, 900, 300, 200] },
            say: 'La otra urgencia empieza por contar neutrófilos: con mil quinientos o más, la defensa está completa. De quinientos a mil quinientos hay neutropenia, y el riesgo de infección empieza a subir. Por debajo de quinientos el riesgo se dispara, y una sola fiebre de treinta y ocho punto tres o más es una urgencia. Rosa, diez días después de iniciar su quimioterapia, tiene doscientos neutrófilos y treinta y ocho punto seis de temperatura: es una neutropenia febril. Toma hemocultivos y da un antibiótico contra Pseudomonas, como cefepime, en menos de una hora, sin esperar los cultivos.' },
          { v: { k: 'tip', kind: 'trap', t: 'Leucostasis (blastos >100,000 con disnea o confusión): citorreduce con hidroxiurea e inducción. No transfundas eritrocitos de más: suben la viscosidad.' },
            say: 'Una trampa más. Con más de cien mil blastos puede haber leucostasis: disnea, hipoxemia y confusión. Se trata citorreduciendo con hidroxiurea e inducción. Evita transfundir eritrocitos sin necesidad, porque aumentan la viscosidad.' }
        ] },
        { ch: 'Síndrome mielodisplásico', sc: [
          { v: { k: 'anim', id: 'leucemias', step: 1 },
            say: 'Cierra con el síndrome mielodisplásico, que la clasificación más reciente llama neoplasia mielodisplásica. Es típico del adulto mayor. La médula está llena, pero las células son displásicas y mueren antes de salir. El resultado son citopenias con blastos menores de veinte por ciento.' },
          { v: { k: 'list', t: 'Piensa en SMD si…', items: ['Adulto mayor con anemia macrocítica', 'B12, folato y cobre normales', 'Pseudo-Pelger-Huët e hipogranulares', 'Sideroblastos en anillo (SF3B1)', 'Blastos <20%; puede evolucionar a LMA'] },
            say: 'Piénsalo en un adulto mayor con anemia macrocítica, con vitamina B doce y folato normales. En el frotis verás neutrófilos hiposegmentados, llamados pseudo Pelger Huët, y en la médula, sideroblastos en anillo. Puede evolucionar a leucemia mieloide aguda.' },
          { v: { k: 'quiz', q: 'SMD de bajo riesgo, dependiente de transfusiones, con del(5q) aislada. ¿Fármaco?', opts: ['Lenalidomida', 'Midostaurina', 'Imatinib'], a: 0 },
            say: 'Pausa. Síndrome mielodisplásico de bajo riesgo, dependiente de transfusiones, con deleción aislada del brazo largo del cromosoma cinco. ¿Qué fármaco eliges?',
            exp: 'Lenalidomida, que logra independencia transfusional en muchos de estos pacientes. En el resto de bajo riesgo se usan eritropoyetina o luspatercept. En alto riesgo, azacitidina, y el único tratamiento curativo es el trasplante alogénico.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Promielocitos + CID = ATRA antes de la genética. Y antes de la rasburicasa, pregunta por déficit de G6PD.' },
            say: 'La perla para el examen: promielocitos con coagulación intravascular significan ácido transretinoico ya, antes de la genética. Y en lisis tumoral, pregunta por la deficiencia de glucosa seis fosfato deshidrogenasa antes de la rasburicasa. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Cuadro general', html: `
<ul>
<li><b>Falla medular</b>: anemia (fatiga), neutropenia (infecciones, fiebre), trombocitopenia (petequias, sangrado).</li>
<li>Leucocitos altos, normales o bajos; <b>blastos</b> en sangre o médula. Diagnóstico con aspirado y biopsia de médula: morfología, citometría de flujo, citogenética y biología molecular.</li>
<li>Umbral clásico: <b>≥20% de blastos</b>. La OMS 2022 y la ICC 2022 permiten diagnosticar LMA con menos blastos si hay una alteración genética definitoria (ver caja de guías).</li>
<li><b>Leucostasis</b> (blastos muy altos): disnea, hipoxemia, alteración neurológica → citorreducción urgente (hidroxiurea, inducción).</li>
<li><b>Síndrome de lisis tumoral</b>: K ↑, fósforo ↑, calcio ↓, ácido úrico ↑, LRA. Prevención: hidratación + alopurinol; rasburicasa si el riesgo es alto (contraindicada en déficit de G6PD).</li>
</ul>` },
        { h: 'LMA', html: `
<ul>
<li>Adultos (mediana ~68 años); también secundaria a SMD, quimioterapia o radiación.</li>
<li>Mieloperoxidasa positiva, <b>bastones de Auer</b>. Variantes monocíticas: hipertrofia gingival, infiltración de piel, SNC.</li>
<li>Riesgo genético (ELN 2022): <b>favorable</b> t(8;21), inv(16), NPM1 sin FLT3-ITD, CEBPA bZIP; <b>adverso</b> TP53, cariotipo complejo, −5/−7.</li>
<li>Tratamiento del paciente apto: inducción <b>“7+3”</b> (citarabina 7 días + antraciclina 3 días); midostaurina si hay FLT3. Consolidación con citarabina en dosis altas o trasplante alogénico según riesgo.</li>
<li>No apto para quimioterapia intensiva: <b>venetoclax + azacitidina</b>.</li>
</ul>` },
        { h: 'LPA: la leucemia que sangra', html: `
<ul>
<li>Leucemia promielocítica aguda, <b>t(15;17) PML::RARA</b>. Promielocitos con muchos bastones de Auer (células en “haz de leña”).</li>
<li>Se presenta con <b>CID</b> y hemorragia grave (cerebral, pulmonar).</li>
<li>Inicia <b>ácido transretinoico (ATRA)</b> en cuanto la sospeches, sin esperar la confirmación genética; se combina con trióxido de arsénico. Mantén plaquetas &gt;30–50 mil y fibrinógeno &gt;100–150 mg/dL.</li>
<li><b>Síndrome de diferenciación</b>: fiebre, disnea, infiltrados, derrames, aumento de peso, LRA → dexametasona.</li>
<li>Con tratamiento, la curación supera el 90%.</li>
</ul>` },
        { h: 'LLA', html: `
<ul>
<li>La leucemia más común en niños (pico 2–5 años); también adultos.</li>
<li>Adenopatías, hepatoesplenomegalia, dolor óseo, infiltración de <b>SNC y testículo</b>; masa mediastinal en LLA-T.</li>
<li>TdT positiva; precursora B: CD10, CD19, CD22. En adultos es común el cromosoma Filadelfia t(9;22) <b>BCR::ABL1</b> → agregar inhibidor de tirosina cinasa.</li>
<li>Tratamiento por fases: inducción, consolidación, profilaxis del SNC (intratecal) y mantenimiento por ~2–3 años. Inmunoterapias: blinatumomab, inotuzumab, células CAR-T.</li>
</ul>` },
        { h: 'Síndrome mielodisplásico', html: `
<ul>
<li>Adulto mayor con <b>citopenias</b> (sobre todo anemia macrocítica) y médula <b>displásica</b> con blastos &lt;20%.</li>
<li>Frotis: neutrófilos hiposegmentados (pseudo-Pelger-Huët) e hipogranulares; sideroblastos en anillo (asociados a SF3B1).</li>
<li>Pronóstico con IPSS-R o IPSS-M. Puede progresar a LMA.</li>
<li>Bajo riesgo: soporte transfusional, eritropoyetina, luspatercept; <b>lenalidomida en del(5q)</b>. Alto riesgo: hipometilantes (azacitidina); el <b>trasplante alogénico</b> es el único tratamiento curativo.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Leucemia aguda</b> = clon de progenitores que <b>no madura</b> (bloqueo de la diferenciación, p. ej., PML::RARA o RUNX1::RUNX1T1) y <b>prolifera</b> sin control (p. ej., FLT3, KIT, RAS). Los blastos llenan la médula y desplazan a la hematopoyesis normal → pancitopenia aunque los leucocitos estén altos.</li>
<li><b>SMD</b> = clon que sí madura, pero mal: médula normo o hipercelular con <b>hematopoyesis ineficaz</b> (las células mueren en la médula) → citopenias periféricas con displasia.</li>
<li><b>Factores de riesgo</b>: edad, quimioterapia previa (alquilantes: 5–7 años, con −5/−7; inhibidores de topoisomerasa II: 1–3 años, con reordenamiento de KMT2A), radiación, benceno, tabaco, SMD o neoplasia mieloproliferativa previa, síndrome de Down, anemia de Fanconi.</li>
<li><b>Pancitopenia, diagnóstico diferencial</b>: leucemia aguda (incluso “aleucémica”), SMD, aplasia medular (médula vacía, sin displasia), déficit de B12 o folato, mielofibrosis, infiltración por metástasis, hiperesplenismo, HPN, fármacos (metotrexato), VIH, LES.</li>
<li><b>Urgencias, los números</b>: lisis tumoral de laboratorio (Cairo-Bishop) = ≥2 de ácido úrico ≥8 mg/dL, K ≥6 mEq/L, fósforo ≥4.5 mg/dL o calcio ≤7 mg/dL entre 3 días antes y 7 días después del tratamiento; clínica si además hay LRA, arritmia o convulsión. No repongas el calcio si no hay síntomas (precipita con el fósforo) y ya no se alcaliniza la orina. Leucostasis: suele verse con blastos &gt;100,000; limita la transfusión de eritrocitos hasta citorreducir.</li>
</ul>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Ojo con</th></tr>
<tr><td>Citarabina</td><td>Análogo de pirimidina; inhibe la síntesis de ADN</td><td>Mielosupresión; en dosis altas, toxicidad cerebelosa y conjuntivitis</td><td>ERC (más neurotoxicidad)</td></tr>
<tr><td>Daunorrubicina / idarrubicina</td><td>Antraciclina: intercala ADN, inhibe topoisomerasa II</td><td>Cardiotoxicidad acumulativa</td><td>FEVI baja: ecocardiograma antes</td></tr>
<tr><td>ATRA</td><td>Diferencia al promielocito (degrada PML::RARA)</td><td>Síndrome de diferenciación, pseudotumor cerebri</td><td>Teratógeno</td></tr>
<tr><td>Trióxido de arsénico</td><td>Degrada PML::RARA</td><td>QT largo, síndrome de diferenciación</td><td>Mantener K &gt;4 y Mg &gt;1.8; evitar otros fármacos que alarguen el QT</td></tr>
<tr><td>Venetoclax</td><td>Inhibidor de BCL-2 (apoptosis)</td><td>Lisis tumoral, neutropenia</td><td>Azoles (CYP3A): bajar la dosis</td></tr>
<tr><td>Azacitidina / decitabina</td><td>Hipometilantes</td><td>Citopenias</td><td>Tardan 4–6 ciclos en responder</td></tr>
<tr><td>Imatinib / dasatinib / ponatinib</td><td>Inhiben la tirosina cinasa BCR::ABL1</td><td>Dasatinib: derrame pleural; ponatinib: trombosis arterial</td><td>Interacciones por CYP3A</td></tr>
<tr><td>Lenalidomida</td><td>Inmunomodulador; letal para el clon del(5q)</td><td>Citopenias, trombosis venosa</td><td>Teratógena</td></tr>
<tr><td>Rasburicasa</td><td>Urato oxidasa: ácido úrico → alantoína</td><td>Hemólisis y metahemoglobinemia</td><td>Déficit de G6PD (contraindicada)</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Pancitopenia, fiebre y bastones de Auer en un adulto → <b>LMA</b>: aspirado de médula, citometría y citogenética.</li>
<li>Adulto joven con sangrado, CID (fibrinógeno bajo, dímero D alto) y promielocitos → <b>LPA</b>: ATRA ya, sin esperar el PML::RARA.</li>
<li>Niño con dolor óseo, hepatoesplenomegalia y blastos TdT+ CD10+ CD19+ → <b>LLA-B</b>; adolescente con masa mediastinal y blastos CD3+ CD7+ → <b>LLA-T</b> (cuidado con la compresión de vía aérea o vena cava).</li>
<li>Hipertrofia gingival o nódulos en piel con blastos → <b>LMA monocítica</b>.</li>
<li>Adulto mayor con anemia macrocítica, B12 y folato normales y neutrófilos pseudo-Pelger → <b>SMD</b>; si tiene del(5q) aislada → lenalidomida.</li>
<li>48–72 h tras iniciar quimioterapia: K, fósforo y ácido úrico altos, calcio bajo y creatinina en ascenso → <b>lisis tumoral</b>. Si el paciente tiene déficit de G6PD, la rasburicasa es la opción incorrecta.</li>
</ul>` }
      ],
      mnemo: { t: 'LPA = “ATRA ya”', d: 'Si ves promielocitos y CID, no esperes al PML::RARA: el ácido transretinoico salva la vida en las primeras horas.' },
      pearl: 'Fiebre en un paciente con neutropenia (<500) es urgencia: hemocultivos y antibiótico antipseudomonas (cefepime, piperacilina-tazobactam o meropenem) en menos de 60 minutos.',
      trap: 'La rasburicasa causa hemólisis y metahemoglobinemia en déficit de G6PD: pregunta o mide antes de darla.',
      guide: [
        'Umbral de blastos: la OMS 2022 elimina el 20% para LMA con alteraciones genéticas definitorias (salvo BCR::ABL1 y CEBPA); la ICC 2022 usa ≥10% para varias de ellas y crea la categoría SMD/LMA (10–19%). Para el examen, 20% sigue siendo la cifra clásica.',
        'Clasificación de riesgo: la ELN 2022 reemplazó a la ELN 2017; algunos cambios (FLT3-ITD ya no modifica el riesgo según la carga alélica) pueden no estar en tu libro.',
        'Nombre y subtipos del SMD: la OMS 2022 lo llama “neoplasia mielodisplásica” y usa SMD-IB1 (blastos 5–9%) e IB2 (10–19%); la ICC 2022 conserva “síndrome mielodisplásico” con exceso de blastos (5–9%) y llama SMD/LMA al rango de 10–19%. Para el examen, la frontera con la LMA sigue siendo 20%.'
      ],
      refs: [
        'Döhner H, et al. Diagnosis and management of AML in adults: 2022 ELN recommendations. Blood 2022.',
        'Khoury JD, et al. 5th edition WHO Classification of Haematolymphoid Tumours. Leukemia 2022.',
        'Arber DA, et al. International Consensus Classification of Myeloid Neoplasms and Acute Leukemias. Blood 2022.',
        'Sanz MA, et al. Management of APL: updated ELN recommendations. Blood 2019.'
      ]
    }
  },

  compares: {
    'lma-lla': {
      topic: 'leucemias', a: 'LMA', b: 'LLA',
      rows: [
        ['Edad típica', 'Adultos (~68 años)', 'Niños (2–5 años)'],
        ['Marcadores', 'Mieloperoxidasa, CD13, CD33, CD117', 'TdT, CD10, CD19 (B) o CD3 (T)'],
        ['Hallazgo morfológico', 'Bastones de Auer', 'Blastos pequeños sin gránulos'],
        ['Infiltración típica', 'Encías y piel (monocíticas)', 'SNC, testículo, mediastino (T)'],
        ['Alteración clave', 't(15;17) en LPA; NPM1, FLT3', 't(9;22) Filadelfia en adultos'],
        ['Complicación característica', 'CID en LPA', 'Lisis tumoral, recaída en SNC'],
        ['Tratamiento base', '“7+3”; ATRA + arsénico en LPA', 'Fases + profilaxis intratecal; ITK si Ph+'],
        ['Pronóstico', 'Curación ~30–40% en adultos', 'Curación ~90% en niños']
      ]
    }
  },

  anims: {
    leucemias: {
      title: 'De la médula sana a la leucemia',
      steps: [
        { cap: '<b>Médula sana.</b> La célula madre da tres líneas: eritrocitos, neutrófilos y plaquetas (del megacariocito). Salen maduras al sinusoide y la sangre queda completa.',
          labels: [[24, 73, 'Célula madre'], [64, 106, 'Megacariocito'], [140, 110, 'En sangre']] },
        { cap: '<b>Síndrome mielodisplásico.</b> La médula está llena, pero las células son displásicas y muchas mueren antes de salir (hematopoyesis ineficaz). Resultado: citopenias con blastos menores de 20%.',
          labels: [[26, 41, 'Sideroblasto'], [78, 41, 'Pseudo-Pelger'], [50, 87, 'Blastos <20%'], [140, 110, 'Citopenias']] },
        { cap: '<b>Leucemia aguda.</b> Un clon de blastos que no madura llena la médula (20% o más) y desplaza a las células normales. Salen blastos a la sangre y caen las tres líneas: anemia, infecciones y sangrado.',
          labels: [[52, 60, 'Blastos ≥20%'], [140, 110, 'Citopenias']] },
        { cap: '<b>LPA: CID y ATRA.</b> Los promielocitos con bastones de Auer liberan procoagulantes: se forman microtrombos, se consumen plaquetas y fibrinógeno, y el paciente sangra. El ATRA los hace madurar a neutrófilos.',
          labels: [[38, 50, 'Bastones de Auer'], [100, 50, 'Microtrombos'], [106, 5, 'Sangrado'], [14, 98, 'ATRA'], [130, 110, 'Neutrófilos']] },
        { cap: '<b>Lisis tumoral.</b> Con la quimioterapia, los blastos se rompen y liberan potasio, fósforo y ácido úrico. Los cristales tapan los túbulos (lesión renal aguda) y el potasio alto da T picudas.',
          labels: [[46, 8, 'Quimioterapia'], [40, 90, 'Lisis de blastos'], [90, 40, 'K · P · úrico'], [134, 84, 'Riñón: LRA'], [134, 104, 'T picudas']] }
      ]
    }
  },

  cards: [
    ['Umbral clásico de blastos para leucemia aguda', '≥20% en médula o sangre'],
    ['Bastones de Auer', 'LMA (abundantes en LPA)'],
    ['t(15;17) PML::RARA', 'Leucemia promielocítica aguda'],
    ['Complicación hemorrágica de la LPA', 'CID'],
    ['Tratamiento de la LPA', 'ATRA + trióxido de arsénico, desde la sospecha'],
    ['Síndrome de diferenciación: tratamiento', 'Dexametasona'],
    ['Inducción clásica de LMA', '“7+3”: citarabina + antraciclina'],
    ['LMA en paciente no apto', 'Venetoclax + azacitidina'],
    ['Leucemia más común en niños', 'LLA'],
    ['LLA: sitios santuario', 'SNC y testículo'],
    ['Lisis tumoral: laboratorios', 'K ↑, fósforo ↑, ácido úrico ↑, calcio ↓'],
    ['SMD con del(5q)', 'Lenalidomida'],
    ['Único tratamiento curativo del SMD', 'Trasplante alogénico de progenitores hematopoyéticos'],
    ['Fiebre neutropénica', 'Antibiótico antipseudomonas en <60 minutos'],
    ['Trióxido de arsénico: qué vigilas', 'QT largo: ECG seriado, K >4 mEq/L y Mg >1.8 mg/dL; si QTc >500 ms, suspéndelo y corrige electrolitos'],
    ['Lisis tumoral de laboratorio (Cairo-Bishop)', '≥2 de: ácido úrico ≥8 mg/dL, K ≥6 mEq/L, fósforo ≥4.5 mg/dL, calcio ≤7 mg/dL (de 3 días antes a 7 días después del tratamiento)'],
    ['Hipocalcemia asintomática en lisis tumoral', 'No se repone: el calcio precipita con el fósforo. Gluconato de calcio solo si hay tetania, convulsiones o arritmia'],
    ['LMA de riesgo favorable (ELN 2022)', 't(8;21), inv(16) o t(16;16), NPM1 mutado sin FLT3-ITD, CEBPA bZIP en marco'],
    ['LLA-T: presentación típica', 'Adolescente varón con masa mediastinal (riesgo de síndrome de vena cava superior), leucocitosis alta, blastos CD3+ CD7+']
  ],

  questions: [
    q({ id: 'leucemias-01', dif: 2,
      stem: 'Hombre de 38 años con gingivorragia y equimosis. Hb 8, plaquetas 18,000, leucocitos 2,100. TP y TTPa prolongados, fibrinógeno 90, dímero D alto. Frotis con promielocitos cargados de bastones de Auer. ¿Qué haces primero?',
      opts: ['Esperar PML::RARA antes de dar ATRA y transfundir plaquetas', 'Iniciar ATRA ya y reponer plaquetas y fibrinógeno', 'Heparina no fraccionada en infusión para frenar la CID', 'Inducción 7+3 sin ATRA y plasma fresco congelado', 'Leucoféresis urgente y después quimioterapia de inducción'],
      ans: 1,
      exp: 'LPA con CID: la principal causa de muerte temprana es la hemorragia. Se inicia ATRA con la sola sospecha, sin esperar el PML::RARA, y se reponen plaquetas (meta >30,000–50,000) y fibrinógeno (meta >150 mg/dL) con crioprecipitado o plasma.',
      why: ['En la LPA el ATRA se inicia con la sola sospecha morfológica; esperar la confirmación molecular aumenta las muertes por hemorragia.', '', 'La heparina no se usa en la CID de la LPA: el riesgo dominante es el sangrado, no la trombosis.', 'La LPA se induce con ATRA más arsénico o antraciclina; la quimioterapia sin ATRA empeora la coagulopatía.', 'La leucoféresis se evita en la LPA porque agrava la coagulopatía, y además aquí los leucocitos son 2,100.'],
      ref: 'ELN APL 2019' }),

    q({ id: 'leucemias-02', dif: 2,
      stem: 'Al quinto día de ATRA, el paciente con LPA presenta fiebre, disnea, infiltrados pulmonares, derrame pleural y aumento de 4 kg. ¿Diagnóstico y manejo?',
      opts: ['Neumonía nosocomial; cefepime y vancomicina', 'Síndrome de diferenciación; dexametasona', 'Insuficiencia cardiaca por antraciclina; furosemida', 'Leucostasis; hidroxiurea y leucoféresis', 'Hemorragia alveolar por CID; plaquetas y plasma'],
      ans: 1,
      exp: 'El síndrome de diferenciación aparece en días a semanas tras ATRA o arsénico. Se trata con dexametasona 10 mg cada 12 h; se suspende temporalmente el fármaco solo si es grave.',
      why: ['Una neumonía no explica el aumento de 4 kg ni su aparición al quinto día de ATRA con derrame e infiltrados.', '', 'La cardiotoxicidad por antraciclinas suele ser acumulativa y tardía; fiebre, infiltrados y aumento de peso tras ATRA son diferenciación.', 'La leucostasis aparece con hiperleucocitosis al diagnóstico, no como reacción a los cinco días de ATRA con aumento de peso.', 'La hemorragia alveolar suele dar caída de la Hb y no explica la fiebre, el derrame pleural ni el aumento de peso.'],
      ref: 'ELN APL 2019' }),

    q({ id: 'leucemias-03', dif: 1,
      stem: 'Niño de 4 años con palidez, petequias, dolor óseo y hepatoesplenomegalia. Blastos TdT+, CD10+, CD19+. ¿Diagnóstico?',
      opts: ['LLA de precursores T', 'LLA de precursores B', 'Leucemia mieloide aguda', 'Linfoma de Burkitt', 'Neuroblastoma metastásico'],
      ans: 1,
      exp: 'TdT marca blastos linfoides inmaduros; CD10 y CD19 indican estirpe B. Es la leucemia más común en la infancia.',
      why: ['La LLA de precursores T expresa CD3 citoplásmico y CD7, no CD19, y suele dar masa mediastinal en adolescentes.', '', 'La LMA expresa marcadores mieloides como mieloperoxidasa, CD13 y CD33, no CD10 ni CD19.', 'El Burkitt es de células B maduras: TdT negativo, con inmunoglobulina de superficie y t(8;14).', 'El neuroblastoma puede infiltrar la médula con células pequeñas redondas, pero no expresa TdT ni marcadores de linaje B.'],
      ref: 'OMS 2022' }),

    q({ id: 'leucemias-04', dif: 2,
      stem: 'Hombre de 70 años con LMA de diagnóstico reciente, ECOG 3 y cardiopatía grave. No es candidato a quimioterapia intensiva. ¿Tratamiento recomendado?',
      opts: ['Citarabina y daunorrubicina (7+3)', 'Venetoclax + azacitidina', 'ATRA + trióxido de arsénico', 'Imatinib + prednisona', 'Cuidados paliativos exclusivos'],
      ans: 1,
      exp: 'En LMA no apta para quimioterapia intensiva, venetoclax + azacitidina mejoró la supervivencia frente a azacitidina sola (VIALE-A).',
      why: ['La quimioterapia intensiva tiene mortalidad inaceptable con ECOG 3 y cardiopatía grave; la daunorrubicina además es cardiotóxica.', '', 'ATRA con arsénico es el tratamiento de la leucemia promielocítica aguda con PML::RARA, no de la LMA en general.', 'El imatinib con esteroide se usa en la LLA Filadelfia positiva del adulto mayor, no en la LMA.', 'Venetoclax con azacitidina prolonga la supervivencia con toxicidad tolerable en no aptos, así que no se renuncia de entrada al tratamiento.'],
      ref: 'VIALE-A, NEJM 2020 · ELN 2022' }),

    q({ id: 'leucemias-05', dif: 2,
      stem: 'Paciente con LLA y leucocitos de 180,000 inicia quimioterapia. A las 36 h: K 6.8, fósforo 9, calcio 6.5, ácido úrico 14, creatinina 2.9. ¿Diagnóstico?',
      opts: ['Hipercalcemia humoral maligna', 'Síndrome de lisis tumoral', 'SIADH por vincristina', 'Insuficiencia suprarrenal aguda', 'Acidosis láctica tipo B'],
      ans: 1,
      exp: 'La destrucción masiva de células libera potasio, fósforo y ácido nucleico (ácido úrico). El fósforo atrapa calcio. Manejo: hidratación agresiva, rasburicasa, tratar la hiperkalemia, diálisis si es necesario.',
      why: ['El calcio está en 6.5, bajo; la hipercalcemia humoral por PTHrP se ve en tumores sólidos y en el linfoma T del adulto.', '', 'La vincristina puede causar SIADH, pero daría hiponatremia, no hiperkalemia, hiperfosfatemia ni hiperuricemia.', 'Puede dar hiperkalemia, pero no explica la hiperfosfatemia, la hipocalcemia ni el ácido úrico de 14.', 'La acidosis láctica tipo B aparece en leucemias con gran carga tumoral, pero no explica el fósforo, el calcio ni el ácido úrico.'],
      ref: 'Cairo-Bishop · Harrison 21e' }),

    q({ id: 'leucemias-06', dif: 2,
      stem: 'Mujer de 74 años con anemia macrocítica, leucopenia y plaquetas 90,000. B12 y folato normales. Frotis con neutrófilos hiposegmentados e hipogranulares. Médula con displasia en 2 líneas y 4% de blastos. ¿Diagnóstico?',
      opts: ['Leucemia mieloide aguda', 'Síndrome mielodisplásico', 'Anemia megaloblástica', 'Anemia aplásica', 'Leucemia mielomonocítica crónica'],
      ans: 1,
      exp: 'Citopenias + displasia + blastos <20% en un adulto mayor: SMD. Los neutrófilos pseudo-Pelger-Huët son característicos.',
      why: ['La LMA requiere 20 % o más de blastos, salvo una alteración genética definitoria; aquí hay 4 %.', '', 'La B12 y el folato son normales, y la deficiencia daría neutrófilos hipersegmentados, no hiposegmentados.', 'La anemia aplásica tiene médula hipocelular sin displasia ni blastos aumentados.', 'La LMMC exige monocitosis persistente de 0.5 × 10⁹/L o más; aquí hay leucopenia y no se describe monocitosis.'],
      ref: 'OMS 2022' }),

    q({ id: 'leucemias-07', dif: 2,
      stem: 'Paciente con SMD de bajo riesgo, dependiente de transfusiones, con deleción aislada del brazo largo del cromosoma 5. ¿Fármaco de elección?',
      opts: ['Lenalidomida', 'Azacitidina', 'Trióxido de arsénico', 'Globulina antitimocito', 'Imatinib'],
      ans: 0,
      exp: 'El SMD con del(5q) aislada responde muy bien a lenalidomida, con independencia transfusional en una gran proporción.',
      why: ['', 'Los hipometilantes se reservan para el SMD de alto riesgo; en bajo riesgo con del(5q) aislada la elección es otra.', 'El trióxido de arsénico es para la leucemia promielocítica aguda con PML::RARA, no para el SMD.', 'La inmunosupresión con globulina antitimocito se considera en el SMD hipocelular de bajo riesgo, no en el del(5q).', 'El imatinib actúa sobre BCR::ABL1 o rearreglos de PDGFR; la del(5q) no tiene esa diana.'],
      ref: 'NCCN MDS' }),

    q({ id: 'leucemias-08', dif: 1,
      stem: 'Paciente en quimioterapia de inducción por LMA con neutrófilos de 200/µL y fiebre de 38.6 °C. Estable. ¿Qué haces?',
      opts: ['Cultivos y antibiótico según resultado', 'Hemocultivos y cefepime en la primera hora', 'Paracetamol y nueva toma de temperatura en 1 hora', 'Filgrastim y antibiótico solo si persiste la fiebre', 'Hemocultivos y vancomicina sola en la primera hora'],
      ans: 1,
      exp: 'Fiebre neutropénica: urgencia. Hemocultivos y antibiótico de amplio espectro con cobertura contra Pseudomonas (cefepime, piperacilina-tazobactam o meropenem) en la primera hora; vancomicina solo con indicaciones específicas (catéter infectado, piel, inestabilidad, MRSA).',
      why: ['Esperar los cultivos retrasa el antibiótico, y en la fiebre neutropénica cada hora de retraso aumenta la mortalidad.', '', 'Con 38.6 °C y 200 neutrófilos ya cumple criterios de fiebre neutropénica; observar solo retrasa el antibiótico.', 'El factor estimulante de colonias no sustituye al antibiótico empírico, que se da de inmediato aunque la fiebre ceda.', 'La vancomicina no cubre gramnegativos ni Pseudomonas; se agrega solo con catéter infectado, inestabilidad o sospecha de MRSA.'],
      ref: 'IDSA/ASCO fiebre neutropénica' }),

    q({ id: 'leucemias-09', dif: 3,
      stem: 'Adulto de 45 años con LLA de precursores B. La citogenética muestra t(9;22). ¿Qué agregas a la quimioterapia?',
      opts: ['Midostaurina', 'Dasatinib o ponatinib', 'Ruxolitinib o fedratinib', 'Lenalidomida o talidomida', 'Trióxido de arsénico'],
      ans: 1,
      exp: 'La LLA Filadelfia positiva (BCR::ABL1) se trata con un inhibidor de tirosina cinasa, de preferencia dasatinib o ponatinib, junto con quimioterapia o blinatumomab, con mejor pronóstico que en la era previa.',
      why: ['La midostaurina se agrega a la inducción de la LMA con mutación de FLT3, no a la LLA.', '', 'Son inhibidores de JAK para mielofibrosis y policitemia vera; no bloquean la cinasa BCR::ABL1.', 'Los inmunomoduladores se usan en mieloma y en SMD con del(5q), no en la LLA Filadelfia positiva.', 'El arsénico actúa sobre PML::RARA en la leucemia promielocítica; no tiene papel en la t(9;22).'],
      ref: 'NCCN ALL' }),

    q({ id: 'leucemias-10', dif: 2,
      stem: 'Hombre de 60 años con LMA y leucocitos de 160,000 presenta disnea, SpO2 86% y confusión. Rx con infiltrados difusos. ¿Qué sospechas?',
      opts: ['Síndrome de diferenciación', 'Leucostasis', 'Neumonía por Pneumocystis', 'TEP masivo', 'Edema pulmonar cardiogénico'],
      ans: 1,
      exp: 'Hiperleucocitosis (>100,000) con afección pulmonar y neurológica: leucostasis. Requiere citorreducción urgente (hidroxiurea e inducción); la leucoféresis tiene papel limitado.',
      why: ['El síndrome de diferenciación ocurre tras iniciar ATRA o arsénico en la LPA, y este paciente no ha recibido ese tratamiento.', '', 'Pneumocystis afecta a pacientes con CD4 bajos o esteroides prolongados, con curso subagudo, y no explica la confusión por hiperleucocitosis.', 'Un TEP masivo causaría hipoxemia con radiografía casi normal, sin infiltrados difusos.', 'No hay datos de cardiopatía ni de sobrecarga, y no explica la confusión; con 160,000 leucocitos domina la leucostasis.'],
      ref: 'ELN 2022' }),

    q({ id: 'leucemias-11', dif: 2,
      stem: 'Hombre de 19 años con LLA-T, leucocitos de 95,000 y masa mediastinal, que iniciará quimioterapia. Ácido úrico 11 mg/dL, creatinina 1.6. Hace años tuvo hemólisis tras tomar una sulfonamida (déficit de G6PD). ¿Qué indicas para el ácido úrico?',
      opts: ['Rasburicasa IV', 'Alcalinizar la orina con bicarbonato', 'Hidratación IV intensa y alopurinol', 'Restringir líquidos por la masa mediastinal', 'Hemodiálisis profiláctica antes de la quimioterapia'],
      ans: 2,
      exp: 'Alto riesgo de lisis tumoral. La rasburicasa sería la elección para bajar rápido el ácido úrico, pero en déficit de G6PD causa hemólisis y metahemoglobinemia. Queda hidratación IV intensa con alopurinol (que evita nuevo ácido úrico) y vigilancia estrecha; diálisis si hay LRA progresiva o hiperkalemia refractaria.',
      why: ['La rasburicasa produce peróxido de hidrógeno y causa hemólisis y metahemoglobinemia en el déficit de G6PD; está contraindicada.', 'Ya no se recomienda porque favorece la precipitación de fosfato de calcio y xantina en los túbulos renales.', '', 'La hidratación intensa es la base de la prevención de la lisis tumoral; la masa mediastinal no la contraindica.', 'La diálisis se indica por hiperkalemia refractaria, sobrecarga o LRA progresiva, no de forma profiláctica con creatinina de 1.6.'],
      ref: 'Cairo-Bishop · ASCO/lisis tumoral' }),

    q({ id: 'leucemias-12', dif: 3,
      stem: 'Mujer de 42 años con LPA en inducción con ATRA y trióxido de arsénico. ECG de control: QTc 520 ms. K 3.2 mEq/L, Mg 1.5 mg/dL. Recibe ondansetrón. Sin síntomas. ¿Qué haces?',
      opts: ['Seguir igual y repetir ECG', 'Pausar el arsénico y reponer K y Mg', 'Suspender el ATRA y seguir solo con arsénico', 'Cambiar a quimioterapia 7+3 de forma definitiva', 'Iniciar amiodarona y vigilar en monitor'],
      ans: 1,
      exp: 'El trióxido de arsénico alarga el QT. Con QTc >500 ms se suspende temporalmente, se corrigen electrolitos (K >4 mEq/L, Mg >1.8 mg/dL) y se retiran otros fármacos que alargan el QT, como el ondansetrón; se reinicia a dosis reducida cuando el QTc baja de 460 ms.',
      why: ['Un QTc mayor de 500 ms con hipokalemia e hipomagnesemia tiene riesgo alto de torsade de pointes; no se puede seguir igual.', '', 'El ATRA no alarga el QT; el responsable es el trióxido de arsénico, que es el fármaco que se pausa.', 'La LPA es curable con ATRA y arsénico; el QT largo se maneja con pausa temporal, no abandonando el esquema.', 'La amiodarona también alarga el QT y aumentaría el riesgo de torsade de pointes.'],
      ref: 'ELN APL 2019' }),

    q({ id: 'leucemias-13', dif: 3,
      stem: 'Hombre de 50 años con fatiga y citopenias. Médula con 12% de mieloblastos; la citogenética muestra t(8;21) RUNX1::RUNX1T1. ¿Cómo se clasifica?',
      opts: ['SMD con exceso de blastos', 'LMA con alteración genética definitoria', 'Leucemia mieloide crónica', 'Neoplasia mieloproliferativa', 'Hematopoyesis clonal de potencial indeterminado'],
      ans: 1,
      exp: 'Con una alteración genética definitoria como t(8;21), inv(16) o t(15;17), la OMS 2022 diagnostica LMA sin importar el porcentaje de blastos, y la ICC 2022 con ≥10%. Con 12% las dos clasificaciones coinciden: es LMA, de riesgo favorable.',
      why: ['La t(8;21) define LMA aunque no haya 20% de blastos.', '', 'La LMC tiene BCR::ABL1 y blastos <10% en fase crónica.', 'No hay eritrocitosis, trombocitosis ni fibrosis que la sugieran.', 'La CHIP no tiene citopenias, displasia ni blastos aumentados.'],
      ref: 'OMS 2022 · ICC 2022' }),

    q({ id: 'leucemias-14', dif: 2,
      stem: 'Hombre de 58 años con LMA recién diagnosticada: leucocitos 185,000 (90% blastos), Hb 6.4 g/dL, plaquetas 30,000. Tiene disnea y SpO₂ 88%. ¿Qué medida debes EVITAR?',
      opts: ['Hidroxiurea para citorreducir', 'Hidratación IV y alopurinol', 'Transfundir hasta normalizar la Hb', 'Iniciar la inducción en cuanto sea posible', 'Oxígeno suplementario'],
      ans: 2,
      exp: 'Leucostasis: los blastos aumentan la viscosidad. Transfundir eritrocitos de forma liberal la sube aún más y empeora la hipoxemia y el daño neurológico; se transfunde con prudencia y después de bajar los blastos. La base es citorreducir (hidroxiurea, inducción) y prevenir la lisis tumoral.',
      why: ['La hidroxiurea es la citorreducción inicial para bajar los blastos y debe darse, no evitarse.', 'Con 185,000 blastos el riesgo de lisis tumoral es alto, así que la hidratación y el alopurinol están indicados.', '', 'La inducción es el tratamiento definitivo de la leucostasis y no debe retrasarse.', 'La SpO₂ de 88 % justifica oxígeno suplementario, que no aumenta la viscosidad sanguínea.'],
      ref: 'ELN 2022 · Harrison 21e' }),

    q({ id: 'leucemias-15', dif: 2,
      stem: 'Hombre de 66 años, activo y sin comorbilidades, con SMD: 14% de blastos en médula, cariotipo complejo, IPSS-R muy alto. Tiene un hermano HLA idéntico. ¿Mejor estrategia?',
      opts: ['Eritropoyetina y transfusiones de soporte', 'Lenalidomida y vigilancia de citopenias', 'Azacitidina y trasplante alogénico', 'Vigilancia cada 3 meses', 'Luspatercept y quelación de hierro'],
      ans: 2,
      exp: 'SMD de alto riesgo en un paciente apto: hipometilante (azacitidina) como puente y trasplante alogénico, el único tratamiento potencialmente curativo. Los fármacos de bajo riesgo no cambian la evolución aquí.',
      why: ['El soporte con eritropoyetina es para el SMD de bajo riesgo con EPO baja; no cambia la evolución en riesgo muy alto.', 'La lenalidomida es para el SMD de bajo riesgo con del(5q); aquí hay cariotipo complejo y riesgo muy alto.', '', 'Con IPSS-R muy alto la progresión a LMA es rápida; la vigilancia solo es aceptable en bajo riesgo.', 'El luspatercept trata la anemia del SMD de bajo riesgo, sobre todo con sideroblastos en anillo; no modifica el riesgo alto.'],
      ref: 'NCCN MDS · ELN SMD' }),
    { topic: 'leucemias', subj: 'hemato', id: 'leucemias-16', dif: 2, stem: 'Hombre de 61 años con 3 semanas de fatiga, fiebre y encías que sangran al cepillarse. Toma amlodipino desde hace 5 años. Tiene hipertrofia gingival difusa y nódulos violáceos indoloros en el tronco, sin adenopatías ni masa mediastinal. Hb 8.1 g/dL, leucocitos 48,000/µL con 60 % de blastos de núcleo plegado, plaquetas 34,000/µL, fibrinógeno 310 mg/dL. Citometría: blastos CD33+, CD14+ y CD64+, TdT negativa. ¿Cuál es el diagnóstico más probable?', opts: ['Leucemia mielomonocítica crónica', 'Leucemia linfoblástica aguda de precursores T', 'Leucemia mieloide aguda monocítica', 'Leucemia promielocítica aguda', 'Síndrome mielodisplásico con exceso de blastos'], ans: 2,
      exp: 'Hay 60 % de blastos con marcadores mieloides y monocíticos (CD33, CD14, CD64) y TdT negativa: es una LMA. La hipertrofia gingival y los nódulos en la piel (leucemia cutis) son la firma de las variantes monocíticas, que infiltran tejidos. El amlodipino puede engrosar las encías, pero no explica los blastos ni las citopenias.', why: ['La leucemia mielomonocítica crónica cursa con monocitosis y menos de 20 % de blastos; aquí los blastos son 60 %.', 'La LLA-T se presenta con masa mediastinal y blastos TdT+ con CD3 y CD7; aquí la TdT es negativa y hay marcadores mieloides.', '', 'La LPA debuta con CID y promielocitos cargados de bastones de Auer; aquí el fibrinógeno es normal y los blastos son monocíticos.', 'El SMD con exceso de blastos tiene de 5 a 19 % de blastos; con 60 % ya es una leucemia aguda.'], ref: 'Harrison 21e · OMS 2022' },
    { topic: 'leucemias', subj: 'hemato', id: 'leucemias-17', dif: 2, stem: 'Hombre de 52 años con LMA de riesgo favorable en remisión completa recibe consolidación con citarabina en dosis altas. Tiene ERC con creatinina basal de 1.9 mg/dL y no bebe alcohol. Al cuarto día presenta habla arrastrada, marcha atáxica, dismetría dedo-nariz y nistagmo, sin confusión; además, ojos rojos con ardor. Afebril, PA 128/76 mmHg. Glucosa 98 mg/dL, Na 139 mEq/L, plaquetas 64,000/µL. TAC de cráneo sin hemorragia. ¿Cuál es la causa más probable de su cuadro neurológico?', opts: ['Toxicidad cerebelosa por citarabina en dosis altas', 'Neuropatía periférica por vincristina', 'Infiltración leucémica del sistema nervioso central', 'Encefalopatía de Wernicke por déficit de tiamina', 'Hemorragia cerebelosa por trombocitopenia'], ans: 0,
      exp: 'Las dosis altas de citarabina dañan las células de Purkinje: disartria, ataxia, dismetría y nistagmo, a menudo con conjuntivitis química. El riesgo aumenta con la insuficiencia renal y la edad, por eso la dosis se ajusta a la creatinina. Se suspende el fármaco y no se vuelve a dar en dosis altas.', why: ['', 'La vincristina no se usa en la consolidación de la LMA y produce neuropatía periférica, no dismetría ni nistagmo.', 'Está en remisión completa, y la infiltración meníngea suele dar cefalea y parálisis de pares craneales, no un síndrome cerebeloso durante el ciclo.', 'El Wernicke da ataxia y nistagmo con confusión y oftalmoplejía en alcohólicos o desnutridos; no explica la conjuntivitis ni la relación con el ciclo.', 'La TAC descartó hemorragia, y con 64,000 plaquetas un sangrado cerebeloso espontáneo es muy poco probable.'], ref: 'Harrison 21e · NCCN AML' },
    { topic: 'leucemias', subj: 'hemato', id: 'leucemias-18', dif: 2, stem: 'Hombre de 63 años con LMA recién diagnosticada, NPM1 mutado sin FLT3-ITD y ECOG 1. Es hipertenso y tuvo un infarto hace 4 años tratado con angioplastia; hoy niega disnea y angina. PA 132/80 mmHg, FC 84 lpm, sin edema ni estertores. Leucocitos 6,200/µL, ácido úrico 5.1 mg/dL, creatinina 0.9 mg/dL. Sin cefalea ni datos neurológicos. Se planea inducción con citarabina 7 días y daunorrubicina 3 días. ¿Qué estudio debes solicitar antes de la primera dosis?', opts: ['Espirometría con difusión de monóxido de carbono', 'Ecocardiograma para medir la fracción de expulsión', 'Punción lumbar con citología del líquido cefalorraquídeo', 'Audiometría tonal basal de ambos oídos', 'Cuantificación de G6PD en eritrocitos'], ans: 1,
      exp: 'La daunorrubicina es una antraciclina con cardiotoxicidad acumulativa que causa miocardiopatía dilatada. Con un infarto previo, la FEVI basal por ecocardiograma (o ventriculografía isotópica) es obligatoria antes de la primera dosis: si está baja, se cambia el esquema. Es el punto de alerta de las antraciclinas en la tabla de fármacos.', why: ['La DLCO basal se pide antes de la bleomicina del ABVD; antes del 7+3 el riesgo que se evalúa es cardiaco, no pulmonar.', '', 'En la LMA sin síntomas neurológicos no se hace punción lumbar de rutina; la profilaxis intratecal sistemática es propia de la LLA.', 'La audiometría basal se pide antes del cisplatino por su ototoxicidad; la citarabina y la daunorrubicina no la causan.', 'La G6PD se mide antes de la rasburicasa; con 6,200 leucocitos y ácido úrico normal, el riesgo de lisis es bajo.'], ref: 'Harrison 21e · ELN 2022' },
    { topic: 'leucemias', subj: 'hemato', id: 'leucemias-19', dif: 2, stem: 'Mujer de 46 años, sin comorbilidades y con ECOG 0, consulta por 2 semanas de fatiga y petequias. Hb 7.9 g/dL, leucocitos 62,000/µL con 70 % de blastos mieloperoxidasa positivos, plaquetas 28,000/µL. Fibrinógeno 280 mg/dL y TP normal. PML::RARA negativo, cariotipo normal y mutación FLT3-ITD positiva. FEVI 62 %, creatinina 0.8 mg/dL. ¿Cuál es el tratamiento de inducción indicado?', opts: ['Venetoclax con azacitidina en ciclos de 28 días', 'Ácido transretinoico y trióxido de arsénico, sin quimioterapia', 'Citarabina y daunorrubicina (7+3) con imatinib', 'Citarabina y daunorrubicina (7+3) con midostaurina', 'Azacitidina sola en ciclos de 7 días cada mes'], ans: 3,
      exp: 'Es una LMA (blastos MPO+, PML::RARA negativo) en una paciente apta para quimioterapia intensiva: inducción 7+3 con citarabina y una antraciclina. La mutación FLT3 agrega midostaurina, que mejoró la supervivencia en el estudio RATIFY; quizartinib es alternativa en FLT3-ITD. Después se consolida según el riesgo genético.', why: ['Venetoclax con azacitidina es para quien no tolera quimioterapia intensiva; ella tiene 46 años, ECOG 0 y FEVI normal.', 'ATRA con arsénico es el tratamiento de la LPA; aquí PML::RARA es negativo y no hay coagulopatía.', 'El imatinib inhibe BCR::ABL1 en la LMC y la LLA Filadelfia positiva; no actúa sobre la mutación FLT3.', '', 'La azacitidina sola es una opción paliativa para no aptos o para SMD; en una paciente apta pierde la oportunidad de curación.'], ref: 'ELN 2022 · RATIFY' },
    { topic: 'leucemias', subj: 'hemato', id: 'leucemias-20', dif: 3, stem: 'Hombre de 27 años con LLA-B y leucocitos de 140,000/µL inició inducción hace 48 horas con hidratación IV y alopurinol. Está asintomático, sin parestesias ni espasmos; Chvostek y Trousseau negativos. PA 124/78 mmHg, FC 88 lpm, diuresis 1.5 mL/kg/h. K 5.4 mEq/L, fósforo 7.8 mg/dL, calcio 6.6 mg/dL, ácido úrico 9.1 mg/dL, creatinina 1.4 mg/dL (basal 0.9). ECG sin arritmias, QTc 450 ms. ¿Qué conducta indicas para su hipocalcemia?', opts: ['Gluconato de calcio IV en bolo y después en infusión', 'Carbonato de calcio oral para normalizar el calcio sérico', 'Bicarbonato de sodio IV para alcalinizar la orina', 'Calcitriol oral para aumentar la absorción de calcio', 'Observación sin reposición mientras esté asintomático'], ans: 4,
      exp: 'Tiene lisis tumoral clínica: fósforo, ácido úrico y calcio cumplen Cairo-Bishop y la creatinina subió 1.5 veces su basal. La hipocalcemia es secundaria al fósforo alto: dar calcio sin síntomas forma fosfato de calcio que tapa los túbulos. Se sigue la hidratación, se baja el fósforo (quelante sin calcio) y solo se da gluconato si hay tetania, convulsiones o arritmia.', why: ['El gluconato de calcio se reserva para hipocalcemia con tetania, convulsiones o arritmia; sin síntomas precipita fosfato de calcio en el riñón.', 'El calcio oral también eleva el producto calcio-fósforo y favorece cristales en los túbulos; no se repone sin síntomas.', 'Ya no se alcaliniza la orina en la lisis tumoral: favorece el depósito de fosfato de calcio y baja el calcio ionizado.', 'El calcitriol aumenta la absorción de calcio y de fósforo, lo que empeora la hiperfosfatemia y el depósito renal.', ''], ref: 'Cairo-Bishop · Harrison 21e' },
    { topic: 'leucemias', subj: 'hemato', id: 'leucemias-21', dif: 3, stem: 'Mujer de 64 años con mieloma múltiple tratado hace 6 años con melfalán en dosis altas y trasplante autólogo, en remisión desde entonces. Ahora tiene fatiga y fiebre. Hb 7.6 g/dL, VCM 104 fL, leucocitos 2,400/µL, plaquetas 31,000/µL. B12 y folato normales; componente monoclonal indetectable. La médula muestra displasia en tres líneas y 26 % de mieloblastos MPO positivos; el cariotipo tiene monosomía 7 y deleción de 5q. ¿Qué mecanismo explica mejor su leucemia?', opts: ['Inhibición de topoisomerasa II con reordenamiento de KMT2A a 1 a 3 años', 'Transformación del clon plasmático a leucemia de células plasmáticas', 'Daño al ADN por alquilante, con pérdida de 5 o 7 tras años de latencia', 'Falla medular inmunitaria por linfocitos T contra la célula madre', 'Déficit de vitamina B12 que bloquea la síntesis de ADN de los precursores'], ans: 2,
      exp: 'Es una LMA relacionada con tratamiento: el melfalán es un alquilante que daña el ADN de la célula madre. Aparece a los 5 a 7 años, suele pasar por una fase mielodisplásica y lleva pérdida de 5 o 7, de mal pronóstico. Las secundarias a inhibidores de topoisomerasa II son más tempranas, sin fase displásica y con KMT2A.', why: ['Los inhibidores de topoisomerasa II, como el etopósido, causan LMA a los 1 a 3 años con KMT2A; el melfalán es alquilante y aquí hay monosomía 7.', 'Los blastos son mieloides y MPO positivos, sin componente monoclonal; una leucemia de células plasmáticas mostraría células plasmáticas clonales.', '', 'La falla medular inmunitaria es la anemia aplásica: médula vacía, sin displasia ni blastos.', 'El déficit de B12 da macrocitosis y displasia megaloblástica, pero aquí la B12 es normal y hay 26 % de blastos.'], ref: 'Harrison 21e · OMS 2022' },
    { topic: 'leucemias', subj: 'hemato', id: 'leucemias-22', dif: 2, stem: 'Hombre de 16 años con 10 días de tos seca, disnea al acostarse y edema de cara y cuello que empeora al agacharse. FC 112 lpm, FR 24 rpm, SpO₂ 94 %. Venas del cuello y del tórax anterior distendidas. Hb 10.1 g/dL, leucocitos 96,000/µL con 80 % de blastos, plaquetas 72,000/µL, LDH 1,900 U/L. Rx de tórax: masa en mediastino anterior. Citometría: blastos TdT+, CD3 citoplásmico+ y CD7+, con CD19 y mieloperoxidasa negativos. ¿Cuál es el diagnóstico más probable?', opts: ['Linfoma de Hodgkin con esclerosis nodular', 'Leucemia linfoblástica aguda de precursores B', 'Linfoma difuso de células B grandes mediastinal', 'Leucemia linfoblástica aguda de precursores T', 'Leucemia mieloide aguda con sarcoma mieloide'], ans: 3,
      exp: 'Adolescente varón con masa en mediastino anterior y leucocitosis con blastos TdT+ y marcadores T (CD3 citoplásmico, CD7): LLA de precursores T. La masa comprime la vena cava superior (edema facial, venas distendidas) y puede comprimir la vía aérea, por lo que la sedación es riesgosa; además tiene alto riesgo de lisis tumoral al iniciar el tratamiento.', why: ['El Hodgkin con esclerosis nodular da masa mediastinal en jóvenes, pero no causa 80 % de blastos TdT+ en la sangre.', 'La LLA-B tiene blastos CD19+ y CD10+ y rara vez masa mediastinal; aquí CD19 es negativo y CD3 positivo.', 'El linfoma B primario del mediastino es de células B maduras CD20+ y TdT negativas, y no causa leucocitosis con blastos.', '', 'La LMA con sarcoma mieloide tendría blastos mieloperoxidasa positivos; aquí son TdT+ con CD3 y CD7, de estirpe T.'], ref: 'Harrison 21e · NCCN ALL' }
  ],

  cases: [
    { id: 'g-leucemias', topic: 'leucemias', subj: 'hemato',
      title: 'Encías que no dejan de sangrar', place: 'Urgencias',
      patient: { name: 'Andrés', age: 38, sex: 'H', skin: '#C98E66', hair: '#1A1412', gown: '#FF8FD0' },
      intro: 'Lleva una semana con cansancio y moretones. Hoy no le para el sangrado de las encías tras cepillarse.',
      extra: { label: 'FIB', unit: 'mg/dL' },
      start: { FC: 104, PAS: 118, PAD: 70, SpO2: 98, FR: 18, X: 88 },
      nodes: [
        { tag: 'BH', ecg: 'tachy',
          text: 'Hb 8.1, plaquetas 16,000, leucocitos 1,800. TP y TTPa prolongados, dímero D muy alto. El frotis muestra promielocitos con múltiples bastones de Auer.',
          q: '¿Qué indicas ahora?',
          A: { t: 'Ácido transretinoico (ATRA) hoy mismo', ok: true, res: 'Se inicia ATRA a las 2 horas de llegar.' },
          B: { t: 'Esperar el PML::RARA para confirmar', ok: false, res: 'A las 18 h presenta cefalea intensa: hemorragia intracraneal.', vit: { PAS: 168, PAD: 98 } },
          why: 'En la LPA, el ATRA se inicia con la sospecha morfológica: la muerte temprana es por hemorragia.' },
        { tag: 'Coagulopatía', ecg: 'tachy',
          text: 'Fibrinógeno 88 mg/dL, plaquetas 16,000, sangrado gingival activo.',
          q: '¿Cómo manejas la CID?',
          A: { t: 'Ácido tranexámico 1 g IV c/8 h y plaquetas si bajan de 10 mil', ok: false, res: 'Sigue sangrando: el fibrinógeno cae a 70 y el antifibrinolítico suma riesgo de trombosis.' },
          B: { t: 'Crioprecipitado para fibrinógeno >150 y plaquetas >30–50 mil', ok: true, res: 'Fibrinógeno 168; el sangrado cede.', vit: { X: 168 } },
          why: 'En la LPA se repone agresivamente: plaquetas, fibrinógeno y plasma, mientras el ATRA corrige la coagulopatía.' },
        { tag: 'Día 6', ecg: 'tachy', vit: { FC: 116, SpO2: 89, FR: 28 },
          text: 'Fiebre de 38.4 °C, disnea, infiltrados bilaterales y derrame pleural; subió 4 kg. Creatinina en aumento.',
          q: '¿Qué agregas?',
          A: { t: 'Dexametasona 10 mg IV cada 12 h', ok: true, res: 'A las 48 h mejora la oxigenación.', vit: { FC: 94, SpO2: 95, FR: 20 } },
          B: { t: 'Meropenem 1 g IV cada 8 h, sin esteroide', ok: false, res: 'Sin esteroide, el síndrome de diferenciación progresa a insuficiencia respiratoria.' },
          why: 'Síndrome de diferenciación: dexametasona de inmediato aunque también se cubra infección; el ATRA se pausa si es grave.' }
      ] }
  ]
};
