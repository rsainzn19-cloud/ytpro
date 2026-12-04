// “Entiéndelo desde cero” · Neumología (alta prioridad): asma, EPOC y neumonía.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Cada tema usa una sola analogía de principio a fin: manguera irritable que se aprieta y se suelta (asma) ·
// globos viejos que ya no se desinflan solos (epoc) · edificio de cuartitos invadido (neumonia).
export default {
  facil: {
    asma: { title: 'Asma desde cero', intro: 'Piensa en una manguera irritable que se aprieta y se vuelve a soltar. Al final vas a saber diagnosticar el asma, escoger el inhalador correcto y reconocer una crisis que se está agotando.',
      steps: [
        { h: '1. Una manguera irritable que se aprieta', html: `
<p>Los <b>bronquios</b> son las mangueras que llevan el aire a los pulmones. Cada una tiene alrededor un <b>anillo de músculo</b>.</p>
<p>En el asma la manguera está <b>irritada todo el tiempo</b>: su pared interna está <b>inflamada</b>, hinchada y hace moco. Por eso es “nerviosa”: ante algo que la molesta, el músculo <b>se aprieta como un puño</b> y el aire pasa con dificultad.</p>
<p>La clave del asma: ese apretón <b>se suelta</b>, solo o con medicina. Por eso se llama obstrucción <b>reversible</b>. Entre crisis el tubo puede quedar abierto y el soplido salir normal, aunque la pared siga inflamada por dentro.</p>
<p>Hay dos problemas y por eso hay dos tipos de medicina:</p>
<ul><li>la <b>pared inflamada</b> se calma con <b>corticoide inhalado</b>;</li>
<li>el <b>músculo apretado</b> se afloja con un <b>broncodilatador</b> (por ejemplo, salbutamol).</li></ul>`,
          check: { q: 'Una paciente con asma tiene sibilancias en la crisis, pero una semana después su pulmón suena normal. ¿Qué lo explica?', opts: ['El músculo del bronquio se aflojó y el tubo se abrió', 'El tejido pulmonar dañado se reparó en esa semana', 'El moco se secó y por eso ya no hay obstrucción'], a: 0, why: 'El asma es obstrucción reversible: el músculo que apretaba la manguera se relaja. Si el daño fuera permanente (como en la EPOC), no volvería a la normalidad.' } },
        { h: '2. Qué la irrita y qué siente la paciente', html: `
<p>La manguera nerviosa se aprieta con <b>desencadenantes</b>: alérgenos (polvo, polen, mascotas), <b>infecciones virales</b>, ejercicio, aire frío, humo, reflujo, <b>aspirina o AINE</b> (antiinflamatorios como ibuprofeno) en algunas personas y <b>betabloqueadores</b>.</p>
<p>¿Por qué los betabloqueadores? El músculo bronquial se relaja cuando se estimula su <b>receptor beta-2</b> (así funciona el salbutamol). Un betabloqueador tapa ese “botón de relajar”, <b>incluso en gotas para los ojos</b>.</p>
<p>Los síntomas salen del mecanismo:</p>
<ul><li>el aire que pasa por un tubo estrecho <b>silba</b>: <b>sibilancias</b>;</li>
<li>sacar el aire cuesta más que meterlo: <b>disnea</b> y <b>opresión</b> en el pecho;</li>
<li>la pared irritada y el moco provocan <b>tos</b>, típicamente <b>de noche o de madrugada</b>.</li></ul>
<p>Todo es <b>variable</b>: va y viene según los desencadenantes.</p>`,
          check: { q: 'Paciente con asma controlada empieza gotas de timolol para glaucoma y a los días tiene una crisis. ¿Por qué?', opts: ['Las gotas le dan rinitis y eso la irrita', 'Las gotas le provocan reflujo nocturno', 'Bloquea el receptor que relaja el bronquio'], a: 2, why: 'El timolol es un betabloqueador: tapa el receptor beta-2 que relaja el músculo bronquial, y la manguera se aprieta. Por eso se evitan los betabloqueadores no selectivos en asma.' } },
        { h: '3. Cómo se demuestra: la espirometría', html: `
<p>En la <b>espirometría</b> la paciente sopla lo más fuerte que puede. Se miden dos cosas:</p>
<ul><li><b>FEV₁</b>: el aire que saca en el <b>primer segundo</b>;</li>
<li><b>FVC</b>: todo el aire que saca.</li></ul>
<p>Si la manguera está apretada, el primer segundo sale poco aire: <b>FEV₁/FVC menor de 0.7</b> = obstrucción.</p>
<p>Luego se le da <b>salbutamol</b> y sopla otra vez. Si el FEV₁ sube <b>≥12 % y ≥200 mL</b>, el apretón se soltó: obstrucción <b>reversible</b>, eso es asma.</p>
<p>¿Y si el día del estudio la manguera está tranquila y todo sale normal? Entonces se provoca a propósito con el <b>reto con metacolina</b>: si el FEV₁ cae ≥20 %, el bronquio es hiperreactivo. Otra opción es medir el flujo pico varios días: si varía <b>más de 10 %</b>, apoya asma.</p>`,
          check: { q: 'Joven con tos nocturna y sibilancias que van y vienen. Hoy su espirometría salió normal. ¿Qué haces?', opts: ['Descartas asma porque salió normal', 'Pides un reto con metacolina', 'Pides solo una radiografía de tórax'], a: 1, why: 'Entre crisis la manguera puede estar abierta y la espirometría salir normal. La metacolina irrita el bronquio a propósito: si se cierra de más, es asma.' } },
        { h: '4. El tratamiento diario: calmar la pared, no solo aflojar el músculo', html: `
<p>El <b>salbutamol</b> (un SABA: broncodilatador de acción corta) afloja el músculo en minutos, pero <b>no toca la inflamación</b>. Usarlo solo es aflojar la manguera sin desinflamar su pared: la irritación sigue y <b>aumenta el riesgo de crisis graves y de muerte</b>. Por eso <b>nunca SABA solo</b>.</p>
<p>Hoy la guía internacional (GINA) prefiere un solo inhalador con las dos medicinas: <b>budesonida-formoterol</b>.</p>
<ul><li><b>budesonida</b> = corticoide inhalado que calma la pared;</li>
<li><b>formoterol</b> = broncodilatador que actúa rápido y dura horas.</li></ul>
<p>Asma leve: lo usa <b>solo cuando tiene síntomas</b> (a demanda). Si no se controla, lo usa <b>diario y también como rescate</b> (MART) y se sube la dosis. En el paso más alto se agrega tiotropio (broncodilatador de larga acción) o un <b>biológico</b> (anticuerpo que apaga una vía de la inflamación alérgica) y se refiere.</p>
<p class="small muted">Antes de subir de paso revisa técnica del inhalador y apego. Enjuagarse la boca evita la candidiasis oral.</p>`,
          check: { q: 'Paciente con asma leve usa solo salbutamol cuando silba, unas dos veces al mes. ¿Qué cambias?', opts: ['Budesonida-formoterol cuando tenga síntomas', 'Salbutamol diario aunque no tenga síntomas', 'Un broncodilatador largo sin corticoide'], a: 0, why: 'Cada vez que usa budesonida-formoterol también recibe corticoide y calma la pared. Más salbutamol o un broncodilatador largo sin corticoide dejan la inflamación sin tratar.' } },
        { h: '5. La crisis: cuando la manguera casi se cierra', html: `
<p>En una crisis grave la paciente <b>habla en palabras sueltas</b>, respira a más de 30 por minuto, su frecuencia cardiaca pasa de 120 y su saturación baja de 90 %.</p>
<p>El tratamiento ataca las dos partes:</p>
<ul><li><b>oxígeno</b> (meta SatO₂ 93–95 %);</li>
<li><b>salbutamol</b> inhalado cada 20 minutos la primera hora, más <b>ipratropio</b> (otro broncodilatador) si es grave: aflojan el músculo;</li>
<li><b>esteroide sistémico temprano</b> (prednisona oral o metilprednisolona IV): calma la pared;</li>
<li><b>sulfato de magnesio 2 g IV</b> si no responde: relaja el músculo por otra vía.</li></ul>
<p><b>Señales de agotamiento</b>: somnolencia, <b>tórax silencioso</b> (pasa tan poco aire que ya ni silba) y <b>PaCO₂</b> (el CO₂ de la sangre) <b>normal o alta</b>. Respirando rápido, la paciente debería “soplar” el CO₂ y tenerlo bajo; si sube, ya no puede más. Eso es <b>intubación</b>.</p>`,
          check: { q: 'Crisis asmática tras 1 hora de tratamiento: está somnolienta, ya casi no silba y su PaCO₂ es 45. ¿Qué significa?', opts: ['Mejora: ya no tiene sibilancias', 'Está estable: su CO₂ es normal', 'Se agota: prepárate para intubar'], a: 2, why: 'Con taquipnea el CO₂ debería estar bajo; uno “normal” con somnolencia y tórax silencioso indica que los músculos se cansaron y casi no entra aire.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Síntomas variables + FEV₁/FVC menor de 0.7 + FEV₁ que sube <b>≥12 % y 200 mL</b> con salbutamol → <b>asma</b>. Espirometría normal con sospecha → <b>reto con metacolina</b>.</li>
<li>Asma leve → <b>budesonida-formoterol a demanda</b>. <b>Nunca SABA solo</b>.</li>
<li>Crisis: O₂, salbutamol (± ipratropio), <b>esteroide sistémico</b>; si no responde → <b>sulfato de magnesio IV</b>.</li>
<li>Somnolencia, tórax silencioso y <b>PaCO₂ normal o alta</b> → <b>intubar</b>.</li>
<li>Asma + <b>pólipos nasales</b> + crisis con aspirina o AINE → <b>triada de Samter</b>: evitar AINE, montelukast.</li></ul>
<p><b>Trampa clásica</b>: un “betabloqueador inocente”, incluso en gotas para glaucoma, o un AINE para el dolor, como causa de broncoespasmo grave.</p>`,
          check: { q: 'Mujer con asma y pólipos nasales tiene broncoespasmo una hora después de tomar ibuprofeno. ¿Qué tiene?', opts: ['Asma inducida por el ejercicio', 'Triada de Samter (EREA)', 'Disfunción de cuerdas vocales'], a: 1, why: 'Asma + pólipos nasales + reacción a aspirina o AINE es la enfermedad respiratoria exacerbada por aspirina (Samter): se evitan los AINE y ayuda el montelukast.' } }
      ] },

    epoc: { title: 'EPOC desde cero', intro: 'Piensa en globos viejos que ya no se desinflan solos. Al final vas a saber confirmar la EPOC, escoger el tratamiento según el grupo GOLD y manejar una exacerbación sin dormir al paciente con oxígeno.',
      steps: [
        { h: '1. Globos viejos que ya no se desinflan solos', html: `
<p>Al final de cada bronquio hay racimos de <b>alvéolos</b>: globitos donde el aire entrega el oxígeno a la sangre. Un globo sano es <b>elástico</b>: se infla al inhalar y se desinfla solo al exhalar, como un globo de fiesta nuevo.</p>
<p>Años de <b>humo de tabaco o de leña</b> hacen dos daños:</p>
<ul><li>rompen las paredes de los globos y les quitan el elástico: <b>enfisema</b>;</li>
<li>engrosan y llenan de moco los tubos que llegan a ellos: <b>bronquitis crónica</b>.</li></ul>
<p>Resultado: el aire <b>entra, pero no sale completo</b>; se queda atrapado. Eso es la <b>EPOC</b> (enfermedad pulmonar obstructiva crónica).</p>
<p>La diferencia con el asma: aquí el daño es <b>permanente</b>. Ningún medicamento le devuelve el elástico al globo. Los inhaladores abren los tubos lo más posible; lo que frena el daño es <b>quitar el humo</b>.</p>`,
          check: { q: 'Fumador de 60 años con EPOC recibe salbutamol y su obstrucción mejora muy poco. ¿Por qué?', opts: ['El humo bloquea el efecto del salbutamol', 'El daño de globos y tubos es permanente', 'La dosis de salbutamol fue insuficiente'], a: 1, why: 'El salbutamol solo afloja el músculo del bronquio. Un globo sin elástico y un tubo engrosado no se arreglan con eso: por eso la obstrucción de la EPOC no se revierte por completo.' } },
        { h: '2. Aire atrapado: lo que ves en el paciente', html: `
<p>Si el aire no sale completo, cada respiración deja un poco más adentro y el pulmón queda <b>sobreinflado</b>:</p>
<ul><li>el pecho se ve como barril (<b>tórax en tonel</b>) y el diafragma queda <b>aplanado</b>;</li>
<li>exhala con los <b>labios fruncidos</b>: ese freno en la boca mantiene abiertos los tubos flojos y deja salir más aire;</li>
<li>la <b>disnea</b> empieza con el esfuerzo y avanza con los años;</li>
<li>los tubos con moco dan <b>tos con flema</b>; si dura ≥3 meses al año por 2 años seguidos, es bronquitis crónica.</li></ul>
<p>Con menos globos útiles entra poco oxígeno (<b>hipoxemia</b>). El riñón lo detecta y manda más eritropoyetina, la orden de fabricar eritrocitos: <b>policitemia</b>. La falta de oxígeno también cierra los vasos del pulmón; el lado derecho del corazón se cansa de empujar y aparece edema de piernas: <b>cor pulmonale</b>.</p>`,
          check: { q: 'Paciente con EPOC tiene hematocrito de 58 %. ¿Qué lo explica?', opts: ['Pierde agua al respirar tan rápido', 'El humo estimula directamente la médula', 'Poco oxígeno: el riñón pide más eritrocitos'], a: 2, why: 'La hipoxemia crónica hace que el riñón libere más eritropoyetina y la médula fabrique más eritrocitos para cargar más oxígeno. Es policitemia secundaria.' } },
        { h: '3. Cómo se confirma: espirometría después del broncodilatador', html: `
<p>La EPOC se sospecha en alguien con <b>síntomas</b> (disnea, tos, flema) y <b>exposición</b> (tabaco, humo de leña, trabajo). Se confirma con la <b>espirometría</b>.</p>
<p>Sopla, se le da un <b>broncodilatador</b> y vuelve a soplar. Cuenta el soplido de <b>después</b>. ¿Por qué? Para quitar la parte que sí se suelta; lo que sigue cerrado es el daño fijo. Si el <b>FEV₁/FVC posbroncodilatador es menor de 0.70</b>, hay EPOC.</p>
<p>Qué tan grave es la obstrucción lo dice el <b>FEV₁</b> (aire del primer segundo) comparado con lo esperado: <b>GOLD 1</b> ≥80 % · <b>GOLD 2</b> 50–79 % · <b>GOLD 3</b> 30–49 % · <b>GOLD 4</b> menor de 30 %.</p>
<p>La radiografía muestra los globos sobreinflados (pulmón grande, diafragmas planos), pero <b>no diagnostica</b>. A todos se les mide una vez la <b>alfa-1 antitripsina</b>: su falta da enfisema en jóvenes, en las bases.</p>
<p class="small muted">Índice tabáquico (paquetes-año) = cigarros al día × años ÷ 20.</p>`,
          check: { q: 'Fumador con tos crónica y radiografía con hiperinsuflación; nunca se ha hecho espirometría. ¿Tiene diagnóstico de EPOC?', opts: ['No: falta espirometría posbroncodilatador', 'Sí: la radiografía lo confirma', 'Sí: el tabaquismo basta para decirlo'], a: 0, why: 'Sin espirometría no hay diagnóstico de EPOC: la radiografía y el tabaquismo solo la hacen sospechar. Se necesita demostrar FEV₁/FVC menor de 0.70 después del broncodilatador.' } },
        { h: '4. Abrir los tubos: broncodilatadores de larga acción', html: `
<p>Los globos no se reparan, pero se pueden <b>abrir los tubos</b> para que salga más aire atrapado. Así baja la disnea y hay menos crisis. El pilar son dos broncodilatadores que duran 12 a 24 horas:</p>
<ul><li><b>LAMA</b> (antimuscarínico de larga acción, como tiotropio): bloquea la señal del nervio que aprieta el bronquio;</li>
<li><b>LABA</b> (beta-2 de larga acción: formoterol, salmeterol): relaja el músculo como el salbutamol, pero por muchas horas.</li></ul>
<p>Se eligen según el <b>grupo GOLD</b>:</p>
<ul><li><b>A</b> (pocos síntomas, sin crisis importantes): un broncodilatador;</li>
<li><b>B</b> (más síntomas) y <b>E</b> (≥2 exacerbaciones al año o ≥1 con hospitalización): <b>LAMA + LABA</b>.</li></ul>
<p>El <b>corticoide inhalado</b> no es el pilar porque aumenta el riesgo de <b>neumonía</b>. Solo se agrega a LAMA + LABA si hay exacerbaciones y <b>eosinófilos</b> en sangre (células de la inflamación alérgica) altos, sobre todo ≥300. Siempre lleva salbutamol de rescate.</p>`,
          check: { q: 'Paciente con EPOC, 2 hospitalizaciones este año y eosinófilos de 80. Solo usa tiotropio. ¿Qué haces?', opts: ['Cambiar a salbutamol cada 6 horas', 'Agregar un LABA: queda LAMA + LABA', 'Cambiar a corticoide inhalado solo'], a: 1, why: 'Es grupo E: necesita dos broncodilatadores largos. Con eosinófilos bajos el corticoide inhalado casi no ayuda y sí aumenta el riesgo de neumonía.' } },
        { h: '5. Lo que alarga la vida: quitar el humo y dar oxígeno', html: `
<p>Los inhaladores sobre todo quitan falta de aire y evitan crisis. Las dos medidas clásicas que <b>alargan la vida</b>, las que pregunta el examen, son:</p>
<ul><li><b>Dejar de fumar</b> (y alejarse del humo de leña): es lo único que frena la destrucción de más globos. Ayudan la vareniclina, los parches de nicotina o el bupropión.</li>
<li><b>Oxígeno crónico</b> al menos <b>15 horas al día</b> si en reposo tiene <b>PaO₂ ≤55 mmHg o SatO₂ ≤88 %</b>; o PaO₂ de 56 a 59 si ya hay cor pulmonale o policitemia. El oxígeno relaja los vasos del pulmón y el corazón derecho deja de trabajar de más.</li></ul>
<p>Además: <b>vacunas</b> (influenza, neumococo, COVID, virus sincitial respiratorio), porque las infecciones desatan las crisis; y <b>rehabilitación pulmonar</b>, que entrena los músculos para hacer más con menos aire.</p>`,
          check: { q: 'Paciente con EPOC sin cor pulmonale; en reposo su PaO₂ es de 53 mmHg. ¿Qué indicas?', opts: ['Oxígeno al menos 15 horas al día', 'Oxígeno solo cuando tenga disnea', 'Nada: su PaO₂ es aceptable'], a: 0, why: 'Una PaO₂ de 55 o menos en reposo es hipoxemia crónica: el oxígeno muchas horas al día reduce la mortalidad. Darlo solo a ratos no tiene ese beneficio.' } },
        { h: '6. La exacerbación: cuando los tubos se tapan de golpe', html: `
<p>Una <b>exacerbación</b> es un empeoramiento agudo de la disnea, la tos o la flema. Casi siempre la causa es una <b>infección</b> (virus, <i>H. influenzae</i>, neumococo) que inflama y llena de moco unos tubos que ya estaban estrechos.</p>
<ul><li><b>Salbutamol + ipratropio</b> para abrir los tubos y <b>prednisona 40 mg por 5 días</b> para desinflamarlos.</li>
<li><b>Antibiótico</b> si la flema se volvió <b>purulenta</b> y además hay más disnea o más flema (o si necesita ventilador).</li>
<li><b>Oxígeno con meta de 88–92 %</b>. Muchos de estos pacientes ya retienen CO₂; demasiado oxígeno desordena el reparto de aire y sangre en el pulmón y baja el impulso para respirar: el CO₂ sube más y se duermen.</li>
<li>Si la gasometría muestra <b>pH ≤7.35 con PaCO₂ >45</b> (acidosis respiratoria): <b>ventilación no invasiva</b> (VMNI). La mascarilla empuja el aire y ayuda a los músculos cansados; reduce intubaciones y muertes.</li></ul>`,
          check: { q: 'Exacerbación de EPOC: pH 7.30, PaCO₂ 64, despierto y cooperador. ¿Qué agregas?', opts: ['Oxígeno al 100 % con mascarilla', 'Observar: es su gasometría habitual', 'Ventilación no invasiva (VMNI)'], a: 2, why: 'El pH bajo con CO₂ alto indica que los músculos ya no alcanzan a sacar el CO₂: la VMNI los ayuda y evita la intubación. Oxígeno al 100 % subiría todavía más el CO₂.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Diagnóstico: <b>FEV₁/FVC menor de 0.70 posbroncodilatador</b> + síntomas + exposición (tabaco o leña).</li>
<li>Lo que alarga la vida: <b>dejar de fumar</b> y <b>oxígeno ≥15 h/día</b> si PaO₂ ≤55 o SatO₂ ≤88 %.</li>
<li>Grupos B y E: <b>LAMA + LABA</b>; corticoide inhalado agregado si hay exacerbaciones y eosinófilos altos (≥300).</li>
<li>Exacerbación con <b>pH ≤7.35 y PaCO₂ >45</b> → <b>VMNI</b>. Meta de saturación <b>88–92 %</b>.</li>
<li>Joven con enfisema en las bases (a veces con daño hepático) → <b>déficit de alfa-1 antitripsina</b>.</li></ul>
<p><b>Trampa clásica</b>: diagnosticar EPOC sin espirometría posbroncodilatador porque “fuma y tose”, o dar oxígeno al 100 % y que el paciente se duerma por hipercapnia.</p>`,
          check: { q: 'Mujer de 38 años con enfisema en las bases de ambos pulmones y cirrosis sin consumo de alcohol. ¿Qué buscas?', opts: ['Asma alérgica de larga evolución', 'Déficit de alfa-1 antitripsina', 'Exposición laboral a asbesto'], a: 1, why: 'Enfisema joven y basal, más daño hepático, es el patrón del déficit de alfa-1 antitripsina: esa proteína frena las enzimas de los neutrófilos que rompen los globos; sin ella se destruyen desde joven.' } }
      ] },

    neumonia: { title: 'Neumonía desde cero', intro: 'Piensa en un edificio de cuartitos invadido. Al final vas a saber reconocer una neumonía, decidir con CURB-65 dónde se trata y escoger el antibiótico según dónde se contagió.',
      steps: [
        { h: '1. Un edificio de cuartitos invadido', html: `
<p>Imagina el pulmón como un <b>edificio con millones de cuartitos</b>: los <b>alvéolos</b>. En cada cuarto el aire entra por la puerta (el bronquio) y le entrega oxígeno a la sangre que pasa por la pared.</p>
<p>En la <b>neumonía</b> un <b>invasor</b> (bacteria o virus) llega a los cuartos, casi siempre respirado o aspirado desde la boca. Llegan los defensores, los <b>neutrófilos</b>, y la pelea llena los cuartos de <b>pus y líquido</b>. Una zona con los cuartos llenos se llama <b>consolidación</b>.</p>
<p>Un cuarto lleno de pus <b>no recibe aire</b>, pero la sangre sigue pasando por su pared y sale sin cargar oxígeno: por eso baja la saturación.</p>
<p>Para tratarla te haces tres preguntas: <b>¿es neumonía?</b>, <b>¿qué tan grave está?</b> y <b>¿quién es el invasor más probable?</b> Con eso escoges el antibiótico.</p>`,
          check: { q: '¿Por qué un paciente con neumonía de todo un lóbulo tiene saturación de 88 %?', opts: ['El bronquio se cierra por un espasmo', 'Los alvéolos perdieron su elástico', 'Los alvéolos llenos de pus no reciben aire'], a: 2, why: 'La sangre pasa por cuartos llenos de pus donde no hay aire y regresa sin oxígeno. El espasmo es del asma y la pérdida de elástico es del enfisema.' } },
        { h: '2. Cómo reconoces la invasión', html: `
<p>La pelea se nota en todo el cuerpo y en el pecho:</p>
<ul><li><b>fiebre</b> y escalofríos: la respuesta de los defensores;</li>
<li><b>tos con esputo</b>: el pulmón intenta sacar el pus;</li>
<li><b>dolor pleurítico</b> (aumenta al respirar): la pelea llega a la <b>pleura</b>, la funda que forra el pulmón por fuera; su capa pegada a las costillas sí tiene nervios del dolor;</li>
<li><b>disnea</b> y respiración rápida: quedan menos cuartos útiles.</li></ul>
<p>Al explorar, un lóbulo con los cuartos llenos ya no tiene aire: suena <b>mate</b> al percutir. Y como está sólido, <b>transmite mejor la voz</b>: <b>aumento de vibraciones</b>, <b>soplo tubario</b> y egofonía. El líquido en los cuartos se oye como <b>estertores</b>.</p>
<p>La <b>radiografía de tórax</b> confirma: muestra una mancha blanca nueva, el <b>infiltrado</b>. Tos + fiebre + infiltrado nuevo = neumonía.</p>
<p class="small muted">En ancianos puede llegar sin fiebre: solo confusión, caídas o respiración rápida.</p>`,
          check: { q: 'Señora de 84 años llega por confusión y una caída; no tiene fiebre y respira 28 por minuto. ¿Qué no debes olvidar?', opts: ['Pedir radiografía: puede ser neumonía', 'Sin fiebre no puede ser neumonía', 'Es por su edad: puede irse a casa'], a: 0, why: 'En el anciano la neumonía muchas veces no da fiebre; la confusión y la respiración rápida pueden ser lo único. La radiografía busca el infiltrado nuevo.' } },
        { h: '3. ¿Qué tan grave? CURB-65 decide dónde se trata', html: `
<p>Antes de escoger el arma, mide <b>cuánto daño le hace la invasión al resto del cuerpo</b>. Para eso está <b>CURB-65</b>: un punto por cada letra.</p>
<ul><li><b>C</b>onfusión: al cerebro le llega poco oxígeno o hay sepsis;</li>
<li><b>U</b>rea mayor de 7 mmol/L (BUN mayor de 19): el riñón está sufriendo;</li>
<li><b>R</b>espiración ≥30 por minuto: el pulmón no alcanza;</li>
<li><b>B</b>aja presión: sistólica menor de 90 o diastólica ≤60;</li>
<li>edad <b>≥65</b> años.</li></ul>
<p>Resultado: <b>0–1 → casa</b> · <b>2 → hospital</b> · <b>≥3 → hospital y considerar UCI</b>.</p>
<p>Va <b>directo a UCI</b> quien tiene choque que necesita vasopresor o necesita ventilación mecánica (criterios mayores de IDSA/ATS).</p>`,
          check: { q: 'Hombre de 70 años con neumonía: orientado, respira 32 por minuto, PA 120/80, urea normal. ¿Qué haces?', opts: ['Tratarlo en casa con amoxicilina', 'Hospitalizar: CURB-65 de 2', 'Ingresarlo directo a la UCI'], a: 1, why: 'Suma un punto por la edad y otro por la respiración: CURB-65 de 2 es hospital. No tiene choque ni necesita ventilador, así que la UCI no es obligada.' } },
        { h: '4. ¿Quién es el invasor? Depende de dónde se contagió', html: `
<p>Casi nunca sabes el microbio al empezar, así que lo adivinas por el “barrio” donde se contagió.</p>
<ul><li><b>En la comunidad</b> (NAC, neumonía adquirida en la comunidad): el <b><i>S. pneumoniae</i></b> (neumococo) es el número 1 en todos lados. También virus (influenza, COVID) y los <b>atípicos</b>: <i>Mycoplasma</i> (jóvenes, tos seca), <i>Chlamydophila</i> y <b><i>Legionella</i></b> (agua de aire acondicionado y torres de enfriamiento; diarrea, <b>hiponatremia</b> y confusión).</li>
<li><b>En el hospital</b> (después de 48 horas internado, o con ventilador): <b><i>Pseudomonas</i></b>, enterobacterias y <b>MRSA</b> (estafilococo resistente).</li></ul>
<p>Detalle clave: los antibióticos <b>betalactámicos</b> (amoxicilina, ceftriaxona) rompen la pared de la bacteria. Los atípicos <b>no tienen pared o se esconden dentro de las células</b>, así que no los alcanzan. Para ellos se usa <b>macrólido</b> (azitromicina), <b>doxiciclina</b> o <b>quinolona respiratoria</b>.</p>`,
          check: { q: 'Hombre de 55 años con neumonía, diarrea, sodio de 126 y confusión; no mejora con ceftriaxona sola. ¿Qué pasa?', opts: ['Neumococo resistente: subir la dosis', 'Necesita más días de la misma ceftriaxona', 'Legionella: la ceftriaxona no la alcanza'], a: 2, why: 'Diarrea, hiponatremia y confusión sugieren Legionella, que vive dentro de las células donde el betalactámico no llega. Se confirma con antígeno urinario y se trata con macrólido o quinolona.' } },
        { h: '5. Qué ejército mandar: el antibiótico empírico', html: `
<p><b>Empírico</b> = el antibiótico que das antes de saber el microbio, cubriendo a los sospechosos de ese barrio y esa gravedad (IDSA/ATS):</p>
<ul><li><b>Casa, paciente sano</b>: <b>amoxicilina</b> (o doxiciclina). Un macrólido solo sirve únicamente donde la resistencia del neumococo a macrólidos es menor de 25 %, y en muchos lugares es mayor.</li>
<li><b>Casa, con enfermedades</b> (diabetes, EPOC, corazón, riñón): amoxicilina-clavulanato + macrólido o doxiciclina, o una <b>quinolona respiratoria</b> sola (levofloxacino, moxifloxacino).</li>
<li><b>Hospital</b>: <b>ceftriaxona + azitromicina</b> (la ceftriaxona para el neumococo, la azitromicina para los atípicos), o quinolona respiratoria sola. En UCI: ceftriaxona + azitromicina o + quinolona.</li>
<li>Riesgo de <b>MRSA</b>: agregar <b>vancomicina o linezolid</b>. Riesgo de <b>Pseudomonas</b>: piperacilina-tazobactam, cefepime o meropenem.</li></ul>
<p>Duración: <b>mínimo 5 días</b> y 48–72 horas clínicamente estable.</p>`,
          check: { q: 'Paciente hospitalizada por neumonía ya recibe ceftriaxona. ¿Para qué se le agrega azitromicina?', opts: ['Para cubrir a los atípicos', 'Para cubrir a Pseudomonas', 'Para cubrir al estafilococo MRSA'], a: 0, why: 'La ceftriaxona cubre al neumococo pero no alcanza a Mycoplasma, Chlamydophila ni Legionella. Pseudomonas y MRSA necesitan otros fármacos y solo se cubren si hay factores de riesgo.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Joven sano con neumonía leve → <b>amoxicilina</b> (o doxiciclina) en casa.</li>
<li>CURB-65: <b>0–1 casa · 2 hospital · ≥3 hospital y considerar UCI</b>. Hospitalizado → <b>ceftriaxona + azitromicina</b> (o quinolona respiratoria).</li>
<li>Neumonía con diarrea, hiponatremia y confusión → <b><i>Legionella</i></b>: <b>antígeno urinario</b>; macrólido o quinolona.</li>
<li>Neumonía cavitada después de influenza → <b><i>S. aureus</i></b>. Alcohólico con esputo en “jalea de grosella” y lóbulo superior → <b><i>Klebsiella</i></b>.</li>
<li>Intubado varios días con neumonía nueva → <b>neumonía asociada a ventilador</b>: antipseudomonas ± vancomicina.</li></ul>
<p><b>Trampa clásica</b>: dar solo un betalactámico al hospitalizado. No alcanza a los atípicos: siempre se agrega un macrólido o se usa una quinolona.</p>`,
          check: { q: 'Paciente intubado en UCI desde hace 6 días presenta fiebre, secreción purulenta e infiltrado nuevo. ¿Qué cubres?', opts: ['Solo neumococo con amoxicilina', 'Pseudomonas y MRSA según riesgo', 'Solo atípicos con azitromicina'], a: 1, why: 'Después de 48 horas en el hospital, y más con ventilador, cambia el barrio: los invasores típicos son Pseudomonas, enterobacterias y MRSA, que la amoxicilina y la azitromicina no cubren.' } }
      ] }
  }
};
