// Tema 20 · Diarrea, malabsorción y enfermedad celiaca (Gastroenterología, semana 5)
const T = { topic: 'diarrea', subj: 'gastro' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    diarrea: {
      hook: 'Diarrea aguda casi siempre se resuelve sola: aprende cuándo estudiar y cuándo dar antibiótico. En la crónica, clasifica el mecanismo y no olvides la celiaca.',
      nn: [['diarrhea', 'Diarrhea'], ['malabsorption', 'Malabsorption']],
      yt: 'diarrhea malabsorption celiac disease',
      anim: 'diarrea',
      video: [
        { ch: 'Ordenar la diarrea', sc: [
          { v: { k: 'title', t: 'Diarrea, malabsorción y celiaca', s: 'Tema 20 · Gastroenterología' },
            say: 'Bienvenido a la guardia. En este video vas a aprender a ordenar cualquier diarrea: cuándo es aguda y se quita sola, cuándo hay que estudiarla y cómo encontrar el mecanismo de una diarrea crónica. Al final verás la enfermedad celiaca, que preguntan mucho.' },
          { v: { k: 'case', t: 'Consulta externa', p: { name: 'Lucía', age: 32, sex: 'M', skin: '#E0B48A', hair: '#3A2418', gown: '#9FB8E8' }, text: 'Diarrea de 5 meses, distensión y pérdida de 4 kg. Anemia ferropénica que no mejora con hierro oral. Sin sangrado visible.', vit: { Hb: '9.8', VCM: '72' } },
            say: 'Imagina a Lucía, de treinta y dos años. Tiene cinco meses con evacuaciones blandas, distensión y bajó cuatro kilos. Además tiene anemia por falta de hierro que no mejora con hierro oral, y no sangra por ningún lado. Guarda este caso: al final lo resolvemos.' },
          { v: { k: 'big', h: 'Diarrea', t: '≥3/día', s: 'Evacuaciones blandas o líquidas. Aguda <14 días · persistente 14–30 · crónica >4 semanas.' },
            say: 'Primero, la definición. Hablamos de diarrea cuando hay tres o más evacuaciones blandas o líquidas al día. Es aguda si dura menos de catorce días, persistente entre catorce y treinta, y crónica si pasa de cuatro semanas. La duración cambia todo el abordaje.' },
          { v: { k: 'list', t: 'Cinco mecanismos', items: ['Osmótica: un soluto jala agua', 'Secretora: el enterocito secreta agua', 'Inflamatoria: sangre, fiebre, calprotectina ↑', 'Grasa: esteatorrea por malabsorción', 'Motora: tránsito rápido'] },
            say: 'En la diarrea crónica piensa en cinco mecanismos. Osmótica, por un soluto que jala agua. Secretora, cuando el enterocito secreta agua y sal. Inflamatoria, con sangre y fiebre. Grasa, por malabsorción. Y motora, cuando el tránsito es muy rápido, como en el hipertiroidismo.' }
        ] },
        { ch: 'Diarrea aguda', sc: [
          { v: { k: 'list', t: 'Estudia las heces si hay…', items: ['Sangre o fiebre ≥38.5 °C', 'Deshidratación grave o >7 días', 'Inmunosupresión o adulto mayor frágil', 'Hospitalización o antibióticos recientes', 'Brote o manipulador de alimentos'] },
            say: 'La diarrea aguda casi siempre es viral, sobre todo por norovirus, y se quita sola. Solo pides coprocultivo o panel molecular si hay sangre, fiebre alta, deshidratación grave, más de siete días, inmunosupresión, hospitalización o antibióticos recientes.' },
          { v: { k: 'flow', t: 'Diarrea aguda: manejo', steps: ['Hidratación oral para todos', '¿Datos de alarma? → estudiar heces', 'Disentería febril → azitromicina', 'Sin fiebre ni sangre → loperamida', 'Sospecha de STEC → sin antibiótico'] },
            say: 'El algoritmo es sencillo. Hidratación oral para todos. Si hay datos de alarma, estudias las heces. El antibiótico empírico se reserva para la disentería con fiebre o la diarrea del viajero grave, y el de elección es la azitromicina. La loperamida sirve en la diarrea acuosa sin fiebre ni sangre.' },
          { v: { k: 'predict', q: 'Diarrea con sangre tras una hamburguesa mal cocida. Si das antibiótico, ¿qué pasa con la toxina?', opts: ['Sube', 'Baja', 'No cambia'], a: 0,
              then: { k: 'mech', t: 'Toxina Shiga: del intestino al riñón',
                nodes: [{ id: 'atb', ic: 'pill', l: 'Antibiótico', at: [0, 0] }, { id: 'bac', ic: 'bacteria', l: 'E. coli O157', at: [1, 0] }, { id: 'stx', ic: 'toxin', l: 'Toxina Shiga', st: 'up', at: [2, 0] },
                  { id: 'end', ic: 'vessel', l: 'Capilar renal', st: 'bad', at: [1, 1] }, { id: 'plq', ic: 'platelet', l: 'Plaquetas', st: 'down', at: [0, 2] },
                  { id: 'hem', ic: 'rbc', l: 'Hemólisis', st: 'bad', at: [1, 2] }, { id: 'cre', ic: 'kidney', l: 'Creatinina', st: 'up', at: [2, 2] }],
                links: [['atb', 'bac'], ['bac', 'stx'], ['stx', 'end'], ['end', 'plq'], ['end', 'hem'], ['end', 'cre']],
                beats: [['atb', 'bac', 'stx'], 'end', 'plq', 'hem', 'cre'] } },
            say: 'Predice. Diarrea con sangre después de una hamburguesa mal cocida. Si le das antibiótico, ¿qué pasa con la toxina de la bacteria?',
            exp: 'Sube: el antibiótico estresa a la Escherichia coli productora de toxina Shiga y la hace soltar más toxina. La toxina pasa a la sangre y daña el endotelio de los capilares, sobre todo los del riñón. Sobre ese endotelio dañado se forman microtrombos que gastan las plaquetas: trombocitopenia. Los glóbulos rojos se rompen al pasar por esos vasos tapados: anemia hemolítica. Y los glomérulos tapados dejan de filtrar, sube la creatinina: es el síndrome urémico hemolítico.' },
          { v: { k: 'tip', kind: 'trap', t: 'Diarrea con sangre tras carne mal cocida = E. coli O157:H7. Sin antibióticos ni loperamida: aumentan el riesgo de SUH.' },
            say: 'Trampa clásica: diarrea con sangre después de una hamburguesa mal cocida. Piensa en Escherichia coli productora de toxina Shiga. No des antibióticos ni antidiarreicos, porque aumentan el riesgo de síndrome urémico hemolítico. Vigila plaquetas, hemoglobina y creatinina.' },
          { v: { k: 'anim', id: 'diarrea', step: 4 },
            say: 'Un caso especial es Clostridioides difficile. Los antibióticos barren la flora normal del colon, la bacteria prolifera y libera dos toxinas que dañan la mucosa y forman seudomembranas. Piénsalo en todo paciente con tres o más evacuaciones líquidas al día y antibióticos u hospitalización recientes.' },
          { v: { k: 'quiz', q: 'Mujer de 70 años con C. difficile tras amoxicilina. Sin choque ni íleo. ¿Tratamiento?', opts: ['Metronidazol oral', 'Fidaxomicina oral', 'Vancomicina IV'], a: 1 },
            say: 'Pausa. Mujer de setenta años con infección por Clostridioides difficile después de amoxicilina. No tiene choque ni íleo. ¿Qué le das?',
            exp: 'Fidaxomicina o vancomicina por vía oral, durante diez días. El metronidazol ya no es de primera línea, y la vancomicina intravenosa no llega a la luz del colon, así que no sirve.' }
        ] },
        { ch: 'Diarrea crónica: el mecanismo', sc: [
          { v: { k: 'anim', id: 'diarrea', step: 0 },
            say: 'Volvamos a la diarrea crónica. En la osmótica, un soluto que no se absorbe se queda en la luz y jala agua. Lactosa, magnesio, polietilenglicol o sorbitol. La pista es que cede con el ayuno: si no comes, no hay soluto.' },
          { v: { k: 'anim', id: 'diarrea', step: 1 },
            say: 'En la secretora, el problema está en el enterocito. Una toxina, una hormona o los ácidos biliares abren los canales de cloro y sale agua a la luz. Por eso persiste con el ayuno y despierta al paciente en la noche.' },
          { v: { k: 'range', t: 'Brecha osmótica fecal: 290 − 2 × (Na + K)', unit: 'mOsm/kg', min: 0, max: 250,
              bands: [[50, 'Secretora', 'bad'], [125, 'Zona gris', 'warn'], [250, 'Osmótica', 'info']],
              stops: [30, 90, 170, 140], at: [0, 2, 3, 4] },
            say: 'Para separarlas usas la brecha osmótica fecal: doscientos noventa menos dos veces la suma del sodio y el potasio fecales. Si es menor de cincuenta, casi todo lo que hay en las heces es sal que secretó el enterocito: diarrea secretora. Entre cincuenta y ciento veinticinco es una zona gris que no decide sola. Si pasa de ciento veinticinco, algo que no es sal está jalando el agua: diarrea osmótica. Lucía tiene una brecha de ciento cuarenta: algo que su intestino no absorbe jala agua, y eso apunta a malabsorción.' },
          { v: { k: 'vs', cmp: 'diarrea-osm-sec', rows: [1, 3, 4] },
            say: 'Resúmelo así. La osmótica cede con el ayuno, tiene brecha alta y la causan la lactosa o los laxantes osmóticos. La secretora persiste con el ayuno, tiene brecha baja y la causan toxinas, tumores neuroendocrinos como el VIPoma o la malabsorción de ácidos biliares.' },
          { v: { k: 'list', t: 'Causas que se escapan', items: ['Colitis microscópica: mujer mayor, colon normal', 'Ácidos biliares: colecistectomía o íleon resecado', 'Abuso oculto de laxantes', 'Hipertiroidismo y tumores neuroendocrinos'] },
            say: 'Causas que se escapan. La colitis microscópica: mujer mayor con diarrea acuosa y colonoscopia normal; el diagnóstico está en las biopsias y se trata con budesonida. La diarrea por ácidos biliares, después de quitar la vesícula o parte del íleon. Y el abuso oculto de laxantes.' },
          { v: { k: 'quiz', q: 'Diarrea acuosa que despierta de noche y no cede con el ayuno. ¿Mecanismo?', opts: ['Osmótica', 'Secretora'], a: 1 },
            say: 'Pausa. Diarrea acuosa que despierta al paciente en la noche y no cede con el ayuno. ¿Qué mecanismo es?',
            exp: 'Secretora. Persiste sin comer porque el agua sale del enterocito, no de un soluto en la luz. Busca toxinas, ácidos biliares, laxantes estimulantes o un tumor neuroendocrino.' }
        ] },
        { ch: 'Malabsorción', sc: [
          { v: { k: 'anim', id: 'diarrea', step: 3 },
            say: 'Cuando falla la digestión o la absorción de la grasa aparece la esteatorrea: heces voluminosas, grasosas y fétidas, que flotan. La grasa no absorbida arrastra consigo las vitaminas liposolubles A, D, E y K.' },
          { v: { k: 'mech', t: 'Huellas de malabsorción',
              nodes: [{ id: 'mal', ic: 'gut', l: 'Malabsorción', st: 'bad', at: [1, 1] }, { id: 'peso', ic: 'fat', l: 'Pierde peso', st: 'down', at: [1, 0] },
                { id: 'ane', ic: 'rbc', l: 'Anemia', st: 'bad', at: [2, 0] }, { id: 'hue', ic: 'bone', l: 'Sin D: hueso', st: 'bad', at: [2, 2] },
                { id: 'inr', ic: 'clot', l: 'Sin K: INR ↑', st: 'up', at: [1, 2] }, { id: 'ede', ic: 'fluid', l: 'Albúm.↓: edema', st: 'bad', at: [0, 2] }],
              links: [['mal', 'peso'], ['mal', 'ane'], ['mal', 'hue'], ['mal', 'inr'], ['mal', 'ede']],
              beats: ['mal', 'peso', 'ane', 'hue', 'inr', 'ede'] },
            say: 'Busca sus huellas. Pérdida de peso. Anemia por falta de hierro, vitamina B doce o folato. Huesos frágiles o tetania por falta de vitamina D y calcio. Moretones y tiempo de protrombina alargado por falta de vitamina K. Y edema por albúmina baja.' },
          { v: { k: 'vs', a: 'Insuf. pancreática', b: 'Sobrecrecimiento', rows: [['Contexto', 'Pancreatitis crónica, fibrosis quística', 'Diabetes, asas ciegas, dismotilidad'], ['Prueba', 'Elastasa fecal baja', 'Prueba de aliento'], ['Pista', 'Esteatorrea marcada', 'B12 baja con folato alto'], ['Tratamiento', 'Enzimas con cada comida', 'Rifaximina']] },
            say: 'Dos causas que debes distinguir. La insuficiencia pancreática, por pancreatitis crónica o fibrosis quística, se detecta con elastasa fecal baja y se trata con enzimas en cada comida. El sobrecrecimiento bacteriano da vitamina B doce baja con folato alto, se diagnostica con prueba de aliento y se trata con rifaximina.' }
        ] },
        { ch: 'Enfermedad celiaca', sc: [
          { v: { k: 'anim', id: 'diarrea', step: 2 },
            say: 'Ahora la estrella del tema. En la enfermedad celiaca, el gluten del trigo, la cebada y el centeno activa a los linfocitos T en personas con HLA DQ dos o DQ ocho. La transglutaminasa tisular es el autoantígeno. Las vellosidades se aplanan y se pierde superficie de absorción.' },
          { v: { k: 'predict', q: 'La celiaca aplana sobre todo el delgado proximal. ¿Qué le falta primero a Lucía?', opts: ['Hierro', 'Vitamina B12'], a: 0,
              then: { k: 'organ', t: 'Dónde daña la celiaca', ids: ['duodenum', 'jejunum', 'ileum'],
                ls: ['Duodeno: hierro', 'Yeyuno: folato y calcio', 'Íleon: B12, se daña menos'] } },
            say: 'Predice. La celiaca aplana sobre todo el primer tramo del intestino delgado, el más cercano al estómago. ¿Qué le va a faltar primero a Lucía: hierro o vitamina B doce?',
            exp: 'Hierro, mucho antes que vitamina B doce. El hierro se absorbe en el duodeno, justo donde el daño es mayor: por eso Lucía tiene anemia que no responde al hierro oral. En el yeyuno se absorben el folato y el calcio, y su falta da folato bajo y huesos frágiles. El íleon terminal, donde se absorbe la vitamina B doce, se daña menos y más tarde.' },
          { v: { k: 'list', t: 'Cómo se presenta', items: ['Diarrea, distensión, pérdida de peso', 'Anemia ferropénica refractaria', 'Osteoporosis temprana, transaminasas ↑', 'Dermatitis herpetiforme', 'Más en DM1, tiroiditis, Down, déficit de IgA'] },
            say: 'Puede dar diarrea y distensión, pero muchas veces solo da esa anemia por falta de hierro que no responde al hierro oral. También osteoporosis temprana, transaminasas altas o dermatitis herpetiforme. Búscala en diabetes tipo uno, tiroiditis, síndrome de Down y déficit de IgA.' },
          { v: { k: 'flow', t: 'Diagnóstico de celiaca', steps: ['Paciente comiendo gluten', 'Anti-tTG IgA + IgA total', 'Positiva → endoscopia', 'Biopsias: ≥4 duodeno + 1–2 bulbo', 'Dieta sin gluten de por vida'] },
            say: 'El diagnóstico sigue este orden. Con el paciente comiendo gluten, pides anticuerpos antitransglutaminasa tisular IgA junto con IgA total. Si salen positivos, endoscopia con al menos cuatro biopsias del duodeno distal y una o dos del bulbo. Buscas atrofia de vellosidades, criptas alargadas y linfocitos intraepiteliales.' },
          { v: { k: 'case', t: 'De vuelta con Lucía', p: { name: 'Lucía', age: 32, sex: 'M', skin: '#E0B48A', hair: '#3A2418', gown: '#9FB8E8' }, text: 'Anti-tTG IgA muy positiva, IgA total normal. Hace 2 meses dejó el gluten por su cuenta. La endoscopia es la próxima semana.' },
            say: 'Volvamos con Lucía. Su antitransglutaminasa salió muy positiva y su IgA total es normal. Pero te cuenta que hace dos meses dejó el gluten por su cuenta, y la endoscopia es la próxima semana.' },
          { v: { k: 'quiz', q: 'Lucía dejó el gluten hace 2 meses. ¿Qué haces antes de la biopsia?', opts: ['Hacer la biopsia sin cambios', 'Reintroducir gluten y biopsiar', 'Diagnosticar solo con el HLA'], a: 1 },
            say: 'Pausa. ¿Qué haces antes de la biopsia?',
            exp: 'Reintroduces gluten, unos tres gramos al día durante varias semanas, antes de la biopsia. Sin gluten la mucosa se recupera y la biopsia puede salir falsamente normal. El HLA solo sirve para descartar.' },
          { v: { k: 'mnemo', t: 'Gluten = TCC · “TTG con gluten”', d: 'Trigo, Cebada, Centeno. Pide anti-tTG IgA + IgA total mientras el paciente todavía come gluten.' },
            say: 'Para recordarlo: el gluten está en tres cereales con T, C y C: trigo, cebada y centeno. Y la serología siempre es TTG con gluten: antitransglutaminasa más IgA total, mientras el paciente todavía lo come.' }
        ] },
        { ch: 'Perlas de examen', sc: [
          { v: { k: 'list', t: 'Celiaca: seguimiento', items: ['Dieta sin gluten estricta de por vida', 'Anti-tTG a los 6 y 12 meses', 'Sin respuesta: casi siempre gluten oculto', 'Riesgo: linfoma T y celiaca refractaria'] },
            say: 'La dieta sin gluten es de por vida. Si no mejora, lo más común es que siga comiendo gluten sin saberlo. Solo después piensas en celiaca refractaria o en linfoma de células T.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Anemia ferropénica que no responde al hierro oral y sin sangrado: pide anti-tTG IgA + IgA total.' },
            say: 'La perla para el examen: anemia por falta de hierro que no responde al hierro oral y sin sangrado visible, pide serología de celiaca. Y en la diarrea aguda, hidratación primero. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      compare: ['diarrea-osm-sec'],
      sections: [
        { h: 'Diarrea aguda (<14 días)', html: `
<ul>
<li>La mayoría es viral (norovirus) y autolimitada. Lo principal es la <b>hidratación oral</b> (solución de rehidratación).</li>
<li><b>Estudiar</b> (coprocultivo o panel molecular) si hay: disentería (sangre), fiebre ≥38.5 °C, deshidratación grave, &gt;7 días, inmunosupresión, edad avanzada con comorbilidad, brotes, hospitalización o antibióticos recientes.</li>
<li><b>Antibiótico empírico</b> solo en casos graves, disentería febril o diarrea del viajero moderada-grave: <b>azitromicina</b>. Evitarlo si se sospecha E. coli productora de toxina Shiga (O157:H7): aumenta el riesgo de SUH.</li>
<li>Loperamida: útil en diarrea acuosa sin fiebre; evitar en disentería.</li>
<li><b>C. difficile</b>: antibióticos o hospitalización recientes, ≥3 evacuaciones líquidas/24 h. Diagnóstico: PCR o toxina. Tratamiento: <b>fidaxomicina</b> o <b>vancomicina oral</b> (el metronidazol ya no es primera línea).</li>
</ul>` },
        { h: 'Diarrea crónica (>4 semanas)', html: `
<ul>
<li><b>Osmótica</b>: cede con el ayuno; brecha osmótica fecal &gt;125. Lactosa, laxantes osmóticos (magnesio, PEG), sorbitol, malabsorción.</li>
<li><b>Secretora</b>: persiste con ayuno y de noche; brecha &lt;50. Laxantes estimulantes, malabsorción de ácidos biliares, tumores neuroendocrinos (VIPoma, carcinoide), colitis microscópica.</li>
<li><b>Inflamatoria</b>: sangre, fiebre, calprotectina ↑. EII, infecciones invasivas, colitis isquémica o por radiación.</li>
<li><b>Grasa (esteatorrea)</b>: heces voluminosas, fétidas, flotan. Insuficiencia pancreática, celiaca, sobrecrecimiento bacteriano.</li>
<li>Brecha osmótica fecal = 290 − 2 × (Na + K fecales).</li>
<li><b>Colitis microscópica</b>: mujer mayor, diarrea acuosa, colonoscopia normal; se diagnostica con biopsias. Asociada a AINE, IBP, ISRS. Tratamiento: budesonida.</li>
</ul>` },
        { h: 'Malabsorción', html: `
<ul>
<li>Datos: esteatorrea, pérdida de peso, anemia (hierro, B12, folato), osteoporosis (vitamina D), sangrado (vitamina K), edema (hipoalbuminemia).</li>
<li><b>Insuficiencia pancreática</b>: pancreatitis crónica, fibrosis quística. Elastasa fecal baja. Tratamiento: enzimas pancreáticas.</li>
<li><b>Sobrecrecimiento bacteriano</b>: asas ciegas, dismotilidad, diabetes. <b>B12 baja con folato alto</b>. Prueba de aliento; rifaximina.</li>
<li><b>Enfermedad de Whipple</b>: hombre de edad media, artralgias, diarrea, pérdida de peso, síntomas neurológicos; macrófagos PAS+ en duodeno.</li>
</ul>` },
        { h: 'Enfermedad celiaca', html: `
<ul>
<li>Enteropatía autoinmune por gluten (trigo, cebada, centeno) en personas con <b>HLA-DQ2 o DQ8</b>.</li>
<li>Presentación: diarrea y distensión, o solo <b>anemia ferropénica refractaria</b>, osteoporosis, transaminasas elevadas, infertilidad. Asociaciones: DM1, tiroiditis, síndrome de Down, déficit de IgA.</li>
<li><b>Dermatitis herpetiforme</b>: vesículas pruriginosas en codos, rodillas y glúteos.</li>
<li><b>Tamizaje</b>: anti-transglutaminasa tisular IgA + IgA total (si hay déficit de IgA → pruebas IgG). Debe estar comiendo gluten.</li>
<li><b>Confirmación</b>: biopsia duodenal (≥4 en segunda porción + 1–2 en bulbo): atrofia de vellosidades, hiperplasia de criptas, linfocitos intraepiteliales (Marsh).</li>
<li>Tratamiento: <b>dieta sin gluten de por vida</b>. Complicaciones: linfoma T asociado a enteropatía, celiaca refractaria.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<p><b>Definición</b>: ≥3 evacuaciones blandas o líquidas al día. <b>Aguda</b> &lt;14 días · <b>persistente</b> 14–30 días · <b>crónica</b> &gt;4 semanas.</p>
<div class="tablewrap"><table class="mini">
<tr><th>Tipo</th><th>Mecanismo</th><th>Pista</th></tr>
<tr><td>Osmótica</td><td>Un soluto no absorbido retiene agua en la luz</td><td>Cede con el ayuno; brecha &gt;125</td></tr>
<tr><td>Secretora</td><td>Toxina, hormona o ácidos biliares abren canales de Cl⁻ (CFTR) del enterocito</td><td>Persiste en ayuno y de noche; brecha &lt;50</td></tr>
<tr><td>Inflamatoria</td><td>Daño de la mucosa: exudado, sangre, menor absorción</td><td>Sangre, fiebre, calprotectina ↑</td></tr>
<tr><td>Grasa</td><td>Falla la digestión (lipasa, ácidos biliares) o la absorción (mucosa)</td><td>Esteatorrea, déficit de vitaminas A, D, E y K</td></tr>
<tr><td>Motora</td><td>Tránsito acelerado</td><td>Hipertiroidismo, neuropatía diabética, posquirúrgica</td></tr>
</table></div>
<ul>
<li>La <b>solución de rehidratación oral</b> funciona incluso en el cólera porque el cotransporte de sodio y glucosa (SGLT1) sigue intacto.</li>
<li><b>Hierro, folato y calcio</b> se absorben en duodeno y yeyuno proximal (por eso la celiaca da ferropenia); la <b>B12 y las sales biliares</b>, en el íleon terminal.</li>
<li><b>Resección ileal</b>: &lt;100 cm → los ácidos biliares llegan al colon y causan diarrea secretora (colestiramina); &gt;100 cm → se agota el pool de ácidos biliares y hay esteatorrea (dieta baja en grasa con triglicéridos de cadena media).</li>
</ul>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Contraindicación o cuidado</th></tr>
<tr><td>Solución de rehidratación oral</td><td>Cotransporte Na⁺-glucosa</td><td>Vómito si se da muy rápido</td><td>Choque o íleo: usar IV</td></tr>
<tr><td>Loperamida</td><td>Agonista opioide μ periférico: frena el tránsito</td><td>Estreñimiento; arritmias (QT) en dosis altas</td><td>Disentería, fiebre, STEC, C. difficile</td></tr>
<tr><td>Azitromicina</td><td>Macrólido</td><td>Náusea, QT largo</td><td>QT largo conocido</td></tr>
<tr><td>Fidaxomicina</td><td>Macrólido de espectro estrecho, casi no se absorbe</td><td>Náusea; costo</td><td>De elección en C. difficile (menos recurrencias)</td></tr>
<tr><td>Vancomicina oral</td><td>Glucopéptido que no se absorbe: actúa en la luz</td><td>Pocos</td><td>La IV no sirve para C. difficile</td></tr>
<tr><td>Rifaximina</td><td>Rifamicina no absorbible</td><td>Náusea; rara vez C. difficile</td><td>Alergia a rifamicinas</td></tr>
<tr><td>Colestiramina</td><td>Secuestra ácidos biliares</td><td>Estreñimiento; reduce la absorción de otros fármacos y vitaminas liposolubles</td><td>Separar otros fármacos; empeora la esteatorrea</td></tr>
<tr><td>Budesonida</td><td>Esteroide con alto metabolismo de primer paso</td><td>Pocos efectos sistémicos</td><td>Cirrosis (pierde el primer paso)</td></tr>
<tr><td>Enzimas pancreáticas</td><td>Reponen lipasa, proteasa y amilasa</td><td>Colonopatía fibrosante con dosis muy altas</td><td>Darlas con cada comida y colación</td></tr>
<tr><td>Dapsona</td><td>Inhibe la función de los neutrófilos (dermatitis herpetiforme)</td><td>Hemólisis, metahemoglobinemia</td><td>Déficit de G6PD: medirla antes</td></tr>
</table></div>
<p><b>C. difficile por gravedad (IDSA/SHEA)</b>: no grave o grave (leucocitos ≥15,000 o creatinina &gt;1.5 mg/dL) → fidaxomicina 200 mg c/12 h o vancomicina 125 mg c/6 h VO por 10 días · <b>fulminante</b> (hipotensión, choque, íleo o megacolon) → vancomicina 500 mg c/6 h VO o por sonda (más vancomicina rectal si hay íleo) + metronidazol 500 mg IV c/8 h y valoración quirúrgica · <b>1ª recurrencia</b> → fidaxomicina, o vancomicina en dosis decrecientes y pulsos (esta última si el primer episodio ya se trató con fidaxomicina) · <b>≥2 recurrencias</b> → trasplante de microbiota fecal.</p>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Diarrea con sangre tras hamburguesa o carne mal cocida → <b>E. coli O157:H7</b>: soporte, sin antibióticos ni loperamida; vigila plaquetas y creatinina (SUH).</li>
<li>Diarrea tras antibióticos u hospitalización con leucocitosis → <b>C. difficile</b>: PCR o toxina; fidaxomicina o vancomicina VO.</li>
<li>Anemia ferropénica refractaria con distensión → <b>celiaca</b>: anti-tTG IgA + IgA total con gluten.</li>
<li>Mujer &gt;60 años con diarrea acuosa, toma AINE, IBP o ISRS, colonoscopia normal → <b>colitis microscópica</b>: biopsias; budesonida.</li>
<li>Diarrea acuosa después de colecistectomía o resección ileal corta → <b>ácidos biliares</b>: colestiramina.</li>
<li>Diabetes de larga evolución, B12 baja y folato alto → <b>sobrecrecimiento bacteriano</b>: prueba de aliento; rifaximina.</li>
<li>Hombre con artralgias, pérdida de peso, diarrea y síntomas neurológicos → <b>Whipple</b>: macrófagos PAS+; ceftriaxona y luego TMP-SMX por 1 año.</li>
<li>Campista con diarrea grasosa y distensión → <b>Giardia</b>: antígeno o PCR en heces; metronidazol, tinidazol o nitazoxanida.</li>
</ul>` }
      ],
      mnemo: { t: 'Celiaca = “TTG con gluten”', d: 'Pide anti-transglutaminasa IgA con IgA total, mientras el paciente sigue comiendo gluten. Si ya lo dejó, el resultado puede salir falso negativo.' },
      pearl: 'Anemia ferropénica que no responde al hierro oral sin sangrado evidente: busca celiaca (y H. pylori, gastritis atrófica).',
      trap: 'Diarrea con sangre en un niño o adulto con E. coli O157:H7: no des antibióticos ni antimotilidad; aumentan el riesgo de SUH.',
      guide: [
        'C. difficile: la IDSA/SHEA 2021 prefiere fidaxomicina sobre vancomicina en el episodio inicial; en México la fidaxomicina puede no estar disponible y la vancomicina oral es aceptable.',
        'Diagnóstico de celiaca sin biopsia: la ESPGHAN lo permite en niños con anti-TTG ≥10 veces el límite; en adultos, la ACG 2023 sigue recomendando biopsia en general.',
        'Loperamida: la ACG 2016 la acepta como complemento del antibiótico en la diarrea del viajero; la IDSA 2017 pide evitarla si se sospecha STEC. En el examen, con sangre y fiebre, evítala.'
      ],
      refs: [
        'Riddle MS, et al. ACG Clinical Guideline: Acute Diarrheal Infections in Adults. Am J Gastroenterol 2016.',
        'Johnson S, et al. IDSA/SHEA 2021 Focused Update on C. difficile. Clin Infect Dis 2021.',
        'Rubio-Tapia A, et al. ACG Guidelines Update: Diagnosis and Management of Celiac Disease. Am J Gastroenterol 2023.',
        'Arasaradnam RP, et al. BSG guidelines for chronic diarrhoea in adults. Gut 2018.',
        'Shane AL, et al. 2017 IDSA Clinical Practice Guidelines for the Diagnosis and Management of Infectious Diarrhea. Clin Infect Dis 2017.',
        'Gardner TB, et al. ACG Clinical Guideline: Chronic Pancreatitis. Am J Gastroenterol 2020.'
      ]
    }
  },

  compares: {
    'diarrea-osm-sec': {
      topic: 'diarrea', a: 'Osmótica', b: 'Secretora',
      rows: [
        ['Mecanismo', 'Un soluto no absorbido jala agua', 'El enterocito secreta Cl⁻ y agua'],
        ['Con ayuno', 'Cede', 'Persiste'],
        ['De noche', 'No despierta al paciente', 'Despierta al paciente'],
        ['Brecha osmótica', '>125 mOsm/kg', '<50 mOsm/kg'],
        ['Causas', 'Lactosa, Mg, PEG, sorbitol', 'Toxinas, VIPoma, ácidos biliares, senósidos']
      ]
    }
  },

  anims: {
    diarrea: {
      title: 'Cuatro formas de tener diarrea',
      steps: [
        { cap: '<b>Diarrea osmótica.</b> Un soluto que no se absorbe (lactosa, magnesio, PEG, sorbitol) se queda en la luz y jala agua desde la sangre. Cede con el ayuno y la brecha osmótica fecal es mayor de 125.',
          labels: [[44, 14, 'Soluto no absorbido'], [80, 70, 'Enterocitos'], [124, 90, 'Agua']] },
        { cap: '<b>Diarrea secretora.</b> Una toxina (cólera), una hormona (VIP) o los ácidos biliares abren los canales de cloro del enterocito: sale cloro con agua aunque el paciente no coma. Persiste en ayuno y de noche; brecha menor de 50.',
          labels: [[44, 48, 'Toxina'], [100, 28, 'Cl⁻ + agua'], [147, 24, 'Noche']] },
        { cap: '<b>Enfermedad celiaca.</b> El gluten activa linfocitos T en personas HLA-DQ2/DQ8. Las vellosidades se aplanan, las criptas se alargan y aumentan los linfocitos intraepiteliales; aparecen anticuerpos contra la transglutaminasa tisular.',
          labels: [[40, 10, 'Vellosidad sana'], [120, 40, 'Gluten'], [120, 77, 'Atrofia + linfocitos'], [104, 96, 'Criptas'], [140, 116, 'Anti-tTG']] },
        { cap: '<b>Malabsorción de grasa.</b> Sin lipasa pancreática (o sin superficie de absorción) la grasa llega intacta al colon: heces voluminosas, fétidas y que flotan. Se pierden las vitaminas A, D, E y K.',
          labels: [[28, 16, 'Páncreas'], [52, 33, 'Sin lipasa'], [70, 60, 'Grasa'], [140, 114, 'Esteatorrea']] },
        { cap: '<b>C. difficile.</b> Los antibióticos barren la flora normal; la bacteria prolifera y libera toxinas A y B que inflaman el colon y forman seudomembranas. Tratamiento: fidaxomicina o vancomicina oral.',
          labels: [[16, 17, 'Antibiótico'], [106, 14, 'C. difficile'], [110, 38, 'Toxinas A y B'], [112, 66, 'Seudomembranas']] }
      ]
    }
  },

  cards: [
    ['Tratamiento base de diarrea aguda', 'Hidratación oral'],
    ['Antibiótico empírico en disentería febril', 'Azitromicina'],
    ['E. coli O157:H7: qué evitar', 'Antibióticos y antimotilidad (riesgo de SUH)'],
    ['C. difficile: tratamiento inicial', 'Fidaxomicina o vancomicina oral'],
    ['Diarrea que cede con ayuno', 'Osmótica (brecha >125)'],
    ['Diarrea nocturna que persiste con ayuno', 'Secretora (brecha <50)'],
    ['Colitis microscópica', 'Mujer mayor, colonoscopia normal, biopsia; budesonida'],
    ['B12 baja + folato alto', 'Sobrecrecimiento bacteriano'],
    ['Celiaca: tamizaje', 'Anti-transglutaminasa IgA + IgA total, con gluten'],
    ['Celiaca: histología', 'Atrofia de vellosidades, hiperplasia de criptas, linfocitos intraepiteliales'],
    ['Lesión de piel de la celiaca', 'Dermatitis herpetiforme'],
    ['Whipple: hallazgo en biopsia', 'Macrófagos PAS positivos'],
    ['Elastasa fecal baja', 'Insuficiencia pancreática exocrina'],
    ['Resección ileal <100 cm con diarrea acuosa', 'Diarrea por ácidos biliares → colestiramina'],
    ['Resección ileal >100 cm', 'Esteatorrea por pérdida del pool de ácidos biliares → dieta baja en grasa + triglicéridos de cadena media'],
    ['C. difficile fulminante (choque, íleo, megacolon)', 'Vancomicina 500 mg c/6 h VO o por sonda (± rectal) + metronidazol IV; valorar colectomía'],
    ['VIPoma', 'Diarrea secretora masiva + hipokalemia + aclorhidria (WDHA)'],
    ['Celiaca que no mejora con la dieta: causa más común', 'Ingesta inadvertida de gluten (antes de pensar en celiaca refractaria)']
  ],

  questions: [
    q({ id: 'diarrea-01', dif: 1,
      stem: 'Hombre de 28 años con diarrea acuosa de 2 días, sin fiebre ni sangre, tolera la vía oral. ¿Manejo?',
      opts: ['Coprocultivo y ciprofloxacino por 3 días', 'Hidratación oral y vigilancia en casa', 'Hidratación IV y hospitalización', 'Metronidazol empírico por 7 días', 'Panel molecular de heces y azitromicina'],
      ans: 1,
      exp: 'Diarrea aguda acuosa sin datos de alarma: casi siempre viral y autolimitada. No requiere estudios ni antibióticos.',
      why: ['Sin fiebre, sangre ni datos de gravedad no se piden cultivos ni antibióticos: casi siempre es viral y autolimitada.', '', 'Se reserva para deshidratación grave o intolerancia a la vía oral; este paciente tolera líquidos.', 'El metronidazol se usa en giardiasis, amebiasis o C. difficile, no en diarrea acuosa aguda sin alarma.', 'El panel y el antibiótico se reservan para diarrea con fiebre, disentería, gravedad o más de 7 días de evolución.'],
      ref: 'ACG 2016 diarrea aguda' }),

    q({ id: 'diarrea-02', dif: 2,
      stem: 'Mujer de 70 años que terminó amoxicilina-clavulanato hace 5 días presenta 6 evacuaciones líquidas al día, leucocitos 14,000 y creatinina normal. PCR para C. difficile positiva. ¿Tratamiento?',
      opts: ['Metronidazol o nitazoxanida VO por 10 días', 'Fidaxomicina o vancomicina VO por 10 días', 'Vancomicina o tigeciclina IV por 10 días', 'Loperamida y probióticos por 10 días', 'Trasplante de microbiota fecal en dosis única'],
      ans: 1,
      exp: 'Primer episodio no fulminante: fidaxomicina (preferida) o vancomicina oral por 10 días. La vancomicina IV no llega a la luz del colon. El trasplante de microbiota es para recurrencias.',
      why: ['Ninguno es de primera línea; según IDSA/SHEA 2021 el metronidazol solo es alternativa si no hay fidaxomicina ni vancomicina.', '', 'La vancomicina IV no se excreta a la luz del colon y la tigeciclina no es tratamiento del primer episodio.', 'Los antimotílicos no tratan la infección y pueden favorecer megacolon; los probióticos no sirven como tratamiento.', 'El trasplante de microbiota se reserva para recurrencias múltiples, no para el primer episodio.'],
      ref: 'IDSA/SHEA 2021' }),

    q({ id: 'diarrea-03', dif: 2,
      stem: 'Niño con diarrea sanguinolenta tras comer hamburguesa en una feria. Coprocultivo: E. coli O157:H7. ¿Qué evitas?',
      opts: ['Hidratación oral o intravenosa', 'Tratamiento antibiótico empírico', 'Medir creatinina y plaquetas seriadas', 'Biometría hemática con frotis', 'Lavado de manos y aislamiento de contacto'],
      ans: 1,
      exp: 'Los antibióticos aumentan la liberación de toxina Shiga y el riesgo de síndrome urémico hemolítico. Se da soporte y se vigila hemólisis, plaquetas y función renal.',
      why: ['La hidratación es el pilar del manejo de soporte en la infección por E. coli productora de toxina Shiga.', '', 'Se vigilan para detectar a tiempo el síndrome urémico hemolítico, que suele aparecer cerca de una semana después de la diarrea.', 'El frotis busca esquistocitos y la biometría vigila la anemia y la trombocitopenia del síndrome urémico hemolítico.', 'La infección se transmite con facilidad de persona a persona, así que las medidas de contacto sí están indicadas.'],
      ref: 'ACG 2016 diarrea aguda' }),

    q({ id: 'diarrea-04', dif: 2,
      stem: 'Mujer de 35 años con anemia ferropénica que no responde a hierro oral, distensión y diarrea intermitente. ¿Mejor prueba inicial?',
      opts: ['Colonoscopia con biopsias de íleon', 'Anti-tTG IgA más IgA sérica total', 'Prueba de aliento con lactosa y coprocultivo', 'Elastasa fecal y grasa en heces', 'Antigliadina IgG más HLA-DQ2/DQ8'],
      ans: 1,
      exp: 'Sospecha de celiaca: la prueba inicial es la anti-transglutaminasa tisular (anti-tTG) IgA junto con IgA total, para no pasar por alto un déficit de IgA. El HLA sirve para descartar (alto valor predictivo negativo), no para diagnosticar.',
      why: ['La colonoscopia no evalúa el duodeno; con ferropenia refractaria y distensión la sospecha principal es celiaca.', '', 'La intolerancia a la lactosa y las infecciones no explican una ferropenia que no responde al hierro oral.', 'La elastasa y la grasa fecal evalúan insuficiencia pancreática, que no causa ferropenia refractaria.', 'Los antigliadina nativos ya no se recomiendan y el HLA-DQ2/DQ8 solo sirve para descartar celiaca, no para diagnosticarla.'],
      ref: 'ACG 2023 celiaca' }),

    q({ id: 'diarrea-05', dif: 2,
      stem: 'Paciente con anti-TTG positiva hace un año. Antes de la endoscopia dejó el gluten por su cuenta; lleva 12 meses sin él y hoy su anti-TTG ya es negativa. ¿Qué le indicas?',
      opts: ['Continuar sin gluten sin tomar biopsia', 'Reintroducir gluten antes de biopsiar', 'Tomar biopsia duodenal sin reintroducir gluten', 'Pedir HLA-DQ2/DQ8 y confirmar con él', 'Repetir anti-tTG en 6 meses sin gluten'],
      ans: 1,
      exp: 'Tras meses sin gluten y con serología ya negativa, la mucosa se recupera y la biopsia puede salir normal. Se hace prueba de provocación: se reintroduce gluten (~3 g/día por 2–6 semanas o más) y después se toma la biopsia duodenal.',
      why: ['Sin biopsia el diagnóstico queda sin confirmar y tendría que seguir una dieta estricta de por vida sin certeza.', '', 'Tras 12 meses sin gluten la mucosa ya sanó y la biopsia puede salir falsamente normal.', 'El HLA-DQ2/DQ8 solo sirve para descartar celiaca si es negativo; positivo no confirma el diagnóstico.', 'Seguir la serología sin gluten solo vigila la adherencia; no confirma un diagnóstico que nunca se estableció.'],
      ref: 'ACG 2023 celiaca' }),

    q({ id: 'diarrea-06', dif: 2,
      stem: 'Hombre con diarrea crónica que mejora completamente cuando ayuna. Na fecal 30, K fecal 25 mEq/L. ¿Tipo de diarrea?',
      opts: ['Secretora', 'Osmótica', 'Inflamatoria', 'Por dismotilidad', 'Por laxante estimulante'],
      ans: 1,
      exp: 'Brecha osmótica = 290 − 2 × (30 + 25) = 180 mOsm/kg (>125): diarrea osmótica. Además, cede con el ayuno. Causas: intolerancia a lactosa, laxantes osmóticos, malabsorción de carbohidratos.',
      why: ['En la diarrea secretora la brecha osmótica fecal es menor de 50 y la diarrea persiste durante el ayuno.', '', 'La diarrea inflamatoria cursa con sangre, fiebre o calprotectina elevada y no cede con el ayuno.', 'La dismotilidad acelera el tránsito, pero no explica una brecha osmótica fecal de 180 mOsm/kg.', 'Los laxantes estimulantes causan diarrea secretora con brecha baja; aquí la brecha es de 180 y cede con el ayuno.'],
      ref: 'BSG 2018' }),

    q({ id: 'diarrea-07', dif: 2,
      stem: 'Mujer de 68 años con diarrea acuosa de 3 meses; toma ibuprofeno y omeprazol. Colonoscopia macroscópicamente normal. ¿Qué te falta?',
      opts: ['TC de abdomen con contraste', 'Biopsias aleatorias del colon', 'Cápsula endoscópica de intestino', 'Repetir la colonoscopia en un año', 'Biopsias dirigidas a lesiones visibles'],
      ans: 1,
      exp: 'La colitis microscópica (linfocítica o colágena) se ve normal en la colonoscopia: ante diarrea acuosa crónica con colon de aspecto normal se toman biopsias aleatorias para descartarla. AINE e IBP la favorecen. Tratamiento: budesonida y suspender fármacos asociados.',
      why: ['La TC no detecta la colitis microscópica, cuyo hallazgo es solo histológico con mucosa de aspecto normal.', '', 'La cápsula estudia el intestino delgado y no toma biopsias; la sospecha aquí está en la mucosa del colon.', 'Diferir un año retrasa un diagnóstico que se hace hoy con biopsias en la misma colonoscopia.', 'La colitis microscópica no deja lesiones visibles, así que biopsiar solo lo anormal la pasaría por alto.'],
      ref: 'AGA 2016 colitis microscópica' }),

    q({ id: 'diarrea-08', dif: 3,
      stem: 'Paciente con DM de larga evolución, diarrea, distensión y anemia macrocítica. B12 baja y folato alto. ¿Diagnóstico más probable?',
      opts: ['Anemia perniciosa con gastritis atrófica', 'Sobrecrecimiento bacteriano intestinal', 'Enfermedad celiaca con atrofia de vellosidades', 'Insuficiencia pancreática exocrina', 'Déficit de lactasa adquirido'],
      ans: 1,
      exp: 'La dismotilidad diabética favorece el sobrecrecimiento bacteriano del intestino delgado: las bacterias consumen B12 y producen folato (B12 baja con folato alto). Diagnóstico con prueba de aliento; tratamiento con rifaximina.',
      why: ['La anemia perniciosa baja la B12, pero no causa diarrea ni distensión; la DM con dismotilidad apunta a sobrecrecimiento.', '', 'La celiaca daña el duodeno y yeyuno proximal, donde se absorbe el folato, así que este tiende a bajar.', 'La insuficiencia pancreática da esteatorrea y puede bajar la B12, pero no eleva el folato.', 'El déficit de lactasa causa distensión y diarrea osmótica, pero no altera la B12 ni el folato.'],
      ref: 'ACG 2020 SIBO' }),

    q({ id: 'diarrea-09', dif: 1,
      stem: 'Paciente con celiaca confirmada. ¿Tratamiento?',
      opts: ['Budesonida oral por 8 semanas', 'Dieta estricta sin gluten de por vida', 'Dieta sin lactosa por 3 meses', 'Enzimas pancreáticas con cada comida', 'Dieta sin gluten hasta negativizar anti-tTG'],
      ans: 1,
      exp: 'La única terapia eficaz es la dieta estricta sin gluten (trigo, cebada y centeno) de por vida, aunque la serología se normalice. La avena pura suele tolerarse. Se vigila con serología y, si no mejora, se buscan transgresiones o celiaca refractaria.',
      why: ['Los esteroides como la budesonida se reservan para la celiaca refractaria, no para el tratamiento inicial.', '', 'Retirar la lactosa unas semanas alivia la intolerancia secundaria, pero no trata la enfermedad celiaca.', 'Las enzimas pancreáticas tratan la insuficiencia pancreática exocrina, no la lesión inmune de la mucosa.', 'La anti-tTG negativa solo indica buena adherencia; si se reintroduce el gluten, la lesión y los síntomas regresan.'],
      ref: 'ACG 2023 celiaca' }),

    q({ id: 'diarrea-10', dif: 2,
      stem: 'Viajero con 5 evacuaciones al día, fiebre de 38.8 °C y moco con sangre. ¿Antibiótico empírico?',
      opts: ['Rifaximina 200 mg c/8 h, 3 días', 'Azitromicina 1 g VO en dosis única', 'Amoxicilina 500 mg c/8 h por 7 días', 'Metronidazol 500 mg c/8 h por 7 días', 'TMP-SMX 160/800 mg c/12 h por 3 días'],
      ans: 1,
      exp: 'Diarrea del viajero con disentería y fiebre: azitromicina (1 g en dosis única o 500 mg al día por 3 días), por la alta resistencia de Campylobacter a quinolonas. Las quinolonas son alternativa en ciertas regiones; la rifaximina solo sirve en la forma acuosa no invasiva.',
      why: ['La rifaximina sirve en diarrea del viajero acuosa no invasiva, pero no se recomienda con fiebre ni disentería.', '', 'La amoxicilina no cubre de forma fiable Campylobacter, Shigella ni E. coli enterotoxigénica.', 'El metronidazol trata giardiasis, amebiasis o C. difficile, no la disentería bacteriana del viajero.', 'La resistencia de los enteropatógenos al TMP-SMX es muy alta, por lo que ya no se usa de forma empírica.'],
      ref: 'ACG 2016 · ISTM 2017' }),

    q({ id: 'diarrea-11', dif: 3,
      stem: 'Hombre de 74 años hospitalizado por neumonía, tratado con ceftriaxona. Tras 3 días de diarrea, hoy tiene PA 82/50, distensión, ruidos ausentes, leucocitos 32,000 y colon transverso de 8 cm en la radiografía. PCR para C. difficile positiva. Además de pedir valoración quirúrgica, ¿qué indicas?',
      opts: ['Metronidazol IV más vancomicina IV por 14 días', 'Fidaxomicina VO más metronidazol IV', 'Vancomicina VO y rectal más metronidazol IV', 'Vancomicina 125 mg VO más metronidazol VO', 'Vancomicina VO y rectal más loperamida'],
      ans: 2,
      exp: 'Infección fulminante por C. difficile (hipotensión, íleo o megacolon): vancomicina 500 mg c/6 h por vía oral o sonda; con íleo se agrega vancomicina en enema de retención, más metronidazol 500 mg IV c/8 h. Interconsulta temprana a cirugía (colectomía si empeora).',
      why: ['La vancomicina IV no se excreta a la luz del colon; en el fulminante la vancomicina debe ir por vía enteral.', 'La fidaxomicina casi no se ha estudiado en la infección fulminante; la guía indica vancomicina enteral con metronidazol IV.', '', 'Los 125 mg son la dosis del episodio no grave; en el fulminante se usan 500 mg c/6 h y metronidazol IV.', 'Los antimotílicos están contraindicados en C. difficile porque favorecen el megacolon tóxico y la perforación.'],
      ref: 'IDSA/SHEA 2017 y 2021' }),

    q({ id: 'diarrea-12', dif: 3,
      stem: 'Mujer de 34 años con enfermedad de Crohn a la que le resecaron 40 cm de íleon terminal hace 6 meses. Desde entonces tiene 5–6 evacuaciones acuosas al día, sin sangre. Calprotectina normal y colonoscopia sin actividad. ¿Tratamiento más adecuado?',
      opts: ['Colestiramina 4 g de una a tres veces al día', 'Dieta baja en grasa con triglicéridos de cadena media', 'Pancrelipasa 40,000 U de lipasa con cada comida', 'Adalimumab 40 mg SC cada 2 semanas', 'Metronidazol 500 mg c/8 h por 14 días'],
      ans: 0,
      exp: 'Resección ileal corta (<100 cm): los ácidos biliares no se reabsorben, llegan al colon y estimulan la secreción de agua (diarrea por ácidos biliares). Responde a secuestrantes como la colestiramina. Si la resección es >100 cm, se agota el pool de ácidos biliares y predomina la esteatorrea: ahí la colestiramina empeora y se usa dieta baja en grasa con TCM.',
      why: ['', 'Es para resecciones ileales extensas (>100 cm) con esteatorrea; aquí se resecaron 40 cm y la diarrea es acuosa.', 'Las enzimas tratan la insuficiencia pancreática exocrina; aquí la diarrea acuosa se explica por la resección ileal de 40 cm.', 'Con calprotectina normal y colonoscopia sin actividad no hay indicación de escalar a un biológico.', 'No hay datos de sobrecrecimiento bacteriano ni de infección que justifiquen un antibiótico.'],
      ref: 'BSG 2018 diarrea crónica' }),

    q({ id: 'diarrea-13', dif: 2,
      stem: 'Mujer de 26 años con DM1, distensión y anemia ferropénica. Anti-transglutaminasa tisular IgA negativa, pero la IgA sérica total es indetectable. Sigue comiendo gluten. ¿Qué sigue?',
      opts: ['Descartar celiaca por anti-tTG IgA negativa', 'Pedir anti-tTG IgG o anti-DGP IgG', 'Pedir anticuerpos antiendomisio IgA', 'Iniciar dieta sin gluten de prueba', 'Pedir HLA-DQ2/DQ8'],
      ans: 1,
      exp: 'El déficit selectivo de IgA es más frecuente en celiacos y vuelve falsamente negativas las pruebas IgA. Por eso siempre se pide IgA total: si es baja, se usan pruebas IgG (anti-tTG IgG o anti-DGP IgG) y, si salen positivas o la sospecha es alta, biopsia duodenal.',
      why: ['Con déficit de IgA las pruebas IgA salen falsamente negativas, así que una anti-tTG IgA negativa no descarta celiaca.', '', 'Los antiendomisio también son IgA, así que saldrán negativos por el déficit de IgA.', 'Sin diagnóstico confirmado, la dieta sin gluten altera la serología y la biopsia posteriores.', 'El HLA-DQ2/DQ8 solo descarta celiaca si es negativo; un resultado positivo no confirma el diagnóstico.'],
      ref: 'ACG 2023 celiaca' }),

    q({ id: 'diarrea-14', dif: 2,
      stem: 'Hombre de 30 años con pápulas y vesículas muy pruriginosas y agrupadas en codos, rodillas y glúteos. La inmunofluorescencia directa muestra depósitos granulares de IgA en las papilas dérmicas. Anti-tTG IgA positiva. ¿Tratamiento?',
      opts: ['Aciclovir y esteroide tópico', 'Dieta sin gluten y dapsona', 'Prednisona y azatioprina', 'Antihistamínicos y emolientes', 'Dapsona sola, sin cambiar la dieta'],
      ans: 1,
      exp: 'Dermatitis herpetiforme: es la manifestación cutánea de la enfermedad celiaca. La dieta sin gluten de por vida es el tratamiento de fondo; la dapsona controla rápido el prurito (mide G6PD antes por el riesgo de hemólisis) y se retira cuando la dieta hace efecto.',
      why: ['Pese al nombre no es una infección por herpes; las vesículas se deben a depósitos de IgA ligados al gluten.', '', 'La dermatitis herpetiforme responde poco a los esteroides sistémicos; prednisona con inmunosupresor es esquema del pénfigo.', 'Alivian poco el prurito y no tratan la causa, que es la sensibilidad al gluten.', 'La dapsona controla el prurito, pero sin dieta sin gluten persisten la enteropatía y el riesgo de linfoma.'],
      ref: 'ACG 2023 celiaca' }),

    q({ id: 'diarrea-15', dif: 2,
      stem: 'Hombre de 52 años con alcoholismo y pancreatitis crónica. Tiene evacuaciones voluminosas, grasosas y fétidas que flotan, pérdida de 7 kg y DM de reciente inicio. Elastasa fecal 60 µg/g. ¿Tratamiento de la diarrea?',
      opts: ['Enzimas pancreáticas con cada comida', 'Dieta sin gluten de por vida', 'Rifaximina 550 mg c/8 h por 14 días', 'Loperamida 2 mg después de cada evacuación', 'Colestiramina 4 g antes de cada comida'],
      ans: 0,
      exp: 'Esteatorrea por insuficiencia pancreática exocrina (elastasa fecal <200 µg/g; <100 indica insuficiencia grave). Se trata con enzimas pancreáticas (pancrelipasa) con cada comida y colación, sin restringir la grasa; si responde poco, se agrega IBP. Hay que suplementar vitaminas liposolubles y dejar el alcohol.',
      why: ['', 'No hay datos de celiaca; la elastasa fecal de 60 µg/g confirma insuficiencia pancreática exocrina.', 'La rifaximina trata el sobrecrecimiento bacteriano, que no explica la elastasa fecal baja.', 'La loperamida solo reduce la frecuencia de las evacuaciones y no corrige la malabsorción de grasas.', 'La colestiramina trata la diarrea por ácidos biliares y empeora la esteatorrea y la absorción de vitaminas liposolubles.'],
      ref: 'ACG 2020 pancreatitis crónica' }),
    { topic: 'diarrea', subj: 'gastro', id: 'diarrea-16', dif: 2, stem: 'Mujer de 46 años con diarrea acuosa de 4 meses, de 6 a 8 evacuaciones al día, que la despiertan de noche y persisten tras 48 horas de ayuno en el hospital. Sin sangre ni fiebre; calprotectina fecal normal. PA 108/70 mmHg, FC 92 lpm. K sérico 3.0 mEq/L. Electrolitos en heces: Na 95 mEq/L y K 40 mEq/L. ¿Cómo interpretas el estudio de heces?', opts: ['Diarrea osmótica, con brecha osmótica fecal de 155 mOsm/kg', 'Diarrea secretora, con brecha osmótica fecal de 20 mOsm/kg', 'Zona gris, con brecha osmótica fecal de 85 mOsm/kg', 'Diarrea osmótica, con brecha osmótica fecal de 270 mOsm/kg', 'Diarrea inflamatoria, con brecha osmótica fecal de 20 mOsm/kg'], ans: 1,
      exp: 'Brecha osmótica fecal = 290 − 2 × (95 + 40) = 20 mOsm/kg. Menos de 50 significa que casi toda la osmolalidad de las heces es sal secretada por el enterocito: diarrea secretora, que encaja con que persista en ayuno y de noche. Ahora busca ácidos biliares, laxantes estimulantes, colitis microscópica o un tumor neuroendocrino.', why: ['Restar Na + K sin multiplicar por dos da 155; la fórmula es 290 − 2 × (Na + K) y aquí da 20.', '', 'La zona gris va de 50 a 125 mOsm/kg; con Na de 95 y K de 40 la brecha calculada es de 20.', 'Un valor de 270 es la suma de cationes multiplicada por dos, no la brecha; además, la diarrea osmótica cede con el ayuno.', 'La brecha baja no define inflamación; sin sangre, sin fiebre y con calprotectina normal no es una diarrea inflamatoria.'], ref: 'BSG 2018 diarrea crónica' },
    { topic: 'diarrea', subj: 'gastro', id: 'diarrea-17', dif: 3, stem: 'Hombre de 41 años con enfermedad de Crohn al que hace 8 meses le resecaron 150 cm de íleon terminal por estenosis. Desde la cirugía tiene 4 a 5 evacuaciones voluminosas, grasosas y fétidas al día que flotan, y bajó 6 kg. Sin sangre ni dolor; calprotectina fecal 40 µg/g e ileocolonoscopia sin actividad. Grasa fecal elevada. Recibe vitamina B12 IM cada mes. ¿Cuál es el tratamiento más adecuado de su diarrea?', opts: ['Colestiramina 4 g de una a tres veces al día', 'Rifaximina 550 mg cada 8 horas por 14 días', 'Budesonida 9 mg al día por 8 semanas', 'Dieta baja en grasa con triglicéridos de cadena media', 'Enzimas pancreáticas con lipasa en cada comida y colación'], ans: 3,
      exp: 'Al perder más de 100 cm de íleon se agota el pool de ácidos biliares: no se forman micelas y aparece esteatorrea. Se trata con dieta baja en grasa y triglicéridos de cadena media, que se absorben sin micelas. La colestiramina solo sirve en resecciones menores de 100 cm; aquí empeoraría la esteatorrea.', why: ['Sirve en resecciones menores de 100 cm; con 150 cm secuestra los pocos ácidos biliares que quedan y empeora la esteatorrea.', 'La rifaximina trata el sobrecrecimiento bacteriano, que se confirma con prueba de aliento; aquí la esteatorrea se explica por la resección.', 'La budesonida trata el Crohn activo; con calprotectina normal e ileocolonoscopia sin actividad no hay inflamación que tratar.', '', 'Las enzimas corrigen la insuficiencia pancreática; aquí el páncreas está sano y lo que falta son ácidos biliares para formar micelas.'], ref: 'Harrison 21e · BSG 2018' },
    { topic: 'diarrea', subj: 'gastro', id: 'diarrea-18', dif: 3, stem: 'Hombre de 54 años, agricultor, con artralgias migratorias de rodillas y muñecas desde hace 5 años. Hace 6 meses inició diarrea grasosa, distensión y pérdida de 11 kg; su esposa nota que olvida las cosas. Temperatura 37.9 °C, adenopatías axilares pequeñas e hiperpigmentación cutánea. Albúmina 2.6 g/dL. Anti-tTG IgA negativa con IgA total normal. La biopsia duodenal muestra macrófagos PAS positivos en la lámina propia. ¿Cuál es el tratamiento indicado?', opts: ['Ceftriaxona IV 2 semanas y luego TMP-SMX VO por 1 año', 'Dieta sin gluten estricta de por vida y suplementos de hierro', 'Rifaximina 550 mg VO cada 8 horas por 14 días', 'Metronidazol 500 mg VO cada 8 horas por 10 días', 'Prednisona VO y metotrexato semanal por 1 año'], ans: 0,
      exp: 'Artralgias que preceden por años a diarrea con pérdida de peso, fiebre, adenopatías y deterioro cognitivo, con macrófagos PAS positivos en el duodeno, son enfermedad de Whipple (Tropheryma whipplei). Se trata con ceftriaxona IV 2 semanas, que alcanza el sistema nervioso central, y luego TMP-SMX por un año para evitar recaídas neurológicas; sin tratamiento es mortal.', why: ['', 'La dieta sin gluten trata la celiaca, que aquí se descarta con anti-tTG negativa, IgA total normal y macrófagos PAS positivos.', 'La rifaximina trata el sobrecrecimiento bacteriano; no erradica Tropheryma whipplei ni alcanza el sistema nervioso central.', 'El metronidazol trata giardiasis o amebiasis; no es tratamiento de Tropheryma whipplei y un curso corto no previene recaídas.', 'Inmunosuprimir a un paciente con Whipple, a veces confundido con artritis inflamatoria, acelera la enfermedad en lugar de controlarla.'], ref: 'Harrison 21e' },
    { topic: 'diarrea', subj: 'gastro', id: 'diarrea-19', dif: 3, stem: 'Mujer de 29 años con enfermedad celiaca confirmada por biopsia hace 14 meses; su anti-tTG IgA inicial era de 180 U/mL con IgA total normal. Dice seguir la dieta sin gluten, pero continúa con distensión y 3 evacuaciones blandas al día; come a diario en la cafetería de su trabajo. Peso estable, sin fiebre ni sangrado. Hb 12.1 g/dL. Anti-tTG IgA actual 64 U/mL (normal <10). ¿Cuál es el siguiente paso?', opts: ['Iniciar budesonida por celiaca refractaria', 'TAC de abdomen para buscar linfoma intestinal', 'Revisar con nutrióloga si hay gluten oculto', 'Repetir endoscopia con biopsias duodenales ya', 'Prueba de aliento para sobrecrecimiento bacteriano'], ans: 2,
      exp: 'La causa más frecuente de celiaca que no responde es seguir comiendo gluten, casi siempre sin saberlo; la anti-tTG que sigue alta lo delata. El primer paso es revisar la dieta con una nutrióloga experta. Solo con apego estricto comprobado y síntomas persistentes se repite la biopsia y se buscan celiaca refractaria, linfoma T o sobrecrecimiento.', why: ['La celiaca refractaria exige atrofia persistente pese a 12 meses de dieta estricta comprobada; aquí la anti-tTG alta sugiere gluten oculto.', 'El linfoma T se sospecha con pérdida de peso, dolor, fiebre o sangrado; ella tiene peso estable y la serología apunta a transgresión.', '', 'La biopsia se repite cuando hay apego estricto confirmado y síntomas persistentes; antes hay que descartar la ingesta oculta de gluten.', 'El sobrecrecimiento se busca después de descartar gluten oculto; la anti-tTG persistentemente alta indica exposición continua al gluten.'], ref: 'ACG 2023 celiaca' },
    { topic: 'diarrea', subj: 'gastro', id: 'diarrea-20', dif: 2, stem: 'Hombre de 34 años que regresa de una zona con brote de cólera; desde hace 12 horas tiene evacuaciones líquidas muy abundantes “en agua de arroz”, sin sangre ni fiebre. PA 104/68 mmHg, FC 108 lpm, mucosas secas; tolera la vía oral y está alerta. Se le indica solución de rehidratación oral con glucosa y sodio. ¿Qué mecanismo explica que esta solución funcione aunque la diarrea continúe?', opts: ['El cotransportador de sodio y glucosa SGLT1 sigue funcionando', 'La glucosa inactiva la toxina colérica en la luz intestinal', 'El sodio cierra los canales de cloro CFTR del enterocito', 'La solución hipertónica retiene agua en la luz del colon', 'La glucosa bloquea la adenilato ciclasa y reduce el AMPc del enterocito'], ans: 0,
      exp: 'La toxina colérica sube el AMPc y abre los canales CFTR: el enterocito secreta cloro y agua. Pero el cotransportador SGLT1 sigue intacto, así que al absorber sodio junto con glucosa arrastra agua de regreso a la sangre. Por eso la rehidratación oral salva vidas en el cólera aunque no detenga la secreción.', why: ['', 'La glucosa no neutraliza la toxina; esta ya se unió al enterocito y su efecto dura hasta que la célula se recambia.', 'El sodio no cierra los canales CFTR; la toxina los mantiene abiertos y la secreción continúa mientras se rehidrata.', 'Una solución hipertónica jalaría agua hacia la luz y empeoraría la diarrea; la solución actual es de osmolaridad reducida.', 'La glucosa no actúa sobre la adenilato ciclasa; la toxina la mantiene activada y el AMPc del enterocito sigue alto.'], ref: 'Harrison 21e' },
    { topic: 'diarrea', subj: 'gastro', id: 'diarrea-21', dif: 2, stem: 'Hombre de 27 años que regresó hace 3 semanas de acampar en la sierra, donde bebió agua de un arroyo sin hervir. Desde hace 2 semanas tiene evacuaciones blandas, grasosas y fétidas, distensión, eructos con olor a azufre, náusea y pérdida de 3 kg. Sin sangre ni fiebre; no ha tomado antibióticos ni ha estado hospitalizado. Temperatura 36.8 °C; abdomen distendido y timpánico, no doloroso. ¿Cuál es el diagnóstico más probable?', opts: ['Disentería amebiana', 'Enfermedad celiaca', 'Gastroenteritis por norovirus', 'Giardiasis intestinal', 'Infección por C. difficile'], ans: 3,
      exp: 'Agua de arroyo sin tratar seguida de diarrea grasosa, distensión, eructos sulfurosos y pérdida de peso, sin sangre ni fiebre, es giardiasis: el parásito tapiza el duodeno y el yeyuno y causa malabsorción. Se confirma con antígeno o PCR en heces y se trata con metronidazol, tinidazol o nitazoxanida.', why: ['La amebiasis invade el colon y da disentería con sangre, moco y dolor; aquí las heces son grasosas y sin sangre.', 'La celiaca puede dar esteatorrea, pero de inicio insidioso; el comienzo tras beber agua de arroyo sin hervir apunta a un parásito.', 'El norovirus da vómito y diarrea acuosa que se resuelven en 1 a 3 días, no esteatorrea de dos semanas.', '', 'C. difficile se sospecha con antibióticos u hospitalización recientes, y él no tuvo ninguno de los dos antecedentes.'], ref: 'Harrison 21e · IDSA 2017' },
    { topic: 'diarrea', subj: 'gastro', id: 'diarrea-22', dif: 3, stem: 'Mujer de 76 años con su tercer episodio de diarrea por C. difficile en 5 meses: el primero se trató con vancomicina VO por 10 días y la primera recurrencia con fidaxomicina. Hoy tiene 5 evacuaciones líquidas al día; PCR y toxina positivas, leucocitos 11,000/µL, Cr 0.9 mg/dL, PA 128/74 mmHg, sin íleo. Ya inició vancomicina VO para este episodio. ¿Qué indicas para prevenir otra recurrencia?', opts: ['Metronidazol VO 500 mg cada 8 horas por 14 días', 'Probióticos con Saccharomyces boulardii por 3 meses', 'Colectomía subtotal programada con ileostomía', 'Vancomicina IV 1 g cada 12 horas por 14 días', 'Trasplante de microbiota fecal tras el antibiótico'], ans: 4,
      exp: 'Con dos o más recurrencias (este es su tercer episodio), las guías IDSA/SHEA (2017, sin cambio en la actualización de 2021) y la ACG 2021 recomiendan trasplante de microbiota fecal después de tratar el episodio con antibiótico. Restaura la flora que compite con C. difficile; los antibióticos solos dejan la flora barrida y la recurrencia se repite.', why: ['El metronidazol ya no se recomienda en recurrencias por su menor eficacia y neurotoxicidad acumulada, y no repone la flora.', 'Los probióticos no han demostrado prevenir recurrencias de C. difficile y las guías no los recomiendan para ese fin.', 'La colectomía se reserva para colitis fulminante con perforación, megacolon tóxico o choque refractario; ella no tiene datos de gravedad.', 'La vancomicina IV no se excreta a la luz del colon, por lo que no trata ni previene la infección por C. difficile.', ''], ref: 'IDSA/SHEA 2017-2021 · ACG 2021' }
  ]
};
