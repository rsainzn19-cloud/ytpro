// “Entiéndelo desde cero” · Infectología 2b: endocarditis, vacunas del adulto y COVID-19.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una analogía por tema: fortaleza de bacterias en una compuerta (endocarditis) · entrenamiento de un ejército (vacunas) · incendio y bomberos que inundan la casa (covid).
export default {
  facil: {
    endocarditis: { title: 'Endocarditis desde cero', intro: 'Piensa en la endocarditis como una fortaleza de bacterias construida sobre una compuerta del corazón. Al terminar vas a poder explicar cada signo, pedir los estudios en orden y saber cuándo basta el antibiótico y cuándo hace falta cirugía.',
      steps: [
        { h: '1. Una fortaleza en la compuerta', html: `
<p>Piensa en las <b>válvulas</b> del corazón como <b>compuertas</b> que se abren y se cierran con cada latido. La sangre pasa por ahí muy rápido.</p>
<p>Si una compuerta tiene una <b>raspadura</b> (válvula dañada o prótesis), ahí se pega un poco de <b>plaquetas y fibrina</b>. Cuando entran bacterias a la sangre (por una extracción dental, una aguja, un catéter), se agarran de ese pegote y construyen una <b>fortaleza</b>: la <b>vegetación</b>. Una bacteria muy agresiva, <i>S. aureus</i>, puede construirla incluso sobre una compuerta <b>sana</b>.</p>
<p>Todo lo demás sale de esa fortaleza:</p>
<ul><li>Suelta <b>bacterias a la sangre todo el tiempo</b> → fiebre y hemocultivos positivos.</li>
<li><b>Rompe la compuerta</b> → soplo nuevo e insuficiencia cardiaca.</li>
<li>Se le <b>desprenden pedazos</b> (émbolos) → infartos en otros órganos.</li>
<li>Sus muros de fibrina <b>esconden a las bacterias</b> de los leucocitos y del antibiótico → el tratamiento es largo.</li></ul>`,
          check: { q: 'Un paciente tiene una vegetación en la válvula mitral. ¿Por qué sus hemocultivos salen positivos una y otra vez?', opts: ['Las muestras se contaminaron al tomarlas', 'La fiebre hace que las bacterias crezcan', 'La vegetación suelta bacterias sin parar'], a: 2, why: 'La fortaleza está dentro de la corriente de sangre y suelta bacterias de forma continua: por eso la bacteriemia es persistente. Una contaminación da un cultivo positivo aislado, no varios con el mismo germen.' } },
        { h: '2. Quién construye y dónde', html: `
<p>Para construir hace falta un <b>terreno</b> y un <b>albañil</b> (la bacteria).</p>
<p><b>Terreno</b>: <b>válvula protésica</b> (el mayor riesgo), endocarditis previa, válvula enferma, cardiopatía congénita, catéteres, hemodiálisis y <b>drogas IV</b> (inyectadas en la vena).</p>
<p><b>Albañiles</b>:</p>
<ul><li><b><i>S. aureus</i></b>: la causa <b>#1</b>. Construye rápido, aun en válvula sana, y destruye: cuadro <b>agudo</b>, de días.</li>
<li><b>Estreptococos viridans</b>: viven en la boca. Tras un procedimiento dental se pegan a una válvula ya dañada y construyen lento: cuadro <b>subagudo</b>, de semanas.</li>
<li><b>Enterococo</b>: ancianos, procedimientos urinarios.</li>
<li><b><i>S. gallolyticus</i></b> (antes <i>S. bovis</i>): viene del colon y se asocia a <b>cáncer de colon</b>.</li></ul>
<p>La compuerta más afectada es la <b>mitral</b>. En quien se inyecta drogas, las bacterias de la piel llegan primero al lado derecho del corazón: <b>tricúspide</b> y <i>S. aureus</i>.</p>`,
          check: { q: 'Un hombre de 65 años tiene endocarditis por S. gallolyticus. ¿Qué estudio extra necesita?', opts: ['Colonoscopia', 'Revisión dental', 'Urocultivo'], a: 0, why: 'Esta bacteria vive en el colon y suele pasar a la sangre por una lesión de la mucosa, como un pólipo o un cáncer. Por eso, además de tratar la válvula, se busca el tumor.' } },
        { h: '3. Lo que le hace al paciente', html: `
<p>Cada signo sale de algo que hace la fortaleza:</p>
<ul><li><b>Suelta bacterias</b> → <b>fiebre</b> (90%), cansancio, pérdida de peso, anemia, bazo grande.</li>
<li><b>Rompe la compuerta</b> → <b>soplo nuevo</b> o que cambia; si la fuga es grande, <b>insuficiencia cardiaca</b>.</li>
<li><b>Se desprenden pedazos</b> → desde las válvulas izquierdas viajan al cuerpo: <b>EVC</b> (infarto cerebral), infarto de riñón o bazo, <b>hemorragias en astilla</b> (rayitas rojas bajo las uñas) y <b>lesiones de Janeway</b> (manchas <b>indoloras</b> en palmas y plantas). Desde la tricúspide (lado derecho) van al <b>pulmón</b>: nódulos que se cavitan.</li>
<li><b>El sistema inmune reacciona</b> y forma complejos de anticuerpos que se depositan → <b>nódulos de Osler</b> (<b>dolorosos</b>, en los pulpejos), <b>manchas de Roth</b> (en la retina) y glomerulonefritis (inflamación del riñón).</li></ul>
<p class="small muted">Truco: Janeway = émbolo = <b>no duele</b> · Osler = inmune = <b>duele</b>.</p>`,
          check: { q: 'Usuario de drogas IV con fiebre y soplo en foco tricuspídeo. ¿Dónde esperas los émbolos?', opts: ['En el cerebro', 'En los pulmones', 'En los riñones'], a: 1, why: 'La tricúspide está en el lado derecho: lo que se desprende sale por la arteria pulmonar y se atora en el pulmón. Al cerebro y al riñón llegan los pedazos de las válvulas izquierdas (mitral y aórtica).' } },
        { h: '4. Cómo se demuestra', html: `
<p>Necesitas ver las <b>bacterias en la sangre</b> y ver la <b>fortaleza</b>.</p>
<ul><li><b>Hemocultivos</b>: <b>3 sets</b> (juegos de frascos) de sitios distintos, <b>antes del antibiótico</b>. Como la fortaleza suelta bacterias todo el tiempo, varios salen positivos con el mismo germen. Si das antibiótico antes, pueden salir negativos y pierdes al culpable.</li>
<li><b>Ecocardiograma</b>: primero <b>transtorácico</b> (por fuera del pecho). Si sale normal pero la sospecha es alta, o hay prótesis, <i>S. aureus</i> o sospecha de absceso, pides <b>transesofágico</b>: la sonda queda justo detrás del corazón y ve vegetaciones pequeñas.</li></ul>
<p>Los <b>criterios de Duke</b> juntan todo. <b>Mayores</b>: hemocultivos típicos y una imagen con vegetación o absceso. <b>Menores</b>: terreno de riesgo, fiebre ≥38 °C, signos de émbolos y signos inmunes. Es definitiva con <b>2 mayores</b>, <b>1 mayor + 3 menores</b> o <b>5 menores</b>.</p>`,
          check: { q: 'Fiebre, soplo nuevo y hemocultivos con S. aureus; el eco transtorácico es normal. ¿Qué sigue?', opts: ['Descartar la endocarditis', 'Repetir el eco transtorácico', 'Pedir eco transesofágico'], a: 2, why: 'El transtorácico ve mal las vegetaciones pequeñas, así que un resultado normal no descarta nada si la sospecha es alta. El transesofágico mira desde justo detrás del corazón; con S. aureus y soplo nuevo la sospecha es muy alta.' } },
        { h: '5. El tratamiento: un asedio largo', html: `
<p>Las bacterias viven dentro de muros de fibrina, donde casi no entran leucocitos. Por eso:</p>
<ul><li>Se usan antibióticos <b>bactericidas</b> (que matan, no solo frenan), <b>IV</b> y por <b>4 a 6 semanas</b> (6 en prótesis).</li>
<li><b>Empírico</b> en válvula nativa, ya tomados los cultivos: <b>vancomicina + ceftriaxona</b>. Luego se ajusta al germen: <i>S. aureus</i> sensible → <b>cefazolina u oxacilina</b>; estreptococo → penicilina G o ceftriaxona.</li></ul>
<p>A veces el asedio no basta y hay que <b>demoler la fortaleza</b> con <b>cirugía</b> temprana:</p>
<ul><li>La compuerta está tan rota que hay <b>insuficiencia cardiaca</b> (la indicación más común).</li>
<li>La infección <b>no se controla</b>: absceso alrededor de la válvula, bloqueo AV (la infección invade el cableado eléctrico del corazón), hongos, bacteriemia que sigue pese al antibiótico.</li>
<li>Vegetación <b>grande</b> que ya soltó émbolos.</li></ul>
<p class="small muted">No se anticoagula por la endocarditis: los émbolos al cerebro pueden sangrar.</p>`,
          check: { q: 'Endocarditis aórtica por S. aureus. Al tercer día de antibiótico tiene edema agudo pulmonar por insuficiencia aórtica grave. ¿Qué necesita?', opts: ['Agregar gentamicina', 'Cirugía valvular urgente', 'Iniciar anticoagulación'], a: 1, why: 'El antibiótico mata bacterias pero no repara una compuerta rota: la insuficiencia cardiaca por destrucción de la válvula es la indicación más común de cirugía. Anticoagular solo aumentaría el riesgo de sangrado.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Fiebre + <b>soplo nuevo</b> = endocarditis hasta demostrar lo contrario → <b>3 hemocultivos antes del antibiótico</b> y ecocardiograma.</li>
<li>Eco transtorácico normal con sospecha alta → <b>transesofágico</b>.</li>
<li>Empírico en válvula nativa: <b>vancomicina + ceftriaxona</b>, 4–6 semanas IV. Cirugía si hay <b>insuficiencia cardiaca</b>, absceso o émbolos con vegetación grande.</li>
<li><i>S. gallolyticus</i> → <b>colonoscopia</b>. Hemocultivos negativos y contacto con ganado → <i>Coxiella</i> (fiebre Q).</li>
<li>Profilaxis con <b>amoxicilina 2 g</b> antes de procedimientos dentales <b>solo en alto riesgo</b>: prótesis valvular, endocarditis previa, ciertas cardiopatías congénitas.</li></ul>
<p><b>Trampa</b>: en drogas IV con tricúspide los émbolos van al <b>pulmón</b>, no al cerebro. Y un prolapso mitral o un soplo cualquiera <b>no</b> necesita profilaxis.</p>`,
          check: { q: 'Mujer con prótesis valvular mecánica que irá a una extracción dental. ¿Qué indicas?', opts: ['Amoxicilina 2 g antes del procedimiento', 'Ningún antibiótico, no hace falta', 'Amoxicilina 7 días después del procedimiento'], a: 0, why: 'La prótesis es el terreno de mayor riesgo y la extracción lastima la encía, que deja pasar estreptococos de la boca a la sangre. Basta una dosis única 30–60 min antes; no se dan esquemas largos.' } }
      ] },

    vacunas: { title: 'Vacunas del adulto desde cero', intro: 'Piensa en cada vacuna como un entrenamiento para tu ejército de defensas. Al terminar vas a saber qué vacunas son vivas, a quién no se le pueden poner y qué le toca a cada adulto según su edad y su situación.',
      steps: [
        { h: '1. Un entrenamiento para el ejército', html: `
<p>Tu sistema inmune es un <b>ejército</b>. Contra un enemigo nuevo tarda días en organizarse; contra uno que ya conoce responde rápido, porque guarda <b>memoria</b>.</p>
<p>Una <b>vacuna</b> es un <b>entrenamiento</b>: le enseña al ejército al enemigo sin que haya guerra de verdad. Hay dos tipos:</p>
<ul><li><b>Viva atenuada</b>: un <b>rival real pero debilitado</b>. Se multiplica un poco y entrena muy bien… pero sigue vivo.</li>
<li><b>Inactivada</b> (microbio muerto, toxina desactivada, una proteína del microbio o ARNm, que son instrucciones para fabricar esa proteína): un <b>muñeco de práctica</b>. No se multiplica y no puede enfermar a nadie, pero entrena menos: suele necesitar <b>varias dosis</b> y, en algunas, <b>refuerzos</b> (como el tétanos).</li></ul>
<p>Casi todo el tema sale de 3 preguntas: <b>¿es viva o muñeco?</b>, <b>¿quién no aguanta a un rival real?</b> y <b>¿qué entrenamiento le toca a cada adulto?</b></p>`,
          check: { q: 'Un paciente pregunta por qué la vacuna del tétanos necesita refuerzo cada 10 años. ¿Qué le explicas?', opts: ['Es viva y el microbio se elimina con los años', 'Es inactivada y la memoria se va perdiendo', 'La bacteria cambia cada año, como la influenza'], a: 1, why: 'La vacuna del tétanos es una toxina desactivada, un muñeco de práctica: no se multiplica, así que el entrenamiento se olvida poco a poco y hay que repetirlo. La que cambia de disfraz cada año es la influenza, no el tétanos.' } },
        { h: '2. Primera pregunta: ¿viva o muñeco?', html: `
<p>Apréndete las <b>vivas</b> y todo lo demás es inactivado:</p>
<ul><li><b>Triple viral (SRP)</b>: sarampión, rubéola y parotiditis.</li>
<li><b>Varicela</b>.</li>
<li><b>Fiebre amarilla</b>.</li>
<li><b>BCG</b> (tuberculosis).</li>
<li>Menos frecuentes: <b>influenza intranasal</b>, polio oral, tifoidea oral, rotavirus y dengue.</li></ul>
<p>Son <b>muñecos</b> (inactivadas): influenza inyectada, <b>Td</b> (tétanos y difteria) y <b>Tdap</b> (además tos ferina), hepatitis A y B, neumococo, meningococo, VPH, VSR (virus sincitial respiratorio), COVID y la de <b>zóster recombinante</b>.</p>
<p class="small muted">Ojo con el zóster: la vacuna viva vieja ya no se usa. La actual es <b>recombinante</b> (solo una proteína del virus), por eso se puede poner incluso a inmunosuprimidos.</p>
<p>Si hay que poner dos vivas inyectadas, van <b>el mismo día</b> o separadas <b>≥4 semanas</b>: si no, la primera puede estorbar al entrenamiento de la segunda.</p>`,
          check: { q: 'Un paciente con trasplante renal necesita protección contra el herpes zóster. ¿Qué haces?', opts: ['Nada: está contraindicado vacunarlo', 'Vacuna viva de zóster, dosis única', 'Vacuna recombinante, porque no es viva'], a: 2, why: 'La recombinante solo lleva una proteína del virus, así que no puede causar infección aunque el ejército esté débil. Por eso se aplica desde los 19 años en inmunosuprimidos.' } },
        { h: '3. Segunda pregunta: ¿quién no aguanta a un rival real?', html: `
<p>Una vacuna viva se multiplica un poco. En alguien sano el ejército la controla, pero hay dos casos en que ese rival debilitado puede ganar:</p>
<ul><li><b>Embarazo</b>: el virus vivo podría llegar al <b>feto</b>, cuyo ejército todavía no está formado. Tras SRP o varicela se evita embarazarse <b>4 semanas</b>.</li>
<li><b>Inmunosupresión grave</b>: VIH con <b>CD4 menor de 200</b>, quimioterapia, prednisona <b>≥20 mg/día por ≥14 días</b>, biológicos, trasplante. Con CD4 ≥200 sí pueden recibir SRP y varicela.</li></ul>
<p>Los muñecos son seguros en los dos casos; en el embarazo varios están recomendados.</p>
<p>Lo que <b>no</b> contraindica: la <b>alergia al huevo</b> (la influenza se pone igual) y una enfermedad leve, como un resfriado. La contraindicación de cualquier vacuna es la <b>anafilaxia</b> a una dosis previa o a uno de sus componentes.</p>`,
          check: { q: 'Paciente con VIH y CD4 de 120 pide la vacuna de varicela. ¿Qué haces?', opts: ['No la aplicas: es viva y tiene CD4 bajos', 'La aplicas en dosis doble para asegurar', 'La aplicas: la de varicela es inactivada'], a: 0, why: 'Con CD4 menor de 200 el ejército no puede controlar ni a un virus debilitado, y la vacuna podría causar la enfermedad. Cuando sus CD4 lleguen a 200 o más, ya puede recibirla.' } },
        { h: '4. Tercera pregunta: ¿qué le toca a cada adulto?', html: `
<p>Piensa en un calendario de entrenamientos:</p>
<ul><li><b>Todos</b>: <b>influenza cada año</b> (el virus cambia de disfraz) y <b>Td cada 10 años</b> (el muñeco se olvida); una Tdap al menos una vez.</li>
<li><b>Desde los 50 años</b>: <b>zóster recombinante</b>, 2 dosis, <b>aunque ya haya tenido zóster</b>: con la edad el ejército se debilita y el virus de la varicela, dormido en los nervios, despierta. Y <b>neumococo conjugada</b> (<b>PCV20 o PCV21</b>); antes de los 50 si tiene diabetes, EPOC, ERC, tabaquismo o no tiene bazo.</li>
<li><b>Desde los 75</b>: <b>VSR</b>; desde los 50 si tiene enfermedades de riesgo.</li>
<li><b>Embarazo</b>: <b>Tdap a las 27–36 semanas, en cada embarazo</b>: los anticuerpos pasan al bebé y lo protegen de la tos ferina. También influenza, COVID y VSR.</li>
<li>Hepatitis B a todos de 19 a 59 años; VPH hasta los 26.</li></ul>`,
          check: { q: 'Mujer de 28 años con 30 semanas de embarazo; recibió Tdap en su embarazo anterior, hace 2 años. ¿Qué haces?', opts: ['Tdap ahora: se repite en cada embarazo', 'Nada: su Tdap todavía está vigente', 'Triple viral para proteger al bebé'], a: 0, why: 'La Tdap del embarazo es para pasarle anticuerpos al bebé contra la tos ferina, y esos anticuerpos duran poco en la madre. Por eso se repite en cada embarazo; la triple viral es viva y está prohibida.' } },
        { h: '5. Dos situaciones especiales: sin bazo y herida sucia', html: `
<p><b>Sin bazo (asplenia)</b>: el bazo es el <b>filtro</b> que atrapa a las bacterias con <b>cápsula</b> (neumococo, meningococo, <i>Haemophilus</i>). Sin él, pueden causar una sepsis fulminante. Se vacuna contra las tres, idealmente <b>2 semanas antes</b> de una esplenectomía programada (o 2 semanas después si fue de urgencia).</p>
<p><b>Herida con riesgo de tétanos</b>: depende de qué tan sucia está y de cuándo fue el último refuerzo.</p>
<ul><li>Herida <b>limpia y menor</b>: Td si el último fue hace <b>más de 10 años</b>.</li>
<li>Herida <b>sucia o grave</b>: Td si fue hace <b>más de 5 años</b>.</li>
<li>Esquema <b>incompleto o desconocido</b> con herida sucia: Td + <b>inmunoglobulina antitetánica</b>. Son anticuerpos ya hechos: protegen hoy, mientras el ejército aprende.</li></ul>
<p class="small muted">Antes de iniciar inmunosupresores o biológicos, pon al día el esquema (las vivas ≥4 semanas antes).</p>`,
          check: { q: 'Hombre de 40 años con una herida sucia en el pie; su último refuerzo de Td fue hace 7 años. ¿Qué le aplicas?', opts: ['Nada: el refuerzo dura 10 años', 'Td más inmunoglobulina antitetánica', 'Un refuerzo de Td, sin nada más'], a: 2, why: 'En una herida sucia el límite baja a 5 años, y él lleva 7 sin entrenar: necesita refuerzo. La inmunoglobulina se agrega solo si su esquema está incompleto o no se conoce.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Vivas: <b>SRP, varicela, fiebre amarilla, BCG</b> e influenza nasal → <b>nunca en embarazo</b> ni con inmunosupresión grave (VIH con CD4 menor de 200).</li>
<li>Embarazada → <b>Tdap a las 27–36 semanas</b>, en cada embarazo.</li>
<li>≥50 años → <b>zóster recombinante</b> (aunque ya haya tenido zóster) y <b>neumococo PCV20 o PCV21</b>.</li>
<li>Esplenectomía programada → neumococo, meningococo y <i>Haemophilus</i> (Hib) <b>2 semanas antes</b>.</li>
<li>Herida sucia con último refuerzo hace más de 5 años → <b>Td</b>.</li></ul>
<p><b>Trampa</b>: la <b>alergia al huevo ya no contraindica</b> la vacuna de influenza; solo la anafilaxia a una dosis previa. Y la vacuna de zóster actual <b>no es viva</b>.</p>`,
          check: { q: 'Mujer de 35 años con alergia al huevo (le da urticaria) pide la vacuna de influenza. ¿Qué haces?', opts: ['No la aplicas por el huevo', 'La aplicas como a cualquier adulto', 'Le das la versión intranasal'], a: 1, why: 'La vacuna lleva una cantidad mínima de proteína de huevo que no causa reacciones graves, así que hoy no se pide ninguna precaución extra. Lo que la contraindica es una anafilaxia a una dosis previa o a un componente de la vacuna.' } }
      ] },

    covid: { title: 'COVID-19 desde cero', intro: 'Piensa en el COVID como un incendio en el pulmón que a veces termina en inundación por culpa de los bomberos. Al terminar vas a saber qué tratamiento le toca a cada paciente según sus días de síntomas y si necesita oxígeno.',
      steps: [
        { h: '1. Un incendio y unos bomberos que inundan la casa', html: `
<p>Piensa en el pulmón como una <b>casa</b>. El COVID pasa en <b>dos tiempos</b>:</p>
<ul><li><b>Tiempo 1 · el fuego (fase viral)</b>: los primeros días el virus se multiplica. Da fiebre, tos y dolor de garganta. Aquí sirve el <b>extintor</b>, que es el <b>antiviral</b>, y solo si se usa <b>temprano</b>, cuando el fuego es chico.</li>
<li><b>Tiempo 2 · la inundación (fase inflamatoria)</b>: hacia la segunda semana, en algunos pacientes los <b>bomberos</b> (el sistema inmune) abren de más las mangueras y <b>inundan la casa</b>: la inflamación llena los alvéolos de líquido y el oxígeno ya no pasa. Eso es la <b>hipoxemia</b>. Aquí el extintor ya no ayuda: hay que <b>cerrarles la llave a los bomberos</b> con <b>dexametasona</b>.</li></ul>
<p>La pregunta clave en todo paciente: <b>¿en qué tiempo está y necesita oxígeno?</b></p>`,
          check: { q: 'Paciente con COVID en su segundo día de síntomas, con saturación normal. ¿Qué problema predomina?', opts: ['El virus que se está multiplicando', 'La inflamación del sistema inmune', 'Los coágulos dentro del pulmón'], a: 0, why: 'Los primeros días manda el fuego: el virus se multiplica, y por eso los antivirales funcionan mejor temprano. La inflamación que inunda el pulmón llega después y solo en algunos pacientes.' } },
        { h: '2. Cómo entra y qué siente el paciente', html: `
<p>El virus (<b>SARS-CoV-2</b>) usa su proteína S como llave para abrir una cerradura de las células: el receptor <b>ACE2</b>, que abunda en nariz, pulmón e intestino. Se contagia por gotas y aerosoles; los síntomas empiezan unos <b>5 días</b> después del contagio (rango 2–14).</p>
<ul><li>Donde entra, quema: <b>fiebre, tos, dolor de garganta, rinorrea, dolor muscular</b>, diarrea.</li>
<li>Daña las células de soporte del olfato → <b>pérdida del olfato y del gusto</b>, muy típica.</li>
<li>Si llega la inundación → <b>disnea</b> e <b>hipoxemia</b>, que a veces es <b>“silenciosa”</b>: satura bajo y casi no se queja. Por eso se mide con oxímetro.</li></ul>
<p>La casa se inunda más fácil en quien tiene <b>edad avanzada, obesidad, diabetes, ERC, inmunosupresión</b>, enfermedad de corazón o pulmón, embarazo o no está vacunado.</p>`,
          check: { q: 'Hombre de 70 años con COVID dice sentirse “más o menos bien”, pero satura 88% al aire. ¿Cómo lo interpretas?', opts: ['Seguro es un error del oxímetro', 'Está leve porque casi no se queja', 'Hipoxemia silenciosa: ya hay inundación'], a: 2, why: 'En COVID el pulmón puede llenarse de inflamación antes de que el paciente sienta falta de aire. Manda la saturación, no la queja: con menos de 94% necesita oxígeno y el tratamiento cambia.' } },
        { h: '3. Qué muestran los estudios', html: `
<p>Para saber si hay fuego, buscas al virus:</p>
<ul><li><b>RT-PCR</b>: busca el material genético del virus. Es el <b>estándar</b> y la más sensible.</li>
<li><b>Prueba de antígeno</b>: busca una proteína del virus. Es rápida pero se le escapan casos: si sale negativa y hay síntomas, se <b>repite a las 48 h</b>.</li>
<li><b>Serología</b> (anticuerpos): dice que ya hubo infección o vacuna; <b>no sirve</b> para diagnosticar una infección de hoy.</li></ul>
<p>Para ver la inundación:</p>
<ul><li><b>Tomografía de tórax</b>: <b>vidrio despulido bilateral, periférico y en las bases</b>, como agua que empaña los alvéolos.</li>
<li>Laboratorio de mal pronóstico: señales de bomberos desatados (<b>proteína C reactiva, ferritina, IL-6 y LDH</b> altas), <b>dímero D alto</b> (la inflamación forma coágulos) y <b>linfopenia</b>.</li></ul>`,
          check: { q: 'Paciente con fiebre y tos desde ayer; su prueba de antígeno sale negativa. ¿Qué haces?', opts: ['Descartas COVID con ese resultado', 'Repites la prueba o pides RT-PCR', 'Pides anticuerpos contra el virus'], a: 1, why: 'El antígeno es rápido pero poco sensible, sobre todo al inicio: un negativo con síntomas no descarta. Los anticuerpos tardan días en aparecer y no sirven para una infección actual.' } },
        { h: '4. Apagar el fuego: antiviral temprano', html: `
<p>Si el paciente <b>no necesita oxígeno</b>, el problema todavía es el fuego:</p>
<ul><li><b>Sin factores de riesgo</b>: solo tratar síntomas (paracetamol) y aislamiento. Su casa casi nunca se inunda.</li>
<li><b>Con riesgo de agravarse</b> (edad avanzada, diabetes, obesidad, inmunosupresión): <b>nirmatrelvir/ritonavir</b> (Paxlovid) por <b>5 días</b>, iniciado en los <b>primeros 5 días</b> de síntomas; después el fuego ya avanzó y el extintor sirve poco. Alternativa: <b>remdesivir</b> IV por 3 días (en los primeros 7 días).</li></ul>
<p>El nirmatrelvir frena al virus. El <b>ritonavir</b> está ahí para frenar la enzima del hígado que lo destruye (<b>CYP3A4</b>), así el nirmatrelvir dura más. El problema: esa enzima también elimina otros fármacos, que se acumulan: <b>estatinas, amiodarona, tacrolimus, anticoagulantes</b>. Revisa siempre qué más toma.</p>`,
          check: { q: 'Mujer de 68 años con diabetes, 2 días de síntomas y saturación de 96%; toma atorvastatina. ¿Qué haces?', opts: ['Dexametasona 6 mg por 10 días', 'Solo paracetamol y aislamiento', 'Paxlovid y suspender la estatina'], a: 2, why: 'Tiene riesgo y está en los primeros días: le toca el antiviral. Como el ritonavir frena la enzima que elimina la atorvastatina, la estatina se suspende mientras dura el antiviral; no hay dexametasona porque no necesita oxígeno.' } },
        { h: '5. Frenar la inundación: esteroide solo con oxígeno', html: `
<p>Cuando la saturación baja de <b>94%</b> y el paciente necesita <b>oxígeno</b>, la casa ya se está inundando:</p>
<ul><li><b>Dexametasona 6 mg al día por 10 días</b>: les cierra la llave a los bomberos y <b>baja la mortalidad</b>. Se suma <b>remdesivir</b> porque todavía puede quedar fuego.</li>
<li>Si empeora y necesita <b>alto flujo, ventilación no invasiva o intubación</b>: dexametasona + <b>tocilizumab o baricitinib</b>. Cortan las señales con las que los bomberos llaman a más bomberos (IL-6 y JAK).</li>
<li>La inflamación también forma <b>coágulos</b>: todo hospitalizado recibe <b>profilaxis de trombosis</b> con heparina.</li></ul>
<p>¿Y si no necesita oxígeno? <b>No hay dexametasona</b>: cerrar la llave mientras todavía hay fuego deja libre al virus, y en esos pacientes el esteroide puede <b>aumentar</b> la mortalidad.</p>
<p class="small muted">No sirven: ivermectina, hidroxicloroquina ni azitromicina sin infección bacteriana.</p>`,
          check: { q: 'Hospitalizado por COVID: satura 89% al aire y 95% con puntas nasales. ¿Qué le indicas?', opts: ['Dexametasona más remdesivir', 'Solo oxígeno, sin fármacos', 'Tocilizumab desde ahora'], a: 0, why: 'Ya necesita oxígeno: es la inundación, y la dexametasona reduce la mortalidad; el remdesivir apaga el fuego que queda. El tocilizumab se agrega si progresa a alto flujo o ventilación.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>COVID leve con factores de riesgo y ≤5 días de síntomas → <b>nirmatrelvir/ritonavir</b> por 5 días.</li>
<li>COVID <b>sin hipoxemia</b> → <b>no</b> dexametasona.</li>
<li>Hospitalizado con saturación menor de 94% que necesita oxígeno → <b>dexametasona 6 mg × 10 días</b> (+ remdesivir).</li>
<li>Alto flujo o ventilación → + <b>tocilizumab o baricitinib</b>.</li>
<li>Todo hospitalizado con COVID → <b>profilaxis de trombosis</b> con heparina.</li>
<li>Diagnóstico: <b>RT-PCR</b>; antígeno negativo con síntomas no descarta (se repite). La tomografía muestra <b>vidrio despulido</b> bilateral y periférico.</li></ul>
<p><b>Trampa</b>: antes de recetar Paxlovid revisa los otros fármacos. El <b>ritonavir</b> sube los niveles de estatinas, anticoagulantes, antiarrítmicos e inmunosupresores.</p>`,
          check: { q: 'Hombre de 30 años, sano, con 3 días de COVID y saturación de 98%. ¿Qué le indicas?', opts: ['Nirmatrelvir/ritonavir 5 días', 'Paracetamol y aislamiento', 'Dexametasona 6 mg 10 días'], a: 1, why: 'Sin factores de riesgo su casa casi nunca se inunda, así que el antiviral aporta poco; y sin hipoxemia el esteroide puede hacer daño. Basta tratar los síntomas.' } }
      ] }
  }
};
