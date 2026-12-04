// “Entiéndelo desde cero” · Reumatología (grupo reuma2a): espondiloartritis, osteoartritis, abordaje del dolor articular.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una analogía por tema: anclajes inflamados y albañiles que reparan de más (espondilo) · carretera con más tráfico del que aguanta (oa) · central de bomberos (abordaje).
export default {
  facil: {
    espondilo: { title: 'Espondiloartritis desde cero', intro: 'Piensa en los anclajes de una construcción que se inflaman y en unos albañiles que reparan de más. Al terminar vas a reconocer la lumbalgia inflamatoria, pedir el estudio correcto y escoger el tratamiento escalonado.',
      steps: [
        { h: '1. Anclajes inflamados y albañiles que reparan de más', html: `
<p>Los tendones y ligamentos se pegan al hueso en puntos llamados <b>entesis</b>. Piensa en ellos como los <b>anclajes</b> de una construcción: donde los cables se atornillan a la pared.</p>
<p>En las <b>espondiloartritis</b> el sistema inmune hace sonar una <b>alarma</b> justo en esos anclajes, sobre todo en la <b>columna</b> y en las <b>sacroiliacas</b> (la unión de la columna con la pelvis). Esa inflamación del anclaje se llama <b>entesitis</b>.</p>
<p>Cuando la inflamación se calma, llegan los <b>albañiles</b> a reparar. Pero reparan de más: ponen <b>hueso nuevo</b> como si fuera cemento. Con los años, ese cemento <b>suelda las vértebras</b> entre sí y la columna se vuelve rígida.</p>
<p>Son cuatro hermanas (<b>PEAR</b>): <b>P</b>soriásica, <b>E</b>nteropática (con colitis ulcerosa o Crohn), <b>A</b>nquilosante (la axial) y <b>R</b>eactiva. Todas son <b>seronegativas</b>: el factor reumatoide y el anti-CCP salen negativos.</p>`,
          check: { q: 'Con los años, ¿qué hace que la columna de estos pacientes ya no se doble?', opts: ['El hueso nuevo que suelda las vértebras', 'El cartílago que se gasta con el uso', 'Los anticuerpos que disuelven el hueso'], a: 0, why: 'Después de la inflamación los “albañiles” forman hueso nuevo y las vértebras quedan unidas. El cartílago gastado es la osteoartritis, y en la artritis reumatoide el hueso se come, no se forma.' } },
        { h: '2. Por qué se inflaman los anclajes', html: `
<p>Hacen falta un terreno y un detonante:</p>
<ul><li><b>El terreno</b>: el gen <b>HLA-B27</b>. Lo tiene ~<b>90%</b> de los pacientes con espondilitis anquilosante, pero también hasta ~<b>8% de la gente sana</b>. Por eso, <b>solo, no diagnostica nada</b>.</li>
<li><b>El detonante</b>: muchas veces viene del <b>intestino</b> o de una <b>infección</b>. En la artritis reactiva se ve clarísimo: aparece <b>1 a 4 semanas</b> después de una diarrea o de una uretritis por <i>Chlamydia</i>.</li></ul>
<p>Ya encendida, la alarma se pasa por <b>mensajeros</b> (citocinas): el <b>TNF</b> y la pareja <b>IL-23/IL-17</b>. Ellos mantienen la alarma sonando y la inflamación encendida; cuando por fin se calma, llegan los albañiles.</p>
<p>Los <b>biológicos</b> del paso 6 bloquean al <b>TNF</b> o a la <b>IL-17</b>: callan la alarma.</p>`,
          check: { q: 'Un hombre de 25 años sin dolor de espalda sale HLA-B27 positivo en un estudio de rutina. ¿Qué significa?', opts: ['Ya tiene espondilitis y necesita tratamiento', 'Necesita una RM urgente de la columna', 'Tiene el terreno, pero no está enfermo'], a: 2, why: 'Hasta ~8% de la gente sana es HLA-B27 positiva. Sin síntomas ni hallazgos en la imagen no hay enfermedad que diagnosticar ni tratar.' } },
        { h: '3. Lo que siente el paciente y por qué', html: `
<p>El típico es un <b>hombre joven</b>. La inflamación de los anclajes de la espalda da la <b>lumbalgia inflamatoria</b>:</p>
<ul><li>Empieza <b>antes de los 40–45 años</b>, poco a poco, y dura <b>más de 3 meses</b>.</li>
<li><b>Mejora con el ejercicio, no con el reposo</b>: quieto, el anclaje inflamado se pone tieso; al moverlo, se afloja. Por eso lo <b>despierta en la segunda mitad de la noche</b> y amanece con <b>rigidez de más de 30 minutos</b>.</li>
<li><b>Dolor de nalga que cambia de lado</b>: son las sacroiliacas.</li></ul>
<p>La alarma también suena fuera de la columna: <b>talón</b> (anclaje del tendón de Aquiles), <b>dedo en salchicha</b> (dactilitis) y artritis <b>asimétrica de piernas</b>. Fuera de las articulaciones, lo más común es la <b>uveítis anterior aguda</b>: ojo rojo, doloroso, que molesta con la luz.</p>
<p>Cuando el cemento avanza, la columna se dobla menos (<b>prueba de Schober</b>) y el pecho se expande menos al respirar.</p>`,
          check: { q: 'Hombre de 28 años con dolor lumbar de 6 meses. ¿Qué dato apunta a inflamación y no a un problema mecánico?', opts: ['Le duele más al cargar cajas', 'Mejora al hacer ejercicio', 'Se le quita al acostarse'], a: 1, why: 'El anclaje inflamado se entiesa en reposo y se afloja con el movimiento. El dolor mecánico, como una hernia o un esfuerzo, hace lo contrario: empeora con el uso y se alivia acostado.' } },
        { h: '4. Los estudios: ver la inflamación antes que el cemento', html: `
<ul><li><b>Radiografía (Rx)</b>: muestra el cemento ya puesto. En la pelvis, sacroileítis <b>de los dos lados</b>; en la columna, <b>sindesmofitos</b>: puentes de hueso entre vértebras. Cuando todas quedan unidas: <b>columna en caña de bambú</b>. Esta es la forma <b>radiográfica</b> (espondilitis anquilosante).</li>
<li>El cemento tarda años en verse: al inicio la Rx sale <b>normal</b>. La <b>RM de sacroiliacas</b> ve la inflamación de hoy (<b>edema del hueso</b>). Si la Rx es normal pero la RM muestra inflamación, es la forma <b>no radiográfica</b>.</li>
<li><b>Laboratorio</b>: PCR a veces alta (normal no la descarta), HLA-B27 apoya, <b>factor reumatoide y anti-CCP negativos</b>.</li></ul>
<p>Para clasificarla se juntan piezas (criterios <b>ASAS</b>): lumbalgia de 3 meses o más que empezó antes de los 45 años, más <b>sacroileítis en imagen y al menos 1 rasgo</b>, o <b>HLA-B27 y al menos 2 rasgos</b>. Los <b>rasgos</b> son las pistas del paso 3 (talón, dedo en salchicha, uveítis), psoriasis, colitis, familiar enfermo, PCR alta o buena respuesta a AINE.</p>`,
          check: { q: 'Joven con lumbalgia inflamatoria de 8 meses y uveítis. La Rx de sacroiliacas es normal. ¿Qué sigue?', opts: ['Descartarla porque la Rx salió normal', 'Pedir factor reumatoide para confirmar', 'Pedir RM de las sacroiliacas'], a: 2, why: 'Al inicio todavía no hay hueso nuevo que se vea en la Rx; la RM detecta el edema de la inflamación activa. El factor reumatoide sale negativo en estas enfermedades.' } },
        { h: '5. Las otras hermanas: cambia el detonante', html: `
<ul><li><b>Artritis reactiva</b>: <b>1 a 4 semanas</b> después de una <b>diarrea</b> (Salmonella, Shigella, Campylobacter, Yersinia) o de una <b>uretritis</b> (Chlamydia). Rodillas y tobillos, de forma asimétrica; a veces con uretritis y conjuntivitis. La mayoría se quita en meses.</li>
<li><b>Artritis psoriásica</b>: en ~<b>30%</b> de quienes tienen psoriasis. Casi siempre toma unas pocas o muchas articulaciones. Lo que la delata: <b>IFD</b> (las articulaciones de la punta de los dedos) con <b>uñas con hoyitos</b> o despegadas, y <b>dactilitis</b>. En la Rx el hueso se come y se forma a la vez: “<b>lápiz en copa</b>”.</li>
<li><b>Enteropática</b>: con colitis ulcerosa o Crohn. La artritis de rodillas sube y baja con los brotes del intestino; la de la columna va por su cuenta.</li></ul>
<p>Las cuatro comparten anclajes inflamados y cemento nuevo. Lo que cambia es el detonante y la zona que más se afecta.</p>`,
          check: { q: 'Mujer con psoriasis, dolor en las articulaciones de la punta de los dedos y uñas con hoyitos. ¿Qué piensas?', opts: ['Artritis psoriásica', 'Artritis reumatoide', 'Artritis reactiva'], a: 0, why: 'Las IFD con cambios en las uñas son típicas de la psoriásica. La artritis reumatoide respeta las IFD, y la reactiva aparece tras una infección y prefiere las piernas.' } },
        { h: '6. El tratamiento: apagar la alarma y mantener la columna en movimiento', html: `
<ul><li><b>Ejercicio y fisioterapia</b> para todos: mantienen la columna móvil y la postura derecha mientras los albañiles trabajan.</li>
<li><b>AINE</b> (antiinflamatorios como naproxeno o celecoxib): el <b>primer fármaco</b>. Bajan la inflamación y el dolor responde muy bien.</li>
<li>Si no mejora con <b>2 AINE</b> distintos (unas 4 semanas en total): un biológico que corta los mensajeros, <b>anti-TNF</b> (adalimumab, infliximab) o <b>anti-IL-17</b> (secukinumab). Otra opción es un inhibidor de <b>JAK</b> en pastilla. Antes, descarta <b>tuberculosis</b> y hepatitis B, porque pueden despertar.</li>
<li><b>Metotrexato y sulfasalazina no sirven en la columna</b>. Solo ayudan en la artritis de brazos y piernas (la <b>periférica</b>); por eso el metotrexato sí se usa en la psoriásica periférica.</li>
<li><b>Prednisona por boca: no se usa</b>.</li></ul>
<p class="small muted">Si además hay colitis o Crohn: anticuerpo anti-TNF (adalimumab, infliximab). El etanercept no sirve para el intestino y el anti-IL-17 lo puede empeorar.</p>`,
          check: { q: 'Hombre con espondilitis axial activa a pesar de 2 AINE distintos a dosis completa. ¿Qué sigue?', opts: ['Metotrexato cada semana', 'Anti-TNF o anti-IL-17', 'Prednisona por boca'], a: 1, why: 'En la columna solo sirven los fármacos que cortan los mensajeros: anti-TNF o anti-IL-17 (o un JAK). El metotrexato ayuda solo en la artritis periférica y los esteroides orales no se usan.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Hombre joven, dolor lumbar que lo despierta de madrugada y mejora con ejercicio, más ojo rojo doloroso → <b>espondiloartritis axial</b>. Rx normal → <b>RM de sacroiliacas</b>.</li>
<li>Primer tratamiento: <b>AINE + ejercicio</b>. Falla a 2 AINE → <b>anti-TNF o anti-IL-17</b>.</li>
<li>Artritis de rodilla 1 a 4 semanas después de diarrea o uretritis → <b>artritis reactiva</b>: AINE.</li>
<li>Psoriasis + IFD + uñas + dedo en salchicha → <b>artritis psoriásica</b>; para la artritis periférica, <b>metotrexato</b>.</li>
<li>Columna en caña de bambú + caída leve con dolor → <b>TC</b> para buscar fractura.</li>
<li>Muchos años de enfermedad + soplo diastólico → <b>insuficiencia aórtica</b>: la inflamación también alcanza la raíz de la aorta.</li></ul>
<p><b>La trampa</b>: dar <b>metotrexato o prednisona</b> para la enfermedad de la columna, o creer que un <b>HLA-B27 positivo</b> diagnostica.</p>`,
          check: { q: 'Paciente con espondilitis anquilosante de 20 años de evolución y un soplo diastólico nuevo. ¿Qué buscas?', opts: ['Estenosis mitral', 'Prolapso mitral', 'Insuficiencia aórtica'], a: 2, why: 'La inflamación también alcanza la raíz de la aorta y la dilata; la válvula deja de cerrar bien y regresa sangre en la diástole.' } }
      ] },

    oa: { title: 'Osteoartritis desde cero', intro: 'Piensa en la articulación como una carretera con más tráfico del que su cuadrilla puede reparar. Al terminar vas a diagnosticar la osteoartritis sin estudios y a ordenar el tratamiento de lo primero a lo último.',
      steps: [
        { h: '1. Una carretera con más tráfico del que aguanta', html: `
<p>Piensa en la articulación como una <b>carretera</b>. El <b>cartílago</b> es el pavimento liso por donde se deslizan los huesos. Debajo está la <b>base</b> (el hueso subcondral) y alrededor, la cápsula, el sinovio (el forro interno) y los músculos.</p>
<p>Todos los días el peso y el movimiento (el <b>tráfico</b>) dañan un poco el pavimento, y una <b>cuadrilla</b> de células del cartílago (los condrocitos) lo repara.</p>
<p>La <b>osteoartritis (OA)</b> aparece cuando el tráfico <b>daña más rápido de lo que la cuadrilla repara</b>. Salen baches, la base se endurece y en las orillas se acumulan parches de hueso. No es solo “desgaste”: falla <b>toda la articulación</b>.</p>
<p>No hay una inflamación de todo el cuerpo: es un problema <b>mecánico</b> y <b>local</b>. Por eso el laboratorio sale normal.</p>`,
          check: { q: '¿Qué explica mejor por qué aparece la OA?', opts: ['Anticuerpos que atacan el cartílago', 'La carga supera a la reparación', 'Una infección lenta de la articulación'], a: 1, why: 'La OA es un desequilibrio entre carga y reparación: mientras el daño gana, el cartílago se adelgaza. No hay anticuerpos ni microbios, y por eso el laboratorio es normal.' } },
        { h: '2. Qué hace que el tráfico gane', html: `
<p>Todo lo que <b>aumenta la carga</b> o <b>debilita la reparación</b> acelera el daño:</p>
<ul><li>Más tráfico: <b>obesidad</b>, trabajos de carga, <b>mala alineación</b> (rodillas chuecas).</li>
<li>Pavimento ya dañado: <b>lesiones previas</b> (menisco, fracturas).</li>
<li>Cuadrilla más lenta: <b>edad</b> y sexo femenino.</li></ul>
<p>Cuando la cuadrilla va perdiendo, las mismas células del cartílago sueltan <b>enzimas</b> que rompen su colágeno: el pavimento se agrieta y se adelgaza, sobre todo donde más se pisa.</p>
<p>La base responde endureciéndose (<b>esclerosis subcondral</b>), se le hacen huecos (<b>quistes</b>) y en las orillas crecen bordes de hueso: los <b>osteofitos</b>.</p>
<p class="small muted">También hay OA secundaria a otra enfermedad: trauma, cristales, hemocromatosis o acromegalia.</p>`,
          check: { q: 'Mujer de 60 años con obesidad y rodillas en “O”. ¿Por qué tiene más riesgo de OA de rodilla?', opts: ['Más carga sobre el mismo cartílago', 'Más anticuerpos contra el cartílago', 'Más ácido úrico en la articulación'], a: 0, why: 'El peso y la mala alineación concentran la carga en una parte del cartílago, que se daña más rápido de lo que se repara.' } },
        { h: '3. Lo que siente la paciente y por qué', html: `
<ul><li><b>Dolor mecánico</b>: empeora al usar la articulación y mejora en reposo. El cartílago no tiene nervios: duelen la base, la cápsula y el sinovio cuando reciben la carga.</li>
<li><b>Rigidez corta</b>, de <b>menos de 30 minutos</b>, al despertar o tras estar sentada (“gelificación”). Si dura más de 1 hora, piensa en inflamación, como la artritis reumatoide.</li>
<li><b>Crepitación</b> (se siente “arenosa” al moverla) y bultos <b>duros</b> de hueso, no blandos.</li></ul>
<p>Prefiere las articulaciones que cargan o trabajan mucho: <b>rodillas, caderas, columna</b>, la base del pulgar, la base del dedo gordo del pie y los dedos de la mano: nódulos de <b>Heberden</b> en las <b>IFD</b> (la punta) y de <b>Bouchard</b> en las <b>IFP</b> (las del medio).</p>
<p><b>Respeta</b> los nudillos (MCF), la muñeca, el codo y el hombro. Si están afectados, busca otra causa.</p>`,
          check: { q: 'Mujer de 65 años con bultos duros en las articulaciones de la punta de los dedos y rigidez de 10 minutos. ¿Qué tiene?', opts: ['Artritis reumatoide temprana', 'Gota con tofos en los dedos', 'OA con nódulos de Heberden'], a: 2, why: 'Bultos duros de hueso en las IFD con rigidez corta son osteofitos de la OA. La artritis reumatoide respeta las IFD y da rigidez de más de 1 hora.' } },
        { h: '4. Los estudios: casi no hacen falta', html: `
<p>Con <b>45 años o más</b>, dolor que aumenta con la actividad y rigidez ausente o de <b>menos de 30 minutos</b>, el diagnóstico es <b>clínico</b>: no necesitas Rx para decir que es OA.</p>
<ul><li><b>Rx</b>, si la pides: <b>espacio articular disminuido de forma asimétrica</b> (el pavimento se gastó más donde más se pisa), <b>osteofitos</b>, esclerosis y quistes. Ojo: una Rx fea puede doler poco, y al revés, porque el dolor no sale del cartílago.</li>
<li><b>Laboratorio normal</b>: VSG y PCR normales. Si puncionas, el líquido es <b>no inflamatorio</b> (menos de 2,000 leucocitos/µL).</li></ul>
<p>Si ves una OA en un sitio raro (nudillos, muñeca, hombro), busca <b>depósito de pirofosfato de calcio</b> o <b>hemocromatosis</b> (ferritina y saturación de transferrina).</p>`,
          check: { q: 'Hombre de 50 años con OA en el 2º y 3er nudillo de ambas manos, diabetes y piel bronceada. ¿Qué pides?', opts: ['Ferritina y saturación de transferrina', 'Factor reumatoide y anti-CCP en sangre', 'Rx de ambas rodillas para comparar'], a: 0, why: 'Los nudillos no son un sitio típico de OA; con diabetes y piel bronceada sugieren hierro acumulado (hemocromatosis), que se busca con ferritina y saturación.' } },
        { h: '5. Primero, bajar el tráfico', html: `
<p>La base del tratamiento <b>no es una pastilla</b>: es quitarle carga a la carretera y reforzarla.</p>
<ul><li><b>Bajar de peso</b>: cada kilo menos quita unos <b>4 kg</b> de carga a la rodilla en cada paso. Perder <b>5% o más</b> ya mejora el dolor de rodilla y cadera.</li>
<li><b>Ejercicio</b>: fortalecer el músculo (sobre todo el cuádriceps), caminar, nadar o tai chi. El músculo fuerte absorbe el golpe antes de que llegue al cartílago.</li>
<li><b>Bastón en la mano contraria</b> a la rodilla o cadera que duele: se apoya al mismo tiempo que la pierna enferma y se lleva parte del peso.</li>
<li><b>Órtesis</b> en la base del pulgar y educación para cuidar la articulación.</li></ul>
<p>Esto se indica a <b>todos</b>, aunque también reciban fármacos.</p>`,
          check: { q: 'Paciente con OA de la rodilla derecha pregunta en qué mano usar el bastón. ¿Qué le dices?', opts: ['En la derecha, del lado que duele', 'En la izquierda, del lado contrario', 'En la que tenga más fuerza'], a: 1, why: 'Con el bastón del lado contrario, bastón y pierna enferma pisan juntos y el peso se reparte entre los dos; así la rodilla carga menos.' } },
        { h: '6. Calmar el dolor sin dañar más', html: `
<ul><li><b>AINE tópico</b> (gel de diclofenaco) en rodilla y mano: el <b>primer fármaco</b>. Pasa poco a la sangre, así que es el más seguro con edad avanzada, enfermedad renal, úlcera o riesgo cardiovascular. En la cadera no sirve: está muy profunda.</li>
<li><b>AINE oral</b>: es el más eficaz, pero a la <b>dosis más baja y por el menor tiempo</b>, porque daña riñón, estómago y corazón.</li>
<li><b>Esteroide dentro de la rodilla o la cadera</b>: alivia unas semanas en un brote.</li>
<li>Paracetamol: ayuda poco. Duloxetina o tramadol: solo en casos seleccionados.</li>
<li><b>No se recomiendan</b> (ACR 2019): glucosamina, condroitina y ácido hialurónico en rodilla y cadera, ni opioides fuertes por tiempo largo.</li></ul>
<p>Si con todo esto el dolor y la limitación siguen siendo graves: <b>prótesis</b> (artroplastia). Es repavimentar la carretera completa.</p>`,
          check: { q: 'Mujer de 74 años con OA de rodilla y enfermedad renal crónica. ¿Qué fármaco empiezas?', opts: ['Naproxeno oral diario', 'Glucosamina y condroitina', 'Diclofenaco en gel local'], a: 2, why: 'El AINE tópico alivia la rodilla con muy poco paso a la sangre, así que casi no toca el riñón. El oral daña el riñón y la glucosamina no se recomienda.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>45 años o más, dolor que empeora con la actividad, rigidez menor de 30 minutos, crepitación y VSG normal → <b>OA</b>. Diagnóstico <b>clínico</b>, sin Rx.</li>
<li>Primer tratamiento: <b>ejercicio + bajar de peso</b>. Primer fármaco en rodilla: <b>AINE tópico</b>.</li>
<li>Bastón: en la <b>mano contraria</b> a la articulación afectada.</li>
<li>OA en 2º y 3er nudillo + diabetes + piel bronceada → <b>hemocromatosis</b>.</li>
<li>Dolor grave pese a todo el tratamiento → <b>artroplastia</b>.</li></ul>
<p><b>La trampa</b>: escoger <b>glucosamina, condroitina o ácido hialurónico</b> en la rodilla, u opioides fuertes. Y llamar OA a un cuadro que toma nudillos, muñeca u hombro.</p>`,
          check: { q: 'Mujer de 58 años con OA de rodilla y obesidad, sin otros problemas. ¿Qué va primero?', opts: ['Ejercicio y bajar de peso', 'Glucosamina por 6 meses', 'Ácido hialurónico en rodilla'], a: 0, why: 'Quitar carga y fortalecer el músculo atacan la causa: el tráfico que supera la reparación. Glucosamina y ácido hialurónico no se recomiendan.' } }
      ] },

    abordaje: { title: 'Abordaje del dolor articular desde cero', intro: 'Piensa como la central de bomberos que recibe una llamada. Al terminar vas a poder ordenar a cualquier paciente con dolor articular con unas cuantas preguntas y saber cuándo hay que puncionar.',
      steps: [
        { h: '1. Eres la central de bomberos', html: `
<p>Cada paciente con dolor en las articulaciones es una <b>llamada a la central de bomberos</b>, y sus articulaciones son las casas de una colonia.</p>
<p>Un mal operador manda todo el equipo a ciegas; en el paciente, eso es pedir <b>todos los anticuerpos</b> de una vez. Un buen operador primero hace unas cuantas <b>preguntas</b> y con eso ya sabe qué mandar:</p>
<ul><li>¿Arde la <b>casa</b> o el <b>jardín</b>? (articular o periarticular)</li>
<li>¿Es <b>fuego</b> o es una <b>casa vieja</b>? (inflamatorio o mecánico)</li>
<li>¿<b>Cuántas</b> casas, <b>cuáles</b> y <b>desde cuándo</b>?</li></ul>
<p>Los estudios vienen <b>después</b>, para confirmar lo que ya sospechas. Y hay una llamada que no puede esperar: <b>una sola casa que se prendió de golpe</b> (monoartritis aguda).</p>`,
          check: { q: 'Mujer de 35 años con dolor en varias articulaciones. ¿Qué haces primero?', opts: ['Pedir ANA, FR, anti-CCP y HLA-B27', 'Interrogar y explorar para ver el patrón', 'Iniciar prednisona para quitar el dolor'], a: 1, why: 'Sin un patrón clínico los anticuerpos confunden, porque varios salen positivos en gente sana. El interrogatorio y la exploración dicen qué estudio tiene sentido.' } },
        { h: '2. ¿La casa o el jardín? Articular o periarticular', html: `
<p>Alrededor de la articulación hay “jardín”: <b>bursas</b> (bolsitas de líquido que evitan el roce), <b>tendones</b> y sus <b>entesis</b> (donde se pegan al hueso).</p>
<ul><li><b>Articular</b> (arde la casa): duele en <b>todo el arco</b> de movimiento, tanto si el paciente mueve la articulación (movimiento <b>activo</b>) como si tú se la mueves (movimiento <b>pasivo</b>). Puede haber <b>derrame</b> y limitación.</li>
<li><b>Periarticular</b> (arde el jardín: bursitis, tendinitis, entesitis): duele en un <b>punto</b> que se puede señalar con un dedo y solo con <b>ciertos movimientos activos</b>, los que jalan ese tendón. Cuando tú lo mueves con el músculo relajado, duele <b>menos</b>.</li></ul>
<p>Ejemplo: un hombro que duele cuando el paciente levanta el brazo, pero que tú mueves completo casi sin dolor, es el <b>manguito rotador</b> (tendones), no la articulación.</p>`,
          check: { q: 'Dolor en la cara externa de la cadera al apretar un punto y al acostarse de ese lado; la rotación pasiva no duele. ¿Qué es?', opts: ['Artritis de la cadera', 'Necrosis de la cabeza femoral', 'Bursitis trocantérica'], a: 2, why: 'Dolor en un punto que se puede señalar, con el movimiento pasivo sin dolor, viene del “jardín”: la bursa sobre el trocánter. Si fuera la articulación, la rotación pasiva dolería.' } },
        { h: '3. ¿Fuego o casa vieja? Inflamatorio o mecánico', html: `
<ul><li><b>Inflamatorio</b> (fuego): la articulación está <b>hinchada y blanda</b> por líquido y por el forro sinovial engrosado, <b>caliente</b> y a veces roja. La <b>rigidez al despertar es larga</b>: más de 60 minutos (muchos libros dicen más de 30). <b>Mejora al moverse</b>. Puede haber fiebre, cansancio o pérdida de peso, y la <b>VSG y la PCR suben</b>. Piensa en artritis reumatoide, espondiloartritis, lupus, gota o infección.</li>
<li><b>Mecánico</b> (casa vieja): <b>empeora con el uso</b> y mejora en reposo. Rigidez de <b>menos de 30 minutos</b>. El bulto es <b>duro</b>, de hueso. Laboratorio normal. Piensa en <b>osteoartritis</b>.</li></ul>
<p class="small muted">Regla práctica: entre más dura la rigidez al despertar, más probable es que haya fuego.</p>`,
          check: { q: 'Hombre de 70 años: rodilla que duele al caminar y mejora sentado, rigidez de 10 minutos, bulto duro y PCR normal. ¿Qué tipo de dolor es?', opts: ['Mecánico: casa vieja', 'Inflamatorio: fuego', 'Periarticular: jardín'], a: 0, why: 'Empeora con el uso, rigidez corta, bulto de hueso y laboratorio normal: no hay fuego, es una casa vieja como la osteoartritis. El bulto duro es hueso de la propia articulación, no del jardín.' } },
        { h: '4. ¿Cuántas casas, cuáles y desde cuándo?', html: `
<ul><li><b>Cuántas</b>: 1 = <b>mono</b>artritis; 2 a 4 = <b>oligo</b>artritis; 5 o más = <b>poli</b>artritis.</li>
<li><b>Desde cuándo</b>: <b>aguda</b>, menos de 6 semanas (infección, cristales, virus); <b>crónica</b>, 6 semanas o más (artritis reumatoide, espondiloartritis, lupus).</li></ul>
<p>Con eso, el <b>patrón</b> casi te da el nombre:</p>
<ul><li>Poli <b>simétrica</b> de nudillos (MCF), IFP (las del medio de los dedos) y muñecas, crónica → <b>artritis reumatoide</b>. Si es aguda, piensa en <b>virus</b> (parvovirus B19, hepatitis B o C, chikungunya) o en un lupus que empieza.</li>
<li>Oligo <b>asimétrica</b> de piernas + dolor de talón o lumbalgia inflamatoria → <b>espondiloartritis</b> o artritis reactiva.</li>
<li>Punta de los dedos (<b>IFD</b>) → osteoartritis o psoriásica.</li>
<li>Base del dedo gordo del pie, de golpe → <b>gota</b>.</li>
<li><b>Migratoria</b> (una se apaga y otra se prende) → fiebre reumática, gonococo o endocarditis.</li></ul>`,
          check: { q: 'Mujer de 30 años con manos hinchadas de ambos lados desde hace 10 días y exantema; su hijo tuvo “cachetes rojos”. ¿Qué piensas primero?', opts: ['Artritis reumatoide', 'Gota poliarticular', 'Parvovirus B19'], a: 2, why: 'Una poliartritis simétrica de menos de 6 semanas tras contacto con un niño enfermo apunta a un virus. La artritis reumatoide es crónica: se piensa en ella cuando dura 6 semanas o más.' } },
        { h: '5. Una sola casa que se prende de golpe: pica antes de pensar', html: `
<p>Una <b>monoartritis aguda</b> (una articulación caliente, hinchada y muy dolorosa) puede ser un <b>intruso</b> que prendió el fuego: una <b>infección</b>. La artritis séptica destruye el cartílago en <b>días</b>.</p>
<p>Por eso, <b>siempre artrocentesis</b> (sacar líquido con aguja) antes de tratar: <b>Gram, cultivo, conteo de células y cristales</b>. Sin líquido no se puede descartar infección.</p>
<ul><li>No inflamatorio (osteoartritis): 200 a 2,000 leucocitos/µL.</li>
<li>Inflamatorio (artritis reumatoide, gota): 2,000 a 50,000.</li>
<li><b>Séptico</b>: casi siempre más de <b>50,000</b>, casi todos neutrófilos. Ojo: el gonococo o un paciente inmunosuprimido pueden dar menos. Manda el cultivo, no solo la cifra.</li></ul>
<p>El intruso más común es <b>S. aureus</b>; en jóvenes con vida sexual activa, el <b>gonococo</b>. Encontrar cristales <b>no descarta</b> infección: pueden estar juntos.</p>
<p class="small muted">Infiltrar esteroide sin el resultado del líquido es apagar la alarma con el intruso todavía adentro.</p>`,
          check: { q: 'Hombre de 60 años con la rodilla roja y caliente desde ayer y fiebre. Ya ha tenido gota. ¿Qué haces primero?', opts: ['Dar colchicina porque ya tuvo gota', 'Puncionar la rodilla y estudiar el líquido', 'Infiltrar esteroide para bajar la inflamación'], a: 1, why: 'Tener gota no descarta una infección, y las dos pueden estar juntas. Solo el líquido (Gram, cultivo, células y cristales) lo aclara, y un esteroide con infección sería peligroso.' } },
        { h: '6. Los estudios: el humo y las alarmas', html: `
<ul><li><b>VSG y PCR</b> son el <b>humo</b>: dicen que hay fuego, no dónde ni de qué tipo.</li>
<li><b>Factor reumatoide</b>: una alarma que suena con muchas cosas (hepatitis C, endocarditis, vejez). El <b>anti-CCP</b> casi solo suena en artritis reumatoide (especificidad ~<b>95%</b>).</li>
<li><b>ANA</b>: sale en más de <b>95%</b> de los lupus, pero también en gente sana (~13% a título 1:80). Pídelo solo si sospechas lupus. Los específicos son <b>anti-DNA de doble cadena</b> y <b>anti-Sm</b>.</li>
<li><b>HLA-B27</b>: apoya una espondiloartritis, no la diagnostica.</li>
<li><b>Ácido úrico</b>: puede salir <b>normal</b> durante un ataque de gota.</li></ul>
<p>Regla: un anticuerpo positivo <b>sin clínica</b> no es enfermedad. Primero las preguntas y luego la alarma que corresponde.</p>`,
          check: { q: 'Mujer de 45 años con cansancio, sin artritis, sin exantema ni otros datos, y ANA 1:80. ¿Qué significa?', opts: ['Puede ser normal: sin clínica no es lupus', 'Tiene lupus y hay que tratarlo ya', 'Necesita hidroxicloroquina preventiva'], a: 0, why: 'Muchas personas sanas, sobre todo mujeres, tienen ANA a título bajo. Un anticuerpo solo vale cuando la clínica ya hace sospechar la enfermedad.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Monoartritis aguda caliente, con o sin fiebre → <b>artrocentesis</b> antes de cualquier tratamiento.</li>
<li>Líquido con <b>más de 50,000 leucocitos</b>, casi todos neutrófilos, aunque el Gram salga negativo → <b>tratar como séptica</b>: antibiótico IV y drenaje.</li>
<li>Joven con vida sexual activa: tendones inflamados + pústulas en la piel + dolor que salta de articulación → <b>gonococo diseminado</b>: ceftriaxona.</li>
<li>Poliartritis aguda simétrica de manos con exantema tras contacto con un niño → <b>parvovirus B19</b>, no artritis reumatoide.</li>
<li>Hombro que duele cuando el paciente lo mueve, pero no cuando tú lo mueves → <b>periarticular</b> (manguito rotador).</li></ul>
<p><b>La trampa</b>: infiltrar esteroide en una articulación caliente sin descartar infección, o diagnosticar con un <b>ANA o un FR positivo sin clínica</b>.</p>`,
          check: { q: 'Mujer de 22 años con fiebre, pústulas en la piel, dolor que salta de una articulación a otra y tendones inflamados en el dorso de la mano. ¿Qué le das?', opts: ['Prednisona', 'Colchicina', 'Ceftriaxona'], a: 2, why: 'Tenosinovitis, pústulas y dolor migratorio en una persona joven con vida sexual activa es gonococo diseminado: necesita antibiótico. Un esteroide empeoraría la infección.' } }
      ] }
  }
};
