// Tema 9 · Enfermedad ácido-péptica y STDA no variceal (Gastroenterología, semana 3)
const T = { topic: 'stda', subj: 'gastro' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    stda: {
      hook: 'Úlcera = H. pylori o AINE hasta demostrar lo contrario. En el sangrado: reanima, IBP, endoscopia en 24 h y decide según Forrest.',
      anim: 'stda',
      compare: ['duodenal-gastrica'],
      nn: [['gi-bleed-etiology-pathophysiology-clinical-features-diagnosis-treatment', 'GI Bleed'], ['stomach-disorders', 'Stomach Disorders']],
      yt: 'peptic ulcer disease H pylori',
      video: [
        { ch: 'Por qué se forma una úlcera', sc: [
          { v: { k: 'title', t: 'Enfermedad ácido-péptica y STDA', s: 'Tema 9 · Gastroenterología' },
            say: 'Bienvenido a la guardia. Hoy vas a entender por qué se forma una úlcera péptica y cómo se trata Helicobacter pylori. Después vas a manejar, paso a paso, un sangrado de tubo digestivo alto. Es un tema que siempre aparece en el examen.' },
          { v: { k: 'case', t: 'Llega a urgencias', p: { name: 'Armando', age: 59, sex: 'H', skin: '#C08060', hair: '#4A3A2A', gown: '#F2B66D' }, text: 'Albañil con lumbalgia; toma diclofenaco a diario. Hoy, 3 evacuaciones negras y mareo al ponerse de pie.', vit: { FC: '118', PA: '92/58', Hb: '6.8' } },
            say: 'Conoce a Armando, albañil de cincuenta y nueve años. Toma diclofenaco todos los días por dolor de espalda. Hoy tuvo tres evacuaciones negras y se mareó al levantarse. Llega taquicárdico, con presión baja y hemoglobina de seis punto ocho. Antes de tratarlo, entendamos qué le pasó a su estómago.' },
          { v: { k: 'anim', id: 'stda', step: 0 },
            say: 'Tu estómago produce ácido todo el día y, aun así, no se digiere a sí mismo. Lo protege una capa de moco con bicarbonato, sostenida por las prostaglandinas. La úlcera aparece cuando el ácido le gana a esa defensa.' },
          { v: { k: 'anim', id: 'stda', step: 1 },
            say: 'El primer agresor es Helicobacter pylori, un bacilo gramnegativo. Su ureasa convierte la urea en amoníaco, que lo protege del ácido. Inflama la mucosa y la debilita. Además, causa adenocarcinoma gástrico y linfoma MALT.' },
          { v: { k: 'anim', id: 'stda', step: 2 },
            say: 'El segundo agresor son los antiinflamatorios no esteroideos, o AINE, incluida la aspirina. Bloquean la ciclooxigenasa uno y bajan las prostaglandinas. Sin ellas hay menos moco y menos bicarbonato. Eso le pasó a Armando con su diclofenaco.' },
          { v: { k: 'anim', id: 'stda', step: 3 },
            say: 'Cuando el ácido atraviesa la mucosa y llega a la submucosa, ya es una úlcera. Si erosiona un vaso, sangra. Grábatelo: una úlcera es por Helicobacter o por AINE hasta demostrar lo contrario.' }
        ] },
        { ch: 'Duodenal o gástrica', sc: [
          { v: { k: 'vs', cmp: 'duodenal-gastrica', rows: [1, 3, 4] },
            say: 'La úlcera duodenal es la más común. Su dolor mejora al comer y regresa en ayuno o de noche. La gástrica empeora con la comida y hace bajar de peso. Y lo más importante: la úlcera gástrica puede ser un cáncer ulcerado. Por eso siempre se biopsia y se confirma que cicatrizó.' },
          { v: { k: 'mech', t: 'Gastrinoma: ácido sin freno',
              nodes: [{ id: 'men', l: 'MEN1', ic: 'dna', at: [0, 0] }, { id: 'ca', l: 'Calcio alto', ic: 'ca', st: 'up', at: [1, 0] },
                { id: 'tum', l: 'Gastrinoma', ic: 'cell', st: 'bad', at: [0, 1] }, { id: 'gas', l: 'Gastrina', ic: 'hormone', st: 'up', at: [1, 1] },
                { id: 'aci', l: 'Ácido', ic: 'acid', st: 'up', at: [2, 1] }, { id: 'dia', l: 'Diarrea', ic: 'gut', st: 'bad', at: [1, 2] },
                { id: 'ulc', l: 'Úlceras múlt.', ic: 'stomach', st: 'bad', at: [2, 2] }],
              links: [['men', 'tum'], ['men', 'ca'], ['tum', 'gas'], ['gas', 'aci'], ['aci', 'ulc'], ['aci', 'dia']],
              beats: ['tum', 'gas', 'aci', 'ulc', 'dia', ['men', 'ca']],
              at: [0, 1, 2, 3, 4, 5] },
            say: 'A veces la úlcera la causa un tumor que fabrica gastrina: el gastrinoma, o síndrome de Zollinger-Ellison. La gastrina, sin freno, estimula a las células parietales todo el día. El estómago produce ácido sin parar. Por eso las úlceras son múltiples, no ceden con la dosis habitual de inhibidor de bomba y llegan hasta el yeyuno. El exceso de ácido llega al intestino, daña la mucosa y apaga la lipasa del páncreas: por eso hay diarrea. Si además hay hipercalcemia, piensa en neoplasia endocrina múltiple tipo uno. Pide gastrina en ayuno, sin inhibidor de bomba, y la prueba de secretina, que en el gastrinoma sube la gastrina en vez de bajarla.' }
        ] },
        { ch: 'Helicobacter y AINE', sc: [
          { v: { k: 'list', t: 'Cómo buscar H. pylori', items: ['Sin endoscopia: aliento con urea o antígeno fecal', 'Con endoscopia: ureasa rápida o histología', 'Antes: sin IBP 2 sem; sin antibióticos 4 sem', 'Serología: no distingue infección activa'] },
            say: 'Para buscar Helicobacter sin endoscopia, usa la prueba de aliento con urea o el antígeno en heces. Si ya hay endoscopia, la prueba rápida de ureasa o la histología. Suspende el inhibidor de bomba dos semanas antes, y los antibióticos o el bismuto cuatro semanas antes, o tendrás falsos negativos. La serología no distingue una infección activa de una pasada.' },
          { v: { k: 'predict', q: 'Armando lleva 1 semana con omeprazol y su prueba de aliento sale negativa. ¿Descartaste H. pylori?', opts: ['Sí, ya lo descartaste', 'No, puede ser falso'], a: 1,
              then: { k: 'mech', t: 'Prueba de aliento: cómo se vuelve positiva',
                nodes: [{ id: 'urea', l: 'Urea marcada', ic: 'pill' }, { id: 'hp', l: 'Ureasa de Hp', ic: 'bacteria' },
                  { id: 'co2', l: 'CO2 marcado', ic: 'co2' }, { id: 'ali', l: 'Aliento +', ic: 'lung' }],
                links: [['urea', 'hp'], ['hp', 'co2'], ['co2', 'ali']],
                beats: ['urea', 'hp', ['co2', 'ali']],
                block: { at: 'hp', by: 'Omeprazol', ic: 'pill' },
                at: [0, 2, 3, 4] } },
            say: 'Predice. Armando lleva una semana con omeprazol y su prueba de aliento sale negativa. ¿Ya descartaste Helicobacter?',
            exp: 'No: puede ser un falso negativo. En la prueba, Armando toma urea marcada. Si tiene Helicobacter, su ureasa rompe esa urea, igual que la rompe para protegerse del ácido. Se libera dióxido de carbono marcado, que Armando exhala: la prueba sale positiva. Pero el omeprazol reduce las bacterias y su ureasa: por eso se suspende dos semanas antes de la prueba.' },
          { v: { k: 'list', t: 'Primera línea en México · 14 días', items: ['IBP dos veces al día', 'Subcitrato de bismuto', 'Tetraciclina', 'Metronidazol', 'Triple con claritromicina: solo si es sensible'] },
            say: 'En México hay mucha resistencia a la claritromicina. Por eso la primera línea es la terapia cuádruple con bismuto por catorce días: inhibidor de bomba, bismuto, tetraciclina y metronidazol. La triple con claritromicina solo se usa si sabes que la cepa es sensible.' },
          { v: { k: 'quiz', q: 'Armando terminó la cuádruple hace 1 mes. ¿Cómo confirmas la curación?', opts: ['Serología para H. pylori', 'Aliento o antígeno fecal'], a: 1 },
            say: 'Pausa. Armando terminó su tratamiento hace un mes. ¿Cómo confirmas que se curó?',
            exp: 'Con prueba de aliento o antígeno fecal, al menos cuatro semanas después de terminar y sin inhibidor de bomba las dos semanas previas. La serología se queda positiva por meses, así que no sirve para confirmar la curación.' },
          { v: { k: 'list', t: 'AINE: a quién proteger', items: ['Edad >65 años o úlcera previa', 'Dosis altas o dos AINE juntos', 'Con anticoagulante, esteroide o ISRS', 'Protección: IBP (o misoprostol)', 'Muy alto riesgo: celecoxib + IBP'] },
            say: 'Con los AINE, el riesgo de úlcera sube después de los sesenta y cinco años y con una úlcera previa. También con dosis altas, o si se combinan con anticoagulantes, esteroides o antidepresivos inhibidores de recaptura de serotonina. A ellos los proteges con inhibidor de bomba. En muy alto riesgo, celecoxib más inhibidor de bomba. Y antes de un AINE crónico, busca y erradica Helicobacter.' }
        ] },
        { ch: 'Sangrado digestivo alto', sc: [
          { v: { k: 'flow', t: 'Primeras horas', steps: ['2 vías gruesas y cristaloides', 'Transfundir si Hb <7 g/dL', 'IBP IV en bolo', 'Eritromicina IV antes de endoscopia', 'Endoscopia en ≤24 h'] },
            say: 'Volvamos con Armando. Melena, hematemesis o posos de café te hablan de un sangrado alto. Primero se reanima: dos vías periféricas gruesas y cristaloides. Luego, inhibidor de bomba intravenoso en bolo. Eritromicina intravenosa de treinta a ciento veinte minutos antes de la endoscopia, para vaciar el estómago de sangre. Y endoscopia en las primeras veinticuatro horas, ya estable.' },
          { v: { k: 'range', t: 'Hemoglobina: ¿transfundir?', unit: 'g/dL', min: 4, max: 12,
              bands: [[7, 'Transfundir', 'bad', 1], [8, 'Solo si cardiópata', 'warn', 1], [12, 'No transfundir', 'ok']],
              stops: [9.5, 7.5, 6.8] },
            say: 'La transfusión es restrictiva: con hemoglobina mayor de ocho no se transfunde, porque transfundir de más aumenta el resangrado. Entre siete y ocho, solo se transfunde si hay enfermedad cardiovascular. Por debajo de siete gramos por decilitro se transfunde a todos, como a Armando, con seis punto ocho.' },
          { v: { k: 'list', t: 'Glasgow-Blatchford', items: ['BUN y hemoglobina', 'Presión sistólica y frecuencia cardiaca', 'Melena o síncope', 'Hepatopatía o insuficiencia cardiaca', '0–1 puntos: manejo ambulatorio'] },
            say: 'Para decidir quién se puede ir a casa, usa la escala de Glasgow-Blatchford. Suma el nitrógeno ureico, la hemoglobina, la presión sistólica y la frecuencia cardiaca. También la melena, el síncope, la hepatopatía y la insuficiencia cardiaca. Con cero o un punto, el riesgo es muy bajo y puede manejarse de forma ambulatoria.' },
          { v: { k: 'tip', kind: 'trap', t: 'Nada de ácido tranexámico (HALT-IT) ni sonda nasogástrica de rutina. Endoscopia en <6 h no reduce la mortalidad: primero reanima.' },
            say: 'Cuidado con estas trampas. El ácido tranexámico no reduce la mortalidad y aumenta las trombosis venosas, según el estudio HALT-IT. La sonda nasogástrica no se pone de rutina. Y hacer la endoscopia antes de seis horas no reduce la mortalidad: primero se reanima.' }
        ] },
        { ch: 'Forrest: qué hacer en la endoscopia', sc: [
          { v: { k: 'mnemo', t: 'Forrest: “1 sangra, 2 avisa, 3 limpia”', d: 'I: sangrado activo (Ia chorro, Ib capa). II: estigmas (IIa vaso visible, IIb coágulo, IIc base pigmentada). III: base limpia.' },
            say: 'En la endoscopia, la úlcera se clasifica con Forrest. Recuerda: uno sangra, dos avisa, tres limpia. Forrest uno es sangrado activo, en chorro o en capa. Forrest dos son estigmas que avisan: vaso visible, coágulo adherido o base pigmentada. Forrest tres es base limpia.' },
          { v: { k: 'list', t: 'Conducta según Forrest', items: ['Ia, Ib, IIa: terapia endoscópica dual', 'Luego: IBP a dosis altas por 72 h', 'IIb: retirar el coágulo y tratar la base', 'IIc y III: IBP oral, dieta y alta temprana', 'Adrenalina sola: nunca basta'] },
            say: 'Uno A, uno B y dos A son de alto riesgo. Necesitan terapia endoscópica dual: adrenalina más un método térmico o clips. Después, inhibidor de bomba a dosis altas por setenta y dos horas. En el coágulo adherido, se intenta retirarlo y tratar lo que hay debajo. Con base pigmentada o limpia: inhibidor de bomba oral, dieta y alta temprana.' },
          { v: { k: 'quiz', q: 'Úlcera duodenal con vaso visible que no sangra. ¿Qué haces?', opts: ['IBP oral y alta pronto', 'Terapia dual + IBP 72 h', 'Adrenalina sola y alta'], a: 1 },
            say: 'Pausa. En la endoscopia ves una úlcera duodenal con un vaso visible que no está sangrando. ¿Qué haces?',
            exp: 'Es un Forrest dos A, de alto riesgo. Aunque no sangre ahora, puede resangrar. Lleva terapia endoscópica dual y después inhibidor de bomba a dosis altas por setenta y dos horas.' },
          { v: { k: 'list', t: 'Después de la hemostasia', items: ['Resangrado: segunda endoscopia', 'Si falla: embolización por radiología', 'Cirugía: último recurso', 'Aspirina de prevención 2.ª: reanudar pronto', 'AINE: suspender'] },
            say: 'Si vuelve a sangrar, haz una segunda endoscopia. Si falla, embolización por radiología intervencionista, y la cirugía queda como último recurso. Si toma aspirina por un infarto o un stent, no la suspendas para siempre: reanúdala pronto, con inhibidor de bomba. El AINE, en cambio, se suspende.' },
          { v: { k: 'anim', id: 'stda', step: 4 },
            say: 'Los inhibidores de bomba bloquean la bomba de hidrógeno y potasio de la célula parietal, el último paso de la secreción de ácido. Con menos ácido, el coágulo se estabiliza y la úlcera cicatriza. Los antibióticos se encargan de Helicobacter.' }
        ] },
        { ch: 'Complicaciones y trampas', sc: [
          { v: { k: 'organ', t: 'La cara de la úlcera decide la complicación', scale: 1, ids: ['duodenum', 'gastroduodenal-artery', 'pancreatic-head', 'duodenum'],
              ls: ['Bulbo, cara anterior: perfora', 'Cara posterior: sangra', 'Penetra: dolor a la espalda', 'Bulbo cicatrizado: obstruye'] },
            say: 'La complicación más común es el sangrado, pero dónde está la úlcera decide qué complicación da. Una úlcera en la cara anterior del duodeno no tiene nada que la tape: perfora, con dolor súbito, abdomen en tabla y aire libre bajo el diafragma. En la cara posterior pasa la arteria gastroduodenal: si la úlcera la erosiona, el sangrado es masivo. Más atrás está la cabeza del páncreas: si la úlcera penetra ahí, el dolor se va a la espalda. Y si la úlcera cicatriza junto al píloro, lo estrecha: vómito de comida retenida de horas antes.' },
          { v: { k: 'predict', q: 'Si una úlcera estrechara el píloro de Armando y vomitara por días, ¿cómo saldrían su pH y su potasio?', opts: ['Ácido, potasio alto', 'Alcalino, potasio bajo', 'Alcalino, potasio alto', 'Ácido, potasio bajo'], a: 1,
              then: { k: 'mech', t: 'Vómito pilórico: alcalosis e hipokalemia',
                nodes: [{ id: 'vom', l: 'Vómito', ic: 'stomach', at: [0, 0] }, { id: 'hcl', l: 'Pierde HCl', ic: 'acid', st: 'down', at: [1, 0] },
                  { id: 'alc', l: 'Alcalosis', ic: 'gauge', st: 'bad', at: [2, 0] }, { id: 'vol', l: 'Pierde volumen', ic: 'fluid', st: 'down', at: [0, 1] },
                  { id: 'ald', l: 'Aldosterona', ic: 'adrenal', st: 'up', at: [1, 1] }, { id: 'k', l: 'Potasio bajo', ic: 'k', st: 'down', at: [2, 1] }],
                links: [['vom', 'hcl'], ['hcl', 'alc'], ['vom', 'vol'], ['vol', 'ald'], ['ald', 'k']],
                beats: ['vom', 'hcl', 'alc', ['vol', 'ald'], 'k'], at: [0, 2, 3, 4, 5] } },
            say: 'Predice. Si una úlcera estrechara el píloro de Armando y vomitara durante días, ¿cómo saldrían su pH y su potasio?',
            exp: 'Alcalino y con potasio bajo. Con cada vómito, Armando perdería el jugo del estómago. Ese jugo es ácido clorhídrico: se van hidrógeno y cloro. Sin ese ácido le sobra bicarbonato: alcalosis metabólica con cloro bajo. Además pierde agua y sal, y el cuerpo responde con aldosterona. La aldosterona guarda sodio en el riñón a cambio de soltar potasio por la orina: por eso baja el potasio.' },
          { v: { k: 'quiz', q: 'Toma naproxeno. Dolor súbito, abdomen en tabla y aire bajo el diafragma. ¿Qué sigue?', opts: ['Endoscopia urgente', 'Cirugía urgente'], a: 1 },
            say: 'Pausa. Una mujer que toma naproxeno llega con dolor epigástrico súbito, abdomen en tabla y aire bajo el diafragma. ¿Qué sigue?',
            exp: 'Cirugía urgente, con reanimación, inhibidor de bomba intravenoso y antibióticos. La endoscopia está contraindicada en una perforación, porque el aire que se insufla la empeora.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Úlcera = H. pylori o AINE. En el STDA: reanima, IBP IV, endoscopia en ≤24 h y trata Ia, Ib y IIa. Confirma la erradicación con aliento o antígeno fecal.' },
            say: 'La perla para el examen: toda úlcera es por Helicobacter o por AINE hasta demostrar lo contrario. En el sangrado, reanima, da inhibidor de bomba, haz endoscopia en veinticuatro horas y trata los Forrest de alto riesgo. Ahora ve a las preguntas del tema y ponte a prueba.' }
        ] }
      ],
      sections: [
        { h: 'Úlcera péptica', html: `
<ul>
<li><b>Causas</b>: <i>H. pylori</i> y AINE/aspirina (la gran mayoría); también estrés en terapia intensiva, tabaco, Zollinger-Ellison, cáncer.</li>
<li><b>Duodenal</b>: más frecuente; el dolor mejora al comer y regresa 2–3 h después o de noche.</li>
<li><b>Gástrica</b>: el dolor empeora al comer, hay pérdida de peso; se biopsia siempre (cáncer) y se confirma su cicatrización.</li>
<li><b>Zollinger-Ellison</b> (gastrinoma): úlceras múltiples, refractarias o más allá del duodeno, diarrea. Gastrina en ayuno alta (sin IBP) y prueba de secretina. Asociado a MEN1.</li>
<li><b>AINE</b>: inhiben la COX-1 → menos prostaglandinas protectoras. Riesgo mayor con edad &gt;65, úlcera previa, dosis altas, anticoagulantes, esteroides o ISRS. Prevención: IBP (o misoprostol); en muy alto riesgo, celecoxib + IBP. Erradica <i>H. pylori</i> antes de un AINE crónico.</li>
</ul>` },
        { h: 'Helicobacter pylori', html: `
<ul>
<li>Bacilo gramnegativo con ureasa. Causa gastritis, úlcera, adenocarcinoma gástrico y linfoma MALT.</li>
<li><b>Diagnóstico sin endoscopia</b>: prueba de aliento con urea o antígeno en heces (suspender IBP 2 semanas y antibióticos o bismuto 4 semanas antes). <b>Con endoscopia</b>: prueba rápida de ureasa, histología, cultivo. La serología no distingue infección activa: no sirve para confirmar curación.</li>
<li><b>Tratamiento de primera línea</b>: <b>cuádruple con bismuto por 14 días</b> (IBP + bismuto + tetraciclina + metronidazol), sobre todo donde hay resistencia a claritromicina, como en México.</li>
<li>Triple con claritromicina solo si se sabe que la cepa es sensible. Alternativas: vonoprazán + amoxicilina, o esquemas con rifabutina.</li>
<li><b>Confirmar erradicación</b> ≥4 semanas después del tratamiento (aliento o antígeno fecal), sin IBP 2 semanas antes.</li>
</ul>` },
        { h: 'Complicaciones de la úlcera', html: `
<ul>
<li><b>Sangrado</b>: la más común. Una úlcera duodenal posterior puede erosionar la arteria gastroduodenal.</li>
<li><b>Perforación</b>: dolor súbito intenso, abdomen en tabla, aire libre subdiafragmático en Rx de tórax de pie → cirugía.</li>
<li><b>Obstrucción pilórica</b>: vómito de alimento no digerido, chapoteo gástrico, alcalosis metabólica hipoclorémica e hipokalémica.</li>
<li><b>Penetración</b> a páncreas: dolor que se irradia a la espalda y amilasa alta.</li>
</ul>` },
        { h: 'Sangrado de tubo digestivo alto no variceal', html: `
<ul>
<li>Hematemesis, “posos de café”, melena; BUN/Cr &gt;30 sugiere origen alto.</li>
<li><b>Reanimación</b>: dos vías gruesas, cristaloides, transfundir con Hb &lt;7 (≈8 con enfermedad cardiovascular).</li>
<li><b>Glasgow-Blatchford</b> (BUN, Hb, PAS, FC, melena, síncope, hepatopatía e insuficiencia cardiaca) 0–1: puede manejarse de forma ambulatoria. Calculadora en Más → Calculadoras.</li>
<li><b>IBP IV</b> (bolo y dosis altas), <b>eritromicina IV</b> 30–120 min antes de la endoscopia para vaciar el estómago.</li>
<li><b>Endoscopia en ≤24 h</b> tras reanimar (hacerla en &lt;6 h no reduce la mortalidad).</li>
<li>No uses sonda nasogástrica de rutina ni ácido tranexámico (HALT-IT).</li>
</ul>
<div class="tablewrap"><table class="mini">
<tr><th>Forrest</th><th>Hallazgo</th><th>Riesgo</th><th>Conducta</th></tr>
<tr><td>Ia</td><td>Sangrado en chorro</td><td>Alto</td><td rowspan="3">Terapia endoscópica dual (adrenalina + térmica o clips) + IBP a dosis altas 72 h</td></tr>
<tr><td>Ib</td><td>Sangrado en capa</td><td>Alto</td></tr>
<tr><td>IIa</td><td>Vaso visible</td><td>Alto</td></tr>
<tr><td>IIb</td><td>Coágulo adherido</td><td>Intermedio</td><td>Remover el coágulo y tratar lo que haya debajo</td></tr>
<tr><td>IIc</td><td>Base pigmentada</td><td>Bajo</td><td rowspan="2">IBP oral, dieta temprana, alta pronto</td></tr>
<tr><td>III</td><td>Base limpia</td><td>Bajo</td></tr>
</table></div>
<ul>
<li>La adrenalina sola no basta: siempre combinada.</li>
<li><b>Resangrado</b>: segunda endoscopia; si falla, embolización por radiología intervencionista; cirugía si no hay otra opción.</li>
<li><b>Aspirina en prevención secundaria</b>: reanudarla pronto (de inmediato si la úlcera es de bajo riesgo; hacia el día 3 si fue de alto riesgo), con IBP. Los AINE se suspenden.</li>
<li>Otras causas: Mallory-Weiss (desgarro tras vómito, se autolimita), Boerhaave (perforación esofágica: dolor torácico, enfisema, mediastinitis).</li>
</ul>` },
        { h: 'Diagnóstico diferencial del STDA', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Causa</th><th>Pista</th><th>Conducta clave</th></tr>
<tr><td>Úlcera péptica</td><td>AINE o <i>H. pylori</i>; dolor epigástrico. La causa más común</td><td>IBP IV, endoscopia ≤24 h, Forrest</td></tr>
<tr><td>Várices esofágicas o gástricas</td><td>Cirrosis: ascitis, ictericia, arañas vasculares, plaquetas bajas</td><td>Vasoactivo (octreotida o terlipresina) + ceftriaxona antes de la endoscopia; ligadura en ≤12 h</td></tr>
<tr><td>Mallory-Weiss</td><td>Arcadas o vómito intenso previo (alcohol)</td><td>Suele autolimitarse; terapia endoscópica si sangra activamente</td></tr>
<tr><td>Esofagitis erosiva</td><td>ERGE de larga evolución; sangrado leve</td><td>IBP</td></tr>
<tr><td>Lesión de Dieulafoy</td><td>Arteria submucosa aberrante sin úlcera; sangrado masivo e intermitente</td><td>Terapia endoscópica (clips o ligadura)</td></tr>
<tr><td>Cáncer gástrico</td><td>Pérdida de peso, saciedad temprana, anemia crónica</td><td>Biopsia</td></tr>
<tr><td>Fístula aortoentérica</td><td>Injerto aórtico previo; “sangrado heraldo” pequeño</td><td>Angio-TC urgente y cirugía</td></tr>
</table></div>
<ul>
<li><b>¿Alto o bajo?</b> Hematemesis o posos de café = alto. La melena casi siempre es alta. Un BUN/Cr elevado apoya el origen alto (la sangre se digiere y se absorbe). Una hematoquecia masiva con inestabilidad también puede venir del tubo alto.</li>
<li><b>Boerhaave</b>: vómito violento → dolor torácico intenso, enfisema subcutáneo, derrame pleural izquierdo. No es un sangrado grande sino una perforación esofágica: TC o esofagograma con contraste hidrosoluble y cirugía.</li>
<li><b>Heces negras por bismuto o hierro</b>: formadas, sin el olor fétido ni el aspecto alquitranado de la melena, con signos vitales y Hb estables. No es sangrado.</li>
</ul>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Ojo / contraindicación</th></tr>
<tr><td>IBP (omeprazol, pantoprazol, esomeprazol)</td><td>Bloqueo irreversible de la H⁺/K⁺ ATPasa (bomba de protones)</td><td>Uso prolongado: hipomagnesemia, déficit de B12, <i>C. difficile</i>, fracturas (asociación)</td><td>30–60 min antes del desayuno; suspender 2 semanas antes de buscar <i>H. pylori</i></td></tr>
<tr><td>Vonoprazán</td><td>Bloqueador de ácido competitivo con el potasio; efecto rápido, no depende de la comida</td><td>Hipergastrinemia</td><td>Alternativa en esquemas para <i>H. pylori</i> (dual con amoxicilina, ACG 2024)</td></tr>
<tr><td>Bismuto</td><td>Antimicrobiano tópico y citoprotector</td><td>Heces y lengua negras (no es melena)</td><td>Evitar en insuficiencia renal grave</td></tr>
<tr><td>Tetraciclina</td><td>Inhibe la subunidad ribosomal 30S</td><td>Fotosensibilidad, esofagitis por pastilla</td><td>Embarazo y niños &lt;8 años</td></tr>
<tr><td>Metronidazol</td><td>Daña el ADN bacteriano</td><td>Sabor metálico, efecto tipo disulfiram, neuropatía</td><td>No tomar alcohol</td></tr>
<tr><td>Claritromicina</td><td>Macrólido: inhibe la subunidad 50S</td><td>QT largo; interacciones (inhibe CYP3A4)</td><td>Alta resistencia en México: solo si la cepa es sensible</td></tr>
<tr><td>Misoprostol</td><td>Análogo de prostaglandina E1</td><td>Diarrea, cólico</td><td>Embarazo (abortivo)</td></tr>
<tr><td>Eritromicina IV</td><td>Agonista de motilina: vacía el estómago</td><td>QT largo</td><td>Una dosis 30–120 min antes de la endoscopia</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li><b>Dispepsia, &lt;60 años, sin datos de alarma</b> → probar y tratar <i>H. pylori</i> (aliento o antígeno fecal). Con alarma o ≥60 años → endoscopia.</li>
<li><b>Melena + AINE + taquicardia</b> → reanimar, transfundir si Hb &lt;7, IBP IV, eritromicina y endoscopia en ≤24 h. La trampa: endoscopia antes de reanimar, o ácido tranexámico.</li>
<li><b>“Vaso visible” o “sangrado en capa”</b> → terapia endoscópica dual + IBP a dosis altas 72 h. La trampa: adrenalina sola.</li>
<li><b>“¿Cómo confirmas la erradicación?”</b> → aliento o antígeno fecal ≥4 semanas después, sin IBP 2 semanas. La trampa: serología.</li>
<li><b>Úlceras múltiples o en yeyuno + diarrea (+ hipercalcemia)</b> → gastrinoma (MEN1): gastrina en ayuno y prueba de secretina.</li>
<li><b>Cirrótico con hematemesis</b> → asume várices: vasoactivo + ceftriaxona y endoscopia en ≤12 h.</li>
</ul>` }
      ],
      mnemo: { t: 'Forrest: “1 sangra, 2 avisa, 3 limpia”', d: 'Forrest I: sangrado activo (a chorro o en capa). Forrest II: estigmas que avisan (vaso visible, coágulo, base pigmentada). Forrest III: base limpia. Ia, Ib y IIa se tratan con terapia endoscópica dual.' },
      pearl: 'Para confirmar la erradicación de H. pylori pide prueba de aliento o antígeno fecal ≥4 semanas después, sin IBP las 2 semanas previas. La serología se queda positiva y no sirve.',
      trap: 'Triple esquema con claritromicina por 7 días en México: alta resistencia. La respuesta esperada suele ser la cuádruple con bismuto por 14 días.',
      guide: [
        'Primera línea para H. pylori: ACG 2024 prefiere la cuádruple con bismuto y deja la triple con claritromicina para cepas sensibles. El consenso mexicano también recomienda esquemas cuádruples por la resistencia local. ⚠️ Si tu profesor enseña otra combinación, apréndete esa para el examen.',
        'Momento de la endoscopia: ACG y ESGE coinciden en ≤24 h, después de reanimar. En el sangrado no variceal, la ESGE 2021 no recomienda adelantarla a menos de 12 h porque no mejora los resultados; en el variceal sí se hace en ≤12 h.',
        'Umbral de transfusión: la ESGE 2021 transfunde con Hb ≤7 g/dL (≤8 con enfermedad cardiovascular aguda) y el consenso internacional de 2019 (Barkun) sugiere <8 g/dL. ⚠️ Depende de la guía; todas coinciden en una estrategia restrictiva.'
      ],
      refs: [
        'Laine L, et al. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol 2021.',
        'Chey WD, et al. ACG Clinical Guideline: Treatment of Helicobacter pylori Infection. Am J Gastroenterol 2024.',
        'Gralnek IM, et al. ESGE Guideline: endoscopic diagnosis and management of nonvariceal upper GI hemorrhage. Endoscopy 2021.',
        'Bosques-Padilla FJ, et al. IV consenso mexicano sobre Helicobacter pylori. Rev Gastroenterol Méx 2018.'
      ]
    }
  },

  compares: {
    'duodenal-gastrica': {
      topic: 'stda', a: 'Úlcera duodenal', b: 'Úlcera gástrica',
      rows: [
        ['Frecuencia', 'Más común', 'Menos común'],
        ['Dolor y comida', 'Mejora al comer; duele en ayuno y de noche', 'Empeora al comer'],
        ['Peso', 'Puede subir (come para calmar el dolor)', 'Suele bajar'],
        ['Causa principal', 'H. pylori', 'AINE y H. pylori'],
        ['Riesgo de cáncer', 'Casi nulo', 'Hay que biopsiar siempre'],
        ['Seguimiento', 'Confirmar erradicación de H. pylori', 'Endoscopia de control para confirmar cicatrización'],
        ['Complicación típica', 'Sangrado (arteria gastroduodenal) y perforación', 'Sangrado (arteria gástrica izquierda)']
      ]
    }
  },

  anims: {
    stda: {
      title: 'De H. pylori a la úlcera',
      steps: [
        { cap: '<b>Mucosa protegida.</b> El ácido de las células parietales llena la luz gástrica, pero una capa de moco con bicarbonato (sostenida por las prostaglandinas) protege el epitelio.',
          labels: [[30, 10, 'Ácido (H⁺)'], [80, 52, 'Moco + bicarbonato'], [80, 78, 'Epitelio'], [130, 108, 'Célula parietal']] },
        { cap: '<b>H. pylori.</b> Su ureasa convierte la urea en amoníaco, que lo protege del ácido. Inflama la mucosa y debilita la barrera.',
          labels: [[46, 42, 'H. pylori'], [100, 28, 'Amoníaco'], [80, 78, 'Inflamación']] },
        { cap: '<b>AINE.</b> Bloquean la COX-1 y bajan las prostaglandinas: se produce menos moco y bicarbonato, y la mucosa queda expuesta al ácido.',
          labels: [[40, 104, 'COX-1 ✕'], [80, 52, 'Menos moco']] },
        { cap: '<b>Úlcera.</b> El ácido atraviesa la mucosa y la submucosa. Si alcanza un vaso, sangra: hematemesis o melena.',
          labels: [[80, 66, 'Úlcera'], [80, 104, 'Vaso que sangra']] },
        { cap: '<b>IBP.</b> Bloquean la bomba H⁺/K⁺ ATPasa de la célula parietal, el último paso de la secreción de ácido. La mucosa puede cicatrizar; los antibióticos eliminan a H. pylori.',
          labels: [[130, 108, 'Bomba H⁺/K⁺ ✕'], [30, 10, 'Menos ácido']] }
      ]
    }
  },

  cards: [
    ['Causas principales de úlcera péptica', 'H. pylori y AINE/aspirina'],
    ['Dolor que mejora al comer', 'Úlcera duodenal'],
    ['Úlcera gástrica: qué hacer siempre', 'Biopsiar (cáncer) y confirmar cicatrización'],
    ['Primera línea para H. pylori en México', 'Cuádruple con bismuto 14 días: IBP + bismuto + tetraciclina + metronidazol'],
    ['Confirmar erradicación', 'Aliento o antígeno fecal ≥4 semanas después, sin IBP 2 semanas antes'],
    ['¿Sirve la serología para confirmar curación?', 'No: se queda positiva'],
    ['Úlceras múltiples, refractarias, diarrea', 'Zollinger-Ellison: gastrina en ayuno + prueba de secretina; MEN1'],
    ['Aire libre subdiafragmático', 'Úlcera perforada: cirugía'],
    ['Vómito + alcalosis hipoclorémica e hipokalémica', 'Obstrucción pilórica'],
    ['Glasgow-Blatchford 0–1', 'Manejo ambulatorio posible'],
    ['Antes de la endoscopia en STDA', 'Eritromicina IV 30–120 min antes'],
    ['Forrest de alto riesgo', 'Ia (chorro), Ib (capa), IIa (vaso visible): terapia dual + IBP dosis altas 72 h'],
    ['Resangrado tras terapia endoscópica', 'Segunda endoscopia; si falla, embolización'],
    ['Aspirina en prevención secundaria tras un sangrado', 'Reanudar pronto (día 3 en úlcera de alto riesgo) con IBP'],
    ['Heces negras con bismuto, Hb y signos vitales normales', 'Efecto del bismuto, no melena: completar el esquema'],
    ['H. pylori y alergia a la penicilina', 'Cuádruple con bismuto (no lleva amoxicilina)'],
    ['Variables de Glasgow-Blatchford', 'BUN, Hb, PAS, FC, melena, síncope, hepatopatía e insuficiencia cardiaca'],
    ['Úlcera en la cara posterior del bulbo duodenal que sangra masivamente', 'Arteria gastroduodenal'],
    ['STDA en un paciente con cirrosis', 'Vasoactivo (octreotida o terlipresina) + ceftriaxona; endoscopia en ≤12 h con ligadura']
  ],

  questions: [
    q({ id: 'stda-01', dif: 1,
      stem: 'Hombre de 38 años con úlcera duodenal y biopsia positiva para H. pylori en Monterrey. Sin alergias. ¿Esquema de primera línea más apropiado?',
      opts: ['IBP + claritromicina + amoxicilina por 7 días', 'IBP + bismuto + tetraciclina + metronidazol por 14 días', 'IBP a dosis doble por 8 semanas, sin agregar antibióticos', 'IBP + amoxicilina + levofloxacino por 10 días', 'Amoxicilina + metronidazol por 7 días, sin IBP'],
      ans: 1,
      exp: 'Con alta resistencia a claritromicina (como en México), la primera línea es la cuádruple con bismuto por 14 días. Después se confirma la erradicación.',
      why: ['La triple con claritromicina solo se usa con sensibilidad confirmada, por la alta resistencia en México, y 7 días es insuficiente.', '', 'Cicatriza la úlcera, pero no erradica H. pylori, así que la úlcera recurre al suspender el IBP.', 'La triple con levofloxacino es un esquema de rescate de segunda línea, no el tratamiento inicial.', 'Sin supresión ácida los antibióticos pierden eficacia; ningún esquema recomendado omite el IBP o el vonoprazán.'],
      ref: 'ACG 2024 H. pylori · consenso mexicano 2018' }),

    q({ id: 'stda-02', dif: 1,
      stem: 'Mujer de 45 años que terminó el tratamiento de erradicación de H. pylori. ¿Cómo y cuándo confirmas la curación?',
      opts: ['Serología IgG a las 4 semanas, sin suspender el IBP', 'Prueba de aliento a las ≥4 semanas, sin IBP en las 2 previas', 'Endoscopia con biopsia al día siguiente de terminar el esquema', 'Prueba de aliento al día siguiente, aunque siga con IBP', 'Antígeno fecal a la semana, sin suspender el IBP'],
      ans: 1,
      exp: 'Se confirma siempre: prueba de aliento o antígeno fecal ≥4 semanas después de terminar los antibióticos, y sin IBP 2 semanas antes (falsos negativos).',
      why: ['La serología IgG sigue positiva meses o años tras la curación; sirve para el diagnóstico inicial, no para control.', '', 'La endoscopia se repite solo si hay otra indicación, y tan pronto tras los antibióticos da falsos negativos.', 'Tan pronto y con IBP la bacteria está suprimida y da falsos negativos; se esperan ≥4 semanas sin IBP.', 'El antígeno fecal es válido, pero a la semana de terminar y con IBP da falsos negativos.'],
      ref: 'ACG 2024 H. pylori' }),

    q({ id: 'stda-03', dif: 2,
      stem: 'Hombre de 55 años con pérdida de peso, dolor epigástrico que empeora al comer y una úlcera gástrica de 2 cm en la endoscopia. ¿Qué es indispensable?',
      opts: ['IBP a doble dosis por 8 semanas y prueba de aliento sin biopsias', 'Biopsias y endoscopia de control a las 8–12 semanas', 'Gastrectomía parcial urgente y estudio de la pieza', 'TC de abdomen y CEA, sin endoscopia', 'Biopsia solo si la úlcera persiste a las 8 semanas'],
      ans: 1,
      exp: 'Toda úlcera gástrica puede ser un adenocarcinoma ulcerado: se biopsia y se repite la endoscopia (8–12 semanas) para confirmar que cicatrizó.',
      why: ['Toda úlcera gástrica puede ser un adenocarcinoma ulcerado; tratarla sin biopsiar retrasa el diagnóstico de cáncer.', '', 'No hay perforación, obstrucción ni sangrado refractario; no se opera sin un diagnóstico histológico.', 'La TC estadifica un cáncer ya diagnosticado, pero no sustituye a la biopsia, y el CEA no hace el diagnóstico.', 'Esperar 8 semanas para biopsiar retrasa el diagnóstico; las biopsias se toman desde la primera endoscopia.'],
      ref: 'ACG 2021 · ASGE' }),

    q({ id: 'stda-04', dif: 2,
      stem: 'Hombre de 42 años con úlceras múltiples en duodeno y yeyuno que no cicatrizan con IBP, diarrea crónica e hipercalcemia. H. pylori negativo, sin AINE. ¿Qué estudio pides?',
      opts: ['Gastrina en ayuno (sin IBP) y prueba de secretina', 'Cortisol libre en orina de 24 h y ACTH', 'Cromogranina A sérica y 5-HIAA urinario', 'Prueba de aliento con urea, suspendiendo el IBP 2 semanas', 'Elastasa fecal y grasa en heces de 72 h'],
      ans: 0,
      exp: 'Úlceras múltiples, refractarias y distales + diarrea = gastrinoma (Zollinger-Ellison). La hipercalcemia sugiere hiperparatiroidismo: MEN1. Gastrina en ayuno muy alta con pH gástrico ácido y prueba de secretina positiva.',
      why: ['', 'El síndrome de Cushing no explica la diarrea crónica, las úlceras yeyunales refractarias al IBP ni la hipercalcemia.', 'El 5-HIAA busca un tumor carcinoide, que da diarrea y rubor, no úlceras múltiples por hipersecreción ácida.', 'H. pylori ya resultó negativo; las úlceras distales y refractarias apuntan a hipersecreción por gastrinoma.', 'Evalúa insuficiencia pancreática; aquí la diarrea se debe al exceso de ácido que inactiva la lipasa en el intestino.'],
      ref: 'NANETS · ENETS gastrinoma' }),

    q({ id: 'stda-05', dif: 1,
      stem: 'Mujer de 70 años que toma naproxeno diario. Presenta dolor epigástrico súbito e intenso, abdomen rígido y FC 118. La Rx de tórax de pie muestra aire bajo el diafragma. ¿Conducta?',
      opts: ['IBP IV, sonda nasogástrica y observación 24 h', 'Endoscopia urgente para localizar y cerrar la úlcera', 'Cirugía urgente, con reanimación y antibióticos', 'TC con contraste oral antes de decidir cualquier conducta', 'Suspender el naproxeno, IBP oral y alta con cita'],
      ans: 2,
      exp: 'Neumoperitoneo + peritonitis = úlcera perforada: reanimación, IBP IV, antibióticos y cirugía urgente (cierre con parche de epiplón).',
      why: ['El manejo no quirúrgico se reserva para perforaciones selladas en pacientes estables; ella tiene peritonitis y taquicardia.', 'La insuflación de aire durante la endoscopia agranda la fuga y empeora el neumoperitoneo.', '', 'El aire libre bajo el diafragma ya confirma la perforación; la TC solo retrasa la cirugía.', 'Una perforación con peritonitis es una emergencia quirúrgica; darla de alta aumenta la mortalidad.'],
      ref: 'WSES perforated peptic ulcer 2020' }),

    q({ id: 'stda-06', dif: 2,
      stem: 'Hombre de 58 años con antecedentes de úlcera duodenal. Vómito de alimento ingerido el día anterior, chapoteo gástrico. Gasometría: pH 7.52, HCO₃ 36, Cl 88, K 2.9. ¿Diagnóstico?',
      opts: ['Úlcera duodenal perforada', 'Estenosis pilórica por úlcera péptica', 'Gastroparesia por neuropatía autonómica', 'Pancreatitis aguda con íleo paralítico secundario', 'Bulimia con vómito autoinducido'],
      ans: 1,
      exp: 'La cicatrización repetida de una úlcera pilórica o duodenal estenosa el píloro. El vómito pierde HCl: alcalosis metabólica hipoclorémica e hipokalémica. Se repone con solución salina y potasio, sonda, IBP y dilatación endoscópica o cirugía.',
      why: ['La perforación daría dolor súbito, abdomen rígido y neumoperitoneo, no vómito de comida retenida.', '', 'Puede dar retención gástrica, pero no hay diabetes y sí antecedente de úlcera cercana al píloro.', 'Daría dolor epigástrico con lipasa elevada; no explica el vómito de alimento del día anterior ni el chapoteo.', 'También causa alcalosis hipoclorémica, pero no explica el chapoteo ni el vómito de comida retenida de un día.'],
      ref: 'ACG' }),

    q({ id: 'stda-07', dif: 2,
      stem: 'Endoscopia en un paciente con melena: úlcera duodenal con sangrado activo en chorro. ¿Qué haces?',
      opts: ['Adrenalina sola, e IBP IV en bolo por 72 h', 'Adrenalina más clips o térmica, e IBP IV por 72 h', 'Ligadura con bandas más octreotida IV por 5 días', 'Embolización arterial más IBP IV, sin terapia endoscópica', 'Ácido tranexámico IV e IBP oral, sin terapia endoscópica'],
      ans: 1,
      exp: 'Forrest Ia (chorro) es alto riesgo: terapia endoscópica dual y luego IBP a dosis altas por 72 h. La adrenalina sola tiene más resangrado.',
      why: ['La adrenalina sola tiene más resangrado; siempre se combina con un segundo método térmico o mecánico.', '', 'Es el manejo de la hemorragia variceal; una úlcera péptica sangrante necesita hemostasia endoscópica de la úlcera y supresión ácida.', 'La embolización se reserva para cuando falla la hemostasia endoscópica, que siempre se intenta primero en una úlcera Forrest Ia.', 'El ácido tranexámico no reduce la mortalidad y aumenta las trombosis (HALT-IT); no sustituye la hemostasia endoscópica.'],
      ref: 'ACG 2021 · ESGE 2021' }),

    q({ id: 'stda-08', dif: 1,
      stem: 'Mujer de 46 años con melena. Hemodinámicamente estable, Hb estable de 12.6. Endoscopia: úlcera duodenal con base limpia. ¿Conducta?',
      opts: ['Terapia endoscópica dual e IBP IV por 72 h', 'IBP oral, dieta temprana y alta pronto', 'Ayuno, IBP IV en infusión y segunda endoscopia', 'Hospitalizar 72 h con IBP IV en bolo', 'Ingreso a terapia intensiva y transfusión'],
      ans: 1,
      exp: 'Forrest III (base limpia) tiene muy bajo riesgo de resangrado: no requiere terapia endoscópica. IBP oral, iniciar dieta y alta temprana; erradicar H. pylori si está presente.',
      why: ['La base limpia (Forrest III) no tiene estigmas de alto riesgo; la terapia endoscópica no aporta beneficio.', '', 'La segunda endoscopia programada no se recomienda de rutina, y menos en una úlcera de bajo riesgo.', 'El IBP IV por 72 h es para úlceras de alto riesgo tratadas endoscópicamente, no para una base limpia.', 'Está estable y con Hb de 12.6; no hay indicación de terapia intensiva ni de transfundir.'],
      ref: 'ACG 2021' }),

    q({ id: 'stda-09', dif: 2,
      stem: 'Hombre de 66 años con hematemesis. Antes de la endoscopia, ¿qué medicamento mejora la visibilidad y reduce la necesidad de repetirla?',
      opts: ['Metoclopramida IV', 'Eritromicina IV', 'Octreotida IV', 'Vitamina K IV', 'Ácido tranexámico IV'],
      ans: 1,
      exp: 'La eritromicina IV (agonista de motilina) 30–120 min antes vacía el estómago de sangre y coágulos, mejora la visibilidad y reduce la segunda endoscopia.',
      why: ['Es procinético, pero tiene menos evidencia; las guías recomiendan la eritromicina antes de la endoscopia.', '', 'Reduce el flujo esplácnico en el sangrado variceal; no vacía el estómago de sangre ni de coágulos.', 'Solo corrige la coagulopatía por déficit de vitamina K y no mejora la visibilidad endoscópica.', 'No reduce la mortalidad y aumenta las trombosis (HALT-IT); tampoco limpia el estómago.'],
      ref: 'ACG 2021' }),

    q({ id: 'stda-10', dif: 1,
      stem: 'Hombre de 35 años con melena hace 2 días, ya sin sangrado. FC 82, PAS 128, Hb 13.4, BUN 15 mg/dL, sin comorbilidades. ¿Qué indica una puntuación de Glasgow-Blatchford de 1?',
      opts: ['Ingreso a terapia intensiva y endoscopia urgente', 'Alta con endoscopia ambulatoria temprana', 'Hospitalizar y transfundir hasta Hb de 10 g/dL', 'Endoscopia urgente en las primeras 6 h', 'Hospitalizar 48 h en observación con IBP IV'],
      ans: 1,
      exp: 'Glasgow-Blatchford de 0–1 = muy bajo riesgo de necesitar intervención o de morir: se puede egresar y hacer la endoscopia de forma ambulatoria temprana. La escala usa BUN, Hb, PAS, FC, melena, síncope, hepatopatía e insuficiencia cardiaca.',
      why: ['Con un Glasgow-Blatchford de 1 no hay criterio de gravedad; la terapia intensiva es para inestabilidad o choque.', '', 'Su Hb es de 13.4 y la transfusión restrictiva se indica con Hb menor de 7 g/dL.', 'La endoscopia muy temprana, en menos de 6 h, no mejora desenlaces, y menos en un paciente de muy bajo riesgo.', 'Las guías permiten egresar a quien tiene 0 o 1 puntos; hospitalizarlo no mejora su pronóstico.'],
      ref: 'ACG 2021' }),

    q({ id: 'stda-11', dif: 2,
      stem: 'Mujer de 74 años con stent coronario hace 2 años, en aspirina 100 mg. Tuvo sangrado por úlcera Forrest IIa tratada con éxito. ¿Qué haces con la aspirina?',
      opts: ['Suspenderla de forma definitiva y dar solo IBP', 'Reanudarla pronto (hacia el día 3) junto con IBP', 'Cambiarla por clopidogrel solo, sin IBP', 'Reanudarla a los 3 meses, cuando cicatrice la úlcera', 'Agregar clopidogrel a la aspirina, más IBP'],
      ans: 1,
      exp: 'En prevención secundaria, suspender la aspirina aumenta la mortalidad cardiovascular. Tras controlar una úlcera de alto riesgo se reanuda pronto (hacia el día 3; de inmediato si era de bajo riesgo), con IBP de mantenimiento.',
      why: ['En prevención secundaria, suspenderla aumenta los eventos cardiovasculares y la mortalidad más que el riesgo de resangrado.', '', 'El clopidogrel solo resangra más que la aspirina con IBP; cambiar de antiagregante no protege la mucosa.', 'Tres meses sin aspirina con un stent coronario la exponen a eventos isquémicos; se reanuda en días, no en meses.', 'La doble antiagregación aumenta el resangrado; con un stent de hace 2 años basta un solo antiagregante.'],
      ref: 'ESGE 2021 · ACG 2021' }),

    q({ id: 'stda-12', dif: 2,
      stem: 'Hombre de 62 años con úlcera Forrest Ib tratada con clips y adrenalina. A las 36 h vuelve a tener melena y FC 120. ¿Siguiente paso?',
      opts: ['Cirugía con sutura del vaso sangrante', 'Segunda endoscopia con terapia hemostática', 'Embolización transcatéter como primer paso', 'Transfundir y aumentar la dosis de IBP', 'Ácido tranexámico IV y vigilancia'],
      ans: 1,
      exp: 'El resangrado se maneja primero con una segunda endoscopia. Si falla, embolización arterial transcatéter; la cirugía queda como último recurso.',
      why: ['La cirugía queda como último recurso, cuando fallan la segunda endoscopia y la embolización.', '', 'La embolización se reserva para cuando falla la segunda endoscopia; no es el primer paso ante el resangrado.', 'La transfusión repone volumen pero no controla la fuente, y el IBP ya debe estar a dosis altas.', 'No reduce la mortalidad (HALT-IT) y no detiene el sangrado de un vaso en la base de la úlcera.'],
      ref: 'ACG 2021 · ESGE 2021' }),

    q({ id: 'stda-13', dif: 1,
      stem: 'Hombre de 30 años que tras una borrachera presenta varios vómitos y después hematemesis de poco volumen. Estable. ¿Diagnóstico más probable?',
      opts: ['Síndrome de Boerhaave', 'Desgarro de Mallory-Weiss', 'Várices esofágicas por cirrosis alcohólica', 'Esofagitis erosiva por ERGE', 'Lesión de Dieulafoy'],
      ans: 1,
      exp: 'Mallory-Weiss: desgarro de la mucosa en la unión esofagogástrica por arcadas. Suele autolimitarse; la endoscopia confirma y trata si sangra.',
      why: ['Es una perforación transmural con dolor torácico intenso, enfisema subcutáneo y mediastinitis; él está estable.', '', 'No hay datos de cirrosis ni de hipertensión portal, y una borrachera aislada no basta para sospecharlas.', 'Causa pirosis y sangrado crónico leve, no hematemesis justo después de vómitos repetidos.', 'Es una arteria submucosa que sangra de forma masiva sin relación con arcadas; es rara y no encaja aquí.'],
      ref: 'ACG' }),

    q({ id: 'stda-14', dif: 2,
      stem: 'Mujer de 72 años con osteoartritis que necesita un AINE por tiempo prolongado. Tuvo una úlcera sangrante hace 2 años. ¿Estrategia más segura si no hay alternativa al AINE?',
      opts: ['Naproxeno + IBP a doble dosis, y buscar H. pylori', 'Celecoxib + IBP, y buscar H. pylori', 'Ibuprofeno + misoprostol en días alternos', 'Celecoxib solo, sin IBP ni pruebas', 'Diclofenaco + ranitidina a dosis estándar'],
      ans: 1,
      exp: 'Con antecedente de úlcera complicada (muy alto riesgo GI), si se necesita un AINE: COX-2 selectivo + IBP, y erradicar H. pylori si está presente. Considerar primero alternativas sin AINE (tópicos, paracetamol, ejercicio).',
      why: ['Un AINE no selectivo con IBP es para riesgo moderado; con úlcera complicada previa se necesita COX-2 más IBP.', '', 'El misoprostol protege solo a dosis plenas diarias; en días alternos no protege y sí causa diarrea.', 'Con una úlcera sangrante previa el COX-2 solo no basta: el riesgo muy alto exige agregar IBP.', 'Los antagonistas H2 a dosis estándar no previenen la úlcera gástrica por AINE, y el diclofenaco es gastrolesivo.'],
      ref: 'ACG 2009 prevención de úlceras por AINE · ACG 2021' }),

    q({ id: 'stda-15', dif: 1,
      stem: 'Hombre de 40 años con dispepsia, sin datos de alarma, menor de 60 años. ¿Estrategia recomendada?',
      opts: ['Endoscopia con biopsias desde la primera consulta', 'Prueba no invasiva para H. pylori y tratar', 'IBP empírico por 8 semanas sin buscar H. pylori', 'Serología IgG anual hasta los 60 años', 'TC de abdomen y luego procinético'],
      ans: 1,
      exp: 'En dispepsia sin alarma en menores de 60 años, la estrategia “probar y tratar” H. pylori (aliento o antígeno fecal) es costo-efectiva. Si es negativo o persisten síntomas: IBP. Con alarma o ≥60 años: endoscopia.',
      why: ['La endoscopia se reserva para datos de alarma o edad de 60 años o más; este paciente no tiene ninguno.', '', 'En población con alta prevalencia de H. pylori se busca y trata primero; el IBP empírico va si es negativo.', 'La serología no distingue infección actual de pasada y no sirve para seguimiento ni para tamizaje repetido.', 'La dispepsia sin alarma no requiere imagen; la TC no estudia la mucosa ni busca H. pylori.'],
      ref: 'ACG/CAG 2017 dispepsia' }),
    q({ id: 'stda-16', dif: 2,
      stem: 'Hombre de 45 años en el día 5 de terapia cuádruple con bismuto para H. pylori. Consulta porque desde hace 3 días sus heces son negras, formadas y sin olor fétido. FC 74, PA 124/78, Hb 14.2 g/dL (igual que hace 2 semanas). ¿Conducta?',
      opts: ['Endoscopia urgente por sospecha de melena', 'Explicar que es por el bismuto y continuar', 'Cambiar a triple con claritromicina', 'Hospitalizar con IBP IV en infusión', 'Suspender el bismuto y seguir con el resto del esquema'],
      ans: 1,
      exp: 'El bismuto tiñe de negro las heces (y la lengua). La melena es alquitranada, pegajosa y fétida, y se acompaña de datos de sangrado (taquicardia, Hb que baja, BUN alto). Con signos vitales normales y Hb estable, se tranquiliza al paciente y se completa el esquema.',
      why: ['Heces formadas y sin olor fétido, con signos vitales y Hb normales, no son melena sino tinción por bismuto.', '', 'Suspender el esquema reduce la erradicación, y la triple con claritromicina no es buena opción en México.', 'No hay datos de sangrado: FC, PA y Hb son normales y estables, así que no hay nada que tratar.', 'Quitar el bismuto debilita el esquema cuádruple y baja la erradicación; las heces negras son inocuas.'],
      ref: 'ACG 2024 H. pylori' }),

    q({ id: 'stda-17', dif: 2,
      stem: 'Hombre de 56 años con cirrosis por alcohol (ascitis, arañas vasculares, plaquetas 68 000). Llega con hematemesis abundante, FC 116 y PA 94/60. Ya tiene 2 vías gruesas y reanimación con volumen. ¿Qué agregas antes de la endoscopia?',
      opts: ['IBP IV en infusión y endoscopia en 48 h', 'Octreotida + ceftriaxona IV y endoscopia en ≤12 h', 'Propranolol IV + ceftriaxona y endoscopia en ≤12 h', 'Plasma hasta INR <1.5 y endoscopia en ≤12 h', 'Octreotida IV y balón de Sengstaken de inmediato'],
      ans: 1,
      exp: 'En un cirrótico con STDA se asume origen variceal: vasoactivo (octreotida, somatostatina o terlipresina) en cuanto se sospecha, profilaxis antibiótica con ceftriaxona (reduce infecciones, resangrado y mortalidad) y endoscopia en ≤12 h con ligadura. Transfusión restrictiva.',
      why: ['En el cirrótico se asume sangrado variceal: faltan el vasoactivo y el antibiótico, y 48 h es demasiado tarde.', '', 'Los betabloqueadores bajan la presión arterial y se usan en profilaxis, no en el sangrado agudo con hipotensión.', 'Corregir el INR con plasma no reduce el sangrado y aumenta el volumen y la presión portal.', 'El balón es un puente para el sangrado refractario a la endoscopia, y además falta la profilaxis antibiótica.'],
      ref: 'Baveno VII 2022' }),

    q({ id: 'stda-18', dif: 2,
      stem: 'Mujer de 34 años con úlcera duodenal y prueba de aliento positiva para H. pylori. Tuvo anafilaxia con amoxicilina. ¿Esquema más adecuado?',
      opts: ['IBP + amoxicilina + claritromicina por 14 días', 'IBP + bismuto + tetraciclina + metronidazol por 14 días', 'Vonoprazán + amoxicilina a dosis alta por 14 días', 'IBP + levofloxacino + amoxicilina por 10 días', 'IBP + claritromicina + amoxicilina + metronidazol por 14 días'],
      ans: 1,
      exp: 'La cuádruple con bismuto no lleva betalactámicos: es la opción en alergia a la penicilina (y además es la primera línea en México). Los esquemas con amoxicilina están contraindicados por la anafilaxia.',
      why: ['Contiene amoxicilina, contraindicada tras la anafilaxia, y la claritromicina tiene alta resistencia en México.', '', 'Es un esquema dual eficaz, pero la amoxicilina está contraindicada por su anafilaxia.', 'Lleva amoxicilina y es un esquema de rescate con quinolona, no de primera línea.', 'La terapia concomitante incluye amoxicilina, así que está contraindicada por la anafilaxia previa.'],
      ref: 'ACG 2024 H. pylori' }),

    q({ id: 'stda-19', dif: 1,
      stem: 'Hombre de 61 años con hematemesis masiva y choque. La endoscopia muestra una úlcera profunda en la cara posterior del bulbo duodenal con sangrado en chorro. ¿Qué arteria es la responsable más probable?',
      opts: ['Arteria gástrica izquierda', 'Arteria gastroduodenal', 'Arteria esplénica', 'Arteria mesentérica superior', 'Arteria gastroepiploica izquierda'],
      ans: 1,
      exp: 'La arteria gastroduodenal corre detrás de la primera porción del duodeno: las úlceras de la cara posterior del bulbo la erosionan y sangran masivamente. Si la terapia endoscópica falla, se emboliza por radiología intervencionista.',
      why: ['Es la arteria típica de las úlceras de la curvatura menor gástrica, no del bulbo duodenal.', '', 'Puede sangrar por pseudoaneurisma en la pancreatitis, no por una úlcera duodenal posterior.', 'Irriga el intestino delgado y no corre por detrás del bulbo duodenal.', 'Irriga la curvatura mayor del estómago y no se relaciona con la cara posterior del bulbo.'],
      ref: 'Anatomía · ACG 2021' }),

    q({ id: 'stda-20', dif: 2,
      stem: 'Hombre de 67 años en terapia intensiva por neumonía grave, con ventilación mecánica desde hace 4 días, plaquetas de 42 000 e INR 1.9. No tiene sangrado. ¿Qué medida reduce el riesgo de sangrado digestivo clínicamente importante?',
      opts: ['Ninguna profilaxis, solo vigilancia de Hb', 'Pantoprazol 40 mg IV cada 24 h', 'Misoprostol 200 µg por sonda cada 6 h', 'Octreotida 50 µg/h en infusión continua', 'Ácido tranexámico 1 g IV'],
      ans: 1,
      exp: 'La úlcera por estrés es más probable con ventilación mecánica, coagulopatía, choque o hepatopatía. En estos pacientes, la profilaxis con IBP reduce el sangrado digestivo clínicamente importante (REVISE, 2024). No se da de rutina a todo paciente hospitalizado.',
      why: ['Con ventilación mecánica y coagulopatía tiene alto riesgo, y en ese grupo la profilaxis sí reduce el sangrado.', '', 'El misoprostol previene la úlcera por AINE, no se usa como profilaxis de estrés y causa diarrea.', 'La octreotida se usa en el sangrado variceal agudo; no previene la úlcera por estrés.', 'No previene la úlcera por estrés y aumenta el riesgo de trombosis en el paciente crítico.'],
      ref: 'REVISE, NEJM 2024' }),
    { topic: 'stda', subj: 'gastro', id: 'stda-21', dif: 3, stem: 'Hombre de 52 años sin enfermedad cardiovascular que toma ibuprofeno por lumbalgia. Desde ayer tiene 2 evacuaciones de melena. Llegó con FC 108 lpm y PA 104/68 mmHg; tras 1 L de cristaloides tiene FC 88 lpm y PA 122/76 mmHg. Hb 8.4 g/dL, BUN 48 mg/dL, Cr 0.9 mg/dL. Ya recibió IBP IV en bolo. ¿Cuál es el manejo más adecuado ahora?', opts: ['Transfundir hasta Hb de 10 g/dL y endoscopia en las primeras 24 h', 'Ácido tranexámico IV y endoscopia en las primeras 24 h', 'Sonda nasogástrica con lavado y endoscopia si el aspirado es hemático', 'Eritromicina IV y endoscopia en las primeras 24 h', 'Endoscopia en la primera hora, aun antes de completar la reanimación'], ans: 3,
      exp: 'Melena con AINE y BUN alto: sangrado alto que ya respondió a los cristaloides. Con Hb de 8.4 g/dL y sin enfermedad cardiovascular no se transfunde (estrategia restrictiva: umbral de 7 a 8 g/dL según la guía). Sigue eritromicina IV 30 a 120 minutos antes y endoscopia en las primeras 24 h; sin ácido tranexámico ni sonda de rutina.', why: ['Con Hb mayor de 8 g/dL y sin cardiopatía no se transfunde; transfundir de más aumenta el resangrado y la mortalidad.', 'El ácido tranexámico no reduce la mortalidad en el sangrado digestivo y aumenta la trombosis venosa, según el estudio HALT-IT.', 'La sonda nasogástrica no se coloca de rutina: no mejora los desenlaces y un aspirado claro no descarta un sangrado duodenal.', '', 'La endoscopia se hace tras reanimar y en 24 h o menos; adelantarla a menos de 6 h no reduce la mortalidad.'], ref: 'ESGE 2021 · ACG 2021' },
    { topic: 'stda', subj: 'gastro', id: 'stda-22', dif: 3, stem: 'Hombre de 57 años con úlcera duodenal de cara posterior diagnosticada hace 6 meses; dejó el IBP y sigue tomando naproxeno. Desde hace 3 semanas el dolor epigástrico ya no se calma con la comida, es constante, se irradia a la espalda y lo despierta de noche. Sin vómito ni melena. FC 84 lpm, PA 128/80 mmHg; abdomen blando, doloroso en epigastrio. Hb 13.6 g/dL, amilasa 240 U/L (normal hasta 100), lipasa 1.4 veces el límite superior. Rx de tórax de pie sin aire libre. ¿Cuál es la complicación más probable?', opts: ['Penetración de la úlcera hacia la cabeza del páncreas', 'Perforación libre de la úlcera a la cavidad peritoneal', 'Pancreatitis aguda biliar por un lito en la ampolla', 'Obstrucción pilórica por cicatrización de la úlcera', 'Erosión de la arteria gastroduodenal con sangrado oculto'], ans: 0,
      exp: 'Una úlcera duodenal posterior que penetra en la cabeza del páncreas cambia el patrón del dolor: deja de calmarse con la comida, se vuelve constante e irradia a la espalda, a veces con amilasa alta. Sin aire libre ni abdomen en tabla no es una perforación libre, y una lipasa menor de 3 veces no apoya pancreatitis.', why: ['', 'La perforación libre da dolor súbito, abdomen en tabla y aire subdiafragmático; aquí el abdomen es blando y la Rx no muestra aire libre.', 'La lipasa de 1.4 veces no alcanza el criterio de 3 veces, y el dolor evoluciona desde hace semanas, no de forma aguda.', 'La obstrucción pilórica da vómito de alimento retenido y chapoteo gástrico, que este paciente no tiene.', 'Un sangrado de la gastroduodenal sería masivo, con melena o hematemesis; aquí no hay melena y la Hb es normal.'], ref: 'Harrison 21e' },
    { topic: 'stda', subj: 'gastro', id: 'stda-23', dif: 2, stem: 'Hombre de 46 años que, tras una borrachera, tuvo vómitos violentos seguidos de dolor retroesternal intenso que se irradia a la espalda y empeora al tragar; llega 8 horas después. T 38.1 °C, FC 122 lpm, PA 112/70 mmHg, FR 26 rpm. Crepitación a la palpación en la base del cuello. Rx de tórax: neumomediastino y derrame pleural izquierdo. ECG con taquicardia sinusal. No ha tenido hematemesis. ¿Cuál es el siguiente paso diagnóstico?', opts: ['Endoscopia alta urgente para localizar y clipar el desgarro', 'Esofagograma con bario para definir el sitio de la fuga', 'TC de tórax con contraste oral hidrosoluble para ubicar la fuga', 'Troponinas seriadas y ecocardiograma transtorácico', 'Lipasa sérica y USG abdominal para buscar pancreatitis'], ans: 2,
      exp: 'Vómito violento seguido de dolor retroesternal, fiebre, enfisema subcutáneo, neumomediastino y derrame pleural izquierdo es el síndrome de Boerhaave: perforación transmural del esófago distal. Se confirma con TC o esofagograma con contraste hidrosoluble, nunca bario, y requiere ayuno, antibióticos de amplio espectro y cirugía urgente.', why: ['La endoscopia no es el estudio inicial en la perforación esofágica: la insuflación puede agrandar la fuga y empeorar el neumomediastino.', 'Si el bario se fuga al mediastino causa mediastinitis química; por eso se usa contraste hidrosoluble.', '', 'El neumomediastino y la crepitación cervical tras un vómito violento no se explican por un síndrome coronario; el ECG solo muestra taquicardia sinusal.', 'La pancreatitis no produce neumomediastino ni enfisema subcutáneo; aquí el cuadro es torácico tras un vómito violento.'], ref: 'Harrison 21e' },
    { topic: 'stda', subj: 'gastro', id: 'stda-24', dif: 2, stem: 'Mujer de 44 años con dispepsia epigástrica de 3 meses, sin pérdida de peso, disfagia, vómito ni anemia. Desde hace 10 días se automedica omeprazol 20 mg diarios, que aún toma, y ha mejorado poco. No ha recibido antibióticos ni bismuto. Hoy le entregan una prueba de aliento con urea negativa para H. pylori. ¿Cómo interpretas este resultado?', opts: ['Descarta la infección; maneja el cuadro como dispepsia funcional', 'Puede ser falso negativo; repetir la prueba tras 2 semanas sin IBP', 'Debe confirmarse con serología IgG, que distingue la infección activa', 'Es confiable, porque el IBP solo altera el antígeno fecal y no el aliento', 'Obliga a endoscopia con biopsias por ser un resultado discordante'], ans: 1,
      exp: 'El IBP reduce la cantidad de H. pylori y la actividad de su ureasa, así que la prueba de aliento puede salir falsamente negativa. Antes del aliento, el antígeno fecal o la ureasa rápida se suspende el IBP 2 semanas, y los antibióticos o el bismuto 4 semanas. En esta paciente sin alarma se repite la prueba en esas condiciones.', why: ['Con IBP en curso, la prueba de aliento puede salir negativa aunque haya infección; un resultado así no permite descartarla.', '', 'La serología no distingue infección activa de pasada; un resultado positivo no aclara si hay H. pylori ahora.', 'El IBP reduce la carga bacteriana y la ureasa, y da falsos negativos en el aliento, el antígeno fecal y la ureasa rápida.', 'Sin datos de alarma y con menos de 60 años no está indicada la endoscopia; basta repetir bien la prueba no invasiva.'], ref: 'ACG 2024 H. pylori' }
  ],

  cases: [
    { id: 'g-stda', topic: 'stda', subj: 'gastro',
      title: 'Melena en la madrugada', place: 'Urgencias',
      patient: { name: 'Armando', age: 59, sex: 'H', skin: '#C08060', hair: '#4A3A2A', gown: '#F2B66D' },
      intro: 'Albañil con dolor lumbar crónico; toma diclofenaco a diario desde hace meses. Hoy tuvo 3 evacuaciones negras y se mareó al levantarse.',
      extra: { label: 'Hb', unit: 'g/dL' },
      start: { FC: 118, PAS: 92, PAD: 58, SpO2: 97, FR: 22, X: 6.8 },
      nodes: [
        { tag: 'Llegada', ecg: 'tachy',
          text: 'Pálido y diaforético. Hb 6.8 g/dL, BUN 64. Sin datos de cirrosis.',
          q: '¿Qué haces primero?',
          A: { t: 'Vías gruesas, cristaloides, transfundir con Hb <7, IBP IV y endoscopia en <24 h', ok: true, res: 'Tras 2 paquetes globulares y cristaloides: FC 96, PA 112/70, Hb 8.4.', ecg: 'normal', vit: { FC: 96, PAS: 112, PAD: 70, X: 8.4 } },
          B: { t: 'Endoscopia urgente en la primera hora y transfundir hasta Hb ≥10 g/dL', ok: false, res: 'Durante la sedación cae a 70/40 y hay que suspender el estudio.', vit: { PAS: 70, PAD: 40 } },
          why: 'Primero se reanima: vías, volumen, transfusión con Hb <7 e IBP IV. La endoscopia va en las primeras 24 h, con el paciente estable.' },
        { tag: 'Endoscopia (a las 8 h)', ecg: 'normal', vit: { FC: 94, PAS: 114, PAD: 70, X: 8.4 },
          text: 'Úlcera duodenal posterior de 1.5 cm con sangrado en capa (Forrest Ib).',
          q: '¿Qué terapia endoscópica?',
          A: { t: 'Inyección de adrenalina sola y luego IBP a dosis altas 72 h', ok: false, res: 'A las 24 h vuelve a sangrar.', vit: { FC: 120, PAS: 90, PAD: 56, X: 7.0 } },
          B: { t: 'Adrenalina más clips o coagulación y luego IBP a dosis altas 72 h', ok: true, res: 'Hemostasia lograda; sin resangrado.' },
          why: 'Forrest Ia, Ib y IIa necesitan terapia endoscópica; la adrenalina siempre en combinación.' },
        { tag: 'Día 2', ecg: 'normal', vit: { FC: 84, PAS: 122, PAD: 76, X: 9.2 },
          text: 'La biopsia gástrica es positiva para H. pylori. Sin alergias.',
          q: '¿Qué tratamiento indicas?',
          A: { t: 'Cuádruple con bismuto por 14 días y suspender el diclofenaco', ok: true, res: 'Lo das de alta con el esquema y con paracetamol para el dolor lumbar.' },
          B: { t: 'Triple con claritromicina por 7 días y seguir con el diclofenaco', ok: false, res: 'Alta probabilidad de falla por resistencia, y el AINE sigue dañando la mucosa.' },
          why: 'En México hay alta resistencia a claritromicina: cuádruple con bismuto por 14 días. Los AINE se suspenden.' },
        { tag: '6 semanas después', ecg: 'normal', vit: { FC: 76, X: 12.6 },
          text: 'Terminó el tratamiento hace 4 semanas. Sigue tomando omeprazol.',
          q: '¿Cómo confirmas la erradicación?',
          A: { t: 'Prueba de aliento con urea hoy, sin suspender el omeprazol', ok: false, res: 'Sale negativa, pero el IBP suprime la ureasa: puede ser un falso negativo y seguir infectado.' },
          B: { t: 'Suspender el omeprazol 2 semanas y luego prueba de aliento con urea', ok: true, res: 'Prueba de aliento negativa: erradicación confirmada.' },
          why: 'La curación se confirma con aliento o antígeno fecal ≥4 semanas después del tratamiento y sin IBP 2 semanas antes.' }
      ] }
  ]
};
