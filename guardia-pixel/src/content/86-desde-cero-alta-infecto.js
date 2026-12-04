// “Entiéndelo desde cero” · Infectología: antibióticos, sepsis, infecciones del SNC y VIH.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Cada tema usa una sola analogía de principio a fin: saboteadores de una fábrica (atb) · plomería de una casa (sepsis) ·
// castillo con foso (snc) · ejército que pierde a sus capitanes (vih).
export default {
  facil: {
    atb: { title: 'Antibióticos desde cero', intro: 'Piensa en la bacteria como una fábrica y en cada antibiótico como un saboteador. Al terminar vas a poder decir dónde actúa cada familia, qué cubre, qué no cubre y cuál es su efecto adverso clásico.',
      steps: [
        { h: '1. La bacteria es una fábrica', html: `
<p>Imagina a la bacteria como una <b>fábrica</b> pequeña. Para vivir necesita cuatro cosas: una <b>barda</b> que la proteja (la <b>pared celular</b>), una <b>línea de ensamble</b> que hace proteínas (el <b>ribosoma</b>), los <b>planos</b> para copiarse (su <b>ADN</b>) y <b>materia prima</b> (el <b>folato</b>, una vitamina que necesita para fabricar ADN).</p>
<p>Cada antibiótico es un <b>saboteador</b> que descompone <b>una sola</b> de esas piezas. Casi no daña tus células porque ellas no tienen barda y su línea de ensamble es distinta: el saboteador no las reconoce.</p>
<p>De cada antibiótico solo necesitas tres respuestas:</p>
<ul><li><b>¿Dónde sabotea?</b> Barda, línea de ensamble, planos o materia prima.</li>
<li><b>¿A qué fábricas entra?</b> Es su <b>espectro</b>: qué bacterias cubre y cuáles no.</li>
<li><b>¿Qué daño colateral hace?</b> Su efecto adverso clásico.</li></ul>`,
          check: { q: 'La penicilina rompe la pared de la bacteria. ¿Por qué no rompe las células del paciente?', opts: ['Porque se elimina rápido por la orina', 'Porque el hígado la destruye antes', 'Porque las células humanas no tienen pared'], a: 2, why: 'El saboteador ataca una pieza que solo tiene la bacteria. Si la célula humana no tiene pared, no hay nada que romper en ella. Por eso la penicilina es tan segura (salvo en quien es alérgico).' } },
        { h: '2. Romper la barda: los betalactámicos', html: `
<p>La barda se construye con ladrillos (el <b>peptidoglucano</b>) que unos “albañiles” pegan entre sí. Esos albañiles son las <b>PBP</b> (proteínas que se unen a la penicilina).</p>
<p>Los <b>betalactámicos</b> (penicilinas, cefalosporinas y carbapenémicos) <b>amarran a los albañiles</b>. La barda queda débil y la fábrica <b>revienta</b>: por eso <b>matan</b> a la bacteria (son bactericidas).</p>
<p>La bacteria se defiende de dos formas:</p>
<ul><li><b>Tijeras</b> que cortan al saboteador: las <b>betalactamasas</b>. Las vences con un fármaco que <b>traba las tijeras</b> (un <b>inhibidor de betalactamasas</b>): <b>clavulanato, sulbactam o tazobactam</b>. Por eso existe la amoxicilina con clavulanato. Si las tijeras son muy potentes (<b>BLEE</b>), usas un <b>carbapenémico</b>, como meropenem.</li>
<li><b>Cambiar a los albañiles</b> por otros que el fármaco no reconoce. Así es el <b>MRSA</b> (estafilococo resistente a meticilina): no le sirve ningún betalactámico, salvo una cefalosporina especial, la <b>ceftarolina</b>.</li></ul>`,
          check: { q: 'Una bacteria produce betalactamasas que cortan la amoxicilina. ¿Cómo logras que la amoxicilina vuelva a servir?', opts: ['Agregarle clavulanato', 'Darle el doble de dosis', 'Darla con un macrólido'], a: 0, why: 'El clavulanato traba las tijeras (inactiva las betalactamasas) y así la amoxicilina llega entera a los albañiles. Subir la dosis no sirve: las tijeras siguen cortando. Un macrólido actúa en otra pieza y no protege a la amoxicilina.' } },
        { h: '3. Los huecos de cobertura', html: `
<p>Cada saboteador entra a unas fábricas y a otras no. Lo que más preguntan son los <b>huecos</b>:</p>
<ul><li><b>Cefalosporinas</b> (cefalexina, ceftriaxona, cefepime): <b>ninguna cubre enterococo ni <i>Listeria</i></b>. Para ellas usas <b>ampicilina</b>.</li>
<li><b>MRSA</b>: <b>vancomicina</b>. También rompe la barda, pero tapando los ladrillos en vez de amarrar a los albañiles. Solo sirve contra <b>grampositivos</b>. Si pasa rápido por la vena libera histamina: cara roja y comezón (<b>síndrome del hombre rojo</b>); se corrige pasándola más lento. Otras opciones para MRSA: <b>linezolid</b> y <b>daptomicina</b>.</li>
<li><b><i>Pseudomonas</i></b>: piperacilina-tazobactam, cefepime, ceftazidima o meropenem.</li>
<li><b>Anaerobios</b> (bacterias que viven sin oxígeno, típicas del abdomen): metronidazol, carbapenémicos o piperacilina-tazobactam.</li>
<li><b>Atípicos</b> (<i>Mycoplasma</i>, que no tiene pared; <i>Chlamydia</i> y <i>Legionella</i>, que viven dentro de las células): macrólidos, doxiciclina o quinolonas respiratorias. Los betalactámicos no los alcanzan.</li></ul>`,
          check: { q: 'Hombre de 70 años con meningitis bacteriana recibe ceftriaxona y vancomicina. ¿Qué bacteria importante queda sin cubrir?', opts: ['Neumococo', 'Listeria', 'Meningococo'], a: 1, why: 'Ninguna cefalosporina cubre Listeria, y después de los 50 años Listeria es una causa real de meningitis. Por eso se agrega ampicilina.' } },
        { h: '4. Trabar la línea de ensamble: el ribosoma', html: `
<p>El ribosoma de la bacteria tiene dos mitades: la chica (<b>30S</b>) y la grande (<b>50S</b>). Si lo trabas, la fábrica deja de hacer proteínas. Mnemotecnia: <b>“Compra AT 30, CCEL a 50”</b>.</p>
<ul><li><b>30S</b>: <b>A</b>minoglucósidos (gentamicina, amikacina) y <b>T</b>etraciclinas (doxiciclina).</li>
<li><b>50S</b>: <b>C</b>loranfenicol, <b>C</b>lindamicina, <b>E</b>ritromicina (los macrólidos, como azitromicina) y <b>L</b>inezolid.</li></ul>
<p>Su daño colateral clásico:</p>
<ul><li><b>Aminoglucósidos</b>: dañan <b>riñón y oído</b>. Necesitan oxígeno para entrar a la bacteria, así que <b>no sirven contra anaerobios</b>.</li>
<li><b>Tetraciclinas</b>: se pegan a dientes y huesos que se están formando y los manchan (se evitan en el embarazo y en niños pequeños); dan fotosensibilidad.</li>
<li><b>Macrólidos</b>: alargan el <b>QT</b> del electrocardiograma.</li>
<li><b>Clindamicina</b>: diarrea por <b><i>C. difficile</i></b>.</li>
<li><b>Linezolid</b>: baja las plaquetas y, junto con antidepresivos ISRS, da <b>síndrome serotoninérgico</b>.</li></ul>`,
          check: { q: 'Una semana después de tomar clindamicina, una paciente tiene diarrea acuosa abundante y fiebre. ¿Qué sospechas?', opts: ['Alergia a la clindamicina', 'Intolerancia a la lactosa', 'Colitis por C. difficile'], a: 2, why: 'La clindamicina barre las bacterias buenas del colon y deja crecer a C. difficile, que produce toxinas que inflaman el colon.' } },
        { h: '5. Dañar los planos o quitar la materia prima', html: `
<ul><li><b>Quinolonas</b> (ciprofloxacino, levofloxacino): traban la enzima que desenreda los planos (el ADN) para poder copiarlos: la <b>ADN girasa</b>. Ciprofloxacino cubre gramnegativos y <i>Pseudomonas</i>; levofloxacino también neumococo y atípicos. Daño: <b>rotura del tendón de Aquiles</b> (sobre todo en ancianos que toman esteroides), QT largo y glucosa alterada.</li>
<li><b>Metronidazol</b>: rompe el ADN de los <b>anaerobios</b> y de parásitos como <i>Giardia</i> y <i>Trichomonas</i>. Con alcohol da náusea y vómito intensos (<b>efecto antabús</b>).</li>
<li><b>TMP-SMX</b> (trimetoprim con sulfametoxazol): bloquea <b>dos pasos</b> de la fabricación del folato. La bacteria tiene que fabricar su propio folato; tú lo tomas de la comida. Por eso la fábrica se queda sin materia prima y tú no. Sirve en infección urinaria, MRSA de la piel y <b><i>Pneumocystis</i></b>. Daño: <b>potasio alto</b> y reacciones graves de la piel (Stevens-Johnson).</li>
<li><b>Nitrofurantoína</b>: solo para <b>cistitis</b>. No alcanza niveles en el tejido del riñón, así que <b>no sirve en pielonefritis</b>.</li></ul>`,
          check: { q: 'Hombre de 75 años que toma prednisona recibe levofloxacino. Siente un tronido en el talón y no puede pararse de puntas. ¿Qué pasó?', opts: ['Rotura del tendón de Aquiles', 'Un ataque agudo de gota', 'Un esguince de tobillo'], a: 0, why: 'Las quinolonas debilitan los tendones, y el riesgo sube en ancianos y con esteroides. Es su efecto adverso clásico.' } },
        { h: '6. Cómo se elige en la vida real', html: `
<p>Cuando llega un paciente infectado todavía no sabes qué bacteria es. El orden es:</p>
<ul><li><b>Cultivos antes</b> del antibiótico: si lo das primero, la bacteria ya no crece en el cultivo.</li>
<li><b>Tratamiento empírico</b>: eliges según el sitio infectado y las bacterias que suelen vivir ahí. Por ejemplo, abdomen = gramnegativos + anaerobios.</li>
<li>Cuando llega el <b>antibiograma</b> (la lista de antibióticos que sí matan a esa bacteria), <b>desescalas</b>: cambias al antibiótico más angosto que funcione.</li>
<li>Usas la <b>duración más corta</b> que sea eficaz.</li></ul>
<p>¿Por qué desescalar? Un saboteador de amplio espectro también destruye las fábricas buenas (tu flora normal) y deja vivas a las resistentes. Menos espectro = menos <i>C. difficile</i> y menos resistencia.</p>`,
          check: { q: 'Paciente con pielonefritis recibe meropenem. El urocultivo reporta E. coli sensible a ceftriaxona. ¿Qué haces?', opts: ['Continuar el meropenem', 'Cambiar a ceftriaxona', 'Agregar vancomicina'], a: 1, why: 'Ya sabes qué bacteria es y qué la mata. Pasar a algo más angosto conserva la eficacia y reduce resistencia y C. difficile.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Cara roja y comezón mientras pasa la vancomicina → <b>síndrome del hombre rojo</b>: pásala más lento.</li>
<li>¿Qué cefalosporina cubre MRSA? → <b>ceftarolina</b>. Ninguna cubre <b>enterococo ni <i>Listeria</i></b>: en meningitis de mayores de 50 años agregas <b>ampicilina</b>.</li>
<li>Bacteria productora de <b>BLEE</b> → <b>carbapenémico</b>.</li>
<li>Diarrea tras clindamicina → <b><i>C. difficile</i></b>. Tendón de Aquiles roto → <b>quinolona</b>. Potasio alto → <b>TMP-SMX</b>.</li>
<li>Linezolid + ISRS con fiebre y clonus → <b>síndrome serotoninérgico</b>.</li></ul>
<p><b>Trampa clásica</b>: la <b>daptomicina no sirve en neumonía</b> (el surfactante del pulmón la inactiva) y la <b>nitrofurantoína no sirve en pielonefritis</b>.</p>`,
          check: { q: 'Paciente con neumonía por MRSA. ¿Cuál de estos antibióticos NO debes usar?', opts: ['Vancomicina', 'Linezolid', 'Daptomicina'], a: 2, why: 'El surfactante del pulmón inactiva la daptomicina, aunque cubra MRSA en otros sitios. En el pulmón se usan vancomicina o linezolid.' } }
      ] },

    sepsis: { title: 'Sepsis y choque séptico desde cero', intro: 'Piensa en la circulación como la plomería de una casa. Al terminar vas a poder distinguir sepsis de choque séptico y explicar cada paso de la primera hora de tratamiento.',
      steps: [
        { h: '1. Una alarma que descompone la plomería', html: `
<p>Piensa en la circulación como la <b>plomería de una casa</b>: el corazón es la <b>bomba</b>, los vasos son las <b>tuberías</b> y cada órgano es un <b>cuarto</b> que necesita agua (sangre con oxígeno) para funcionar.</p>
<p>Cuando hay una infección, el sistema inmune suena una alarma para atacar al microbio. Normalmente la alarma se queda en el sitio infectado. En la <b>sepsis</b> la alarma se sale de control y suena en <b>toda la casa</b>: las tuberías se <b>abren de más</b> (vasodilatación) y empiezan a <b>gotear</b> (fuga de líquido fuera de los vasos).</p>
<p>Resultado: baja la presión del agua y los cuartos se quedan secos. Los órganos fallan <b>por la respuesta del propio cuerpo</b>, no solo por el microbio.</p>
<p>Por eso la definición es: <b>sepsis = infección + falla de órganos</b>.</p>`,
          check: { q: 'Mujer con pielonefritis: fiebre y dolor lumbar, pero presión, estado mental, creatinina y plaquetas normales. ¿Tiene sepsis?', opts: ['No: hay infección, pero ningún órgano falla', 'Sí: toda infección con fiebre ya es sepsis', 'Sí: el riñón infectado cuenta como falla'], a: 0, why: 'La sepsis exige que algún órgano deje de funcionar por la respuesta a la infección. Si todo funciona, solo es una infección, aunque haya fiebre.' } },
        { h: '2. Sepsis y choque séptico: cómo se miden', html: `
<p>Para medir qué tan secos están los cuartos se usa el <b>SOFA</b>: una escala que revisa 6 órganos (pulmón, plaquetas, hígado, presión, cerebro y riñón). Si por la infección sube <b>2 puntos o más</b>, es <b>sepsis</b>.</p>
<p>El <b>choque séptico</b> es el escalón más grave: las tuberías están tan abiertas que, aunque les metas agua (sueros), la presión no se sostiene. Se define con dos cosas juntas, a pesar de haber recibido líquidos:</p>
<ul><li>Necesita un <b>vasopresor</b> (fármaco que aprieta los vasos) para mantener la <b>PAM en 65 o más</b> (PAM = presión arterial media).</li>
<li><b>Lactato mayor de 2 mmol/L</b>.</li></ul>
<p>Su mortalidad pasa de <b>40%</b>.</p>
<p class="small muted">El qSOFA (frecuencia respiratoria de 22 o más, confusión, sistólica de 100 o menos) avisa riesgo de muerte, pero las guías actuales no lo recomiendan como única herramienta para buscar sepsis.</p>`,
          check: { q: 'Paciente séptico: después de los sueros necesita norepinefrina para tener una PAM de 65 y su lactato es de 4. ¿Qué tiene?', opts: ['Sepsis sin choque', 'Choque hipovolémico', 'Choque séptico'], a: 2, why: 'Cumple las dos condiciones a la vez: necesita vasopresor pese a los líquidos y el lactato sigue arriba de 2. Eso es choque séptico.' } },
        { h: '3. Lo que ves en el paciente', html: `
<p>Cada signo sale de las tuberías abiertas y los cuartos secos:</p>
<ul><li><b>Presión baja</b>: los vasos abiertos y con fuga no sostienen la presión.</li>
<li><b>Taquicardia</b>: la bomba acelera para compensar.</li>
<li><b>Confusión</b>: el cerebro sufre por la poca sangre y por la alarma (inflamación).</li>
<li><b>Orina poca y sube la creatinina</b>: el riñón se queda seco.</li>
<li><b>Oxígeno bajo</b>: el pulmón se encharca con el líquido que gotea.</li>
<li><b>Plaquetas bajas</b> y <b>bilirrubina alta</b>: la coagulación se gasta y el hígado sufre.</li></ul>
<p>El <b>lactato</b> es como el <b>humo</b> del cuarto: sube cuando las células trabajan con poco oxígeno. Lactato alto = tejidos en apuros.</p>
<p>Ojo: un <b>lactato normal no descarta sepsis</b>, y no necesitas presión baja para diagnosticarla. Basta que fallen órganos lo suficiente para subir el SOFA 2 puntos.</p>`,
          check: { q: 'Paciente con neumonía: presión 118/70 y lactato de 1.5, pero está confuso y sus plaquetas bajaron. ¿Puede ser sepsis?', opts: ['No, porque su presión es normal', 'Sí, porque hay órganos que fallan', 'No, porque su lactato es normal'], a: 1, why: 'La sepsis se define por la falla de órganos, no por la presión ni por el lactato. La confusión y la caída de plaquetas ya suman puntos de SOFA.' } },
        { h: '4. La primera hora: apagar la causa, rellenar y apretar', html: `
<p>Cada acción de la primera hora tiene su porqué dentro de la casa:</p>
<ul><li><b>Lactato</b>: mides el humo para saber qué tan grave está; lo repites si salió mayor de 2.</li>
<li><b>Hemocultivos</b> (2 juegos) <b>antes</b> del antibiótico, pero sin retrasarlo: para saber quién es el microbio.</li>
<li><b>Antibiótico de amplio espectro en la primera hora</b>: apaga la causa de la alarma. En choque, cada hora de retraso aumenta la mortalidad.</li>
<li><b>Cristaloide</b> (suero) <b>30 mL/kg</b> en las primeras 3 horas si hay presión baja o lactato de 4 o más: rellena el agua que se fugó. Mejor <b>soluciones balanceadas</b> (Hartmann, Ringer) que solución salina.</li>
<li><b>Norepinefrina</b> si con los líquidos la PAM sigue debajo de 65: <b>aprieta las tuberías</b>. Es el vasopresor de primera línea y puedes empezarla por una vena periférica.</li></ul>`,
          check: { q: 'Paciente con choque séptico ya recibió 30 mL/kg de cristaloide y su PAM sigue en 55. ¿Qué sigue?', opts: ['Iniciar norepinefrina', 'Otros 30 mL/kg de salina', 'Iniciar dopamina en goteo'], a: 0, why: 'Ya se repuso el agua y la presión no sube porque las tuberías siguen abiertas: hay que apretarlas con norepinefrina. La dopamina ya no se recomienda porque causa más arritmias.' } },
        { h: '5. Si no responde: más ayuda y cerrar la fuente', html: `
<ul><li><b>Vasopresina</b>: es el segundo vasopresor, cuando la norepinefrina ya va en dosis alta. Aprieta los vasos por otro camino.</li>
<li><b>Hidrocortisona</b> si sigue necesitando vasopresor: en el choque el cortisol puede quedarse corto, y el cortisol ayuda a que los vasos respondan a los vasopresores.</li>
<li><b>Dobutamina</b> si además la bomba (el corazón) está fallando.</li>
<li><b>Control del foco</b>: de nada sirve rellenar y apretar si lo que hace sonar la alarma (el foco de infección) sigue ahí. Drenas el absceso, retiras el catéter infectado u operas, idealmente en las primeras 6 a 12 horas.</li>
<li><b>Desescalas</b> el antibiótico cuando llegan los cultivos.</li></ul>
<p>Metas que vigilas: <b>PAM de 65 o más</b>, orina de 0.5 mL/kg/h o más, lactato que baja y llenado capilar normal.</p>`,
          check: { q: 'Paciente con choque séptico por un catéter venoso central infectado. Ya tiene antibiótico y norepinefrina. ¿Qué falta?', opts: ['Agregar un segundo antibiótico', 'Darle otro bolo de líquidos', 'Retirar el catéter infectado'], a: 2, why: 'El catéter sigue sembrando bacterias en la sangre. Sin control del foco, el antibiótico y los vasopresores no alcanzan.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Infección + aumento del <b>SOFA de 2 o más</b> → <b>sepsis</b>. Si además necesita vasopresor para PAM de 65 y el lactato es mayor de 2 pese a líquidos → <b>choque séptico</b>.</li>
<li>Presión baja o lactato de 4 o más → <b>30 mL/kg de cristaloide</b>; si no responde → <b>norepinefrina</b>.</li>
<li>Antibiótico en choque séptico → <b>en la primera hora</b>, tomando antes los hemocultivos.</li>
<li>Norepinefrina en dosis alta → agregar <b>vasopresina</b> e <b>hidrocortisona</b>.</li>
<li>Sepsis por catéter → <b>retirarlo</b>.</li></ul>
<p><b>Trampa clásica</b>: no necesitas hipotensión para diagnosticar sepsis, y un <b>lactato normal no la descarta</b>. Basta la falla de órganos.</p>`,
          check: { q: 'Choque séptico con norepinefrina ya en dosis alta y la PAM sigue en 60. ¿Qué agregas?', opts: ['Cambiar la norepinefrina por dopamina', 'Vasopresina e hidrocortisona', 'Otro bolo de 30 mL/kg de salina'], a: 1, why: 'La vasopresina aprieta las tuberías por otro camino y la hidrocortisona ayuda a que respondan. Cambiar a dopamina da más arritmias, y más suero no cierra tuberías abiertas: solo encharca el pulmón.' } }
      ] },

    snc: { title: 'Infecciones del SNC desde cero', intro: 'Piensa en el cerebro como un castillo rodeado por un foso. Al terminar vas a saber dónde está el invasor, cómo leer el líquido cefalorraquídeo y qué tratamiento empezar sin perder tiempo.',
      steps: [
        { h: '1. Un castillo con foso', html: `
<p>Imagina el cerebro como un <b>castillo</b>. Lo rodea un <b>foso</b>: las <b>meninges</b> (las capas que lo envuelven) y el <b>líquido cefalorraquídeo (LCR)</b> que corre entre ellas.</p>
<p>Un invasor puede estar en tres lugares, y cada lugar da síntomas distintos:</p>
<ul><li><b>En el foso</b> = <b>meningitis</b>. Da <b>fiebre</b>, <b>cefalea</b> y <b>rigidez de nuca</b>: las meninges inflamadas duelen al estirarse, y doblar el cuello las estira. Puede haber confusión, pero la pista es la nuca rígida.</li>
<li><b>Dentro del castillo</b> = <b>encefalitis</b>, la inflamación del cerebro mismo. Domina que el cerebro funciona mal: <b>confusión, conducta extraña y convulsiones</b>.</li>
<li><b>Un campamento amurallado adentro</b> = <b>absceso cerebral</b>: una bolsa de pus que ocupa espacio. Da cefalea y un <b>déficit focal</b>, como debilidad de un brazo.</li></ul>`,
          check: { q: 'Fiebre, conducta extraña y una convulsión, sin rigidez de nuca. ¿Dónde está el invasor?', opts: ['En las meninges y el LCR', 'En el tejido cerebral', 'En los huesos del cráneo'], a: 1, why: 'Cuando lo que falla es la función del cerebro (conducta, convulsiones) el invasor está dentro del castillo: encefalitis. La meningitis se delata con la nuca rígida.' } },
        { h: '2. Quién invade el foso: meningitis bacteriana', html: `
<p>En el adulto, los invasores principales son:</p>
<ul><li><b><i>Streptococcus pneumoniae</i></b> (neumococo): la causa <b>número 1</b>.</li>
<li><b><i>Neisseria meningitidis</i></b> (meningococo): jóvenes que viven juntos (dormitorios, cuarteles). Su pista: <b>petequias o púrpura</b> en la piel.</li>
<li><b><i>Listeria</i></b>: ataca a quien tiene la guardia baja: <b>mayores de 50 años, inmunosuprimidos, embarazadas y alcohólicos</b>.</li></ul>
<p>El cuadro es <b>fiebre, cefalea, rigidez de nuca y alteración mental</b>. Pero la tríada completa (fiebre, nuca rígida y alteración mental) aparece en <b>menos de la mitad</b>. Los signos de <b>Kernig</b> y <b>Brudzinski</b> (maniobras que estiran las meninges al mover la pierna o el cuello) fallan mucho: salen negativos en la mayoría de los enfermos, así que no la descartan.</p>
<p>La bacteriana es una <b>urgencia</b>: el invasor se multiplica en horas. Por eso el tratamiento no espera a los estudios.</p>`,
          check: { q: 'Estudiante de 19 años que vive en un dormitorio: fiebre, rigidez de nuca y manchas moradas en las piernas. ¿Qué bacteria sospechas?', opts: ['Meningococo', 'Listeria', 'Neumococo'], a: 0, why: 'Joven que convive con muchas personas y tiene petequias o púrpura: es la firma del meningococo. Listeria es de mayores de 50 o de quien tiene las defensas bajas.' } },
        { h: '3. Sacar agua del foso: el LCR', html: `
<p>La <b>punción lumbar</b> saca un poco del agua del foso (LCR). Lo que encuentras dice quién invadió:</p>
<ul><li><b>Bacteria</b>: llegan muchos defensores rápidos, los <b>neutrófilos</b> (más de 1000 células), y la glucosa <b>se gasta</b>: <b>menor de 40</b> mg/dL (o menos del 40% de la glucosa de la sangre). Proteínas muy altas.</li>
<li><b>Virus</b>: menos defensores, de tipo <b>linfocito</b>, y la <b>glucosa normal</b>.</li>
<li><b>Tuberculosis u hongos</b>: linfocitos pero <b>glucosa baja</b>. El hongo <b><i>Cryptococcus</i></b>, típico del VIH, da una <b>presión de apertura muy alta</b>.</li></ul>
<p>Antes de puncionar pides una <b>TC</b> solo si sospechas que el cerebro tiene una masa o está hinchado: inmunosupresión, enfermedad previa del cerebro, convulsión reciente, <b>papiledema</b>, alteración del estado de alerta o <b>déficit focal</b>.</p>`,
          check: { q: 'LCR con 150 células, casi todas linfocitos, glucosa normal y proteínas apenas altas. ¿Qué tipo de meningitis es?', opts: ['Bacteriana', 'Tuberculosa', 'Viral'], a: 2, why: 'Linfocitos con glucosa normal es el patrón viral. La tuberculosa también da linfocitos, pero con la glucosa baja.' } },
        { h: '4. Tratar sin esperar', html: `
<p>En la meningitis bacteriana cada hora cuenta. El orden es: <b>hemocultivos → dexametasona + antibióticos → TC (si está indicada) → punción lumbar</b>. Si no necesita TC, la punción puede hacerse de inmediato, pero el antibiótico nunca espera por ningún estudio.</p>
<ul><li><b>Ceftriaxona</b>: cubre neumococo y meningococo.</li>
<li><b>+ Vancomicina</b>: por si el neumococo es resistente.</li>
<li><b>+ Ampicilina</b> en mayores de 50 años, inmunosuprimidos, embarazadas o alcohólicos: ninguna cefalosporina cubre <b><i>Listeria</i></b>.</li>
<li><b>Dexametasona</b> antes o junto con la primera dosis de antibiótico: al morir, las bacterias desatan mucha inflamación en el foso, y el esteroide la frena. Reduce <b>sordera y muerte</b> en la meningitis por neumococo; si el cultivo muestra otra bacteria, se suspende.</li></ul>
<p>Si es <b>meningococo</b>: aislamiento por gotas 24 horas y <b>profilaxis a los contactos cercanos</b> con rifampicina, ciprofloxacino o ceftriaxona.</p>`,
          check: { q: 'Hombre de 68 años con meningitis bacteriana probable y papiledema. ¿Qué haces primero?', opts: ['Pedir la TC y esperar el resultado', 'Hemocultivos, dexametasona y antibióticos', 'Hacer la punción lumbar de inmediato'], a: 1, why: 'El papiledema obliga a hacer TC antes de la punción, pero el tratamiento no espera a la TC. Por su edad, el esquema lleva ampicilina para Listeria.' } },
        { h: '5. El invasor dentro del castillo: encefalitis por herpes', html: `
<p>La causa más común de encefalitis que no viene en brotes es el <b>virus del herpes simple tipo 1 (VHS-1)</b>. Prefiere el <b>lóbulo temporal</b>, la parte del cerebro que maneja memoria, olfato, lenguaje y emociones. Por eso da:</p>
<ul><li>fiebre con <b>confusión y cambios de personalidad</b>;</li>
<li><b>alucinaciones olfatorias</b> (huele cosas que no existen) y problemas para hablar;</li>
<li>convulsiones.</li></ul>
<p>Estudios: <b>resonancia</b> con el lóbulo temporal inflamado y <b>PCR de VHS en el LCR</b> (busca el material genético del virus). El LCR trae linfocitos y a veces eritrocitos, porque el virus daña el tejido y sangra un poco.</p>
<p>Tratamiento: <b>aciclovir IV de inmediato</b>, con la sola sospecha, sin esperar la PCR. Hidrata bien al paciente: el aciclovir puede formar cristales en el riñón.</p>`,
          check: { q: 'Fiebre, confusión y olor a quemado que nadie más percibe. La PCR tardará 2 días. ¿Qué haces?', opts: ['Esperar la PCR para confirmar', 'Iniciar ceftriaxona sola', 'Iniciar aciclovir IV hoy'], a: 2, why: 'Es encefalitis herpética hasta demostrar lo contrario. El aciclovir se empieza con la sospecha, porque el retraso aumenta el daño cerebral y la mortalidad.' } },
        { h: '6. El campamento amurallado: absceso cerebral', html: `
<p>Un absceso es una <b>bolsa de pus rodeada por una pared</b> dentro del cerebro. Las bacterias llegan:</p>
<ul><li><b>de al lado</b>: sinusitis, otitis, mastoiditis o un diente infectado;</li>
<li><b>por la sangre</b>: por ejemplo, endocarditis (suelen ser varios abscesos);</li>
<li><b>por una herida</b>: trauma o neurocirugía (<i>S. aureus</i>).</li></ul>
<p>Lo más común es la <b>cefalea</b>; la fiebre falta en la mitad. Como ocupa espacio, da <b>déficit focal</b> y convulsiones.</p>
<p>En la TC o la resonancia con contraste, la pared se ilumina como un <b>anillo</b> (<b>realce en anillo</b>). <b>No hagas punción lumbar</b>: la masa empuja el cerebro y sacar líquido por abajo puede herniarlo.</p>
<p>Tratamiento: <b>ceftriaxona + metronidazol</b> por 6 a 8 semanas (más <b>vancomicina</b> si vino por trauma o cirugía, por <i>S. aureus</i>), y <b>drenaje</b> si mide más de 2.5 cm.</p>`,
          check: { q: 'Paciente con sinusitis crónica, cefalea, debilidad del brazo derecho y una lesión con realce en anillo. ¿Qué NO debes hacer?', opts: ['Punción lumbar', 'Dar ceftriaxona', 'Dar metronidazol'], a: 0, why: 'Un absceso es una masa: sacar LCR por abajo puede hacer que el cerebro se desplace y se hernie. El tratamiento es antibiótico y, si es grande, drenaje.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Fiebre, rigidez de nuca, LCR con neutrófilos y glucosa baja → <b>ceftriaxona + vancomicina + dexametasona</b>.</li>
<li>Lo mismo en mayor de 50 años → agrega <b>ampicilina</b> (<i>Listeria</i>).</li>
<li>Meningitis con petequias → <b>meningococo</b> → profilaxis a contactos con <b>rifampicina o ciprofloxacino</b>.</li>
<li>Fiebre, confusión, alucinaciones olfatorias y lóbulo temporal alterado → <b>aciclovir IV</b>.</li>
<li>VIH con cefalea y presión de apertura muy alta → <b><i>Cryptococcus</i></b>.</li></ul>
<p><b>Trampa clásica</b>: con papiledema pides <b>TC antes de la punción</b>, pero el <b>antibiótico va antes de la TC</b>. Nunca lo retrases por la imagen.</p>`,
          check: { q: 'Embarazada con meningitis bacteriana. ¿Qué agregas a la ceftriaxona con vancomicina?', opts: ['Metronidazol', 'Ampicilina', 'Aciclovir'], a: 1, why: 'El embarazo aumenta el riesgo de Listeria y ninguna cefalosporina la cubre; la ampicilina sí.' } }
      ] },

    vih: { title: 'VIH desde cero', intro: 'Piensa en el VIH como un enemigo que ataca a los capitanes de tu ejército de defensa. Al terminar vas a poder diagnosticarlo, elegir el tratamiento inicial y saber qué infección esperar según los CD4.',
      steps: [
        { h: '1. Un enemigo que ataca a los capitanes', html: `
<p>Tu sistema inmune es un <b>ejército</b>. Los <b>linfocitos CD4</b> son sus <b>capitanes</b>: no pelean directamente, pero dan las órdenes a los demás soldados.</p>
<p>El <b>VIH</b> es un virus que se mete justo en los capitanes. Adentro usa la maquinaria del capitán para fabricar copias de sí mismo y, con el tiempo, lo mata. Durante años el ejército repone capitanes, pero va perdiendo.</p>
<p>Todo el tema se lee con <b>dos números</b>:</p>
<ul><li><b>Carga viral</b>: cuántos virus hay en la sangre. Dice qué tan rápido avanza y si el tratamiento funciona.</li>
<li><b>CD4</b>: cuántos capitanes quedan (lo normal es más de 500). Dice qué tan débil está la defensa y qué infecciones pueden aparecer.</li></ul>
<p>Cuando los CD4 bajan de <b>200</b>, o aparece una enfermedad “definitoria” (una infección o un cáncer típicos de defensas muy bajas), se llama <b>SIDA</b>.</p>`,
          check: { q: 'Paciente con VIH, CD4 de 150 y sin ninguna infección. ¿Tiene SIDA?', opts: ['No: le falta una infección oportunista', 'No: eso lo decide la carga viral', 'Sí: sus CD4 están debajo de 200'], a: 2, why: 'Basta una de las dos condiciones: CD4 menor de 200 o una enfermedad definitoria. Con 150 capitanes la defensa ya está muy débil aunque todavía no haya infección.' } },
        { h: '2. Cómo avanza la guerra', html: `
<ul><li><b>Infección aguda</b> (2 a 4 semanas después del contagio): el virus se multiplica sin freno y la carga viral es <b>altísima</b>. Parece una mononucleosis: fiebre, dolor de garganta, ganglios, ronchas y úlceras en la boca. Es cuando más contagia.</li>
<li><b>Latencia clínica</b> (años): el ejército contiene al virus a medias. La persona se siente bien, pero va perdiendo capitanes poco a poco.</li>
<li><b>SIDA</b>: cuando quedan pocos capitanes entran las <b>infecciones oportunistas</b>, microbios que en una persona sana casi no causan problema y solo atacan cuando la guardia está baja.</li></ul>
<p>Por eso el VIH no se piensa solo en el paciente grave: también en el joven con una “gripa” rara pocas semanas después de una exposición de riesgo.</p>`,
          check: { q: 'Joven con fiebre, dolor de garganta, ganglios y ronchas 3 semanas después de tener sexo sin condón. ¿Qué fase sospechas?', opts: ['Latencia clínica del VIH', 'Infección aguda por VIH', 'SIDA ya avanzado'], a: 1, why: 'Un cuadro parecido a mononucleosis pocas semanas después de una exposición es la infección aguda: el virus se multiplica sin freno antes de que el ejército responda.' } },
        { h: '3. Cómo se diagnostica', html: `
<p><b>Tamiza a todos</b> de 13 a 65 años al menos una vez, a toda embarazada, a todo paciente con TB, hepatitis u otra infección de transmisión sexual, y cada año a quien tiene riesgo.</p>
<ul><li><b>Prueba de 4ª generación</b>: busca dos cosas a la vez, los <b>anticuerpos</b> (la respuesta del ejército) y el <b>antígeno p24</b> (un pedazo del propio virus). El p24 aparece antes que los anticuerpos, así que la prueba suele detectar la infección desde las 2 a 3 semanas (a veces tarda hasta 6).</li>
<li>Si sale positiva → <b>inmunoensayo diferencial</b> VIH-1/VIH-2: confirma y dice cuál de los dos virus es.</li>
<li>Si el resultado es dudoso, o sospechas infección aguda con prueba negativa → <b>carga viral</b>, que es lo primero que sube.</li></ul>
<p>Antes de tratar pides CD4, carga viral, <b>genotipo de resistencia</b> (qué fármacos no le servirían al virus) y <b>HLA-B*5701</b> si piensas usar abacavir.</p>`,
          check: { q: 'Joven con cuadro tipo mononucleosis, exposición de riesgo hace 2 semanas y prueba de 4ª generación negativa. ¿Qué pides?', opts: ['Carga viral (ARN) de VIH', 'Prueba rápida de anticuerpos', 'Nada: la negativa lo descarta'], a: 0, why: 'A las 2 semanas puede no haber todavía anticuerpos ni p24 (periodo de ventana). La carga viral detecta el virus antes que cualquier otra prueba. Una prueba de solo anticuerpos sale positiva todavía más tarde.' } },
        { h: '4. El tratamiento: trabar la máquina de copias', html: `
<p>Para copiarse dentro del capitán, el VIH usa sus propias herramientas. Los antirretrovirales las traban:</p>
<ul><li><b>Transcriptasa reversa</b>: convierte el ARN del virus en ADN. La bloquean los <b>ITRAN</b> (tenofovir, emtricitabina, lamivudina, abacavir).</li>
<li><b>Integrasa</b>: pega ese ADN dentro del ADN del capitán. La bloquean los <b>inhibidores de integrasa</b> (terminan en “-gravir”: bictegravir, dolutegravir).</li></ul>
<p>Esquema inicial preferido: <b>2 ITRAN + 1 inhibidor de integrasa</b>, por ejemplo bictegravir/tenofovir/emtricitabina, o dolutegravir + 2 ITRAN.</p>
<p>Se da <b>a todos</b>, sin importar los CD4, <b>lo antes posible</b> (ideal el mismo día del diagnóstico). Meta: <b>carga viral indetectable</b> (menor de 50 copias) a los 3 a 6 meses. Si se mantiene indetectable, es <b>intransmisible</b> por vía sexual.</p>
<p class="small muted">Antes de abacavir: HLA-B*5701. Si es positivo, el abacavir da una reacción de hipersensibilidad grave.</p>`,
          check: { q: 'Paciente con VIH recién diagnosticado, CD4 de 650 y sin síntomas. ¿Cuándo inicias el tratamiento?', opts: ['Cuando los CD4 bajen de 350', 'Cuando aparezca una infección', 'Ahora, de preferencia hoy mismo'], a: 2, why: 'El tratamiento se da a todos desde el diagnóstico, sin importar los CD4: frena la pérdida de capitanes y evita que contagie.' } },
        { h: '5. Los oportunistas: cada uno espera su número', html: `
<p>Cada oportunista ataca cuando quedan cierto número de capitanes. Mnemotecnia: <b>“200 PCP · 100 Toxo/Cripto · 50 MAC/CMV”</b>.</p>
<ul><li><b>Menos de 200</b>: <b><i>Pneumocystis</i> (PCP)</b>, una neumonía con falta de aire, oxígeno bajo y pulmón en <b>vidrio despulido</b>. Profilaxis: <b>TMP-SMX</b>.</li>
<li><b>Menos de 100</b>: <b>toxoplasmosis cerebral</b> (varias lesiones en anillo) y <b>criptococo</b> (meningitis). Si tiene anticuerpos IgG contra toxoplasma, el mismo TMP-SMX la previene.</li>
<li><b>Menos de 50</b>: <b>MAC</b> (una micobacteria que se disemina: fiebre, diarrea) y <b>CMV</b> (retinitis: pierde la vista).</li></ul>
<p>La neumonía por PCP se trata con TMP-SMX. Si el oxígeno arterial (PaO₂) es <b>menor de 70</b>, agregas <b>prednisona</b> antes o junto con el antibiótico: al morir el microbio el pulmón se inflama más, y el esteroide lo frena.</p>`,
          check: { q: 'Paciente con VIH, CD4 de 160 y sin infecciones. ¿Qué profilaxis le das?', opts: ['TMP-SMX', 'Azitromicina', 'Fluconazol'], a: 0, why: 'Debajo de 200 capitanes el riesgo es Pneumocystis, y el TMP-SMX lo previene. La azitromicina es para MAC, que aparece debajo de 50, y solo si no va a iniciar tratamiento.' } },
        { h: '6. Prevenir el contagio', html: `
<ul><li><b>PrEP</b> (profilaxis <b>antes</b> de exponerse): personas sin VIH con riesgo alto toman tenofovir/emtricitabina diario (o cabotegravir inyectado cada 2 meses). Antes de empezar se confirma una prueba de VIH negativa.</li>
<li><b>PEP</b> (profilaxis <b>después</b> de exponerse): tras un pinchazo o sexo de riesgo se empieza <b>lo antes posible</b> (idealmente en las primeras horas) y <b>nunca después de 72 horas</b>. Se toma <b>28 días</b>, con 3 fármacos.</li>
<li><b>Embarazo</b>: tratamiento a toda embarazada; con carga viral indetectable, el bebé casi nunca se contagia. El recién nacido recibe profilaxis.</li>
<li><b>Vacunas</b>: las inactivadas sí; las de virus vivos (triple viral, varicela) solo con CD4 de 200 o más.</li></ul>
<p>La lógica es la misma: si el virus no logra copiarse en los primeros días, no se instala en los capitanes.</p>`,
          check: { q: 'Una enfermera se pincha con la aguja de un paciente con VIH. ¿Qué haces?', opts: ['Prueba de VIH en 3 meses y esperar', 'Iniciar PEP hoy, por 28 días', 'Iniciar PrEP y seguirla de por vida'], a: 1, why: 'Los antirretrovirales en las primeras horas impiden que el virus se instale en los capitanes. La PrEP es para antes de exponerse, no después.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Prueba de 4ª generación positiva → <b>inmunoensayo diferencial</b> para confirmar.</li>
<li>Cuadro tipo mononucleosis tras una exposición y prueba negativa → <b>carga viral</b>.</li>
<li>Tratamiento inicial → <b>2 ITRAN + inhibidor de integrasa</b>, a todos y de inmediato.</li>
<li>CD4 menor de 200 → profilaxis con <b>TMP-SMX</b>. Antes de abacavir → <b>HLA-B*5701</b>.</li>
<li>Pinchazo → <b>PEP antes de 72 horas, por 28 días</b>.</li>
<li>Meningitis por <b>criptococo</b> o por <b>TB</b> → aquí sí se <b>esperan unas semanas</b> para empezar el tratamiento (criptococo: 4 a 6). Si los capitanes regresan de golpe, atacan con tanta fuerza que el cerebro se inflama más (<b>síndrome de reconstitución inmune</b>).</li></ul>
<p><b>Trampa clásica</b>: en la neumonía por <i>Pneumocystis</i> con <b>PaO₂ menor de 70</b>, la <b>prednisona</b> va antes o junto con el TMP-SMX. Si la omites, aumenta la mortalidad.</p>`,
          check: { q: 'VIH con CD4 de 80, disnea, vidrio despulido y PaO₂ de 58. Además del TMP-SMX, ¿qué indicas?', opts: ['Prednisona antes o junto con el TMP-SMX', 'Nada más: el esteroide lo empeora', 'Prednisona solo si no mejora en 1 semana'], a: 0, why: 'Al morir el Pneumocystis el pulmón se inflama más. Con PaO₂ menor de 70 la prednisona frena esa inflamación y baja la mortalidad, pero solo sirve si se da desde el inicio, no como rescate tardío.' } }
      ] }
  }
};
