// Tema 37 · Hipotiroidismo (Endocrinología, semana 8)
const T = { topic: 'hipotiroidismo', subj: 'endo' };
const q = (o) => ({ ...T, ...o });
const ENDO = { short: 'De tu Guía Endocrino', vs: 'tu guía', name: 'Guía Endocrino · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1ng1BpGOd1JywQaChMt0YWLQIRemXzi5hyUV_XVmYpsM/edit' };

export default {
  lessons: {
    hipotiroidismo: {
      hook: 'La TSH es el mejor tamizaje: alta con T4 libre baja es hipotiroidismo primario (casi siempre Hashimoto). Se trata con levotiroxina, y el coma mixedematoso es la urgencia: hidrocortisona antes que la hormona.',
      nn: [], yt: 'hypothyroidism Hashimoto myxedema coma levothyroxine',
      video: [
        { ch: 'La tiroides que se apaga', sc: [
          { v: { k: 'title', t: 'Hipotiroidismo', s: 'Semana 8 · Endocrinología' },
            say: 'Semana ocho de Endocrinología: el hipotiroidismo, de lo más común en la consulta, sobre todo en mujeres. Vas a ver por qué sube la TSH, por qué todo se vuelve lento, cómo actúa la levotiroxina y por qué en el coma la hidrocortisona va primero.' },
          { v: { k: 'case', t: 'Cansada y con frío', p: { name: 'Rosa', age: 46, sex: 'M', skin: '#E2B08A', hair: '#3A2A1E', gown: '#B48CFF' }, text: 'Seis meses con fatiga, frío, estreñimiento, subió 5 kg, piel seca y menstruaciones abundantes. Reflejos con relajación lenta.', vit: { FC: '56', TSH: '28', 'T4L': '0.5', LDL: '172' } },
            say: 'Rosa tiene cuarenta y seis años y seis meses con cansancio, frío, estreñimiento, cinco kilos de más, piel seca y menstruaciones abundantes. Su frecuencia cardiaca es de cincuenta y seis y los reflejos tardan en relajarse. Su TSH es de veintiocho y la T cuatro libre está baja.' },
          { v: { k: 'mech', t: 'Hashimoto: por qué sube la TSH',
              nodes: [{ id: 'anti', ic: 'antibody', l: 'Anti-TPO', st: 'up', at: [0, 0] }, { id: 'tir', ic: 'thyroid', l: 'Tiroides', st: 'bad', at: [1, 0] }, { id: 't4', ic: 'hormone', l: 'T4 libre', st: 'down', at: [2, 0] },
                { id: 'hip', ic: 'pituitary', l: 'Hipófisis', at: [2, 1] }, { id: 'tsh', ic: 'hormone', l: 'TSH alta', st: 'up', at: [1, 1] }],
              links: [['anti', 'tir'], ['tir', 't4'], ['t4', 'hip', 'brake'], ['hip', 'tsh'], ['tsh', 'tir']],
              beats: ['anti', 'tir', 't4', 'hip', 'tsh'] },
            say: 'En Rosa, sus defensas fabrican anticuerpos contra la peroxidasa, la enzima que arma la hormona tiroidea. Los linfocitos invaden la tiroides y la destruyen poco a poco: es la tiroiditis de Hashimoto. Con menos glándula, baja la T cuatro libre, la hormona que circula. La T cuatro normalmente frena a la hipófisis, como un termostato que apaga el calentador. Sin ese freno, la hipófisis suelta cada vez más TSH, la hormona estimulante de la tiroides. Por eso la TSH es la primera en moverse y la mejor prueba de tamizaje: la de Rosa está en veintiocho.' },
          { v: { k: 'organ', t: 'El cuello de Rosa', scale: 0, ids: ['thyroid-gland', 'recurrent-laryngeal-nerves'], ls: [null, 'Laríngeos: sanos'], at: [0, 1, 3] },
            say: 'Ahora mira dónde está el daño: la tiroides abraza a la tráquea en la base del cuello. La glándula es la causa: inflamada, se siente firme y a veces crece como bocio. Con los años, el Hashimoto también aumenta el riesgo de linfoma tiroideo. Detrás pasan los nervios laríngeos recurrentes, que siguen sanos: la voz ronca del hipotiroidismo viene del edema de las cuerdas vocales.' },
          { v: { k: 'list', t: 'Causas', items: ['Hashimoto: la #1 con yodo suficiente', 'Deficiencia de yodo: la #1 en el mundo', 'Tras tiroidectomía o yodo radiactivo', 'Amiodarona, litio, inmunoterapia', 'Central: tumor hipofisario, Sheehan'] },
            say: 'Hashimoto es la causa número uno donde hay suficiente yodo; en el mundo, la deficiencia de yodo. También aparece después de una tiroidectomía o de yodo radiactivo, y por fármacos como amiodarona, litio e inmunoterapia. El central, por tumores hipofisarios o síndrome de Sheehan, es raro.' },
          { v: { k: 'mech', t: 'Todo va lento: de la T3 a los síntomas',
              nodes: [{ id: 't3', ic: 'hormone', l: 'T3 en células', st: 'down', at: [1, 0] }, { id: 'met', ic: 'cell', l: 'Metabolismo', st: 'down', at: [1, 1] }, { id: 'cal', ic: 'fat', l: 'Frío y peso', at: [0, 1] },
                { id: 'cor', ic: 'heart', l: 'Bradicardia', st: 'down', at: [0, 2] }, { id: 'int', ic: 'gut', l: 'Estreñimiento', at: [1, 2] }, { id: 'ref', ic: 'muscle', l: 'Reflejo lento', at: [2, 2] },
                { id: 'mix', ic: 'fluid', l: 'Mixedema', st: 'bad', at: [2, 1] }],
              links: [['t3', 'met'], ['met', 'cal'], ['met', 'cor'], ['met', 'int'], ['met', 'ref'], ['t3', 'mix']],
              beats: ['t3', 'met', 'cal', 'cor', 'int', 'ref', 'mix'] },
            say: 'Dentro de cada célula, la T cuatro se convierte en T tres, el acelerador del metabolismo. Sin acelerador, cada célula gasta menos energía y todo el cuerpo va en cámara lenta. Se produce menos calor y se queman menos calorías: frío y unos kilos de más. El corazón late despacio: bradicardia, como los cincuenta y seis latidos de Rosa. El intestino se mueve lento, y aparece el estreñimiento. El músculo tarda en relajarse: el reflejo aquíleo regresa lento, el signo clásico. Y en la piel se acumulan glucosaminoglucanos, unas moléculas que atrapan agua: un edema duro sin fóvea, el mixedema.' },
          { v: { k: 'mech', t: 'Laboratorio: cada hallazgo tiene su causa',
              nodes: [{ id: 'hub', ic: 'thyroid', l: 'Falta hormona', st: 'down', at: [1, 1] }, { id: 'ldl', ic: 'liver', l: 'LDL alto', st: 'up', at: [0, 1] }, { id: 'na', ic: 'na', l: 'Sodio bajo', st: 'down', at: [2, 1] },
                { id: 'ck', ic: 'muscle', l: 'CK alta', st: 'up', at: [1, 2] }, { id: 'anem', ic: 'rbc', l: 'Anemia', st: 'down', at: [0, 2] }, { id: 'trh', ic: 'brain', l: 'TRH alta', st: 'up', at: [1, 0] },
                { id: 'prl', ic: 'pituitary', l: 'Prolactina', st: 'up', at: [2, 0] }],
              links: [['hub', 'ldl'], ['hub', 'na'], ['hub', 'ck'], ['hub', 'anem'], ['hub', 'trh'], ['trh', 'prl']],
              beats: ['hub', 'ldl', 'na', 'ck', 'anem', 'trh', 'prl'] },
            say: 'La falta de hormona también se nota en el laboratorio de Rosa. El hígado tiene menos receptores para el colesterol LDL y no lo limpia: Rosa tiene ciento setenta y dos. El riñón elimina peor el agua libre, y el sodio se diluye: hiponatremia. El músculo se lastima un poco y sube su enzima, la CK. La médula ósea trabaja más lento y aparece anemia. Arriba, el hipotálamo sube la TRH para intentar despertar a la tiroides. Pero la TRH también estimula las células de la prolactina, y la prolactina sube. Por eso, ante un colesterol alto o un sodio bajo sin causa clara, pide una TSH.' }
        ] },
        { ch: 'Diagnóstico', sc: [
          { v: { k: 'range', t: 'TSH: cuándo se trata', unit: 'mUI/L', min: 0, max: 40,
              bands: [[0.4, 'Baja', 'info'], [4.5, 'Normal', 'ok'], [10, 'Subclínico leve', 'warn', 1], [40, '10 o más: tratar', 'bad']],
              stops: [1.8, 7.2, 14, 28] },
            say: 'En números, la TSH entre cero punto cuatro y cuatro punto cinco es normal. De cuatro punto cinco a nueve punto nueve, con la T cuatro libre normal, es un subclínico leve: se confirma y se vigila. Con diez o más se trata, aunque la T cuatro libre todavía salga normal. Rosa tiene veintiocho y la T cuatro libre baja: es un hipotiroidismo franco y se trata.' },
          { v: { k: 'predict', q: 'T4 libre baja con TSH normal. ¿Dónde está la falla?', opts: ['En la tiroides', 'En la hipófisis', 'En el laboratorio'], a: 1,
              then: { k: 'organ', t: 'Hipotiroidismo central', scale: 1, stage: 1, ids: ['pituitary-gland', 'optic-chiasm'], at: [0, 1, 3] } },
            say: 'Predice. Otra paciente tiene la T cuatro libre baja, pero la TSH normal. ¿Dónde está la falla?',
            exp: 'En la hipófisis: es un hipotiroidismo central, y aquí una TSH normal no es normal. Si la tiroides fallara, la hipófisis subiría la TSH; si no la sube, es porque está dañada. Las causas: un tumor, el síndrome de Sheehan tras un parto con mucho sangrado, la cirugía o la radiación. Un macroadenoma además aprieta el quiasma óptico desde abajo y se pierden los campos visuales de los lados.' },
          { v: { k: 'vs', a: 'TSH', b: 'T4 libre', rows: [['Primario', 'TSH alta', 'T4L baja'], ['Subclínico', 'TSH alta', 'T4L normal'], ['Central', 'TSH baja o normal', 'T4L baja'], ['Eutiroideo enfermo', 'Normal o baja', 'T3 baja, rT3 alta']] },
            say: 'Junta la TSH con la T cuatro libre. Primario: TSH alta y T cuatro baja. Subclínico: TSH alta y T cuatro normal. Central: T cuatro baja con TSH baja o inapropiadamente normal. Y en terapia intensiva, la T tres baja con T tres reversa alta es el síndrome del eutiroideo enfermo: no se trata.' },
          { v: { k: 'tip', kind: 'trap', t: 'Central: la TSH no sirve para ajustar. Ajusta con la T4 libre y revisa el cortisol antes.' },
            say: 'Trampa: en el central la TSH no sirve para ajustar la dosis, porque la hipófisis no responde. Se ajusta con la T cuatro libre, y antes de la levotiroxina se revisa el cortisol: esa hipófisis puede fallar en todos sus ejes.' },
          { v: { k: 'quiz', q: 'TSH 7.2, T4 libre normal, sin síntomas, no busca embarazo. ¿Qué haces?', opts: ['Levotiroxina a dosis plena', 'Repetir TSH y pedir anti-TPO', 'Yodo oral y revalorar'], a: 1 },
            say: 'Pausa. TSH de siete punto dos con T cuatro libre normal, sin síntomas y sin deseo de embarazo. ¿Qué haces?',
            exp: 'Repetir la TSH en seis a doce semanas y pedir anticuerpos antiperoxidasa. Es subclínico. Se trata si la TSH llega a diez o más, en el embarazo o si busca embarazo, y se considera con síntomas o anticuerpos positivos.' }
        ] },
        { ch: 'Tratamiento', sc: [
          { v: { k: 'mech', t: 'Levotiroxina: repone la T4 y apaga la TSH',
              nodes: [{ id: 'lt4', ic: 'pill', l: 'Levotiroxina', at: [0, 0] }, { id: 't4', ic: 'hormone', l: 'T4 libre', st: 'up', at: [1, 0] }, { id: 'cel', ic: 'cell', l: 'T3 en células', st: 'ok', at: [2, 0] },
                { id: 'hip', ic: 'pituitary', l: 'Hipófisis', st: 'down', at: [1, 1] }, { id: 'tsh', ic: 'gauge', l: 'TSH normal', st: 'ok', at: [2, 1] }],
              links: [['lt4', 't4'], ['t4', 'cel'], ['t4', 'hip', 'brake'], ['hip', 'tsh']],
              beats: ['lt4', 't4', 'cel', 'hip', 'tsh'],
              block: { at: 'lt4>t4', by: 'Calcio, hierro, IBP', ic: 'pill' } },
            say: 'La levotiroxina es T cuatro sintética, idéntica a la que Rosa ya no fabrica. Se absorbe en el intestino y repone la T cuatro libre. Cada célula la convierte en T tres, y se quitan el frío y el cansancio. La T cuatro vuelve a frenar a la hipófisis. La TSH baja despacio, porque la T cuatro dura una semana en la sangre: por eso se mide a las seis a ocho semanas. El calcio, el hierro y los inhibidores de bomba estorban su absorción en el intestino. Por eso se toma en ayunas, y el calcio y el hierro van unas cuatro horas después.' },
          { v: { k: 'big', h: 'Levotiroxina', t: '1.6 µg/kg/día', s: 'En ayunas, separada de calcio, hierro e IBP. Ancianos o cardiopatía isquémica: 25 a 50 µg y subir lento.' },
            say: 'La dosis completa es de uno punto seis microgramos por kilo al día. En ancianos o con cardiopatía isquémica se empieza con veinticinco a cincuenta microgramos y se sube despacio, para no provocar angina.' },
          { v: { k: 'predict', q: 'Si Rosa se embarazara con su dosis ya ajustada, ¿qué pasaría con lo que necesita?', opts: ['Necesita más', 'Necesita menos', 'Necesita lo mismo'], a: 0,
              then: { k: 'mech', t: 'Embarazo: por qué se sube la dosis',
                nodes: [{ id: 'est', ic: 'hormone', l: 'Estrógenos', st: 'up', at: [0, 0] }, { id: 'tbg', ic: 'receptor', l: 'TBG atrapa T4', st: 'up', at: [1, 0] }, { id: 't4', ic: 'hormone', l: 'T4 libre', st: 'down', at: [2, 0] },
                  { id: 'feto', ic: 'brain', l: 'Daño al feto', st: 'bad', at: [2, 1] }],
                links: [['est', 'tbg'], ['tbg', 't4'], ['t4', 'feto']],
                beats: [['est', 'tbg'], 't4', 'feto'],
                block: { at: 't4>feto', by: 'Dosis +25 a 30%', ic: 'pill' },
                at: [0, 2, 3, 4] } },
            say: 'Predice. Si Rosa se embarazara con su dosis ya ajustada, ¿qué pasaría con la levotiroxina que necesita?',
            exp: 'Necesitaría más, entre veinticinco y treinta por ciento. Los estrógenos del embarazo elevan la proteína que transporta la hormona, y esa proteína atrapa más T cuatro. Queda menos T cuatro libre, y su tiroides dañada no puede compensar. En la primera mitad del embarazo, el cerebro del bebé depende de la T cuatro de la madre. Por eso la dosis se sube al confirmar el embarazo, con TSH cada cuatro semanas y meta menor de dos punto cinco.' },
          { v: { k: 'list', t: 'Seguimiento', items: ['TSH a las 6 a 8 semanas tras cada ajuste', 'Estable: TSH cada año', 'De más: FA y osteoporosis', 'Central: con la T4 libre'] },
            say: 'Después de cada ajuste se mide la TSH a las seis a ocho semanas, y cuando está estable, una vez al año. Cuidado con pasarse: el exceso de hormona irrita la aurícula y da fibrilación auricular, y saca calcio del hueso y da osteoporosis, sobre todo en ancianas. En el central se sigue con la T cuatro libre.' },
          { v: { k: 'quiz', q: 'Hombre de 74 años con angina estable y TSH de 40. ¿Cómo inicias?', opts: ['Dosis plena desde hoy', 'Dosis baja y subir lento', 'Sin tratamiento por ahora'], a: 1 },
            say: 'Pausa. Hombre de setenta y cuatro años con angina estable y TSH de cuarenta. ¿Cómo inicias la levotiroxina?',
            exp: 'Veinticinco microgramos y subir lento cada cuatro a seis semanas. Una dosis plena aumenta de golpe el consumo de oxígeno del miocardio y puede precipitar un infarto.' }
        ] },
        { ch: 'Tiroiditis y coma mixedematoso', sc: [
          { v: { k: 'vs', tab: 1, t: 'Las tiroiditis y su rasgo', rows: [['De Quervain (subaguda)', 'Dolorosa, tras virus', 'VSG alta, captación baja'], ['Posparto o silente', 'Indolora', 'Anti-TPO'], ['Hashimoto', 'Bocio, crónica', 'Riesgo de linfoma tiroideo'], ['Riedel', 'Dura como piedra', 'IgG4']] },
            say: 'Las tiroiditis: De Quervain es dolorosa, sigue a una infección viral y tiene sedimentación alta. La posparto y la silente son indoloras. Las tres pasan de tirotoxicosis a hipotiroidismo. Hashimoto es crónica, con bocio y riesgo de linfoma. Y Riedel es fibrosa, dura como piedra.' },
          { v: { k: 'mech', t: 'Coma mixedematoso: el cuerpo se apaga',
              nodes: [{ id: 'trig', ic: 'bacteria', l: 'Infección/frío', at: [0, 0] }, { id: 'met', ic: 'cell', l: 'Metabolismo', st: 'down', at: [1, 0] }, { id: 'temp', ic: 'gauge', l: 'Hipotermia', st: 'bad', at: [2, 0] },
                { id: 'vent', ic: 'lung', l: 'Respira poco', st: 'down', at: [0, 1] }, { id: 'co2', ic: 'co2', l: 'CO2: coma', st: 'bad', at: [0, 2] },
                { id: 'cor', ic: 'heart', l: 'FC y TA bajas', st: 'down', at: [1, 1] }, { id: 'na', ic: 'na', l: 'Na y glucosa', st: 'down', at: [2, 1] }],
              links: [['trig', 'met'], ['met', 'temp'], ['met', 'vent'], ['vent', 'co2'], ['met', 'cor'], ['met', 'na']],
              beats: ['trig', 'met', 'temp', 'vent', 'co2', 'cor', 'na'] },
            say: 'El coma mixedematoso aparece cuando a un hipotiroidismo grave sin tratar le cae un golpe: una infección, el frío del invierno o un sedante. Sin hormona para responder, el metabolismo cae al mínimo. No se produce calor, y la temperatura cae: hipotermia. El centro respiratorio casi no responde, y el paciente respira lento y superficial: hipoventilación. Se acumula el dióxido de carbono, que adormece al cerebro: confusión, estupor y coma. El corazón late lento y con poca fuerza: bradicardia e hipotensión. Y el riñón retiene agua mientras falta glucosa: hiponatremia e hipoglucemia, que también apagan al cerebro.' },
          { v: { k: 'predict', q: 'Coma mixedematoso. ¿Qué fármaco va primero?', opts: ['Levotiroxina IV', 'Hidrocortisona IV', 'Furosemida IV'], a: 1,
              then: { k: 'mech', t: 'Por qué el cortisol va primero',
                nodes: [{ id: 'lt4', ic: 'pill', l: 'Levotiroxina', at: [0, 0] }, { id: 'met', ic: 'cell', l: 'Metabolismo', st: 'up', at: [1, 0] }, { id: 'cort', ic: 'adrenal', l: 'Cortisol', st: 'down', at: [2, 0] },
                  { id: 'cris', ic: 'heart', l: 'Crisis adrenal', st: 'bad', at: [2, 1] }],
                links: [['lt4', 'met'], ['met', 'cort'], ['cort', 'cris']],
                beats: ['lt4', 'met', 'cort', 'cris'],
                block: { at: 'cort>cris', by: 'Hidrocortisona IV', ic: 'syringe' } } },
            say: 'Predice. Llega una anciana en coma mixedematoso. ¿Qué fármaco va primero?',
            exp: 'La hidrocortisona intravenosa va primero, antes que la levotiroxina. Si das la levotiroxina sola, el metabolismo se acelera de golpe. Ese metabolismo gasta el cortisol más rápido, y a veces la suprarrenal también falla, sobre todo si la causa es hipofisaria. Sin cortisol aparece una crisis suprarrenal: un choque que no responde a líquidos. La hidrocortisona cubre ese hueco, y entonces ya puedes dar la levotiroxina intravenosa.' },
          { v: { k: 'flow', t: 'Tratamiento en UCI', steps: ['Vía aérea y ventilación', 'Hidrocortisona IV PRIMERO', 'Luego levotiroxina IV', 'Calentamiento pasivo', 'Glucosa y tratar el desencadenante'] },
            say: 'El orden en terapia intensiva: vía aérea y ventilación, hidrocortisona y luego levotiroxina intravenosas. Calentamiento pasivo, porque el activo abre los vasos de la piel y tira la presión. Glucosa, y tratar el desencadenante.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Rosa: final del caso', items: ['Anti-TPO positivos: Hashimoto', 'Levotiroxina 100 µg en ayunas', 'TSH a las 6 semanas: 3.1', 'El LDL bajó a 128', 'TSH anual'] },
            say: 'Los anticuerpos antiperoxidasa de Rosa salen positivos: Hashimoto. Inicia levotiroxina cien microgramos en ayunas. A las seis semanas su TSH es de tres punto uno, ya no tiene frío y su LDL bajó a ciento veintiocho sin estatina.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Hipotiroidismo + posible falla suprarrenal (coma, hipopituitarismo): hidrocortisona ANTES de la levotiroxina.' },
            say: 'Perla: siempre que haya hipotiroidismo y la posibilidad de una suprarrenal que falla, como en el coma mixedematoso o en el hipopituitarismo, la hidrocortisona va antes que la levotiroxina.' },
          { v: { k: 'mnemo', t: 'TSH alta = primario · T4 baja con TSH normal = central', d: 'Levotiroxina 1.6 µg/kg; ancianos 25 µg. TSH a las 6–8 semanas. Embarazo: +25–30%. Coma: hidrocortisona primero.' },
            say: 'Llévate esto: TSH alta, primario; T cuatro baja con TSH normal, central. Levotiroxina uno punto seis por kilo, empezando bajo en ancianos, y en el coma, hidrocortisona primero.' }
        ] }
      ],
      sections: [
        { h: 'Causas', html: `
<ul>
<li><b>Primario</b> (95 %): <b>tiroiditis de Hashimoto</b> (la #1 donde hay suficiente yodo; anti-TPO y anti-tiroglobulina; riesgo de linfoma tiroideo), deficiencia de yodo (la #1 en el mundo), post-tiroidectomía o post-yodo radiactivo, fármacos (<b>amiodarona, litio</b>, inhibidores de puntos de control), tiroiditis subaguda o posparto en su fase hipotiroidea.</li>
<li><b>Central</b> (secundario/terciario): tumores hipofisarios, Sheehan, cirugía o radioterapia.</li>
<li>Tiroiditis: <b>De Quervain</b> (subaguda granulomatosa, viral, <b>dolorosa</b>, VSG alta, captación baja), <b>posparto</b> (indolora, anti-TPO), <b>Riedel</b> (fibrosa, “dura como piedra”, IgG4).</li>
</ul>` },
        { h: 'Clínica', html: `
<ul>
<li>Fatiga, intolerancia al frío, aumento de peso, estreñimiento, piel seca, caída de cabello, voz ronca, <b>menorragia</b>, depresión, bradicardia, <b>relajación lenta de los reflejos</b>, edema sin fóvea (mixedema), derrame pericárdico.</li>
<li>Laboratorio acompañante: <b>hiponatremia</b>, <b>hipercolesterolemia</b> (LDL alto), CK elevada, anemia (normocítica o macrocítica), hiperprolactinemia.</li>
</ul>` },
        { h: 'Diagnóstico', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Patrón</th><th>TSH</th><th>T4 libre</th></tr>
<tr><td>Primario</td><td>Alta</td><td>Baja</td></tr>
<tr><td>Subclínico</td><td>Alta</td><td>Normal</td></tr>
<tr><td>Central</td><td>Baja o normal</td><td>Baja</td></tr>
<tr><td>Síndrome del eutiroideo enfermo</td><td>Normal o baja</td><td>Normal o baja (T3 baja, rT3 alta)</td></tr>
</table></div>
<ul>
<li><b>TSH</b> es el mejor tamizaje; confirma con T4 libre. Anti-TPO para Hashimoto. No pidas perfil tiroideo en el paciente crítico salvo sospecha fuerte (eutiroideo enfermo).</li>
<li>USG solo si hay nódulo palpable; nódulo sospechoso (hipoecoico, más alto que ancho, microcalcificaciones, bordes irregulares) → BAAF.</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li><b>Levotiroxina</b> 1.6 µg/kg/día, en ayunas, separada de calcio, hierro e IBP. Ancianos o cardiopatía isquémica: <b>25–50 µg</b> y subir lento.</li>
<li>Control con <b>TSH a las 6–8 semanas</b> tras cada ajuste; luego anual. En hipotiroidismo central se ajusta con la <b>T4 libre</b>.</li>
<li><b>Subclínico</b>: tratar si TSH ≥10, embarazo o búsqueda de embarazo; considerar con síntomas, anti-TPO+ o dislipidemia.</li>
<li><b>Embarazo</b>: aumentar la dosis ~25–30 % en cuanto se confirma; meta TSH &lt;2.5 en el 1er trimestre.</li>
<li>Sobretratamiento: FA y osteoporosis (sobre todo en ancianas).</li>
</ul>` },
        { h: 'Coma mixedematoso', html: `
<ul>
<li>Hipotiroidismo grave descompensado por infección, frío, cirugía, sedantes: <b>alteración mental, hipotermia</b>, bradicardia, hipotensión, <b>hipoventilación</b> (hipercapnia), <b>hiponatremia</b>, <b>hipoglucemia</b>.</li>
<li>Tratamiento en UCI: vía aérea/ventilación, <b>hidrocortisona IV primero</b> (posible insuficiencia suprarrenal coexistente), luego <b>levotiroxina IV</b> (± liotironina), calentamiento pasivo, glucosa, tratar el desencadenante.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Mujer con fatiga, frío, estreñimiento y TSH alta → Hashimoto → <b>levotiroxina</b>.</li>
<li>Anciano con angina e hipotiroidismo → levotiroxina a <b>dosis baja</b>.</li>
<li>Embarazada con hipotiroidismo → <b>sube la dosis</b>.</li>
<li>Paciente en UCI con T3 baja y TSH normal → eutiroideo enfermo, no tratar.</li>
<li>Coma con hipotermia e hiponatremia → <b>hidrocortisona y levotiroxina IV</b>.</li>
<li>Tiroides dolorosa con fiebre tras infección viral → De Quervain → AINE (y BB en la fase tirotóxica).</li>
</ul>` }
      ],
      mnemo: { t: 'Hashimoto: anti-TPO · De Quervain: duele · Riedel: piedra', d: 'Las tres tiroiditis que más se preguntan: la autoinmune (anti-TPO), la dolorosa viral con VSG alta y la fibrosa dura como piedra.' },
      pearl: 'Si hay hipotiroidismo y posible insuficiencia suprarrenal (coma, hipopituitarismo), da hidrocortisona antes que levotiroxina.',
      trap: 'En el hipotiroidismo central la TSH sale normal o baja: si ajustas la levotiroxina con la TSH, lo dejarás hipotiroideo. Ajusta con la T4 libre.',
      guide: [
        'ATA 2014 y ETA: subclínico se trata con TSH ≥10; entre 4.5 y 10 se individualiza (síntomas, anti-TPO, embarazo, edad).',
        'Tu guía indica tratar con TSH ≥7 y anti-TPO; la mayoría de las guías solo lo considera.'
      ],
      refs: [
        'Jonklaas J, et al. Guidelines for the treatment of hypothyroidism (ATA). Thyroid 2014.',
        'Chaker L, et al. Hypothyroidism. Lancet 2017.',
        'Alexander EK, et al. 2017 ATA Guidelines for thyroid disease during pregnancy and the postpartum. Thyroid 2017.',
        'Wiersinga WM, et al. Myxedema coma. Endotext 2018.'
      ]
    }
  },

  guias: {
    hipotiroidismo: { src: ENDO,
      puntos: [
        'Hashimoto: la #1 en países desarrollados; puede iniciar con hiper y luego hipo; anti-TPO y anti-tiroglobulina.',
        'Tiroiditis posparto (hiper → hipo → recuperación), De Quervain (viral, dolorosa, VSG/PCR altas), Riedel (dura como piedra).',
        'Clínica temprana: fatiga, frío, peso, estreñimiento, menorragia, reflejos lentos, hiperlipidemia; tardía: ronquera, mixedema, bradicardia, hiperprolactinemia.',
        'Levotiroxina; reevaluar a las 6 semanas; menos dosis en ancianos y cardiopatía, más en embarazo.',
        'Coma: vía aérea, líquidos, <b>hidrocortisona primero</b>, luego levotiroxina (y liotironina) IV. El perfil tiroideo no es confiable en el paciente crítico.'
      ],
      ojo: ['Tu guía trata el subclínico con TSH ≥7 + anti-TPO; la ATA solo lo trata de rutina con <b>TSH ≥10</b> o embarazo.'],
      cards: [['Perfil tiroideo en paciente crítico', 'No confiable: eutiroideo enfermo (T3 baja, rT3 alta)']] }
  },

  cards: [
    ['Mejor tamizaje de función tiroidea', 'TSH'],
    ['Hipotiroidismo primario', 'TSH alta + T4 libre baja'],
    ['Causa #1 de hipotiroidismo (con yodo suficiente)', 'Tiroiditis de Hashimoto'],
    ['Anticuerpo de Hashimoto', 'Anti-TPO (y anti-tiroglobulina)'],
    ['Riesgo tumoral de Hashimoto', 'Linfoma tiroideo'],
    ['Tiroiditis dolorosa con VSG alta', 'De Quervain (subaguda, viral)'],
    ['Tiroiditis dura como piedra', 'Riedel (fibrosa, IgG4)'],
    ['Fármacos que causan hipotiroidismo', 'Amiodarona, litio, inhibidores de puntos de control'],
    ['Dosis de levotiroxina', '1.6 µg/kg/día; 25–50 µg en ancianos o cardiópatas'],
    ['Cuándo revisar TSH tras ajuste', '6–8 semanas'],
    ['Subclínico: cuándo tratar', 'TSH ≥10, embarazo o búsqueda de embarazo'],
    ['Hipotiroidismo y embarazo', 'Aumentar la dosis ~25–30 %'],
    ['Coma mixedematoso: primer fármaco', 'Hidrocortisona IV, luego levotiroxina IV'],
    ['Labs acompañantes del hipotiroidismo', 'Hiponatremia, LDL alto, CK alta, anemia']
  ],

  questions: [
    q({ id: 'hipotiroidismo-01', dif: 1, stem: 'Mujer de 45 años con fatiga, intolerancia al frío, estreñimiento y aumento de peso. TSH 24 mUI/L, T4 libre baja. ¿Causa más probable?', opts: ['Enfermedad de Graves', 'Tiroiditis de Hashimoto', 'Macroadenoma hipofisario no funcional', 'Deficiencia de yodo', 'Tiroiditis de Riedel'], ans: 1,
      exp: 'Hipotiroidismo primario; en regiones con yodo suficiente la causa más común es Hashimoto (anti-TPO).', why: ['Graves causa hipertiroidismo con TSH suprimida; aquí la TSH está alta y la T4 libre baja.', '', 'Un macroadenoma daría hipotiroidismo central con TSH baja o normal, no TSH de 24 mUI/L.', 'Es la primera causa a nivel mundial, pero no en regiones con sal yodada como México.', 'La tiroiditis de Riedel es rarísima y se presenta como bocio pétreo que comprime estructuras del cuello.'], ref: 'ATA 2014' }),
    q({ id: 'hipotiroidismo-02', dif: 1, stem: '¿Cuál es el mejor estudio de tamizaje de la función tiroidea?', opts: ['T3 total sérica', 'TSH sérica', 'T4 libre sérica', 'Anti-TPO', 'Tiroglobulina sérica'], ans: 1,
      exp: 'La TSH es el estudio más sensible para detectar disfunción tiroidea primaria: cambia antes que la T4 libre por la relación logarítmica entre ambas.', why: ['La T3 se altera tarde en el hipotiroidismo y baja en cualquier enfermedad grave; no sirve de tamizaje.', '', 'La T4 libre se pide para confirmar o si se sospecha causa central, pero es menos sensible que la TSH.', 'Los anti-TPO indican autoinmunidad tiroidea (Hashimoto), no si la función de la glándula está alterada.', 'La tiroglobulina es marcador de seguimiento del cáncer diferenciado de tiroides, no de la función tiroidea.'], ref: 'ATA 2014' }),
    q({ id: 'hipotiroidismo-03', dif: 2, stem: 'Hombre de 78 años con cardiopatía isquémica e hipotiroidismo nuevo. ¿Cómo inicias levotiroxina?', opts: ['1.6 µg/kg/día desde el inicio', '25 µg/día y subir lentamente', 'Liotironina 5 µg c/8 h', '100 µg/día y ajustar en 6 semanas', 'Carga de 300 µg y luego 100 µg/día'], ans: 1,
      exp: 'En ancianos y cardiópatas la dosis plena puede precipitar angina o arritmias: se inicia bajo y se titula cada 6–8 semanas.', why: ['La dosis plena de 1.6 µg/kg/día es para jóvenes sanos; en cardiópatas puede precipitar angina o arritmias.', '', 'La liotironina tiene efecto rápido con picos que aumentan el riesgo de isquemia; no es el tratamiento de inicio.', 'Una dosis de 100 µg/día es casi plena para él; en ancianos con cardiopatía se empieza con 12.5 a 25 µg.', 'La dosis de carga se usa por vía IV en el coma mixedematoso; aquí aumentaría el consumo miocárdico de oxígeno.'], ref: 'ATA 2014' }),
    q({ id: 'hipotiroidismo-04', dif: 2, stem: 'Mujer con hipotiroidismo bien controlado con levotiroxina que se embaraza. ¿Qué haces?', opts: ['Suspenderla hasta el 2º trimestre por teratogenicidad', 'Subir la dosis 25–30 % y medir TSH cada 4 semanas', 'Mantener la dosis y medir TSH cada trimestre', 'Bajar la dosis 25 % para evitar tirotoxicosis fetal', 'Cambiar a liotironina y medir T3 cada mes'], ans: 1,
      exp: 'El embarazo aumenta los requerimientos de levotiroxina 25–30 % desde que se confirma; se mide TSH cada 4 semanas en la primera mitad. El hipotiroidismo materno afecta el neurodesarrollo fetal.', why: ['La levotiroxina no es teratógena y el hipotiroidismo materno daña el neurodesarrollo fetal; no debe suspenderse.', '', 'Los requerimientos aumentan desde el primer trimestre; con la misma dosis quedaría hipotiroidea.', 'La levotiroxina no causa tirotoxicosis fetal; en el embarazo el requerimiento sube, no baja.', 'El cerebro fetal depende de la T4 materna que convierte localmente; la liotironina no la aporta.'], ref: 'ATA 2017 embarazo' }),
    q({ id: 'hipotiroidismo-05', dif: 2, stem: 'Mujer de 40 años asintomática con TSH 6.2 y T4 libre normal, anti-TPO negativos, no busca embarazo. ¿Conducta?', opts: ['Iniciar levotiroxina 1.6 µg/kg/día', 'Repetir TSH en 6–12 semanas y vigilar', 'Pedir gammagrama tiroideo con captación', 'Solicitar ultrasonido tiroideo de rutina', 'Dar de alta sin seguimiento adicional'], ans: 1,
      exp: 'Hipotiroidismo subclínico leve (TSH <10) asintomático: confirmar y vigilar; se trata si TSH ≥10, embarazo o búsqueda de embarazo; se considera con síntomas o anti-TPO+.', why: ['Con TSH menor de 10, sin síntomas, con anti-TPO negativos y sin deseo de embarazo, no está indicado tratar.', '', 'El gammagrama no se usa para estudiar hipotiroidismo; se reserva para tirotoxicosis o nódulos.', 'El ultrasonido no cambia la conducta en el hipotiroidismo subclínico sin bocio ni nódulo palpable.', 'Una TSH alta aislada debe confirmarse y vigilarse, porque puede progresar a hipotiroidismo franco.'], ref: 'ATA 2014' }),
    q({ id: 'hipotiroidismo-06', dif: 3, stem: 'Mujer de 70 años traída en invierno con estupor, T 33 °C, FC 44, Na 122, glucosa 58, pCO₂ 60. Antecedente de hipotiroidismo sin tratamiento. ¿Qué das primero?', opts: ['Levotiroxina oral y calentamiento con mantas térmicas', 'Hidrocortisona IV y luego levotiroxina IV', 'Salina al 3 % y luego levotiroxina oral', 'Calentamiento activo rápido y luego liotironina', 'Propranolol IV y luego metimazol oral'], ans: 1,
      exp: 'Coma mixedematoso: soporte ventilatorio, hidrocortisona IV (por posible insuficiencia suprarrenal) y levotiroxina IV; glucosa y calentamiento pasivo.', why: ['En el coma mixedematoso la absorción intestinal es errática: la levotiroxina va IV y el calentamiento es pasivo.', '', 'Lo decisivo es reponer hormona tiroidea IV con esteroide; la levotiroxina oral se absorbe mal en este estado.', 'El calentamiento activo rápido causa vasodilatación y colapso circulatorio; se prefiere el calentamiento pasivo.', 'Es el manejo de la tormenta tiroidea; aquí hay hipotiroidismo grave con hipotermia y bradicardia.'], ref: 'Endotext 2018' }),
    q({ id: 'hipotiroidismo-07', dif: 2, stem: 'Mujer de 32 años con dolor en la cara anterior del cuello, fiebre y palpitaciones tras una faringitis. Tiroides dolorosa, VSG 85, TSH baja, captación de yodo baja. ¿Diagnóstico y tratamiento?', opts: ['Enfermedad de Graves; metimazol y propranolol', 'Tiroiditis de De Quervain; AINE y betabloqueador', 'Tiroiditis de Hashimoto; levotiroxina', 'Tiroiditis supurativa aguda; antibiótico IV y drenaje', 'Tiroiditis silente; propranolol'], ans: 1,
      exp: 'Tiroiditis subaguda granulomatosa: dolorosa, VSG alta, tirotoxicosis con captación baja (liberación de hormona preformada). AINE (esteroide si es grave) y BB; puede pasar a hipotiroidismo transitorio.', why: ['En Graves la captación de yodo está alta, la tiroides no duele y la VSG no se eleva así.', '', 'Hashimoto causa hipotiroidismo con tiroides indolora; no explica dolor, fiebre ni tirotoxicosis.', 'La supurativa suele cursar con función tiroidea normal, fiebre alta y absceso fluctuante; tirotoxicosis con captación baja orienta a De Quervain.', 'La tiroiditis silente comparte la captación baja y se trata con betabloqueador, pero es indolora y cursa con VSG normal.'], ref: 'Chaker, Lancet 2017' }),
    q({ id: 'hipotiroidismo-08', dif: 2, stem: 'Paciente con hipotiroidismo central (por cirugía hipofisaria) en tratamiento con levotiroxina. TSH 0.1, T4 libre en el tercio inferior. ¿Qué haces?', opts: ['Bajar la dosis porque la TSH está suprimida', 'Subir la dosis guiándose por la T4 libre', 'Mantener la dosis porque la T4 libre es normal', 'Ajustar la dosis según la T3 total', 'Agregar liotironina para normalizar la TSH'], ans: 1,
      exp: 'En el hipotiroidismo central la TSH no refleja la dosis; se ajusta para llevar la T4 libre a la mitad superior del rango.', why: ['En el hipotiroidismo central la TSH baja es parte de la enfermedad y no indica exceso de levotiroxina.', '', 'La meta es la T4 libre en la mitad superior del rango; en el tercio inferior está subtratado.', 'La T3 total no se usa para titular la levotiroxina y puede ser normal aun con déficit.', 'En el daño hipofisario la TSH no se normaliza; agregar T3 no es la estrategia de ajuste.'], ref: 'Endocrine Society 2016' }),
    q({ id: 'hipotiroidismo-09', dif: 2, stem: 'Paciente con hipotiroidismo que también presenta hiponatremia leve, CK elevada y LDL de 190. ¿Qué haces primero con estos hallazgos?', opts: ['Iniciar atorvastatina 40 mg y reevaluar', 'Tratar el hipotiroidismo y reevaluar', 'Restringir líquidos a 800 mL/día y reevaluar', 'Pedir biopsia muscular por la CK elevada', 'Iniciar fenofibrato y vigilar la CK'], ans: 1,
      exp: 'El hipotiroidismo causa hiponatremia, miopatía con CK alta y dislipidemia; mejoran al corregirlo.', why: ['La dislipidemia mejora al corregir el hipotiroidismo, y una estatina con miopatía hipotiroidea aumenta el riesgo de rabdomiólisis.', '', 'La hiponatremia es leve y secundaria al hipotiroidismo; mejora con levotiroxina sin restricción estricta.', 'La CK alta por hipotiroidismo se normaliza con levotiroxina; la biopsia muscular es innecesaria.', 'El fibrato no corrige la causa y también aumenta el riesgo de miopatía en el hipotiroidismo.'], ref: 'Chaker, Lancet 2017' }),
    q({ id: 'hipotiroidismo-10', dif: 2, stem: 'Paciente con hipotiroidismo bien controlado que inicia sulfato ferroso y carbonato de calcio y ahora su TSH sube. ¿Por qué?', opts: ['Progresión de la tiroiditis de Hashimoto', 'Interferencia con la absorción de levotiroxina', 'Error de laboratorio por interferencia con biotina', 'Aumento del metabolismo hepático de levotiroxina', 'Aumento de la TBG inducido por el calcio'], ans: 1,
      exp: 'Hierro, calcio, IBP y algunos alimentos reducen la absorción; separar la levotiroxina 4 horas.', why: ['Es poco probable que coincida justo con el inicio de hierro y calcio, que explican mejor el cambio.', '', 'La biotina altera los inmunoensayos de TSH, pero la paciente no la toma; hierro y calcio sí explican el cambio.', 'Inducen el metabolismo hepático fármacos como rifampicina, carbamazepina o fenitoína, no el hierro ni el calcio.', 'La TBG aumenta con estrógenos y embarazo; el calcio no la modifica, sino que impide la absorción intestinal.'], ref: 'ATA 2014' }),
    q({ id: 'hipotiroidismo-11', dif: 2, stem: 'Paciente con cardiopatía en tratamiento con amiodarona que presenta TSH elevada. ¿Por qué ocurre?', opts: ['Fenómeno de Jod-Basedow por exceso de yodo', 'Efecto Wolff-Chaikoff por exceso de yodo', 'Tiroiditis destructiva por toxicidad directa', 'Déficit de yodo inducido por el fármaco', 'Adenoma hipofisario productor de TSH'], ans: 1,
      exp: 'El exceso de yodo de la amiodarona inhibe la síntesis hormonal (efecto Wolff-Chaikoff) en tiroides susceptibles; también puede causar tirotoxicosis.', why: ['Jod-Basedow es el aumento de síntesis por exceso de yodo en nódulos autónomos; produce tirotoxicosis, no TSH alta.', '', 'La toxicidad directa de la amiodarona causa tiroiditis destructiva con tirotoxicosis (tipo 2), no hipotiroidismo.', 'La amiodarona aporta un exceso de yodo, no un déficit: cada tableta de 200 mg contiene unos 75 mg.', 'Un TSHoma da T4 alta con tirotoxicosis y no tiene relación con la amiodarona.'], ref: 'ATA 2014' }),
    q({ id: 'hipotiroidismo-12', dif: 1, stem: '¿Qué hallazgo de la exploración neurológica es clásico del hipotiroidismo?', opts: ['Hiperreflexia con clonus aquíleo sostenido', 'Relajación lenta de los reflejos', 'Signo de Babinski bilateral', 'Temblor fino distal de las manos', 'Fasciculaciones con atrofia muscular'], ans: 1,
      exp: 'El retardo en la fase de relajación del reflejo aquíleo es típico del hipotiroidismo.', why: ['La hiperreflexia con clonus indica lesión piramidal; el hipotiroidismo da reflejos de relajación lenta, no exaltados.', '', 'El Babinski indica lesión de la vía piramidal y no forma parte del cuadro hipotiroideo.', 'El temblor fino distal es típico del hipertiroidismo por exceso de actividad adrenérgica.', 'Fasciculaciones con atrofia indican lesión de neurona motora inferior, como en la ELA.'], ref: 'Chaker, Lancet 2017' }),
    q({ id: 'hipotiroidismo-13', dif: 2, stem: 'Paciente en UCI por sepsis con T3 baja, T4 libre normal-baja y TSH normal. ¿Conducta?', opts: ['Levotiroxina IV 100 µg/día hasta salir de UCI', 'No tratar; repetir el perfil al recuperarse', 'Liotironina IV para normalizar la T3', 'Levotiroxina oral 25 µg/día y TSH en 6 semanas', 'Gammagrama tiroideo para buscar tiroiditis'], ans: 1,
      exp: 'Síndrome del eutiroideo enfermo: la enfermedad grave altera la conversión periférica (T3 baja, rT3 alta) con TSH normal. No se trata; se repite el perfil tiroideo al recuperarse.', why: ['Dar levotiroxina en el eutiroideo enfermo no mejora la supervivencia y puede causar tirotoxicosis yatrógena.', '', 'La T3 baja es una adaptación a la enfermedad grave; reponer liotironina no mejora los desenlaces.', 'No es hipotiroidismo primario: la TSH es normal y las alteraciones se corrigen al recuperarse.', 'El gammagrama no está indicado; las pruebas alteradas se explican por la sepsis, no por enfermedad tiroidea.'], ref: 'ATA 2014' }),
    q({ id: 'hipotiroidismo-14', dif: 2, stem: 'Mujer con hipotiroidismo por Hashimoto que nota crecimiento rápido de la tiroides. ¿Qué tumor debes descartar?', opts: ['Carcinoma papilar', 'Linfoma tiroideo', 'Carcinoma medular', 'Carcinoma folicular', 'Adenoma tóxico'], ans: 1,
      exp: 'El Hashimoto aumenta el riesgo de linfoma tiroideo primario (bocio de crecimiento rápido en mujer mayor).', why: ['Puede coexistir con Hashimoto, pero suele crecer lento; el tumor clásico asociado es el linfoma.', '', 'El carcinoma medular sale de las células C, se asocia a MEN 2 y no a Hashimoto.', 'El carcinoma folicular se asocia a deficiencia de yodo y crece lento; no se relaciona con Hashimoto.', 'El adenoma tóxico es un nódulo benigno que causa hipertiroidismo, no un bocio de crecimiento rápido.'], ref: 'Chaker, Lancet 2017' }),
    q({ id: 'hipotiroidismo-15', dif: 2, stem: 'Mujer 4 meses después del parto con hipotiroidismo; 2 meses antes tuvo palpitaciones. Tiroides indolora, anti-TPO positivos. ¿Diagnóstico?', opts: ['De Quervain', 'Tiroiditis posparto', 'Enfermedad de Graves', 'Síndrome de Sheehan', 'Hipofisitis linfocítica'], ans: 1,
      exp: 'Tiroiditis posparto: autoinmune, indolora, fase tirotóxica seguida de hipotiroidea; la mayoría se recupera, pero hay riesgo de hipotiroidismo permanente.', why: ['La De Quervain es dolorosa, suele seguir a una infección viral y cursa con VSG alta.', '', 'Graves causa hipertiroidismo persistente con captación alta; no pasa espontáneamente a hipotiroidismo en semanas.', 'Sheehan sigue a una hemorragia obstétrica grave y causa hipotiroidismo central con agalactia, sin fase tirotóxica.', 'La hipofisitis linfocítica causa hipopituitarismo con TSH baja, sin tirotoxicosis previa ni anti-TPO positivos.'], ref: 'ATA 2017 embarazo' })
  ]
};
