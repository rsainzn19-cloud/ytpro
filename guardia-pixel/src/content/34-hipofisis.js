// Tema 25 · Tumores hipofisarios (Endocrinología, semanas 1–2)
const T = { topic: 'hipofisis', subj: 'endo' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    hipofisis: {
      hook: 'Un adenoma hipofisario da problemas de dos formas: por lo que secreta y por lo que comprime. Sabe qué pedir ante un incidentaloma y el tratamiento de cada tumor funcionante.',
      nn: [['pituitary-disorders', 'Pituitary Disorders'], ['cushings-syndrome', 'Cushing\'s Syndrome']],
      yt: 'pituitary adenoma prolactinoma acromegaly',
      anim: 'hipofisis',
      compare: ['prl-tallo'],
      video: [
        { ch: 'Lo que secreta y lo que comprime', sc: [
          { v: { k: 'title', t: 'Tumores hipofisarios', s: 'Tema 25 · Endocrinología' },
            say: 'Bienvenido a la guardia. Hoy toca la hipófisis, una glándula del tamaño de un chícharo que controla a casi todas las demás. Sus tumores dan problemas de dos formas: por lo que secretan y por lo que comprimen.' },
          { v: { k: 'case', t: 'No ve los coches de lado', p: { name: 'Rodolfo', age: 45, sex: 'H', skin: '#C98B62', hair: '#3A2A1E', gown: '#5BA7E0' }, text: 'Cefalea de meses y disfunción eréctil. Ya no ve los coches que se le acercan por los lados. Campimetría: hemianopsia bitemporal.', vit: { PRL: '3 800', RM: '3.5 cm' } },
            say: 'Imagina a Rodolfo, de cuarenta y cinco años. Tiene cefalea desde hace meses, disfunción eréctil y ya no ve los coches que se le acercan por los lados. La campimetría muestra que perdió la mitad externa del campo visual de cada ojo.' },
          { v: { k: 'anim', id: 'hipofisis', step: 0 },
            say: 'Primero ubica la glándula. La hipófisis vive en la silla turca, un hueco del hueso esfenoides. Justo arriba está el quiasma óptico. A los lados, los senos cavernosos, con la carótida y los pares craneales tres, cuatro y seis. Abajo, el seno esfenoidal, que es el camino del cirujano.' },
          { v: { k: 'list', t: 'Clasifícalos', items: ['Microadenoma: <1 cm', 'Macroadenoma: ≥1 cm', 'Funcionante: PRL, GH o ACTH', 'No funcionante: el macro más común'] },
            say: 'Clasifícalos por tamaño y por función. Microadenoma, menor de un centímetro. Macroadenoma, de un centímetro o más. Si secreta, casi siempre es prolactina, hormona de crecimiento o corticotropina. El no funcionante es el macroadenoma más común y se presenta por compresión.' }
        ] },
        { ch: 'Efecto de masa', sc: [
          { v: { k: 'anim', id: 'hipofisis', step: 1 },
            say: 'Mira qué pasa cuando crece hacia arriba. Sale de la silla y aplasta el centro del quiasma, donde se cruzan las fibras nasales de cada retina. Esas fibras ven el lado temporal. Por eso se pierden los dos campos temporales: hemianopsia bitemporal, que suele empezar por los cuadrantes superiores.' },
          { v: { k: 'predict', q: 'Si el adenoma de Rodolfo crece hacia los lados, ¿qué síntoma nuevo esperas?', opts: ['Visión doble', 'Poliuria y sed', 'Hemiparesia'], a: 0,
              then: { k: 'organ', t: 'El macroadenoma de Rodolfo y sus vecinos', ids: ['pituitary-gland', 'optic-chiasm', 'right-cavernous-sinus', 'hypothalamus'],
                ls: ['Adenoma de 3.5 cm', 'Quiasma: campos temporales', 'Seno cavernoso: III, IV, VI', 'Hipotálamo: hace la ADH'] } },
            say: 'Predice. Si el adenoma de Rodolfo sigue creciendo, ahora hacia los lados, ¿qué síntoma nuevo esperas?',
            exp: 'Visión doble, y a veces el párpado caído. El adenoma de Rodolfo ya mide tres punto cinco centímetros y rebasa la silla turca. Hacia arriba aplasta el quiasma: por eso perdió los campos temporales. A los lados está el seno cavernoso, por donde pasan los pares tres, cuatro y seis, que mueven el ojo. La poliuria es rara en un adenoma, porque la vasopresina se fabrica arriba, en el hipotálamo; si aparece, piensa en craneofaringioma o metástasis.' },
          { v: { k: 'mech', t: 'Hipopituitarismo: el tumor aplasta lo sano',
              nodes: [{ id: 'tum', l: 'Macroadenoma', ic: 'pituitary', st: 'bad', at: [1, 1] }, { id: 'gh', l: 'GH', ic: 'bone', st: 'down', at: [0, 0] },
                { id: 'lh', l: 'LH y FSH', ic: 'hormone', st: 'down', at: [1, 0] }, { id: 'tsh', l: 'TSH', ic: 'thyroid', st: 'down', at: [2, 0] },
                { id: 'acth', l: 'ACTH', ic: 'adrenal', st: 'down', at: [2, 1] }, { id: 'tal', l: 'Tallo apretado', ic: 'brain', st: 'bad', at: [1, 2] },
                { id: 'prl', l: 'Prolactina', ic: 'hormone', st: 'up', at: [0, 2] }],
              links: [['tum', 'gh'], ['tum', 'lh'], ['tum', 'tsh'], ['tum', 'acth'], ['tum', 'tal'], ['tal', 'prl']],
              beats: ['tum', 'gh', 'lh', 'tsh', 'acth', ['tal', 'prl']] },
            say: 'El tumor también aplasta la hipófisis sana, y las hormonas se apagan en un orden típico. Primero la hormona de crecimiento, que en el adulto da pocos síntomas. Luego la luteinizante y la foliculoestimulante: baja la libido, falla la erección o se va la regla. Después la tirotropina: hipotiroidismo con una tirotropina que no sube. Al final la corticotropina, la más peligrosa, porque sin cortisol llega la crisis. La prolactina, en cambio, suele subir: el tumor aprieta el tallo y corta la dopamina que la frena.' },
          { v: { k: 'mnemo', t: 'Go Look For The Adenoma', d: 'GH · LH · FSH · TSH · ACTH: el orden en que se apagan cuando un adenoma comprime la hipófisis.' },
            say: 'Una mnemotecnia en inglés: Go Look For The Adenoma. Go, por la hormona de crecimiento. Look, por la luteinizante. For, por la foliculoestimulante. The, por la tirotropina. Y Adenoma, por la corticotropina. Ese es el orden en que se apagan.' },
          { v: { k: 'predict', q: 'Rodolfo: T4 libre baja y cortisol matutino bajo. Si le das levotiroxina primero, ¿qué arriesgas?', opts: ['Crisis suprarrenal', 'Crisis tiroidea', 'Ningún riesgo'], a: 0,
              then: { k: 'mech', t: 'Por qué el cortisol va antes que la T4',
                nodes: [{ id: 'acth', l: 'Sin ACTH', ic: 'pituitary', st: 'down', at: [0, 0] }, { id: 'cor', l: 'Cortisol', ic: 'adrenal', st: 'down', at: [1, 0] },
                  { id: 'cri', l: 'Crisis adrenal', ic: 'gauge', st: 'bad', at: [2, 0] }, { id: 'levo', l: 'Levotiroxina', ic: 'pill', at: [0, 1] }, { id: 'met', l: 'Metabolismo', ic: 'thyroid', st: 'up', at: [1, 1] }],
                links: [['acth', 'cor'], ['cor', 'cri'], ['levo', 'met'], ['met', 'cor', 'brake']],
                beats: ['acth', 'cor', ['levo', 'met'], 'cri'],
                block: { at: 'cor>cri', by: 'Hidrocortisona primero', ic: 'pill' } } },
            say: 'Predice. Imagina que Rodolfo también tiene la tiroxina libre baja y el cortisol de la mañana bajo. Si le das levotiroxina primero, ¿qué arriesgas?',
            exp: 'Una crisis suprarrenal: sin corticotropina, sus suprarrenales casi no trabajan. Su cortisol apenas alcanza para el día a día. La levotiroxina acelera el metabolismo, y el cuerpo gasta el cortisol más rápido. El poco cortisol se acaba: hipotensión, hiponatremia e hipoglucemia, la crisis. Por eso primero va la hidrocortisona, y después la levotiroxina.' },
          { v: { k: 'tip', kind: 'trap', t: 'Apoplejía: cefalea súbita, oftalmoplejía, pérdida visual e hipotensión → hidrocortisona IV antes que cualquier estudio.' },
            say: 'Cuidado con la apoplejía hipofisaria: sangrado o infarto del adenoma. Da cefalea súbita, la peor de su vida, visión doble, pérdida visual e hipotensión. Antes de cualquier estudio, hidrocortisona intravenosa, cien miligramos. Después, resonancia y valoración por neurocirugía.' }
        ] },
        { ch: 'Prolactinoma', sc: [
          { v: { k: 'anim', id: 'hipofisis', step: 2 },
            say: 'El prolactinoma es el adenoma funcionante más común. Un detalle de fisiología: la dopamina del hipotálamo frena todo el tiempo a la prolactina. La cabergolina, un agonista dopaminérgico, imita esa señal. Baja la prolactina y encoge el tumor.' },
          { v: { k: 'list', t: 'Antes de culpar al tumor', items: ['Embarazo', 'Hipotiroidismo primario (TRH ↑)', 'Fármacos: antipsicóticos, metoclopramida', 'ERC', 'Macroprolactina'] },
            say: 'Antes de culpar a un tumor, descarta lo común. Embarazo. Hipotiroidismo primario, porque la hormona liberadora de tirotropina también estimula la prolactina. Fármacos, sobre todo antipsicóticos y metoclopramida. Enfermedad renal crónica. Y la macroprolactina, una forma grande e inactiva que da cifras altas sin síntomas.' },
          { v: { k: 'quiz', q: 'Galactorrea, PRL 58 ng/mL y TSH 32 mUI/L. ¿Qué haces primero?', opts: ['RM de hipófisis y cabergolina', 'Levotiroxina y repetir la PRL'], a: 1 },
            say: 'Pausa. Mujer con galactorrea, prolactina de cincuenta y ocho y tirotropina de treinta y dos. ¿Qué haces primero?',
            exp: 'Levotiroxina y repetir la prolactina. Es un hipotiroidismo primario: al corregirlo, la prolactina se normaliza. Pedir resonancia primero sería buscar un tumor que quizá no existe.' },
          { v: { k: 'range', t: 'Prolactina: ¿qué tan alta?', unit: 'ng/mL', min: 0, max: 5000,
              bands: [[25, 'Normal', 'ok'], [100, 'Otras causas', 'warn'], [250, 'Zona gris', 'warn'], [5000, 'Prolactinoma', 'bad']],
              stops: [12, 60, 180, 400, 3800], at: [0, 1, 2, 3, 4] },
            say: 'Una prolactina de hasta unos veinticinco es normal. De veinticinco a cien, piensa primero en esas causas, o en una masa que aprieta el tallo. De cien a doscientos cincuenta es zona gris: puede ser un microprolactinoma o un fármaco. Una prolactina mayor de doscientos cincuenta casi siempre es prolactinoma. Rodolfo tiene tres mil ochocientos: es un macroprolactinoma. El tratamiento es un agonista dopaminérgico, de preferencia cabergolina. Aun el macroprolactinoma que comprime el quiasma, como el de Rodolfo, empieza con cabergolina: la visión suele mejorar en días a semanas. La cirugía se reserva si no la tolera o no responde.' },
          { v: { k: 'vs', cmp: 'prl-tallo', rows: [1, 2, 3] },
            say: 'Ahora la trampa del macroadenoma. Si un tumor grande tiene la prolactina apenas elevada, piensa en efecto tallo: la masa corta el paso de la dopamina. Ahí la cabergolina baja la cifra, pero el tumor sigue creciendo, y el tratamiento es cirugía. Y si el tumor es gigante con prolactina casi normal, pide la muestra diluida por el efecto gancho.' }
        ] },
        { ch: 'Acromegalia', sc: [
          { v: { k: 'anim', id: 'hipofisis', step: 3 },
            say: 'La acromegalia es el exceso de hormona de crecimiento en el adulto. El adenoma la secreta y el hígado responde con el factor de crecimiento similar a la insulina tipo uno, el IGF uno. Ese factor agranda manos, pies y mandíbula. Ya no le quedan los anillos ni los zapatos.' },
          { v: { k: 'flow', t: 'Acromegalia: diagnóstico', steps: ['Tamizaje: IGF-1', 'Confirma: GH tras 75 g de glucosa', 'No baja de 1 ng/mL = acromegalia', 'RM de hipófisis', 'Cirugía transesfenoidal'] },
            say: 'El tamizaje es el IGF uno, porque la hormona de crecimiento sale en pulsos y una sola medición no sirve. Se confirma con una carga de setenta y cinco gramos de glucosa. Normalmente la hormona de crecimiento baja de un nanogramo por mililitro; en la acromegalia no se suprime. Luego, resonancia y cirugía transesfenoidal.' },
          { v: { k: 'list', t: 'No se te olvide', items: ['Comorbilidades: DM, HTA, apnea, miocardiopatía', 'Colonoscopia: pólipos de colon', 'Si persiste: octreotida o lanreotida', 'Pegvisomant: se vigila con IGF-1'] },
            say: 'Busca las comorbilidades: diabetes, hipertensión, apnea del sueño y miocardiopatía. Pide colonoscopia por los pólipos. Si la enfermedad persiste tras la cirugía, análogos de somatostatina, como octreotida o lanreotida. Y si usas pegvisomant, que bloquea el receptor de la hormona, vigila con IGF uno, porque la hormona de crecimiento sube.' }
        ] },
        { ch: 'Enfermedad de Cushing', sc: [
          { v: { k: 'anim', id: 'hipofisis', step: 4 },
            say: 'En la enfermedad de Cushing, el adenoma secreta corticotropina y las suprarrenales fabrican cortisol de más. Ese cortisol ya no frena al tumor; por eso la dexametasona a dosis baja no suprime. Es la causa más común de Cushing endógeno.' },
          { v: { k: 'flow', t: 'Cushing: en orden', steps: ['2 pruebas de tamizaje positivas', 'Mide ACTH', 'ACTH baja → TC de suprarrenales', 'ACTH normal o alta → RM hipófisis', 'RM dudosa → senos petrosos'] },
            say: 'Sigue el orden. Primero confirma el exceso de cortisol con dos pruebas: cortisol libre en orina de veinticuatro horas, cortisol en saliva a medianoche o supresión con un miligramo de dexametasona. Luego mide la corticotropina. Si está suprimida, el problema es suprarrenal. Si está normal o alta, resonancia de hipófisis. Si la resonancia no es clara, cateterismo de senos petrosos inferiores.' },
          { v: { k: 'quiz', q: 'Cushing confirmado, ACTH alta. RM: imagen de 4 mm. ¿Siguiente paso?', opts: ['Operar por vía transesfenoidal', 'Cateterismo de senos petrosos', 'Tomografía de suprarrenales'], a: 1 },
            say: 'Pausa. Paciente con Cushing confirmado y corticotropina alta. La resonancia muestra una imagen de cuatro milímetros. ¿Siguiente paso?',
            exp: 'Cateterismo de senos petrosos inferiores. Cerca de una de cada diez personas tiene imágenes pequeñas sin importancia en la hipófisis. Un gradiente central de corticotropina confirma el origen hipofisario antes de operar.' }
        ] },
        { ch: 'Incidentaloma y cirugía', sc: [
          { v: { k: 'list', t: 'Incidentaloma hipofisario', items: ['A todos: PRL e IGF-1', 'Tamizaje de Cushing', 'Macro: función hipofisaria completa', 'Si toca el quiasma: campimetría', 'RM de control: macro a 6 m, micro a 1 año'] },
            say: 'Si encuentras una masa hipofisaria por casualidad, búscale hipersecreción aunque no dé síntomas: prolactina, IGF uno y tamizaje de Cushing. Si es macroadenoma, revisa toda la función hipofisaria, y si toca el quiasma, pide campimetría. Repite la resonancia a los seis meses si es macro, o al año si es micro.' },
          { v: { k: 'range', t: 'Sodio tras la cirugía: patrón trifásico', unit: 'mEq/L', min: 120, max: 160,
              bands: [[135, 'Bajo: SIADH', 'warn', 1], [145, 'Normal', 'ok'], [160, 'Alto: AVP-D', 'bad']],
              stops: [140, 151, 128, 149], at: [0, 1, 2, 3] },
            say: 'Después de la cirugía, vigila el sodio. En los primeros días puede aparecer deficiencia de vasopresina, antes llamada diabetes insípida central: poliuria con sodio alto. Hacia la primera semana puede seguir una fase de secreción inapropiada, con sodio bajo. Después puede quedar una deficiencia permanente, otra vez con poliuria y sodio alto. Es el patrón trifásico. Y si operaste un Cushing, espera insuficiencia suprarrenal: necesita hidrocortisona.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Prolactinoma = cabergolina aunque sea macro. Acromegalia y Cushing = cirugía transesfenoidal. Apoplejía = hidrocortisona primero.' },
            say: 'La perla para el examen: el prolactinoma se trata con cabergolina, aunque sea macroadenoma. La acromegalia y la enfermedad de Cushing van a cirugía transesfenoidal. Y la apoplejía empieza con hidrocortisona. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Fisiología en 1 minuto', html: `
<ul>
<li>El hipotálamo manda sus señales por el <b>tallo</b> (sistema porta): TRH, CRH, GnRH y GHRH estimulan; la <b>dopamina frena la PRL</b> y la somatostatina frena la GH.</li>
<li>La <b>PRL es la única bajo inhibición tónica</b>: si el tallo se comprime o se corta, la PRL sube mientras las demás hormonas bajan (efecto tallo).</li>
<li>Adenohipófisis: lactotropas (PRL), somatotropas (GH), corticotropas (ACTH), tirotropas (TSH) y gonadotropas (LH/FSH). Neurohipófisis: guarda la ADH (AVP) y la oxitocina que fabrica el hipotálamo.</li>
<li>Retroalimentación negativa: el cortisol frena CRH y ACTH; el IGF-1 frena la GH; la T4 frena TRH y TSH. Los adenomas funcionantes escapan a ese freno.</li>
<li><b>Anatomía que se pregunta</b>: arriba, el quiasma (las fibras nasales que cruzan llevan los campos temporales; la compresión desde abajo empieza por los cuadrantes temporales superiores). A los lados, el seno cavernoso (pares III, IV, V1, V2, VI y carótida interna). Abajo, el seno esfenoidal, por donde entra la cirugía transesfenoidal.</li>
</ul>` },
        { h: 'Masa y efecto de masa', html: `
<ul>
<li><b>Microadenoma</b> &lt;1 cm; <b>macroadenoma</b> ≥1 cm.</li>
<li>Efecto de masa: cefalea, <b>hemianopsia bitemporal</b> (compresión del quiasma), parálisis de pares III, IV y VI (seno cavernoso).</li>
<li><b>Hipopituitarismo</b>: se pierden en orden GH → LH/FSH → TSH → ACTH. El déficit de ACTH es el más peligroso.</li>
<li>No funcionante: el macroadenoma más común; se presenta por efecto de masa. Tratamiento: cirugía transesfenoidal si comprime.</li>
<li><b>Apoplejía hipofisaria</b>: hemorragia o infarto del adenoma. Cefalea súbita intensa, oftalmoplejía, pérdida visual, hipotensión → <b>hidrocortisona IV de inmediato</b>, RM, neurocirugía si hay deterioro visual.</li>
<li><b>Incidentaloma</b>: pide a todos PRL, IGF-1 y tamizaje de Cushing (y función hipofisaria y campimetría si es macroadenoma).</li>
</ul>` },
        { h: 'Prolactinoma', html: `
<ul>
<li>El adenoma funcionante <b>más común</b>.</li>
<li>Mujer: galactorrea, amenorrea, infertilidad (microadenoma). Hombre: hipogonadismo, disfunción eréctil; suele llegar como macroadenoma.</li>
<li>Prolactina &gt;250 ng/mL casi siempre es prolactinoma; 25–100 puede ser por otra causa.</li>
<li><b>Descarta antes</b>: embarazo, hipotiroidismo primario (la TRH estimula la PRL), fármacos (antipsicóticos, metoclopramida, verapamilo, ISRS), ERC, compresión del tallo por otra masa (PRL generalmente &lt;100–150), macroprolactina.</li>
<li><b>Efecto gancho</b>: macroadenoma gigante con PRL falsamente normal o poco elevada → pedir dilución.</li>
<li>Tratamiento: <b>agonista dopaminérgico</b> (<b>cabergolina</b> &gt; bromocriptina), incluso con macroadenoma y alteración visual. Cirugía si no tolera o no responde.</li>
</ul>` },
        { h: 'Acromegalia', html: `
<ul>
<li>Exceso de GH en el adulto: crecimiento de manos y pies (anillos y zapatos), prognatismo, macroglosia, separación dental, piel gruesa y sudorosa, apnea del sueño, túnel del carpo.</li>
<li>Comorbilidades: DM, HTA, miocardiopatía, pólipos de colon (colonoscopia), artropatía.</li>
<li>Tamizaje: <b>IGF-1</b>. Confirmación: GH no se suprime (&lt;1 ng/mL) tras 75 g de glucosa oral. Luego RM.</li>
<li>Tratamiento: <b>cirugía transesfenoidal</b>. Si persiste: análogos de somatostatina (octreotida, lanreotida), pegvisomant (antagonista del receptor de GH; se vigila con IGF-1), radioterapia.</li>
</ul>` },
        { h: 'Enfermedad de Cushing', html: `
<ul>
<li>Adenoma productor de ACTH: la causa más común de Cushing endógeno.</li>
<li>Tamizaje (2 pruebas positivas): cortisol libre en orina de 24 h, cortisol salival nocturno, supresión con 1 mg de dexametasona (cortisol &gt;1.8 µg/dL = no suprime).</li>
<li>ACTH normal o alta = dependiente de ACTH → RM de hipófisis. Si la RM no es concluyente: cateterismo de senos petrosos inferiores.</li>
<li>Tratamiento: cirugía transesfenoidal; si falla, fármacos (ketoconazol, metirapona, osilodrostat, pasireotida) o suprarrenalectomía bilateral.</li>
<li>Tras la cirugía: <b>deficiencia de arginina vasopresina</b> (antes diabetes insípida central) transitoria o SIADH (patrón trifásico).</li>
</ul>` },
        { h: 'Hipopituitarismo: reconocer y reponer', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Eje</th><th>Pista clínica</th><th>Laboratorio</th><th>Reposición</th></tr>
<tr><td><b>ACTH</b></td><td>Fatiga, hipotensión, hiponatremia, hipoglucemia; <b>sin hiperpigmentación ni hiperkalemia</b> (la aldosterona sigue funcionando)</td><td>Cortisol de las 8 a. m. bajo con ACTH baja o normal</td><td><b>Hidrocortisona primero</b>; dosis de estrés si enferma</td></tr>
<tr><td><b>TSH</b></td><td>Hipotiroidismo</td><td>T4 libre baja con TSH baja o “normal”</td><td>Levotiroxina, ajustada con la T4 libre (no con la TSH)</td></tr>
<tr><td><b>LH/FSH</b></td><td>Amenorrea, ↓ libido, disfunción eréctil, infertilidad</td><td>Estradiol o testosterona bajos con LH/FSH no elevadas</td><td>Estrógeno + progestágeno o testosterona; gonadotropinas si busca fertilidad</td></tr>
<tr><td><b>GH</b></td><td>Adulto: fatiga, ↑ grasa visceral, ↓ masa muscular</td><td>IGF-1 bajo; pruebas de estímulo</td><td>GH en casos seleccionados</td></tr>
<tr><td><b>ADH</b></td><td>Poliuria y sed; rara de entrada en un adenoma (sugiere craneofaringioma, metástasis o hipofisitis)</td><td>Orina diluida con Na alto</td><td>Desmopresina</td></tr>
</table></div>
<ul>
<li><b>Síndrome de Sheehan</b>: hemorragia posparto con hipotensión → necrosis de la hipófisis, que está agrandada por el embarazo. Primera pista: no puede lactar; después, amenorrea e hipopituitarismo.</li>
<li>Otras causas agudas: apoplejía hipofisaria, hipofisitis linfocítica (periparto) e hipofisitis por inhibidores de puntos de control inmunitario (ipilimumab).</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Mujer joven con amenorrea y galactorrea → descarta embarazo, hipotiroidismo y fármacos → PRL alta con microadenoma → <b>cabergolina</b>.</li>
<li>Hombre con hemianopsia bitemporal y disfunción eréctil, PRL en miles → macroprolactinoma → <b>cabergolina</b> (no cirugía de entrada).</li>
<li>Macroadenoma con PRL casi normal → <b>diluir la muestra</b> (efecto gancho); si sigue moderada → no funcionante con efecto tallo → <b>cirugía</b>.</li>
<li>Anillos y zapatos que ya no quedan, sudoración y DM nueva → <b>IGF-1</b>; se confirma con GH tras 75 g de glucosa.</li>
<li>Cushing confirmado con ACTH normal o alta → <b>RM de hipófisis</b>; RM negativa o lesión &lt;6 mm → <b>senos petrosos</b>.</li>
<li>Cefalea súbita, oftalmoplejía e hipotensión en un paciente con adenoma → apoplejía → <b>hidrocortisona IV</b>. Poliuria con Na alto 1–2 días después de la cirugía → <b>AVP-D</b> → desmopresina.</li>
</ul>` }
      ],
      mnemo: { t: 'Se va en orden: “Go Look For The Adenoma”', d: 'GH, LH, FSH, TSH, ACTH: el orden típico en que se pierden las hormonas cuando un adenoma comprime la hipófisis.' },
      pearl: 'Antes de dar levotiroxina en hipopituitarismo, revisa y repón el cortisol: si no, puedes precipitar una crisis suprarrenal.',
      trap: 'Hiperprolactinemia moderada + TSH alta: es hipotiroidismo primario. Trata el tiroides antes de pensar en prolactinoma.',
      guide: [
        'Nombre: desde 2022 se recomienda “deficiencia de arginina vasopresina (AVP-D)” en lugar de “diabetes insípida central”. Tu examen puede usar cualquiera de los dos.',
        'Supresión de GH tras glucosa: el punto de corte clásico es <1 ng/mL; con ensayos ultrasensibles algunos consensos usan <0.4 ng/mL. El consenso de 2024 ya da por confirmada la acromegalia con IGF-1 >1.3 veces el límite superior y cuadro típico, y deja la curva para los casos dudosos; en el examen, la prueba confirmatoria clásica sigue siendo la curva.',
        '⚠️ Depende de la guía: prolactinoma y embarazo. La Endocrine Society 2011 prefiere bromocriptina cuando la paciente busca embarazo (más datos de seguridad); hoy muchos expertos aceptan la cabergolina. En el microprolactinoma, el agonista se suspende al confirmar el embarazo.'
      ],
      refs: [
        'Melmed S, et al. Diagnosis and treatment of hyperprolactinemia: Endocrine Society Guideline. J Clin Endocrinol Metab 2011.',
        'Giustina A, et al. Consensus on criteria for acromegaly diagnosis and remission. Pituitary 2024.',
        'Fleseriu M, et al. Consensus on diagnosis and management of Cushing\'s disease: a guideline update. Lancet Diabetes Endocrinol 2021.',
        'Freda PU, et al. Pituitary incidentaloma: Endocrine Society Guideline. J Clin Endocrinol Metab 2011.',
        'Fleseriu M, et al. Hormonal replacement in hypopituitarism in adults: an Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab 2016.',
        'Petersenn S, et al. Diagnosis and management of prolactin-secreting pituitary adenomas: a Pituitary Society international consensus statement. Nat Rev Endocrinol 2023.'
      ]
    }
  },

  compares: {
    'prl-tallo': {
      topic: 'hipofisis', a: 'Prolactinoma', b: 'Efecto tallo',
      rows: [
        ['Qué es', 'El tumor secreta prolactina', 'Otra masa comprime el tallo y corta la dopamina'],
        ['PRL típica', 'Suele ser >250 ng/mL (macro: miles)', 'Moderada, por lo general <100–150 ng/mL'],
        ['Con cabergolina', 'Baja la PRL y el tumor se encoge', 'Baja la PRL, pero el tumor no se encoge'],
        ['Tratamiento', 'Cabergolina, aun macro y con defecto visual', 'Cirugía transesfenoidal si comprime'],
        ['Ojo', 'Tumor gigante con PRL baja: diluir la muestra (efecto gancho)', 'Revisa los demás ejes: suele haber hipopituitarismo']
      ]
    }
  },

  anims: {
    hipofisis: {
      title: 'La silla turca y sus adenomas',
      steps: [
        { cap: '<b>La hipófisis y sus vecinos.</b> Vive en la silla turca, bajo el quiasma óptico y entre los senos cavernosos (carótida y pares III, IV y VI). El hipotálamo la controla por el tallo y sus hormonas salen a la sangre.',
          labels: [[80, 6, 'Hipotálamo'], [104, 30, 'Quiasma óptico'], [80, 80, 'Hipófisis'], [34, 92, 'Seno cavernoso'], [80, 111, 'Seno esfenoidal']] },
        { cap: '<b>Macroadenoma: compresión del quiasma.</b> Al crecer hacia arriba aplasta el centro del quiasma, donde cruzan las fibras nasales: se pierden los dos campos temporales (hemianopsia bitemporal). Además comprime la hipófisis sana: hipopituitarismo.',
          labels: [[80, 66, 'Macroadenoma'], [80, 26, 'Quiasma'], [14, 43, 'OI'], [146, 43, 'OD'], [80, 99, 'Hipófisis sana']] },
        { cap: '<b>Prolactinoma y dopamina.</b> La dopamina del hipotálamo frena todo el tiempo a la prolactina. La cabergolina, agonista D2, imita esa señal: baja la PRL y encoge el tumor, aun si es macroadenoma.',
          labels: [[80, 52, 'Dopamina'], [91, 68, 'Prolactinoma'], [24, 38, 'Cabergolina'], [150, 26, 'PRL']] },
        { cap: '<b>Acromegalia: GH → IGF-1.</b> El adenoma secreta GH y el hígado responde con IGF-1, que agranda manos, pies y mandíbula. Normalmente una carga de 75 g de glucosa frena la GH; en la acromegalia no baja de 1 ng/mL.',
          labels: [[28, 56, 'Adenoma GH'], [66, 84, 'Hígado'], [106, 62, 'IGF-1'], [66, 6, 'Glucosa 75 g'], [151, 72, 'GH']] },
        { cap: '<b>Enfermedad de Cushing.</b> El adenoma secreta ACTH y las suprarrenales fabrican cortisol de más. El cortisol ya no frena al tumor: la dexametasona a dosis baja no suprime y la ACTH está normal o alta.',
          labels: [[28, 56, 'Adenoma ACTH'], [52, 66, 'ACTH'], [90, 86, 'Suprarrenales'], [92, 16, 'Dexametasona'], [143, 90, 'Cortisol']] }
      ]
    }
  },

  cards: [
    ['Micro vs macroadenoma', '<1 cm vs ≥1 cm'],
    ['Defecto visual típico', 'Hemianopsia bitemporal (quiasma)'],
    ['Orden de pérdida en hipopituitarismo', 'GH → LH/FSH → TSH → ACTH'],
    ['Apoplejía hipofisaria: primer tratamiento', 'Hidrocortisona IV'],
    ['Adenoma funcionante más común', 'Prolactinoma'],
    ['Tratamiento de prolactinoma (aun macro)', 'Cabergolina'],
    ['Hiperprolactinemia: causas a descartar', 'Embarazo, hipotiroidismo, fármacos, ERC, compresión del tallo'],
    ['Efecto gancho', 'PRL falsamente baja en macroprolactinoma gigante; diluir'],
    ['Tamizaje de acromegalia', 'IGF-1'],
    ['Confirmación de acromegalia', 'GH no se suprime <1 ng/mL tras 75 g de glucosa'],
    ['Acromegalia: estudio de tamizaje asociado', 'Colonoscopia (pólipos)'],
    ['Cushing: pruebas de tamizaje', 'Cortisol urinario 24 h, salival nocturno, supresión con 1 mg de dexametasona'],
    ['Incidentaloma hipofisario: estudios', 'PRL, IGF-1, tamizaje de Cushing; si es macro, función hipofisaria y campimetría'],
    ['Síndrome de Sheehan', 'Necrosis hipofisaria por hemorragia posparto: no puede lactar, amenorrea, hipopituitarismo'],
    ['Hipotiroidismo central', 'T4 libre baja con TSH baja o “normal”; se ajusta con la T4 libre (mitad superior del rango), no con la TSH'],
    ['Efecto tallo', 'Macroadenoma con PRL moderada (<100–150): la masa corta la dopamina. La cabergolina baja la PRL pero no el tumor → cirugía'],
    ['Pegvisomant: cómo se vigila', 'Con IGF-1 (bloquea el receptor de GH, así que la GH sube)'],
    ['Cateterismo de senos petrosos', 'Gradiente central/periférico de ACTH ≥2 basal o ≥3 tras CRH o desmopresina = origen hipofisario']
  ],

  questions: [
    q({ id: 'hipofisis-01', dif: 1,
      stem: 'Mujer de 27 años con amenorrea de 6 meses y galactorrea. Prueba de embarazo negativa, TSH normal, no toma fármacos. PRL 180 ng/mL. RM: adenoma de 7 mm. ¿Tratamiento?',
      opts: ['Cirugía transesfenoidal', 'Cabergolina', 'Radioterapia', 'Octreotida', 'Observación sin tratamiento'],
      ans: 1,
      exp: 'Microprolactinoma sintomático (amenorrea, galactorrea, PRL 180 ng/mL con adenoma de 7 mm): agonista dopaminérgico. La cabergolina normaliza la PRL y reduce el tumor en la mayoría.',
      why: ['La cirugía es segunda línea en prolactinoma: se reserva para intolerancia o resistencia a la cabergolina.', '', 'La radioterapia se reserva para tumores resistentes a fármacos y cirugía, por su riesgo de hipopituitarismo.', 'La octreotida es un análogo de somatostatina para acromegalia, no para prolactinoma.', 'La observación sirve en microprolactinomas sin síntomas; con amenorrea y galactorrea hay que tratar.'],
      ref: 'Endocrine Society 2011' }),

    q({ id: 'hipofisis-02', dif: 2,
      stem: 'Hombre de 45 años con cefalea, hemianopsia bitemporal y disfunción eréctil. RM: macroadenoma de 3.5 cm. PRL 3,800 ng/mL. ¿Tratamiento inicial?',
      opts: ['Cirugía transesfenoidal urgente para descomprimir', 'Cabergolina y campimetría seriada', 'Radioterapia estereotáctica como primera opción', 'Observación con RM de control en 3 meses', 'Pegvisomant y control de IGF-1'],
      ans: 1,
      exp: 'Aun los macroprolactinomas con compresión del quiasma se tratan primero con agonista dopaminérgico (cabergolina), vigilando los campos visuales: reducen el tumor y mejoran la visión en días a semanas. La cirugía se reserva si no mejora.',
      why: ['Aun con compresión del quiasma, el prolactinoma se trata primero con agonista dopaminérgico; la cirugía queda si no mejora.', '', 'La radioterapia no es primera opción: actúa lento y se reserva para resistencia a fármacos y cirugía.', 'Hay compromiso visual por un macroadenoma: no se puede observar sin tratar.', 'El pegvisomant es un antagonista del receptor de GH para acromegalia, no para prolactinoma.'],
      ref: 'Endocrine Society 2011' }),

    q({ id: 'hipofisis-03', dif: 2,
      stem: 'Mujer de 34 años con galactorrea, fatiga, estreñimiento y aumento de peso. PRL 58 ng/mL, TSH 32 mUI/L. ¿Qué haces?',
      opts: ['RM de hipófisis e iniciar cabergolina', 'Levotiroxina y repetir la PRL', 'RM de hipófisis y cirugía transesfenoidal', 'Bromocriptina y repetir la PRL', 'Metimazol y repetir la TSH'],
      ans: 1,
      exp: 'En el hipotiroidismo primario la TRH elevada estimula la PRL (y puede agrandar la hipófisis). Se corrige el tiroides y se repite la PRL.',
      why: ['Antes de pensar en prolactinoma se trata el hipotiroidismo primario, que explica la PRL alta.', '', 'No hay indicación quirúrgica: una PRL de 58 se explica por el hipotiroidismo, no por un tumor.', 'El agonista dopaminérgico no corrige la causa: la TRH alta por el hipotiroidismo es la que eleva la PRL.', 'El metimazol trata el hipertiroidismo; con TSH de 32 mUI/L la paciente tiene hipotiroidismo primario.'],
      ref: 'Endocrine Society 2011' }),

    q({ id: 'hipofisis-04', dif: 1,
      stem: 'Hombre de 50 años que ya no le quedan sus anillos, con prognatismo, sudoración y diabetes reciente. ¿Mejor prueba de tamizaje?',
      opts: ['GH al azar', 'IGF-1', 'Prolactina', 'Cortisol urinario', 'TSH'],
      ans: 1,
      exp: 'La GH es pulsátil y una medición aislada no sirve. El IGF-1 refleja la GH integrada y es el tamizaje. Se confirma con la falta de supresión de GH tras glucosa oral.',
      why: ['La GH es pulsátil, así que un valor aislado no distingue lo normal de la acromegalia.', '', 'La prolactina evalúa el eje lactotropo; puede cosecretarse, pero no tamiza acromegalia.', 'El cortisol libre urinario es tamizaje de Cushing, no del exceso de GH.', 'La TSH evalúa el eje tiroideo y no refleja la secreción de GH.'],
      ref: 'Endocrine Society 2014 · Consenso 2024' }),

    q({ id: 'hipofisis-05', dif: 2,
      stem: 'Paciente con IGF-1 elevado. ¿Prueba confirmatoria de acromegalia?',
      opts: ['Supresión con 1 mg de dexametasona nocturna', 'Supresión de GH con 75 g de glucosa oral', 'Estimulación con 250 µg de ACTH', 'Prueba de privación de agua de 8 horas', 'Hipoglucemia inducida con insulina 0.1 U/kg'],
      ans: 1,
      exp: 'Normalmente 75 g de glucosa oral suprimen la GH a <1 ng/mL (<0.4 con ensayos ultrasensibles); en la acromegalia el tumor no se frena y la GH no baja de ese valor.',
      why: ['La supresión con dexametasona es tamizaje de Cushing, no confirma el exceso de GH.', '', 'La estimulación con ACTH evalúa la insuficiencia suprarrenal, no la hipersecreción de GH.', 'La privación de agua estudia la poliuria y la diabetes insípida, no la acromegalia.', 'La hipoglucemia con insulina estimula la GH y el cortisol: evalúa deficiencia, no exceso.'],
      ref: 'Consenso de acromegalia 2024' }),

    q({ id: 'hipofisis-06', dif: 2,
      stem: 'Hombre de 60 años con macroadenoma conocido presenta cefalea súbita “la peor de su vida”, diplopía, pérdida visual y PA 82/50. ¿Primer paso?',
      opts: ['Cabergolina 1 mg VO', 'Hidrocortisona 100 mg IV', 'Punción lumbar para descartar HSA', 'Levotiroxina 200 µg IV en bolo', 'Desmopresina 1 µg IV'],
      ans: 1,
      exp: 'Apoplejía hipofisaria con datos de insuficiencia suprarrenal aguda: hidrocortisona IV inmediata (100 mg) y luego RM y valoración neuroquirúrgica.',
      why: ['La cabergolina no corrige la hipotensión ni la insuficiencia suprarrenal aguda de la apoplejía.', '', 'Con macroadenoma conocido y choque, lo prioritario es el cortisol; la RM aclara el diagnóstico sin punción.', 'Dar levotiroxina sin cortisol acelera su consumo y puede precipitar una crisis suprarrenal.', 'La desmopresina trata la diabetes insípida, que no explica la hipotensión de este paciente.'],
      ref: 'UK guidelines on pituitary apoplexy' }),

    q({ id: 'hipofisis-07', dif: 2,
      stem: 'Mujer de 38 años con obesidad central, estrías violáceas, debilidad proximal e HTA. Cortisol urinario elevado en 2 ocasiones, no suprime con 1 mg de dexametasona. ACTH 78 pg/mL (alta). ¿Siguiente estudio?',
      opts: ['TC de suprarrenales', 'RM de hipófisis', 'TC de tórax', 'Gammagrafía con octreotida', 'Cateterismo de senos petrosos de entrada'],
      ans: 1,
      exp: 'Cushing dependiente de ACTH: la causa más probable es un adenoma hipofisario (enfermedad de Cushing). Si la RM no muestra un adenoma claro (>6 mm), se hace cateterismo de senos petrosos.',
      why: ['La TC de suprarrenales es el estudio cuando la ACTH está suprimida; aquí la ACTH está alta.', '', 'La TC de tórax busca un tumor ectópico, pero con ACTH alta la causa más probable es hipofisaria.', 'La gammagrafía con análogos de somatostatina localiza tumores ectópicos y no es el primer estudio.', 'El cateterismo de senos petrosos va después de la RM, si esta no muestra un adenoma claro.'],
      ref: 'Fleseriu, Lancet Diabetes Endocrinol 2021' }),

    q({ id: 'hipofisis-08', dif: 2,
      stem: 'Hallazgo incidental: adenoma hipofisario de 6 mm en una RM por migraña. Sin síntomas. ¿Qué estudios pides?',
      opts: ['Ninguno; repetir la RM en 1 año', 'PRL, IGF-1 y tamizaje de Cushing', 'Campimetría y RM de control en 6 meses', 'PRL, porque el prolactinoma es el más frecuente', 'TC de silla turca para medirlo mejor'],
      ans: 1,
      exp: 'Todo incidentaloma se evalúa por hipersecreción (aunque no dé síntomas evidentes). Al ser micro y sin contacto con el quiasma, no requiere campimetría; se repite la RM en 1 año.',
      why: ['Todo incidentaloma, aunque no dé síntomas, se estudia por hipersecreción antes de decidir la vigilancia.', '', 'La campimetría se pide en macroadenomas o tumores cerca del quiasma; uno de 6 mm no lo toca.', 'Además de la PRL hay que buscar exceso de GH y de cortisol, que pueden ser poco evidentes.', 'La RM es el mejor estudio de la silla turca; la TC no aporta información de un microadenoma.'],
      ref: 'Endocrine Society 2011' }),

    q({ id: 'hipofisis-09', dif: 3,
      stem: 'Mujer con macroadenoma de 4 cm que invade el seno cavernoso, con cefalea y alteración visual. PRL 42 ng/mL. ¿Qué debes pedir antes de concluir que no es prolactinoma?',
      opts: ['Ninguno: con PRL de 42 se descarta prolactinoma', 'PRL con la muestra diluida', 'Macroprolactina con PEG', 'TSH y T4 libre', 'PRL repetida en ayuno y en reposo'],
      ans: 1,
      exp: 'En tumores gigantes la PRL muy alta satura el inmunoensayo y da un valor falsamente bajo (efecto gancho). Con la muestra diluida aparece el valor real; si sigue moderada, piensa en adenoma no funcionante con efecto tallo.',
      why: ['En tumores gigantes la PRL muy alta satura el ensayo y puede salir falsamente baja: no se descarta.', '', 'La macroprolactina explica una PRL alta sin síntomas; aquí el problema es una PRL falsamente baja.', 'El hipotiroidismo eleva poco la PRL, pero no aclara si un tumor gigante es prolactinoma.', 'Repetir la PRL sin diluir vuelve a saturar el inmunoensayo y da el mismo valor falso.'],
      ref: 'Endocrine Society 2011' }),

    q({ id: 'hipofisis-10', dif: 2,
      stem: 'Dos días después de una cirugía transesfenoidal, el paciente orina 6 L/día de orina diluida con sodio sérico de 149. ¿Diagnóstico y tratamiento?',
      opts: ['SIADH; restricción de líquidos a 1 L/día', 'Deficiencia de AVP (DI central); desmopresina', 'Diuresis osmótica por glucosa; insulina IV', 'Polidipsia primaria; restricción de líquidos', 'Resistencia a la AVP (DI nefrogénica); hidroclorotiazida'],
      ans: 1,
      exp: 'La manipulación del tallo hipofisario puede reducir la ADH: deficiencia de arginina vasopresina (AVP, antes diabetes insípida central), con poliuria de orina diluida e hipernatremia. Se trata con desmopresina y líquidos, vigilando el sodio (puede seguir una fase de SIADH).',
      why: ['El SIADH da hiponatremia y orina concentrada, lo contrario de este paciente.', '', 'No hay hiperglucemia ni otro soluto, y en la diuresis osmótica la orina no está tan diluida.', 'En la polidipsia primaria el sodio está bajo o normal; aquí está en 149 mEq/L.', 'La resistencia renal a la AVP no aparece por cirugía hipofisaria y no responde a la desmopresina.'],
      ref: 'Harrison 21e' }),

    q({ id: 'hipofisis-11', dif: 2,
      stem: 'Mujer de 29 años, 4 meses después de un parto con hemorragia masiva y transfusión. No pudo amamantar y no ha vuelto a menstruar. Fatiga, PA 92/58, Na 129 mEq/L. T4 libre baja, TSH 1.1 mUI/L, cortisol de las 8 a. m. 2.4 µg/dL. ¿Qué inicias primero?',
      opts: ['Levotiroxina 50 µg/día y vigilar la PA', 'Hidrocortisona, luego levotiroxina', 'Solución salina hipertónica al 3%', 'Estrógeno y progestágeno cíclicos', 'Restricción de líquidos por SIADH'],
      ans: 1,
      exp: 'Síndrome de Sheehan: necrosis hipofisaria por la hipotensión del parto. La primera pista es que no puede lactar (falta PRL). T4 libre baja con TSH “normal” = hipotiroidismo central. Primero el glucocorticoide: si das levotiroxina antes, aceleras el metabolismo del poco cortisol que queda y puedes desencadenar una crisis suprarrenal.',
      why: ['Sin cortisol, la levotiroxina acelera el metabolismo del poco que queda y puede precipitar una crisis suprarrenal.', '', 'Con Na de 129 sin síntomas neurológicos no hace falta salina hipertónica; se corrige al reponer el cortisol.', 'La reposición de esteroides sexuales va después y no corrige lo que pone en riesgo su vida.', 'La hiponatremia se explica por la falta de cortisol y se corrige con hidrocortisona, no con restricción.'],
      ref: 'Fleseriu M, et al. Endocrine Society hipopituitarismo 2016' }),

    q({ id: 'hipofisis-12', dif: 2,
      stem: 'Hombre de 50 años con hipopituitarismo tras la cirugía de un macroadenoma. Toma hidrocortisona y levotiroxina 100 µg/día; está asintomático. T4 libre en la mitad superior del rango normal y TSH 0.05 mUI/L. Un residente propone bajar la levotiroxina. ¿Qué haces?',
      opts: ['Bajar la levotiroxina a 75 µg y repetir la TSH', 'Mantener la dosis y ajustarla con la T4 libre', 'Suspender la hidrocortisona por la TSH suprimida', 'Medir anticuerpos antitiroideos antes de decidir', 'Subir la levotiroxina para llevar la TSH a 2'],
      ans: 1,
      exp: 'En el hipotiroidismo central la hipófisis no produce TSH, así que una TSH baja no significa exceso de levotiroxina. La dosis se ajusta con la T4 libre, buscando la mitad superior del rango normal.',
      why: ['En el hipotiroidismo central la TSH no sirve para ajustar, y la T4 libre en la mitad superior ya está en meta.', '', 'Tiene déficit de ACTH: suspender la hidrocortisona es peligroso, y la TSH baja no tiene relación con ella.', 'Los anticuerpos no cambian el manejo: el problema es hipofisario, no autoinmune tiroideo.', 'La TSH no responde porque la hipófisis no funciona; perseguirla causaría hipertiroidismo.'],
      ref: 'Fleseriu M, et al. Endocrine Society hipopituitarismo 2016' }),

    q({ id: 'hipofisis-13', dif: 3,
      stem: 'Hombre de 47 años con acromegalia. Tras la cirugía transesfenoidal y 6 meses de octreotida LAR, el IGF-1 sigue 1.8 veces arriba del límite. Se agrega pegvisomant. ¿Con qué estudio vigilas la respuesta?',
      opts: ['GH basal en ayuno', 'IGF-1 ajustado por edad', 'GH tras 75 g de glucosa oral', 'Prolactina sérica', 'Cortisol libre urinario de 24 h'],
      ans: 1,
      exp: 'El pegvisomant bloquea el receptor de GH: la GH sigue alta (incluso sube), pero su efecto desaparece. Por eso la respuesta se mide con el IGF-1, que debe normalizarse. Vigila también las transaminasas y el tamaño del tumor con RM.',
      why: ['El pegvisomant bloquea el receptor, así que la GH sube y no refleja el control de la enfermedad.', '', 'Por la misma razón, la GH tras glucosa no sirve para medir la respuesta al pegvisomant.', 'La prolactina no evalúa el eje de GH ni la respuesta al pegvisomant.', 'El cortisol libre urinario es tamizaje de Cushing; no sirve para vigilar la acromegalia.'],
      ref: 'Endocrine Society acromegalia 2014 · Consenso 2024' }),

    q({ id: 'hipofisis-14', dif: 3,
      stem: 'Mujer de 33 años con Cushing dependiente de ACTH y RM de hipófisis sin adenoma. En el cateterismo de senos petrosos inferiores, el gradiente central/periférico de ACTH es 1.2 basal y 1.4 tras CRH. ¿Qué sugiere y qué sigue?',
      opts: ['Enfermedad de Cushing: cirugía transesfenoidal', 'Secreción ectópica de ACTH: TC de tórax y abdomen', 'Adenoma suprarrenal: TC de suprarrenales', 'Cushing exógeno: suspender gradualmente el esteroide', 'Pseudo-Cushing por alcohol: abstinencia y repetir pruebas'],
      ans: 1,
      exp: 'Un gradiente central/periférico ≥2 basal o ≥3 tras CRH (o desmopresina) confirma el origen hipofisario. Sin gradiente, la ACTH viene de otro sitio: busca un tumor ectópico (el clásico es el carcinoide bronquial) con TC de tórax y abdomen y, si no aparece, PET con análogos de somatostatina.',
      why: ['Sin gradiente central/periférico (≥2 basal o ≥3 tras CRH) la hipófisis no es la fuente de ACTH.', '', 'Con ACTH alta no es suprarrenal: el adenoma suprarrenal suprime la ACTH.', 'Los glucocorticoides exógenos suprimen la ACTH; aquí está alta y el Cushing es dependiente de ACTH.', 'El pseudo-Cushing no explica un hipercortisolismo confirmado y dependiente de ACTH.'],
      ref: 'Fleseriu M, et al. Lancet Diabetes Endocrinol 2021' }),

    q({ id: 'hipofisis-15', dif: 3,
      stem: 'Hombre de 58 años con cefalea y hemianopsia bitemporal. RM: macroadenoma de 2.8 cm. PRL 64 ng/mL, igual al diluir la muestra. IGF-1 y cortisol normales; LH y testosterona bajas. ¿Cuál es el tratamiento indicado?',
      opts: ['Cabergolina, porque la PRL está alta', 'Cirugía transesfenoidal', 'Radioterapia como primera opción', 'Observación con RM en 1 año', 'Octreotida'],
      ans: 1,
      exp: 'Macroadenoma con PRL solo moderadamente alta (y sin efecto gancho al diluir) = adenoma no funcionante con efecto tallo: la masa corta el paso de la dopamina. La cabergolina bajaría la PRL, pero el tumor no se encogería. Con compromiso visual, el tratamiento es la cirugía transesfenoidal.',
      why: ['Normaliza la PRL pero no reduce un tumor no funcionante; la visión seguiría en riesgo.', '', 'La radioterapia se reserva para tumor residual o recurrente después de la cirugía.', 'Con hemianopsia bitemporal por un macroadenoma no se puede observar: hay que descomprimir.', 'La octreotida se usa en acromegalia o en tumores productores de TSH, no en adenomas no funcionantes.'],
      ref: 'Freda PU, et al. Endocrine Society 2011 · Pituitary Society 2023' }),
    { topic: 'hipofisis', subj: 'endo', id: 'hipofisis-16', dif: 3, stem: 'Hombre de 54 años con macroadenoma hipofisario no funcionante de 3 cm. Refiere 4 meses de fatiga, pérdida de la libido y mareo al ponerse de pie. PA 96/60 mmHg, piel pálida, sin hiperpigmentación. Na 129 mEq/L, K 4.2 mEq/L, glucosa 68 mg/dL. Cortisol a las 8 a. m. 2.3 µg/dL, T4 libre baja con TSH 0.9 mUI/L, testosterona baja con LH normal. ¿Qué mecanismo explica que no tenga hiperpigmentación ni hiperkalemia?', opts: ['ACTH baja y aldosterona regulada por renina-angiotensina', 'ACTH alta y aldosterona regulada por renina-angiotensina', 'ACTH baja y aldosterona regulada sobre todo por la ACTH', 'ACTH alta con la zona glomerulosa conservada', 'ACTH normal con resistencia periférica al cortisol'], ans: 0,
      exp: 'El macroadenoma apagó la ACTH (insuficiencia suprarrenal secundaria): cortisol bajo con hiponatremia, hipotensión e hipoglucemia. Sin exceso de ACTH no se estimulan los melanocitos, y la aldosterona sigue funcionando porque depende de la renina-angiotensina y del potasio, no de la ACTH. Hiperpigmentación e hiperkalemia apuntan a falla suprarrenal primaria.', why: ['', 'Con ACTH alta habría hiperpigmentación, porque la ACTH y la MSH provienen de la misma molécula precursora, la POMC.', 'Si la aldosterona dependiera sobre todo de la ACTH, su falta causaría hiperkalemia; en realidad la regulan la angiotensina II y el potasio.', 'Una ACTH alta oscurece la piel aunque la glomerulosa funcione; además, un macroadenoma que comprime la hipófisis baja la ACTH.', 'La resistencia al cortisol cursa con cortisol alto e hipertensión, no con cortisol de 2.3 µg/dL e hipotensión.'], ref: 'Fleseriu M, et al. Endocrine Society hipopituitarismo 2016' },
    { topic: 'hipofisis', subj: 'endo', id: 'hipofisis-17', dif: 2, stem: 'Mujer de 46 años con DM2 y gastroparesia diabética; desde hace 4 meses toma metoclopramida 10 mg c/8 h. Consulta por galactorrea bilateral y amenorrea de 2 meses. No tiene cefalea ni alteraciones visuales. Prueba de embarazo negativa, TSH 2.1 mUI/L, Cr 0.8 mg/dL. PRL 92 ng/mL. ¿Cuál es el siguiente paso?', opts: ['RM de hipófisis con gadolinio', 'Iniciar cabergolina 0.25 mg dos veces por semana', 'Cambiar la metoclopramida por domperidona', 'Medir macroprolactina con polietilenglicol', 'Suspender la metoclopramida y repetir la PRL'], ans: 4,
      exp: 'La metoclopramida bloquea los receptores D2 de la lactotropa y quita el freno dopaminérgico: suele dar PRL de 25 a 100 ng/mL, como aquí. Ya se descartaron embarazo, hipotiroidismo y ERC. Se suspende (o se cambia por un procinético sin efecto D2, como la eritromicina) y se repite la PRL; si sigue alta, entonces RM.', why: ['La RM se pide si la PRL sigue alta al retirar el fármaco o si hay datos de masa; primero se quita la causa evidente.', 'Tratar con cabergolina una hiperprolactinemia por fármaco oculta la causa y no corrige el problema de fondo.', 'La domperidona también bloquea receptores D2 en la hipófisis y eleva la prolactina, así que no resuelve el problema.', 'La macroprolactina se busca en pacientes asintomáticos; ella tiene galactorrea, amenorrea y una causa farmacológica clara.', ''], ref: 'Endocrine Society 2011' },
    { topic: 'hipofisis', subj: 'endo', id: 'hipofisis-18', dif: 3, stem: 'Mujer de 31 años, asintomática, a quien le midieron la PRL en un chequeo: 84 ng/mL; repetida en ayuno y en reposo, 88 ng/mL. Tiene ciclos menstruales regulares, sin galactorrea, cefalea ni alteraciones visuales. No toma fármacos. Prueba de embarazo negativa; TSH, Cr y pruebas de función hepática normales. ¿Cuál es el siguiente paso?', opts: ['RM de hipófisis con gadolinio', 'Iniciar cabergolina y repetir la PRL en 3 meses', 'Buscar macroprolactina con polietilenglicol', 'Repetir la PRL con la muestra diluida', 'Darla de alta sin estudios adicionales'], ans: 2,
      exp: 'PRL alta repetida en una mujer sin síntomas (ciclos regulares, sin galactorrea), sin fármacos, embarazo, hipotiroidismo ni ERC: la clave es la discordancia entre el laboratorio y la clínica. Sugiere macroprolactina, un complejo PRL-IgG grande e inactivo que el riñón depura mal. Se detecta precipitando con polietilenglicol; si predomina, no requiere RM ni tratamiento.', why: ['Antes de buscar un adenoma conviene descartar macroprolactina; si predomina, la RM sobra y podría mostrar un incidentaloma engañoso.', 'No hay síntomas que tratar; si es macroprolactina, la forma es inactiva y la cabergolina no aporta beneficio.', '', 'La dilución busca el efecto gancho, que se sospecha en macroadenomas gigantes con PRL baja, no en esta paciente.', 'Una PRL de 84 ng/mL persistente no debe ignorarse: hay que aclarar si es macroprolactina o PRL activa.'], ref: 'Endocrine Society 2011 · Pituitary Society 2023' },
    { topic: 'hipofisis', subj: 'endo', id: 'hipofisis-19', dif: 2, stem: 'Hombre de 48 años con 5 años de crecimiento de manos y pies, prognatismo, separación de los dientes y sudoración excesiva. Tiene HTA y DM2 de diagnóstico reciente. IGF-1 2.6 veces el límite superior para su edad; GH tras 75 g de glucosa oral: 4.8 ng/mL. RM: macroadenoma de 1.4 cm sin invasión del seno cavernoso. Campimetría y PRL normales. ¿Cuál es el tratamiento inicial de elección?', opts: ['Octreotida LAR intramuscular cada 4 semanas', 'Resección transesfenoidal del adenoma', 'Pegvisomant subcutáneo diario', 'Cabergolina 0.5 mg dos veces por semana', 'Radiocirugía estereotáctica del adenoma'], ans: 1,
      exp: 'Cuadro típico con IGF-1 alto y GH que no se suprime por debajo de 1 ng/mL tras la glucosa: acromegalia confirmada, por un macroadenoma. El tratamiento de elección es la cirugía transesfenoidal, que puede curar y además reduce la masa. Los análogos de somatostatina, el pegvisomant y la radioterapia quedan para la enfermedad persistente o el paciente que no puede operarse.', why: ['Los análogos de somatostatina se reservan para la enfermedad persistente tras la cirugía o cuando el paciente no es candidato a operarse.', '', 'El pegvisomant bloquea el receptor de GH y se usa cuando la enfermedad persiste pese a cirugía y análogos de somatostatina.', 'La cabergolina es el tratamiento del prolactinoma; en acromegalia solo ayuda como adyuvante cuando el IGF-1 está levemente elevado.', 'La radioterapia es de tercera línea: tarda años en actuar y causa hipopituitarismo; se reserva para enfermedad residual.'], ref: 'Endocrine Society acromegalia 2014 · Consenso 2024' },
    { topic: 'hipofisis', subj: 'endo', id: 'hipofisis-20', dif: 2, stem: 'Mujer de 36 años con enfermedad de Cushing por un microadenoma de 6 mm, operada por vía transesfenoidal; no recibió glucocorticoides después de la cirugía. Al segundo día tiene náusea, artralgias, debilidad y mareo. PA 90/56 mmHg, FC 104 lpm, afebril, sin rinorrea. Na 133 mEq/L, K 4.3 mEq/L, glucosa 66 mg/dL; diuresis de 1.6 L/día. Cortisol a las 8 a. m.: 1.1 µg/dL. ¿Cuál es la complicación más probable?', opts: ['Deficiencia de arginina vasopresina', 'Fístula de LCR con meningitis bacteriana', 'Secreción inapropiada de ADH', 'Insuficiencia suprarrenal secundaria', 'Hipotiroidismo central agudo'], ans: 3,
      exp: 'Tras resecar un adenoma productor de ACTH, las corticotropas sanas siguen suprimidas por los meses de hipercortisolismo: cortisol <2 µg/dL con náusea, hipotensión, hiponatremia leve e hipoglucemia es insuficiencia suprarrenal secundaria. Es buena señal, porque indica remisión, pero requiere hidrocortisona de inmediato y por meses, hasta que el eje se recupere.', why: ['La deficiencia de AVP da poliuria con sodio alto; aquí la diuresis es normal y el sodio está bajo.', 'No hay fiebre, rinorrea ni rigidez de nuca; además, el cortisol de 1.1 µg/dL explica todo el cuadro.', 'El SIADH cursa con euvolemia y suele aparecer hacia el día 7; no explica la hipotensión, la hipoglucemia ni el cortisol indetectable.', '', 'La T4 tiene una vida media de unos 7 días, así que el hipotiroidismo no aparece ni da hipotensión al segundo día.'], ref: 'Fleseriu M, et al. Lancet Diabetes Endocrinol 2021' },
    { topic: 'hipofisis', subj: 'endo', id: 'hipofisis-21', dif: 3, stem: 'Hombre de 52 años operado por vía transesfenoidal de un macroadenoma no funcionante. Los días 1 y 2 tuvo poliuria con Na 147 mEq/L, que cedió con una dosis de desmopresina; no ha vuelto a recibirla. Toma hidrocortisona 20 mg/día. En el día 7 refiere náusea y cefalea leve. Euvolémico, PA 126/80 mmHg. Na 126 mEq/L, osmolalidad sérica 262 mOsm/kg, osmolalidad urinaria 540 mOsm/kg, Na urinario 65 mEq/L. T4 libre normal. ¿Cómo interpretas su hiponatremia?', opts: ['Fase de SIADH del patrón trifásico', 'Exceso de desmopresina administrada', 'Pérdida cerebral de sal posquirúrgica', 'Polidipsia primaria por sed residual', 'Deficiencia de AVP en fase permanente'], ans: 0,
      exp: 'Hiponatremia hipotónica en un paciente euvolémico, con orina concentrada (540 mOsm/kg), Na urinario alto, cortisol repuesto y T4 normal: es SIADH. Hacia el día 7 tras cirugía hipofisaria corresponde a la segunda fase del patrón trifásico, por liberación descontrolada de AVP de neuronas dañadas, después de la poliuria inicial. Se maneja con restricción de líquidos y vigilando si sigue una deficiencia permanente.', why: ['', 'Recibió una sola dosis de desmopresina hace 5 días; su efecto dura horas y no explica la hiponatremia del día 7.', 'La pérdida cerebral de sal cursa con hipovolemia; este paciente está euvolémico y con presión normal.', 'En la polidipsia primaria la orina está diluida al máximo; aquí la osmolalidad urinaria es de 540 mOsm/kg.', 'La deficiencia de AVP da poliuria con orina diluida y sodio alto, lo contrario de lo que tiene hoy.'], ref: 'Harrison 21e, neurohipófisis · Endocrine Society hipopituitarismo 2016' },
    { topic: 'hipofisis', subj: 'endo', id: 'hipofisis-22', dif: 2, stem: 'Mujer de 29 años con microprolactinoma de 6 mm tratado con cabergolina 0.5 mg/semana; su PRL se normalizó y recuperó la menstruación. Ahora tiene 2 semanas de retraso y una prueba de embarazo positiva (5 semanas de gestación). No tiene cefalea ni alteraciones visuales. ¿Qué haces con su tratamiento?', opts: ['Continuar la cabergolina a la misma dosis hasta el parto', 'Cambiar a bromocriptina hasta el parto', 'Medir la PRL cada mes y ajustar la dosis', 'RM con gadolinio en cada trimestre', 'Suspender la cabergolina y vigilar síntomas'], ans: 4,
      exp: 'En el microprolactinoma, el riesgo de crecimiento sintomático durante el embarazo es bajo (alrededor de 2–3 %), así que el agonista dopaminérgico se suspende al confirmar el embarazo. No se mide la PRL porque sube de forma fisiológica. Se vigilan cefalea y visión cada trimestre; si aparecen, campimetría y RM sin gadolinio.', why: ['Continuar el agonista se considera en macroadenomas con riesgo de crecer; un microadenoma rara vez crece en el embarazo.', 'Algunas guías prefieren bromocriptina al planear el embarazo, pero con microadenoma y embarazo confirmado el agonista se suspende.', 'La PRL sube normalmente en el embarazo, así que medirla no refleja el tamaño del tumor y no se recomienda.', 'La RM solo se pide si aparecen cefalea o alteración visual, y sin gadolinio; no se hace de rutina.', ''], ref: 'Endocrine Society 2011' }
  ]
};
