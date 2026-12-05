// Tema 3 · Lesión renal aguda (Nefrología, semana 1)
const T = { topic: 'lra', subj: 'nefro' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    lra: {
      hook: 'Tres preguntas resuelven casi cualquier caso: ¿cumple criterios y en qué estadio?, ¿dónde está el problema (antes, dentro o después del riñón)? y ¿necesita diálisis ya?',
      nn: [['acute-kidney-injury', 'Acute Kidney Injury']],
      yt: 'acute kidney injury',
      anim: 'lra',
      video: [
        { ch: '¿Qué es una lesión renal aguda?', sc: [
          { v: { k: 'title', t: 'Lesión renal aguda', s: 'Tema 3 · Nefrología' },
            say: 'Bienvenido a la guardia. Hoy vas a resolver la lesión renal aguda con tres preguntas. ¿Cumple criterios y en qué estadio está? ¿Dónde está el problema: antes, dentro o después del riñón? ¿Y necesita diálisis ya?' },
          { v: { k: 'case', t: 'Llega a urgencias', p: { name: 'Carmen', age: 74, sex: 'M', skin: '#E2B08A', hair: '#D9D9E3', gown: '#E79AB3' }, text: 'HTA con losartán e hidroclorotiazida. Ibuprofeno por 10 días para la rodilla y 3 días de diarrea. Débil y mareada.', vit: { PA: '96/58', Cr: '2.6', K: '6.9' } },
            say: 'Conoce a doña Carmen, de setenta y cuatro años. Es hipertensa y toma losartán con hidroclorotiazida. Desde hace diez días toma ibuprofeno por dolor de rodilla y lleva tres días con diarrea. Su creatinina es de dos punto seis. La basal era cero punto nueve.' },
          { v: { k: 'list', t: 'Criterios KDIGO: basta uno', items: ['Cr ↑ ≥0.3 mg/dL en 48 h', 'Cr ≥1.5 veces la basal en 7 días', 'Uresis <0.5 mL/kg/h por 6 h'] },
            say: 'Según KDIGO, hay lesión renal aguda si se cumple cualquiera de tres criterios. La creatinina sube cero punto tres o más en cuarenta y ocho horas. O llega a una vez y media su basal en siete días. O la uresis baja de medio mililitro por kilo por hora durante seis horas.' },
          { v: { k: 'range', t: 'Estadio KDIGO: veces la creatinina basal', unit: '× basal', min: 1, max: 4,
              bands: [[1.5, 'Menos de 1.5×', 'info', 1], [2, 'Estadio 1', 'warn', 1], [3, 'Estadio 2', 'bad', 1], [4, 'Estadio 3', 'bad']],
              stops: [1.7, 2.4, 3.5], at: [0, 2, 3] },
            say: 'Luego, el estadio. Estadio uno: de una punto cinco a una punto nueve veces la basal. Estadio dos: de dos a dos punto nueve veces. Estadio tres: tres veces o más, creatinina de cuatro o más, o inicio de diálisis. Si la creatinina y la uresis no coinciden, te quedas con el estadio más alto.' },
          { v: { k: 'quiz', q: 'Carmen: Cr basal 0.9 y hoy 2.6. ¿Qué estadio KDIGO tiene?', opts: ['Estadio 2', 'Estadio 3'], a: 0 },
            say: 'Pausa. La creatinina basal de Carmen era cero punto nueve y hoy es dos punto seis. ¿Qué estadio tiene?',
            exp: 'Estadio dos. Dos punto seis entre cero punto nueve da dos punto nueve veces la basal. Para el estadio tres necesitaría tres veces o más, una creatinina de cuatro o diálisis.' },
          { v: { k: 'organ', t: 'Antes, dentro o después del riñón', stage: 0, ids: ['right-renal-artery', 'right-kidney', 'right-ureter'],
              ls: ['Antes: llega poca sangre', 'Dentro: se daña el riñón', 'Después: se tapa la salida'] },
            say: 'Ahora la segunda pregunta: dónde está el problema. Antes del riñón, por la arteria le llega poca sangre: es la prerrenal, la más frecuente y la de Carmen. Dentro del riñón se dañan el túbulo, el intersticio, el glomérulo o los vasos: es la intrínseca. Después del riñón, algo tapa la salida de la orina: es la posrenal.' }
        ] },
        { ch: 'Prerrenal: el glomérulo bajo presión', sc: [
          { v: { k: 'anim', id: 'lra', step: 0 },
            say: 'Para entender la lesión prerrenal, mira el glomérulo. La sangre entra por la arteriola aferente, se filtra y sale por la eferente. La tasa de filtración glomerular depende de la presión dentro de ese ovillo de capilares.' },
          { v: { k: 'anim', id: 'lra', step: 1 },
            say: 'Cuando llega menos sangre, el riñón se defiende. Las prostaglandinas dilatan la aferente para que entre más sangre. La angiotensina dos contrae la eferente para que la presión no se escape. Así la filtración casi no cae.' },
          { v: { k: 'anim', id: 'lra', step: 2 },
            say: 'Ahora agrega un antiinflamatorio no esteroideo. Bloquea las prostaglandinas, la aferente se cierra y entra menos sangre al glomérulo. La filtración cae.' },
          { v: { k: 'anim', id: 'lra', step: 3 },
            say: 'Con un IECA o un ARA dos pasa lo contrario. Sin angiotensina dos, la eferente se relaja y la presión se escapa. En un paciente bien hidratado se tolera. En uno deshidratado, no.' },
          { v: { k: 'anim', id: 'lra', step: 4 },
            say: 'Junta las tres cosas: antiinflamatorio, IECA o ARA dos, y un diurético que quita volumen. Es el triple golpe, la causa clásica de lesión prerrenal en el adulto mayor. Justo lo que tiene Carmen.' }
        ] },
        { ch: 'Intrínseca: cuando el túbulo muere', sc: [
          { v: { k: 'anim', id: 'lra', step: 5 },
            say: 'En la lesión prerrenal el túbulo está sano y reabsorbe sodio con avidez. Casi no sale sodio en la orina: la fracción excretada de sodio es menor de uno por ciento y la orina sale concentrada.' },
          { v: { k: 'anim', id: 'lra', step: 6 },
            say: 'Si la isquemia se prolonga o hay un tóxico, las células tubulares mueren. Es la necrosis tubular aguda, la causa intrínseca más frecuente. Las células se desprenden como cilindros granulosos color café lodoso y el sodio se escapa a la orina.' },
          { v: { k: 'predict', q: 'Carmen toma tiazida y su FENa sale 2.5%. ¿Ya es necrosis tubular?', opts: ['Sí, es necrosis tubular', 'No, puede ser prerrenal', 'No, es una posrenal'], a: 1,
              then: { k: 'mech', t: 'Por qué el diurético engaña a la FENa',
                nodes: [{ id: 'tia', l: 'Tiazida', ic: 'pill', at: [0, 0] }, { id: 'na', l: 'Sodio en orina', ic: 'na', st: 'up', at: [1, 0] }, { id: 'fena', l: 'FENa 2.5%', ic: 'gauge', st: 'up', at: [2, 0] },
                  { id: 'tub', l: 'Proximal sano', ic: 'kidney', st: 'ok', at: [0, 1] }, { id: 'feu', l: 'FEUrea 20%', ic: 'gauge', st: 'down', at: [2, 1] }],
                links: [['tia', 'na'], ['na', 'fena'], ['tub', 'feu']],
                beats: ['tia', 'na', 'fena', 'tub', 'feu'] } },
            say: 'Predice. Carmen toma hidroclorotiazida y su fracción excretada de sodio sale de dos punto cinco por ciento. ¿Ya es necrosis tubular?',
            exp: 'No necesariamente: la tiazida obliga al túbulo a soltar sodio, aunque esté sano. Ese sodio de más se va por la orina, aunque al riñón le llegue poca sangre. Por eso la fracción excretada de sodio sube de forma falsa y parece necrosis. La urea, en cambio, se reabsorbe sobre todo en el túbulo proximal, donde la tiazida no actúa. Su fracción excretada no se engaña: menos de treinta y cinco por ciento es prerrenal, y más de cincuenta sugiere necrosis. La de Carmen sale en veinte por ciento: es prerrenal.' },
          { v: { k: 'list', t: 'Intrínseca: 4 lugares', items: ['Túbulo: NTA isquémica o tóxica', 'Intersticio: nefritis por fármacos', 'Glomérulo: glomerulonefritis', 'Vasos: ateroembolia, SHU/PTT, HTA maligna'] },
            say: 'La lesión intrínseca puede estar en cuatro lugares. En el túbulo, la necrosis tubular, isquémica o por tóxicos como aminoglucósidos, contraste o mioglobina. En el intersticio, la nefritis por fármacos. En el glomérulo, las glomerulonefritis. Y en los vasos, la ateroembolia, la microangiopatía trombótica y la hipertensión maligna.' },
          { v: { k: 'vs', cmp: 'pre-nta', rows: [1, 2, 3, 4] },
            say: 'Así las distingues con la orina. En la prerrenal, la fracción excretada de sodio es menor de uno por ciento y la orina está concentrada. En la necrosis tubular es mayor de dos por ciento y la orina queda cerca de trescientos miliosmoles. Y si toma diurético, como Carmen, quédate con la fracción excretada de urea.' },
          { v: { k: 'list', t: 'El sedimento habla', items: ['Cilindros hialinos → prerrenal', 'Granulosos “café lodoso” → NTA', 'Eritrocitarios → glomerulonefritis', 'Leucocitarios + eosinofilia → nefritis intersticial', 'Tira con sangre sin eritrocitos → mioglobina'] },
            say: 'El examen general de orina es la biopsia líquida del riñón. Cilindros hialinos: prerrenal. Granulosos color café: necrosis tubular. Eritrocitarios: glomerulonefritis. Leucocitarios con fiebre, exantema y eosinofilia tras un antibiótico: nefritis intersticial. Y tira positiva para sangre sin eritrocitos: mioglobina por rabdomiólisis.' },
          { v: { k: 'tip', kind: 'trap', t: 'FENa <1% no siempre es prerrenal: contraste, rabdomiólisis, GN aguda y obstrucción temprana también la bajan.' },
            say: 'Ojo con esta trampa. Una fracción excretada de sodio baja no siempre es prerrenal. El contraste, la rabdomiólisis, la glomerulonefritis aguda y la obstrucción temprana también pueden darla menor de uno por ciento.' }
        ] },
        { ch: 'Posrenal: algo tapa la salida', sc: [
          { v: { k: 'anim', id: 'lra', step: 7 },
            say: 'La tercera causa es la posrenal. Una próstata grande o un lito frenan la salida de la orina. La presión se transmite hacia atrás hasta la cápsula de Bowman y la filtración se detiene. Para dar lesión, la obstrucción debe ser bilateral o de un riñón único.' },
          { v: { k: 'flow', t: 'Sospecha de obstrucción', steps: ['Globo vesical o anuria', 'USG renal: ¿hidronefrosis?', 'Baja: sonda vesical', 'Alta: nefrostomía o catéter JJ', 'Vigila poliuria posobstructiva'] },
            say: 'Si hay globo vesical o anuria, piensa en obstrucción. El ultrasonido renal es el primer estudio de imagen: busca hidronefrosis. Si la obstrucción es baja, sonda vesical. Si es alta, nefrostomía o catéter doble jota. Después vigila la poliuria posobstructiva, con pérdida de agua, sodio y potasio.' },
          { v: { k: 'predict', q: 'Un lito tapa solo el uretero derecho; los dos riñones estaban sanos. ¿Y la creatinina?', opts: ['Sube al doble', 'Casi no cambia', 'Sube al triple'], a: 1,
              then: { k: 'mech', t: 'Obstrucción de un solo lado',
                nodes: [{ id: 'lito', l: 'Lito derecho', ic: 'stone', st: 'bad', at: [0, 0] }, { id: 'hid', l: 'Hidronefrosis', ic: 'kidney', st: 'bad', at: [2, 0] },
                  { id: 'izq', l: 'Izquierdo sano', ic: 'kidney', st: 'ok', at: [0, 1] }, { id: 'cr', l: 'Cr casi igual', ic: 'gauge', st: 'ok', at: [2, 1] }],
                links: [['lito', 'hid'], ['izq', 'cr']],
                beats: ['lito', 'hid', ['izq', 'cr']], at: [0, 2, 3] } },
            say: 'Predice. Un lito tapa solo el uretero derecho, y los dos riñones estaban sanos. ¿Qué le pasa a la creatinina?',
            exp: 'Casi no cambia, aunque el cólico duela muchísimo. El lito tapa el uretero derecho y la orina ya no baja. La orina se regresa y el riñón derecho se dilata: es la hidronefrosis, y ese riñón casi deja de filtrar. Pero el riñón izquierdo sigue filtrando por los dos, y la creatinina apenas se mueve. Por eso la posrenal exige una obstrucción de los dos lados o de un riñón único.' }
        ] },
        { ch: 'Tratamiento y potasio', sc: [
          { v: { k: 'list', t: 'Manejo general', items: ['Prerrenal: cristaloide balanceado', 'Suspende AINE, IECA/ARA-II, diurético, metformina', 'Ajusta dosis a la TFG; evita nefrotóxicos', 'Diurético solo si hay sobrecarga', 'A diario: uresis, peso, Cr, K y gasometría'] },
            say: 'El tratamiento depende de la causa. Si es prerrenal, da volumen con cristaloide, de preferencia balanceado como Hartmann. Suspende antiinflamatorios, IECA o ARA dos, diuréticos y metformina, y ajusta las dosis. El diurético solo sirve para la sobrecarga de volumen: no trata la lesión ni evita la diálisis.' },
          { v: { k: 'mech', t: 'Hiperkalemia de Carmen: de dónde viene y cómo se frena',
              nodes: [{ id: 'fil', l: 'Filtra poco', ic: 'kidney', st: 'down', at: [0, 0] }, { id: 'ald', l: 'Aldosterona', ic: 'adrenal', st: 'down', at: [0, 2] },
                { id: 'k', l: 'Potasio 6.9', ic: 'k', st: 'up', at: [1, 1] }, { id: 'cor', l: 'T picudas', ic: 'heart', st: 'bad', at: [2, 1] }],
              links: [['fil', 'k'], ['ald', 'k'], ['k', 'cor']],
              beats: ['fil', 'ald', 'k', 'cor'],
              block: [{ at: 'k>cor', by: 'Gluconato de calcio', ic: 'ca' }, { at: 'k', by: 'Insulina y glucosa', ic: 'insulin' }, { at: 'fil>k', by: 'Quelante o diálisis', ic: 'dialysis' }] },
            say: 'Carmen filtra poco, así que su riñón ya no alcanza a eliminar el potasio. Además, el losartán y el ibuprofeno bajan la aldosterona, la hormona que manda el potasio a la orina. El potasio se acumula en la sangre hasta seis punto nueve. Tanto potasio vuelve inestable la membrana del corazón: ondas T picudas y riesgo de arritmia. Primero protege el corazón con gluconato de calcio al diez por ciento intravenoso: no baja el potasio, pero estabiliza la membrana. Luego mételo a la célula con insulina y glucosa, y salbutamol. Al final, sácalo del cuerpo con un quelante o, si no responde, con diálisis.' },
          { v: { k: 'quiz', q: 'Carmen ya recibió calcio. K 6.9 y está hipovolémica. ¿Qué sigue?', opts: ['Furosemida 80 mg IV', 'Insulina 10 U + glucosa IV'], a: 1 },
            say: 'Pausa. Carmen ya recibió calcio, pero sigue con potasio de seis punto nueve y está deshidratada. ¿Qué sigue?',
            exp: 'Insulina rápida con glucosa, y salbutamol: meten el potasio a la célula en minutos. La furosemida en una paciente deshidratada empeora la perfusión del riñón.' }
        ] },
        { ch: 'Diálisis urgente y trampas', sc: [
          { v: { k: 'mnemo', t: 'AEIOU: las vocales de la diálisis urgente', d: 'Acidosis grave · Electrolitos (K refractario) · Intoxicaciones dializables · Overload (sobrecarga) · Uremia sintomática' },
            say: 'Para la diálisis urgente recuerda las vocales. A, acidosis grave que no responde. E, hiperkalemia refractaria. I, intoxicaciones dializables como metanol, litio o salicilatos. O, sobrecarga de volumen que no responde a diuréticos. U, uremia sintomática: pericarditis, encefalopatía o sangrado.' },
          { v: { k: 'quiz', q: 'Cr 6.5 mg/dL, asintomático, K 5.1, sin sobrecarga. ¿Diálisis urgente?', opts: ['Sí, por la creatinina', 'No: no cumple AEIOU'], a: 1 },
            say: 'Pausa. Paciente con creatinina de seis punto cinco, asintomático, con potasio normal y sin sobrecarga. ¿Lo dializas de urgencia?',
            exp: 'No. Ninguna cifra aislada de creatinina o de nitrógeno ureico indica diálisis. Lo que decide son las vocales: acidosis, electrolitos, intoxicación, sobrecarga o uremia.' },
          { v: { k: 'list', t: 'Escenarios clásicos', items: ['Maratón + orina oscura + CK alta → rabdomiólisis', 'Livedo y dedos azules post cateterismo → ateroembolia', 'Cr ↑ a las 24–72 h de un contraste', 'Cirrosis sin respuesta a albúmina → hepatorrenal', 'Quimioterapia + urato, K y P altos → lisis tumoral'] },
            say: 'Estos escenarios se repiten. Corredor con orina oscura y enzimas musculares muy altas: rabdomiólisis, que se trata con mucho volumen. Livedo y dedos azules semanas después de un cateterismo: ateroembolia. Creatinina que sube uno a tres días después de un contraste. Cirrosis que no responde a albúmina: síndrome hepatorrenal. Y lisis tumoral tras la quimioterapia.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Toma diurético → pide FEUrea. Y ninguna cifra de creatinina por sí sola indica diálisis: busca AEIOU.' },
            say: 'La perla para el examen. Si el paciente toma diurético, pide la fracción excretada de urea. Y la creatinina sola nunca es indicación de diálisis: busca las vocales. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      compare: ['pre-nta'],
      sections: [
        { h: 'Definición y estadios (KDIGO)', html: `
<p>LRA es cualquiera de estos:</p>
<ul>
<li>Creatinina ↑ ≥0.3 mg/dL en 48 h.</li>
<li>Creatinina ↑ ≥1.5 veces la basal (conocida o presumida) en los últimos 7 días.</li>
<li>Uresis &lt;0.5 mL/kg/h por 6 h.</li>
</ul>
<div class="tablewrap"><table class="mini">
<tr><th>Estadio</th><th>Creatinina</th><th>Uresis</th></tr>
<tr><td>1</td><td>1.5–1.9 veces la basal, o ↑ ≥0.3 mg/dL</td><td>&lt;0.5 mL/kg/h por 6–12 h</td></tr>
<tr><td>2</td><td>2.0–2.9 veces la basal</td><td>&lt;0.5 mL/kg/h por ≥12 h</td></tr>
<tr><td>3</td><td>≥3 veces la basal, o Cr ≥4.0 mg/dL, o inicio de terapia de reemplazo renal</td><td>&lt;0.3 mL/kg/h por ≥24 h, o anuria ≥12 h</td></tr>
</table></div>
<p>Si la creatinina y la uresis dan estadios distintos, se queda el <b>más alto</b>.</p>` },
        { h: '¿Dónde está el problema?', html: `
<p><b>Prerrenal</b> (la más frecuente): el riñón está sano, pero le llega poca sangre.</p>
<ul>
<li>Hipovolemia: vómito, diarrea, hemorragia, diuréticos, quemaduras.</li>
<li>Volumen circulante efectivo bajo: IC (cardiorrenal), cirrosis (hepatorrenal), sepsis.</li>
<li>Fármacos que alteran la hemodinamia del glomérulo: AINE, IECA o ARA-II, inhibidores de calcineurina.</li>
</ul>
<p><b>Intrínseca</b>: daño del parénquima.</p>
<ul>
<li><b>Necrosis tubular aguda</b> (la intrínseca más frecuente): isquémica (prerrenal prolongada, choque) o tóxica (aminoglucósidos, vancomicina, anfotericina B, cisplatino, contraste; pigmentos como mioglobina y hemoglobina).</li>
<li><b>Nefritis intersticial aguda</b>: betalactámicos, AINE, IBP, rifampicina, sulfas. Fiebre, exantema, eosinofilia y cilindros leucocitarios.</li>
<li><b>Glomerular</b>: hematuria dismórfica, cilindros eritrocitarios, proteinuria e HTA.</li>
<li><b>Vascular</b>: ateroembolia (después de un cateterismo), microangiopatía trombótica (SHU, PTT), HTA maligna.</li>
</ul>
<p><b>Posrenal</b>: obstrucción bilateral, o de un riñón único (o de un solo lado si el otro riñón ya está dañado): HPB, litiasis, tumores pélvicos, vejiga neurogénica, sonda tapada.</p>` },
        { h: 'Abordaje en 5 pasos', html: `
<ol>
<li><b>Historia</b>: pérdidas de volumen, fármacos y contraste de los últimos días, síntomas urinarios.</li>
<li><b>Exploración</b>: volumen (PA, FC, ortostatismo, IY, edema), globo vesical, livedo, exantema.</li>
<li><b>EGO con sedimento</b>: es la “biopsia líquida” del riñón.</li>
<li><b>Índices urinarios</b>: FENa (o FEUrea si usa diuréticos), sodio y osmolaridad urinaria.</li>
<li><b>USG renal</b>: hidronefrosis en la posrenal; riñones pequeños sugieren ERC previa.</li>
</ol>
<p>Laboratorio clave: creatinina, BUN, potasio, gasometría, BH y CK si sospechas rabdomiólisis.</p>` },
        { h: 'Lo que dice el sedimento', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Hallazgo</th><th>Sugiere</th></tr>
<tr><td>Cilindros hialinos o sedimento normal</td><td>Prerrenal o posrenal</td></tr>
<tr><td>Cilindros granulosos “café lodoso” y células tubulares</td><td>Necrosis tubular aguda</td></tr>
<tr><td>Cilindros eritrocitarios, eritrocitos dismórficos</td><td>Glomerulonefritis</td></tr>
<tr><td>Cilindros leucocitarios, leucocituria estéril, eosinofiluria</td><td>Nefritis intersticial (pielonefritis si hay bacterias)</td></tr>
<tr><td>Tira con “sangre” sin eritrocitos en el sedimento</td><td>Mioglobina o hemoglobina: rabdomiólisis o hemólisis</td></tr>
<tr><td>Cristales</td><td>Etilenglicol (oxalato), lisis tumoral (urato), fármacos (aciclovir, metotrexato)</td></tr>
</table></div>` },
        { h: 'Índices urinarios', html: `
<p><b>FENa</b> = (Na urinario × Cr plasmática) ÷ (Na plasmático × Cr urinaria) × 100. La comparación completa entre prerrenal y NTA está en el comparador de abajo.</p>
<ul>
<li>FENa &lt;1% sin ser prerrenal: contraste, mioglobinuria o hemoglobinuria, glomerulonefritis aguda, obstrucción temprana, sepsis temprana.</li>
<li>Con diuréticos la FENa sale falsamente alta: usa la <b>FEUrea</b> (&lt;35% prerrenal, &gt;50% NTA).</li>
<li>En ERC la FENa basal ya puede estar alta.</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li>Trata la causa. Prerrenal: volumen con cristaloides (de preferencia balanceados, como Hartmann o Plasma-Lyte) y vigila la sobrecarga.</li>
<li>Suspende nefrotóxicos y ajusta dosis a la TFG. En hipovolemia, suspende temporalmente IECA o ARA-II, diuréticos, metformina e iSGLT2.</li>
<li>Los diuréticos <b>no</b> previenen ni tratan la LRA: solo sirven para la sobrecarga de volumen.</li>
<li>Posrenal: sonda vesical (HPB) o nefrostomía o catéter JJ (obstrucción alta). Después vigila la poliuria posobstructiva.</li>
<li>Monitorea a diario uresis, peso, creatinina, potasio y gasometría.</li>
<li>En la recuperación de la NTA hay una fase poliúrica, con riesgo de hipokalemia e hipovolemia.</li>
</ul>` },
        { h: 'Hiperkalemia: el peligro inmediato', html: `
<p>Cambios del ECG en orden: T picudas → PR largo y P aplanada → QRS ancho → onda sinusoidal → FV o asistolia.</p>
<ol>
<li><b>Proteger el corazón</b>: gluconato de calcio al 10%, 10 mL IV en 2–3 min; se repite si siguen los cambios. No baja el potasio.</li>
<li><b>Meter el K a la célula</b>: insulina rápida 10 U IV con 25 g de glucosa (vigila hipoglucemia); salbutamol nebulizado 10–20 mg; bicarbonato solo si hay acidosis metabólica.</li>
<li><b>Sacar el K del cuerpo</b>: diurético de asa (si orina), quelantes (patiromer, ciclosilicato de zirconio sódico) o diálisis.</li>
<li>Suspende lo que lo sube: IECA o ARA-II, espironolactona, AINE, TMP-SMX y suplementos de potasio.</li>
</ol>` },
        { h: 'Diálisis urgente: AEIOU', html: `
<div class="tablewrap"><table class="mini">
<tr><th></th><th>Indicación</th></tr>
<tr><td><b>A</b></td><td>Acidosis metabólica grave y refractaria (pH &lt;7.1–7.15)</td></tr>
<tr><td><b>E</b></td><td>Electrolitos: hiperkalemia refractaria (&gt;6.5 o con cambios en el ECG pese al tratamiento)</td></tr>
<tr><td><b>I</b></td><td>Intoxicaciones dializables: metanol, etilenglicol, litio, salicilatos, metformina con acidosis láctica, valproato</td></tr>
<tr><td><b>O</b></td><td>Sobrecarga (<i>overload</i>) de volumen que no responde a diuréticos: edema pulmonar</td></tr>
<tr><td><b>U</b></td><td>Uremia sintomática: pericarditis, encefalopatía, sangrado urémico</td></tr>
</table></div>
<p>Ninguna cifra aislada de creatinina o BUN es indicación por sí sola.</p>` },
        { h: 'Escenarios de examen', html: `
<ul>
<li><b>Triple golpe</b>: AINE + IECA o ARA-II + diurético en un adulto mayor → prerrenal.</li>
<li><b>Contraste</b>: la creatinina sube a las 24–72 h; se previene con hidratación isotónica en pacientes de riesgo. La N-acetilcisteína no sirve.</li>
<li><b>Rabdomiólisis</b>: CK &gt;5 veces el límite, tira con sangre sin eritrocitos, potasio y fósforo altos, calcio bajo → cristaloides abundantes.</li>
<li><b>Ateroembolia</b>: semanas después de un cateterismo, con livedo, dedos azules con pulsos presentes, eosinofilia y C3 bajo.</li>
<li><b>Síndrome hepatorrenal</b>: cirrosis con ascitis que no responde a 2 días de albúmina (1 g/kg) y suspensión de diuréticos → terlipresina con albúmina.</li>
<li><b>Lisis tumoral</b>: después de quimioterapia; ácido úrico, potasio y fósforo altos, calcio bajo.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Autorregulación</b>: en un rango amplio de presión arterial, el riñón sostiene la TFG dilatando la aferente (prostaglandinas) y contrayendo la eferente (angiotensina II). Si la presión cae por debajo de ese rango, o si un fármaco bloquea esos ajustes, la TFG cae.</li>
<li><b>Prerrenal y NTA son un continuo</b>: si la hipoperfusión dura, las células tubulares mueren. Las más vulnerables son las del túbulo proximal (segmento S3) y la rama ascendente gruesa, en la médula externa: mucho trabajo de transporte con poco oxígeno.</li>
<li>Las células muertas se desprenden, forman cilindros que tapan el túbulo y el filtrado se regresa al intersticio. Además, a la mácula densa le llega más sodio y contrae la aferente: la TFG cae todavía más.</li>
<li><b>Fases de la NTA</b>: inicio (horas a días) → mantenimiento (a menudo oliguria, días a semanas) → recuperación, frecuentemente poliúrica (riesgo de hipokalemia e hipovolemia).</li>
<li><b>La creatinina es un marcador tardío</b>: sube horas a días después del daño, y mientras no esté estable las fórmulas de TFG estimada no son válidas.</li>
</ul>` },
        { h: 'Nefrotóxicos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Pista clínica</th><th>Cómo prevenir</th></tr>
<tr><td>AINE</td><td>Contraen la aferente (sin prostaglandinas); también NIA</td><td>Adulto mayor con IECA/ARA-II o diurético (triple golpe)</td><td>Evitarlos en ERC, IC, cirrosis e hipovolemia; paracetamol o tópicos</td></tr>
<tr><td>IECA o ARA-II</td><td>Dilatan la eferente</td><td>Cr ↑ con hipovolemia o estenosis bilateral de arteria renal</td><td>Suspenderlos en los “días de enfermedad”</td></tr>
<tr><td>Aminoglucósidos</td><td>NTA: se acumulan en el túbulo proximal</td><td>No oligúrica a los 5–10 días; Mg y K bajos</td><td>Dosis única diaria, niveles valle, ciclos cortos</td></tr>
<tr><td>Vancomicina</td><td>NTA (más riesgo junto con piperacilina-tazobactam)</td><td>Niveles altos, tratamientos largos</td><td>Dosificar por niveles y vigilar Cr</td></tr>
<tr><td>Anfotericina B</td><td>Vasoconstricción y daño tubular</td><td>Hipokalemia, hipomagnesemia, acidosis tubular distal</td><td>Formulación liposomal, carga de salina</td></tr>
<tr><td>Contraste yodado</td><td>Vasoconstricción y toxicidad tubular</td><td>Cr ↑ a las 24–72 h; la FENa puede ser &lt;1%</td><td>Hidratación isotónica si hay riesgo; menor dosis</td></tr>
<tr><td>Aciclovir, metotrexato, sulfas, indinavir</td><td>Cristales que tapan el túbulo</td><td>Cristaluria en el sedimento</td><td>Hidratación; ajustar dosis</td></tr>
<tr><td>Cisplatino</td><td>NTA</td><td>Hipomagnesemia</td><td>Hidratación y magnesio</td></tr>
<tr><td>Tacrolimus, ciclosporina</td><td>Contraen la aferente</td><td>Trasplantados; también hiperkalemia</td><td>Niveles séricos</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>“Adulto mayor con losartán, hidroclorotiazida e ibuprofeno; FENa 0.3% y cilindros hialinos” → <b>prerrenal por triple golpe</b>: suspender los tres y dar volumen.</li>
<li>“Toma furosemida y la FENa es 2.6%” → no la interpretes: pide <b>FEUrea</b> (&lt;35% = prerrenal).</li>
<li>“K 7.1 con QRS ancho” → <b>gluconato de calcio IV</b> primero; luego insulina con glucosa y salbutamol.</li>
<li>“Cr 6.8, asintomático, potasio y pH normales, sin sobrecarga” → <b>no hay diálisis urgente</b>: no cumple AEIOU.</li>
<li>“Anuria, globo vesical e hidronefrosis bilateral en un hombre con HPB” → <b>sonda vesical</b>; después vigila la poliuria posobstructiva.</li>
<li>“Fiebre, exantema y eosinofilia 10 días después de un betalactámico, con cilindros leucocitarios” → <b>nefritis intersticial</b>: suspender el fármaco.</li>
</ul>` }
      ],
      mnemo: { t: 'AEIOU: las vocales de la diálisis urgente', d: 'Acidosis · Electrolitos (potasio) · Intoxicaciones · Overload (sobrecarga) · Uremia. Y el “triple golpe” = AINE + IECA o ARA-II + diurético.' },
      pearl: 'Si el paciente toma diurético, la FENa no sirve: pide FEUrea. Y si la FENa es <1% en un paciente con contraste o rabdomiólisis, no es prerrenal.',
      trap: 'La opción “furosemida para aumentar la uresis” en una NTA oligúrica es incorrecta: no mejora el pronóstico. Tampoco “dializar porque la creatinina es 6”: sin AEIOU no hay urgencia.',
      guide: [
        'Definición: los criterios KDIGO 2012 son los que se usan (RIFLE y AKIN son versiones anteriores). ⚠️ KDIGO está actualizando su guía de LRA; pregunta si tu profesor menciona cambios.',
        'Líquidos: KDIGO 2012 dice “cristaloides isotónicos”. Los ensayos posteriores (SMART) favorecen las soluciones balanceadas sobre la salina al 0.9% en pacientes críticos. Si te dan a elegir, balanceada.',
        'Umbral de TFG para prevenir la nefropatía por contraste: varía según la guía (<30 mL/min en el consenso ACR-NKF 2020; algunos protocolos usan <45).'
      ],
      refs: [
        'KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl 2012;2:1–138.',
        'Semler MW, et al. Balanced crystalloids versus saline in critically ill adults (SMART). N Engl J Med 2018.',
        'Weisbord SD, et al. Outcomes after angiography with sodium bicarbonate and acetylcysteine (PRESERVE). N Engl J Med 2018.',
        'Davenport MS, et al. ACR–NKF consensus: use of IV iodinated contrast media in patients with kidney disease. Radiology 2020.'
      ]
    }
  },

  compares: {
    'pre-nta': {
      topic: 'lra', a: 'Prerrenal', b: 'NTA',
      rows: [
        ['Mecanismo', 'Llega menos sangre; el túbulo está sano y reabsorbe sodio con avidez', 'La célula tubular está dañada (isquemia prolongada o tóxicos) y no reabsorbe sodio'],
        ['FENa', '<1%', '>2%'],
        ['FEUrea (si usa diurético)', '<35%', '>50%'],
        ['Na urinario', '<20 mEq/L', '>40 mEq/L'],
        ['Osmolaridad urinaria', '>500 mOsm/kg (orina concentrada)', '<350 mOsm/kg (isostenuria, ≈300)'],
        ['BUN/Cr', '>20', '10–15'],
        ['Sedimento', 'Normal o cilindros hialinos', 'Cilindros granulosos “café lodoso” y células tubulares'],
        ['Respuesta a volumen', 'Mejora en 24–72 h', 'No mejora; tarda días a semanas'],
        ['Tratamiento', 'Volumen y quitar la causa (AINE, IECA o ARA-II, diurético)', 'Soporte: evitar nefrotóxicos, balance de líquidos y diálisis si hay AEIOU']
      ]
    }
  },

  anims: {
    lra: {
      title: 'El glomérulo bajo presión',
      steps: [
        { cap: '<b>Glomérulo normal.</b> La sangre entra por la arteriola aferente, filtra en el glomérulo y sale por la eferente. El filtrado baja al túbulo. La TFG depende de la presión dentro del glomérulo.',
          labels: [[24, 40, 'Aferente'], [130, 32, 'Eferente'], [112, 110, 'Túbulo']] },
        { cap: '<b>Hipovolemia compensada.</b> Llega menos sangre. Las prostaglandinas dilatan la aferente y la angiotensina II contrae la eferente: la presión glomerular se sostiene y la TFG casi no cae.',
          labels: [[24, 36, 'PG: dilata'], [130, 32, 'Ang II: contrae']] },
        { cap: '<b>AINE.</b> Bloquean las prostaglandinas: la aferente se contrae, entra menos sangre al glomérulo y la TFG cae.',
          labels: [[24, 36, 'AINE ✕ PG'], [130, 32, 'Ang II: contrae']] },
        { cap: '<b>IECA o ARA-II.</b> Sin angiotensina II, la eferente se relaja y la presión del glomérulo se escapa: la TFG cae. En un paciente bien hidratado es tolerable; con hipovolemia, no.',
          labels: [[24, 36, 'PG: dilata'], [128, 32, 'IECA/ARA ✕ Ang II']] },
        { cap: '<b>Triple golpe.</b> AINE (aferente cerrada) + IECA o ARA-II (eferente abierta) + diurético (menos volumen). Es la LRA prerrenal clásica del adulto mayor con dolor articular.',
          labels: [[24, 36, 'AINE'], [130, 32, 'IECA/ARA'], [60, 10, 'Diurético: ↓ volumen']] },
        { cap: '<b>Prerrenal: el túbulo está sano.</b> Las células tubulares reabsorben el sodio con avidez. Casi no sale sodio en la orina (FENa <1%) y la orina sale concentrada.',
          labels: [[112, 74, 'Reabsorbe Na'], [112, 110, 'FENa <1%']] },
        { cap: '<b>Necrosis tubular aguda.</b> Si la isquemia se prolonga o hay tóxicos, las células tubulares mueren y se desprenden como cilindros granulosos “café lodoso”. El sodio se escapa a la orina (FENa >2%).',
          labels: [[112, 74, 'Células muertas'], [86, 110, 'Cilindros'], [140, 110, 'FENa >2%']] },
        { cap: '<b>Posrenal.</b> Una obstrucción (próstata, litos) frena la salida. La presión se transmite hacia atrás hasta la cápsula de Bowman y la filtración se detiene. Primero, sonda o desobstrucción.',
          labels: [[146, 76, 'Obstrucción'], [74, 10, 'Presión retrógrada']] }
      ]
    }
  },

  cards: [
    ['Definición de LRA (KDIGO)', 'Cr ↑ ≥0.3 mg/dL en 48 h · Cr ↑ ≥1.5 veces la basal en 7 días · uresis <0.5 mL/kg/h por 6 h'],
    ['LRA estadio 1', '1.5–1.9 veces la basal o ↑ ≥0.3 mg/dL · uresis <0.5 por 6–12 h'],
    ['LRA estadio 2', '2.0–2.9 veces la basal · uresis <0.5 por ≥12 h'],
    ['LRA estadio 3', '≥3 veces, Cr ≥4.0 o terapia de reemplazo renal · uresis <0.3 por ≥24 h o anuria ≥12 h'],
    ['Fórmula de la FENa', '(Na orina × Cr plasma) ÷ (Na plasma × Cr orina) × 100'],
    ['FENa <1% sin ser prerrenal', 'Contraste, mioglobinuria o hemoglobinuria, GN aguda, obstrucción temprana'],
    ['Si el paciente toma diurético, usa…', 'FEUrea: <35% prerrenal, >50% NTA'],
    ['Cilindros granulosos “café lodoso”', 'Necrosis tubular aguda'],
    ['Cilindros eritrocitarios', 'Glomerulonefritis'],
    ['Cilindros leucocitarios + exantema + fiebre + eosinofilia', 'Nefritis intersticial aguda (suspender el fármaco)'],
    ['Triple golpe', 'AINE + IECA o ARA-II + diurético'],
    ['Efecto del AINE en el glomérulo', 'Contrae la aferente (bloquea prostaglandinas)'],
    ['Efecto del IECA o ARA-II en el glomérulo', 'Dilata la eferente (sin angiotensina II) → ↓ presión de filtración'],
    ['AEIOU', 'Acidosis · Electrolitos · Intoxicaciones · Overload · Uremia'],
    ['Hiperkalemia con cambios en el ECG: primer paso', 'Gluconato de calcio al 10%, 10 mL IV'],
    ['Hiperkalemia: cómo meter el K a la célula', 'Insulina rápida 10 U + 25 g de glucosa; salbutamol nebulizado'],
    ['ECG de la hiperkalemia, en orden', 'T picudas → PR largo y P plana → QRS ancho → onda sinusoidal'],
    ['Pista de rabdomiólisis en el EGO', 'Tira positiva para sangre sin eritrocitos en el sedimento'],
    ['Primer estudio de imagen en LRA', 'USG renal: busca hidronefrosis'],
    ['Ateroembolia renal', 'Después de un cateterismo: livedo, dedos azules con pulsos, eosinofilia, C3 bajo'],
    ['Fases de la NTA', 'Inicio · mantenimiento (oliguria, días a semanas) · recuperación poliúrica (riesgo de hipokalemia e hipovolemia)'],
    ['NTA por aminoglucósido', 'No oligúrica, a los 5–10 días; hipomagnesemia e hipokalemia. Menos riesgo con dosis única diaria'],
    ['Lisis tumoral: laboratorio y tratamiento', 'Ácido úrico, K y P altos; Ca bajo → hidratación IV intensa y rasburicasa (no en déficit de G6PD)'],
    ['Etilenglicol', 'Brecha aniónica y osmolar altas + cristales de oxalato de calcio + LRA → fomepizol ± hemodiálisis'],
    ['Líquido que se evita en sepsis con LRA', 'Hidroxietilalmidón: más LRA, más diálisis y más mortalidad']
  ],

  questions: [
    q({ id: 'lra-01', dif: 1,
      stem: 'Hombre de 68 años con 3 días de vómito y diarrea. FC 108, PA 98/60, mucosas secas. Cr 2.1 mg/dL (basal 1.0), BUN 58 mg/dL. Na urinario 12 mEq/L, FENa 0.4%, sedimento con cilindros hialinos. ¿Diagnóstico y manejo?',
      opts: ['NTA isquémica; restricción de líquidos y diurético', 'LRA prerrenal; reposición con cristaloides', 'Nefritis intersticial aguda; suspender fármacos y esteroide', 'LRA posrenal; sonda vesical', 'Glomerulonefritis aguda; biopsia renal'],
      ans: 1,
      exp: 'Hipovolemia + FENa <1% + Na urinario <20 + BUN/Cr >20 (58/2.1 ≈ 28) + cilindros hialinos = prerrenal. El túbulo está sano y conserva sodio. Responde al volumen en 24–72 h.',
      why: ['La NTA tiene FENa mayor de 2% y cilindros granulosos; restringir líquidos empeoraría la hipoperfusión de este paciente.', '', 'No hay fármaco desencadenante, exantema, eosinofilia ni cilindros leucocitarios que sugieran nefritis intersticial.', 'Sin globo vesical ni hidronefrosis no hay datos de obstrucción; la sonda sería el paso si los hubiera.', 'El sedimento no muestra hematuria dismórfica ni cilindros eritrocitarios; los cilindros hialinos son un hallazgo benigno.'],
      ref: 'KDIGO LRA 2012' }),

    q({ id: 'lra-02', dif: 1,
      stem: 'Mujer de 60 años hospitalizada. Creatinina basal 0.8 mg/dL; hoy 2.0 mg/dL. Uresis conservada. ¿Estadio KDIGO?',
      opts: ['Estadio 1', 'Estadio 2', 'Estadio 3', 'No cumple criterios de LRA', 'No estadificable sin la uresis'],
      ans: 1,
      exp: '2.0 ÷ 0.8 = 2.5 veces la basal → estadio 2 (2.0–2.9). Estadio 1: 1.5–1.9 veces o ↑ ≥0.3 mg/dL. Estadio 3: ≥3 veces, Cr ≥4.0 o inicio de terapia de reemplazo renal.',
      why: ['El estadio 1 es de 1.5 a 1.9 veces la basal; ella tiene 2.5 veces (2.0 ÷ 0.8).', '', 'El estadio 3 pide 3 veces la basal (2.4 mg/dL aquí), Cr de 4.0 o más, o inicio de diálisis.', 'Sí es LRA: supera por mucho el aumento de 0.3 mg/dL y el 1.5 veces la basal.', 'Basta un criterio; con la creatinina se estadifica y se toma el que dé el estadio más alto.'],
      ref: 'KDIGO LRA 2012' }),

    q({ id: 'lra-03', dif: 2,
      stem: 'Hombre de 70 años (80 kg) en terapia intensiva. Creatinina de 1.0 a 1.6 mg/dL en 48 h. Uresis de 20 mL/h durante las últimas 26 horas. ¿Estadio KDIGO?',
      opts: ['Estadio 1, por la creatinina', 'Estadio 2, por la uresis', 'Estadio 3, por la uresis', 'Estadio 2, por la creatinina', 'Sin LRA: la creatinina no llegó al doble'],
      ans: 2,
      exp: '20 mL/h ÷ 80 kg = 0.25 mL/kg/h por más de 24 h → estadio 3 (uresis <0.3 mL/kg/h por ≥24 h o anuria ≥12 h). Cuando la creatinina y la uresis dan estadios distintos, se toma el más alto.',
      why: ['Por creatinina sí es estadio 1 (1.6 veces), pero se toma el criterio que dé el estadio más alto.', 'El estadio 2 es uresis menor de 0.5 mL/kg/h por 12 h o más; él tiene 0.25 por más de 24 h.', '', 'El estadio 2 por creatinina pide 2.0 a 2.9 veces la basal; él subió solo 1.6 veces.', 'Hay LRA: subió 0.6 mg/dL en 48 h y además cumple el criterio de uresis baja.'],
      ref: 'KDIGO LRA 2012' }),

    q({ id: 'lra-04', dif: 2,
      stem: 'Mujer de 54 años en choque séptico por pielonefritis, con hipotensión sostenida por 18 h. Día 3: Cr 3.8 mg/dL, FENa 3.1%, osmolaridad urinaria 290 mOsm/kg y sedimento con cilindros granulosos pardos. ¿Diagnóstico?',
      opts: ['LRA prerrenal por hipoperfusión séptica', 'Necrosis tubular aguda isquémica', 'Glomerulonefritis aguda postinfecciosa', 'Necrosis papilar renal', 'Nefritis intersticial por antibiótico'],
      ans: 1,
      exp: 'La hipoperfusión prolongada mata a las células tubulares: ya no reabsorben sodio (FENa >2%) ni concentran la orina (≈300 mOsm/kg). Los cilindros granulosos “café lodoso” son el sello de la NTA.',
      why: ['La prerrenal tendría FENa menor de 1% y orina concentrada (más de 500 mOsm/kg), no isostenuria.', '', 'Daría hematuria con cilindros eritrocitarios y C3 bajo, 1 a 3 semanas después de una infección.', 'Complica la pielonefritis en diabéticos, pero da hematuria y cólico por papilas desprendidas, no cilindros granulosos pardos.', 'No hay exantema, eosinofilia ni cilindros leucocitarios; los cilindros granulosos pardos con choque previo son de NTA.'],
      ref: 'KDIGO LRA 2012' }),

    q({ id: 'lra-05', dif: 2,
      stem: 'Hombre de 75 años con IC tratado con furosemida. Cr de 1.2 a 2.0 mg/dL después de un cuadro de diarrea. FENa 2.6%, FEUrea 24%. ¿Cómo lo interpretas?',
      opts: ['NTA, por la FENa mayor de 2%', 'Prerrenal, por la FEUrea menor de 35%', 'Nefritis intersticial aguda por furosemida', 'Posrenal, por retención urinaria con diurético', 'Indeterminada hasta realizar biopsia renal'],
      ans: 1,
      exp: 'Los diuréticos aumentan la excreción de sodio y elevan la FENa aunque el riñón esté hipoperfundido. La urea se reabsorbe en el túbulo proximal y el diurético casi no la afecta: FEUrea <35% = prerrenal; >50% = NTA.',
      why: ['Con furosemida la FENa sube falsamente aunque el riñón esté hipoperfundido; aquí no es confiable.', '', 'No hay exantema, eosinofilia ni sedimento activo, y la FEUrea baja apunta a hipoperfusión.', 'No hay globo vesical, hidronefrosis ni síntomas urinarios que sugieran obstrucción.', 'Los índices urinarios bastan para orientar; la biopsia no está indicada en una LRA con causa clara.'],
      ref: 'KDIGO LRA 2012' }),

    q({ id: 'lra-06', dif: 1,
      stem: 'Hombre de 78 años con HPB. Lleva 18 h sin orinar, con dolor suprapúbico y globo vesical palpable. Cr 3.4 (basal 1.1). USG: hidronefrosis bilateral. ¿Primer paso?',
      opts: ['Furosemida IV', 'Colocar sonda vesical', 'Hemodiálisis urgente', 'Nefrostomía percutánea bilateral', 'Tomografía con contraste'],
      ans: 1,
      exp: 'LRA posrenal por obstrucción de la salida vesical. La sonda vesical es diagnóstica y terapéutica. Después vigila la diuresis posobstructiva: poliuria con pérdida de agua, sodio y potasio.',
      why: ['El problema es mecánico: el diurético no destapa la uretra y la vejiga ya está llena.', '', 'Primero se libera la obstrucción; sin hiperkalemia grave, acidosis o sobrecarga refractarias no hay indicación urgente.', 'Se usa en obstrucción ureteral alta; aquí la obstrucción está en la salida vesical y basta la sonda.', 'El contraste es nefrotóxico y el USG con globo vesical ya dio el diagnóstico.'],
      ref: 'KDIGO LRA 2012' }),

    q({ id: 'lra-07', dif: 2,
      stem: 'Mujer de 72 años con HTA tratada con losartán e hidroclorotiazida. Empieza ibuprofeno por gonartrosis. A los 10 días, Cr de 0.9 a 2.2 mg/dL. ¿Cómo contribuye el losartán a la caída del filtrado?',
      opts: ['Contrae la aferente al bloquear las prostaglandinas', 'Dilata la eferente al bloquear la angiotensina II', 'Daña el túbulo proximal por toxicidad directa', 'Precipita cristales en la luz del túbulo distal', 'Causa nefritis intersticial por hipersensibilidad'],
      ans: 1,
      exp: 'Cuando baja la perfusión, el riñón sostiene el filtrado dilatando la aferente (prostaglandinas) y contrayendo la eferente (angiotensina II). El AINE quita la dilatación aferente, el ARA-II quita la contracción eferente y el diurético reduce el volumen: es el “triple golpe”.',
      why: ['Ese es el mecanismo del ibuprofeno: quita las prostaglandinas que dilatan la arteriola aferente.', '', 'Los ARA-II no son tóxicos para el túbulo; su efecto sobre el filtrado es hemodinámico.', 'Dan cristaluria fármacos como aciclovir, metotrexato, sulfas e indinavir, no los ARA-II.', 'Los ARA-II casi nunca causan nefritis intersticial; esta se asocia a betalactámicos, AINE o IBP, con exantema o leucocituria.'],
      ref: 'Fisiología renal · KDIGO LRA 2012' }),

    q({ id: 'lra-08', dif: 1,
      stem: 'Hombre de 66 años con ERC y LRA. K 7.2 mEq/L. ECG: T picudas, PR prolongado y QRS de 130 ms. ¿Qué das primero?',
      opts: ['Poliestireno sulfonato de sodio oral', 'Gluconato de calcio al 10% IV', 'Insulina rápida 10 U IV con glucosa', 'Salbutamol nebulizado', 'Hemodiálisis urgente como primera medida'],
      ans: 1,
      exp: 'Con cambios en el ECG, lo primero es estabilizar la membrana del miocardio con calcio IV (10 mL de gluconato de calcio al 10% en 2–3 min; se repite si el ECG no mejora). No baja el potasio: después se redistribuye (insulina con glucosa, salbutamol) y se elimina (diurético, quelantes, diálisis).',
      why: ['Los quelantes intestinales tardan horas en bajar el potasio y no protegen el corazón de una arritmia inminente.', '', 'Mete el potasio a la célula en 15 a 30 minutos, pero va después del calcio cuando el ECG ya está alterado.', 'Redistribuye potasio como coadyuvante de la insulina, pero no estabiliza la membrana del miocardio.', 'Puede necesitarla, pero tarda en prepararse; mientras tanto se protege primero el miocardio con calcio IV.'],
      ref: 'KDIGO 2020 controversias del potasio' }),

    q({ id: 'lra-09', dif: 1,
      stem: '¿Cuál de estos hallazgos en un paciente con LRA es indicación de diálisis urgente?',
      opts: ['Creatinina de 6.5 mg/dL sin síntomas', 'BUN de 110 mg/dL sin síntomas urémicos', 'Frote pericárdico con dolor pleurítico', 'K de 5.8 mEq/L con ECG normal y uresis conservada', 'pH 7.29 con HCO₃ de 17 mEq/L'],
      ans: 2,
      exp: 'Frote pericárdico con dolor pleurítico = pericarditis urémica, indicación de diálisis urgente. AEIOU: Acidosis grave refractaria, Electrolitos (hiperkalemia refractaria), Intoxicaciones dializables, sobrecarga de volumen (Overload) refractaria y Uremia sintomática (pericarditis, encefalopatía, sangrado). Ninguna cifra aislada de creatinina o BUN es indicación.',
      why: ['Ninguna cifra aislada de creatinina es indicación de diálisis urgente si el paciente está asintomático.', 'Sin encefalopatía, pericarditis ni sangrado, un BUN alto por sí solo no obliga a dializar de urgencia.', '', 'Es hiperkalemia leve sin cambios en el ECG: se maneja con medicamentos; la diálisis es para la refractaria.', 'Es acidosis leve; la indicación es acidosis grave (pH menor de 7.1 a 7.15) que no responde al tratamiento.'],
      ref: 'KDIGO LRA 2012' }),

    q({ id: 'lra-10', dif: 2,
      stem: 'Hombre de 24 años después de correr 42 km con calor. Orina oscura y mialgias. Tira reactiva: sangre +++. Sedimento: 0–2 eritrocitos por campo. CK 52 000 U/L, K 5.9, Cr 2.3. ¿Tratamiento principal?',
      opts: ['Restricción hídrica a 1 L/día y vigilancia', 'Cristaloides IV en abundancia, uresis 200–300 mL/h', 'Furosemida IV 40 mg en bolo para forzar la diuresis', 'Bicarbonato IV hasta pH urinario mayor de 6.5', 'Hemodiálisis urgente para depurar la mioglobina'],
      ans: 1,
      exp: 'Tira positiva para sangre sin eritrocitos en el sedimento = pigmento (mioglobina). La rabdomiólisis daña el túbulo por obstrucción con cilindros, toxicidad del grupo hem y vasoconstricción. Lo que más ayuda es hidratar temprano y en abundancia. Vigila potasio y fósforo (altos), calcio (bajo al inicio) y síndrome compartimental.',
      why: ['Restringir líquidos concentra la mioglobina en el túbulo y favorece los cilindros obstructivos.', '', 'Sin reponer volumen, el diurético empeora la hipoperfusión renal; solo se usa si hay sobrecarga con buena hidratación.', 'Alcalinizar la orina no demostró beneficio sobre los cristaloides solos y puede bajar el calcio ionizado; no es el tratamiento principal.', 'La mioglobina se depura mal por hemodiálisis; esta se reserva para hiperkalemia, acidosis o sobrecarga refractarias.'],
      ref: 'Bosch X, et al. N Engl J Med 2009' }),

    q({ id: 'lra-11', dif: 2,
      stem: 'Mujer de 45 años que empezó amoxicilina hace 9 días por sinusitis. Tiene fiebre, exantema maculopapular y Cr de 0.8 a 2.4. EGO: leucocituria estéril y cilindros leucocitarios. Eosinofilia en sangre. ¿Diagnóstico y manejo?',
      opts: ['Pielonefritis aguda; cambiar a ceftriaxona IV', 'Nefritis intersticial aguda; suspender la amoxicilina', 'NTA por amoxicilina; hemodiálisis temprana', 'Glomerulonefritis postinfecciosa; metilprednisolona en pulsos', 'LRA prerrenal; hidratación IV con cristaloides'],
      ans: 1,
      exp: 'La NIA es una reacción de hipersensibilidad (betalactámicos, AINE, IBP, sulfas, rifampicina). La triada fiebre, exantema y eosinofilia solo aparece completa en una minoría, pero aquí está. Lo clave es suspender el fármaco; los esteroides se consideran si no mejora en pocos días.',
      why: ['La leucocituria es estéril y el exantema con eosinofilia apunta a hipersensibilidad, no a infección renal.', '', 'La amoxicilina no es un tóxico tubular típico, y los cilindros leucocitarios no son propios de la NTA.', 'Daría cilindros eritrocitarios e hipocomplementemia, no leucocituria estéril con eosinofilia; tampoco se trata con pulsos.', 'No hay datos de hipovolemia y el sedimento es activo, con cilindros leucocitarios.'],
      ref: 'Perazella MA, et al. Nat Rev Nephrol 2010' }),

    q({ id: 'lra-12', dif: 2,
      stem: 'Hombre de 71 años, fumador, 3 semanas después de un cateterismo cardiaco. Cr de 1.1 a 2.8. Livedo reticularis en piernas, dedos azules y dolorosos con pulsos pedios presentes, eosinofilia y C3 bajo. ¿Diagnóstico?',
      opts: ['Nefropatía por medio de contraste', 'Enfermedad renal ateroembólica', 'Nefritis intersticial aguda alérgica', 'Trombosis de la arteria renal', 'Granulomatosis eosinofílica con poliangitis'],
      ans: 1,
      exp: 'Al manipular una aorta con ateromas se sueltan cristales de colesterol que tapan arteriolas: LRA subaguda (semanas), livedo, dedos azules con pulsos presentes, eosinofilia, eosinofiluria e hipocomplementemia. La biopsia muestra hendiduras de colesterol. El tratamiento es de soporte, con estatina.',
      why: ['Aparece a las 24 a 72 horas del contraste, sin livedo, dedos azules ni eosinofilia.', '', 'Puede dar eosinofilia, pero no livedo, dedos azules ni hipocomplementemia tras un cateterismo.', 'Sería abrupta, con dolor en el flanco y LDH alta, sin livedo ni eosinofilia.', 'Da eosinofilia, pero con asma y complemento normal; el antecedente de cateterismo y el C3 bajo apuntan a ateroémbolos.'],
      ref: 'Scolari F, Ravani P. Lancet 2010' }),

    q({ id: 'lra-13', dif: 2,
      stem: 'Mujer de 69 años con ERC G3b (TFG 35) y DM2 que necesita una tomografía con contraste yodado. ¿Qué medida preventiva tiene respaldo?',
      opts: ['N-acetilcisteína oral antes y después', 'Hidratación IV isotónica antes y después', 'Hemodiálisis profiláctica después del estudio', 'Furosemida IV antes del estudio', 'Manitol IV durante el estudio'],
      ans: 1,
      exp: 'En pacientes con riesgo se usa hidratación IV isotónica, la menor dosis posible de contraste de baja osmolaridad y se suspenden los nefrotóxicos. La N-acetilcisteína no mostró beneficio (PRESERVE). ⚠️ El umbral de TFG para hidratar varía entre guías (<30 en el consenso ACR-NKF 2020; algunos protocolos usan <45).',
      why: ['El ensayo PRESERVE no mostró beneficio de la N-acetilcisteína para prevenir la nefropatía por contraste.', '', 'No previene la nefropatía por contraste y expone a los riesgos de un acceso vascular y la diálisis.', 'Los diuréticos de asa favorecen la depleción de volumen y aumentan el riesgo de daño por contraste.', 'El manitol no previene la nefropatía por contraste y puede empeorarla por diuresis osmótica e hipovolemia.'],
      ref: 'ACR-NKF 2020 · PRESERVE 2018' }),

    q({ id: 'lra-14', dif: 2,
      stem: 'Paciente de 61 años con NTA oligúrica, euvolémico y sin edema pulmonar. El residente propone furosemida IV para “convertirla en no oligúrica”. ¿Qué es correcto?',
      opts: ['Mejora la supervivencia y acelera la recuperación renal', 'Se reserva para tratar la sobrecarga de volumen', 'Acorta la fase oligúrica y la estancia hospitalaria', 'Reduce la necesidad de diálisis si hay respuesta', 'Funciona mejor combinada con manitol de rutina'],
      ans: 1,
      exp: 'KDIGO recomienda no usar diuréticos para prevenir ni tratar la LRA, salvo para manejar la sobrecarga de volumen. Producir más orina no cambia el pronóstico ni evita la diálisis.',
      why: ['Convertir la NTA en no oligúrica no mejora la supervivencia ni acelera la recuperación de la función renal.', '', 'Aumenta la uresis, pero no acorta la duración de la LRA ni la estancia; KDIGO no la recomienda para eso.', 'Aunque produzca más orina, no evita la diálisis; una buena respuesta solo indica un túbulo menos dañado.', 'El manitol tampoco se recomienda para prevenir ni tratar la LRA y puede causar hiperosmolaridad y edema pulmonar.'],
      ref: 'KDIGO LRA 2012' }),

    q({ id: 'lra-15', dif: 3,
      stem: 'Hombre de 56 años con cirrosis alcohólica y ascitis. Cr de 1.0 a 2.3 en 3 días. Se suspendieron los diuréticos y recibió albúmina 1 g/kg por 2 días sin mejoría. Sin choque, sin nefrotóxicos, sedimento normal, sin proteinuria, USG renal normal. FENa 0.2%. ¿Diagnóstico y tratamiento?',
      opts: ['NTA isquémica; hemodiálisis intermitente urgente', 'Síndrome hepatorrenal; terlipresina y albúmina', 'LRA prerrenal; albúmina IV por 2 días más', 'Nefropatía por IgA; prednisona oral', 'Uropatía obstructiva; sonda vesical'],
      ans: 1,
      exp: 'SHR-LRA (síndrome hepatorrenal): LRA funcional en la cirrosis con ascitis, por vasodilatación esplácnica y vasoconstricción renal intensa. Se diagnostica cuando no responde a 2 días sin diuréticos y con albúmina 1 g/kg, sin choque, nefrotóxicos ni daño estructural. Tratamiento: vasoconstrictor (terlipresina, o norepinefrina en terapia intensiva) con albúmina; el definitivo es el trasplante hepático.',
      why: ['Un sedimento normal con FENa de 0.2% indica túbulo sano; la NTA tendría FENa alta y cilindros granulosos.', '', 'La hipovolemia ya se descartó: no respondió a 2 días sin diuréticos y con albúmina a 1 g/kg.', 'No hay hematuria ni proteinuria, que serían esperables en una glomerulopatía por IgA.', 'El USG renal es normal, sin hidronefrosis, así que no hay obstrucción que liberar.'],
      ref: 'ICA/ADQI 2015 · AASLD 2021 ascitis y SHR' }),

    q({ id: 'lra-16', dif: 2,
      stem: 'Hombre de 58 años con neumonía por Pseudomonas tratado con amikacina desde hace 8 días. Uresis conservada (≈1.8 L/día). Cr de 0.9 a 2.1 mg/dL, Mg 1.3 mg/dL, K 3.2 mEq/L. FENa 2.8% y cilindros granulosos en el sedimento. ¿Diagnóstico más probable?',
      opts: ['LRA prerrenal por hipoperfusión séptica', 'Necrosis tubular aguda por aminoglucósido', 'Nefritis intersticial aguda por aminoglucósido', 'Glomerulonefritis aguda postinfecciosa', 'Necrosis cortical renal bilateral'],
      ans: 1,
      exp: 'Los aminoglucósidos se acumulan en las células del túbulo proximal y causan NTA, típicamente no oligúrica, después de 5–10 días de tratamiento, con pérdida tubular de magnesio y potasio. El riesgo sube con ciclos largos, niveles valle altos, hipovolemia y otros nefrotóxicos (vancomicina, contraste). La dosis única diaria y la vigilancia de niveles lo reducen.',
      why: ['La FENa mayor de 2% y los cilindros granulosos indican daño tubular, no hipoperfusión con túbulo sano.', '', 'Los aminoglucósidos casi no causan nefritis intersticial, y no hay exantema, eosinofilia ni cilindros leucocitarios.', 'Daría hematuria dismórfica, cilindros eritrocitarios y C3 bajo, no cilindros granulosos con hipomagnesemia.', 'Se asocia a choque grave o CID y suele dar anuria; aquí la uresis está conservada.'],
      ref: 'KDIGO LRA 2012' }),

    q({ id: 'lra-17', dif: 3,
      stem: 'Hombre de 24 años con linfoma de Burkitt. 36 h después de iniciar la quimioterapia: uresis 0.3 mL/kg/h, Cr de 0.8 a 2.6 mg/dL, K 6.3 mEq/L, fósforo 8.4 mg/dL, calcio 6.9 mg/dL y ácido úrico 14 mg/dL. ECG sin cambios y sin síntomas de hipocalcemia. ¿Manejo más adecuado?',
      opts: ['Gluconato de calcio IV y quelante de fósforo', 'Hidratación IV intensa y rasburicasa IV', 'Bicarbonato IV para alcalinizar y alopurinol', 'Alopurinol oral y restricción de líquidos', 'Furosemida IV y poliestireno oral'],
      ans: 1,
      exp: 'Síndrome de lisis tumoral clínico: ácido úrico, potasio y fósforo altos, calcio bajo y LRA después de la quimioterapia de un tumor de recambio rápido. Se trata con hidratación IV intensa y rasburicasa, que degrada el ácido úrico ya formado (contraindicada en déficit de G6PD por hemólisis y metahemoglobinemia). Vigila el potasio y dializa si hay hiperkalemia, acidosis o sobrecarga refractarias.',
      why: ['Con fósforo alto, el calcio IV precipita como fosfato de calcio; se reserva para hipocalcemia sintomática o cambios en el ECG.', '', 'Ya no se recomienda alcalinizar: favorece el depósito de fosfato de calcio, y el alopurinol no elimina el urato formado.', 'El alopurinol evita formar urato nuevo pero no baja el ya elevado, y restringir líquidos empeora la LRA.', 'Sin hidratación previa el diurético empeora la LRA; solo se usa si hay sobrecarga una vez repuesto el volumen.'],
      ref: 'Cairo MS, Bishop M. Br J Haematol 2004 · Howard SC, et al. N Engl J Med 2011' }),

    q({ id: 'lra-18', dif: 3,
      stem: 'Hombre de 45 años encontrado confuso junto a un envase de anticongelante. pH 7.12, HCO₃ 8 mEq/L, brecha aniónica 28, brecha osmolar 32. Cr 2.4 mg/dL. Sedimento con cristales en forma de sobre. ¿Tratamiento?',
      opts: ['Bicarbonato IV y diuresis forzada', 'Fomepizol y hemodiálisis', 'Naloxona y tiamina IV', 'N-acetilcisteína y hemodiálisis', 'Carbón activado y lavado gástrico'],
      ans: 1,
      exp: 'Acidosis metabólica con brecha aniónica y osmolar elevadas + cristales de oxalato de calcio + LRA = intoxicación por etilenglicol. El fomepizol inhibe la alcohol deshidrogenasa y frena la formación de metabolitos tóxicos; la hemodiálisis elimina el tóxico y corrige la acidosis (la “I” de AEIOU). Se agregan tiamina y piridoxina.',
      why: ['El bicarbonato corrige parcialmente el pH, pero no detiene la formación de glicolato y oxalato.', '', 'Sirven en la intoxicación por opioides y en el alcohólico desnutrido, pero no bloquean el metabolismo del etilenglicol.', 'La N-acetilcisteína es el antídoto del paracetamol; aquí el antídoto es el fomepizol o el etanol.', 'El carbón casi no adsorbe alcoholes y el lavado llega tarde; mientras, siguen formándose metabolitos tóxicos.'],
      ref: 'Barceloux DG, et al. AACT etilenglicol, J Toxicol Clin Toxicol 1999' }),

    q({ id: 'lra-19', dif: 2,
      stem: 'Mujer de 66 años en choque séptico por colangitis, con LRA KDIGO 2. Necesita reanimación con líquidos. ¿Cuál de estas opciones debes evitar?',
      opts: ['Plasma-Lyte 148', 'Solución salina al 0.9%', 'Hidroxietilalmidón', 'Albúmina al 4–5%', 'Solución de Hartmann'],
      ans: 2,
      exp: 'Los almidones (hidroxietilalmidón) aumentan la LRA, la necesidad de diálisis y la mortalidad en sepsis (6S, CHEST). KDIGO recomienda cristaloides isotónicos sobre coloides para la expansión inicial, y en el paciente crítico se prefieren los balanceados sobre la salina.',
      why: ['Es un cristaloide balanceado, la opción preferida para reanimar al paciente crítico con LRA.', 'Se puede usar, aunque en volúmenes grandes da acidosis hiperclorémica; por eso se prefieren los balanceados.', '', 'La Surviving Sepsis la sugiere como complemento cuando se han requerido grandes volúmenes de cristaloide.', 'Es un cristaloide balanceado (lactato de Ringer), adecuado para la reanimación inicial en sepsis.'],
      ref: 'KDIGO LRA 2012 · Surviving Sepsis Campaign 2021' }),

    q({ id: 'lra-20', dif: 3,
      stem: 'Hombre de 70 años con IC con FE reducida descompensada: ortopnea, ingurgitación yugular, crepitantes y edema hasta las rodillas. Cr de 1.4 a 2.0 mg/dL en 3 días. PA 118/72 mmHg. ¿Qué es lo más adecuado?',
      opts: ['Suspender el diurético y dar 1 L de salina', 'Diurético de asa IV y vigilar uresis, Cr y K', 'Hemodiálisis urgente por el ascenso de creatinina', 'Dopamina a dosis renal de 2–3 µg/kg/min', 'Suspender diuréticos e IECA hasta que baje la Cr'],
      ans: 1,
      exp: 'Síndrome cardiorrenal: en la IC descompensada, la congestión venosa renal es un motor clave de la caída de la TFG. El tratamiento es descongestionar con diurético de asa IV vigilando uresis, creatinina y potasio; un ascenso moderado de la creatinina durante una descongestión eficaz no obliga a suspenderlo. Dar volumen empeora la congestión.',
      why: ['Está congestionado: el volumen empeora el edema pulmonar y la congestión venosa renal.', '', 'No hay indicación AEIOU; la ultrafiltración sería opción solo si la sobrecarga no responde al diurético.', 'La dopamina a dosis renal no protege el riñón ni mejora la descongestión; está en desuso.', 'La caída del filtrado es por congestión; suspender el diurético la agrava y la creatinina no bajaría.'],
      ref: 'ESC 2021 IC · Mullens W, et al. Eur J Heart Fail 2019' }),
    { topic: 'lra', subj: 'nefro', id: 'lra-21', dif: 3, stem: 'Hombre de 66 años con DM2 y ERC G3b (Cr basal 1.6 mg/dL). Hace 48 h le hicieron una TAC de abdomen contrastada por dolor abdominal, que fue normal. No toma AINE ni diuréticos y come y bebe bien. PA 136/82 mmHg, FC 78 lpm, mucosas húmedas, sin livedo ni lesiones en los dedos. Cr 2.5 mg/dL, K 4.9 mEq/L, FENa 0.6%, sedimento con células tubulares y algunos cilindros granulosos, sin eosinofilia. USG renal sin hidronefrosis. ¿Cuál es el diagnóstico más probable?', opts: ['LRA prerrenal por depleción de volumen', 'LRA asociada a contraste yodado', 'Enfermedad renal ateroembólica', 'Nefritis intersticial aguda por fármacos', 'LRA posrenal por obstrucción ureteral'], ans: 1,
      exp: 'La creatinina subió 0.9 mg/dL a las 48 h de un contraste yodado en un paciente de riesgo (DM2 y ERC G3b), sin hipovolemia, obstrucción ni datos de ateroembolia. La FENa de 0.6% no prueba que sea prerrenal: el contraste, la rabdomiólisis, la GN aguda y la obstrucción temprana también la bajan de 1%. La creatinina sube entre las 24 y 72 h del estudio.', why: ['Con mucosas húmedas, PA normal, buena ingesta y células tubulares en el sedimento no hay hipovolemia; la FENa baja aquí la explica el contraste.', '', 'La ateroembolia aparece días a semanas después de un cateterismo arterial, con livedo, dedos azules y eosinofilia; un contraste IV no moviliza émbolos de colesterol.', 'La nefritis intersticial daría fiebre, exantema, eosinofilia y cilindros leucocitarios días después de un fármaco como un betalactámico, y aquí no hay nada de eso.', 'Sin hidronefrosis en el ultrasonido no hay una obstrucción que explique la caída del filtrado.'], ref: 'KDIGO LRA 2012 · ACR–NKF 2020 contraste' },
    { topic: 'lra', subj: 'nefro', id: 'lra-22', dif: 2, stem: 'Hombre de 79 años con hiperplasia prostática que llega con 24 h sin orinar y dolor suprapúbico. PA 152/88 mmHg, FC 92 lpm, globo vesical palpable, sin edema. Cr 4.6 mg/dL (basal 1.0), K 5.6 mEq/L, Na 136 mEq/L. El USG muestra hidronefrosis bilateral. Se coloca sonda vesical, que drena 1 600 mL de orina, y se ingresa a piso. ¿Cuál es la complicación que debes vigilar en los siguientes 2 días?', opts: ['Edema pulmonar por retención de sodio y agua al desobstruir', 'Hiperkalemia progresiva aunque se recupere el flujo de orina', 'Síndrome de desequilibrio por la caída rápida de la urea', 'Poliuria posobstructiva con hipovolemia e hipokalemia', 'Hipercalcemia de rebote por la movilización de calcio'], ans: 3,
      exp: 'Al liberar una obstrucción bilateral prolongada, el riñón elimina la urea, el sodio y el agua retenidos, y el túbulo dañado concentra mal: puede orinar más de 200 mL/h. Vigila uresis horaria, peso, Na, K y Mg, y repón con soluciones parte de lo que orina. El riesgo es la hipovolemia y la hipokalemia, no la sobrecarga.', why: ['Al desobstruir, el riñón elimina el exceso de sodio y agua; el riesgo es perder volumen, no retenerlo, y el paciente no tiene edema.', 'Al restablecerse el flujo de orina el riñón vuelve a excretar potasio, y la poliuria tiende a bajarlo, no a subirlo.', 'El síndrome de desequilibrio aparece al iniciar hemodiálisis con urea muy alta, no al colocar una sonda vesical.', '', 'La hipercalcemia de la fase de recuperación es típica de la rabdomiólisis, por el calcio depositado en el músculo, no de la LRA posrenal.'], ref: 'Harrison 21e · KDIGO LRA 2012' },
    { topic: 'lra', subj: 'nefro', id: 'lra-23', dif: 3, stem: 'Mujer de 74 años con HTA tratada con losartán e hidroclorotiazida, que toma ibuprofeno desde hace 10 días y tiene 3 días de diarrea. PA 94/58 mmHg, FC 110 lpm, mucosas secas. Cr 2.6 mg/dL (basal 0.9), K 6.9 mEq/L; gasometría con pH 7.36 y HCO₃ 22 mEq/L. ECG con T picudas y QRS normal. Ya recibió gluconato de calcio al 10% IV y se inició cristaloide. ¿Cuál es el siguiente tratamiento para la hiperkalemia?', opts: ['Insulina rápida 10 U IV con 25 g de glucosa', 'Furosemida 80 mg IV en bolo y repetir según la uresis', 'Bicarbonato de sodio 100 mEq IV en 10 minutos', 'Patiromer 8.4 g VO y repetir el potasio en 24 h', 'Hemodiálisis urgente por catéter temporal'], ans: 0,
      exp: 'El calcio protege la membrana pero no baja el potasio; el siguiente paso es meterlo a la célula con insulina rápida 10 U IV y 25 g de glucosa, que actúa en 15 a 30 minutos (vigila hipoglucemia), más salbutamol nebulizado. La furosemida está contraindicada en esta paciente hipovolémica y el bicarbonato solo ayuda si hay acidosis metabólica.', why: ['', 'Está hipovolémica con LRA prerrenal: un diurético de asa quita más volumen, empeora la perfusión renal y apenas saca potasio si orina poco.', 'El bicarbonato solo se usa en la hiperkalemia cuando hay acidosis metabólica; su pH es de 7.36 y su HCO₃ de 22 mEq/L.', 'Los quelantes intestinales tardan horas en bajar el potasio; sirven para sacarlo del cuerpo, no para el manejo inmediato con cambios en el ECG.', 'La diálisis se reserva para la hiperkalemia refractaria; antes se usan insulina con glucosa y salbutamol, y su causa prerrenal es corregible.'], ref: 'KDIGO LRA 2012 · Harrison 21e' },
    { topic: 'lra', subj: 'nefro', id: 'lra-24', dif: 2, stem: 'Hombre de 77 años con ERC G3a por nefroesclerosis, controlado con amlodipino y furosemida 20 mg/día por edema venoso. Inicia naproxeno 500 mg c/12 h por lumbalgia. A los 6 días: PA 112/70 mmHg, sin cambio de peso, Cr 2.0 mg/dL (basal 1.2), FEUrea 24%, EGO con cilindros hialinos, sin leucocituria, cristales ni eosinofilia. ¿Qué mecanismo explica la caída del filtrado glomerular?', opts: ['Dilatación de la eferente por falta de angiotensina II', 'Necrosis del túbulo proximal por acumulación del fármaco', 'Inflamación intersticial por hipersensibilidad al fármaco', 'Obstrucción de los túbulos por cristales del fármaco', 'Constricción de la aferente por falta de prostaglandinas'], ans: 4,
      exp: 'Con ERC, edad avanzada y diurético, la perfusión del glomérulo depende de las prostaglandinas que dilatan la aferente. El naproxeno las bloquea, la aferente se cierra y cae la presión de filtración: LRA prerrenal hemodinámica. Como toma furosemida, la FENa no sirve; la FEUrea menor de 35% y los cilindros hialinos confirman el origen prerrenal.', why: ['Ese es el efecto de un IECA o ARA-II, que el paciente no toma; el naproxeno no bloquea la angiotensina II.', 'La necrosis tubular daría cilindros granulosos y FEUrea mayor de 50%; aquí la FEUrea de 24% y los cilindros hialinos indican túbulo sano.', 'La nefritis intersticial daría leucocituria, cilindros leucocitarios o eosinofilia, y el sedimento solo muestra cilindros hialinos.', 'La nefropatía por cristales es propia de aciclovir, metotrexato, sulfas o indinavir, no de los AINE, y el sedimento no tiene cristales.', ''], ref: 'KDIGO LRA 2012 · Harrison 21e' }
  ],

  cases: [
    { id: 'g-lra', topic: 'lra', subj: 'nefro',
      title: 'La rodilla de doña Carmen', place: 'Urgencias',
      patient: { name: 'Carmen', age: 74, sex: 'M', skin: '#E2B08A', hair: '#D9D9E3', gown: '#E79AB3' },
      intro: 'Tiene HTA tratada con losartán 100 mg e hidroclorotiazida 25 mg. Por dolor de rodilla toma ibuprofeno 400 mg c/8 h desde hace 10 días. Lleva 3 días con diarrea. Llega débil y mareada.',
      extra: { label: 'K⁺', unit: 'mEq/L' },
      start: { FC: 52, PAS: 96, PAD: 58, SpO2: 97, FR: 20, X: 6.9 },
      nodes: [
        { tag: 'Llegada', ecg: 'peakedT',
          text: 'Cr 2.6 mg/dL (basal 0.9), K 6.9 mEq/L, HCO₃ 17. El monitor muestra T picudas y PR largo.',
          q: '¿Qué das primero?',
          A: { t: 'Gluconato de calcio al 10%, 10 mL IV en 2–3 min', ok: true, res: 'Las T siguen picudas, pero el QRS se mantiene angosto. Ganaste tiempo.' },
          B: { t: 'Poliestireno sulfonato 30 g VO y repetir el K en 6 h', ok: false, res: 'El quelante tarda horas. El QRS se ensancha. Tu residente le pasa calcio IV.', ecg: 'wide', vit: { FC: 44 } },
          after: { ecg: 'peakedT', vit: { FC: 52 } },
          why: 'Con cambios en el ECG, lo primero es estabilizar la membrana con calcio IV. No baja el potasio, pero protege del paro.' },
        { tag: 'Minuto 10', ecg: 'peakedT',
          text: 'Ya recibió calcio. El potasio sigue en 6.9.',
          q: '¿Ahora qué?',
          A: { t: 'Furosemida 80 mg IV en bolo para eliminar el potasio por orina', ok: false, res: 'Está hipovolémica: la furosemida empeora la perfusión renal y la hipotensión.', vit: { PAS: 86, PAD: 52 } },
          B: { t: 'Insulina rápida 10 U IV con 25 g de glucosa y salbutamol', ok: true, res: 'A los 60 min el potasio baja a 5.8 y el ECG mejora.' },
          after: { ecg: 'normal', vit: { FC: 76, X: 5.8 } },
          why: 'Después del calcio, se mete el potasio a la célula: insulina con glucosa (vigila hipoglucemia) y salbutamol. Los diuréticos solo sirven para eliminarlo si hay buen volumen y orina.' },
        { tag: 'Hora 1', ecg: 'normal', vit: { FC: 102, PAS: 98, PAD: 60 },
          text: 'EGO: densidad 1.028, sedimento con cilindros hialinos. Na urinario 11, FENa 0.3%, osmolaridad urinaria 620. BUN 64.',
          q: '¿Qué tipo de LRA es y qué haces?',
          A: { t: 'Prerrenal: suspender ibuprofeno, losartán e HCTZ y reponer volumen con cristaloide balanceado', ok: true, res: 'Con 1.5 L de Hartmann mejora la PA y orina 0.8 mL/kg/h.', vit: { FC: 86, PAS: 118, PAD: 70 } },
          B: { t: 'NTA: suspender ibuprofeno, losartán e HCTZ, restringir líquidos y dar furosemida', ok: false, res: 'La hipoperfusión se prolonga… y puede convertir la prerrenal en una NTA de verdad.', vit: { PAS: 88, PAD: 54 } },
          why: 'Hipovolemia + triple golpe (AINE + ARA-II + diurético) + FENa <1% + orina concentrada + cilindros hialinos = prerrenal. Volumen y quitar la causa. El Hartmann no empeora la hiperkalemia y ayuda a corregir la acidosis.' },
        { tag: 'Hora 2', ecg: 'normal', vit: { FC: 86, PAS: 118, PAD: 70 },
          text: 'Creatinina basal 0.9 mg/dL; hoy 2.6 mg/dL.',
          q: '¿Qué estadio KDIGO tiene?',
          A: { t: 'Estadio 2', ok: true, res: '2.6 ÷ 0.9 = 2.9 veces la basal: estadio 2.' },
          B: { t: 'Estadio 3', ok: false, res: 'Para estadio 3 necesitaría ≥3 veces la basal (≥2.7), Cr ≥4.0 o diálisis.' },
          why: 'Estadio 1: 1.5–1.9 veces · Estadio 2: 2.0–2.9 veces · Estadio 3: ≥3 veces, Cr ≥4.0 o terapia de reemplazo renal.' },
        { tag: 'Día 3', ecg: 'normal', vit: { FC: 78, PAS: 132, PAD: 78, SpO2: 98, FR: 16, X: 4.6 },
          text: 'Cr 1.2 mg/dL con diuresis adecuada. Su hija pregunta qué medicamentos debe tomar al alta.',
          q: '¿Qué indicas?',
          A: { t: 'Suspender el losartán porque causó la LRA y cambiar el ibuprofeno por celecoxib', ok: false, res: 'Pierde la protección a largo plazo del ARA-II, y el celecoxib también reduce la perfusión renal: en 2 semanas regresa con otra LRA.' },
          B: { t: 'Reiniciar losartán ya euvolémica, Cr y K en 1–2 semanas, y paracetamol en vez de ibuprofeno', ok: true, res: 'Le das un plan para “días de enfermedad”: si vuelve a tener diarrea o vómito, suspender temporalmente losartán y diurético.' },
          why: 'El ARA-II protege a largo plazo, pero se reinicia con euvolemia y vigilancia. En adultos mayores con HTA o ERC se evitan los AINE orales; para la gonartrosis, AINE tópico o paracetamol.' }
      ] }
  ]
};
