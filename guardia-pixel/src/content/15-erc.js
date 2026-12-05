// Tema 6 · Enfermedad renal crónica (Nefrología, semana 2)
const T = { topic: 'erc', subj: 'nefro' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    erc: {
      hook: 'Clasificar bien (G y A), proteger el riñón con los fármacos correctos y manejar las complicaciones: anemia, mineral óseo, acidosis y potasio.',
      anim: 'erc',
      video: [
        { ch: 'Qué es y cómo se clasifica', sc: [
          { v: { k: 'title', t: 'Enfermedad renal crónica', s: 'Tema 6 · Nefrología' },
            say: 'Bienvenido a la guardia. La enfermedad renal crónica avanza en silencio hasta que ya es tarde. Hoy vas a aprender a clasificarla, a frenar su progresión con los fármacos correctos y a manejar sus complicaciones.' },
          { v: { k: 'case', t: 'Consulta de Medicina Interna', p: { name: 'Pedro', age: 63, sex: 'H', skin: '#BF8A64', hair: '#A6A6B0', gown: '#7FB2E5' }, text: 'DM2 de 18 años e HTA. Toma metformina, glibenclamida y enalapril. TFG 34 en dos mediciones con 4 meses de diferencia.', vit: { PA: '148/84', TFG: '34', 'Alb/Cr': '540' } },
            say: 'Conoce a don Pedro, de sesenta y tres años, diabético desde hace dieciocho años e hipertenso. Toma metformina, glibenclamida y enalapril. Su tasa de filtración glomerular es de treinta y cuatro en dos mediciones separadas por cuatro meses, y tiene mucha albúmina en la orina.' },
          { v: { k: 'big', h: 'Definición de ERC', t: '>3 meses', s: 'TFG <60 o daño renal (albuminuria ≥30 mg/g, sedimento, imagen o biopsia) que persiste.' },
            say: 'La definición tiene una palabra clave: tiempo. Es una tasa de filtración menor de sesenta, o un marcador de daño como albuminuria de treinta o más, que persiste por más de tres meses. Una sola creatinina alta no basta.' },
          { v: { k: 'range', t: 'G: filtración glomerular', unit: 'mL/min', min: 0, max: 120,
              bands: [[15, 'G5 · falla renal', 'bad', 1], [30, 'G4', 'bad', 1], [45, 'G3b', 'warn', 1], [60, 'G3a', 'warn', 1], [90, 'G2', 'ok', 1], [120, 'G1', 'ok']],
              stops: [105, 75, 52, 37, 22, 8], at: [0, 2, 3, 4, 5, 6] },
            say: 'Se clasifica por causa, por filtración y por albuminuria. G uno es una filtración de noventa o más. G dos, de sesenta a ochenta y nueve. G tres a, de cuarenta y cinco a cincuenta y nueve. G tres b, de treinta a cuarenta y cuatro. G cuatro, de quince a veintinueve. Y G cinco, menos de quince: es la falla renal.' },
          { v: { k: 'range', t: 'A: albúmina/creatinina en orina', unit: 'mg/g', min: 0, max: 1000,
              bands: [[30, 'A1 · normal o leve', 'ok', 1], [300, 'A2 · moderada', 'warn'], [1000, 'A3 · grave', 'bad']],
              stops: [12, 150, 700], at: [0, 2, 3] },
            say: 'Luego la albuminuria, medida como cociente albúmina creatinina en una muestra de orina. A uno, menos de treinta miligramos por gramo. A dos, de treinta a trescientos. Y A tres, más de trescientos: el glomérulo deja escapar mucha albúmina.' },
          { v: { k: 'quiz', q: 'Pedro: TFG 34 y albúmina/creatinina de 540 mg/g. ¿Clasificación?', opts: ['G3a A2', 'G3b A3', 'G4 A3'], a: 1 },
            say: 'Pausa. Pedro tiene filtración de treinta y cuatro y un cociente albúmina creatinina de quinientos cuarenta. ¿Cómo lo clasificas?',
            exp: 'G tres b, A tres. Treinta y cuatro está entre treinta y cuarenta y cuatro, y quinientos cuarenta supera trescientos. Las causas más frecuentes son la diabetes y la hipertensión.' },
          { v: { k: 'vs', cmp: 'lra-erc', rows: [0, 1, 4] },
            say: '¿Aguda o crónica? En la crónica la creatinina ya estaba alta, hay anemia y alteraciones del fósforo y la paratohormona, y los riñones son pequeños y ecogénicos. Ojo: la diabetes, la amiloidosis, la poliquistosis y el VIH dan riñones grandes aunque la enfermedad sea crónica.' }
        ] },
        { ch: 'Cómo se pierde el riñón', sc: [
          { v: { k: 'anim', id: 'erc', step: 0 },
            say: '¿Por qué la enfermedad avanza aunque controles la causa? Cuando se pierden nefronas, las que quedan trabajan de más. Sus glomérulos se agrandan y cada uno filtra más. Es la hiperfiltración: al principio compensa, pero las desgasta.' },
          { v: { k: 'anim', id: 'erc', step: 1 },
            say: 'Esa compensación tiene un precio. Con la aferente dilatada y la eferente contraída, sube la presión dentro del glomérulo. La barrera se daña, deja escapar albúmina a la orina y el glomérulo se cicatriza. La albuminuria marca el daño y además acelera la progresión.' }
        ] },
        { ch: 'Nefroprotección', sc: [
          { v: { k: 'anim', id: 'erc', step: 2 },
            say: 'Aquí está la clave del tratamiento. El IECA o ARA dos dilata la eferente y deja salir la presión. El inhibidor de SGLT2 hace que llegue más sodio a la mácula densa, que contrae la aferente. Las dos maniobras bajan la presión glomerular y la albuminuria.' },
          { v: { k: 'predict', q: 'Pedro empieza dapagliflozina. ¿Qué le pasa a su TFG en las primeras semanas?', opts: ['Sube un poco', 'Baja un poco', 'No cambia'], a: 1,
              then: { k: 'mech', t: 'La caída que protege',
                nodes: [{ id: 'sg', l: 'Dapagliflozina', ic: 'pill', at: [0, 0] }, { id: 'pre', l: 'Presión glom.', ic: 'gauge', st: 'down', at: [1, 0] }, { id: 'tfg', l: 'TFG 34 a 30', ic: 'kidney', st: 'down', at: [2, 0] },
                  { id: 'alb', l: 'Albuminuria', ic: 'fluid', st: 'down', at: [1, 1] }, { id: 'pro', l: 'Menos cicatriz', ic: 'kidney', st: 'ok', at: [2, 1] }],
                links: [['sg', 'pre'], ['pre', 'tfg'], ['pre', 'alb'], ['alb', 'pro']],
                beats: [['sg', 'pre'], 'tfg', 'alb', 'pro'] } },
            say: 'Predice. Pedro empieza dapagliflozina, un fármaco que protege el riñón. ¿Qué le pasa a su filtración en las primeras semanas?',
            exp: 'Baja un poco: la dapagliflozina baja la presión dentro del glomérulo, como acabas de ver. Con menos presión, cada glomérulo filtra un poco menos, y la filtración de Pedro cae unos puntos. Pero con menos presión también se escapa menos albúmina por la barrera. El glomérulo se desgasta y se cicatriza más despacio: a la larga, el riñón dura más. Esa pequeña caída inicial es esperada: es el mismo efecto que lo protege.' },
          { v: { k: 'list', t: 'Las 4 llaves', items: ['PA: PAS <120 si se tolera (KDIGO)', 'IECA o ARA-II a dosis máxima si hay albuminuria', 'iSGLT2 con TFG ≥20', 'Finerenona: DM2 con albuminuria y K normal', 'Además: arGLP-1 en DM2, estatina, sin AINE'] },
            say: 'La nefroprotección tiene cuatro llaves. Controla la presión: KDIGO propone una sistólica menor de ciento veinte si se tolera. IECA o ARA dos a dosis máxima si hay albuminuria. Inhibidor de SGLT2 con filtración de veinte o más. Y finerenona si es diabético con albuminuria y potasio normal. Suma semaglutida en diabetes, estatina y nada de antiinflamatorios.' },
          { v: { k: 'range', t: 'Creatinina al iniciar IECA, ARA2 o iSGLT2', unit: '% de alza', min: 0, max: 60,
              bands: [[30, 'Esperado: continúa', 'ok'], [60, 'Busca otra causa', 'bad']],
              stops: [15, 45] },
            say: 'Si la creatinina sube treinta por ciento o menos al iniciar un IECA, un ARA dos o un inhibidor de SGLT2, es el efecto esperado: continúa y vigila. Si sube más de treinta por ciento, busca otra causa: deshidratación, antiinflamatorios o estenosis de arteria renal.' },
          { v: { k: 'quiz', q: 'Pedro inicia dapagliflozina y su TFG baja de 34 a 30 (≈12%). ¿Qué haces?', opts: ['Suspenderla y vigilar', 'Continuarla y vigilar'], a: 1 },
            say: 'Pausa. Dos semanas después de iniciar dapagliflozina, la filtración de Pedro baja de treinta y cuatro a treinta. ¿Qué haces?',
            exp: 'Continuar y vigilar. Es una caída hemodinámica de alrededor de doce por ciento, menor del treinta. A largo plazo, esa misma baja de presión es lo que protege al riñón.' },
          { v: { k: 'list', t: 'Ajusta los fármacos', items: ['Metformina: TFG 30–44 máx 1 g/día; <30 suspender', 'Glibenclamida: evitar (hipoglucemia)', 'Sin AINE; ajusta antibióticos y enoxaparina', 'Días de enfermedad: pausa IECA/ARA, iSGLT2, metformina'] },
            say: 'Revisa también la lista de medicamentos. La metformina se limita a mil miligramos al día con filtración de treinta a cuarenta y cuatro, y se suspende por debajo de treinta. La glibenclamida se evita por hipoglucemia prolongada. Y si se deshidrata, pausa por unos días el IECA o ARA dos, el inhibidor de SGLT2 y la metformina.' },
          { v: { k: 'mnemo', t: 'Las 4 llaves de la nefroprotección', d: 'Presión controlada · IECA o ARA-II si hay albuminuria · iSGLT2 con TFG ≥20 · Finerenona si DM2 con albuminuria. Nunca IECA + ARA-II.' },
            say: 'Para recordarlo, piensa en cuatro llaves que cierran la puerta a la diálisis: presión controlada, IECA o ARA dos, inhibidor de SGLT2 y finerenona. Y nunca combines un IECA con un ARA dos.' }
        ] },
        { ch: 'Lo que el riñón deja de fabricar', sc: [
          { v: { k: 'anim', id: 'erc', step: 3 },
            say: 'El riñón también es una glándula. Fabrica eritropoyetina y activa la vitamina D. Al perder nefronas, baja la eritropoyetina y la médula ósea hace menos eritrocitos: anemia normocítica. Y baja el calcitriol, así que el intestino absorbe menos calcio.' },
          { v: { k: 'list', t: 'Anemia de la ERC', items: ['Normocítica; descarta otras causas', 'Primero hierro: TSAT ≤30% y ferritina ≤500', 'AEE si Hb <10 con hierro repleto', 'Meta Hb ≤11.5 g/dL: no normalizar'] },
            say: 'La anemia renal es normocítica, pero antes descarta otras causas. Primero repón hierro si la saturación de transferrina es de treinta por ciento o menos y la ferritina de quinientos o menos. Si la hemoglobina sigue menor de diez, agrega un agente estimulante de eritropoyesis, sin pasar de once punto cinco.' },
          { v: { k: 'quiz', q: 'Hb 9.0 g/dL, ferritina 60 y TSAT 12%. ¿Primer paso?', opts: ['Eritropoyetina, meta Hb 13', 'Hierro, de preferencia IV'], a: 1 },
            say: 'Pausa. Un año después, Pedro tiene hemoglobina de nueve, ferritina de sesenta y saturación de transferrina de doce por ciento. ¿Qué indicas primero?',
            exp: 'Hierro, de preferencia intravenoso. Tiene ferropenia y, sin hierro, la eritropoyetina funciona mal. Además, buscar una hemoglobina de trece aumenta los eventos vasculares cerebrales y las trombosis.' }
        ] },
        { ch: 'Lo que el riñón deja de eliminar', sc: [
          { v: { k: 'anim', id: 'erc', step: 4 },
            say: 'Ahora lo que se acumula. El riñón ya no elimina bien el fósforo, el potasio ni la carga de ácido. El fósforo alto y el calcio bajo estimulan a las paratiroides: sube la paratohormona y saca calcio del hueso.' },
          { v: { k: 'mech', t: 'Mineral óseo: dónde frena cada fármaco',
              nodes: [{ id: 'ren', l: 'Pocas nefronas', ic: 'kidney', st: 'down', at: [0, 0] }, { id: 'p', l: 'Fósforo', ic: 'crystal', st: 'up', at: [1, 0] },
                { id: 'vd', l: 'Calcitriol', ic: 'hormone', st: 'down', at: [0, 1] }, { id: 'ca', l: 'Calcio', ic: 'ca', st: 'down', at: [1, 1] },
                { id: 'pth', l: 'Paratohormona', ic: 'thyroid', st: 'up', at: [2, 1] }, { id: 'hue', l: 'Hueso y vasos', ic: 'bone', st: 'bad', at: [2, 2] }],
              links: [['ren', 'p'], ['ren', 'vd'], ['vd', 'ca'], ['p', 'pth'], ['ca', 'pth'], ['pth', 'hue']],
              beats: [['ren', 'p', 'vd'], ['ca', 'pth'], 'hue'],
              block: [{ at: 'p', by: 'Dieta y quelante', ic: 'pill' }, { at: 'ca>pth', by: 'Calcitriol o análogo', ic: 'pill' }, { at: 'pth', by: 'Cinacalcet', ic: 'pill' }] },
            say: 'Junta las piezas: el riñón de Pedro elimina poco fósforo y activa poca vitamina D. Con el fósforo alto y el calcio bajo, las paratiroides trabajan sin parar: es el hiperparatiroidismo secundario. El resultado es un hueso débil y fósforo con calcio pegado en las arterias: calcificación vascular. El primer freno es el fósforo: dieta baja en fósforo y un quelante, sevelamer si hay calcio alto o calcificación. Luego, calcitriol o un análogo, que calma a las paratiroides. Ya en diálisis se agrega cinacalcet y, si todo falla, paratiroidectomía.' },
          { v: { k: 'list', t: 'Potasio, ácido y volumen', items: ['Acidosis: bicarbonato oral si HCO₃ <18', 'Hiper-K: dieta, sin AINE, quelantes', 'Mantén IECA/ARA-II con patiromer o ciclosilicato', 'Volumen: sodio <2 g/día y diurético de asa'] },
            say: 'La acidosis metabólica se trata con bicarbonato oral cuando el bicarbonato sérico baja de dieciocho, porque desgasta hueso y músculo. Para la hiperkalemia: dieta, suspender antiinflamatorios y quelantes como patiromer o ciclosilicato de zirconio. Así puedes mantener el IECA o ARA dos que protege el riñón.' },
          { v: { k: 'list', t: 'Uremia: lo más tardío', items: ['Pericarditis y encefalopatía', 'Prurito, náusea y neuropatía', 'Sangrado por plaquetas que no funcionan'] },
            say: 'Con filtración muy baja aparece la uremia: pericarditis, encefalopatía, prurito, náusea y neuropatía. El sangrado urémico se debe a plaquetas que no funcionan, aunque su número sea normal, y responde a desmopresina.' },
          { v: { k: 'predict', q: 'Con todo lo que viste, ¿de qué es más probable que muera Pedro?', opts: ['De uremia', 'Del corazón', 'De infección'], a: 1,
              then: { k: 'organ', t: 'El corazón del renal crónico', c3: 'erc', scale: 1, ids: ['ventricular-wall', 'ventricular-wall'],
                ls: ['HVI: presión, volumen, anemia', 'Infarto, falla o arritmia'] } },
            say: 'Predice. Con todo lo que viste, ¿de qué es más probable que muera Pedro?',
            exp: 'Del corazón: en la enfermedad renal crónica la primera causa de muerte es cardiovascular, mucho antes que la uremia. La presión alta, el exceso de volumen y la anemia obligan al ventrículo izquierdo a trabajar más, y su pared se engruesa. Ese ventrículo grueso, con arterias calcificadas, puede terminar en infarto, insuficiencia cardiaca o arritmias. Por eso a Pedro le importan tanto la presión, la estatina y los fármacos que protegen al riñón y al corazón.' }
        ] },
        { ch: 'Preparar el final', sc: [
          { v: { k: 'flow', t: 'TFG <30: planea la terapia', steps: ['Referir a Nefrología', 'Educar: HD, DP, trasplante, conservador', 'Fístula AV en brazo no dominante', 'Diálisis por síntomas, no por cifra'] },
            say: 'Con filtración menor de treinta, o albuminuria de trescientos o más, envía a Nefrología. Explica las opciones: hemodiálisis, diálisis peritoneal, trasplante y manejo conservador. Planea una fístula arteriovenosa en el brazo no dominante con meses de anticipación y protege esas venas. La diálisis se inicia por síntomas o complicaciones, no por una cifra.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Cr ↑ ≤30% al iniciar IECA, ARA-II o iSGLT2 no es motivo para suspenderlos. Y en la anemia: primero hierro, luego eritropoyetina.' },
            say: 'La perla para el examen: que la creatinina suba hasta treinta por ciento al iniciar un IECA, un ARA dos o un inhibidor de SGLT2 no es motivo para suspenderlos. Y en la anemia, primero hierro y luego eritropoyetina. Ahora ve a las preguntas del tema.' }
        ] }
      ],
      compare: ['lra-erc'],
      nn: [['chronic-kidney-disease', 'Chronic Kidney Disease']],
      yt: 'chronic kidney disease',
      sections: [
        { h: 'Definición y clasificación (KDIGO 2024)', html: `
<p><b>ERC</b> = alteración de estructura o función renal por <b>más de 3 meses</b>: TFG &lt;60 o algún marcador de daño (albuminuria ≥30 mg/g, sedimento anormal, alteraciones tubulares, histología, imagen o trasplante).</p>
<p>Se clasifica por <b>Causa, G (TFG) y A (albuminuria)</b>.</p>
<div class="tablewrap"><table class="mini">
<tr><th>G</th><th>TFG (mL/min/1.73 m²)</th><th>A</th><th>Albúmina/creatinina</th></tr>
<tr><td>G1</td><td>≥90</td><td>A1</td><td>&lt;30 mg/g</td></tr>
<tr><td>G2</td><td>60–89</td><td>A2</td><td>30–300 mg/g</td></tr>
<tr><td>G3a</td><td>45–59</td><td>A3</td><td>&gt;300 mg/g</td></tr>
<tr><td>G3b</td><td>30–44</td><td></td><td></td></tr>
<tr><td>G4</td><td>15–29</td><td></td><td></td></tr>
<tr><td>G5</td><td>&lt;15</td><td></td><td></td></tr>
</table></div>
<ul>
<li>Causas principales: DM (la primera), HTA, glomerulonefritis, poliquistosis.</li>
<li>Estima la TFG con CKD-EPI 2021 (sin raza); confirma con cistatina C si hay duda (sarcopenia, amputación).</li>
<li>Pista de cronicidad: riñones pequeños en el USG. Excepciones con riñones grandes: DM, amiloidosis, poliquistosis, VIH.</li>
</ul>
<p><b>Mapa de riesgo (G × A)</b>: bajo = G1–G2 A1 · moderado = G1–G2 A2 o G3a A1 · alto = G1–G2 A3, G3a A2 o G3b A1 · muy alto = G3a A3, G3b A2–A3 y cualquier G4–G5. A mayor riesgo, más seguimiento y referencia más temprana.</p>` },
        { h: 'Nefroprotección', html: `
<ul>
<li><b>PA</b>: KDIGO propone PAS &lt;120 si se tolera (medición estandarizada).</li>
<li><b>IECA o ARA-II</b> a dosis máxima tolerada si hay albuminuria. La creatinina puede subir hasta 30% al iniciar: es esperable; si sube más, revisa volumen, fármacos y estenosis renal.</li>
<li><b>iSGLT2</b>: en DM2 con ERC y TFG ≥20; sin DM si TFG ≥20 con albuminuria ≥200 mg/g o IC (y se sugieren con TFG 20–45 aunque la albuminuria sea menor).</li>
<li><b>Finerenona</b> (ARM no esteroideo): DM2 con albuminuria persistente pese a IECA/ARA-II, con K normal.</li>
<li><b>arGLP-1</b> (semaglutida): en DM2 con ERC, reduce progresión y eventos (FLOW).</li>
<li><b>Estatina</b> (o estatina + ezetimiba) en ≥50 años con ERC sin diálisis; no se inicia en diálisis.</li>
<li>Evita nefrotóxicos (AINE), ajusta dosis a la TFG, deja de fumar, sodio &lt;2 g/día, proteína ~0.8 g/kg/día en G3–G5 sin diálisis.</li>
</ul>` },
        { h: 'Complicaciones', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Complicación</th><th>Por qué</th><th>Qué haces</th></tr>
<tr><td><b>Anemia</b> normocítica</td><td>Menos eritropoyetina; también ferropenia e inflamación</td><td>Primero hierro (si TSAT ≤30% y ferritina ≤500). Agente estimulante de eritropoyesis si Hb &lt;10. Meta Hb ≤11.5: normalizarla aumenta EVC y trombosis</td></tr>
<tr><td><b>Mineral óseo</b></td><td>↓ excreción de fósforo, ↓ calcitriol, ↑ FGF-23 → hipocalcemia → <b>hiperparatiroidismo secundario</b></td><td>Restringir fósforo, quelantes (sevelamer si hay hipercalcemia o calcificación vascular; carbonato de calcio), calcitriol o análogos, cinacalcet, paratiroidectomía</td></tr>
<tr><td><b>Acidosis metabólica</b></td><td>No se excreta la carga ácida</td><td>Bicarbonato oral si HCO₃ &lt;18</td></tr>
<tr><td><b>Hiperkalemia</b></td><td>Menos excreción; IECA/ARA-II/ARM</td><td>Dieta, suspender AINE, quelantes (patiromer, ciclosilicato de zirconio) para poder mantener el bloqueo del SRAA</td></tr>
<tr><td><b>Volumen e HTA</b></td><td>Retención de sodio</td><td>Restricción de sodio y diuréticos de asa</td></tr>
<tr><td><b>Uremia</b></td><td>Toxinas no eliminadas</td><td>Pericarditis, encefalopatía, prurito, neuropatía, sangrado por disfunción plaquetaria (desmopresina antes de procedimientos)</td></tr>
</table></div>
<p>La <b>enfermedad cardiovascular</b> es la principal causa de muerte en ERC.</p>` },
        { h: 'Fármacos y estudios a cuidar', html: `
<ul>
<li>Metformina: TFG 30–44 máx 1 000 mg/día; &lt;30 suspender.</li>
<li>Evita AINE, ajusta antibióticos, gabapentina, enoxaparina, digoxina, colchicina.</li>
<li>Gadolinio con TFG &lt;30 o en diálisis: si el estudio es necesario, usa agentes del grupo II (macrocíclicos) a la menor dosis; con ellos el riesgo de fibrosis sistémica nefrogénica es muy bajo. Evita los del grupo I. Contraste yodado con prevención.</li>
<li>Glibenclamida: evitar (hipoglucemia prolongada).</li>
</ul>` },
        { h: 'Referencia y preparación para terapia de reemplazo', html: `
<ul>
<li><b>Envía a Nefrología</b> si: TFG &lt;30, albuminuria ≥300 mg/g, caída rápida de la TFG, cilindros eritrocitarios o hematuria no urológica, HTA refractaria, potasio persistentemente alterado, litiasis recurrente o causa hereditaria.</li>
<li>Con TFG &lt;30: educar sobre opciones (hemodiálisis, diálisis peritoneal, trasplante preventivo, manejo conservador).</li>
<li><b>Fístula arteriovenosa</b> (acceso de elección) meses antes de necesitar diálisis; protege las venas del brazo no dominante (sin venopunciones ni catéteres).</li>
<li>La diálisis se inicia por síntomas o complicaciones (uremia, volumen, potasio, acidosis, desnutrición), no por una cifra aislada de TFG (estudio IDEAL).</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Hiperfiltración</b>: al perder nefronas, las que quedan dilatan su aferente y la angiotensina II contrae su eferente. Cada glomérulo filtra más, pero con presión alta.</li>
<li>La presión alta daña la barrera: aparece <b>albuminuria</b>, que además inflama el túbulo y el intersticio. Resultado: glomeruloesclerosis y fibrosis, y se pierden más nefronas (círculo vicioso).</li>
<li><b>Por eso protegen</b> el IECA o ARA-II (dilatan la eferente) y el iSGLT2 (más sodio a la mácula densa → contrae la aferente): los dos bajan la presión glomerular. La TFG cae un poco al inicio y luego se estabiliza.</li>
<li><b>Lo que deja de fabricar</b>: eritropoyetina (anemia normocítica) y calcitriol (menos absorción intestinal de calcio).</li>
<li><b>Lo que deja de eliminar</b>: fósforo (↑ FGF-23 y PTH), potasio, ácido (acidosis con brecha aniónica normal en etapas intermedias y elevada en las avanzadas), sodio y agua (HTA, edema) y toxinas urémicas.</li>
</ul>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Contraindicación o precaución</th></tr>
<tr><td>IECA o ARA-II</td><td>Dilatan la eferente: ↓ presión glomerular y albuminuria</td><td>Hiperkalemia; Cr ↑ ≤30% al inicio; tos y angioedema (IECA)</td><td>Embarazo; nunca juntos; pausa en días de enfermedad</td></tr>
<tr><td>iSGLT2 (dapagliflozina, empagliflozina)</td><td>Más sodio a la mácula densa → contrae la aferente</td><td>Micosis genital, depleción de volumen, cetoacidosis euglucémica (DM)</td><td>Iniciar con TFG ≥20; suspender en enfermedad aguda, ayuno o cirugía</td></tr>
<tr><td>Finerenona</td><td>Antagonista mineralocorticoide no esteroideo (antiinflamatorio y antifibrótico)</td><td>Hiperkalemia</td><td>No iniciar si K &gt;5.0 o TFG &lt;25</td></tr>
<tr><td>Semaglutida (arGLP-1)</td><td>Frena la progresión renal y los eventos CV en DM2 con ERC</td><td>Náusea, vómito</td><td>Carcinoma medular de tiroides o MEN2</td></tr>
<tr><td>Sevelamer</td><td>Quelante de fósforo sin calcio</td><td>Molestias digestivas</td><td>Obstrucción intestinal</td></tr>
<tr><td>Carbonato o acetato de calcio</td><td>Quelante de fósforo con calcio</td><td>Hipercalcemia, calcificación vascular</td><td>Hipercalcemia o calcificación vascular</td></tr>
<tr><td>Cinacalcet</td><td>Calcimimético: ↓ PTH</td><td>Hipocalcemia, náusea</td><td>Se usa en diálisis; hipocalcemia</td></tr>
<tr><td>Agente estimulante de eritropoyesis</td><td>Estimula la médula ósea</td><td>HTA, trombosis del acceso, EVC si se busca Hb alta</td><td>No pasar de Hb 11.5; precaución con cáncer activo o EVC previo</td></tr>
<tr><td>Patiromer · ciclosilicato de zirconio sódico</td><td>Atrapan potasio en el intestino</td><td>Hipomagnesemia (patiromer); edema (ciclosilicato, aporta sodio)</td><td>Separar el patiromer de otros fármacos orales</td></tr>
<tr><td>Bicarbonato de sodio</td><td>Corrige la acidosis</td><td>Carga de sodio, edema</td><td>Sobrecarga de volumen</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>“TFG 55 una sola vez después de una gastroenteritis” → <b>todavía no es ERC</b>: repite en 3 meses.</li>
<li>“Cr sube 20% dos semanas después de iniciar IECA o iSGLT2” → <b>continúa y vigila</b>.</li>
<li>“Hb 9, ferritina 60, TSAT 12%” → <b>hierro</b> antes que eritropoyetina.</li>
<li>“En diálisis con eritropoyetina y Hb 13” → <b>baja o suspende la dosis</b>.</li>
<li>“Fósforo alto con calcio alto o calcificaciones vasculares” → <b>sevelamer</b>, no quelantes de calcio.</li>
<li>“DM2 con albuminuria pese a ARA-II + iSGLT2, K normal” → <b>finerenona</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Las 4 llaves de la nefroprotección', d: 'Controlar la PA, IECA o ARA-II si hay albuminuria, iSGLT2 con TFG ≥20 y finerenona si es DM2 con albuminuria. Encima: estatina, sin AINE y dosis ajustadas.' },
      pearl: 'Que la creatinina suba hasta 30% al iniciar un IECA o ARA-II no es motivo para suspenderlo: es el efecto hemodinámico esperado.',
      trap: 'Dar eritropoyetina a un paciente con ERC y ferropenia sin reponer hierro primero, o buscar una Hb de 13: aumenta los EVC y las trombosis sin beneficio.',
      guide: [
        'Meta de PA en ERC: KDIGO 2021 propone PAS <120 si se tolera; la ESC 2024 y la AHA/ACC 2025 usan metas de 120–129 o <130/80. ⚠️ Pregunta cuál usa tu profesor.',
        'iSGLT2 sin diabetes: KDIGO 2024 los recomienda con TFG ≥20 y albuminuria ≥200 mg/g o IC, y los sugiere con TFG 20–45 aunque la albuminuria sea menor.',
        'Gadolinio en ERC avanzada: textos antiguos dicen “evitarlo con TFG <30”. El consenso ACR–NKF 2021 indica que con agentes del grupo II el riesgo de fibrosis sistémica nefrogénica es muy bajo y no debe negarse un estudio necesario. ⚠️ Depende de la guía que use tu profesor.'
      ],
      refs: [
        'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int 2024.',
        'KDIGO 2022 Diabetes in CKD; KDIGO 2021 Blood Pressure in CKD; KDIGO 2012 Anemia in CKD; KDIGO 2017 CKD-MBD.'
      ]
    }
  },

  compares: {
    'lra-erc': {
      topic: 'erc', a: 'Lesión renal aguda', b: 'Enfermedad renal crónica',
      rows: [
        ['Tiempo', 'Horas a días (≤7 días para la definición)', '>3 meses'],
        ['Creatinina previa', 'Normal hace poco', 'Ya estaba alta'],
        ['Tamaño renal (USG)', 'Normal o aumentado', 'Pequeños y ecogénicos (salvo DM, amiloidosis, poliquistosis, VIH)'],
        ['Anemia', 'Puede no haber', 'Normocítica frecuente'],
        ['Mineral óseo', 'Normal al inicio', 'Fósforo alto, PTH alta, calcitriol bajo'],
        ['Reversibilidad', 'Frecuentemente reversible', 'Progresiva; se busca frenarla'],
        ['TFG estimada', 'No es válida (creatinina inestable)', 'Válida con creatinina estable']
      ]
    }
  },

  anims: {
    erc: {
      title: 'El riñón que se apaga',
      steps: [
        { cap: '<b>Menos nefronas, más trabajo.</b> Al perderse nefronas, las que quedan agrandan su glomérulo y cada una filtra más: hiperfiltración. Al principio compensa, pero las desgasta.',
          labels: [[28, 10, 'Hiperfiltra'], [80, 12, 'Nefrona perdida'], [80, 114, 'Glomérulo grande']] },
        { cap: '<b>Presión alta y albuminuria.</b> Con la aferente dilatada y la eferente contraída sube la presión dentro del glomérulo. La barrera se daña, se escapa albúmina a la orina y el glomérulo se cicatriza.',
          labels: [[28, 26, 'Aferente dilatada'], [124, 10, 'Eferente contraída'], [74, 24, 'Presión ↑'], [104, 108, 'Albúmina en orina']] },
        { cap: '<b>Nefroprotección.</b> El IECA o ARA-II dilata la eferente; el iSGLT2 hace que llegue más sodio a la mácula densa, que contrae la aferente. Bajan la presión glomerular y la albuminuria (la TFG cae un poco al inicio: es esperado).',
          labels: [[28, 28, 'iSGLT2: contrae'], [122, 8, 'IECA/ARA: dilata'], [80, 22, 'Presión ↓'], [26, 88, 'Mácula densa']] },
        { cap: '<b>Lo que deja de fabricar.</b> Menos eritropoyetina: la médula ósea hace menos eritrocitos (anemia normocítica). Menos calcitriol: el intestino absorbe menos calcio.',
          labels: [[48, 22, 'EPO ↓'], [124, 6, 'Médula ósea'], [122, 56, 'Anemia'], [50, 98, 'Calcitriol ↓'], [118, 114, 'Absorbe menos Ca']] },
        { cap: '<b>Lo que deja de eliminar.</b> Se acumulan fósforo, potasio y ácido: hiperfosfatemia, hiperkalemia (T picudas) y acidosis metabólica. El fósforo alto y el calcio bajo suben la PTH, que saca calcio del hueso.',
          labels: [[80, 21, 'Fósforo, K y ácido ↑'], [83, 46, 'PTH ↑'], [138, 88, 'T picudas'], [30, 46, 'No se eliminan'], [84, 109, 'Hueso: sale Ca']] }
      ]
    }
  },

  cards: [
    ['Definición de ERC', 'TFG <60 o marcador de daño (albuminuria ≥30 mg/g…) por >3 meses'],
    ['Categorías G', 'G1 ≥90 · G2 60–89 · G3a 45–59 · G3b 30–44 · G4 15–29 · G5 <15'],
    ['Categorías A', 'A1 <30 · A2 30–300 · A3 >300 mg/g'],
    ['Riñones grandes con ERC', 'DM, amiloidosis, poliquistosis, VIH'],
    ['¿Cuánto puede subir la creatinina al iniciar IECA/ARA-II?', 'Hasta 30%: aceptable'],
    ['iSGLT2 en ERC: desde qué TFG', 'Iniciar con TFG ≥20'],
    ['Finerenona', 'ARM no esteroideo para DM2 con albuminuria pese a IECA/ARA-II, con K normal'],
    ['Anemia de ERC: primer paso', 'Corregir ferropenia (hierro) antes del estimulante de eritropoyesis'],
    ['Meta de Hb con estimulante de eritropoyesis', '≤11.5 g/dL (no normalizar)'],
    ['Patrón mineral óseo en ERC', 'Fósforo ↑, calcio ↓, PTH ↑, calcitriol ↓, FGF-23 ↑'],
    ['Quelante si hay hipercalcemia o calcificación vascular', 'Sevelamer (sin calcio)'],
    ['Sangrado urémico antes de una biopsia', 'Desmopresina'],
    ['Acceso de elección para hemodiálisis', 'Fístula arteriovenosa, meses antes'],
    ['Bicarbonato oral en ERC', 'Si HCO₃ <18 mEq/L'],
    ['Mecanismo nefroprotector del iSGLT2', 'Más sodio a la mácula densa → contrae la aferente → ↓ presión glomerular y albuminuria'],
    ['Hiperkalemia con IECA/ARA-II en ERC', 'Bajar el K (dieta, revisar fármacos, diurético, patiromer o ciclosilicato de zirconio) y mantener el bloqueo si se puede'],
    ['¿Cuándo pedir cistatina C?', 'Si la TFG por creatinina no es confiable: masa muscular muy alta o muy baja, amputación, suplementos de creatina'],
    ['Mapa de riesgo KDIGO: muy alto', 'G3a A3, G3b A2–A3 y cualquier G4–G5'],
    ['Pericarditis urémica', 'Indicación de diálisis urgente (con poca o sin heparina); a menudo sin la elevación difusa del ST típica']
  ],

  questions: [
    q({ id: 'erc-01', dif: 1,
      stem: 'Hombre de 67 años con TFG de 38 mL/min/1.73 m² y cociente albúmina/creatinina de 420 mg/g, estables por 6 meses. ¿Clasificación?',
      opts: ['G3a A2', 'G3b A3', 'G4 A3', 'G3b A2', 'G4 A2'],
      ans: 1,
      exp: 'TFG 30–44 = G3b y albuminuria >300 mg/g = A3. La persistencia por más de 3 meses confirma la ERC; ambos ejes (G y A) definen el riesgo.',
      why: ['G3a corresponde a TFG de 45 a 59 y A2 a albuminuria de 30 a 300 mg/g.', '', 'G4 corresponde a TFG de 15 a 29; con 38 está en G3b.', 'A2 es de 30 a 300 mg/g; con 420 mg/g la albuminuria ya es A3.', 'Ninguno de los dos coincide: G4 es TFG de 15 a 29 y A2 de 30 a 300 mg/g.'],
      ref: 'KDIGO 2024' }),

    q({ id: 'erc-02', dif: 1,
      stem: 'Mujer de 48 años con gastroenteritis hace 1 semana. Hoy TFG 55 mL/min/1.73 m²; nunca se había medido. EGO normal. ¿Tiene ERC?',
      opts: ['Sí: ERC G3a por TFG entre 45 y 59', 'Aún no: debe persistir más de 3 meses', 'Sí: una TFG menor de 60 basta para diagnosticarla', 'No: con EGO normal se descarta la ERC', 'No: la ERC se define solo por albuminuria'],
      ans: 1,
      exp: 'La ERC requiere persistencia >3 meses. Una TFG baja en el contexto de una enfermedad aguda puede ser LRA o un cambio transitorio: aún no se puede afirmar. Repite la creatinina (y la albuminuria) más adelante.',
      why: ['Antes de clasificarla como G3a hay que confirmar que la TFG baja persista más de 3 meses.', '', 'Un solo valor tras una gastroenteritis puede ser LRA o un cambio transitorio; falta el criterio de tiempo.', 'Un EGO normal no descarta ERC si la TFG baja persiste más de 3 meses.', 'La ERC se define por TFG menor de 60 o por marcadores de daño como la albuminuria, durante más de 3 meses.'],
      ref: 'KDIGO 2024' }),

    q({ id: 'erc-03', dif: 2,
      stem: 'Hombre de 55 años sin diabetes, con nefropatía por IgA. TFG 48, cociente albúmina/creatinina 650 mg/g. Toma losartán 100 mg. PA 128/78. ¿Qué agregas para proteger el riñón?',
      opts: ['Un IECA (enalapril o ramipril)', 'Un iSGLT2 (dapagliflozina o empagliflozina)', 'Un calcioantagonista (amlodipino o nifedipino)', 'Un diurético de asa (furosemida o bumetanida)', 'Un GLP-1 (semaglutida o liraglutida)'],
      ans: 1,
      exp: 'KDIGO 2024: en ERC sin DM con TFG ≥20 y albuminuria ≥200 mg/g, los iSGLT2 reducen la progresión renal y los eventos (DAPA-CKD, EMPA-KIDNEY). Se suman al ARA-II a dosis máxima.',
      why: ['Ya toma losartán; agregar un IECA es doble bloqueo del SRAA, con más hiperkalemia y LRA sin beneficio.', '', 'Bajan la PA, pero no tienen efecto antiproteinúrico adicional y su PA ya está en meta.', 'Se usan si hay sobrecarga de volumen; no reducen la progresión renal.', 'Su beneficio renal se demostró en DM2 (FLOW); este paciente no tiene diabetes.'],
      ref: 'KDIGO 2024 · DAPA-CKD, EMPA-KIDNEY' }),

    q({ id: 'erc-04', dif: 2,
      stem: 'Mujer de 60 años con ERC G3a A3. Hace 2 semanas inició lisinopril. Creatinina de 1.30 a 1.55 mg/dL (↑19%), K 5.0 mEq/L. ¿Qué haces?',
      opts: ['Suspenderlo y repetir la creatinina en una semana', 'Continuarlo y repetir creatinina y potasio', 'Agregar losartán para más nefroprotección', 'Cambiar a amlodipino por el ascenso de Cr', 'Pedir Doppler de arterias renales'],
      ans: 1,
      exp: 'Un ascenso de creatinina <30% al iniciar IECA o ARA-II refleja la caída de la presión glomerular (efecto protector a largo plazo). Se continúa y se vigila. Si sube >30% o hay hiperkalemia grave, revisa volumen, AINE y estenosis de arteria renal.',
      why: ['Un ascenso menor de 30% es esperable al iniciar un IECA; suspenderlo quita la protección renal.', '', 'El doble bloqueo del SRAA no protege más y aumenta la hiperkalemia y la LRA.', 'Perdería la protección renal y antiproteinúrica que da el IECA en una ERC A3.', 'La estenosis renal se busca si la creatinina sube más de 30%; aquí subió 19%.'],
      ref: 'KDIGO 2024' }),

    q({ id: 'erc-05', dif: 2,
      stem: 'Hombre de 70 años con ERC G4. Hb 9.2 g/dL, VCM 86, ferritina 80 ng/mL, saturación de transferrina 15%. ¿Primer paso?',
      opts: ['Iniciar eritropoyetina subcutánea', 'Reponer hierro (IV u oral)', 'Transfundir 1 concentrado eritrocitario', 'Aspirado de médula ósea', 'Vitamina B12 y ácido fólico'],
      ans: 1,
      exp: 'En la anemia de la ERC primero se corrige la ferropenia (TSAT ≤30% y ferritina ≤500 ng/mL). Sin hierro suficiente, la eritropoyetina no funciona bien. Si la Hb sigue <10 con hierro repleto, se considera el estimulante de eritropoyesis.',
      why: ['Sin hierro suficiente la eritropoyetina funciona mal; se considera solo con hierro repleto y Hb menor de 10.', '', 'No hay inestabilidad hemodinámica ni síntomas graves que justifiquen transfundir con Hb de 9.2.', 'La anemia normocítica con ferropenia en la ERC tiene causa clara; no requiere estudio de médula.', 'El VCM es normal y no hay datos de deficiencia de B12 ni de folato.'],
      ref: 'KDIGO 2012 anemia en ERC' }),

    q({ id: 'erc-06', dif: 2,
      stem: 'Paciente en hemodiálisis con eritropoyetina. Hb 13.2 g/dL. ¿Qué haces?',
      opts: ['Mantener la dosis actual de eritropoyetina', 'Reducir o suspender la eritropoyetina', 'Aumentar la eritropoyetina para normalizar la Hb', 'Agregar hierro IV para sostener la Hb', 'Iniciar flebotomías programadas'],
      ans: 1,
      exp: 'Con estimulantes de eritropoyesis no se busca normalizar la Hb: no debe superar ~11.5 g/dL. Buscar 13 aumentó EVC, trombosis del acceso y eventos (TREAT, CHOIR, CREATE).',
      why: ['Con 13.2 g/dL rebasa la meta de 11.5; seguir igual mantiene el riesgo de EVC y trombosis del acceso.', '', 'Buscar una Hb normal con estimulantes aumentó EVC, trombosis y eventos en TREAT y CHOIR.', 'Con la Hb por arriba de la meta no se necesita más hierro para la eritropoyesis.', 'La Hb alta es por exceso de estimulante; basta reducir la dosis, no extraer sangre.'],
      ref: 'KDIGO 2012 anemia · TREAT 2009' }),

    q({ id: 'erc-07', dif: 1,
      stem: 'Paciente con ERC G4. ¿Qué patrón de laboratorio esperas?',
      opts: ['Fósforo bajo, calcio alto, PTH suprimida, calcitriol alto', 'Fósforo alto, calcio bajo, PTH alta, calcitriol bajo', 'Fósforo normal, calcio alto, PTH alta, calcitriol alto', 'Fósforo alto, calcio alto, PTH baja, calcitriol bajo', 'Fósforo bajo, calcio bajo, PTH alta, calcidiol bajo'],
      ans: 1,
      exp: 'Con menos nefronas se retiene fósforo y sube el FGF-23; baja la 1α-hidroxilasa (menos calcitriol), cae el calcio (o queda normal) y la paratiroides responde: hiperparatiroidismo secundario. Lleva a enfermedad ósea y calcificación vascular.',
      why: ['Es el patrón de intoxicación por vitamina D o de granulomatosis, no el de la ERC.', '', 'Calcio alto con PTH alta y fósforo normal sugiere hiperparatiroidismo primario.', 'En la ERC la PTH sube; una PTH baja con calcio alto orienta a otra causa de hipercalcemia.', 'Es el patrón de la deficiencia de vitamina D nativa con función renal normal, donde el fósforo baja.'],
      ref: 'KDIGO 2017 CKD-MBD' }),

    q({ id: 'erc-08', dif: 2,
      stem: 'Mujer en hemodiálisis con fósforo de 7.2 mg/dL, calcio de 10.6 mg/dL y calcificaciones vasculares extensas. ¿Qué quelante de fósforo prefieres?',
      opts: ['Carbonato de calcio', 'Acetato de calcio', 'Carbonato de sevelamer', 'Hidróxido de aluminio de forma crónica', 'Carbonato de magnesio'],
      ans: 2,
      exp: 'Con hipercalcemia o calcificación vascular se prefiere un quelante sin calcio (sevelamer o lantano). Los quelantes de calcio aumentan la carga de calcio; el aluminio crónico es tóxico (encefalopatía, osteomalacia).',
      why: ['Aporta calcio y empeora la hipercalcemia y las calcificaciones vasculares que ya tiene.', 'También es un quelante con calcio; aumenta la carga de calcio con hipercalcemia y calcificaciones.', '', 'Su uso crónico causa encefalopatía, osteomalacia y anemia por acumulación de aluminio.', 'En diálisis el magnesio se acumula y puede causar hipermagnesemia y diarrea; no es el quelante preferido.'],
      ref: 'KDIGO 2017 CKD-MBD' }),

    q({ id: 'erc-09', dif: 1,
      stem: 'Hombre con ERC G4 y HCO₃ sérico de 16 mEq/L persistente. ¿Qué indicas?',
      opts: ['Vigilancia hasta que el HCO₃ baje de 12', 'Bicarbonato de sodio oral', 'Hemodiálisis urgente', 'Acetazolamida oral', 'Citrato de potasio oral'],
      ans: 1,
      exp: 'La acidosis metabólica crónica de la ERC acelera la pérdida ósea y muscular y quizá la progresión renal. Se trata con bicarbonato oral cuando el HCO₃ es <18 mEq/L.',
      why: ['Con HCO₃ menor de 18 mEq/L ya se recomienda tratar para proteger hueso y músculo.', '', 'Una acidosis crónica moderada sin otras indicaciones no requiere diálisis urgente.', 'Inhibe la anhidrasa carbónica, aumenta la pérdida de bicarbonato en la orina y empeora la acidosis.', 'Alcaliniza, pero en ERC G4 el potasio añadido aumenta el riesgo de hiperkalemia.'],
      ref: 'KDIGO 2024' }),

    q({ id: 'erc-10', dif: 2,
      stem: 'Hombre con ERC G5 sin diálisis requiere una biopsia renal. Tiene tiempo de sangrado prolongado con plaquetas y coagulación normales. ¿Qué das antes del procedimiento?',
      opts: ['Plasma fresco congelado', 'Transfusión de plaquetas', 'Desmopresina', 'Vitamina K', 'Eritropoyetina'],
      ans: 2,
      exp: 'La uremia causa disfunción plaquetaria (con número de plaquetas y tiempos de coagulación normales). La desmopresina libera factor de von Willebrand y mejora la adhesión plaquetaria en horas. También ayudan la diálisis, corregir la anemia y los estrógenos conjugados.',
      why: ['Los tiempos de coagulación son normales; el problema es la función plaquetaria, no los factores.', 'Las plaquetas transfundidas también se vuelven disfuncionales en el ambiente urémico.', '', 'No hay deficiencia de vitamina K: el TP y los demás tiempos de coagulación son normales.', 'Corregir la anemia mejora el sangrado urémico, pero tarda semanas; no sirve antes de una biopsia.'],
      ref: 'Hedges SJ, et al. Nat Clin Pract Nephrol 2007' }),

    q({ id: 'erc-11', dif: 1,
      stem: 'Mujer de 59 años con creatinina de 3.1 mg/dL. El USG muestra riñones de 8 cm, ecogénicos, con pérdida de la diferenciación corticomedular. ¿Qué sugiere?',
      opts: ['Lesión renal aguda prerrenal', 'Enfermedad renal crónica', 'Obstrucción aguda', 'Nefropatía diabética temprana', 'Amiloidosis renal'],
      ans: 1,
      exp: 'Riñones pequeños (<9–10 cm) y ecogénicos indican cronicidad. Excepciones con riñones grandes en ERC: diabetes, amiloidosis, poliquistosis y VIH.',
      why: ['En la LRA los riñones suelen ser de tamaño normal y conservan la diferenciación corticomedular.', '', 'La obstrucción mostraría hidronefrosis en el USG, no riñones pequeños y ecogénicos.', 'La nefropatía diabética temprana cursa con riñones normales o grandes.', 'La amiloidosis renal es una de las causas de ERC con riñones grandes, no pequeños.'],
      ref: 'KDIGO 2024' }),

    q({ id: 'erc-12', dif: 1,
      stem: 'Hombre diestro de 62 años con ERC G4 que progresa. ¿Qué acción es la más importante para preparar su terapia de reemplazo?',
      opts: ['Colocar catéter de hemodiálisis al llegar a TFG 15', 'Referir para fístula AV en el brazo no dominante', 'Iniciar diálisis con TFG <20 aunque esté asintomático', 'Esperar síntomas urémicos para decidir', 'Colocar un PICC en el brazo izquierdo para laboratorios'],
      ans: 1,
      exp: 'La fístula AV nativa tiene menos infecciones y trombosis que injertos y catéteres, pero tarda semanas o meses en madurar. Se refiere con meses de anticipación y se protegen las venas del brazo no dominante (sin venopunciones ni PICC).',
      why: ['El catéter tiene más bacteriemias y trombosis; es el acceso de última opción.', '', 'Iniciar temprano y asintomático no mejora la supervivencia, como mostró el ensayo IDEAL.', 'Esperar a la uremia lleva a iniciar la diálisis con un catéter de urgencia.', 'Al ser diestro, el brazo izquierdo es el de la fístula; el PICC destruye esas venas.'],
      ref: 'KDIGO 2024 · KDOQI 2019 accesos vasculares' }),

    q({ id: 'erc-13', dif: 2,
      stem: 'Hombre de 58 años con ERC G3a A2, no en diálisis. LDL 128 mg/dL. Sin ECV. ¿Qué indicas?',
      opts: ['Ninguno: la estatina no sirve en ERC', 'Estatina sola o con ezetimiba', 'Fenofibrato como monoterapia', 'Niacina de liberación prolongada', 'Esperar a que inicie diálisis'],
      ans: 1,
      exp: 'KDIGO: estatina (o estatina + ezetimiba, como en SHARP) en todos los adultos ≥50 años con ERC no en diálisis. En pacientes que ya están en diálisis no se inicia (4D, AURORA), aunque se continúa si ya la tomaban.',
      why: ['En ERC no dialítica la estatina sí reduce eventos cardiovasculares, como mostró SHARP.', '', 'Los fibratos no reducen eventos en la ERC y se acumulan con TFG baja; no son el tratamiento recomendado.', 'La niacina no reduce eventos cardiovasculares y aumenta efectos adversos.', 'Iniciarla ya en diálisis no mostró beneficio (4D, AURORA); el momento es antes.'],
      ref: 'KDIGO 2013 lípidos en ERC · SHARP 2011' }),

    q({ id: 'erc-14', dif: 2,
      stem: 'Mujer de 64 años con DM2 y ERC G3a A3. Toma losartán 100 mg y empagliflozina. K 4.5 mEq/L. Albuminuria persistente de 900 mg/g. ¿Qué agregas para reducir progresión renal y eventos CV?',
      opts: ['Espironolactona', 'Finerenona', 'Enalapril', 'Aliskirén', 'Hidroclorotiazida'],
      ans: 1,
      exp: 'La finerenona (antagonista mineralocorticoide no esteroideo) redujo progresión renal y eventos CV en DM2 con albuminuria pese a IECA/ARA-II (FIDELIO, FIGARO). Requiere K normal y vigilancia.',
      why: ['No tiene la misma evidencia renal y da más hiperkalemia y ginecomastia que la finerenona.', '', 'Ya toma losartán; sumar un IECA es doble bloqueo del SRAA, sin beneficio y con más hiperkalemia.', 'Combinado con un ARA-II es doble bloqueo del SRAA: más hiperkalemia y LRA (ALTITUDE).', 'Baja la PA, pero no tiene el beneficio renal y cardiovascular demostrado de la finerenona.'],
      ref: 'KDIGO 2022 DM en ERC · FIDELIO-DKD' }),

    q({ id: 'erc-15', dif: 1,
      stem: '¿Cuál de estos pacientes con ERC debe enviarse a Nefrología?',
      opts: ['TFG 72, albuminuria 15 mg/g', 'TFG 26 estable, albuminuria 25 mg/g', 'TFG 58 estable 3 años, albuminuria 20 mg/g', 'Creatinina 1.1 mg/dL en un hombre de 30 años', 'TFG 65 con albuminuria 40 mg/g estable'],
      ans: 1,
      exp: 'Criterios de referencia: TFG <30, albuminuria ≥300 mg/g, caída rápida de la TFG, hematuria glomerular, HTA refractaria, alteraciones persistentes de potasio, litiasis recurrente o causa hereditaria. Con TFG <30 también empieza la planeación de la terapia de reemplazo.',
      why: ['Es riesgo bajo (G2 A1); se sigue en primer nivel.', '', 'G3a A1 estable por años es riesgo moderado y puede seguirse en primer nivel.', 'Es una creatinina normal para un hombre joven; no tiene criterio de ERC.', 'G2 A2 estable es riesgo moderado y se sigue en primer nivel.'],
      ref: 'KDIGO 2024' }),

    q({ id: 'erc-16', dif: 2,
      stem: 'Hombre de 61 años con DM2 y ERC G3b A3. Toma losartán 100 mg y dapagliflozina. K 5.7 mEq/L en dos mediciones, ECG normal, creatinina estable. ¿Qué haces?',
      opts: ['Suspender el losartán y dejar la dapagliflozina', 'Mantener el losartán y agregar patiromer', 'Gluconato de calcio IV y repetir el ECG', 'Hemodiálisis urgente para corregir el potasio', 'Cambiar el losartán por espironolactona 25 mg'],
      ans: 1,
      exp: 'KDIGO 2024: la hiperkalemia asociada al bloqueo del SRAA casi siempre se maneja bajando el potasio (dieta guiada, suspender AINE o suplementos, diurético si hay sobrecarga, quelantes como patiromer o ciclosilicato de zirconio) en vez de suspender el fármaco que protege el riñón. Reducirlo o suspenderlo es el último recurso.',
      why: ['Pierde la nefroprotección del ARA-II; suspenderlo es el último recurso.', '', 'Con ECG normal no hace falta estabilizar la membrana; el calcio no baja el potasio.', 'Un K de 5.7 con ECG normal y creatinina estable no es indicación de diálisis urgente.', 'La espironolactona también retiene potasio y lo subiría todavía más.'],
      ref: 'KDIGO 2024' }),

    q({ id: 'erc-17', dif: 2,
      stem: 'Hombre de 32 años, fisicoculturista, que toma suplementos de creatina. Examen de rutina: Cr 1.6 mg/dL (TFG estimada 58), EGO normal y cociente albúmina/creatinina de 8 mg/g. Asintomático. ¿Siguiente paso?',
      opts: ['Diagnosticar ERC G3a e iniciar un IECA', 'Medir cistatina C y recalcular la TFG', 'Solicitar biopsia renal percutánea', 'Referir a Nefrología para preparar diálisis', 'Restringir proteínas a 0.6 g/kg/día'],
      ans: 1,
      exp: 'La creatinina depende de la masa muscular y de la ingesta de creatina o carne: en este paciente la TFG estimada con creatinina subestima la real. KDIGO 2024 recomienda medir cistatina C y estimar la TFG combinada creatinina–cistatina cuando la creatinina no es confiable, y medir la TFG si hay que tomar decisiones importantes.',
      why: ['Una TFG por creatinina poco confiable no basta para diagnosticar ERC, y no hay albuminuria.', '', 'Con EGO normal y sin albuminuria no hay datos de enfermedad glomerular que justifiquen biopsia.', 'Con TFG estimada de 58 y sin síntomas no hay ninguna indicación de preparar diálisis.', 'No hay ERC confirmada; restringir proteínas antes de aclarar la TFG no está indicado.'],
      ref: 'KDIGO 2024' }),

    q({ id: 'erc-18', dif: 3,
      stem: 'Mujer de 66 años con ERC G4 (TFG 22), sin diálisis. PTH de 160 pg/mL (alta) en dos mediciones, Ca 9.0 mg/dL, fósforo 5.2 mg/dL y 25-OH vitamina D de 12 ng/mL. ¿Qué haces primero?',
      opts: ['Calcitriol oral diario y vigilar calcio y fósforo', 'Quelante y dieta baja en fósforo, más colecalciferol', 'Cinacalcet oral y repetir la PTH en 3 meses', 'Gammagrama con sestamibi y paratiroidectomía', 'Carbonato de calcio a dosis altas para suprimir la PTH'],
      ans: 1,
      exp: 'KDIGO 2017: en G3a–G5 sin diálisis con PTH alta, primero se corrigen los factores modificables: hiperfosfatemia, hipocalcemia, ingesta alta de fósforo y deficiencia de vitamina D. El calcitriol y sus análogos no se usan de rutina (hipercalcemia) y se reservan para G4–G5 con hiperparatiroidismo grave y progresivo. El cinacalcet se usa en diálisis.',
      why: ['El calcitriol no se usa de rutina antes de diálisis por riesgo de hipercalcemia; se reserva para hiperparatiroidismo grave y progresivo.', '', 'El cinacalcet se indica en el hiperparatiroidismo secundario de pacientes en diálisis, no en ERC G4 sin diálisis.', 'La imagen paratiroidea y la cirugía se reservan para el hiperparatiroidismo grave que no responde al tratamiento médico.', 'Aumenta la carga de calcio y la calcificación vascular; no es la forma de controlar la PTH.'],
      ref: 'KDIGO 2017 CKD-MBD' }),

    q({ id: 'erc-19', dif: 1,
      stem: 'Mujer de 70 años con DM2 y ERC G3b (TFG 38, estable). A1c 7.0%. Toma metformina 850 mg c/8 h y empagliflozina. ¿Qué haces con la metformina?',
      opts: ['Suspenderla de inmediato y cambiar a insulina', 'Reducirla a un máximo de 1 000 mg/día', 'Continuar 2 550 mg/día sin cambios', 'Cambiarla por glibenclamida 5 mg cada 12 horas', 'Subirla a 3 000 mg/día por la A1c'],
      ans: 1,
      exp: 'Con TFG 30–44, la metformina se reduce a un máximo de 1 000 mg/día; con TFG <30 se suspende. Vigila la TFG cada 3–6 meses y suspéndela temporalmente en enfermedad aguda, deshidratación o con contraste. La empagliflozina se mantiene por su beneficio renal y cardiovascular.',
      why: ['Con TFG de 38 puede seguir a dosis reducida; se suspende solo con TFG menor de 30.', '', 'Toma 2 550 mg/día: excede el máximo de 1 000 mg/día permitido con TFG de 30 a 44.', 'La glibenclamida causa hipoglucemia prolongada en la ERC; se evita.', 'Su A1c de 7.0% está en meta, y esa dosis rebasa por mucho el máximo para su TFG.'],
      ref: 'KDIGO 2022 DM en ERC · ADA 2026' }),

    q({ id: 'erc-20', dif: 2,
      stem: 'Hombre de 58 años con ERC G5 (TFG 8) que había rechazado la diálisis. Llega con dolor torácico pleurítico y frote pericárdico. BUN 160 mg/dL. Eco: derrame pericárdico pequeño sin taponamiento. ¿Tratamiento?',
      opts: ['AINE con colchicina, como pericarditis viral', 'Hemodiálisis urgente con heparina mínima', 'Pericardiocentesis inmediata guiada por eco', 'Prednisona oral a dosis de 1 mg/kg/día', 'Colchicina sola por 3 meses'],
      ans: 1,
      exp: 'La pericarditis urémica es indicación de diálisis urgente (la “U” de AEIOU) y suele mejorar en 1–2 semanas de diálisis intensiva. Se usa poca o ninguna heparina por el riesgo de hemopericardio. A diferencia de la pericarditis viral, a menudo no tiene la elevación difusa del ST. La pericardiocentesis se reserva para el taponamiento.',
      why: ['No trata la causa urémica, y los AINE dañan la función renal residual.', '', 'Sin taponamiento la pericardiocentesis no está indicada; el derrame es pequeño.', 'El esteroide no trata la uremia, que es la causa; la pericarditis mejora con diálisis.', 'La colchicina sirve en la pericarditis viral, pero aquí la causa es la uremia y se acumula en la ERC.'],
      ref: 'ESC 2015 enfermedades del pericardio · KDIGO 2024' }),
    { topic: 'erc', subj: 'nefro', id: 'erc-21', dif: 3, stem: 'Hombre de 62 años con DM2 de 20 años, retinopatía diabética e HTA. Hace 14 meses su Cr era de 2.4 mg/dL y hoy es de 2.6 mg/dL (TFG 27 mL/min/1.73 m²), sin síntomas nuevos. Hb 10.1 g/dL normocítica, fósforo 5.0 mg/dL, PTH 140 pg/mL y cociente albúmina/creatinina de 900 mg/g. El USG muestra riñones de 12.2 y 12.5 cm, con ecogenicidad aumentada y sin hidronefrosis. ¿Cómo interpretas el cuadro?', opts: ['LRA, porque los riñones no son pequeños', 'LRA sobre ERC por el alza reciente de creatinina', 'Amiloidosis renal por riñones grandes con albuminuria', 'ERC G4 A3 por nefropatía diabética', 'Aún no es ERC: falta confirmarla en 3 meses'], ans: 3,
      exp: 'La creatinina ya estaba alta hace 14 meses y hay anemia normocítica, PTH alta y albuminuria A3: es ERC G4 A3 (TFG 15–29, más de 300 mg/g). Riñones de tamaño normal o grandes no descartan cronicidad: la DM, la amiloidosis, la poliquistosis y el VIH dan riñones grandes en ERC. Con 20 años de DM y retinopatía, la causa más probable es diabética.', why: ['El tamaño renal no descarta cronicidad en la DM; la creatinina alta desde hace 14 meses, la anemia y la PTH alta indican ERC.', 'Pasar de 2.4 a 2.6 mg/dL en 14 meses es progresión lenta; la LRA exige un alza de 0.3 en 48 h o de 1.5 veces en 7 días.', 'La amiloidosis también da riñones grandes, pero 20 años de DM con retinopatía hacen mucho más probable la nefropatía diabética.', '', 'La alteración ya persiste mucho más de 3 meses: la creatinina estaba alta hace 14 meses y hay anemia, PTH alta y albuminuria.'], ref: 'KDIGO 2024' },
    { topic: 'erc', subj: 'nefro', id: 'erc-22', dif: 2, stem: 'Mujer de 58 años sin diabetes, con ERC G3b A3 por nefroesclerosis hipertensiva (TFG 40 mL/min/1.73 m², cociente albúmina/creatinina 620 mg/g), que toma losartán 100 mg desde hace 2 años. Inicia dapagliflozina 10 mg/día. A las 3 semanas su TFG es de 36 mL/min/1.73 m² (caída de 10%), K 4.6 mEq/L, PA 124/76 mmHg, sin datos de hipovolemia y con EGO sin leucocitos. ¿Qué mecanismo explica esta caída de la TFG?', opts: ['Dilatación de la eferente por bloqueo de la angiotensina II', 'Necrosis tubular por acumulación del fármaco en el túbulo proximal', 'Constricción de la aferente por más sodio en la mácula densa', 'Depleción de volumen por la diuresis osmótica de la glucosuria', 'Nefritis intersticial por hipersensibilidad al fármaco'], ans: 2,
      exp: 'Al bloquear el SGLT2 del túbulo proximal llega más sodio a la mácula densa, que activa la retroalimentación tubuloglomerular y contrae la aferente: bajan la presión glomerular, la albuminuria y, al inicio, la TFG. Una caída de hasta 30% es esperada y no obliga a suspenderla: es el mismo efecto que protege al riñón a largo plazo.', why: ['Ese es el mecanismo del losartán, que ya tomaba desde hace 2 años; la caída nueva coincide con el iSGLT2, que actúa sobre la aferente.', 'Los iSGLT2 no son nefrotóxicos: una necrosis tubular daría una caída mayor y progresiva, no un descenso de 10% que se estabiliza.', '', 'La depleción de volumen es un efecto adverso posible, pero está normotensa y sin datos de hipovolemia, así que el volumen no explica la caída.', 'La nefritis intersticial daría leucocituria, exantema o eosinofilia y un alza mayor de creatinina, no un descenso leve y esperado.'], ref: 'KDIGO 2024 · DAPA-CKD, EMPA-KIDNEY' },
    { topic: 'erc', subj: 'nefro', id: 'erc-23', dif: 3, stem: 'Hombre de 69 años, fumador, con DM2, claudicación intermitente y ERC G3a A3 (Cr 1.4 mg/dL, cociente albúmina/creatinina 520 mg/g). Hace 2 semanas inició enalapril 10 mg/día. No ha tenido vómito ni diarrea y no toma AINE ni diuréticos. PA 138/80 mmHg, sin ortostatismo. Hoy su Cr es de 2.1 mg/dL (alza de 50%) y su K de 5.4 mEq/L. ¿Cuál es el siguiente paso?', opts: ['Continuar el enalapril y repetir la creatinina en 2 semanas', 'Suspender el enalapril y buscar estenosis de arterias renales', 'Cambiar el enalapril por losartán a dosis equivalente', 'Mantener el enalapril y agregar patiromer para el potasio', 'Agregar furosemida 40 mg/día y mantener el enalapril'], ans: 1,
      exp: 'Al iniciar un IECA, un alza de creatinina de hasta 30% es esperada; si pasa de 30%, se suspende o reduce y se busca la causa: hipovolemia, AINE o estenosis de arterias renales. Sin hipovolemia ni fármacos, en un fumador con DM2 y claudicación la sospecha es estenosis aterosclerótica bilateral: pide un Doppler de arterias renales.', why: ['Continuar y vigilar aplica si la creatinina sube 30% o menos; un alza de 50% obliga a suspender el IECA y buscar la causa.', '', 'Un ARA-II también dilata la eferente y provocaría la misma caída del filtrado si hay estenosis renal bilateral.', 'Mantener el bloqueo con patiromer sirve en la hiperkalemia con creatinina estable, no cuando la creatinina sube más de 30%.', 'El diurético quita volumen y empeora la caída del filtrado dependiente de angiotensina II; no hay sobrecarga que lo justifique.'], ref: 'KDIGO 2024 · KDIGO 2021 PA en ERC' },
    { topic: 'erc', subj: 'nefro', id: 'erc-24', dif: 2, stem: 'Mujer de 73 años con DM2 y ERC G4 (TFG 21 mL/min/1.73 m²), que toma glibenclamida 5 mg c/12 h, linagliptina 5 mg/día y losartán. Su hijo la encuentra somnolienta y sudorosa a las 6 de la mañana. Glucosa capilar 36 mg/dL; mejora con dextrosa al 50% IV, pero 4 h después vuelve a 48 mg/dL. Afebril, PA 138/80 mmHg, Na 137 mEq/L, K 4.8 mEq/L, pruebas de función hepática normales. ¿Qué explica la hipoglucemia recurrente?', opts: ['Acumulación de la glibenclamida y sus metabolitos activos', 'Acumulación de la linagliptina por la TFG baja', 'Insuficiencia suprarrenal primaria con déficit de cortisol', 'Secreción autónoma de insulina por un insulinoma', 'Menor producción hepática de glucosa por hepatopatía'], ans: 0,
      exp: 'La glibenclamida y sus metabolitos activos se eliminan por el riñón: con TFG de 21 se acumulan y dan hipoglucemia grave y prolongada que recurre tras la dextrosa. Por eso se evita en la ERC; hay que suspenderla, vigilar la glucosa por 24 a 72 h y preferir fármacos con poco riesgo de hipoglucemia, como la linagliptina.', why: ['', 'La linagliptina se elimina sobre todo por vía biliar, no requiere ajuste renal y casi no causa hipoglucemia por sí sola.', 'La insuficiencia suprarrenal primaria suele dar hiponatremia, hiperkalemia e hipotensión; su sodio, potasio y PA son normales.', 'Un insulinoma da hipoglucemias de ayuno de meses de evolución; aquí una sulfonilurea acumulada por la TFG baja explica el cuadro.', 'Las pruebas de función hepática son normales y no hay datos de cirrosis que reduzcan la producción de glucosa.'], ref: 'KDIGO 2022 DM en ERC · ADA 2026' }
  ],

  cases: [
    { id: 'g-erc', topic: 'erc', subj: 'nefro',
      title: 'El riñón de don Pedro', place: 'Consulta de Medicina Interna',
      patient: { name: 'Pedro', age: 63, sex: 'H', skin: '#BF8A64', hair: '#A6A6B0', gown: '#7FB2E5' },
      intro: 'DM2 de 18 años e HTA. Toma metformina 1 g c/12 h, glibenclamida y enalapril 10 mg. Lo refieren por “creatinina alta” en dos ocasiones con 4 meses de diferencia.',
      extra: { label: 'TFG', unit: 'mL/min' },
      start: { FC: 76, PAS: 148, PAD: 84, SpO2: 97, FR: 16, X: 34 },
      nodes: [
        { tag: 'Consulta 1', ecg: 'normal',
          text: 'TFG 34 mL/min/1.73 m² en ambas mediciones. Cociente albúmina/creatinina 540 mg/g. K 4.6.',
          q: '¿Cómo lo clasificas y qué ajustas de entrada?',
          A: { t: 'G3b A3: suspender glibenclamida, metformina máx. 1 000 mg/día, IECA a dosis máxima e iSGLT2', ok: true, res: 'Ajustas el tratamiento y le explicas los días de enfermedad.' },
          B: { t: 'G3b A3: suspender la metformina, dejar la glibenclamida y agregar losartán al enalapril', ok: false, res: 'Dejaste la sulfonilurea que causa hipoglucemia, y el doble bloqueo IECA + ARA-II sube el riesgo de hiperkalemia y LRA sin proteger más.' },
          why: 'TFG 30–44 = G3b; albuminuria >300 = A3. Glibenclamida fuera (hipoglucemia), metformina máximo 1 000 mg/día, bloqueo del SRAA a dosis máxima e iSGLT2 (TFG ≥20).' },
        { tag: '2 semanas después', ecg: 'normal', vit: { PAS: 134, PAD: 80, X: 30 },
          text: 'Con enalapril 20 mg c/12 h y dapagliflozina, la TFG bajó de 34 a 30 (≈12%). K 5.1.',
          q: '¿Qué haces?',
          A: { t: 'Bajar el enalapril a 10 mg c/12 h por el K de 5.1 y suspender la dapagliflozina', ok: false, res: 'Debilitaste dos fármacos que frenan la progresión por una caída de TFG esperada y un K que no lo justificaba.' },
          B: { t: 'Continuar ambos con dieta baja en potasio y repetir Cr y K en 2–4 semanas', ok: true, res: 'A los 3 meses la TFG se estabiliza en 31 y la albuminuria baja a 280 mg/g.', vit: { X: 31 } },
          why: 'IECA/ARA-II e iSGLT2 bajan la presión intraglomerular: una caída inicial de TFG <30% es esperada y protectora a largo plazo.' },
        { tag: '1 año después', ecg: 'normal', vit: { X: 24 },
          text: 'TFG 24. Hb 9.0 g/dL, ferritina 60 ng/mL, saturación de transferrina 12%. Fatiga.',
          q: '¿Qué indicas para la anemia?',
          A: { t: 'Hierro IV y reevaluar la Hb antes de pensar en eritropoyetina', ok: true, res: 'Con hierro IV sube a 10.6 g/dL sin necesidad de eritropoyetina.', vit: { X: 24 } },
          B: { t: 'Eritropoyetina SC con hierro oral, buscando Hb de 13 g/dL', ok: false, res: 'Para llegar a 13 se fuerza la dosis y a los 2 meses tiene un EVC: buscar Hb normal con eritropoyetina aumenta EVC, trombosis y mortalidad.' },
          why: 'Primero se repone hierro (TSAT ≤30%, ferritina ≤500). La meta con estimulante es Hb ≤11.5, nunca normalizar.' },
        { tag: '2 años después', ecg: 'normal', vit: { X: 17 },
          text: 'TFG 17, asintomático. Es diestro. Pregunta qué sigue.',
          q: '¿Qué planeas?',
          A: { t: 'Explicarle opciones (incluido trasplante) y fístula AV en brazo izquierdo ya', ok: true, res: 'La fístula madura a tiempo; cuando aparecen síntomas, inicia hemodiálisis sin catéter.' },
          B: { t: 'Programar la fístula AV cuando la TFG baje de 10 o aparezcan síntomas', ok: false, res: 'Llega con uremia y termina con un catéter de urgencia y bacteriemia.' },
          why: 'Con TFG <30 se planea la terapia de reemplazo: la fístula AV necesita semanas o meses para madurar.' }
      ] }
  ]
};
