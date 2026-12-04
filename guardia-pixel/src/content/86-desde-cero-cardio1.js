// “Entiéndelo desde cero” · Cardiología 1: SCA, SCC, valvulopatía aórtica, TEP, valvulopatía mitral e hipertensión pulmonar.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check?: { q, opts, a, why } }] }
// Una analogía por tema: tubería (SCA y SCC), puerta (válvulas aórtica y mitral), carretera (TEP e hipertensión pulmonar).
export default {
  facil: {
    sca: { title: 'Síndromes coronarios agudos desde cero', intro: 'Piensa en plomería: una tubería del corazón que se tapa de golpe. Al final vas a poder decir, con el ECG y la troponina, qué tipo de tapón es y qué tan rápido hay que destaparlo.',
      steps: [
        { h: '1. Una tubería que se tapa de golpe', html: `
<p>El corazón es un músculo que nunca descansa. Su sangre con oxígeno le llega por tuberías propias: las <b>arterias coronarias</b>.</p>
<p>Con los años, en la pared de esas tuberías se pega “sarro”: la <b>placa</b> de colesterol. Mientras está quieta, solo estrecha el paso. El problema agudo empieza cuando la placa <b>se rompe</b>: el cuerpo la trata como una herida y la cubre con un coágulo (<b>trombo</b>). Ese coágulo es el tapón.</p>
<ul><li><b>Tapón parcial</b>: pasa un hilito de sangre. El músculo sufre por falta de oxígeno (<b>isquemia</b>) y, si dura, puede morir una parte.</li>
<li><b>Tapón total</b>: no pasa nada. El músculo muere en todo su grosor, empezando en minutos (<b>infarto</b>).</li></ul>
<p>Todo el tema se reduce a dos preguntas: ¿el tapón es parcial o total? y ¿qué tan rápido hay que destapar? Por eso se dice <b>“tiempo es músculo”</b>.</p>`,
          check: { q: 'Un hombre tiene una placa coronaria desde hace años, sin molestias. Hoy llega con dolor intenso en reposo. ¿Qué cambió en su tubería?', opts: ['La placa creció poco a poco hasta cerrarla', 'La placa se rompió y se le formó un coágulo', 'La arteria se endureció más por la edad'], a: 1, why: 'Un síndrome coronario agudo empieza cuando la placa se rompe y encima se forma un coágulo que tapa de golpe. Por eso el tratamiento va contra el coágulo.' } },
        { h: '2. Tres nombres según el tapón', html: `
<p>Dos pruebas te dicen qué tapón hay:</p>
<ul><li>El <b>ECG</b> (electrocardiograma), que es inmediato. Si la tubería está <b>tapada del todo</b>, el músculo sufre en todo su grosor y un tramo del trazo, el <b>segmento ST</b>, <b>se eleva</b>. Si el tapón es parcial, el ST baja, la onda T (la última de cada latido) se invierte o el ECG sale normal.</li>
<li>La <b>troponina</b>: una proteína que vive dentro de las células del corazón. Cuando las células mueren, se sale a la sangre. Se mide dos veces, con una hora de diferencia, para ver si cambia.</li></ul>
<p>De ahí salen los tres nombres:</p>
<ul><li><b>IAMCEST</b> (infarto con elevación del ST): tapón <b>total</b>.</li>
<li><b>IAMSEST</b> (infarto sin elevación del ST): tapón parcial que ya mató músculo: <b>troponina alta</b>.</li>
<li><b>Angina inestable</b>: tapón parcial sin músculo muerto: <b>troponina normal</b>.</li></ul>
<p>Los dos últimos juntos son el <b>SCASEST</b> (síndrome coronario agudo sin elevación del ST).</p>`,
          check: { q: 'Mujer con dolor opresivo en reposo. En el ECG el ST baja en varias derivaciones y no se eleva en ninguna. La troponina sube entre las dos tomas. ¿Qué tiene?', opts: ['IAMCEST', 'Angina inestable', 'IAMSEST'], a: 2, why: 'Sin elevación del ST el tapón es parcial, y la troponina que sube indica que ya murió músculo: IAMSEST. Con troponina normal sería angina inestable.' } },
        { h: '3. El ECG te dice cuál tubería', html: `
<p>El ECG se toma en <b>10 minutos o menos</b> desde que llega el paciente. Cada derivación es un ángulo desde el que el ECG “mira” al corazón. Es <b>IAMCEST</b> si el ST se eleva en <b>2 o más derivaciones vecinas</b>.</p>
<p>Cada grupo de derivaciones mira una pared del corazón, y cada pared la riega una tubería:</p>
<ul><li><b>V1 a V4</b>: pared anterior → arteria <b>descendente anterior</b>.</li>
<li><b>DII, DIII y aVF</b>: pared inferior → <b>coronaria derecha</b> (casi siempre).</li>
<li><b>DI, aVL, V5 y V6</b>: pared lateral → arteria <b>circunfleja</b>.</li></ul>
<p>Con un ECG así ya puedes actuar. <b>No esperes la troponina</b>: tarda en subir y, mientras, se muere músculo.</p>
<p class="small muted">Truco: “inferior es derecha”. Si el primer ECG no es claro y el dolor sigue, repítelo cada 15 a 30 minutos.</p>`,
          check: { q: 'Hombre de 58 años con dolor de pecho desde hace 1 hora. ECG: ST elevado en DII, DIII y aVF. ¿Qué arteria se tapó con más probabilidad?', opts: ['La coronaria derecha', 'La descendente anterior', 'La circunfleja'], a: 0, why: 'DII, DIII y aVF miran la pared inferior, que casi siempre riega la coronaria derecha. La descendente anterior se ve en V1 a V4.' } },
        { h: '4. Los primeros minutos: qué das y qué no', html: `
<p>Mientras se decide cómo destapar la tubería:</p>
<ul><li><b>Aspirina masticada</b> (150–300 mg) a <b>todos</b>, salvo alergia verdadera. El tapón se arma con plaquetas y la aspirina evita que se sigan pegando.</li>
<li><b>Oxígeno</b> solo si la saturación es <b>menor de 90%</b>.</li>
<li><b>Nitroglicerina</b> bajo la lengua para el dolor. Dilata las venas, así que regresa menos sangre al corazón. No se da con presión sistólica menor de 90, si tomó sildenafil en las últimas 24 h o si hay <b>infarto del ventrículo derecho</b>.</li>
<li><b>Morfina</b> solo si el dolor es intenso y no cede.</li></ul>
<p>¿Por qué el ventrículo derecho? La coronaria derecha riega la pared inferior y también al ventrículo derecho. Si se infarta, queda como una bomba débil que solo empuja si llega bien lleno. La nitroglicerina o un diurético como la furosemida le quitan ese llenado y la presión se desploma. Sospéchalo en un <b>infarto inferior con hipotensión, venas del cuello hinchadas y pulmones limpios</b>. Se trata con <b>líquidos intravenosos</b>.</p>`,
          check: { q: 'Infarto inferior. Presión 80/50, venas del cuello hinchadas y pulmones sin estertores. ¿Qué indicas?', opts: ['Nitroglicerina bajo la lengua', 'Solución salina intravenosa', 'Furosemida intravenosa'], a: 1, why: 'Es un infarto del ventrículo derecho: necesita llenado para seguir empujando sangre. La nitroglicerina y la furosemida se lo quitan y hunden la presión.' } },
        { h: '5. IAMCEST: destapar ya', html: `
<p>ST elevado y síntomas de <b>menos de 12 horas</b>: hay que abrir la tubería (<b>reperfundir</b>). Hay dos formas:</p>
<ul><li><b>ICP primaria</b> (intervención coronaria percutánea): es el plomero con su sonda. Un catéter entra por la arteria de la muñeca o de la ingle, llega al tapón, lo abre con un globo y deja un tubito de malla, el <b>stent</b>. Es lo mejor si se puede hacer en <b>120 minutos o menos</b> desde el diagnóstico.</li>
<li><b>Fibrinólisis</b>: es el líquido destapacaños. Un fármaco por la vena (tenecteplasa) que disuelve el coágulo. Se usa cuando la ICP no llega en 120 minutos, y se aplica en <b>10 minutos o menos</b>. Después, el paciente se traslada a un hospital con ICP.</li></ul>
<p>El destapacaños disuelve coágulos en todo el cuerpo. Por eso está contraindicado si hay alto riesgo de sangrar: hemorragia cerebral previa, cirugía mayor o sangrado digestivo en el último mes, o sospecha de disección de aorta.</p>`,
          check: { q: 'Clínica rural: 2 horas de dolor y ST elevado de V1 a V4. El hospital con ICP más cercano está a 3 horas. No hay contraindicaciones. ¿Qué haces?', opts: ['Fibrinólisis ahora y después traslado', 'Traslado directo para ICP primaria', 'Aspirina y esperar la troponina'], a: 0, why: 'La ICP solo es mejor si se logra en 120 minutos o menos. Si no llega a tiempo, se disuelve el coágulo con fibrinólisis en 10 minutos y luego se traslada.' } },
        { h: '6. SCASEST: aquí no va el destapacaños', html: `
<p>En el SCASEST el tapón es <b>parcial</b> y está hecho sobre todo de <b>plaquetas</b>. La fibrinólisis no lo mejora y solo aumenta el sangrado: <b>nunca</b> se usa.</p>
<p>Lo que sí se hace es frenar el tapón con <b>antiagregantes</b> (fármacos que impiden que las plaquetas se peguen, empezando por la aspirina) y un <b>anticoagulante</b> (heparina). Después se decide <b>cuándo</b> va a <b>cateterismo</b> (ver las coronarias con contraste y, si hace falta, poner un stent), según el riesgo:</p>
<ul><li><b>Inmediato (menos de 2 h)</b>: paciente inestable. Choque, dolor que no cede, arritmias graves o insuficiencia cardiaca aguda.</li>
<li><b>Temprano (menos de 24 h)</b>: alto riesgo. <b>IAMSEST confirmado</b>, cambios del ST o puntaje GRACE (una escala de riesgo) mayor de 140.</li>
<li><b>Selectivo</b>: bajo riesgo. Primero una prueba que busque isquemia.</li></ul>
<p>Al alta, todo síndrome coronario agudo lleva <b>doble antiagregación por 12 meses</b> (aspirina + ticagrelor, prasugrel o clopidogrel) y <b>estatina de alta intensidad</b>.</p>`,
          check: { q: 'Hombre estable y ya sin dolor. ECG con ondas T invertidas y troponina que subió en la segunda toma. ¿Cuándo va a cateterismo?', opts: ['En menos de 2 horas', 'Solo tras una prueba de isquemia', 'En menos de 24 horas'], a: 2, why: 'Es un IAMSEST confirmado y estable: alto riesgo, cateterismo en menos de 24 horas. El inmediato es para el inestable y el selectivo para el de bajo riesgo.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Dolor típico + ST elevado → <b>reperfundir sin esperar la troponina</b>. <b>ICP primaria</b> si se logra en ≤120 min; si no, <b>fibrinólisis en ≤10 min</b> y traslado.</li>
<li>IAMSEST estable con troponina positiva → <b>coronariografía (cateterismo) en menos de 24 h</b>.</li>
<li><b>Aspirina</b> a todos. Oxígeno solo con saturación menor de 90%.</li>
<li>ST que <b>baja de V1 a V3</b> con onda R alta → infarto de la pared <b>posterior</b>: se confirma con V7 a V9, derivaciones que se ponen en la espalda.</li>
<li>Al alta: <b>doble antiagregación 12 meses</b> y estatina de alta intensidad.</li></ul>
<p><b>Trampas clásicas</b>: “fibrinólisis” en un SCASEST siempre es incorrecta. Y en un infarto inferior con hipotensión, “nitroglicerina” o “furosemida” son la trampa: piensa en el ventrículo derecho, pide <b>V4R</b> (una derivación colocada del lado derecho del pecho) y da líquidos.</p>`,
          check: { q: 'Dolor típico de 40 minutos y ST elevado de V1 a V4, en un hospital con ICP disponible. El laboratorio tarda 1 hora en reportar la troponina. ¿Qué haces?', opts: ['Pasarlo a ICP primaria de inmediato', 'Esperar la troponina para confirmar', 'Fibrinólisis y repetir el ECG'], a: 0, why: 'El ECG basta para diagnosticar IAMCEST. Esperar la troponina solo retrasa abrir la arteria, y cada minuto se pierde músculo.' } }
      ] },

    scc: { title: 'Síndromes coronarios crónicos desde cero', intro: 'Piensa en una tubería con sarro que solo falla cuando abres todas las llaves. Al final vas a poder explicar por qué la angina aparece con el esfuerzo, elegir el estudio correcto y separar los fármacos que alargan la vida de los que solo quitan el dolor.',
      steps: [
        { h: '1. Una tubería estrecha que solo falla cuando pides más', html: `
<p>El músculo del corazón recibe su sangre por las <b>arterias coronarias</b>: son sus tuberías. Con los años se les pega “sarro” en la pared: la <b>placa</b> de colesterol.</p>
<p>Aquí la placa es <b>estable</b>: no se rompe, solo <b>estrecha</b> el tubo. Es como una casa con la tubería llena de sarro: si abres una llave, el chorro alcanza; si abres todas a la vez, ya no.</p>
<ul><li><b>En reposo</b> el corazón pide poco y la sangre que pasa alcanza. No duele.</li>
<li><b>Con el esfuerzo</b> pide más oxígeno, pero el tubo estrecho no deja pasar más. Falta oxígeno (<b>isquemia</b>) y duele: eso es la <b>angina</b>.</li>
<li><b>Al descansar</b> la demanda baja y el dolor se quita en minutos.</li></ul>
<p>Angina estable = <b>la demanda de oxígeno supera al aporte</b>. Suele aparecer cuando la placa tapa <b>70% o más</b> del tubo.</p>`,
          check: { q: 'Señor de 62 años: opresión en el pecho al subir dos pisos, que se le quita con 3 minutos de reposo. ¿Por qué se le quita?', opts: ['El coágulo de la arteria se disuelve solo', 'Su corazón pide menos y el flujo ya alcanza', 'La placa se encoge cuando deja de moverse'], a: 1, why: 'La placa sigue igual de estrecha; lo que cambia es la demanda. En reposo el corazón necesita menos oxígeno y lo que pasa por el tubo vuelve a ser suficiente.' } },
        { h: '2. Qué sube la demanda del corazón', html: `
<p>El corazón gasta más oxígeno cuando:</p>
<ul><li>late <b>más rápido</b>: la <b>frecuencia cardiaca</b> es lo que más pesa;</li>
<li>se contrae <b>con más fuerza</b> (contractilidad);</li>
<li>su pared está <b>más tensa</b>, porque le llega más sangre a llenarlo (<b>precarga</b>) o porque empuja contra más presión (<b>poscarga</b>).</li></ul>
<p>Y un detalle del aporte: las tuberías del ventrículo izquierdo riegan en <b>diástole</b>, cuando el músculo está relajado. En sístole el propio músculo las aprieta.</p>
<p>Por eso la <b>taquicardia</b> es doble golpe: sube el consumo de oxígeno y acorta la diástole, que es el rato en que la tubería riega.</p>
<p>La placa no cambia de un día a otro. Lo que cambia es la demanda (ejercicio, fiebre, coraje) o el aporte (con anemia la sangre lleva menos oxígeno).</p>
<p class="small muted">Guarda esta lista: los fármacos que quitan la angina atacan justo estos puntos.</p>`,
          check: { q: 'Paciente con angina estable: cuando tiene fiebre y su pulso sube a 120, la angina le aparece con esfuerzos mínimos. ¿Por qué la taquicardia lo empeora?', opts: ['Gasta más oxígeno y acorta la diástole', 'Rompe la placa y forma un coágulo encima', 'Baja la presión y las coronarias se cierran'], a: 0, why: 'Latir más rápido gasta más oxígeno y deja menos tiempo de diástole, que es cuando las coronarias riegan al ventrículo izquierdo. Sube la demanda y baja el aporte a la vez.' } },
        { h: '3. ¿Es angina? Tres datos', html: `
<p>La <b>angina típica</b> cumple <b>3 de 3</b>:</p>
<ul><li>molestia <b>opresiva detrás del esternón</b>;</li>
<li>la provoca el <b>esfuerzo</b> o el estrés emocional;</li>
<li>se quita en <b>minutos</b> con reposo o nitroglicerina.</li></ul>
<p>Con 2 de 3 es <b>atípica</b>. Con 1 o ninguno es dolor <b>no anginoso</b>.</p>
<p>Hay dos anginas en las que el problema no es el sarro:</p>
<ul><li><b>Vasoespástica (de Prinzmetal)</b>: la tubería se cierra sola por un espasmo. Duele <b>en reposo y de madrugada</b>, en fumadores o con cocaína, y durante el dolor el segmento ST del ECG <b>se eleva</b> unos minutos. Se trata con un <b>calcioantagonista</b> (fármaco que relaja la pared de las arterias) y nitratos. Evita el propranolol, un betabloqueador no selectivo: apaga también el receptor que dilata las arterias y deja sin freno al que las cierra. El espasmo empeora.</li>
<li><b>Microvascular</b>: hay angina, pero las coronarias grandes no tienen obstrucción. Fallan los vasos pequeños. Es más frecuente en mujeres.</li></ul>`,
          check: { q: 'Mujer de 44 años, fumadora. Dolor de pecho en reposo a las 5 a. m.; el ECG durante el dolor muestra ST elevado que se normaliza solo. ¿Qué fármaco evitas?', opts: ['Amlodipino', 'Nitroglicerina', 'Propranolol'], a: 2, why: 'Es angina vasoespástica: la arteria se cierra por espasmo. El propranolol bloquea el receptor que la dilata y el espasmo empeora; se trata con calcioantagonista y nitratos.' } },
        { h: '4. ¿Qué estudio pido? Ver el tubo o abrir las llaves', html: `
<p>Hay dos formas de buscar la enfermedad:</p>
<ul><li><b>Ver el tubo</b> (anatomía): la <b>angiotomografía coronaria</b> dibuja la placa y cuánto estrecha. Si sale normal, prácticamente la descarta.</li>
<li><b>Abrir las llaves</b> (función): una <b>prueba de estrés con imagen</b> (ecocardiograma de estrés, gammagrama o resonancia). Se sube la demanda con ejercicio o con un fármaco y se ve qué zona se queda sin riego.</li></ul>
<p>Se elige según la probabilidad de enfermedad, que se calcula con edad, sexo, tipo de dolor y factores de riesgo:</p>
<ul><li><b>Muy baja (≤5%)</b>: no se piden más pruebas.</li>
<li><b>Baja a moderada</b>: <b>angiotomografía coronaria</b>.</li>
<li><b>Moderada a alta</b>: prueba de estrés con imagen.</li>
<li><b>Muy alta</b>: coronariografía (cateterismo).</li></ul>
<p>La prueba de esfuerzo solo con ECG es menos sensible y <b>no sirve</b> si el ECG en reposo ya está alterado (bloqueo de rama izquierda, marcapasos, digoxina). Si el paciente no puede caminar, el estrés se hace <b>con fármaco</b> (dobutamina o un vasodilatador).</p>`,
          check: { q: 'Mujer de 70 años con angina de esfuerzo y artrosis grave de rodillas: no puede caminar en la banda. Probabilidad moderada a alta. ¿Qué estudio pides?', opts: ['Prueba de esfuerzo en banda con ECG', 'Ecocardiograma de estrés con dobutamina', 'Radiografía de tórax y ECG en reposo'], a: 1, why: 'Necesita una prueba funcional, pero no puede hacer ejercicio: el estrés se provoca con un fármaco. La dobutamina acelera el corazón y sube la demanda igual que el esfuerzo.' } },
        { h: '5. Tratamiento: vivir más y que no duela', html: `
<p>Son dos metas distintas, con fármacos distintos.</p>
<p><b>Para vivir más</b> (evitar que el sarro se rompa y cause un infarto):</p>
<ul><li><b>Aspirina</b> en dosis baja: impide que las plaquetas formen un coágulo.</li>
<li><b>Estatina de alta intensidad</b>: baja el colesterol LDL (meta: <b>menos de 55 mg/dL</b>) y estabiliza la placa.</li>
<li><b>IECA</b> (como enalapril) si además hay hipertensión, diabetes, enfermedad renal o un ventrículo que bombea poco.</li></ul>
<p><b>Para que no duela</b> (bajar la demanda):</p>
<ul><li><b>Betabloqueador</b>: baja la frecuencia y la fuerza, y alarga la diástole.</li>
<li><b>Calcioantagonista</b>: dilata las arterias; el corazón empuja contra menos presión.</li>
<li><b>Nitroglicerina</b> bajo la lengua, de rescate: dilata las venas y baja la precarga.</li></ul>
<p>La primera línea es betabloqueador, calcioantagonista o los dos. Estos fármacos quitan el dolor, pero <b>no reducen infartos ni muertes</b>.</p>
<p class="small muted">Mnemotecnia: pronóstico “A-E-I” (Aspirina, Estatina, IECA) · síntomas “B-C-N” (Betabloqueador, Calcioantagonista, Nitratos).</p>`,
          check: { q: 'Paciente con angina estable, ya sin dolor con metoprolol. ¿Cuál de estos fármacos le reduce el riesgo de infarto?', opts: ['Nitrato de acción prolongada', 'Amlodipino en dosis alta', 'Atorvastatina en dosis alta'], a: 2, why: 'Los antianginosos solo quitan el dolor. La estatina baja el LDL y estabiliza la placa: es lo que evita que se rompa y cause un infarto.' } },
        { h: '6. ¿Cuándo destapar o poner un puente?', html: `
<p><b>Revascularizar</b> es devolver el flujo. Hay dos maneras:</p>
<ul><li><b>ICP con stent</b> (intervención coronaria percutánea): por un catéter se abre la placa con un globo y se deja un tubito de malla.</li>
<li><b>Cirugía de puentes</b>: se conecta un tubo nuevo (como la arteria mamaria) que rodea la parte estrecha.</li></ul>
<p>Se hace por dos razones:</p>
<ul><li><b>Por síntomas</b>: la angina sigue a pesar del mejor tratamiento con fármacos.</li>
<li><b>Para vivir más</b>: lesión del <b>tronco</b> (la tubería principal izquierda, de donde salen las demás) <b>mayor de 50%</b>; enfermedad de <b>3 vasos</b> con mucha isquemia; o un ventrículo debilitado por isquemia, con <b>FEVI de 35% o menos</b> (la FEVI es el porcentaje de sangre que expulsa en cada latido). En este último caso ayuda la cirugía, no el stent.</li></ul>
<p>Fuera de esos casos, en un paciente estable, revascularizar de rutina <b>no reduce</b> infartos ni muertes: solo mejora la angina (estudio ISCHEMIA).</p>
<p>¿Stent o cirugía? La cirugía se prefiere en <b>diabéticos con varios vasos</b> y en la lesión compleja del tronco.</p>`,
          check: { q: 'Hombre con angina controlada con fármacos. Lesión de 70% en la circunfleja, sin lesión de tronco y con FEVI de 60%. ¿Qué sigue?', opts: ['Seguir con el tratamiento médico', 'ICP con stent para evitar un infarto', 'Cirugía de puentes por la lesión'], a: 0, why: 'Está estable, sin síntomas y sin anatomía de alto riesgo. En ese escenario abrir la arteria no reduce infartos ni muertes (ISCHEMIA); se reserva para cuando la angina no cede.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Angina con ECG normal y probabilidad baja a moderada → <b>angiotomografía coronaria</b>.</li>
<li>ECG en reposo alterado (bloqueo de rama izquierda, marcapasos, digoxina) → <b>prueba con imagen</b>. No puede caminar → <b>estrés con fármaco</b>.</li>
<li>“¿Qué fármaco mejora el pronóstico?” → <b>estatina</b>, aspirina o IECA. Nunca un antianginoso.</li>
<li>Lesión de <b>tronco mayor de 50%</b> o diabético con varios vasos → <b>revascularizar</b>, con cirugía. Estable y controlado sin lesión de tronco → tratamiento médico.</li>
<li>Fumadora con dolor de madrugada y ST elevado transitorio → <b>angina vasoespástica</b>: calcioantagonista.</li></ul>
<p><b>Trampa clásica</b>: betabloqueador + <b>verapamilo o diltiazem</b>. Son calcioantagonistas que también frenan el corazón; junto con el betabloqueador causan bradicardia y bloqueo auriculoventricular. Si hacen falta dos, el betabloqueador se combina con <b>amlodipino</b>. Y nunca nitratos si tomó sildenafil en las últimas 24 h.</p>`,
          check: { q: 'Paciente que sigue con angina a pesar de metoprolol en buena dosis; su frecuencia es de 58. ¿Qué antianginoso agregas?', opts: ['Verapamilo', 'Amlodipino', 'Diltiazem'], a: 1, why: 'El amlodipino dilata las arterias sin frenar el corazón. Verapamilo y diltiazem bajan la frecuencia y la conducción: sumados al betabloqueador causan bradicardia y bloqueo.' } }
      ] },

    aortica: { title: 'Valvulopatía aórtica desde cero', intro: 'La válvula aórtica es la puerta de salida del corazón. Al final vas a poder explicar qué pasa cuando no abre (estenosis) y cuando no cierra (insuficiencia), reconocer cada una por su soplo y su pulso, y decir cuándo se opera.',
      steps: [
        { h: '1. La puerta de salida del corazón', html: `
<p>El <b>ventrículo izquierdo</b> es un cuarto que en cada latido se vacía hacia la <b>aorta</b>. Tiene una sola puerta de salida: la <b>válvula aórtica</b>.</p>
<ul><li>En <b>sístole</b> (el ventrículo se contrae) la puerta <b>se abre</b> de par en par y la sangre sale.</li>
<li>En <b>diástole</b> (el ventrículo se relaja y se llena) la puerta <b>se cierra</b> para que la sangre no se regrese.</li></ul>
<p>Puede fallar de dos maneras:</p>
<ul><li><b>Estenosis</b>: la puerta está atorada y <b>apenas abre</b>. El ventrículo tiene que empujar mucho más fuerte: carga <b>presión</b> de más.</li>
<li><b>Insuficiencia</b>: la puerta <b>no cierra</b>. Parte de lo que salió se regresa y el ventrículo carga <b>volumen</b> de más.</li></ul>
<p>El momento del soplo te dice cuál es. Si suena cuando la puerta debería estar <b>abierta</b> (sístole), es estenosis. Si suena cuando debería estar <b>cerrada</b> (diástole), es insuficiencia.</p>`,
          check: { q: 'Escuchas un soplo aórtico mientras el ventrículo izquierdo está relajado y llenándose. ¿Qué le pasa a la válvula?', opts: ['No abre bien: estenosis', 'Abre y cierra bien: es normal', 'No cierra bien: insuficiencia'], a: 2, why: 'Mientras el ventrículo se llena es diástole, y ahí la válvula aórtica debería estar sellada. Un soplo en ese momento es sangre que se regresa: insuficiencia.' } },
        { h: '2. Estenosis: la puerta que apenas abre', html: `
<p><b>Por qué se atora</b>:</p>
<ul><li><b>Calcificación por la edad</b> (después de los 65–70 años): la causa más común. Las valvas (las hojas de la puerta) se llenan de calcio y se ponen rígidas, como bisagras oxidadas.</li>
<li><b>Válvula bicúspide</b>: se nace con 2 valvas en lugar de 3 y se desgasta antes. Piénsala en <b>menores de 65 años</b>.</li></ul>
<p><b>Qué le hace al ventrículo</b>: para sacar la sangre por una rendija empuja muy fuerte. Como todo músculo que carga peso, <b>engruesa su pared</b> (hipertrofia concéntrica).</p>
<p><b>Qué encuentras al explorar</b>:</p>
<ul><li><b>Soplo sistólico</b> rudo en el foco aórtico que se irradia a las <b>carótidas</b>: es la sangre saliendo a chorro por la rendija.</li>
<li><b>Pulso débil y que tarda en subir</b> (<i>parvus et tardus</i>): la sangre sale poca y despacio.</li>
<li><b>Segundo ruido apagado</b>: una puerta rígida ya no “azota” al cerrar.</li></ul>
<p class="small muted">La gravedad no la marca qué tan fuerte suena, sino que el soplo alcance su máximo cada vez más tarde.</p>`,
          check: { q: 'Hombre de 78 años con soplo sistólico rudo que se irradia al cuello. ¿Cómo esperas encontrar su pulso carotídeo?', opts: ['Débil y que tarda en subir', 'Amplio y que golpea fuerte', 'Normal, pero muy irregular'], a: 0, why: 'Por la rendija la sangre sale poca y lenta, así que el pulso llega pequeño y tardío (parvus et tardus). El pulso amplio y saltón es de la insuficiencia.' } },
        { h: '3. Los tres síntomas de la estenosis: ASI', html: `
<p>La puerta estrecha es un <b>orificio fijo</b>: aunque el cuerpo pida más sangre, por ahí no pasa más. De eso salen los tres síntomas, que se recuerdan con <b>ASI</b>:</p>
<ul><li><b>A</b>ngina: el músculo engrosado gasta más oxígeno y aprieta sus propios vasos. Duele <b>aunque las coronarias estén sanas</b>.</li>
<li><b>S</b>íncope de esfuerzo: con el ejercicio los vasos del cuerpo se dilatan, pero el corazón no logra sacar más sangre. La presión cae, al cerebro le llega poco y el paciente se desmaya.</li>
<li><b>I</b>nsuficiencia cardiaca: el ventrículo ya no puede, la presión se regresa a los pulmones y falta el aire.</li></ul>
<p>Sin tratamiento, la supervivencia media es de <b>5, 3 y 2 años</b>, en ese orden.</p>
<p>La regla que sale de aquí: <b>estenosis grave + cualquier síntoma = intervenir</b>.</p>`,
          check: { q: 'Paciente con estenosis aórtica grave que se desmaya al subir escaleras. ¿Cuál es la explicación?', opts: ['Un coágulo de la válvula viajó a su cerebro', 'El orificio fijo no deja salir más sangre', 'El esfuerzo le sube demasiado la presión'], a: 1, why: 'En el ejercicio los vasos del cuerpo se dilatan y haría falta bombear más sangre, pero el orificio fijo no lo permite: la presión cae y al cerebro le llega poca sangre.' } },
        { h: '4. Estenosis: medirla y cambiar la puerta', html: `
<p>El <b>ecocardiograma</b> confirma y mide. Los números de la estenosis <b>grave</b> (“4, 40, 1”):</p>
<ul><li>velocidad del chorro <b>≥4 m/s</b>;</li>
<li>gradiente medio (la diferencia de presión entre los dos lados de la puerta) <b>≥40 mmHg</b>;</li>
<li>área de la válvula <b>≤1 cm²</b>.</li></ul>
<p><b>Ningún fármaco</b> abre la puerta: hay que cambiarla. Se interviene si es grave y:</p>
<ul><li>hay <b>síntomas</b>, cualquiera; o</li>
<li>no hay síntomas, pero el ventrículo ya falla: <b>FEVI menor de 50%</b> (la FEVI es el porcentaje de sangre que expulsa en cada latido).</li></ul>
<p>Hay dos maneras de cambiarla:</p>
<ul><li><b>TAVI</b>: una prótesis que se coloca por catéter desde la arteria femoral, sin abrir el tórax. Para pacientes <b>mayores</b> (desde los 70 años en la guía europea) o de alto riesgo quirúrgico.</li>
<li><b>Cirugía</b>: para jóvenes de bajo riesgo o con válvula bicúspide.</li></ul>`,
          check: { q: 'Mujer de 82 años, frágil, con estenosis aórtica grave (chorro de 4.5 m/s) y falta de aire al caminar. ¿Qué le ofreces?', opts: ['Vigilancia con eco cada año', 'Diurético y nitratos a largo plazo', 'Cambio valvular por catéter (TAVI)'], a: 2, why: 'Grave y con síntomas significa intervenir; ningún fármaco abre la válvula. Por su edad y fragilidad, la prótesis por catéter es mejor opción que la cirugía abierta.' } },
        { h: '5. Insuficiencia: la puerta que no cierra', html: `
<p>En diástole la puerta debería sellar. Si no cierra, parte de la sangre que ya había salido a la aorta <b>se regresa</b> al ventrículo.</p>
<p><b>Por qué no cierra</b>:</p>
<ul><li>Se dañaron las valvas: válvula bicúspide, fiebre reumática o endocarditis (infección de la válvula).</li>
<li>Se ensanchó el marco de la puerta, que es la raíz de la aorta: hipertensión, síndrome de Marfan o disección (un desgarro de su pared).</li></ul>
<p><b>Qué le hace al ventrículo</b>: en cada latido recibe la sangre normal más la que se regresó. Para alojarla <b>se dilata</b> y expulsa un volumen enorme.</p>
<p><b>Qué encuentras</b>:</p>
<ul><li><b>Sistólica alta y diastólica baja</b>: sale mucha sangre de golpe y luego se fuga hacia atrás. La diferencia entre las dos (presión de pulso) es <b>amplia</b>.</li>
<li><b>Pulsos saltones</b>: pulso que golpea y se va (“martillo de agua”), cabeceo con cada latido, pulso visible en las uñas.</li>
<li><b>Soplo diastólico</b> en el borde izquierdo del esternón; se oye mejor con el paciente sentado e inclinado hacia delante.</li></ul>`,
          check: { q: 'Hombre con síndrome de Marfan, presión de 160/40 y cabeceo con cada latido. ¿Qué soplo esperas?', opts: ['Sistólico rudo que irradia a carótidas', 'Diastólico en el borde esternal izquierdo', 'Sistólico en la punta que irradia a la axila'], a: 1, why: 'Presión de pulso amplia y pulsos saltones indican que la sangre se regresa de la aorta en diástole: insuficiencia aórtica, con soplo diastólico.' } },
        { h: '6. Insuficiencia: crónica o aguda, y cuándo se opera', html: `
<p><b>Crónica</b>: el daño es lento y el ventrículo tiene años para dilatarse y adaptarse. Se opera si es grave y:</p>
<ul><li>hay <b>síntomas</b>; o</li>
<li>no hay síntomas, pero el ventrículo empieza a fallar: <b>FEVI de 50% o menos</b>, o está muy dilatado (diámetro al final de la sístole <b>mayor de 50 mm</b>).</li></ul>
<p>La hipertensión se trata con vasodilatadores (IECA, amlodipino). Evita los que frenan el corazón, como los betabloqueadores: una diástole más larga da más tiempo para que la sangre se regrese.</p>
<p><b>Aguda</b>: la puerta se rompe de golpe por una <b>endocarditis</b> o una <b>disección de aorta</b>. El ventrículo no tuvo tiempo de dilatarse: su presión sube de inmediato y se regresa al pulmón. Hay <b>edema pulmonar y choque</b>, con soplo corto y <b>sin</b> pulsos saltones. Es <b>cirugía urgente</b>.</p>
<p class="small muted">En la aguda está contraindicado el balón de contrapulsación: se infla dentro de la aorta en diástole y empuja más sangre hacia atrás.</p>`,
          check: { q: 'Joven con endocarditis de la válvula aórtica. De pronto: edema pulmonar, presión de 85/40 y un soplo diastólico corto. ¿Qué necesita?', opts: ['Cirugía valvular urgente', 'Balón de contrapulsación', 'Betabloqueador intravenoso'], a: 0, why: 'Es insuficiencia aórtica aguda: el ventrículo no se adaptó y solo se resuelve cambiando la válvula. El balón aumenta el reflujo y el betabloqueador alarga la diástole: los dos lo empeoran.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Adulto mayor con angina, síncope o disnea de esfuerzo + soplo sistólico que irradia a carótidas + pulso débil y tardío → <b>estenosis aórtica grave: intervenir</b> (TAVI si es mayor o frágil).</li>
<li>Estenosis grave en el eco: <b>≥4 m/s, ≥40 mmHg, ≤1 cm²</b>.</li>
<li>Estenosis aórtica en menor de 65 años → <b>válvula bicúspide</b>.</li>
<li>Soplo diastólico + presión de pulso amplia → <b>insuficiencia aórtica crónica</b>. Sin síntomas se opera con <b>FEVI ≤50%</b> o diámetro telesistólico (al final de la sístole) mayor de 50 mm.</li>
<li>Endocarditis o disección + edema pulmonar súbito → <b>insuficiencia aórtica aguda: cirugía urgente</b>.</li></ul>
<p><b>Trampa clásica</b>: dar <b>nitroglicerina</b> a un paciente con estenosis aórtica grave y dolor de pecho. Su ventrículo engrosado solo logra empujar si llega bien lleno. La nitroglicerina dilata las venas, le quita ese llenado y la presión se desploma.</p>`,
          check: { q: 'Paciente con estenosis aórtica grave y dolor de pecho; presión de 100/70. Alguien indica nitroglicerina bajo la lengua. ¿Qué riesgo corre?', opts: ['Crisis hipertensiva', 'Bradicardia extrema', 'Hipotensión grave'], a: 2, why: 'El ventrículo engrosado y rígido depende de llegar bien lleno (precarga). La nitroglicerina dilata las venas, baja ese llenado y la presión se desploma.' } }
      ] },

    tep: { title: 'Tromboembolia pulmonar desde cero', intro: 'Piensa en un tráiler atravesado en la única carretera que cruza el pulmón. Al final vas a poder decidir qué estudio pedir según la probabilidad y a quién solo anticoagular y a quién trombolizar.',
      steps: [
        { h: '1. Un tráiler atravesado en la carretera del pulmón', html: `
<p>Imagina la sangre como coches en una carretera de <b>un solo sentido</b>. Regresan del cuerpo por las venas y llegan al <b>lado derecho</b> del corazón. Cruzan el <b>pulmón</b>, donde cargan oxígeno. Llegan al <b>lado izquierdo</b>, que los reparte al cuerpo. No hay otra ruta: todos pasan por el pulmón.</p>
<p>La <b>tromboembolia pulmonar (TEP)</b> es un tráiler atravesado en esa carretera: un <b>coágulo</b> que se formó en una vena, casi siempre de la pierna, se suelta, viaja y se atora en la <b>arteria pulmonar</b>.</p>
<p>Pasan tres cosas:</p>
<ul><li><b>Atrás</b> se hace la fila: el <b>ventrículo derecho</b>, que empuja ese tráfico, se llena y se dilata.</li>
<li><b>Adelante</b> llegan pocos coches: al ventrículo izquierdo le llega poca sangre y puede caer la presión.</li>
<li><b>En el pulmón</b> quedan zonas con aire pero sin sangre: baja el oxígeno.</li></ul>
<p>Lo que mata en un TEP es la <b>falla del ventrículo derecho</b>.</p>`,
          check: { q: 'Paciente con un TEP grande y presión de 80/50. ¿Por qué cae su presión arterial?', opts: ['Al ventrículo izquierdo le llega poca sangre', 'El coágulo viajó del pulmón hasta el cerebro', 'El pulmón dejó de mandar oxígeno al corazón'], a: 0, why: 'El coágulo bloquea el paso por el pulmón: la sangre se acumula antes, en el ventrículo derecho, y al izquierdo le llega poca que bombear. Es un choque por obstrucción.' } },
        { h: '2. De dónde sale el coágulo', html: `
<p>El tráiler casi siempre viene de una <b>trombosis venosa profunda (TVP)</b>: un coágulo en las venas profundas de la pierna. La pista es una <b>pantorrilla hinchada y dolorosa</b>, de un solo lado.</p>
<p>Un coágulo se forma dentro de una vena por tres razones (la <b>tríada de Virchow</b>):</p>
<ul><li><b>La sangre se estanca</b>: reposo en cama, yeso, vuelos o viajes largos.</li>
<li><b>Se daña la pared de la vena</b>: cirugía (sobre todo de cadera o rodilla) y trauma.</li>
<li><b>La sangre coagula de más</b>: cáncer, embarazo y puerperio, anticonceptivos con estrógenos, trombofilias (defectos hereditarios de la coagulación).</li></ul>
<p>En el examen estas pistas vienen en la primera línea del caso: “posoperada de cadera”, “regresó de un vuelo de 14 horas”, “toma anticonceptivos”. Si además hay <b>falta de aire súbita</b>, piensa en TEP.</p>
<p class="small muted">Haber tenido antes una TVP o un TEP también cuenta como factor de riesgo.</p>`,
          check: { q: 'Mujer de 36 años que regresó ayer de un vuelo de 14 horas y toma anticonceptivos con estrógenos. ¿Qué partes de la tríada de Virchow tiene?', opts: ['Daño de la vena y sangre estancada', 'Daño de la vena y sangre que coagula de más', 'Sangre estancada y sangre que coagula de más'], a: 2, why: 'El vuelo largo la tuvo inmóvil (estasis) y los estrógenos hacen que la sangre coagule de más. No tuvo cirugía ni trauma que dañaran la pared de la vena.' } },
        { h: '3. Qué siente el paciente y por qué', html: `
<p>Cada síntoma sale del tráiler atravesado:</p>
<ul><li><b>Falta de aire súbita</b> (lo más común) y respiración rápida. Hay alvéolos con aire a los que ya no llega sangre, y la sangre se desvía a las zonas sanas, que reciben más de la que pueden oxigenar: baja el oxígeno (<b>hipoxemia</b>).</li>
<li>Al respirar rápido se elimina CO₂ de más: la gasometría muestra <b>alcalosis respiratoria</b>.</li>
<li><b>Taquicardia</b>: el corazón intenta compensar que pasa poca sangre.</li>
<li><b>Dolor al respirar hondo</b> y a veces tos con sangre.</li>
<li><b>Desmayo o choque</b> si el tráiler es enorme y casi no pasa sangre al lado izquierdo.</li></ul>
<p>Los estudios básicos orientan, pero no confirman:</p>
<ul><li><b>ECG</b>: lo más frecuente es <b>taquicardia sinusal</b>. El patrón S1Q3T3 es famoso, pero poco común.</li>
<li><b>Radiografía de tórax</b>: casi siempre <b>normal</b>. Mucha falta de aire con una radiografía limpia es una pista.</li></ul>`,
          check: { q: 'Posoperado de cadera con falta de aire súbita y respiración de 30 por minuto. Sospechas TEP. ¿Qué esperas en la gasometría?', opts: ['Hipoxemia con acidosis respiratoria', 'Hipoxemia con alcalosis respiratoria', 'Oxígeno normal con acidosis metabólica'], a: 1, why: 'El oxígeno baja porque hay zonas con aire sin sangre. Como respira rápido elimina CO₂ de más, y eso da alcalosis respiratoria, no acidosis.' } },
        { h: '4. Diagnóstico: dos preguntas antes de buscar el tráiler', html: `
<p><b>1. ¿Está inestable?</b> (choque o presión sistólica menor de 90) → <b>ecocardiograma a la cabecera</b>. Si el ventrículo derecho está dilatado y la tomografía no se puede hacer de inmediato, se trata como TEP de alto riesgo.</p>
<p><b>2. Si está estable, ¿qué tan probable es?</b> Se calcula con la escala de <b>Wells</b>: da puntos por signos de TVP, taquicardia, cirugía o inmovilización reciente, TVP o TEP previos, cáncer, tos con sangre y que el TEP sea el diagnóstico más probable.</p>
<ul><li><b>Wells de 4 o menos (improbable)</b> → <b>dímero D</b>: un fragmento que queda en la sangre cuando el cuerpo deshace un coágulo. <b>Negativo descarta</b> el TEP. Positivo no confirma (sube por muchas causas): sigue la angiotomografía.</li>
<li><b>Wells mayor de 4 (probable)</b> → <b>angiotomografía pulmonar directa</b>: una tomografía con contraste que muestra el coágulo dentro de la arteria.</li></ul>
<p class="small muted">En mayores de 50 años el corte del dímero D es edad × 10. Si no se puede usar contraste (alergia, riñón dañado): gammagrama de ventilación/perfusión.</p>`,
          check: { q: 'Mujer estable con pantorrilla hinchada, frecuencia de 112 y sin otro diagnóstico más probable: Wells de 7.5. ¿Qué pides?', opts: ['Angiotomografía pulmonar', 'Dímero D ajustado por edad', 'Radiografía de tórax y ECG'], a: 0, why: 'Con probabilidad alta el dímero D no sirve: aunque saliera negativo no descarta. Se va directo a la imagen que muestra el coágulo.' } },
        { h: '5. ¿Qué tan grave es? Mira al ventrículo derecho', html: `
<p>Ya confirmaste el tráiler. Ahora importa cuánto estorba, y eso se ve en el <b>ventrículo derecho</b>. Es una bomba de pared delgada: si de golpe le cierran el paso, se dilata y su músculo sufre. Por eso sube la <b>troponina</b>, una proteína que suelta el músculo del corazón cuando se daña.</p>
<p>Hay tres escalones:</p>
<ul><li><b>Riesgo alto</b>: <b>choque o hipotensión</b>. Pasa muy poca sangre al lado izquierdo.</li>
<li><b>Riesgo intermedio</b>: presión normal, pero <b>sPESI de 1 o más</b> (una escala de gravedad; sus datos están abajo). Es <b>intermedio-alto</b> si se juntan las dos señales de que el ventrículo derecho sufre: <b>dilatado</b> en el eco o la tomografía <b>y troponina alta</b>. Con una o ninguna, intermedio-bajo.</li>
<li><b>Riesgo bajo</b>: sPESI de <b>0</b> y ventrículo derecho normal.</li></ul>
<p class="small muted">El sPESI da 1 punto por cada dato: más de 80 años, cáncer, enfermedad crónica del corazón o del pulmón, frecuencia de 110 o más, sistólica menor de 100 y saturación menor de 90%.</p>`,
          check: { q: 'TEP confirmado. Presión de 124/78, sPESI de 2, ventrículo derecho dilatado en la tomografía y troponina alta. ¿Qué riesgo tiene?', opts: ['Riesgo alto', 'Riesgo intermedio-alto', 'Riesgo intermedio-bajo'], a: 1, why: 'La presión es normal, así que no es riesgo alto. Pero tiene las dos señales de que el ventrículo derecho sufre (dilatado y troponina alta): intermedio-alto.' } },
        { h: '6. Tratamiento: ¿solo anticoagular o quitar el tráiler?', html: `
<p>El <b>anticoagulante</b> no quita el tráiler: impide que el coágulo crezca y que lleguen más, mientras el cuerpo lo disuelve solo. Lo reciben <b>todos</b>, salvo que esté sangrando.</p>
<ul><li>De elección, un <b>anticoagulante oral directo</b>: <b>apixabán</b> o <b>rivaroxabán</b>.</li>
<li><b>Embarazo</b>: heparina de bajo peso molecular (enoxaparina).</li>
<li>Síndrome antifosfolípido (sobre todo triple positivo): <b>warfarina</b>.</li></ul>
<p>La <b>trombólisis</b> (alteplasa por la vena) sí disuelve el coágulo rápido, pero puede causar hemorragias graves, incluso en el cerebro. Solo vale ese riesgo en el <b>riesgo alto</b>: choque o hipotensión.</p>
<p>En el <b>intermedio-alto</b> (estable, con ventrículo derecho dilatado y troponina alta) <b>no</b> se tromboliza de entrada: se anticoagula y se vigila de cerca. Solo se tromboliza si se descompensa.</p>
<p><b>¿Cuánto tiempo?</b> <b>3 meses</b> si lo provocó algo pasajero, como una cirugía. Si no hubo causa o el factor sigue presente, se considera indefinido.</p>`,
          check: { q: 'TEP confirmado con presión de 78/50 que no mejora. No tiene contraindicaciones. ¿Qué tratamiento le toca?', opts: ['Apixabán oral y alta temprana', 'Solo un filtro de vena cava', 'Heparina y trombólisis sistémica'], a: 2, why: 'Hipotensión significa riesgo alto: el ventrículo derecho ya falló y hay que quitar el coágulo rápido. Aquí el beneficio de la trombólisis supera el riesgo de sangrado.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Posoperatorio o viaje largo + falta de aire súbita + taquicardia + pierna hinchada → Wells alto: <b>angiotomografía pulmonar directa</b>.</li>
<li>Probabilidad baja + <b>dímero D negativo</b> → TEP descartado, sin imagen.</li>
<li>TEP + presión sistólica menor de 90 → <b>trombólisis sistémica</b>.</li>
<li>Embarazada → <b>heparina de bajo peso molecular</b>. No se puede usar contraste → gammagrama de ventilación/perfusión.</li>
<li>ECG más frecuente: <b>taquicardia sinusal</b>.</li></ul>
<p><b>Trampas clásicas</b>: pedir dímero D cuando la probabilidad es alta (si sale negativo no descarta y solo retrasa). Y trombolizar a un paciente <b>estable</b> con ventrículo derecho dilatado y troponina alta: en ese caso se anticoagula y se vigila.</p>
<p class="small muted">El filtro de vena cava (una malla que detiene coágulos) solo se usa si es imposible anticoagular.</p>`,
          check: { q: 'TEP confirmado. Presión de 118/76, ventrículo derecho dilatado y troponina elevada. ¿Qué haces?', opts: ['Trombólisis sistémica inmediata', 'Anticoagular y vigilar de cerca', 'Anticoagulante oral y alta hoy'], a: 1, why: 'Está estable: es riesgo intermedio-alto. Trombolizarlo causa más hemorragias graves sin bajar la mortalidad; se anticoagula y se tromboliza solo si se descompensa.' } }
      ] },

    mitral: { title: 'Valvulopatía mitral desde cero', intro: 'La válvula mitral es la puerta entre la aurícula y el ventrículo izquierdos. Al final vas a poder explicar qué pasa cuando no abre y cuando no cierra, por qué una pide warfarina y cuándo se arregla cada una.',
      steps: [
        { h: '1. La puerta de entrada al ventrículo', html: `
<p>La sangre que regresa del pulmón llega a la <b>aurícula izquierda</b>, que funciona como sala de espera. De ahí pasa al <b>ventrículo izquierdo</b> por una puerta: la <b>válvula mitral</b>.</p>
<ul><li>En <b>diástole</b> la puerta <b>se abre</b> y el ventrículo se llena.</li>
<li>En <b>sístole</b> el ventrículo se contrae y la puerta <b>se cierra</b>, para que toda la sangre salga a la aorta y nada se regrese.</li></ul>
<p>Hay dos fallas posibles:</p>
<ul><li><b>Estenosis mitral</b>: la puerta <b>no abre bien</b>. La sangre se acumula en la sala de espera y, más atrás, en el pulmón. El ventrículo queda protegido.</li>
<li><b>Insuficiencia mitral</b>: la puerta <b>no cierra</b>. En cada latido parte de la sangre se regresa a la aurícula. Aurícula y ventrículo cargan volumen de más.</li></ul>
<p>El momento del soplo va con la falla: la estenosis suena cuando la puerta debería estar abierta (<b>diástole</b>) y la insuficiencia cuando debería estar cerrada (<b>sístole</b>).</p>`,
          check: { q: 'Paciente con estenosis mitral pura. ¿Cómo esperas encontrar su ventrículo izquierdo en el ecocardiograma?', opts: ['Dilatado por exceso de volumen', 'Engrosado por exceso de presión', 'De tamaño normal o pequeño'], a: 2, why: 'La puerta estrecha deja pasar poca sangre: el problema queda antes, en la aurícula y el pulmón. El ventrículo recibe menos de lo normal, así que no se dilata ni se engruesa.' } },
        { h: '2. Estenosis: la sala de espera se llena', html: `
<p>La causa principal es la <b>fiebre reumática</b> (una complicación de las infecciones de garganta por estreptococo en la infancia), todavía frecuente en México. Años después, las valvas (las hojas de la puerta) se engruesan y se pegan por los bordes: la puerta solo abre una rendija.</p>
<p>La presión se regresa en cadena:</p>
<ul><li>sube en la <b>aurícula izquierda</b>, que se dilata;</li>
<li>llega al <b>pulmón</b>: falta de aire y a veces tos con sangre;</li>
<li>con los años, hipertensión pulmonar y falla del <b>ventrículo derecho</b>.</li></ul>
<p>El ventrículo solo se llena durante la <b>diástole</b>, y con una puerta estrecha necesita todo ese tiempo. Por eso lo que <b>acelera el corazón</b> acorta la diástole y descompensa: ejercicio, fiebre, <b>embarazo</b> y fibrilación auricular (la arritmia del paso 3).</p>
<p>De ahí sale el tratamiento de los síntomas: <b>betabloqueador</b> (frena el corazón y alarga la diástole) y <b>diurético</b> (quita la congestión del pulmón).</p>`,
          check: { q: 'Embarazada de 24 semanas con estenosis mitral, falta de aire y frecuencia de 118 en ritmo sinusal. ¿Qué fármaco das primero?', opts: ['Un IECA para bajarle la presión', 'Un betabloqueador para frenarla', 'Digoxina para darle más fuerza'], a: 1, why: 'La taquicardia le acorta la diástole y la sangre no alcanza a pasar por la válvula estrecha. Al frenar el corazón, el ventrículo se llena mejor y baja la presión en la aurícula.' } },
        { h: '3. La aurícula grande: fibrilación y coágulos', html: `
<p>Una aurícula estirada pierde su ritmo y entra en <b>fibrilación auricular</b>: en lugar de contraerse, tiembla. Dos consecuencias:</p>
<ul><li>Se pierde el empujón de la aurícula y el pulso se acelera: el paciente se descompensa.</li>
<li>La sangre <b>se estanca</b> en la aurícula y forma <b>coágulos</b> que pueden viajar al cerebro (embolia).</li></ul>
<p>Por eso la estenosis mitral reumática moderada o grave con fibrilación auricular se <b>anticoagula</b> sin calcular puntajes de riesgo, y se hace con <b>warfarina</b> (INR de 2 a 3). Aquí <b>no</b> van los anticoagulantes orales directos (apixabán, rivaroxabán): en el estudio INVICTUS hubo más eventos con rivaroxabán.</p>
<p><b>Cómo se oye</b> (“chasquido y retumbo”):</p>
<ul><li><b>Primer ruido intenso</b>.</li>
<li><b>Chasquido de apertura</b>: la puerta rígida truena al abrirse.</li>
<li><b>Retumbo diastólico</b> grave en la punta del corazón, con el paciente acostado sobre su lado izquierdo.</li></ul>
<p class="small muted">Cuanto más pegado está el chasquido al segundo ruido, más estrecha es la válvula.</p>`,
          check: { q: 'Mujer con estenosis mitral reumática moderada que entra en fibrilación auricular. ¿Qué anticoagulante le indicas?', opts: ['Warfarina', 'Apixabán', 'Rivaroxabán'], a: 0, why: 'En la estenosis mitral reumática los anticoagulantes directos protegieron peor que la warfarina (INVICTUS). Se usa warfarina con INR de 2 a 3.' } },
        { h: '4. Estenosis: medirla y abrir la puerta', html: `
<p>El <b>ecocardiograma</b> mide el área de la válvula. Lo normal es de 4 a 6 cm². Es <b>significativa con 1.5 cm² o menos</b>.</p>
<p>Los fármacos alivian, pero no abren la puerta. Si es significativa y da síntomas, se interviene:</p>
<ul><li><b>Valvuloplastia con balón</b> (comisurotomía mitral percutánea): un catéter entra por la vena femoral y llega a la válvula. Ahí se infla un balón que <b>despega los bordes</b> fusionados. Va primero si se cumplen tres condiciones: anatomía favorable (<b>puntaje de Wilkins de 8 o menos</b>: mide en el eco qué tan rígida y calcificada está), <b>sin coágulo</b> en la aurícula y <b>sin insuficiencia mitral</b> mayor que leve.</li>
<li><b>Cirugía</b> si alguna no se cumple.</li></ul>
<p>Las tres tienen lógica: una válvula muy calcificada no cede con el balón; un coágulo se puede soltar con el catéter; y una puerta que ya dejaba regresar sangre queda peor si la abres a la fuerza.</p>
<p class="small muted">El coágulo se busca antes con un eco transesofágico (con la sonda en el esófago).</p>`,
          check: { q: 'Estenosis mitral con área de 1.1 cm² y síntomas. Wilkins de 6, pero el eco transesofágico muestra un coágulo en la aurícula izquierda. ¿Qué sigue?', opts: ['Valvuloplastia con balón hoy mismo', 'Solo diurético y revisión en un año', 'Anticoagular y repetir el eco'], a: 2, why: 'El coágulo contraindica el balón: el catéter podría soltarlo y causar una embolia. Primero se anticoagula y se comprueba que desapareció; si no, cirugía.' } },
        { h: '5. Insuficiencia: la puerta que no cierra', html: `
<p>En sístole la puerta debería sellar. Si no cierra, parte de la sangre se regresa a la aurícula en lugar de salir a la aorta, y vuelve a entrar al ventrículo en el siguiente latido. Aurícula y ventrículo cargan <b>volumen de más</b> y <b>se dilatan</b>.</p>
<p>Se oye un <b>soplo holosistólico</b> (dura toda la sístole) en la punta del corazón, que se irradia a la <b>axila</b>.</p>
<p>Lo primero es saber <b>por qué</b> no cierra, porque el tratamiento cambia:</p>
<ul><li><b>Primaria</b>: la puerta está dañada. Prolapso (una valva floja que se abomba hacia la aurícula), rotura de las cuerdas que la sostienen, endocarditis o fiebre reumática.</li>
<li><b>Secundaria</b>: la puerta está sana, pero el marco se deformó. Un ventrículo dilatado (por un infarto antiguo o una miocardiopatía dilatada) jala las valvas y ya no alcanzan a juntarse.</li></ul>
<p class="small muted">En la primaria se arregla la válvula. En la secundaria primero se trata el ventrículo.</p>`,
          check: { q: 'Hombre con el ventrículo izquierdo muy dilatado y débil por un infarto antiguo. En el eco, las valvas mitrales son normales pero no alcanzan a juntarse. ¿Qué insuficiencia mitral es?', opts: ['Secundaria: falla el ventrículo', 'Primaria: fallan las valvas', 'Aguda: se rompió un músculo papilar'], a: 0, why: 'Las valvas están sanas; el ventrículo dilatado las jala y no cierran. Eso es insuficiencia secundaria, y lo primero es tratar la insuficiencia cardiaca.' } },
        { h: '6. Insuficiencia: cuándo se arregla y la urgencia', html: `
<p><b>Primaria grave</b>: cirugía, y mejor <b>reparar</b> la válvula que cambiarla. Se opera si hay <b>síntomas</b> o, sin ellos, si el ventrículo empieza a fallar: <b>FEVI de 60% o menos</b> o diámetro al final de la sístole de <b>40 mm o más</b>.</p>
<p>¿Por qué 60 y no 50? La FEVI (el porcentaje de sangre que el ventrículo expulsa en cada latido) aquí <b>se ve mejor de lo que es</b>: una parte se va a la aurícula, que casi no opone resistencia.</p>
<p><b>Secundaria</b>: primero se trata la insuficiencia cardiaca. Si los síntomas siguen, o en una primaria con riesgo quirúrgico alto: un <b>clip por catéter</b> que une las dos valvas por el centro.</p>
<p><b>Aguda</b>: de <b>2 a 7 días después de un infarto inferior</b> puede romperse un <b>músculo papilar</b>: el ancla que, con sus cuerdas, sostiene la puerta. La sangre se regresa de golpe a una aurícula pequeña: <b>edema pulmonar súbito y choque</b>. El soplo puede ser corto o no oírse. <b>Cirugía urgente</b>.</p>`,
          check: { q: 'Día 4 de un infarto inferior: falta de aire súbita, estertores en ambos pulmones, presión de 86/54 y un soplo sistólico nuevo. ¿Qué haces?', opts: ['Antiinflamatorio y colchicina', 'Eco urgente y cirugía urgente', 'Eco de control en tres meses'], a: 1, why: 'Se rompió un músculo papilar: insuficiencia mitral aguda. La aurícula no tuvo tiempo de adaptarse y la presión se va al pulmón; solo la cirugía lo resuelve.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Mujer joven con fiebre reumática en la infancia, falta de aire, fibrilación auricular y <b>retumbo diastólico</b> → <b>estenosis mitral</b>; anticoagula con <b>warfarina</b>.</li>
<li>Embarazada con estenosis mitral que se descompensa en el segundo trimestre → <b>betabloqueador</b> y diurético.</li>
<li>Estenosis significativa (<b>≤1.5 cm²</b>) con síntomas, Wilkins ≤8 y sin coágulo → <b>valvuloplastia con balón</b>.</li>
<li>Soplo holosistólico en la punta que irradia a la axila → <b>insuficiencia mitral</b>. Primaria grave sin síntomas: cirugía con <b>FEVI ≤60%</b> o diámetro telesistólico (al final de la sístole) ≥40 mm.</li>
<li>Infarto inferior, días 2 a 7, edema pulmonar súbito → <b>rotura de músculo papilar</b>: cirugía urgente.</li></ul>
<p><b>Trampa clásica</b>: estenosis mitral reumática con fibrilación auricular y una opción que dice “apixabán” o “rivaroxabán”. La respuesta es <b>warfarina</b>.</p>`,
          check: { q: 'Insuficiencia mitral primaria grave, sin síntomas. Su FEVI es de 55%. ¿Qué indicas?', opts: ['Vigilar: su FEVI todavía es normal', 'Clip por catéter como primera opción', 'Cirugía: su ventrículo ya falla'], a: 2, why: 'En la insuficiencia mitral la FEVI se ve mejor de lo que es, porque parte de la sangre se va a la aurícula. Con 60% o menos ya hay disfunción y se opera.' } }
      ] },

    hp: { title: 'Hipertensión pulmonar desde cero', intro: 'Piensa en la carretera que cruza el pulmón con tráfico pesado todo el tiempo. Al final vas a poder decir cómo se confirma, ubicar la causa en uno de 5 grupos y explicar por qué el tratamiento depende del grupo.',
      steps: [
        { h: '1. Tráfico pesado en la carretera del pulmón', html: `
<p>Toda la sangre del cuerpo cruza el pulmón por una carretera de un solo sentido: sale del <b>ventrículo derecho</b>, pasa por las arterias pulmonares y llega a la <b>aurícula izquierda</b>.</p>
<p>Normalmente es una carretera <b>ancha y de baja presión</b>: la presión media de la arteria pulmonar es de unos <b>14 mmHg</b>. Por eso el ventrículo derecho es una bomba de <b>pared delgada</b>: está hecho para empujar contra poca resistencia.</p>
<p>La <b>hipertensión pulmonar</b> es tráfico pesado <b>permanente</b> en esa carretera: la presión media sube a <b>más de 20 mmHg</b>.</p>
<p>Dos ideas sostienen todo el tema:</p>
<ul><li>El que sufre es el <b>ventrículo derecho</b>: tiene que empujar contra una presión para la que no fue hecho y termina fallando.</li>
<li>El tráfico tiene <b>5 causas posibles</b> (los 5 grupos), y el tratamiento depende de cuál sea.</li></ul>`,
          check: { q: 'Mujer de 31 años con falta de aire desde hace un año. La presión media de su arteria pulmonar es de 38 mmHg. ¿Qué cavidad del corazón es la que termina fallando?', opts: ['El ventrículo derecho', 'El ventrículo izquierdo', 'La aurícula izquierda'], a: 0, why: 'El ventrículo derecho es el que empuja la sangre hacia el pulmón. Tiene pared delgada y no está hecho para vencer una presión alta por mucho tiempo.' } },
        { h: '2. El que empuja el tráfico: el ventrículo derecho', html: `
<p>Frente a una presión alta, el ventrículo derecho pasa por tres etapas: primero <b>engruesa</b> su pared, luego <b>se dilata</b> y al final <b>falla</b>. Esa falla es lo que define el pronóstico.</p>
<p>Lo que siente el paciente:</p>
<ul><li><b>Falta de aire con el esfuerzo</b>, cada vez con menos esfuerzo, y cansancio. Con el ejercicio el cuerpo pide más sangre, pero el ventrículo derecho no logra pasar más por el pulmón.</li>
<li><b>Desmayo con el esfuerzo</b> o dolor de pecho: el ventrículo ya no logra bombear más sangre. Es dato de gravedad.</li>
<li><b>Falla derecha</b>: la sangre se queda atorada antes del corazón. Venas del cuello hinchadas, hígado grande y edema de piernas.</li></ul>
<p>Lo que encuentras al explorar:</p>
<ul><li><b>Segundo ruido intenso en el foco pulmonar</b>: la válvula pulmonar cierra con fuerza porque la presión en la arteria pulmonar es alta.</li>
<li><b>Soplo de insuficiencia tricuspídea</b>: el ventrículo dilatado ya no deja cerrar bien su válvula de entrada.</li></ul>`,
          check: { q: 'Paciente con hipertensión pulmonar avanzada. ¿Qué signos esperas cuando el ventrículo derecho ya falla?', opts: ['Estertores en los dos pulmones y esputo rosado', 'Venas del cuello hinchadas, hígado grande y edema', 'Pulso saltón y presión de pulso mucho más amplia'], a: 1, why: 'Si el ventrículo derecho no empuja, la sangre se acumula antes de él: en las venas del cuello, el hígado y las piernas. Los estertores son de la falla izquierda.' } },
        { h: '3. Los 5 grupos: por qué hay tráfico', html: `
<p>Se recuerdan con <b>“Arteria, Corazón, Pulmón, Coágulo, Otros”</b>:</p>
<ul><li><b>Grupo 1 · Arteria</b>: es la <b>hipertensión arterial pulmonar (HAP)</b>. La carretera misma se hizo angosta: la pared de las arterias pequeñas del pulmón se engruesa y cierra el paso. Puede no tener causa (idiopática), ser hereditaria o asociarse a <b>esclerosis sistémica</b>, VIH, hipertensión portal o cardiopatías congénitas.</li>
<li><b>Grupo 2 · Corazón izquierdo</b>: la carretera está bien, pero la salida es lenta. El corazón izquierdo (insuficiencia cardiaca, valvulopatías) no recibe bien la sangre y la fila se regresa al pulmón. Es <b>la causa más común</b>.</li>
<li><b>Grupo 3 · Pulmón</b>: EPOC, fibrosis, apnea del sueño, altitud. Donde falta oxígeno, las arterias del pulmón se cierran.</li>
<li><b>Grupo 4 · Coágulo</b>: coágulos viejos que no se disolvieron después de una tromboembolia y quedaron estorbando. Se llama hipertensión pulmonar tromboembólica crónica (<b>HPTEC</b>).</li>
<li><b>Grupo 5 · Otros</b>: varios mecanismos a la vez (sarcoidosis, anemias hemolíticas, diálisis).</li></ul>`,
          check: { q: 'Hombre de 70 años con insuficiencia cardiaca por un infarto antiguo. El eco sugiere presión pulmonar alta. ¿En qué grupo lo pones?', opts: ['Grupo 1 (arteria)', 'Grupo 4 (coágulo)', 'Grupo 2 (corazón)'], a: 2, why: 'Su ventrículo izquierdo enfermo no recibe bien la sangre y la presión se regresa al pulmón. Es el grupo 2, el más común de todos.' } },
        { h: '4. Diagnóstico: el eco sospecha, el cateterismo confirma', html: `
<ul><li><b>Ecocardiograma</b>: primer estudio. Estima la presión con la velocidad de la sangre que se regresa por la válvula tricúspide (sospechoso si pasa de <b>2.8 m/s</b>), muestra el ventrículo derecho y revisa el corazón izquierdo (grupo 2).</li>
<li><b>Pruebas de función pulmonar y tomografía</b>: buscan el grupo 3.</li>
<li><b>Gammagrama de ventilación/perfusión</b>: busca coágulos viejos (grupo 4). Es <b>más sensible que la angiotomografía</b>: si sale normal, los descarta.</li>
<li><b>Cateterismo derecho</b>: un catéter entra por una vena, cruza el corazón derecho y mide la presión dentro de la arteria pulmonar. Es lo único que <b>confirma</b>: presión media <b>mayor de 20 mmHg</b>.</li></ul>
<p>El catéter también mide la <b>presión de enclavamiento</b>, que refleja la de la aurícula izquierda: te dice cómo está la salida de la carretera.</p>
<ul><li><b>15 mmHg o menos</b>: salida libre. El problema está antes, en las arterias (<b>precapilar</b>: grupos 1, 3 y 4).</li>
<li><b>Más de 15 mmHg</b>: salida atorada (<b>poscapilar</b>: grupo 2).</li></ul>`,
          check: { q: 'Cateterismo derecho: presión media de la arteria pulmonar de 34 mmHg y presión de enclavamiento de 22 mmHg. ¿Dónde está el problema?', opts: ['En el corazón izquierdo (grupo 2)', 'En las arterias pulmonares (grupo 1)', 'En coágulos crónicos (grupo 4)'], a: 0, why: 'El enclavamiento refleja la presión de la aurícula izquierda. Si pasa de 15 mmHg, la sangre se está regresando desde el corazón izquierdo: poscapilar, grupo 2.' } },
        { h: '5. Grupos 2, 3 y 4: se trata la causa', html: `
<ul><li><b>Grupo 2</b>: se trata el <b>corazón izquierdo</b> (la insuficiencia cardiaca o la válvula). <b>No</b> se dan vasodilatadores pulmonares como el sildenafil. La razón: si ensanchas la carretera y la salida sigue lenta, llega más sangre a un corazón izquierdo que no puede recibirla y el pulmón se encharca (<b>edema pulmonar</b>).</li>
<li><b>Grupo 3</b>: se trata la enfermedad del pulmón y se da <b>oxígeno</b> si la sangre lleva poco. Con oxígeno, las arterias que estaban cerradas se relajan. En la apnea del sueño, CPAP (presión de aire por mascarilla al dormir).</li>
<li><b>Grupo 4</b>: <b>anticoagulación de por vida</b> y, si se puede operar, <b>endarterectomía pulmonar</b>: una cirugía que saca los coágulos viejos de las arterias y puede <b>curar</b>. Si no se puede operar: angioplastia con balón o riociguat (un vasodilatador pulmonar).</li></ul>
<p>Para todos: diurético si retienen líquidos y <b>evitar el embarazo</b>, que en la hipertensión arterial pulmonar tiene una mortalidad materna alta.</p>`,
          check: { q: 'Hipertensión pulmonar por coágulos crónicos (HPTEC) confirmada y operable. ¿Qué tratamiento puede curarla?', opts: ['Sildenafil de por vida', 'Calcioantagonista en dosis altas', 'Endarterectomía pulmonar'], a: 2, why: 'El problema son coágulos viejos pegados a la pared de las arterias: la cirugía que los saca quita la obstrucción. Además lleva anticoagulación de por vida.' } },
        { h: '6. Grupo 1: fármacos que ensanchan la carretera', html: `
<p>En la HAP hay tres señales químicas alteradas en la pared de las arterias. Cada grupo de fármacos corrige una:</p>
<ul><li><b>Sobra endotelina</b>, que cierra la arteria → <b>antagonistas de endotelina</b> (bosentán, ambrisentán, macitentán).</li>
<li><b>Falta óxido nítrico</b>, que la abre → <b>inhibidores de fosfodiesterasa 5</b> (sildenafil, tadalafil), que alargan su efecto.</li>
<li><b>Falta prostaciclina</b>, que la abre → <b>prostaciclinas</b> (epoprostenol intravenoso).</li></ul>
<p>Cómo se usan:</p>
<ul><li>Riesgo bajo o intermedio: se empieza con <b>dos juntos</b>, un antagonista de endotelina + sildenafil o tadalafil.</li>
<li>Riesgo alto: se agrega una <b>prostaciclina</b> intravenosa o subcutánea.</li>
<li>Si no responde: trasplante pulmonar.</li></ul>
<p>Un caso aparte: en la HAP idiopática se hace una <b>prueba de vasorreactividad</b> durante el cateterismo. Si las arterias se abren con un vasodilatador inhalado (pasa en 1 de cada 10), ese paciente se trata con <b>calcioantagonistas en dosis altas</b> (nifedipino, diltiazem). Sin prueba positiva, los calcioantagonistas están contraindicados.</p>`,
          check: { q: 'Mujer con HAP idiopática. En el cateterismo, sus arterias pulmonares se dilatan con óxido nítrico inhalado (vasorreactividad positiva). ¿Con qué la tratas?', opts: ['Epoprostenol intravenoso continuo', 'Calcioantagonista en dosis altas', 'Anticoagulación oral de por vida'], a: 1, why: 'La prueba positiva muestra que sus arterias todavía pueden relajarse. Solo en ese caso, cerca de 1 de cada 10, funcionan los calcioantagonistas en dosis altas.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>El eco sugiere; el <b>cateterismo derecho confirma</b>: presión media de la arteria pulmonar <b>mayor de 20 mmHg</b>.</li>
<li>Causa más común: <b>grupo 2</b> (corazón izquierdo). Presión de enclavamiento mayor de 15 mmHg = grupo 2.</li>
<li>Falta de aire que sigue meses después de una tromboembolia pulmonar → <b>gammagrama de ventilación/perfusión</b>. Si es HPTEC: endarterectomía.</li>
<li>Mujer joven con falta de aire progresiva, desmayo con el esfuerzo y segundo ruido intenso, sin enfermedad del corazón izquierdo ni del pulmón → <b>HAP</b>: eco, gammagrama para descartar coágulos y cateterismo derecho con prueba de vasorreactividad.</li>
<li>Esclerosis sistémica → búsqueda <b>anual</b> de HAP.</li></ul>
<p><b>Trampas clásicas</b>: sildenafil en el grupo 2 (no está indicado y puede causar edema pulmonar). Y agregar <b>riociguat o nitratos</b> a quien ya toma sildenafil: actúan sobre la misma vía y juntos causan hipotensión grave.</p>
<p class="small muted">Muchos libros todavía ponen el corte en 25 mmHg. La guía actual (2022) dice más de 20.</p>`,
          check: { q: 'Paciente con insuficiencia cardiaca izquierda e hipertensión pulmonar; su presión de enclavamiento es de 24 mmHg. Proponen iniciar sildenafil. ¿Qué respondes?', opts: ['No: se trata el corazón izquierdo', 'Sí: baja la presión del pulmón', 'Sí, pero junto con riociguat'], a: 0, why: 'Es grupo 2: el problema está en la salida, no en las arterias. Dilatarlas manda más sangre a un corazón izquierdo que no puede recibirla y puede causar edema pulmonar.' } }
      ] }
  }
};
