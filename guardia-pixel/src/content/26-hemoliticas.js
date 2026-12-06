// Tema 17 · Anemias hemolíticas (Hematología, semana 5)
const T = { topic: 'hemoliticas', subj: 'hemato' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    hemoliticas: {
      hook: 'Reticulocitos altos, LDH alta, haptoglobina baja: hay hemólisis. Ahora decide dónde se rompe el eritrocito (vaso o bazo), si el Coombs es positivo y qué te dice el frotis.',
      compare: ['intra-extra'],
      nn: [['normocytic-anemia', 'Normocytic Anemia']],
      yt: 'hemolytic anemia',
      anim: 'hemoliticas',
      video: [
        { ch: 'Confirma la hemólisis', sc: [
          { v: { k: 'title', t: 'Anemias hemolíticas', s: 'Tema 17 · Hematología' },
            say: 'Bienvenido a la guardia. En este video vas a aprender a confirmar una hemólisis, a decidir dónde se rompe el eritrocito y a usar el Coombs y el frotis para llegar a la causa.' },
          { v: { k: 'case', t: 'Urgencias', p: { name: 'Mateo', age: 22, sex: 'H', skin: '#D9A07A', hair: '#2A1A12', gown: '#7FC8A9' }, text: 'Ictericia y orina color refresco de cola 2 días después de una comida con habas. Hb 8.1 g/dL.', vit: { FC: '112', PA: '110/68', Hb: '8.1' } },
            say: 'Imagina a Mateo, de veintidós años. Llega con ictericia y orina del color de refresco de cola, dos días después de comer habas. Su hemoglobina es de ocho punto uno. Antes de pensar en la causa, confirma que es una hemólisis.' },
          { v: { k: 'mech', t: 'La firma de la hemólisis',
              nodes: [{ id: 'rot', ic: 'rbc', l: 'Hemólisis', st: 'bad', at: [1, 1] }, { id: 'ret', ic: 'marrow', l: 'Reticulocitos', st: 'up', at: [1, 0] },
                { id: 'ldh', ic: 'enzyme', l: 'LDH', st: 'up', at: [2, 1] }, { id: 'bil', ic: 'liver', l: 'Bilirr. indir.', st: 'up', at: [1, 2] }, { id: 'hap', ic: 'fluid', l: 'Haptoglobina', st: 'down', at: [0, 1] }],
              links: [['rot', 'ret'], ['rot', 'ldh'], ['rot', 'bil'], ['rot', 'hap']],
              beats: ['rot', 'ret', 'ldh', 'bil', 'hap'] },
            say: 'La hemólisis tiene su firma. Reticulocitos altos, porque la médula responde. Deshidrogenasa láctica alta, que sale del eritrocito roto. Bilirrubina indirecta alta, que viene del grupo hem. Y haptoglobina baja, porque se gasta al unirse a la hemoglobina libre. Después, el frotis te orienta a la causa.' }
        ] },
        { ch: '¿Dónde se rompe?', sc: [
          { v: { k: 'anim', id: 'hemoliticas', step: 0 },
            say: 'Si el eritrocito se rompe dentro del vaso, la hemoglobina queda libre en el plasma. La haptoglobina la atrapa hasta agotarse, y la deshidrogenasa láctica sube. El resto se filtra en el riñón y aparece hemoglobinuria: orina oscura. Días después, también hemosiderinuria. Por eso, si la hemólisis intravascular es crónica, el paciente puede perder hierro por la orina y desarrollar ferropenia.' },
          { v: { k: 'anim', id: 'hemoliticas', step: 1 },
            say: 'Si se destruye fuera del vaso, lo hacen los macrófagos del bazo y del hígado. El hem se convierte en bilirrubina indirecta, que da ictericia y, con los años, cálculos pigmentarios. El bazo trabaja de más y crece: esplenomegalia.' },
          { v: { k: 'vs', cmp: 'intra-extra', rows: [1, 3, 4, 5] },
            say: 'Compara. La intravascular da hemoglobinuria y poca esplenomegalia, con esquistocitos o células mordidas: deficiencia de glucosa seis fosfato deshidrogenasa, microangiopatías, hemoglobinuria paroxística nocturna, reacción transfusional o válvulas. La extravascular da esplenomegalia y esferocitos: esferocitosis hereditaria, anemia autoinmune caliente y talasemias.' },
          { v: { k: 'predict', q: 'La tira de orina de Mateo sale muy positiva para sangre, pero el microscopio casi no ve eritrocitos. ¿Qué tiñe su orina?', opts: ['Hemoglobina libre', 'Bilirrubina directa', 'Sangre de un lito'], a: 0,
              then: { k: 'mech', t: 'Orina color cola sin eritrocitos',
                nodes: [{ id: 'rot', ic: 'rbc', l: 'Rompe en vaso', st: 'bad' }, { id: 'hap', ic: 'fluid', l: 'Haptoglobina', st: 'down' },
                  { id: 'ri', ic: 'kidney', l: 'Filtra la Hb' }, { id: 'tira', ic: 'gauge', l: 'Tira: sangre +', st: 'up' }, { id: 'mic', ic: 'cell', l: 'Sin eritroc.', st: 'ok' }],
                links: [['rot', 'hap'], ['hap', 'ri'], ['ri', 'tira'], ['ri', 'mic']],
                beats: ['rot', 'hap', 'ri', 'tira', 'mic'] } },
            say: 'Predice. La tira de orina de Mateo sale muy positiva para sangre, pero el microscopio casi no ve eritrocitos. ¿Qué tiñe su orina?',
            exp: 'Hemoglobina libre: Mateo rompe sus eritrocitos dentro del vaso. La hemoglobina que sale agota la haptoglobina que debía atraparla. La que sobra pasa el filtro del riñón y tiñe la orina. La tira reacciona con el hem de esa hemoglobina y sale positiva para sangre. Pero el microscopio no ve eritrocitos enteros: es hemoglobinuria, no hematuria.' }
        ] },
        { ch: 'Coombs: ¿es inmune?', sc: [
          { v: { k: 'anim', id: 'hemoliticas', step: 4 },
            say: 'El siguiente paso es el Coombs directo, o prueba de antiglobulina directa. Si el eritrocito trae pegados anticuerpos o complemento, el reactivo de antiglobulina los une entre sí y los eritrocitos se aglutinan. Positivo significa causa inmune.' },
          { v: { k: 'vs', a: 'AHAI caliente', b: 'Crioaglutininas', rows: [['Anticuerpo', 'IgG, a 37 °C', 'IgM, en el frío'], ['Coombs', 'IgG ± C3', 'Solo C3'], ['Asociación', 'LES, LLC, linfoma, fármacos', 'Mycoplasma, mononucleosis, linfoma'], ['Tratamiento', 'Prednisona; luego rituximab', 'Evitar frío; rituximab, sutimlimab']] },
            say: 'Si el Coombs es positivo, distingue dos tipos. La anemia hemolítica autoinmune caliente es por IgG, se asocia a lupus, leucemia linfocítica crónica, linfomas y fármacos, y se trata con prednisona y luego rituximab. Las crioaglutininas son IgM que fijan complemento, se asocian a Mycoplasma y mononucleosis, dan acrocianosis con el frío, y los esteroides sirven poco.' },
          { v: { k: 'quiz', q: 'Esferocitos, CHCM ↑, esplenomegalia y familiares con lo mismo. Coombs negativo. ¿Qué es?', opts: ['Anemia autoinmune caliente', 'Esferocitosis hereditaria'], a: 1 },
            say: 'Pausa. Joven con esferocitos, concentración de hemoglobina corpuscular media alta, esplenomegalia y familiares con lo mismo. El Coombs es negativo. ¿Qué tiene?',
            exp: 'Esferocitosis hereditaria. Esferocitos con Coombs negativo es hereditaria; esferocitos con Coombs positivo es autoinmune caliente. Esa regla la preguntan siempre.' }
        ] },
        { ch: 'Hereditarias: esferocitosis y G6PD', sc: [
          { v: { k: 'anim', id: 'hemoliticas', step: 2 },
            say: 'En la esferocitosis hereditaria falla la espectrina o la anquirina del citoesqueleto. El eritrocito pierde membrana, se vuelve una esfera y ya no se deforma. Al pasar por los cordones del bazo se queda atorado y los macrófagos lo destruyen.' },
          { v: { k: 'list', t: 'Esferocitosis hereditaria', items: ['Autosómica dominante; Coombs negativo', 'CHCM ↑; prueba EMA o fragilidad osmótica', 'Ictericia, esplenomegalia, cálculos', 'Crisis aplásica por parvovirus B19', 'Ácido fólico; esplenectomía si es grave'] },
            say: 'Recuerda sus datos. Herencia autosómica dominante y Coombs negativo. Concentración de hemoglobina corpuscular media alta. Se confirma con la prueba de eosina cinco maleimida por citometría o con la fragilidad osmótica. Cuidado con el parvovirus B diecinueve, que causa crisis aplásica. Se trata con ácido fólico, y esplenectomía en formas graves, vacunando antes.' },
          { v: { k: 'predict', q: 'A un paciente con esferocitosis grave le quitan el bazo. ¿Qué pasa con los esferocitos?', opts: ['Desaparecen del frotis', 'Siguen en el frotis', 'Se vuelven esquistocitos'], a: 1,
              then: { k: 'organ', t: 'El bazo: el filtro que los atrapa', ids: ['spleen'], ls: ['Bazo: aquí se atoran'], at: [0, 2] } },
            say: 'Predice. A un paciente con esferocitosis grave le quitan el bazo. ¿Qué pasa con los esferocitos del frotis?',
            exp: 'Siguen en el frotis, pero ya casi no se destruyen. El defecto está en la membrana, así que la médula sigue fabricando esferocitos. Lo que se quitó es el bazo, el filtro donde se atoraban y donde los macrófagos los destruían. Por eso mejoran la anemia, la ictericia y los cálculos, aunque el frotis no cambie.' },
          { v: { k: 'anim', id: 'hemoliticas', step: 3 },
            say: 'Ahora la deficiencia de glucosa seis fosfato deshidrogenasa, ligada al X. Sin esa enzima falta glutatión reducido. Un oxidante, como las habas, la primaquina, la dapsona o las sulfas, desnaturaliza la hemoglobina y forma cuerpos de Heinz. El macrófago muerde la célula: aparecen células mordidas.' },
          { v: { k: 'quiz', q: 'Mateo: Coombs negativo, células mordidas y cuerpos de Heinz. ¿Diagnóstico?', opts: ['Esferocitosis', 'Déficit de G6PD', 'AHAI caliente'], a: 1 },
            say: 'Pausa. Volvamos con Mateo. Tiene Coombs negativo, células mordidas y cuerpos de Heinz en el frotis. ¿Cuál es el diagnóstico?',
            exp: 'Deficiencia de glucosa seis fosfato deshidrogenasa. Hombre joven, hemólisis intravascular aguda después de un oxidante, con células mordidas y cuerpos de Heinz. El tratamiento es retirar el oxidante y dar soporte.' },
          { v: { k: 'mnemo', t: 'G6PD = “Habas, Sulfas, Primaquina”', d: 'Tres oxidantes clásicos. Súmales dapsona, nitrofurantoína y rasburicasa.' },
            say: 'Para los oxidantes recuerda habas, sulfas y primaquina. Súmales dapsona, nitrofurantoína y rasburicasa.' },
          { v: { k: 'tip', kind: 'trap', t: 'No midas G6PD en plena crisis: los reticulocitos tienen más enzima y sale falsamente normal. Repite en 2–3 meses.' },
            say: 'Ojo con esta trampa. Si mides la enzima durante la crisis, puede salir normal, porque los eritrocitos viejos ya se destruyeron y los reticulocitos tienen más enzima. Repítela en dos o tres meses.' }
        ] },
        { ch: 'Adquiridas no inmunes', sc: [
          { v: { k: 'list', t: 'Esquistocitos: microangiopatía', items: ['PTT: ADAMTS13 <10%, síntomas neurológicos', 'SUH: diarrea con sangre + lesión renal', 'CID: TP y TTPa ↑, fibrinógeno ↓', 'HELLP, HTA maligna', 'Válvula mecánica: plaquetas normales'] },
            say: 'Si ves esquistocitos, piensa en microangiopatía. Púrpura trombocitopénica trombótica, con ADAMTS trece muy bajo. Síndrome urémico hemolítico, con diarrea con sangre y lesión renal. Coagulación intravascular diseminada, con tiempos alargados y fibrinógeno bajo. También síndrome HELLP, hipertensión maligna o una válvula mecánica, que rompe eritrocitos con plaquetas normales.' },
          { v: { k: 'mech', t: 'HPN: el complemento sin freno',
              nodes: [{ id: 'mut', ic: 'dna', l: 'Mutación PIGA' }, { id: 'cd', ic: 'receptor', l: 'Sin CD55/59', st: 'down' }, { id: 'comp', ic: 'immune', l: 'Complemento', st: 'up' },
                { id: 'rot', ic: 'rbc', l: 'Rompe en vaso', st: 'bad' }, { id: 'tro', ic: 'clot', l: 'Trombosis', st: 'bad' }],
              links: [['mut', 'cd'], ['cd', 'comp'], ['comp', 'rot'], ['rot', 'tro']],
              beats: ['mut', 'cd', 'comp', 'rot', 'tro'],
              block: { at: 'comp', by: 'Eculizumab', ic: 'syringe' } },
            say: 'Y la hemoglobinuria paroxística nocturna, que empieza en una célula madre de la médula con una mutación adquirida y suele acompañarse de citopenias. A sus eritrocitos les faltan los escudos contra el complemento, CD cincuenta y cinco y CD cincuenta y nueve: eso es lo que busca la citometría de flujo. Sin escudo, el complemento perfora al eritrocito dentro del vaso. Hay hemólisis intravascular con Coombs negativo y orina oscura. La hemoglobina libre y las plaquetas activadas dan trombosis en sitios raros, como las venas hepáticas. Los inhibidores del complemento, como el eculizumab, frenan ese ataque, pero como el complemento nos defiende del meningococo, siempre se vacuna antes.' },
          { v: { k: 'list', t: 'Reacción hemolítica aguda (ABO)', items: ['Minutos después de iniciar la transfusión', 'Fiebre, dolor lumbar, hipotensión', 'Orina roja: hemólisis intravascular', 'Detén la transfusión; vía con salina', 'Coombs directo y aviso al banco de sangre'] },
            say: 'Una más que no puedes fallar: la reacción hemolítica aguda por incompatibilidad ABO. A los pocos minutos de iniciar la transfusión aparecen fiebre, dolor lumbar, hipotensión y orina roja. Casi siempre es un error de identificación. Detén la transfusión de inmediato, mantén la vía con solución salina, hidrata para proteger el riñón y avisa al banco de sangre.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Esferocitos + Coombs − = esferocitosis. Esferocitos + Coombs + = AHAI caliente. Esquistocitos = microangiopatía.' },
            say: 'La perla para el examen: esferocitos con Coombs negativo, esferocitosis hereditaria. Esferocitos con Coombs positivo, anemia autoinmune caliente. Esquistocitos, microangiopatía. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Confirma la hemólisis', html: `
<ul>
<li>Anemia normocítica con <b>reticulocitos ↑</b> (médula que responde).</li>
<li><b>LDH ↑</b>, <b>bilirrubina indirecta ↑</b>, <b>haptoglobina ↓</b> (se une a la hemoglobina libre).</li>
<li><b>Coombs directo</b> (prueba de antiglobulina directa): positivo = causa inmune.</li>
<li>El <b>frotis</b> orienta: esferocitos (esferocitosis o AHAI caliente), esquistocitos (microangiopatía), células mordidas y cuerpos de Heinz (G6PD), aglutinación (crioaglutininas), drepanocitos.</li>
</ul>` },
        { h: 'Intravascular vs extravascular', html: `
<ul>
<li><b>Intravascular</b> (se rompe en el vaso): hemoglobinuria (orina oscura), hemosiderinuria, haptoglobina indetectable. Causas: G6PD, microangiopatías (PTT, SUH, CID, válvulas mecánicas), HPN, reacción transfusional ABO, malaria.</li>
<li><b>Extravascular</b> (macrófagos del bazo e hígado): esplenomegalia, ictericia, litiasis pigmentaria. Causas: esferocitosis hereditaria, AHAI caliente, drepanocitosis, talasemias.</li>
</ul>` },
        { h: 'Hereditarias', html: `
<ul>
<li><b>Esferocitosis hereditaria</b>: defecto de espectrina o anquirina (autosómica dominante). Esferocitos, <b>CHCM ↑</b>, Coombs negativo, esplenomegalia, cálculos biliares. Prueba de unión a eosina-5-maleimida (EMA) por citometría o fragilidad osmótica. Crisis aplásica por parvovirus B19. Tratamiento: ácido fólico; esplenectomía en formas graves (vacunar antes).</li>
<li><b>Déficit de G6PD</b>: ligado al X. Crisis tras <b>estrés oxidativo</b>: infecciones, habas, primaquina, dapsona, sulfas, nitrofurantoína, rasburicasa. Cuerpos de Heinz y células mordidas. Mide la enzima <b>semanas después</b> de la crisis (los reticulocitos tienen más G6PD y dan falsos normales).</li>
<li><b>Drepanocitosis</b>: HbS; crisis vasooclusivas, síndrome torácico agudo, autoesplenectomía; hidroxiurea.</li>
</ul>` },
        { h: 'Adquiridas', html: `
<ul>
<li><b>AHAI caliente</b> (IgG, 37 °C): Coombs + para IgG, esferocitos, hemólisis extravascular. Asociada a LES, LLC, linfomas, fármacos. Tratamiento: prednisona 1 mg/kg; rituximab en segunda línea.</li>
<li><b>Crioaglutininas</b> (IgM, frío): Coombs + para C3. Acrocianosis, empeora con frío. Asociada a Mycoplasma, mononucleosis, linfomas. Evitar el frío; rituximab o sutimlimab; los esteroides sirven poco.</li>
<li><b>Microangiopáticas</b>: esquistocitos + trombocitopenia (PTT, SUH, CID, HELLP, HTA maligna) o hemólisis mecánica por válvula protésica.</li>
<li><b>Hemoglobinuria paroxística nocturna (HPN)</b>: pérdida de CD55 y CD59 (GPI) por mutación de PIGA. Tríada: hemólisis intravascular, <b>trombosis en sitios raros</b> (Budd-Chiari, venas cerebrales) y citopenias. Diagnóstico por citometría de flujo. Tratamiento: inhibidores del complemento (eculizumab, ravulizumab) con vacuna antimeningocócica.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li>El eritrocito vive ~120 días. Hemólisis = vida más corta; si la médula compensa, puede no haber anemia (hemólisis compensada).</li>
<li><b>Intravascular</b>: la hemoglobina libre se une a la <b>haptoglobina</b> (que se agota); el exceso se filtra en el riñón (hemoglobinuria) y el túbulo guarda el hierro como hemosiderina (hemosiderinuria días después). La LDH sale del eritrocito roto.</li>
<li><b>Extravascular</b>: los macrófagos del bazo e hígado fagocitan eritrocitos rígidos o recubiertos de IgG; el hem se vuelve bilirrubina no conjugada (indirecta).</li>
<li><b>Por qué se rompe</b>: membrana (esferocitosis: espectrina, anquirina), enzima (G6PD: sin NADPH no hay glutatión reducido frente a oxidantes), hemoglobina (HbS, talasemias), anticuerpos (IgG caliente, IgM fría con complemento), complemento sin freno (HPN: faltan CD55 y CD59) o trauma mecánico (microangiopatía, válvulas).</li>
</ul>` },
        { h: 'Diagnóstico diferencial por el frotis', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Frotis</th><th>Piensa en</th><th>Siguiente estudio</th></tr>
<tr><td>Esferocitos</td><td>Esferocitosis hereditaria (Coombs −) o AHAI caliente (Coombs +)</td><td>Coombs directo; EMA si es negativo</td></tr>
<tr><td>Esquistocitos</td><td>PTT, SUH, CID, HELLP, HTA maligna, válvula mecánica</td><td>Plaquetas, TP/TTPa, fibrinógeno, creatinina, ADAMTS13</td></tr>
<tr><td>Células mordidas y cuerpos de Heinz</td><td>Déficit de G6PD tras un oxidante</td><td>G6PD 2–3 meses después de la crisis</td></tr>
<tr><td>Aglutinación de eritrocitos</td><td>Crioaglutininas (IgM)</td><td>Coombs C3, título de crioaglutininas</td></tr>
<tr><td>Drepanocitos</td><td>Drepanocitosis (HbS)</td><td>Electroforesis de hemoglobina</td></tr>
<tr><td>Normal, Coombs − y trombosis atípica</td><td>HPN</td><td>Citometría de flujo (CD55/CD59)</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Hombre joven con orina oscura tras habas, primaquina, dapsona o sulfas, células mordidas → <b>déficit de G6PD</b>; mide la enzima semanas después.</li>
<li>Esferocitos + Coombs negativo + CHCM alta + familia afectada → <b>esferocitosis hereditaria</b>.</li>
<li>Lupus o LLC con esferocitos y Coombs IgG positivo → <b>AHAI caliente</b>: prednisona; si no responde, rituximab.</li>
<li>Acrocianosis en el frío después de Mycoplasma, Coombs C3 → <b>crioaglutininas</b>: evitar el frío; esteroides poco útiles.</li>
<li>Hemólisis Coombs negativo + Budd-Chiari + citopenias → <b>HPN</b>: citometría de flujo; eculizumab con vacuna antimeningocócica.</li>
<li>Fiebre, dolor lumbar, hipotensión y orina roja minutos después de transfundir → <b>reacción hemolítica aguda ABO</b>: detén la transfusión.</li>
</ul>` }
      ],
      mnemo: { t: 'G6PD = “Habas, Sulfas, Primaquina”', d: 'Imagina a un paciente comiendo habas con una pastilla de sulfa y otra de primaquina: tres oxidantes que rompen eritrocitos con poco glutatión.' },
      pearl: 'Esferocitos con Coombs negativo = esferocitosis hereditaria. Esferocitos con Coombs positivo = AHAI caliente.',
      trap: 'Medir G6PD durante la crisis puede dar un valor normal falso: los eritrocitos viejos (con menos enzima) ya se destruyeron.',
      guide: [
        'Prueba para esferocitosis: guías recientes prefieren la prueba EMA por citometría sobre la fragilidad osmótica; muchos libros todavía mencionan la fragilidad osmótica como prueba clásica.',
        'AHAI caliente que no responde al esteroide: el consenso internacional de 2020 (Jäger et al.) pone el rituximab como segunda línea (o junto al esteroide desde el inicio en casos graves) y deja la esplenectomía para después; textos más antiguos ponían la esplenectomía como segunda línea.'
      ],
      refs: [
        'Barcellini W, Fattizzo B. Autoimmune hemolytic anemias. N Engl J Med 2023 (revisión).',
        'Hill A, et al. Paroxysmal nocturnal haemoglobinuria. Nat Rev Dis Primers 2017.',
        'Harrison. Principios de Medicina Interna, 21e. Cap. Anemias hemolíticas.'
      ]
    }
  },

  compares: {
    'intra-extra': {
      topic: 'hemoliticas', a: 'Intravascular', b: 'Extravascular',
      rows: [
        ['Dónde se destruye', 'Dentro del vaso', 'Bazo e hígado (macrófagos)'],
        ['Hemoglobinuria', 'Sí (orina oscura)', 'No'],
        ['Haptoglobina', 'Indetectable', 'Baja'],
        ['Esplenomegalia', 'Poco común', 'Frecuente'],
        ['Frotis típico', 'Esquistocitos, células mordidas', 'Esferocitos'],
        ['Ejemplos', 'G6PD, PTT, HPN, ABO, válvulas', 'Esferocitosis, AHAI caliente, talasemia'],
        ['Complicación crónica', 'Déficit de hierro (pérdida urinaria)', 'Litiasis pigmentaria']
      ]
    }
  },

  anims: {
    hemoliticas: {
      title: 'Dónde y por qué se rompe el eritrocito',
      steps: [
        { cap: '<b>Hemólisis intravascular.</b> El eritrocito se rompe dentro del vaso. La haptoglobina atrapa la hemoglobina libre hasta agotarse y la LDH sube; el exceso se filtra en el riñón: hemoglobinuria (orina oscura).',
          labels: [[66, 30, 'Ruptura en el vaso'], [30, 108, 'Riñón'], [78, 116, 'Orina oscura'], [124, 112, 'Hapto'], [146, 112, 'LDH']] },
        { cap: '<b>Hemólisis extravascular.</b> Los macrófagos del bazo fagocitan los eritrocitos. El hem se convierte en bilirrubina indirecta, que pasa al hígado y da ictericia. El bazo trabaja de más y crece.',
          labels: [[52, 62, 'Bazo (macrófagos)'], [52, 96, 'Esplenomegalia'], [128, 6, 'Hígado'], [100, 50, 'Bilirrubina ind.'], [128, 110, 'Ictericia']] },
        { cap: '<b>Esferocitosis hereditaria.</b> Sin espectrina o anquirina, el eritrocito pierde membrana y se vuelve esfera. No se deforma, se atora en el cordón esplénico y el macrófago lo destruye. El discocito normal se dobla y pasa.',
          labels: [[40, 8, 'Cordón esplénico'], [122, 8, 'Sinusoide'], [70, 42, 'Esferocitos'], [44, 76, 'Macrófago'], [122, 88, 'Discocito pasa']] },
        { cap: '<b>Déficit de G6PD.</b> Sin glutatión reducido, un oxidante (habas, primaquina, dapsona, sulfas) desnaturaliza la hemoglobina: se forman cuerpos de Heinz. El macrófago los arranca y deja una célula mordida.',
          labels: [[22, 8, 'Habas, fármacos'], [70, 40, 'Poco glutatión'], [52, 88, 'Cuerpos de Heinz'], [104, 34, 'Célula mordida'], [132, 82, 'Macrófago']] },
        { cap: '<b>Coombs directo.</b> Si el eritrocito trae IgG o C3 pegados, el reactivo de antiglobulina une las células vecinas y se aglutinan: Coombs positivo = hemólisis inmune.',
          labels: [[40, 6, 'Eritrocito + IgG'], [110, 6, 'Antiglobulina'], [40, 106, 'Sin reactivo'], [120, 106, 'Aglutinan: Coombs +']] }
      ]
    }
  },

  cards: [
    ['Laboratorio de hemólisis', 'Reticulocitos ↑, LDH ↑, bilirrubina indirecta ↑, haptoglobina ↓'],
    ['Esferocitos + Coombs negativo + CHCM ↑', 'Esferocitosis hereditaria'],
    ['Esferocitos + Coombs positivo (IgG)', 'AHAI caliente'],
    ['Coombs positivo para C3 + acrocianosis', 'Crioaglutininas (IgM)'],
    ['Células mordidas y cuerpos de Heinz', 'Déficit de G6PD'],
    ['Fármacos que precipitan crisis en G6PD', 'Primaquina, dapsona, sulfas, nitrofurantoína, rasburicasa'],
    ['HPN: tríada', 'Hemólisis intravascular, trombosis atípicas, citopenias'],
    ['HPN: diagnóstico', 'Citometría de flujo: ausencia de CD55/CD59'],
    ['Crisis aplásica en esferocitosis', 'Parvovirus B19'],
    ['AHAI caliente: primera línea', 'Prednisona 1 mg/kg/día'],
    ['Hemólisis intravascular: hallazgo urinario', 'Hemoglobinuria y hemosiderinuria'],
    ['Esquistocitos + trombocitopenia', 'Microangiopatía: PTT, SUH, CID, HELLP, HTA maligna'],
    ['Fiebre, dolor lumbar, hipotensión y orina roja minutos después de transfundir', 'Reacción hemolítica aguda ABO: detén la transfusión'],
    ['Bilirrubina indirecta alta con LDH, haptoglobina y reticulocitos normales', 'No es hemólisis: piensa en síndrome de Gilbert'],
    ['AHAI caliente que no responde al esteroide', 'Rituximab (segunda línea); esplenectomía después'],
    ['Antes de una esplenectomía programada', 'Vacunas contra neumococo, meningococo y Hib ≥2 semanas antes']
  ],

  questions: [
    q({ id: 'hemoliticas-01', dif: 1,
      stem: 'Hombre de 22 años con ictericia y orina oscura dos días después de recibir nitrofurantoína. Frotis con células mordidas. Coombs negativo. ¿Diagnóstico más probable?',
      opts: ['Esferocitosis hereditaria', 'Déficit de G6PD', 'AHAI caliente', 'Púrpura trombocitopénica trombótica', 'Drepanocitosis'],
      ans: 1,
      exp: 'Hemólisis intravascular aguda tras un fármaco oxidante en un hombre, con células mordidas (los macrófagos retiran los cuerpos de Heinz): déficit de G6PD.',
      why: ['Daría esferocitos y hemólisis crónica con esplenomegalia, no una crisis aguda tras un fármaco.', '', 'En la AHAI caliente el Coombs directo es positivo y hay esferocitos.', 'La PTT tendría esquistocitos, trombocitopenia y a menudo síntomas neurológicos.', 'En la drepanocitosis habría drepanocitos en el frotis y crisis vasooclusivas desde la infancia.'],
      ref: 'Harrison 21e' }),

    q({ id: 'hemoliticas-02', dif: 1,
      stem: 'Joven de 18 años con anemia leve, esplenomegalia, cálculos biliares y antecedente familiar similar. Esferocitos, CHCM 37, Coombs negativo. ¿Diagnóstico?',
      opts: ['Anemia hemolítica autoinmune caliente', 'Esferocitosis hereditaria', 'Talasemia menor', 'Déficit de G6PD', 'Hemoglobinuria paroxística nocturna'],
      ans: 1,
      exp: 'Esferocitos con Coombs negativo, CHCM alta, herencia y esplenomegalia: esferocitosis hereditaria (defecto de espectrina o anquirina).',
      why: ['En la AHAI caliente también hay esferocitos, pero el Coombs directo sería positivo.', '', 'La talasemia menor es microcítica con CHCM normal o baja, sin esferocitos.', 'El déficit de G6PD da crisis tras oxidantes o infecciones, con células mordidas, no esferocitos.', 'La HPN es hemólisis intravascular adquirida con trombosis y citopenias, sin esferocitos.'],
      ref: 'Harrison 21e' }),

    q({ id: 'hemoliticas-03', dif: 2,
      stem: 'Mujer de 34 años con LES presenta Hb 7, reticulocitos 9%, LDH alta, esferocitos y Coombs directo positivo para IgG. ¿Tratamiento de primera línea?',
      opts: ['Esplenectomía laparoscópica', 'Prednisona 1 mg/kg/día', 'Recambio plasmático diario', 'Evitar la exposición al frío', 'Eculizumab IV'],
      ans: 1,
      exp: 'AHAI caliente (IgG) secundaria a LES: glucocorticoides en primera línea; rituximab si no responde o recae.',
      why: ['La esplenectomía es una opción tardía, después de los esteroides y el rituximab.', '', 'El recambio plasmático no es eficaz en la AHAI caliente; es el tratamiento de la PTT.', 'Evitar el frío es la medida de la enfermedad por crioaglutininas, que es IgM y no IgG.', 'El eculizumab bloquea el complemento y se usa en la HPN, no en la AHAI caliente por IgG.'],
      ref: 'Jäger U, et al. Blood Rev 2020' }),

    q({ id: 'hemoliticas-04', dif: 2,
      stem: 'Hombre de 28 años convaleciente de neumonía por Mycoplasma presenta anemia hemolítica con acrocianosis al salir al frío. Coombs positivo para C3. ¿Tipo de anticuerpo?',
      opts: ['IgG caliente (panreactiva)', 'IgM fría (crioaglutinina)', 'IgA contra eritrocitos', 'IgE ligada a mastocitos', 'IgG anti-ADAMTS13'],
      ans: 1,
      exp: 'Las crioaglutininas son IgM que se unen al eritrocito en el frío y fijan complemento (C3). Asociadas a Mycoplasma, mononucleosis y linfomas.',
      why: ['La IgG caliente daría Coombs positivo para IgG y no empeora con el frío.', '', 'La IgA rara vez causa hemólisis autoinmune y no fija complemento con el frío.', 'La IgE media alergia e hipersensibilidad inmediata, no hemólisis.', 'El anticuerpo anti-ADAMTS13 causa la PTT adquirida, con esquistocitos y trombocitopenia.'],
      ref: 'Harrison 21e' }),

    q({ id: 'hemoliticas-05', dif: 3,
      stem: 'Mujer de 32 años con anemia hemolítica Coombs negativo, orina oscura por las mañanas, pancitopenia leve y trombosis de venas hepáticas (Budd-Chiari). ¿Estudio diagnóstico?',
      opts: ['Electroforesis de hemoglobina', 'Citometría de flujo (CD55/CD59)', 'Prueba de fragilidad osmótica', 'Actividad de ADAMTS13 en plasma', 'Biopsia hepática por vía transyugular'],
      ans: 1,
      exp: 'Hemólisis intravascular + trombosis en sitio atípico + citopenias: hemoglobinuria paroxística nocturna. La citometría muestra pérdida de proteínas ancladas a GPI (CD55, CD59).',
      why: ['Detecta hemoglobinopatías como talasemias o drepanocitosis, que no explican la trombosis hepática.', '', 'Se usa en la esferocitosis hereditaria, que no da trombosis ni hemoglobinuria.', 'Se pide ante sospecha de PTT, con esquistocitos y trombocitopenia grave.', 'Confirmaría el daño hepático, pero no identifica la causa hematológica de la trombosis.'],
      ref: 'Hill A, Nat Rev Dis Primers 2017' }),

    q({ id: 'hemoliticas-06', dif: 2,
      stem: '¿Qué hallazgo apoya más una hemólisis intravascular que extravascular?',
      opts: ['Esplenomegalia con hiperesplenismo', 'Hemoglobinuria con hemosiderinuria', 'Esferocitos en el frotis de sangre', 'Litiasis biliar por pigmento', 'Bilirrubina indirecta elevada'],
      ans: 1,
      exp: 'La hemoglobina libre filtra al riñón cuando se satura la haptoglobina: hemoglobinuria y, días después, hemosiderinuria. La esplenomegalia y los esferocitos apuntan a destrucción extravascular.',
      why: ['La esplenomegalia refleja destrucción en el bazo, típica de la hemólisis extravascular.', '', 'Los esferocitos se forman al perder membrana en el bazo; apuntan a hemólisis extravascular.', 'Aparece en cualquier hemólisis crónica, sobre todo extravascular como la esferocitosis.', 'La bilirrubina indirecta sube en ambos tipos de hemólisis y no los distingue.'],
      ref: 'Harrison 21e' }),

    q({ id: 'hemoliticas-07', dif: 2,
      stem: 'Hombre de 26 años con déficit de G6PD conocido. Tuvo una crisis hace 3 días y le midieron G6PD: sale normal. ¿Cómo interpretas?',
      opts: ['Déficit descartado; suspender restricciones', 'Falso normal; repetir en 2–3 meses', 'Error de laboratorio; repetir hoy', 'Déficit leve; repetir en 1 semana', 'Resultado válido; buscar HPN'],
      ans: 1,
      exp: 'Tras una crisis, los eritrocitos viejos (con menos enzima) se destruyen y quedan reticulocitos con más G6PD: la medición sale falsamente normal. Se repite en 2–3 meses, cuando pasa la reticulocitosis.',
      why: ['Tras una crisis quedan reticulocitos con más enzima y la medición sale falsamente normal; no descarta el déficit.', '', 'Repetir hoy da el mismo resultado porque persisten los reticulocitos con alta actividad de G6PD.', 'A la semana aún hay reticulocitosis; se espera a que pase, unos 2–3 meses.', 'No hay datos de HPN y el déficit de G6PD ya está documentado.'],
      ref: 'Luzzatto L. Lancet 2008' }),

    q({ id: 'hemoliticas-08', dif: 1,
      stem: 'Paciente con válvula aórtica mecánica presenta anemia con esquistocitos, LDH alta y plaquetas normales. ¿Mecanismo?',
      opts: ['Hemólisis autoinmune por IgG', 'Hemólisis mecánica por la prótesis', 'Eritropoyesis ineficaz por déficit de B12', 'Hemólisis oxidativa por déficit de G6PD', 'Secuestro esplénico por hiperesplenismo'],
      ans: 1,
      exp: 'El flujo turbulento a través de la prótesis (sobre todo con fuga paravalvular) fragmenta eritrocitos: hemólisis mecánica o traumática, intravascular, con esquistocitos.',
      why: ['La autoinmune tendría Coombs positivo y esferocitos, no esquistocitos.', '', 'El déficit de B12 da macrocitosis con neutrófilos hipersegmentados, no esquistocitos.', 'El déficit de G6PD da células mordidas y cuerpos de Heinz tras oxidantes.', 'El hiperesplenismo da citopenias por secuestro, sin fragmentación de eritrocitos.'],
      ref: 'Harrison 21e' }),

    q({ id: 'hemoliticas-09', dif: 2,
      stem: 'Niño con esferocitosis hereditaria presenta de repente Hb 4.5 con reticulocitos 0.2% tras un cuadro de fiebre y exantema en mejillas. ¿Causa?',
      opts: ['Crisis hemolítica por infección bacteriana', 'Crisis aplásica por parvovirus B19', 'Secuestro esplénico agudo', 'Ferropenia por pérdidas crónicas', 'AHAI sobreagregada por infección viral'],
      ans: 1,
      exp: 'El parvovirus B19 infecta precursores eritroides y detiene la eritropoyesis por 1–2 semanas. En hemólisis crónica, eso causa anemia grave con reticulocitos muy bajos.',
      why: ['Una crisis hemolítica tendría reticulocitos altos; aquí son de 0.2%.', '', 'El secuestro esplénico da esplenomegalia aguda dolorosa con reticulocitos altos.', 'La ferropenia es gradual y no explica una caída brusca con reticulocitos casi en cero.', 'Una AHAI sobreagregada daría Coombs positivo, y el exantema en mejillas apunta al parvovirus.'],
      ref: 'Harrison 21e' }),

    q({ id: 'hemoliticas-10', dif: 3,
      stem: 'Paciente con HPN que iniciará eculizumab. ¿Qué medida es obligatoria antes?',
      opts: ['Vacuna contra meningococo', 'Esplenectomía', 'Profilaxis con TMP-SMX', 'Anticoagulación con heparina', 'Ácido fólico en dosis altas'],
      ans: 0,
      exp: 'El eculizumab bloquea C5; sin el complejo de ataque de membrana aumenta mucho el riesgo de infección por Neisseria meningitidis. Se vacuna (ACWY y B) y a menudo se da profilaxis antibiótica.',
      why: ['', 'La esplenectomía no tiene papel en la HPN y aumentaría el riesgo de infección.', 'El TMP-SMX previene Pneumocystis; el riesgo con eculizumab es Neisseria meningitidis.', 'La anticoagulación se da si hay trombosis, pero no es requisito para iniciar eculizumab.', 'El ácido fólico se da en la hemólisis crónica, pero no es requisito para iniciar eculizumab.'],
      ref: 'Ficha técnica de eculizumab' }),

    q({ id: 'hemoliticas-11', dif: 2,
      stem: 'Mujer de 50 años recibe un concentrado eritrocitario. A los 10 minutos presenta fiebre, escalofrío, dolor lumbar, hipotensión y orina roja. ¿Qué haces primero?',
      opts: ['Bajar la velocidad y dar paracetamol', 'Detener la transfusión y pasar salina', 'Dar furosemida y continuar la transfusión', 'Dar difenhidramina y continuar la transfusión', 'Dar glucocorticoide IV y terminar la unidad'],
      ans: 1,
      exp: 'Reacción hemolítica aguda por incompatibilidad ABO, casi siempre por un error de identificación: hemólisis intravascular por IgM y complemento, con riesgo de choque, CID y lesión renal. Se detiene la transfusión, se mantiene la vía con salina, se verifica la identidad del paciente y de la unidad, se hidrata para proteger el riñón y se envían la unidad y muestras al banco de sangre (Coombs directo, hemoglobina libre).',
      why: ['Cualquier volumen adicional de sangre incompatible empeora la hemólisis; bajar la velocidad no basta.', '', 'Una transfusión incompatible no se continúa; la furosemida no detiene la hemólisis.', 'Los antihistamínicos son para reacciones alérgicas leves, no para hemólisis por incompatibilidad ABO.', 'No se termina la unidad; el esteroide no detiene la hemólisis mediada por complemento.'],
      ref: 'Harrison 21e · medicina transfusional' }),

    q({ id: 'hemoliticas-12', dif: 2,
      stem: 'Hombre de 21 años con ictericia leve tras 2 días de ayuno por gastroenteritis. Bilirrubina total 3.2 mg/dL (indirecta 2.8). Hb 15, reticulocitos 1%, LDH y haptoglobina normales, transaminasas normales. ¿Diagnóstico más probable?',
      opts: ['Esferocitosis hereditaria', 'Síndrome de Gilbert', 'Déficit de G6PD', 'Hepatitis viral aguda', 'AHAI caliente'],
      ans: 1,
      exp: 'Hiperbilirrubinemia indirecta aislada con ayuno, estrés o infección, sin anemia ni datos de hemólisis (reticulocitos, LDH y haptoglobina normales): síndrome de Gilbert, por menor actividad de la UGT1A1. Es benigno y no requiere tratamiento.',
      why: ['Habría anemia, reticulocitos altos y esferocitos, y aquí la Hb y los reticulocitos son normales.', '', 'Una crisis daría anemia aguda, LDH alta y haptoglobina baja, que aquí son normales.', 'Daría transaminasas altas y bilirrubina mixta, no indirecta aislada.', 'La AHAI caliente daría anemia, esferocitos y Coombs directo positivo, que aquí no hay.'],
      ref: 'Harrison 21e' }),

    q({ id: 'hemoliticas-13', dif: 2,
      stem: 'Mujer de 45 años con AHAI caliente idiopática. Tras 3 semanas de prednisona 1 mg/kg/día su Hb sigue en 7.2 g/dL con LDH alta y reticulocitosis. ¿Siguiente paso más adecuado?',
      opts: ['Realizar esplenectomía', 'Agregar rituximab', 'Iniciar recambio plasmático', 'Suspender el esteroide y observar', 'Iniciar eculizumab'],
      ans: 1,
      exp: 'AHAI caliente que no responde o recae con el esteroide: el rituximab es la segunda línea preferida. La esplenectomía se reserva para cuando falla el rituximab. Busca siempre una causa secundaria (LLC, linfoma, LES, fármacos).',
      why: ['En el consenso actual la esplenectomía se reserva para cuando falla el rituximab.', '', 'El recambio plasmático no es eficaz en la AHAI por IgG; se usa en la PTT.', 'Con Hb de 7.2 g/dL y hemólisis activa, suspender el tratamiento es peligroso.', 'El eculizumab es para la HPN; no es estándar en la AHAI caliente.'],
      ref: 'Jäger U, et al. Blood Rev 2020' }),

    q({ id: 'hemoliticas-14', dif: 2,
      stem: 'Niño de 5 años con diarrea con sangre hace una semana. Ahora está pálido y oligúrico. Hb 7.0, plaquetas 45,000, esquistocitos, LDH alta, creatinina 2.8 mg/dL. TP y TTPa normales. ¿Diagnóstico y manejo?',
      opts: ['PTT; recambio plasmático', 'SUH; soporte sin antibióticos', 'CID; plasma fresco y crioprecipitado', 'AHAI caliente; prednisona 1 mg/kg', 'PTI; IgIV y prednisona'],
      ans: 1,
      exp: 'Diarrea con sangre + anemia microangiopática + trombocitopenia + lesión renal en un niño = SUH típico por E. coli productora de toxina Shiga (O157:H7). El tratamiento es de soporte: líquidos, control de la presión, transfusión si hace falta y diálisis si se requiere. Los antibióticos y antidiarreicos se evitan porque aumentan el riesgo.',
      why: ['La PTT predomina en adultos, con ADAMTS13 <10% y menos daño renal; aquí hubo diarrea con sangre.', '', 'En la CID el TP y el TTPa estarían prolongados; aquí son normales.', 'La AHAI caliente tendría esferocitos y Coombs positivo, sin esquistocitos ni lesión renal.', 'La PTI no da hemólisis, esquistocitos ni lesión renal.'],
      ref: 'Harrison 21e' }),

    q({ id: 'hemoliticas-15', dif: 2,
      stem: 'Joven de 17 años con esferocitosis hereditaria grave y transfusiones frecuentes. Se programa esplenectomía electiva. ¿Qué medida es indispensable antes de la cirugía?',
      opts: ['Suspender el ácido fólico 1 semana antes', 'Vacunar contra bacterias encapsuladas', 'Iniciar eculizumab 2 semanas antes', 'Medir la actividad de G6PD', 'Anticoagulación profiláctica por 6 meses'],
      ans: 1,
      exp: 'Sin bazo aumenta el riesgo de sepsis fulminante por bacterias encapsuladas (neumococo, meningococo, H. influenzae b). Se vacuna al menos 2 semanas antes de la cirugía programada y se educa sobre la fiebre. Si hay litiasis, se valora colecistectomía en el mismo tiempo.',
      why: ['El ácido fólico se mantiene en la hemólisis crónica para sostener la eritropoyesis.', '', 'El eculizumab es para la HPN y otras enfermedades del complemento, no para la esferocitosis.', 'Medir G6PD no cambia la conducta en una esferocitosis ya confirmada.', 'La anticoagulación prolongada no es una medida estándar previa a la esplenectomía.'],
      ref: 'Harrison 21e' }),
    { topic: 'hemoliticas', subj: 'hemato', id: 'hemoliticas-16', dif: 2, stem: 'Hombre de 20 años de Chiapas que inició primaquina por paludismo por P. vivax hace 2 días. Refiere orina color refresco de cola y cansancio. FC 110 lpm, ictericia leve. Hb 8.6 g/dL, reticulocitos 6%, LDH 1,200 U/L, haptoglobina indetectable, CK 90 U/L. Examen general de orina: tira reactiva con sangre +++, 0 a 2 eritrocitos por campo y bilirrubina negativa. ¿Cómo interpretas el examen de orina?', opts: ['Mioglobinuria por rabdomiólisis', 'Hematuria glomerular por glomerulonefritis', 'Bilirrubinuria por colestasis intrahepática', 'Hemoglobinuria por hemólisis intravascular', 'Hematuria por litiasis en la vía urinaria'], ans: 3,
      exp: 'Tira positiva para sangre con casi ningún eritrocito en el microscopio significa pigmento libre: hemoglobina o mioglobina. Con haptoglobina indetectable, LDH alta y CK normal es hemoglobinuria por hemólisis intravascular, aquí por primaquina en un probable déficit de G6PD. La haptoglobina se agota y la hemoglobina sobrante se filtra en el riñón.', why: ['La mioglobina también da tira positiva sin eritrocitos, pero exige una CK muy alta; aquí la CK es de 90 U/L.', 'La hematuria glomerular muestra eritrocitos dismórficos y cilindros en el sedimento; aquí casi no hay eritrocitos.', 'La bilirrubina que sube en la hemólisis es la indirecta, que no se filtra en la orina; la tira es negativa para bilirrubina.', '', 'La litiasis da cólico y abundantes eritrocitos en el sedimento; aquí la tira reacciona con pigmento libre, no con células.'], ref: 'Harrison 21e, cap. Anemias hemolíticas' },
    { topic: 'hemoliticas', subj: 'hemato', id: 'hemoliticas-17', dif: 3, stem: 'Hombre de 62 años con prótesis valvular aórtica mecánica desde hace 6 años, en warfarina con INR en rango. Tiene cansancio progresivo y el ecocardiograma muestra una fuga paravalvular. Hb 9.4 g/dL, VCM 74 fL, reticulocitos 5%, LDH 980 U/L, haptoglobina indetectable, esquistocitos, plaquetas 240,000/µL y ferritina 8 ng/mL. Endoscopia alta y colonoscopia normales. Hemosiderina en orina positiva. ¿Qué mecanismo explica la ferropenia?', opts: ['Sangrado digestivo oculto favorecido por la anticoagulación con warfarina', 'Pérdida urinaria de hierro como hemoglobina y hemosiderina', 'Bloqueo de la ferroportina por hepcidina elevada', 'Secuestro de hierro en los macrófagos del bazo', 'Consumo de hierro por la eritropoyesis acelerada'], ans: 1,
      exp: 'La fuga paravalvular rompe eritrocitos dentro del vaso (esquistocitos, haptoglobina indetectable). La hemoglobina libre se filtra en el riñón; el túbulo guarda su hierro como hemosiderina y lo pierde al descamarse. Con los meses, la hemólisis intravascular crónica vacía los depósitos y aparece ferropenia; la extravascular, en cambio, recicla el hierro en los macrófagos y no lo pierde.', why: ['La warfarina puede desenmascarar lesiones, pero una endoscopia alta y una colonoscopia normales hacen improbable esa fuente.', '', 'La hepcidina alta de la inflamación da ferritina normal o alta; aquí la ferritina de 8 ng/mL indica depósitos vacíos.', 'El secuestro en macrófagos ocurre en la hemólisis extravascular y conserva el hierro en el cuerpo; esta hemólisis es intravascular.', 'La eritropoyesis acelerada reutiliza el hierro reciclado; sin una pérdida externa no vacía los depósitos.'], ref: 'Harrison 21e, cap. Anemias hemolíticas' },
    { topic: 'hemoliticas', subj: 'hemato', id: 'hemoliticas-18', dif: 2, stem: 'Hombre de 73 años con fatiga e ictericia de 3 semanas. Tiene adenopatías cervicales y axilares no dolorosas y bazo palpable a 3 cm. Hb 7.6 g/dL, VCM 102 fL, reticulocitos 11%, leucocitos 52,000/µL con 88% de linfocitos pequeños maduros y sombras de Gumprecht, plaquetas 160,000/µL, LDH 720 U/L, bilirrubina indirecta 2.9 mg/dL y haptoglobina baja. Frotis con esferocitos. Coombs directo positivo para IgG. ¿Cuál es la causa más probable de la anemia?', opts: ['Infiltración de la médula ósea por la leucemia', 'Enfermedad por crioaglutininas IgM asociada a linfoma', 'Anemia hemolítica autoinmune caliente asociada a LLC', 'Hiperesplenismo con secuestro de eritrocitos en el bazo', 'Esferocitosis hereditaria descompensada por la edad'], ans: 2,
      exp: 'Linfocitosis de linfocitos maduros con sombras de Gumprecht, adenopatías y esplenomegalia es LLC. La anemia es hemolítica (reticulocitos 11%, LDH y bilirrubina indirecta altas, haptoglobina baja) con esferocitos y Coombs IgG positivo: AHAI caliente, complicación autoinmune clásica de la LLC, el lupus y los linfomas. Esferocitos con Coombs positivo es AHAI caliente; con Coombs negativo, esferocitosis.', why: ['La infiltración medular da anemia hipoproliferativa con reticulocitos bajos; aquí los reticulocitos de 11% muestran una médula que responde.', 'Las crioaglutininas dan Coombs positivo solo para C3, acrocianosis con el frío y aglutinación en el frotis, no esferocitos con IgG.', '', 'El hiperesplenismo da citopenias leves sin Coombs positivo ni hemólisis tan marcada; además las plaquetas aquí son normales.', 'La esferocitosis hereditaria tiene Coombs negativo y se manifiesta desde la infancia, casi siempre con antecedente familiar.'], ref: 'Barcellini NEJM 2023; Harrison 21e' },
    { topic: 'hemoliticas', subj: 'hemato', id: 'hemoliticas-19', dif: 3, stem: 'Mujer de 71 años con 2 años de fatiga y dedos y orejas que se ponen morados cada invierno. No ha tenido infecciones recientes y requirió 2 transfusiones en 3 meses. Hb 7.4 g/dL, reticulocitos 7%, LDH 610 U/L, haptoglobina indetectable. El frotis muestra aglutinación de eritrocitos. Coombs directo positivo para C3 y negativo para IgG; título de crioaglutininas 1:4,096. Tomografía sin adenopatías. ¿Cuál es el tratamiento más adecuado?', opts: ['Prednisona 1 mg/kg/día por 3 semanas', 'Esplenectomía tras vacunar contra encapsulados', 'Inmunoglobulina intravenosa 1 g/kg por 2 días', 'Ácido fólico y observación sin otro tratamiento', 'Rituximab 375 mg/m² semanal por 4 dosis'], ans: 4,
      exp: 'Acrocianosis con el frío, aglutinación en el frotis y Coombs positivo solo para C3 con título alto son enfermedad por crioaglutininas. La IgM fija complemento en el frío y el hígado retira los eritrocitos cubiertos de C3: por eso fallan esteroides y esplenectomía. Con anemia que requiere transfusiones: rituximab 375 mg/m² semanal por 4 dosis, además de evitar el frío y transfundir sangre calentada (o un inhibidor del complemento como sutimlimab).', why: ['Los esteroides funcionan en la AHAI caliente por IgG, pero sirven poco en la enfermedad por crioaglutininas.', 'En las crioaglutininas los eritrocitos cubiertos de C3 se destruyen sobre todo en el hígado, así que quitar el bazo no ayuda.', 'La inmunoglobulina intravenosa tiene poca eficacia en la hemólisis por crioaglutininas y no es un tratamiento de primera línea.', 'La observación basta en la enfermedad leve; esta paciente depende de transfusiones y necesita un tratamiento dirigido.', ''], ref: 'Jäger et al. 2020, consenso AHAI; Barcellini NEJM 2023' },
    { topic: 'hemoliticas', subj: 'hemato', id: 'hemoliticas-20', dif: 3, stem: 'Joven de 19 años con esferocitosis hereditaria grave a quien se le hizo esplenectomía hace 1 año, después de vacunarse. Antes tenía Hb de 8 g/dL, ictericia y transfusiones frecuentes. Hoy está asintomático: Hb 13.9 g/dL, reticulocitos 1.4%, bilirrubina indirecta 0.8 mg/dL y LDH normal. El frotis muestra esferocitos abundantes y cuerpos de Howell-Jolly. ¿Cómo interpretas el frotis?', opts: ['Esperado: el defecto de membrana persiste sin el bazo', 'Bazo accesorio que reanuda la destrucción de esferocitos', 'AHAI caliente sobreagregada después de la cirugía', 'Error diagnóstico inicial: era una AHAI caliente', 'Fracaso de la esplenectomía que exige otro tratamiento'], ans: 0,
      exp: 'El defecto de espectrina o anquirina está en el eritrocito, así que la médula sigue fabricando esferocitos. La esplenectomía quita el filtro donde se atoraban y se destruían: la Hb, la bilirrubina y la LDH se normalizan aunque el frotis no cambie. Los cuerpos de Howell-Jolly confirman que ya no hay bazo funcional y recuerdan el riesgo de infección por encapsulados.', why: ['', 'Un bazo accesorio activo haría reaparecer la anemia y borraría los cuerpos de Howell-Jolly; aquí ambos datos indican asplenia funcional.', 'Una AHAI daría anemia, reticulocitosis y LDH alta; este paciente tiene Hb, reticulocitos y LDH normales.', 'En la esferocitosis los esferocitos persisten tras la esplenectomía; verlos no obliga a replantear el diagnóstico ni a buscar AHAI.', 'La esplenectomía no busca borrar los esferocitos sino quitar el sitio donde se destruyen; con Hb normal, funcionó.'], ref: 'Harrison 21e, cap. Anemias hemolíticas' },
    { topic: 'hemoliticas', subj: 'hemato', id: 'hemoliticas-21', dif: 3, stem: 'Hombre de 24 años con linfoma de Burkitt que inicia quimioterapia. Por ácido úrico de 12 mg/dL y creatinina de 1.6 mg/dL recibe rasburicasa. A las 24 h tiene orina oscura, ictericia y SpO2 de 88% con PaO2 normal. La Hb baja de 13.1 a 8.4 g/dL; LDH 2,100 U/L, haptoglobina indetectable, Coombs directo negativo y células mordidas en el frotis. A los 9 años tuvo ictericia tras comer habas. ¿Qué mecanismo explica la hemólisis?', opts: ['Anticuerpos IgG contra el eritrocito inducidos por el fármaco', 'Lisis por complemento de eritrocitos sin CD55 ni CD59', 'Oxidación de la hemoglobina por el peróxido que genera el fármaco', 'Fragmentación de eritrocitos en microtrombos por la lisis tumoral aguda', 'Infiltración de la médula ósea por el linfoma de Burkitt'], ans: 2,
      exp: 'La rasburicasa convierte el ácido úrico en alantoína y libera peróxido de hidrógeno. Sin G6PD no hay NADPH ni glutatión reducido para neutralizarlo: la hemoglobina se oxida (cuerpos de Heinz, células mordidas, metahemoglobina que baja la SpO2) y hay hemólisis intravascular. La pista era la ictericia tras comer habas: antes de la rasburicasa se tamiza G6PD y, si falta, se usa alopurinol.', why: ['La hemólisis inmune por fármacos da Coombs directo positivo; aquí es negativo y hay células mordidas.', 'La HPN es una hemólisis crónica por una clona adquirida; no aparece de golpe tras un fármaco ni da células mordidas.', '', 'La microangiopatía deja esquistocitos y plaquetas bajas; este frotis muestra células mordidas, propias del daño oxidativo.', 'La infiltración medular da anemia hipoproliferativa progresiva, no una caída aguda de la Hb con LDH alta y haptoglobina indetectable.'], ref: 'Harrison 21e; ficha técnica de rasburicasa (FDA)' },
    { topic: 'hemoliticas', subj: 'hemato', id: 'hemoliticas-22', dif: 2, stem: 'Mujer de 29 años con fatiga, ictericia y disnea de esfuerzo de 2 semanas. No hay antecedentes familiares de anemia ni de cálculos biliares, ni fármacos nuevos. FC 108 lpm; bazo palpable a 2 cm. Hb 7.8 g/dL, VCM 98 fL, reticulocitos 12%, LDH 860 U/L, bilirrubina indirecta 3.1 mg/dL, haptoglobina indetectable y plaquetas 230,000/µL. El frotis muestra abundantes esferocitos, sin esquistocitos. ¿Cuál es el siguiente estudio?', opts: ['Prueba de unión a eosina-5-maleimida por citometría', 'Prueba de antiglobulina directa (Coombs directo)', 'Citometría de flujo para CD55 y CD59', 'Actividad de G6PD en eritrocitos', 'Electroforesis de hemoglobina'], ans: 1,
      exp: 'Reticulocitosis, LDH y bilirrubina indirecta altas y haptoglobina indetectable confirman hemólisis; los esferocitos la sitúan en AHAI caliente o esferocitosis hereditaria. El Coombs directo las separa: positivo es AHAI caliente; negativo es esferocitosis, y entonces se pide la prueba EMA. Un inicio agudo en una adulta sin historia familiar hace más probable la causa autoinmune.', why: ['La prueba EMA confirma esferocitosis hereditaria, pero se pide si el Coombs es negativo; este cuadro agudo sin historia familiar sugiere causa inmune.', '', 'Se pide ante hemólisis Coombs negativo con trombosis atípica o citopenias; en la HPN no predominan los esferocitos.', 'El déficit de G6PD da células mordidas tras un oxidante, no esferocitos; y medirla en plena hemólisis da falsos normales.', 'Sirve para hemoglobinopatías como drepanocitosis o talasemias, con drepanocitos o células en diana en el frotis, no esferocitos.'], ref: 'Harrison 21e; Barcellini NEJM 2023' }
  ]
};
