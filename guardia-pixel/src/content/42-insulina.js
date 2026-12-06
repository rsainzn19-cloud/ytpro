// Tema 33 · Insulinoterapia (Endocrinología, semana 6)
const T = { topic: 'insulina', subj: 'endo' };
const q = (o) => ({ ...T, ...o });
const ENDO = { short: 'De tu Guía Endocrino', vs: 'tu guía', name: 'Guía Endocrino · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1ng1BpGOd1JywQaChMt0YWLQIRemXzi5hyUV_XVmYpsM/edit' };

export default {
  lessons: {
    insulina: {
      hook: 'La insulina se entiende en dos piezas: la basal (la que frena al hígado en ayuno y de noche) y la prandial (la que cubre cada comida). Sabe cuándo iniciarla, con cuánto, cómo titularla y qué hacer con una hipoglucemia.',
      yt: 'insulin therapy basal bolus types',
      nn: [],
      video: [
        { ch: 'Qué hace la insulina', sc: [
          { v: { k: 'title', t: 'Insulinoterapia', s: 'Semana 6 · Endocrinología' },
            say: 'Semana seis: la insulina. Da miedo recetarla, pero si entiendes qué hace, las reglas salen solas: cuándo iniciarla, con cuánto, cómo titularla y cuándo dejar de subir la basal. Al final, la hipoglucemia y los fenómenos de la madrugada.' },
          { v: { k: 'case', t: 'Azúcar de 300', p: { name: 'Don Ignacio', age: 58, sex: 'H', skin: '#C98B62', hair: '#7A6A5A', gown: '#B48CFF' }, text: 'DM2 de 9 años con metformina 1 g c/12 h y glibenclamida. Bajó 6 kg en 2 meses, orina mucho y tiene sed.', vit: { A1c: '11.8%', Glu: '312', Peso: '74 kg' } },
            say: 'Don Ignacio tiene cincuenta y ocho años y nueve con diabetes tipo dos. Toma metformina y glibenclamida. En dos meses bajó seis kilos, orina mucho y tiene sed. Su hemoglobina glucosilada es de once punto ocho y la glucosa de trescientos doce.' },
          { v: { k: 'mech', t: 'Qué hace la insulina',
              nodes: [{ id: 'k', l: 'Potasio entra', ic: 'k', at: [0, 0] }, { id: 'mus', l: 'Glucosa entra', ic: 'muscle', at: [1, 0] },
                { id: 'ins', l: 'Insulina', ic: 'insulin', at: [0, 1] }, { id: 'hig', l: 'Hígado', ic: 'liver', at: [1, 1] },
                { id: 'gay', l: 'Glucosa ayuno', ic: 'glucose', st: 'down', at: [2, 1] }, { id: 'lip', l: 'Lipólisis', ic: 'fat', at: [0, 2] },
                { id: 'cet', l: 'Cetonas', ic: 'acid', st: 'down', at: [1, 2] }],
              links: [['ins', 'mus'], ['ins', 'hig', 'brake'], ['hig', 'gay'], ['ins', 'lip', 'brake'], ['lip', 'cet'], ['ins', 'k']],
              beats: ['ins', 'mus', ['hig', 'gay'], ['lip', 'cet'], 'k'] },
            say: 'La insulina es la hormona que guarda: el páncreas la suelta en goteo todo el día y en picos cada vez que comes. Mete la glucosa al músculo y a la grasa, donde se guarda como glucógeno y triglicéridos. Frena al hígado para que no fabrique glucosa: así controla la glucosa en ayuno. Frena la lipólisis, y sin ácidos grasos el hígado no fabrica cetonas. Y mete el potasio a la célula: por eso trata la hiperkalemia y puede causar hipokalemia. A don Ignacio se le soltaron esos frenos: glucosa alta, grasa que se quema y seis kilos menos.' },
          { v: { k: 'organ', t: 'El páncreas de don Ignacio', ids: ['pancreatic-body-and-tail', 'portal-vein', 'duodenum'],
              ls: ['Células β agotadas', 'Porta: frena al hígado', 'Duodeno: incretinas'] },
            say: 'Mira el páncreas de don Ignacio. Sus islotes abundan en el cuerpo y la cola, y tras nueve años de diabetes tipo dos sus células beta se fueron agotando. La insulina normal viaja primero al hígado por la vena porta y ahí frena la glucosa de ayuno: eso es lo que imita la insulina basal. Con la comida, el intestino suelta incretinas que suben la insulina: los agonistas de GLP uno las imitan.' }
        ] },
        { ch: 'Los tipos de insulina', sc: [
          { v: { k: 'mech', t: 'Dos piezas: basal y prandial',
              nodes: [{ id: 'hig', l: 'Hígado', ic: 'liver', at: [0, 0] }, { id: 'gay', l: 'Glucosa ayuno', ic: 'glucose', st: 'up', at: [1, 0] },
                { id: 'com', l: 'Comida', ic: 'gut', at: [0, 1] }, { id: 'gpp', l: 'Glucosa comida', ic: 'glucose', st: 'up', at: [1, 1] }],
              links: [['hig', 'gay'], ['com', 'gpp']],
              beats: ['hig', 'gay', 'com', 'gpp'],
              block: [{ at: 'hig>gay', by: 'Basal: glargina', ic: 'syringe' }, { at: 'com>gpp', by: 'Prandial: lispro', ic: 'syringe' }] },
            say: 'En ayuno y de noche, la glucosa sale del hígado. Eso marca la glucosa en ayuno, la que mides al despertar. Con cada comida, entra glucosa desde el intestino. Eso marca la glucosa después de comer, la posprandial. La insulina basal imita el goteo que frena al hígado: se ajusta con la glucosa en ayuno. La prandial imita el pico de cada comida: se ajusta con la glucosa después de comer.' },
          { v: { k: 'vs', tab: 1, t: 'Las insulinas por duración', rows: [['Ultrarrápida: lispro, aspart', 'Inicio 5 a 15 min, dura 3 a 5 h', 'Justo antes de comer'], ['Rápida: regular', 'Inicio 30 min, dura 6 a 8 h', 'La única IV'], ['Intermedia: NPH', 'Pico a las 4 a 10 h', 'Dos veces al día; esteroides'], ['Larga: glargina, detemir', 'Sin pico, 24 h', 'Basal una vez al día'], ['Ultralarga: degludec', 'Más de 36 h', 'Menos hipoglucemia nocturna']] },
            say: 'Las insulinas por duración. Ultrarrápidas, lispro y aspart: empiezan en cinco a quince minutos y se ponen justo antes de comer. Rápida, la regular: empieza en treinta minutos y es la única que va por vena. Intermedia, la NPH: tiene un pico de cuatro a diez horas y se usa dos veces al día. Larga, glargina: sin pico, dura veinticuatro horas. Y ultralarga, degludec: más de treinta y seis, con menos hipoglucemia nocturna.' },
          { v: { k: 'tip', kind: 'pearl', t: 'NPH y regular se mezclan: primero se carga la regular (clara antes que turbia). La glargina no se mezcla.' },
            say: 'Perla: la NPH y la regular se pueden mezclar en la misma jeringa, cargando primero la regular, la clara antes que la turbia. La glargina, por su pH ácido, no se mezcla con nada.' }
        ] },
        { ch: 'Cuándo y cómo iniciar', sc: [
          { v: { k: 'range', t: 'Hemoglobina glucosilada: ¿insulina ya?', unit: '%', min: 4, max: 14,
              bands: [[7, 'Meta', 'ok'], [10, 'Escalar', 'warn'], [14, 'Insulina ya', 'bad']],
              stops: [6.5, 8.5, 11.8] },
            say: 'Para casi todos, la meta de hemoglobina glucosilada es menos de siete. Entre siete y diez se escala el tratamiento, y antes de la insulina se prefiere un agonista de GLP uno. Con más de diez, o glucosa de trescientos o más, la insulina va de entrada: don Ignacio tiene once punto ocho.' },
          { v: { k: 'list', t: 'Insulina de entrada en DM2', items: ['A1c mayor de 10% o glucosa 300 o más', 'Síntomas catabólicos: pérdida de peso, poliuria', 'Cetosis', 'Duda de DM1 o LADA', 'Embarazo, hospitalización, ERC avanzada'] },
            say: 'Además de esas cifras, la insulina va de entrada con síntomas catabólicos como pérdida de peso y poliuria, con cetosis, o si sospechas tipo uno o diabetes autoinmune latente del adulto. También en el embarazo, la hospitalización y la enfermedad renal avanzada.' },
          { v: { k: 'predict', q: 'Don Ignacio inicia glargina y sigue con glibenclamida. ¿Qué riesgo sube?', opts: ['Hipoglucemia', 'Cetoacidosis', 'Hiperkalemia'], a: 0,
              then: { k: 'mech', t: 'Glibenclamida + basal: doble insulina',
                nodes: [{ id: 'gli', l: 'Glibenclamida', ic: 'pill', at: [0, 0] }, { id: 'pan', l: 'Más insulina', ic: 'pancreas', st: 'up', at: [1, 0] },
                  { id: 'gla', l: 'Glargina', ic: 'syringe', at: [0, 1] }, { id: 'hip', l: 'Hipoglucemia', ic: 'glucose', st: 'bad', at: [1, 1] }],
                links: [['gli', 'pan'], ['pan', 'hip'], ['gla', 'hip']],
                beats: ['gli', 'pan', 'gla', 'hip'],
                block: { at: 'gli>pan', by: 'Suspender glibenclamida', ic: 'pill' } } },
            say: 'Predice. Don Ignacio empieza glargina, pero sigue tomando glibenclamida. ¿Qué riesgo sube?',
            exp: 'Sube el riesgo de hipoglucemia, y la culpa es de la glibenclamida. Obliga al páncreas a soltar insulina aunque la glucosa ya esté baja. La glargina agrega insulina pareja todo el día y toda la noche. Juntas, la glucosa cae de más, sobre todo de madrugada, y con enfermedad renal la glibenclamida se acumula y la hipoglucemia dura horas. Por eso, al iniciar la basal, se suspende o se baja la sulfonilurea.' },
          { v: { k: 'flow', t: 'Iniciar la basal', steps: ['10 U al día o 0.1 a 0.2 U/kg', 'Mantener metformina (y iSGLT2 o arGLP-1)', 'Suspender o bajar la sulfonilurea', 'Titular con la glucosa en ayuno', '+2 U cada 3 días hasta 80 a 130'] },
            say: 'La insulina basal se inicia con diez unidades al día, o cero punto uno a cero punto dos por kilo. Se mantiene la metformina y se suspende o baja la sulfonilurea. Y se titula con la glucosa en ayuno: dos unidades más cada tres días hasta llegar a ochenta a ciento treinta.' },
          { v: { k: 'quiz', q: 'Don Ignacio, 74 kg, A1c 11.8% con pérdida de peso. ¿Cómo inicias?', opts: ['Glibenclamida 10 mg, doble dosis', 'Glargina 12 U, sin glibenclamida', 'Pioglitazona 30 mg, con orales'], a: 1 },
            say: 'Pausa. Don Ignacio pesa setenta y cuatro kilos, tiene glucosilada de once punto ocho y está bajando de peso. ¿Cómo inicias?',
            exp: 'Glargina de diez a quince unidades en la noche, cero punto dos por kilo como máximo, manteniendo la metformina y suspendiendo la glibenclamida. Con glucosilada mayor de diez y síntomas catabólicos, la insulina va de entrada.' },
          { v: { k: 'range', t: 'Glucosa en ayuno: titula la basal', unit: 'mg/dL', min: 40, max: 400,
              bands: [[70, 'Hipoglucemia', 'bad'], [80, 'Bajo', 'info'], [130, 'Meta 80–130', 'ok'], [400, '+2 U cada 3 días', 'warn']],
              stops: [62, 240, 170, 112] },
            say: 'Si amanece con menos de setenta sin causa clara, baja la dosis diez a veinte por ciento y revisa comidas, ejercicio y riñón. Don Ignacio empieza con doce unidades y amanece en doscientos cuarenta: sube dos unidades cada tres días. A las dos semanas amanece en ciento setenta: sigue subiendo. Con veintiséis unidades amanece en ciento doce, dentro de la meta: ya no subas la basal.' }
        ] },
        { ch: 'Cuándo dejar de subir la basal', sc: [
          { v: { k: 'predict', q: 'Don Ignacio a los 3 meses: ayuno 112, A1c 7.4%. ¿Dónde está la glucosa alta?', opts: ['En el ayuno', 'Después de comer', 'En la madrugada'], a: 1,
              then: { k: 'organ', t: 'Lo que la basal no cubre', stage: 1, ids: ['pancreatic-body-and-tail', 'duodenum', 'portal-vein'],
                ls: ['Islotes: sin pico al comer', 'Duodeno: entra la comida', 'Porta: basal ya en meta'] } },
            say: 'Predice. A los tres meses, don Ignacio amanece en ciento doce, pero su glucosilada es de siete punto cuatro. ¿Dónde está la glucosa alta?',
            exp: 'Después de comer: el ayuno ya está en meta, así que el hígado ya está frenado. Lo que falta es el pico de insulina que las células beta soltaban con cada comida. La comida llega al duodeno y la glucosa sube sin ese pico. Y la basal ya hizo su trabajo en el hígado: subirla más solo daría hipoglucemia.' },
          { v: { k: 'big', h: 'Sobrebasalización', t: '>0.5 U/kg/día', s: 'Basal alta, diferencia noche-mañana ≥50 mg/dL, hipoglucemias o ayuno en meta con A1c alta: ya no subas la basal.' },
            say: 'Las señales de que ya no debes subir la basal: pasa de cero punto cinco unidades por kilo al día, la glucosa cae cincuenta o más de la noche a la mañana, hay hipoglucemias, o el ayuno ya está en meta pero la glucosilada no. Eso es sobrebasalización.' },
          { v: { k: 'flow', t: 'Agregar prandial', steps: ['4 U o 10% de la basal', 'Ultrarrápida antes de la comida más grande', 'Titular +1 a 2 U dos veces por semana', 'Si no basta: antes de cada comida (basal-bolo)', 'Alternativa: arGLP-1 o premezcla'] },
            say: 'Entonces se agrega insulina prandial: cuatro unidades, o diez por ciento de la basal, de ultrarrápida antes de la comida más grande, titulando una o dos unidades dos veces por semana. Si no basta, antes de cada comida: el esquema basal bolo. Las alternativas son un agonista de GLP uno o una premezcla dos veces al día.' },
          { v: { k: 'quiz', q: 'Glargina 0.6 U/kg, ayuno de 110, A1c 8.4%. ¿Qué haces?', opts: ['Subir la glargina 2 U', 'Sumar prandial o arGLP-1', 'Suspender la metformina'], a: 1 },
            say: 'Pausa. Paciente con glargina a cero punto seis unidades por kilo, glucosa de ayuno de ciento diez y glucosilada de ocho punto cuatro. ¿Qué haces?',
            exp: 'Agregar insulina prandial en la comida principal o un agonista de GLP uno. El ayuno ya está en meta y la basal pasa de cero punto cinco por kilo: subirla solo causaría hipoglucemia.' }
        ] },
        { ch: 'Hospital, hipoglucemia y madrugada', sc: [
          { v: { k: 'list', t: 'En el hospital', items: ['Meta 140 a 180 mg/dL', 'Come: basal-bolo-corrección 0.3 a 0.5 U/kg', 'No come: basal + corrección', 'Escala móvil sola: NO', 'Esteroides: NPH en la mañana'] },
            say: 'En el hospital la meta es ciento cuarenta a ciento ochenta. Si el paciente come, basal, bolo y corrección, con dosis total de cero punto tres a cero punto cinco por kilo; si no come, basal y corrección. La escala móvil sola se desaconseja, porque persigue la hiperglucemia en vez de prevenirla.' },
          { v: { k: 'predict', q: 'Hospitalizado con prednisona a las 8 a. m. ¿Cuándo se dispara la glucosa?', opts: ['En la mañana', 'En la tarde', 'De madrugada'], a: 1,
              then: { k: 'mech', t: 'Prednisona matutina: NPH matutina',
                nodes: [{ id: 'pre', l: 'Prednisona 8am', ic: 'pill', at: [0, 0] }, { id: 'glu', l: 'Glucosa tarde', ic: 'glucose', st: 'up', at: [1, 0] },
                  { id: 'nph', l: 'NPH matutina', ic: 'syringe', at: [0, 1] }],
                links: [['pre', 'glu'], ['nph', 'glu', 'brake']],
                beats: ['pre', 'glu', 'nph'] } },
            say: 'Predice. Un paciente hospitalizado recibe prednisona a las ocho de la mañana. ¿Cuándo se le dispara la glucosa?',
            exp: 'En la tarde: la prednisona de la mañana sube la glucosa unas horas después. Su efecto máximo cae entre el mediodía y la noche, y en la madrugada casi desaparece. Por eso se usa NPH en la mañana, junto con el esteroide: su pico de cuatro a diez horas coincide con el efecto máximo de la prednisona.' },
          { v: { k: 'flow', t: 'Hipoglucemia: regla del 15', steps: ['Glucosa menor de 70', '15 g de glucosa oral', 'Revisar a los 15 minutos', 'Repetir si sigue menor de 70', 'Inconsciente: glucagón o dextrosa 50% IV'] },
            say: 'Hipoglucemia es glucosa menor de setenta; menor de cincuenta y cuatro es clínicamente importante, y grave si necesita ayuda de otra persona. Se trata con la regla del quince: quince gramos de glucosa, revisar a los quince minutos y repetir si sigue baja. Si está inconsciente, glucagón o dextrosa al cincuenta por ciento intravenosa.' },
          { v: { k: 'mech', t: 'Ayuno alto: Somogyi o alba',
              nodes: [{ id: 'nph', l: 'NPH de más', ic: 'syringe', st: 'up', at: [0, 0] }, { id: 'hip', l: 'Hipo 3 a. m.', ic: 'glucose', st: 'bad', at: [1, 0] },
                { id: 'con', l: 'Contrarregul.', ic: 'hormone', st: 'up', at: [2, 0] }, { id: 'ayu', l: 'Ayuno alto', ic: 'glucose', st: 'up', at: [2, 1] },
                { id: 'alb', l: 'Alba: hormonas', ic: 'hormone', st: 'up', at: [1, 1] }],
              links: [['nph', 'hip'], ['hip', 'con'], ['con', 'ayu'], ['alb', 'ayu']],
              beats: ['nph', 'hip', 'con', 'ayu', 'alb'],
              block: { at: 'nph>hip', by: 'Bajar NPH nocturna', ic: 'syringe' }, at: [0, 2, 3, 4, 5, 6] },
            say: 'Dos caminos llevan a la glucosa alta en ayuno. En el efecto Somogyi, la NPH de la noche es demasiada. A las tres de la mañana la glucosa cae por debajo de setenta mientras el paciente duerme. El cuerpo se defiende soltando glucagón, cortisol y adrenalina. Esas hormonas suben la glucosa de más, y amanece con el ayuno alto. En el fenómeno del alba no hay hipoglucemia: las hormonas normales de la madrugada suben la glucosa, y ahí sí se sube la basal. En el Somogyi lo correcto es bajar la dosis nocturna: por eso se mide la glucosa a las tres de la mañana.' },
          { v: { k: 'quiz', q: 'Glucosa en ayuno de 210 y a las 3 am de 52. ¿Qué haces con la NPH nocturna?', opts: ['Subirla', 'Bajarla', 'Dejarla igual'], a: 1 },
            say: 'Pausa. Glucosa en ayuno de doscientos diez, pero a las tres de la mañana de cincuenta y dos. ¿Qué haces con la NPH de la noche?',
            exp: 'Bajarla. Es efecto Somogyi: la hipoglucemia de madrugada dispara un rebote. Subir la dosis empeoraría la hipoglucemia nocturna.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Don Ignacio: final del caso', items: ['Glargina 12 U en la noche + metformina', 'Se suspende la glibenclamida', '+2 U cada 3 días: llega a 26 U', 'Ayuno 112; A1c a los 3 meses: 7.4%', 'Posprandial alta: + semaglutida'] },
            say: 'El resumen de don Ignacio: glargina doce unidades en la noche, metformina y nada de glibenclamida. Llegó a veintiséis unidades con ayuno de ciento doce. Como su glucosilada quedó en siete punto cuatro por la glucosa después de comer, se agregó semaglutida en lugar de subir la basal.' },
          { v: { k: 'tip', kind: 'trap', t: 'Subir la basal sin fin cuando el ayuno ya está en meta: sobrebasalización. Agrega prandial o arGLP-1.' },
            say: 'La trampa final: seguir subiendo la basal cuando el ayuno ya está en meta. Eso es sobrebasalización: agrega prandial o un agonista de GLP uno.' },
          { v: { k: 'mnemo', t: '10 U · +2 cada 3 días · tope 0.5 U/kg', d: 'Inicio: 10 U o 0.1–0.2 U/kg. Titula con el ayuno hasta 80–130. >0.5 U/kg: agrega prandial. Somogyi: baja; alba: sube.' },
            say: 'Llévate los números: diez unidades, más dos cada tres días, y tope de cero punto cinco por kilo. Ahora titula la insulina en el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Qué hace la insulina', html: `
<ul>
<li>Hormona <b>anabólica</b>: mete glucosa al músculo y la grasa (GLUT4), forma glucógeno y triglicéridos, y <b>frena</b> la gluconeogénesis, la glucogenólisis, la lipólisis y la <b>cetogénesis</b>.</li>
<li>Mete el <b>potasio</b> a la célula (por eso trata la hiperkalemia y causa hipokalemia en la CAD).</li>
<li>Se absorbe más rápido en abdomen, con ejercicio o masaje; más lento en muslo, con frío o en zonas de lipohipertrofia (rotar sitios).</li>
<li>Efectos adversos: <b>hipoglucemia</b> (el principal), aumento de peso, lipodistrofia, hipokalemia, edema.</li>
</ul>` },
        { h: 'Los tipos de insulina', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Tipo</th><th>Ejemplos</th><th>Inicio</th><th>Pico</th><th>Duración</th><th>Uso</th></tr>
<tr><td><b>Ultrarrápida</b> (análogo)</td><td>Lispro, aspart, glulisina</td><td>5–15 min</td><td>1 h</td><td>3–5 h</td><td>Bolo justo antes de comer; bombas</td></tr>
<tr><td><b>Rápida</b> (humana)</td><td>Regular (cristalina)</td><td>30 min</td><td>2–3 h</td><td>6–8 h</td><td>30 min antes de comer; <b>la de elección IV</b> (CAD, hiperkalemia)</td></tr>
<tr><td><b>Intermedia</b></td><td>NPH</td><td>1–2 h</td><td><b>4–10 h</b></td><td>12–16 h</td><td>Basal 2 veces al día; hiperglucemia por esteroides (dosis matutina)</td></tr>
<tr><td><b>Larga</b> (análogo)</td><td>Glargina, detemir</td><td>1–2 h</td><td>Sin pico</td><td>~24 h (detemir 12–24 h)</td><td>Basal 1 vez al día (detemir a veces 2)</td></tr>
<tr><td><b>Ultralarga</b></td><td>Degludec, glargina U-300</td><td>1–6 h</td><td>Sin pico</td><td>&gt;36–42 h</td><td>Basal con menos hipoglucemia nocturna</td></tr>
<tr><td><b>Premezclas</b></td><td>NPH/regular 70/30, lispro mix</td><td colspan="3">Bifásicas</td><td>2 veces al día cuando no se puede basal-bolo</td></tr>
</table></div>
<ul>
<li>Los análogos de larga acción dan <b>menos hipoglucemia nocturna</b> que la NPH (por no tener pico).</li>
<li>La glargina tiene pH ácido: <b>no se mezcla</b> en la misma jeringa. NPH y regular sí: <b>primero se carga la regular</b> (“clara antes que turbia”).</li>
</ul>` },
        { h: 'Cuándo iniciar insulina en DM2', html: `
<ul>
<li><b>De entrada</b>: HbA1c <b>&gt;10 %</b> o glucosa <b>≥300</b>, síntomas catabólicos (pérdida de peso, poliuria) o <b>cetosis</b>; también si hay duda de DM1 o de LADA con péptido C bajo, embarazo, hospitalización o ERC avanzada.</li>
<li><b>Escalando</b>: si no llega a la meta con orales. Antes de la insulina basal, considera un <b>arGLP-1</b> (igual de eficaz, sin hipoglucemia ni aumento de peso). En DM2 hospitalizada, la insulina es el tratamiento de elección.</li>
<li><b>DM1</b>: siempre, desde el diagnóstico, en esquema intensivo (basal-bolo o bomba): 0.4–1.0 U/kg/día, ~50 % basal y 50 % prandial.</li>
</ul>` },
        { h: 'Insulina basal: iniciar y titular', html: `
<ol>
<li>Dosis inicial: <b>10 U/día o 0.1–0.2 U/kg/día</b> (glargina o degludec en la noche o a la misma hora; o NPH al acostarse).</li>
<li>Se <b>mantiene la metformina</b> (y el iSGLT2 o arGLP-1). Se suspenden o reducen las <b>sulfonilureas</b> (suman hipoglucemia); evita pioglitazona (edema, IC).</li>
<li>Titula con la <b>glucosa en ayuno</b>: +2 U cada 3 días (o +10–15 % 1–2 veces por semana) hasta 80–130 mg/dL.</li>
<li>Si hay hipoglucemia sin causa clara: <b>baja 10–20 %</b>.</li>
</ol>
<p><b>Sobrebasalización</b>: dosis basal &gt;0.5 U/kg/día, diferencia de glucosa de la noche a la mañana ≥50 mg/dL, hipoglucemias o variabilidad alta → ya no subas la basal: agrega <b>prandial</b> (o un arGLP-1).</p>` },
        { h: 'Insulina prandial y esquemas intensivos', html: `
<ul>
<li>Si la glucosa en ayuno está en meta pero la HbA1c no: el problema es <b>posprandial</b>. Agrega <b>4 U o 10 % de la basal</b> de ultrarrápida antes de la <b>comida más grande</b>; titula +1–2 U (10–15 %) dos veces por semana.</li>
<li><b>Basal-bolo</b>: basal + ultrarrápida antes de cada comida. Es el esquema más fisiológico (DM1 y DM2 avanzada).</li>
<li><b>Corrección (sensibilidad)</b>: la regla del <b>1800</b> (ultrarrápida) o 1500 (regular) ÷ dosis total diaria = cuántos mg/dL baja 1 unidad. Relación insulina-carbohidratos: <b>500 ÷ dosis total</b> = gramos que cubre 1 unidad.</li>
<li>Alternativa más sencilla: <b>premezcla 2 veces al día</b> (antes del desayuno y la cena; 2/3 en la mañana y 1/3 en la noche), con más riesgo de hipoglucemia y horarios fijos.</li>
</ul>` },
        { h: 'En el hospital', html: `
<ul>
<li>Meta: <b>140–180 mg/dL</b> en la mayoría (110–140 en algunos de UCI o cirugía cardiaca, si no hay hipoglucemia).</li>
<li>Paciente que come: <b>basal-bolo-corrección</b>, dosis total 0.3–0.5 U/kg/día (0.2–0.3 en ancianos, ERC o bajo peso), mitad basal y mitad prandial. Que no come: basal + corrección.</li>
<li>La <b>escala móvil sola</b> (“sliding scale”) se desaconseja: persigue la hiperglucemia y causa variabilidad.</li>
<li>UCI y crisis (CAD, EHH): <b>insulina regular IV</b> en infusión.</li>
<li>Hiperglucemia por <b>esteroides</b> (prednisona en la mañana): sube en la tarde → <b>NPH en la mañana</b> junto con el esteroide, o más prandial.</li>
</ul>` },
        { h: 'Hipoglucemia y fenómenos de la madrugada', html: `
<ul>
<li>Niveles: <b>1</b> &lt;70 mg/dL · <b>2</b> &lt;54 mg/dL (clínicamente importante) · <b>3</b> grave: requiere ayuda de otra persona (cualquier cifra).</li>
<li>Síntomas adrenérgicos (temblor, sudor, palpitaciones, hambre) y neuroglucopénicos (confusión, conducta extraña, convulsiones, coma). Los betabloqueadores y la hipoglucemia inadvertida los enmascaran.</li>
<li>Tratamiento — <b>regla del 15</b>: 15 g de glucosa oral, revisa a los 15 min, repite si sigue &lt;70; luego colación. Inconsciente: <b>glucagón</b> (IM, SC o intranasal) o <b>dextrosa al 50 % IV</b>. Por sulfonilurea: vigilar 24 h (dura mucho).</li>
<li><b>Fenómeno del alba</b>: hiperglucemia en ayuno por hormonas contrarreguladoras de la madrugada, sin hipoglucemia nocturna → <b>sube</b> la basal o pásala a la noche.</li>
<li><b>Efecto Somogyi</b>: hipoglucemia de madrugada (3 a. m.) con rebote matutino → <b>baja</b> la dosis nocturna. Se distinguen midiendo la glucosa a las 3 a. m.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>DM2 con HbA1c 11.8 %, pérdida de peso y poliuria → <b>insulina de inicio</b> (basal ± prandial) además de metformina.</li>
<li>Con glargina 0.3 U/kg, ayuno en meta y HbA1c 8.4 % → <b>agrega prandial</b> en la comida principal (o arGLP-1), no subas la basal.</li>
<li>Glucosa de ayuno alta y a las 3 a. m. de 50 → <b>Somogyi</b> → baja la NPH nocturna.</li>
<li>Paciente inconsciente con glucosa de 38 en casa → <b>glucagón</b>.</li>
<li>¿Qué insulina va IV en la CAD? → <b>regular</b>.</li>
<li>Al iniciar basal en paciente con glibenclamida → <b>suspende o reduce la sulfonilurea</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Basal = ayuno · Prandial = después de comer', d: 'Si la glucosa en ayuno está alta, ajusta la basal. Si el ayuno está bien pero la HbA1c no, el problema es posprandial: agrega bolo. Titula la basal +2 U cada 3 días hasta 80–130.' },
      pearl: 'Antes de culpar a la dosis, revisa técnica, sitios de inyección (lipohipertrofia) y horarios: son causa frecuente de “resistencia” a la insulina.',
      trap: 'Hiperglucemia en ayuno no siempre es falta de insulina: si a las 3 a. m. hay hipoglucemia (Somogyi), subir la dosis la empeora. Mide la glucosa de madrugada.',
      guide: [
        'ADA 2025: en DM2 se prefiere un arGLP-1 (o GIP/GLP-1) antes de iniciar insulina, salvo HbA1c >10 %, glucosa ≥300, catabolismo o cetosis.',
        'Hospital: el consenso actual desaconseja la escala móvil como único esquema; tu guía la menciona como opción.',
        'Dosis totales de referencia: DM1 0.4–1.0 U/kg/día; DM2 hasta 1 U/kg/día o más con resistencia a la insulina.'
      ],
      refs: [
        'ElSayed NA, et al. Standards of Care in Diabetes—2025. Section 9: Pharmacologic approaches to glycemic treatment. Diabetes Care 2025.',
        'ElSayed NA, et al. Standards of Care in Diabetes—2025. Section 16: Diabetes care in the hospital. Diabetes Care 2025.',
        'Davies MJ, et al. Management of hyperglycaemia in type 2 diabetes, 2022: ADA/EASD consensus report. Diabetes Care 2022.',
        'Umpierrez GE, et al. Randomized study of basal-bolus insulin therapy in the inpatient management of type 2 diabetes (RABBIT 2). Diabetes Care 2007.',
        'Seaquist ER, et al. Hypoglycemia and diabetes: a report of a workgroup of the ADA and the Endocrine Society. Diabetes Care 2013.'
      ]
    }
  },

  guias: {
    insulina: { src: ENDO,
      puntos: [
        'Indicaciones: DM1, DM2 que no llega a metas con orales o con ERC, diabetes gestacional, hiperkalemia aguda, pancreatitis crónica y CAD.',
        'Absorción más lenta con frío, obesidad o en piernas; más rápida con masaje, en abdomen y en tejido profundo.',
        'Ultrarrápidas (lispro, aspart, glulisina): pico en 1 h, duran 3–4 h, 15 min antes de comer. Regular: pico 2–3 h, 4–6 h, para la CAD. NPH: pico 4–10 h, 2 veces al día; útil en hiperglucemia por esteroides y nutrición enteral. Glargina, detemir, degludec: sin pico, basales.',
        'Cálculo: dosis total 0.5–0.7 U/kg (DM1) o 0.4–1 U/kg (DM2); 40–50 % basal. Basal en DM2: 10 U o 0.1–0.2 U/kg al acostarse; si hay hipoglucemia baja 10–20 %, si no llega a meta sube 2–3 U.',
        'Prandial: 4 U o 10 % de la basal; sube 1–2 U dos veces por semana. Corrección: regla del 1500 (regular) o 1800 (rápida) ÷ dosis total.',
        'No combinar insulina con sulfonilureas (hipoglucemia peligrosa) ni con pioglitazona (edema, IC). En premezclas manuales, cargar primero la regular y luego la NPH.'
      ],
      ojo: [
        'La ADA ya no recomienda la <b>escala móvil sola</b> en hospitalizados: siempre basal (± prandial) más corrección.',
        'Antes de iniciar insulina en DM2 se prefiere un <b>arGLP-1</b> si no hay catabolismo, HbA1c &gt;10 % ni glucosa ≥300.',
        'Titulación de la basal: la guía actual sugiere <b>+2 U cada 3 días</b> hasta ayuno 80–130 (tu guía dice 2–3 U al día, más agresivo).'
      ],
      cards: [['Mezclar NPH y regular en jeringa', 'Primero la regular (clara), luego la NPH (turbia)']] }
  },

  cards: [
    ['Insulinas ultrarrápidas', 'Lispro, aspart, glulisina: inicio 5–15 min, duran 3–5 h'],
    ['Única insulina que se da IV', 'Regular (cristalina)'],
    ['NPH: pico', '4–10 h (más hipoglucemia nocturna que los análogos)'],
    ['Insulinas basales sin pico', 'Glargina, detemir, degludec'],
    ['Insulina de entrada en DM2', 'HbA1c >10 %, glucosa ≥300, catabolismo o cetosis'],
    ['Dosis inicial de insulina basal', '10 U/día o 0.1–0.2 U/kg/día'],
    ['Titulación de la basal', '+2 U cada 3 días hasta glucosa en ayuno 80–130'],
    ['Al iniciar insulina: qué se suspende', 'Sulfonilurea (o se reduce); se mantiene metformina'],
    ['Sobrebasalización', 'Basal >0.5 U/kg/día, diferencia noche-mañana ≥50, hipoglucemias → agrega prandial'],
    ['Inicio de la prandial', '4 U o 10 % de la basal en la comida más grande'],
    ['Regla del 1800', '1800 ÷ dosis total = mg/dL que baja 1 U de ultrarrápida'],
    ['Dosis total en DM1', '0.4–1.0 U/kg/día, 50 % basal y 50 % prandial'],
    ['Meta de glucosa en hospitalizados', '140–180 mg/dL'],
    ['Hipoglucemia nivel 2', '<54 mg/dL'],
    ['Regla del 15', '15 g de glucosa, revisar a los 15 min, repetir si <70'],
    ['Hipoglucemia grave sin vía oral', 'Glucagón (IM, SC o nasal) o dextrosa al 50 % IV'],
    ['Fenómeno del alba vs Somogyi', 'Alba: sin hipoglucemia nocturna → sube basal. Somogyi: hipoglucemia a las 3 a. m. → baja la dosis nocturna'],
    ['Hiperglucemia por prednisona matutina', 'NPH en la mañana junto con el esteroide']
  ],

  questions: [
    q({ id: 'insulina-01', dif: 1,
      stem: 'Hombre de 48 años con DM2 recién diagnosticada. Poliuria, polidipsia y pérdida de 7 kg en 2 meses. HbA1c 11.6 %, glucosa 342, sin cetonas. ¿Cuál es el tratamiento inicial?',
      opts: ['Metformina sola y control en 3 meses', 'Metformina + insulina basal', 'Metformina + glibenclamida', 'Dieta y ejercicio por 3 meses', 'Metformina + sitagliptina'],
      ans: 1,
      exp: 'HbA1c >10 %, glucosa ≥300 y datos catabólicos: está indicada la insulina desde el inicio (con metformina). Al controlar la glucotoxicidad muchas veces se puede reducir o retirar después.',
      why: ['Con HbA1c mayor de 10 % y pérdida de peso, la metformina sola no basta para revertir la glucotoxicidad.', '', 'La sulfonilurea depende de una célula β agotada por la glucotoxicidad y añade riesgo de hipoglucemia.', 'Retrasar el tratamiento farmacológico es inaceptable con síntomas catabólicos y HbA1c de 11.6 %.', 'Un iDPP-4 baja la HbA1c menos de 1 %, potencia insuficiente para una HbA1c de 11.6 % con catabolismo.'],
      ref: 'ADA Standards of Care 2025' }),
    q({ id: 'insulina-02', dif: 2,
      stem: 'Mujer de 60 años con DM2 en metformina y glibenclamida, HbA1c 9.2 %. Se inicia glargina. ¿Qué haces con los orales?',
      opts: ['Suspende ambos al iniciar la insulina', 'Mantén metformina y retira la glibenclamida', 'Continúa ambos con la misma dosis', 'Suspende metformina y sigue la glibenclamida', 'Agrega pioglitazona a los dos orales'],
      ans: 1,
      exp: 'La metformina se continúa porque reduce la dosis de insulina y el aumento de peso. La sulfonilurea se suspende o se reduce al iniciar la basal porque suma riesgo de hipoglucemia (la glibenclamida es la peor).',
      why: ['La metformina se mantiene porque reduce la dosis de insulina y el aumento de peso.', '', 'Mantener la glibenclamida con insulina basal suma riesgo de hipoglucemia, sobre todo nocturna.', 'Es al revés: se conserva la metformina y se retira la sulfonilurea, que causa hipoglucemia.', 'La pioglitazona con insulina aumenta el edema, el peso y el riesgo de insuficiencia cardiaca.'],
      ref: 'ADA Standards of Care 2025' }),
    q({ id: 'insulina-03', dif: 2,
      stem: 'Paciente con DM2 que inició glargina 10 U por la noche. Glucosa en ayuno de los últimos 3 días: 178, 182 y 170 mg/dL, sin hipoglucemias. ¿Qué haces?',
      opts: ['Sube 2 U y revisa en 3 días', 'Agrega lispro 4 U en cada comida', 'Duplica la dosis a 20 U', 'Cambia a NPH 10 U en dos dosis', 'Mantén 10 U y revisa en 2 semanas'],
      ans: 0,
      exp: 'La titulación de la basal se guía por la glucosa en ayuno: +2 U cada 3 días hasta 80–130 mg/dL, sin hipoglucemia.',
      why: ['', 'Primero se optimiza la basal: el ayuno no está en meta y no hay datos de un problema posprandial.', 'Duplicar la dosis de golpe expone a hipoglucemia; la titulación se hace por pasos pequeños.', 'Cambiar a NPH no aporta ventaja: tiene pico y más hipoglucemia nocturna que la glargina.', 'Con ayunos de 170 a 182 la glucosa está fuera de meta (80–130) y la dosis debe titularse.'],
      ref: 'ADA Standards of Care 2025' }),
    q({ id: 'insulina-04', dif: 2,
      stem: 'Hombre de 70 kg con DM2 usando glargina 42 U al día. Glucosa en ayuno 115, pero HbA1c 8.6 % y glucosas de 230–260 después de comer. ¿Siguiente paso?',
      opts: ['Subir la glargina a 50 U y reevaluar en 3 días', 'Agregar 4 U de prandial en la comida mayor', 'Cambiar la glargina por NPH en dos dosis', 'Agregar glibenclamida 5 mg al desayuno', 'Suspender la metformina y subir la basal'],
      ans: 1,
      exp: 'El ayuno está en meta y la basal ya es 0.6 U/kg (sobrebasalización: más de 0.5 U/kg): el problema es posprandial. Se agrega insulina ultrarrápida en la comida principal (4 U o 10 % de la basal) o, como alternativa, un arGLP-1.',
      why: ['La basal ya es 0.6 U/kg y el ayuno está en meta; más basal daría hipoglucemia sin corregir la posprandial.', '', 'La NPH es otra insulina basal con pico; no corrige las glucosas altas después de comer.', 'La sulfonilurea añade hipoglucemia y peso, y no es la forma de intensificar a un paciente con basal.', 'Nada indica suspender la metformina, y subir la basal con el ayuno en meta no corrige la posprandial.'],
      ref: 'ADA Standards of Care 2025' }),
    q({ id: 'insulina-05', dif: 1,
      stem: '¿Qué insulina se usa en infusión intravenosa para la cetoacidosis diabética?',
      opts: ['Insulina glargina', 'Insulina NPH', 'Insulina regular', 'Insulina degludec', 'Premezcla NPH/regular 70/30'],
      ans: 2,
      exp: 'La insulina regular (cristalina) es la que se usa IV. Las basales y la NPH solo se aplican subcutáneas.',
      why: ['La glargina es un análogo basal que solo se aplica SC; precipita en el tejido para actuar lento.', 'La NPH es una suspensión con protamina y solo puede aplicarse por vía subcutánea.', '', 'La degludec es un análogo basal de acción ultralarga que solo se usa por vía subcutánea.', 'La premezcla contiene NPH, una suspensión que no puede aplicarse por vía intravenosa.'],
      ref: 'Umpierrez, Diabetes Care 2024' }),
    q({ id: 'insulina-06', dif: 2,
      stem: 'Paciente con NPH 2 veces al día. Glucosa en ayuno 210. A las 3 a. m. se mide: 48 mg/dL. ¿Qué haces?',
      opts: ['Agregar glargina a la NPH nocturna', 'Bajar la dosis de NPH de la noche', 'Agregar regular antes de la cena', 'Colación de madrugada y subir la NPH', 'Cambiar a premezcla 70/30 dos veces'],
      ans: 1,
      exp: 'Efecto Somogyi: hipoglucemia de madrugada por exceso de NPH nocturna con hiperglucemia de rebote en ayuno. Se reduce la NPH nocturna, se pasa a la hora de dormir o se cambia a un análogo basal sin pico.',
      why: ['Agregar más insulina basal de noche empeoraría la hipoglucemia de las 3 a. m. que causa el rebote matutino.', '', 'La regular en la cena aumentaría la hipoglucemia nocturna sin resolver el exceso de NPH.', 'La colación tapa el problema y subir la NPH aumenta el riesgo de hipoglucemia grave nocturna.', 'La premezcla también lleva NPH en la cena y no elimina su pico de madrugada.'],
      ref: 'Seaquist, Diabetes Care 2013' }),
    q({ id: 'insulina-07', dif: 2,
      stem: 'Paciente con glargina en la noche. Glucosa a las 3 a. m. 130 y en ayuno 190. ¿Qué haces?',
      opts: ['Colación nocturna antes de dormir', 'Subir la dosis de glargina', 'Glargina en la mañana', 'Agregar glibenclamida en la noche', 'Agregar lispro antes de la cena'],
      ans: 1,
      exp: 'Sin hipoglucemia nocturna (130 a las 3 a. m.) y con subida al amanecer: fenómeno del alba por hormonas contrarreguladoras (GH, cortisol). Se aumenta la dosis de la insulina basal.',
      why: ['No hay hipoglucemia nocturna (130 a las 3 a. m.); una colación subiría aún más la glucosa matutina.', '', 'Cambiar la hora de la glargina no corrige el fenómeno del alba: lo que falta es más insulina basal.', 'La glibenclamida nocturna añade riesgo de hipoglucemia y es una forma pobre de intensificar con basal.', 'La lispro antes de la cena corrige la posprandial de la noche, no la subida de glucosa al amanecer.'],
      ref: 'Seaquist, Diabetes Care 2013' }),
    q({ id: 'insulina-08', dif: 1,
      stem: 'Mujer con DM1 encontrada inconsciente en su casa por su familia. Glucómetro: 34 mg/dL. No hay acceso IV. ¿Qué le aplicas?',
      opts: ['Jugo de naranja por la boca', 'Glucagón IM o intranasal', 'Insulina rápida SC', 'Dextrosa al 50 % por vía IV', 'Esperar a la ambulancia en decúbito lateral'],
      ans: 1,
      exp: 'Hipoglucemia nivel 3 sin vía oral segura: glucagón (IM o SC 1 mg, o intranasal 3 mg), que puede aplicar la familia. En el hospital, dextrosa al 50 % IV.',
      why: ['Dar líquidos por boca a una persona inconsciente expone a broncoaspiración; solo sirve si puede tragar.', '', 'La insulina empeoraría la hipoglucemia; el problema es el exceso de insulina, no la falta.', 'Sin acceso intravenoso no se puede dar dextrosa IV; esa es la opción en el hospital.', 'Esperar sin tratar prolonga la neuroglucopenia; el familiar debe aplicar glucagón mientras llega la ayuda.'],
      ref: 'ADA Standards of Care 2025' }),
    q({ id: 'insulina-09', dif: 2,
      stem: 'Hombre de 80 kg con DM2 hospitalizado por neumonía, come normal, glucosas de 220–280. ¿Qué esquema indicas?',
      opts: ['Escala móvil de regular como único esquema', 'Basal-bolo con corrección, 0.4 U/kg/día', 'Metformina 850 mg cada 12 h', 'Infusión IV de insulina a 0.1 U/kg/h', 'Premezcla 70/30 a 1 U/kg/día'],
      ans: 1,
      exp: 'En el hospitalizado que come, el esquema basal-bolo con corrección logra mejor control que la escala móvil (RABBIT 2). Dosis total 0.3–0.5 U/kg/día (aquí ~0.4 U/kg = 32 U), mitad basal y mitad prandial. Meta 140–180 mg/dL.',
      why: ['La escala móvil sola persigue la hiperglucemia y da peor control; RABBIT 2 mostró mejor control con basal-bolo.', '', 'En el hospitalizado agudo se prefiere insulina; la metformina se suele suspender por riesgo de acidosis láctica.', 'La infusión IV se reserva para el paciente crítico en UCI o para crisis hiperglucémicas, no para quien come.', 'La premezcla a 1 U/kg/día es una dosis excesiva y rígida que causa hipoglucemia en el hospital.'],
      ref: 'Umpierrez, RABBIT 2, Diabetes Care 2007' }),
    q({ id: 'insulina-10', dif: 2,
      stem: 'Paciente con DM2 que inicia prednisona 40 mg cada mañana. Ayuno 120, pero 290 en la tarde. ¿Qué insulina ajusta mejor este patrón?',
      opts: ['Glargina a la hora de dormir', 'NPH en la mañana con la prednisona', 'Regular IV en infusión continua', 'Degludec en la mañana con la prednisona', 'Ultrarrápida antes de dormir'],
      ans: 1,
      exp: 'La prednisona matutina sube la glucosa a partir del mediodía y la tarde. El pico de la NPH (4–10 h) coincide con ese efecto.',
      why: ['La glargina nocturna actúa sobre todo en la noche y el ayuno, que ya están en meta.', '', 'La infusión IV se reserva para el paciente crítico; aquí basta ajustar la insulina subcutánea.', 'La degludec es plana durante 24 horas y no sigue el pico vespertino que causa la prednisona matutina.', 'La ultrarrápida antes de dormir actúa de noche, cuando la glucosa está bien, y causaría hipoglucemia nocturna.'],
      ref: 'ADA Standards of Care 2025' }),
    q({ id: 'insulina-11', dif: 3,
      stem: 'Paciente con DM1, dosis total de 60 U/día de lispro y glargina. Antes de comer tiene 280 mg/dL, meta 130. Con la regla del 1800, ¿cuántas unidades de corrección agregas?',
      opts: ['3 U', '6 U', '5 U', '8 U', '9 U'],
      ans: 2,
      exp: 'Sensibilidad = 1800 ÷ 60 = 30 mg/dL por unidad. Exceso = 280 − 130 = 150 → 150 ÷ 30 = 5 U de corrección (sumadas al bolo de la comida).',
      why: ['Sale de dividir 150 entre 60 (la dosis total) y redondear; el divisor correcto es el factor de sensibilidad de 30.', 'Corresponde a la regla del 1500 (factor 25), no a la regla del 1800 que pide la pregunta.', '', 'Sobreestima la corrección: con factor de 30 y un exceso de 150 mg/dL la dosis es de 5 U.', 'Resulta de dividir la glucosa total de 280 entre 30, sin restar la meta de 130.'],
      ref: 'ADA Standards of Care 2025' }),
    q({ id: 'insulina-12', dif: 1,
      stem: 'Al preparar en la misma jeringa insulina NPH y regular, ¿cuál se carga primero?',
      opts: ['La NPH, que es turbia', 'La regular, que es clara', 'Cualquiera, el orden da igual', 'No se mezclan: van en dos jeringas', 'Ambas en el frasco de NPH'],
      ans: 1,
      exp: 'Primero la regular (clara) para no contaminar su frasco con la protamina de la NPH (turbia). La que no se mezcla con nada es la glargina.',
      why: ['Cargar primero la NPH contamina el frasco de regular con protamina y altera su acción rápida.', '', 'El orden sí importa: se carga primero la insulina clara para no contaminarla con la turbia.', 'La NPH y la regular sí se pueden mezclar; es la base de las premezclas 70/30.', 'Mezclar en el frasco de NPH contamina el frasco y altera la dosis de las siguientes aplicaciones.'],
      ref: 'Guía Endocrino (rotación)' }),
    q({
      id: "insulina-13",
      dif: 1,
      stem: "¿Cuál es el efecto adverso más importante de la insulina?",
      opts: ['Aumento de peso', 'Hipoglucemia', 'Lipodistrofia', 'Hipokalemia', 'Reacción alérgica local'],
      ans: 1,
      exp: "La hipoglucemia es el efecto adverso más frecuente y peligroso; limita la intensificación del tratamiento.",
      why: ['El aumento de peso es frecuente, pero no pone en riesgo inmediato la vida como la hipoglucemia.', '', 'La lipodistrofia aparece si no se rotan los sitios de inyección y afecta la absorción, no la vida.', 'La hipokalemia ocurre sobre todo con insulina IV en dosis altas, como en la CAD.', 'Las reacciones alérgicas a la insulina humana o a los análogos son raras.'],
      ref: "ADA Standards of Care 2025"
    }),
    q({
      id: "insulina-14",
      dif: 2,
      stem: "Paciente con DM2 con buen apego cuya glucosa no baja pese a subir la dosis. A la exploración: abultamientos blandos en el abdomen donde siempre se inyecta. ¿Qué indicas?",
      opts: ['Duplicar la dosis en el mismo sitio', 'Inyectar en piel sana y rotar sitios', 'Cambiar a insulina IV por resistencia', 'Suspender la insulina y pasar a orales', 'Agregar glibenclamida a la insulina'],
      ans: 1,
      exp: "Lipohipertrofia: la insulina se absorbe de forma errática en esas zonas. Al rotar a piel sana puede haber hipoglucemia: baja la dosis 10–20 % al cambiar.",
      why: ['Duplicar la dosis en la lipohipertrofia no garantiza absorción y causa hipoglucemia al cambiar de sitio.', '', 'No es resistencia a la insulina sino mala absorción local; la vía IV es para el paciente crítico.', 'El problema es el sitio de inyección, no la insulina; suspenderla descontrolaría a un paciente que la necesita.', 'Agregar sulfonilurea suma hipoglucemia y no corrige la absorción errática de los abultamientos.'],
      ref: "ADA Standards of Care 2025"
    }),
    q({
      id: "insulina-15",
      dif: 2,
      stem: "Hombre de 60 años con DM2 en sulfonilurea que llega con glucosa de 42 y somnoliento; mejora con dextrosa IV. ¿Qué haces después?",
      opts: ['Alta en 1 hora si la glucosa es normal', 'Hospitalizar 24 h con dextrosa IV', 'Iniciar insulina basal y dar de alta', 'Glucagón IM diario por 3 días', 'Alta con colaciones y glucometrías en casa'],
      ans: 1,
      exp: 'La hipoglucemia por sulfonilurea es prolongada (sobre todo glibenclamida y en ERC): requiere hospitalizar y vigilar con infusión de dextrosa por 24 horas o más; octreotida en casos refractarios.',
      why: ['La hipoglucemia por sulfonilurea es prolongada y recurre horas después aunque la glucosa se normalice.', '', 'No hay indicación de insulina: el problema es el exceso de efecto hipoglucemiante, no la hiperglucemia.', 'El glucagón no sirve de mantenimiento y además estimula la secreción de insulina en presencia de sulfonilurea.', 'El manejo ambulatorio es inseguro: la sulfonilurea sigue actuando y puede causar hipoglucemia grave de noche.'],
      ref: "Seaquist, Diabetes Care 2013"
    }),
    { topic: 'insulina', subj: 'endo', id: 'insulina-16', dif: 2, stem: 'Hombre de 52 años con DM2 de 5 años en tratamiento con metformina 1 g cada 12 horas, con buen apego. Asintomático, sin pérdida de peso ni poliuria. IMC 34 kg/m², PA 128/80 mmHg. HbA1c 8.6 %, glucosa en ayuno 168 mg/dL, sin cetonuria, Cr 0.9 mg/dL, sin enfermedad cardiovascular conocida. ¿Cuál es el siguiente paso en su tratamiento?', opts: ['Agregar glargina 10 U por la noche y titular con el ayuno', 'Agregar glibenclamida 5 mg antes del desayuno', 'Agregar NPH 0.2 U/kg al acostarse', 'Agregar un arGLP-1 como semaglutida semanal', 'Iniciar esquema basal-bolo con 0.5 U/kg/día'], ans: 3,
      exp: 'Está fuera de meta con metformina (HbA1c 8.6 %), pero sin criterios de insulina de entrada: HbA1c menor de 10 %, glucosa menor de 300, sin pérdida de peso ni cetosis. La ADA 2025 prefiere un arGLP-1 antes que la insulina: baja la HbA1c igual o más, sin hipoglucemia y con pérdida de peso, ideal con IMC de 34.', why: ['Sin HbA1c mayor de 10 %, glucosa de 300 o más, catabolismo ni cetosis, la ADA prefiere un arGLP-1 antes de la insulina basal.', 'La glibenclamida da hipoglucemia prolongada y sube el peso; con IMC de 34 conviene un fármaco que además lo baje.', 'La NPH nocturna sería opción si necesitara insulina, pero sube el peso y da hipoglucemia; antes conviene un arGLP-1.', '', 'El basal-bolo es para DM1 o DM2 avanzada que ya fracasó con basal; es excesivo con HbA1c de 8.6 % sin catabolismo.'], ref: 'ADA 2025, sección 9' },
    { topic: 'insulina', subj: 'endo', id: 'insulina-17', dif: 3, stem: 'Mujer de 78 años, 55 kg, con DM2 y ERC con TFG de 24 mL/min, hospitalizada por diverticulitis complicada y en ayuno total con soluciones IV. En casa tomaba linagliptina. Glucosas capilares de 210 a 260 mg/dL en las últimas 24 horas, sin cetonas. Alerta y hemodinámicamente estable, en piso de cirugía. ¿Qué esquema de insulina indicas?', opts: ['Glargina 7 U al día más corrección con ultrarrápida', 'Glargina 7 U más lispro 3 U antes de cada comida', 'Glargina 28 U al día (0.5 U/kg) más corrección', 'Insulina regular según escala móvil como único esquema', 'Infusión IV de insulina regular a 0.1 U/kg/h'], ans: 0,
      exp: 'En el hospital, quien no come recibe basal más corrección; quien come, basal-bolo-corrección. Por la edad y la ERC con TFG de 24, la dosis total se calcula a 0.2–0.3 U/kg/día (11–16 U) y, en ayuno, solo se da la mitad basal: unas 7 U de glargina, más ultrarrápida de corrección. Meta: 140–180 mg/dL.', why: ['', 'Está en ayuno total: la insulina prandial sin comida causaría hipoglucemia; el bolo se agrega cuando vuelva a comer.', 'En ancianos o con ERC la dosis total es de 0.2–0.3 U/kg/día; 0.5 U/kg de basal causaría hipoglucemia.', 'La escala móvil sola persigue la hiperglucemia en lugar de prevenirla y se desaconseja en el hospital.', 'La infusión IV se reserva para CAD, estado hiperosmolar o paciente crítico en UCI; ella está estable en piso.'], ref: 'ADA 2025, sección 16' },
    { topic: 'insulina', subj: 'endo', id: 'insulina-18', dif: 2, stem: 'Mujer de 31 años con DM1 en esquema basal-bolo. A media mañana en su oficina, 3 horas después de aplicarse lispro con el desayuno, presenta temblor, sudoración, palpitaciones y hambre. Está alerta, orientada y puede tragar. Glucosa capilar 58 mg/dL. ¿Cuál es el siguiente paso?', opts: ['Aplicar glucagón 1 mg IM y llamar a urgencias', 'Canalizar y pasar 50 mL de dextrosa al 50 % IV', 'Dar 15 g de glucosa oral y medir a los 15 minutos', 'Comer una barra de chocolate y medir en 1 hora', 'Omitir la glargina de esa noche y medir al despertar'], ans: 2,
      exp: 'Hipoglucemia nivel 1 (58 mg/dL) con síntomas adrenérgicos en una paciente alerta que traga: se trata por vía oral con la regla del 15. Son 15 g de glucosa (tabletas o media taza de jugo), se mide a los 15 minutos y se repite si sigue por debajo de 70; ya corregida, una colación.', why: ['El glucagón es para la hipoglucemia con inconsciencia o sin poder tragar; ella está alerta y puede tomar glucosa oral.', 'La dextrosa IV se reserva para el paciente inconsciente o que no puede tragar; con la vía oral útil no hace falta.', '', 'La grasa del chocolate retrasa la absorción de la glucosa, y esperar 1 hora deja sin vigilar una glucosa de 58 mg/dL.', 'Omitir la basal no trata la hipoglucemia actual y la expone a hiperglucemia y cetosis; la causa fue el bolo matutino.'], ref: 'ADA 2025, sección 6' },
    { topic: 'insulina', subj: 'endo', id: 'insulina-19', dif: 3, stem: 'Mujer de 29 años con DM1 desde hace 8 años. Hace 2 meses intensificó su esquema basal-bolo y su HbA1c bajó de 8.9 % a 6.2 %. Su glucómetro registra glucosas de 45 a 60 mg/dL varias veces por semana, sin temblor, sudor ni palpitaciones; ayer la encontraron confundida. No toma otros fármacos. PA acostada 112/70 mmHg y de pie 110/72 mmHg, FC 76 lpm. ¿Qué mecanismo explica que no perciba sus hipoglucemias?', opts: ['Neuropatía autonómica diabética que destruyó las fibras simpáticas de alarma', 'Hipoglucemias repetidas que bajan el umbral de la alarma simpática', 'Bloqueo beta de los síntomas adrenérgicos por fármacos', 'Exceso de glucagón que corrige la glucosa antes de los síntomas', 'Absorción errática de la insulina por lipohipertrofia'], ans: 1,
      exp: 'Es hipoglucemia inadvertida por falla autonómica asociada a hipoglucemia: cada episodio baja el umbral de glucosa al que se activa la respuesta simpatoadrenal, y los síntomas de alarma llegan tarde o no llegan. En la DM1 ya falta el glucagón, así que sube el riesgo de hipoglucemia grave. Evitar toda hipoglucemia durante 2–3 semanas, con metas más laxas, devuelve la percepción.', why: ['La neuropatía autonómica da hipotensión ortostática y tarda muchos años; ella no tiene ortostatismo y el problema apareció al intensificar la insulina.', '', 'No toma betabloqueadores ni otros fármacos; además, estos no suprimen la sudoración, que es colinérgica.', 'En la DM1 la respuesta de glucagón a la hipoglucemia se pierde en pocos años; si la corrigiera no tendría glucosas de 45 mg/dL.', 'La lipohipertrofia explica glucosas variables, pero no que una glucosa de 45 mg/dL no produzca síntomas de alarma.'], ref: 'Seaquist, ADA/Endocrine Society 2013' },
    { topic: 'insulina', subj: 'endo', id: 'insulina-20', dif: 3, stem: 'Hombre de 41 años, IMC 22 kg/m², diagnosticado con DM2 hace 18 meses y controlado al inicio con metformina. En los últimos 3 meses bajó 6 kg y tiene poliuria pese a agregar sitagliptina. Sin familiares con diabetes, sin consumo de alcohol ni antecedente de pancreatitis. Glucosa 296 mg/dL, HbA1c 10.4 %, cetonuria +, pH 7.36. Anticuerpos anti-GAD positivos; péptido C 0.3 ng/mL (bajo). ¿Cuál es el diagnóstico más probable?', opts: ['Diabetes tipo 2 con falla secundaria a los orales', 'Diabetes tipo MODY por mutación de HNF1A', 'Diabetes pancreatogénica (tipo 3c)', 'Diabetes tipo 2 propensa a cetosis', 'Diabetes autoinmune latente del adulto (LADA)'], ans: 4,
      exp: 'Adulto delgado, etiquetado como DM2, que responde al principio a orales y en 1–2 años pierde el control con pérdida de peso: con anti-GAD positivos y péptido C bajo es LADA, una diabetes autoinmune de progresión lenta. En la LADA con péptido C bajo se indica insulina, porque sus células β se seguirán agotando.', why: ['La falla secundaria de la DM2 ocurre tras años y con obesidad; los anti-GAD positivos y el péptido C bajo indican autoinmunidad.', 'La MODY se hereda de forma autosómica dominante, con varios familiares afectados y anticuerpos negativos; él no tiene familiares con diabetes.', 'La diabetes tipo 3c requiere daño pancreático por pancreatitis crónica, alcohol o cirugía; él no tiene ninguno de esos antecedentes.', 'La DM2 propensa a cetosis tiene anticuerpos negativos y suele darse con obesidad; aquí hay anti-GAD positivos e IMC de 22.', ''], ref: 'ADA 2025, sección 2' },
    { topic: 'insulina', subj: 'endo', id: 'insulina-21', dif: 2, stem: 'Hombre de 67 años con DM2 que usa insulina premezclada NPH/regular 70/30: 24 U antes del desayuno a las 7:00 y 12 U antes de la cena. Hoy tuvo trámites y no comió al mediodía. A las 14:00 presenta sudoración, temblor y confusión; glucosa capilar 48 mg/dL. Cr 0.9 mg/dL, no toma sulfonilureas y no hay abultamientos en sus sitios de inyección. Ayer su glucosa a las 3:00 fue de 132 mg/dL. ¿Cuál es la causa más probable de la hipoglucemia?', opts: ['Efecto Somogyi por exceso de la dosis de la cena', 'Acumulación de insulina por enfermedad renal crónica', 'Absorción errática por lipohipertrofia abdominal', 'Pico de la NPH matutina sin la comida del mediodía', 'Hipoglucemia por sulfonilurea de acción prolongada'], ans: 3,
      exp: 'La premezcla 70/30 lleva NPH, cuyo pico llega 4–10 horas después: la dosis de las 7:00 alcanza su máximo entre el mediodía y la tarde, y está pensada para cubrir la comida. Si la omite, esa insulina no tiene glucosa que manejar. Por eso las premezclas exigen horarios fijos de comida y dan más hipoglucemia que el basal-bolo.', why: ['El Somogyi es una hipoglucemia de madrugada por la dosis nocturna; su glucosa a las 3:00 fue de 132 mg/dL.', 'Con creatinina de 0.9 mg/dL no hay acumulación renal de insulina que explique este episodio.', 'La lipohipertrofia da glucosas erráticas, pero no hay abultamientos y el episodio coincide con la comida omitida.', '', 'No toma sulfonilureas; la hipoglucemia se explica por su propia insulina y la comida que omitió.'], ref: 'ADA 2025, sección 9' },
    { topic: 'insulina', subj: 'endo', id: 'insulina-22', dif: 2, stem: 'Mujer de 19 años, 60 kg, con 4 semanas de poliuria, polidipsia y pérdida de 5 kg. Glucosa 342 mg/dL, HbA1c 11.2 %, cetonuria +, pH 7.37, HCO₃ 22 mEq/L. Anticuerpos anti-GAD e IA-2 positivos. Está estable, tolera la vía oral y come normal. ¿Con qué esquema inicias su tratamiento?', opts: ['Glargina 15 U al día y lispro 5 U antes de cada comida', 'Glargina 10 U por la noche y titular +2 U cada 3 días', 'Metformina 850 mg dos veces al día y glargina 10 U', 'Lispro 10 U antes de cada comida, sin insulina basal', 'Premezcla 70/30, 30 U antes del desayuno'], ans: 0,
      exp: 'Diabetes tipo 1 (anti-GAD e IA-2 positivos, catabolismo, cetonuria) sin cetoacidosis: se inicia insulina intensiva desde el diagnóstico. La dosis total es de 0.4–1.0 U/kg/día; con 0.5 U/kg son 30 U: mitad basal (glargina 15 U) y mitad prandial repartida en 3 comidas (lispro 5 U antes de cada una), con corrección y titulación.', why: ['', 'Iniciar solo basal y titularla es la estrategia de la DM2; en la DM1 falta toda la insulina y se necesita basal-bolo desde el inicio.', 'La metformina no sustituye a la insulina en la DM1; el problema es la destrucción autoinmune de las células β, no la resistencia.', 'Sin insulina basal el hígado produce glucosa y cetonas entre comidas y de noche, y puede precipitar una cetoacidosis.', 'Una sola dosis de premezcla no cubre las 24 horas ni todas las comidas; en la DM1 se usa un esquema intensivo.'], ref: 'ADA 2025, sección 9' }
  ]
};
