// Tema 24 · Síndromes linfoproliferativos (Hematología, semana 9)
const T = { topic: 'linfo', subj: 'hemato' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    linfo: {
      hook: 'Adenopatía que no se va: biopsia escisional. Distingue Hodgkin de no Hodgkin, reconoce los linfomas por su translocación y sabe cuándo tratar (y cuándo no) la LLC.',
      nn: [['hodgkins-lymphoma', 'Hodgkin Lymphoma'], ['non-hodgkins-lymphoma', 'Non-Hodgkin Lymphoma'], ['chronic-lymphocytic-leukemia', 'Chronic Lymphocytic Leukemia']],
      yt: 'Hodgkin non-Hodgkin lymphoma CLL',
      anim: 'linfo',
      compare: ['lh-lnh'],
      video: [
        { ch: 'El ganglio que no se va', sc: [
          { v: { k: 'title', t: 'Linfomas y LLC', s: 'Tema 24 · Hematología' },
            say: 'Bienvenido a la guardia de hematología. En este video vas a abordar una adenopatía sospechosa y a distinguir el linfoma de Hodgkin de los no Hodgkin. También vas a estadificar con Lugano y a decidir cuándo tratar la leucemia linfocítica crónica.' },
          { v: { k: 'case', t: 'Un ganglio en el cuello', p: { name: 'Mariana', age: 24, sex: 'M', skin: '#E0B48C', hair: '#3A2418', gown: '#7FC8A9' }, text: 'Ganglio cervical de 3 cm, duro e indoloro, de 6 semanas. Prurito y sudor nocturno. Rx: mediastino ensanchado.', vit: { FC: '96', Temp: '38.2 °C' } },
            say: 'Conoce a Mariana, de veinticuatro años. Tiene un ganglio en el cuello de tres centímetros, duro y que no duele, desde hace seis semanas. Además tiene comezón y sudores nocturnos, y la radiografía muestra el mediastino ensanchado.' },
          { v: { k: 'range', t: 'Adenopatía: ¿cuándo es sospechosa?', unit: 'cm', min: 0, max: 4,
              bands: [[1, 'Normal', 'ok', 1], [2, 'Zona gris', 'warn'], [4, 'Sospechosa', 'bad']],
              stops: [0.6, 1.5, 3], at: [0, 1, 2] },
            say: 'Primero mide el ganglio: menos de un centímetro casi siempre es benigno. De uno a dos centímetros es zona gris: si no hay otros datos, se puede vigilar unas semanas. Más de dos centímetros es sospechoso, y más si es duro, indoloro, fijo o dura más de cuatro a seis semanas. El de Mariana mide tres centímetros, es duro y lleva seis semanas: hay que biopsiarlo. Además, un ganglio supraclavicular siempre es sospechoso, y pesan los síntomas B y tener más de cuarenta años.' },
          { v: { k: 'anim', id: 'linfo', step: 0 },
            say: 'Recuerda cómo es un ganglio normal. La linfa entra por los vasos aferentes. En la corteza están los folículos de linfocitos B, en la paracorteza los linfocitos T, y la linfa sale por el hilio. Esa arquitectura es la que el patólogo necesita ver.' },
          { v: { k: 'tip', kind: 'trap', t: 'Para diagnosticar linfoma necesitas la arquitectura: biopsia escisional (o con aguja gruesa). La aspiración con aguja fina no basta.' },
            say: 'Por eso el diagnóstico se hace con biopsia escisional del ganglio completo, o con aguja gruesa si no es accesible. La aspiración con aguja fina no basta: solo da células sueltas, sin arquitectura.' }
        ] },
        { ch: 'Linfoma de Hodgkin', sc: [
          { v: { k: 'anim', id: 'linfo', step: 1 },
            say: 'En el linfoma de Hodgkin, el tumor es una minoría. Unas pocas células de Reed Sternberg, grandes y con dos núcleos como ojos de búho, son CD quince y CD treinta positivas. Liberan citocinas que atraen un fondo inflamatorio de linfocitos y eosinófilos.' },
          { v: { k: 'list', t: 'Hodgkin: pistas', items: ['Bimodal: 20–30 años y >55', 'Cervical o mediastinal; esclerosis nodular', 'Asociado a virus de Epstein-Barr', 'Prurito; dolor ganglionar con alcohol', 'ABVD ± radioterapia: curación >80%'] },
            say: 'Tiene distribución bimodal: jóvenes de veinte a treinta años y mayores de cincuenta y cinco. Empieza en ganglios cervicales o mediastinales, y el subtipo más común es la esclerosis nodular. Se asocia al virus de Epstein Barr, y puede dar comezón y dolor ganglionar al beber alcohol.' },
          { v: { k: 'anim', id: 'linfo', step: 2 },
            say: 'Esta es la diferencia que más preguntan. El Hodgkin avanza de forma contigua, de un grupo de ganglios al vecino. Los linfomas no Hodgkin saltan: aparecen en ganglios lejanos y con frecuencia fuera del ganglio, como estómago, piel o médula ósea.' },
          { v: { k: 'vs', cmp: 'lh-lnh', rows: [0, 1, 2, 3] },
            say: 'Compáralos. El Hodgkin tiene células de Reed Sternberg, se disemina de forma contigua y rara vez sale del ganglio. Los no Hodgkin son en su mayoría de células B, saltan y afectan órganos con frecuencia. Y predominan en adultos mayores.' },
          { v: { k: 'quiz', q: 'Biopsia: células binucleadas “en ojo de búho”, CD15+ y CD30+, en fondo inflamatorio. ¿Diagnóstico?', opts: ['Linfoma folicular', 'Linfoma de Hodgkin', 'Linfoma de Burkitt'], a: 1 },
            say: 'Pausa. La biopsia muestra células grandes binucleadas, en ojo de búho, CD quince y CD treinta positivas, en un fondo inflamatorio. ¿Cuál es el diagnóstico?',
            exp: 'Linfoma de Hodgkin clásico. Las células de Reed Sternberg rodeadas de células inflamatorias son su sello. El folicular tiene BCL dos y el Burkitt, MYC.' }
        ] },
        { ch: 'Estadificar con Lugano', sc: [
          { v: { k: 'anim', id: 'linfo', step: 3 },
            say: 'Para estadificar se usa la clasificación de Lugano, con tomografía por emisión de positrones. Estadio uno: una sola región. Estadio dos: dos o más regiones del mismo lado del diafragma. Estadio tres: ganglios a ambos lados. Estadio cuatro: afección extraganglionar difusa, como hígado o médula ósea.' },
          { v: { k: 'predict', q: 'Mariana: ganglios en cuello y mediastino, y además el bazo afectado. ¿Qué estadio sería?', opts: ['Estadio II', 'Estadio III', 'Estadio IV'], a: 1,
              then: { k: 'organ', t: 'El bazo cuenta como ganglio', scale: 1, ids: ['spleen'], ls: ['Bazo: tejido ganglionar'], at: [0, 1] } },
            say: 'Predice. Imagina que el estudio de Mariana muestra ganglios en el cuello y el mediastino, y además el bazo afectado. ¿Qué estadio sería?',
            exp: 'Estadio tres. En Lugano, el bazo cuenta como tejido ganglionar, no como un órgano extraganglionar. Y como está debajo del diafragma, ganglios arriba más bazo abajo son los dos lados: estadio tres. El estadio cuatro se reserva para órganos como el hígado, el pulmón o la médula ósea.' },
          { v: { k: 'big', h: 'Síntomas B', t: '>10%', u: 'del peso en 6 meses', s: 'Más fiebre >38 °C y diaforesis nocturna. En Lugano, la letra B solo se anota en el Hodgkin.' },
            say: 'Los síntomas B son tres: fiebre mayor de treinta y ocho grados, sudores nocturnos y pérdida de más del diez por ciento del peso en seis meses. Empeoran el pronóstico. En Lugano, la letra B solo se anota en el Hodgkin.' },
          { v: { k: 'quiz', q: 'Hodgkin con ganglios cervicales, axilares y mediastinales; nada abajo del diafragma. ¿Estadio?', opts: ['II', 'III', 'IV'], a: 0 },
            say: 'Pausa. Linfoma de Hodgkin con ganglios cervicales, axilares y mediastinales, y nada debajo del diafragma. ¿Qué estadio es?',
            exp: 'Estadio dos: varias regiones, todas del mismo lado del diafragma. Sería tres con ganglios abajo, o con el bazo afectado, y cuatro con afección extraganglionar difusa.' }
        ] },
        { ch: 'Linfomas no Hodgkin', sc: [
          { v: { k: 'list', t: 'No Hodgkin que debes conocer', items: ['Difuso de células B grandes: el más común; R-CHOP', 'Folicular t(14;18) BCL2: indolente; vigilar', 'Burkitt t(8;14) MYC: cielo estrellado; lisis', 'Manto t(11;14): ciclina D1, CD5+ CD23−', 'MALT gástrico: erradicar H. pylori'] },
            say: 'De los no Hodgkin, el más común es el difuso de células B grandes: agresivo, pero curable con rituximab y quimioterapia CHOP en la mayoría. El folicular es indolente y, con poca carga, se vigila. El Burkitt crece rapidísimo y da lisis tumoral. Y el MALT gástrico puede curarse erradicando Helicobacter pylori.' },
          { v: { k: 'mnemo', t: '14;18 folicular · 8;14 Burkitt · 11;14 manto', d: 'Folicular = BCL2 (no muere, crece lento). Burkitt = MYC (acelera, crece rapidísimo). Manto = ciclina D1.' },
            say: 'Las translocaciones: catorce dieciocho, folicular, con BCL dos, que impide la muerte celular y por eso crece lento. Ocho catorce, Burkitt, con MYC, que acelera todo. Once catorce, manto, con ciclina D uno.' },
          { v: { k: 'predict', q: 'El folicular crece lento; el difuso de células grandes, rápido. ¿Cuál se cura más seguido con quimioterapia?', opts: ['El folicular', 'El difuso', 'Los dos igual'], a: 1,
              then: { k: 'mech', t: 'Por qué el agresivo es el que se cura',
                nodes: [{ id: 'qt', l: 'Quimioterapia', ic: 'syringe', at: [0, 1] },
                  { id: 'dif', l: 'Difuso: divide', ic: 'dna', st: 'up', at: [1, 0] }, { id: 'cur', l: 'Se cura', ic: 'immune', st: 'ok', at: [2, 0] },
                  { id: 'fol', l: 'Folicular BCL2', ic: 'cell', at: [1, 2] }, { id: 'rec', l: 'Recae', ic: 'lymph', st: 'bad', at: [2, 2] }],
                links: [['qt', 'dif'], ['dif', 'cur'], ['qt', 'fol'], ['fol', 'rec']],
                beats: ['qt', ['dif', 'cur'], ['fol', 'rec']], at: [0, 2, 3] } },
            say: 'Predice. El folicular crece lento y el difuso de células grandes crece rápido. ¿Cuál se cura con más frecuencia con quimioterapia?',
            exp: 'El difuso de células grandes, aunque sea el agresivo. La quimioterapia mata sobre todo a las células que se están dividiendo. En el difuso muchísimas células se dividen, y rituximab con quimioterapia cura a seis o siete de cada diez. En el folicular casi no se dividen, solo dejan de morir por BCL dos: responde, pero las que quedan vuelven a crecer y recae.' },
          { v: { k: 'list', t: 'Infecciones y linfoma', items: ['VEB: Burkitt endémico y Hodgkin', 'VIH: LDCBG, Burkitt, linfoma primario del SNC', 'H. pylori: MALT gástrico', 'VHC: linfoma esplénico de zona marginal', 'HTLV-1: leucemia/linfoma T del adulto'] },
            say: 'Asocia estas infecciones. Epstein Barr con Burkitt endémico y Hodgkin. VIH con difuso de células grandes, Burkitt y linfoma primario del sistema nervioso. Helicobacter con MALT gástrico. Hepatitis C con linfoma esplénico de zona marginal. Y HTLV uno con linfoma T del adulto.' }
        ] },
        { ch: 'Leucemia linfocítica crónica', sc: [
          { v: { k: 'case', t: 'Chequeo de rutina', p: { name: 'Jorge', age: 72, sex: 'H', skin: '#D9A07A', hair: '#C8C8D0', gown: '#9FB8E0' }, text: 'Asintomático. Linfocitos 22,000/µL; frotis con células en mancha. Hb y plaquetas normales, sin adenopatías grandes.', vit: { Hb: '13.8', Plt: '210 mil' } },
            say: 'Ahora conoce a Jorge, de setenta y dos años. Viene a un chequeo y está asintomático. En la biometría tiene veintidós mil linfocitos, con hemoglobina y plaquetas normales.' },
          { v: { k: 'anim', id: 'linfo', step: 4 },
            say: 'Es una leucemia linfocítica crónica, la leucemia más común del adulto en occidente. La sangre se llena de linfocitos B pequeños y maduros, CD cinco y CD veintitrés positivos. Son frágiles y en el frotis se aplastan: son las células en mancha.' },
          { v: { k: 'range', t: 'Linfocitos B clonales en sangre', unit: '/µL', min: 0, max: 30000,
              bands: [[5000, 'Linf. B monoclonal', 'warn', 1], [30000, 'LLC', 'bad']],
              stops: [3000, 10000, 22000] },
            say: 'Con menos de cinco mil linfocitos B clonales por microlitro, sin ganglios grandes ni citopenias, se llama linfocitosis B monoclonal: solo se vigila. Con cinco mil o más, sostenidos por tres meses y confirmados por citometría de flujo, ya es leucemia linfocítica crónica. Jorge tiene veintidós mil: es una leucemia linfocítica crónica, aunque no tenga ningún síntoma.' },
          { v: { k: 'flow', t: 'LLC: ¿cuándo tratar?', steps: ['LLC confirmada', '¿Enfermedad activa?', 'No → vigilar cada 3–12 meses', 'Sí → inhibidor de BTK o venetoclax', 'del(17p)/TP53: sin quimioinmuno'] },
            say: 'La decisión no depende del número de linfocitos. Se trata solo si hay enfermedad activa: síntomas B, citopenias progresivas, bazo o ganglios masivos, o linfocitos que se duplican en menos de seis meses. Entonces se usa un inhibidor de BTK, o venetoclax con obinutuzumab.' },
          { v: { k: 'quiz', q: 'Jorge: asintomático, Rai 0, Hb y plaquetas normales. ¿Qué haces?', opts: ['Iniciar ibrutinib', 'Vigilar y esperar', 'Iniciar R-CHOP'], a: 1 },
            say: 'Pausa. Jorge está asintomático, sin citopenias ni masas. ¿Qué haces?',
            exp: 'Vigilar y esperar, con biometría cada tres a doce meses. Tratar la leucemia linfocítica crónica temprana sin actividad no mejora la supervivencia.' },
          { v: { k: 'mech', t: 'LLC: de dónde salen sus complicaciones',
              nodes: [{ id: 'clon', l: 'Clon LLC', ic: 'immune', st: 'up', at: [0, 1] },
                { id: 'igs', l: 'Anticuerpos', ic: 'antibody', st: 'down', at: [1, 0] }, { id: 'inf', l: 'Infecciones', ic: 'bacteria', st: 'bad', at: [2, 0] },
                { id: 'auto', l: 'Autoanticuerpo', ic: 'antibody', st: 'bad', at: [1, 1] }, { id: 'ahai', l: 'Hemólisis, PTI', ic: 'rbc', st: 'bad', at: [2, 1] },
                { id: 'gan', l: 'Ganglio crece', ic: 'lymph', st: 'up', at: [1, 2] }, { id: 'ric', l: 'Richter', ic: 'cell', st: 'bad', at: [2, 2] }],
              links: [['clon', 'igs'], ['igs', 'inf'], ['clon', 'auto'], ['auto', 'ahai'], ['clon', 'gan'], ['gan', 'ric']],
              beats: ['clon', 'igs', 'inf', 'auto', 'ahai', 'gan', 'ric'] },
            say: 'Mientras vigilas a Jorge, recuerda que sus complicaciones salen del mismo clon de linfocitos B que no mueren y no funcionan. El clon no fabrica anticuerpos útiles y arrincona a los linfocitos B sanos: hipogammaglobulinemia. Con pocos anticuerpos llegan las infecciones de repetición, sobre todo neumonías por bacterias encapsuladas. El sistema inmune desordenado también fabrica anticuerpos contra las propias células. Contra los eritrocitos da anemia hemolítica caliente con Coombs positivo, y contra las plaquetas, trombocitopenia inmune. Y vigila un ganglio que de pronto crece rápido, con síntomas B y deshidrogenasa láctica alta. Es la transformación de Richter: el clon se volvió un linfoma agresivo, casi siempre difuso de células B grandes, y se confirma con biopsia.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Linfoma = biopsia con arquitectura. Hodgkin avanza contiguo; el no Hodgkin salta. LLC sin actividad: no se trata.' },
            say: 'La perla para el examen: para diagnosticar linfoma necesitas la arquitectura del ganglio. El Hodgkin avanza de forma contigua y los no Hodgkin saltan. Y la leucemia linfocítica crónica sin actividad no se trata. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Abordaje', html: `
<ul>
<li>Adenopatía sospechosa: &gt;2 cm, dura, no dolorosa, &gt;4–6 semanas, supraclavicular, con síntomas B.</li>
<li><b>Síntomas B</b>: fiebre &gt;38 °C, diaforesis nocturna, pérdida &gt;10% del peso en 6 meses.</li>
<li>Diagnóstico: <b>biopsia escisional</b> del ganglio (la aspiración con aguja fina no basta: se pierde la arquitectura).</li>
<li>Estadificación de <b>Lugano</b> con PET-CT: I (una región), II (≥2 del mismo lado del diafragma), III (ambos lados), IV (afección extraganglionar difusa: médula, hígado, pulmón).</li>
</ul>` },
        { h: 'Linfoma de Hodgkin', html: `
<ul>
<li>Distribución bimodal (20–30 y &gt;55 años). Adenopatía <b>cervical o mediastinal</b> que se extiende de forma <b>contigua</b>.</li>
<li>Células de <b>Reed-Sternberg</b> (CD15+, CD30+) en un fondo inflamatorio. Asociado a virus de Epstein-Barr.</li>
<li>Subtipo más común: esclerosis nodular. Datos curiosos: prurito y dolor ganglionar con el alcohol.</li>
<li>Tratamiento: <b>ABVD</b> (± radioterapia en estadios limitados); en avanzados, brentuximab vedotina + AVD. Curación &gt;80%.</li>
<li>Efectos tardíos: segundas neoplasias (mama tras radioterapia de tórax), cardiotoxicidad (antraciclina), fibrosis pulmonar (bleomicina), hipotiroidismo.</li>
</ul>` },
        { h: 'Linfomas no Hodgkin', html: `
<ul>
<li>Más frecuentes que el Hodgkin, en adultos mayores, diseminación <b>no contigua</b> y extraganglionar.</li>
<li><b>Difuso de células B grandes</b> (el más común): agresivo, masa de crecimiento rápido. Tratamiento: R-CHOP (o pola-R-CHP). Pronóstico con IPI.</li>
<li><b>Folicular</b>: indolente, <b>t(14;18) BCL2</b>. Asintomático y con baja carga: “vigilar y esperar”. Si hay síntomas: rituximab ± quimioterapia. Puede transformarse en agresivo.</li>
<li><b>Burkitt</b>: <b>t(8;14) MYC</b>, “cielo estrellado”, crecimiento rapidísimo; alto riesgo de lisis tumoral.</li>
<li><b>Manto</b>: t(11;14) ciclina D1. <b>MALT gástrico</b>: asociado a H. pylori → la erradicación puede curarlo.</li>
<li>Infecciones asociadas: VIH, VEB, VHC (linfoma esplénico de zona marginal), HTLV-1 (linfoma T del adulto).</li>
</ul>` },
        { h: 'Leucemia linfocítica crónica', html: `
<ul>
<li>La leucemia más común en adultos de países occidentales; mediana ~70 años.</li>
<li>Diagnóstico: <b>≥5,000 linfocitos B monoclonales/µL</b>; frotis con <b>células en mancha</b> (smudge); citometría: CD5+, CD19+, CD23+, CD20 débil.</li>
<li>Estadios de Rai (0–IV) o Binet (A–C); IV/C = anemia o trombocitopenia por infiltración medular.</li>
<li><b>Se trata solo si hay enfermedad activa</b>: síntomas B, citopenias progresivas, adenopatías o bazo masivos o que crecen, duplicación de linfocitos en &lt;6 meses.</li>
<li>Tratamiento: inhibidores de BTK (ibrutinib, acalabrutinib, zanubrutinib) o venetoclax + obinutuzumab. Con del(17p) o TP53 mutado no se usa quimioinmunoterapia.</li>
<li>Complicaciones: <b>AHAI caliente</b>, PTI, hipogammaglobulinemia (infecciones), transformación de Richter a linfoma agresivo.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li>Casi todos los linfomas vienen de <b>linfocitos B del centro germinal</b>, donde el ADN se corta y recombina (cambio de clase, hipermutación). Un error lleva un oncogén junto al locus de la cadena pesada de inmunoglobulina (14q32): <b>BCL2</b> (folicular, impide la apoptosis), <b>MYC</b> (Burkitt, proliferación) o <b>ciclina D1</b> (manto, ciclo celular).</li>
<li><b>Estímulo antigénico crónico</b>: H. pylori (MALT gástrico), VHC (zona marginal esplénica), Sjögren y Hashimoto (MALT de parótida y tiroides), celiaquía (linfoma T asociado a enteropatía). <b>Virus</b>: VEB, HTLV-1, VHH-8. <b>Inmunosupresión</b>: VIH, trasplante.</li>
<li><b>Hodgkin</b>: la célula de Reed-Sternberg es un linfocito B que perdió su programa B y sobrevive por NF-κB; es menos del 1–2% del tumor. Sus citocinas reclutan el fondo inflamatorio y causan síntomas B; la eosinofilia y el prurito vienen de IL-5 y otras citocinas.</li>
<li><b>Subtipos de Hodgkin clásico</b>: esclerosis nodular (el más común; jóvenes, mediastino), celularidad mixta (VEB, VIH), rico en linfocitos (mejor pronóstico) y depleción linfocitaria (VIH, peor). Aparte: <b>predominio linfocítico nodular</b>, con células “palomita” CD20+, CD15− y CD30−.</li>
<li><b>LLC</b>: linfocitos B maduros (CD5+, CD23+) que no mueren; ocupan la médula (citopenias) y alteran la inmunidad: hipogammaglobulinemia y autoinmunidad.</li>
</ul>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Ojo con</th></tr>
<tr><td>Rituximab / obinutuzumab</td><td>Anti-CD20</td><td>Reacción a la infusión; reactivación de hepatitis B; LMP</td><td>Tamizar HBsAg y anti-HBc antes; profilaxis con entecavir o tenofovir si son positivos</td></tr>
<tr><td>Doxorrubicina (la A de ABVD y la H de CHOP)</td><td>Antraciclina</td><td>Cardiotoxicidad acumulativa</td><td>FEVI basal</td></tr>
<tr><td>Bleomicina</td><td>Rompe el ADN por radicales libres</td><td>Neumonitis y fibrosis pulmonar</td><td>Edad avanzada, tabaco, oxígeno a FiO₂ alta; se omite si baja la DLCO o el PET-2 es negativo</td></tr>
<tr><td>Vincristina</td><td>Inhibe los microtúbulos</td><td>Neuropatía periférica, estreñimiento</td><td>Nunca intratecal (mortal)</td></tr>
<tr><td>Ciclofosfamida</td><td>Alquilante</td><td>Cistitis hemorrágica, infertilidad</td><td>Hidratación; mesna en dosis altas</td></tr>
<tr><td>Brentuximab vedotina</td><td>Anti-CD30 con toxina antimicrotúbulo</td><td>Neuropatía periférica</td><td>No con bleomicina (toxicidad pulmonar)</td></tr>
<tr><td>Ibrutinib / acalabrutinib / zanubrutinib</td><td>Inhibidores de BTK</td><td>Fibrilación auricular, sangrado, HTA</td><td>Anticoagulantes y antiagregantes; menos FA con los de segunda generación</td></tr>
<tr><td>Venetoclax</td><td>Inhibidor de BCL-2</td><td>Lisis tumoral, neutropenia</td><td>Escalar la dosis semana a semana con hidratación y alopurinol</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Mujer joven con ganglio cervical, masa mediastinal y prurito → <b>Hodgkin, esclerosis nodular</b>: biopsia escisional.</li>
<li>Adulto con masa que crece en semanas, LDH alta y síntomas B → <b>LDCBG</b>: R-CHOP (o pola-R-CHP).</li>
<li>Adenopatías generalizadas indoloras desde hace años, asintomático → <b>folicular</b>: vigilar si la carga es baja.</li>
<li>Niño africano con masa en la mandíbula, o adolescente con masa ileocecal y “cielo estrellado” → <b>Burkitt</b>: prevenir lisis tumoral.</li>
<li>Adulto mayor con linfocitosis, células en mancha y CD5+ CD23+ → <b>LLC</b>; si es CD5+ CD23− con ciclina D1 y pólipos intestinales → <b>manto</b>.</li>
<li>Paciente con LLC y un ganglio que crece rápido con LDH alta → <b>Richter</b>: biopsia guiada por PET.</li>
<li>Va a recibir rituximab → pide <b>HBsAg y anti-HBc</b> antes.</li>
</ul>` }
      ],
      mnemo: { t: 'Translocaciones: “14 con 18 Folicular, 8 con 14 Burkitt, 11 con 14 Manto”', d: 'Folicular = BCL2 (bloquea la muerte celular, crece lento). Burkitt = MYC (acelera, crece rapidísimo). Manto = ciclina D1.' },
      pearl: 'LLC en estadio temprano sin síntomas: no se trata. Tratar antes no mejora la supervivencia.',
      trap: 'No diagnostiques linfoma con aspiración con aguja fina: necesitas la arquitectura del ganglio (biopsia escisional o con aguja gruesa).',
      guide: [
        'LDCBG: pola-R-CHP (POLARIX 2022) mejoró la supervivencia libre de progresión frente a R-CHOP en riesgo intermedio-alto; R-CHOP sigue siendo el estándar en muchos centros y libros.',
        'Hodgkin avanzado: brentuximab + AVD (ECHELON-1) o nivolumab + AVD (S1826, 2024) son opciones nuevas; ABVD sigue en el examen como esquema clásico.',
        'Predominio linfocítico nodular: la OMS 2022 lo mantiene como linfoma de Hodgkin; la ICC 2022 lo renombra “linfoma B nodular de predominio linfocítico”. Para el examen: células “palomita” CD20+, CD15− y CD30−, curso indolente.'
      ],
      refs: [
        'Cheson BD, et al. Lugano classification. J Clin Oncol 2014.',
        'Hallek M, et al. iwCLL guidelines for diagnosis, indications for treatment, response assessment, and supportive management of CLL. Blood 2018.',
        'Alaggio R, et al. WHO Classification of Haematolymphoid Tumours, 5th ed: Lymphoid Neoplasms. Leukemia 2022.'
      ]
    }
  },

  compares: {
    'lh-lnh': {
      topic: 'linfo', a: 'Hodgkin', b: 'No Hodgkin',
      rows: [
        ['Célula', 'Reed-Sternberg (CD15+, CD30+)', 'B en ~85–90%, o T; sin Reed-Sternberg'],
        ['Diseminación', 'Contigua, ganglio a ganglio', 'No contigua: salta'],
        ['Extraganglionar', 'Rara', 'Frecuente (estómago, piel, SNC, médula)'],
        ['Edad', 'Bimodal: 20–30 y >55 años', 'Adultos mayores (Burkitt: niños y jóvenes)'],
        ['Síntomas B', 'Frecuentes; prurito y dolor con alcohol', 'Según el subtipo; más en los agresivos'],
        ['Tratamiento clásico', 'ABVD ± radioterapia', 'LDCBG: R-CHOP; folicular: vigilar o rituximab'],
        ['Pronóstico', 'Curación >80%', 'Variable: indolente (incurable, lento) o agresivo (curable)']
      ]
    }
  },

  anims: {
    linfo: {
      title: 'Del ganglio sano a la LLC',
      steps: [
        { cap: '<b>Ganglio normal.</b> La linfa entra por los vasos aferentes. Los folículos de la corteza tienen linfocitos B (con su centro germinal), la paracorteza tiene linfocitos T y la linfa sale por el hilio.',
          labels: [[60, 13, 'Folículo B'], [76, 72, 'Zona T'], [144, 50, 'Hilio'], [22, 112, 'Aferente']] },
        { cap: '<b>Linfoma de Hodgkin.</b> Pocas células de Reed-Sternberg (dos núcleos en “ojos de búho”, CD15+ y CD30+) liberan citocinas que atraen un fondo de linfocitos y eosinófilos, con bandas de fibrosis.',
          labels: [[52, 38, 'Reed-Sternberg'], [118, 58, 'CD15+ CD30+'], [96, 24, 'Eosinófilos'], [40, 104, 'Fibrosis']] },
        { cap: '<b>Cómo se disemina.</b> El Hodgkin avanza de forma contigua, de un grupo de ganglios al vecino. El no Hodgkin salta a ganglios lejanos y sale del ganglio: estómago, piel, médula ósea.',
          labels: [[40, 114, 'LH: contigua'], [120, 114, 'LNH: salta']] },
        { cap: '<b>Estadios de Lugano.</b> I: una región. II: dos o más del mismo lado del diafragma. III: ganglios a ambos lados (o arriba más bazo). IV: afección extraganglionar difusa, como hígado o médula.',
          labels: [[20, 100, 'I'], [60, 100, 'II'], [100, 100, 'III'], [140, 100, 'IV'], [80, 41, 'Diafragma']] },
        { cap: '<b>Leucemia linfocítica crónica.</b> La sangre se llena de linfocitos B pequeños y maduros (5,000/µL o más, CD5+ y CD23+). Son frágiles: al hacer el frotis se aplastan y quedan las células en mancha.',
          labels: [[30, 72, 'CD5+ CD23+'], [130, 20, 'Linfocitos/µL'], [100, 112, 'Células en mancha']] }
      ]
    }
  },

  cards: [
    ['Síntomas B', 'Fiebre >38 °C, diaforesis nocturna, pérdida >10% del peso en 6 meses'],
    ['Diagnóstico de linfoma', 'Biopsia escisional del ganglio'],
    ['Célula de Reed-Sternberg', 'CD15+, CD30+; linfoma de Hodgkin'],
    ['Hodgkin: diseminación', 'Contigua, ganglio a ganglio'],
    ['Esquema clásico de Hodgkin', 'ABVD'],
    ['Linfoma no Hodgkin más común', 'Difuso de células B grandes (R-CHOP)'],
    ['t(14;18) BCL2', 'Linfoma folicular'],
    ['t(8;14) MYC', 'Linfoma de Burkitt'],
    ['t(11;14) ciclina D1', 'Linfoma del manto'],
    ['MALT gástrico', 'Erradicar H. pylori'],
    ['LLC: inmunofenotipo', 'CD5+, CD19+, CD23+, CD20 débil'],
    ['LLC: frotis', 'Células en mancha (smudge)'],
    ['LLC: cuándo tratar', 'Solo con enfermedad activa (síntomas B, citopenias, masas progresivas)'],
    ['Complicación autoinmune de la LLC', 'AHAI caliente y PTI'],
    ['Lugano: ¿el bazo cuenta como ganglio o extraganglionar?', 'Como tejido ganglionar: ganglios arriba del diafragma + bazo = estadio III'],
    ['IPI del LDCBG (APLES)', 'Edad >60, ECOG ≥2, LDH alta, >1 sitio extraganglionar, estadio III–IV'],
    ['Linfocitosis B monoclonal', '<5,000 linfocitos B clonales/µL sin adenopatías, visceromegalias ni citopenias: no es LLC; vigilar'],
    ['Hodgkin con predominio linfocítico nodular', 'Células “palomita” CD20+, CD15− y CD30−; curso indolente'],
    ['Antes de dar rituximab', 'HBsAg y anti-HBc: riesgo de reactivación de hepatitis B (profilaxis con entecavir o tenofovir si son positivos)']
  ],

  questions: [
    q({ id: 'linfo-01', dif: 1,
      stem: 'Mujer de 24 años con adenopatía cervical indolora de 6 semanas, masa mediastinal en la Rx y prurito. ¿Cómo confirmas el diagnóstico?',
      opts: ['Aspiración con aguja fina del ganglio', 'Biopsia escisional del ganglio', 'PET-CT de cuerpo entero', 'Antibiótico por 2 semanas y revalorar', 'Biopsia de médula ósea'],
      ans: 1,
      exp: 'Sospecha de linfoma de Hodgkin: se necesita la arquitectura ganglionar y las células de Reed-Sternberg en su contexto. La biopsia escisional es el estándar.',
      why: ['La aguja fina no muestra la arquitectura ganglionar ni las células de Reed-Sternberg en su contexto inflamatorio.', '', 'El PET-CT estadifica y valora la respuesta, pero no da el diagnóstico histológico.', 'Una adenopatía de 6 semanas con masa mediastinal y prurito exige biopsia; el antibiótico solo retrasa el diagnóstico.', 'La médula se estudia en la estadificación de algunos linfomas, no para hacer el diagnóstico inicial.'],
      ref: 'Lugano 2014' }),

    q({ id: 'linfo-02', dif: 1,
      stem: 'Biopsia ganglionar con células grandes binucleadas “en ojos de búho”, CD15+ y CD30+, en un fondo de linfocitos y eosinófilos. ¿Diagnóstico?',
      opts: ['Linfoma folicular', 'Linfoma de Hodgkin', 'Linfoma de Burkitt', 'Leucemia linfocítica crónica', 'Linfoma del manto'],
      ans: 1,
      exp: 'Las células de Reed-Sternberg (CD15+, CD30+) en un fondo inflamatorio son el sello del linfoma de Hodgkin clásico.',
      why: ['El folicular forma folículos de células pequeñas hendidas, CD10+ y BCL2+ por t(14;18), sin células CD15+ ni CD30+.', '', 'El Burkitt muestra cielo estrellado con células medianas monótonas y MYC por t(8;14), no células binucleadas.', 'La LLC es de linfocitos pequeños maduros CD5+ y CD23+, sin células gigantes binucleadas.', 'El manto es de células pequeñas o medianas CD5+ con ciclina D1 por t(11;14), sin fondo inflamatorio.'],
      ref: 'OMS 2022' }),

    q({ id: 'linfo-03', dif: 2,
      stem: 'Hombre de 74 años con linfocitos de 22,000/µL, células en mancha, CD5+ CD23+. Sin adenopatías grandes, sin síntomas, Hb y plaquetas normales. ¿Manejo?',
      opts: ['Ibrutinib continuo desde ahora', 'Vigilancia cada 3 a 12 meses', 'R-CHOP por 6 ciclos', 'Trasplante alogénico de progenitores', 'Fludarabina, ciclofosfamida y rituximab'],
      ans: 1,
      exp: 'LLC en estadio temprano sin criterios de actividad: vigilar y esperar, con biometría y exploración cada 3–12 meses. El tratamiento temprano no mejora la supervivencia.',
      why: ['Sin citopenias, síntomas ni adenopatías voluminosas no hay criterio iwCLL para tratar, y tratar temprano no prolonga la vida.', '', 'R-CHOP es para linfoma agresivo como el difuso de células B grandes, no para la LLC temprana.', 'El alotrasplante se reserva para LLC de alto riesgo resistente a inhibidores de BTK y de BCL2.', 'FCR requiere enfermedad activa para indicarse y hoy casi se ha sustituido por inhibidores de BTK o de BCL2.'],
      ref: 'iwCLL 2018' }),

    q({ id: 'linfo-04', dif: 2,
      stem: 'Paciente con LLC presenta Hb 6.8, reticulocitos altos, esferocitos y Coombs directo positivo. ¿Complicación?',
      opts: ['Infiltración de la médula por LLC', 'Anemia hemolítica autoinmune caliente', 'Transformación de Richter', 'Anemia megaloblástica por déficit de B12', 'Secuestro esplénico por hiperesplenismo'],
      ans: 1,
      exp: 'La LLC se asocia a autoinmunidad: AHAI caliente (la más común) y PTI. Se trata con esteroides y, si es necesario, tratamiento de la LLC.',
      why: ['La infiltración medular da anemia con reticulocitos bajos y Coombs directo negativo.', '', 'Richter se manifiesta con crecimiento ganglionar rápido, síntomas B y LDH alta, no con hemólisis Coombs positiva.', 'El déficit de B12 da macrocitosis con reticulocitos bajos y no produce Coombs positivo ni esferocitos.', 'El hiperesplenismo da citopenias por secuestro, pero el Coombs directo sería negativo.'],
      ref: 'iwCLL 2018' }),

    q({ id: 'linfo-05', dif: 2,
      stem: 'Adolescente con masa abdominal de crecimiento rápido. Biopsia: patrón en “cielo estrellado” y t(8;14). ¿Qué complicación debes prevenir al iniciar quimioterapia?',
      opts: ['Hipercalcemia por PTHrP', 'Síndrome de lisis tumoral', 'Coagulación intravascular diseminada', 'Síndrome de hiperviscosidad', 'Síndrome de vena cava superior'],
      ans: 1,
      exp: 'El Burkitt tiene altísima tasa de proliferación: al tratarlo, la destrucción masiva causa lisis tumoral. Se previene con hidratación y rasburicasa.',
      why: ['La hipercalcemia por PTHrP es típica del linfoma T del adulto por HTLV-1, no del Burkitt al iniciar quimioterapia.', '', 'La CID es la complicación clásica de la leucemia promielocítica aguda, no del Burkitt.', 'La hiperviscosidad se debe a IgM monoclonal en la macroglobulinemia de Waldenström o a hiperleucocitosis extrema.', 'El síndrome de vena cava superior se da con masas mediastinales, y esta masa es abdominal.'],
      ref: 'Harrison 21e' }),

    q({ id: 'linfo-06', dif: 2,
      stem: 'Hombre de 58 años con adenopatías generalizadas indoloras de lento crecimiento desde hace 2 años, asintomático. Biopsia: linfoma folicular, t(14;18). Baja carga tumoral. ¿Manejo?',
      opts: ['R-CHOP por 6 ciclos', 'Vigilancia activa', 'Esquema ABVD', 'Radioterapia de campo afectado', 'Rituximab con bendamustina'],
      ans: 1,
      exp: 'El linfoma folicular avanzado con baja carga y sin síntomas se vigila: el tratamiento temprano no mejora la supervivencia global.',
      why: ['R-CHOP se usa en linfoma agresivo o folicular de alta carga; en baja carga asintomática no mejora la supervivencia.', '', 'ABVD es el esquema del linfoma de Hodgkin, no del linfoma folicular.', 'La radioterapia de campo afectado puede curar el folicular en estadio I-II, no la enfermedad generalizada.', 'La quimioinmunoterapia con bendamustina se indica con criterios GELF de alta carga tumoral o síntomas, ausentes aquí.'],
      ref: 'NCCN B-cell lymphomas' }),

    q({ id: 'linfo-07', dif: 2,
      stem: 'Paciente con dispepsia; biopsia gástrica: linfoma MALT de bajo grado localizado y H. pylori positivo. ¿Tratamiento inicial?',
      opts: ['Gastrectomía total', 'Erradicación de H. pylori', 'Rituximab en monoterapia', 'Radioterapia gástrica a dosis bajas', 'Omeprazol a dosis doble por 8 semanas'],
      ans: 1,
      exp: 'El MALT gástrico depende del estímulo antigénico de H. pylori: la erradicación logra remisión en la mayoría de los casos localizados.',
      why: ['La cirugía ya no tiene papel en el MALT gástrico localizado, que responde a tratamientos que conservan el estómago.', '', 'El rituximab se usa en el MALT avanzado o que no responde, no como primer paso con H. pylori positivo.', 'La radioterapia se reserva para el MALT localizado sin H. pylori o que persiste tras la erradicación.', 'El IBP solo alivia la dispepsia; sin antibióticos no elimina H. pylori, que es el estímulo del linfoma.'],
      ref: 'NCCN · Maastricht VI' }),

    q({ id: 'linfo-08', dif: 1,
      stem: '¿Cuál es el linfoma no Hodgkin más común en adultos?',
      opts: ['Linfoma folicular', 'Linfoma difuso de células B grandes', 'Linfoma de Burkitt', 'Linfoma de células del manto', 'Linfoma T periférico no especificado'],
      ans: 1,
      exp: 'El linfoma difuso de células B grandes representa ~30% de los LNH: agresivo pero curable con R-CHOP en un 60–70%.',
      why: ['El folicular es el linfoma indolente más común, pero ocupa el segundo lugar global, detrás del difuso de células B grandes.', '', 'El Burkitt es raro en adultos; predomina en niños y en personas con VIH.', 'El manto representa alrededor de 5 % de los linfomas no Hodgkin y afecta sobre todo a hombres mayores.', 'El linfoma T periférico no especificado es raro en Occidente, con apenas unos pocos por ciento de los linfomas no Hodgkin.'],
      ref: 'OMS 2022' }),

    q({ id: 'linfo-09', dif: 2,
      stem: 'Paciente con linfoma de Hodgkin con adenopatías cervicales y axilares izquierdas, y mediastinales. Nada debajo del diafragma, sin afección extraganglionar. ¿Estadio de Lugano?',
      opts: ['I', 'II', 'III', 'IV', 'IIE'],
      ans: 1,
      exp: 'Estadio II: dos o más regiones ganglionares del mismo lado del diafragma. III sería a ambos lados; IV, afección extraganglionar difusa.',
      why: ['El estadio I es una sola región ganglionar, y aquí hay tres regiones afectadas: cervical, axilar y mediastinal.', '', 'El estadio III requiere ganglios a ambos lados del diafragma, y aquí no hay nada infradiafragmático.', 'El estadio IV es afección extraganglionar difusa o no contigua, como hígado o médula, ausente en este caso.', 'La E indica extensión extraganglionar contigua, y el caso aclara que no hay afección extraganglionar.'],
      ref: 'Lugano 2014' }),

    q({ id: 'linfo-10', dif: 3,
      stem: 'Mujer sobreviviente de linfoma de Hodgkin, tratada a los 20 años con ABVD y radioterapia en el mediastino. Ahora tiene 38 años. ¿Qué tamizaje está especialmente indicado?',
      opts: ['Colonoscopia anual desde los 38 años', 'Mastografía y RM de mama anuales', 'Papanicolaou cada 6 meses', 'Endoscopia alta cada 2 años', 'Ultrasonido hepático semestral'],
      ans: 1,
      exp: 'La radiación torácica en la juventud aumenta mucho el riesgo de cáncer de mama: tamizaje anual con RM y mastografía a partir de los 25 años u 8 años después de la radiación (lo que ocurra después). También vigilar tiroides y función cardiaca.',
      why: ['El riesgo de cáncer colorrectal aumenta tras radiación abdominal o pélvica, no tras radioterapia mediastinal sola.', '', 'El Papanicolaou sigue el esquema habitual; la radioterapia torácica no aumenta el riesgo de cáncer cervicouterino.', 'La endoscopia alta no forma parte de la vigilancia recomendada tras radiación mediastinal en sobrevivientes asintomáticos.', 'El ultrasonido hepático semestral es el tamizaje de hepatocarcinoma en cirrosis, no de los efectos tardíos del Hodgkin.'],
      ref: 'COG Long-Term Follow-Up Guidelines' }),

    q({ id: 'linfo-11', dif: 2,
      stem: 'Hombre de 67 años con adenopatías generalizadas, esplenomegalia y múltiples pólipos en el colon. Linfocitos 14,000/µL. Citometría: CD5+, CD19+, CD23−; inmunohistoquímica con ciclina D1 positiva. ¿Diagnóstico?',
      opts: ['Leucemia linfocítica crónica', 'Linfoma del manto', 'Linfoma folicular', 'Linfoma MALT', 'Linfoma de Burkitt'],
      ans: 1,
      exp: 'El manto, como la LLC, es CD5+, pero es CD23− y sobreexpresa ciclina D1 por la t(11;14). Afecta a hombres mayores, con frecuencia el tubo digestivo (poliposis linfomatosa) y la médula. Es más agresivo que la LLC.',
      why: ['La LLC es CD5+, pero es CD23+ y tiene ciclina D1 negativa.', '', 'El folicular es CD5− y CD10+, con sobreexpresión de BCL2 por la t(14;18).', 'El MALT es CD5 negativo y suele ser localizado, sobre todo en el estómago.', 'El Burkitt es CD10+ con MYC por t(8;14) y tiene un crecimiento rapidísimo.'],
      ref: 'OMS 2022' }),

    q({ id: 'linfo-12', dif: 2,
      stem: 'Mujer de 61 años con linfoma difuso de células B grandes que iniciará R-CHOP. Serología: HBsAg negativo, anti-HBc positivo, ADN del VHB indetectable. ¿Qué haces antes del primer ciclo?',
      opts: ['Nada: la hepatitis B está resuelta', 'Profilaxis antiviral con entecavir o tenofovir', 'Vacuna contra hepatitis B y continuar', 'Cambiar R-CHOP por CHOP sin rituximab sin más medidas', 'Lamivudina solo si sube la ALT'],
      ans: 1,
      exp: 'Los anti-CD20 (rituximab) tienen alto riesgo de reactivar la hepatitis B, incluso con HBsAg negativo y anti-HBc positivo; la reactivación puede causar hepatitis fulminante. Se da profilaxis con entecavir o tenofovir desde antes y hasta 12–18 meses después de terminar.',
      why: ['El virus persiste latente en el hígado; con rituximab el riesgo de reactivación es alto.', '', 'La vacuna no protege a quien ya tiene infección pasada.', 'Quitar el rituximab empeora el pronóstico del linfoma.', 'Esperar a la elevación de ALT es tardío y la lamivudina genera resistencia.'],
      ref: 'AASLD 2018 · ASCO VHB y quimioterapia' }),

    q({ id: 'linfo-13', dif: 3,
      stem: 'Hombre de 68 años con LLC: Hb bajó de 12 a 9.4 g/dL en 4 meses, plaquetas 85,000 y adenopatías que crecen. FISH con del(17p). ¿Tratamiento?',
      opts: ['Vigilancia cada 3 meses', 'FCR por 6 ciclos', 'Acalabrutinib continuo', 'Clorambucilo con obinutuzumab', 'R-CHOP por 6 ciclos'],
      ans: 2,
      exp: 'Tiene enfermedad activa (citopenias progresivas y adenopatías en crecimiento). Con del(17p) o TP53 mutado la quimioinmunoterapia funciona mal; se usa un inhibidor de BTK de forma continua (acalabrutinib, zanubrutinib o ibrutinib) o venetoclax con obinutuzumab.',
      why: ['Las citopenias progresivas y las adenopatías en crecimiento son criterios iwCLL de tratamiento, así que ya no se vigila.', 'La del(17p) predice mala respuesta a la quimioinmunoterapia, por eso FCR no se usa en este caso.', '', 'La quimioinmunoterapia con clorambucilo funciona mal con del(17p) o TP53 mutado.', 'R-CHOP es para linfoma agresivo o transformación de Richter, no para la LLC activa.'],
      ref: 'iwCLL 2018 · ESMO LLC 2024' }),

    q({ id: 'linfo-14', dif: 2,
      stem: 'Hombre de 70 años con LLC estable desde hace 6 años. En 3 semanas le creció un ganglio cervical a 6 cm; tiene fiebre, sudor nocturno y LDH 3 veces el normal. ¿Siguiente paso?',
      opts: ['Antibiótico por 2 semanas y revalorar', 'Biopsia dirigida por PET-CT', 'Aumentar la dosis de su tratamiento', 'Prednisona en dosis altas', 'Aspiración con aguja fina del ganglio'],
      ans: 1,
      exp: 'Sospecha de transformación de Richter (casi siempre a LDCBG). El PET-CT señala la lesión más ávida y se biopsia; el tratamiento es el del linfoma agresivo y el pronóstico es malo.',
      why: ['LDH triple, síntomas B y crecimiento rápido sugieren transformación de Richter; el antibiótico solo retrasa el diagnóstico.', '', 'Si es transformación de Richter, el tratamiento de la LLC no la controla; primero hay que confirmarla con biopsia.', 'La prednisona puede reducir el ganglio y enmascarar el linfoma antes de tener el diagnóstico histológico.', 'La aguja fina no da la arquitectura necesaria para diagnosticar un linfoma agresivo.'],
      ref: 'iwCLL 2018' }),

    q({ id: 'linfo-15', dif: 2,
      stem: 'Mujer de 29 años con Hodgkin en su cuarto ciclo de ABVD. Presenta tos seca, disnea de esfuerzo y estertores basales; la DLCO bajó 30%. Hemocultivos negativos. ¿Fármaco responsable y conducta?',
      opts: ['Doxorrubicina; cambiarla por epirrubicina', 'Bleomicina; suspenderla y seguir con AVD', 'Vinblastina; reducir la dosis', 'Dacarbazina; dar antieméticos', 'Ninguno; es neumonía y requiere antibiótico'],
      ans: 1,
      exp: 'La bleomicina causa neumonitis que puede progresar a fibrosis pulmonar; la DLCO baja es un signo temprano. Se suspende y se continúa con AVD; se pueden dar esteroides. Se evita el oxígeno a FiO₂ alta innecesaria.',
      why: ['La doxorrubicina es cardiotóxica, no neumotóxica, y la epirrubicina comparte ese efecto.', '', 'La vinblastina causa mielosupresión y neuropatía periférica, no daño pulmonar con DLCO baja.', 'La dacarbazina causa náusea y vómito intensos, no neumonitis ni caída de la DLCO.', 'Con hemocultivos negativos y caída de 30 % de la DLCO durante ABVD, el cuadro apunta a neumonitis por fármaco.'],
      ref: 'NCCN Hodgkin · Harrison 21e' }),
    { topic: 'linfo', subj: 'hemato', id: 'linfo-16', dif: 3, stem: 'Mujer de 23 años con linfoma de Hodgkin clásico, esclerosis nodular, confirmado por biopsia escisional. En 3 meses ha tenido sudoración nocturna que empapa la ropa y bajó de 60 a 53 kg. El PET-CT muestra ganglios hipermetabólicos cervicales derechos y mediastinales, y lesiones focales hipermetabólicas en el bazo. Hígado, pulmón y médula ósea sin afección; no hay ganglios abdominales. ¿Cuál es su estadio de Lugano?', opts: ['Estadio IIB', 'Estadio IVB', 'Estadio IIIA', 'Estadio IVA', 'Estadio IIIB'], ans: 4,
      exp: 'En Lugano el bazo cuenta como tejido ganglionar: ganglios arriba del diafragma más bazo abajo son los dos lados, estadio III. Perdió 11.7 % del peso en 3 meses y tiene diaforesis nocturna: síntomas B, que en Lugano solo se anotan en el Hodgkin. Por eso es IIIB, enfermedad avanzada.', why: ['Sería estadio II si todo estuviera arriba del diafragma, pero el bazo está abajo y cuenta como tejido ganglionar.', 'En Lugano el bazo es tejido ganglionar, no un órgano extraganglionar; el estadio IV requiere hígado, pulmón o médula ósea.', 'La sudoración nocturna y la pérdida de más del 10 % del peso en 6 meses son síntomas B; no es A.', 'El estadio IV exige afección extraganglionar difusa, y además ella tiene síntomas B, por lo que no sería A.', ''], ref: 'Lugano 2014' },
    { topic: 'linfo', subj: 'hemato', id: 'linfo-17', dif: 3, stem: 'Hombre de 66 años en un chequeo de rutina, asintomático: sin fiebre, sudoración ni pérdida de peso. No tiene adenopatías palpables ni esplenomegalia. Hb 14.2 g/dL, plaquetas 236,000/µL, leucocitos 9,800/µL con linfocitos 5,600/µL. La citometría de flujo muestra 4,100/µL linfocitos B clonales CD5+, CD19+ y CD23+ con CD20 débil; el resto son linfocitos T normales. La biometría de hace 3 meses era igual. ¿Cuál es el diagnóstico?', opts: ['Leucemia linfocítica crónica en estadio Rai 0', 'Linfocitosis B monoclonal de tipo LLC', 'Linfoma linfocítico de células pequeñas', 'Linfoma del manto en fase leucémica', 'Linfocitosis reactiva por infección viral'], ans: 1,
      exp: 'Lo que cuenta son los linfocitos B clonales, no los linfocitos totales: menos de 5,000/µL, sin adenopatías, visceromegalias ni citopenias, es una linfocitosis B monoclonal. No se trata; se vigila con biometría anual, porque progresa a LLC en cerca de 1 a 2 % al año.', why: ['La LLC requiere 5,000 o más linfocitos B clonales por µL; aquí son 4,100, aunque los linfocitos totales pasen de 5,000.', '', 'El linfoma linfocítico de células pequeñas exige adenopatías o esplenomegalia, y él no tiene ninguna.', 'El manto es CD5+ pero CD23 negativo y con ciclina D1; aquí el clon es CD23+ con CD20 débil.', 'Una linfocitosis reactiva es policlonal y transitoria; aquí hay un clon B estable con fenotipo de LLC.'], ref: 'iwCLL 2018 · OMS 2022' },
    { topic: 'linfo', subj: 'hemato', id: 'linfo-18', dif: 2, stem: 'Hombre de 71 años con LLC que inició ibrutinib hace 8 meses por citopenias progresivas. Hipertenso controlado con losartán; nunca recibió quimioterapia. Desde hace 2 días tiene palpitaciones y disnea leve. FC 128 lpm irregular, PA 136/84 mmHg, SpO₂ 96 %. ECG: ritmo irregularmente irregular, sin ondas P, QRS estrecho. K 4.2 mEq/L, Mg 2.0 mg/dL, TSH 1.8 mUI/L, Hb 12.6 g/dL. ¿Cuál es la causa más probable de su arritmia?', opts: ['Miocardiopatía dilatada por antraciclinas', 'Taquicardia sinusal por anemia hemolítica', 'Fibrilación auricular por el ibrutinib', 'Fibrilación auricular por hipertiroidismo', 'Taquicardia ventricular por hipomagnesemia'], ans: 2,
      exp: 'El ECG muestra fibrilación auricular, y el ibrutinib, inhibidor de BTK, la causa en cerca de 1 de cada 10 pacientes, junto con sangrado e hipertensión. Anticoagular a quien toma ibrutinib eleva el riesgo de sangrado; acalabrutinib y zanubrutinib, de segunda generación, dan menos fibrilación auricular y son la alternativa si hay que cambiar.', why: ['Nunca recibió antraciclinas, y su cardiotoxicidad se manifiesta sobre todo como insuficiencia cardiaca con FEVI baja.', 'El ECG no tiene ondas P y la Hb es 12.6 g/dL; no es una taquicardia sinusal ni hay datos de hemólisis.', '', 'La TSH de 1.8 mUI/L descarta el hipertiroidismo como causa de su fibrilación auricular.', 'El QRS es estrecho y el magnesio es normal; una taquicardia ventricular daría QRS ancho.'], ref: 'iwCLL 2018 · ESMO LLC 2024' },
    { topic: 'linfo', subj: 'hemato', id: 'linfo-19', dif: 2, stem: 'Mujer de 66 años con linfoma difuso de células B grandes recibe su tercer ciclo de R-CHOP. Desde el segundo ciclo tiene hormigueo y ardor en ambos pies que sube a los tobillos, dificultad para abotonarse y estreñimiento de 5 días sin vómito. Glucosa 96 mg/dL, B12 y TSH normales. Tiene hipoestesia en calcetín y reflejos aquíleos ausentes; abdomen blando, sin distensión. ¿Qué fármaco del esquema es el responsable más probable?', opts: ['Rituximab', 'Ciclofosfamida', 'Doxorrubicina', 'Prednisona', 'Vincristina'], ans: 4,
      exp: 'La vincristina inhibe los microtúbulos, que también transportan sustancias a lo largo de los axones: da neuropatía sensitiva en calcetín, pérdida de reflejos aquíleos y neuropatía autonómica con estreñimiento o íleo. Se reduce u omite la dosis según la gravedad, y nunca se aplica por vía intratecal porque es mortal.', why: ['El rituximab causa reacciones a la infusión y reactivación de hepatitis B, no neuropatía sensitiva con estreñimiento.', 'La ciclofosfamida es un alquilante cuya toxicidad típica es la cistitis hemorrágica, no la neuropatía periférica.', 'La doxorrubicina causa cardiotoxicidad acumulativa y mielosupresión; no daña los nervios periféricos.', 'La prednisona puede causar hiperglucemia y miopatía proximal, pero no neuropatía sensitiva en calcetín con arreflexia.', ''], ref: 'Harrison 21e' },
    { topic: 'linfo', subj: 'hemato', id: 'linfo-20', dif: 3, stem: 'Mujer de 58 años con hepatitis C crónica nunca tratada, referida por linfocitosis en un chequeo; está asintomática, sin fiebre, sudoración ni pérdida de peso. Bazo palpable a 6 cm del reborde costal, sin adenopatías. Hb 12.1 g/dL, plaquetas 132,000/µL, linfocitos 6,800/µL con proyecciones vellosas en un polo. Citometría: linfocitos B CD20+, CD5−, CD10− y CD103−. Biopsia de médula: linfoma esplénico de zona marginal. ARN del VHC positivo, sin cirrosis. ¿Cuál es el tratamiento inicial?', opts: ['Antivirales de acción directa contra el VHC', 'Rituximab semanal por 4 dosis y luego vigilancia', 'Esplenectomía laparoscópica de entrada', 'Bendamustina con rituximab por 6 ciclos', 'Cladribina en infusión continua de 7 días'], ans: 0,
      exp: 'El VHC estimula de forma crónica a los linfocitos B y es el motor de su linfoma esplénico de zona marginal, igual que H. pylori en el MALT gástrico. Erradicar el virus con antivirales de acción directa hace regresar el linfoma en una parte importante de los casos, y si después lo necesita se trata con rituximab.', why: ['', 'El rituximab se usa en la zona marginal esplénica sintomática sin VHC; aquí primero se trata el virus que impulsa al clon.', 'La esplenectomía se reserva para la esplenomegalia sintomática que no responde; ella está asintomática y el virus es tratable.', 'La quimioinmunoterapia es para enfermedad sintomática o resistente; es excesiva en un linfoma indolente impulsado por el VHC.', 'La cladribina trata la leucemia de células peludas, que es CD103+ y con vellosidades alrededor de toda la célula.'], ref: 'ESMO zona marginal · Harrison 21e' },
    { topic: 'linfo', subj: 'hemato', id: 'linfo-21', dif: 2, stem: 'Hombre de 61 años que hace 5 años recibió rituximab con bendamustina por un linfoma folicular grado 1-2 y tuvo respuesta completa. Desde hace 1 año reaparecieron adenopatías cervicales, axilares e inguinales indoloras que crecen lentamente. La nueva biopsia confirma linfoma folicular con Ki-67 de 10 %. LDH normal, sin síntomas B. ¿Qué mecanismo explica su crecimiento lento y la dificultad para curarlo?', opts: ['Sobreexpresión de MYC que acelera la proliferación celular', 'Sobreexpresión de ciclina D1 que acelera el paso de G1 a S', 'Activación de NF-κB en células de Reed-Sternberg por el VEB', 'Sobreexpresión de BCL2 que impide la apoptosis', 'Tirosina cinasa BCR::ABL1 activa de forma constitutiva'], ans: 3,
      exp: 'La t(14;18) pone a BCL2 junto al gen de la cadena pesada de inmunoglobulina: el linfocito B no muere, pero casi no se divide (Ki-67 bajo). La quimioterapia mata sobre todo a las células que se dividen, así que las quiescentes sobreviven y el folicular recae: es indolente pero incurable con quimioterapia, a diferencia del difuso.', why: ['MYC acelera la proliferación en el Burkitt con t(8;14), que crece en días y es muy sensible a la quimioterapia.', 'La ciclina D1 por t(11;14) define al linfoma del manto; el folicular sobreexpresa BCL2 por la t(14;18).', 'La activación de NF-κB sostiene a la célula de Reed-Sternberg del Hodgkin; esta biopsia muestra un linfoma folicular.', '', 'BCR::ABL1 es la alteración de la LMC y de la LLA Filadelfia positiva, no de los linfomas B.'], ref: 'Harrison 21e · OMS 2022' },
    { topic: 'linfo', subj: 'hemato', id: 'linfo-22', dif: 3, stem: 'Hombre de 34 años con un ganglio cervical de 3 cm que crece lentamente desde hace un año. Sin fiebre, sudoración, pérdida de peso ni prurito. No tiene otras adenopatías ni esplenomegalia; LDH normal. Biopsia escisional: patrón nodular con células grandes de núcleo multilobulado en “palomita de maíz”, en un fondo de linfocitos B pequeños. Inmunohistoquímica de las células grandes: CD20+, CD45+, CD15− y CD30−. ¿Cuál es el diagnóstico?', opts: ['Linfoma de Hodgkin clásico de tipo esclerosis nodular', 'Linfoma de Hodgkin de predominio linfocítico nodular', 'Linfoma folicular de bajo grado con t(14;18)', 'Linfoma del manto con sobreexpresión de ciclina D1', 'Linfoma de Hodgkin clásico rico en linfocitos'], ans: 1,
      exp: 'Células “palomita” CD20+ y CD45+ con CD15 y CD30 negativos, en un patrón nodular, definen el Hodgkin de predominio linfocítico nodular. A diferencia del clásico conserva el programa B, tiene curso indolente y en estadio localizado se trata con radioterapia sola o vigilancia tras la escisión. La ICC 2022 lo llama linfoma B nodular de predominio linfocítico.', why: ['La esclerosis nodular tiene células de Reed-Sternberg CD15+ y CD30+ con bandas de fibrosis; aquí las células grandes son CD15− y CD30−.', '', 'El folicular está formado por centrocitos y centroblastos BCL2+, no por células grandes dispersas tipo palomita en un fondo B.', 'El manto tiene linfocitos pequeños CD5+ con ciclina D1, sin células grandes multilobuladas aisladas.', 'El Hodgkin clásico rico en linfocitos puede ser nodular, pero sus células de Reed-Sternberg son CD15+ y CD30+.'], ref: 'OMS 2022 · ICC 2022' }
  ]
};
