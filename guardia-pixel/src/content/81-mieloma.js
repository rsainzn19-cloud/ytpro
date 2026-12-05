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
