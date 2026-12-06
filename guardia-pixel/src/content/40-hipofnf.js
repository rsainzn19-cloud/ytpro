// Tema 31 · Trastornos hipofisarios no funcionantes: adenoma no funcionante, hipopituitarismo, diabetes insípida y SIADH
// (Endocrinología, semana 1 · “Tumores de la hipófisis” en el resumen 1P y en la Guía Endocrino)
const T = { topic: 'hipofnf', subj: 'endo' };
const q = (o) => ({ ...T, ...o });
const ENDO = { short: 'De tu Guía Endocrino', vs: 'tu guía', name: 'Guía Endocrino · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1ng1BpGOd1JywQaChMt0YWLQIRemXzi5hyUV_XVmYpsM/edit' };

export default {
  lessons: {
    hipofnf: {
      hook: 'Semana 1 de Endo: el tumor que no secreta nada pero aplasta todo, la hipófisis que deja de funcionar y los dos trastornos del agua que más se preguntan: diabetes insípida (falta ADH) y SIADH (sobra ADH).',
      yt: 'hypopituitarism diabetes insipidus SIADH',
      nn: [],
      video: [
        {
          ch: "La hipófisis que no secreta",
          sc: [
            {
              v: {
                k: "title",
                t: "Hipófisis no funcionante, diabetes insípida y SIADH",
                s: "Semana 1 · Endocrinología"
              },
              say: "Semana uno de endocrino. Hoy vas a ver cómo un tumor que no secreta nada puede apagar toda la hipófisis. Y los dos trastornos del agua: la diabetes insípida, donde falta hormona antidiurética, y su secreción inapropiada, donde sobra."
            },
            {
              v: {
                k: "case",
                t: "Choca con los espejos",
                p: {
                  name: "Ernesto",
                  age: 58,
                  sex: "H",
                  skin: "#C98B62",
                  hair: "#9A9A9A",
                  gown: "#5BA7E0"
                },
                text: "Cefalea de meses, choca con los espejos laterales del coche y perdió la libido. RM: masa selar de 2.8 cm. Prolactina 64.",
                vit: {
                  PRL: "64",
                  RM: "2.8 cm"
                }
              },
              say: "Ernesto tiene cincuenta y ocho años. Le duele la cabeza desde hace meses, ya chocó dos veces los espejos laterales del coche y perdió el deseo sexual. La resonancia muestra una masa de casi tres centímetros en la silla turca y la prolactina está en sesenta y cuatro."
            },
            { v: { k: 'organ', t: 'Dónde aprieta el tumor de Ernesto', ids: ['pituitary-gland', 'optic-chiasm', 'hypophyseal-portal-veins', 'supraoptic-nuclei'],
                ls: ['Macroadenoma de 2.8 cm', 'Quiasma: hemianopsia', 'Tallo: vasos porta', 'Supraóptico: fabrica ADH'], at: [0, 1, 3, 5, 6] },
              say: 'Mira la hipófisis de Ernesto, sentada en la silla turca, debajo del cerebro. Toda la glándula está tomada por un macroadenoma no funcionante, el más común de los macroadenomas. Como no secreta ninguna hormona, crece en silencio hasta casi tres centímetros. Al crecer hacia arriba empuja el quiasma óptico, donde se cruzan las fibras que ven hacia los lados. Pierde los dos campos externos, una hemianopsia bitemporal: por eso choca con los espejos del coche. También aplasta el tallo, por donde bajan los vasos que llevan las órdenes del hipotálamo a la hipófisis. Arriba, lejos del tumor, el núcleo supraóptico sigue fabricando hormona antidiurética. Por eso este adenoma casi nunca da diabetes insípida de entrada.' },
            { v: { k: 'mech', t: 'Efecto tallo: por qué sube la prolactina',
                nodes: [{ id: 'hip', l: 'Hipotálamo', ic: 'brain' }, { id: 'ade', l: 'Macroadenoma', ic: 'pituitary', st: 'bad' },
                  { id: 'dop', l: 'Dopamina', ic: 'hormone', st: 'down' }, { id: 'prl', l: 'Prolactina', ic: 'hormone', st: 'up' }],
                links: [['hip', 'dop'], ['ade', 'dop', 'brake'], ['dop', 'prl', 'brake']],
                beats: ['hip', 'ade', 'dop', 'prl'] },
              say: 'A diferencia de las demás hormonas, la prolactina vive frenada: el hipotálamo le manda dopamina todo el tiempo por esos vasos del tallo. El macroadenoma de Ernesto aplasta ese tallo. La dopamina ya no llega a la hipófisis y el freno se suelta. La prolactina sube, pero poco, casi nunca más de cien a ciento cincuenta: eso es el efecto tallo.' },
            { v: { k: 'range', t: 'Prolactina: ¿tallo o prolactinoma?', unit: 'ng/mL', min: 0, max: 1000,
                bands: [[20, 'Normal', 'ok'], [150, 'Efecto tallo', 'warn'], [250, 'Zona gris', 'info'], [1000, 'Macroprolactinoma', 'bad']],
                stops: [10, 90, 200, 600, 64] },
              say: 'En un hombre, la prolactina normal es menor de unos veinte nanogramos por mililitro. Por efecto tallo sube, pero se queda por debajo de cien a ciento cincuenta. Entre ciento cincuenta y doscientos cincuenta es zona gris: piensa en las dos opciones. Un prolactinoma de tres centímetros daría cientos o miles. Ernesto tiene sesenta y cuatro: es efecto tallo, no un prolactinoma.' },
            { v: { k: 'predict', q: 'Si le das cabergolina a Ernesto, ¿qué pasa?', opts: ['Baja la PRL y el tumor encoge', 'Baja la PRL y el tumor sigue', 'No baja la PRL ni el tumor'], a: 1,
                then: { k: 'mech', t: 'Cabergolina en el efecto tallo',
                  nodes: [{ id: 'cab', l: 'Cabergolina', ic: 'pill' }, { id: 'prl', l: 'Prolactina', ic: 'hormone', st: 'ok' },
                    { id: 'ade', l: 'Adenoma sigue', ic: 'pituitary', st: 'bad' }, { id: 'qui', l: 'Quiasma', ic: 'brain', st: 'bad' }],
                  links: [['cab', 'prl', 'brake'], ['ade', 'qui']],
                  beats: ['cab', 'prl', 'ade', 'qui'] } },
              say: 'Predice. La cabergolina imita a la dopamina. Si se la das a Ernesto, ¿qué pasa con su prolactina y con su tumor?',
              exp: 'La cabergolina sí baja la prolactina, pero el tumor sigue igual. Devuelve el freno de dopamina a las células de prolactina sanas, y el número se normaliza. Pero el adenoma no está hecho de células de prolactina, así que casi nunca se encoge. El quiasma sigue aplastado: un laboratorio normal te daría una falsa tranquilidad.' },
            {
              v: {
                k: "tip",
                kind: "trap",
                t: "Prolactina de 64 con un macroadenoma de 3 cm no es prolactinoma: un prolactinoma de ese tamaño daría cientos o miles."
              },
              say: "La trampa del examen: macroadenoma, hemianopsia y prolactina apenas alta. No es prolactinoma ni se trata con cabergolina: con defecto visual, el tratamiento es la cirugía transesfenoidal."
            }
          ]
        },
        {
          ch: "Hipopituitarismo",
          sc: [
            {
              v: {
                k: "flow",
                t: "Se pierden en orden",
                steps: [
                  "GH",
                  "LH y FSH",
                  "TSH",
                  "ACTH"
                ]
              },
              say: "Los síntomas aparecen cuando el tumor destruye unas tres cuartas partes de la hipófisis sana, y las hormonas se pierden en un orden típico. Primero la de crecimiento, luego las gonadotropinas, después la tirotropina y al final la corticotropina. Por eso en el adulto el primer síntoma suele ser el hipogonadismo, como la libido perdida de Ernesto. La causa más común es un macroadenoma como el suyo. Otra clásica es el síndrome de Sheehan: la mujer que no puede amamantar después de una hemorragia del parto."
            },
            { v: { k: 'mech', t: 'Hipófisis aplastada: qué sale en el laboratorio',
                nodes: [{ id: 'hip', l: 'Hipófisis', ic: 'pituitary', st: 'bad', at: [0, 0] }, { id: 'tsh', l: 'TSH baja o nl', ic: 'hormone', st: 'down', at: [1, 0] },
                  { id: 't4', l: 'T4 libre baja', ic: 'thyroid', st: 'down', at: [2, 0] }, { id: 'acth', l: 'ACTH baja', ic: 'hormone', st: 'down', at: [1, 1] },
                  { id: 'cor', l: 'Cortisol bajo', ic: 'adrenal', st: 'down', at: [2, 1] }, { id: 'ren', l: 'Renina', ic: 'kidney', at: [1, 2] },
                  { id: 'ald', l: 'Aldosterona', ic: 'adrenal', st: 'ok', at: [2, 2] }],
                links: [['hip', 'tsh'], ['tsh', 't4'], ['hip', 'acth'], ['acth', 'cor'], ['ren', 'ald']],
                beats: ['hip', 'tsh', 't4', 'acth', 'cor', 'ren', 'ald'] },
              say: 'Así se ve en el laboratorio la hipófisis aplastada de Ernesto. La tirotropina sale baja o normal, no alta como esperarías, porque la glándula que debería subirla está dañada. La tiroxina libre sale baja: es un hipotiroidismo central, y se mide y se ajusta con la tiroxina libre, no con la tirotropina. La corticotropina también está baja, y por eso la piel no se oscurece: lo que pigmenta en Addison es el exceso de corticotropina. Sin corticotropina, la suprarrenal fabrica poco cortisol: cansancio, presión baja, sodio bajo e hipoglucemia. La aldosterona, en cambio, la manda la renina del riñón, no la hipófisis. Por eso la aldosterona sigue normal y no hay potasio alto, a diferencia de Addison.' },
            { v: { k: 'predict', q: 'Ernesto: si le das solo levotiroxina, ¿qué puede pasar?', opts: ['Mejora sin problemas', 'Crisis suprarrenal', 'Hipertiroidismo grave'], a: 1,
                then: { k: 'mech', t: 'Por qué primero el cortisol',
                  nodes: [{ id: 'lev', l: 'Levotiroxina', ic: 'pill' }, { id: 'met', l: 'Metabolismo', ic: 'gauge', st: 'up' },
                    { id: 'cor', l: 'Cortisol cae', ic: 'adrenal', st: 'down' }, { id: 'cri', l: 'Crisis adrenal', ic: 'heart', st: 'bad' }],
                  links: [['lev', 'met'], ['met', 'cor'], ['cor', 'cri']],
                  beats: ['lev', 'met', 'cor', 'cri'],
                  block: { at: 'cor>cri', by: 'Hidrocortisona antes', ic: 'syringe' } } },
              say: 'Predice. Ernesto tiene la tiroxina y el cortisol bajos. Si le das solo levotiroxina, ¿qué puede pasar?',
              exp: 'Crisis suprarrenal: la levotiroxina sola es peligrosa. La hormona tiroidea acelera todo el metabolismo. Con él, el cortisol se gasta más rápido, y Ernesto no tiene corticotropina para fabricar más. Su poca reserva se agota: presión baja, vómito y choque. Por eso primero va la hidrocortisona y, días después, la levotiroxina.' },
            {
              v: {
                k: "big",
                h: "Siempre primero",
                t: "Hidrocortisona",
                u: "y después levotiroxina"
              },
              say: "Grábalo como regla de oro. Y como cualquier paciente sin corticotropina, Ernesto necesitará dosis de estrés del esteroide cada vez que se enferme o se opere."
            }
          ]
        },
        {
          ch: "Diabetes insípida",
          sc: [
            { v: { k: 'case', t: 'Día 2 tras la cirugía', p: { name: 'Ernesto', age: 58, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#5BA7E0' },
                text: 'Cirugía transesfenoidal con hidrocortisona de estrés. Al día 2 orina 6 L en 24 h y pide agua fría todo el tiempo. Na 149, Osm urinaria 110.',
                vit: { Na: '149', Orina: '6 L/día', OsmU: '110' } },
              say: 'A Ernesto le dan hidrocortisona de estrés y lo operan por vía transesfenoidal. Al segundo día orina seis litros y pide agua fría todo el tiempo. Su sodio sube a ciento cuarenta y nueve, y la orina sale muy diluida, con ciento diez miliosmoles.' },
            { v: { k: 'mech', t: 'Dónde falla la hormona antidiurética',
                nodes: [{ id: 'hip', l: 'Hipotálamo', ic: 'brain' }, { id: 'adh', l: 'ADH', ic: 'hormone' }, { id: 'v2', l: 'Receptor V2', ic: 'receptor' },
                  { id: 'aqp', l: 'Acuaporina 2', ic: 'kidney' }, { id: 'agua', l: 'Agua a sangre', ic: 'fluid' }],
                links: [['hip', 'adh'], ['adh', 'v2'], ['v2', 'aqp'], ['aqp', 'agua']],
                beats: ['hip', 'adh', 'v2', 'aqp', 'agua'],
                block: [{ at: 'aqp', by: 'Litio o calcio alto', ic: 'pill' }, { at: 'hip>adh', by: 'Cirugía o trauma', ic: 'scalpel' }] },
              say: 'La hormona antidiurética se fabrica en el hipotálamo y baja por el tallo hasta la hipófisis posterior. Cuando la sangre se concentra, la hipófisis la suelta a la circulación. En el túbulo colector del riñón se pega a su receptor, el V dos. Ese receptor coloca canales de agua en la pared del túbulo: las acuaporinas dos. Por esos canales el agua regresa a la sangre y la orina sale concentrada. En la diabetes insípida nefrogénica sí hay hormona, pero el riñón no la oye: la causa clásica es el litio, y también el calcio alto. En la central falta la hormona misma: la cirugía de Ernesto lastimó el tallo y esas neuronas. En las dos sale mucha orina diluida, más de tres litros al día, con sed, y el sodio sube si no puede beber.' },
            { v: { k: 'predict', q: 'DI nefrogénica: le das una tiazida, que es un diurético. ¿Qué pasa con la orina?', opts: ['Orina más', 'Orina menos', 'Orina igual'], a: 1,
                then: { k: 'mech', t: 'Tiazida: un diurético que quita la poliuria',
                  nodes: [{ id: 'tia', l: 'Tiazida', ic: 'pill' }, { id: 'vol', l: 'Pierde sodio', ic: 'na', st: 'down' },
                    { id: 'prox', l: 'Reabsorbe más', ic: 'kidney', st: 'up' }, { id: 'ori', l: 'Menos orina', ic: 'fluid', st: 'ok' }],
                  links: [['tia', 'vol'], ['vol', 'prox'], ['prox', 'ori']],
                  beats: ['tia', 'vol', 'prox', 'ori'] } },
              say: 'Predice. Un paciente con diabetes insípida nefrogénica recibe una tiazida, que es un diurético. ¿Qué pasa con su orina?',
              exp: 'Orina menos: la tiazida, aunque es diurético, reduce la poliuria. Hace perder un poco de sodio y el volumen de sangre baja ligeramente. Con menos volumen, el túbulo proximal reabsorbe más sodio y agua. Llega menos agua al final de la nefrona y la orina disminuye. Si es por litio se agrega amilorida, que le cierra al litio la entrada a la célula.' },
            {
              v: {
                k: "vs",
                a: "DI central",
                b: "DI nefrogénica",
                rows: [
                  [
                    "Deprivación de agua",
                    "No concentra",
                    "No concentra"
                  ],
                  [
                    "Con desmopresina",
                    "Concentra más de la mitad",
                    "No cambia"
                  ],
                  [
                    "Tratamiento",
                    "Desmopresina",
                    "Tiazida y amilorida"
                  ]
                ]
              },
              say: "Para separarlas se usa la prueba de deprivación de agua: en las dos, la orina sigue diluida. Luego das desmopresina, que es hormona antidiurética sintética. Si la concentración de la orina sube más de la mitad, faltaba la hormona: es central, como la de Ernesto, y se trata con desmopresina. Si no cambia, el riñón no la oye: es nefrogénica, y va la tiazida que acabas de ver."
            },
            {
              v: {
                k: "quiz",
                q: "Poliuria con Na de 133 y la orina se concentra al quitarle el agua. ¿Qué es?",
                opts: [
                  "DI de origen central",
                  "DI nefrogénica",
                  "Polidipsia primaria"
                ],
                a: 2
              },
              say: "Pausa. Un paciente orina mucho, su sodio es de ciento treinta y tres, y al quitarle el agua la orina se concentra. ¿Qué tiene?",
              exp: "Polidipsia primaria. El eje funciona: al quitarle el agua la orina se concentra. El sodio normal bajo es la pista de que toma de más."
            }
          ]
        },
        {
          ch: "SIADH e hiponatremia",
          sc: [
            { v: { k: 'case', t: 'Día 8: convulsiona', p: { name: 'Ernesto', age: 58, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#5BA7E0' },
                text: 'Ya en casa, sigue con desmopresina. Náusea, cefalea, confusión y una convulsión en urgencias. Sin edema ni deshidratación. Na 118, Osm urinaria 520, Na urinario 64.',
                vit: { Na: '118', OsmU: '520', NaU: '64' } },
              say: 'Una semana después, todavía con desmopresina, Ernesto llega con náusea, dolor de cabeza y confusión, y en urgencias convulsiona. No tiene edema ni deshidratación. Su sodio es de ciento dieciocho, con orina concentrada y sodio urinario de sesenta y cuatro.' },
            { v: { k: 'mech', t: 'Secreción inapropiada: el agua que no se va',
                nodes: [{ id: 'adh', l: 'ADH de más', ic: 'hormone', st: 'up', at: [0, 0] }, { id: 'agua', l: 'Retiene agua', ic: 'kidney', st: 'up', at: [1, 0] },
                  { id: 'na', l: 'Sodio diluido', ic: 'na', st: 'down', at: [2, 0] }, { id: 'nau', l: 'Tira sodio', ic: 'fluid', st: 'up', at: [1, 1] },
                  { id: 'cer', l: 'Edema cerebral', ic: 'brain', st: 'bad', at: [2, 1] }],
                links: [['adh', 'agua'], ['agua', 'na'], ['agua', 'nau'], ['na', 'cer']],
                beats: ['adh', 'agua', 'na', 'nau', 'cer'] },
              say: 'Hacia el día siete, las neuronas dañadas sueltan de golpe la hormona antidiurética que tenían guardada, y la desmopresina suma más. El riñón retiene agua libre, y la orina sale concentrada, con más de cien miliosmoles, aunque la sangre esté diluida. Esa agua diluye la sangre: el sodio baja de ciento treinta y cinco y la osmolaridad de doscientos setenta y cinco. El agua extra sube un poco el volumen, y el riñón responde tirando sodio: sodio urinario mayor de treinta y nada de edema. Con la sangre diluida, el agua entra a las neuronas y el cerebro se hincha: náusea, confusión y convulsiones.' },
            { v: { k: 'list', t: 'Antes de decir SIADH', items: ['Descarta hipotiroidismo', 'Descarta falta de cortisol', 'Pulmón: células pequeñas, neumonía', 'Cerebro: EVC, meningitis, trauma', 'Fármacos: ISRS, carbamazepina', 'Posoperatorio, como Ernesto'] },
              say: 'Ojo: el hipotiroidismo y la falta de cortisol imitan este cuadro, así que se descartan antes de diagnosticarla. Las causas clásicas son el cáncer de pulmón de células pequeñas, la neumonía, los problemas del cerebro, fármacos como los antidepresivos y la carbamazepina, y el posoperatorio.' },
            {
              v: {
                k: "big",
                h: "Na de 118 con convulsiones",
                t: "Salina al 3 %",
                u: "bolo de 100 a 150 mL"
              },
              say: "Sin síntomas graves bastaría con restringir líquidos a menos de un litro al día. Ernesto convulsiona: no esperas a la restricción. Suspendes la desmopresina y das solución salina al tres por ciento, en bolo de cien a ciento cincuenta mililitros en diez a veinte minutos."
            },
            { v: { k: 'range', t: 'Cuánto subir el sodio en 24 horas', unit: 'mEq/L', min: 0, max: 16,
                bands: [[4, 'Poco aún', 'info'], [8, 'Seguro', 'ok'], [10, 'Tope: 8 a 10', 'warn'], [16, 'Desmielinización', 'bad']],
                stops: [2, 5, 9, 13, 7] },
              say: 'El primer bolo le sube el sodio dos puntos y Ernesto sigue convulsionando: repites el bolo. Con cuatro a seis puntos suelen ceder las convulsiones, y ahí paras la salina hipertónica. De ocho a diez puntos es el tope del día; con alcoholismo, desnutrición, potasio bajo o hígado enfermo, el tope es ocho. Más de diez en un día pone en riesgo de desmielinización osmótica. Ernesto termina el primer día con siete puntos más: una corrección segura.' },
            {
              v: {
                k: "tip",
                kind: "pearl",
                t: "No subas el sodio más de 8 a 10 mEq/L en 24 horas: la corrección rápida causa desmielinización osmótica."
              },
              say: "La perla: si te pasas, el daño no se ve de inmediato. Días después aparece la desmielinización osmótica, con parálisis de brazos y piernas y problemas para hablar y tragar."
            },
            {
              v: {
                k: "mnemo",
                t: "DI = seco · SIADH = empapado",
                d: "En la DI falta ADH: sangre concentrada, Na alto. En el SIADH sobra: sangre diluida, Na bajo."
              },
              say: "Para no confundirlas: diabetes insípida, seco: el paciente orina el agua y sube el sodio. Secreción inapropiada, empapado: retiene agua y baja el sodio. Y Ernesto te enseñó la respuesta trifásica de la cirugía de hipófisis. Diabetes insípida los primeros días, secreción inapropiada hacia el día siete, y a veces diabetes insípida permanente."
            }
          ]
        }
      ],
      sections: [
        { h: 'La hipófisis en 1 minuto', html: `
<ul>
<li><b>Anterior (adenohipófisis)</b>: GH, PRL, ACTH, TSH, LH y FSH. Recibe órdenes del hipotálamo por el sistema porta; la dopamina <b>frena</b> la PRL.</li>
<li><b>Posterior (neurohipófisis)</b>: solo guarda y libera <b>ADH (vasopresina)</b> y oxitocina, fabricadas en los núcleos supraóptico y paraventricular.</li>
<li>La ADH inserta <b>acuaporinas 2</b> en el túbulo colector (receptor V2): reabsorbe agua libre y concentra la orina. Se libera con osmolaridad alta (&gt;285) o hipovolemia importante.</li>
</ul>` },
        { h: 'Adenoma no funcionante e incidentaloma', html: `
<ul>
<li>El <b>macroadenoma más común</b> (casi todos gonadotropos silentes). Se presenta por <b>efecto de masa</b>: cefalea, <b>hemianopsia bitemporal</b>, diplopía (seno cavernoso) e hipopituitarismo.</li>
<li>Puede dar <b>PRL moderadamente alta (&lt;100–150)</b> por compresión del tallo (efecto tallo): no es prolactinoma.</li>
<li>Estudio: <b>RM con gadolinio</b> + perfil hormonal completo (PRL, IGF-1, tamizaje de Cushing, cortisol 8 a. m., T4 libre, LH/FSH con testosterona o estradiol) + <b>campimetría</b> si toca el quiasma.</li>
<li>Tratamiento: <b>cirugía transesfenoidal</b> si hay defecto visual, compresión o crecimiento. El micro asintomático se vigila con RM.</li>
<li>Otros tumores selares: <b>craneofaringioma</b> (niños; quístico y calcificado, remanente de la bolsa de Rathke; puede dar DI desde el inicio, algo raro en el adenoma), meningioma, metástasis, quiste de Rathke.</li>
</ul>` },
        { h: 'Hipopituitarismo', html: `
<ul>
<li>Da síntomas cuando se destruye <b>≥75 %</b> de la glándula. Causa más común: <b>macroadenoma no funcionante</b>; otras: cirugía o radioterapia, <b>Sheehan</b> (hemorragia posparto), apoplejía, trauma craneal, hipofisitis, infiltración, silla turca vacía.</li>
<li>Orden en que se pierden: <b>GH → LH/FSH → TSH → ACTH</b> (la PRL suele subir). Primer síntoma: en niños, talla baja; en adultos, <b>hipogonadismo</b>.</li>
<li>Laboratorio: hormona periférica baja con hormona hipofisaria <b>baja o “normal”</b> (inapropiadamente normal). En el hipotiroidismo central la <b>TSH no sirve</b>: se mide y ajusta la <b>T4 libre</b>.</li>
<li>Déficit de ACTH: fatiga, hipotensión, hiponatremia, hipoglucemia, <b>sin hiperpigmentación ni hiperkalemia</b> (la aldosterona depende de la renina, no de la ACTH).</li>
<li>Reposición: <b>hidrocortisona primero</b>, después levotiroxina (al revés precipitas crisis suprarrenal); luego sexuales y GH. Dosis de estrés del esteroide en enfermedad o cirugía.</li>
<li><b>Apoplejía hipofisaria</b>: cefalea súbita, oftalmoplejía, caída de la visión, hipotensión → <b>hidrocortisona IV ya</b>, RM y neurocirugía si la visión está comprometida.</li>
</ul>` },
        { h: 'Diabetes insípida (deficiencia o resistencia a la AVP)', html: `
<ul>
<li>Desde 2022 se llama <b>deficiencia de arginina vasopresina (AVP-D)</b> a la central y <b>resistencia a la AVP (AVP-R)</b> a la nefrogénica.</li>
<li>Clínica: <b>poliuria hipotónica</b> (&gt;3 L/día o &gt;50 mL/kg; osmolaridad urinaria &lt;300), nicturia, sed, preferencia por agua fría. Si no puede beber: <b>hipernatremia</b>.</li>
<li><b>Central</b>: idiopática/autoinmune, <b>después de cirugía hipofisaria</b>, trauma, craneofaringioma, metástasis, infiltrativas (histiocitosis, sarcoidosis). <b>Nefrogénica</b>: <b>litio</b> (la más común en adultos), hipercalcemia, hipokalemia, ERC, demeclociclina.</li>
<li>Diferencial clave: <b>polidipsia primaria</b> (psiquiátrica): Na normal-bajo y orina diluida porque toma demasiada agua.</li>
</ul>
<div class="tablewrap"><table class="mini">
<tr><th></th><th>Prueba de deprivación de agua</th><th>Después de desmopresina</th></tr>
<tr><td><b>Polidipsia primaria</b></td><td>La orina se concentra (&gt;600–800 mOsm)</td><td>Sin cambio</td></tr>
<tr><td><b>DI central (AVP-D)</b></td><td>No concentra; Na y osmolaridad plasmática suben</td><td><b>Sube &gt;50 %</b></td></tr>
<tr><td><b>DI nefrogénica (AVP-R)</b></td><td>No concentra</td><td>Sin cambio (&lt;10–50 %)</td></tr>
</table></div>
<ul>
<li>Hoy existe la <b>copeptina</b> (estimulada con salina hipertónica o arginina): &gt;4.9 pmol/L tras salina = polidipsia primaria. Basal &gt;21.4 pmol/L sin estimular = nefrogénica.</li>
<li>Tratamiento: central → <b>desmopresina</b> (oral, intranasal o SC; vigila hiponatremia). Nefrogénica → quitar la causa, dieta baja en sal y proteínas, <b>tiazida</b> (+ <b>amilorida</b> si es por litio), AINE.</li>
<li>Hipernatremia: bajar el Na <b>≤10–12 mEq/L en 24 h</b> en la crónica (edema cerebral si va rápido).</li>
</ul>` },
        { h: 'SIADH', html: `
<ul>
<li>ADH alta sin estímulo osmótico ni de volumen → retiene agua → <b>hiponatremia hipotónica euvolémica</b> (sin edema: el riñón tira el sodio sobrante).</li>
<li>Causas: <b>SNC</b> (EVC, hemorragia, meningitis, trauma), <b>pulmón</b> (neumonía, TB), <b>cáncer</b> (carcinoma pulmonar de células pequeñas), <b>fármacos</b> (ISRS, carbamazepina, oxcarbazepina, ciclofosfamida, vincristina, éxtasis), náusea, dolor, <b>posoperatorio</b> (incluida la cirugía transesfenoidal).</li>
<li>Criterios: Na &lt;135, osmolaridad plasmática <b>&lt;275</b>, osmolaridad urinaria <b>&gt;100</b> (inapropiadamente concentrada), <b>Na urinario &gt;30</b>, euvolemia, <b>con TSH y cortisol normales</b> y sin diuréticos. Ácido úrico bajo.</li>
<li>Clínica según el Na y la velocidad: náusea, cefalea, confusión; &lt;120 o caída rápida: convulsiones, coma (edema cerebral).</li>
<li>Tratamiento: grave sintomática (convulsiones, coma) → <b>solución salina al 3 %</b> en bolo de 100–150 mL en 10–20 min, repetir hasta subir 4–6 mEq/L. Leve-moderada: <b>restricción hídrica</b> (&lt;800–1000 mL/día), tabletas de sal o urea oral, tolvaptán (en hospital, máximo 30 días), tratar la causa.</li>
<li>Límite de corrección: <b>≤8–10 mEq/L en 24 h</b> (≤8 si hay alcoholismo, desnutrición, hipokalemia o hepatopatía). Ir más rápido causa <b>desmielinización osmótica</b> (cuadriparesia, disartria, “locked-in”) días después.</li>
</ul>` },
        { h: 'Después de la cirugía transesfenoidal: la respuesta trifásica', html: `
<ol>
<li><b>Días 1–2: DI</b> (se lesionan las neuronas: poliuria con Na que sube) → desmopresina.</li>
<li><b>Días 6–10: SIADH</b> (las neuronas dañadas sueltan la ADH guardada: hiponatremia) → restricción hídrica; suspender la desmopresina.</li>
<li><b>Después: DI permanente</b> si se perdió &gt;80–90 % de las neuronas.</li>
</ol>
<p>Por eso tras la cirugía se vigila el Na y la uresis diario, y se revisa el cortisol.</p>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Macroadenoma con PRL de 60 y hemianopsia bitemporal → <b>no funcionante con efecto tallo</b> → cirugía (no cabergolina).</li>
<li>Puérpera con hemorragia que no lacta y después tiene amenorrea → <b>Sheehan</b>.</li>
<li>Paciente con hipopituitarismo que se descompensa al iniciar levotiroxina → <b>faltó el cortisol</b>.</li>
<li>Poliuria con orina diluida en paciente con litio → <b>DI nefrogénica</b> → no responde a desmopresina → tiazida + amilorida.</li>
<li>Poliuria 1–2 días después de cirugía hipofisaria con Na 150 → <b>DI central</b> → desmopresina.</li>
<li>Fumador con masa pulmonar central, Na 122, euvolémico, orina concentrada y Na urinario alto → <b>SIADH</b> por células pequeñas.</li>
<li>Na 118 con convulsiones → <b>salina al 3 %</b> en bolo; no restricción hídrica.</li>
</ul>` }
      ],
      mnemo: { t: 'DI = Dry (seco) · SIADH = Soaked (empapado)', d: 'En la DI falta ADH: orina mucha y diluida, sangre concentrada (Na alto). En el SIADH sobra ADH: orina poca y concentrada, sangre diluida (Na bajo).' },
      pearl: 'La desmopresina separa la DI: si tras la deprivación la orina sigue diluida y con desmopresina su osmolaridad sube >50 %, el problema era la falta de ADH (central); si no, el riñón no la oye (nefrogénica).',
      trap: 'Hiponatremia euvolémica con orina concentrada no es SIADH hasta descartar hipotiroidismo e insuficiencia suprarrenal (ojo con el hipopituitarismo).',
      guide: [
        'Nombre: AVP-D (central) y AVP-R (nefrogénica) desde 2022; tu examen puede usar “diabetes insípida”.',
        'La copeptina estimulada ha desplazado a la prueba de deprivación de agua donde está disponible; en México sigue siendo más común la deprivación.',
        'Velocidad de corrección del Na: guías europeas 2014 permiten hasta 10 mEq/L/24 h; las de EUA recomiendan ≤8 en pacientes de alto riesgo.'
      ],
      refs: [
        'Fleseriu M, et al. Hormonal replacement in hypopituitarism in adults: Endocrine Society Guideline. J Clin Endocrinol Metab 2016.',
        'Arima H, et al. Changing the name of diabetes insipidus: a position statement of the Working Group for Renaming Diabetes Insipidus. 2022.',
        'Fenske W, et al. A copeptin-based approach in the diagnosis of diabetes insipidus. N Engl J Med 2018.',
        'Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol 2014.',
        'Adrogué HJ, Tucker BM, Madias NE. Diagnosis and management of hyponatremia: a review. JAMA 2022.',
        'Molitch ME. Diagnosis and treatment of pituitary adenomas: a review. JAMA 2017.'
      ]
    }
  },

  guias: {
    hipofnf: { src: ENDO,
      puntos: [
        'Tumores de la hipófisis: el adenoma es el más común; en niños, el <b>craneofaringioma</b> (líquido “negro de motor”, remanente de la bolsa de Rathke). Mejor estudio: <b>RM con gadolinio</b>.',
        'Hipopituitarismo: la causa más común son los <b>macroadenomas no funcionantes</b>; síntomas al dañarse 75–80 %. Secuencia: GH → FSH → LH → TSH → ACTH → PRL. <b>Repón primero cortisol</b>.',
        'La complicación común de la cirugía transesfenoidal es la <b>diabetes insípida</b>; también puede dar SIADH.',
        'DI: sospecha con hipernatremia, osmolaridad plasmática normal o alta y urinaria baja; confirma con <b>deprivación de agua</b> y luego <b>desmopresina</b>. Central → desmopresina; nefrogénica → <b>tiazidas</b>, AINE, amilorida.',
        'SIADH: hiponatremia &lt;135, osmolaridad &lt;280, euvolemia, osmolaridad urinaria &gt;100 y Na urinario &gt;20–30. Tratamiento: restricción de líquidos, vaptanos, demeclociclina, furosemida.'
      ],
      ojo: [
        'Tu guía corta el SIADH en osmolaridad plasmática &lt;280; los criterios actuales usan <b>&lt;275 mOsm/kg</b> y piden descartar hipotiroidismo e insuficiencia suprarrenal.',
        'La demeclociclina y la furosemida casi no se usan hoy: la segunda línea es <b>urea oral</b> o tolvaptán (este último en hospital, máximo 30 días).',
        'Falta en la guía: la <b>salina al 3 %</b> para la hiponatremia grave sintomática y el límite de corrección (≤8–10 mEq/L en 24 h).'
      ],
      cards: [['Craneofaringioma', 'Tumor selar de niños, quístico y calcificado (bolsa de Rathke); da DI y talla baja']] }
  },

  cards: [
    ['Macroadenoma más común', 'No funcionante (gonadotropo silente)'],
    ['Efecto tallo', 'PRL moderada (<100–150) por compresión del tallo: no es prolactinoma'],
    ['Causa más común de hipopituitarismo', 'Macroadenoma no funcionante'],
    ['Orden de pérdida hormonal', 'GH → LH/FSH → TSH → ACTH'],
    ['Hipotiroidismo central: cómo se mide y ajusta', 'Con la T4 libre (la TSH no sirve)'],
    ['Déficit de ACTH vs Addison', 'Sin hiperpigmentación ni hiperkalemia (la aldosterona depende de la renina)'],
    ['Hipopituitarismo: qué se repone primero', 'Hidrocortisona, antes que levotiroxina'],
    ['Síndrome de Sheehan', 'Necrosis hipofisaria por hemorragia posparto: no lacta, amenorrea'],
    ['DI: definición de poliuria', '>3 L/día (o >50 mL/kg) con orina hipotónica (<300 mOsm)'],
    ['DI nefrogénica: causa más común en adultos', 'Litio'],
    ['Deprivación de agua + desmopresina: DI central', 'La orina se concentra >50 % con desmopresina'],
    ['Tratamiento de DI nefrogénica', 'Quitar la causa, dieta baja en sal, tiazida (+ amilorida si es por litio), AINE'],
    ['SIADH: criterios', 'Na <135, Osm <275, Osm urinaria >100, Na urinario >30, euvolemia, TSH y cortisol normales'],
    ['Tumor clásico con SIADH', 'Carcinoma pulmonar de células pequeñas'],
    ['Hiponatremia grave con convulsiones', 'Salina al 3 % en bolo de 100–150 mL; repetir hasta +4–6 mEq/L'],
    ['Límite de corrección de la hiponatremia', '≤8–10 mEq/L en 24 h (riesgo de desmielinización osmótica)'],
    ['Respuesta trifásica tras cirugía hipofisaria', 'DI → SIADH → DI permanente']
  ],

  questions: [
    q({ id: 'hipofnf-01', dif: 2,
      stem: 'Hombre de 58 años con cefalea de meses y choques con el retrovisor de los lados. Campimetría: hemianopsia bitemporal. RM: masa selar de 2.8 cm. PRL 64 ng/mL (normal <15); IGF-1 y cortisol urinario normales. ¿Cuál es el tratamiento?',
      opts: ['Cabergolina y RM de control en 3 meses', 'Resección transesfenoidal del adenoma', 'Octreotida LAR mensual', 'Observación con RM y campimetría anual', 'Radioterapia estereotáctica de entrada'],
      ans: 1,
      exp: 'Macroadenoma no funcionante con compresión del quiasma. La PRL moderada se explica por compresión del tallo (efecto tallo); un macroprolactinoma de ese tamaño daría PRL en cientos o miles. Con defecto visual se opera.',
      why: ['La cabergolina baja la PRL elevada por efecto tallo, pero no reduce un adenoma no funcionante; la visión seguiría en riesgo.', '', 'La octreotida es tratamiento médico de la acromegalia; aquí la IGF-1 es normal y el tumor no secreta GH.', 'Observar solo es válido en adenomas sin compresión; la hemianopsia bitemporal obliga a descomprimir el quiasma.', 'La radioterapia se reserva para tumor residual o recurrente tras la cirugía, no como tratamiento inicial.'],
      ref: 'Molitch, JAMA 2017' }),
    q({ id: 'hipofnf-02', dif: 2,
      stem: 'Mujer de 30 años que tuvo hemorragia obstétrica masiva hace 8 meses. No pudo amamantar y no ha vuelto a menstruar. Fatiga e intolerancia al frío. Na 131. ¿Qué es lo primero que debes reponer?',
      opts: ['Levotiroxina oral', 'Estrógenos con progestágeno', 'Hidrocortisona oral', 'Somatropina (GH) SC', 'Desmopresina intranasal'],
      ans: 2,
      exp: 'Síndrome de Sheehan con panhipopituitarismo. El déficit de ACTH es el que mata y la levotiroxina acelera el metabolismo del cortisol: se repone primero el glucocorticoide (hidrocortisona 15–20 mg/día en dosis divididas) y después la tiroides.',
      why: ['Si se inicia antes que el glucocorticoide, acelera la depuración del cortisol y puede precipitar una crisis suprarrenal.', 'El reemplazo de estrógenos es necesario por el hipogonadismo, pero no es urgente ni previene una crisis suprarrenal.', '', 'La GH se repone al final y de forma opcional; su déficit no pone en riesgo la vida a corto plazo.', 'No hay poliuria que sugiera diabetes insípida; la neurohipófisis suele respetarse en el síndrome de Sheehan.'],
      ref: 'Endocrine Society 2016' }),
    q({ id: 'hipofnf-03', dif: 2,
      stem: 'Paciente con hipotiroidismo central en tratamiento con levotiroxina. ¿Con qué estudio ajustas la dosis?',
      opts: ['TSH sérica', 'T4 libre sérica', 'T3 total sérica', 'Anticuerpos anti-TPO', 'Gammagrama tiroideo con Tc-99m'],
      ans: 1,
      exp: 'En el hipotiroidismo central la TSH es baja o “normal” y no refleja la dosis. Se ajusta para dejar la T4 libre en la mitad superior del rango normal.',
      why: ['En el hipotiroidismo central la TSH es baja o normal por el defecto hipofisario y no refleja la dosis de levotiroxina.', '', 'La T3 total varía con las proteínas transportadoras y la conversión periférica; no es la guía para ajustar la dosis.', 'Los anti-TPO sirven para diagnosticar tiroiditis de Hashimoto, no para ajustar la dosis de levotiroxina.', 'El gammagrama evalúa nódulos o hipertiroidismo; no mide si el reemplazo con levotiroxina es suficiente.'],
      ref: 'Endocrine Society 2016' }),
    q({ id: 'hipofnf-04', dif: 2,
      stem: 'Paciente con hipopituitarismo por macroadenoma. ¿Qué hallazgo esperas que NO tenga, a diferencia de la enfermedad de Addison?',
      opts: ['Fatiga', 'Hiponatremia', 'Hiperkalemia', 'Hipoglucemia en ayuno', 'Hipotensión ortostática'],
      ans: 2,
      exp: 'En la insuficiencia suprarrenal secundaria falta la ACTH, pero la aldosterona depende del sistema renina-angiotensina: no hay hiperkalemia ni hiperpigmentación (esta se debe a la ACTH alta del Addison).',
      why: ['La fatiga aparece en ambas porque las dos cursan con déficit de cortisol.', 'La hiponatremia ocurre en ambas: la falta de cortisol aumenta la ADH aun sin déficit de aldosterona.', '', 'La hipoglucemia en ayuno se debe a la falta de cortisol, que existe en la insuficiencia primaria y en la secundaria.', 'La hipotensión ortostática puede verse en ambas por el déficit de cortisol, aunque es más marcada en Addison.'],
      ref: 'Endocrine Society 2016' }),
    q({ id: 'hipofnf-05', dif: 1,
      stem: 'Hombre de 45 años con trastorno bipolar en tratamiento con litio por 10 años. Orina 6 L al día y tiene mucha sed. Na 146, osmolaridad urinaria 150. Tras deprivación de agua y desmopresina la osmolaridad urinaria no cambia. ¿Diagnóstico?',
      opts: ['Polidipsia primaria', 'Diabetes insípida central', 'Diabetes insípida nefrogénica', 'Síndrome de secreción inadecuada de ADH', 'Diabetes mellitus descompensada'],
      ans: 2,
      exp: 'El litio daña la respuesta del túbulo colector a la ADH: resistencia a la AVP. No concentra con deprivación ni con desmopresina.',
      why: ['En la polidipsia primaria la orina se concentra con la deprivación de agua y el sodio suele ser normal-bajo.', 'La diabetes insípida central responde a la desmopresina con aumento claro de la osmolaridad urinaria; aquí no cambió.', '', 'El SIADH produce hiponatremia con orina concentrada, lo contrario de este paciente con Na 146 y orina diluida.', 'La diabetes mellitus descompensada da diuresis osmótica con glucosuria y orina de osmolaridad alta, no de 150.'],
      ref: 'Fenske, NEJM 2018' }),
    q({ id: 'hipofnf-06', dif: 2,
      stem: 'El paciente anterior debe seguir con litio por indicación de psiquiatría. ¿Qué agregas para reducir la poliuria?',
      opts: ['Desmopresina a dosis altas', 'Amilorida oral', 'Furosemida oral', 'Restricción hídrica estricta', 'Tolvaptán oral'],
      ans: 1,
      exp: 'La amilorida bloquea el canal ENaC por donde el litio entra a la célula del colector: reduce el daño y la poliuria. Se combina con tiazida y dieta baja en sal.',
      why: ['La desmopresina no corrige la diabetes insípida nefrogénica porque el defecto está en la respuesta renal a la ADH.', '', 'La furosemida, diurético de asa, aumenta la pérdida de agua libre y no reduce la poliuria nefrogénica.', 'Restringir agua en un paciente que no puede concentrar la orina provoca hipernatremia grave.', 'El tolvaptán antagoniza el receptor V2 de la ADH y empeoraría la poliuria; se usa en el SIADH.'],
      ref: 'Fenske, NEJM 2018' }),
    q({ id: 'hipofnf-07', dif: 2,
      stem: 'Mujer de 52 años, 36 horas después de resección transesfenoidal de un adenoma. Orina 350 mL/h, Na pasó de 140 a 151, osmolaridad urinaria 110. ¿Qué haces?',
      opts: ['Restricción hídrica', 'Desmopresina', 'Salina al 3 %', 'Tolvaptán', 'Hidroclorotiazida'],
      ans: 1,
      exp: 'Diabetes insípida central posoperatoria (primera fase de la respuesta trifásica): se da desmopresina y se vigila el Na, porque días después puede venir una fase de SIADH.',
      why: ['Restringir agua en una diabetes insípida central empeoraría la hipernatremia, porque la pérdida urinaria continúa.', '', 'La salina hipertónica es para la hiponatremia grave; aquí el sodio está alto y la agravaría.', 'El tolvaptán bloquea el receptor V2 y aumenta la pérdida de agua libre: está contraindicado en hipernatremia.', 'La hidroclorotiazida se usa en la diabetes insípida nefrogénica; la central se trata con desmopresina.'],
      ref: 'Molitch, JAMA 2017' }),
    q({ id: 'hipofnf-08', dif: 1,
      stem: 'Hombre de 66 años, fumador, con masa hiliar derecha. Na 122, euvolémico, osmolaridad plasmática 255, osmolaridad urinaria 480, Na urinario 60. TSH y cortisol normales. ¿Diagnóstico más probable?',
      opts: ['Polidipsia primaria', 'SIADH paraneoplásico', 'Insuficiencia suprarrenal', 'Hiponatremia hipovolémica', 'Seudohiponatremia'],
      ans: 1,
      exp: 'Hiponatremia hipotónica euvolémica con orina inapropiadamente concentrada y Na urinario alto, con tiroides y suprarrenal normales: SIADH. El tumor clásico es el de células pequeñas.',
      why: ['En la polidipsia primaria la orina está máximamente diluida (menos de 100 mOsm/kg); aquí es de 480.', '', 'El cortisol normal descarta la insuficiencia suprarrenal, que se debe excluir antes de diagnosticar SIADH.', 'En la hipovolemia el Na urinario es menor de 30 mEq/L y hay deshidratación; aquí está euvolémico con Na urinario de 60.', 'La seudohiponatremia tiene osmolaridad plasmática normal; aquí es de 255, una hiponatremia hipotónica verdadera.'],
      ref: 'Spasovski, Eur J Endocrinol 2014' }),
    q({ id: 'hipofnf-09', dif: 2,
      stem: 'Mujer de 40 años con Na 116 que convulsiona en urgencias. ¿Cuál es el tratamiento inmediato?',
      opts: ['Restricción hídrica a 800 mL/día', 'Salina al 3 % en bolo de 150 mL', 'Salina al 0.9 % a 200 mL/h', 'Tolvaptán 15 mg vía oral', 'Furosemida 40 mg IV más salina al 0.9 %'],
      ans: 1,
      exp: 'Hiponatremia grave sintomática (convulsión): salina al 3 % en bolo de 100–150 mL en 10–20 min, repetible, hasta subir 4–6 mEq/L y que ceda la convulsión, sin pasar de 8–10 mEq/L en 24 h.',
      why: ['La restricción hídrica tarda días en subir el sodio; sirve en el SIADH crónico, no ante una convulsión.', '', 'La salina isotónica sube poco el sodio y en el SIADH puede incluso bajarlo; no es para la urgencia.', 'El tolvaptán es oral, de efecto lento y poco predecible; no se usa en la hiponatremia grave sintomática.', 'La furosemida no sube el sodio con rapidez; en el SIADH crónico se combina con sal, no en la urgencia.'],
      ref: 'Spasovski, Eur J Endocrinol 2014' }),
    q({ id: 'hipofnf-10', dif: 2,
      stem: 'Paciente alcohólico con Na 112 corregido a 130 en 24 horas. Al tercer día presenta disartria, disfagia y cuadriparesia. ¿Qué ocurrió?',
      opts: ['Edema cerebral por hiponatremia aguda', 'Síndrome de desmielinización osmótica', 'Encefalopatía de Wernicke por déficit de tiamina', 'EVC de tallo por crisis hipertensiva', 'Hipoglucemia por desnutrición alcohólica'],
      ans: 1,
      exp: 'Corrección demasiado rápida (18 mEq/L en 24 h) en un paciente de alto riesgo. El límite es ≤8 mEq/L en 24 h cuando hay alcoholismo, desnutrición o hipokalemia.',
      why: ['El edema cerebral es el riesgo de no corregir una hiponatremia aguda; aquí el problema fue corregir demasiado rápido.', '', 'Wernicke da confusión, ataxia y oftalmoplejía, sin relación con la velocidad de corrección del sodio.', 'No hay crisis hipertensiva descrita, y el cuadro aparece días después de una corrección excesiva del sodio.', 'La hipoglucemia da síntomas que ceden con glucosa, no cuadriparesia días después de corregir rápido el sodio.'],
      ref: 'Adrogué, JAMA 2022' }),
    q({ id: 'hipofnf-11', dif: 2,
      stem: 'Paciente con poliuria e hiponatremia leve (Na 133). Osmolaridad urinaria 80. En la prueba de deprivación la orina se concentra a 750 mOsm. ¿Diagnóstico?',
      opts: ['Diabetes insípida central', 'Diabetes insípida nefrogénica', 'Polidipsia primaria', 'Secreción inadecuada de ADH', 'Diuresis osmótica'],
      ans: 2,
      exp: 'Si se le quita el agua, el eje ADH-riñón funciona y la orina se concentra: el problema era el exceso de ingesta. El Na normal-bajo es la pista.',
      why: ['En la diabetes insípida central la orina no se concentra con la deprivación; solo responde a la desmopresina.', 'En la diabetes insípida nefrogénica la orina sigue diluida con la deprivación y con la desmopresina.', '', 'El SIADH no da poliuria: la orina está concentrada desde el inicio, no de 80 mOsm/kg.', 'La diuresis osmótica produce orina con osmolaridad de 300 o más, no de 80 mOsm/kg.'],
      ref: 'Fenske, NEJM 2018' }),
    q({ id: 'hipofnf-12', dif: 3,
      stem: 'Paciente con macroadenoma que llega con cefalea súbita intensa, ptosis derecha, visión borrosa y PA 82/50. ¿Qué das primero?',
      opts: ['Cabergolina 0.5 mg dos veces por semana', 'Hidrocortisona 100 mg IV', 'Manitol 1 g/kg IV', 'Levotiroxina 200 µg IV en bolo', 'Desmopresina 1 µg IV'],
      ans: 1,
      exp: 'Apoplejía hipofisaria: hemorragia o infarto del adenoma con insuficiencia suprarrenal aguda. Hidrocortisona IV de inmediato; luego RM y descompresión si hay deterioro visual.',
      why: ['La cabergolina trata prolactinomas; en la apoplejía no corrige la insuficiencia suprarrenal que causa el choque.', '', 'El manitol baja la presión intracraneal, pero el choque aquí se debe a la falta aguda de cortisol.', 'La levotiroxina antes del cortisol acelera su metabolismo y puede agravar la crisis suprarrenal.', 'No hay poliuria ni hipernatremia que indiquen diabetes insípida; la prioridad es reponer el cortisol.'],
      ref: 'Molitch, JAMA 2017' }),
    q({
      id: "hipofnf-13",
      dif: 1,
      stem: "¿Cuál es la causa más común de hipopituitarismo en el adulto?",
      opts: ['Síndrome de Sheehan', 'Adenoma hipofisario', 'Craneofaringioma', 'Hipofisitis linfocítica', 'Trauma craneoencefálico'],
      ans: 1,
      exp: 'Los adenomas hipofisarios, sobre todo los macroadenomas no funcionantes, son la causa más común de hipopituitarismo en el adulto por compresión del tejido hipofisario sano.',
      why: ['El Sheehan es una causa clásica por necrosis hipofisaria posparto, pero hoy es mucho menos frecuente que los adenomas.', '', 'El craneofaringioma causa hipopituitarismo sobre todo en niños y adolescentes; no es lo más común en adultos.', 'La hipofisitis linfocítica es rara y aparece sobre todo al final del embarazo o en el posparto.', 'El trauma craneoencefálico es una causa reconocida de hipopituitarismo, pero menos común que los adenomas.'],
      ref: "Endocrine Society 2016"
    }),
    q({
      id: "hipofnf-14",
      dif: 2,
      stem: "Niño de 9 años con talla baja, cefalea, poliuria y hemianopsia bitemporal. La TC muestra una masa supraselar quística con calcificaciones. ¿Diagnóstico?",
      opts: ['Prolactinoma', 'Craneofaringioma', 'Adenoma no funcionante', 'Germinoma', 'Quiste de la bolsa de Rathke'],
      ans: 1,
      exp: "Masa supraselar quística y calcificada en un niño, con talla baja (déficit de GH) y diabetes insípida: craneofaringioma, remanente de la bolsa de Rathke.",
      why: ['Los prolactinomas son raros en niños prepúberes, no son quísticos ni calcificados y casi nunca dan diabetes insípida.', '', 'Los adenomas no funcionantes son raros en niños y rara vez calcifican o producen diabetes insípida.', 'El germinoma también da diabetes insípida en niños, pero suele ser sólido y no forma la masa quística calcificada típica.', 'El quiste de la bolsa de Rathke suele ser intraselar, rara vez calcifica y casi nunca da diabetes insípida.'],
      ref: "Molitch, JAMA 2017"
    }),
    q({
      id: "hipofnf-15",
      dif: 2,
      stem: "Paciente con hiponatremia euvolémica y orina concentrada. Antes de diagnosticar SIADH, ¿qué debes descartar?",
      opts: ['Diabetes mellitus e hiperlipidemia', 'Hipotiroidismo e insuficiencia suprarrenal', 'Insuficiencia cardiaca y cirrosis hepática', 'Hipercalcemia e hipokalemia', 'Hiperaldosteronismo e hipertiroidismo'],
      ans: 1,
      exp: "Ambos causan hiponatremia euvolémica con ADH alta y se confunden con SIADH. Pide TSH y cortisol.",
      why: ['La hiperglucemia da hiponatremia hipertónica y la hiperlipidemia seudohiponatremia; ninguna es euvolémica con ADH alta.', '', 'La insuficiencia cardiaca y la cirrosis dan hiponatremia hipervolémica con edema, no euvolémica.', 'La hipercalcemia y la hipokalemia causan diabetes insípida nefrogénica, es decir, poliuria, no un cuadro parecido al SIADH.', 'El hiperaldosteronismo y el hipertiroidismo no causan hiponatremia euvolémica; el primero suele dar Na normal-alto.'],
      ref: "Spasovski, Eur J Endocrinol 2014"
    }),
    q({
      id: "hipofnf-16",
      dif: 2,
      stem: "Mujer de 70 años con depresión que inició sertralina hace 3 semanas. Na 126, euvolémica, sin síntomas graves. Osmolaridad urinaria 420, Na urinario 50. ¿Manejo inicial?",
      opts: ['Salina al 3 % en bolo de 150 mL', 'Suspender sertralina y restricción hídrica', 'Salina al 0.9 % a 150 mL/h y medir Na cada 6 h', 'Continuar la sertralina y agregar tolvaptán', 'Furosemida IV con salina al 3 %'],
      ans: 1,
      exp: "SIADH por ISRS, moderado y sin síntomas graves: suspender el fármaco y restringir líquidos. La salina al 3 % se reserva para síntomas graves.",
      why: ['La salina hipertónica en bolo se reserva para hiponatremia con síntomas graves; esta paciente está asintomática.', '', 'En el SIADH con orina de 420 mOsm/kg la salina isotónica no sube el Na y puede bajarlo más.', 'Primero se retira la causa; mantener el ISRS perpetúa el SIADH y el tolvaptán es una opción de segunda línea.', 'La furosemida con salina al 3 % no está indicada en una hiponatremia moderada y asintomática.'],
      ref: "Adrogué, JAMA 2022"
    }),
    q({
      id: "hipofnf-17",
      dif: 2,
      stem: "Ocho días después de una cirugía transesfenoidal, un paciente que recibía desmopresina por diabetes insípida presenta Na de 127. ¿Qué explica el cambio?",
      opts: ['Insuficiencia suprarrenal aguda posoperatoria', 'Fase de SIADH de la respuesta trifásica', 'Diabetes insípida nefrogénica adquirida', 'Polidipsia primaria psicógena', 'Hiponatremia hipertónica por hiperglucemia'],
      ans: 1,
      exp: "Las neuronas dañadas liberan la ADH almacenada entre los días 6 y 10: SIADH transitorio. Se suspende la desmopresina y se restringen líquidos; luego puede quedar DI permanente.",
      why: ['La insuficiencia suprarrenal debe descartarse, pero el inicio entre los días 6 y 10 tras la cirugía es típico de la segunda fase.', '', 'La diabetes insípida nefrogénica causa poliuria e hipernatremia, no hiponatremia, y no se explica por la cirugía hipofisaria.', 'Nada sugiere ingesta excesiva de agua; el patrón temporal tras la cirugía apunta a liberación de ADH almacenada.', 'No se reporta hiperglucemia; la hiponatremia aparece en el día 8, el momento típico de la fase de SIADH.'],
      ref: "Molitch, JAMA 2017"
    }),
    q({
      id: "hipofnf-18",
      dif: 1,
      stem: "¿Qué tumor se asocia de forma clásica con SIADH?",
      opts: ['Adenocarcinoma pulmonar periférico', 'Carcinoma de células pequeñas', 'Carcinoma epidermoide de pulmón', 'Carcinoma de células renales', 'Feocromocitoma suprarrenal'],
      ans: 1,
      exp: "El carcinoma de células pequeñas produce ADH ectópica. El escamoso se asocia a hipercalcemia (PTHrP).",
      why: ['El adenocarcinoma pulmonar rara vez produce ADH ectópica; se asocia más a osteoartropatía hipertrófica y trombosis.', '', 'El carcinoma epidermoide de pulmón se asocia de forma clásica a hipercalcemia por PTHrP, no a SIADH.', 'El carcinoma renal se asocia a eritrocitosis por eritropoyetina y a hipercalcemia, no a SIADH.', 'El feocromocitoma produce catecolaminas y causa hipertensión paroxística, no secreción ectópica de ADH.'],
      ref: "Spasovski, Eur J Endocrinol 2014"
    }),
    q({
      id: "hipofnf-19",
      dif: 3,
      stem: "Paciente con DI central tratada con desmopresina que ahora refiere cefalea y náusea. Na 126. ¿Qué pasó?",
      opts: ['Progresión de la diabetes insípida', 'Sobredosis relativa de desmopresina', 'Resistencia adquirida a la desmopresina', 'Lesión renal aguda por deshidratación', 'Hiponatremia hipertónica por hiperglucemia'],
      ans: 1,
      exp: 'Intoxicación hídrica: la desmopresina impide eliminar agua y, si el paciente sigue bebiendo mucho, aparece hiponatremia. Se ajusta la dosis y se permite un periodo de “escape” acuarético.',
      why: ['La progresión de la diabetes insípida daría poliuria e hipernatremia, no un sodio de 126 mEq/L.', '', 'La resistencia a la desmopresina daría poliuria y sodio alto, no hiponatremia con cefalea y náusea.', 'Nada sugiere deshidratación ni lesión renal; la hiponatremia se explica por el antidiurético que recibe.', 'No se reporta glucosa alta; la hiponatremia por hiperglucemia es hipertónica y no se relaciona con la desmopresina.'],
      ref: "Fenske, NEJM 2018"
    }),
    q({
      id: "hipofnf-20",
      dif: 2,
      stem: "Paciente con microadenoma no funcionante de 6 mm hallado de manera incidental, sin síntomas y con perfil hormonal normal. ¿Conducta?",
      opts: ['Cirugía transesfenoidal electiva', 'Cabergolina 0.5 mg por semana', 'Seguimiento con RM al año', 'Radioterapia estereotáctica', 'Octreotida LAR mensual'],
      ans: 2,
      exp: "El microincidentaloma no funcionante asintomático se vigila con RM (a 1 año y luego espaciado). Se opera si crece, comprime o da síntomas.",
      why: ['La cirugía se indica si el adenoma crece, comprime el quiasma o da síntomas; este es asintomático y de 6 mm.', 'La cabergolina trata prolactinomas; con perfil hormonal normal no hay hiperprolactinemia que tratar.', '', 'La radioterapia se reserva para tumores residuales o recurrentes, no para un microincidentaloma asintomático.', 'La octreotida trata la acromegalia; aquí el perfil hormonal es normal y no hay exceso de GH.'],
      ref: "Freda, Endocrine Society 2011"
    }),
    { topic: 'hipofnf', subj: 'endo', id: 'hipofnf-21', dif: 3, stem: 'Hombre de 61 años con macroadenoma hipofisario de 3.1 cm en espera de cirugía. Hace 6 días su médico le inició levotiroxina 100 µg/día por T4 libre de 0.5 ng/dL (normal 0.8–1.8) con TSH de 1.1 mU/L. Llega con vómito, dolor abdominal y debilidad intensa, sin cefalea nueva ni cambios visuales. PA 78/46 mmHg, FC 118 lpm. Na 127 mEq/L, K 4.3 mEq/L, glucosa 58 mg/dL. ¿Cuál es la causa más probable de su descompensación?', opts: ['Apoplejía hipofisaria por hemorragia dentro del macroadenoma', 'Tirotoxicosis por dosis excesiva de levotiroxina', 'Crisis suprarrenal secundaria por déficit de ACTH no tratado', 'Insuficiencia suprarrenal primaria autoinmune (Addison)', 'SIADH por compresión del tallo hipofisario'], ans: 2,
      exp: 'El macroadenoma ya le causó hipotiroidismo central (T4 libre baja con TSH normal) y casi seguro déficit de ACTH. La levotiroxina acelera el metabolismo y el aclaramiento del cortisol, y sin ACTH no puede fabricar más: choque, hipoglucemia e hiponatremia con K normal. Regla: en el hipopituitarismo va primero la hidrocortisona y días después la levotiroxina; hoy, hidrocortisona IV.', why: ['La apoplejía da cefalea súbita intensa, oftalmoplejía o caída de la visión; él no tiene cefalea nueva ni cambios visuales.', 'Seis días de 100 µg no bastan para una tirotoxicosis, que daría temblor e hipertensión sistólica, no choque con hipoglucemia e hiponatremia.', '', 'En Addison falta la aldosterona y sube el potasio, y la ACTH alta pigmenta; aquí el K es normal y hay un macroadenoma.', 'El SIADH explica la hiponatremia con PA normal y euvolemia, pero no explica el choque, la hipoglucemia ni el vómito de este paciente.'], ref: 'Fleseriu, Endocrine Society 2016' },
    { topic: 'hipofnf', subj: 'endo', id: 'hipofnf-22', dif: 3, stem: 'Mujer de 49 años con cefalea de un año y pérdida de la visión lateral. RM: macroadenoma selar de 2.6 cm que comprime el quiasma. PRL 88 ng/mL (normal <25); IGF-1 y cortisol libre urinario normales. Otro médico le inició cabergolina. A los 3 meses la PRL es de 6 ng/mL, pero la RM muestra el mismo tamaño y la campimetría persiste con hemianopsia bitemporal. ¿Qué mecanismo explica esta respuesta?', opts: ['Prolactinoma con resistencia primaria a la cabergolina por pocos receptores D2', 'Efecto gancho del inmunoensayo que subestimó la prolactina', 'Macroprolactinemia, que eleva la prolactina sin actividad biológica', 'Adenoma somatotropo cosecretor de prolactina y GH', 'Compresión del tallo: la dopamina no llega a los lactotropos sanos'], ans: 4,
      exp: 'Es un adenoma no funcionante con efecto tallo: la masa aplasta el tallo, la dopamina hipotalámica no llega y los lactotropos sanos liberan PRL, casi siempre por debajo de 100–150 ng/mL. La cabergolina devuelve el freno y normaliza la PRL, pero el adenoma no es lactotropo y no se encoge. Con defecto visual, el tratamiento es la cirugía transesfenoidal.', why: ['Un prolactinoma resistente no normalizaría la PRL; aquí bajó a 6 ng/mL, y un macroprolactinoma de 2.6 cm daría cifras de cientos.', 'El efecto gancho ocurre en prolactinomas gigantes, que sí se encogen con cabergolina; aquí la PRL se normalizó y el tumor no cambió.', 'La macroprolactinemia es un hallazgo de laboratorio sin síntomas; no explica un macroadenoma que comprime el quiasma.', 'Un adenoma cosecretor daría IGF-1 alta y datos de acromegalia; aquí la IGF-1 es normal.', ''], ref: 'Molitch, JAMA 2017' },
    { topic: 'hipofnf', subj: 'endo', id: 'hipofnf-23', dif: 2, stem: 'Hombre de 27 años que hace 4 semanas sufrió un traumatismo craneoencefálico en motocicleta. Desde entonces orina 7 L al día, se levanta 4 veces a orinar y prefiere el agua fría. No toma fármacos. Glucosa 96 mg/dL, Ca 9.2 mg/dL, K 4.1 mEq/L. Prueba de deprivación de agua: a las 8 horas la osmolaridad urinaria es de 140 mOsm/kg, el Na de 149 mEq/L y la osmolaridad plasmática de 304 mOsm/kg. Tras desmopresina, la osmolaridad urinaria sube a 430 mOsm/kg. ¿Cuál es el diagnóstico?', opts: ['Polidipsia primaria por sed de origen psicógeno', 'Diabetes insípida central (deficiencia de AVP)', 'Diabetes insípida nefrogénica (resistencia a la AVP)', 'Diuresis osmótica por glucosuria', 'Síndrome de secreción inapropiada de ADH'], ans: 1,
      exp: 'Poliuria hipotónica tras un traumatismo craneal: al quitar el agua la orina no se concentra y la sangre sí (Na 149, osmolaridad 304), así que la ADH falta o no actúa. La desmopresina subió la osmolaridad urinaria de 140 a 430 (más del 50 %): faltaba la hormona. Es central (AVP-D) y se trata con desmopresina, vigilando la hiponatremia.', why: ['En la polidipsia primaria la orina se concentra al quitar el agua y el Na queda normal-bajo; aquí no concentró y el Na subió.', '', 'En la nefrogénica la orina casi no cambia con desmopresina; aquí subió de 140 a 430 mOsm/kg, más del 50 %.', 'La diuresis osmótica requiere glucosuria u otro soluto en exceso; su glucosa es de 96 mg/dL y la orina es hipotónica.', 'El SIADH da hiponatremia con orina concentrada y escasa, lo contrario de este paciente con Na de 149 mEq/L.'], ref: 'Arima, renombre de la DI 2022' },
    { topic: 'hipofnf', subj: 'endo', id: 'hipofnf-24', dif: 3, stem: 'Hombre de 59 años con alcoholismo y desnutrición, con 4 días de náusea y confusión leve, sin convulsiones. PA 122/78 mmHg, sin edema ni datos de deshidratación. Na 112 mEq/L, K 2.8 mEq/L, osmolaridad plasmática 238 mOsm/kg, osmolaridad urinaria 420 mOsm/kg, Na urinario 52 mEq/L; TSH y cortisol normales. Se inicia el tratamiento. ¿Cuál es el sodio sérico máximo que aceptas a las 24 horas?', opts: ['118 mEq/L', '122 mEq/L', '124 mEq/L', '120 mEq/L', '130 mEq/L'], ans: 3,
      exp: 'Es una hiponatremia crónica grave con tres factores de riesgo de desmielinización osmótica: alcoholismo, desnutrición e hipokalemia. En ellos el sodio no debe subir más de 8 mEq/L en 24 horas (112 → 120). Ojo: reponer el potasio también sube el sodio, así que esa corrección cuenta; mide el Na cada 2–4 horas.', why: ['Subir 6 mEq/L es una meta prudente, pero no es el tope; en alto riesgo el límite máximo es de 8 mEq/L en 24 horas.', 'Subir 10 mEq/L es el tope en pacientes sin factores de riesgo; con alcoholismo, desnutrición e hipokalemia el tope baja a 8.', 'Subir 12 mEq/L en 24 horas rebasa con mucho el tope de 8 que exige un paciente de alto riesgo de desmielinización osmótica.', '', 'Normalizar el sodio en un día (+18 mEq/L) es la causa clásica de desmielinización osmótica; la meta no es normalizarlo.'], ref: 'Adrogué, JAMA 2022' }
  ]
};
