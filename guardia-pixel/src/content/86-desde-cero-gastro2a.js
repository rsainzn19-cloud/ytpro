// “Entiéndelo desde cero” · Gastroenterología (grupo 2a): ERGE, diarrea y trastornos de la deglución.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una sola analogía por tema: tanque de ácido con una válvula y su abrazadera (erge) ·
// planta que recupera agua (diarrea) · tubería con una ola que empuja y una compuerta al fondo (deglucion).
export default {
  facil: {
    erge: { title: 'ERGE desde cero', intro: 'Piensa en el estómago como un tanque de ácido con una válvula arriba. Al terminar vas a saber por qué arde, cuándo pedir endoscopia y qué tratamiento dar.',
      steps: [
        { h: '1. Un tanque de ácido con una válvula', html: `
<p>Imagina el <b>estómago</b> como un <b>tanque lleno de ácido</b>. Su pared está hecha para aguantarlo. Arriba le llega una <b>tubería delgada</b>, el <b>esófago</b>, que no tiene esa protección.</p>
<p>Entre los dos hay una <b>válvula de un solo sentido</b>: el <b>esfínter esofágico inferior (EEI)</b>, un anillo de músculo que deja bajar la comida y luego se cierra. Por fuera, el <b>diafragma</b> la rodea como una <b>abrazadera</b> que la aprieta.</p>
<p>La <b>ERGE</b> (enfermedad por reflujo gastroesofágico) es eso: la válvula deja <b>subir el ácido</b> a la tubería tantas veces que causa molestias o daño. Casi siempre el tanque produce una cantidad normal de ácido; el problema es que llega a donde no debe.</p>
<p>Todo lo demás sale de esta idea: por qué arde, qué estudios pedir y cómo se trata.</p>`,
          check: { q: 'El ácido que sube al esófago es el mismo que hay en el estómago. ¿Por qué arde en el esófago y no en el estómago?', opts: ['El esófago fabrica más ácido propio', 'El ácido se vuelve más fuerte al subir', 'Su pared no está hecha para el ácido'], a: 2, why: 'El estómago tiene una pared preparada para el ácido y el esófago no. Por eso en la ERGE no importa tanto cuánto ácido hay, sino que suba a la tubería.' } },
        { h: '2. Por qué falla la válvula', html: `
<p>La válvula puede fallar de tres maneras:</p>
<ul><li><b>Se abre cuando no debe</b>: son las <b>relajaciones transitorias del EEI</b>, aperturas breves sin que la persona trague. Es el mecanismo <b>más frecuente</b>.</li>
<li><b>Se sale de su abrazadera</b>: en la <b>hernia hiatal</b>, una parte del estómago sube a través del diafragma. La válvula pierde el apretón de afuera y queda una bolsita que guarda ácido.</li>
<li><b>Está floja</b>: el EEI tiene poca presión, y además la tubería tarda en limpiar el ácido que sube.</li></ul>
<p>Todo lo que <b>aprieta el tanque</b> o <b>afloja la válvula</b> empeora el reflujo: obesidad, embarazo, comidas grandes o de noche, acostarse después de comer, tabaco y fármacos que relajan el músculo (calcioantagonistas, nitratos, anticolinérgicos).</p>`,
          check: { q: 'Mujer con obesidad que cena abundante y se acuesta enseguida. ¿Por qué tiene más reflujo en la noche?', opts: ['Tanque lleno y apretado, y acostada la gravedad no ayuda', 'De noche el estómago produce un ácido más fuerte', 'Al dormir, el esófago empieza a fabricar ácido'], a: 0, why: 'La cena abundante llena el tanque, la obesidad lo aprieta desde afuera y acostada la gravedad ya no regresa el ácido hacia abajo. Por eso se recomienda no cenar 2 a 3 horas antes de acostarse.' } },
        { h: '3. Qué siente el paciente', html: `
<p>Cuando el ácido sube por la tubería, la quema por dentro:</p>
<ul><li><b>Pirosis</b>: ardor detrás del esternón que sube hacia el cuello.</li>
<li><b>Regurgitación</b>: líquido ácido o comida que llega a la boca sin náusea ni esfuerzo.</li></ul>
<p>Los dos empeoran <b>después de comer</b> (tanque lleno) y <b>al acostarse</b> (la gravedad ya no ayuda).</p>
<p>Si el ácido llega hasta arriba de la tubería y toca la garganta o se mete a la vía aérea, da síntomas <b>extraesofágicos</b>: <b>tos crónica</b>, <b>ronquera</b>, <b>asma</b> difícil de controlar y <b>erosiones en los dientes</b>.</p>
<p>El reflujo también puede doler en el pecho. Pero el corazón duele en el mismo lugar: antes de culpar al esófago, <b>descarta el corazón</b> con ECG y troponina.</p>`,
          check: { q: 'Hombre de 58 años, fumador y diabético, con dolor en el pecho que él atribuye a su reflujo. ¿Qué haces primero?', opts: ['Prueba con IBP por 8 semanas', 'ECG y troponina en ese momento', 'Endoscopia con toma de biopsias'], a: 1, why: 'Con factores de riesgo, un dolor en el pecho es isquemia hasta demostrar lo contrario. Solo con el corazón descartado tiene sentido tratar el esófago.' } },
        { h: '4. ¿Cuándo meter una cámara a la tubería?', html: `
<p>Si la historia es típica (pirosis y regurgitación) y no hay nada raro, <b>no necesitas estudios</b>: das un <b>IBP por 8 semanas</b>. Si mejora, eso apoya el diagnóstico, pero no lo confirma: esta prueba se equivoca con frecuencia.</p>
<p>La <b>endoscopia</b> (una cámara que entra por la boca) se pide cuando hay <b>datos de alarma</b>, que hacen pensar en algo más grave que el ácido. Recuérdalos como <b>DOPA-V</b>: <b>D</b>isfagia, <b>O</b>dinofagia (dolor al tragar), <b>P</b>érdida de peso, <b>A</b>nemia o sangrado, <b>V</b>ómito persistente. También se pide si no responde al IBP.</p>
<p>Las erosiones que ve la cámara se gradúan de <b>A a D</b> con la <b>clasificación de Los Ángeles</b>, según qué tan extensas son.</p>
<p>Si hay duda, la <b>pH-impedancia</b> deja un sensor 24 horas en la tubería, sin IBP, y mide cuánto tiempo hay ácido. Más del <b>6%</b> del tiempo confirma la ERGE.</p>`,
          check: { q: 'Mujer de 35 años con pirosis después de comer, sin otros síntomas. ¿Qué haces?', opts: ['Endoscopia con biopsias de entrada', 'IBP antes del desayuno por 8 semanas', 'pH-impedancia de 24 horas de entrada'], a: 1, why: 'Pirosis típica sin datos de alarma se trata sin estudiar. Pedir endoscopia o pH-impedancia desde el inicio es la trampa clásica del examen.' } },
        { h: '5. Barrett: la tubería cambia su forro', html: `
<p>Si el ácido baña la tubería durante años, la parte de abajo cambia su forro por uno más resistente, parecido al del intestino. Eso es el <b>esófago de Barrett</b>: <b>metaplasia intestinal</b> (con <b>células caliciformes</b>) que sube <b>1 cm o más</b> por arriba de la unión con el estómago. En la endoscopia se ve como una <b>lengüeta color salmón</b>.</p>
<p>El forro nuevo aguanta mejor el ácido, pero tiene un precio: puede volverse <b>adenocarcinoma</b>. Por eso se vigila, no se opera:</p>
<ul><li><b>Sin displasia</b>: IBP y endoscopia con biopsias cada <b>5 años</b> si mide menos de 3 cm, o cada <b>3 años</b> si mide 3 cm o más.</li>
<li><b>Con displasia</b> (células que ya se ven anormales): se trata por <b>endoscopia</b>, quitando lo visible y quemando el resto (<b>ablación</b>). En la displasia de bajo grado, otra opción es vigilar al año.</li></ul>`,
          check: { q: 'Hombre de 60 años con ERGE de muchos años; la biopsia muestra metaplasia intestinal sin displasia. ¿Qué sigue?', opts: ['IBP y endoscopias de vigilancia', 'Esofagectomía para prevenir el cáncer', 'Ablación endoscópica de inmediato'], a: 0, why: 'Sin displasia el riesgo de cáncer es bajo: basta controlar el ácido y vigilar con biopsias. La terapia endoscópica se reserva para cuando aparece displasia.' } },
        { h: '6. Tratamiento: apagar el ácido o reforzar la válvula', html: `
<p>Hay dos estrategias:</p>
<ul><li><b>Que lo que sube no queme</b>: el <b>IBP</b> (omeprazol, pantoprazol) apaga las bombas que fabrican el ácido en el tanque. La válvula sigue fallando, pero lo que sube casi no quema. Se toma <b>una vez al día, 30 a 60 min antes del desayuno</b>: las bombas se encienden con la comida y el IBP solo bloquea las que están encendidas. El primer curso dura <b>8 semanas</b>; luego, la dosis mínima que funcione. En esofagitis <b>LA C o D</b> y en <b>Barrett</b> se deja indefinido.</li>
<li><b>Que suba menos</b>: bajar de peso, elevar la cabecera, no cenar tarde, dejar de fumar. Si no basta, la <b>funduplicatura de Nissen</b> envuelve la válvula con la parte alta del estómago para reforzarla. Ayuda sobre todo en la <b>regurgitación</b>, que el IBP no quita porque solo cambia lo ácido, no lo que sube.</li></ul>
<p>Si “no responde al IBP”: revisa primero <b>horario y apego</b>, luego da dos dosis y, si sigue igual, endoscopia y pH-impedancia.</p>`,
          check: { q: 'Paciente que toma omeprazol en la noche, antes de dormir, y sigue con pirosis. ¿Qué cambias primero?', opts: ['Agregar famotidina en la noche', 'Enviarlo a cirugía de Nissen', 'Pasarlo a antes del desayuno'], a: 2, why: 'El IBP solo bloquea las bombas activas, y estas se encienden con la comida. Tomado en ayunas antes del desayuno funciona mejor; antes de escalar, corrige horario y apego.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Pirosis típica <b>sin alarma</b> → <b>IBP por 8 semanas</b>, antes del desayuno. Sin endoscopia.</li>
<li><b>DOPA-V</b> (disfagia, odinofagia, pérdida de peso, anemia o sangrado, vómito persistente) → <b>endoscopia con biopsias</b>.</li>
<li>Diagnóstico dudoso o síntomas que no ceden → <b>pH-impedancia</b> sin IBP (ácido más del <b>6%</b> del tiempo).</li>
<li><b>Lengüeta color salmón con células caliciformes</b> → Barrett: vigilancia; con displasia, terapia endoscópica.</li>
<li>Antes de una <b>funduplicatura</b> → pH-impedancia y <b>manometría</b> para descartar acalasia (un esófago cuya válvula no se abre: ahí la cirugía empeoraría todo).</li></ul>
<p><b>Trampa clásica</b>: dolor en el pecho “por reflujo” en un hombre con factores de riesgo. Primero descarta isquemia.</p>`,
          check: { q: 'Hombre de 55 años con pirosis de meses que bajó 6 kg sin buscarlo. ¿Qué pides?', opts: ['Endoscopia con biopsias', 'IBP por 8 semanas y cita', 'Doble dosis de IBP y cita'], a: 0, why: 'La pérdida de peso es un dato de alarma (la P de DOPA-V): ya no basta con probar IBP, hay que ver la tubería y tomar biopsias.' } }
      ] },

    diarrea: { title: 'Diarrea, malabsorción y celiaca desde cero', intro: 'Piensa en el intestino como una planta que recupera agua. Al terminar vas a saber cuándo estudiar y tratar una diarrea aguda y cómo clasificar una crónica por su mecanismo.',
      steps: [
        { h: '1. Una planta que recupera agua', html: `
<p>Cada día llegan al intestino unos <b>9 litros</b> de líquido: lo que bebes más los jugos que tu cuerpo agrega para digerir. El intestino funciona como una <b>planta que recupera agua</b>: la absorbe casi toda y en las heces salen apenas 100 a 200 mL.</p>
<p>Basta que la planta falle un poco para que salga mucha agua. Eso es la <b>diarrea</b>: <b>3 o más evacuaciones blandas o líquidas al día</b>.</p>
<p>La planta puede fallar de cinco formas:</p>
<ul><li>algo que no se absorbe se queda en la luz y <b>amarra el agua</b> (<b>osmótica</b>);</li>
<li>la planta abre sus propias llaves y <b>saca agua</b> (<b>secretora</b>);</li>
<li>las paredes están <b>dañadas</b> y sangran (<b>inflamatoria</b>);</li>
<li>no logra procesar la <b>grasa</b> (<b>esteatorrea</b>);</li>
<li>la <b>banda</b> que mueve el contenido por la planta avanza <b>demasiado rápido</b> y no da tiempo de absorber (<b>motora</b>).</li></ul>`,
          check: { q: 'A un paciente le da diarrea cada vez que toma leche porque no digiere la lactosa. ¿Cómo está fallando la planta?', opts: ['Abre sus llaves y saca agua', 'Un azúcar sin absorber amarra el agua', 'Sus paredes están dañadas y sangran'], a: 1, why: 'La lactosa que no se digiere se queda en la luz y retiene agua: es diarrea osmótica. Por eso se quita cuando deja de tomar leche.' } },
        { h: '2. Primera pregunta: ¿desde cuándo?', html: `
<p>El tiempo cambia todo el razonamiento:</p>
<ul><li><b>Aguda</b>: menos de <b>14 días</b>. La mayoría es una <b>infección viral</b> (norovirus) que se quita sola.</li>
<li><b>Persistente</b>: 14 a 30 días.</li>
<li><b>Crónica</b>: más de <b>4 semanas</b>. Aquí ya no piensas en un virus: buscas el mecanismo (paso 5).</li></ul>
<p>En la aguda, el peligro no es el microbio sino el <b>agua perdida</b>. Por eso el tratamiento principal es la <b>solución de rehidratación oral</b>. Funciona incluso en el cólera porque usa una puerta de entrada que la infección no daña: el transportador que mete <b>sodio junto con glucosa</b> (SGLT1). Donde entra el sodio, el agua lo sigue.</p>
<p class="small muted">Por eso el suero lleva azúcar y sal juntas: sin glucosa, el sodio no entra por esa puerta.</p>`,
          check: { q: 'Paciente con cólera: la toxina abrió las llaves y pierde litros de agua. ¿Por qué le sirve la solución oral?', opts: ['Mata al vibrión dentro del intestino', 'Cierra las llaves que abrió la toxina', 'Usa el transportador de sodio y glucosa'], a: 2, why: 'La toxina no daña el cotransporte de sodio y glucosa; el suero lo aprovecha para meter sodio, y el agua entra detrás. No mata al microbio ni cierra los canales abiertos.' } },
        { h: '3. Diarrea aguda: ¿cuándo estudiar y cuándo dar antibiótico?', html: `
<p>La mayoría solo necesita hidratación. Pides <b>coprocultivo o panel molecular</b> cuando hay datos de gravedad:</p>
<ul><li>sangre en las heces (<b>disentería</b>), fiebre de <b>38.5 °C o más</b>, deshidratación grave;</li>
<li>más de <b>7 días</b>, inmunosupresión, adulto mayor con otras enfermedades;</li>
<li>hospitalización o antibióticos recientes.</li></ul>
<p>El antibiótico empírico es para casos graves, disentería con fiebre o diarrea del viajero moderada a grave: <b>azitromicina</b>.</p>
<p>La <b>loperamida</b> frena la banda: sirve en diarrea acuosa sin fiebre, pero <b>no con sangre</b>, porque deja al invasor más tiempo dentro.</p>
<p><b>Trampa</b>: diarrea con sangre después de comer <b>hamburguesa</b> o carne mal cocida = <b>E. coli O157:H7</b>. Su toxina (Shiga) daña los vasos pequeños del riñón: ahí se gastan las plaquetas y se rompen los eritrocitos. Es el <b>síndrome urémico hemolítico (SUH)</b>. Los antibióticos y la loperamida aumentan ese riesgo: solo soporte.</p>`,
          check: { q: 'Adulto con diarrea con sangre tres días después de comer hamburguesa en una feria. ¿Qué haces?', opts: ['Hidratar y vigilar plaquetas y creatinina', 'Azitromicina y loperamida por 3 días', 'Ciprofloxacino para acortar el cuadro'], a: 0, why: 'Sangre después de carne mal cocida hace pensar en E. coli O157:H7. Los antibióticos pueden hacer que suelte más toxina y suben el riesgo de SUH; se da soporte y se vigilan riñón y plaquetas.' } },
        { h: '4. C. difficile: la planta se queda sin guardias', html: `
<p>El colon tiene <b>bacterias buenas</b> que funcionan como guardias: ocupan el espacio y no dejan crecer a otras. Un <b>antibiótico</b> las barre y entonces crece <b>Clostridioides difficile</b>, que suelta toxinas que inflaman el colon.</p>
<p>Piénsalo en quien tiene <b>antibióticos u hospitalización recientes</b> y <b>3 o más evacuaciones líquidas en 24 horas</b>, a veces con fiebre y leucocitosis.</p>
<ul><li><b>Diagnóstico</b>: <b>PCR o toxina</b> en heces.</li>
<li><b>Tratamiento</b>: <b>fidaxomicina</b> (la preferida: menos recaídas) o <b>vancomicina por vía oral</b>. El <b>metronidazol</b> ya no es primera línea.</li>
<li>La vancomicina <b>tiene que ser oral</b>: casi no se absorbe, así que se queda en el colon, donde está el problema. La intravenosa no llega al interior del intestino.</li>
<li>Si recae dos veces o más: <b>trasplante de microbiota fecal</b>, que devuelve los guardias.</li></ul>`,
          check: { q: 'Paciente hospitalizado con C. difficile. Un residente le indica vancomicina intravenosa. ¿Qué está mal?', opts: ['La vancomicina no cubre a ese germen', 'Le faltó agregar loperamida', 'Por vena no llega al interior del colon'], a: 2, why: 'La vancomicina oral no se absorbe y actúa justo dentro del colon, donde vive C. difficile. El germen sí es sensible a la vancomicina, pero por vena casi no pasa al interior del colon.' } },
        { h: '5. Diarrea crónica: ¿qué pasa con el ayuno?', html: `
<p>En la crónica buscas el <b>mecanismo</b>. La pregunta más útil: <b>¿qué pasa si deja de comer?</b></p>
<ul><li><b>Osmótica: se quita con el ayuno.</b> Lo que amarraba el agua venía en la comida: <b>lactosa</b>, laxantes con <b>magnesio</b> o PEG, <b>sorbitol</b>.</li>
<li><b>Secretora: sigue en ayuno y de noche.</b> Algo abre las llaves sin importar lo que comas: laxantes estimulantes, <b>ácidos biliares</b> que llegan al colon, tumores que secretan hormonas (VIPoma, carcinoide), <b>colitis microscópica</b> (colon que se ve normal pero está inflamado al microscopio).</li>
<li><b>Inflamatoria</b>: sangre, fiebre y <b>calprotectina</b> fecal alta (una proteína de los neutrófilos). Ejemplo: enfermedad inflamatoria intestinal (colitis ulcerosa o Crohn).</li>
<li><b>Grasa</b>: heces abundantes, fétidas, que flotan.</li></ul>
<p>El laboratorio lo confirma con la <b>brecha osmótica fecal</b> = 290 − 2 × (Na + K en heces). Si el sodio y el potasio no explican todo lo disuelto, hay algo “invisible” amarrando agua: <b>más de 125 = osmótica</b>; <b>menos de 50 = secretora</b>.</p>`,
          check: { q: 'Paciente con diarrea crónica que lo despierta en la noche y sigue igual tras 48 horas de ayuno. ¿Qué tipo es?', opts: ['Osmótica por intolerancia a lactosa', 'Secretora: algo abre las llaves', 'Osmótica por laxante de magnesio'], a: 1, why: 'Si la diarrea sigue sin comida, la causa no viene en la comida: el intestino está sacando agua por sí mismo. Las osmóticas se quitan con el ayuno.' } },
        { h: '6. Malabsorción: la celiaca y sus vecinas', html: `
<p>En la <b>enfermedad celiaca</b>, el <b>gluten</b> (trigo, cebada, centeno) dispara un ataque autoinmune contra el intestino delgado, sobre todo el <b>duodeno</b>, en personas con <b>HLA-DQ2 o DQ8</b>. Las <b>vellosidades</b>, deditos de la pared que multiplican la superficie para absorber, se aplanan (<b>atrofia</b>).</p>
<p>El duodeno y el inicio del yeyuno son justo donde se absorben <b>hierro, folato y calcio</b>. Por eso la celiaca puede dar solo <b>anemia ferropénica que no mejora con hierro oral</b> u osteoporosis, casi sin diarrea. En la piel: <b>dermatitis herpetiforme</b> (vesículas con comezón en codos y rodillas).</p>
<ul><li><b>Tamizaje</b>: <b>anti-transglutaminasa tisular IgA + IgA total</b> (si le falta IgA, la prueba sale falsamente negativa), mientras <b>sigue comiendo gluten</b>.</li>
<li><b>Confirmación</b>: <b>biopsia duodenal</b>.</li>
<li><b>Tratamiento</b>: dieta sin gluten de por vida.</li></ul>
<p class="small muted">Otras causas de malabsorción: páncreas que no da enzimas (elastasa fecal baja) y sobrecrecimiento bacteriano (B12 baja con folato alto).</p>`,
          check: { q: 'Mujer con anemia ferropénica que no mejora con hierro oral y no sangra. Dejó el pan hace un mes “por si acaso”. ¿Qué cuidas antes de pedir la anti-transglutaminasa?', opts: ['Que vuelva a comer gluten antes', 'Que suspenda el hierro una semana', 'Que se haga primero la biopsia'], a: 0, why: 'Los anticuerpos bajan cuando no hay gluten que los dispare; sin gluten, la prueba puede salir falsamente negativa.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Diarrea aguda: lo primero es la <b>rehidratación oral</b>; antibiótico empírico solo si es grave: <b>azitromicina</b>.</li>
<li>Sangre tras carne mal cocida → <b>E. coli O157:H7</b>: <b>sin antibiótico ni loperamida</b> (riesgo de SUH).</li>
<li>Diarrea tras antibióticos u hospitalización → <b>C. difficile</b>: PCR o toxina; <b>fidaxomicina o vancomicina oral</b>.</li>
<li>Anemia ferropénica que no responde al hierro → <b>celiaca</b>: anti-transglutaminasa IgA + IgA total, comiendo gluten; confirma la biopsia duodenal.</li>
<li>Mujer mayor con diarrea acuosa, toma AINE, IBP o ISRS, colonoscopia normal → <b>colitis microscópica</b>: biopsias; <b>budesonida</b>.</li></ul>
<p><b>Trampa clásica</b>: dar antibiótico a una diarrea con sangre por E. coli O157:H7, o metronidazol como primera línea en C. difficile.</p>`,
          check: { q: 'Mujer de 68 años con diarrea acuosa de 2 meses; toma omeprazol y naproxeno. Su colonoscopia se ve normal. ¿Qué faltó?', opts: ['Nada: un colon normal descarta la causa', 'Tomar biopsias aunque se vea normal', 'Repetir la colonoscopia en un año'], a: 1, why: 'En la colitis microscópica la mucosa se ve normal a simple vista; la inflamación solo aparece al microscopio. Se trata con budesonida y se revisan los fármacos asociados.' } }
      ] },

    deglucion: { title: 'Trastornos de la deglución desde cero', intro: 'Tragar es mandar un bocado por una tubería con una ola que empuja y una compuerta al fondo. Con 3 preguntas vas a ubicar dónde falla y qué estudio pedir.',
      steps: [
        { h: '1. Una tubería con una ola y una compuerta', html: `
<p>Tragar es mandar el bocado por una <b>tubería</b> con tres tramos:</p>
<ul><li><b>La entrada (boca y faringe)</b>: la lengua lanza el bocado y, en un reflejo, se <b>tapa la vía aérea</b> (la epiglotis la cubre) y se abre la <b>compuerta de arriba</b> (esfínter esofágico superior). Aquí y en el tercio superior del esófago el músculo es <b>estriado</b>, mandado directo por los nervios.</li>
<li><b>El tubo (esófago)</b>: una <b>ola</b> de contracción, la <b>peristalsis</b>, empuja el bocado hacia abajo. En los dos tercios de abajo el músculo es <b>liso</b>, controlado por una red de neuronas en su pared (plexo mientérico).</li>
<li><b>La compuerta de abajo</b> (<b>esfínter esofágico inferior, EEI</b>): está cerrada y se <b>abre justo cuando llega la ola</b>.</li></ul>
<p><b>Disfagia</b> es sentir que el bocado no pasa. Para encontrar la falla basta saber <b>en qué tramo</b> está y <b>de qué tipo</b> es.</p>`,
          check: { q: 'Un paciente con miastenia grave (músculos que se cansan al usarlos) tiene disfagia. ¿En qué tramo esperas la falla?', opts: ['En la entrada, de músculo estriado', 'En la compuerta de abajo', 'En el tramo de músculo liso'], a: 0, why: 'La miastenia afecta la unión entre nervio y músculo estriado, que está en la boca, la faringe y el tercio superior del esófago. Por eso da una disfagia “alta”, al iniciar el trago.' } },
        { h: '2. Pregunta 1: ¿falla al lanzar o se atora abajo?', html: `
<ul><li><b>Orofaríngea (falla la entrada)</b>: le cuesta <b>iniciar</b> el trago. Como la vía aérea no se tapa bien, <b>tose o se atraganta</b> al comer, el líquido le sale por la nariz y la voz queda “húmeda”. Causas <b>neurológicas</b>: EVC, Parkinson, ELA, miastenia. Se estudia con <b>videofluoroscopia</b> (una radiografía en video mientras traga).</li>
<li><b>Divertículo de Zenker</b>: una bolsa que se forma justo arriba de la compuerta de arriba y guarda comida. Da <b>mal aliento</b>, <b>regurgitación de comida de días</b> y gorgoteo al tragar, en adultos mayores. Se ve en el <b>esofagograma con bario</b>; se trata cortando el músculo de esa compuerta (miotomía cricofaríngea).</li>
<li><b>Esofágica (falla el tubo o la compuerta de abajo)</b>: traga bien, pero <b>segundos después</b> siente la comida <b>atorada detrás del esternón</b>.</li></ul>`,
          check: { q: 'Señor de 75 años que, tres semanas después de un EVC, tose cada vez que bebe agua. ¿Qué estudio pides?', opts: ['Endoscopia con toma de biopsias', 'Manometría de alta resolución', 'Videofluoroscopia de la deglución'], a: 2, why: 'Toser al tragar después de un EVC es falla de la entrada: la vía aérea no se protege. La videofluoroscopia muestra el trago en movimiento y si el líquido se va hacia la vía aérea.' } },
        { h: '3. Pregunta 2: ¿solo sólidos o sólidos y líquidos?', html: `
<p>Piensa en una tubería <b>medio tapada</b>: el agua pasa rodeando el estorbo, pero una pelota se queda atorada.</p>
<ul><li><b>Solo sólidos</b> → hay <b>algo físico</b> que estrecha el tubo (<b>obstrucción mecánica</b>): un tumor, una cicatriz, un anillo. Los sólidos empiezan a atorarse cuando el tubo mide menos de unos 13 mm por dentro. Si el estorbo crece, al final tampoco pasan los líquidos.</li>
<li><b>Sólidos y líquidos desde el inicio</b> → el tubo está libre, pero falla el <b>motor</b>: la ola no empuja o la compuerta de abajo no se abre (<b>trastorno motor</b>). Sin empuje, ni el agua baja bien.</li></ul>
<p class="small muted">Truco: <b>solo Sólidos = algo sólido estorba</b> · <b>Ambos = falla el motor</b>.</p>`,
          check: { q: 'Mujer de 40 años: desde hace un año se le atoran por igual el agua y la carne. ¿Qué tipo de problema piensas?', opts: ['Un tumor que estrecha el tubo', 'Una falla del motor del esófago', 'Un anillo en la parte de abajo'], a: 1, why: 'Si los líquidos fallan desde el inicio, el tubo no está tapado: falla el empuje o la compuerta. Un estorbo físico primero atora solo los sólidos.' } },
        { h: '4. Pregunta 3: ¿progresiva o intermitente?', html: `
<p>Si solo se atoran los <b>sólidos</b>, el ritmo te dice qué es el estorbo:</p>
<ul><li><b>Progresiva + pérdida de peso + más de 50 años</b> → <b>cáncer de esófago</b> hasta demostrar lo contrario: el tumor crece y cada mes pasa menos. Epidermoide con <b>tabaco y alcohol</b>; adenocarcinoma con <b>ERGE, Barrett y obesidad</b>.</li>
<li><b>Progresiva con pirosis de años</b> → <b>estenosis péptica</b>: la cicatriz que dejó el ácido.</li>
<li><b>Intermitente</b> (a veces sí, a veces no) y sin bajar de peso → el estorbo no crece: <b>anillo de Schatzki</b> (un anillo delgado en la parte baja del tubo; se atora la carne) o <b>esofagitis eosinofílica</b>.</li></ul>
<p>La <b>esofagitis eosinofílica</b> es una inflamación alérgica de la pared del tubo: hombre joven con asma o rinitis e <b>impactación de comida</b>. Las biopsias muestran <b>15 o más eosinófilos por campo</b> de alto poder; se trata con IBP o esteroides que se tragan.</p>
<p>En la disfagia esofágica, el primer estudio es la <b>endoscopia</b>: ve, toma biopsias y puede dilatar.</p>`,
          check: { q: 'Hombre de 66 años, fumador y bebedor: en 3 meses pasó de atorarse con carne a atorarse con caldo, y bajó 8 kg. ¿Qué pides?', opts: ['Endoscopia con toma de biopsias', 'Manometría de alta resolución', 'Prueba con IBP por 8 semanas'], a: 0, why: 'Sólidos que avanzan a líquidos con pérdida de peso, en un fumador y bebedor, es un estorbo que crece: cáncer hasta demostrar lo contrario. La endoscopia permite verlo y biopsiarlo.' } },
        { h: '5. Acalasia: la compuerta que no se abre', html: `
<p>En la <b>acalasia</b> se pierden las neuronas de la pared que dan la orden de “relájate” (usan óxido nítrico). Resultado: la <b>compuerta de abajo no se abre</b> y <b>la ola desaparece</b>.</p>
<ul><li>El paciente: disfagia a <b>sólidos y líquidos</b>, <b>regurgitación de comida sin digerir</b> y pérdida de peso. La comida se estanca arriba de la compuerta.</li>
<li><b>Esofagograma</b>: esófago dilatado que termina en punta, en <b>“pico de pájaro”</b>.</li>
<li><b>Manometría de alta resolución</b> (una sonda que mide presiones): es la que <b>confirma</b>. Compuerta que no se relaja + ausencia de peristalsis.</li>
<li><b>Endoscopia siempre</b>: un cáncer en la unión con el estómago puede imitarla (<b>pseudoacalasia</b>).</li></ul>
<p>El tratamiento <b>abre la compuerta a la fuerza</b>: <b>dilatación neumática</b> (un balón), <b>miotomía de Heller</b> (cortar el músculo por laparoscopia) o <b>POEM</b> (cortarlo por endoscopia). La <b>toxina botulínica</b> la afloja por unos meses en quien no tolera lo anterior.</p>`,
          check: { q: 'Hombre de 72 años con disfagia a sólidos y líquidos, “pico de pájaro” y pérdida de 10 kg en 2 meses. Antes de tratar, ¿qué falta?', opts: ['Toxina botulínica de prueba', 'Dilatación con balón de entrada', 'Endoscopia para descartar cáncer'], a: 2, why: 'La edad y la pérdida de peso rápida hacen sospechar pseudoacalasia por un tumor en la unión con el estómago. Tratar sin endoscopia es la trampa.' } },
        { h: '6. Otros motores y el dolor al tragar', html: `
<ul><li><b>Esclerodermia</b>: el músculo liso se atrofia y la fibrosis lo reemplaza, así que pierde fuerza. Es lo contrario de la acalasia: la <b>compuerta queda floja</b> y la <b>ola es débil</b>. El ácido sube sin freno: <b>pirosis intensa</b>, con <b>Raynaud</b> y piel dura en los dedos. Se trata con IBP.</li>
<li><b>Espasmo esofágico distal</b>: la ola se dispara antes de tiempo y desordenada (imagen en “sacacorchos”): disfagia con <b>dolor en el pecho</b>.</li></ul>
<p>La <b>odinofagia</b> (dolor al tragar) es otra cosa: la pared de la tubería está <b>lastimada</b>.</p>
<ul><li><b>Infección</b> en inmunosuprimidos: <b>Candida</b> (placas blancas), CMV o herpes. En VIH con CD4 bajos: <b>fluconazol</b> empírico; si no mejora, endoscopia.</li>
<li><b>Pastillas</b> que se quedan pegadas y queman: doxiciclina, AINE, bisfosfonatos, cloruro de potasio, sobre todo con poca agua y al acostarse.</li></ul>`,
          check: { q: 'Mujer con Raynaud, piel dura en los dedos y pirosis intensa. ¿Cómo está su compuerta de abajo?', opts: ['Cerrada, no se abre al tragar', 'Floja, deja subir el ácido', 'Normal, solo falla la faringe'], a: 1, why: 'En la esclerodermia el músculo liso se atrofia y se vuelve fibroso: la compuerta pierde fuerza y el ácido sube. En la acalasia pasa lo contrario: no se abre.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Disfagia esofágica: primer estudio, <b>endoscopia</b>. Orofaríngea: <b>videofluoroscopia</b>.</li>
<li>Solo sólidos, progresiva, pérdida de peso, más de 50 años → <b>cáncer</b>: endoscopia con biopsias.</li>
<li>Sólidos y líquidos + regurgitación + <b>pico de pájaro</b> → <b>acalasia</b>: confirma la <b>manometría de alta resolución</b>; endoscopia antes de tratar.</li>
<li>Joven atópico con impactación de comida → <b>esofagitis eosinofílica</b>: <b>15 o más eosinófilos por campo</b>; IBP o esteroides deglutidos.</li>
<li>Disfagia intermitente a la carne, sin bajar de peso → <b>anillo de Schatzki</b>: dilatación.</li>
<li>Anciano con mal aliento y regurgitación de comida de días → <b>Zenker</b>: esofagograma con bario.</li></ul>
<p><b>Trampa clásica</b>: tratar una “acalasia” en un adulto mayor con pérdida de peso rápida sin hacer endoscopia: puede ser cáncer (pseudoacalasia).</p>`,
          check: { q: 'Joven de 22 años con asma llega a urgencias porque se le atoró un pedazo de carne. ¿Qué buscas en las biopsias?', opts: ['Células caliciformes de Barrett', 'Hifas y levaduras de Candida', '15 o más eosinófilos por campo'], a: 2, why: 'Joven atópico con comida atorada es el retrato de la esofagitis eosinofílica, una inflamación alérgica que se confirma contando eosinófilos en la biopsia.' } }
      ] }
  }
};
