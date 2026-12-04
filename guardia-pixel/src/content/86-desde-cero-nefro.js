// “Entiéndelo desde cero” · Nefrología: lesión renal aguda, hipertensión, enfermedad renal crónica, glomérulo y diálisis.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Cada tema usa una sola analogía de principio a fin: filtro con manguera y desagüe (lra) · bomba, manguera y agua (hta) ·
// equipo de un millón de trabajadores (erc) · colador (glomerulo) · lavar la sangre: remojar y exprimir (dialisis).
export default {
  facil: {
    lra: { title: 'Lesión renal aguda desde cero', intro: 'Piensa en el riñón como un filtro con su manguera de entrada y su desagüe. Al terminar vas a poder decir dónde está la falla (antes, dentro o después del filtro), qué prueba lo demuestra y cuándo hace falta diálisis urgente.',
      steps: [
        { h: '1. Un filtro con manguera y desagüe', html: `
<p>Imagina el <b>filtro de agua</b> de una cocina: el agua llega a presión por una <b>manguera</b>, el <b>filtro</b> la limpia y lo que sobra se va por el <b>desagüe</b>. El riñón trabaja igual: la sangre llega por la arteria renal, se filtra y los desechos salen como orina.</p>
<p>En la <b>lesión renal aguda (LRA)</b> el filtro deja de limpiar <b>en horas o días</b>. Se nota por dos señales, y basta una:</p>
<ul><li>Sube la <b>creatinina</b>, un desecho del músculo que el riñón elimina: <b>0.3 mg/dL o más en 48 horas</b>, o <b>1.5 veces</b> su valor previo en 7 días.</li>
<li>Baja la orina: menos de <b>0.5 mL/kg/h durante 6 horas</b> (en alguien de 70 kg, menos de 35 mL por hora).</li></ul>
<p>Solo puede fallar en 3 lugares: <b>antes</b> del filtro (prerrenal), <b>en</b> el filtro (intrínseca) o <b>después</b> del filtro (posrenal). Todo el tema es saber en cuál.</p>`,
          check: { q: 'Ayer su creatinina era de 0.8 mg/dL. Hoy, con dos días de diarrea, es de 1.2 y sigue orinando. ¿Tiene LRA?', opts: ['No: la creatinina tendría que duplicarse', 'Sí: subió más de 0.3 mg/dL en 48 horas', 'No: mientras orine, el filtro funciona'], a: 1, why: 'Basta un criterio, y aquí subió 0.4 mg/dL en un día. No hace falta que se duplique ni que deje de orinar: muchas LRA conservan la orina.' } },
        { h: '2. Antes del filtro: llega poca presión (prerrenal)', html: `
<p>Es la causa <b>más frecuente</b>. El filtro está sano, pero la manguera le trae poca sangre:</p>
<ul><li><b>Falta líquido</b>: vómito, diarrea, hemorragia, diuréticos.</li>
<li><b>La sangre no llega con fuerza</b>: insuficiencia cardiaca, cirrosis, sepsis.</li>
<li><b>Fármacos que le quitan su defensa</b>. Con poca sangre, el glomérulo (la parte que filtra) abre su llave de entrada y aprieta la de salida para conservar la presión. Los <b>AINE</b> (ibuprofeno, naproxeno) cierran la entrada. Los <b>IECA</b> (“pril”) y <b>ARA-II</b> (“sartán”) abren la salida. Si además un <b>diurético</b> quita volumen, es el <b>“triple golpe”</b>.</li></ul>
<p>Como el filtro está sano, <b>ahorra sal y agua</b>: poca orina, concentrada y casi sin sodio. Lo mide la <b>FENa</b> (el porcentaje del sodio filtrado que sale en la orina): <b>menor de 1%</b>. Al microscopio, orina limpia o con <b>cilindros hialinos</b> (moldes transparentes, sin células).</p>
<p>Si corriges la causa, mejora en 1 a 3 días. Ojo: si la manguera trae poca sangre porque <b>el corazón no bombea</b>, no se dan líquidos: se trata el corazón.</p>`,
          check: { q: 'Señora de 76 años que toma losartán e hidroclorotiazida empieza ibuprofeno por dolor de rodilla. A la semana sube su creatinina; FENa de 0.4%. ¿Qué pasó?', opts: ['El ibuprofeno dañó el filtro por dentro', 'Un cálculo tapó la salida de la orina', 'Triple golpe: cayó la presión del filtro'], a: 2, why: 'El AINE cierra la entrada, el ARA-II abre la salida y el diurético quita volumen: el glomérulo se queda sin presión. La FENa menor de 1% dice que el filtro está sano y ahorrando sodio: es prerrenal.' } },
        { h: '3. En el filtro: la necrosis tubular aguda (intrínseca)', html: `
<p>Aquí el daño está en el filtro mismo. La causa más frecuente es la <b>necrosis tubular aguda (NTA)</b>: mueren las células del <b>túbulo</b>, el tubito que recupera la sal y el agua después de filtrar. Las mata una de dos cosas:</p>
<ul><li><b>Falta de sangre prolongada</b>: una prerrenal que nadie corrigió, o un choque.</li>
<li><b>Un tóxico</b>: antibióticos como la gentamicina (aminoglucósidos), el contraste de las tomografías o la mioglobina que suelta el músculo destruido (rabdomiólisis).</li></ul>
<p>Se ve en la orina:</p>
<ul><li>Las células muertas se desprenden y salen compactadas en moldes oscuros: <b>cilindros granulosos “café lodoso”</b>.</li>
<li>El túbulo dañado ya no ahorra sodio: <b>FENa mayor de 2%</b> y orina sin concentrar.</li></ul>
<p>Por eso <b>no mejora con líquidos</b>. Hay que esperar días o semanas a que el túbulo se regenere.</p>
<p class="small muted">Otras dos intrínsecas: <b>nefritis intersticial</b> (alergia a un fármaco: fiebre, erupción en la piel, eosinófilos altos y cilindros de leucocitos) y <b>glomerulonefritis</b> (cilindros de eritrocitos).</p>`,
          check: { q: 'Paciente con dos días en choque séptico. Ya recibió líquidos y la creatinina sigue subiendo: FENa de 3% y cilindros granulosos café lodoso. ¿Qué tiene?', opts: ['Necrosis tubular aguda por falta de sangre', 'Prerrenal: todavía le faltan más líquidos', 'Nefritis intersticial por los antibióticos'], a: 0, why: 'El túbulo ya murió: suelta sus células (cilindros café lodoso) y deja escapar el sodio (FENa mayor de 2%). Una prerrenal tendría FENa menor de 1% y habría mejorado con los líquidos.' } },
        { h: '4. Después del filtro: el desagüe tapado (posrenal)', html: `
<p>Si la orina no puede salir, la presión se regresa hasta el filtro y este deja de filtrar.</p>
<p>Para que suba la creatinina, el tapón debe afectar a <b>los dos riñones</b> (o a un riñón único). Por eso casi siempre está abajo, donde ya se juntó la orina de ambos: <b>próstata grande</b>, tumores de la pelvis, una vejiga que no se contrae o una sonda tapada.</p>
<p>La pista: hombre mayor que casi no orina y tiene la vejiga llena, palpable y dolorosa (<b>globo vesical</b>).</p>
<p>La prueba es el <b>ultrasonido renal</b>: muestra el riñón dilatado por la orina estancada (<b>hidronefrosis</b>).</p>
<p>El tratamiento es destapar. Si el tapón está en la próstata o la uretra, <b>sonda vesical</b>. Si está más arriba, un catéter dentro del uréter o una nefrostomía (drenar el riñón a través de la piel).</p>
<p>Después vigílalo: al destaparse puede orinar litros (<b>poliuria posobstructiva</b>) y deshidratarse.</p>`,
          check: { q: 'Hombre de 74 años que casi no orina desde ayer. Tiene dolor y una masa palpable arriba del pubis; creatinina de 4.2. ¿Qué haces primero?', opts: ['Pasarle dos litros de solución', 'Darle furosemida intravenosa', 'Colocarle una sonda vesical'], a: 2, why: 'Esa masa es la vejiga llena: el desagüe está tapado, casi seguro por la próstata. Mientras la orina no pueda salir, ni los líquidos ni el diurético resuelven nada.' } },
        { h: '5. Lo que se queda adentro: el potasio es lo urgente', html: `
<p>Con el filtro parado se acumula lo que debía salir: <b>potasio</b>, <b>ácido</b>, <b>agua</b> y <b>toxinas</b> como la urea.</p>
<p>Lo más peligroso es el potasio alto (<b>hiperkalemia</b>), porque altera la electricidad del corazón. El electrocardiograma avisa en orden: primero <b>ondas T picudas</b>, después <b>QRS ancho</b> y al final paro.</p>
<p>Se trata en 3 pasos. El orden es pregunta de examen:</p>
<ul><li><b>Proteger el corazón</b>: <b>gluconato de calcio intravenoso</b>. Estabiliza al corazón en minutos, pero <b>no baja el potasio</b>.</li>
<li><b>Esconder el potasio dentro de las células</b>: <b>insulina con glucosa</b> (la glucosa evita que baje el azúcar) y salbutamol nebulizado.</li>
<li><b>Sacarlo del cuerpo</b>: furosemida si todavía orina, fármacos que lo atrapan en el intestino o diálisis.</li></ul>
<p>Y suspende lo que lo sube: IECA, ARA-II, espironolactona y AINE.</p>`,
          check: { q: 'Paciente con LRA, potasio de 7.1 y QRS ancho en el electrocardiograma. ¿Qué le pones primero?', opts: ['Gluconato de calcio intravenoso', 'Insulina rápida con glucosa al 50%', 'Furosemida intravenosa a dosis alta'], a: 0, why: 'Si el electrocardiograma ya cambió, lo urgente es que el corazón no se pare, y el calcio lo protege en minutos. Después se baja el potasio con insulina y glucosa, y al final se saca del cuerpo.' } },
        { h: '6. Tratamiento: quitar la causa y saber cuándo dializar', html: `
<p>Ningún fármaco repara el filtro. Se quita la causa y se le da tiempo:</p>
<ul><li><b>Prerrenal</b>: si le falta líquido, solución intravenosa (como Hartmann). Siempre, suspender el triple golpe.</li>
<li><b>NTA</b>: soporte. Se retira todo lo tóxico para el riñón y se ajustan las dosis de los fármacos.</li>
<li><b>Posrenal</b>: destapar.</li></ul>
<p>La <b>furosemida no trata la LRA</b>: hacer orinar a un riñón dañado no lo protege. Solo sirve si sobra líquido.</p>
<p>La <b>diálisis</b> es conectar un filtro externo. Es urgente cuando lo acumulado amenaza la vida y <b>no cede con tratamiento</b>. Son las vocales <b>AEIOU</b>:</p>
<ul><li><b>A</b>cidosis grave.</li>
<li><b>E</b>lectrolitos: potasio alto que no baja.</li>
<li><b>I</b>ntoxicaciones: metanol, litio, salicilatos.</li>
<li><b>O</b>verload (sobrecarga de líquido): edema pulmonar que no responde a diuréticos.</li>
<li><b>U</b>remia (toxinas acumuladas) con síntomas: pericarditis, confusión o sangrado.</li></ul>
<p><b>Ninguna cifra de creatinina</b> es indicación por sí sola.</p>`,
          check: { q: 'NTA con creatinina de 6.8. El paciente está alerta, con potasio de 4.9, pH de 7.36 y pulmones limpios. ¿Necesita diálisis urgente?', opts: ['Sí: la creatinina ya pasó de 6', 'No: no cumple ninguna de las AEIOU', 'Sí: para que el riñón descanse'], a: 1, why: 'La diálisis urgente se decide por complicaciones que no ceden (ácido, potasio, líquido, uremia), no por el número de creatinina. A este paciente se le vigila a diario.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>LRA = creatinina que sube <b>0.3 mg/dL en 48 horas</b> o <b>1.5 veces en 7 días</b>. Estadios: 1 (de 1.5 a 1.9 veces, o sube 0.3), 2 (de 2 a 2.9 veces) y 3 (3 veces o más, o creatinina de 4 o más).</li>
<li>Causa más frecuente: <b>prerrenal</b>. Intrínseca más frecuente: <b>NTA</b>.</li>
<li><b>FENa menor de 1%</b> y cilindros hialinos = prerrenal → líquidos. <b>FENa mayor de 2%</b> y cilindros granulosos “café lodoso” = NTA → soporte.</li>
<li>Si toma <b>diurético</b>, la FENa sale falsamente alta. Pide <b>FEUrea</b> (la misma cuenta, con urea): menor de 35% = prerrenal.</li>
<li>Globo vesical → <b>sonda vesical</b>. Potasio alto con cambios en el electrocardiograma → <b>gluconato de calcio</b> primero.</li></ul>
<p><b>La trampa clásica</b>: “furosemida para que orine más” en una NTA, y “dializar porque la creatinina es de 6”. Las dos son incorrectas: sin AEIOU no hay urgencia.</p>
<p class="small muted">Otra trampa: una FENa menor de 1% después de contraste o de rabdomiólisis no significa prerrenal.</p>`,
          check: { q: 'Paciente con insuficiencia cardiaca que toma furosemida llega con LRA: FENa de 2.8%, FEUrea de 28% y cilindros hialinos. ¿Qué es?', opts: ['Prerrenal: con diurético vale la FEUrea', 'NTA: la FENa mayor de 2% lo confirma', 'Posrenal: la FEUrea baja indica un tapón'], a: 0, why: 'La furosemida obliga a tirar sodio y sube la FENa aunque el túbulo esté sano. La urea casi no se afecta: una FEUrea menor de 35% con cilindros hialinos dice que es prerrenal.' } }
      ] },

    hta: { title: 'Hipertensión arterial desde cero', intro: 'Piensa en una bomba, una manguera y el agua que corre por ella. Con esa imagen vas a poder confirmar el diagnóstico, elegir los fármacos sabiendo qué hace cada uno y distinguir una urgencia de una emergencia.',
      steps: [
        { h: '1. Una bomba, una manguera y agua', html: `
<p>La presión arterial es la fuerza con que la sangre empuja la pared de las arterias. Piensa en regar con manguera: el <b>corazón</b> es la bomba, las <b>arterias</b> son la manguera y la <b>sangre</b> es el agua.</p>
<p>La presión sube por dos caminos:</p>
<ul><li><b>Más agua en el sistema</b>: el riñón retiene sal, y la sal arrastra agua. La bomba tiene más que mover: sube el <b>gasto cardiaco</b> (la sangre que bombea por minuto).</li>
<li><b>La manguera apretada</b>: las arterias pequeñas se cierran y oponen <b>resistencia</b>. En la hipertensión de años, este es el que manda.</li></ul>
<p>En fórmula: <b>presión = gasto cardiaco × resistencia</b>.</p>
<p>En <b>9 de cada 10</b> no hay una causa única: se suman herencia, sal, obesidad y edad. Es la <b>hipertensión esencial</b>. En el resto hay una causa que se puede buscar: la <b>secundaria</b>.</p>
<p>Casi nunca da síntomas. El daño es lento, en los órganos que reciben esa presión: <b>corazón, cerebro, riñón, ojos y arterias</b>. Se llaman <b>órganos blanco</b>.</p>`,
          check: { q: 'Un hipertenso reduce la sal de su dieta y a las semanas su presión baja. ¿Qué cambió en el sistema?', opts: ['Hay menos agua dentro de la manguera', 'La bomba dejó de latir con fuerza', 'La manguera se apretó todavía más'], a: 0, why: 'La sal arrastra agua: con menos sal el riñón retiene menos líquido y baja el volumen que circula. Es el mismo efecto que buscan los diuréticos.' } },
        { h: '2. ¿De verdad es hipertenso? Confírmalo fuera del consultorio', html: `
<p>La presión cambia todo el día y sube con los nervios de la consulta. Por eso <b>una sola toma no hace el diagnóstico</b>.</p>
<p>Primero mídela bien: paciente sentado 5 minutos, brazalete de su tamaño, brazo a la altura del corazón y 2 o 3 tomas.</p>
<p>Si sale alta, <b>confírmala fuera del consultorio</b> con una de dos:</p>
<ul><li><b>MAPA</b>: un monitor que la mide solo durante 24 horas.</li>
<li><b>Automedición en casa</b>: es hipertensión si el promedio es de <b>135/85 o más</b>.</li></ul>
<p>Así descubres dos engaños. <b>Bata blanca</b>: alta en el consultorio y normal en casa. <b>Enmascarada</b>: normal en el consultorio y alta en casa; es la de más riesgo, porque nadie la trata.</p>
<p>En el consultorio, <b>140/90 o más</b> es hipertensión para la guía europea (ESC 2024). La estadounidense (AHA/ACC 2025) ya la llama estadio 1 desde <b>130/80</b>.</p>
<p class="small muted">Pregunta cuál usa tu profesor.</p>`,
          check: { q: 'Hombre de 45 años, sin molestias, con 148/92 en una sola consulta. ¿Qué sigue?', opts: ['Iniciar dos fármacos hoy mismo', 'Confirmar con MAPA o tomas en casa', 'Citarlo en un año para repetirla'], a: 1, why: 'Una toma aislada puede ser solo bata blanca. Antes de etiquetarlo y darle tratamiento de por vida, se confirma con mediciones fuera del consultorio.' } },
        { h: '3. El regulador de presión y la hipertensión secundaria', html: `
<p>El sistema tiene un regulador automático con su sensor en el <b>riñón</b>. Si siente poca presión, suelta <b>renina</b>, que inicia una cadena hasta formar <b>angiotensina II</b>. Esta hace dos cosas:</p>
<ul><li><b>Aprieta la manguera</b>: cierra las arterias pequeñas.</li>
<li>Le ordena a la glándula suprarrenal (encima del riñón) soltar <b>aldosterona</b>, que hace al riñón <b>guardar sal y agua</b> y tirar potasio.</li></ul>
<p>Si una causa concreta sube la presión, es <b>hipertensión secundaria</b>. Tres que preguntan:</p>
<ul><li><b>Hiperaldosteronismo primario</b>: la suprarrenal fabrica aldosterona sin que se lo pidan. Presión difícil de controlar y, a veces, <b>potasio bajo</b>. Se estudia con el <b>cociente aldosterona/renina</b>.</li>
<li><b>Estenosis de la arteria renal</b>: la arteria estrecha engaña al sensor, que cree que falta presión.</li>
<li><b>Feocromocitoma</b>: tumor de la suprarrenal que suelta adrenalina en crisis de dolor de cabeza, palpitaciones y sudor. Se estudia con <b>metanefrinas</b> (restos de la adrenalina) en sangre u orina.</li></ul>
<p>Sospéchala si empieza muy joven, empeora de golpe o no cede con 3 fármacos.</p>`,
          check: { q: 'Hombre de 52 años con 165/100 a pesar de losartán y amlodipino. Su potasio es de 3.1 sin tomar diuréticos. ¿Qué estudio pides?', opts: ['Metanefrinas libres en plasma', 'Doppler de las arterias renales', 'Cociente aldosterona/renina'], a: 2, why: 'Presión difícil de controlar con potasio bajo sin diurético es la pista del hiperaldosteronismo primario, la causa endocrina más frecuente. La aldosterona de más guarda sodio y tira potasio; el cociente detecta que la suprarrenal la produce aunque la renina esté apagada.' } },
        { h: '4. Tratamiento: tres maneras de bajar la presión (A + C + D)', html: `
<p>Para todos: <b>menos sal</b>, bajar de peso, ejercicio y poco alcohol. Después hay tres familias de primera línea, y cada una actúa en una parte del sistema:</p>
<ul><li><b>A</b>: <b>IECA</b> (terminan en “pril”) o <b>ARA-II</b> (“sartán”). Apagan el regulador: el IECA impide que se forme la angiotensina II y el ARA-II le tapa su receptor. La manguera se afloja y baja la aldosterona.</li>
<li><b>C</b>: <b>calcioantagonista</b> (amlodipino). Relaja directamente la pared de las arterias.</li>
<li><b>D</b>: <b>diurético tiazídico</b> (clortalidona, hidroclorotiazida). Saca sal y agua por la orina.</li></ul>
<p>Casi siempre se empieza con <b>dos fármacos en una sola pastilla</b>: A + C o A + D. Si no alcanza, <b>A + C + D</b>. La meta habitual: <b>menos de 130/80</b>.</p>
<p>Si con los tres a dosis máxima, bien tomados, sigue alta, es <b>hipertensión resistente</b>. El cuarto fármaco es la <b>espironolactona</b>, que bloquea la aldosterona.</p>
<p><b>Nunca juntes un IECA con un ARA-II</b>: bloquean lo mismo y solo suman potasio alto y daño renal.</p>`,
          check: { q: 'Paciente que sí se toma losartán, amlodipino y clortalidona a dosis máximas. El MAPA confirma que sigue alta. ¿Qué agregas?', opts: ['Espironolactona', 'Un IECA: enalapril', 'Un betabloqueador'], a: 0, why: 'Es hipertensión resistente: en muchos de estos pacientes sobra aldosterona, y la espironolactona la bloquea. Enalapril con losartán es la combinación prohibida.' } },
        { h: '5. Efectos adversos: salen del mecanismo', html: `
<ul><li><b>IECA</b>: <b>tos seca</b>. La enzima que bloquean también destruye la bradicinina, una sustancia que al acumularse irrita la vía aérea. Se resuelve <b>cambiando a un ARA-II</b>, que no la acumula.</li>
<li><b>IECA y ARA-II</b>: suben el <b>potasio</b> (hay menos aldosterona). La creatinina puede subir <b>hasta 30%</b> al empezar, y se acepta; si sube más, sospecha estenosis de las arterias renales.</li>
<li><b>Embarazo</b>: IECA y ARA-II están <b>prohibidos</b> porque dañan al feto. Se usa <b>labetalol, nifedipino o metildopa</b>.</li>
<li><b>Amlodipino</b>: <b>tobillos hinchados</b>. Abre las arterias pequeñas y se fuga líquido al tejido.</li>
<li><b>Tiazidas</b>: bajan el <b>potasio</b> y el <b>sodio</b>, y suben el <b>ácido úrico</b>. Evítalas si hay gota.</li>
<li><b>Espironolactona</b>: potasio alto y crecimiento de mamas en hombres.</li></ul>
<p>Los <b>betabloqueadores</b> (metoprolol) no son primera línea: se dan si hay otra razón, como infarto previo, insuficiencia cardiaca o angina.</p>
<p>Con <b>diabetes o daño renal con albúmina en la orina</b>, la base es un IECA o un ARA-II: además protege al riñón.</p>`,
          check: { q: 'Tres semanas después de iniciar enalapril, una paciente tiene tos seca que no la deja dormir. ¿Qué haces?', opts: ['Agregar losartán al enalapril', 'Seguir igual y dar un antitusivo', 'Cambiar el enalapril por losartán'], a: 2, why: 'La tos viene de la bradicinina que acumulan los IECA; el ARA-II bloquea el mismo sistema sin acumularla. Se cambia, no se agrega: juntos están contraindicados.' } },
        { h: '6. Urgencia o emergencia: la cifra no decide', html: `
<p>Llega un paciente con <b>180/120 o más</b>. La pregunta no es “¿qué tan alta está?”, sino “¿ya está <b>rompiendo algo</b>?”: si hay daño agudo en un órgano.</p>
<ul><li><b>Emergencia</b>: presión muy alta <b>con daño agudo a un órgano blanco</b>: confusión o convulsiones, infarto o hemorragia cerebral, infarto del corazón, desgarro de la aorta (disección), edema pulmonar (líquido en los pulmones) o falla renal aguda. Va a terapia intensiva con un fármaco <b>intravenoso</b> ajustable, como labetalol o nicardipino.</li>
<li><b>Urgencia</b>: la misma cifra <b>sin daño agudo</b>. Se trata por <b>vía oral</b>, con descenso gradual en 24 a 48 horas y cita en pocos días.</li></ul>
<p>Ni en la emergencia se baja de golpe. Los órganos ya se adaptaron a trabajar con presión alta: si la bajas en minutos, se quedan sin riego. La regla: <b>no más de 25% en la primera hora</b>.</p>
<p class="small muted">Excepción: en la disección de aorta sí se baja rápido, a una sistólica menor de 120.</p>`,
          check: { q: 'Paciente A: 220/130, sin síntomas; dejó sus pastillas hace un mes. Paciente B: 190/110, con falta de aire y estertores por edema pulmonar. ¿Cuál es la emergencia?', opts: ['El A, porque su cifra es la más alta', 'El B, porque tiene daño agudo a un órgano', 'Los dos, porque sus cifras son muy altas'], a: 1, why: 'La emergencia la define el daño agudo, no el número. El A es una urgencia y solo reinicia su tratamiento oral; el B necesita fármaco intravenoso y terapia intensiva.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Una toma alta sin síntomas → <b>confirmar con MAPA o automedición</b> (en casa, 135/85 o más) antes de tratar.</li>
<li>Inicio: <b>dos fármacos en una pastilla</b> (IECA o ARA-II + calcioantagonista o tiazida). Después <b>A + C + D</b>. Cuarto fármaco: <b>espironolactona</b>.</li>
<li>Tos con IECA → <b>cambiar a ARA-II</b>. Embarazo → <b>labetalol, nifedipino o metildopa</b>.</li>
<li>Hipertensión resistente con potasio bajo → <b>cociente aldosterona/renina</b>.</li>
<li>Emergencia = daño agudo a órgano blanco → fármaco intravenoso y bajar <b>máximo 25% en la primera hora</b>.</li></ul>
<p><b>La trampa clásica</b>: “nifedipino sublingual” o “normalizar la presión en una hora”. La caída brusca deja sin riego al cerebro, al corazón y al riñón. Nunca es la respuesta correcta.</p>`,
          check: { q: 'Hombre de 70 años, fumador. Al iniciar enalapril su creatinina sube 45%, y ya tuvo dos episodios de edema pulmonar súbito. ¿Qué sospechas?', opts: ['Efecto esperado del enalapril', 'Hiperaldosteronismo primario', 'Estenosis de arterias renales'], a: 2, why: 'Con las arterias renales estrechas, el riñón solo logra filtrar gracias a la angiotensina II. Al bloquearla, el filtrado se desploma: una subida mayor de 30% obliga a buscar la estenosis.' } }
      ] },

    erc: { title: 'Enfermedad renal crónica desde cero', intro: 'Piensa en el riñón como un equipo de un millón de trabajadores que se va quedando sin gente. Al terminar vas a poder clasificar a cualquier paciente con dos números, decir qué fármacos frenan el daño y explicar de dónde sale cada complicación.',
      steps: [
        { h: '1. Un equipo de un millón de trabajadores', html: `
<p>Cada riñón tiene cerca de <b>un millón de nefronas</b>. Piénsalas como trabajadores: cada una filtra sangre y decide qué se tira y qué se queda. Además, el equipo fabrica dos cosas: <b>eritropoyetina</b> (la orden para producir eritrocitos) y <b>vitamina D activa</b>.</p>
<p>En la <b>enfermedad renal crónica (ERC)</b> los trabajadores se pierden poco a poco y <b>no se reponen</b>. Las causas principales son la <b>diabetes</b> (la primera) y la <b>hipertensión</b>.</p>
<p>Se define por tiempo: <b>más de 3 meses</b> con una de dos cosas:</p>
<ul><li><b>Filtra menos</b>: tasa de filtrado glomerular (<b>TFG</b>, los mililitros de sangre que limpia por minuto; lo normal es 90 o más) <b>menor de 60</b>.</li>
<li><b>Hay señal de daño</b>: la principal es <b>albúmina en la orina</b> (albuminuria).</li></ul>
<p>Los que quedan cubren a los que faltan. Por eso casi no da síntomas hasta que está avanzada: se detecta con laboratorio.</p>`,
          check: { q: 'Hombre de 50 años con una TFG de 55, medida una sola vez, justo después de una gastroenteritis con deshidratación. ¿Tiene ERC?', opts: ['Sí: toda TFG menor de 60 es ERC', 'Aún no: se repite en 3 meses', 'No: la ERC se confirma con biopsia'], a: 1, why: 'Lo crónico se define por tiempo: la alteración debe durar más de 3 meses. Una TFG baja aislada tras deshidratarse puede ser una lesión aguda que se recupera.' } },
        { h: '2. Horas extra que desgastan: la hiperfiltración', html: `
<p>Cuando se pierden trabajadores, los que quedan hacen <b>horas extra</b>: cada nefrona recibe más sangre y la filtra a mayor presión. Se llama <b>hiperfiltración</b>.</p>
<p>Al principio funciona, y la TFG total se sostiene. Pero filtrar con <b>presión alta</b> maltrata al glomérulo (el ovillo de capilares donde se filtra). Su pared se daña y deja escapar <b>albúmina</b> a la orina. Esa albúmina, además, inflama y cicatriza a la nefrona.</p>
<p>Resultado: se pierde otro trabajador, los demás cargan todavía más y se desgastan más rápido. Es un <b>círculo vicioso</b>. Por eso la ERC sigue avanzando aunque la causa original ya esté controlada.</p>
<p>La <b>albuminuria</b> es entonces una señal doble: avisa que hay daño y predice que va a avanzar. Por eso se mide siempre junto con la TFG.</p>`,
          check: { q: 'Diabético con TFG de 95 (normal) y albúmina en orina de 180 mg/g en dos estudios separados por 4 meses. ¿Cómo lo interpretas?', opts: ['Es ERC: hay daño aunque filtre bien', 'Riñón sano: su TFG todavía es normal', 'Es algo transitorio: basta con vigilar'], a: 0, why: 'Las nefronas que quedan compensan con horas extra, así que la TFG puede verse normal. La albúmina en orina por más de 3 meses ya es daño: es ERC y es el momento de proteger al riñón.' } },
        { h: '3. Dos números para clasificar: G y A', html: `
<p>Para clasificar necesitas dos datos: <b>cuántos trabajadores quedan</b> (la G, por la TFG) y <b>qué tan maltratados están</b> (la A, por la albuminuria).</p>
<ul><li><b>G1</b>: 90 o más · <b>G2</b>: 60 a 89 · <b>G3a</b>: 45 a 59 · <b>G3b</b>: 30 a 44 · <b>G4</b>: 15 a 29 · <b>G5</b>: menos de 15.</li>
<li><b>A1</b>: menos de 30 mg/g · <b>A2</b>: 30 a 300 · <b>A3</b>: más de 300. Es el cociente <b>albúmina/creatinina</b> en una muestra de orina.</li></ul>
<p>Se escriben juntas y con la causa: “ERC por diabetes, G3b A2”. Entre más baja la TFG y más alta la albuminuria, más riesgo de llegar a diálisis y de morir por enfermedad del corazón.</p>
<p>Se envía a Nefrología con <b>TFG menor de 30</b> (G4 o G5) o <b>albuminuria A3</b>.</p>
<p class="small muted">Pista de que es crónico: riñones <b>pequeños</b> en el ultrasonido.</p>`,
          check: { q: 'Mujer hipertensa con TFG de 38 y albúmina/creatinina de 450 mg/g, confirmadas a los 3 meses. ¿Cómo la clasificas?', opts: ['G3a A2', 'G4 A3', 'G3b A3'], a: 2, why: 'Una TFG de 38 cae entre 30 y 44 (G3b), y más de 300 mg/g es A3. Con esa albuminuria el riesgo es muy alto y le toca valoración por Nefrología.' } },
        { h: '4. Proteger a los que quedan: nefroprotección', html: `
<p>No hay forma de contratar nefronas nuevas. Lo que sí se puede es <b>quitarles las horas extra</b>: bajar la presión dentro de cada glomérulo para que duren más años.</p>
<ul><li><b>IECA</b> (terminan en “pril”) o <b>ARA-II</b> (“sartán”), si hay albuminuria: dilatan el vaso de <b>salida</b> del glomérulo.</li>
<li><b>iSGLT2</b> (dapagliflozina, empagliflozina), con TFG de <b>20 o más</b>: hacen orinar glucosa y sodio, y con eso se cierra un poco el vaso de <b>entrada</b>. Sirven con o sin diabetes.</li>
<li><b>Finerenona</b> (bloquea la aldosterona): se agrega en la diabetes tipo 2 si la albuminuria persiste y el potasio es normal.</li>
<li>Presión arterial controlada, estatina para el colesterol, <b>nada de AINE</b> (ibuprofeno, naproxeno) y dosis de fármacos ajustadas a la TFG.</li></ul>
<p>Al bajar la presión del glomérulo, cada nefrona filtra un poco menos. Por eso la creatinina puede <b>subir hasta 30%</b> al iniciar un IECA o un ARA-II, y algo parecido pasa con los iSGLT2. Es lo esperado y <b>no se suspenden</b>: las nefronas trabajan más despacio, pero duran más.</p>`,
          check: { q: 'Diabético con ERC y albuminuria inicia losartán. A las 2 semanas su creatinina pasó de 1.5 a 1.8 (20% más); potasio de 4.8. ¿Qué haces?', opts: ['Suspenderlo: está dañando al riñón', 'Continuarlo y vigilar los laboratorios', 'Agregar enalapril para proteger más'], a: 1, why: 'Una subida de hasta 30% indica que bajó la presión dentro del glomérulo, que es justo lo que se busca. Se revisa o se suspende solo si sube más de 30% o el potasio se eleva.' } },
        { h: '5. Lo que el equipo deja de fabricar: anemia y hueso', html: `
<p>Con pocos trabajadores, el equipo produce menos de sus dos productos.</p>
<p><b>Menos eritropoyetina</b>: la médula ósea no recibe la orden y fabrica menos eritrocitos. Da una <b>anemia normocítica</b> (eritrocitos de tamaño normal). Antes de dar eritropoyetina, <b>revisa y repón el hierro</b>: sin materia prima, la orden no sirve. Se usa si la hemoglobina es menor de 10, y la meta es <b>no pasar de 11.5</b>: llevarla a lo normal aumenta las trombosis y los infartos cerebrales.</p>
<p><b>Menos vitamina D activa</b>, y además el <b>fósforo</b> ya no se elimina. Las dos cosas bajan el calcio de la sangre. Las glándulas paratiroides responden con más hormona paratiroidea (<b>PTH</b>), que saca calcio del hueso. Es el <b>hiperparatiroidismo secundario</b>: fósforo alto, PTH alta y huesos frágiles.</p>
<p>Se trata con menos fósforo en la dieta, <b>quelantes</b> (pastillas que atrapan el fósforo en el intestino, como el sevelamer) y vitamina D activa (calcitriol).</p>`,
          check: { q: 'Paciente con ERC G4: hemoglobina de 9, ferritina de 60 y saturación de transferrina de 12% (hierro bajo). ¿Qué va primero?', opts: ['Eritropoyetina hasta llegar a 13', 'Transfundir un paquete globular', 'Reponer hierro y volver a medir'], a: 2, why: 'La eritropoyetina es la orden, pero el hierro es la materia prima: sin él la médula no puede obedecer. Y la meta con eritropoyetina nunca es 13: no se pasa de 11.5.' } },
        { h: '6. Lo que deja de eliminar y cuándo preparar el reemplazo', html: `
<p>Con pocos trabajadores también se queda adentro lo que debía salir:</p>
<ul><li><b>Sal y agua</b>: hipertensión y edema. Se restringe la sal y se da furosemida.</li>
<li><b>Potasio</b>: sube, y más con IECA o ARA-II. Dieta, quitar AINE y fármacos que lo atrapan en el intestino, para no tener que suspender el que protege al riñón.</li>
<li><b>Ácido</b>: acidosis metabólica. Bicarbonato oral si el bicarbonato en sangre baja de 18.</li>
<li><b>Toxinas</b> (<b>uremia</b>): náusea, comezón, confusión, sangrado fácil y pericarditis.</li></ul>
<p>Con <b>TFG menor de 30</b> se planea el reemplazo: hemodiálisis, diálisis peritoneal o trasplante. Para la hemodiálisis se construye una <b>fístula arteriovenosa</b> (unir una arteria con una vena del brazo) meses antes, y se cuidan las venas de ese brazo.</p>
<p>La diálisis <b>se inicia por síntomas o complicaciones</b>, no por una cifra de TFG.</p>
<p>La causa principal de muerte en la ERC es <b>cardiovascular</b>.</p>`,
          check: { q: 'ERC G5 con TFG de 9. Come bien, sin náusea ni edema, con potasio y bicarbonato normales. Pregunta si ya debe dializarse. ¿Qué le dices?', opts: ['Todavía no: preparar el acceso y vigilar', 'Sí: toda TFG menor de 10 obliga a iniciar', 'Sí: así se evita que lleguen los síntomas'], a: 0, why: 'Empezar antes solo por el número no mejora la supervivencia. Se inicia cuando hay uremia, sobrecarga, potasio o acidosis que no se controlan; mientras tanto se deja lista la fístula.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>ERC = TFG menor de 60 o albuminuria por <b>más de 3 meses</b>. Primera causa: <b>diabetes</b>.</li>
<li>Albuminuria → <b>IECA o ARA-II</b>; se suma un <b>iSGLT2</b> con TFG de 20 o más. Si la creatinina sube hasta 30%: <b>continuar</b>.</li>
<li>Anemia: <b>primero hierro</b>, después eritropoyetina. Hemoglobina meta: <b>no mayor de 11.5</b>.</li>
<li>Fósforo alto con calcio alto o arterias calcificadas → <b>sevelamer</b> (quelante sin calcio).</li>
<li>La diálisis se inicia por <b>síntomas o complicaciones</b>, no por la cifra de TFG. Primera causa de muerte: <b>cardiovascular</b>.</li></ul>
<p><b>La trampa clásica</b>: suspender el IECA porque la creatinina subió 20%, o dar eritropoyetina hasta “normalizar” la hemoglobina. Lo primero le quita al riñón su protección; lo segundo causa trombosis e infartos cerebrales.</p>`,
          check: { q: 'Paciente en hemodiálisis con fósforo alto, calcio de 10.8 (alto) y calcificaciones en las arterias. ¿Qué le das para el fósforo?', opts: ['Carbonato de calcio', 'Sevelamer con comidas', 'Calcitriol a dosis alta'], a: 1, why: 'Ya le sobra calcio: un quelante con calcio, o más vitamina D (que aumenta su absorción), lo depositaría en las arterias. El sevelamer atrapa el fósforo sin aportar calcio.' } }
      ] },

    glomerulo: { title: 'Síndrome nefrótico y nefrítico desde cero', intro: 'El glomérulo es un colador. Si entiendes las dos formas en que se descompone, vas a distinguir nefrótico de nefrítico en cualquier caso y a ponerle nombre con la edad y el complemento.',
      steps: [
        { h: '1. El glomérulo es un colador', html: `
<p>El <b>glomérulo</b> es un ovillo de capilares donde se filtra la sangre. Su pared funciona como un <b>colador de cocina</b>: deja pasar agua, sales y desechos, y retiene lo grande, que son las <b>proteínas</b> (albúmina) y las <b>células</b> (eritrocitos).</p>
<p>El colador tiene tres capas: la pared del capilar, una lámina de sostén llamada <b>membrana basal</b> y los <b>podocitos</b>, células con “dedos” entrelazados que cierran los huecos.</p>
<p>Solo se descompone de dos formas:</p>
<ul><li><b>Los huecos se agrandan, sin inflamación.</b> El colador sigue entero, pero deja pasar proteína en cantidad. Es el <b>síndrome nefrótico</b>.</li>
<li><b>El colador se inflama.</b> El sistema inmune lo ataca: se rompe (pasa sangre) y se tapa (filtra menos). Es el <b>síndrome nefrítico</b>.</li></ul>
<p>Primero decides cuál de los dos patrones es. Después, la edad y unos pocos estudios te dan el nombre de la enfermedad.</p>
<p class="small muted">Truco: nefr<b>ó</b>tico = pr<b>o</b>teína · nefr<b>í</b>tico = <b>i</b>nflamación.</p>`,
          check: { q: 'La orina de un paciente trae sangre y su creatinina está subiendo. ¿Qué le pasó al colador?', opts: ['Se agrandaron los huecos, sin inflamación', 'Nada: ese sangrado viene de la vejiga', 'Está inflamado: se rompió y se tapó'], a: 2, why: 'Que pase sangre significa que la pared se rompió, y que suba la creatinina significa que filtra menos. Las dos cosas juntas las explica la inflamación: es el patrón nefrítico.' } },
        { h: '2. Nefrótico: se fuga la proteína', html: `
<p>El daño está en los podocitos o en la membrana basal, <b>sin inflamación</b>. Lo demás es una cadena:</p>
<ul><li>Se pierden <b>más de 3.5 g de proteína al día</b> en la orina, que sale espumosa.</li>
<li>Baja la <b>albúmina</b> de la sangre. La albúmina retiene el agua dentro de los vasos; sin ella el agua se sale a los tejidos y el riñón, además, guarda sal. Resultado: <b>edema</b> intenso y generalizado.</li>
<li>El hígado intenta reponer proteínas y de paso fabrica más grasas: <b>colesterol alto</b> y grasa en la orina.</li>
<li>Por el colador también se escapan proteínas que frenan la coagulación (antitrombina): hay riesgo de <b>trombosis</b>, y la típica es la de la <b>vena renal</b>.</li>
<li>Se escapan anticuerpos: más <b>infecciones</b>.</li></ul>
<p>Como no hay inflamación, al inicio la presión y la creatinina suelen ser normales y la orina <b>casi no trae sangre</b> (nunca cilindros de eritrocitos).</p>`,
          check: { q: 'Hombre de 48 años con síndrome nefrótico. De pronto tiene dolor en un flanco, sangre en la orina y la creatinina sube. ¿Qué complicación buscas?', opts: ['Trombosis de la vena renal', 'Infección urinaria complicada', 'Cálculo atorado en el uréter'], a: 0, why: 'Por el colador se pierde antitrombina, que frena la coagulación, y la sangre se coagula de más. La vena renal es el sitio clásico, sobre todo en la nefropatía membranosa.' } },
        { h: '3. Nefrítico: el colador inflamado', html: `
<p>Aquí se depositan en el glomérulo anticuerpos o <b>complejos inmunes</b> (un anticuerpo pegado a su antígeno). Activan el <b>complemento</b>, un grupo de proteínas de defensa, y atraen leucocitos. La inflamación hace dos cosas:</p>
<ul><li><b>Rompe la pared</b>: pasan eritrocitos. Al cruzar el hueco se deforman (<b>dismórficos</b>) y dentro del túbulo (el tubito que sigue al glomérulo) se compactan en moldes: los <b>cilindros eritrocitarios</b>, la firma del nefrítico. La orina sale oscura, color “Coca-Cola”.</li>
<li><b>Tapa el colador</b>: filtra menos. El riñón retiene sal y agua: <b>hipertensión</b>, edema en los párpados, <b>poca orina</b> y creatinina alta.</li></ul>
<p>También hay proteína en la orina, pero <b>menos de 3.5 g</b> al día.</p>
<p>Si la creatinina sube en días o semanas, es una <b>glomerulonefritis rápidamente progresiva</b>. En la biopsia se ven “semilunas”: capas de células en forma de media luna que aplastan al glomérulo. Es una urgencia: sin tratamiento el riñón se pierde.</p>`,
          check: { q: 'Niña con orina oscura, presión de 150/95 y párpados hinchados. ¿Qué hallazgo al microscopio demuestra que la sangre viene del glomérulo?', opts: ['Eritrocitos redondos y coágulos', 'Cilindros eritrocitarios', 'Cilindros con gotas de grasa'], a: 1, why: 'Los eritrocitos solo forman cilindros si entraron a la orina desde el glomérulo y se compactaron en el túbulo. Si la sangre viene de la vejiga o de un cálculo, salen sueltos, redondos y a veces con coágulos.' } },
        { h: '4. Ponerle nombre al nefrótico: edad y pistas', html: `
<ul><li><b>Niño</b>: casi siempre <b>enfermedad de cambios mínimos</b>. Con el microscopio común el glomérulo se ve sano; solo el electrónico muestra los “dedos” de los podocitos fusionados. Responde a <b>prednisona</b> y por eso se trata <b>sin biopsia</b>.</li>
<li><b>Adulto, sobre todo mayor</b>: <b>nefropatía membranosa</b> (anticuerpos que se depositan bajo los podocitos). Su marcador en sangre es el <b>anti-PLA2R</b>. Si sale negativo, busca una causa detrás: <b>cáncer</b>, lupus o hepatitis B. Es la que más se trombosa.</li>
<li><b>Glomeruloesclerosis focal y segmentaria</b> (cicatrices en parte de algunos glomérulos): adulto joven, frecuente en población hispana; se asocia a <b>VIH</b>, obesidad y heroína.</li>
<li><b>Diabetes</b>: la causa secundaria más frecuente. Empieza con poca albúmina en la orina y avanza con los años.</li>
<li><b>Amiloidosis</b>: una proteína anormal que se deposita en el riñón, la lengua y el corazón.</li></ul>
<p>En las tres primeras el <b>complemento es normal</b>. En el adulto casi siempre hace falta una <b>biopsia renal</b> para saber cuál es.</p>`,
          check: { q: 'Niño de 4 años con edema generalizado y proteinuria masiva. Presión y creatinina normales, orina sin sangre. ¿Qué sigue?', opts: ['Biopsia renal antes de tratar', 'Ciclofosfamida intravenosa', 'Prednisona sin biopsia'], a: 2, why: 'A esa edad, un nefrótico sin sangre, sin hipertensión y con riñón que filtra bien es cambios mínimos en la gran mayoría, y responde a esteroides. La biopsia se deja para quien no responde.' } },
        { h: '5. Ponerle nombre al nefrítico: el complemento', html: `
<p>Falta saber qué está atacando al colador. Pide <b>C3 y C4</b>, dos proteínas del complemento: si la enfermedad lo consume, salen bajas.</p>
<p><b>Complemento bajo</b>:</p>
<ul><li><b>Postestreptocócica</b>: niño con orina oscura <b>1 a 3 semanas después</b> de una faringitis (3 a 6 si fue infección de la piel). <b>C3 bajo</b>. Se cura sola: solo soporte.</li>
<li><b>Nefritis lúpica</b>: mujer joven con lupus. <b>C3 y C4 bajos</b>.</li>
<li><b>Membranoproliferativa</b>: C3 bajo; se asocia a hepatitis C.</li></ul>
<p><b>Complemento normal</b>:</p>
<ul><li><b>Nefropatía por IgA</b>: la más común en el mundo. Sangre visible en la orina <b>1 o 2 días después</b> de una infección de garganta.</li>
<li><b>Anti-MBG</b>: anticuerpos contra la membrana basal del glomérulo y del pulmón. Si además hay sangre al toser (hemoptisis), se llama <b>Goodpasture</b>.</li>
<li><b>Vasculitis por ANCA</b> (anticuerpos contra los neutrófilos): adulto mayor, a veces con sinusitis o daño pulmonar.</li></ul>
<p>Las dos últimas suelen ser rápidamente progresivas.</p>
<p class="small muted">Complemento bajo = “PoLiMeroS”: <b>Po</b>stinfecciosa, <b>L</b>upus, <b>Me</b>mbranoproliferativa.</p>`,
          check: { q: 'Joven de 20 años con orina roja al día siguiente de una faringitis. Ya le había pasado antes. Su C3 es normal. ¿Qué es?', opts: ['Postestreptocócica', 'Nefropatía por IgA', 'Nefritis lúpica'], a: 1, why: 'El tiempo decide: la IgA sangra a los 1 o 2 días de la infección y no consume complemento. La postestreptocócica tarda 1 a 3 semanas, el tiempo de formar anticuerpos, y baja el C3.' } },
        { h: '6. Biopsia y tratamiento', html: `
<p><b>Soporte para todos</b>: un <b>IECA o ARA-II</b> (antihipertensivos que terminan en “pril” o “sartán”) para reducir la fuga de proteína, poca sal, diurético para el edema y estatina si el colesterol está alto.</p>
<p><b>Biopsia renal</b>: adulto con nefrótico, lupus con daño renal y toda forma rápidamente progresiva, en la que es urgente. No hace falta en el niño con nefrótico típico.</p>
<p><b>Tratamiento específico</b>: casi todas son inmunes, así que se frena al sistema inmune.</p>
<ul><li>Cambios mínimos: <b>prednisona</b>.</li>
<li>Membranosa con riesgo de progresar: <b>rituximab</b>.</li>
<li>Nefritis lúpica grave: esteroides + micofenolato o ciclofosfamida.</li>
<li>ANCA: esteroide intravenoso a dosis altas (pulsos) + rituximab o ciclofosfamida.</li>
<li>Anti-MBG: pulsos + ciclofosfamida + <b>recambio plasmático</b>, que saca los anticuerpos de la sangre.</li>
<li>Postestreptocócica: <b>solo soporte</b>.</li>
<li>IgA: IECA o ARA-II como primer paso.</li></ul>`,
          check: { q: 'Hombre de 30 años con hemoptisis, cilindros eritrocitarios y creatinina que pasó de 1.2 a 4.5 en una semana. ¿Qué haces?', opts: ['Pulsos de esteroide y recambio plasmático ya', 'Esperar la biopsia y los anticuerpos para tratar', 'Solo IECA, diurético y revisión en un mes'], a: 0, why: 'Pulmón y riñón sangrando a la vez es anti-MBG o ANCA, y el glomérulo se pierde en días. Los anticuerpos y la biopsia se piden de urgencia, pero el tratamiento empieza desde la sospecha.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Nefrótico: proteinuria <b>mayor de 3.5 g/día</b>, albúmina baja, edema y lípidos altos. Nefrítico: hematuria con <b>cilindros eritrocitarios</b>, hipertensión y creatinina alta.</li>
<li>Niño con nefrótico → <b>cambios mínimos</b>: prednisona sin biopsia.</li>
<li>Adulto mayor con nefrótico → membranosa (<b>anti-PLA2R</b>); si es negativo, buscar cáncer.</li>
<li>Complemento bajo: <b>postinfecciosa, lupus y membranoproliferativa</b>. Normal: IgA, anti-MBG y ANCA.</li>
<li>Hemoptisis con falla renal rápida → <b>síndrome pulmón-riñón</b>: tratar sin esperar la biopsia.</li></ul>
<p><b>La trampa clásica</b>: confundir IgA con postestreptocócica. Las dos dan orina oscura después de una faringitis: mira el tiempo y el C3. <b>1 a 2 días con C3 normal = IgA</b>. <b>1 a 3 semanas con C3 bajo = postestreptocócica</b>.</p>`,
          check: { q: 'Hombre de 66 años con síndrome nefrótico, anti-PLA2R negativo y pérdida de 8 kg en 3 meses. ¿Qué buscas?', opts: ['Una faringitis reciente', 'Un cáncer sólido oculto', 'Un consumo de heroína'], a: 1, why: 'En el adulto mayor el nefrótico más común es la membranosa. Con anti-PLA2R negativo es probable que sea secundaria, y la pérdida de peso apunta a un tumor que hay que buscar.' } }
      ] },

    dialisis: { title: 'Diálisis y trasplante desde cero', intro: 'Dializar es lavar la sangre: remojarla y exprimirla. Con esa idea vas a saber cuándo es urgente, en qué se distinguen la hemodiálisis y la peritoneal, y qué complicaciones esperar de cada una y del trasplante.',
      steps: [
        { h: '1. Lavar la sangre: remojar y exprimir', html: `
<p>Cuando el riñón ya casi no filtra, alguien más tiene que limpiar la sangre. La <b>diálisis</b> lo hace como cuando lavas ropa a mano, con dos movimientos:</p>
<ul><li><b>Remojar</b> (<b>difusión</b>): la sangre pasa junto a un líquido limpio, el <b>dializado</b>, separados por una membrana con poros diminutos. Lo que sobra en la sangre (<b>urea, potasio</b>) cruza solo hacia el líquido, de donde hay más a donde hay menos. Lo que falta, como el bicarbonato que neutraliza el ácido, cruza al revés. Las células y las proteínas no caben por los poros.</li>
<li><b>Exprimir</b> (<b>ultrafiltración</b>): se aplica presión para sacar el <b>agua</b> que sobra.</li></ul>
<p>Se puede hacer con una máquina (<b>hemodiálisis</b>) o dentro del abdomen (<b>diálisis peritoneal</b>).</p>
<p>La diálisis solo lava. <b>No fabrica</b> eritropoyetina (la hormona que ordena producir eritrocitos) ni vitamina D activa, y limpia mucho menos que un riñón sano. Por eso el mejor reemplazo es un riñón nuevo: el <b>trasplante</b>.</p>`,
          check: { q: 'Paciente con 2 años en hemodiálisis, sin faltar a sus sesiones, que sigue con anemia. ¿Por qué la diálisis no la corrige?', opts: ['Porque la máquina rompe los eritrocitos', 'Porque lava, pero no fabrica eritropoyetina', 'Porque el hierro se va en el dializado'], a: 1, why: 'La diálisis reemplaza la limpieza del riñón, no lo que el riñón fabrica. La eritropoyetina se le pone aparte, junto con hierro; el trasplante sí recupera esa función.' } },
        { h: '2. ¿Cuándo hay que lavar ya? AEIOU', html: `
<p>La diálisis es urgente cuando lo acumulado <b>pone en peligro la vida</b> y <b>no cedió con tratamiento médico</b>. Son cinco situaciones, una por vocal:</p>
<ul><li><b>A</b>cidosis metabólica grave (pH menor de 7.1).</li>
<li><b>E</b>lectrolitos: <b>potasio alto</b> que no baja, o que ya alteró el electrocardiograma.</li>
<li><b>I</b>ntoxicaciones que la membrana sí puede sacar: metanol, etilenglicol (anticongelante), litio y salicilatos.</li>
<li><b>O</b>verload (sobrecarga de líquido): edema pulmonar que no responde a diuréticos.</li>
<li><b>U</b>remia con síntomas: <b>pericarditis</b>, confusión o sangrado. Uremia es la acumulación de toxinas que el riñón no eliminó.</li></ul>
<p>Fíjate en lo que <b>no</b> está en la lista: ninguna cifra de creatinina, de urea o de TFG (la tasa de filtrado glomerular, cuánto filtra el riñón).</p>
<p>En el paciente crónico pasa lo mismo: se empieza cuando aparecen <b>síntomas o complicaciones</b>, no al llegar a un número. Suele ocurrir con TFG entre 5 y 10.</p>`,
          check: { q: 'Paciente con enfermedad renal crónica avanzada y urea muy alta. Tiene dolor de pecho que mejora al inclinarse hacia adelante y un frote pericárdico. ¿Qué indicas?', opts: ['Ibuprofeno y colchicina por dos semanas', 'Prednisona y revisión en la consulta', 'Hemodiálisis: es pericarditis urémica'], a: 2, why: 'Las toxinas acumuladas inflaman el pericardio, y la causa solo se quita lavando la sangre: es la U de AEIOU. Los AINE, además, dañan lo poco que queda de riñón.' } },
        { h: '3. Hemodiálisis: la lavandería', html: `
<p>La sangre sale del cuerpo, pasa por un filtro y regresa. Es como llevar la ropa a la lavandería: un lavado <b>rápido e intenso</b>, <b>3 veces por semana, unas 4 horas</b>, en una unidad.</p>
<p>Para mover tanta sangre hace falta un buen acceso:</p>
<ul><li><b>Fístula arteriovenosa</b>, el mejor: se une una arteria con una vena del brazo, y la vena se engruesa y aguanta las punciones. Tarda en madurar, así que se hace <b>meses antes</b>.</li>
<li><b>Catéter</b> en una vena central: sirve de inmediato, pero se infecta más.</li></ul>
<p>Sus complicaciones vienen de lavar rápido:</p>
<ul><li><b>Hipotensión</b> durante la sesión, la más común: se exprime mucha agua en poco tiempo.</li>
<li><b>Síndrome de desequilibrio</b>, en las primeras sesiones: la urea baja rápido en la sangre y lento en el cerebro, y el agua entra a las neuronas. Da dolor de cabeza, náusea y convulsiones. Se previene con primeras sesiones cortas y suaves.</li></ul>`,
          check: { q: 'Primera sesión de hemodiálisis de un paciente con urea altísima. Al terminar tiene dolor de cabeza, vómito y una convulsión. ¿Qué pasó?', opts: ['Síndrome de desequilibrio', 'Bacteriemia por el catéter', 'Hipotensión por sacar agua'], a: 0, why: 'Se lavó demasiado rápido: la urea cayó en la sangre pero no en el cerebro, que quedó más concentrado y jaló agua. Por eso las primeras sesiones son cortas y suaves.' } },
        { h: '4. Diálisis peritoneal: lavar en casa', html: `
<p>Aquí la membrana es del propio paciente: el <b>peritoneo</b>, la tela llena de capilares que recubre el abdomen por dentro. Por un catéter fijo se mete el dializado al abdomen, se deja “remojando” unas horas y se drena. Se repite varias veces al día, o de noche con una máquina.</p>
<p>¿Cómo exprime si no hay presión? El dializado lleva <b>glucosa</b>, que jala agua hacia el abdomen.</p>
<p>Es un lavado <b>suave y diario</b>, en casa: no da bajones de presión y conserva mejor la función renal que queda.</p>
<p>Sus complicaciones vienen del catéter y de la glucosa:</p>
<ul><li><b>Peritonitis</b>: el líquido drenado sale <b>turbio</b> y hay dolor abdominal. Se confirma con <b>más de 100 leucocitos/µL, la mayoría neutrófilos</b>. Se trata con <b>antibiótico dentro del dializado</b> (intraperitoneal).</li>
<li>Parte de la glucosa se absorbe: <b>hiperglucemia</b> y aumento de peso.</li></ul>
<p>No conviene con muchas cirugías abdominales, hernias, o si nadie puede hacer los cambios.</p>`,
          check: { q: 'Mujer en diálisis peritoneal: desde ayer su bolsa de drenaje sale turbia y tiene dolor abdominal. ¿Qué haces?', opts: ['Retirar el catéter y pasarla a hemodiálisis', 'Antibiótico oral y revisarla en una semana', 'Cultivo y antibiótico dentro del dializado'], a: 2, why: 'Líquido turbio es peritonitis hasta demostrar lo contrario: el catéter es una puerta de entrada para las bacterias de la piel. El antibiótico va en el dializado para llegar directo al peritoneo.' } },
        { h: '5. Trasplante: un riñón que lava solo', html: `
<p>Un riñón trasplantado es como tener lavadora propia: trabaja las 24 horas y además fabrica eritropoyetina y vitamina D. Da <b>más años de vida y mejor calidad</b> que cualquier diálisis. Lo ideal es hacerlo <b>antes de empezar la diálisis</b> y con donador vivo.</p>
<p>El problema es que el sistema inmune lo reconoce como ajeno. Antes de operar se revisa que el grupo sanguíneo sea compatible y que la <b>prueba cruzada</b> sea negativa, es decir, que el receptor no tenga ya anticuerpos contra el donador.</p>
<p>El <b>rechazo</b> se clasifica por tiempo:</p>
<ul><li><b>Hiperagudo</b>: en minutos. Había anticuerpos ya formados; es lo que evita la prueba cruzada.</li>
<li><b>Agudo</b>: en semanas o meses. Sube la creatinina; se confirma con biopsia y se trata con esteroide intravenoso a dosis altas.</li>
<li><b>Crónico</b>: en años, por cicatrización lenta.</li></ul>
<p>Para evitarlo se toman de por vida tres inmunosupresores (fármacos que frenan al sistema inmune): <b>tacrolimus + micofenolato + prednisona</b>.</p>`,
          check: { q: 'A los 3 meses de su trasplante, un paciente sin síntomas tiene creatinina de 2.1 (antes 1.2), con tacrolimus en rango. ¿Qué sospechas y qué pides?', opts: ['Rechazo hiperagudo: retirar el injerto', 'Rechazo agudo: biopsia del injerto', 'Rechazo crónico: solo vigilarlo'], a: 1, why: 'Por el tiempo (semanas a meses) y porque solo sube la creatinina, lo primero es rechazo agudo. La biopsia lo confirma y lo distingue de una infección antes de dar esteroides.' } },
        { h: '6. El precio del riñón nuevo: toxicidad e infecciones', html: `
<p>Los inmunosupresores cuidan al riñón nuevo, pero cobran dos facturas.</p>
<p><b>Primera: la toxicidad del tacrolimus.</b> Daña al mismo riñón que protege, porque cierra el vaso de entrada del glomérulo (la parte que filtra). Si sus niveles suben: creatinina alta, <b>temblor</b>, potasio alto, hipertensión y diabetes.</p>
<p>Sus niveles cambian con otros fármacos que usan la misma enzima del hígado:</p>
<ul><li>Lo <b>suben</b>: <b>claritromicina</b> (y eritromicina), <b>fluconazol</b> (y otros azoles) y diltiazem.</li>
<li>Lo <b>bajan</b>, con riesgo de rechazo: rifampicina, fenitoína y carbamazepina.</li></ul>
<p><b>Segunda: infecciones y cáncer</b>, por tener la defensa apagada.</p>
<ul><li><b>Citomegalovirus</b> y <b>virus BK</b>. El BK daña al riñón trasplantado y se trata <b>bajando</b> la inmunosupresión.</li>
<li><i>Pneumocystis</i>, un hongo que causa neumonía: se previene con trimetoprim-sulfametoxazol.</li>
<li>Cáncer de <b>piel</b>, el más frecuente.</li></ul>`,
          check: { q: 'Trasplantado renal estable. Por una neumonía recibe claritromicina; a los 5 días tiene temblor fino y su creatinina subió. ¿Qué pasó?', opts: ['La claritromicina elevó el tacrolimus', 'La infección provocó un rechazo agudo', 'Se reactivó el virus BK en el injerto'], a: 0, why: 'La claritromicina frena la enzima que elimina el tacrolimus; al acumularse, cierra el vaso de entrada del glomérulo (sube la creatinina) y da temblor. Se miden niveles y se ajusta la dosis.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Diálisis urgente = <b>AEIOU</b> que no responde al tratamiento. Nunca por una cifra de creatinina o de TFG.</li>
<li>Mejor acceso para hemodiálisis: <b>fístula arteriovenosa</b>, hecha meses antes. Complicación más común: <b>hipotensión</b>.</li>
<li>Peritonitis en diálisis peritoneal: líquido turbio con <b>más de 100 leucocitos/µL y más de 50% de neutrófilos</b> → antibiótico intraperitoneal.</li>
<li>Mejor tratamiento de la enfermedad renal terminal: <b>trasplante</b>. Mantenimiento: <b>tacrolimus + micofenolato + prednisona</b>.</li>
<li>Claritromicina o fluconazol <b>suben el tacrolimus</b>: creatinina alta y temblor. Virus BK → <b>bajar</b> la inmunosupresión.</li></ul>
<p><b>La trampa clásica</b>: tratar la pericarditis urémica con AINE. Se trata con diálisis; y si el paciente ya se dializa, significa que la diálisis es insuficiente.</p>`,
          check: { q: 'Trasplantado con creatinina en ascenso, tacrolimus en rango y virus BK detectable en sangre. ¿Qué haces?', opts: ['Subir la dosis de tacrolimus', 'Dar esteroide a dosis altas', 'Reducir la inmunosupresión'], a: 2, why: 'El BK se reactiva porque la defensa está demasiado apagada. No se trata como rechazo: al bajar los inmunosupresores, el sistema inmune vuelve a controlar al virus.' } }
      ] }
  }
};
