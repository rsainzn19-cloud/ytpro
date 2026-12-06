// Tema 22 · Osteoartritis (Reumatología, semana 4)
const T = { topic: 'oa', subj: 'reuma' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    oa: {
      hook: 'Dolor articular mecánico en mayores de 45 años, rigidez breve y laboratorio normal: osteoartritis. El tratamiento empieza con ejercicio y bajar de peso, no con pastillas.',
      compare: ['ar-oa'],
      anim: 'oa',
      video: [
        { ch: 'Qué es la osteoartritis', sc: [
          { v: { k: 'title', t: 'Osteoartritis', s: 'Tema 22 · Reumatología' },
            say: 'Bienvenido a la guardia. La osteoartritis es la enfermedad articular más frecuente. En este video vas a aprender a reconocerla por la clínica, a leer su radiografía y a tratarla en el orden correcto: primero ejercicio y bajar de peso, no pastillas.' },
          { v: { k: 'case', t: 'Consulta de medicina familiar', p: { name: 'Rosa', age: 64, sex: 'M', skin: '#D9A07A', hair: '#8C8C96', gown: '#E79AB3' }, text: 'Dolor en ambas rodillas al caminar y subir escaleras; mejora al sentarse. Rigidez matutina de 10 min. IMC 33. VSG normal.', vit: { FC: '78', PA: '132/80', IMC: '33' } },
            say: 'Conoce a doña Rosa, de sesenta y cuatro años. Le duelen las rodillas al caminar y al subir escaleras, y mejora cuando se sienta. En la mañana tarda diez minutos en soltarse. Tiene obesidad y su velocidad de sedimentación es normal. Veamos qué pasa en su rodilla.' },
          { v: { k: 'anim', id: 'oa', step: 0 },
            say: 'Así es una rodilla sana. El cartílago es grueso y liso, y reparte la carga por igual entre el lado medial y el lateral. El espacio articular es simétrico.' },
          { v: { k: 'anim', id: 'oa', step: 1 },
            say: 'En la osteoartritis no hay un ataque inmune: es una falla de toda la articulación ante la carga. El cartílago se adelgaza y se fisura, sobre todo en el compartimento medial de la rodilla. El espacio se estrecha de un solo lado. Y el dolor sube con el uso y baja con el reposo: es mecánico.' },
          { v: { k: 'mech', t: 'Factores de riesgo: más carga que reparación',
              nodes: [{ id: 'obe', l: 'Obesidad', ic: 'fat', st: 'up', at: [0, 0] }, { id: 'les', l: 'Lesión previa', ic: 'joint', at: [0, 1] }, { id: 'edad', l: 'Edad, mujer', ic: 'cell', at: [0, 2] },
                { id: 'carga', l: 'Carga > repara', ic: 'gauge', st: 'bad', at: [1, 1] }, { id: 'enz', l: 'Enzimas', ic: 'enzyme', st: 'up', at: [2, 1] }, { id: 'cart', l: 'Cartílago roto', ic: 'joint', st: 'bad', at: [2, 2] }],
              links: [['obe', 'carga'], ['les', 'carga'], ['edad', 'carga'], ['carga', 'enz'], ['enz', 'cart']],
              beats: ['obe', 'les', 'edad', 'carga', 'enz', 'cart'],
              block: { at: 'obe>carga', by: 'Bajar de peso', ic: 'gauge' } },
            say: 'La obesidad y los trabajos con carga repetida aumentan la fuerza que cae sobre la rodilla en cada paso. Una lesión previa de menisco o de ligamento, o una mala alineación, concentra esa fuerza en un solo lado. La edad y el sexo femenino también suben el riesgo: con los años, los condrocitos, las células del cartílago, reparan cada vez menos. Cuando la carga es mayor que la reparación, toda la articulación empieza a fallar. Los condrocitos dañados sueltan enzimas, las metaloproteinasas, que digieren el colágeno del cartílago. Así el cartílago se fisura y se adelgaza, como lo viste en la rodilla de doña Rosa. De todos los factores, la obesidad es el que más puedes cambiar: bajar de peso le quita carga a la rodilla.' }
        ] },
        { ch: 'Clínica', sc: [
          { v: { k: 'list', t: 'Dolor mecánico', items: ['Empeora con el uso, mejora con reposo', 'Rigidez matutina <30 min', 'Rigidez breve tras inactividad', 'Crepitación y menor movilidad', 'Derrame frío ocasional'] },
            say: 'El dolor es mecánico: empeora con el uso y mejora con el reposo. La rigidez de la mañana dura menos de treinta minutos, y reaparece breve después de estar sentado, lo que se llama gelificación. A la exploración hay crepitación, menor movilidad y, a veces, un derrame frío, sin signos de inflamación.' },
          { v: { k: 'vs', cmp: 'ar-oa', rows: [0, 1, 2, 5] },
            say: 'Compárala con la artritis reumatoide. La reumatoide es inflamatoria, con rigidez de más de una hora que mejora al moverse y laboratorio inflamatorio. La osteoartritis es mecánica, con rigidez breve, dolor que empeora con el uso y laboratorio normal.' },
          { v: { k: 'organ', t: 'Dónde ataca la osteoartritis', ids: ['articular-capsule-of-knee-joint', 'medial-meniscus', 'articular-capsule-of-hip-joint', 'articular-capsules-of-distal-interphalangeal-joints'],
              ls: ['Rodilla: lado medial', 'Menisco medial', 'Cadera: dolor en la ingle', 'Interfalángicas distales'] },
            say: 'Ahora mira el esqueleto de doña Rosa: la osteoartritis elige las articulaciones que cargan peso y las que más usamos. La rodilla es la más afectada, sobre todo su lado medial, el de adentro, que recibe más carga. Si el menisco medial se rompió o se quitó en una cirugía, la rodilla pierde su cojín y se gasta más rápido. La cadera duele en la ingle y pierde la rotación interna, y a veces ese dolor se siente en la rodilla. En las manos ataca las interfalángicas, las articulaciones de los dedos, y ahora las vas a ver de cerca.' },
          { v: { k: 'anim', id: 'oa', step: 3 },
            say: 'En las manos, los osteofitos forman nódulos duros. En las interfalángicas distales se llaman nódulos de Heberden, y en las proximales, nódulos de Bouchard. También duele la base del pulgar, la primera carpometacarpiana. Las metacarpofalángicas y la muñeca se respetan.' },
          { v: { k: 'tip', kind: 'trap', t: 'Artropatía degenerativa en 2ª y 3ª MCF, muñeca u hombro: no es OA primaria. Busca hemocromatosis (ferritina, saturación de transferrina) o CPPD.' },
            say: 'Ojo con esta trampa. Si ves cambios degenerativos en la segunda y tercera metacarpofalángicas, en la muñeca o en el hombro, no es una osteoartritis primaria. Busca hemocromatosis, con ferritina y saturación de transferrina, o depósito de pirofosfato de calcio.' }
        ] },
        { ch: 'Diagnóstico', sc: [
          { v: { k: 'big', h: 'Diagnóstico clínico (NICE)', t: '≥45', u: 'años', s: '+ dolor con la actividad + rigidez matutina ausente o ≤30 min. No necesita imagen.' },
            say: 'El diagnóstico es clínico. Según la guía británica NICE, si tiene cuarenta y cinco años o más, dolor articular relacionado con la actividad y rigidez matutina ausente o de treinta minutos o menos, es osteoartritis. No necesitas radiografía para diagnosticarla.' },
          { v: { k: 'anim', id: 'oa', step: 2 },
            say: 'Si pides radiografía, busca cuatro cosas. Disminución asimétrica del espacio articular. Osteofitos en los bordes. Esclerosis subcondral, que es hueso más blanco bajo el cartílago perdido. Y quistes subcondrales. Ojo: la radiografía no siempre se correlaciona con el dolor.' },
          { v: { k: 'predict', q: 'Si el cartílago de doña Rosa se gasta, ¿qué es lo que le duele?', opts: ['El cartílago gastado', 'El hueso y la sinovial', 'El líquido articular'], a: 1,
              then: { k: 'mech', t: 'De dónde sale el dolor',
                nodes: [{ id: 'cart', l: 'Cartílago', ic: 'joint', st: 'down', at: [0, 1] }, { id: 'hueso', l: 'Hueso subcond.', ic: 'bone', st: 'up', at: [1, 0] },
                  { id: 'sin', l: 'Sinovitis', ic: 'immune', st: 'up', at: [1, 2] }, { id: 'dolor', l: 'Dolor mecánico', ic: 'joint', st: 'bad', at: [2, 1] }],
                links: [['cart', 'hueso'], ['cart', 'sin'], ['hueso', 'dolor'], ['sin', 'dolor']],
                beats: ['cart', 'hueso', 'sin', 'dolor'] } },
            say: 'Predice. El cartílago de doña Rosa se está gastando. ¿Qué es lo que le duele?',
            exp: 'El hueso y la sinovial: el cartílago no tiene nervios, así que puede gastarse sin doler. Sin ese cojín, la carga cae sobre el hueso de abajo, el subcondral, y eso sí duele. Los pedacitos de cartílago irritan la membrana sinovial, que se inflama un poco y también duele. Por eso duele al cargar y se calma en reposo, y la radiografía no siempre va con el dolor.' },
          { v: { k: 'range', t: 'Leucocitos en el líquido sinovial', unit: 'leuc/µL', min: 0, max: 100000,
              bands: [[2000, 'No inflamatorio', 'ok', 1], [50000, 'Inflamatorio', 'warn'], [100000, 'Séptico', 'bad']],
              stops: [80000, 25000, 900], at: [0, 1, 2] },
            say: 'Si puncionas la rodilla, cuenta los leucocitos del líquido: con más de cincuenta mil por microlitro, piensa en artritis séptica. De dos mil a cincuenta mil es un líquido inflamatorio: artritis reumatoide, gota o pseudogota. Con menos de dos mil y sin cristales es no inflamatorio: el de la osteoartritis, el que esperas en doña Rosa. En la sangre también todo sale normal: velocidad de sedimentación, proteína C reactiva, factor reumatoide y anti-CCP. Un laboratorio inflamatorio te obliga a buscar otra cosa.' },
          { v: { k: 'quiz', q: 'Rodilla con OA y derrame. Líquido: 1 200 leucocitos/µL, sin cristales. ¿Cómo lo interpretas?', opts: ['Séptico: da antibiótico', 'No inflamatorio: es OA', 'Inflamatorio: busca gota'], a: 1 },
            say: 'Pausa. Rodilla con osteoartritis y derrame. El líquido tiene mil doscientos leucocitos por microlitro y no tiene cristales. ¿Cómo lo interpretas?',
            exp: 'Es un líquido no inflamatorio, con menos de dos mil leucocitos: compatible con osteoartritis. Uno séptico suele tener más de cincuenta mil.' }
        ] },
        { ch: 'Tratamiento escalonado', sc: [
          { v: { k: 'predict', q: 'A doña Rosa le duele más al caminar. ¿Qué le indicas?', opts: ['Reposo y no cargar', 'Ejercicio de fuerza', 'Muletas sin apoyar'], a: 1,
              then: { k: 'mech', t: 'Reposo: el círculo vicioso',
                nodes: [{ id: 'rep', l: 'Reposo', ic: 'gauge', at: [0, 0] }, { id: 'deb', l: 'Músculo débil', ic: 'muscle', st: 'down', at: [2, 0] },
                  { id: 'golpe', l: 'Golpe al hueso', ic: 'bone', st: 'up', at: [2, 2] }, { id: 'dolor', l: 'Más dolor', ic: 'joint', st: 'bad', at: [0, 2] }],
                links: [['rep', 'deb'], ['deb', 'golpe'], ['golpe', 'dolor'], ['dolor', 'rep']],
                beats: ['rep', 'deb', 'golpe', 'dolor'],
                block: { at: 'deb', by: 'Ejercicio de fuerza', ic: 'muscle' } } },
            say: 'Predice. A doña Rosa la rodilla le duele más cuando camina. ¿Qué le indicas?',
            exp: 'Ejercicio de fuerza, aunque al principio moleste: el reposo empeora el dolor a la larga. En reposo, el cuádriceps se adelgaza y se debilita. Un músculo débil ya no amortigua cada paso, y el golpe cae entero sobre el cartílago y el hueso. Más golpe es más dolor, y más dolor pide más reposo: es un círculo vicioso. El ejercicio de fortalecimiento rompe el círculo en el músculo: es recomendación fuerte para todos.' },
          { v: { k: 'anim', id: 'oa', step: 4 },
            say: 'El tratamiento empieza por quitar carga. Bajar de peso y fortalecer el cuádriceps reducen la fuerza sobre el cartílago. Cada kilo que pierde le quita unos cuatro kilos de carga a la rodilla en cada paso.' },
          { v: { k: 'flow', t: 'Escalera (ACR 2019)', steps: ['Ejercicio + bajar ≥5% de peso', 'AINE tópico (rodilla, mano)', 'AINE oral: dosis baja, poco tiempo', 'Esteroide intraarticular', 'Falla → artroplastia'] },
            say: 'La escalera es así. Para todos: educación, ejercicio y bajar al menos cinco por ciento del peso. Luego, antiinflamatorio tópico en rodilla o mano, que casi no se absorbe. Después, antiinflamatorio oral a la dosis más baja y por poco tiempo. En un brote, esteroide intraarticular. Y si el dolor y la limitación son graves pese a todo, prótesis.' },
          { v: { k: 'list', t: 'Medidas físicas', items: ['Fortalecimiento, aeróbico, tai chi', 'Bastón en la mano contraria', 'Órtesis en la base del pulgar', 'Rodillera en OA de rodilla'] },
            say: 'Las medidas físicas también cuentan. Ejercicio de fortalecimiento, aeróbico o tai chi. El bastón se usa en la mano contraria a la rodilla o cadera enferma. En la base del pulgar, una órtesis, y en la rodilla, una rodillera.' },
          { v: { k: 'mech', t: 'Por qué el AINE oral daña y el gel no',
              nodes: [{ id: 'aine', l: 'AINE', ic: 'pill', at: [0, 0] }, { id: 'san', l: 'En la sangre', ic: 'vessel', st: 'up', at: [1, 0] }, { id: 'pg', l: 'Prostaglandina', ic: 'hormone', st: 'down', at: [1, 1] },
                { id: 'est', l: 'Úlcera', ic: 'stomach', st: 'bad', at: [0, 2] }, { id: 'ren', l: 'Filtra menos', ic: 'kidney', st: 'bad', at: [1, 2] }, { id: 'cv', l: 'PA e infarto', ic: 'heart', st: 'bad', at: [2, 2] }],
              links: [['aine', 'san'], ['san', 'pg'], ['pg', 'est'], ['pg', 'ren'], ['pg', 'cv']],
              beats: [['aine', 'san'], 'pg', 'est', 'ren', 'cv'],
              block: { at: 'aine>san', by: 'Vía tópica (gel)', ic: 'pill' },
              at: [0, 1, 2, 3, 4, 5] },
            say: 'Por boca, el antiinflamatorio es el analgésico más eficaz, pero viaja por la sangre a todo el cuerpo. En todos los órganos apaga las prostaglandinas, que además de inflamar, protegen. En el estómago mantienen la capa de moco: sin ellas aparece la úlcera. En el riñón mantienen abierta la arteriola que le lleva sangre: sin ellas cae la filtración. Además se retiene sal, sube la presión y aumenta el riesgo de infarto. En gel, el antiinflamatorio casi no pasa a la sangre, y esos órganos conservan su protección. Por eso, con riñón enfermo, úlcera o riesgo cardiovascular, en rodilla y mano va el gel. Si no alcanza, hay duloxetina o tramadol, con recomendación condicional, o una infiltración de esteroide.' },
          { v: { k: 'list', t: 'Lo que no sirve', items: ['Glucosamina y condroitina', 'Ácido hialurónico en rodilla (ACR)', 'Opioides fuertes crónicos', 'Artroscopia con lavado'] },
            say: 'Y lo que no sirve. La glucosamina y la condroitina no tienen beneficio consistente. La guía americana recomienda en contra del ácido hialurónico en la rodilla, aunque algunas guías europeas lo aceptan. Tampoco opioides fuertes de forma crónica, ni la artroscopia con lavado. El paracetamol ayuda muy poco.' },
          { v: { k: 'quiz', q: 'Doña Rosa tiene OA de cadera derecha. ¿En qué mano usa el bastón?', opts: ['Derecha', 'Izquierda'], a: 1 },
            say: 'Pausa. Doña Rosa tiene osteoartritis de la cadera derecha. ¿En qué mano debe usar el bastón?',
            exp: 'En la izquierda, la contraria. Así el bastón comparte la carga con la pierna enferma al apoyarla y reduce la fuerza sobre esa cadera.' }
        ] },
        { ch: 'Trampas de examen', sc: [
          { v: { k: 'mnemo', t: 'Heberden arriba, Bouchard en medio', d: 'H de Heberden = la más hacia la punta (IFD). B de Bouchard = la del medio (IFP).' },
            say: 'Para no confundir los nódulos: Heberden, arriba, hacia la punta, en las interfalángicas distales. Bouchard, en medio, en las interfalángicas proximales.' },
          { v: { k: 'tip', kind: 'pearl', t: 'OA: diagnóstico clínico, laboratorio normal. Primero ejercicio y bajar de peso; luego AINE tópico. Prótesis si todo falla.' },
            say: 'La perla para el examen: la osteoartritis se diagnostica por clínica, el laboratorio es normal y el tratamiento empieza con ejercicio y bajar de peso, luego antiinflamatorio tópico, y prótesis si todo falla. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      nn: [],
      yt: 'osteoarthritis',
      sections: [
        { h: 'Clínica', html: `
<ul>
<li>Dolor <b>mecánico</b>: empeora con el uso, mejora con el reposo; rigidez matutina <b>&lt;30 min</b> y tras inactividad (“gelificación”).</li>
<li>Crepitación, deformidad ósea, limitación del arco de movimiento, derrame frío ocasional.</li>
<li>Articulaciones: rodillas, caderas, columna, <b>IFD</b> (nódulos de <b>Heberden</b>), <b>IFP</b> (nódulos de <b>Bouchard</b>), base del pulgar (1ª carpometacarpiana, rizartrosis), 1ª MTF.</li>
<li><b>Respeta MCF, muñeca, codo y hombro</b>. Si están afectadas, piensa en otra cosa: depósito de pirofosfato, hemocromatosis (2ª y 3ª MCF), AR.</li>
<li>Factores: edad, obesidad, sexo femenino, lesiones previas, alineación, ocupación.</li>
</ul>` },
        { h: 'Diagnóstico', html: `
<ul>
<li><b>Clínico</b> (NICE): ≥45 años, dolor articular relacionado con la actividad y rigidez matutina ausente o &lt;30 min. No necesita imagen para diagnosticar.</li>
<li><b>Rx</b>: disminución <b>asimétrica</b> del espacio articular, <b>osteofitos</b>, esclerosis subcondral, quistes subcondrales (Kellgren-Lawrence 0–4). La imagen no siempre se correlaciona con el dolor.</li>
<li>Laboratorio <b>normal</b> (VSG, PCR). Líquido sinovial no inflamatorio (&lt;2,000 leucocitos/µL).</li>
<li>OA erosiva de manos: IFP e IFD inflamadas, Rx en “alas de gaviota”.</li>
</ul>` },
        { h: 'Tratamiento (ACR 2019)', html: `
<ul>
<li><b>Base para todos</b>: educación, <b>ejercicio</b> (fortalecimiento, aeróbico, tai chi), <b>bajar de peso</b> (≥5% en OA de rodilla o cadera), bastón en la mano <b>contraria</b> a la rodilla o cadera afectada, órtesis en la base del pulgar.</li>
<li><b>AINE tópicos</b> en rodilla (y mano): primera opción farmacológica, con menos efectos adversos. En la cadera no sirven: la articulación está demasiado profunda.</li>
<li><b>AINE orales</b> a la dosis más baja y por el menor tiempo: los más eficaces; cuidado con riñón, estómago y corazón.</li>
<li>Esteroide intraarticular en rodilla o cadera: alivio de semanas.</li>
<li>Paracetamol: efecto mínimo; duloxetina y tramadol: recomendación condicional.</li>
<li><b>No recomendados</b> (ACR 2019): glucosamina y condroitina, ácido hialurónico en rodilla, opioides fuertes de forma crónica, bisfosfonatos, hidroxicloroquina.</li>
<li>Falla del tratamiento con dolor y limitación importantes: <b>artroplastia</b>.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li>No es solo “desgaste”: es una falla de <b>toda la articulación</b> (cartílago, hueso subcondral, sinovio, menisco, ligamentos y músculo) ante una carga que supera su capacidad de reparación.</li>
<li>Los condrocitos liberan metaloproteinasas y agrecanasas que degradan el colágeno tipo II y los proteoglicanos: el cartílago se fibrila, se fisura y se adelgaza, sobre todo en las zonas de carga.</li>
<li>El hueso responde con <b>esclerosis subcondral</b>, <b>quistes</b> y <b>osteofitos</b>; puede haber sinovitis leve secundaria.</li>
<li>El cartílago no tiene nervios: el dolor viene del hueso subcondral, el sinovio y la cápsula. Por eso la Rx no siempre se correlaciona con el dolor.</li>
<li><b>Secundaria</b>: trauma, displasia, artropatía por cristales, hemocromatosis, acromegalia, artropatía neuropática (Charcot).</li>
</ul>` },
        { h: 'Diagnóstico diferencial', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Cuadro</th><th>Pista que lo distingue</th></tr>
<tr><td><b>Artritis reumatoide</b></td><td>Rigidez &gt;1 h, MCF y muñecas simétricas, PCR y anti-CCP altos, erosiones marginales</td></tr>
<tr><td><b>CPPD</b></td><td>Ataques agudos en rodilla o muñeca, condrocalcinosis, OA en sitios atípicos</td></tr>
<tr><td><b>Hemocromatosis</b></td><td>2ª–3ª MCF con osteofitos en gancho, DM, piel bronceada, saturación de transferrina &gt;45%</td></tr>
<tr><td><b>Artritis psoriásica</b></td><td>IFD con uñas picadas, dactilitis, psoriasis, “lápiz en copa”</td></tr>
<tr><td><b>Gota</b></td><td>Ataques agudos, tofos, cristales en aguja</td></tr>
<tr><td><b>Bursitis anserina o trocantérica</b></td><td>Dolor focal a la palpación (cara medial de la tibia o lateral de la cadera), no articular</td></tr>
<tr><td><b>OA de cadera</b> con dolor en rodilla</td><td>Dolor inguinal y rotación interna limitada y dolorosa; la rodilla se explora normal</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>&gt;45 años, dolor que empeora con la actividad, rigidez &lt;30 min, crepitación y VSG normal → <b>OA</b>; no necesitas imagen para diagnosticarla.</li>
<li>¿Primer tratamiento? → <b>ejercicio + bajar de peso</b>. ¿Primer fármaco en rodilla? → <b>AINE tópico</b>, sobre todo con ERC, úlcera o riesgo CV.</li>
<li>Glucosamina, condroitina, ácido hialurónico en rodilla u opioides fuertes → suelen ser la <b>respuesta incorrecta</b> (ACR 2019).</li>
<li>¿En qué mano el bastón? → <b>la contraria</b> a la articulación afectada.</li>
<li>OA en 2ª–3ª MCF + DM + piel bronceada → <b>hemocromatosis</b>. IFP e IFD inflamadas con erosiones centrales en “alas de gaviota” → <b>OA erosiva</b>.</li>
<li>Dolor y limitación graves pese a tratamiento completo → <b>artroplastia</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Heberden arriba, Bouchard en medio', d: 'H de Heberden = la articulación más Hacia la punta (IFD). B de Bouchard = la del medio (IFP).' },
      pearl: 'Hay que bajar de peso: cada kilo menos quita unos 4 kg de carga a la rodilla en cada paso.',
      trap: 'OA en MCF, muñeca u hombro: busca pirofosfato de calcio (condrocalcinosis) o hemocromatosis (ferritina y saturación de transferrina).',
      guide: [
        'Ácido hialurónico intraarticular: la ACR 2019 recomienda en contra en rodilla; ESCEO y otras guías europeas lo aceptan en casos seleccionados. Para el examen, sigue la ACR/OARSI que pida tu curso.',
        'Glucosamina y condroitina: ACR 2019 recomienda fuertemente en contra en rodilla y cadera (en la mano, la condroitina tiene una recomendación condicional a favor); ESCEO acepta formulaciones de sulfato de glucosamina cristalino de prescripción.',
        '⚠️ Depende de la guía · Paracetamol: ACR 2019 lo recomienda de forma condicional (efecto pequeño); NICE 2022 aconseja no ofrecerlo de rutina. En ambas es secundario al ejercicio y al AINE tópico.'
      ],
      refs: [
        'Kolasinski SL, et al. 2019 ACR/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee. Arthritis Rheumatol 2020.',
        'Bannuru RR, et al. OARSI guidelines for the non-surgical management of knee, hip, and polyarticular OA. Osteoarthritis Cartilage 2019.',
        'NICE NG226: Osteoarthritis in over 16s, 2022.'
      ]
    }
  },

  anims: {
    oa: {
      title: 'Del cartílago sano a la descarga',
      steps: [
        { cap: '<b>Rodilla sana.</b> El cartílago es grueso y liso y reparte la carga por igual entre el compartimento medial y el lateral. El espacio articular es simétrico.',
          labels: [[80, 14, 'Fémur'], [26, 72, 'Cartílago'], [80, 104, 'Tibia']] },
        { cap: '<b>Desgaste del cartílago.</b> Con la carga repetida el cartílago medial se adelgaza y se fisura: el espacio se estrecha de un solo lado. El dolor sube con el uso y baja con el reposo (dolor mecánico).',
          labels: [[24, 62, 'Cartílago fisurado'], [118, 78, 'Lado sano'], [146, 104, 'Dolor']] },
        { cap: '<b>Rx de la OA.</b> El hueso responde: osteofitos en los bordes, esclerosis subcondral (hueso más blanco) y quistes subcondrales, con estrechamiento asimétrico del espacio articular.',
          labels: [[18, 86, 'Osteofito'], [58, 48, 'Esclerosis'], [46, 94, 'Quiste'], [122, 86, 'Espacio conservado']] },
        { cap: '<b>Manos.</b> Los osteofitos forman nódulos duros: Heberden en las IFD y Bouchard en las IFP. También duele la base del pulgar (1ª carpometacarpiana). La MCF se respeta.',
          labels: [[112, 26, 'Heberden (IFD)'], [74, 76, 'Bouchard (IFP)'], [26, 30, 'MCF respetada'], [30, 112, 'Base del pulgar']] },
        { cap: '<b>Quitar carga.</b> Bajar de peso y fortalecer el cuádriceps reducen la fuerza sobre el cartílago: cada kilo menos quita unos 4 kg de carga a la rodilla en cada paso, y el dolor baja.',
          labels: [[80, 38, 'Carga'], [44, 14, 'Cuádriceps'], [16, 104, 'Peso'], [148, 104, 'Dolor']] }
      ]
    }
  },

  cards: [
    ['Dolor de OA', 'Mecánico: empeora con el uso y mejora con reposo'],
    ['Rigidez matutina en OA', '<30 minutos'],
    ['Nódulos de Heberden', 'IFD (osteofitos)'],
    ['Nódulos de Bouchard', 'IFP (osteofitos)'],
    ['Articulaciones que respeta la OA primaria', 'MCF, muñeca, codo, hombro'],
    ['OA en 2ª y 3ª MCF', 'Piensa en hemocromatosis o pirofosfato'],
    ['Rx de OA', 'Espacio articular asimétrico ↓, osteofitos, esclerosis y quistes subcondrales'],
    ['Diagnóstico de OA según NICE', 'Clínico: ≥45 años, dolor con actividad, rigidez <30 min'],
    ['Primera línea en OA de rodilla', 'Ejercicio + bajar de peso + AINE tópico'],
    ['Bastón en OA de rodilla derecha', 'En la mano izquierda'],
    ['No recomendados por ACR 2019', 'Glucosamina, condroitina, ácido hialurónico (rodilla)'],
    ['OA con falla al tratamiento', 'Artroplastia'],
    ['Dolor inguinal + rotación interna de cadera limitada', 'OA de cadera (puede doler en la rodilla)'],
    ['OA erosiva de manos: Rx', 'Erosiones centrales en “alas de gaviota” en IFP e IFD'],
    ['Líquido sinovial en OA', 'No inflamatorio: <2,000 leucocitos/µL, sin cristales'],
    ['OA y no puede tomar AINE oral (ERC, úlcera)', 'AINE tópico (rodilla/mano); duloxetina o esteroide intraarticular'],
    ['Origen del dolor en OA', 'Hueso subcondral, sinovio y cápsula (el cartílago no tiene nervios)']
  ],

  questions: [
    q({ id: 'oa-01', dif: 1,
      stem: 'Mujer de 64 años con dolor en ambas rodillas al caminar y subir escaleras, que mejora con reposo. Rigidez matutina de 10 min. Crepitación a la exploración. VSG normal. ¿Diagnóstico?',
      opts: ['Artritis reumatoide', 'Osteoartritis', 'Gota', 'Polimialgia reumática', 'Artritis séptica'],
      ans: 1,
      exp: 'Dolor mecánico, rigidez breve, crepitación y laboratorio normal en mayor de 45 años: osteoartritis. El diagnóstico es clínico.',
      why: ['La AR da rigidez matutina de más de 1 hora, sinovitis de manos y suele elevar la VSG.', '', 'La gota da ataques agudos de dolor intenso con articulación roja y caliente, no dolor mecánico crónico.', 'La polimialgia afecta las cinturas escapular y pélvica en mayores de 50 años y eleva mucho la VSG.', 'La artritis séptica es aguda, suele ser monoarticular y cursa con fiebre y derrame caliente.'],
      ref: 'NICE 2022 · ACR 2019' }),

    q({ id: 'oa-02', dif: 1,
      stem: 'Mujer de 58 años con OA de rodilla, IMC 33. ¿Cuál medida tiene mayor beneficio y debe recomendarse a todos?',
      opts: ['Glucosamina y condroitina orales', 'Ejercicio y pérdida de peso', 'Ácido hialurónico intraarticular', 'Opioides orales', 'Artroscopia con lavado articular'],
      ans: 1,
      exp: 'Ejercicio y pérdida de peso (≥5%) son recomendaciones fuertes de la ACR 2019 para todos los pacientes con OA de rodilla.',
      why: ['La ACR 2019 recomienda fuertemente en contra: no muestran beneficio consistente sobre el dolor ni la función.', '', 'En rodilla tiene recomendación condicional en contra porque su efecto no supera al de una inyección de solución salina.', 'No son tratamiento de base: la ACR 2019 desaconseja los opioides distintos al tramadol por sus riesgos.', 'El lavado y desbridamiento artroscópico no mejora el dolor ni la función en la OA de rodilla.'],
      ref: 'ACR 2019' }),

    q({ id: 'oa-03', dif: 2,
      stem: 'Hombre de 72 años con OA de rodilla, ERC G3b y antecedente de úlcera péptica. ¿Primera opción farmacológica?',
      opts: ['Naproxeno oral con omeprazol', 'Diclofenaco en gel tópico', 'Prednisona oral a dosis baja', 'Tramadol oral', 'Celecoxib oral'],
      ans: 1,
      exp: 'El AINE tópico (diclofenaco en gel) tiene eficacia similar en rodilla con mínima absorción sistémica: es la primera opción con ERC, riesgo gastrointestinal o cardiovascular.',
      why: ['El omeprazol protege el estómago, pero un AINE oral con ERC G3b empeora la función renal y la presión.', '', 'Los glucocorticoides orales no se usan en OA; solo la infiltración intraarticular tiene papel en los brotes.', 'El tramadol tiene recomendación condicional y se reserva para cuando fallan o están contraindicadas otras opciones.', 'Es un AINE COX-2 selectivo: reduce el riesgo gástrico, pero conserva la toxicidad renal en la ERC.'],
      ref: 'ACR 2019' }),

    q({ id: 'oa-04', dif: 2,
      stem: '¿Cuál hallazgo radiográfico es característico de la osteoartritis?',
      opts: ['Erosiones marginales simétricas con osteopenia periarticular', 'Disminución asimétrica del espacio articular con osteofitos', 'Erosiones en sacabocado con borde colgante y hueso conservado', 'Condrocalcinosis del menisco y del fibrocartílago triangular', 'Deformidad en lápiz en copa con proliferación ósea'],
      ans: 1,
      exp: 'La OA pierde cartílago en las zonas de carga (asimétrica) y forma osteofitos, esclerosis y quistes subcondrales.',
      why: ['Las erosiones marginales con osteopenia periarticular y pinzamiento simétrico son propias de la artritis reumatoide.', '', 'Las erosiones en sacabocado con borde colgante y densidad ósea conservada son típicas de la gota tofácea.', 'La condrocalcinosis de menisco y fibrocartílago triangular orienta a enfermedad por depósito de pirofosfato de calcio.', 'La deformidad en lápiz en copa con formación de hueso nuevo es característica de la artritis psoriásica.'],
      ref: 'Harrison 21e' }),

    q({ id: 'oa-05', dif: 2,
      stem: 'Hombre de 52 años con artropatía de 2ª y 3ª MCF, osteofitos en gancho, DM de reciente diagnóstico y piel bronceada. ¿Qué estudio pides?',
      opts: ['Factor reumatoide y anti-CCP', 'Ferritina y saturación de transferrina', 'Ácido úrico sérico y en orina de 24 horas', 'HLA-B27 y Rx de sacroilíacas', 'Calcio sérico y paratohormona'],
      ans: 1,
      exp: 'OA de MCF (sitio atípico) + diabetes + hiperpigmentación: hemocromatosis hereditaria. Saturación de transferrina >45% y ferritina alta; luego HFE.',
      why: ['La AR afecta MCF con sinovitis y erosiones, pero no explica la diabetes ni la piel bronceada.', '', 'La gota no da osteofitos en gancho en las MCF ni explica la diabetes y la hiperpigmentación.', 'El HLA-B27 orienta a espondiloartritis axial, que no afecta MCF con osteofitos ni causa diabetes.', 'El hiperparatiroidismo se asocia a depósito de pirofosfato, pero no explica la diabetes ni la piel bronceada.'],
      ref: 'Harrison 21e' }),

    q({ id: 'oa-06', dif: 1,
      stem: 'Paciente con OA de cadera derecha te pregunta en qué mano debe usar el bastón. ¿Respuesta?',
      opts: ['En la mano derecha', 'En la mano izquierda', 'En la mano dominante', 'Alternando ambas manos', 'No usarlo, para no atrofiar la cadera'],
      ans: 1,
      exp: 'El bastón en la mano contralateral reduce la carga sobre la articulación afectada al desplazar el centro de gravedad durante la marcha.',
      why: ['Del mismo lado que la cadera enferma el bastón no la descarga; se usa en la mano contraria al dolor.', '', 'La mano se elige según el lado de la articulación afectada, no según la dominancia del paciente.', 'Alternar de mano pierde el efecto de descarga; el bastón se lleva siempre en la mano contralateral.', 'El bastón bien usado reduce la carga y el dolor de la cadera; la atrofia se previene con ejercicio.'],
      ref: 'ACR 2019' }),

    q({ id: 'oa-07', dif: 2,
      stem: 'Mujer con OA de rodilla que pregunta por glucosamina con condroitina. Según la ACR 2019, ¿qué le dices?',
      opts: ['Se recomiendan como tratamiento de primera línea', 'No se recomiendan por falta de beneficio', 'Se recomiendan solo si falla el AINE tópico', 'No se recomiendan porque dañan el hígado', 'Se recomiendan porque regeneran el cartílago'],
      ans: 1,
      exp: 'Los estudios de calidad no muestran beneficio clínico consistente; la ACR 2019 recomienda fuertemente en contra.',
      why: ['La ACR 2019 recomienda fuertemente en contra de ellas en rodilla; la primera línea es ejercicio y bajar de peso.', '', 'Si falla el AINE tópico siguen el AINE oral o la infiltración de esteroide, no estos suplementos.', 'No se desaconsejan por toxicidad hepática, que es mínima, sino porque no superan al placebo.', 'Ningún suplemento ha demostrado regenerar el cartílago ni frenar el daño estructural en la OA.'],
      ref: 'ACR 2019' }),

    q({ id: 'oa-08', dif: 2,
      stem: 'Paciente con OA de rodilla que tiene un brote de dolor con derrame y no responde a AINE tópico. ¿Qué opción da alivio de semanas?',
      opts: ['Esteroide intraarticular', 'Antibiótico intraarticular', 'Colchicina oral diaria', 'Metotrexato oral semanal', 'Hidroxicloroquina oral'],
      ans: 0,
      exp: 'La infiltración de esteroide en rodilla o cadera da alivio a corto plazo (semanas). No se repite con mucha frecuencia por posible daño al cartílago.',
      why: ['', 'No hay datos de infección, y en la artritis séptica el antibiótico se da por vía sistémica, no intraarticular.', 'La colchicina trata y previene ataques de gota o pirofosfato; la ACR 2019 la desaconseja en la OA.', 'La ACR 2019 recomienda fuertemente en contra del metotrexato en la OA; además tarda semanas en actuar.', 'La ACR 2019 recomienda fuertemente en contra de la hidroxicloroquina en la OA por falta de eficacia.'],
      ref: 'ACR 2019' }),

    q({ id: 'oa-09', dif: 1,
      stem: '¿Qué característica es propia del dolor de la OA y lo distingue del de la AR?',
      opts: ['Líquido sinovial con más de 2,000 leucocitos/µL', 'Rigidez breve (<30 min) y dolor que empeora con el uso', 'Elevación de PCR y VSG durante los brotes de dolor', 'Afección de MCF y muñecas con respeto de las IFD', 'Sinovitis simétrica de manos con nódulos subcutáneos en codos'],
      ans: 1,
      exp: 'OA: dolor mecánico y rigidez breve. AR: dolor inflamatorio con rigidez prolongada (>1 h) que mejora con la actividad, sinovitis de MCF e IFP y reactantes elevados.',
      why: ['La OA da líquido no inflamatorio, con menos de 2,000 leucocitos; más de 2,000 sugiere una artritis inflamatoria como la AR.', '', 'En la OA la PCR y la VSG suelen ser normales; elevarlas es propio de la AR activa.', 'Es al revés: la OA afecta IFD e IFP y respeta MCF y muñecas, que son típicas de la AR.', 'La sinovitis simétrica de manos con nódulos reumatoides en codos describe a la artritis reumatoide, no a la OA.'],
      ref: 'Harrison 21e' }),

    q({ id: 'oa-10', dif: 2,
      stem: 'Hombre de 70 años con OA de cadera grado 4 de Kellgren-Lawrence, dolor nocturno y que ya no camina una cuadra pese a ejercicio, AINE y esteroide intraarticular. ¿Siguiente paso?',
      opts: ['Opioides potentes de uso crónico', 'Artroplastia total de cadera', 'Ácido hialurónico intraarticular', 'Glucosamina oral', 'Reposo en cama 4 semanas'],
      ans: 1,
      exp: 'Dolor y limitación funcional graves a pesar del tratamiento conservador: artroplastia, con excelentes resultados en dolor y función.',
      why: ['Los opioides potentes crónicos dan dependencia, caídas y estreñimiento sin mejorar la función de forma sostenida.', '', 'En cadera la ACR 2019 recomienda fuertemente en contra del ácido hialurónico, y no resolvería una OA grado 4.', 'La glucosamina no supera al placebo y la ACR 2019 la desaconseja; no cambia una OA terminal.', 'El reposo prolongado causa atrofia muscular y rigidez, y empeora la función en la OA.'],
      ref: 'ACR 2019' }),

    q({ id: 'oa-11', dif: 3,
      stem: 'Mujer de 62 años con dolor e inflamación de inicio subagudo en IFP e IFD de ambas manos. Rx: erosiones centrales con aspecto en “alas de gaviota” y osteofitos. Sin psoriasis ni cambios ungueales; FR y anti-CCP negativos; PCR levemente elevada. ¿Diagnóstico?',
      opts: ['Artritis reumatoide seronegativa', 'Artritis psoriásica de IFD', 'Osteoartritis erosiva de manos', 'Gota tofácea poliarticular', 'Depósito de pirofosfato de calcio'],
      ans: 2,
      exp: 'La OA erosiva afecta IFP e IFD con brotes inflamatorios y erosiones centrales (“alas de gaviota”), a diferencia de las erosiones marginales de la AR y del “lápiz en copa” de la artritis psoriásica. Se trata como OA de manos (AINE tópico u oral, órtesis); los FAME no han mostrado beneficio.',
      why: ['La AR, aun seronegativa, respeta las IFD y da erosiones marginales, no centrales en alas de gaviota.', 'La artritis psoriásica de IFD da erosiones marginales con hueso nuevo y lápiz en copa, casi siempre con uñas afectadas.', '', 'La gota tofácea da erosiones en sacabocado con borde colgante y tofos, tras ataques agudos previos.', 'El pirofosfato afecta sobre todo rodillas y muñecas y se ve como condrocalcinosis, no como erosiones centrales en IFD.'],
      ref: 'ACR 2019 · EULAR OA de manos 2018' }),

    q({ id: 'oa-12', dif: 2,
      stem: 'Mujer de 60 años con OA de rodilla y obesidad. Refiere dolor en la cara medial de la pierna, unos 5 cm por debajo de la interlínea articular, que empeora al subir escaleras. Hay dolor intenso a la palpación en ese punto, sin derrame. ¿Diagnóstico más probable?',
      opts: ['Progresión de la OA medial', 'Bursitis anserina', 'Quiste de Baker roto', 'Trombosis venosa profunda', 'Desgarro de menisco lateral'],
      ans: 1,
      exp: 'La bursitis anserina (debajo de la inserción de sartorio, grácil y semitendinoso) es frecuente en mujeres con obesidad y OA de rodilla: dolor focal a la palpación en la cara medial de la tibia, por debajo de la interlínea. Responde a ejercicio, bajar de peso, AINE y, si es necesario, infiltración local.',
      why: ['El dolor de la OA medial está en la interlínea articular, no 5 cm por debajo con dolor puntual a la palpación.', '', 'Un quiste de Baker roto da dolor y edema de la pantorrilla, no dolor puntual en la cara medial de la tibia.', 'La trombosis venosa profunda da edema y dolor difuso de la pierna, no un punto doloroso medial bajo la rodilla.', 'Un desgarro de menisco lateral duele en la interlínea lateral y da bloqueos, no dolor medial por debajo de ella.'],
      ref: 'Reumatología clínica' }),

    q({ id: 'oa-13', dif: 2,
      stem: 'Mujer de 68 años con OA de cadera y rodilla, ERC G3b y úlcera péptica previa. Ya hace ejercicio, bajó 6% de peso y usa diclofenaco tópico en la rodilla, pero el dolor de cadera persiste. ¿Opción farmacológica más adecuada?',
      opts: ['Naproxeno 500 mg cada 12 h', 'Duloxetina 60 mg al día', 'Glucosamina 1,500 mg al día', 'Oxicodona LP 10 mg cada 12 h', 'Hidroxicloroquina 200 mg al día'],
      ans: 1,
      exp: 'Con ERC y úlcera se evitan los AINE orales, y el AINE tópico no llega a una articulación profunda como la cadera. La duloxetina tiene recomendación condicional (ACR 2019); otra opción es la infiltración de esteroide guiada por imagen. Con TFG <30 la duloxetina se evita.',
      why: ['Con ERC G3b y úlcera péptica previa, un AINE oral a dosis plenas tiene un riesgo renal y de sangrado inaceptable.', '', 'La glucosamina no supera al placebo y la ACR 2019 recomienda fuertemente en contra en cadera y rodilla.', 'La ACR 2019 desaconseja los opioides distintos al tramadol por adicción, caídas y otros efectos adversos.', 'La ACR 2019 recomienda fuertemente en contra de la hidroxicloroquina en la OA por falta de eficacia.'],
      ref: 'ACR 2019' }),

    q({ id: 'oa-14', dif: 2,
      stem: 'Hombre de 58 años con dolor mecánico de rodilla de 1 año, rigidez matutina de 10 min y crepitación, sin trauma, derrame caliente, bloqueo ni pérdida de peso. Pide una RM “para estar seguro”. ¿Qué le dices?',
      opts: ['RM de rodilla para confirmar el diagnóstico', 'Ningún estudio: el diagnóstico es clínico', 'Gammagrama óseo para descartar metástasis', 'Artroscopia diagnóstica de la rodilla', 'Rx de ambas manos para buscar erosiones'],
      ans: 1,
      exp: 'Con ≥45 años, dolor relacionado con la actividad y rigidez ≤30 min, el diagnóstico de OA es clínico (NICE). La imagen se reserva para datos atípicos o de alarma (trauma, dolor nocturno intenso, pérdida de peso, articulación caliente) o para planear cirugía.',
      why: ['La RM agrega costo y hallazgos incidentales, como lesiones meniscales, sin cambiar el manejo de una OA típica.', '', 'Sin dolor nocturno intenso, pérdida de peso ni cáncer conocido no hay sospecha de metástasis que justifique un gammagrama.', 'La artroscopia es invasiva y no tiene papel diagnóstico ni terapéutico en la OA de rodilla.', 'Sin sinovitis ni rigidez prolongada no hay sospecha de artritis inflamatoria que justifique buscar erosiones.'],
      ref: 'NICE NG226 2022' }),

    q({ id: 'oa-15', dif: 2,
      stem: 'Hombre de 66 años con dolor “de rodilla” derecha y en la ingle al caminar. La exploración de la rodilla es normal. La rotación interna de la cadera derecha está limitada y reproduce el dolor. ¿Diagnóstico más probable?',
      opts: ['OA de rodilla derecha', 'OA de cadera derecha', 'Bursitis trocantérica', 'Radiculopatía L5', 'Meralgia parestésica'],
      ans: 1,
      exp: 'La OA de cadera da dolor inguinal y puede referirse a la cara anterior del muslo y la rodilla. El signo más útil es la rotación interna limitada y dolorosa. Explora siempre la cadera en un paciente con dolor de rodilla y rodilla normal.',
      why: ['La rodilla se explora normal; el dolor en la rodilla es referido desde la cadera enferma.', '', 'Da dolor lateral a la palpación del trocánter, con rotación de la cadera conservada.', 'Daría dolor radicular por debajo de la rodilla y déficit neurológico, no dolor con la rotación interna.', 'Da ardor y parestesias en la cara lateral del muslo, sin dolor con la movilidad de la cadera.'],
      ref: 'Harrison 21e · ACR 2019' }),
    { topic: 'oa', subj: 'reuma', id: 'oa-16', dif: 2, stem: 'Mujer de 66 años con OA de ambas rodillas. La derecha le duele al caminar y al subir escaleras y mejora en reposo; rigidez matutina de 10 minutos. La izquierda no le duele, aunque en la radiografía ambas tienen estrechamiento medial y osteofitos parecidos. VSG y PCR normales. Pregunta cómo puede dolerle una rodilla y la otra no si “las dos están gastadas”. ¿Qué mecanismo explica mejor el dolor de su osteoartritis?', opts: ['La fisura del cartílago hialino, rico en terminaciones nerviosas', 'La compresión del nervio safeno por los osteofitos mediales', 'La carga sobre el hueso subcondral que perdió su cartílago', 'El depósito de inmunocomplejos en la membrana sinovial', 'La distensión capsular por un derrame sinovial purulento'], ans: 2,
      exp: 'El cartílago no tiene nervios: puede adelgazarse sin doler. El dolor de la OA nace del hueso subcondral, que recibe la carga sin el cojín del cartílago, y de la sinovial y la cápsula irritadas por fragmentos de cartílago. Por eso el dolor es mecánico y la radiografía, como en sus dos rodillas, no siempre se correlaciona con los síntomas.', why: ['El cartílago hialino no tiene nervios; por eso puede gastarse sin doler y la radiografía no se correlaciona con el dolor.', 'La compresión del nervio safeno daría dolor neuropático con parestesias en la cara medial de la pierna, no dolor mecánico articular.', '', 'Los inmunocomplejos sinoviales son propios del lupus y de otras artritis autoinmunes; la OA no es una enfermedad mediada por inmunocomplejos.', 'El líquido de la OA es no inflamatorio, con menos de 2,000 leucocitos/µL; un derrame purulento indicaría artritis séptica.'], ref: 'Harrison 21e' },
    { topic: 'oa', subj: 'reuma', id: 'oa-17', dif: 3, stem: 'Hombre de 71 años con hipertensión tratada con enalapril 20 mg/día e hidroclorotiazida 25 mg/día. Por OA de rodilla, hace 3 semanas inició por su cuenta naproxeno 500 mg cada 12 h. Está asintomático. PA 148/88 mmHg. Cr 2.1 mg/dL (basal 1.0 mg/dL), BUN 52 mg/dL, K 5.6 mEq/L. Examen general de orina sin proteinuria, leucocitos ni cilindros. ¿Qué mecanismo explica la elevación de la creatinina?', opts: ['Nefritis intersticial aguda por hipersensibilidad al naproxeno', 'Necrosis papilar por consumo crónico de analgésicos', 'Vasoconstricción de la arteriola eferente inducida por el enalapril', 'Obstrucción tubular por cristales del metabolito del fármaco', 'Pérdida de la vasodilatación aferente mediada por prostaglandinas'], ans: 4,
      exp: 'El AINE oral bloquea las prostaglandinas que mantienen dilatada la arteriola aferente. Con un IECA (dilata la eferente) y un diurético (baja el volumen), la presión glomerular se desploma: es la “triple amenaza”. El sedimento limpio, el BUN/Cr alto y la hiperpotasemia lo apoyan. Se suspende el naproxeno; en OA de rodilla con riesgo renal va el AINE tópico.', why: ['La nefritis intersticial suele dar leucocituria, cilindros leucocitarios o proteinuria; aquí el sedimento es limpio y el patrón es prerrenal.', 'La necrosis papilar requiere años de consumo de analgésicos y suele dar hematuria o cólico; este paciente lleva solo 3 semanas.', 'El IECA dilata la arteriola eferente, no la contrae; esa dilatación, sumada al AINE y al diurético, baja la presión glomerular.', 'La nefropatía por cristales se ve con aciclovir, metotrexato o sulfonamidas, no con naproxeno, y dejaría cristaluria en el sedimento.', ''], ref: 'Harrison 21e · ACR 2019' },
    { topic: 'oa', subj: 'reuma', id: 'oa-18', dif: 3, stem: 'Mujer de 76 años con OA de rodillas conocida. Desde hace 2 días tiene la rodilla izquierda caliente, roja y con derrame. Temperatura 37.8 °C. La radiografía muestra estrechamiento medial, osteofitos y calcificación lineal del menisco. Artrocentesis: líquido turbio con 24,000 leucocitos/µL y 80 % de neutrófilos; cristales romboidales con birrefringencia positiva débil; Gram sin bacterias. ¿Cómo interpretas el líquido?', opts: ['Brote inflamatorio de la propia osteoartritis de rodilla', 'Artritis aguda por cristales de pirofosfato de calcio', 'Artritis séptica con Gram falsamente negativo', 'Ataque agudo de gota sobre la osteoartritis', 'Hemartrosis por fractura del platillo tibial'], ans: 1,
      exp: 'OA con condrocalcinosis (calcio lineal en el menisco) y cristales romboidales de birrefringencia positiva débil: artritis aguda por pirofosfato de calcio (pseudogota). La OA sola da líquido no inflamatorio (<2,000 leucocitos/µL), así que un líquido inflamatorio obliga a buscar otra causa. El pirofosfato también explica OA en sitios atípicos como muñeca y MCF.', why: ['El líquido de la OA es no inflamatorio, con menos de 2,000 leucocitos/µL; 24,000 con cristales obliga a otro diagnóstico.', '', 'Una séptica suele superar 50,000 leucocitos/µL; aquí hay cristales que explican la inflamación, aunque el cultivo debe completarse.', 'Los cristales de urato son en aguja con birrefringencia negativa fuerte; los romboidales con birrefringencia positiva débil son de pirofosfato.', 'La hemartrosis da líquido hemático después de un trauma, no un líquido turbio con neutrófilos y cristales.'], ref: 'Harrison 21e' },
    { topic: 'oa', subj: 'reuma', id: 'oa-19', dif: 2, stem: 'Mujer de 61 años, costurera, con 8 meses de dolor en la base del pulgar derecho al abrir frascos y al pellizcar, que mejora en reposo; rigidez matutina de 5 minutos. A la exploración hay deformidad en “cuadratura” de la base del pulgar y crepitación al comprimir y rotar el metacarpiano contra el trapecio. MCF y muñecas sin sinovitis. VSG normal. ¿Cuál es el tratamiento inicial más adecuado?', opts: ['Hidroxicloroquina 200 mg al día por vía oral', 'Ácido hialurónico intraarticular en la base del pulgar', 'Sulfato de glucosamina 1,500 mg al día por vía oral', 'Órtesis para inmovilizar la base del pulgar', 'Trapecectomía con artroplastia de interposición'], ans: 3,
      exp: 'Dolor mecánico en la base del pulgar con cuadratura y crepitación al comprimir contra el trapecio: rizartrosis (OA de la 1ª carpometacarpiana). La ACR 2019 recomienda fuertemente la órtesis para esa articulación, junto con educación y ejercicio de mano; el primer fármaco es el AINE tópico. La cirugía queda para cuando todo falla.', why: ['La hidroxicloroquina no mejora la OA de manos y la ACR 2019 recomienda en contra; se usa en LES y AR leve.', 'La ACR 2019 recomienda en contra del ácido hialurónico en la primera carpometacarpiana y en la rodilla por falta de beneficio claro.', 'La ACR 2019 recomienda fuertemente en contra de la glucosamina en OA de mano, rodilla y cadera: no tiene beneficio consistente.', '', 'La cirugía de la base del pulgar se reserva para dolor y limitación graves que no ceden con órtesis, ejercicio y fármacos.'], ref: 'ACR 2019' },
    { topic: 'oa', subj: 'reuma', id: 'oa-20', dif: 3, stem: 'Hombre de 63 años con OA de cadera derecha (dolor inguinal mecánico y rotación interna limitada). Lleva 4 meses con fisioterapia de fortalecimiento y bajó 6 % de su peso, pero el dolor aún le impide caminar más de dos cuadras. No tiene enfermedad renal, úlcera péptica ni cardiopatía, y no toma anticoagulantes. PA 124/78 mmHg, Cr 0.9 mg/dL. ¿Cuál es el siguiente tratamiento farmacológico más adecuado?', opts: ['Naproxeno 500 mg cada 12 horas por vía oral', 'Diclofenaco en gel al 1 % sobre la cadera cada 8 horas', 'Ácido hialurónico intraarticular en la cadera', 'Oxicodona de liberación prolongada 10 mg cada 12 horas', 'Sulfato de glucosamina 1,500 mg con condroitina al día'], ans: 0,
      exp: 'Ya cumplió la base (ejercicio y bajar ≥5 % de peso) y no tiene contraindicaciones renales, gástricas ni cardiovasculares: sigue el AINE oral, el analgésico más eficaz, siempre a la menor dosis eficaz y por el menor tiempo. El AINE tópico es primera opción en rodilla y mano, pero no en la cadera, que es profunda. Si falla, esteroide intraarticular y, con limitación grave, artroplastia.', why: ['', 'El gel funciona en articulaciones superficiales como rodilla y mano; la cadera es profunda y el fármaco tópico no la alcanza.', 'La ACR 2019 recomienda fuertemente en contra del ácido hialurónico en la cadera; si se infiltra, se usa esteroide.', 'Los opioides potentes de uso crónico no se recomiendan en OA: poco beneficio y riesgo de dependencia, caídas y sobredosis.', 'La ACR 2019 recomienda en contra de la glucosamina y la condroitina en OA de cadera: no tienen beneficio consistente.'], ref: 'ACR 2019' },
    { topic: 'oa', subj: 'reuma', id: 'oa-21', dif: 3, stem: 'Hombre de 58 años con IMC 31 kg/m² y 10 meses de dolor mecánico en la rodilla derecha, rigidez matutina de 10 minutos, sin bloqueos ni episodios de inestabilidad. Hay crepitación sin derrame. Otro médico pidió una RM que reporta rotura degenerativa del cuerno posterior del menisco medial y adelgazamiento del cartílago medial. Pide que lo operen “para quitar el menisco roto”. ¿Cuál es la conducta más adecuada?', opts: ['Meniscectomía parcial artroscópica del menisco medial', 'Artroscopia con lavado y desbridamiento articular', 'Fisioterapia con fortalecimiento del cuádriceps', 'Infiltración de ácido hialurónico en la rodilla', 'Artroplastia total de rodilla por OA medial'], ans: 2,
      exp: 'Dolor mecánico y rigidez breve sin bloqueo: es OA de rodilla, y la rotura degenerativa del menisco forma parte de ella; no es una lesión que se opere. La meniscectomía y el lavado artroscópico no superan a la fisioterapia. La base es fortalecer el cuádriceps y, con su IMC de 31, bajar ≥5 % de peso: cada kilo menos quita unos 4 kg de carga en cada paso.', why: ['En la rotura meniscal degenerativa con OA y sin bloqueo, la meniscectomía no supera a la fisioterapia ni cambia la evolución.', 'El lavado y desbridamiento artroscópico no da más alivio que un procedimiento simulado, y la ACR 2019 no lo recomienda.', '', 'La ACR 2019 recomienda en contra del ácido hialurónico en rodilla; además, nunca reemplaza al ejercicio y la pérdida de peso.', 'La prótesis se reserva para dolor y limitación graves pese a tratamiento completo, que este paciente aún no ha recibido.'], ref: 'ACR 2019 · Harrison 21e' },
    { topic: 'oa', subj: 'reuma', id: 'oa-22', dif: 2, stem: 'Mujer de 67 años con 5 años de dolor en los dedos de ambas manos que empeora al tejer y mejora en reposo; rigidez matutina de 15 minutos. Tiene nódulos duros, fríos y no dolorosos en las interfalángicas distales y proximales, y dolor en la base de ambos pulgares. MCF y muñecas sin aumento de volumen. Uñas normales, sin psoriasis. VSG 12 mm/h; FR y anti-CCP negativos. Radiografía: osteofitos y estrechamiento de IFD e IFP, sin erosiones. ¿Cuál es el diagnóstico más probable?', opts: ['Artritis reumatoide seronegativa', 'Artritis psoriásica con afección distal', 'Artropatía por hemocromatosis', 'Osteoartritis erosiva de manos', 'Osteoartritis nodal de manos'], ans: 4,
      exp: 'Dolor mecánico, rigidez breve y nódulos óseos duros en IFD (Heberden) e IFP (Bouchard), con dolor en la base del pulgar y MCF y muñecas respetadas: OA nodal de manos. El laboratorio normal y los anticuerpos negativos la apoyan. Recuerda: Heberden arriba, hacia la punta; Bouchard en medio.', why: ['La AR inflama de forma simétrica MCF, IFP y muñecas con rigidez mayor de una hora y respeta las IFD; aquí las MCF están sanas.', 'La psoriásica de IFD suele traer uñas con piqueteado u onicólisis, dactilitis o psoriasis, y nada de eso está presente.', 'La hemocromatosis afecta la 2ª y 3ª MCF con osteofitos en gancho; esta paciente tiene las MCF respetadas.', 'La OA erosiva da IFP e IFD inflamadas, PCR algo alta y erosiones centrales en “alas de gaviota”; aquí no hay inflamación ni erosiones.', ''], ref: 'Harrison 21e' }
  ]
};
