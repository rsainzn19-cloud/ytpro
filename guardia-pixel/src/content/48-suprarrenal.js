// Tema 39 · Insuficiencia suprarrenal, crisis adrenal e hiponatremia (Endocrinología, semana 10)
const T = { topic: 'suprarrenal', subj: 'endo' };
const q = (o) => ({ ...T, ...o });
const ENDO = { short: 'De tu Guía Endocrino', vs: 'tu guía', name: 'Guía Endocrino · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1ng1BpGOd1JywQaChMt0YWLQIRemXzi5hyUV_XVmYpsM/edit' };

export default {
  lessons: {
    suprarrenal: {
      hook: 'La crisis suprarrenal es choque que no responde a líquidos ni vasopresores: se trata con hidrocortisona YA, sin esperar el resultado. Y la hiponatremia se aborda con tres preguntas: osmolaridad, volemia y sodio urinario.',
      nn: [], yt: 'adrenal insufficiency Addison adrenal crisis hyponatremia approach',
      video: [
        { ch: 'Insuficiencia suprarrenal', sc: [
          { v: { k: 'title', t: 'Suprarrenal e hiponatremia', s: 'Semana 10 · Endocrinología' },
            say: 'Semana diez: la insuficiencia suprarrenal y la hiponatremia, dos temas que se cruzan, porque a la falta de cortisol le sigue el sodio bajo. Vas a ver por qué falta el cortisol, qué hace su falta en el cuerpo, cómo tratar la crisis sin esperar resultados y cómo corregir el sodio sin dañar el cerebro.' },
          { v: { k: 'case', t: 'Choque que no cede', p: { name: 'Ramiro', age: 52, sex: 'H', skin: '#C98B62', hair: '#3A2A1E', gown: '#5BA7E0' }, text: 'Tomó prednisona 20 mg por 6 meses por asma y la suspendió de golpe hace una semana. Ahora neumonía con choque que no responde a 3 L ni a norepinefrina.', vit: { PA: '70/40', Na: '126', Glu: '58' } },
            say: 'Ramiro tiene cincuenta y dos años. Tomó prednisona veinte miligramos por seis meses por asma y la dejó de golpe hace una semana. Ahora tiene neumonía con choque que no responde a tres litros de solución ni a norepinefrina. Su sodio es de ciento veintiséis y la glucosa de cincuenta y ocho.' },
          { v: { k: 'mech', t: 'Por qué Ramiro se quedó sin cortisol',
              nodes: [{ id: 'pred', ic: 'pill', l: 'Prednisona', at: [0, 0] }, { id: 'hip', ic: 'pituitary', l: 'Hipófisis', st: 'down', at: [1, 0] }, { id: 'acth', ic: 'hormone', l: 'ACTH baja', st: 'down', at: [2, 0] },
                { id: 'sup', ic: 'adrenal', l: 'Suprarrenal', st: 'bad', at: [2, 1] }, { id: 'cort', ic: 'hormone', l: 'Sin cortisol', st: 'down', at: [1, 1] }, { id: 'choq', ic: 'heart', l: 'Choque', st: 'bad', at: [0, 1] }],
              links: [['pred', 'hip', 'brake'], ['hip', 'acth'], ['acth', 'sup'], ['sup', 'cort'], ['cort', 'choq']],
              beats: ['pred', 'hip', 'acth', 'sup', 'cort', 'choq'] },
            say: 'Durante seis meses, la prednisona de Ramiro hizo el trabajo del cortisol. Al sentir tanto esteroide, el hipotálamo y la hipófisis se apagaron, como un empleado al que ya nadie le pide nada. La ACTH bajó, y la suprarrenal dejó de recibir órdenes. Con meses sin órdenes, la capa que fabrica cortisol se atrofió: el eje quedó dormido. Al suspender la prednisona de golpe, Ramiro se quedó sin esteroide de fuera y sin cortisol propio. Llega la neumonía, que pide más cortisol, y sin él los vasos ya no responden a la norepinefrina: choque refractario.' },
          { v: { k: 'mech', t: 'Sin cortisol: glucosa, presión y sodio caen',
              nodes: [{ id: 'hub', ic: 'adrenal', l: 'Falta cortisol', st: 'down', at: [1, 0] }, { id: 'glu', ic: 'glucose', l: 'Glucosa baja', st: 'down', at: [0, 1] }, { id: 'pa', ic: 'vessel', l: 'Hipotensión', st: 'bad', at: [2, 1] },
                { id: 'adh', ic: 'pituitary', l: 'ADH sin freno', st: 'up', at: [1, 1] }, { id: 'na', ic: 'na', l: 'Sodio bajo', st: 'down', at: [1, 2] }, { id: 'eos', ic: 'immune', l: 'Eosinofilia', st: 'up', at: [2, 0] }],
              links: [['hub', 'glu'], ['hub', 'pa'], ['hub', 'adh'], ['adh', 'na'], ['hub', 'eos']],
              beats: ['hub', 'glu', 'pa', 'adh', 'na', 'eos'],
              block: { at: 'hub', by: 'Hidrocortisona', ic: 'syringe' } },
            say: 'El cortisol es la hormona del estrés: sostiene la glucosa, la presión y el agua del cuerpo. Sin cortisol, el hígado deja de fabricar glucosa en ayuno: hipoglucemia, como los cincuenta y ocho de Ramiro. Los vasos pierden el tono y no responden a la adrenalina: hipotensión que no cede con líquidos. El cortisol también frena a la hormona antidiurética, y sin ese freno la hormona sube. El riñón retiene agua libre y el sodio se diluye: ciento veintiséis en Ramiro. Y como ya nada frena a los eosinófilos, suben en la biometría: una pista que casi nadie busca. La hidrocortisona repone el cortisol y apaga toda la cadena: por eso va primero en la crisis. Súmale fatiga, pérdida de peso, náusea y dolor abdominal, y tienes la clínica.' },
          { v: { k: 'mech', t: 'Addison: por qué piel oscura y potasio alto',
              nodes: [{ id: 'sup', ic: 'adrenal', l: 'Corteza rota', st: 'bad', at: [0, 0] }, { id: 'cort', ic: 'hormone', l: 'Sin cortisol', st: 'down', at: [1, 0] }, { id: 'acth', ic: 'pituitary', l: 'ACTH alta', st: 'up', at: [2, 0] },
                { id: 'piel', ic: 'cell', l: 'Piel oscura', st: 'bad', at: [2, 1] }, { id: 'ald', ic: 'hormone', l: 'Aldosterona', st: 'down', at: [0, 1] }, { id: 'k', ic: 'k', l: 'Potasio alto', st: 'up', at: [0, 2] },
                { id: 'sal', ic: 'na', l: 'Pierde sal', st: 'down', at: [1, 2] }],
              links: [['sup', 'cort'], ['cort', 'acth'], ['acth', 'piel'], ['sup', 'ald'], ['ald', 'k'], ['ald', 'sal']],
              beats: ['sup', 'cort', 'acth', 'piel', 'ald', 'k', 'sal'] },
            say: 'Compáralo con la forma primaria, el Addison: se destruye la corteza de las dos suprarrenales, casi siempre por autoinmunidad. Falta el cortisol, igual que en Ramiro. Sin cortisol que la frene, la hipófisis sube muchísimo la ACTH. La ACTH sale de la misma molécula que la hormona que oscurece la piel: pliegues, cicatrices y encías oscuras. Y como la corteza está destruida, también falta la aldosterona. Sin aldosterona, el riñón no tira potasio: hiperkalemia. Tampoco retiene sodio: se pierde sal, baja la presión y aparece el antojo de sal.' },
          { v: { k: 'predict', q: 'Ramiro: le falta ACTH, no suprarrenal. ¿Cómo esperas su potasio?', opts: ['Alto', 'Normal', 'Bajo'], a: 1,
              then: { k: 'organ', t: 'Secundaria: la aldosterona sigue', scale: 0, stage: 1, ids: ['right-adrenal-gland', 'renal-arteries', 'left-kidney'], ls: ['Capa del cortisol: atrófica', 'Renina: sigue mandando', 'Riñón: tira potasio'] } },
            say: 'Predice. A Ramiro le falta la ACTH, no la suprarrenal. ¿Cómo esperas su potasio?',
            exp: 'Normal: en la insuficiencia secundaria el potasio no sube. Sin ACTH se atrofia solo la capa que fabrica cortisol. La capa de la aldosterona obedece a la renina, que el riñón suelta cuando le llega poca presión. Con aldosterona, el riñón sigue tirando potasio: no hay hiperkalemia, ni piel oscura, y Ramiro no necesitará fludrocortisona.' },
          { v: { k: 'list', t: 'Causas', items: ['Primaria: autoinmune (la #1), TB', 'Hemorragia bilateral: anticoagulación, meningococo', 'VIH, metástasis', 'Secundaria: suspender esteroides de golpe (la #1 en general)', 'Tumor hipofisario, Sheehan'] },
            say: 'La primaria es autoinmune en la mayoría, con anticuerpos contra la veintiuno hidroxilasa; en países en desarrollo, la tuberculosis. También hemorragia bilateral por anticoagulación o meningococo, VIH y metástasis. Pero la causa más común en general es la secundaria por suspender de golpe un esteroide, como Ramiro, y luego los tumores de hipófisis y el síndrome de Sheehan.' }
        ] },
        { ch: 'Diagnóstico y tratamiento', sc: [
          { v: { k: 'range', t: 'Cortisol de las 8 a. m.', unit: 'µg/dL', min: 0, max: 30,
              bands: [[5, 'Confirma', 'bad'], [15, 'Dudoso: estimular', 'warn'], [30, 'Descarta', 'ok']],
              stops: [22, 10, 2.1] },
            say: 'El cortisol se mide a las ocho de la mañana, cuando debe estar en su pico: por arriba de quince a dieciocho, descarta. Si queda en medio, se hace la prueba de estimulación con cosintropina, y un cortisol menor de dieciocho a los treinta o sesenta minutos confirma. Por debajo de tres a cinco confirma, y en un choque debería estar alto: el de Ramiro, tomado antes de tratarlo, fue de dos punto uno. Después, la ACTH separa las dos formas: alta en la primaria, baja o normal en la secundaria, como la de Ramiro.' },
          { v: { k: 'big', h: 'Crisis: hidrocortisona', t: '100 mg IV', s: 'En bolo, luego 200 mg al día. Salina 1 L en la 1a hora y glucosa. NO esperar resultados.' },
            say: 'La crisis suprarrenal se trata con hidrocortisona cien miligramos intravenosa en bolo, luego doscientos miligramos al día, un litro de salina en la primera hora y glucosa. No se esperan los resultados: si puedes, toma una muestra de cortisol antes, pero el tratamiento no se retrasa.' },
          { v: { k: 'quiz', q: 'Ramiro: choque refractario tras suspender prednisona. ¿Qué das ya?', opts: ['Esperar el cortisol matutino', 'Hidrocortisona 100 mg IV', 'Fludrocortisona 0.1 mg VO'], a: 1 },
            say: 'Pausa. Ramiro tiene choque refractario y suspendió la prednisona hace una semana. ¿Qué das?',
            exp: 'Hidrocortisona cien miligramos intravenosa de inmediato. A esa dosis también tiene efecto mineralocorticoide, así que no hace falta fludrocortisona en la crisis.' },
          { v: { k: 'list', t: 'Tratamiento crónico', items: ['Hidrocortisona 15 a 25 mg al día, más en la mañana', 'Primaria: + fludrocortisona', 'Enfermedad o fiebre: duplicar o triplicar', 'Vómito: inyectable', 'Pulsera de identificación'] },
            say: 'De por vida, hidrocortisona quince a veinticinco miligramos al día, la mayor parte en la mañana, y en la primaria se agrega fludrocortisona. Las reglas de enfermedad son clave: con fiebre se duplica o triplica la dosis, con vómito se aplica inyectable y antes de cirugía se dan dosis de estrés.' }
        ] },
        { ch: 'Hiponatremia en tres preguntas', sc: [
          { v: { k: 'flow', t: 'Tres preguntas', steps: ['1. ¿Osmolaridad plasmática baja? (menor de 275)', '2. ¿Osmolaridad urinaria mayor de 100? (ADH actuando)', '3. ¿Volemia y sodio urinario?'] },
            say: 'Cualquier hiponatremia se aborda con tres preguntas. Primera: la osmolaridad plasmática, si es normal o alta, no es una hiponatremia hipotónica: piensa en hiperglucemia o en lípidos altos. Segunda: la osmolaridad urinaria, si es menor de cien, el riñón está eliminando agua libre: polidipsia, mucha cerveza o dieta de té y pan. Tercera: la volemia y el sodio urinario.' },
          { v: { k: 'vs', tab: 1, t: 'Hiponatremia: causas según la volemia', rows: [['Hipovolémica, Na urinario menor de 30', 'Diarrea, vómito, sudor', '—'], ['Hipovolémica, Na urinario mayor de 30', 'Tiazidas, Addison', 'Pérdida cerebral de sal'], ['Euvolémica', 'SIADH', 'Hipotiroidismo, déficit de cortisol'], ['Hipervolémica', 'IC, cirrosis, nefrótico', 'ERC']] },
            say: 'Hipovolémica con sodio urinario bajo, pérdidas fuera del riñón como diarrea o vómito. Hipovolémica con sodio urinario alto, tiazidas, Addison o pérdida cerebral de sal. Euvolémica, síndrome de secreción inapropiada de hormona antidiurética, hipotiroidismo o déficit de cortisol. Hipervolémica, insuficiencia cardiaca, cirrosis o síndrome nefrótico.' },
          { v: { k: 'mech', t: 'SIADH: agua de más, sodio diluido',
              nodes: [{ id: 'caus', ic: 'lung', l: 'Pulmón, SNC', at: [0, 0] }, { id: 'adh', ic: 'pituitary', l: 'ADH de más', st: 'up', at: [1, 0] }, { id: 'agua', ic: 'kidney', l: 'Retiene agua', st: 'up', at: [2, 0] },
                { id: 'na', ic: 'na', l: 'Na diluido', st: 'down', at: [2, 1] }, { id: 'nau', ic: 'fluid', l: 'Orina con sal', at: [1, 1] }, { id: 'ede', ic: 'gauge', l: 'Sin edema', st: 'ok', at: [0, 1] }],
              links: [['caus', 'adh'], ['adh', 'agua'], ['agua', 'na'], ['agua', 'nau'], ['nau', 'ede']],
              beats: ['caus', 'adh', 'agua', 'na', 'nau', 'ede'],
              block: { at: 'agua>na', by: 'Restringir líquidos', ic: 'fluid' } },
            say: 'Un cáncer de pulmón de células pequeñas, una lesión cerebral, una neumonía o un antidepresivo pueden disparar la hormona antidiurética. La hormona sale aunque el cuerpo no la necesite: por eso se llama secreción inapropiada. En el riñón abre canales de agua, retiene agua libre y la orina sale concentrada, con más de cien miliosmoles. Esa agua diluye la sangre: el sodio baja y la osmolaridad cae debajo de doscientos setenta y cinco. El poco volumen extra hace que el riñón tire sodio: sodio urinario mayor de treinta. Por eso no hay edema y el paciente se ve euvolémico. El tratamiento es restringir líquidos: si entra menos agua, hay menos que diluya el sodio.' },
          { v: { k: 'predict', q: 'Sin saber lo de la prednisona: Na 126, orina concentrada, Na urinario 45, sin edema. ¿Es un SIADH?', opts: ['Sí: es un SIADH', 'No: falta cortisol'], a: 1,
              then: { k: 'mech', t: 'Falta de cortisol: un SIADH disfrazado',
                nodes: [{ id: 'cort', ic: 'adrenal', l: 'Sin cortisol', st: 'down', at: [0, 0] }, { id: 'adh', ic: 'pituitary', l: 'ADH sin freno', st: 'up', at: [1, 0] },
                  { id: 'agua', ic: 'kidney', l: 'Retiene agua', st: 'up', at: [2, 0] }, { id: 'na', ic: 'na', l: 'Na 126', st: 'down', at: [2, 1] }],
                links: [['cort', 'adh'], ['adh', 'agua'], ['agua', 'na']],
                beats: ['cort', 'adh', ['agua', 'na']],
                block: { at: 'cort>adh', by: 'Hidrocortisona', ic: 'syringe' } } },
            say: 'Predice. Imagina que nadie sabe lo de la prednisona: Ramiro tiene sodio de ciento veintiséis, orina concentrada, sodio urinario de cuarenta y cinco y no tiene edema. ¿Es un síndrome de secreción inapropiada?',
            exp: 'No: antes de llamarlo así hay que descartar la falta de cortisol y el hipotiroidismo. Sin cortisol, la hormona antidiurética se queda sin freno. El riñón retiene agua y da exactamente el mismo cuadro. Por eso a Ramiro no se le restringen líquidos: se le da hidrocortisona, que vuelve a frenar a la hormona.' }
        ] },
        { ch: 'Corregir sin dañar', sc: [
          { v: { k: 'list', t: 'Hiponatremia grave sintomática', items: ['Convulsión, coma, vómito', 'Bolo de salina 3% 100 a 150 mL', 'Repetir hasta 2 a 3 veces', 'Meta: subir 4 a 6 mEq en horas'] },
            say: 'Si la hiponatremia da síntomas graves, como convulsiones, coma o vómito, el cerebro está hinchado. Se da salina al tres por ciento en bolos de cien a ciento cincuenta mililitros, hasta dos o tres veces.' },
          { v: { k: 'predict', q: 'Sodio de 112 de varios días. Si lo subes muy rápido, ¿qué le pasa a la neurona?', opts: ['Se hincha', 'Se encoge', 'No cambia'], a: 1,
              then: { k: 'mech', t: 'Corregir rápido: la neurona se arruga',
                nodes: [{ id: 'adap', ic: 'brain', l: 'Neurona adapta', at: [0, 0] }, { id: 'sube', ic: 'na', l: 'Na sube rápido', st: 'up', at: [1, 0] }, { id: 'enc', ic: 'cell', l: 'Neurona encoge', st: 'bad', at: [2, 0] },
                  { id: 'mie', ic: 'brain', l: 'Mielina rota', st: 'bad', at: [2, 1] }, { id: 'clin', ic: 'muscle', l: 'Cuadriparesia', st: 'bad', at: [1, 1] }],
                links: [['adap', 'sube'], ['sube', 'enc'], ['enc', 'mie'], ['mie', 'clin']],
                beats: ['adap', ['sube', 'enc'], 'mie', 'clin'], at: [0, 2, 3, 4] } },
            say: 'Predice. Un sodio de ciento doce que lleva varios días. Si lo subes muy rápido, ¿qué le pasa a la neurona?',
            exp: 'Se encoge, y justo eso es lo que la daña. En días de sodio bajo, la neurona sacó partículas para no hincharse y quedó adaptada. Si el sodio de afuera sube de golpe, el agua sale de esa neurona y se arruga. En el puente del tallo cerebral se rompe la mielina: desmielinización osmótica. Días después aparecen cuadriparesia y disartria, sobre todo en alcohólicos, desnutridos o con potasio bajo.' },
          { v: { k: 'range', t: 'Cuánto subir el sodio en 24 h', unit: 'mEq/L', min: 0, max: 14,
              bands: [[4, 'Insuficiente', 'warn', 1], [8, 'Seguro', 'ok'], [14, 'Desmielinización', 'bad']],
              stops: [2, 5, 11, 6] },
            say: 'Con síntomas graves, subir menos de cuatro miliequivalentes no basta: el cerebro sigue hinchado. La meta de las primeras horas es subir de cuatro a seis, y con eso baja el riesgo de herniación. Pero en veinticuatro horas no se pasa de ocho: más que eso puede desmielinizar. Ramiro subió seis en un día: justo en la zona segura.' },
          { v: { k: 'quiz', q: 'Sodio de 112 crónico en alcohólico. A las 12 h ya subió 9 mEq. ¿Qué haces?', opts: ['Seguir con la misma infusión', 'Agua libre y desmopresina', 'Otro bolo de salina al 3%'], a: 1 },
            say: 'Pausa. Un alcohólico con sodio crónico de ciento doce ya subió nueve miliequivalentes en doce horas. ¿Qué haces?',
            exp: 'Frenar y volver a bajar un poco el sodio con agua libre y desmopresina. Ya rebasó el límite de ocho en veinticuatro horas, y por ser alcohólico tiene alto riesgo de desmielinización osmótica.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Ramiro: final del caso', items: ['Hidrocortisona 100 mg IV: PA sube en 2 h', 'Salina, glucosa, antibiótico', 'Na sube 6 mEq en 24 h', 'Al egreso: hidrocortisona con reducción lenta', 'Reglas de enfermedad por escrito'] },
            say: 'Con hidrocortisona, la presión de Ramiro sube en dos horas y ya no necesita norepinefrina. Recibe salina, glucosa y antibiótico, y su sodio sube seis puntos en veinticuatro horas. Egresa con hidrocortisona que se reducirá lentamente y con las reglas de enfermedad por escrito.' },
          { v: { k: 'tip', kind: 'trap', t: 'Paciente que tomó esteroides por más de 3 semanas: nunca suspender de golpe. Reducir poco a poco.' },
            say: 'Trampa: suspender de golpe un esteroide que se tomó por más de tres semanas. Ya viste por qué: el eje está dormido y tarda en despertar, así que se reduce poco a poco.' },
          { v: { k: 'mnemo', t: 'Primaria: piel oscura y K alto · Crisis: hidrocortisona 100 ya', d: 'Hiponatremia: Osm plasmática → Osm urinaria → volemia y Na urinario. No más de 8 mEq en 24 h.' },
            say: 'Llévate esto: primaria, piel oscura y potasio alto. Crisis, hidrocortisona cien sin esperar. Y la hiponatremia en tres preguntas, sin subir más de ocho en un día. Ahora mueve el sodio en el simulador del taller.' }
        ] }
      ],
      sections: [
        { h: 'Insuficiencia suprarrenal: tipos y causas', html: `
<ul>
<li><b>Primaria (Addison)</b>: destrucción de la corteza → falta <b>cortisol y aldosterona</b>. Causas: <b>autoinmune</b> (la #1; anti-21-hidroxilasa; asociada a tiroiditis, DM1, vitíligo), <b>TB</b> (la #1 en países en desarrollo), hemorragia bilateral (anticoagulación, <b>Waterhouse-Friderichsen</b> por meningococo), VIH/CMV, metástasis, hiperplasia suprarrenal congénita.</li>
<li><b>Secundaria</b>: falta ACTH → solo falta cortisol. Causa #1 de insuficiencia suprarrenal en general: <b>suspensión brusca de glucocorticoides</b> exógenos; también tumores hipofisarios, Sheehan, opioides.</li>
</ul>
<div class="tablewrap"><table class="mini">
<tr><th></th><th>Primaria</th><th>Secundaria</th></tr>
<tr><td>ACTH</td><td>Alta</td><td>Baja o normal</td></tr>
<tr><td>Hiperpigmentación</td><td><b>Sí</b> (piel, mucosas, pliegues)</td><td>No</td></tr>
<tr><td>K</td><td><b>Alto</b> (falta aldosterona)</td><td>Normal</td></tr>
<tr><td>Na</td><td>Bajo</td><td>Bajo (ADH por falta de cortisol)</td></tr>
<tr><td>Antojo de sal, hipotensión ortostática</td><td>Sí</td><td>Menos</td></tr>
</table></div>` },
        { h: 'Diagnóstico', html: `
<ul>
<li>Clínica: fatiga, pérdida de peso, anorexia, náusea, dolor abdominal, hipotensión ortostática; laboratorio: hiponatremia, hiperkalemia (primaria), <b>hipoglucemia</b>, eosinofilia, hipercalcemia leve.</li>
<li><b>Cortisol de las 8 a. m.</b>: &lt;3–5 µg/dL confirma; &gt;15–18 la descarta. Intermedio → <b>prueba de estimulación con cosintropina</b> (250 µg): cortisol &lt;18 µg/dL a los 30–60 min = insuficiencia.</li>
<li><b>ACTH</b> separa primaria (alta) de secundaria (baja). Primaria: anticuerpos anti-21-hidroxilasa; si son negativos, TC de suprarrenales (TB, hemorragia, metástasis).</li>
</ul>` },
        { h: 'Tratamiento y crisis', html: `
<ul>
<li>Crónico: <b>hidrocortisona</b> 15–25 mg/día en 2–3 tomas (más en la mañana); en primaria agregar <b>fludrocortisona</b> (ajustada por PA, K y renina).</li>
<li><b>Reglas de enfermedad</b>: duplicar o triplicar la dosis en fiebre o enfermedad; inyectable en vómito; dosis de estrés en cirugía. Pulsera de identificación.</li>
<li><b>Crisis suprarrenal</b> (choque refractario, dolor abdominal, vómito, fiebre, confusión, hiponatremia, hipoglucemia): <b>hidrocortisona 100 mg IV en bolo</b> y luego 200 mg/día (infusión o 50 mg c/6 h), <b>salina 0.9 % 1 L en la 1ª hora</b>, glucosa, tratar el desencadenante. <b>No esperar</b> los resultados (toma muestra antes si es posible). Con hidrocortisona ≥50 mg/día no se necesita fludrocortisona.</li>
<li>Si se va a hacer la prueba de cosintropina después, se puede usar <b>dexametasona</b> (no interfiere con el cortisol medido).</li>
</ul>` },
        { h: 'Hiponatremia: abordaje', html: `
<ol>
<li><b>Osmolaridad plasmática</b>: normal (seudohiponatremia por lípidos o proteínas) o alta (hiperglucemia, manitol) → no es hipotónica. Hipotónica (&lt;275) → sigue.</li>
<li><b>Osmolaridad urinaria</b>: &lt;100 → polidipsia primaria, potomanía de cerveza, dieta de “té y pan”. &gt;100 → la ADH está actuando.</li>
<li><b>Volemia y Na urinario</b>:</li>
</ol>
<div class="tablewrap"><table class="mini">
<tr><th>Volemia</th><th>Na urinario &lt;30</th><th>Na urinario &gt;30</th></tr>
<tr><td>Hipovolémica</td><td>Pérdidas extrarrenales (diarrea, vómito, sudor)</td><td>Diuréticos (<b>tiazidas</b>), Addison, pérdida cerebral de sal</td></tr>
<tr><td>Euvolémica</td><td>—</td><td><b>SIADH</b>, hipotiroidismo, déficit de cortisol</td></tr>
<tr><td>Hipervolémica</td><td><b>IC, cirrosis, nefrótico</b></td><td>ERC/LRA</td></tr>
</table></div>
<ul>
<li>Tratamiento: <b>grave sintomática</b> (convulsiones, coma) → <b>salina 3 % 100–150 mL en bolo</b>, repetir hasta +4–6 mEq/L. Hipovolémica → salina 0.9 %. Euvolémica → restricción hídrica, causa. Hipervolémica → restricción de agua y sal, diurético de asa.</li>
<li>Límite: <b>≤8–10 mEq/L en 24 h</b> (desmielinización osmótica). Si se pasa, re-bajar con agua libre o desmopresina.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Hiperpigmentación, hipotensión, Na bajo y K alto → <b>Addison</b> → cortisol + ACTH (alta) → hidrocortisona + fludrocortisona.</li>
<li>Choque refractario en paciente que dejó la prednisona → <b>hidrocortisona 100 mg IV</b>.</li>
<li>Meningococcemia con choque y púrpura → hemorragia suprarrenal (Waterhouse-Friderichsen).</li>
<li>Hiponatremia con orina diluida (&lt;100) en bebedor de cerveza → potomanía.</li>
<li>Hiponatremia con edema y Na urinario bajo → IC o cirrosis → restricción + diurético.</li>
</ul>` }
      ],
      mnemo: { t: 'Crisis: sal, esteroide y azúcar', d: 'Salina 0.9 %, hidrocortisona 100 mg IV en bolo y glucosa; no esperes el resultado del cortisol.' },
      pearl: 'La causa #1 de insuficiencia suprarrenal es suspender de golpe los glucocorticoides: es secundaria, sin hiperpigmentación ni hiperkalemia.',
      trap: 'El Addison da potasio alto porque falta la aldosterona; la secundaria no, porque la aldosterona depende de la renina, no de la ACTH.',
      guide: [
        'Endocrine Society 2016: cortisol <18 µg/dL tras cosintropina confirma; con ensayos nuevos (monoclonales) el corte es ~14–15 µg/dL.',
        'Tu guía usa “cortisol <10 es diagnóstico” en la crisis; en la práctica se trata sin esperar el resultado.'
      ],
      refs: [
        'Bornstein SR, et al. Diagnosis and treatment of primary adrenal insufficiency: Endocrine Society Guideline. J Clin Endocrinol Metab 2016.',
        'Rushworth RL, et al. Adrenal crisis. N Engl J Med 2019.',
        'Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol 2014.',
        'Adrogué HJ, Tucker BM, Madias NE. Diagnosis and management of hyponatremia. JAMA 2022.'
      ]
    }
  },

  guias: {
    suprarrenal: { src: ENDO,
      puntos: [
        'Primaria (Addison: autoinmune, TB, CMV, trauma), secundaria (falla de ACTH: cese de glucocorticoides), terciaria (CRH).',
        'Primaria: hiperpigmentación (ACTH alta) e hiperkalemia con hiponatremia e hipovolemia (falta aldosterona).',
        'Diagnóstico: cortisol bajo, prueba de cosintropina (no sube &gt;18.5 µg/dL).',
        'Crisis: hipotensión refractaria a líquidos, choque, dolor abdominal; hidrocortisona ASAP &gt;40 mg en bolo e infusión, 1 L de salina, dextrosa: “salt, steroids, sugar”.',
        'Hiponatremia: leve 130–134, moderada 125–129, grave &lt;125; crónica: corregir &lt;10 mEq/L en 24 h.'
      ],
      ojo: ['La dosis estándar en la crisis es <b>hidrocortisona 100 mg IV</b> en bolo y luego 200 mg/día (tu guía dice “&gt;40 mg”).'],
      cards: [['Waterhouse-Friderichsen', 'Hemorragia suprarrenal bilateral por meningococcemia']] }
  },

  cards: [
    ['Causa #1 de insuficiencia suprarrenal', 'Suspensión brusca de glucocorticoides (secundaria)'],
    ['Causa #1 de Addison (países desarrollados)', 'Autoinmune (anti-21-hidroxilasa)'],
    ['Addison vs secundaria: piel', 'Hiperpigmentación solo en la primaria (ACTH alta)'],
    ['Addison vs secundaria: potasio', 'Hiperkalemia solo en la primaria (falta aldosterona)'],
    ['Prueba confirmatoria', 'Cosintropina: cortisol <18 µg/dL a los 30–60 min'],
    ['Cortisol 8 a. m. que confirma', '<3–5 µg/dL'],
    ['Crisis suprarrenal: tratamiento', 'Hidrocortisona 100 mg IV + salina 0.9 % + glucosa, sin esperar resultados'],
    ['Tratamiento crónico de Addison', 'Hidrocortisona + fludrocortisona'],
    ['Reglas de enfermedad', 'Duplicar/triplicar hidrocortisona con fiebre; inyectable si vomita'],
    ['Waterhouse-Friderichsen', 'Hemorragia suprarrenal por meningococcemia'],
    ['Hiponatremia: primera pregunta', 'Osmolaridad plasmática (¿es hipotónica?)'],
    ['Osm urinaria <100', 'Polidipsia primaria, potomanía, té y pan'],
    ['Hiponatremia hipervolémica con Na urinario bajo', 'IC, cirrosis, nefrótico'],
    ['Diurético que más causa hiponatremia', 'Tiazidas'],
    ['Corrección máxima de Na', '≤8–10 mEq/L en 24 h']
  ],

  questions: [
    q({ id: 'suprarrenal-01', dif: 1, stem: 'Mujer de 38 años con fatiga, pérdida de peso, antojo de sal, hipotensión ortostática y piel oscura en pliegues y encías. Na 129, K 5.9. ¿Diagnóstico?', opts: ['Insuficiencia suprarrenal secundaria', 'Enfermedad de Addison', 'Hemocromatosis', 'Secreción inadecuada de ADH', 'Hiperaldosteronismo primario'], ans: 1,
      exp: 'Hiperpigmentación (por ACTH alta) e hiperkalemia (por falta de aldosterona) indican insuficiencia suprarrenal primaria (Addison); se confirma con cortisol bajo y ACTH alta.', why: ['En la secundaria la ACTH está baja: no hay hiperpigmentación y la aldosterona se conserva, sin hiperkalemia.', '', 'La hemocromatosis oscurece la piel, pero no causa hiperkalemia, hiponatremia ni antojo de sal.', 'El SIADH da hiponatremia euvolémica sin hiperkalemia, hipotensión ni hiperpigmentación.', 'El hiperaldosteronismo causa hipertensión con hipokalemia, lo contrario de este cuadro.'], ref: 'Endocrine Society 2016' }),
    q({ id: 'suprarrenal-02', dif: 2, stem: 'Paciente con artritis reumatoide que tomaba prednisona 20 mg por 2 años y la suspendió por su cuenta. Llega con choque séptico refractario a líquidos y norepinefrina. ¿Qué das?', opts: ['Norepinefrina a dosis más alta y vasopresina', 'Hidrocortisona 100 mg IV de inmediato', 'Fludrocortisona 0.1 mg VO de inmediato', 'Dexametasona 0.5 mg VO al día', 'Medir cortisol y ACTH antes de dar esteroide'], ans: 1,
      exp: 'Crisis suprarrenal por supresión del eje: hidrocortisona IV inmediata, sin esperar resultados.', why: ['Más vasopresores no corrigen la causa: el choque es por déficit de cortisol y necesita glucocorticoide.', '', 'La fludrocortisona no tiene efecto glucocorticoide suficiente; la hidrocortisona a dosis alta ya aporta el mineralocorticoide.', 'Es una dosis de mantenimiento baja y por vía oral; la crisis requiere glucocorticoide IV en dosis de estrés.', 'Esperar el cortisol retrasa el tratamiento de una crisis suprarrenal, que es letal sin esteroide inmediato; la muestra se toma sin demorar la dosis.'], ref: 'Rushworth, NEJM 2019' }),
    q({ id: 'suprarrenal-03', dif: 2, stem: 'Paciente con cortisol de las 8 a. m. de 9 µg/dL y síntomas sugestivos. ¿Siguiente paso?', opts: ['Dar por descartada la insuficiencia suprarrenal', 'Prueba de estimulación con cosintropina', 'TC de suprarrenales con contraste', 'Iniciar fludrocortisona 0.1 mg/día', 'Prueba de supresión nocturna con 1 mg de dexametasona'], ans: 1,
      exp: 'Cortisol intermedio: se confirma con cosintropina (cortisol <18 µg/dL a los 30–60 min = insuficiencia).', why: ['Un cortisol matutino de 9 µg/dL es intermedio: no confirma ni descarta, y debe completarse con estimulación.', '', 'La imagen se pide hasta confirmar insuficiencia primaria con ACTH alta, no como siguiente paso.', 'Iniciar mineralocorticoide sin confirmar el diagnóstico ni su tipo es prematuro.', 'La supresión con dexametasona busca hipercortisolismo (Cushing), no insuficiencia suprarrenal.'], ref: 'Endocrine Society 2016' }),
    q({ id: 'suprarrenal-04', dif: 2, stem: 'Paciente con insuficiencia suprarrenal confirmada y ACTH baja. ¿Qué medicamento NO necesita?', opts: ['Hidrocortisona diaria', 'Fludrocortisona diaria', 'Dosis doble de hidrocortisona con fiebre', 'Hidrocortisona IM de urgencia si vomita', 'Hidrocortisona IV antes de cirugía mayor'], ans: 1,
      exp: 'En la secundaria la aldosterona está preservada (depende de la renina): no requiere mineralocorticoide.', why: ['Todo paciente con insuficiencia suprarrenal, primaria o secundaria, necesita reponer glucocorticoide a diario.', '', 'Las reglas de enfermedad aplican a toda insuficiencia suprarrenal: se duplica o triplica la dosis con fiebre.', 'Debe tener hidrocortisona inyectable para usarla si vomita o no tolera la vía oral.', 'Ante una cirugía mayor toda insuficiencia suprarrenal, primaria o secundaria, requiere hidrocortisona IV en dosis de estrés para evitar una crisis.'], ref: 'Endocrine Society 2016' }),
    q({ id: 'suprarrenal-05', dif: 2, stem: 'Niño con fiebre, petequias que se vuelven púrpura extensa, choque y luego se encuentran hemorragias suprarrenales bilaterales. ¿Síndrome y agente?', opts: ['Síndrome de Sheehan; hemorragia obstétrica', 'Waterhouse-Friderichsen; Neisseria meningitidis', 'Enfermedad de Addison; Mycobacterium tuberculosis', 'Síndrome de Cushing; ACTH ectópica', 'Síndrome de choque tóxico; Staphylococcus aureus'], ans: 1,
      exp: 'La meningococcemia fulminante causa púrpura, choque y hemorragia suprarrenal bilateral con insuficiencia suprarrenal aguda (Waterhouse-Friderichsen); requiere antibiótico e hidrocortisona IV.', why: ['Sheehan es necrosis hipofisaria por hemorragia obstétrica, no hemorragia suprarrenal en un niño febril.', '', 'La tuberculosis causa insuficiencia suprarrenal crónica y progresiva, no un cuadro fulminante con púrpura.', 'El Cushing es exceso de cortisol, no insuficiencia aguda con choque y púrpura.', 'El choque tóxico da eritrodermia difusa con descamación, no petequias que progresan a púrpura con hemorragia suprarrenal.'], ref: 'Rushworth, NEJM 2019' }),
    q({ id: 'suprarrenal-06', dif: 2, stem: 'Paciente con Addison en tratamiento que presenta gastroenteritis con fiebre. ¿Qué le indicas?', opts: ['Suspender la hidrocortisona hasta que mejore', 'Duplicar o triplicar la dosis de hidrocortisona', 'Mantener la dosis y aumentar los líquidos orales', 'Duplicar la dosis de fludrocortisona', 'Mantener la dosis y agregar loperamida'], ans: 1,
      exp: 'Reglas de enfermedad: con fiebre se duplica o triplica el glucocorticoide; si vomita o no tolera la vía oral, hidrocortisona IM/IV y acudir a urgencias.', why: ['Suspender el glucocorticoide durante una enfermedad aguda puede precipitar una crisis suprarrenal.', '', 'Los líquidos solos no cubren el aumento de la necesidad de cortisol que provoca la fiebre.', 'El mineralocorticoide no se ajusta en la enfermedad aguda; lo que debe aumentar es el glucocorticoide.', 'Controlar la diarrea no basta; con fiebre la regla es aumentar la hidrocortisona.'], ref: 'Endocrine Society 2016' }),
    q({ id: 'suprarrenal-07', dif: 1, stem: 'Paciente con hiponatremia (Na 126). ¿Cuál es el primer paso del abordaje?', opts: ['Restricción hídrica a 1 L/día', 'Medir la osmolaridad plasmática', 'Salina al 3 % en bolo de 150 mL', 'Medir sodio y osmolaridad urinarios', 'Tolvaptán 15 mg VO al día'], ans: 1,
      exp: 'Primero se confirma que es hipotónica; si la osmolaridad es normal o alta, es seudohiponatremia o hiperglucemia.', why: ['La restricción hídrica trata el SIADH, pero antes debe confirmarse que la hiponatremia es hipotónica.', '', 'El bolo de salina al 3 % se reserva para hiponatremia con síntomas graves, como convulsiones o coma.', 'La osmolaridad y el sodio urinarios se interpretan después de confirmar que la hiponatremia es hipotónica.', 'El tolvaptán se usa en casos seleccionados de SIADH, nunca antes de clasificar la hiponatremia.'], ref: 'Spasovski 2014' }),
    q({ id: 'suprarrenal-08', dif: 2, stem: 'Hombre con cirrosis, ascitis y edema; Na 124, Na urinario 8. ¿Tipo de hiponatremia y manejo?', opts: ['Hipovolémica: salina 0.9 % en bolo', 'Hipervolémica: restricción de agua y sal', 'Euvolémica por SIADH: restricción hídrica', 'Hipovolémica por diuréticos: suspenderlos', 'Seudohiponatremia: medir lípidos y proteínas'], ans: 1,
      exp: 'Volumen corporal aumentado con volumen arterial efectivo bajo: el riñón retiene Na y agua. Restricción hídrica y de sodio, diuréticos con cuidado.', why: ['Tiene ascitis y edema, no hipovolemia; la salina en bolo empeoraría la sobrecarga de volumen.', '', 'El SIADH es euvolémico y con sodio urinario alto; aquí hay edema y sodio urinario de 8.', 'Los diuréticos elevan el sodio urinario; un sodio urinario de 8 con edema indica hipervolemia con retención renal.', 'La seudohiponatremia ocurre con lípidos o proteínas muy altos, y nada en este caso la sugiere.'], ref: 'Spasovski 2014' }),
    q({ id: 'suprarrenal-09', dif: 2, stem: 'Hombre que bebe 5 L de cerveza al día y come muy poco. Na 118, osmolaridad urinaria 60. ¿Diagnóstico?', opts: ['Secreción inadecuada de ADH', 'Potomanía de cerveza', 'Enfermedad de Addison', 'Hipotiroidismo', 'Pérdida cerebral de sal'], ans: 1,
      exp: 'Poca ingesta de solutos con mucho líquido: el riñón no puede excretar el agua libre; la orina está máximamente diluida (<100).', why: ['En el SIADH la orina está inapropiadamente concentrada, por arriba de 100 mOsm/kg.', '', 'En Addison la ADH está alta por hipovolemia y la orina no está tan diluida.', 'El hipotiroidismo da hiponatremia leve con orina que no está máximamente diluida.', 'La pérdida cerebral de sal ocurre tras lesión neurológica y da orina concentrada con sodio urinario alto.'], ref: 'Adrogué, JAMA 2022' }),
    q({ id: 'suprarrenal-10', dif: 2, stem: 'Mujer de 75 años que inició hidroclorotiazida hace 2 semanas y tiene Na 121 con confusión leve. ¿Causa más probable?', opts: ['SIADH paraneoplásico', 'Hiponatremia por tiazida', 'Polidipsia primaria', 'Hipotiroidismo', 'Insuficiencia suprarrenal primaria'], ans: 1,
      exp: 'Las tiazidas son la causa farmacológica más común de hiponatremia, sobre todo en mujeres ancianas de bajo peso.', why: ['No hay datos de neoplasia, y el inicio reciente de la tiazida explica mejor la hiponatremia.', '', 'La polidipsia primaria suele verse en enfermedad psiquiátrica y no coincide con un fármaco nuevo.', 'El hipotiroidismo solo causa hiponatremia cuando es grave, y no hay datos clínicos de él.', 'No hay hiperpigmentación, hiperkalemia ni hipotensión que sugieran Addison; el desencadenante es la tiazida.'], ref: 'Spasovski 2014' }),
    q({ id: 'suprarrenal-11', dif: 3, stem: 'Paciente en crisis suprarrenal a quien después se le quiere hacer prueba de cosintropina. ¿Qué esteroide puedes dar mientras tanto sin interferir con la medición del cortisol?', opts: ['Hidrocortisona', 'Dexametasona', 'Prednisona', 'Metilprednisolona', 'Fludrocortisona'], ans: 1,
      exp: 'La dexametasona no se detecta en los ensayos de cortisol; los demás sí interfieren.', why: ['La hidrocortisona es cortisol y el ensayo la mide, así que invalida la prueba.', '', 'La prednisona se convierte en prednisolona, que tiene reacción cruzada con los inmunoensayos de cortisol.', 'La metilprednisolona presenta reacción cruzada en algunos ensayos de cortisol y puede falsear el resultado.', 'La fludrocortisona solo aporta efecto mineralocorticoide y no trata la crisis suprarrenal.'], ref: 'Endocrine Society 2016' }),
    q({ id: 'suprarrenal-12', dif: 2, stem: 'Paciente con VIH y CD4 de 60 con hipotensión, hiperpigmentación e hiperkalemia. ¿Causas a considerar?', opts: ['Hipoaldosteronismo por diabetes, AINE o heparina', 'CMV, micobacterias, hongos o fármacos', 'Prolactinoma, craneofaringioma o apoplejía hipofisaria', 'Feocromocitoma o paraganglioma', 'Cushing por adenoma o carcinoma suprarrenal'], ans: 1,
      exp: 'En VIH avanzado la suprarrenal se afecta por infecciones oportunistas (CMV es la más común, además de micobacterias y hongos) y por fármacos como ketoconazol o rifampicina.', why: ['El hipoaldosteronismo explica la hiperkalemia, pero con cortisol y ACTH normales no hay hiperpigmentación ni hipotensión.', '', 'Una lesión hipofisaria daría insuficiencia secundaria con ACTH baja, sin hiperpigmentación ni hiperkalemia.', 'El feocromocitoma produce catecolaminas y causa hipertensión, no hipotensión con hiperkalemia.', 'El Cushing suprarrenal es exceso de cortisol con ACTH suprimida: da hipertensión e hipokalemia, sin hiperpigmentación.'], ref: 'Bornstein 2016' }),
    q({ id: 'suprarrenal-13', dif: 2, stem: 'Paciente con hiponatremia de 112 que convulsiona. ¿Tratamiento inmediato?', opts: ['Restricción hídrica a 800 mL/día', 'Bolo de salina al 3 % de 100–150 mL', 'Salina al 0.9 % 1 L en 2 horas y vigilar', 'Furosemida 40 mg IV en bolo', 'Tolvaptán 15 mg VO de inmediato'], ans: 1,
      exp: 'Hiponatremia grave sintomática: bolo de salina al 3 % (100–150 mL, repetible 2 a 3 veces) hasta subir 4–6 mEq/L, sin exceder 8–10 en 24 h.', why: ['La restricción hídrica tarda días en subir el sodio; con convulsiones se necesita corrección inmediata.', '', 'La salina isotónica sube muy poco el sodio y en el SIADH incluso puede bajarlo.', 'La furosemida sola no corrige la hiponatremia grave; solo se asocia cuando hay sobrecarga de volumen.', 'El tolvaptán no está indicado en hiponatremia grave sintomática y su efecto no es inmediato.'], ref: 'Spasovski 2014' }),
    q({ id: 'suprarrenal-14', dif: 1, stem: '¿Qué alteración de laboratorio esperas en la insuficiencia suprarrenal (además de la hiponatremia)?', opts: ['Hiperglucemia y linfopenia', 'Hipoglucemia y eosinofilia', 'Hipokalemia y alcalosis metabólica', 'Policitemia y neutrofilia', 'Hipocalcemia y linfopenia'], ans: 1,
      exp: 'El cortisol es hiperglucemiante y reduce eosinófilos; su falta da hipoglucemia y eosinofilia.', why: ['Hiperglucemia y linfopenia son efectos del exceso de cortisol, como en el Cushing, no de su déficit.', '', 'Hipokalemia con alcalosis es del hiperaldosteronismo; en la insuficiencia primaria hay hiperkalemia y acidosis.', 'El déficit de cortisol se asocia a anemia normocítica, no a policitemia ni neutrofilia.', 'La insuficiencia suprarrenal puede elevar el calcio y causa linfocitosis; la linfopenia es del exceso de cortisol.'], ref: 'Endocrine Society 2016' }),
    q({ id: 'suprarrenal-15', dif: 2, stem: 'Paciente con Na de 110 que se corrigió a 128 en 24 h. ¿Qué haces?', opts: ['No intervenir y medir Na cada 6 h', 'Re-bajar el Na con D5 y desmopresina', 'Salina al 3 % para llegar a 135 mEq/L', 'Fludrocortisona 0.1 mg para retener sodio', 'Hemodiálisis urgente con baño de sodio bajo'], ans: 1,
      exp: 'Sobrecorrección (18 mEq/L en 24 h, por arriba del límite de 8–10): riesgo de desmielinización osmótica; se re-baja el Na con agua libre (D5) y desmopresina.', why: ['Una corrección de 18 mEq/L en 24 h supera el límite seguro; esperar aumenta el riesgo de desmielinización.', '', 'Subir más el sodio empeora la sobrecorrección y el riesgo de desmielinización osmótica.', 'La fludrocortisona retiene sodio y elevaría aún más la natremia.', 'La hemodiálisis no es el manejo estándar de la sobrecorrección; se usa agua libre con desmopresina.'], ref: 'Adrogué, JAMA 2022' })
  ]
};
