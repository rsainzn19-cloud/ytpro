// Tema 4 · Síndrome metabólico y dislipidemia (Endocrinología, semanas 3–4)
const T = { topic: 'smdl', subj: 'endo' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    smdl: {
      hook: 'Se pregunta con números: cuántos criterios hacen síndrome metabólico, en qué categoría de riesgo está el paciente, cuál es su meta de LDL y qué agregas si no llega.',
      anim: 'smdl',
      compare: ['ldl-tg'],
      nn: [['hyperlipidemia', 'Hyperlipidemia'], ['drugs-for-hyperlipidemia', 'Drugs for Hyperlipidemia']],
      yt: 'hyperlipidemia statins',
      video: [
        { ch: 'El síndrome metabólico', sc: [
          { v: { k: 'title', t: 'Síndrome metabólico y dislipidemia', s: 'Tema 4 · Endocrinología' },
            say: 'Bienvenido a la guardia. Este tema se pregunta con números. Cuántos criterios hacen síndrome metabólico, en qué categoría de riesgo está tu paciente, cuál es su meta de colesterol LDL y qué agregas si no llega.' },
          { v: { k: 'case', t: 'Unos análisis del trabajo', p: { name: 'Héctor', age: 48, sex: 'H', skin: '#C98B62', hair: '#3A2A1E', gown: '#9AD18B' }, text: 'Taxista con DM2 de 11 años, HTA y obesidad. Toma cerveza a diario. Cintura de 108 cm. Asintomático.', vit: { PA: '142/88', A1c: '10.4%', TG: '1 620' } },
            say: 'Conoce a don Héctor, taxista de cuarenta y ocho años. Tiene diabetes desde hace once años, hipertensión y obesidad, y toma cerveza todos los días. Sus triglicéridos están en mil seiscientos veinte. Con él vamos a recorrer todo el tema.' },
          { v: { k: 'list', t: 'Síndrome metabólico: 3 de 5', items: ['Cintura ≥102/88 cm (ATP III) o ≥90/80 (IDF)', 'Triglicéridos ≥150 mg/dL', 'HDL <40 en hombres o <50 en mujeres', 'PA ≥130/85 mmHg', 'Glucosa en ayuno ≥100 mg/dL'] },
            say: 'Con los criterios armonizados necesitas tres de cinco. Cintura aumentada: ciento dos centímetros en hombres y ochenta y ocho en mujeres según el panel ATP tres, o noventa y ochenta para Latinoamérica según la Federación Internacional de Diabetes. Triglicéridos de ciento cincuenta o más. Colesterol HDL menor de cuarenta en hombres o de cincuenta en mujeres. Presión de ciento treinta sobre ochenta y cinco o más. Glucosa en ayuno de cien o más. Si ya recibe tratamiento para un criterio, ese criterio cuenta.' },
          { v: { k: 'mech', t: 'Por qué se juntan: resistencia a la insulina',
              nodes: [{ id: 'vis', l: 'Grasa visceral', ic: 'fat', st: 'up', at: [0, 0] }, { id: 'ri', l: 'Resistencia', ic: 'insulin', st: 'bad', at: [1, 0] }, { id: 'hig', l: 'Hígado: VLDL', ic: 'liver', st: 'up', at: [2, 0] },
                { id: 'tg', l: 'TG ↑ · HDL ↓', ic: 'fluid', st: 'bad', at: [2, 1] }, { id: 'ldl', l: 'LDL pequeñas', ic: 'plaque', st: 'bad', at: [1, 1] },
                { id: 'cv', l: 'Riesgo CV ×2', ic: 'heart', st: 'bad', at: [1, 2] }, { id: 'dm', l: 'DM2 ×5', ic: 'glucose', st: 'up', at: [0, 1] }],
              links: [['vis', 'ri'], ['ri', 'hig'], ['ri', 'dm'], ['hig', 'tg'], ['tg', 'ldl'], ['ldl', 'cv']],
              beats: ['vis', 'ri', 'hig', ['tg', 'ldl'], ['cv', 'dm']] },
            say: 'Por qué se juntan. La grasa visceral libera ácidos grasos y causa resistencia a la insulina. El hígado recibe esos ácidos grasos y fabrica más lipoproteínas de muy baja densidad. El resultado es la tríada aterogénica: triglicéridos altos, HDL bajo y partículas LDL pequeñas y densas. Por eso duplica el riesgo cardiovascular y multiplica unas cinco veces el de diabetes.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Lo que mejora todos los componentes a la vez: bajar 7–10% del peso y ≥150 min/semana de ejercicio aeróbico.' },
            say: 'El tratamiento base es el estilo de vida. Bajar de siete a diez por ciento del peso y hacer al menos ciento cincuenta minutos de ejercicio aeróbico a la semana mejora todos los componentes a la vez. Después tratas cada factor según el riesgo cardiovascular.' }
        ] },
        { ch: 'El colesterol LDL', sc: [
          { v: { k: 'anim', id: 'smdl', step: 0 },
            say: 'Ahora el colesterol. El LDL lleva colesterol a los tejidos y a la pared de las arterias; por eso es el blanco del tratamiento. El hígado lo limpia con sus receptores de LDL. Los atrapa, los mete a la célula y vuelven a la superficie por más. Casi todos los fármacos funcionan aumentando esos receptores.' },
          { v: { k: 'organ', t: 'Dónde deja placas el LDL', ids: ['carotid-arteries', 'abdominal-aorta', 'femoral-arteries'],
              ls: ['Carótidas: EVC y AIT', 'Aorta: aneurisma', 'Femorales: claudicación'] },
            say: 'Mira a dónde llega el LDL que sobra: se mete en la pared de las arterias grandes y forma placas. En las carótidas, la placa causa el evento vascular cerebral y el ataque isquémico transitorio. En la aorta abdominal da aterosclerosis y aneurisma. En las femorales da claudicación: duele la pierna al caminar y se quita al descansar.' },
          { v: { k: 'big', h: 'Fórmula de Friedewald', t: '−TG/5', s: 'LDL = colesterol total − HDL − TG/5. No sirve con TG ≥400 mg/dL: pide LDL directo.' },
            say: 'El LDL casi siempre se calcula con la fórmula de Friedewald: colesterol total, menos HDL, menos triglicéridos entre cinco. Con triglicéridos de cuatrocientos o más la fórmula no sirve, como en don Héctor, y hay que pedir LDL directo. El colesterol no HDL es el total menos el HDL. Su meta es la del LDL más treinta.' },
          { v: { k: 'quiz', q: 'Colesterol total 240, HDL 50, TG 150 mg/dL. ¿LDL calculado?', opts: ['130 mg/dL', '160 mg/dL', '190 mg/dL'], a: 1 },
            say: 'Pausa. Colesterol total de doscientos cuarenta, HDL de cincuenta y triglicéridos de ciento cincuenta. ¿Cuánto es el LDL?',
            exp: 'Ciento sesenta. Los triglicéridos entre cinco son treinta. Doscientos cuarenta, menos cincuenta del HDL, menos treinta, da ciento sesenta.' }
        ] },
        { ch: 'Riesgo y metas', sc: [
          { v: { k: 'list', t: 'Muy alto riesgo (ESC/EAS)', items: ['ECV aterosclerótica, clínica o en imagen', 'DM con daño a órgano blanco o ≥3 FR mayores', 'ERC con TFG <30', 'SCORE2 ≥10% (50–69 años)', 'HF con ECV u otro FR mayor'] },
            say: 'Las metas dependen del riesgo, según la guía europea de dislipidemias. Muy alto riesgo es la enfermedad cardiovascular aterosclerótica, clínica o en imagen. También la diabetes con daño a órgano blanco o con tres factores de riesgo mayores. Y la enfermedad renal con filtración menor de treinta, un SCORE dos alto y la hipercolesterolemia familiar con enfermedad cardiovascular.' },
          { v: { k: 'range', t: 'Meta de LDL según el riesgo', unit: 'mg/dL', min: 30, max: 190,
              bands: [[55, '<55 ↓50%: muy alto', 'info', 1], [70, '<70 ↓50%: alto', 'info', 1], [100, '<100: moderado', 'info', 1], [116, '<116: bajo', 'info', 1], [190, 'Fuera de toda meta', 'bad']],
              stops: [48, 62, 85, 108], at: [0, 2, 3, 4] },
            say: 'En muy alto riesgo, la meta es LDL menor de cincuenta y cinco y, además, una reducción de al menos la mitad del valor basal. Necesitas las dos condiciones. En alto riesgo, menor de setenta con la misma reducción. En riesgo moderado, menor de cien. En riesgo bajo, menor de ciento dieciséis.' },
          { v: { k: 'quiz', q: 'DM2 de 12 años e HTA. Sin daño a órgano blanco ni ECV. ¿Meta de LDL (ESC)?', opts: ['<100 mg/dL', '<70 mg/dL y ↓ ≥50%', '<55 mg/dL y ↓ ≥50%', '<116 mg/dL'], a: 1 },
            say: 'Pausa. Paciente con diabetes de doce años e hipertensión, sin daño a órgano blanco ni enfermedad cardiovascular. ¿Cuál es su meta de LDL?',
            exp: 'Menor de setenta, con reducción de al menos la mitad. La diabetes de diez años o más sin daño a órgano blanco es alto riesgo. Con retinopatía, albuminuria, tres factores mayores o un infarto, pasaría a muy alto riesgo.' }
        ] },
        { ch: 'La escalera del LDL', sc: [
          { v: { k: 'predict', q: 'La estatina frena la fábrica de colesterol del hepatocito. ¿Qué hace con sus receptores de LDL?', opts: ['Saca más a la membrana', 'Saca menos a la membrana', 'Deja los mismos'], a: 0 },
            say: 'Predice. La estatina frena la fábrica de colesterol dentro del hepatocito. ¿Qué hace la célula con sus receptores de LDL?',
            exp: 'Saca más. Con poco colesterol adentro, el hepatocito sale a buscarlo a la sangre con más receptores, y así baja el LDL.' },
          { v: { k: 'anim', id: 'smdl', step: 1 },
            say: 'El primer escalón es la estatina. Bloquea la HMG CoA reductasa: el hepatocito fabrica menos colesterol y saca más receptores a la membrana. Alta intensidad significa bajar el LDL a la mitad o más: atorvastatina de cuarenta a ochenta miligramos, o rosuvastatina de veinte a cuarenta.' },
          { v: { k: 'anim', id: 'smdl', step: 3 },
            say: 'Si a las cuatro a seis semanas no llega a la meta con la dosis máxima tolerada, segundo escalón: ezetimiba. Bloquea la proteína NPC uno L uno en el intestino y reduce la absorción de colesterol. Baja el LDL otro veinte por ciento aproximadamente, y sumada a la estatina redujo eventos.' },
          { v: { k: 'anim', id: 'smdl', step: 2 },
            say: 'Tercer escalón: los inhibidores de PCSK nueve. Esa proteína se pega al receptor de LDL y hace que se destruya. Evolocumab y alirocumab son anticuerpos que la atrapan; el inclisirán apaga su producción. El receptor se recicla y el LDL baja otro cincuenta por ciento o más.' },
          { v: { k: 'mnemo', t: 'Las 3 escaleras del LDL', d: 'Estatina de alta intensidad → + ezetimiba → + iPCSK9. Revisa a las 4–6 semanas en cada escalón. ¿No tolera estatinas? Ácido bempedoico.' },
            say: 'Mnemotecnia: las tres escaleras del LDL. Estatina, ezetimiba, inhibidor de PCSK nueve. Subes un escalón cada cuatro a seis semanas si no llegas a la meta. Y si no tolera las estatinas, el ácido bempedoico no da dolor muscular y redujo eventos.' }
        ] },
        { ch: 'Seguridad de las estatinas', sc: [
          { v: { k: 'list', t: 'Estatina y dolor muscular', items: ['Mide CK y TSH', 'Suspende, espera mejoría y reintenta', 'Otra estatina o dosis menor + ezetimiba', 'CK >10× con síntomas: suspende', 'Nunca dejes sin tratamiento al de alto riesgo'] },
            say: 'Las mialgias son el efecto adverso más común. Mide creatina cinasa y tirotropina, porque el hipotiroidismo aumenta la miopatía. Suspende, espera a que mejore y reintenta con otra estatina o con una dosis menor, sumando ezetimiba si hace falta. Si la creatina cinasa pasa de diez veces el límite con síntomas, suspende. Lo que nunca haces es dejar sin tratamiento a un paciente en prevención secundaria.' },
          { v: { k: 'tip', kind: 'trap', t: 'Estatina + gemfibrozilo = rabdomiólisis. Si necesitas un fibrato con la estatina, usa fenofibrato.' },
            say: 'La trampa más preguntada: estatina con gemfibrozilo. El gemfibrozilo eleva mucho los niveles de la estatina y causa rabdomiólisis. Si necesitas un fibrato junto con la estatina, usa fenofibrato. También aumentan la miopatía los macrólidos, los antifúngicos azólicos y la ciclosporina.' },
          { v: { k: 'list', t: '¿Cuándo no?', items: ['Embarazo y lactancia: contraindicadas', 'Hepatopatía descompensada: no', 'Hígado graso: sí se puede y conviene', 'ALT <3× el límite: continúa'] },
            say: 'Las estatinas están contraindicadas en el embarazo y la lactancia; si hace falta, se usan secuestradores de ácidos biliares. Tampoco se usan en hepatopatía descompensada. Pero el hígado graso no es contraindicación: son pacientes de alto riesgo. Una elevación de transaminasas menor de tres veces el límite no obliga a suspender.' }
        ] },
        { ch: 'Triglicéridos y formas familiares', sc: [
          { v: { k: 'vs', cmp: 'ldl-tg', rows: [0, 1, 4] },
            say: 'Ahora compara los dos extremos. El LDL alto amenaza las arterias y da xantomas tendinosos y arco corneal temprano. Los triglicéridos muy altos amenazan el páncreas y dan xantomas eruptivos y lipemia retinalis. Por eso cambia el primer fármaco: estatina para el LDL, fenofibrato para los triglicéridos muy altos.' },
          { v: { k: 'range', t: 'Triglicéridos: cuándo peligra el páncreas', unit: 'mg/dL', min: 0, max: 2000,
              bands: [[150, 'Normal', 'ok', 1], [500, 'Elevados', 'warn', 1], [880, 'Muy altos (AHA)', 'bad'], [2000, 'Pancreatitis (ESC)', 'bad']],
              stops: [110, 300, 650, 1100, 1620] },
            say: 'Los triglicéridos son normales por debajo de ciento cincuenta. De ciento cincuenta a cuatrocientos noventa y nueve están elevados. De quinientos en adelante ya son muy altos para la guía americana. Arriba de ochocientos ochenta lo son para la europea, y el riesgo inmediato es la pancreatitis. Don Héctor tiene mil seiscientos veinte: su páncreas está en peligro. Busca también fármacos que los suben: estrógenos orales, tiazidas, glucocorticoides, antipsicóticos y retinoides.' },
          { v: { k: 'quiz', q: 'Héctor: TG 1 620 mg/dL y A1c 10.4%. ¿Qué es lo prioritario?', opts: ['Bajar el LDL: estatina de alta intensidad', 'Evitar pancreatitis: cero alcohol y fenofibrato'], a: 1 },
            say: 'Pausa. Volvamos con don Héctor: triglicéridos de mil seiscientos veinte y hemoglobina glucosilada de diez punto cuatro. ¿Qué es lo prioritario?',
            exp: 'Prevenir la pancreatitis. Cero alcohol, dieta muy baja en grasa, controlar la diabetes e iniciar fenofibrato. La estatina baja poco los triglicéridos. El LDL y el riesgo cardiovascular se reevalúan cuando bajen.' },
          { v: { k: 'predict', q: 'Héctor empieza insulina por su A1c de 10.4%. ¿Qué les pasa a sus triglicéridos?', opts: ['Bajan', 'Suben', 'No cambian'], a: 0,
              then: { k: 'mech', t: 'La insulina también limpia triglicéridos',
                nodes: [{ id: 'ins', l: 'Insulina', ic: 'insulin', st: 'up', at: [0, 0] }, { id: 'lpl', l: 'Lipasa LPL', ic: 'enzyme', st: 'up', at: [1, 0] }, { id: 'tg', l: 'TG en sangre', ic: 'fluid', st: 'down', at: [2, 0] },
                  { id: 'lip', l: 'Lipólisis', ic: 'fat', st: 'down', at: [1, 1] }, { id: 'hig', l: 'Hígado: VLDL', ic: 'liver', st: 'down', at: [2, 1] }],
                links: [['ins', 'lpl'], ['lpl', 'tg'], ['ins', 'lip', 'brake'], ['lip', 'hig'], ['hig', 'tg']],
                beats: ['ins', ['lpl', 'tg'], 'lip', 'hig'] } },
            say: 'Predice. Por su hemoglobina glucosilada de diez punto cuatro, don Héctor empieza insulina. ¿Qué les pasa a sus triglicéridos?',
            exp: 'Bajan, y mucho: la insulina también limpia los triglicéridos de la sangre. Activa la lipasa de lipoproteínas, que vacía esos triglicéridos dentro del tejido graso. Además frena la lipólisis, y la grasa suelta menos ácidos grasos. Al hígado le llegan menos, y fabrica menos lipoproteínas de muy baja densidad. Por eso controlar la glucosa es parte del tratamiento de los triglicéridos muy altos.' },
          { v: { k: 'list', t: 'TG 150–499 mg/dL', items: ['Primero el LDL: estatina según el riesgo', 'Persisten 135–499 con ECV o DM: icosapento', 'EPA purificado 2 g c/12 h (REDUCE-IT)', 'Omega-3 mezclados en dosis bajas: no'] },
            say: 'Con triglicéridos moderados, lo primero sigue siendo el LDL con estatina. Si persisten entre ciento treinta y cinco y cuatrocientos noventa y nueve en un paciente con enfermedad cardiovascular o diabetes, el icosapento de etilo redujo eventos. Es ácido eicosapentaenoico purificado, dos gramos cada doce horas. Las mezclas de omega tres a dosis bajas no sirven para eso.' },
          { v: { k: 'mech', t: 'Hipercolesterolemia familiar',
              nodes: [{ id: 'gen', l: 'Gen dominante', ic: 'dna', at: [0, 0] }, { id: 'rec', l: 'Receptor LDL', ic: 'receptor', st: 'bad', at: [1, 0] },
                { id: 'ldl', l: 'LDL ≥190', ic: 'fluid', st: 'up', at: [2, 0] }, { id: 'xan', l: 'Xantomas', ic: 'fat', st: 'bad', at: [1, 1] },
                { id: 'iam', l: 'Infarto joven', ic: 'heart', st: 'bad', at: [2, 1] }],
              links: [['gen', 'rec'], ['rec', 'ldl'], ['ldl', 'xan'], ['ldl', 'iam']],
              beats: ['gen', 'rec', 'ldl', 'xan', 'iam'],
              block: { at: 'ldl', by: 'Estatina + ezetimiba', ic: 'pill' } },
            say: 'No olvides la hipercolesterolemia familiar, que es autosómica dominante. Casi siempre falla el receptor de LDL, y el hígado ya no puede atrapar ese colesterol. Por eso el LDL está alto desde el nacimiento: ciento noventa o más en el adulto. El colesterol se deposita en tendones y córnea: xantomas del Aquiles y arco corneal antes de los cuarenta y cinco años. En las coronarias forma placas muy temprano: la pista es un familiar con infarto prematuro. Se trata desde joven con estatina de alta intensidad, casi siempre con ezetimiba, y se estudia a toda la familia.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Muy alto riesgo = LDL <55 Y ↓ ≥50%. Si bajó de 160 a 60, todavía no cumple: agrega ezetimiba.' },
            say: 'La perla para el examen: en muy alto riesgo la meta tiene dos condiciones, LDL menor de cincuenta y cinco y reducción de al menos la mitad. Si tu paciente bajó de ciento sesenta a sesenta, todavía no cumple: agrega ezetimiba. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Síndrome metabólico', html: `
<p><b>Criterios armonizados (2009): 3 de 5</b> (cuenta también si ya recibe tratamiento para ese criterio).</p>
<div class="tablewrap"><table class="mini">
<tr><th>Criterio</th><th>Umbral</th></tr>
<tr><td>Cintura</td><td>Según población: ATP III ≥102 cm hombres / ≥88 cm mujeres; IDF para Latinoamérica ≥90 / ≥80 cm</td></tr>
<tr><td>Triglicéridos</td><td>≥150 mg/dL</td></tr>
<tr><td>HDL</td><td>&lt;40 mg/dL hombres · &lt;50 mg/dL mujeres</td></tr>
<tr><td>Presión arterial</td><td>≥130/85 mmHg</td></tr>
<tr><td>Glucosa en ayuno</td><td>≥100 mg/dL</td></tr>
</table></div>
<ul>
<li>La IDF 2005 exigía obesidad central obligatoria; los criterios armonizados ya no.</li>
<li>Duplica el riesgo cardiovascular y multiplica el de DM2 (~5 veces).</li>
<li>Tratamiento: bajar 7–10% del peso, ≥150 min/semana de actividad aeróbica, dieta mediterránea, y tratar cada componente.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Grasa visceral</b> → ácidos grasos libres y adipocinas inflamatorias → <b>resistencia a la insulina</b> en músculo, hígado y tejido adiposo.</li>
<li>Llegan más ácidos grasos al hígado → fabrica <b>más VLDL</b> → triglicéridos altos (y hígado graso, MASLD).</li>
<li>Con tantas VLDL, la proteína de transferencia de ésteres de colesterol (CETP) las intercambia: el HDL se carga de TG y se degrada rápido (<b>HDL bajo</b>) y el LDL se vuelve <b>pequeño y denso</b>, que entra más fácil a la pared arterial.</li>
<li>Resultado: la <b>tríada aterogénica</b> (TG ↑, HDL ↓, LDL pequeñas y densas). Con TG altos el LDL calculado subestima el riesgo: usa el <b>colesterol no-HDL</b> (o ApoB).</li>
<li>La misma resistencia a la insulina explica la HTA (retención de sodio, tono simpático) y la glucosa alta: por eso los 5 criterios viajan juntos.</li>
</ul>` },
        { h: 'Lipoproteínas en 1 minuto', html: `
<ul>
<li><b>LDL</b> lleva colesterol a los tejidos y a la pared arterial: es el blanco del tratamiento.</li>
<li><b>HDL</b> hace el transporte reverso de colesterol al hígado.</li>
<li><b>VLDL</b> transporta triglicéridos hechos en el hígado; <b>quilomicrones</b>, los de la dieta.</li>
<li><b>LDL calculado (Friedewald)</b> = colesterol total − HDL − TG/5. No sirve si los TG son ≥400 mg/dL: pide LDL directo.</li>
<li><b>Colesterol no-HDL</b> = total − HDL. Su meta es la del LDL + 30.</li>
<li>La ESC sugiere medir <b>Lp(a)</b> al menos una vez en la vida.</li>
</ul>` },
        { h: 'Riesgo y metas de LDL (ESC/EAS)', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Riesgo</th><th>Quién</th><th>Meta LDL</th></tr>
<tr><td><b>Muy alto</b></td><td>ECV aterosclerótica establecida (clínica o en imagen); DM con daño a órgano blanco o ≥3 FR mayores; ERC con TFG &lt;30; SCORE2 ≥7.5% (&lt;50 años) o ≥10% (50–69); HF con ECV u otro FR mayor</td><td><b>&lt;55 mg/dL</b> y ↓ ≥50%</td></tr>
<tr><td><b>Alto</b></td><td>Un FR muy elevado (LDL &gt;190, CT &gt;310 o PA ≥180/110); HF sin otros FR; DM sin daño a órgano blanco con ≥10 años de evolución u otro FR; ERC con TFG 30–59; SCORE2 2.5–7.5% o 5–10%</td><td><b>&lt;70 mg/dL</b> y ↓ ≥50%</td></tr>
<tr><td>Moderado</td><td>DM joven (DM1 &lt;35 años, DM2 &lt;50) con &lt;10 años y sin FR; SCORE2 bajo-moderado</td><td>&lt;100 mg/dL</td></tr>
<tr><td>Bajo</td><td>SCORE2 bajo</td><td>&lt;116 mg/dL</td></tr>
</table></div>
<p>Si tuvo un segundo evento vascular en 2 años con estatina a dosis máxima, se puede considerar LDL &lt;40 mg/dL.</p>
<p><b>Secuencia</b>: estatina de alta intensidad a dosis máxima tolerada → si no llega en 4–6 semanas, + ezetimiba → si aún no, + iPCSK9.</p>` },
        { h: 'Estatinas', html: `
<ul>
<li>Inhiben la HMG-CoA reductasa: baja el colesterol dentro del hepatocito, que responde fabricando más receptores de LDL y limpia la sangre.</li>
<li><b>Alta intensidad (↓ ≥50%)</b>: atorvastatina 40–80 mg, rosuvastatina 20–40 mg.</li>
<li><b>Moderada (↓ 30–49%)</b>: atorvastatina 10–20, rosuvastatina 5–10, simvastatina 20–40, pravastatina 40–80.</li>
<li><b>Efectos adversos</b>: mialgias (lo más común), miopatía con CK alta, rabdomiólisis (rara), ↑ transaminasas, leve ↑ del riesgo de DM (el beneficio cardiovascular es mucho mayor).</li>
<li>Más miopatía con gemfibrozilo (bloquea la glucuronidación de la estatina) y con macrólidos, azoles y ciclosporina (inhiben el CYP3A4, que metaboliza simva-, lova- y atorvastatina).</li>
<li>Con mialgias: medir CK y TSH, suspender temporalmente y reintentar con otra estatina o dosis menor; si CK &gt;10× con síntomas, suspender.</li>
<li>Contraindicadas en embarazo y lactancia y en hepatopatía activa descompensada.</li>
</ul>` },
        { h: 'Otros hipolipemiantes', html: `
<ul>
<li><b>Ezetimiba</b>: bloquea NPC1L1 en el intestino (absorción de colesterol). ↓ LDL ~20–25%. Redujo eventos sumada a estatina (IMPROVE-IT).</li>
<li><b>iPCSK9</b> (evolocumab, alirocumab; inclisirán es un ARN de interferencia): evitan que se destruya el receptor de LDL. ↓ LDL ~50–60% adicional. Redujeron eventos (FOURIER, ODYSSEY OUTCOMES).</li>
<li><b>Ácido bempedoico</b>: inhibe la ATP-citrato liasa antes de la HMG-CoA reductasa; no da mialgias porque no actúa en músculo. Útil con intolerancia a estatinas (CLEAR Outcomes).</li>
<li><b>Fibratos</b> (fenofibrato): bajan TG; se usan para prevenir pancreatitis con TG muy altos. Con estatina, fenofibrato sí; gemfibrozilo no.</li>
<li><b>Icosapento de etilo</b> (EPA purificado 2 g c/12 h): con TG 135–499 mg/dL y alto riesgo pese a estatina, redujo eventos (REDUCE-IT).</li>
<li><b>Secuestradores de ácidos biliares</b> (colestiramina): suben los TG; se pueden usar en el embarazo.</li>
</ul>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Contraindicación / ojo</th></tr>
<tr><td><b>Estatinas</b></td><td>Inhiben la HMG-CoA reductasa → ↑ receptores de LDL</td><td>Mialgias, miopatía, ↑ transaminasas, leve ↑ del riesgo de DM</td><td>Embarazo y lactancia, hepatopatía descompensada; interacciones (gemfibrozilo, macrólidos, azoles)</td></tr>
<tr><td><b>Ezetimiba</b></td><td>Bloquea NPC1L1 en el intestino</td><td>Bien tolerada</td><td>Hepatopatía moderada a grave</td></tr>
<tr><td><b>Evolocumab, alirocumab</b></td><td>Anticuerpos contra PCSK9 → el receptor se recicla</td><td>Reacción en el sitio de inyección</td><td>SC cada 2–4 semanas; costo</td></tr>
<tr><td><b>Inclisirán</b></td><td>ARN de interferencia: el hígado deja de fabricar PCSK9</td><td>Reacción en el sitio de inyección</td><td>SC al inicio, a los 3 meses y luego cada 6 meses</td></tr>
<tr><td><b>Ácido bempedoico</b></td><td>Inhibe la ATP-citrato liasa; se activa en el hígado, no en el músculo</td><td>Hiperuricemia y gota, colelitiasis</td><td>Precaución con gota; útil en intolerancia a estatinas</td></tr>
<tr><td><b>Fenofibrato</b></td><td>Agonista PPAR-α → ↑ lipoproteína lipasa → ↓ TG</td><td>↑ creatinina reversible, colelitiasis, miopatía</td><td>ERC grave, enfermedad de vesícula</td></tr>
<tr><td><b>Icosapento de etilo</b></td><td>EPA purificado → ↓ TG</td><td>Fibrilación auricular, sangrado</td><td>Precaución con anticoagulantes</td></tr>
<tr><td><b>Colestiramina</b></td><td>Atrapa ácidos biliares → el hígado gasta colesterol para hacer más</td><td>Estreñimiento, ↑ TG, ↓ absorción de otros fármacos y vitaminas liposolubles</td><td>Hipertrigliceridemia importante</td></tr>
</table></div>` },
        { h: 'Hipertrigliceridemia', html: `
<ul>
<li>TG ≥150 mg/dL = elevados. Con TG muy altos (≥500 según ACC/AHA; &gt;880 mg/dL o 10 mmol/L según ESC) aumenta el riesgo de <b>pancreatitis</b>.</li>
<li><b>Causas secundarias</b>: DM descontrolada, alcohol, obesidad, hipotiroidismo, ERC y síndrome nefrótico, embarazo; fármacos (estrógenos orales, tamoxifeno, glucocorticoides, betabloqueadores, tiazidas, retinoides, antipsicóticos atípicos, inhibidores de proteasa).</li>
<li><b>TG muy altos</b>: dieta muy baja en grasa, cero alcohol, controlar la glucosa y fenofibrato.</li>
<li><b>TG 150–499</b>: lo primero es el LDL (estatina); si persisten con ECV o DM, considerar icosapento de etilo.</li>
<li>Signos de quilomicronemia: xantomas eruptivos, lipemia retinalis, hepatoesplenomegalia, dolor abdominal.</li>
</ul>` },
        { h: 'Hipercolesterolemia familiar', html: `
<ul>
<li>Autosómica dominante (receptor de LDL, ApoB o PCSK9). Heterocigota ~1 de cada 250 personas.</li>
<li>Sospecha: LDL ≥190 mg/dL en adultos, xantomas tendinosos (Aquiles, extensores de manos), arco corneal antes de los 45 años, familiar con ECV prematura.</li>
<li>Criterios de la Dutch Lipid Clinic Network para clasificarla.</li>
<li>Tratamiento: estatina de alta intensidad desde joven, casi siempre con ezetimiba y a menudo iPCSK9. Tamizaje en cascada de los familiares.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Te dan cintura, TG, HDL, PA y glucosa → <b>cuenta criterios</b>; con 3 es síndrome metabólico (ojo: en mujeres el HDL cuenta si es &lt;50).</li>
<li>IAM previo, atorvastatina 80 y LDL 70 → no está en meta (&lt;55 y ↓ ≥50%) → <b>agrega ezetimiba</b>; si ya la toma, iPCSK9.</li>
<li>LDL en meta pero TG altos → calcula el <b>no-HDL</b> (meta = LDL + 30) antes de decir que está controlado.</li>
<li>Xantomas eruptivos + lipemia retinalis o TG &gt;1 000 → <b>prevenir pancreatitis</b>: cero alcohol, dieta muy baja en grasa, control de glucosa y fenofibrato.</li>
<li>Xantomas en Aquiles + LDL ≥190 + padre con IAM joven → <b>hipercolesterolemia familiar</b>: estatina alta + ezetimiba + tamizaje en cascada.</li>
<li>Estatina + gemfibrozilo + orina oscura → <b>rabdomiólisis</b>. LDL alto + fatiga, estreñimiento y piel seca → <b>pide TSH</b> antes de la estatina.</li>
</ul>` }
      ],
      mnemo: { t: 'Las 3 escaleras del LDL: Estatina → Ezetimiba → iPCSK9', d: 'Primero la estatina de alta intensidad a dosis máxima tolerada; a las 4–6 semanas, si no llega a la meta, agrega ezetimiba; si aún no llega, iPCSK9. Para los TG muy altos la escalera es otra: dieta sin grasa + cero alcohol + fenofibrato.' },
      pearl: 'La meta de LDL en muy alto riesgo tiene dos condiciones: <55 mg/dL Y reducción ≥50% de la basal. Si el paciente llegó a 60 bajando de 160, todavía no cumple.',
      trap: 'Estatina + gemfibrozilo = rabdomiólisis. Si necesitas un fibrato con estatina, que sea fenofibrato.',
      guide: [
        'Metas vs umbrales: la ESC/EAS fija metas numéricas (<55, <70, <100). La ACC/AHA habla de intensidad de estatina por grupos (ECV, LDL ≥190, DM 40–75 años, riesgo a 10 años ≥7.5%) y de umbrales para agregar ezetimiba o iPCSK9 (LDL ≥70, o ≥55 en muy alto riesgo según la vía de decisión 2022). Si te preguntan “meta”, contesta con la ESC.',
        'Cintura: el umbral cambia según la guía y la población (102/88 en ATP III; 90/80 para Latinoamérica según IDF). ⚠️ Pregunta cuál usa tu profesor; en los casos de esta app los números funcionan con ambos.',
        '⚠️ Depende de la guía: TG “muy altos” con riesgo de pancreatitis son >880 mg/dL (10 mmol/L) para la ESC/EAS y ≥500 mg/dL para la ACC/AHA. Con xantomas eruptivos, lipemia retinalis o dolor abdominal, actúa con cualquiera de las dos.',
        '⚠️ Depende de la guía: calcio coronario. La ACC/AHA 2018 permite diferir la estatina con CAC = 0 en riesgo intermedio (salvo DM, tabaquismo o historia familiar de ECV prematura); la ESC lo usa solo para reclasificar el riesgo calculado con SCORE2.',
        'Actualización ESC/EAS 2025: tras un síndrome coronario agudo, si se prevé que la estatina sola no alcanzará la meta, se puede iniciar estatina de alta intensidad + ezetimiba desde el ingreso. El ácido bempedoico se suma a las opciones cuando no se tolera la estatina o falta para llegar a la meta.'
      ],
      refs: [
        'Mach F, et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J 2020; y la actualización focalizada ESC/EAS 2025.',
        'Grundy SM, et al. 2018 AHA/ACC Guideline on the Management of Blood Cholesterol. Circulation 2019.',
        'Alberti KG, et al. Harmonizing the Metabolic Syndrome. Circulation 2009.',
        'Nissen SE, et al. Bempedoic acid and cardiovascular outcomes in statin-intolerant patients (CLEAR Outcomes). N Engl J Med 2023.',
        'Kronenberg F, et al. Lipoprotein(a) in atherosclerotic cardiovascular disease and aortic stenosis: a European Atherosclerosis Society consensus statement. Eur Heart J 2022.'
      ]
    }
  },

  compares: {
    'ldl-tg': {
      topic: 'smdl', a: 'LDL alto', b: 'TG muy altos',
      rows: [
        ['Riesgo principal', 'Enfermedad cardiovascular aterosclerótica', 'Pancreatitis aguda (y riesgo CV residual)'],
        ['Signos', 'Xantomas tendinosos, arco corneal <45 años', 'Xantomas eruptivos, lipemia retinalis'],
        ['Otros hallazgos', 'Xantelasmas (poco específicos)', 'Hepatoesplenomegalia, dolor abdominal'],
        ['Causas secundarias', 'Hipotiroidismo, síndrome nefrótico, colestasis, anorexia, fármacos', 'DM descontrolada, alcohol, obesidad, ERC, estrógenos, tiazidas, antipsicóticos'],
        ['Primer fármaco', 'Estatina de alta intensidad', 'Fenofibrato (si no, estatina según riesgo)'],
        ['Para agregar', 'Ezetimiba, luego iPCSK9 (o ácido bempedoico)', 'Icosapento de etilo con ECV o DM pese a estatina'],
        ['Medidas clave', 'Dieta baja en grasa saturada, ejercicio', 'Cero alcohol, dieta muy baja en grasa, control de glucosa']
      ]
    }
  },

  anims: {
    smdl: {
      title: 'El receptor de LDL y sus fármacos',
      steps: [
        { cap: '<b>El hígado limpia el LDL.</b> Los receptores de LDL en la membrana del hepatocito atrapan las partículas de LDL de la sangre, las meten a la célula y vuelven a la superficie para atrapar más.',
          labels: [[30, 10, 'Sangre'], [130, 10, 'LDL'], [40, 66, 'Receptor'], [80, 104, 'Hepatocito']] },
        { cap: '<b>Estatina.</b> Bloquea la HMG-CoA reductasa: el hepatocito fabrica menos colesterol y, para compensar, saca más receptores a la membrana. Resultado: más LDL capturado y menos en la sangre.',
          labels: [[80, 104, 'HMG-CoA reductasa ✕'], [130, 10, 'LDL ↓']] },
        { cap: '<b>PCSK9 e iPCSK9.</b> La PCSK9 se pega al receptor y hace que se destruya. El anticuerpo anti-PCSK9 la atrapa: el receptor se recicla y sigue limpiando LDL.',
          labels: [[30, 10, 'PCSK9'], [120, 30, 'Anticuerpo'], [80, 104, 'Receptor reciclado']] },
        { cap: '<b>Ezetimiba.</b> En el intestino bloquea la proteína NPC1L1, que absorbe colesterol. Llega menos colesterol al hígado, que de nuevo responde con más receptores de LDL.',
          labels: [[40, 10, 'Luz intestinal'], [80, 58, 'NPC1L1 ✕'], [80, 104, 'Enterocito']] }
      ]
    }
  },

  cards: [
    ['Síndrome metabólico (criterios armonizados)', '3 de 5: cintura aumentada, TG ≥150, HDL <40 H / <50 M, PA ≥130/85, glucosa ≥100'],
    ['Meta de LDL en muy alto riesgo (ESC)', '<55 mg/dL y reducción ≥50% de la basal'],
    ['Meta de LDL en alto riesgo (ESC)', '<70 mg/dL y reducción ≥50%'],
    ['Meta de LDL en riesgo moderado y bajo', 'Moderado <100 · bajo <116 mg/dL'],
    ['Estatinas de alta intensidad', 'Atorvastatina 40–80 mg · rosuvastatina 20–40 mg'],
    ['Fórmula de Friedewald', 'LDL = CT − HDL − TG/5 (no válida si TG ≥400)'],
    ['Mecanismo de la ezetimiba', 'Bloquea NPC1L1 → menos absorción intestinal de colesterol'],
    ['Mecanismo de los iPCSK9', 'Evitan la degradación del receptor de LDL'],
    ['Estatina + ¿qué fibrato?', 'Fenofibrato (no gemfibrozilo: rabdomiólisis)'],
    ['TG >880 mg/dL (ESC) o ≥500 (ACC/AHA)', 'Riesgo de pancreatitis: dieta muy baja en grasa, cero alcohol, fenofibrato'],
    ['Icosapento de etilo', 'EPA 2 g c/12 h; TG 135–499 con alto riesgo pese a estatina (REDUCE-IT)'],
    ['Pistas de hipercolesterolemia familiar', 'LDL ≥190, xantomas tendinosos, arco corneal <45 años, ECV prematura familiar'],
    ['Hipolipemiante seguro en embarazo', 'Secuestradores de ácidos biliares (estatinas contraindicadas)'],
    ['Causas secundarias de LDL alto', 'Hipotiroidismo, síndrome nefrótico, colestasis'],
    ['Tríada aterogénica del síndrome metabólico', 'TG ↑, HDL ↓ y LDL pequeñas y densas (resistencia a la insulina → exceso de VLDL)'],
    ['Metas de colesterol no-HDL (ESC/EAS)', 'Muy alto riesgo <85 · alto <100 · moderado <130 mg/dL (meta del LDL + 30)'],
    ['Ácido bempedoico', 'Inhibe la ATP-citrato liasa; se activa en el hígado y no en el músculo (sin mialgias). Efectos: hiperuricemia, gota, colelitiasis'],
    ['Estatina con transaminasas altas o hígado graso', 'ALT <3× el límite: continuar. La MASLD no la contraindica; se evita solo en hepatopatía descompensada'],
    ['Lp(a) elevada (EAS 2022)', '>50 mg/dL (>105 nmol/L): aumenta el riesgo CV. Medirla al menos una vez en la vida']
  ],

  questions: [
    q({ id: 'smdl-01', dif: 2,
      stem: 'Mujer de 44 años sin tratamientos: cintura 92 cm, TG 168 mg/dL, HDL 46 mg/dL, PA 124/78 mmHg, glucosa en ayuno 96 mg/dL. ¿Tiene síndrome metabólico según los criterios armonizados?',
      opts: ['No: cumple cintura y TG', 'Sí: cintura, TG y HDL bajo', 'No: la glucosa es normal', 'Sí: cintura, TG, HDL y PA', 'No: la cintura es menor de 102 cm'],
      ans: 1,
      exp: 'Cumple 3 de 5: cintura (≥88 cm en ATP III y ≥80 cm en IDF para Latinoamérica), TG ≥150 y HDL <50 mg/dL (umbral de mujeres). La PA y la glucosa no cumplen.',
      why: ['El HDL de 46 mg/dL sí cuenta, porque en mujeres el umbral es <50; con él suma tres criterios.', '', 'No hace falta que todos estén alterados: bastan 3 de 5 criterios, y la glucosa no es obligatoria.', 'Una PA de 124/78 no cumple: el umbral es ≥130/85 mmHg o tomar antihipertensivo.', '102 cm es el umbral de hombres en ATP III; en mujeres es ≥88 cm (≥80 cm en IDF).'],
      ref: 'Alberti KG, et al. Circulation 2009' }),

    q({ id: 'smdl-02', dif: 2,
      stem: 'Hombre de 58 años con DM2 de 12 años de evolución e HTA. Sin ECV, sin retinopatía ni albuminuria, TFG 82. LDL 142 mg/dL. Según la ESC/EAS, ¿cuál es su meta de LDL?',
      opts: ['<116 mg/dL', '<100 mg/dL', '<70 mg/dL y reducción ≥50%', '<55 mg/dL y reducción ≥50%', '<40 mg/dL y reducción ≥50% del basal'],
      ans: 2,
      exp: 'DM sin daño a órgano blanco pero con ≥10 años de evolución u otro factor de riesgo = alto riesgo → LDL <70 mg/dL y reducción ≥50%. Sería muy alto riesgo con daño a órgano blanco, ≥3 factores mayores o ECV.',
      why: ['Es la meta de riesgo bajo; la diabetes de 12 años con HTA ya lo coloca en alto riesgo.', 'Es la meta de riesgo moderado: diabetes en jóvenes, de menos de 10 años y sin otros factores.', '', 'Es la meta de muy alto riesgo, que exige ECV, daño a órgano blanco o ≥3 factores mayores.', 'Se considera solo con ECV y un segundo evento en 2 años pese a estatina a dosis máxima.'],
      ref: 'ESC/EAS dislipidemias 2019' }),

    q({ id: 'smdl-03', dif: 1,
      stem: '¿Cuál de estas es una estatina de alta intensidad?',
      opts: ['Simvastatina 20 mg', 'Pravastatina 40 mg', 'Rosuvastatina 20 mg', 'Atorvastatina 10 mg', 'Fluvastatina XL 80 mg'],
      ans: 2,
      exp: 'Alta intensidad (reduce LDL ≥50%): atorvastatina 40–80 mg y rosuvastatina 20–40 mg. Las demás opciones son de intensidad baja o moderada.',
      why: ['La simvastatina 20–40 mg es de intensidad moderada: baja el LDL entre 30 y 49%.', 'La pravastatina 40–80 mg es de intensidad moderada y no alcanza la reducción del 50%.', '', 'La atorvastatina 10–20 mg es de intensidad moderada; la alta intensidad empieza en 40 mg.', 'La fluvastatina XL 80 mg es de intensidad moderada, aunque sea su dosis máxima.'],
      ref: 'ACC/AHA 2018 colesterol' }),

    q({ id: 'smdl-04', dif: 2,
      stem: 'Hombre de 62 años con IAM previo, en atorvastatina 80 mg. Refiere dolor muscular simétrico en muslos desde hace 3 semanas. CK 3 veces el límite superior; TSH normal. ¿Qué haces?',
      opts: ['Suspender en forma definitiva todo hipolipemiante', 'Mantener la dosis y agregar gemfibrozilo 600 mg c/12 h', 'Suspenderla y reintentar con otra estatina al mejorar', 'Seguir igual y agregar coenzima Q10 200 mg/día', 'Cambiar la estatina por niacina de liberación prolongada'],
      ans: 2,
      exp: 'Ante síntomas musculares con CK <10 veces el límite: suspender, esperar a que mejoren y reintroducir otra estatina o la misma a menor dosis. Si no alcanza la meta, agregar ezetimiba y después iPCSK9 o ácido bempedoico. En prevención secundaria nunca se abandona la terapia hipolipemiante.',
      why: ['En prevención secundaria abandonar el hipolipemiante es el peor desenlace: pierde la protección cardiovascular.', 'El gemfibrozilo con estatina aumenta el riesgo de miopatía y rabdomiólisis.', '', 'La coenzima Q10 no tiene evidencia sólida en mialgias, y seguir con la misma dosis perpetúa los síntomas.', 'La niacina no reduce eventos cardiovasculares sobre el tratamiento actual y tiene muchos efectos adversos.'],
      ref: 'ESC/EAS 2019 · EAS consensus SAMS 2015' }),

    q({ id: 'smdl-05', dif: 1,
      stem: 'Paciente en simvastatina 40 mg. Otro médico le agregó un fibrato por TG de 640 mg/dL. Llega con mialgias intensas, orina oscura y CK de 28 000 U/L. ¿Qué fibrato es el más probable responsable de la interacción?',
      opts: ['Fenofibrato', 'Gemfibrozilo', 'Bezafibrato', 'Ciprofibrato', 'Ácido fenofíbrico'],
      ans: 1,
      exp: 'El gemfibrozilo inhibe la glucuronidación de las estatinas y aumenta mucho sus niveles: alto riesgo de miopatía y rabdomiólisis. Si se necesita un fibrato con estatina, se usa fenofibrato.',
      why: ['Es el fibrato que se prefiere junto a estatinas porque casi no altera su glucuronidación.', '', 'El bezafibrato puede sumar riesgo de miopatía, pero no es el responsable clásico de esta interacción.', 'El ciprofibrato puede dar miopatía, pero la interacción farmacocinética clásica con estatinas es la del gemfibrozilo.', 'Es la forma activa del fenofibrato y, como él, tiene poca interacción con las estatinas.'],
      ref: 'ESC/EAS 2019' }),

    q({ id: 'smdl-06', dif: 2,
      stem: 'Hombre de 46 años con DM2 descontrolada (A1c 11%) que bebe 6 cervezas diarias. TG 1 480 mg/dL, sin dolor abdominal. ¿Cuál es el objetivo prioritario del tratamiento?',
      opts: ['Bajar el LDL con estatina de alta intensidad', 'Prevenir la pancreatitis aguda', 'Reducir eventos CV con icosapento de etilo', 'Lograr A1c <7% antes de tratar los lípidos', 'Subir el HDL con niacina'],
      ans: 1,
      exp: 'Con TG >1 000 mg/dL el riesgo inmediato es la pancreatitis. Se corrigen las causas secundarias (suspender el alcohol, controlar la glucosa), se indica dieta muy baja en grasa y se inicia fenofibrato. Después se reevalúa el LDL y el riesgo cardiovascular.',
      why: ['El LDL importa después; con TG de 1 480 mg/dL el riesgo inmediato es la pancreatitis.', '', 'El icosapento reduce eventos con TG de 135 a 499 y alto riesgo; no trata una hipertrigliceridemia grave.', 'Controlar la glucosa ayuda a bajar los TG, pero esperar la meta de A1c lo deja expuesto a pancreatitis.', 'Subir el HDL con niacina no reduce eventos, y la niacina empeora la glucosa.'],
      ref: 'ESC/EAS 2019 · Endocrine Society hipertrigliceridemia' }),

    q({ id: 'smdl-07', dif: 1,
      stem: 'Mujer de 38 años con pápulas amarillas de base eritematosa en glúteos y codos que aparecieron en semanas. En el fondo de ojo los vasos retinianos se ven blanquecinos. ¿Qué espera encontrar en el laboratorio?',
      opts: ['LDL >300 mg/dL con TG normales', 'TG >1 000 mg/dL (quilomicronemia)', 'HDL <20 mg/dL con LDL normal', 'Lp(a) >180 mg/dL con LDL normal', 'Lipoproteína X con bilirrubina alta'],
      ans: 1,
      exp: 'Xantomas eruptivos + lipemia retinalis = hipertrigliceridemia grave por quilomicronemia (habitualmente TG >1 000 mg/dL). Busca DM descontrolada, alcohol y fármacos, y previene la pancreatitis.',
      why: ['El LDL muy alto da xantomas tendinosos y arco corneal, no xantomas eruptivos ni lipemia retinal.', '', 'Un HDL muy bajo aislado no produce xantomas eruptivos ni lipemia retinal.', 'La Lp(a) elevada aumenta el riesgo aterotrombótico, pero no da xantomas ni lipemia retinal.', 'La lipoproteína X de la colestasis da xantomas planos en palmas y párpados, no eruptivos ni lipemia retinal.'],
      ref: 'Endocrine Society hipertrigliceridemia 2012' }),

    q({ id: 'smdl-08', dif: 2,
      stem: 'Hombre de 29 años con LDL 268 mg/dL, xantomas en tendones de Aquiles y padre con IAM a los 44 años. ¿Diagnóstico y manejo?',
      opts: ['Dislipidemia por dieta; cambios de estilo de vida', 'Hipercolesterolemia familiar; estatina de alta intensidad', 'Hipertrigliceridemia familiar; fenofibrato 145 mg/día', 'Disbetalipoproteinemia; niacina de liberación prolongada', 'Hipercolesterolemia poligénica; diferir la estatina a los 40 años'],
      ans: 1,
      exp: 'LDL ≥190 + xantomas tendinosos + ECV prematura en un familiar de primer grado = hipercolesterolemia familiar (autosómica dominante). Es alto riesgo desde joven: estatina de alta intensidad, probablemente con ezetimiba y a menudo iPCSK9 para llegar a la meta. Hay que hacer tamizaje en cascada de la familia.',
      why: ['La dieta no explica un LDL de 268 mg/dL con xantomas tendinosos e IAM prematuro en el padre.', '', 'El problema es el LDL, no los TG, y los xantomas tendinosos apuntan a hipercolesterolemia familiar.', 'La disbetalipoproteinemia da xantomas palmares estriados y eleva el colesterol y los TG por igual.', 'Los xantomas tendinosos y el IAM prematuro del padre indican forma familiar, y diferir la estatina aumenta el daño acumulado.'],
      ref: 'ESC/EAS 2019' }),

    q({ id: 'smdl-09', dif: 1,
      stem: 'Mujer de 52 años con hipercolesterolemia nueva (LDL 210 mg/dL), fatiga, aumento de peso, estreñimiento y piel seca. Antes de iniciar estatina, ¿qué estudio pides?',
      opts: ['TSH y T4 libre', 'Cortisol sérico', 'Lipasa sérica', 'Prueba de embarazo', 'Albúmina y proteínas en orina'],
      ans: 0,
      exp: 'El hipotiroidismo es causa secundaria de LDL alto y además aumenta el riesgo de miopatía por estatinas. Corregirlo con levotiroxina puede normalizar o bajar mucho el LDL.',
      why: ['', 'El Cushing puede elevar los lípidos, pero la fatiga, el estreñimiento y la piel seca sugieren hipotiroidismo.', 'La lipasa se pide ante dolor abdominal con TG muy altos; no explica un LDL alto ni estos síntomas.', 'A los 52 años un embarazo es improbable, y la piel seca, el estreñimiento y la fatiga con LDL alto sugieren hipotiroidismo.', 'El síndrome nefrótico eleva el LDL, pero cursaría con edema; estos síntomas apuntan a hipotiroidismo.'],
      ref: 'ESC/EAS 2019' }),

    q({ id: 'smdl-10', dif: 1,
      stem: '¿Cuál es el mecanismo de acción de la ezetimiba?',
      opts: ['Inhibe la HMG-CoA reductasa hepática', 'Bloquea NPC1L1 en el enterocito', 'Inhibe la PCSK9 circulante', 'Activa PPAR-α en el hígado', 'Secuestra ácidos biliares en el intestino'],
      ans: 1,
      exp: 'La ezetimiba bloquea la proteína NPC1L1 en el borde en cepillo del enterocito y reduce la absorción intestinal de colesterol. Baja el LDL ~20–25% y redujo eventos sumada a estatina (IMPROVE-IT).',
      why: ['La inhibición de la HMG-CoA reductasa es el mecanismo de las estatinas, no de la ezetimiba.', '', 'Inhibir la PCSK9 es el mecanismo de evolocumab y alirocumab; el inclisirán bloquea su síntesis.', 'Activar PPAR-α es el mecanismo de los fibratos, que bajan sobre todo los triglicéridos.', 'Secuestrar ácidos biliares en el intestino es el mecanismo de la colestiramina y el colesevelam.'],
      ref: 'Cannon CP, et al. IMPROVE-IT, NEJM 2015' }),

    q({ id: 'smdl-11', dif: 2,
      stem: 'Hombre de 64 años con IAM hace 1 año y EVC hace 6 meses. Toma rosuvastatina 40 mg y ezetimiba 10 mg con buen apego. LDL 78 mg/dL. ¿Siguiente paso?',
      opts: ['Mantener el tratamiento y repetir LDL en 1 año', 'Agregar evolocumab 140 mg c/2 semanas', 'Cambiar a simvastatina 80 mg/día', 'Agregar gemfibrozilo 600 mg c/12 h', 'Agregar icosapento de etilo 2 g c/12 h'],
      ans: 1,
      exp: 'Muy alto riesgo (dos eventos) fuera de meta pese a estatina máxima + ezetimiba → iPCSK9 (evolocumab o alirocumab). Con eventos recurrentes en 2 años incluso se puede buscar LDL <40 mg/dL.',
      why: ['Su meta es LDL <55 mg/dL, o <40 por eventos recurrentes; con 78 mg/dL está fuera de meta.', '', 'La simvastatina 80 mg es menos potente que la rosuvastatina 40 mg y da más miopatía.', 'El gemfibrozilo no baja el LDL de forma relevante y con estatina aumenta la miopatía.', 'El icosapento se indica por TG persistentes de 135 a 499 mg/dL; aquí el objetivo es bajar el LDL.'],
      ref: 'ESC/EAS 2019' }),

    q({ id: 'smdl-12', dif: 3,
      stem: 'Hombre de 66 años con cardiopatía isquémica, en atorvastatina 80 mg. LDL 48 mg/dL, TG 228 mg/dL. ¿Qué fármaco demostró reducir eventos en este escenario?',
      opts: ['Fenofibrato 145 mg/día', 'Niacina de liberación prolongada 2 g/día', 'Icosapento de etilo 2 g c/12 h', 'Omega-3 EPA+DHA 1 g/día', 'Ácido bempedoico 180 mg/día'],
      ans: 2,
      exp: 'REDUCE-IT: en pacientes con ECV o DM con factores de riesgo y TG 135–499 mg/dL pese a estatina, el icosapento de etilo (EPA purificado 2 g c/12 h) redujo eventos cardiovasculares. Las mezclas de omega-3 y los fibratos no lo demostraron sobre la estatina.',
      why: ['Agregado a estatina, el fenofibrato no redujo eventos cardiovasculares de forma consistente (ACCORD-Lipid).', 'Agregada a estatina no redujo eventos (AIM-HIGH, HPS2-THRIVE) y tiene muchos efectos adversos.', '', 'Las mezclas de EPA y DHA a dosis bajas no mostraron beneficio cardiovascular.', 'Redujo eventos en intolerantes a estatinas; él tolera atorvastatina 80 mg y tiene el LDL en meta.'],
      ref: 'Bhatt DL, et al. REDUCE-IT, NEJM 2019' }),

    q({ id: 'smdl-13', dif: 1,
      stem: 'Colesterol total 220 mg/dL, HDL 40 mg/dL, triglicéridos 200 mg/dL. ¿LDL calculado por Friedewald?',
      opts: ['80 mg/dL', '100 mg/dL', '140 mg/dL', '180 mg/dL', 'No se puede calcular con estos TG'],
      ans: 2,
      exp: 'LDL = CT − HDL − TG/5 = 220 − 40 − 40 = 140 mg/dL. Solo es válida con TG <400 mg/dL; si son mayores, se pide LDL directo.',
      why: ['Restaste TG/2 en lugar de TG/5: 220 − 40 − 100 da 80, que no es la fórmula.', 'Restaste TG/2.5 en lugar de TG/5: 220 − 40 − 80 da 100, que no es la fórmula.', '', 'Es el colesterol no-HDL (CT − HDL); te faltó restar los TG/5.', 'Friedewald es válida mientras los TG sean <400 mg/dL; con 200 sí se puede calcular.'],
      ref: 'Friedewald WT, et al. Clin Chem 1972' }),

    q({ id: 'smdl-14', dif: 2,
      stem: 'Mujer de 31 años con hipercolesterolemia familiar en rosuvastatina 20 mg y ezetimiba. Planea embarazarse en los próximos meses. ¿Qué le indicas?',
      opts: ['Continuar ambos fármacos durante el embarazo', 'Suspender estatina y ezetimiba antes de concebir', 'Cambiar a evolocumab y mantenerlo durante el embarazo', 'Cambiar la estatina por fenofibrato antes de concebir', 'Suspender la ezetimiba y continuar la rosuvastatina'],
      ans: 1,
      exp: 'Las estatinas están contraindicadas en el embarazo y la lactancia. Se suspenden antes de buscar el embarazo. Si hace falta, se usan secuestradores de ácidos biliares, que no se absorben, y en hipercolesterolemia homocigota o muy grave, aféresis de LDL.',
      why: ['Las estatinas se suspenden antes de la concepción y no se usan en el embarazo ni en la lactancia.', '', 'No hay datos suficientes de seguridad de los iPCSK9 en el embarazo, así que no se recomiendan.', 'El fenofibrato no es tratamiento del LDL y tampoco se recomienda en el embarazo.', 'La estatina es justamente el fármaco que debe suspenderse antes de buscar el embarazo.'],
      ref: 'ESC/EAS 2019' }),

    q({ id: 'smdl-15', dif: 1,
      stem: 'Hombre de 45 años con síndrome metabólico (cintura 108 cm, TG 190, HDL 36, glucosa 108). ¿Qué intervención mejora más componentes a la vez?',
      opts: ['Metformina 850 mg c/12 h por la glucosa de 108', 'Estatina de intensidad moderada por el HDL bajo', 'Bajar 7–10% del peso con dieta y ejercicio', 'Fenofibrato 145 mg/día por los TG de 190', 'Orlistat 120 mg con cada comida como primera línea'],
      ans: 2,
      exp: 'Bajar 7–10% del peso con dieta y ≥150 min/semana de ejercicio mejora la cintura, los TG, el HDL, la PA y la glucosa al mismo tiempo, y reduce la progresión a DM2 (DPP). Los fármacos se agregan según cada componente y el riesgo cardiovascular.',
      why: ['La metformina se considera en prediabetes con IMC ≥35, menores de 60 años o DMG previa, y mejora sobre todo la glucosa.', 'La estatina se decide por el LDL y el riesgo cardiovascular, y casi no modifica la cintura, la glucosa ni la PA.', '', 'El fenofibrato actúa sobre los TG y no mejora la cintura, la glucosa ni la PA.', 'El orlistat tiene un efecto modesto en el peso y no es la primera línea frente a dieta y ejercicio.'],
      ref: 'ADA 2026 secc. 3 · AHA 2009' }),

    q({ id: 'smdl-16', dif: 2,
      stem: 'Hombre de 61 años con IAM hace 2 años. Tuvo mialgias intensas con atorvastatina, rosuvastatina y pravastatina a dosis bajas (CK y TSH normales). Toma ezetimiba; LDL 118 mg/dL. Prefiere un tratamiento oral. ¿Qué agregas?',
      opts: ['Gemfibrozilo', 'Ácido bempedoico', 'Niacina', 'Omega-3 a dosis bajas', 'Inclisirán'],
      ans: 1,
      exp: 'El ácido bempedoico inhibe la ATP-citrato liasa, un paso antes de la HMG-CoA reductasa. Es un profármaco que se activa en el hígado y no en el músculo, por eso no da mialgias. En intolerantes a estatinas redujo eventos cardiovasculares (CLEAR Outcomes). Si aún no llega a la meta, iPCSK9. Vigila ácido úrico (gota) y colelitiasis.',
      why: ['El gemfibrozilo baja los TG, casi no baja el LDL y no reduce eventos en este contexto.', '', 'La niacina no reduce eventos y da bochornos, hiperglucemia e hiperuricemia.', 'Los omega-3 a dosis bajas no bajan el LDL ni reducen eventos cardiovasculares.', 'El inclisirán baja mucho el LDL, pero se aplica por vía subcutánea y el paciente prefiere un tratamiento oral.'],
      ref: 'Nissen SE, et al. CLEAR Outcomes, NEJM 2023 · ESC/EAS 2025' }),

    q({ id: 'smdl-17', dif: 2,
      stem: 'Mujer de 67 años con ERC G4 (TFG 26 mL/min/1.73 m²) por nefropatía hipertensiva. Sin DM ni ECV conocida; no está en diálisis. LDL 118 mg/dL sin tratamiento. Según la ESC/EAS, ¿cuál es su meta de LDL?',
      opts: ['<116 mg/dL', '<100 mg/dL', '<70 mg/dL y reducción ≥50%', '<55 mg/dL y reducción ≥50%', 'No necesita meta: la ERC no cambia el riesgo'],
      ans: 3,
      exp: 'ERC con TFG <30 = muy alto riesgo (TFG 30–59 = alto). Meta: LDL <55 mg/dL y reducción ≥50%; inicia estatina, sola o con ezetimiba. Si ya estuviera en diálisis y sin ECV, no se inicia una estatina de novo, pero se continúa si ya la tomaba.',
      why: ['Es la meta de riesgo bajo; una TFG menor de 30 coloca a la paciente en muy alto riesgo.', 'Es la meta de riesgo moderado; la ERC avanzada la sube directamente a muy alto riesgo.', 'Sería la meta con TFG de 30 a 59 (alto riesgo); con TFG de 26 el riesgo es muy alto.', '', 'La ERC avanzada es uno de los equivalentes de riesgo más fuertes: con TFG <30 es muy alto riesgo.'],
      ref: 'ESC/EAS dislipidemias 2019' }),

    q({ id: 'smdl-18', dif: 3,
      stem: 'Hombre de 56 años con DM2 de 12 años e HTA, alto riesgo (meta LDL <70). En atorvastatina 80 mg: colesterol total 160, HDL 30, TG 350 mg/dL; LDL calculado 60 mg/dL. ¿Cómo interpretas su control?',
      opts: ['En meta: el LDL calculado de 60 es <70', 'Fuera de meta: el no-HDL es 130 (meta <100)', 'No valorable: Friedewald no sirve con TG de 350', 'Fuera de meta: el HDL es 30 y su meta es >40', 'En meta: el colesterol total es menor de 200'],
      ans: 1,
      exp: 'Con TG altos, el LDL calculado subestima las partículas aterogénicas (remanentes de VLDL). La meta secundaria es el colesterol no-HDL (CT − HDL = 130), cuya meta es la del LDL + 30: <100 en alto riesgo (<85 en muy alto). Refuerza el estilo de vida y la glucosa y agrega ezetimiba; si los TG persisten con DM o ECV, considera icosapento de etilo.',
      why: ['Con TG altos el LDL calculado subestima las partículas aterogénicas; hay que revisar el no-HDL.', '', 'Con TG <400 Friedewald sí se calcula, y el no-HDL no depende de ella: aquí es 130 y está fuera de meta.', 'El HDL no es meta de tratamiento: subirlo con fármacos no reduce eventos cardiovasculares.', 'El colesterol total no es meta de tratamiento; con TG altos se usa el colesterol no-HDL.'],
      ref: 'ESC/EAS dislipidemias 2019' }),

    q({ id: 'smdl-19', dif: 2,
      stem: 'Mujer de 52 años con DM2, IMC 33 y esteatosis hepática por ultrasonido (MASLD). ALT 68 U/L (1.7 veces el límite). LDL 162 mg/dL. Otro médico no le dio estatina “por el hígado”. ¿Qué haces?',
      opts: ['Evitar la estatina mientras la ALT esté elevada', 'Iniciar estatina; la MASLD no la contraindica', 'Usar fenofibrato en lugar de la estatina', 'Diferir la estatina hasta que baje de peso', 'Pedir biopsia hepática antes de cualquier hipolipemiante'],
      ans: 1,
      exp: 'Las personas con hígado graso metabólico tienen alto riesgo cardiovascular, y las estatinas son seguras en ellas. Una ALT menor de 3 veces el límite no contraindica la estatina. Solo se evita en hepatopatía descompensada o falla hepática aguda.',
      why: ['Una ALT menor de 3 veces el límite no contraindica la estatina, y negarla deja sin protección a una paciente de alto riesgo.', '', 'El fenofibrato baja TG, no es tratamiento del LDL y no da la protección cardiovascular de la estatina.', 'Retrasar la estatina pospone un tratamiento con beneficio demostrado en una paciente de alto riesgo.', 'No hace falta biopsia hepática para iniciar una estatina; la MASLD es compatible con su uso.'],
      ref: 'ESC/EAS 2019 · AASLD MASLD 2023' }),

    q({ id: 'smdl-20', dif: 3,
      stem: 'Hombre de 55 años, no fumador, sin DM. LDL 138 mg/dL, PA 128/80. Riesgo a 10 años de ECV aterosclerótica: 9% (intermedio). Duda si tomar estatina. Calcio coronario (CAC): 0. Según la ACC/AHA 2018, ¿qué es razonable?',
      opts: ['Iniciar atorvastatina 40–80 mg (alta intensidad)', 'Diferir la estatina; repetir CAC en 5–10 años', 'Iniciar un iPCSK9 por el LDL de 138', 'Iniciar ezetimiba 10 mg/día como monoterapia', 'Pedir coronariografía por el riesgo intermedio'],
      ans: 1,
      exp: 'En riesgo intermedio (7.5% a <20%) con decisión dudosa, la ACC/AHA usa el calcio coronario: con CAC = 0 es razonable diferir la estatina (salvo DM, tabaquismo o historia familiar de ECV prematura), reforzar el estilo de vida y repetir el CAC en 5–10 años; CAC 1–99 favorece la estatina, sobre todo desde los 55 años; CAC ≥100 la indica. La ESC usa SCORE2 y el CAC solo para reclasificar.',
      why: ['Con CAC 0 y riesgo intermedio no está indicada; además, en riesgo intermedio se empieza con intensidad moderada.', '', 'Los iPCSK9 no se usan en prevención primaria de riesgo intermedio; se reservan para ECV o hipercolesterolemia familiar fuera de meta.', 'La ezetimiba sola no es tratamiento inicial en prevención primaria; se agrega a una estatina.', 'Sin síntomas ni prueba de isquemia positiva, la coronariografía no está indicada para estratificar.'],
      ref: 'Grundy SM, et al. ACC/AHA colesterol 2018' }),
    { topic: 'smdl', subj: 'endo', id: 'smdl-21', dif: 3, stem: 'Hombre de 59 años con IAM hace 3 meses tratado con angioplastia. Antes del evento, sin tratamiento, su LDL era de 150 mg/dL. Desde el alta toma atorvastatina 80 mg/día con buen apego y sin mialgias. Hoy: LDL 64 mg/dL, HDL 42 mg/dL, TG 138 mg/dL, ALT normal. Está contento porque su LDL “bajó más de la mitad”. ¿Cuál es la conducta más adecuada?', opts: ['Mantener la misma dosis: ya cumple su meta', 'Agregar evolocumab 140 mg c/2 semanas', 'Cambiar a rosuvastatina 40 mg/día', 'Agregar fenofibrato 145 mg/día', 'Agregar ezetimiba 10 mg/día'], ans: 4,
      exp: 'Con IAM previo es de muy alto riesgo: la meta ESC/EAS tiene dos condiciones, LDL <55 mg/dL y reducción ≥50 % de la basal. Cumple la reducción (57 %) pero no la cifra (64). Ya está en estatina de alta intensidad a dosis máxima, así que el siguiente escalón es ezetimiba, que baja otro 20–25 % y redujo eventos (IMPROVE-IT).', why: ['Bajó 57 %, pero en muy alto riesgo la meta exige además LDL menor de 55 mg/dL, y 64 todavía no la cumple.', 'El iPCSK9 es el tercer escalón: se agrega si no llega a la meta con estatina a dosis máxima más ezetimiba.', 'Atorvastatina 80 mg ya es de alta intensidad; cambiar a otra estatina de alta intensidad apenas modifica el LDL.', 'Sus TG de 138 mg/dL son normales; el fenofibrato no está indicado y no redujo eventos sumado a estatina.', ''], ref: 'ESC/EAS 2019 · Cannon CP, et al. IMPROVE-IT, NEJM 2015' },
    { topic: 'smdl', subj: 'endo', id: 'smdl-22', dif: 2, stem: 'Mujer de 50 años con DM2 y obesidad, sin ECV. Perfil de lípidos tras 12 h de ayuno: colesterol total 248 mg/dL, HDL 34 mg/dL, TG 460 mg/dL. No tiene dolor abdominal ni xantomas. Para decidir la intensidad de la estatina necesitas conocer su colesterol LDL. ¿Qué haces?', opts: ['Usar el LDL por Friedewald: 122 mg/dL', 'Tomar el no-HDL como LDL: 214 mg/dL', 'Medir el LDL directo en el laboratorio', 'Repetir el perfil sin ayuno y recalcular', 'Iniciar fenofibrato y calcular el LDL después'], ans: 2,
      exp: 'Friedewald (CT − HDL − TG/5) supone que la VLDL tiene una proporción fija de triglicéridos y colesterol; con TG ≥400 mg/dL ese supuesto falla y el LDL calculado sale falsamente bajo. Por eso se pide LDL directo. Con TG altos, el colesterol no-HDL (meta = LDL + 30) también ayuda a valorar el riesgo.', why: ['La fórmula de Friedewald no es válida con TG de 400 mg/dL o más; aquí subestimaría el LDL real.', 'El no-HDL incluye el colesterol de VLDL y remanentes; es útil como meta secundaria, pero no es el LDL.', '', 'Sin ayuno los triglicéridos suelen subir más, así que la fórmula seguiría siendo inválida.', 'Con TG menores de 500 mg/dL la prioridad es la estatina, no el fibrato, y retrasar el dato del LDL solo demora el tratamiento.'], ref: 'ESC/EAS 2019 · Friedewald WT, et al. Clin Chem 1972' },
    { topic: 'smdl', subj: 'endo', id: 'smdl-23', dif: 2, stem: 'Hombre de 67 años con IAM previo que toma simvastatina 40 mg/día desde hace 3 años sin molestias. Hace 5 días inició claritromicina 500 mg c/12 h por neumonía. Ahora tiene mialgias intensas en los muslos, debilidad proximal y orina oscura. CK 18 000 U/L, Cr 1.9 mg/dL (basal 1.0), TSH 2.1 mUI/L. ¿Qué mecanismo explica su cuadro?', opts: ['Toxicidad muscular directa del macrólido', 'Inhibición del CYP3A4 que eleva la simvastatina', 'Inhibición de la glucuronidación de la estatina', 'Miopatía autoinmune con anticuerpos anti-HMGCR', 'Hipotiroidismo que reduce la depuración de estatina'], ans: 1,
      exp: 'Mialgias, orina oscura, CK de 18 000 U/L y lesión renal 5 días después de agregar claritromicina: rabdomiólisis por interacción. La simvastatina (igual que lovastatina y atorvastatina) se metaboliza por CYP3A4; macrólidos, azoles y ciclosporina lo inhiben y disparan sus niveles. Se suspende la estatina y, si se necesita antibiótico, se elige uno sin esa interacción.', why: ['La claritromicina sola rara vez daña el músculo; el problema es que eleva los niveles de la estatina que ya tomaba.', '', 'Ese es el mecanismo del gemfibrozilo, que bloquea la glucuronidación de la estatina; la claritromicina actúa sobre el CYP3A4.', 'La miopatía autoinmune anti-HMGCR es rara, progresa pese a suspender la estatina y no se explica por un fármaco recién agregado.', 'Su TSH es normal, así que el hipotiroidismo no explica el cuadro, aunque sí aumenta el riesgo de miopatía.'], ref: 'ESC/EAS 2019 · EAS consensus SAMS 2015' },
    { topic: 'smdl', subj: 'endo', id: 'smdl-24', dif: 3, stem: 'Mujer de 47 años acude a revisión. Padece HTA y toma enalapril 10 mg/día; hoy su PA es 122/76 mmHg. No usa otros fármacos. Cintura 94 cm, TG 132 mg/dL, HDL 47 mg/dL, glucemia basal 94 mg/dL. Ella piensa que no cumple el diagnóstico porque su presión ya está controlada. ¿Cómo interpretas sus datos para el diagnóstico de síndrome metabólico (definición armonizada de 2009)?', opts: ['No: solo cumple cintura y HDL; la PA ya está en meta', 'No: solo cumple cintura; HDL de 47 es normal en mujer', 'Sí: cumple cintura, HDL y triglicéridos', 'Sí: cumple cintura, HDL y PA por estar tratada', 'Sí: cumple cintura, PA tratada y glucosa'], ans: 3,
      exp: 'Necesita 3 de 5. La cintura de 94 cm cumple con cualquier umbral femenino (≥88 o ≥80 cm); el HDL de 47 es bajo porque en mujeres el corte es <50 mg/dL; y la PA cuenta porque toma antihipertensivo, aunque hoy esté en 122/76. TG y glucosa son normales. Son tres criterios: tiene síndrome metabólico.', why: ['Si recibe tratamiento antihipertensivo, el criterio de presión arterial cuenta aunque la cifra actual esté en meta.', 'En mujeres el HDL cuenta como bajo si es menor de 50 mg/dL, así que 47 sí cumple el criterio.', 'Sus TG de 132 mg/dL no llegan al umbral de 150 mg/dL, así que ese criterio no se cumple.', '', 'La glucosa en ayuno de 94 mg/dL no llega al umbral de 100 mg/dL; el tercer criterio es el HDL bajo.'], ref: 'Alberti KG, et al. Circulation 2009' }
  ],

  cases: [
    { id: 'g-smdl', topic: 'smdl', subj: 'endo',
      title: 'Los triglicéridos de don Héctor', place: 'Consulta externa',
      patient: { name: 'Héctor', age: 48, sex: 'H', skin: '#C98B62', hair: '#3A2A1E', gown: '#9AD18B' },
      intro: 'Taxista con DM2 desde hace 11 años, HTA y obesidad. Bebe cerveza a diario. Viene a revisar unos análisis que le pidieron en el trabajo.',
      extra: { label: 'TG', unit: 'mg/dL' },
      start: { FC: 84, PAS: 142, PAD: 88, SpO2: 97, FR: 16, X: 1620 },
      nodes: [
        { tag: 'Consulta 1', ecg: 'normal',
          text: 'Asintomático. TG 1 620 mg/dL, A1c 10.4%. El LDL no se pudo calcular.',
          q: '¿Qué es lo prioritario?',
          A: { t: 'Prevenir pancreatitis: cero alcohol, dieta muy baja en grasa, control glucémico y fenofibrato', ok: true, res: 'Le explicas el riesgo de pancreatitis. Ajustas su tratamiento de la diabetes e inicias fenofibrato.', vit: { X: 640 } },
          B: { t: 'Reducir riesgo cardiovascular: atorvastatina 40 mg y perfil de lípidos en 3 meses', ok: false, res: 'La estatina baja poco los TG. A los 2 meses llega a urgencias con pancreatitis por hipertrigliceridemia.', vit: { X: 1900 } },
          why: 'Con TG muy altos (>880 ESC, ≥500 ACC/AHA) el riesgo inmediato es la pancreatitis: corregir causas secundarias y fenofibrato.' },
        { tag: 'Consulta 2', ecg: 'normal', vit: { X: 640 },
          text: 'Trae una receta de otro médico: simvastatina 40 mg más gemfibrozilo 600 mg c/12 h.',
          q: '¿Qué ajustas?',
          A: { t: 'Cambiar la simvastatina por atorvastatina 40 mg y mantener el gemfibrozilo', ok: false, res: 'El gemfibrozilo también eleva la atorvastatina: a las 3 semanas tiene mialgias intensas y orina oscura, CK 18 000.' },
          B: { t: 'Suspender el gemfibrozilo y usar fenofibrato si se necesita fibrato con estatina', ok: true, res: 'Reorganizas su receta para evitar la interacción.' },
          why: 'El gemfibrozilo aumenta mucho los niveles de estatina: riesgo de rabdomiólisis. Con estatina, el fibrato de elección es el fenofibrato.' },
        { tag: '3 meses después', ecg: 'normal', vit: { PAS: 134, PAD: 82, X: 260 },
          text: 'Dejó la cerveza. TG 260, LDL 146 mg/dL, A1c 7.6%. Sin ECV ni daño a órgano blanco, pero con DM2 de 11 años, HTA, obesidad y dislipidemia.',
          q: '¿Qué meta de LDL tiene y qué indicas?',
          A: { t: 'Muy alto riesgo: LDL <55 y ↓ ≥50%; atorvastatina 80 mg', ok: true, res: 'Inicias atorvastatina 80 mg y citas en 6 semanas con perfil de lípidos.' },
          B: { t: 'Alto riesgo por DM de >10 años: LDL <70 y ↓ ≥50%; atorvastatina 40 mg', ok: false, res: 'Subestimaste su riesgo: la DM de más de 10 años ya es alto riesgo, y con 3 factores mayores es muy alto.' },
          why: 'ESC/EAS: DM con daño a órgano blanco o con ≥3 factores de riesgo mayores (HTA, obesidad, dislipidemia, tabaquismo, edad) = muy alto riesgo → LDL <55 mg/dL y reducción ≥50%. Aun sin esos factores, una DM de ≥10 años ya sería alto riesgo (<70).' },
        { tag: '6 semanas después', ecg: 'normal', vit: { X: 190 },
          text: 'En atorvastatina 80 mg. LDL 68 mg/dL (bajó 53%). Sin mialgias.',
          q: '¿Siguiente paso?',
          A: { t: 'Agregar ezetimiba 10 mg a la atorvastatina 80 mg', ok: true, res: 'Con la ezetimiba su LDL baja a 52 mg/dL: en meta.' },
          B: { t: 'Mantener atorvastatina 80 mg sola, porque ya bajó ≥50%', ok: false, res: 'Cumplió la reducción ≥50%, pero no la meta: con LDL 68 sigue por arriba de 55 mg/dL.' },
          why: 'En muy alto riesgo se necesitan las dos metas: LDL <55 mg/dL y ↓ ≥50%. Escalera: estatina de alta intensidad a dosis máxima → ezetimiba → iPCSK9.' }
      ] }
  ]
};
