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
            say: 'Semana diez de Hematología: el mieloma múltiple y las gammapatías monoclonales. Una célula plasmática se clona y produce una sola inmunoglobulina, el pico monoclonal. Vas a ver cómo daña el hueso, el riñón y la médula, y cuándo se trata.' },
          { v: { k: 'case', t: 'Dolor lumbar que no cede', p: { name: 'Don Ernesto', age: 68, sex: 'H', skin: '#C98B62', hair: '#B0B0B0', gown: '#FF8FD0' }, text: 'Dolor lumbar de 3 meses que no cede con reposo, cansancio y dos neumonías este año. Ahora estreñido y confundido.', vit: { Hb: '8.9', Cr: '2.4', Ca: '12.6', Prot: '9.8' } },
            say: 'Don Ernesto tiene sesenta y ocho años y tres meses con dolor lumbar que no mejora con reposo, cansancio y dos neumonías este año. En los últimos días está estreñido y confundido. Tiene hemoglobina de ocho punto nueve, creatinina de dos punto cuatro, calcio de doce punto seis y proteínas totales altas con albúmina normal.' },
          { v: { k: 'flow', t: 'Espectro', steps: ['GMSI: pico pequeño, sin daño', 'Mieloma latente: más clonas, sin daño', 'Mieloma activo: daño a órganos (CRAB)', 'Leucemia de células plasmáticas'] },
            say: 'Las gammapatías son un espectro. La gammapatía monoclonal de significado incierto tiene un pico pequeño y ningún daño, y progresa alrededor de uno por ciento al año. El mieloma latente tiene más células clonales pero tampoco daño. El mieloma activo ya causa daño a órganos. Y en el extremo, la leucemia de células plasmáticas.' }
        ] },
        { ch: 'CRAB y otros daños', sc: [
          { v: { k: 'mech', t: 'El clon se come el hueso',
              nodes: [{ id: 'clon', l: 'Plasmáticas', ic: 'marrow', st: 'bad', at: [0, 1] }, { id: 'ost', l: 'Osteoclastos', ic: 'cell', st: 'up', at: [1, 0] },
                { id: 'hue', l: 'Lisis ósea', ic: 'bone', st: 'bad', at: [2, 0] }, { id: 'ca', l: 'Calcio 12.6', ic: 'ca', st: 'up', at: [2, 1] },
                { id: 'conf', l: 'Confusión', ic: 'brain', st: 'bad', at: [2, 2] }, { id: 'an', l: 'Hb 8.9', ic: 'rbc', st: 'down', at: [1, 2] }],
              links: [['clon', 'ost'], ['ost', 'hue'], ['hue', 'ca'], ['ca', 'conf'], ['clon', 'an']],
              beats: ['clon', 'ost', 'hue', 'ca', 'conf', 'an'],
              block: { at: 'ost', by: 'Ácido zoledrónico', ic: 'syringe' } },
            say: 'Las células plasmáticas clonales de don Ernesto llenan su médula ósea, y desde ahí dañan todo lo que tienen alrededor. Sueltan señales que despiertan a los osteoclastos, las células que comen hueso, y apagan a los osteoblastos que lo reparan. El hueso queda perforado por dentro: son las lesiones líticas, que duelen y se fracturan. El calcio del hueso destruido pasa a la sangre: el de don Ernesto está en doce punto seis. Ese calcio alto lo tiene confundido y estreñido, y además le daña el riñón. El clon también desplaza a las células que hacen sangre: su hemoglobina es de ocho punto nueve. El ácido zoledrónico frena a los osteoclastos, protege el hueso y baja el calcio; se da a todos los pacientes con mieloma.' },
          { v: { k: 'organ', t: 'El esqueleto de don Ernesto', ids: ['vertebrae', 'skull-hyoid-and-larynx', 'thoracic-cage', 'lumbar-intervertebral-discs'], ls: ['Vértebras: dolor y aplastamiento', 'Cráneo en sacabocado', 'Costillas: fracturas', 'Discos: respetados'] },
            say: 'Ahora mira dónde perfora el hueso. Las vértebras son lo más afectado: de ahí el dolor lumbar de don Ernesto, y se aplastan; si aparece debilidad de piernas, es compresión medular. En el cráneo los agujeros son redondos y limpios, en sacabocado, sin borde de hueso nuevo. Las costillas y el esternón se fracturan con golpes mínimos. Los discos se respetan: el mieloma destruye el cuerpo de la vértebra, y un disco destruido con fiebre sugiere infección.' },
          { v: { k: 'predict', q: 'Don Ernesto tiene el hueso lleno de lesiones líticas. ¿Qué muestra la gammagrafía ósea?', opts: ['Captación difusa', 'Captación normal', 'Captación en un foco'], a: 1,
              then: { k: 'mech', t: 'Por qué la gammagrafía no ve el mieloma',
                nodes: [{ id: 'obl', l: 'Osteoblastos', ic: 'bone', st: 'down', at: [0, 0] }, { id: 'hn', l: 'Hueso nuevo', ic: 'bone', st: 'down', at: [1, 0] },
                  { id: 'gam', l: 'Gammagrafía', ic: 'gauge', at: [2, 0] }, { id: 'fa', l: 'Fosfatasa alc.', ic: 'enzyme', at: [1, 1] }],
                links: [['obl', 'hn'], ['hn', 'gam'], ['obl', 'fa']],
                beats: ['gam', 'obl', 'hn', 'fa'] } },
            say: 'Predice. Don Ernesto tiene el hueso lleno de lesiones líticas. ¿Qué mostrará la gammagrafía ósea?',
            exp: 'Sale normal, aunque el hueso de don Ernesto esté lleno de agujeros. Recuerda que en el mieloma los osteoblastos están apagados. La gammagrafía no ve agujeros: ve hueso nuevo, y aquí nadie lo fabrica. Por la misma razón, la fosfatasa alcalina, que también sale de los osteoblastos, suele ser normal.' },
          { v: { k: 'tip', kind: 'trap', t: 'La gammagrafía ósea sale NEGATIVA en mieloma: las lesiones son líticas sin osteoblastos. Pide TC de cuerpo entero de baja dosis, PET-CT o RM.' },
            say: 'Trampa de examen: pedir gammagrafía ósea en el mieloma. Para ver las lesiones se pide tomografía de cuerpo entero de baja dosis, PET CT o resonancia.' },
          { v: { k: 'mech', t: 'Riñón de mieloma: cilindros que tapan',
              nodes: [{ id: 'cl', l: 'Cad. ligeras', ic: 'antibody', st: 'up', at: [0, 0] }, { id: 'tub', l: 'Túbulo distal', ic: 'kidney', at: [1, 0] },
                { id: 'cil', l: 'Cilindros', ic: 'crystal', st: 'bad', at: [2, 0] }, { id: 'pre', l: 'Deshidratación', ic: 'fluid', st: 'bad', at: [1, 1] },
                { id: 'cr', l: 'Creatinina 2.4', ic: 'gauge', st: 'up', at: [2, 1] }],
              links: [['cl', 'tub'], ['tub', 'cil'], ['pre', 'cil'], ['cil', 'cr']],
              beats: ['cl', 'tub', 'cil', 'pre', 'cr'],
              block: { at: 'cl', by: 'Bortezomib + dexa', ic: 'pill' }, at: [0, 2, 3, 4, 5, 6] },
            say: 'Ahora el riñón. El clon de don Ernesto fabrica cadenas ligeras de sobra, y como son pequeñas se filtran por el glomérulo. En el túbulo distal se pegan a una proteína normal del riñón, la de Tamm-Horsfall. Juntas forman cilindros duros que tapan la nefrona como un corcho: es el riñón de mieloma. La deshidratación, el calcio alto, los antiinflamatorios y el contraste forman más cilindros: por eso se hidrata con salina y se evitan. La nefrona tapada deja de filtrar, y la creatinina de don Ernesto sube a dos punto cuatro. Lo que destapa el riñón es apagar la fábrica de cadenas: bortezomib con dexametasona, cuanto antes.' },
          { v: { k: 'list', t: 'CRAB', items: ['C: calcio alto (mayor de 11)', 'R: riñón (creatinina mayor de 2 o TFG menor de 40)', 'A: anemia (Hb menor de 10)', 'B: lesiones óseas líticas'] },
            say: 'Junta todo y tienes CRAB, con sus cortes. Calcio mayor de once. Riñón: creatinina mayor de dos o depuración menor de cuarenta. Anemia: hemoglobina menor de diez. Y una o más lesiones óseas líticas. Don Ernesto tiene las cuatro.' },
          { v: { k: 'list', t: 'Otros datos', items: ['Infecciones: hipogammaglobulinemia funcional', 'Rouleaux en el frotis', 'VSG muy alta, brecha proteica', 'Brecha aniónica baja', 'Hiperviscosidad (más en IgA y Waldenström)'] },
            say: 'Otros datos: infecciones repetidas, como las dos neumonías de don Ernesto, porque las inmunoglobulinas normales caen; eritrocitos en pilas de monedas, el rouleaux; sedimentación muy alta; proteínas totales altas con albúmina normal, la brecha proteica; brecha aniónica baja; y a veces hiperviscosidad.' }
        ] },
        { ch: 'Diagnóstico', sc: [
          { v: { k: 'predict', q: 'Si el mieloma de don Ernesto solo hiciera cadenas ligeras, ¿qué mostraría la electroforesis en suero?', opts: ['Un pico enorme', 'Casi normal', 'Dos picos'], a: 1,
              then: { k: 'mech', t: 'Cadenas ligeras: se escapan por la orina',
                nodes: [{ id: 'cl', l: 'Cad. ligeras', ic: 'antibody', st: 'up', at: [0, 0] }, { id: 'ri', l: 'Se filtran', ic: 'kidney', at: [1, 0] },
                  { id: 'ori', l: 'Bence Jones', ic: 'fluid', st: 'up', at: [2, 0] }, { id: 'sp', l: 'Suero sin pico', ic: 'gauge', st: 'down', at: [1, 1] }],
                links: [['cl', 'ri'], ['ri', 'ori'], ['ri', 'sp']],
                beats: ['sp', ['cl', 'ri'], 'ori'] } },
            say: 'Predice. Si el mieloma de don Ernesto solo fabricara cadenas ligeras, ¿qué mostraría la electroforesis de proteínas en suero?',
            exp: 'Casi normal: la electroforesis puede no mostrar ningún pico. Las cadenas ligeras son tan pequeñas que el riñón las filtra en pocas horas. Se van a la orina, la proteína de Bence Jones, en vez de quedarse en el suero a formar un pico. Por eso siempre pides cadenas ligeras libres en suero e inmunofijación en orina; la tira reactiva tampoco las detecta.' },
          { v: { k: 'flow', t: 'Estudios', steps: ['Electroforesis de proteínas en suero', 'Inmunofijación en suero y orina', 'Cadenas ligeras libres en suero (kappa y lambda)', 'Aspirado y biopsia de médula', 'TC de baja dosis, PET-CT o RM'] },
            say: 'Los estudios, en orden: electroforesis de proteínas en suero, que muestra el pico; inmunofijación en suero y orina, que dice qué inmunoglobulina es; cadenas ligeras libres en suero, kappa y lambda, porque uno de cada cinco mielomas solo hace cadenas ligeras; médula ósea; e imagen ósea.' },
          { v: { k: 'range', t: 'Células plasmáticas clonales en la médula', unit: '%', min: 0, max: 100,
              bands: [[10, 'GMSI', 'ok'], [60, 'Latente o activo', 'warn'], [100, 'SLiM: activo', 'bad']],
              stops: [4, 25, 75, 35], at: [0, 2, 3, 4] },
            say: 'La médula cuenta las células plasmáticas clonales. Menos de diez por ciento, con pico menor de tres gramos y sin daño, es una gammapatía de significado incierto. De diez a cincuenta y nueve ya es mieloma: latente si no hay daño, activo si hay CRAB. Sesenta o más es mieloma activo por sí solo, aunque no haya CRAB. Don Ernesto tiene treinta y cinco por ciento con CRAB completo: mieloma activo.' },
          { v: { k: 'list', t: 'Marcadores que ya definen mieloma (SLiM)', items: ['60% o más de células plasmáticas clonales', 'Cociente de cadenas ligeras 100 o más', 'Más de una lesión focal en la RM'] },
            say: 'Ese sesenta por ciento es uno de los tres marcadores SLiM, que definen mieloma activo aunque no haya CRAB. Los otros dos son un cociente de cadenas ligeras libres, afectada sobre no afectada, de cien o más, y más de una lesión focal en la resonancia.' },
          { v: { k: 'vs', a: 'GMSI', b: 'Mieloma activo', rows: [['Pico M', 'Menor de 3 g/dL', 'Cualquiera'], ['Plasmáticas en médula', 'Menos de 10%', '10% o más'], ['CRAB', 'No', 'Sí'], ['Conducta', 'Vigilar', 'Tratar']] },
            say: 'Compara los extremos. La gammapatía de significado incierto no daña nada y solo se vigila. El mieloma activo, con diez por ciento o más de plasmáticas, o un plasmocitoma, más un evento CRAB o SLiM, se trata.' },
          { v: { k: 'quiz', q: 'Hombre de 70 años con pico IgG de 1.2 g/dL, 4% de plasmáticas, Hb, Cr y Ca normales. ¿Qué haces?', opts: ['Iniciar quimioterapia', 'Vigilar sin tratar', 'Trasplante autólogo'], a: 1 },
            say: 'Pausa. Hombre de setenta años con pico IgG de uno punto dos gramos, cuatro por ciento de células plasmáticas y hemoglobina, creatinina y calcio normales. ¿Qué haces?',
            exp: 'Vigilancia: es una gammapatía monoclonal de significado incierto. No se trata; se repiten electroforesis, biometría, creatinina y calcio a los seis meses y luego de forma periódica, según su riesgo.' }
        ] },
        { ch: 'Tratamiento y urgencias', sc: [
          { v: { k: 'mech', t: 'Cómo muere la célula plasmática',
              nodes: [{ id: 'clon', l: 'Plasmática', ic: 'cell', st: 'bad', at: [0, 0] }, { id: 'ig', l: 'Fabrica Ig', ic: 'antibody', st: 'up', at: [1, 0] },
                { id: 'bas', l: 'Proteína mala', ic: 'toxin', st: 'up', at: [2, 0] }, { id: 'prot', l: 'Proteasoma', ic: 'enzyme', at: [2, 1] },
                { id: 'viva', l: 'Sobrevive', ic: 'cell', st: 'ok', at: [1, 1] }],
              links: [['clon', 'ig'], ['ig', 'bas'], ['bas', 'prot'], ['prot', 'viva']],
              beats: ['clon', 'ig', 'bas', 'prot', 'viva'],
              block: [{ at: 'prot', by: 'Bortezomib', ic: 'pill' }, { at: 'clon', by: 'Daratumumab (anti-CD38)', ic: 'syringe' }] },
            say: 'Para tratarlo, entiende a la célula plasmática: es una fábrica de anticuerpos. Produce tanta inmunoglobulina que trabaja siempre al límite. Muchas proteínas le salen mal dobladas, como basura de la fábrica. El proteasoma es el triturador que se lleva esa basura. Así la célula sobrevive a su propia producción. El bortezomib bloquea el proteasoma: la basura se acumula y la célula plasmática muere. El daratumumab se pega al CD treinta y ocho de su superficie y la marca para que el sistema inmune la destruya.' },
          { v: { k: 'list', t: 'Tratamiento del mieloma', items: ['Cuádruple: daratumumab + bortezomib + lenalidomida + dexametasona', 'Apto: trasplante autólogo tras la inducción', 'Mantenimiento con lenalidomida', 'Bisfosfonato o denosumab para el hueso', 'Profilaxis de trombosis con lenalidomida'] },
            say: 'Hoy se induce con cuatro fármacos: daratumumab, bortezomib, lenalidomida, que es un inmunomodulador, y dexametasona. Si el paciente es apto, sigue trasplante autólogo y mantenimiento con lenalidomida. Todos reciben ácido zoledrónico o denosumab para el hueso, y con lenalidomida, profilaxis de trombosis.' },
          { v: { k: 'predict', q: 'Don Ernesto: calcio 12.6, confundido y seco. ¿Qué va primero?', opts: ['Furosemida IV', 'Salina IV', 'Zoledronato IV'], a: 1,
              then: { k: 'mech', t: 'Hipercalcemia: un círculo vicioso',
                nodes: [{ id: 'ca', l: 'Calcio 12.6', ic: 'ca', st: 'up', at: [0, 0] }, { id: 'pol', l: 'Orina de más', ic: 'kidney', st: 'up', at: [1, 0] },
                  { id: 'des', l: 'Deshidratado', ic: 'fluid', st: 'down', at: [1, 1] }, { id: 'fil', l: 'Filtra menos', ic: 'kidney', st: 'down', at: [0, 1] }],
                links: [['ca', 'pol'], ['pol', 'des'], ['des', 'fil'], ['fil', 'ca']],
                beats: ['ca', 'pol', 'des', 'fil'],
                block: { at: 'des', by: 'Salina IV', ic: 'syringe' } } },
            say: 'Predice. Don Ernesto tiene calcio de doce punto seis, está confundido y seco. ¿Qué va primero?',
            exp: 'Salina intravenosa, porque el calcio alto deshidrata y la deshidratación sube el calcio. El calcio alto impide que el riñón concentre la orina, y don Ernesto orina de más. Así pierde agua sin darse cuenta y se deshidrata. Con menos volumen, el riñón filtra menos y elimina menos calcio, que sube todavía más. La salina rompe el círculo; luego el zoledronato frena a los osteoclastos y la calcitonina ayuda las primeras horas.' },
          { v: { k: 'list', t: 'Urgencias del mieloma', items: ['Hipercalcemia: salina, calcitonina, zoledronato', 'Riñón de mieloma: hidratación, dexametasona y bortezomib rápido', 'Compresión medular: dexametasona, RM urgente, radioterapia', 'Hiperviscosidad: plasmaféresis', 'Infecciones: vacunas, IgIV si recurrentes'] },
            say: 'Repasa las urgencias. Hipercalcemia: salina, calcitonina y zoledronato. Riñón de mieloma: hidratación y bortezomib con dexametasona rápido, sin antiinflamatorios ni contraste. Compresión medular: dexametasona, resonancia urgente y radioterapia o cirugía. Hiperviscosidad: plasmaféresis. Infecciones: vacunas, e inmunoglobulina si son recurrentes.' },
          { v: { k: 'mech', t: 'Amiloidosis AL: proteína que se apila',
              nodes: [{ id: 'cl', l: 'Cadenas λ', ic: 'antibody', st: 'up', at: [0, 1] }, { id: 'fib', l: 'Fibrillas', ic: 'crystal', st: 'bad', at: [1, 1] },
                { id: 'ri', l: 'Nefrótico', ic: 'kidney', st: 'bad', at: [2, 0] }, { id: 'cor', l: 'IC restrictiva', ic: 'heart', st: 'bad', at: [2, 1] },
                { id: 'len', l: 'Macroglosia', ic: 'muscle', st: 'bad', at: [2, 2] }],
              links: [['cl', 'fib'], ['fib', 'ri'], ['fib', 'cor'], ['fib', 'len']],
              beats: ['cl', 'fib', 'ri', 'cor', 'len'] },
            say: 'La amiloidosis AL es otra gammapatía: el clon suelta cadenas ligeras, sobre todo lambda, que se doblan mal. Se apilan en fibrillas rígidas de amiloide que se depositan entre las células de los órganos. En el glomérulo dejan escapar proteína: síndrome nefrótico, con riñones de tamaño normal o grandes. En el corazón engrosan la pared y la vuelven rígida: insuficiencia cardiaca restrictiva con voltaje bajo en el electrocardiograma. En la lengua dan macroglosia; también hay púrpura alrededor de los ojos, neuropatía y hígado grande. Se confirma con biopsia de grasa abdominal teñida con rojo Congo: birrefringencia verde manzana.' },
          { v: { k: 'quiz', q: 'Don Ernesto: dolor lumbar, Ca 12.6, Cr 2.4, Hb 8.9. ¿Qué pides?', opts: ['Gammagrafía ósea y fosfatasa alcalina', 'Inmunofijación y cadenas ligeras libres', 'Antígeno prostático y TC de columna'], a: 1 },
            say: 'Pausa. Con dolor lumbar, calcio alto, creatinina alta y anemia, ¿qué estudios pides a don Ernesto?',
            exp: 'Electroforesis e inmunofijación en suero y orina, cadenas ligeras libres y médula ósea, además de imagen ósea con tomografía de baja dosis. La gammagrafía ósea sale negativa en el mieloma.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Don Ernesto: final del caso', items: ['Pico IgG kappa; cociente de cadenas 180', '35% de plasmáticas en médula', 'TC: lesiones líticas en vértebras y cráneo', 'Salina, zoledronato; Ca normal en 3 días', 'Dara-VRd; trasplante autólogo después'] },
            say: 'Don Ernesto tiene un pico IgG kappa, un cociente de cadenas ligeras de ciento ochenta y treinta y cinco por ciento de células plasmáticas: mieloma activo, con un marcador SLiM de más. La tomografía muestra lesiones líticas en vértebras y cráneo. Recibe salina y zoledronato, y su calcio se normaliza en tres días. Inicia daratumumab, bortezomib, lenalidomida y dexametasona, y después se valorará trasplante autólogo.' },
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
<li><b>CRAB</b>: <b>C</b>alcio &gt;11 mg/dL (o &gt;1 mg/dL sobre el límite normal) · <b>R</b>iñón: creatinina &gt;2 mg/dL o depuración &lt;40 mL/min · <b>A</b>nemia: Hb &lt;10 o 2 g/dL por debajo del normal · <b>B</b>one: ≥1 lesión lítica.</li>
<li><b>SLiM</b> (definen mieloma aunque no haya CRAB): ≥<b>60 %</b> plasmáticas, cociente de cadenas ligeras ≥<b>100</b> (con la cadena afectada ≥100 mg/L), &gt;1 lesión focal en <b>RM</b>.</li>
<li>Otros: dolor óseo (lumbar), fracturas patológicas, <b>infecciones</b> (neumococo; hipogammaglobulinemia funcional), <b>rouleaux</b>, VSG muy alta, brecha proteica (proteínas totales − albúmina &gt;4), brecha aniónica baja, hiperviscosidad, neuropatía, amiloidosis.</li>
<li>Riñón de mieloma: nefropatía por cilindros de cadenas ligeras; precipitan deshidratación, AINE, contraste, hipercalcemia.</li>
</ul>` },
        { h: 'Diagnóstico', html: `
<ul>
<li><b>Electroforesis de proteínas en suero</b> + <b>inmunofijación en suero y orina</b> + <b>cadenas ligeras libres en suero</b> (κ/λ). La tira reactiva de orina no detecta Bence Jones.</li>
<li><b>Aspirado y biopsia de médula</b>: % de plasmáticas clonales; FISH para riesgo citogenético (alto riesgo, IMWG 2025: del(17p) o mutación de <i>TP53</i>; t(4;14), t(14;16) o t(14;20) cuentan si van con ganancia 1q o del(1p32)).</li>
<li>Imagen: <b>TC de cuerpo entero de baja dosis</b>, PET-CT o RM. La <b>gammagrafía ósea es negativa</b> (lesiones líticas sin actividad osteoblástica); fosfatasa alcalina normal.</li>
<li>Estadificación: <b>R-ISS / R2-ISS</b> (albúmina, β2-microglobulina, LDH, citogenética).</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li>Inducción: <b>cuádruple con daratumumab</b> (anti-CD38) + <b>bortezomib</b> (inhibidor del proteasoma) + <b>lenalidomida</b> (inmunomodulador) + <b>dexametasona</b> (D-VRd).</li>
<li>Apto: <b>trasplante autólogo</b> de progenitores tras la inducción; mantenimiento con lenalidomida. No apto: daratumumab + lenalidomida + dexametasona (DRd); si no es frágil, también D-VRd (CEPHEUS) o isatuximab-VRd (IMROZ).</li>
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
        'IMWG 2014: criterios de mieloma con CRAB o marcadores SLiM (≥60% plasmáticas, cociente de cadenas ≥100 con la cadena afectada ≥100 mg/L, >1 lesión en RM).',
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
    ['CRAB', 'Calcio >11 (o >1 sobre el normal), Riñón (Cr >2), Anemia (Hb <10), lesiones óseas líticas'],
    ['SLiM', '≥60% plasmáticas, cociente de cadenas ligeras ≥100 (cadena afectada ≥100 mg/L), >1 lesión focal en RM'],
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
    q({ id: 'mieloma-01', dif: 1, stem: 'Hombre de 68 años con dolor lumbar, Hb 8.9, Cr 2.4 y Ca 12.6. ¿Qué sospechas?', opts: ['Metástasis de cáncer de próstata', 'Mieloma múltiple', 'Hiperparatiroidismo primario', 'Sarcoidosis', 'Enfermedad de Paget ósea'], ans: 1,
      exp: 'Calcio alto, falla renal, anemia y dolor óseo (CRAB) en un adulto mayor: sospecha mieloma múltiple y pide electroforesis, inmunofijación y cadenas ligeras libres.', why: ['Las metástasis prostáticas suelen ser blásticas, con fosfatasa alcalina alta y rara vez hipercalcemia; el CRAB completo apunta a mieloma.', '', 'El hiperparatiroidismo primario explica la hipercalcemia, pero no la anemia ni la lesión renal que completan el CRAB.', 'La sarcoidosis puede dar hipercalcemia por exceso de calcitriol, pero no dolor óseo lumbar ni anemia de este grado.', 'El Paget eleva la fosfatasa alcalina con calcio normal y no causa anemia ni insuficiencia renal.'], ref: 'IMWG 2014' }),
    q({ id: 'mieloma-02', dif: 2, stem: '¿Qué estudios forman el tamizaje de gammapatía monoclonal?', opts: ['Electroforesis en suero como única prueba', 'Electroforesis, inmunofijación y cadenas ligeras libres', 'Electroforesis en suero y tira reactiva de orina', 'Inmunoglobulinas cuantitativas, VSG y proteínas en orina de 24 h', 'Gammagrafía ósea y fosfatasa alcalina sérica'], ans: 1,
      exp: 'Electroforesis e inmunofijación en suero y orina más cadenas ligeras libres en suero (kappa y lambda): la combinación detecta casi todos los mielomas, incluidos los de cadenas ligeras, que pueden dar una electroforesis casi normal.', why: ['La electroforesis sola pierde los mielomas de cadenas ligeras y los picos pequeños; necesita inmunofijación y cadenas ligeras libres.', '', 'La tira reactiva detecta albúmina, no cadenas ligeras (Bence Jones), así que no sirve para tamizar gammapatía.', 'Estas pruebas miden cantidad de proteína pero no demuestran clonalidad; un pico monoclonal pequeño puede pasar inadvertido.', 'La gammagrafía suele salir negativa en el mieloma porque las lesiones son líticas, y la fosfatasa alcalina suele ser normal.'], ref: 'IMWG' }),
    q({ id: 'mieloma-03', dif: 2, stem: '¿Por qué la gammagrafía ósea puede salir negativa en el mieloma?', opts: ['Las lesiones son blásticas y no captan el radiotrazador', 'Las lesiones son líticas sin actividad osteoblástica', 'El mieloma rara vez afecta el esqueleto axial', 'La insuficiencia renal impide la captación del radiotrazador', 'La paraproteína se une al radiotrazador y lo inactiva'], ans: 1,
      exp: 'El mieloma inhibe a los osteoblastos (DKK1): lesiones puramente líticas, fosfatasa alcalina normal.', why: ['Las lesiones blásticas, como las de cáncer de próstata, captan intensamente en la gammagrafía; las del mieloma son líticas.', '', 'El mieloma afecta sobre todo el esqueleto axial: columna, cráneo, pelvis y costillas, de ahí el dolor lumbar.', 'La falla renal altera la eliminación del trazador, pero la gammagrafía negativa se debe a la falta de osteoblastos activos.', 'La paraproteína no inactiva el radiotrazador; la captación depende de la actividad osteoblástica, que en el mieloma está suprimida.'], ref: 'IMWG' }),
    q({ id: 'mieloma-04', dif: 2, stem: 'Hombre de 70 años con pico IgG de 1.2 g/dL, 4% de plasmáticas y sin CRAB. ¿Conducta?', opts: ['Quimioterapia con bortezomib y dexametasona', 'Vigilancia con electroforesis periódica', 'Trasplante autólogo tras inducción', 'Radioterapia a la columna lumbar', 'Ácido zoledrónico y dexametasona mensuales'], ans: 1,
      exp: 'Pico menor de 3 g/dL, menos de 10% de plasmáticas clonales y sin CRAB es GMSI: progresa a mieloma alrededor de 1% por año, así que solo se vigila con electroforesis y laboratorios periódicos.', why: ['La quimioterapia se reserva para mieloma activo con CRAB o un marcador SLiM; la GMSI no se trata.', '', 'El trasplante autólogo es consolidación del mieloma activo en pacientes aptos, no de una GMSI asintomática.', 'La radioterapia se usa en plasmocitoma o dolor óseo focal; este paciente no tiene lesión ósea.', 'Los bisfosfonatos se indican en mieloma activo con enfermedad ósea, no en una GMSI sin datos CRAB.'], ref: 'Kyle 2018' }),
    q({ id: 'mieloma-05', dif: 2, stem: 'Hallazgo en frotis típico del mieloma.', opts: ['Esquistocitos (fragmentos de eritrocito)', 'Rouleaux (pilas de monedas)', 'Dacriocitos (en lágrima)', 'Esferocitos (sin palidez central)', 'Dianocitos (células en diana)'], ans: 1,
      exp: 'La paraproteína reduce la carga negativa de los eritrocitos: pilas de monedas.', why: ['Los esquistocitos indican hemólisis microangiopática, como PTT, SHU o CID, no una paraproteinemia.', '', 'Los dacriocitos sugieren mielofibrosis o infiltración medular con fibrosis, no son el hallazgo típico del mieloma.', 'Los esferocitos se ven en la esferocitosis hereditaria y en la anemia hemolítica autoinmune caliente.', 'Las células en diana aparecen en talasemia, hepatopatía y hemoglobinopatía C, no por paraproteína.'], ref: 'Hoffman' }),
    q({ id: 'mieloma-06', dif: 3, stem: 'Paciente sin CRAB con 65% de plasmáticas clonales en médula. ¿Diagnóstico?', opts: ['GMSI de alto riesgo', 'Mieloma latente (smoldering)', 'Mieloma múltiple activo', 'Plasmocitoma solitario óseo', 'Macroglobulinemia de Waldenström'], ans: 2,
      exp: '≥60% de plasmáticas clonales en médula es un marcador SLiM (la S de sixty): define mieloma activo aunque no haya CRAB. Los otros SLiM son cociente de cadenas ligeras libres ≥100 y más de una lesión focal en la RM.', why: ['La GMSI exige menos de 10% de plasmáticas clonales en médula; aquí hay 65%.', 'El mieloma latente tiene 10 a 59% de plasmáticas sin CRAB ni SLiM; con 65% ya cumple criterio de mieloma.', '', 'El plasmocitoma solitario cursa con médula sin infiltración clonal o con menos de 10%, no con 65%.', 'Waldenström es una infiltración linfoplasmocítica con pico IgM, no 65% de células plasmáticas clonales.'], ref: 'IMWG 2014' }),
    q({ id: 'mieloma-07', dif: 2, stem: 'Inducción estándar actual en mieloma apto para trasplante.', opts: ['Melfalán, prednisona y talidomida', 'Daratumumab, bortezomib, lenalidomida y dexametasona', 'Rituximab, ciclofosfamida, doxorrubicina, vincristina y prednisona', 'Bortezomib y dexametasona como doblete', 'Daratumumab, lenalidomida y dexametasona'], ans: 1,
      exp: 'En el candidato a trasplante la inducción estándar es D-VRd (daratumumab, bortezomib, lenalidomida y dexametasona; PERSEUS), seguida de trasplante autólogo y mantenimiento con lenalidomida.', why: ['MPT fue el esquema clásico para no candidatos a trasplante y hoy está superado por combinaciones con anti-CD38.', '', 'Ese esquema es R-CHOP, el tratamiento del linfoma B difuso de células grandes, no del mieloma múltiple.', 'El doblete bortezomib-dexametasona es inferior a los cuádruples con anti-CD38 y ya no es estándar en el candidato a trasplante.', 'DRd es el estándar del paciente no apto para trasplante (MAIA); en el apto se usa el cuádruple con bortezomib.'], ref: 'PERSEUS 2024' }),
    q({ id: 'mieloma-08', dif: 2, stem: 'Efecto adverso característico del bortezomib.', opts: ['Trombosis venosa profunda', 'Neuropatía periférica sensitiva', 'Fibrosis pulmonar intersticial progresiva', 'Cistitis hemorrágica', 'Prolongación del intervalo QT'], ans: 1,
      exp: 'El bortezomib causa neuropatía periférica sensitiva, a menudo dolorosa y menor si se aplica por vía subcutánea; también reactiva el zóster, por lo que se da profilaxis con aciclovir.', why: ['La trombosis venosa es el efecto característico de lenalidomida y talidomida, sobre todo combinadas con dexametasona.', '', 'La fibrosis pulmonar es la toxicidad típica de la bleomicina, no de los inhibidores del proteasoma.', 'La cistitis hemorrágica la causan ciclofosfamida e ifosfamida por la acroleína y se previene con mesna.', 'La prolongación del QT es la toxicidad clásica del trióxido de arsénico usado en leucemia promielocítica.'], ref: 'NCCN' }),
    q({ id: 'mieloma-09', dif: 2, stem: 'Paciente con mieloma que inicia lenalidomida. ¿Qué profilaxis necesita?', opts: ['Aspirina o HBPM contra tromboembolia venosa', 'Trimetoprim-sulfametoxazol contra Pneumocystis', 'Aciclovir contra reactivación de zóster', 'Fluconazol contra candidiasis invasiva', 'Isoniazida contra reactivación de tuberculosis'], ans: 0,
      exp: 'Lenalidomida y talidomida (IMiD), sobre todo con dexametasona, aumentan el riesgo de TEV: aspirina si el riesgo es bajo y HBPM o anticoagulante directo si es alto.', why: ['', 'La profilaxis contra Pneumocystis se indica con esteroides prolongados a dosis altas; no es el riesgo propio de la lenalidomida.', 'El aciclovir se da con bortezomib o daratumumab por reactivación de zóster; el riesgo propio de la lenalidomida es trombótico.', 'El fluconazol profiláctico se reserva para neutropenias profundas y prolongadas, como la inducción de leucemia aguda.', 'La isoniazida se da en TB latente antes de un anti-TNF; la lenalidomida no reactiva tuberculosis de forma característica.'], ref: 'IMWG' }),
    q({ id: 'mieloma-10', dif: 2, stem: 'Fármaco óseo indicado en todo mieloma activo.', opts: ['Teriparatida subcutánea diaria', 'Ácido zoledrónico o denosumab', 'Calcitonina nasal de forma crónica', 'Raloxifeno o estrógenos', 'Romosozumab mensual'], ans: 1,
      exp: 'Todo mieloma activo recibe ácido zoledrónico o denosumab porque reducen fracturas y eventos óseos; se prefiere denosumab si hay ERC y antes de iniciarlos se revisa la dentadura por el riesgo de osteonecrosis maxilar.', why: ['La teriparatida es anabólica y está contraindicada con neoplasias o metástasis óseas por el riesgo teórico de osteosarcoma.', '', 'La calcitonina solo sirve unos días en la hipercalcemia aguda por taquifilaxia; no previene eventos óseos.', 'Raloxifeno y estrógenos tratan la osteoporosis posmenopáusica, pero no reducen los eventos óseos del mieloma.', 'El romosozumab es para osteoporosis grave y no está indicado para prevenir eventos óseos en el mieloma.'], ref: 'IMWG' }),
    q({ id: 'mieloma-11', dif: 3, stem: 'Hombre con síndrome nefrótico, macroglosia, púrpura periorbitaria e IC con pared gruesa y voltaje bajo en el ECG. ¿Estudio confirmatorio?', opts: ['Biopsia de grasa abdominal con rojo Congo', 'Ecocardiograma con strain longitudinal global', 'Gammagrafía con pirofosfato de tecnecio', 'Anticuerpos anti-PLA2R en suero', 'Electromiografía de cuatro extremidades'], ans: 0,
      exp: 'Macroglosia, púrpura periorbitaria, síndrome nefrótico y miocardiopatía con pared gruesa y bajo voltaje sugieren amiloidosis AL; se confirma con biopsia de grasa abdominal teñida con rojo Congo: birrefringencia verde manzana con luz polarizada.', why: ['', 'El strain con preservación apical sugiere amiloidosis cardiaca, pero no confirma el depósito ni el tipo de amiloide.', 'El pirofosfato se usa para amiloidosis por transtiretina y solo es válido tras descartar gammapatía; no confirma AL.', 'Los anti-PLA2R apoyan nefropatía membranosa primaria, que no explica macroglosia, púrpura periorbitaria ni cardiopatía infiltrativa.', 'La electromiografía evalúa neuropatía, pero no demuestra el depósito de amiloide en tejido.'], ref: 'Palladini 2022' }),
    q({ id: 'mieloma-12', dif: 2, stem: 'Paciente con pico IgM, adenopatías, cefalea, visión borrosa y sangrado nasal. ¿Tratamiento urgente?', opts: ['Transfusión de concentrado eritrocitario', 'Recambio plasmático urgente', 'Rituximab en monoterapia', 'Hemodiálisis de urgencia', 'Flebotomía terapéutica'], ans: 1,
      exp: 'Pico IgM con cefalea, visión borrosa y epistaxis es hiperviscosidad por Waldenström: la plasmaféresis urgente retira la IgM, que es casi toda intravascular, y después se inicia el tratamiento de la enfermedad.', why: ['Transfundir eritrocitos aumenta todavía más la viscosidad; si se necesita, se hace después de la plasmaféresis.', '', 'El rituximab solo puede causar un aumento transitorio de IgM (flare) y agravar la hiperviscosidad.', 'La hemodiálisis no retira la IgM, que es una molécula muy grande; la que la elimina es la plasmaféresis.', 'La flebotomía trata la hiperviscosidad por eritrocitosis de la policitemia vera, no la causada por IgM.'], ref: 'NCCN' }),
    q({ id: 'mieloma-13', dif: 2, stem: '¿Qué fármaco evitas en un paciente con mieloma y creatinina en ascenso?', opts: ['Paracetamol para el dolor', 'Ibuprofeno para el dolor óseo', 'Dexametasona en pulsos semanales', 'Omeprazol como gastroprotector', 'Aciclovir con dosis ajustada a TFG'], ans: 1,
      exp: 'Los AINE y el contraste yodado empeoran la nefropatía por cilindros del mieloma: se evitan, se hidrata al paciente y el dolor se controla con paracetamol u opioides.', why: ['El paracetamol a dosis habituales no es nefrotóxico y es el analgésico de base en el mieloma con daño renal.', '', 'La dexametasona es parte del tratamiento del mieloma y ayuda a frenar la nefropatía por cilindros.', 'El omeprazol no causa nefropatía por cilindros y se usa para proteger el estómago durante la dexametasona.', 'El aciclovir ajustado a la función renal es la profilaxis indicada contra zóster durante el bortezomib.'], ref: 'IMWG' }),
    q({ id: 'mieloma-14', dif: 1, stem: '¿Cuál es el porcentaje mínimo de células plasmáticas clonales en médula que, junto con un evento definitorio, establece mieloma?', opts: ['≥5%', '≥20%', '≥10%', '≥30%', '≥60%'], ans: 2,
      exp: 'Mieloma: ≥10% de plasmáticas clonales en médula (o plasmocitoma demostrado por biopsia) más al menos un evento definitorio, sea CRAB o un marcador SLiM.', why: ['Con 5 a 9% de plasmáticas clonales no se cumple el criterio de mieloma; con pico y sin CRAB es GMSI.', 'El 20% fue el antiguo corte de leucemia de células plasmáticas en sangre, no el mínimo medular para mieloma.', '', 'El 30% era criterio mayor en clasificaciones antiguas; el IMWG exige solo 10% más un evento definitorio.', 'El 60% es un marcador SLiM que define mieloma por sí solo, pero no es el mínimo cuando ya hay CRAB.'], ref: 'IMWG 2014' }),
    q({ id: 'mieloma-15', dif: 3, stem: 'Mieloma con Ca 14.2, confusión y Cr 2.6. ¿Primer paso?', opts: ['Furosemida IV y restricción de líquidos', 'Salina IV, calcitonina y zoledronato', 'Bicarbonato IV y alopurinol oral', 'Hemodiálisis urgente con baño sin calcio', 'Zoledronato IV sin hidratación previa'], ans: 1,
      exp: 'Hipercalcemia grave con confusión: primero salina IV para recuperar volumen, calcitonina para un efecto rápido en 24-48 h y un antirresortivo (zoledronato ajustado o denosumab si la Cr está alta); la dexametasona del tratamiento del mieloma también ayuda.', why: ['La furosemida solo se usa si hay sobrecarga de volumen tras hidratar; restringir líquidos empeora la hipercalcemia.', '', 'Bicarbonato y alopurinol corresponden a la lisis tumoral; no bajan el calcio ni corrigen la deshidratación.', 'La diálisis se reserva para calcio muy alto con falla renal que impide hidratar o que no responde al manejo inicial.', 'El zoledronato tarda 2 a 4 días en actuar y sin hidratación previa daña más el riñón; primero va la salina.'], ref: 'IMWG' }),
    { topic: 'mieloma', subj: 'hemato', id: 'mieloma-16', dif: 3, stem: 'Hombre de 63 años asintomático al que se le encontraron proteínas totales altas en un chequeo. Electroforesis: pico monoclonal IgG kappa de 3.4 g/dL. Médula ósea: 18 % de células plasmáticas clonales. Hb 13.6 g/dL, Cr 0.9 mg/dL, Ca 9.4 mg/dL. Cociente de cadenas ligeras libres kappa/lambda de 9. La TC de cuerpo entero de baja dosis y la RM no muestran lesiones. ¿Cuál es el diagnóstico más probable?', opts: ['Gammapatía monoclonal de significado incierto', 'Mieloma múltiple activo', 'Mieloma múltiple latente', 'Plasmocitoma solitario óseo', 'Macroglobulinemia de Waldenström'], ans: 2,
      exp: 'Pico de 3 g/dL o más, o 10 a 59 % de plasmáticas clonales, sin CRAB ni marcadores SLiM, es mieloma latente: se vigila de cerca y solo se trata si es de alto riesgo. El cociente de 9 queda lejos del corte SLiM de 100 y la imagen no muestra lesiones.', why: ['La GMSI exige pico menor de 3 g/dL y menos de 10 % de plasmáticas clonales; aquí hay 3.4 g/dL y 18 %.', 'El mieloma activo requiere un evento CRAB o un marcador SLiM; aquí Hb, Cr, Ca e imagen son normales y el cociente es de 9.', '', 'El plasmocitoma solitario es una lesión ósea única con médula casi sin plasmáticas clonales; aquí no hay lesión y la médula tiene 18 %.', 'Waldenström produce un pico IgM con infiltrado linfoplasmocítico; este paciente tiene un pico IgG con células plasmáticas clonales.'], ref: 'IMWG 2014' },
    { topic: 'mieloma', subj: 'hemato', id: 'mieloma-17', dif: 3, stem: 'Mujer de 67 años con dolor lumbar de 2 meses y astenia. PA 128/76 mmHg. Hb 9.1 g/dL, Cr 2.6 mg/dL, Ca 11.8 mg/dL, proteínas totales 6.9 g/dL y albúmina 3.9 g/dL. La electroforesis de proteínas en suero no muestra pico monoclonal y la tira reactiva de orina es negativa para proteínas. La radiografía muestra aplastamiento de L2. ¿Cuál es el siguiente paso?', opts: ['Cadenas ligeras libres en suero e inmunofijación en suero y orina', 'Gammagrafía ósea con tecnecio para buscar metástasis en la columna', 'Repetir la electroforesis de proteínas en suero en 3 meses', 'Descartar gammapatía y estudiar hiperparatiroidismo primario', 'Biopsia renal percutánea como primer estudio'], ans: 0,
      exp: 'Anemia, creatinina y calcio altos con dolor lumbar son CRAB aunque la electroforesis no muestre pico: uno de cada cinco mielomas solo produce cadenas ligeras, que el riñón filtra en horas y la tira reactiva no detecta. Las cadenas ligeras libres en suero y la inmunofijación encuentran la clona.', why: ['', 'La gammagrafía sale negativa en el mieloma porque las lesiones son líticas sin osteoblastos, y no aclara la anemia ni la falla renal.', 'Esperar 3 meses retrasa el tratamiento de un probable mieloma con CRAB; una electroforesis normal no lo descarta.', 'Una electroforesis normal no descarta el mieloma de cadenas ligeras, y el hiperparatiroidismo no explica la anemia ni la lesión renal.', 'La biopsia renal se reserva para cuando los estudios de cadenas ligeras no aclaran la causa; primero se buscan las cadenas en sangre.'], ref: 'IMWG 2014' },
    { topic: 'mieloma', subj: 'hemato', id: 'mieloma-18', dif: 2, stem: 'Hombre de 71 años con mieloma de cadenas ligeras kappa recién diagnosticado, aún sin tratamiento, con Cr basal de 1.3 mg/dL. Por dolor tomó naproxeno 5 días y le realizaron una TC con contraste intravenoso. Ahora tiene náusea y oliguria: Cr 3.9 mg/dL, Ca 9.8 mg/dL, ácido úrico 6.1 mg/dL. Sedimento urinario sin eritrocitos, tira reactiva con trazas de proteína y cadenas ligeras kappa urinarias muy elevadas. ¿Qué mecanismo explica la lesión renal?', opts: ['Depósito de fibrillas de amiloide en el glomérulo con proteinuria nefrótica', 'Cristales de ácido úrico que obstruyen los túbulos por lisis celular', 'Nefrocalcinosis y vasoconstricción renal por hipercalcemia', 'Cadenas ligeras unidas a la proteína de Tamm-Horsfall que forman cilindros', 'Glomerulonefritis rápidamente progresiva por inmunocomplejos'], ans: 3,
      exp: 'Es riñón de mieloma: las cadenas ligeras se filtran, se unen en el túbulo distal a la proteína de Tamm-Horsfall (uromodulina) y forman cilindros que tapan la nefrona. El AINE y el contraste, igual que la deshidratación y la hipercalcemia, favorecen los cilindros. Se trata con hidratación, retiro de nefrotóxicos y bortezomib con dexametasona cuanto antes.', why: ['La amiloidosis AL da síndrome nefrótico con albuminuria intensa; aquí la tira solo marca trazas y predominan las cadenas ligeras urinarias.', 'La nefropatía por urato aparece en la lisis tumoral con ácido úrico muy alto; aquí es de 6.1 mg/dL y no ha recibido tratamiento citotóxico.', 'La hipercalcemia puede dañar el riñón, pero este paciente tiene un calcio normal de 9.8 mg/dL.', '', 'La glomerulonefritis cursa con sedimento activo, hematuria y cilindros eritrocitarios; este sedimento no tiene eritrocitos.'], ref: 'Harrison 21e, trastornos de células plasmáticas' },
    { topic: 'mieloma', subj: 'hemato', id: 'mieloma-19', dif: 3, stem: 'Mujer de 69 años con mieloma IgG kappa en el tercer ciclo de daratumumab, bortezomib, lenalidomida y dexametasona. Nunca ha sido transfundida ni ha estado embarazada. Tiene disnea de esfuerzo y Hb 6.9 g/dL; LDH, bilirrubina y haptoglobina normales. El banco de sangre informa Coombs indirecto positivo con todas las células del panel y Coombs directo negativo. ¿Qué explica este resultado?', opts: ['Aloanticuerpos por exposición previa a eritrocitos ajenos', 'Daratumumab unido al CD38 de los eritrocitos del panel', 'Autoanticuerpo caliente inducido por la lenalidomida', 'Crioaglutininas IgM producidas por la clona plasmática', 'Reacción hemolítica tardía por incompatibilidad menor'], ans: 1,
      exp: 'El daratumumab es un anticuerpo anti-CD38 y los eritrocitos también expresan CD38: el fármaco se pega a las células reactivas y el Coombs indirecto sale positivo con todo el panel, sin hemólisis real. Se avisa al banco antes de iniciarlo; tratan las células con ditiotreitol y dan unidades compatibles Kell negativas.', why: ['Los aloanticuerpos requieren transfusión o embarazo previos, y esta paciente no tiene ninguno de los dos.', '', 'Una anemia autoinmune caliente, por fármacos o no, da Coombs directo positivo y hemólisis; aquí el directo es negativo y no hay hemólisis.', 'Las crioaglutininas son IgM y causan hemólisis por frío; esta clona produce IgG y no hay datos de hemólisis.', 'La reacción hemolítica tardía ocurre días después de una transfusión, y esta paciente nunca ha sido transfundida.'], ref: 'Chapuy, Transfusion 2015' },
    { topic: 'mieloma', subj: 'hemato', id: 'mieloma-20', dif: 2, stem: 'Mujer de 83 años con mieloma IgA lambda recién diagnosticado: Hb 8.6 g/dL, Cr 1.4 mg/dL, Ca 10.2 mg/dL y lesiones líticas en pelvis y costillas en la TC de baja dosis. Vive sola, camina con andadera, tiene ECOG 2 e insuficiencia cardiaca con FEVI de 40 %. Su equipo la considera no candidata a trasplante. Ya inició ácido zoledrónico. ¿Cuál es el tratamiento antimieloma inicial más adecuado?', opts: ['Daratumumab, lenalidomida y dexametasona continuos', 'Daratumumab, bortezomib, lenalidomida y dexametasona, y luego trasplante autólogo', 'Melfalán, prednisona y talidomida por 12 ciclos', 'Vigilancia con ácido zoledrónico, sin terapia antimieloma', 'Radioterapia a las lesiones líticas como único tratamiento'], ans: 0,
      exp: 'Mieloma activo con anemia y lesiones líticas en una paciente de 83 años, frágil y no apta para trasplante: el estándar es daratumumab, lenalidomida y dexametasona continuos hasta la progresión (estudio MAIA). El cuádruple con bortezomib seguido de trasplante autólogo se reserva para pacientes aptos.', why: ['', 'El cuádruple seguido de trasplante autólogo es para pacientes aptos; a los 83 años, frágil y con ECOG 2, no es candidata.', 'Melfalán, prednisona y talidomida fue el esquema clásico del no apto, pero es más tóxico y menos eficaz que las combinaciones con daratumumab.', 'El mieloma con CRAB siempre se trata; el antirresortivo protege el hueso pero no controla la clona.', 'La radioterapia alivia el dolor de una lesión o una compresión, pero no trata la enfermedad sistémica con anemia.'], ref: 'Facon, MAIA, NEJM 2019' },
    { topic: 'mieloma', subj: 'hemato', id: 'mieloma-21', dif: 3, stem: 'Hombre de 74 años con mieloma IgG kappa recién diagnosticado y lesiones líticas en vértebras y fémur. Cr 3.6 mg/dL con depuración de creatinina de 17 mL/min, Ca 9.6 mg/dL, Hb 9.4 g/dL, 25-hidroxivitamina D 34 ng/mL. Inicia bortezomib y dexametasona con hidratación. Dentadura en buen estado y sin cirugía dental pendiente. ¿Qué tratamiento óseo es el más adecuado?', opts: ['Ácido zoledrónico 4 mg IV mensual a dosis completa', 'Alendronato 70 mg oral cada semana', 'Teriparatida subcutánea diaria', 'Denosumab subcutáneo con calcio y vitamina D', 'Diferir el antirresortivo hasta que mejore la función renal'], ans: 3,
      exp: 'Todo mieloma activo recibe un antirresortivo, pero con depuración menor de 30 mL/min el ácido zoledrónico no se recomienda por nefrotoxicidad. El denosumab no se elimina por el riñón y es la opción preferida; vigila la hipocalcemia, más frecuente en la enfermedad renal, con calcio y vitamina D.', why: ['El ácido zoledrónico no se recomienda con depuración menor de 30 mL/min porque es nefrotóxico; aquí es de 17 mL/min.', 'El alendronato no está aprobado para la enfermedad ósea del mieloma y no se recomienda con depuración menor de 35 mL/min.', 'La teriparatida es anabólica y no se usa en neoplasias óseas ni metástasis esqueléticas, como las lesiones líticas del mieloma.', '', 'Todo mieloma activo con lesiones óseas recibe un antirresortivo desde el inicio; la falla renal cambia el fármaco, no la indicación.'], ref: 'IMWG 2021, enfermedad ósea' },
    { topic: 'mieloma', subj: 'hemato', id: 'mieloma-22', dif: 2, stem: 'Hombre de 66 años con mieloma múltiple que recibe daratumumab, bortezomib, lenalidomida y dexametasona desde hace 6 semanas, con aspirina como profilaxis de trombosis. Acude por ardor y dolor en el hemitórax derecho de 3 días y, desde ayer, vesículas agrupadas sobre base eritematosa en una franja que no cruza la línea media. T 37.4 °C. ¿Qué medida habría prevenido esta complicación?', opts: ['Inmunoglobulina intravenosa mensual', 'Trimetoprim con sulfametoxazol tres veces por semana como profilaxis', 'Fluconazol oral diario durante la inducción', 'Levofloxacino oral durante los primeros 3 meses', 'Aciclovir o valaciclovir oral durante el tratamiento'], ans: 4,
      exp: 'Dolor urente y vesículas en un dermatoma que no cruza la línea media es herpes zóster. El bortezomib, inhibidor del proteasoma, deprime la inmunidad celular y reactiva con frecuencia el virus varicela zóster; por eso todo paciente que lo recibe lleva aciclovir o valaciclovir profiláctico mientras dure el tratamiento.', why: ['La inmunoglobulina IV se usa en infecciones bacterianas recurrentes con IgG baja; no previene la reactivación del virus varicela zóster.', 'El trimetoprim con sulfametoxazol previene Pneumocystis y algunas bacterias, pero no tiene actividad contra el virus varicela zóster.', 'El fluconazol previene candidiasis en neutropenia prolongada; no actúa contra los herpesvirus que causan este cuadro.', 'El levofloxacino puede reducir infecciones bacterianas al inicio del tratamiento, pero no previene la reactivación del virus varicela zóster.', ''], ref: 'NCCN Mieloma múltiple 2025' }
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
