// Tema 65 · Mieloma múltiple y gammapatías monoclonales (Hematología, semana 10)
const T = { topic: 'mieloma', subj: 'hemato' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    mieloma: {
      hook: 'Adulto mayor con dolor de espalda, anemia, creatinina alta y calcio alto: CRAB. Pide electroforesis e inmunofijación en suero y orina y cadenas ligeras libres; confirma con ≥10% de células plasmáticas clonales. GMSI: pico pequeño sin daño → solo vigilar.',
      nn: [], yt: 'multiple myeloma CRAB MGUS amyloidosis',
      video: [
        { ch: 'La célula plasmática que se clona', sc: [
          { v: { k: 'title', t: 'Mieloma múltiple', s: 'Semana 10 · Hematología' },
            say: 'Semana diez de Hematología: el mieloma múltiple y las gammapatías monoclonales. Una célula plasmática se clona y produce una sola inmunoglobulina, el pico monoclonal. Vas a aprender a reconocer el daño que causa, a distinguir el mieloma de la gammapatía de significado incierto y a decidir cuándo se trata.' },
          { v: { k: 'case', t: 'Dolor de espalda que no cede', p: { name: 'Don Ernesto', age: 68, sex: 'H', skin: '#C98B62', hair: '#B0B0B0', gown: '#FF8FD0' }, text: 'Tres meses con dolor lumbar que no mejora con reposo, cansancio y dos neumonías este año. Constipado y confundido en los últimos días.', vit: { Hb: '8.9', Cr: '2.4', Ca: '12.6', Prot: '9.8' } },
            say: 'Don Ernesto tiene sesenta y ocho años y tres meses con dolor lumbar que no mejora con reposo, cansancio y dos neumonías este año. En los últimos días está estreñido y confundido. Tiene hemoglobina de ocho punto nueve, creatinina de dos punto cuatro, calcio de doce punto seis y proteínas totales altas con albúmina normal.' },
          { v: { k: 'flow', t: 'Espectro', steps: ['GMSI: pico pequeño, sin daño', 'Mieloma latente: más clonas, sin daño', 'Mieloma activo: daño a órganos (CRAB)', 'Leucemia de células plasmáticas'] },
            say: 'Las gammapatías son un espectro. La gammapatía monoclonal de significado incierto tiene un pico pequeño y ningún daño, y progresa alrededor de uno por ciento al año. El mieloma latente tiene más células clonales pero tampoco daño. El mieloma activo ya causa daño a órganos. Y en el extremo, la leucemia de células plasmáticas.' }
        ] },
        { ch: 'CRAB y otros daños', sc: [
          { v: { k: 'list', t: 'CRAB', items: ['C: calcio alto (mayor de 11)', 'R: riñón (creatinina mayor de 2 o TFG menor de 40)', 'A: anemia (Hb menor de 10)', 'B: lesiones óseas líticas'] },
            say: 'El daño del mieloma se resume en CRAB. Calcio alto, por la destrucción ósea. Riñón dañado, sobre todo por cadenas ligeras que tapan los túbulos, el riñón de mieloma. Anemia, porque las células plasmáticas desplazan a la médula. Y lesiones óseas líticas, en sacabocado, con fracturas patológicas y dolor de espalda.' },
          { v: { k: 'list', t: 'Marcadores que ya definen mieloma (SLiM)', items: ['60% o más de células plasmáticas clonales', 'Cociente de cadenas ligeras 100 o más', 'Más de una lesión focal en la RM'] },
            say: 'Además, hay tres marcadores que por sí solos definen mieloma activo aunque no haya CRAB: sesenta por ciento o más de células plasmáticas en la médula, un cociente de cadenas ligeras libres afectada sobre no afectada de cien o más, y más de una lesión focal en la resonancia.' },
          { v: { k: 'list', t: 'Otros datos', items: ['Infecciones: hipogammaglobulinemia funcional', 'Rouleaux en el frotis', 'VSG muy alta, brecha proteica', 'Brecha aniónica baja', 'Hiperviscosidad (más en IgA y Waldenström)'] },
            say: 'Otros datos: infecciones repetidas, porque las inmunoglobulinas normales caen; eritrocitos en pilas de monedas, el rouleaux; sedimentación muy alta; proteínas totales altas con albúmina normal, la brecha proteica; brecha aniónica baja; y a veces hiperviscosidad.' },
          { v: { k: 'tip', kind: 'trap', t: 'La gammagrafía ósea sale NEGATIVA en mieloma: las lesiones son líticas sin osteoblastos. Pide TC de cuerpo entero de baja dosis, PET-CT o RM.' },
            say: 'Trampa: pedir gammagrafía ósea. En el mieloma sale negativa porque las lesiones son puramente líticas, sin actividad de osteoblastos. Se pide tomografía de cuerpo entero de baja dosis, PET CT o resonancia. Por la misma razón, la fosfatasa alcalina suele ser normal.' }
        ] },
        { ch: 'Diagnóstico', sc: [
          { v: { k: 'flow', t: 'Estudios', steps: ['Electroforesis de proteínas en suero', 'Inmunofijación en suero y orina', 'Cadenas ligeras libres en suero (kappa y lambda)', 'Aspirado y biopsia de médula', 'TC de baja dosis, PET-CT o RM'] },
            say: 'Los estudios: electroforesis de proteínas en suero, que muestra el pico; inmunofijación en suero y orina, que dice qué inmunoglobulina es; cadenas ligeras libres en suero, kappa y lambda, porque en veinte por ciento de los mielomas solo hay cadenas ligeras y la electroforesis puede no mostrar pico; médula ósea; e imagen ósea.' },
          { v: { k: 'big', h: 'Mieloma activo', t: '≥10% plasmáticas', s: 'Células plasmáticas clonales ≥10% (o plasmocitoma) + un evento: CRAB o SLiM.' },
            say: 'El diagnóstico de mieloma activo: diez por ciento o más de células plasmáticas clonales en la médula, o un plasmocitoma demostrado, más al menos un evento definitorio, CRAB o uno de los marcadores SLiM.' },
          { v: { k: 'vs', a: 'GMSI', b: 'Mieloma activo', rows: [['Pico M', 'Menor de 3 g/dL', 'Cualquiera'], ['Plasmáticas en médula', 'Menos de 10%', '10% o más'], ['CRAB', 'No', 'Sí'], ['Conducta', 'Vigilar cada 6 a 12 meses', 'Tratar']] },
            say: 'La gammapatía de significado incierto tiene pico menor de tres gramos, menos de diez por ciento de células plasmáticas y nada de daño: solo se vigila cada seis a doce meses. El mieloma activo se trata.' },
          { v: { k: 'quiz', q: 'Hombre de 70 años con pico IgG de 1.2 g/dL, 4% de plasmáticas, Hb, Cr y Ca normales. ¿Qué haces?', opts: ['Quimioterapia', 'Vigilancia: es GMSI', 'Trasplante de médula'], a: 1 },
            say: 'Pausa. Hombre de setenta años con pico IgG de uno punto dos gramos, cuatro por ciento de células plasmáticas y hemoglobina, creatinina y calcio normales. ¿Qué haces?',
            exp: 'Vigilancia: es una gammapatía monoclonal de significado incierto. No se trata; se repiten electroforesis, biometría, creatinina y calcio cada seis a doce meses.' }
        ] },
        { ch: 'Tratamiento y urgencias', sc: [
          { v: { k: 'list', t: 'Tratamiento del mieloma', items: ['Cuádruple: daratumumab + bortezomib + lenalidomida + dexametasona', 'Apto: trasplante autólogo tras la inducción', 'Mantenimiento con lenalidomida', 'Bisfosfonato o denosumab para el hueso', 'Profilaxis de trombosis con lenalidomida'] },
            say: 'Hoy se induce con cuatro fármacos: daratumumab, que es anti CD treinta y ocho, bortezomib, un inhibidor del proteasoma, lenalidomida, un inmunomodulador, y dexametasona. Si el paciente es apto, sigue trasplante autólogo y mantenimiento con lenalidomida. Todos reciben ácido zoledrónico o denosumab para el hueso, y con lenalidomida, profilaxis de trombosis.' },
          { v: { k: 'list', t: 'Urgencias del mieloma', items: ['Hipercalcemia: salina, calcitonina, zoledronato', 'Riñón de mieloma: hidratación, dexametasona y bortezomib rápido', 'Compresión medular: dexametasona, RM urgente, radioterapia', 'Hiperviscosidad: plasmaféresis', 'Infecciones: vacunas, IgIV si recurrentes'] },
            say: 'Las urgencias: hipercalcemia, con salina, calcitonina y zoledronato. Riñón de mieloma, con hidratación y tratamiento rápido para bajar las cadenas ligeras, evitando antiinflamatorios y contraste. Compresión medular, con dexametasona, resonancia urgente y radioterapia o cirugía. Hiperviscosidad, con plasmaféresis. Y las infecciones, con vacunas e inmunoglobulina si son recurrentes.' },
          { v: { k: 'list', t: 'Amiloidosis AL', items: ['Cadenas ligeras (sobre todo lambda) en fibrillas', 'Síndrome nefrótico, IC restrictiva', 'Macroglosia, púrpura periorbitaria', 'Neuropatía, hepatomegalia', 'Rojo Congo: birrefringencia verde manzana'] },
            say: 'La amiloidosis AL es una gammapatía donde las cadenas ligeras forman fibrillas que se depositan: síndrome nefrótico, insuficiencia cardiaca restrictiva con voltaje bajo en el electro, macroglosia, púrpura alrededor de los ojos, neuropatía y hepatomegalia. Se confirma con biopsia de grasa abdominal teñida con rojo Congo, que da birrefringencia verde manzana.' },
          { v: { k: 'quiz', q: 'Don Ernesto: dolor lumbar, Ca 12.6, Cr 2.4, Hb 8.9. ¿Qué pides?', opts: ['Gammagrafía ósea', 'Electroforesis e inmunofijación en suero y orina, cadenas ligeras libres y médula', 'Solo PSA'], a: 1 },
            say: 'Pausa. Con dolor lumbar, calcio alto, creatinina alta y anemia, ¿qué estudios pides a don Ernesto?',
            exp: 'Electroforesis e inmunofijación en suero y orina, cadenas ligeras libres y médula ósea, además de imagen ósea con tomografía de baja dosis. La gammagrafía ósea sale negativa en el mieloma.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Don Ernesto: final del caso', items: ['Pico IgG kappa; cociente de cadenas 180', '35% de plasmáticas en médula', 'TC: lesiones líticas en vértebras y cráneo', 'Salina, zoledronato; Ca normal en 3 días', 'Dara-VRd; trasplante autólogo después'] },
            say: 'Don Ernesto tiene un pico IgG kappa, cociente de cadenas ligeras de ciento ochenta y treinta y cinco por ciento de células plasmáticas: mieloma activo. La tomografía muestra lesiones líticas en vértebras y cráneo. Recibe salina y zoledronato, y su calcio se normaliza en tres días. Inicia daratumumab, bortezomib, lenalidomida y dexametasona, y después se valorará trasplante autólogo.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Adulto mayor con dolor óseo + anemia + insuficiencia renal o hipercalcemia: piensa en mieloma y pide cadenas ligeras libres además de la electroforesis.' },
            say: 'Perla: adulto mayor con dolor óseo, anemia e insuficiencia renal o calcio alto, piensa en mieloma y pide cadenas ligeras libres, porque la electroforesis sola puede pasar por alto el mieloma de cadenas ligeras.' },
          { v: { k: 'mnemo', t: 'CRAB + ≥10% plasmáticas = mieloma', d: 'GMSI: pico <3 g, <10%, sin daño → vigilar. Gammagrafía negativa. Amiloidosis AL: rojo Congo verde manzana.' },
            say: 'Llévate esto: CRAB más diez por ciento de células plasmáticas es mieloma; sin daño, vigilar. Ahora practica en el algoritmo del taller y en la guardia de don Ernesto.' }
        ] }
      ],
      sections: [
        { h: 'Espectro de las gammapatías', html: `
<div class="tablewrap"><table class="mini">
<tr><th></th><th>Pico M sérico</th><th>Plasmáticas clonales</th><th>Daño (CRAB/SLiM)</th><th>Conducta</th></tr>
<tr><td><b>GMSI</b></td><td>&lt;3 g/dL</td><td>&lt;10 %</td><td>No</td><td>Vigilar (progresión ~1 %/año)</td></tr>
<tr><td>Mieloma latente</td><td>≥3 g/dL (o proteinuria M ≥500 mg/24 h)</td><td>10–59 %</td><td>No</td><td>Vigilar; tratar en alto riesgo</td></tr>
<tr><td><b>Mieloma activo</b></td><td>Cualquiera</td><td>≥10 % o plasmocitoma</td><td><b>Sí</b></td><td>Tratar</td></tr>
</table></div>
<ul><li>Otras: macroglobulinemia de <b>Waldenström</b> (IgM, linfoplasmocítico, MYD88; hiperviscosidad, adenopatías, sin lesiones líticas), <b>amiloidosis AL</b>, plasmocitoma solitario, POEMS.</li></ul>` },
        { h: 'Clínica del mieloma', html: `
<ul>
<li><b>CRAB</b>: <b>C</b>alcio &gt;11 mg/dL · <b>R</b>iñón: creatinina &gt;2 mg/dL o depuración &lt;40 mL/min · <b>A</b>nemia: Hb &lt;10 o 2 g/dL por debajo del normal · <b>B</b>one: ≥1 lesión lítica.</li>
<li><b>SLiM</b> (definen mieloma aunque no haya CRAB): ≥<b>60 %</b> plasmáticas, cociente de cadenas ligeras ≥<b>100</b>, &gt;1 lesión focal en <b>RM</b>.</li>
<li>Otros: dolor óseo (lumbar), fracturas patológicas, <b>infecciones</b> (neumococo; hipogammaglobulinemia funcional), <b>rouleaux</b>, VSG muy alta, brecha proteica (proteínas totales − albúmina &gt;4), brecha aniónica baja, hiperviscosidad, neuropatía, amiloidosis.</li>
<li>Riñón de mieloma: nefropatía por cilindros de cadenas ligeras; precipitan deshidratación, AINE, contraste, hipercalcemia.</li>
</ul>` },
        { h: 'Diagnóstico', html: `
<ul>
<li><b>Electroforesis de proteínas en suero</b> + <b>inmunofijación en suero y orina</b> + <b>cadenas ligeras libres en suero</b> (κ/λ). La tira reactiva de orina no detecta Bence Jones.</li>
<li><b>Aspirado y biopsia de médula</b>: % de plasmáticas clonales; FISH para riesgo citogenético (alto: del(17p), t(4;14), t(14;16), ganancia 1q).</li>
<li>Imagen: <b>TC de cuerpo entero de baja dosis</b>, PET-CT o RM. La <b>gammagrafía ósea es negativa</b> (lesiones líticas sin actividad osteoblástica); fosfatasa alcalina normal.</li>
<li>Estadificación: <b>R-ISS / R2-ISS</b> (albúmina, β2-microglobulina, LDH, citogenética).</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li>Inducción: <b>cuádruple con daratumumab</b> (anti-CD38) + <b>bortezomib</b> (inhibidor del proteasoma) + <b>lenalidomida</b> (inmunomodulador) + <b>dexametasona</b> (D-VRd).</li>
<li>Apto: <b>trasplante autólogo</b> de progenitores tras la inducción; mantenimiento con lenalidomida. No apto: daratumumab + lenalidomida + dexametasona (DRd).</li>
<li>Soporte: <b>ácido zoledrónico o denosumab</b> (todos); profilaxis de TEV con lenalidomida (aspirina o anticoagulante); aciclovir con bortezomib (zóster); vacunas; IgIV si infecciones recurrentes con IgG baja.</li>
<li>Efectos: bortezomib → neuropatía periférica; lenalidomida/talidomida → trombosis, teratogenicidad; daratumumab → reacciones a la infusión, interfiere con las pruebas cruzadas.</li>
<li>Recaída: carfilzomib, pomalidomida, CAR-T, anticuerpos biespecíficos.</li>
</ul>` },
        { h: 'Urgencias y amiloidosis', html: `
<ul>
<li><b>Hipercalcemia</b>: salina, calcitonina, zoledronato (denosumab si ERC), dexametasona.</li>
<li><b>LRA</b>: hidratación, evitar nefrotóxicos, tratamiento rápido con bortezomib-dexametasona.</li>
<li><b>Compresión medular</b>: dexametasona, RM urgente, radioterapia/cirugía.</li>
<li><b>Hiperviscosidad</b> (cefalea, visión borrosa, hemorragias retinianas, sangrado mucoso): <b>plasmaféresis</b>.</li>
<li><b>Amiloidosis AL</b>: cadenas ligeras (sobre todo λ) → síndrome nefrótico, miocardiopatía restrictiva (voltaje bajo con pared gruesa), macroglosia, púrpura periorbitaria, neuropatía, hepatomegalia. Biopsia de grasa abdominal: <b>rojo Congo con birrefringencia verde manzana</b>. Tratamiento: daratumumab-CyBorD.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Adulto mayor con dolor lumbar, anemia, creatinina y calcio altos → <b>mieloma</b> → electroforesis, inmunofijación, cadenas ligeras y médula.</li>
<li>Rx de cráneo en "sacabocado" → lesiones líticas; la <b>gammagrafía es negativa</b>.</li>
<li>Pico M de 1.2 g, 4 % plasmáticas, sin daño → <b>GMSI</b>: vigilar.</li>
<li>Rouleaux en el frotis → paraproteína.</li>
<li>Síndrome nefrótico + macroglosia + IC con voltaje bajo → <b>amiloidosis AL</b> → rojo Congo.</li>
<li>Pico IgM con hiperviscosidad y adenopatías → <b>Waldenström</b> → plasmaféresis.</li>
</ul>` }
      ],
      mnemo: { t: 'CRAB + ≥10% plasmáticas = mieloma', d: 'GMSI: pico <3 g, <10%, sin daño → vigilar. Gammagrafía negativa. Amiloidosis AL: rojo Congo verde manzana.' },
      pearl: 'En el mieloma de cadenas ligeras la electroforesis puede salir casi normal: pide siempre cadenas ligeras libres en suero.',
      trap: 'La gammagrafía ósea es negativa en el mieloma: usa TC de baja dosis, PET-CT o RM; y no des AINE ni contraste a un paciente con mieloma y riñón en riesgo.',
      guide: [
        'IMWG 2014: criterios de mieloma con CRAB o marcadores SLiM (≥60% plasmáticas, cociente de cadenas ≥100, >1 lesión en RM).',
        'Inducción cuádruple con daratumumab (PERSEUS 2024) es el nuevo estándar en pacientes aptos; VRd sigue siendo válido en muchos centros y libros.',
        'Tu guía de Hemato (Ximena) solo cubre anemias; este tema sigue guías internacionales. Si tu profesor tiene diapositivas, compártelas y ajusto los puntos.'
      ],
      refs: [
        'Rajkumar SV, et al. International Myeloma Working Group updated criteria for the diagnosis of multiple myeloma. Lancet Oncol 2014.',
        'Sonneveld P, et al. Daratumumab, bortezomib, lenalidomide, and dexamethasone for multiple myeloma (PERSEUS). N Engl J Med 2024.',
        'Kyle RA, et al. Long-term follow-up of monoclonal gammopathy of undetermined significance. N Engl J Med 2018.',
        'Palladini G, Merlini G. How I treat AL amyloidosis. Blood 2022.'
      ]
    }
  },

  cards: [
    ['CRAB', 'Calcio >11, Riñón (Cr >2), Anemia (Hb <10), lesiones óseas líticas'],
    ['SLiM', '≥60% plasmáticas, cociente de cadenas ligeras ≥100, >1 lesión focal en RM'],
    ['Criterio de médula para mieloma', '≥10% de células plasmáticas clonales (o plasmocitoma)'],
    ['GMSI', 'Pico <3 g/dL, <10% plasmáticas, sin daño: vigilar'],
    ['Estudios de gammapatía', 'Electroforesis + inmunofijación en suero y orina + cadenas ligeras libres'],
    ['Imagen ósea en mieloma', 'TC de baja dosis, PET-CT o RM (gammagrafía negativa)'],
    ['Frotis del mieloma', 'Rouleaux (pilas de monedas)'],
    ['Riñón de mieloma', 'Nefropatía por cilindros de cadenas ligeras; evitar AINE y contraste'],
    ['Inducción actual', 'Daratumumab + bortezomib + lenalidomida + dexametasona'],
    ['Efecto adverso del bortezomib', 'Neuropatía periférica (y reactivación de zóster: aciclovir)'],
    ['Efecto adverso de la lenalidomida', 'Trombosis venosa: profilaxis; teratógena'],
    ['Amiloidosis AL', 'Nefrótico, IC restrictiva, macroglosia; rojo Congo verde manzana'],
    ['Waldenström', 'IgM: hiperviscosidad, adenopatías; plasmaféresis'],
    ['Hiperviscosidad', 'Cefalea, visión borrosa, sangrado mucoso: plasmaféresis']
  ],

  questions: [
    q({ id: 'mieloma-01', dif: 1, stem: 'Hombre de 68 años con dolor lumbar, Hb 8.9, Cr 2.4 y Ca 12.6. ¿Qué sospechas?', opts: ['Metástasis de próstata', 'Mieloma múltiple', 'Hiperparatiroidismo primario', 'Osteoporosis', 'Enfermedad de Paget'], ans: 1,
      exp: 'CRAB en adulto mayor: mieloma.', why: ['Lesiones blásticas, sin anemia ni riñón típicamente.', '', 'No explica anemia ni riñón.', 'No da hipercalcemia.', 'Fosfatasa alta, calcio normal.'], ref: 'IMWG 2014' }),
    q({ id: 'mieloma-02', dif: 2, stem: '¿Qué estudios forman el tamizaje de gammapatía monoclonal?', opts: ['Solo electroforesis en suero', 'Electroforesis + inmunofijación (suero y orina) + cadenas ligeras libres', 'Tira reactiva de orina', 'Gammagrafía ósea', 'PSA'], ans: 1,
      exp: 'La combinación detecta casi todos los mielomas, incluidos los de cadenas ligeras.', why: ['Pierde mielomas de cadenas ligeras.', '', 'No detecta Bence Jones.', 'Negativa en mieloma.', 'No.'], ref: 'IMWG' }),
    q({ id: 'mieloma-03', dif: 2, stem: '¿Por qué la gammagrafía ósea puede salir negativa en el mieloma?', opts: ['Las lesiones son blásticas', 'Las lesiones son líticas sin actividad osteoblástica', 'Porque no hay lesiones óseas', 'Por la insuficiencia renal', 'Por la anemia'], ans: 1,
      exp: 'El mieloma inhibe a los osteoblastos (DKK1): lesiones puramente líticas, fosfatasa alcalina normal.', why: ['Lo contrario.', '', 'Sí las hay.', 'No.', 'No.'], ref: 'IMWG' }),
    q({ id: 'mieloma-04', dif: 2, stem: 'Hombre de 70 años con pico IgG de 1.2 g/dL, 4% de plasmáticas y sin CRAB. ¿Conducta?', opts: ['Quimioterapia', 'Vigilancia periódica (GMSI)', 'Trasplante autólogo', 'Radioterapia', 'Bisfosfonato y dexametasona'], ans: 1,
      exp: 'GMSI: progresa ~1%/año; se vigila.', why: ['No.', '', 'No.', 'No.', 'No.'], ref: 'Kyle 2018' }),
    q({ id: 'mieloma-05', dif: 2, stem: 'Hallazgo en frotis típico del mieloma.', opts: ['Esquistocitos', 'Rouleaux', 'Dacriocitos', 'Esferocitos', 'Células en diana'], ans: 1,
      exp: 'La paraproteína reduce la carga negativa de los eritrocitos: pilas de monedas.', why: ['MAT.', '', 'Mielofibrosis.', 'Esferocitosis/AHAI.', 'Talasemia/hepatopatía.'], ref: 'Hoffman' }),
    q({ id: 'mieloma-06', dif: 3, stem: 'Paciente sin CRAB con 65% de plasmáticas clonales en médula. ¿Diagnóstico?', opts: ['GMSI', 'Mieloma latente', 'Mieloma activo (marcador SLiM)', 'Plasmocitoma', 'Waldenström'], ans: 2,
      exp: '≥60% de plasmáticas es un evento definitorio de mieloma aunque no haya CRAB.', why: ['No.', 'Lo sería con <60% y sin SLiM.', '', 'No.', 'IgM.'], ref: 'IMWG 2014' }),
    q({ id: 'mieloma-07', dif: 2, stem: 'Inducción estándar actual en mieloma apto para trasplante.', opts: ['Melfalán-prednisona', 'Daratumumab + bortezomib + lenalidomida + dexametasona', 'R-CHOP', 'Imatinib', 'ABVD'], ans: 1,
      exp: 'D-VRd y después trasplante autólogo con mantenimiento de lenalidomida.', why: ['Antiguo.', '', 'Linfoma.', 'LMC.', 'Hodgkin.'], ref: 'PERSEUS 2024' }),
    q({ id: 'mieloma-08', dif: 2, stem: 'Efecto adverso característico del bortezomib.', opts: ['Trombosis venosa', 'Neuropatía periférica', 'Fibrosis pulmonar', 'Cistitis hemorrágica', 'QT largo'], ans: 1,
      exp: 'Neuropatía periférica (menor por vía SC); también reactivación de zóster.', why: ['Lenalidomida.', '', 'Bleomicina.', 'Ciclofosfamida.', 'Arsénico.'], ref: 'NCCN' }),
    q({ id: 'mieloma-09', dif: 2, stem: 'Paciente con mieloma que inicia lenalidomida. ¿Qué profilaxis necesita?', opts: ['Contra tromboembolia (aspirina o anticoagulante según riesgo)', 'Contra Pneumocystis solamente', 'Ninguna', 'Antifúngica', 'Contra TB'], ans: 0,
      exp: 'Los IMiD aumentan el riesgo de TEV.', why: ['', 'No es la principal.', 'Sí necesita.', 'No.', 'No.'], ref: 'IMWG' }),
    q({ id: 'mieloma-10', dif: 2, stem: 'Fármaco óseo indicado en todo mieloma activo.', opts: ['Teriparatida', 'Ácido zoledrónico o denosumab', 'Calcitonina crónica', 'Estrógenos', 'Vitamina A'], ans: 1,
      exp: 'Reducen eventos óseos; denosumab si hay ERC.', why: ['Contraindicada (anabólico).', '', 'Solo aguda.', 'No.', 'No.'], ref: 'IMWG' }),
    q({ id: 'mieloma-11', dif: 3, stem: 'Hombre con síndrome nefrótico, macroglosia, púrpura periorbitaria e IC con pared gruesa y voltaje bajo en el ECG. ¿Estudio confirmatorio?', opts: ['Biopsia de grasa abdominal con rojo Congo', 'Ecocardiograma de estrés', 'Gammagrafía ósea', 'Anti-PLA2R', 'Electromiografía'], ans: 0,
      exp: 'Amiloidosis AL: birrefringencia verde manzana con luz polarizada.', why: ['', 'No.', 'No.', 'Membranosa primaria.', 'No.'], ref: 'Palladini 2022' }),
    q({ id: 'mieloma-12', dif: 2, stem: 'Paciente con pico IgM, adenopatías, cefalea, visión borrosa y sangrado nasal. ¿Tratamiento urgente?', opts: ['Transfusión', 'Plasmaféresis', 'Esplenectomía', 'Diálisis', 'Antibiótico'], ans: 1,
      exp: 'Hiperviscosidad (Waldenström): plasmaféresis.', why: ['Empeora la viscosidad.', '', 'No.', 'No.', 'No.'], ref: 'NCCN' }),
    q({ id: 'mieloma-13', dif: 2, stem: '¿Qué fármaco evitas en un paciente con mieloma y creatinina en ascenso?', opts: ['Paracetamol', 'AINE', 'Dexametasona', 'Omeprazol', 'Aciclovir ajustado'], ans: 1,
      exp: 'AINE y contraste empeoran la nefropatía por cilindros.', why: ['Seguro.', '', 'Parte del tratamiento.', 'Seguro.', 'Se ajusta.'], ref: 'IMWG' }),
    q({ id: 'mieloma-14', dif: 1, stem: 'Porcentaje de células plasmáticas clonales en médula que apoya mieloma.', opts: ['≥1%', '≥5%', '≥10%', '≥30%', '≥90%'], ans: 2,
      exp: '≥10% (o plasmocitoma) más un evento definitorio.', why: ['No.', 'No.', '', 'No es el corte.', 'No.'], ref: 'IMWG 2014' }),
    q({ id: 'mieloma-15', dif: 3, stem: 'Mieloma con Ca 14.2, confusión y Cr 2.6. ¿Primer paso?', opts: ['Furosemida', 'Salina IV + calcitonina y zoledronato (o denosumab)', 'Bicarbonato', 'Transfusión', 'Diálisis inmediata'], ans: 1,
      exp: 'Hipercalcemia grave: volumen primero, luego antirresortivos; dexametasona como parte del tratamiento del mieloma.', why: ['Solo con sobrecarga.', '', 'No.', 'No.', 'Si falla lo anterior.'], ref: 'IMWG' })
  ],

  cases: [
    { id: 'g-mieloma', topic: 'mieloma', subj: 'hemato',
      title: 'Dolor de espalda y confusión', place: 'Urgencias',
      patient: { name: 'Don Ernesto', age: 68, sex: 'H', skin: '#C98B62', hair: '#B0B0B0', gown: '#FF8FD0' },
      intro: 'Tres meses con dolor lumbar, dos neumonías este año. Estreñido y confundido en los últimos días.',
      extra: { label: 'Ca', unit: 'mg/dL' },
      start: { FC: 102, PAS: 108, PAD: 64, SpO2: 96, FR: 18, X: 12.6 },
      nodes: [
        { tag: 'Llegada', ecg: 'normal',
          text: 'Hb 8.9, Cr 2.4, proteínas 9.8 con albúmina 3.4. Muy seco.',
          q: '¿Qué haces primero?',
          A: { t: 'Salina IV, calcitonina y zoledronato ajustado o denosumab', ok: true, res: 'Ca 10.4 al día 3; más alerta.', vit: { X: 10.4 } },
          B: { t: 'Furosemida IV, calcitonina y zoledronato ajustado o denosumab', ok: false, res: 'La creatinina sube a 3.8.' },
          why: 'Hipercalcemia con deshidratación: salina primero y antirresortivos; la furosemida no va de entrada y nada de AINE.' },
        { tag: 'Estudio', ecg: 'normal',
          text: 'Sospecha de mieloma.',
          q: '¿Qué pides?',
          A: { t: 'Inmunofijación, cadenas ligeras libres, médula ósea y TC de baja dosis', ok: true, res: 'IgG kappa, cociente 180, 35% plasmáticas, líticas en vértebras.' },
          B: { t: 'Electroforesis sérica, médula ósea y gammagrafía ósea con tecnecio', ok: false, res: 'Gammagrafía negativa: no detecta lesiones líticas puras y subestima la enfermedad ósea.' },
          why: 'Tamizaje completo e imagen adecuada.' },
        { tag: 'Tratamiento', ecg: 'normal', vit: { FC: 86, PAS: 122, PAD: 72, X: 9.8 },
          text: 'Mieloma activo; buen estado funcional.',
          q: '¿Qué indicas?',
          A: { t: 'D-VRd de inducción y luego trasplante autólogo', ok: true, res: 'Respuesta parcial muy buena a los 4 ciclos.' },
          B: { t: 'Melfalán-prednisona por 12 ciclos, sin trasplante', ok: false, res: 'Respuesta pobre, y el melfalán compromete la colecta de células madre.' },
          why: 'Mieloma activo apto para trasplante: inducción cuádruple (D-VRd) y trasplante autólogo, con profilaxis de TEV y aciclovir.' }
      ] }
  ],

  algos: {
    gammapatia: {
      title: 'Pico monoclonal: ¿GMSI, latente o mieloma?', topics: ['mieloma'], start: 'dano',
      nodes: {
        dano: { q: '¿Hay CRAB o un marcador SLiM?', opts: [{ t: 'Sí', go: 'medula' }, { t: 'No', go: 'cant' }] },
        medula: { q: 'Médula: plasmáticas clonales', opts: [{ t: '≥10% (o plasmocitoma)', go: 'mm' }, { t: '<10% y daño por otra causa', go: 'otra' }] },
        cant: { q: 'Pico M y médula:', opts: [{ t: 'Pico <3 g/dL y <10%', go: 'gmsi' }, { t: 'Pico ≥3 g/dL o 10–59%', go: 'latente' }] },
        mm: { end: 'Mieloma activo: tratar', d: 'D-VRd ± trasplante autólogo; zoledronato; profilaxis de TEV.' },
        otra: { end: 'Buscar otra causa del daño', d: 'GMSI con daño no atribuible (o amiloidosis si hay nefrótico/IC).' },
        gmsi: { end: 'GMSI: vigilar', d: 'Electroforesis, BH, Cr y Ca cada 6–12 meses.' },
        latente: { end: 'Mieloma latente', d: 'Vigilancia estrecha; tratar si es de alto riesgo.' }
      },
      cases: [
        { t: 'Don Ernesto: Ca 12.6, Cr 2.4, Hb 8.9.', data: [['Plasmáticas', '35%']], path: { dano: 0, medula: 0 }, end: 'mm' },
        { t: 'Hombre de 70 años en chequeo.', data: [['Pico IgG', '1.2 g/dL'], ['Plasmáticas', '4%'], ['CRAB', 'No']], path: { dano: 1, cant: 0 }, end: 'gmsi' },
        { t: 'Mujer de 62 años sin síntomas.', data: [['Pico IgA', '3.4 g/dL'], ['Plasmáticas', '22%'], ['CRAB/SLiM', 'No']], path: { dano: 1, cant: 1 }, end: 'latente' },
        { t: 'Paciente sin CRAB con 64% de plasmáticas.', data: [['SLiM', '≥60%']], path: { dano: 0, medula: 0 }, end: 'mm' }
      ]
    }
  }
};
