// Tema 32 · Cetoacidosis diabética y estado hiperglucémico hiperosmolar (Endocrinología, semana 5)
const T = { topic: 'cad', subj: 'endo' };
const q = (o) => ({ ...T, ...o });
const ENDO = { short: 'De tu Guía Endocrino', vs: 'tu guía', name: 'Guía Endocrino · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1ng1BpGOd1JywQaChMt0YWLQIRemXzi5hyUV_XVmYpsM/edit' };

export default {
  lessons: {
    cad: {
      hook: 'Las dos urgencias hiperglucémicas: la cetoacidosis (falta TODA la insulina: cetonas y acidosis en horas) y el estado hiperosmolar (queda algo de insulina: glucosa altísima y deshidratación en días). El tratamiento es el mismo esqueleto: líquidos, potasio, insulina.',
      yt: 'diabetic ketoacidosis hyperosmolar hyperglycemic state management',
      nn: [],
      video: [
        { ch: 'Dos urgencias, un mecanismo', sc: [
          { v: { k: 'title', t: 'Cetoacidosis y estado hiperosmolar', s: 'Semana 5 · Endocrinología' },
            say: 'Semana cinco de endocrino: la cetoacidosis diabética y el estado hiperglucémico hiperosmolar. Vas a ver de dónde sale cada síntoma, y por qué el orden del tratamiento es líquidos, potasio e insulina. Vamos con una paciente.' },
          { v: { k: 'case', t: 'Vómito y respiración profunda', p: { name: 'Fernanda', age: 19, sex: 'M', skin: '#E2B08A', hair: '#2A1A12', gown: '#B48CFF' }, text: 'DM1 desde los 12 años. Dos días con gastroenteritis; dejó de ponerse insulina porque no comía. Vómito, dolor abdominal, respiración profunda, aliento a manzana.', vit: { Glu: '486', pH: '7.08', HCO3: '7', K: '5.4' } },
            say: 'Fernanda tiene diecinueve años y diabetes tipo uno. Lleva dos días con gastroenteritis y dejó de ponerse insulina porque no comía. Ahora vomita, le duele el abdomen, respira profundo y su aliento huele a manzana. Su glucosa es de cuatrocientos ochenta y seis, el pH de siete punto cero ocho, el bicarbonato de siete y el potasio de cinco punto cuatro.' },
          { v: { k: 'mech', t: 'Sin insulina: de la falta a los síntomas',
              nodes: [{ id: 'ins', l: 'Sin insulina', ic: 'insulin', st: 'down', at: [0, 1] }, { id: 'lip', l: 'Lipólisis', ic: 'fat', st: 'up', at: [1, 0] },
                { id: 'cet', l: 'Cetonas', ic: 'acid', st: 'bad', at: [2, 0] }, { id: 'kus', l: 'Kussmaul', ic: 'lung', st: 'up', at: [2, 1] },
                { id: 'glu', l: 'Glucosa 486', ic: 'glucose', st: 'up', at: [1, 2] }],
              links: [['ins', 'lip'], ['lip', 'cet'], ['cet', 'kus'], ['ins', 'glu']],
              beats: ['ins', 'lip', 'cet', 'kus', 'glu'],
              block: { at: 'lip', by: 'Insulina IV', ic: 'syringe' } },
            say: 'Sin insulina, y con el glucagón alto, el cuerpo de Fernanda cree que está en ayuno total. La grasa se rompe sin freno, es la lipólisis, y manda ácidos grasos al hígado. El hígado los convierte en cetonas, que son ácidos: gastan el bicarbonato y abren la brecha aniónica. Para compensar respira hondo y rápido y tira dióxido de carbono: la respiración de Kussmaul; la acetona le da el aliento a manzana. Mientras, la glucosa no entra a las células y el hígado fabrica más: llega a cuatrocientos ochenta y seis. La insulina en infusión frena la lipólisis y apaga la fábrica de cetonas.' },
          { v: { k: 'organ', t: 'El riñón de Fernanda: agua y potasio', scale: 1, ids: ['right-kidney', 'left-kidney', 'right-renal-artery'],
              ls: ['Glucosa arrastra agua', 'Se van K, fósforo y Mg', 'Poca sangre: creatinina ↑'] },
            say: 'Ahora sigue esa glucosa hasta los riñones de Fernanda. Es tanta que el túbulo ya no la recupera, y se va por la orina arrastrando agua: es la diuresis osmótica. Con el agua se van también el potasio, el fósforo y el magnesio. Al riñón le llega poca sangre y la creatinina sube: por eso el primer paso del tratamiento son los líquidos.' },
          { v: { k: 'vs', a: 'Cetoacidosis', b: 'Hiperosmolar', rows: [['Déficit de insulina', 'Absoluto', 'Relativo'], ['Típica de', 'DM1 (puede ser el debut)', 'DM2, adulto mayor'], ['Evolución', 'Horas', 'Días'], ['Lo que domina', 'Cetonas y acidosis', 'Deshidratación e hiperosmolaridad']] },
            say: 'La cetoacidosis se arma en horas y es típica de la diabetes tipo uno, y a veces es su debut. En el estado hiperosmolar, típico del adulto mayor con tipo dos, queda un poco de insulina. Alcanza para frenar las cetonas, pero no la glucosa: casi no hay acidosis. En cambio, durante días la glucosuria lo deshidrata y lo vuelve hiperosmolar, hasta la confusión.' },
          { v: { k: 'list', t: 'Desencadenantes', items: ['Insulina omitida: la #1 en CAD', 'Infección: neumonía, IVU', 'Infarto, EVC, pancreatitis', 'Fármacos: esteroides, tiazidas, iSGLT2', 'Embarazo, alcohol, cocaína'] },
            say: 'Los desencadenantes: omitir la insulina, la causa número uno de cetoacidosis, como Fernanda. Las infecciones, sobre todo neumonía e infección urinaria. Infarto, evento vascular y pancreatitis. Fármacos como esteroides, tiazidas e inhibidores de SGLT dos. Y embarazo, alcohol y cocaína.' }
        ] },
        { ch: 'Diagnóstico', sc: [
          { v: { k: 'vs', a: 'Cetoacidosis', b: 'Estado hiperosmolar', rows: [['Glucosa', '200 o más', '600 o más'], ['Cetonas (BHB)', '3 mmol/L o más', 'Menos de 3'], ['pH / HCO3', 'pH menor de 7.3 o HCO3 menor de 18', 'pH 7.3 o más'], ['Osmolaridad efectiva', 'Variable', 'Más de 300'], ['Mente', 'Alerta o somnoliento', 'Confusión a coma']] },
            say: 'Los criterios del consenso de dos mil veinticuatro. Cetoacidosis: glucosa de doscientos o más, beta hidroxibutirato de tres o más y pH menor de siete punto tres o bicarbonato menor de dieciocho. Estado hiperosmolar: glucosa de seiscientos o más, osmolaridad efectiva mayor de trescientos, sin acidosis importante, y alteración mental que se correlaciona con la osmolaridad.' },
          { v: { k: 'range', t: 'Bicarbonato: ¿qué tan grave?', unit: 'mEq/L', min: 0, max: 30,
              bands: [[10, 'CAD grave', 'bad'], [18, 'Cetoacidosis', 'warn'], [22, 'Bajo', 'info'], [30, 'Normal', 'ok']],
              stops: [24, 14, 7], at: [0, 1, 2] },
            say: 'El bicarbonato normal anda entre veintidós y veintiséis. Menos de dieciocho, con cetonas y glucosa alta, ya es cetoacidosis. Es grave con menos de diez, con pH menor de siete o con estupor. Fernanda tiene siete: aunque su pH no baja de siete, su cetoacidosis es grave.' },
          { v: { k: 'list', t: 'Cálculos que preguntan', items: ['Brecha aniónica: Na − (Cl + HCO3), normal 12', 'Na corregido: + 1.6 por cada 100 de glucosa arriba de 100', 'Osm efectiva: 2 × Na + glucosa / 18'] },
            say: 'Tres cálculos. La brecha aniónica: sodio menos la suma de cloro y bicarbonato, normal alrededor de doce. El sodio corregido: suma uno punto seis por cada cien de glucosa arriba de cien, porque la glucosa jala agua y diluye el sodio. Y la osmolaridad efectiva: dos veces el sodio más la glucosa entre dieciocho.' },
          { v: { k: 'tip', kind: 'pearl', t: 'CAD euglucémica: con iSGLT2, embarazo o ayuno puede haber cetoacidosis con glucosa menor de 250. Mide cetonas.' },
            say: 'Perla: con inhibidores de SGLT dos, en el embarazo o en ayuno prolongado puede haber cetoacidosis con glucosa menor de doscientos cincuenta. Si hay acidosis con brecha alta, mide cetonas aunque la glucosa no impresione.' },
          { v: { k: 'quiz', q: 'Fernanda: Na 132, Cl 98, HCO3 7. ¿Brecha aniónica?', opts: ['12', '27', '39'], a: 1 },
            say: 'Pausa. Fernanda tiene sodio de ciento treinta y dos, cloro de noventa y ocho y bicarbonato de siete. ¿Cuál es su brecha aniónica?',
            exp: 'Veintisiete: ciento treinta y dos menos ciento cinco. Es una acidosis metabólica con brecha aniónica alta por cetonas.' }
        ] },
        { ch: 'El tratamiento en orden', sc: [
          { v: { k: 'flow', t: 'Orden', steps: ['1. Líquidos: 1 a 1.5 L la 1a hora', '2. Potasio: revisar ANTES de la insulina', '3. Insulina regular IV 0.1 U/kg/h', '4. Glucosa menor de 250: agregar dextrosa', '5. Buscar el desencadenante'] },
            say: 'El orden: primero líquidos, uno a uno y medio litros en la primera hora. Segundo, revisa el potasio antes de la insulina. Tercero, insulina regular intravenosa a cero punto uno unidades por kilo por hora. Cuarto, cuando la glucosa baje de doscientos cincuenta, agrega dextrosa. Y siempre busca el desencadenante.' },
          { v: { k: 'tip', kind: 'trap', t: 'El K sérico alto en CAD engaña: el potasio corporal total está bajo. Al dar insulina se desploma.' },
            say: 'Trampa: el potasio de Fernanda es de cinco punto cuatro, y aun así le falta potasio. ¿Cómo puede estar alto y vacío al mismo tiempo?' },
          { v: { k: 'mech', t: 'Potasio: alto por fuera, vacío por dentro',
              nodes: [{ id: 'sin', l: 'Sin insulina', ic: 'insulin', st: 'down', at: [0, 0] }, { id: 'aci', l: 'Osm y acidosis', ic: 'acid', st: 'bad', at: [0, 1] },
                { id: 'sal', l: 'K sale', ic: 'cell', st: 'up', at: [1, 0] }, { id: 'ser', l: 'K sérico 5.4', ic: 'k', st: 'up', at: [2, 0] },
                { id: 'ori', l: 'Orina y vómito', ic: 'kidney', at: [1, 2] }, { id: 'tot', l: 'K total bajo', ic: 'k', st: 'down', at: [2, 2] }],
              links: [['sin', 'sal'], ['aci', 'sal'], ['sal', 'ser'], ['ori', 'tot']],
              beats: [['sin', 'aci'], 'sal', 'ser', 'ori', 'tot'] },
            say: 'La falta de insulina, la sangre concentrada y la acidosis empujan el potasio hacia afuera de las células. El potasio que estaba guardado adentro sale a la sangre. Por eso el potasio sérico de Fernanda sale alto: cinco punto cuatro. Pero mientras tanto lo pierde por la orina, con la diuresis osmótica, y por el vómito. Su potasio corporal total está vacío: el número alto es solo el que salió de las células.' },
          { v: { k: 'predict', q: 'Fernanda: K 5.4. Inicias la insulina. ¿Qué le pasa al potasio?', opts: ['Sube más', 'Baja rápido', 'No cambia'], a: 1,
              then: { k: 'mech', t: 'La insulina mete el potasio a la célula',
                nodes: [{ id: 'ins', l: 'Insulina IV', ic: 'syringe' }, { id: 'ent', l: 'K entra', ic: 'cell' },
                  { id: 'ser', l: 'K sérico', ic: 'k', st: 'down' }, { id: 'arr', l: 'Arritmia', ic: 'heart', st: 'bad' }],
                links: [['ins', 'ent'], ['ent', 'ser'], ['ser', 'arr']],
                beats: ['ins', 'ent', 'ser', 'arr'],
                block: { at: 'ser>arr', by: 'KCl en el suero', ic: 'pill' } } },
            say: 'Predice. Fernanda tiene potasio de cinco punto cuatro y empiezas la infusión de insulina. ¿Qué le pasa al potasio?',
            exp: 'Baja rápido, y puede desplomarse. La insulina activa la bomba de sodio y potasio, que mete el potasio de regreso a las células. En horas, el potasio sérico cae y aparece el vacío que estaba escondido. Un potasio bajo da debilidad y arritmias que pueden matar. Por eso se agrega cloruro de potasio al suero en cuanto baja de cinco.' },
          { v: { k: 'range', t: 'Potasio antes de la insulina', unit: 'mEq/L', min: 2, max: 7,
              bands: [[3.5, 'Sin insulina aún', 'bad'], [5, 'Insulina + KCl', 'ok'], [7, 'Insulina sin K', 'warn']],
              stops: [3.1, 4.2, 5.4] },
            say: 'La regla del potasio: con menos de tres punto cinco no inicias insulina, y repones de diez a veinte miliequivalentes por hora hasta superarlo. De tres punto cinco a cinco, insulina con diez a veinte miliequivalentes de cloruro de potasio en cada litro. Con más de cinco, como Fernanda, insulina sin potasio, y lo mides cada dos horas.' },
          { v: { k: 'quiz', q: 'CAD con K de 3.1. ¿Qué haces primero?', opts: ['Potasio IV, luego insulina', 'Insulina IV, luego potasio', 'Bicarbonato IV, luego insulina'], a: 0 },
            say: 'Pausa. Paciente con cetoacidosis y potasio de tres punto uno. ¿Qué haces primero?',
            exp: 'Reponer potasio, diez a veinte miliequivalentes por hora, y no iniciar la insulina hasta que pase de tres punto cinco. La insulina lo bajaría más y podría causar una arritmia.' },
          { v: { k: 'predict', q: 'Hora 6: glucosa 230, pH 7.20. ¿Qué haces con la insulina?', opts: ['La suspendes con dextrosa', 'La sigues con dextrosa', 'La sigues sin dextrosa'], a: 1,
              then: { k: 'mech', t: 'Se trata la cetosis, no la glucosa',
                nodes: [{ id: 'ins', l: 'Insulina sigue', ic: 'insulin', at: [0, 0] }, { id: 'cet', l: 'Cetonas', ic: 'acid', st: 'bad', at: [1, 0] },
                  { id: 'dex', l: 'Dextrosa 10%', ic: 'fluid', at: [0, 1] }, { id: 'glu', l: 'Glucosa 230', ic: 'glucose', st: 'ok', at: [1, 1] }],
                links: [['ins', 'cet', 'brake'], ['dex', 'glu']],
                beats: [['glu', 'cet'], 'ins', 'dex'], at: [0, 2, 3] } },
            say: 'Predice. Seis horas después, la glucosa de Fernanda bajó a doscientos treinta, pero su pH sigue en siete punto veinte. ¿Qué haces con la insulina?',
            exp: 'La sigues, y le agregas dextrosa. La glucosa bajó en pocas horas, pero las cetonas tardan mucho más en limpiarse. Lo que corrige la acidosis es la insulina, que apaga la fábrica de cetonas. La dextrosa al cinco o diez por ciento evita la hipoglucemia mientras la insulina termina el trabajo. Bajas la infusión a la mitad, pero no la quitas: tratas la cetosis, no la glucosa.' },
          { v: { k: 'list', t: 'Bicarbonato y fosfato', items: ['Bicarbonato solo si pH menor de 7.0', 'Fosfato solo si menor de 1.0 o debilidad, hemólisis', 'Glucosa capilar cada hora', 'Electrolitos cada 2 a 4 h'] },
            say: 'El bicarbonato solo se da si el pH es menor de siete, y el fosfato solo si es menor de uno o hay debilidad, hemólisis o falla cardiaca. Glucosa capilar cada hora y electrolitos cada dos a cuatro horas.' }
        ] },
        { ch: 'Resolución y complicaciones', sc: [
          { v: { k: 'predict', q: 'Hora 8: Fernanda mejora, pero la tira de orina marca más cetonas. ¿Qué pasa?', opts: ['La cetosis empeora', 'La cetosis mejora', 'La insulina falló'], a: 1,
              then: { k: 'mech', t: 'Por qué la tira de orina engaña',
                nodes: [{ id: 'bhb', l: 'β-hidroxibut.', ic: 'acid', st: 'down' }, { id: 'aca', l: 'Acetoacetato', ic: 'acid', st: 'up' },
                  { id: 'tir', l: 'Tira +++', ic: 'gauge', st: 'up' }],
                links: [['bhb', 'aca'], ['aca', 'tir']],
                beats: ['bhb', 'aca', 'tir'], at: [0, 2, 3] } },
            say: 'Predice. A las ocho horas Fernanda respira mejor, pero la tira de orina marca más cetonas que al llegar. ¿Qué está pasando?',
            exp: 'La cetosis mejora: lo que engaña es la tira. En la crisis domina el beta hidroxibutirato, y la tira de orina no lo detecta. Al tratar, el beta hidroxibutirato se convierte en acetoacetato, que es lo que la tira sí mide. Por eso la tira marca más justo cuando el paciente mejora: la cetosis se sigue con beta hidroxibutirato en sangre.' },
          { v: { k: 'list', t: 'CAD resuelta', items: ['BHB menor de 0.6 mmol/L', 'pH venoso 7.3 o más (o HCO3 18)', 'Brecha aniónica normal', 'Puede comer'] },
            say: 'La cetoacidosis está resuelta cuando el beta hidroxibutirato baja de cero punto seis y el pH venoso es de siete punto tres o más, o el bicarbonato de dieciocho, y la brecha aniónica es normal. El estado hiperosmolar, cuando la osmolaridad baja de trescientos y recupera el estado mental.' },
          { v: { k: 'big', h: 'Paso a subcutánea', t: 'Basal 2 h antes', s: 'Pon la insulina basal SC 2 horas antes de suspender la infusión. Si las separas, regresa la cetosis.' },
            say: 'Para pasar a subcutánea, aplica la insulina basal dos horas antes de suspender la infusión. La insulina intravenosa dura minutos: si las separas, la cetosis regresa.' },
          { v: { k: 'mech', t: 'Edema cerebral: el agua que corre al cerebro',
              nodes: [{ id: 'osm', l: 'Osmolaridad', ic: 'gauge', st: 'up', at: [0, 0] }, { id: 'neu', l: 'Neurona adapta', ic: 'brain', at: [1, 0] },
                { id: 'baj', l: 'Baja de golpe', ic: 'fluid', st: 'down', at: [0, 1] }, { id: 'ede', l: 'Edema cerebral', ic: 'brain', st: 'bad', at: [1, 1] }],
              links: [['osm', 'neu'], ['neu', 'ede'], ['baj', 'ede']],
              beats: ['osm', 'neu', 'baj', 'ede'],
              block: { at: 'ede', by: 'Manitol', ic: 'syringe' }, at: [0, 2, 3, 4, 5] },
            say: 'La complicación más temida es el edema cerebral. Durante la crisis, la sangre está muy concentrada por la glucosa. Las neuronas se defienden acumulando sus propias partículas, para no perder agua. Si los líquidos y la insulina bajan la osmolaridad de golpe, la sangre queda más diluida que las neuronas. El agua corre hacia adentro y el cerebro se hincha, sobre todo en niños y adolescentes: cefalea, bradicardia y deterioro. Se trata con manitol o salina hipertónica, y se previene bajando la osmolaridad sin prisa.' },
          { v: { k: 'list', t: 'Complicaciones', items: ['Hipoglucemia e hipokalemia: las más comunes', 'Edema cerebral: niños; manitol', 'Acidosis hiperclorémica por salina', 'Trombosis en el hiperosmolar'] },
            say: 'Las complicaciones más comunes son la hipoglucemia y la hipokalemia: por eso la dextrosa y el potasio desde temprano. El edema cerebral es raro pero grave, de cuatro a doce horas después de iniciar. El exceso de salina causa acidosis hiperclorémica, por eso se prefieren soluciones balanceadas. Y en el hiperosmolar hay más trombosis.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Fernanda: final del caso', items: ['Hartmann 1.5 L la 1a hora', 'K 5.4: insulina 0.1 U/kg/h sin K', 'Hora 2: K 4.6, se agrega KCl', 'Glucosa 230: dextrosa 10% + insulina a la mitad', 'Hora 16: BHB 0.4, pH 7.34; glargina 2 h antes'] },
            say: 'Fernanda recibe un litro y medio de Hartmann en la primera hora. Con potasio de cinco punto cuatro inicia insulina sin potasio. A las dos horas el potasio baja a cuatro punto seis y se agrega cloruro de potasio. Con glucosa de doscientos treinta se agrega dextrosa y se baja la insulina. A las dieciséis horas la cetoacidosis se resuelve, y se le aplica glargina dos horas antes de suspender la infusión. Se va con educación sobre días de enfermedad: nunca suspender la insulina basal.' },
          { v: { k: 'mnemo', t: 'Líquidos → potasio → insulina', d: 'K <3.5: sin insulina. Glucosa <250: dextrosa sin suspender la insulina. Basal SC 2 h antes de quitar la IV.' },
            say: 'Llévate el orden: líquidos, potasio e insulina. Potasio menor de tres punto cinco, sin insulina. Glucosa menor de doscientos cincuenta, dextrosa sin suspender la insulina. Y basal dos horas antes de quitar la infusión. Ahora juega la guardia de Fernanda y practica en el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Por qué pasa', html: `
<ul>
<li><b>CAD</b>: déficit <b>absoluto</b> de insulina + hormonas contrarreguladoras (glucagón, cortisol, catecolaminas). Sin insulina se activa la lipólisis → ácidos grasos → <b>cetonas</b> (β-hidroxibutirato y acetoacetato) → <b>acidosis con brecha aniónica alta</b>. Típica de <b>DM1</b> (puede ser su debut), pero también ocurre en DM2.</li>
<li><b>EHH</b>: déficit <b>relativo</b>: la poca insulina que queda frena la cetogénesis pero no la glucosa. La glucosuria arrastra agua por días → <b>deshidratación grave e hiperosmolaridad</b>. Típico de <b>DM2</b> en adulto mayor.</li>
<li>Ambas: diuresis osmótica → pérdida de agua, Na, <b>K</b>, fósforo y magnesio → hipovolemia y lesión renal prerrenal.</li>
<li><b>Desencadenantes</b> (las “I”): <b>infección</b> (neumonía, IVU; la más común en conjunto y en el EHH), <b>insulina</b> omitida o insuficiente (la #1 en CAD en las series actuales), infarto, EVC, pancreatitis, fármacos (esteroides, tiazidas, antipsicóticos atípicos, <b>iSGLT2</b>), embarazo, alcohol, cocaína.</li>
</ul>` },
        { h: 'Diagnóstico (consenso 2024)', html: `
<div class="tablewrap"><table class="mini">
<tr><th></th><th>Cetoacidosis (CAD)</th><th>Estado hiperosmolar (EHH)</th></tr>
<tr><td>Glucosa</td><td><b>≥200</b> mg/dL (o diabetes conocida; puede ser euglucémica)</td><td><b>≥600</b> mg/dL</td></tr>
<tr><td>Cetonas</td><td><b>β-hidroxibutirato ≥3 mmol/L</b> (o cetonuria ≥2+)</td><td>Mínimas (BHB &lt;3)</td></tr>
<tr><td>pH / HCO₃</td><td><b>pH &lt;7.3 y/o HCO₃ &lt;18</b></td><td>pH ≥7.3, HCO₃ ≥15</td></tr>
<tr><td>Osmolaridad</td><td>Variable</td><td>Efectiva <b>&gt;300</b> (total &gt;320) mOsm/kg</td></tr>
<tr><td>Tiempo y mente</td><td>Horas; alerta o somnoliento</td><td>Días; <b>confusión a coma</b> (se correlaciona con la osmolaridad)</td></tr>
</table></div>
<ul>
<li>Gravedad de la CAD: <b>grave</b> si pH &lt;7.0, HCO₃ &lt;10 o estupor/coma.</li>
<li>Pide: glucosa, electrolitos con brecha aniónica [Na − (Cl + HCO₃), normal 12 ± 2], BUN y creatinina, gasometría venosa, β-hidroxibutirato sérico, osmolaridad, BH, EGO, fósforo, magnesio, lipasa, ECG, cultivos según el caso, prueba de embarazo.</li>
<li><b>Na corregido</b>: suma 1.6 mEq/L por cada 100 mg/dL de glucosa arriba de 100 (la glucosa jala agua y diluye el Na).</li>
<li><b>Osmolaridad efectiva</b> = 2 × Na + glucosa / 18.</li>
<li>La tira de orina mide <b>acetoacetato</b>, no β-hidroxibutirato: puede subestimar la cetosis al inicio y “empeorar” al mejorar el paciente.</li>
<li><b>CAD euglucémica</b>: con <b>iSGLT2</b>, embarazo, ayuno o alcohol: glucosa &lt;250 pero acidosis y cetonas. Suspende el iSGLT2 3 días antes de una cirugía.</li>
</ul>` },
        { h: 'Clínica', html: `
<ul>
<li>Poliuria, polidipsia, pérdida de peso, debilidad, datos de deshidratación (mucosas secas, taquicardia, hipotensión).</li>
<li>CAD: <b>náusea, vómito y dolor abdominal</b> (puede simular abdomen agudo), <b>respiración de Kussmaul</b> (profunda, para tirar CO₂) y <b>aliento a manzana</b> (acetona).</li>
<li>EHH: deterioro neurológico (confusión, focalización, convulsiones, coma) con deshidratación extrema; mayor riesgo de trombosis.</li>
<li>La leucocitosis es común por el estrés (no siempre es infección), y la amilasa puede subir sin pancreatitis.</li>
</ul>` },
        { h: 'Tratamiento paso a paso', html: `
<ol>
<li><b>Líquidos primero</b>: cristaloide isotónico (solución balanceada o salina 0.9 %) <b>1–1.5 L en la 1ª hora</b> (15–20 mL/kg), luego 250–500 mL/h según volemia y Na corregido (salina 0.45 % si el Na corregido es normal o alto).</li>
<li><b>Potasio antes que insulina</b>: la insulina mete el K a la célula.
<div class="tablewrap"><table class="mini">
<tr><th>K sérico</th><th>Conducta</th></tr>
<tr><td><b>&lt;3.5</b></td><td><b>No inicies insulina</b>; repón 10–20 mEq/h hasta &gt;3.5</td></tr>
<tr><td>3.5–5.0</td><td>Agrega 10–20 mEq de KCl a cada litro para mantener 4–5</td></tr>
<tr><td>&gt;5.0</td><td>No agregues K; mídelo cada 2 h</td></tr>
</table></div></li>
<li><b>Insulina regular IV</b> en infusión: <b>0.1 U/kg/h</b> (con o sin bolo de 0.1 U/kg) o 0.14 U/kg/h sin bolo. Meta: bajar la glucosa 50–70 mg/dL por hora. En CAD leve-moderada puede usarse análogo rápido SC cada 1–2 h.</li>
<li><b>Agrega dextrosa al 5–10 %</b> cuando la glucosa baje de <b>250 mg/dL</b> y <b>no suspendas la insulina</b>: lo que se trata es la cetosis, no la glucosa (baja la infusión a 0.05 U/kg/h).</li>
<li><b>Bicarbonato</b> solo si pH <b>&lt;7.0</b>. <b>Fosfato</b> solo si &lt;1.0 mg/dL o hay debilidad, hemólisis o falla cardiaca.</li>
<li>Busca y trata el <b>desencadenante</b>; glucosa capilar cada hora y electrolitos cada 2–4 h.</li>
</ol>` },
        { h: 'Resolución y paso a subcutánea', html: `
<ul>
<li><b>CAD resuelta</b>: β-hidroxibutirato <b>&lt;0.6 mmol/L</b> y pH venoso <b>≥7.3</b> (o HCO₃ ≥18). La brecha aniónica normal (≤12) también se usa.</li>
<li><b>EHH resuelto</b>: osmolaridad efectiva <b>&lt;300</b>, glucosa &lt;250, estado mental recuperado y uresis adecuada.</li>
<li>Al resolver y poder comer: <b>insulina basal SC 2 horas antes</b> de suspender la infusión (o hasta 1 h con análogos), porque la IV dura minutos: si las separas, regresa la cetosis.</li>
<li>Dosis: si ya usaba insulina, su esquema previo; si es nuevo, 0.5–0.6 U/kg/día en basal-bolo.</li>
</ul>` },
        { h: 'Complicaciones del tratamiento', html: `
<ul>
<li><b>Hipoglucemia</b> e <b>hipokalemia</b>: las más comunes (por eso dextrosa a &lt;250 y K desde el inicio).</li>
<li><b>Edema cerebral</b>: sobre todo en niños y adolescentes con CAD; cefalea, bradicardia, deterioro neurológico a las 4–12 h → <b>manitol</b> o salina hipertónica. Se previene sin bajar la osmolaridad demasiado rápido (EHH: ≤3–8 mOsm/kg/h).</li>
<li>Acidosis hiperclorémica (sin brecha) por mucha salina: benigna; por eso se prefieren soluciones balanceadas.</li>
<li>Sobrecarga de volumen y edema pulmonar en cardiópatas y ERC; trombosis en EHH (profilaxis con heparina).</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Joven con vómito, dolor abdominal, Kussmaul, glucosa 480, pH 7.12, cetonas + → <b>CAD</b>; primer paso → <b>solución IV</b>.</li>
<li>CAD con K 3.1 → <b>repón K antes de la insulina</b>.</li>
<li>Glucosa baja a 230 con pH 7.22 → <b>agrega dextrosa y sigue la insulina</b>.</li>
<li>Anciano con DM2, confusión, glucosa 980, osmolaridad 360, pH 7.38 → <b>EHH</b> → líquidos (el déficit es de 8–10 L).</li>
<li>DM2 con empagliflozina, vómito y acidosis con glucosa 190 → <b>CAD euglucémica</b>.</li>
<li>Niño en tratamiento de CAD que a las 6 h tiene cefalea y bradicardia → <b>edema cerebral</b> → manitol.</li>
</ul>` }
      ],
      mnemo: { t: 'Agua → K → Insulina → Dextrosa a 250', d: 'El orden del tratamiento: primero el volumen, luego el potasio (≥3.5 para empezar insulina), después la insulina, y al llegar a 250 de glucosa, dextrosa sin quitar la insulina.' },
      pearl: 'En la CAD se trata la cetosis, no la glucosa: cuando la glucosa baja de 250 se agrega dextrosa y la insulina sigue hasta cerrar la brecha aniónica (o β-hidroxibutirato <0.6).',
      trap: 'Un K normal o alto al ingreso no significa que sobre: el potasio corporal total está muy bajo. Al dar insulina cae en picada; si está <3.5 no se inicia la insulina.',
      guide: [
        'Consenso 2024 (ADA/EASD/JBDS/AACE/DTS): la CAD se diagnostica con glucosa ≥200 (antes ≥250) y β-hidroxibutirato ≥3 mmol/L; el umbral de K para iniciar insulina subió de 3.3 a 3.5.',
        'Dextrosa: el consenso 2024 la indica a <250 mg/dL; textos previos decían 200 (CAD) y 300 (EHH). Tu examen puede usar cualquiera.',
        'Resolución de la CAD: hoy β-hidroxibutirato <0.6 y pH ≥7.3; la definición clásica (glucosa <200 más dos de tres: HCO₃ ≥15, pH venoso >7.3, brecha ≤12; ADA 2009) sigue apareciendo en exámenes.'
      ],
      refs: [
        'Umpierrez GE, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care 2024;47:1257–1275.',
        'Kitabchi AE, et al. Hyperglycemic crises in adult patients with diabetes. Diabetes Care 2009;32:1335–1343.',
        'ElSayed NA, et al. Standards of Care in Diabetes—2025: Diabetes Care in the Hospital. Diabetes Care 2025.',
        'Self WH, et al. Clinical effects of balanced crystalloids vs saline in adults with diabetic ketoacidosis (SMART/SALT-ED). JAMA Netw Open 2020.',
        'Dhatariya KK, et al. Diabetic ketoacidosis. Nat Rev Dis Primers 2020.'
      ]
    }
  },

  guias: {
    cad: { src: ENDO,
      puntos: [
        'CAD: hiperglucemia &gt;250 + acidosis (HCO₃ &lt;18, pH &lt;7.35, brecha aniónica alta) + cetonemia/cetonuria. Síntomas en &lt;24 h; el EHH tarda más.',
        'La tira de orina detecta acetoacetato y acetona, <b>no β-hidroxibutirato</b> (la cetona más común en CAD): mídelo en suero.',
        'Na corregido: +1.6 mEq/L por cada 100 mg/dL de glucosa arriba de 100. Pide prueba de embarazo (CAD euglucémica) y busca la causa (cultivos, lactato, ECG, troponinas, lipasa).',
        'Líquidos: salina 0.9 % 1000–1500 mL la 1ª hora (15–20 mL/kg/h); salina 0.45 % si el Na es normal o alto. Insulina regular 0.14 U/kg/h; dextrosa al 5 % cuando la glucosa llega a 200; no bajar &lt;200 en las primeras 4–5 h.',
        'K &gt;3.3 antes de la insulina. Bicarbonato si la acidosis no se resuelve. Monitoreo de electrolitos cada 2 h. Metas: glucosa &lt;200, HCO₃ &gt;15, pH &gt;7.35, brecha &lt;12.',
        'EHH: glucosa &gt;600, osmolaridad &gt;350, sin cetonas, gases normales; dextrosa al 5 % cuando la glucosa baja de 300.'
      ],
      ojo: [
        'Consenso 2024: el corte de K para iniciar insulina es <b>3.5</b> (tu guía dice 3.3) y la dextrosa se agrega a <b>&lt;250</b> mg/dL en ambas crisis.',
        'El bicarbonato se reserva para <b>pH &lt;7.0</b>, no para “acidosis que no se resuelve”.',
        'EHH: el consenso usa osmolaridad efectiva <b>&gt;300</b> (total &gt;320); tu guía dice &gt;350.',
        'La CAD se resuelve hoy con <b>β-hidroxibutirato &lt;0.6 mmol/L y pH ≥7.3</b>; la meta de pH &gt;7.35 de tu guía es más estricta que lo necesario.'
      ],
      cards: [['Cetona que NO detecta la tira de orina', 'β-hidroxibutirato (la más abundante en CAD); mídelo en suero']] }
  },

  cards: [
    ['CAD vs EHH: tipo de déficit de insulina', 'CAD: absoluto · EHH: relativo (frena la cetosis)'],
    ['Desencadenante más común de CAD', 'Omitir o no tener insulina; después, infección'],
    ['CAD: criterios (2024)', 'Glucosa ≥200, β-hidroxibutirato ≥3 mmol/L, pH <7.3 y/o HCO₃ <18'],
    ['EHH: criterios', 'Glucosa ≥600, osmolaridad efectiva >300 (total >320), pH ≥7.3, cetonas mínimas'],
    ['CAD grave', 'pH <7.0, HCO₃ <10 o estupor/coma'],
    ['Na corregido', 'Na + 1.6 por cada 100 mg/dL de glucosa arriba de 100'],
    ['Osmolaridad efectiva', '2 × Na + glucosa/18'],
    ['Respiración de Kussmaul', 'Profunda y rápida: compensa la acidosis metabólica'],
    ['Primer paso en CAD', 'Líquidos IV: 1–1.5 L de cristaloide en la primera hora'],
    ['K para iniciar insulina', '≥3.5 mEq/L (si es menor, repón primero)'],
    ['Infusión de insulina en CAD', 'Regular IV 0.1 U/kg/h (± bolo 0.1 U/kg) o 0.14 U/kg/h sin bolo'],
    ['Cuándo agregar dextrosa', 'Glucosa <250 mg/dL, sin suspender la insulina'],
    ['Bicarbonato en CAD', 'Solo si pH <7.0'],
    ['CAD resuelta', 'β-hidroxibutirato <0.6 y pH ≥7.3 (o HCO₃ ≥18, brecha ≤12)'],
    ['Transición a insulina SC', 'Basal SC 2 h antes de suspender la infusión IV'],
    ['CAD euglucémica', 'iSGLT2, embarazo, ayuno, alcohol: glucosa <250 con acidosis y cetonas'],
    ['Complicación más temida en niños con CAD', 'Edema cerebral (cefalea, bradicardia, deterioro a las 4–12 h) → manitol']
  ],

  questions: [
    q({ id: 'cad-01', dif: 1,
      stem: 'Mujer de 19 años con DM1 que dejó la insulina hace 2 días. Vómito, dolor abdominal y respiración profunda. Glucosa 486, pH 7.14, HCO₃ 9, brecha aniónica 26, β-hidroxibutirato 6 mmol/L, K 4.8, PA 92/58. ¿Primer paso?',
      opts: ['Insulina regular IV en bolo de 0.1 U/kg', 'Cristaloide IV 1–1.5 L en la primera hora', 'Bicarbonato de sodio 100 mEq IV en 2 h', 'Insulina glargina 0.2 U/kg SC', 'Tomografía de abdomen con contraste por el dolor'],
      ans: 1,
      exp: 'Cetoacidosis diabética con hipovolemia. Lo primero son los líquidos: restauran la perfusión y por sí solos bajan la glucosa. Con K de 4.8 se puede iniciar la insulina enseguida, con K en la solución.',
      why: ['La insulina va después de iniciar los líquidos y de conocer el K; sin volumen puede agravar la hipotensión.', '', 'El bicarbonato se considera solo con pH menor de 7.0; aquí es de 7.14.', 'La basal SC no es el primer paso: primero se restaura el volumen y luego se inicia la insulina IV.', 'El dolor abdominal es frecuente en la CAD y suele ceder al tratarla; se estudia si persiste.'],
      ref: 'Umpierrez, Diabetes Care 2024' }),
    q({ id: 'cad-02', dif: 2,
      stem: 'Paciente con CAD ya con líquidos. Glucosa 410, pH 7.18, K 3.1. ¿Qué haces con la insulina?',
      opts: ['Inicia infusión a 0.1 U/kg/h de inmediato', 'Difiérela y repón potasio hasta >3.5', 'Bolo de 0.1 U/kg IV y luego infusión', 'Insulina rápida SC cada 2 h', 'Inicia infusión y agrega 20 mEq/L de K'],
      ans: 1,
      exp: 'La insulina mete el K a las células y puede causar hipokalemia grave con arritmias. Con K <3.5 se repone primero (10–20 mEq/h) y se inicia la insulina cuando está ≥3.5.',
      why: ['Con K de 3.1 la insulina lo mete a las células y puede causar hipokalemia grave con arritmias.', '', 'Un bolo de insulina baja el K igual o más rápido; con K menor de 3.5 cualquier insulina se difiere.', 'La insulina SC también baja el potasio y su absorción es errática en un paciente deshidratado.', 'Agregar K a los líquidos no basta: con K menor de 3.5 la insulina se difiere hasta corregirlo.'],
      ref: 'Umpierrez, Diabetes Care 2024' }),
    q({ id: 'cad-03', dif: 2,
      stem: 'A las 6 horas de tratamiento de una CAD la glucosa es de 228 mg/dL, el pH 7.24 y la brecha aniónica 19. ¿Qué haces?',
      opts: ['Suspende la insulina y da solo líquidos IV', 'Agrega dextrosa 5–10 % y sigue la insulina', 'Pasa a insulina SC y suspende la infusión', 'Duplica la infusión de insulina a 0.2 U/kg/h', 'Da bicarbonato y mantén la infusión igual'],
      ans: 1,
      exp: 'La glucosa se corrige antes que la cetosis. Con glucosa <250 se agrega dextrosa al 5–10 % y se mantiene la insulina (puede bajarse a 0.05 U/kg/h) para frenar la cetogénesis sin causar hipoglucemia, hasta que la CAD se resuelva.',
      why: ['Suspender la insulina con brecha de 19 y pH 7.24 deja activa la cetogénesis y la cetoacidosis regresaría.', '', 'La CAD aún no se resuelve (pH menor de 7.3 y brecha alta); el paso a SC se hace cuando se resuelva.', 'Duplicar la insulina con glucosa de 228 causaría hipoglucemia; la cetosis se trata manteniendo la dosis con dextrosa.', 'El bicarbonato solo se considera con pH menor de 7.0; aquí es de 7.24.'],
      ref: 'Umpierrez, Diabetes Care 2024' }),
    q({ id: 'cad-04', dif: 1,
      stem: 'Hombre de 78 años con DM2, confusión progresiva de 4 días y mucosas muy secas. Glucosa 1,040, Na 148, pH 7.36, HCO₃ 22, cetonas séricas trazas. ¿Diagnóstico?',
      opts: ['Cetoacidosis diabética grave', 'Estado hiperglucémico hiperosmolar', 'Acidosis láctica por metformina', 'EVC con hiperglucemia de estrés', 'Hipernatremia por diabetes insípida central'],
      ans: 1,
      exp: 'Glucosa >600, osmolaridad efectiva muy alta [2(148) + 1040/18 ≈ 354], sin acidosis ni cetosis significativas y deterioro neurológico de días: EHH.',
      why: ['La CAD grave tendría pH menor de 7.0 y bicarbonato bajo; aquí el pH es 7.36 y las cetonas son trazas.', '', 'La acidosis láctica tendría pH bajo y brecha aniónica alta; aquí no hay acidosis.', 'La confusión se explica por una osmolaridad efectiva de unos 354; si no mejora al corregirla, se busca un EVC.', 'Con glucosa de 1,040 la hipernatremia refleja pérdida de agua por diuresis osmótica, no diabetes insípida.'],
      ref: 'Umpierrez, Diabetes Care 2024' }),
    q({ id: 'cad-05', dif: 2,
      stem: 'Paciente con glucosa de 700 mg/dL y Na medido de 132. ¿Cuál es el Na corregido aproximado?',
      opts: ['122 mEq/L', '132 mEq/L', '142 mEq/L', '137 mEq/L', '152 mEq/L'],
      ans: 2,
      exp: 'Se suman 1.6 mEq/L por cada 100 mg/dL arriba de 100: (700 − 100)/100 × 1.6 = 9.6 → 132 + 9.6 ≈ 142. Al bajar la glucosa el Na subirá: hay más déficit de agua del que parece.',
      why: ['Resulta de restar la corrección; con hiperglucemia el Na corregido es mayor que el medido, no menor.', 'Es el Na medido; la glucosa alta arrastra agua al plasma y lo diluye, así que debe corregirse hacia arriba.', '', 'Corresponde a sumar solo 0.8 mEq/L por cada 100 mg/dL; el factor clásico es 1.6.', 'Sobreestima la corrección: con 1.6 mEq/L por cada 100 mg/dL arriba de 100 se suman unos 10 mEq/L.'],
      ref: 'Kitabchi, Diabetes Care 2009' }),
    q({ id: 'cad-06', dif: 2,
      stem: 'Hombre de 55 años con DM2 en tratamiento con dapagliflozina, operado de colecistectomía hace 2 días. Náusea, taquipnea. Glucosa 184, pH 7.15, HCO₃ 10, brecha 24, β-hidroxibutirato 5.2. ¿Diagnóstico?',
      opts: ['Acidosis láctica por hipoperfusión', 'Cetoacidosis diabética euglucémica', 'Cetoacidosis por ayuno posoperatorio', 'Acidosis tubular renal distal', 'Estado hiperglucémico hiperosmolar'],
      ans: 1,
      exp: 'Los iSGLT2 bajan la glucosa por glucosuria mientras persisten las cetonas: CAD con glucosa <250. Se trata igual (líquidos, insulina con dextrosa desde el inicio) y se suspende el iSGLT2 (idealmente 3 días antes de una cirugía).',
      why: ['El β-hidroxibutirato de 5.2 explica la brecha; nada sugiere hipoperfusión ni se reporta lactato alto.', '', 'El ayuno simple da cetosis leve con pH casi normal; un pH de 7.15 en un diabético con iSGLT2 es CAD.', 'La acidosis tubular renal tiene brecha aniónica normal; aquí es de 24 con cetonas altas.', 'El estado hiperosmolar requiere glucosa mayor de 600 y no tiene acidosis importante; aquí la glucosa es 184.'],
      ref: 'Umpierrez, Diabetes Care 2024' }),
    q({ id: 'cad-07', dif: 2,
      stem: '¿Cuándo está indicado el bicarbonato en la cetoacidosis diabética?',
      opts: ['HCO₃ menor de 15 mEq/L', 'pH arterial menor de 7.0', 'pH arterial menor de 7.3', 'Brecha que no cierra en 4 h', 'K mayor de 5.5 mEq/L'],
      ans: 1,
      exp: 'Con pH ≥7.0 el bicarbonato no mejora los desenlaces y puede causar hipokalemia y acidosis paradójica del LCR. Se considera solo con pH <7.0.',
      why: ['Un HCO₃ menor de 15 es frecuente en la CAD moderada; el bicarbonato no mejora desenlaces con pH de 7.0 o más.', '', 'Un pH menor de 7.3 es criterio diagnóstico de CAD, no indicación de bicarbonato.', 'La brecha se cierra con insulina y líquidos; si tarda, se ajusta la infusión, no se da bicarbonato.', 'La hiperkalemia inicial de la CAD baja sola con la insulina; el bicarbonato no está indicado por eso.'],
      ref: 'Umpierrez, Diabetes Care 2024' }),
    q({ id: 'cad-08', dif: 2,
      stem: 'Paciente con CAD ya resuelta (pH 7.34, β-hidroxibutirato 0.4) que tolera la vía oral. ¿Cómo pasas a insulina subcutánea?',
      opts: ['Suspendes la infusión y 1 h después basal SC', 'Aplicas basal SC y sigues la infusión 2 h', 'Inicias metformina y suspendes la infusión', 'Solo esquema de corrección con regular SC', 'Mantienes la infusión 24 h más y luego SC'],
      ans: 1,
      exp: 'La insulina IV dura minutos. La basal SC necesita 1–2 horas para empezar a actuar; si no se traslapan, regresa la cetosis.',
      why: ['La insulina IV dura minutos: suspenderla antes de que actúe la basal deja un hueco y regresa la cetosis.', '', 'La metformina no sustituye a la insulina tras una CAD; sin insulina basal la cetosis recurre.', 'Un esquema de corrección sin basal deja al paciente sin insulina de fondo y la cetosis regresa.', 'La CAD ya se resolvió; prolongar la infusión 24 horas no aporta beneficio y retrasa el egreso.'],
      ref: 'ADA Standards of Care 2025' }),
    q({ id: 'cad-09', dif: 3,
      stem: 'Niño de 12 años en tratamiento de CAD. A las 7 horas presenta cefalea intensa, vómito, bradicardia y somnolencia que empeora. ¿Qué das?',
      opts: ['Aumentar la insulina a 0.2 U/kg/h', 'Manitol 0.5–1 g/kg IV', 'Bicarbonato 1 mEq/kg', 'Bolo de salina 0.9 % de 20 mL/kg', 'Dextrosa al 10 % 2 mL/kg IV'],
      ans: 1,
      exp: 'Edema cerebral, la complicación más grave de la CAD en niños: se trata de inmediato con manitol (o salina hipertónica), se reducen los líquidos y se cabecea la cama.',
      why: ['Más insulina no trata el edema cerebral y bajaría la osmolaridad aún más rápido, lo que lo empeora.', '', 'El bicarbonato se asocia a mayor riesgo de edema cerebral en niños con CAD; no lo trata.', 'Más volumen puede agravar el edema cerebral; en esta situación los líquidos se reducen.', 'No hay hipoglucemia documentada; la cefalea con bradicardia y somnolencia durante la CAD indica edema cerebral.'],
      ref: 'Dhatariya, Nat Rev Dis Primers 2020' }),
    q({ id: 'cad-10', dif: 2,
      stem: 'Al inicio de una CAD la tira reactiva de orina marca cetonas ++. Doce horas después, con el paciente mejorando, marca +++. ¿Qué significa?',
      opts: ['La CAD empeoró y hay que duplicar la infusión de insulina', 'El β-hidroxibutirato se oxida a acetoacetato, que mide la tira', 'Error de laboratorio; hay que repetir la tira', 'Cetosis por ayuno agregada a la CAD', 'Acidosis persistente que requiere bicarbonato'],
      ans: 1,
      exp: 'La tira (nitroprusiato) detecta acetoacetato. Con el tratamiento, el β-hidroxibutirato se oxida a acetoacetato: la tira “empeora” aunque el paciente mejore. Por eso se sigue la brecha aniónica o el β-hidroxibutirato sérico.',
      why: ['La tira no sirve para seguir la CAD; si la brecha y el β-hidroxibutirato sérico bajan, el paciente está mejorando.', '', 'Es un fenómeno esperado del tratamiento, no un error; por eso se vigila la brecha o el β-hidroxibutirato sérico.', 'El ayuno da cetosis leve; no explica que la tira suba en un paciente que mejora con insulina y dextrosa.', 'El bicarbonato solo se considera con pH menor de 7.0, y el paciente está mejorando.'],
      ref: 'Kitabchi, Diabetes Care 2009' }),
    q({ id: 'cad-11', dif: 1,
      stem: '¿Cuál es el desencadenante más común de un estado hiperosmolar en un adulto mayor con DM2?',
      opts: ['Infarto agudo de miocardio', 'Infección (neumonía o IVU)', 'Pancreatitis aguda', 'Omisión de la insulina o los orales', 'Uso de glucocorticoides o tiazidas'],
      ans: 1,
      exp: 'Las infecciones son el desencadenante más frecuente del EHH, sumadas a poco acceso al agua (ancianos, dependientes).',
      why: ['El infarto puede desencadenar un EHH, pero es mucho menos frecuente que las infecciones.', '', 'La pancreatitis es un desencadenante posible, pero poco frecuente comparado con la neumonía o la IVU.', 'Suspender o no tener el tratamiento es un desencadenante frecuente, pero en el EHH las infecciones son las más comunes.', 'Esteroides y tiazidas pueden precipitar un EHH, pero son causas menos comunes que las infecciones.'],
      ref: 'Umpierrez, Diabetes Care 2024' }),
    q({ id: 'cad-12', dif: 3,
      stem: 'Paciente con CAD tratado solo con solución salina 0.9 % (6 L). Glucosa 180, β-hidroxibutirato 0.5, pH 7.29, HCO₃ 17, Cl 116, brecha aniónica 10. ¿Qué explica la acidosis residual?',
      opts: ['CAD persistente por insulina insuficiente', 'Acidosis hiperclorémica por la salina', 'Acidosis láctica por hipoperfusión', 'Lesión renal aguda con uremia', 'Cetoacidosis alcohólica sobreagregada'],
      ans: 1,
      exp: 'La cetosis ya se resolvió (BHB <0.6, brecha normal de 10). La acidosis que queda es hiperclorémica, sin brecha aniónica, por el cloro de la salina: es benigna y no requiere seguir con insulina IV. Las soluciones balanceadas la reducen.',
      why: ['Con BHB de 0.5 y brecha de 10 la cetosis ya se resolvió; no es CAD persistente.', '', 'La acidosis láctica eleva la brecha aniónica; aquí la brecha es normal, de 10.', 'La acidosis urémica cursa con brecha alta y no hay datos de lesión renal en este caso.', 'La cetoacidosis alcohólica también eleva la brecha y el BHB, que aquí son normales.'],
      ref: 'Self, JAMA Netw Open 2020' }),
    q({
      id: "cad-13",
      dif: 1,
      stem: "¿Qué patrón ácido-base esperas en la cetoacidosis diabética?",
      opts: ['Acidosis metabólica hiperclorémica', 'Acidosis metabólica de brecha alta', 'Alcalosis metabólica por vómito', 'Acidosis respiratoria por hipoventilación', 'Alcalosis respiratoria primaria'],
      ans: 1,
      exp: 'Las cetonas (ácidos no medidos) consumen bicarbonato y elevan la brecha aniónica: acidosis metabólica de brecha alta, con compensación respiratoria (Kussmaul).',
      why: ['La hiperclorémica tiene brecha normal y aparece tras mucha salina, no al ingreso de la CAD.', '', 'La alcalosis metabólica puede coexistir por vómito, pero no es el trastorno característico de la CAD.', 'En la CAD hay hiperventilación de Kussmaul, no hipoventilación; la PaCO₂ está baja.', 'La alcalosis respiratoria es solo la compensación de la acidosis metabólica, no el trastorno primario.'],
      ref: "Kitabchi, Diabetes Care 2009"
    }),
    q({
      id: "cad-14",
      dif: 2,
      stem: "Paciente con CAD: Na 130, Cl 96, HCO₃ 8. ¿Cuál es la brecha aniónica?",
      opts: ['12 mEq/L', '18 mEq/L', '26 mEq/L', '22 mEq/L', '34 mEq/L'],
      ans: 2,
      exp: "Brecha = Na − (Cl + HCO₃) = 130 − (96 + 8) = 26 (alta; normal 12 ± 2).",
      why: ['Es el valor normal de la brecha (12 ± 2); con estas cifras la brecha está alta.', 'Es un error de resta: 130 menos la suma de 96 y 8 da 26, no 18.', '', 'Es un error de cálculo: Cl más HCO₃ suman 104, y 130 menos 104 da 26.', 'Es lo que resulta si se olvida restar el bicarbonato: 130 menos 96 da 34.'],
      ref: "Kitabchi, Diabetes Care 2009"
    }),
    q({
      id: "cad-15",
      dif: 2,
      stem: "En un paciente con estado hiperosmolar, ¿qué determina principalmente el grado de alteración del estado de conciencia?",
      opts: ['El grado de acidosis (pH)', 'La osmolaridad sérica', 'El potasio sérico', 'La glucosa capilar sola', 'Las cetonas séricas'],
      ans: 1,
      exp: "La alteración mental se correlaciona con la osmolaridad efectiva (sobre todo >320–330). Si el paciente está en coma con osmolaridad normal, busca otra causa.",
      why: ['En el EHH el pH es normal o casi normal; la acidemia no explica la alteración de conciencia.', '', 'El potasio puede causar arritmias o debilidad, pero no determina el grado de alteración mental.', 'La glucosa contribuye a la osmolaridad, pero lo que se correlaciona con la conciencia es la osmolaridad efectiva.', 'Las cetonas son mínimas o ausentes en el EHH, así que no explican el deterioro neurológico.'],
      ref: "Umpierrez, Diabetes Care 2024"
    }),
    q({
      id: "cad-16",
      dif: 2,
      stem: "Paciente con CAD con K inicial de 5.6. ¿Cómo manejas el potasio?",
      opts: ['Kayexalato y diferir la insulina', 'Sin K en los líquidos y medirlo cada 2 h', 'Agregar 20–30 mEq/L de K desde el inicio', 'Gluconato de calcio IV aunque el ECG sea normal', 'Hemodiálisis urgente por hiperkalemia'],
      ans: 1,
      exp: 'El K alto al ingreso refleja salida de la célula por acidosis e insulinopenia. Con la insulina bajará: no se agrega K a los líquidos mientras esté >5 y se mide cada 2 h.',
      why: ['Con la insulina el K bajará solo; el kayexalato y diferir la insulina favorecen hipokalemia y prolongan la CAD.', '', 'Con K mayor de 5 no se agrega potasio; se inicia cuando baja de 5 y la uresis es adecuada.', 'El calcio IV estabiliza la membrana solo si hay cambios electrocardiográficos de hiperkalemia.', 'La diálisis no está indicada: la hiperkalemia de la CAD se corrige con insulina y líquidos.'],
      ref: "Umpierrez, Diabetes Care 2024"
    }),
    q({
      id: "cad-17",
      dif: 2,
      stem: "¿Cuál es la complicación más frecuente del tratamiento de la CAD?",
      opts: ['Edema cerebral y convulsiones', 'Hipoglucemia e hipokalemia', 'Trombosis venosa y TEP', 'Edema pulmonar por sobrecarga hídrica', 'Mucormicosis rinocerebral'],
      ans: 1,
      exp: "Por la insulina: hipoglucemia (si no se agrega dextrosa) e hipokalemia (si no se repone el K). El edema cerebral es más grave pero raro en adultos.",
      why: ['El edema cerebral es la complicación más grave, pero es rara en adultos y más propia de niños.', '', 'La trombosis puede ocurrir por deshidratación e inmovilidad, sobre todo en el EHH, pero es poco frecuente.', 'La sobrecarga hídrica ocurre en pacientes con cardiopatía o nefropatía, pero es menos común que la hipoglucemia.', 'La mucormicosis es una infección rara asociada a la cetoacidosis, no una complicación del tratamiento.'],
      ref: "Umpierrez, Diabetes Care 2024"
    }),
    q({
      id: "cad-18",
      dif: 3,
      stem: "Paciente con CAD y fósforo de 0.8 mg/dL que presenta debilidad respiratoria. ¿Qué haces?",
      opts: ['Vigilar: se corrige solo al tratar la CAD', 'Reponer fosfato de potasio IV', 'Gluconato de calcio IV', 'Bicarbonato de sodio IV', 'Suspender la infusión de insulina'],
      ans: 1,
      exp: "La reposición rutinaria no se recomienda, pero sí cuando el fósforo es <1.0 mg/dL o hay debilidad muscular, falla respiratoria, hemólisis o disfunción cardiaca.",
      why: ['La reposición rutinaria no se recomienda, pero con fósforo menor de 1.0 y debilidad respiratoria sí se repone.', '', 'El calcio IV no repone el fosfato, que es el déficit que causa la debilidad respiratoria.', 'El bicarbonato solo se considera con pH menor de 7.0 y no corrige la hipofosfatemia que causa la debilidad.', 'Suspender la insulina reactiva la cetogénesis; la hipofosfatemia se trata reponiendo fosfato.'],
      ref: "Umpierrez, Diabetes Care 2024"
    }),
    q({
      id: "cad-19",
      dif: 1,
      stem: "Hombre de 74 años con estado hiperosmolar. ¿Cuál es la medida más importante del tratamiento?",
      opts: ['Insulina IV en bolo de 10 U', 'Reposición de líquidos IV', 'Bicarbonato de sodio IV', 'Antibiótico de amplio espectro empírico', 'Heparina a dosis anticoagulante'],
      ans: 1,
      exp: "El déficit de agua es enorme (8–10 L): los líquidos son la piedra angular y por sí solos bajan mucho la glucosa. La insulina se agrega después, a dosis baja.",
      why: ['La insulina sin líquidos saca agua del espacio vascular y puede causar colapso circulatorio.', '', 'En el EHH no hay acidosis importante, así que el bicarbonato no está indicado.', 'Los antibióticos se dan si se sospecha infección, pero no son la medida más importante del tratamiento.', 'En el EHH se indica tromboprofilaxis, no anticoagulación plena, salvo que haya una trombosis demostrada.'],
      ref: "Umpierrez, Diabetes Care 2024"
    }),
    q({
      id: "cad-20",
      dif: 2,
      stem: "Joven con CAD que tenía dolor abdominal intenso y amilasa elevada; tras 12 horas de tratamiento el dolor desapareció. ¿Qué explica el dolor?",
      opts: ['Pancreatitis aguda necrotizante', 'La propia cetoacidosis', 'Apendicitis aguda', 'Colecistitis aguda litiásica', 'Perforación de úlcera péptica'],
      ans: 1,
      exp: "El dolor abdominal y la amilasa alta son comunes en la CAD y desaparecen al corregir la acidosis. Si persiste tras corregirla, busca una causa quirúrgica.",
      why: ['Una pancreatitis necrotizante no cedería en 12 horas con el tratamiento de la CAD; la amilasa también sube en la CAD.', '', 'La apendicitis no desaparecería al corregir la acidosis; un dolor que persiste obliga a buscarla.', 'Una colecistitis no cede al corregir la CAD; daría dolor persistente en el hipocondrio derecho.', 'Una perforación causa dolor persistente con irritación peritoneal que no mejora al tratar la acidosis.'],
      ref: "Kitabchi, Diabetes Care 2009"
    }),
    { topic: 'cad', subj: 'endo', id: 'cad-21', dif: 3, stem: 'Mujer de 47 años con DM2 en tratamiento con metformina y empagliflozina, con 3 días de gastroenteritis y comiendo muy poco. Náusea, dolor abdominal y respiración profunda. PA 104/66 mmHg, FC 112 lpm. Glucosa 176 mg/dL, pH 7.12, HCO₃ 8 mEq/L, brecha aniónica 25, β-hidroxibutirato 5.8 mmol/L, K 4.4 mEq/L, Cr 1.2 mg/dL. Ya recibió 1 L de cristaloide. Además de suspender la empagliflozina, ¿cuál es el tratamiento?', opts: ['Insulina regular IV, dextrosa al 5–10 % desde el inicio y KCl', 'Solo líquidos IV con KCl, porque la glucosa no llega a 250 mg/dL', 'Insulina regular IV y KCl, sin dextrosa para no subir la glucosa', 'Bicarbonato IV con KCl y diferir la insulina hasta pH de 7.2', 'Insulina lispro SC cada 2 horas con KCl en los líquidos IV'], ans: 0,
      exp: 'Es una CAD euglucémica por iSGLT2: acidosis con brecha alta y β-hidroxibutirato de 5.8 con glucosa menor de 250. Se trata la cetosis, no la glucosa: insulina IV para frenar las cetonas y, como la glucosa ya es menor de 250, dextrosa desde el principio para poder sostenerla. Con K de 4.4 se agregan 10–20 mEq de KCl por litro.', why: ['', 'La acidosis la causan las cetonas y solo la insulina frena su producción; la glucosa casi normal se debe a la glucosuria del iSGLT2.', 'Con glucosa de 176 mg/dL, la insulina sin dextrosa causaría hipoglucemia y obligaría a suspenderla antes de cerrar la cetosis.', 'El bicarbonato se reserva para pH menor de 7.0; con pH de 7.12 no está indicado y la insulina no se retrasa.', 'Con HCO₃ de 8 mEq/L la CAD es grave y requiere infusión IV; el análogo rápido SC solo sirve en la CAD leve a moderada.'], ref: 'Umpierrez, Diabetes Care 2024' },
    { topic: 'cad', subj: 'endo', id: 'cad-22', dif: 3, stem: 'Hombre de 81 años con DM2, 5 días de confusión progresiva y poca ingesta de agua. PA 92/58 mmHg, FC 114 lpm, mucosas secas. Glucosa 1,000 mg/dL, Na 141 mEq/L, pH 7.36, HCO₃ 21 mEq/L, β-hidroxibutirato 0.8 mmol/L, K 4.6 mEq/L, osmolaridad efectiva 338 mOsm/kg. Tras 6 horas de salina 0.9 % con balance positivo de 2.5 L e insulina IV, la PA es de 118/70 mmHg y orina 60 mL/h; glucosa 860 mg/dL, Na 147 mEq/L y osmolaridad efectiva 342 mOsm/kg. ¿Qué solución indicas ahora?', opts: ['Salina 0.9 % a 250–500 mL/h', 'Salina 0.45 % a 250–500 mL/h', 'Dextrosa al 5 % a 250–500 mL/h', 'Salina al 3 % en bolo de 150 mL', 'Albúmina al 5 %, 500 mL en 30 minutos'], ans: 1,
      exp: 'Ya repuso volumen (PA 118/70, orina 60 mL/h, balance positivo de 2.5 L) y recibe insulina, pero la osmolaridad efectiva no baja (338 → 342) y el Na corregido es de unos 159 mEq/L (147 + 1.6 × 7.6): le falta agua libre y va la salina 0.45 %. Un Na que sube mientras la osmolaridad baja no basta para cambiarla (consenso 2024). Meta: bajar la osmolaridad 3–8 mOsm/kg por hora.', why: ['La salina 0.9 % se mantiene mientras la osmolaridad baje; aquí subió de 338 a 342 pese al balance positivo y la insulina.', '', 'La dextrosa se agrega cuando la glucosa baja de 250 mg/dL; con 860 mg/dL agravaría la hiperglucemia.', 'La salina hipertónica es para la hiponatremia grave sintomática; él tiene Na de 147 mEq/L y la osmolaridad le sigue subiendo.', 'Los coloides no superan a los cristaloides ni aportan el agua libre que le falta; además ya no está hipotenso.'], ref: 'Umpierrez, Diabetes Care 2024' },
    { topic: 'cad', subj: 'endo', id: 'cad-23', dif: 3, stem: 'Hombre de 63 años con DM2 en tratamiento con insulina, traído porque lo encontraron estuporoso; omitió la insulina 2 días por gripe. T 36.9 °C, PA 128/80 mmHg, FC 104 lpm, Glasgow 10, protege la vía aérea, sin rigidez de nuca. Glucosa 390 mg/dL, Na 134 mEq/L, pH 7.24, HCO₃ 13 mEq/L, β-hidroxibutirato 4.1 mmol/L, osmolaridad efectiva 290 mOsm/kg. Se inician líquidos e insulina. ¿Cuál es el siguiente paso?', opts: ['Manitol IV por edema cerebral de la cetoacidosis', 'Bicarbonato IV para corregir la acidosis que lo deprime', 'Esperar a que despierte con la corrección metabólica', 'Punción lumbar para descartar meningoencefalitis bacteriana', 'TAC de cráneo simple para buscar otra causa del estupor'], ans: 4,
      exp: 'En las crisis hiperglucémicas el estado mental se correlaciona con la osmolaridad: el estupor o el coma suelen aparecer con osmolaridad efectiva mayor de 320 mOsm/kg. Con 290 y un pH de 7.24, la crisis no explica su Glasgow de 10: hay que buscar otra causa, empezando por una TAC de cráneo (EVC, hemorragia, trauma), sin dejar de tratar la CAD.', why: ['El edema cerebral aparece de 4 a 12 horas después de iniciar el tratamiento, sobre todo en niños, no al ingreso de un adulto.', 'El bicarbonato solo se indica con pH menor de 7.0; con pH de 7.24 no está indicado ni explica el estupor.', 'Con osmolaridad efectiva de 290 mOsm/kg la crisis no explica el estupor; esperar retrasa el diagnóstico de un EVC o una hemorragia.', 'Está afebril y sin rigidez de nuca; además, con alteración del estado de alerta la imagen de cráneo va antes de la punción.', ''], ref: 'Kitabchi, Diabetes Care 2009' },
    { topic: 'cad', subj: 'endo', id: 'cad-24', dif: 2, stem: 'Mujer de 22 años con DM1 tratada por cetoacidosis con insulina regular IV y dextrosa. A las 12 horas está alerta y pide de comer. Glucosa 168 mg/dL, pH venoso 7.26, HCO₃ 16 mEq/L, brecha aniónica 16, β-hidroxibutirato 1.4 mmol/L, K 4.2 mEq/L. ¿Cómo interpretas estos resultados y cuál es la conducta con la insulina?', opts: ['La CAD se resolvió: aplica glargina y suspende la infusión 2 h después', 'La glucosa ya está en meta: suspende la infusión y usa escala móvil SC', 'La CAD persiste: sigue la infusión IV con dextrosa hasta resolverla', 'La CAD persiste por falta de bicarbonato: agrega bicarbonato IV', 'Hay acidosis hiperclorémica por salina: pasa ya a insulina SC'], ans: 2,
      exp: 'Criterios de CAD resuelta (consenso 2024): β-hidroxibutirato menor de 0.6 mmol/L y pH venoso de 7.3 o más (o HCO₃ de 18 o más). Ella tiene 1.4 mmol/L, pH 7.26 y brecha de 16: la cetosis sigue. Que pida comer no basta; la glucosa de 168 se sostiene con dextrosa mientras la insulina IV termina de apagar las cetonas.', why: ['Para pasar a SC la CAD debe estar resuelta, con β-hidroxibutirato menor de 0.6 y pH de 7.3 o más; aquí no se cumple.', 'La meta es la cetosis, no la glucosa; además, la escala móvil sola está desaconsejada y sin basal la cetosis regresaría.', '', 'El bicarbonato se reserva para pH menor de 7.0; la acidosis se corrige al seguir la insulina, que frena las cetonas.', 'Con brecha aniónica de 16 y β-hidroxibutirato de 1.4, la acidosis todavía es por cetonas y no hiperclorémica.'], ref: 'Umpierrez, Diabetes Care 2024' }
  ]
};
