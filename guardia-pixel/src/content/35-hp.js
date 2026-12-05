// Tema 26 · Hipertensión pulmonar (Cardiología, semana 6)
const T = { topic: 'hp', subj: 'cardio' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    hp: {
      hook: 'La hipertensión pulmonar se sospecha con el eco, pero se confirma con cateterismo derecho. Clasifícala en uno de 5 grupos: el tratamiento depende del grupo.',
      nn: [['pulmonary-hypertension', 'Pulmonary Hypertension']],
      yt: 'pulmonary hypertension',
      anim: 'hp',
      video: [
        { ch: 'Qué es la hipertensión pulmonar', sc: [
          { v: { k: 'title', t: 'Hipertensión pulmonar', s: 'Tema 26 · Cardiología' },
            say: 'Bienvenido a la guardia. La hipertensión pulmonar se sospecha con un eco, pero solo se confirma con un catéter. En este video vas a aprender la definición actual, los cinco grupos y por qué el tratamiento depende del grupo.' },
          { v: { k: 'case', t: 'Consulta externa', p: { name: 'Daniela', age: 31, sex: 'M', skin: '#D9A07A', hair: '#3A2418', gown: '#B48CFF' }, text: 'Disnea de esfuerzo progresiva desde hace un año; ayer se desmayó subiendo escaleras. R2 intenso y edema de tobillos.', vit: { FC: '96', PA: '108/70', SpO2: '94%' } },
            say: 'Conoce a Daniela, de treinta y un años. Desde hace un año se cansa cada vez más al caminar, y ayer se desmayó subiendo escaleras. El componente pulmonar del segundo ruido es intenso y tiene edema de tobillos. Su problema está en las arteriolas pulmonares.' },
          { v: { k: 'anim', id: 'hp', step: 0 },
            say: 'La circulación pulmonar normal es de baja presión: arteriolas de pared delgada y luz amplia, con una presión media de unos catorce milímetros de mercurio. En la hipertensión arterial pulmonar la pared se engrosa, la luz se estrecha y la presión sube.' },
          { v: { k: 'range', t: 'PAP media por cateterismo (ESC/ERS 2022)', unit: 'mmHg', min: 5, max: 50,
              bands: [[20, 'Normal', 'ok'], [25, 'HP desde 2022', 'warn', 1], [50, 'HP en toda guía', 'bad']],
              stops: [14, 22, 46], at: [0, 1, 3] },
            say: 'Ya viste que lo normal ronda los catorce milímetros de mercurio, medidos en reposo por cateterismo derecho. La guía europea de dos mil veintidós llama hipertensión pulmonar a una presión media mayor de veinte: veintidós ya cuenta. Muchos libros todavía dicen veinticinco o más: revisa qué guía usa tu profesor. En su cateterismo, Daniela tendrá cuarenta y seis: hipertensión pulmonar en cualquier guía.' },
          { v: { k: 'mech', t: 'Por qué se cierra la arteriola',
              nodes: [{ id: 'endo', l: 'Endotelio', ic: 'cell', st: 'bad', at: [0, 1] }, { id: 'et', l: 'Endotelina', ic: 'hormone', st: 'up', at: [1, 0] },
                { id: 'no', l: 'Óxido nítrico', ic: 'hormone', st: 'down', at: [1, 1] }, { id: 'pgi', l: 'Prostaciclina', ic: 'hormone', st: 'down', at: [1, 2] },
                { id: 'art', l: 'Luz estrecha', ic: 'vessel', st: 'bad', at: [2, 1] }, { id: 'pres', l: 'PAPm >20', ic: 'gauge', st: 'up', at: [2, 2] }],
              links: [['endo', 'et'], ['endo', 'no'], ['endo', 'pgi'], ['et', 'art'], ['no', 'art'], ['pgi', 'art'], ['art', 'pres']],
              beats: ['endo', 'et', ['no', 'pgi'], 'art', 'pres'] },
            say: 'En la hipertensión arterial pulmonar, todo empieza en el endotelio, la capa interna de la arteriola, que se enferma. El endotelio enfermo produce mucha endotelina, que contrae la pared y la hace crecer. Y produce poco óxido nítrico y poca prostaciclina, las dos sustancias que la relajan. La pared se engruesa, se forman trombos pequeños adentro y la luz de la arteriola se cierra. Sube la resistencia y sube la presión pulmonar: por eso estas tres vías son las dianas de los fármacos.' }
        ] },
        { ch: 'Los cinco grupos', sc: [
          { v: { k: 'anim', id: 'hp', step: 1 },
            say: 'La hipertensión pulmonar se clasifica en cinco grupos. Uno, la hipertensión arterial pulmonar. Dos, la cardiopatía izquierda. Tres, la enfermedad pulmonar o la hipoxia. Cuatro, la obstrucción tromboembólica crónica. Y cinco, mecanismos múltiples o poco claros.' },
          { v: { k: 'mnemo', t: '“Arteria, Corazón, Pulmón, Coágulo, Otros”', d: 'Grupo 1 arterial (HAP) · 2 corazón izquierdo · 3 pulmón e hipoxia · 4 coágulos crónicos (HPTEC) · 5 multifactorial.' },
            say: 'Para no olvidarlos: arteria, corazón, pulmón, coágulo y otros. Uno arterial, dos corazón izquierdo, tres pulmón, cuatro coágulos crónicos y cinco, todo lo demás.' },
          { v: { k: 'list', t: 'Grupo 1: hipertensión arterial pulmonar', items: ['Idiopática y hereditaria (BMPR2)', 'Fármacos: anorexígenos, metanfetaminas, dasatinib', 'Esclerosis sistémica y otras conectivopatías', 'VIH, hipertensión portal, cardiopatías congénitas', 'Esquistosomiasis'] },
            say: 'El grupo uno incluye la forma idiopática y la hereditaria, por mutaciones en BMPR2. También la causada por anorexígenos, metanfetaminas o dasatinib, y la asociada a esclerosis sistémica, al VIH, a la hipertensión portal, a cardiopatías congénitas y a esquistosomiasis.' },
          { v: { k: 'list', t: 'Grupos 2 a 5', items: ['2: IC con FE reducida o preservada, valvulopatías', '3: EPOC, intersticial, apnea del sueño, altitud', '4: HP tromboembólica crónica (HPTEC)', '5: sarcoidosis, hemólisis, ERC, mieloproliferativas'] },
            say: 'El grupo dos es la insuficiencia cardiaca, con fracción reducida o preservada, y las valvulopatías. El tres, la enfermedad pulmonar obstructiva crónica, la intersticial, la apnea del sueño y la altitud. El cuatro, la enfermedad tromboembólica crónica. El cinco, sarcoidosis, anemias hemolíticas, enfermedad renal crónica y neoplasias mieloproliferativas.' },
          { v: { k: 'quiz', q: '¿Cuál es la causa más común de hipertensión pulmonar?', opts: ['HAP idiopática', 'IC izquierda', 'TEP crónico'], a: 1 },
            say: 'Pausa. ¿Cuál es la causa más común de hipertensión pulmonar?',
            exp: 'La cardiopatía izquierda, el grupo dos, seguida de la enfermedad pulmonar, el grupo tres. La forma idiopática es rara, aunque es la que más preguntan.' }
        ] },
        { ch: 'El ventrículo derecho y la clínica', sc: [
          { v: { k: 'anim', id: 'hp', step: 2 },
            say: 'Con la presión alta, el ventrículo derecho primero se hipertrofia y luego se dilata. Empuja el tabique hacia el ventrículo izquierdo, que queda en forma de D, y aparece insuficiencia tricuspídea. La falla de ese ventrículo es lo que define el pronóstico.' },
          { v: { k: 'organ', t: 'Cada signo sale de una cámara', ids: ['pulmonary-trunk', 'right-ventricle', 'right-atrium', 'left-atrium'],
              ls: ['Tronco pulmonar: R2 fuerte', 'VD: levantamiento y síncope', 'AD: yugulares y edema', 'AI normal: no es grupo 2'], at: [0, 1, 2, 4, 5] },
            say: 'Los síntomas son inespecíficos: disnea de esfuerzo progresiva y fatiga, como la de Daniela. La arteria pulmonar, con la presión alta, cierra su válvula con fuerza: por eso el segundo ruido pulmonar suena intenso. El ventrículo derecho hipertrofiado golpea la pared del tórax: es el levantamiento paraesternal. Y como ya no puede subir el gasto al hacer esfuerzo, Daniela se desmaya en las escaleras. La tricúspide deja de cerrar y la sangre regresa a la aurícula derecha y a las venas: soplo tricuspídeo, yugulares llenas, hígado grande y edema de tobillos. La aurícula izquierda, en cambio, está normal: si estuviera grande, pensarías en el grupo dos.' }
        ] },
        { ch: 'Diagnóstico', sc: [
          { v: { k: 'predict', q: 'Eco de Daniela: velocidad tricuspídea de 3.8 m/s. ¿Ya tiene HP?', opts: ['Sí, confirmada', 'Es probable', 'No la tiene'], a: 1,
              then: { k: 'range', t: 'Velocidad tricuspídea en el eco', unit: 'm/s', min: 1.5, max: 5,
                bands: [[2.8, 'Probabilidad baja', 'ok'], [3.4, 'Intermedia', 'warn'], [5, 'Alta', 'bad']], stops: [3.8, 2.4, 3.1, 3.8], at: [0, 1, 2, 3] } },
            say: 'Predice. El ecocardiograma de Daniela muestra una velocidad de regurgitación tricuspídea de tres punto ocho metros por segundo. ¿Ya puedes decir que tiene hipertensión pulmonar?',
            exp: 'Es probable, pero no está confirmada: el eco solo estima la presión a partir de la velocidad del chorro que regresa por la tricúspide. Con dos punto ocho metros por segundo o menos, la probabilidad es baja. De dos punto nueve a tres punto cuatro es intermedia, y deciden los otros signos del ventrículo derecho. Con más de tres punto cuatro, como los tres punto ocho de Daniela, la probabilidad es alta. Para confirmarla y medirla de verdad, necesita un cateterismo derecho.' },
          { v: { k: 'flow', t: 'Sospecha de HP', steps: ['Eco: VRT >2.8 m/s y signos del VD', 'Busca grupos 2 y 3: eco, PFP, TC', 'Gammagrama V/Q: ¿HPTEC?', 'Cateterismo derecho: confirma', 'HAP idiopática: vasorreactividad'] },
            say: 'El orden importa. Con un eco que sugiere hipertensión pulmonar, primero busca los grupos dos y tres, los más comunes. Después, gammagrama de ventilación perfusión para la enfermedad tromboembólica crónica. Y el cateterismo derecho confirma.' },
          { v: { k: 'anim', id: 'hp', step: 3 },
            say: 'En el cateterismo derecho, el catéter entra por una vena, cruza la aurícula y el ventrículo derechos y llega a la arteria pulmonar, donde mide la presión media. Luego se infla el balón en una rama y se mide la presión de enclavamiento, que refleja la aurícula izquierda.' },
          { v: { k: 'vs', a: 'Precapilar', b: 'Poscapilar', rows: [['PAPm', '>20 mmHg', '>20 mmHg'], ['PAWP', '≤15 mmHg', '>15 mmHg'], ['RVP', '>2 UW', '≤2 aislada · >2 combinada'], ['Grupos', '1, 3, 4 (y algunos del 5)', '2: corazón izquierdo']] },
            say: 'Con esos números clasificas. Precapilar: presión media mayor de veinte, enclavamiento de quince o menos y resistencia vascular pulmonar mayor de dos unidades Wood; son los grupos uno, tres y cuatro. Poscapilar: enclavamiento mayor de quince, por cardiopatía izquierda.' },
          { v: { k: 'quiz', q: 'Disnea 6 meses después de un TEP y eco con HP. ¿Estudio de tamizaje?', opts: ['Angio-TC pulmonar', 'Gammagrama V/Q', 'Dímero D sérico'], a: 1 },
            say: 'Pausa. Paciente con disnea seis meses después de una tromboembolia pulmonar, pese a la anticoagulación, y con eco sugestivo de hipertensión pulmonar. ¿Qué estudio de tamizaje pides?',
            exp: 'El gammagrama de ventilación perfusión. Es más sensible que la angiotomografía para la enfermedad tromboembólica crónica: si es normal, la descarta. Si muestra defectos, sigue el cateterismo con angiografía pulmonar.' }
        ] },
        { ch: 'Tratamiento por grupo', sc: [
          { v: { k: 'anim', id: 'hp', step: 4 },
            say: 'Los fármacos del grupo uno actúan sobre las tres vías. Los antagonistas de endotelina, como bosentán, bloquean su receptor. Los inhibidores de fosfodiesterasa cinco, como sildenafil, evitan que se degrade el GMP cíclico de la vía del óxido nítrico. Y los prostanoides, como epoprostenol, reponen la prostaciclina.' },
          { v: { k: 'flow', t: 'Grupo 1 (HAP)', steps: ['Vasorreactividad + → calcioantagonista', 'Riesgo bajo-intermedio → ARE + iPDE5', 'Riesgo alto → + prostaciclina IV/SC', 'Refractario → trasplante pulmonar'] },
            say: 'En la forma idiopática, primero la prueba de vasorreactividad. Cerca de uno de cada diez responde, y solo ellos reciben calcioantagonistas en dosis altas. Los demás, con riesgo bajo o intermedio, inician antagonista de endotelina más inhibidor de fosfodiesterasa cinco. Con riesgo alto se agrega prostaciclina intravenosa o subcutánea. Si no responde, trasplante pulmonar.' },
          { v: { k: 'list', t: 'Grupos 2 a 5', items: ['2: tratar la cardiopatía izquierda', '3: tratar el pulmón + O₂ si PaO₂ <60', '4: anticoagulación de por vida + endarterectomía', '4 inoperable: angioplastia con balón o riociguat', '5: tratar la causa'] },
            say: 'En los demás grupos se trata la causa. Grupo dos, la cardiopatía izquierda. Grupo tres, el pulmón, con oxígeno si la presión arterial de oxígeno es menor de sesenta. Grupo cuatro, anticoagulación de por vida y endarterectomía pulmonar, que puede curarla; si no es operable, angioplastia con balón o riociguat.' },
          { v: { k: 'predict', q: 'Grupo 2: IC izquierda con HP. ¿Qué causa el sildenafil?', opts: ['Menos disnea', 'Edema pulmonar', 'Ningún efecto'], a: 1,
              then: { k: 'mech', t: 'Sildenafil en el grupo 2: más agua',
                nodes: [{ id: 'vi', l: 'VI no vacía', ic: 'heart', st: 'bad', at: [0, 0] }, { id: 'ai', l: 'Presión AI', ic: 'gauge', st: 'up', at: [1, 0] },
                  { id: 'cap', l: 'Capilar lleno', ic: 'vessel', st: 'up', at: [2, 0] }, { id: 'sil', l: 'Sildenafil', ic: 'pill', at: [0, 2] },
                  { id: 'art', l: 'Arteriola abre', ic: 'vessel', st: 'up', at: [1, 2] }, { id: 'ede', l: 'Edema pulmonar', ic: 'fluid', st: 'bad', at: [2, 1] }],
                links: [['vi', 'ai'], ['ai', 'cap'], ['sil', 'art'], ['art', 'cap'], ['cap', 'ede']],
                beats: ['vi', 'ai', 'cap', ['sil', 'art'], 'ede'] } },
            say: 'Predice. Un paciente con insuficiencia cardiaca izquierda tiene hipertensión pulmonar del grupo dos. ¿Qué pasa si le das sildenafil?',
            exp: 'Puede causar edema pulmonar, porque el problema empieza en un ventrículo izquierdo que no vacía bien. La sangre se acumula atrás y sube la presión de la aurícula izquierda: el enclavamiento pasa de quince. Esa presión llena los capilares pulmonares, que apenas alcanzan a drenar. El sildenafil abre las arteriolas y manda todavía más sangre a esos capilares ya llenos. El agua se sale al alvéolo y aparece el edema pulmonar. Por eso en el grupo dos se trata el corazón izquierdo, no la arteriola.' },
          { v: { k: 'quiz', q: 'Paciente con HAP toma sildenafil. ¿Le agregas riociguat?', opts: ['Sí: se potencian', 'No: hipotensión'], a: 1 },
            say: 'Pausa. Un paciente con hipertensión arterial pulmonar toma sildenafil. Otro médico quiere agregar riociguat. ¿Lo permites?',
            exp: 'No. Los dos aumentan el GMP cíclico: uno impide su degradación y el otro estimula su síntesis. Juntos causan hipotensión grave y la combinación está contraindicada. Lo mismo pasa con los nitratos.' }
        ] },
        { ch: 'Trampas de examen', sc: [
          { v: { k: 'tip', kind: 'trap', t: 'Sildenafil u otros vasodilatadores de HAP en el grupo 2: no están indicados y pueden causar edema pulmonar.' },
            say: 'Primera trampa: dar sildenafil o bosentán a una hipertensión pulmonar por insuficiencia cardiaca izquierda. No están indicados y pueden empeorar el edema pulmonar. En el grupo dos se trata el corazón izquierdo.' },
          { v: { k: 'list', t: 'Más trampas', items: ['Calcioantagonista sin vasorreactividad: no', 'HAP y embarazo: alta mortalidad materna', 'ARE y riociguat: teratogénicos', 'Esclerosis sistémica: tamizaje anual de HAP'] },
            say: 'Más trampas. Nunca des calcioantagonistas sin una prueba de vasorreactividad positiva. El embarazo en hipertensión arterial pulmonar tiene alta mortalidad materna, y los antagonistas de endotelina y el riociguat son teratogénicos. Y en esclerosis sistémica, tamizaje anual con eco, difusión de monóxido de carbono y péptido natriurético.' },
          { v: { k: 'tip', kind: 'pearl', t: 'El eco sugiere, el cateterismo confirma (PAPm >20 mmHg). Clasifica en uno de los 5 grupos antes de tratar.' },
            say: 'La perla final: el eco sugiere, pero el cateterismo derecho confirma, con presión media mayor de veinte. Y antes de tratar, clasifica en uno de los cinco grupos, porque el tratamiento depende del grupo. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Definición (ESC/ERS 2022)', html: `
<ul>
<li><b>Presión arterial pulmonar media &gt;20 mmHg</b> en reposo, medida por <b>cateterismo cardiaco derecho</b>.</li>
<li><b>Precapilar</b>: presión de enclavamiento (PAWP) ≤15 mmHg y resistencia vascular pulmonar &gt;2 unidades Wood.</li>
<li><b>Poscapilar</b> (cardiopatía izquierda): PAWP &gt;15 mmHg; aislada si RVP ≤2, combinada si &gt;2.</li>
</ul>` },
        { h: 'Los 5 grupos', html: `
<ul>
<li><b>Grupo 1 – Hipertensión arterial pulmonar (HAP)</b>: idiopática, hereditaria (BMPR2), fármacos y tóxicos (anorexígenos, metanfetaminas, dasatinib), enfermedades del tejido conectivo (<b>esclerosis sistémica</b>), VIH, hipertensión portal (portopulmonar), cardiopatías congénitas, esquistosomiasis.</li>
<li><b>Grupo 2 – Cardiopatía izquierda</b>: IC con FE reducida o preservada, valvulopatías. <b>La causa más común.</b></li>
<li><b>Grupo 3 – Enfermedad pulmonar o hipoxia</b>: EPOC, enfermedad pulmonar intersticial, apnea del sueño, altitud.</li>
<li><b>Grupo 4 – Obstrucción de arterias pulmonares</b>: hipertensión pulmonar tromboembólica crónica (HPTEC).</li>
<li><b>Grupo 5 – Mecanismos multifactoriales</b>: sarcoidosis, anemias hemolíticas crónicas, ERC en diálisis, neoplasias mieloproliferativas.</li>
</ul>` },
        { h: 'Clínica y abordaje', html: `
<ul>
<li>Disnea de esfuerzo progresiva, fatiga, síncope de esfuerzo, angina; luego datos de falla derecha (ingurgitación yugular, edema, hepatomegalia, ascitis).</li>
<li>Exploración: <b>R2 pulmonar intenso</b>, soplo de insuficiencia tricuspídea, levantamiento paraesternal.</li>
<li>ECG: hipertrofia del VD, eje a la derecha. Rx: arterias pulmonares prominentes.</li>
<li><b>Ecocardiograma</b>: primer estudio; estima la probabilidad (velocidad de regurgitación tricuspídea &gt;2.8 m/s y signos del VD).</li>
<li>Busca primero los grupos 2 y 3 (eco, pruebas de función pulmonar, TC de tórax, oximetría nocturna).</li>
<li><b>Gammagrama V/Q</b> para descartar HPTEC: es más sensible que la angio-TC para tamizaje.</li>
<li><b>Cateterismo derecho</b> para confirmar y clasificar. En HAP idiopática, hereditaria o por fármacos: <b>prueba de vasorreactividad</b> (óxido nítrico inhalado).</li>
</ul>` },
        { h: 'Tratamiento por grupo', html: `
<ul>
<li><b>Grupo 1</b>: según riesgo. Bajo-intermedio: <b>terapia combinada inicial</b> con antagonista de receptores de endotelina (ambrisentán, macitentán, bosentán) + inhibidor de PDE5 (sildenafil, tadalafil). Alto riesgo: agregar prostaciclina IV o SC (epoprostenol, treprostinil). En el seguimiento, si no llega a riesgo bajo con los dos fármacos: riesgo intermedio-bajo → agregar selexipag; intermedio-alto o alto → prostaciclina IV o SC y referir a trasplante. Otras: riociguat (no combinar con PDE5i), sotatercept.</li>
<li>Respondedores a vasorreactividad (~10% de HAP idiopática): <b>calcioantagonistas en dosis altas</b>. Si no responden, los calcioantagonistas están contraindicados.</li>
<li><b>Grupo 2</b>: tratar la cardiopatía izquierda. No usar vasodilatadores de HAP.</li>
<li><b>Grupo 3</b>: tratar la enfermedad pulmonar + <b>oxígeno</b> si hay hipoxemia. Treprostinil inhalado en enfermedad intersticial seleccionada.</li>
<li><b>Grupo 4</b>: <b>anticoagulación de por vida</b> + <b>endarterectomía pulmonar</b> (potencialmente curativa); si no es operable: angioplastia con balón o riociguat.</li>
<li>General: diuréticos, oxígeno si PaO2 &lt;60, ejercicio supervisado, vacunas, evitar el embarazo (mortalidad materna alta). Trasplante pulmonar en casos refractarios.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Grupo 1</b>: disfunción endotelial con <b>↑ endotelina-1</b> (vasoconstricción y proliferación), <b>↓ óxido nítrico</b> y <b>↓ prostaciclina</b>. Resultado: hipertrofia de la media, proliferación de la íntima, trombosis in situ y lesiones plexiformes → ↑ resistencia vascular pulmonar.</li>
<li><b>Grupo 2</b>: la presión de la aurícula izquierda se transmite hacia atrás (poscapilar); con el tiempo puede agregarse un componente precapilar (combinada).</li>
<li><b>Grupo 3</b>: <b>vasoconstricción pulmonar hipóxica</b> + destrucción del lecho vascular.</li>
<li><b>Grupo 4</b>: trombos que no se resolvieron y se organizaron, más vasculopatía de vasos pequeños.</li>
<li><b>El VD</b>: primero hipertrofia, luego dilatación, insuficiencia tricuspídea y desplazamiento del tabique (VI en “D”); la falla del VD define el pronóstico.</li>
</ul>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Contraindicación · cuidado</th></tr>
<tr><td><b>Bosentán, ambrisentán, macitentán</b> (ARE)</td><td>Bloquean receptores de endotelina</td><td>Hepatotoxicidad (bosentán: PFH mensuales), edema, anemia</td><td>Embarazo (teratógenos); el bosentán reduce el efecto de los anticonceptivos hormonales</td></tr>
<tr><td><b>Sildenafil, tadalafil</b> (iPDE5)</td><td>Evitan la degradación del GMPc (vía del NO)</td><td>Cefalea, rubor, hipotensión, alteraciones visuales</td><td>Nitratos y riociguat</td></tr>
<tr><td><b>Riociguat</b></td><td>Estimula la guanilato ciclasa soluble</td><td>Hipotensión, cefalea, dispepsia</td><td>iPDE5, nitratos, embarazo; HP por neumonía intersticial idiopática</td></tr>
<tr><td><b>Epoprostenol, treprostinil, iloprost</b>; <b>selexipag</b> (agonista IP)</td><td>Reponen la vía de la prostaciclina (↑ AMPc)</td><td>Cefalea, dolor mandibular, diarrea, rubor; infección del catéter</td><td>Epoprostenol IV: no suspender de golpe (rebote grave)</td></tr>
<tr><td><b>Nifedipino, diltiazem, amlodipino</b> (dosis altas)</td><td>Bloqueo de canales de calcio</td><td>Hipotensión, edema</td><td>Solo con vasorreactividad positiva; evitar verapamilo</td></tr>
<tr><td><b>Sotatercept</b></td><td>Atrapa ligandos de activina (reequilibra la vía BMPR2)</td><td>↑ Hemoglobina, trombocitopenia, telangiectasias, sangrado</td><td>Se agrega a la terapia de base</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Mujer joven con disnea progresiva, síncope de esfuerzo, R2 intenso y VD dilatado, sin cardiopatía izquierda ni neumopatía → <b>HAP: cateterismo derecho con vasorreactividad</b>.</li>
<li>Esclerosis sistémica limitada con disnea y DLCO baja desproporcionada a la espirometría → <b>HAP (grupo 1)</b>.</li>
<li>Disnea persistente meses después de un TEP → <b>gammagrama V/Q</b> (HPTEC) → endarterectomía.</li>
<li>Cateterismo con PAWP &gt;15 mmHg → <b>grupo 2</b>: tratar el corazón izquierdo, no sildenafil.</li>
<li>EPOC o apnea del sueño con HP → <b>oxígeno o CPAP</b> y tratar el pulmón.</li>
<li>Paciente con iPDE5 al que quieren agregar riociguat o nitratos → <b>contraindicado</b>.</li>
</ul>` }
      ],
      mnemo: { t: '“Arteria, Corazón, Pulmón, Coágulo, Otros”', d: 'Grupo 1 arterial (HAP), 2 corazón izquierdo, 3 pulmón e hipoxia, 4 coágulos crónicos (HPTEC), 5 multifactorial.' },
      pearl: 'Paciente con esclerosis sistémica: tamizaje anual de HAP con eco, pruebas de función pulmonar (DLCO) y NT-proBNP. Es una de las principales causas de muerte, sobre todo en la forma limitada.',
      trap: 'Sildenafil en hipertensión pulmonar por IC izquierda (grupo 2): no está indicado y puede causar edema pulmonar.',
      guide: [
        'Umbral diagnóstico: la ESC/ERS 2022 bajó la PAPm de ≥25 a >20 mmHg y la RVP de >3 a >2 UW. Muchos libros todavía dicen ≥25 mmHg.',
        'Sotatercept (inhibidor de la señalización de activina) fue aprobado en 2024 para HAP; puede no estar en tu bibliografía.'
      ],
      refs: [
        'Humbert M, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Heart J 2022.',
        'Hoeper MM, et al. Sotatercept for PAH (STELLAR). N Engl J Med 2023.'
      ]
    }
  },

  cards: [
    ['Definición hemodinámica de HP (ESC/ERS 2022)', 'PAPm >20 mmHg en reposo por cateterismo derecho'],
    ['HP precapilar', 'PAWP ≤15 mmHg y RVP >2 UW'],
    ['Grupo más común de HP', 'Grupo 2: cardiopatía izquierda'],
    ['Grupo 1', 'Hipertensión arterial pulmonar (idiopática, hereditaria, fármacos, conectivopatías, VIH, portal, congénitas)'],
    ['Grupo 4', 'Hipertensión pulmonar tromboembólica crónica'],
    ['Primer estudio ante sospecha de HP', 'Ecocardiograma'],
    ['Tamizaje de HPTEC', 'Gammagrama V/Q'],
    ['Confirmación de HP', 'Cateterismo cardiaco derecho'],
    ['HAP con vasorreactividad positiva', 'Calcioantagonistas en dosis altas'],
    ['HAP de bajo-intermedio riesgo', 'Combinación inicial: antagonista de endotelina + inhibidor de PDE5'],
    ['HPTEC: tratamiento curativo', 'Endarterectomía pulmonar + anticoagulación de por vida'],
    ['Riociguat', 'Estimulador de guanilato ciclasa soluble; no combinar con PDE5i'],
    ['Mediadores alterados en HAP', '↑ Endotelina-1, ↓ óxido nítrico, ↓ prostaciclina'],
    ['Gen de la HAP hereditaria', 'BMPR2'],
    ['Bosentán: vigilancia', 'PFH mensuales (hepatotóxico); teratógeno y reduce el efecto de los anticonceptivos hormonales'],
    ['Mecanismo de la HP del grupo 3', 'Vasoconstricción pulmonar hipóxica: oxígeno y tratar la enfermedad pulmonar'],
    ['Hipertensión portopulmonar vs síndrome hepatopulmonar', 'Portopulmonar: vasoconstricción (HAP, grupo 1). Hepatopulmonar: vasodilatación intrapulmonar con hipoxemia']
  ],

  anims: {
    hp: {
      title: 'Las arteriolas pulmonares bajo presión',
      steps: [
        { cap: '<b>Sana vs remodelada.</b> Arriba, una arteriola pulmonar normal: pared delgada, luz amplia y PAPm ≈14 mmHg. Abajo, en la HAP: media hipertrofiada e íntima proliferada, luz estrecha, flujo lento y PAPm >20 mmHg.',
          labels: [[52, 8, 'Sana'], [52, 64, 'Remodelada'], [141, 52, 'PAPm ≈14'], [141, 107, 'PAPm >20']] },
        { cap: '<b>Los 5 grupos.</b> 1 arterial (HAP), 2 cardiopatía izquierda (la causa más común), 3 enfermedad pulmonar o hipoxia, 4 obstrucción tromboembólica crónica y 5 multifactorial (ERC, hemólisis, sarcoidosis…).',
          labels: [[28, 50, 'Arteria'], [80, 50, 'Corazón'], [132, 50, 'Pulmón'], [54, 109, 'Coágulo'], [106, 109, 'Otros']] },
        { cap: '<b>El VD bajo presión.</b> El VD se hipertrofia y luego se dilata; empuja el tabique hacia el VI (forma de “D”) y aparece insuficiencia tricuspídea. La falla del VD define el pronóstico.',
          labels: [[80, 64, 'VD grande'], [127, 62, 'VI en D'], [24, 40, 'AD'], [112, 90, 'Tabique']] },
        { cap: '<b>Cateterismo derecho.</b> El catéter cruza AD y VD hasta la arteria pulmonar y mide la PAPm. Al inflar el balón en una rama mide la presión de enclavamiento (PAWP), reflejo de la aurícula izquierda.',
          labels: [[26, 62, 'AD'], [50, 80, 'VD'], [80, 12, 'Arteria pulmonar'], [24, 100, 'Catéter'], [125, 71, 'PAPm >20'], [125, 97, 'PAWP ≤15']] },
        { cap: '<b>Dianas de los fármacos.</b> Los ARE bloquean el receptor de endotelina; los iPDE5 evitan que se degrade el GMPc de la vía del óxido nítrico. Los prostanoides reponen la prostaciclina, que actúa en su receptor IP.',
          labels: [[28, 22, 'Endotelina'], [80, 22, 'Óxido nítrico'], [132, 22, 'Prostaciclina'], [28, 112, 'Bosentán'], [80, 112, 'Sildenafil'], [132, 112, 'Epoprostenol']] }
      ]
    }
  },

  questions: [
    q({ id: 'hp-01', dif: 1,
      stem: 'Según la ESC/ERS 2022, ¿cuál es la definición hemodinámica de hipertensión pulmonar?',
      opts: ['PSAP >35 mmHg estimada por ecocardiograma', 'PAPm >20 mmHg en reposo por cateterismo', 'PAPm ≥25 mmHg en reposo por cateterismo', 'Velocidad tricuspídea >2.8 m/s por eco', 'PAWP >15 mmHg por cateterismo'],
      ans: 1,
      exp: 'La guía ESC/ERS 2022 bajó el umbral a PAPm >20 mmHg en reposo, medida por cateterismo cardiaco derecho (antes era ≥25). El eco solo estima la probabilidad.',
      why: ['El eco solo estima la probabilidad de HP; el diagnóstico requiere medir la presión por cateterismo derecho.', '', 'El umbral de 25 mmHg es la definición anterior; la guía ESC/ERS 2022 lo bajó a más de 20 mmHg.', 'Una velocidad tricuspídea mayor de 2.8 m/s indica probabilidad ecocardiográfica de HP, pero no la define.', 'La PAWP mayor de 15 mmHg distingue el componente poscapilar, pero por sí sola no define HP.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-02', dif: 2,
      stem: 'Mujer de 32 años con disnea progresiva y síncope de esfuerzo. Eco: VD dilatado, velocidad tricuspídea 3.8 m/s, VI normal. PFP y TC de tórax normales. Gammagrama V/Q normal. ¿Siguiente paso?',
      opts: ['Iniciar sildenafil empírico y repetir el eco en 3 meses', 'Cateterismo derecho con prueba de vasorreactividad', 'Anticoagulación indefinida por posible HPTEC', 'Biopsia pulmonar por toracoscopia', 'Repetir el eco en 1 año y vigilar síntomas'],
      ans: 1,
      exp: 'Alta probabilidad de HAP (grupo 1) tras descartar grupos 2, 3 y 4: el cateterismo confirma y la prueba de vasorreactividad identifica a quienes responderán a calcioantagonistas.',
      why: ['No se inician fármacos de HAP sin confirmar el diagnóstico y el perfil hemodinámico por cateterismo.', '', 'Con gammagrama V/Q normal se descarta HPTEC; la anticoagulación no está indicada por ese motivo.', 'La biopsia pulmonar es riesgosa en HP y no forma parte del diagnóstico de HAP.', 'Con síncope de esfuerzo y alta probabilidad, esperar un año retrasa un tratamiento que cambia el pronóstico.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-03', dif: 2,
      stem: 'Paciente con disnea persistente 6 meses después de un TEP, pese a anticoagulación. Eco con datos de hipertensión pulmonar. ¿Estudio para buscar HPTEC?',
      opts: ['Dímero D cuantitativo', 'Gammagrama de ventilación/perfusión', 'Ultrasonido Doppler de miembros inferiores', 'Prueba de caminata de 6 minutos', 'Ecocardiograma transesofágico'],
      ans: 1,
      exp: 'El gammagrama V/Q es el estudio de tamizaje de HPTEC: un V/Q normal la descarta. Si hay defectos, se confirma con cateterismo y angiografía pulmonar.',
      why: ['El dímero D no sirve para buscar HPTEC: los trombos organizados no lo elevan de forma confiable.', '', 'El Doppler de piernas busca TVP, pero no evalúa la obstrucción crónica de las arterias pulmonares.', 'La caminata de 6 minutos mide capacidad funcional y riesgo, pero no diagnostica HPTEC.', 'El ETE no evalúa las arterias pulmonares segmentarias ni distales, donde suele estar la HPTEC.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-04', dif: 2,
      stem: 'Hombre con HPTEC confirmada, con trombos organizados en arterias lobares accesibles. ¿Tratamiento?',
      opts: ['Riociguat y oxígeno domiciliario', 'Endarterectomía pulmonar y anticoagulación', 'Trombólisis sistémica y luego HBPM', 'Angioplastia con balón y anticoagulación por 6 meses', 'Filtro de vena cava y anticoagulación'],
      ans: 1,
      exp: 'Con trombos organizados en arterias proximales accesibles, la HPTEC es operable: la endarterectomía pulmonar puede curarla. La anticoagulación se mantiene de por vida; el riociguat o la angioplastia con balón se reservan para la enfermedad inoperable o residual.',
      why: ['El riociguat se usa en HPTEC inoperable o persistente tras cirugía; aquí la enfermedad es operable.', '', 'Los trombos de la HPTEC están organizados y fibróticos; la trombólisis no los disuelve.', 'La angioplastia con balón es para lesiones distales inoperables, y en HPTEC la anticoagulación es de por vida.', 'El filtro no trata las obstrucciones organizadas; la HPTEC operable se trata con cirugía.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-05', dif: 1,
      stem: '¿Cuál es la causa más común de hipertensión pulmonar?',
      opts: ['HAP idiopática', 'Cardiopatía izquierda', 'Enfermedad pulmonar crónica', 'Tromboembolia crónica', 'Esquistosomiasis'],
      ans: 1,
      exp: 'El grupo 2 (IC con FE reducida o preservada, valvulopatías) es la causa más frecuente, seguido del grupo 3 (enfermedad pulmonar).',
      why: ['La HAP idiopática es rara, con pocos casos por millón de habitantes.', '', 'La enfermedad pulmonar crónica (grupo 3) es la segunda causa, después de la cardiopatía izquierda.', 'La HPTEC es una complicación poco común del TEP y explica una minoría de los casos.', 'La esquistosomiasis es causa importante de HAP en zonas endémicas, pero no en general.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-06', dif: 2,
      stem: 'Paciente con HAP idiopática y prueba de vasorreactividad positiva. ¿Tratamiento inicial?',
      opts: ['Bosentán y tadalafil en combinación', 'Calcioantagonista en dosis altas', 'Epoprostenol IV en infusión continua', 'Riociguat en monoterapia', 'Diurético de asa y oxígeno'],
      ans: 1,
      exp: 'Los respondedores a vasorreactividad (~10% de la HAP idiopática) mejoran con calcioantagonistas en dosis altas (nifedipino, diltiazem o amlodipino; no verapamilo). Se reevalúa a los 3–6 meses y, si no hay respuesta sostenida, se pasa a terapia específica de HAP.',
      why: ['La combinación de ARE con iPDE5 es el inicio para quienes no responden a la prueba de vasorreactividad.', '', 'El epoprostenol IV se reserva para HAP de alto riesgo, no para el respondedor a vasorreactividad.', 'El riociguat se usa en HPTEC inoperable y en HAP, pero no es el tratamiento inicial del respondedor.', 'Diuréticos y oxígeno son medidas de apoyo; no tratan la vasculopatía pulmonar del respondedor.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-07', dif: 2,
      stem: 'Mujer con HAP idiopática de riesgo intermedio-bajo, vasorreactividad negativa y sin comorbilidades cardiopulmonares. ¿Tratamiento inicial?',
      opts: ['Calcioantagonista en dosis altas', 'Antagonista de endotelina + iPDE5', 'Sildenafil en monoterapia inicial', 'Anticoagulación oral como única terapia', 'Epoprostenol IV y referir a trasplante'],
      ans: 1,
      exp: 'Riesgo bajo o intermedio sin vasorreactividad: terapia combinada inicial con antagonista de receptores de endotelina más inhibidor de PDE5 (por ejemplo, ambrisentán + tadalafil, estudio AMBITION), que mejora los desenlaces frente a monoterapia.',
      why: ['Con vasorreactividad negativa los calcioantagonistas no sirven y pueden causar hipotensión.', '', 'En HAP sin comorbilidades la combinación oral inicial supera a la monoterapia (AMBITION).', 'La anticoagulación ya no se recomienda de rutina en HAP idiopática y no trata la vasculopatía.', 'La prostaciclina IV y el trasplante se reservan para alto riesgo o falla al tratamiento oral.'],
      ref: 'ESC/ERS 2022 HP · AMBITION' }),

    q({ id: 'hp-08', dif: 2,
      stem: 'Hombre con EPOC grave, PaO2 52 mmHg y datos de hipertensión pulmonar leve. ¿Tratamiento principal de su hipertensión pulmonar?',
      opts: ['Sildenafil oral y rehabilitación pulmonar', 'Oxígeno suplementario y tratar la EPOC', 'Bosentán y broncodilatadores inhalados', 'Epoprostenol IV en infusión continua', 'Nifedipino de liberación prolongada'],
      ans: 1,
      exp: 'En el grupo 3, la hipoxia causa vasoconstricción pulmonar: el oxígeno (si PaO2 <55–60) y el tratamiento del pulmón son la base. Los vasodilatadores de HAP pueden empeorar la oxigenación.',
      why: ['El sildenafil puede empeorar la relación V/Q y la oxigenación en la HP del grupo 3.', '', 'Los antagonistas de endotelina no están indicados en HP por EPOC y pueden empeorar la hipoxemia.', 'La prostaciclina IV es para HAP de alto riesgo; en el grupo 3 empeora la oxigenación.', 'Los calcioantagonistas solo sirven en HAP con vasorreactividad positiva, no en HP por EPOC.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-09', dif: 1,
      stem: '¿Qué enfermedad reumatológica requiere tamizaje periódico de HAP?',
      opts: ['Artritis reumatoide', 'Esclerosis sistémica', 'Espondilitis anquilosante', 'Osteoartritis', 'Polimialgia reumática'],
      ans: 1,
      exp: 'La HAP afecta a ~10% de las personas con esclerosis sistémica (sobre todo la limitada) y es causa principal de muerte. Se tamiza cada año con eco, DLCO y NT-proBNP (algoritmo DETECT).',
      why: ['La artritis reumatoide afecta más el intersticio pulmonar; la HAP no es su asociación típica ni se tamiza.', '', 'La espondilitis anquilosante se asocia a insuficiencia aórtica y fibrosis apical, no a HAP.', 'La osteoartritis es una enfermedad articular degenerativa y no tiene asociación con HAP.', 'La polimialgia reumática se asocia a arteritis de células gigantes, no a HAP.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-10', dif: 3,
      stem: 'Paciente con HAP en tratamiento con sildenafil. Otro médico quiere agregar riociguat. ¿Qué le dices?',
      opts: ['Es adecuado: la combinación potencia la vía del GMPc', 'Está contraindicado: riesgo de hipotensión grave', 'Es posible si se reduce el sildenafil a la mitad', 'Es aceptable si la causa es HPTEC inoperable', 'Es seguro si se separan las tomas 12 horas'],
      ans: 1,
      exp: 'Ambos aumentan la vía del GMPc (uno inhibe su degradación, el otro estimula su síntesis): la combinación causa hipotensión y está contraindicada.',
      why: ['Sí potencian la vía del GMPc, y justo por eso la combinación causa hipotensión grave.', '', 'Reducir la dosis no elimina la interacción; la combinación de iPDE5 con riociguat está contraindicada a cualquier dosis.', 'La contraindicación aplica igual en HPTEC; el riociguat se da sin iPDE5.', 'Separar las tomas no evita la interacción, porque ambos fármacos actúan durante todo el día.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-11', dif: 3,
      stem: 'Mujer de 74 años con IC con FE preservada. Cateterismo derecho: PAPm 28 mmHg, PAWP 20 mmHg, gasto cardiaco 5 L/min, RVP 1.6 UW. ¿Cómo la clasificas y qué haces?',
      opts: ['Precapilar (grupo 1): ARE más iPDE5 en combinación', 'Poscapilar aislada: tratar la cardiopatía izquierda', 'Poscapilar combinada: agregar sildenafil a diuréticos', 'Precapilar (grupo 3): oxígeno domiciliario continuo', 'Sin HP significativa: vigilar con eco anual'],
      ans: 1,
      exp: 'PAPm >20 con PAWP >15 = poscapilar; con RVP ≤2 UW es aislada. Es el grupo 2: se tratan la IC, la congestión, la HTA y la FA. Los vasodilatadores de HAP no están indicados.',
      why: ['Con PAWP de 20 mmHg la HP es poscapilar; la HAP del grupo 1 exige una PAWP de 15 mmHg o menos.', '', 'Sería combinada solo con RVP mayor de 2 UW, y aun así los iPDE5 no están indicados en el grupo 2.', 'Con PAWP de 20 mmHg la HP es poscapilar por cardiopatía izquierda; no hay datos de enfermedad pulmonar ni hipoxemia.', 'Una PAPm de 28 mmHg cumple la definición de HP (más de 20 mmHg) y obliga a tratar su causa.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-12', dif: 2,
      stem: 'Mujer de 35 años con disnea de esfuerzo. Componente pulmonar del S2 intenso, levantamiento paraesternal izquierdo y soplo holosistólico en el borde esternal izquierdo bajo que aumenta con la inspiración. ¿Qué explica el soplo?',
      opts: ['Insuficiencia mitral por prolapso', 'Insuficiencia tricuspídea funcional', 'Comunicación interventricular restrictiva', 'Estenosis pulmonar valvular', 'Miocardiopatía hipertrófica obstructiva'],
      ans: 1,
      exp: 'Los soplos del corazón derecho aumentan con la inspiración (signo de Carvallo) porque aumenta el retorno venoso. P2 intenso y levantamiento del VD sugieren hipertensión pulmonar con dilatación del VD e insuficiencia tricuspídea funcional, secundaria a la HP.',
      why: ['El soplo de la insuficiencia mitral es apical, irradia a la axila y no aumenta con la inspiración.', '', 'La CIV da soplo holosistólico paraesternal con frémito, pero no aumenta con la inspiración.', 'La estenosis pulmonar aumenta con la inspiración, pero da un soplo eyectivo en el foco pulmonar, no holosistólico.', 'El soplo de la miocardiopatía hipertrófica aumenta con Valsalva y al ponerse de pie, no con la inspiración.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-13', dif: 3,
      stem: 'Hombre de 40 años con HAP idiopática, vasorreactividad negativa, clase funcional IV, síncopes, ascitis y NT-proBNP muy elevado. ¿Tratamiento inicial?',
      opts: ['Calcioantagonista en dosis altas y furosemida IV', 'Sildenafil en monoterapia y oxígeno domiciliario', 'Epoprostenol IV más ambrisentán y tadalafil', 'Diurético de asa, oxígeno y digoxina como única terapia', 'Ambrisentán más tadalafil y revalorar en 1 año'],
      ans: 2,
      exp: 'Es HAP de alto riesgo (clase IV, síncope, falla derecha, NT-proBNP alto). La ESC/ERS 2022 recomienda combinación inicial que incluya un prostanoide IV o SC (triple terapia: epoprostenol, ARE e iPDE5) y referir pronto a valoración de trasplante pulmonar.',
      why: ['Sin vasorreactividad los calcioantagonistas están contraindicados y pueden causar hipotensión y deterioro del VD.', 'En HAP de alto riesgo la monoterapia oral es insuficiente; se necesita una prostaciclina parenteral.', '', 'Diuréticos y oxígeno son apoyo para la falla derecha, pero no tratan la vasculopatía pulmonar.', 'La doble terapia oral es el inicio para riesgo bajo o intermedio; en alto riesgo se agrega prostanoide IV.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-14', dif: 2,
      stem: 'Mujer de 27 años con HAP en tratamiento con bosentán y tadalafil, que usa anticonceptivos orales combinados. ¿Indicación más importante?',
      opts: ['Planear embarazo si sigue estable un año', 'Cambiar a un método muy eficaz, como el DIU', 'Cambiar bosentán por calcioantagonista', 'Agregar riociguat para potenciar el tadalafil', 'Mantener los anticonceptivos combinados'],
      ans: 1,
      exp: 'El embarazo en HAP tiene alta mortalidad materna y la ESC/ERS 2022 recomienda evitarlo. Los antagonistas de endotelina son teratógenos y el bosentán, inductor enzimático, reduce la eficacia de los anticonceptivos hormonales: se necesita un método muy eficaz, como el DIU.',
      why: ['El embarazo en HAP tiene alta mortalidad materna aun con enfermedad estable; la guía recomienda evitarlo.', '', 'El calcioantagonista solo sirve con vasorreactividad positiva y no resuelve el riesgo de un embarazo.', 'El riociguat está contraindicado junto con tadalafil por riesgo de hipotensión grave.', 'El bosentán es inductor enzimático y reduce la eficacia de los anticonceptivos hormonales, además de ser teratógeno.'],
      ref: 'ESC/ERS 2022 HP' }),

    q({ id: 'hp-15', dif: 2,
      stem: 'Hombre de 52 años con obesidad y apnea obstructiva del sueño grave sin tratar. Eco: PSAP estimada 45 mmHg y VD levemente dilatado; VI normal. ¿Mecanismo y tratamiento principal?',
      opts: ['Vasoconstricción hipóxica: CPAP y bajar de peso', 'Vasculopatía arterial idiopática: ARE más iPDE5', 'Tromboembolia crónica: endarterectomía pulmonar', 'Presión de llenado izquierda alta: diurético de asa', 'Granulomas por sarcoidosis: prednisona'],
      ans: 0,
      exp: 'La hipoxia nocturna repetida causa vasoconstricción pulmonar hipóxica (grupo 3). Se trata la causa: CPAP, pérdida de peso y oxígeno si hay hipoxemia diurna. Los vasodilatadores de HAP no están indicados.',
      why: ['', 'Antes de pensar en HAP idiopática hay que tratar la causa del grupo 3, aquí la apnea del sueño.', 'No hay antecedente de TEP ni gammagrama que sugiera HPTEC; la endarterectomía no está indicada.', 'Con VI normal no hay datos de cardiopatía izquierda que expliquen la HP; el diurético no trata la causa.', 'No hay adenopatías, lesiones pulmonares ni otros datos de sarcoidosis que justifiquen esteroides.'],
      ref: 'ESC/ERS 2022 HP' }),
    { topic: 'hp', subj: 'cardio', id: 'hp-16', dif: 2, stem: 'Mujer de 54 años con esclerosis sistémica cutánea limitada desde hace 12 años (Raynaud, esclerodactilia y telangiectasias) y disnea de esfuerzo progresiva de 8 meses. SatO₂ 95 % en reposo, R2 pulmonar intenso, sin estertores. Espirometría: CVF 94 % del predicho; DLCO 38 % del predicho. TC de tórax de alta resolución sin fibrosis. Eco: velocidad tricuspídea 3.6 m/s, VD dilatado, VI y AI normales. ¿Cuál es el diagnóstico más probable?', opts: ['Enfermedad pulmonar intersticial asociada a esclerosis', 'HP por cardiopatía izquierda con FE preservada', 'Hipertensión pulmonar tromboembólica crónica', 'Hipertensión arterial pulmonar asociada a esclerosis', 'Miocardiopatía por esclerosis con falla del VI'], ans: 3,
      exp: 'En la esclerosis sistémica limitada, una DLCO muy baja con CVF normal (cociente CVF/DLCO >1.6) y sin fibrosis en la TC sugiere HAP, grupo 1. El eco da probabilidad alta (velocidad >3.4 m/s) y el cateterismo derecho la confirma. Por eso estas pacientes requieren tamizaje anual con eco, DLCO y NT-proBNP.', why: ['La CVF normal y la TC sin fibrosis descartan una enfermedad intersticial significativa como causa de la disnea.', 'El VI y la AI normales hacen improbable una hipertensión pulmonar del grupo 2.', 'Nada sugiere TEP previo, y una DLCO aislada muy baja en la esclerosis sistémica orienta al grupo 1.', '', 'Una miocardiopatía izquierda dilataría la AI y bajaría la FEVI; aquí el VI y la AI son normales y domina el VD.'], ref: 'ESC/ERS 2022 HP' },
    { topic: 'hp', subj: 'cardio', id: 'hp-17', dif: 3, stem: 'Hombre de 45 años con disnea de esfuerzo leve de 1 año. Sin cardiopatía izquierda; pruebas de función pulmonar, TC de tórax y gammagrama V/Q normales. Cateterismo derecho en reposo: presión arterial pulmonar media 24 mmHg, presión de enclavamiento 9 mmHg, gasto cardiaco 5.0 L/min y resistencia vascular pulmonar 3.0 UW. ¿Cómo interpretas el cateterismo según la guía ESC/ERS 2022?', opts: ['Normal, porque la PAPm es menor de 25 mmHg', 'HP poscapilar aislada por enclavamiento alto', 'HP precapilar por PAPm, enclavamiento y RVP', 'HP poscapilar combinada con RVP elevada', 'No concluyente hasta una prueba de vasorreactividad'], ans: 2,
      exp: 'Según la ESC/ERS 2022, hay HP con PAPm >20 mmHg en reposo; es precapilar si el enclavamiento es ≤15 mmHg y la RVP >2 UW (aquí (24 − 9)/5 = 3 UW). Con la definición antigua (≥25 mmHg) este paciente se habría considerado normal. Con los grupos 2, 3 y 4 descartados, el perfil orienta a HAP (grupo 1).', why: ['El umbral de 25 mmHg es el de la definición previa; la ESC/ERS 2022 lo bajó a más de 20 mmHg.', 'Un enclavamiento de 9 mmHg es normal (≤15 mmHg), así que la hipertensión pulmonar no es poscapilar.', '', 'La forma poscapilar combinada exige enclavamiento mayor de 15 mmHg además de RVP mayor de 2 UW.', 'La vasorreactividad no diagnostica la HP; se hace en la HAP idiopática, hereditaria o por fármacos para elegir calcioantagonistas.'], ref: 'ESC/ERS 2022 HP' },
    { topic: 'hp', subj: 'cardio', id: 'hp-18', dif: 3, stem: 'Mujer de 76 años con IC con FE preservada (FEVI 60 %), hipertensa y con FA; no toma nitratos. Por disnea persistente, un médico le inició sildenafil 20 mg cada 8 h. Una semana después llega con ortopnea, estertores bilaterales hasta los vértices y SatO₂ 86 %. PA 132/74 mmHg. Cateterismo derecho previo: PAPm 34 mmHg, enclavamiento 24 mmHg y RVP 2.4 UW. ¿Qué mecanismo explica su descompensación?', opts: ['Hipotensión sistémica que reduce la perfusión renal y retiene sodio', 'Más flujo a capilares pulmonares ya congestionados por la AI alta', 'Vasoconstricción pulmonar hipóxica inducida por el sildenafil', 'Depresión directa de la contractilidad del VI por el fármaco', 'Interacción con nitratos que precipita isquemia miocárdica'], ans: 1,
      exp: 'En el grupo 2 el problema es la presión de la AI (enclavamiento >15 mmHg). El sildenafil dilata las arteriolas pulmonares y manda más sangre a capilares que no drenan hacia una AI con presión alta: el líquido pasa al alvéolo. Por eso los vasodilatadores de HAP no se usan en la HP por cardiopatía izquierda; se trata el corazón izquierdo.', why: ['Su PA es de 132/74 mmHg; no hay hipotensión que explique un edema pulmonar en una semana.', '', 'El sildenafil dilata la circulación pulmonar; no produce vasoconstricción hipóxica.', 'Los inhibidores de PDE5 no deprimen la contractilidad del VI; el problema es hemodinámico, en el capilar pulmonar.', 'No toma nitratos; esa combinación causaría hipotensión grave, no edema pulmonar con presión normal.'], ref: 'ESC/ERS 2022 HP' },
    { topic: 'hp', subj: 'cardio', id: 'hp-19', dif: 2, stem: 'Mujer de 36 años con HAP idiopática, prueba de vasorreactividad negativa y riesgo intermedio-bajo. Inicia bosentán más tadalafil; usa un DIU de cobre y sus estudios basales son normales. Pregunta por qué tendrá que hacerse análisis de sangre cada mes mientras tome el bosentán. ¿Qué complicación buscas con esos análisis?', opts: ['Agranulocitosis por toxicidad medular', 'Hiperpotasemia por bloqueo de aldosterona', 'Hipotiroidismo por inhibición de la peroxidasa', 'Lesión renal aguda por nefritis intersticial', 'Hepatotoxicidad con elevación de transaminasas'], ans: 4,
      exp: 'El bosentán, antagonista de receptores de endotelina, puede elevar las transaminasas y causar hepatitis; por eso se piden pruebas de función hepática cada mes, y Hb periódica porque también da anemia. Además es teratogénico y reduce el efecto de los anticonceptivos hormonales, así que se requiere un método muy eficaz, como el DIU.', why: ['La agranulocitosis se vigila con fármacos como metimazol o clozapina, no con los antagonistas de endotelina.', 'La hiperpotasemia se vigila con espironolactona, IECA o ARA II; el bosentán no bloquea la aldosterona.', 'El hipotiroidismo se vigila con amiodarona o litio; el bosentán no altera la función tiroidea.', 'El bosentán no es nefrotóxico; la nefritis intersticial se asocia a AINE, betalactámicos o inhibidores de bomba de protones.', ''], ref: 'ESC/ERS 2022 HP' },
    { topic: 'hp', subj: 'cardio', id: 'hp-20', dif: 3, stem: 'Hombre de 38 años con HAP idiopática de alto riesgo, en tratamiento con epoprostenol IV continuo por catéter central, ambrisentán y tadalafil. Llega a urgencias 40 minutos después de que se le desconectó el catéter y se detuvo la infusión. Tiene disnea intensa y mareo; PA 84/56 mmHg, FC 124 lpm, SatO₂ 85 %, afebril. ¿Cuál es el siguiente paso?', opts: ['Reiniciar ya el epoprostenol por una vena periférica', 'Angio-TC pulmonar para descartar tromboembolia aguda', 'Iniciar sildenafil IV y suspender el tadalafil oral', 'Retirar el catéter y tomar hemocultivos antes de reiniciar', 'Norepinefrina y esperar a recolocar el catéter central'], ans: 0,
      exp: 'El epoprostenol tiene una vida media de minutos: si la infusión se interrumpe, hay un rebote de hipertensión pulmonar con falla del VD que puede ser mortal. Lo prioritario es reanudarlo de inmediato, aunque sea por una vena periférica, y después reparar o recolocar el catéter central.', why: ['', 'La causa evidente del deterioro es la suspensión súbita del epoprostenol; buscar un TEP retrasa lo que salva la vida.', 'Cambiar de inhibidor de PDE5 no sustituye a la prostaciclina, porque actúa por otra vía y no corrige el rebote.', 'No tiene fiebre y el problema es el rebote; los cultivos no deben retrasar la reanudación de la infusión.', 'El vasopresor puede apoyar la presión, pero esperar a un catéter central nuevo prolonga un rebote que puede ser mortal.'], ref: 'ESC/ERS 2022 HP' },
    { topic: 'hp', subj: 'cardio', id: 'hp-21', dif: 3, stem: 'Hombre de 59 años con disnea de clase funcional III, 1 año después de un TEP tratado 6 meses con rivaroxabán. Gammagrama V/Q con múltiples defectos de perfusión segmentarios. Cateterismo derecho: PAPm 42 mmHg, enclavamiento 10 mmHg, RVP 7 UW. La angiografía muestra obstrucciones distales y subsegmentarias, y el equipo de endarterectomía lo considera no operable. ¿Cuál es el tratamiento más adecuado?', opts: ['Endarterectomía pulmonar y anticoagulación de por vida', 'Suspender el anticoagulante e iniciar ambrisentán con tadalafil', 'Calcioantagonista en dosis altas y anticoagular solo 3 meses más', 'Alteplasa sistémica y después anticoagulación por 6 meses más', 'Riociguat oral y anticoagulación de por vida'], ans: 4,
      exp: 'La HPTEC (grupo 4) se sospecha por disnea persistente tras un TEP y se tamiza con gammagrama V/Q; siempre requiere anticoagulación de por vida. Si es operable, endarterectomía pulmonar, potencialmente curativa. Si no lo es, como aquí por lesiones distales, riociguat, el estimulador de la guanilato ciclasa aprobado para la HPTEC inoperable; en centros con experiencia se suma la angioplastia pulmonar con balón.', why: ['La endarterectomía es de elección cuando las lesiones son accesibles; aquí son distales y el equipo lo descartó.', 'En la HPTEC la anticoagulación es de por vida; suspenderla favorece nuevos trombos, y el fármaco aprobado es el riociguat.', 'Los calcioantagonistas solo sirven en la HAP con vasorreactividad positiva, y la HPTEC exige anticoagulación de por vida.', 'Los trombos de la HPTEC están organizados y fibrosos: la alteplasa no los disuelve y solo añade riesgo de sangrado.', ''], ref: 'ESC/ERS 2022 HP' },
    { topic: 'hp', subj: 'cardio', id: 'hp-22', dif: 2, stem: 'Mujer de 47 años con leucemia mieloide crónica en tratamiento con dasatinib desde hace 3 años. Tiene disnea de esfuerzo progresiva y edema de tobillos. Eco: velocidad tricuspídea 3.9 m/s, VD dilatado, VI y AI normales, sin derrame pleural. Pruebas de función pulmonar, TC de tórax y gammagrama V/Q normales. Cateterismo derecho: PAPm 40 mmHg, enclavamiento 8 mmHg, RVP 7 UW. ¿Cuál es el diagnóstico más probable?', opts: ['HAP hereditaria por mutación de BMPR2', 'HP por enfermedad pulmonar inducida por fármacos', 'HAP inducida por dasatinib', 'HPTEC por estado protrombótico de la leucemia', 'HP poscapilar por cardiotoxicidad del dasatinib'], ans: 2,
      exp: 'El perfil es precapilar (enclavamiento ≤15 mmHg y RVP >2 UW) con los grupos 2, 3 y 4 descartados: es HAP, grupo 1. El dasatinib, como los anorexígenos y las metanfetaminas, tiene asociación definida con HAP. Se suspende y se cambia a otro inhibidor de tirosina cinasa; la HP suele mejorar, aunque a veces requiere tratamiento específico.', why: ['No hay antecedente familiar ni mutación documentada, y la exposición al dasatinib basta para explicar la HAP de esta paciente.', 'Las pruebas de función pulmonar y la TC son normales, así que no hay neumopatía que explique la HP del grupo 3.', '', 'Un gammagrama V/Q normal descarta la hipertensión pulmonar tromboembólica crónica.', 'El enclavamiento de 8 mmHg y la AI normal descartan un origen poscapilar por cardiopatía izquierda.'], ref: 'ESC/ERS 2022 HP' }
  ]
};
