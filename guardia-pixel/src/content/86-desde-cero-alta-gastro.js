// “Entiéndelo desde cero” · Gastroenterología (alta prioridad): STDA, pancreatitis, hepatitis y cirrosis.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Cada tema usa una sola analogía de principio a fin: tanque de ácido con impermeabilizante y un plomero (stda) ·
// fábrica de químicos con botes sellados (pancrea) · cocina de restaurante (hepatitis) · caseta de cobro en una autopista (cirrosis).
export default {
  facil: {
    stda: { title: 'Enfermedad ácido-péptica y STDA desde cero', intro: 'Piensa en el estómago como un tanque de ácido forrado con impermeabilizante. Al terminar vas a saber quién rompe ese forro, cómo se ve la fuga de sangre, en qué orden se atiende y cómo evitar que se repita.',
      steps: [
        { h: '1. Un tanque de ácido con impermeabilizante', html: `
<p>Tu estómago es un <b>tanque lleno de ácido</b>. No se deshace solo porque sus paredes están forradas con un <b>impermeabilizante</b>: una capa de moco y bicarbonato que se repara todo el tiempo. Las que mandan fabricar y reparar ese forro son las <b>prostaglandinas</b>.</p>
<p>Una <b>úlcera péptica</b> es un <b>hoyo</b> en la pared del estómago o del duodeno (el primer tramo del intestino). Aparece cuando el impermeabilizante se daña y el ácido empieza a excavar.</p>
<p>Si el hoyo sigue creciendo y alcanza una <b>tubería</b> de la pared (una arteria), hay una fuga de sangre: el <b>sangrado de tubo digestivo alto (STDA)</b>.</p>
<p>Todo el tema son tres preguntas: ¿quién rompió el impermeabilizante?, ¿cómo se nota la fuga? y ¿cómo se repara?</p>`,
          check: { q: '¿Qué es lo que casi siempre falla cuando aparece una úlcera?', opts: ['El estómago produce el doble de ácido', 'Se daña la capa que protege la pared', 'Se tapa la salida del estómago'], a: 1, why: 'El ácido siempre está ahí; la úlcera aparece cuando falla el forro que protege la pared. Por eso las causas principales son las que dañan esa defensa.' } },
        { h: '2. Quién rompe el impermeabilizante: H. pylori y AINE', html: `
<p>Casi todas las úlceras tienen uno de dos culpables:</p>
<ul><li><b><i>H. pylori</i></b>: una bacteria que vive pegada a la pared. Se protege del ácido con una enzima, la <b>ureasa</b>, que fabrica amoniaco (por eso la detecta la prueba de aliento con urea). Ella y la inflamación que provoca adelgazan el forro. También se asocia a cáncer gástrico y a linfoma MALT.</li>
<li><b>AINE y aspirina</b> (ibuprofeno, naproxeno, diclofenaco): bloquean la enzima <b>COX-1</b>, que fabrica las prostaglandinas. Sin prostaglandinas nadie repara el impermeabilizante. El riesgo sube con edad >65, úlcera previa, anticoagulantes o esteroides.</li></ul>
<p>El lugar del hoyo cambia el dolor:</p>
<ul><li>En el <b>duodeno</b> la comida amortigua el ácido: el dolor <b>mejora al comer</b> y regresa 2–3 h después o de noche.</li>
<li>En el <b>estómago</b> la comida estimula más ácido: el dolor <b>empeora al comer</b>. La úlcera gástrica siempre se biopsia, porque puede ser cáncer.</li></ul>`,
          check: { q: 'Señor de 70 años que toma naproxeno diario por artrosis y tiene una úlcera. ¿Por qué se le formó?', opts: ['El naproxeno aumenta la producción de ácido', 'El naproxeno eleva la gastrina en la sangre', 'El naproxeno frena las prostaglandinas del forro'], a: 2, why: 'Los AINE bloquean la COX-1 y, sin prostaglandinas, el forro deja de repararse. El ácido es el de siempre, pero ahora encuentra la pared sin defensa. Por eso se protege con un IBP (omeprazol y similares, que apagan el ácido) o con misoprostol (repone la prostaglandina).' } },
        { h: '3. La fuga: cómo se ve el sangrado alto', html: `
<p>Cuando el hoyo alcanza una tubería, la sangre cae dentro del tubo digestivo. Lo que ves depende de cuánto tiempo la tocó el ácido:</p>
<ul><li><b>Hematemesis</b>: vomita sangre roja; la fuga es rápida.</li>
<li><b>Posos de café</b>: vómito oscuro; el ácido ya “digirió” la sangre.</li>
<li><b>Melena</b>: heces negras, pegajosas y fétidas; la sangre recorrió todo el intestino. Casi siempre viene del tubo alto.</li></ul>
<p>Esa sangre digerida es proteína que se absorbe y el hígado la convierte en urea. Por eso un <b>BUN/creatinina >30</b> apoya el origen alto.</p>
<p>La gravedad la marca cuánto volumen perdió: <b>taquicardia</b>, <b>hipotensión</b> o <b>síncope</b>. La escala de <b>Glasgow-Blatchford</b> junta estos datos con el BUN y la Hb; con 0–1 puntos puede manejarse en casa.</p>`,
          check: { q: 'Hombre con melena desde ayer: BUN 60 y creatinina 1.0. ¿Qué te dice ese BUN alto?', opts: ['Que la sangre viene del tubo digestivo alto', 'Que tiene una lesión renal por el sangrado', 'Que el sangrado viene del intestino grueso'], a: 0, why: 'La sangre que se digiere a lo largo del intestino se absorbe como proteína y sube la urea sin que la creatinina cambie. Un cociente mayor de 30 apunta al tubo alto.' } },
        { h: '4. Primero el paciente, luego el plomero', html: `
<p>El que repara la fuga es el endoscopista: el <b>plomero</b>. Pero antes hay que mantener estable al paciente, y el orden importa:</p>
<ul><li><b>Reanimar</b>: dos vías gruesas y suero (cristaloides).</li>
<li><b>Transfundir</b> solo si la Hb es <b>menor de 7</b> (≈8 si tiene enfermedad del corazón). Transfundir de más no ayuda y aumenta el resangrado.</li>
<li><b>IBP IV</b> (inhibidor de la bomba de protones) a dosis altas: el coágulo que tapa la fuga se deshace en ácido; si quitas el ácido, el coágulo aguanta.</li>
<li><b>Eritromicina IV</b> 30–120 min antes: vacía el estómago y el plomero ve mejor.</li>
<li><b>Endoscopia en ≤24 h</b>, ya reanimado. Hacerla antes de 6 h no baja la mortalidad.</li></ul>
<p>No sirven: la sonda nasogástrica de rutina ni el <b>ácido tranexámico</b>.</p>`,
          check: { q: 'Mujer con melena: FC 110, PA 100/60, Hb 9. Llega a urgencias. ¿Qué haces primero?', opts: ['Endoscopia inmediata para hallar la fuga', 'Transfundir hasta llevar la Hb a 10', 'Dos vías, cristaloides e IBP IV'], a: 2, why: 'Primero se estabiliza: volumen y menos ácido para que el coágulo aguante. La endoscopia va después, dentro de 24 h, y la transfusión es restrictiva (Hb 7), nunca para llegar a 10.' } },
        { h: '5. Lo que ve el plomero: Forrest', html: `
<p>En la endoscopia el plomero mira el hoyo y se pregunta: <b>¿va a volver a gotear?</b> Para eso usa la <b>clasificación de Forrest</b>: “<b>1 sangra, 2 avisa, 3 limpia</b>”.</p>
<ul><li><b>Ia</b> (sangra en chorro), <b>Ib</b> (sangra en capa) y <b>IIa</b> (<b>vaso visible</b>): alto riesgo. Se cierra la tubería con <b>terapia dual</b>: adrenalina más un segundo método (calor o clips). La adrenalina sola aprieta el vaso solo un rato. Después, <b>IBP a dosis altas por 72 h</b>.</li>
<li><b>IIb</b> (coágulo pegado): se quita el coágulo y se trata lo que haya debajo.</li>
<li><b>IIc</b> (mancha pigmentada) y <b>III</b> (<b>base limpia</b>): ya no hay tubería expuesta. IBP oral, dieta y alta pronto.</li></ul>
<p>Si vuelve a sangrar: segunda endoscopia; si falla, embolización por radiología; la cirugía queda al final.</p>`,
          check: { q: 'En la endoscopia ves una úlcera con un vaso visible que hoy no sangra. ¿Qué haces?', opts: ['Terapia dual y luego IBP a dosis altas', 'Solo IBP oral, porque ya no sangra', 'Solo adrenalina inyectada en el vaso'], a: 0, why: 'El vaso visible es Forrest IIa: “avisa” que va a volver a sangrar, así que se cierra aunque hoy no gotee. La adrenalina sola falla porque su efecto es pasajero.' } },
        { h: '6. Quitar al culpable para que no se repita', html: `
<p>Reparar la fuga no basta: si el culpable sigue ahí, el impermeabilizante se vuelve a romper.</p>
<ul><li><b>Busca <i>H. pylori</i></b> en toda úlcera.</li>
<li><b>Primera línea</b>: <b>cuádruple con bismuto por 14 días</b> (IBP + bismuto + tetraciclina + metronidazol). En México muchas cepas resisten a la claritromicina, por eso la triple clásica ya no es la primera opción.</li>
<li><b>Confirma que se fue</b> ≥4 semanas después del tratamiento, con <b>prueba de aliento</b> o <b>antígeno en heces</b>, sin IBP las 2 semanas previas (el IBP adormece a la bacteria y da falsos negativos).</li>
<li>La <b>serología no sirve</b> para confirmar: los anticuerpos siguen positivos aunque ya no haya bacteria.</li>
<li><b>AINE</b>: se suspenden. La aspirina que toma por el corazón se reanuda pronto, junto con un IBP.</li></ul>`,
          check: { q: 'Terminó su cuádruple con bismuto hace 6 semanas y dejó el IBP hace un mes. ¿Cómo confirmas la curación?', opts: ['Anticuerpos contra H. pylori en sangre', 'Prueba de aliento con urea marcada', 'Nada: el esquema cura casi siempre'], a: 1, why: 'El aliento y el antígeno fecal detectan bacteria viva; ya pasaron más de 4 semanas y no toma IBP, así que el resultado es confiable. Los anticuerpos quedan positivos aunque se haya curado.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li><b>Melena + AINE + taquicardia</b> → reanimar, transfundir si Hb menor de 7, <b>IBP IV</b>, eritromicina y <b>endoscopia en ≤24 h</b>.</li>
<li><b>Sangrado activo o vaso visible</b> (Forrest Ia, Ib, IIa) → <b>terapia endoscópica dual</b> + IBP a dosis altas 72 h.</li>
<li><b><i>H. pylori</i> en México</b> → <b>cuádruple con bismuto 14 días</b>; confirma con aliento o antígeno fecal ≥4 semanas después.</li>
<li><b>Dispepsia en menor de 60 años sin datos de alarma</b> → probar y tratar <i>H. pylori</i>; con alarma o ≥60 años → endoscopia.</li>
<li><b>Cirrótico que vomita sangre</b> → piensa en várices: vasoactivo + ceftriaxona y ligadura (tema de cirrosis).</li></ul>
<p class="small muted">Trampas clásicas: adrenalina sola, ácido tranexámico, serología para confirmar curación y triple esquema con claritromicina. Y las heces negras por bismuto o hierro no son melena: están formadas y el paciente está estable.</p>`,
          check: { q: 'Paciente en México con úlcera y H. pylori positivo, sin prueba de sensibilidad. ¿Qué le das?', opts: ['Triple con claritromicina por 7 días', 'IBP solo durante 8 semanas', 'Cuádruple con bismuto por 14 días'], a: 2, why: 'La resistencia a claritromicina en México es alta, así que la triple falla seguido. El IBP solo cicatriza la úlcera pero deja a la bacteria, y la úlcera regresa.' } }
      ] },

    pancrea: { title: 'Pancreatitis aguda desde cero', intro: 'Piensa en el páncreas como una fábrica de químicos corrosivos. Al terminar vas a poder diagnosticar la pancreatitis con 2 de 3 criterios, decir qué tan grave es y explicar por qué cada tratamiento se da o no se da.',
      steps: [
        { h: '1. Una fábrica de químicos que se digiere a sí misma', html: `
<p>El páncreas es una <b>fábrica de químicos corrosivos</b>: hace las <b>enzimas</b> que digieren la grasa y la proteína de la comida. Como son tan fuertes, las guarda en <b>botes sellados</b> (formas inactivas, como el tripsinógeno) y tiene un <b>seguro</b> que apaga cualquier bote que se abra antes de tiempo. Los botes salen por un tubo, el conducto pancreático, y se abren hasta llegar al intestino.</p>
<p>En la <b>pancreatitis aguda</b> los botes se abren <b>dentro de la fábrica</b>. La primera en activarse es la <b>tripsina</b>, que abre a las demás, y la fábrica empieza a <b>digerirse a sí misma</b>: se hincha (edema) y a veces partes de ella mueren (<b>necrosis</b>).</p>
<p>Además salen <b>vapores tóxicos</b> al barrio: señales de inflamación que llegan a todo el cuerpo. Esos vapores son los que ponen grave al paciente.</p>`,
          check: { q: '¿Qué es lo que daña al páncreas en la pancreatitis aguda?', opts: ['Sus propias enzimas, activadas antes de tiempo', 'Una bacteria que sube desde el intestino', 'El ácido del estómago que se regresa'], a: 0, why: 'Las enzimas deben activarse en el intestino; si se activan dentro de la glándula, la digieren. Por eso al inicio no hay infección y no se dan antibióticos “por si acaso”.' } },
        { h: '2. Qué abre los botes antes de tiempo', html: `
<ul><li><b>Litiasis biliar</b> (la causa n.º 1): un lito baja por el colédoco (el conducto de la bilis) y se atora en la <b>ampolla</b>, la puerta de salida que comparten la bilis y el páncreas. La fábrica sigue produciendo, el tubo está tapado y los botes se abren dentro.</li>
<li><b>Alcohol</b> (la n.º 2): daña directamente a las células de la fábrica.</li>
<li>Otras: <b>triglicéridos</b> muy altos (habitualmente >1 000 mg/dL), <b>después de una CPRE</b> (la endoscopia que entra a la vía biliar), <b>calcio alto</b> y algunos fármacos (azatioprina, valproato).</li></ul>
<p>Pista de que es biliar: el lito también frena la salida de la bilis y lastima al hígado, así que suben sus enzimas. Una <b>ALT >150 U/L</b> en las primeras 48 h y litos en el ultrasonido apoyan el origen biliar.</p>
<p class="small muted">Por eso a todo paciente con pancreatitis le pides también triglicéridos y calcio.</p>`,
          check: { q: 'Mujer de 45 años con pancreatitis, no toma alcohol. ALT 320 U/L al ingreso y litos en la vesícula. ¿Qué la causó?', opts: ['Triglicéridos muy altos', 'Un efecto adverso de un fármaco', 'Un lito atorado en la ampolla'], a: 2, why: 'El lito que tapa la ampolla también frena la bilis y lastima al hígado: por eso una ALT mayor de 150 en las primeras 48 h con litos en el ultrasonido apunta al origen biliar.' } },
        { h: '3. Cómo se nota y cómo se diagnostica: 2 de 3', html: `
<p>La fábrica está detrás del estómago, pegada a la espalda. Cuando se inflama da <b>dolor epigástrico intenso que se va a la espalda “en cinturón”</b>, con náusea y vómito.</p>
<p>Los químicos que se escapan de la fábrica pasan a la sangre: por eso suben la <b>lipasa</b> y la <b>amilasa</b>. La lipasa es más específica y dura más días alta.</p>
<p>Diagnosticas con <b>2 de 3</b>:</p>
<ul><li>dolor típico;</li><li><b>lipasa o amilasa ≥3 veces</b> el límite superior;</li><li>imagen compatible.</li></ul>
<p>Si ya tienes los dos primeros, <b>no necesitas TC</b>. Lo que pides a todos es un <b>ultrasonido</b>, para buscar litos. La TC con contraste se reserva para la duda diagnóstica o si no mejora en 48–72 h.</p>
<p class="small muted">Qué tan alta salga la lipasa <b>no dice qué tan grave</b> es.</p>`,
          check: { q: 'Dolor en cinturón desde hace 6 h y lipasa 8 veces lo normal. ¿Qué estudio de imagen pides?', opts: ['TC con contraste para confirmar', 'Ultrasonido para buscar litos', 'Resonancia de las vías biliares'], a: 1, why: 'Con dolor típico y lipasa ≥3 veces ya tiene 2 de 3: el diagnóstico está hecho. Lo que falta es la causa, y el ultrasonido busca litos; una TC tan temprana no cambia el manejo.' } },
        { h: '4. Los vapores salen al barrio: la gravedad', html: `
<p>La fábrica dañada suelta <b>citocinas</b> (señales de inflamación) que viajan por todo el cuerpo. Hacen que los vasos se vuelvan <b>porosos</b>: el líquido se sale de la sangre hacia los tejidos (<b>fuga capilar</b>).</p>
<ul><li>La sangre se concentra: suben el <b>hematocrito</b> (>44%) y el <b>BUN</b>. Son señales de alarma.</li>
<li>Con poco volumen y mucha inflamación fallan los órganos: <b>pulmón</b>, <b>riñón</b> y <b>circulación</b> (choque).</li></ul>
<p>La clasificación de <b>Atlanta revisada</b> mide la gravedad por esa falla de órganos:</p>
<ul><li><b>Leve</b>: sin falla orgánica ni complicaciones.</li>
<li><b>Moderadamente grave</b>: falla que se quita en <b>menos de 48 h</b>, o complicaciones locales (colecciones de líquido, necrosis) o sistémicas.</li>
<li><b>Grave</b>: falla orgánica que dura <b>más de 48 h</b>.</li></ul>
<p class="small muted">BISAP: BUN >25, alteración mental, SRIS (inflamación en todo el cuerpo), edad >60 y derrame pleural. Con ≥3 puntos sube la mortalidad.</p>`,
          check: { q: 'Paciente con pancreatitis que necesita oxígeno por insuficiencia respiratoria; al tercer día sigue igual. ¿Qué gravedad tiene?', opts: ['Grave: la falla ya dura más de 48 h', 'Moderadamente grave: tuvo una falla', 'Leve: la lipasa ya está bajando'], a: 0, why: 'Atlanta no mira la lipasa sino los órganos. Si la falla persiste más de 48 h es grave; si se hubiera quitado antes, sería moderadamente grave.' } },
        { h: '5. El tratamiento: líquidos, comida y paciencia', html: `
<p>No hay un fármaco que apague la fábrica. Lo que haces es sostener al paciente mientras la fábrica se repara sola:</p>
<ul><li><b>Líquidos</b>: <b>Ringer lactato</b> para reponer lo que se fugó, en cantidad <b>moderada</b> y reevaluando seguido (pulso, presión, orina, BUN). Dar litros “a chorro” no mejoró la evolución y causó más sobrecarga de líquidos (estudio WATERFALL).</li>
<li><b>Analgesia</b> suficiente; los opioides se pueden usar.</li>
<li><b>Comida temprana</b>: dieta oral baja en grasa en cuanto la tolere, en las primeras 24–72 h. No esperes a que baje la lipasa. Comer mantiene sana la pared del intestino y evita que sus bacterias pasen a la sangre. Si no tolera, sonda al intestino antes que alimentación por la vena.</li>
<li><b>Sin antibióticos profilácticos</b>, ni siquiera si hay necrosis: al principio la necrosis es estéril.</li></ul>`,
          check: { q: 'Día 2 de una pancreatitis leve: ya no tiene náusea, pide comer y la lipasa sigue alta. ¿Qué haces?', opts: ['Ayuno hasta que baje la lipasa', 'Nutrición por la vena unos días', 'Le das dieta oral baja en grasa'], a: 2, why: 'La lipasa no decide cuándo comer: si tiene hambre y tolera, come. Alimentar el intestino lo protege; el ayuno prolongado y la vía por la vena se asocian a más infecciones.' } },
        { h: '6. Destapar la salida y evitar que se repita', html: `
<ul><li><b>CPRE urgente (en menos de 24 h)</b> solo si hay <b>colangitis</b>: infección de la vía biliar tapada (fiebre, ictericia y dolor en hipocondrio derecho). Sin colangitis, la CPRE urgente no ayuda y tiene sus propios riesgos; casi siempre el lito ya salió solo.</li>
<li><b>Colecistectomía en la misma hospitalización</b> en la pancreatitis biliar leve: la vesícula es la que fabrica los litos; si se queda, vuelve a pasar.</li>
<li><b>Necrosis infectada</b>: sospéchala si hay <b>gas en la necrosis</b> en la TC o si empeora después de 7–10 días. Ahí sí: <b>carbapenémico</b> (antibiótico amplio que sí entra al páncreas) y drenaje por pasos (primero percutáneo o endoscópico; la cirugía, diferida, idealmente después de 4 semanas).</li>
<li><b>Triglicéridos muy altos</b>: <b>insulina IV</b> con dextrosa (o plasmaféresis) y después un fibrato.</li></ul>`,
          check: { q: 'Pancreatitis biliar leve; al día 3 ya come y no tiene dolor. Sin fiebre y con bilirrubina normal. ¿Qué sigue?', opts: ['CPRE urgente para sacar el lito', 'Colecistectomía antes del alta', 'Alta y cirugía en unos meses'], a: 1, why: 'Sin colangitis la CPRE no aporta. La vesícula sigue fabricando litos y, si esperas, muchos pacientes regresan con otra pancreatitis: por eso se opera en la misma hospitalización.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li><b>Dolor en cinturón + lipasa ≥3 veces</b> → ya es pancreatitis; pide <b>ultrasonido</b>, no TC.</li>
<li><b>Causa n.º 1</b>: litos. Una <b>ALT >150</b> en las primeras 48 h sugiere origen biliar.</li>
<li><b>Gravedad</b> = falla orgánica: si dura <b>más de 48 h</b>, es grave (Atlanta revisada).</li>
<li><b>Tratamiento</b>: Ringer lactato moderado, analgesia, comida temprana y <b>sin antibióticos profilácticos</b>.</li>
<li><b>CPRE urgente solo con colangitis</b>; colecistectomía antes del alta si fue biliar leve.</li></ul>
<p class="small muted">Trampas clásicas: dejarlo en ayuno “hasta que baje la lipasa”, dar antibiótico por necrosis estéril y pedir TC el primer día “para confirmar”.</p>`,
          check: { q: 'Pancreatitis con necrosis en la TC, sin fiebre ni gas, y el paciente está estable. ¿Le das antibiótico?', opts: ['No: la necrosis estéril no lo necesita', 'Sí: un carbapenémico para prevenir', 'Sí, mientras la lipasa siga alta'], a: 0, why: 'El antibiótico se reserva para la necrosis infectada (gas en la TC o deterioro después de 7–10 días). Darlo antes no baja la mortalidad y selecciona bacterias resistentes.' } }
      ] },

    hepatitis: { title: 'Pruebas hepáticas y hepatitis desde cero', intro: 'Piensa en el hígado como la cocina de un restaurante. Al terminar vas a leer cualquier perfil hepático (cocineros heridos, desagüe tapado o cocina que ya no produce) y a interpretar la serología de la hepatitis B.',
      steps: [
        { h: '1. El hígado es la cocina del cuerpo', html: `
<p>Imagina el hígado como la <b>cocina de un restaurante</b>:</p>
<ul><li>Los <b>cocineros</b> son los <b>hepatocitos</b> (las células del hígado).</li>
<li>Los <b>platillos</b> que sirven son proteínas que el cuerpo necesita: la <b>albúmina</b> y los <b>factores de coagulación</b>.</li>
<li>La basura sale por un <b>desagüe</b>: la <b>bilis</b>, que baja por la vía biliar al intestino y se lleva la <b>bilirrubina</b>.</li></ul>
<p>Las “pruebas de función hepática” en realidad contestan tres preguntas distintas:</p>
<ul><li><b>¿Hay cocineros heridos?</b> → ALT y AST (transaminasas).</li>
<li><b>¿Está tapado el desagüe?</b> → fosfatasa alcalina (FA), GGT y bilirrubina directa.</li>
<li><b>¿La cocina sigue sirviendo platillos?</b> → INR (coagulación) y albúmina.</li></ul>
<p>Una <b>hepatitis</b> es un ataque contra los cocineros: por virus, alcohol, fármacos o el propio sistema inmune.</p>`,
          check: { q: 'Paciente con INR alto y albúmina baja, pero transaminasas casi normales. ¿Qué te dice eso?', opts: ['Que hoy hay muchos cocineros heridos', 'Que la cocina ya casi no produce', 'Que el desagüe está tapado'], a: 1, why: 'El INR y la albúmina miden lo que la cocina fabrica. Si están mal con transaminasas casi normales, quedan pocos cocineros trabajando (como en una cirrosis avanzada) y ya casi no hay quién se lastime.' } },
        { h: '2. Cocineros heridos: el patrón hepatocelular', html: `
<p>Cuando un hepatocito se lastima, se rompe y su contenido sale a la sangre: eso son la <b>ALT</b> y la <b>AST</b>. La ALT está casi solo en el hígado, por eso es más específica. Lo que importa es <b>cuánto</b> suben:</p>
<ul><li><b>Miles</b> (muchos cocineros heridos de golpe): <b>virus agudo</b>, <b>paracetamol</b>, <b>isquemia</b> (“hígado de choque” tras una hipotensión) y a veces hepatitis autoinmune.</li>
<li><b>Cientos</b> (daño lento): <b>hígado graso</b>, hepatitis crónicas, fármacos.</li>
<li><b>AST más del doble que la ALT</b> (AST:ALT >2), con AST que casi nunca pasa de 300–400: <b>alcohol</b>. El alcohol daña las mitocondrias, donde se guarda mucha AST, y al bebedor le falta vitamina B6, que la ALT necesita.</li></ul>
<p>Unas transaminasas muy altas dicen que hay daño, no qué tan mal le irá al paciente. El pronóstico lo da la producción: si en un daño agudo el <b>INR</b> sube, la cocina ya no está sirviendo.</p>`,
          check: { q: 'Hombre que bebe a diario: AST 240, ALT 90 y GGT alta. ¿Qué patrón es?', opts: ['Daño hepático por alcohol', 'Hepatitis viral aguda', 'Hígado de choque por hipotensión'], a: 0, why: 'La AST es más del doble de la ALT y no llega a los miles: es la huella del alcohol. Un virus agudo o la isquemia suben las transaminasas a miles.' } },
        { h: '3. El desagüe tapado: el patrón colestásico', html: `
<p>Si la bilis no puede salir (<b>colestasis</b>), se acumula y las células de los conductos producen más <b>fosfatasa alcalina (FA)</b> y <b>GGT</b>.</p>
<ul><li>La FA también sale del <b>hueso</b>. Para saber de dónde viene, mira la <b>GGT</b>: si está alta, es el hígado; si es normal, la FA viene del hueso.</li>
<li>Causas: un <b>lito</b> en el colédoco, un <b>tumor</b> de páncreas o de vía biliar, la <b>colangitis biliar primaria</b> (mujer, anticuerpos antimitocondriales), la colangitis esclerosante (asociada a colitis ulcerosa, CUCI) y fármacos como amoxicilina con clavulanato.</li>
<li>Primer estudio: <b>ultrasonido</b>, para ver si la vía biliar está dilatada (tapón fuera del hígado) o no.</li></ul>
<p>La <b>bilirrubina</b> también orienta. Si sube solo la <b>indirecta</b>, llega demasiada (<b>hemólisis</b>) o la cocina la procesa lento (<b>Gilbert</b>: benigno, se nota con ayuno o estrés). Si sube la <b>directa</b>, la cocina ya la procesó pero no la puede sacar.</p>`,
          check: { q: 'Mujer de 50 años con comezón: FA alta, GGT alta y transaminasas casi normales. ¿Primer estudio?', opts: ['Biopsia hepática percutánea', 'Serología para hepatitis virales', 'Ultrasonido de hígado y vía biliar'], a: 2, why: 'FA con GGT alta es desagüe tapado. El ultrasonido dice si el tapón está fuera del hígado (vía dilatada, como un lito o un tumor) o dentro, y eso decide los siguientes pasos.' } },
        { h: '4. Los virus: por la boca o por la sangre', html: `
<ul><li><b>Por la boca</b> (agua o comida contaminada con heces): <b>A</b> y <b>E</b>. Dan hepatitis aguda y se van; <b>no se vuelven crónicas</b> (la E, solo en inmunosuprimidos). La <b>E</b> puede dar <b>falla hepática fulminante en embarazadas</b>.</li>
<li><b>Por la sangre</b> (sexo, agujas, de madre a hijo): <b>B</b>, <b>C</b> y <b>D</b>. Estos sí pueden quedarse a vivir en la cocina (<b>crónicas</b>) y llevar a cirrosis y cáncer de hígado:
<ul><li><b>B</b>: se cronifica en ~5% de los adultos, pero en ~90% de los recién nacidos. Puede dar hepatocarcinoma <b>aun sin cirrosis</b>. Hay vacuna.</li>
<li><b>C</b>: se cronifica en <b>75–85%</b>. Se busca con anti-VHC y se confirma con carga viral. Hoy es <b>curable</b> con antivirales de acción directa.</li>
<li><b>D</b>: solo infecta a quien ya tiene virus B.</li></ul></li></ul>
<p>La hepatitis aguda empieza con malestar y náusea, y luego llegan <b>ictericia</b>, orina oscura (coluria) y heces claras (acolia).</p>`,
          check: { q: 'Embarazada de 30 semanas regresa de un viaje con ictericia, confusión e INR de 2.5. ¿Qué virus sospechas?', opts: ['Hepatitis E', 'Hepatitis C', 'Hepatitis B'], a: 0, why: 'Entró por la boca durante un viaje y se volvió fulminante en una embarazada: es el sello de la hepatitis E. La C casi nunca da falla aguda; la B puede hacerlo, pero el viaje y el embarazo apuntan a la E.' } },
        { h: '5. Serología de la B: la chamarra y los guardias', html: `
<p>El virus B tiene una <b>chamarra</b> (su superficie, la “s”) y un <b>centro</b> (el “core”, la “c”). Lee cada marcador así:</p>
<ul><li><b>HBsAg</b> (la chamarra en la sangre): <b>hay virus</b> en la cocina ahora. Si dura <b>más de 6 meses</b>, es <b>crónica</b>.</li>
<li><b>Anti-HBs</b> (guardia que reconoce la chamarra): <b>protegido</b>. La vacuna solo enseña la chamarra, así que el vacunado tiene <b>solo anti-HBs</b>.</li>
<li><b>Anti-HBc</b> (guardia que vio el centro del virus): solo aparece si el virus <b>de verdad entró</b>. Si es <b>IgM</b>, la infección es <b>reciente</b>.</li>
<li><b>HBeAg</b> y <b>ADN viral</b>: el virus se está copiando mucho y contagia más.</li></ul>
<p><b>Periodo de ventana</b>: el HBsAg ya desapareció y el anti-HBs todavía no aparece. El único marcador positivo es el <b>anti-HBc IgM</b>.</p>
<p>La crónica con ADN viral alto y ALT alta (o con fibrosis) se trata con <b>tenofovir o entecavir</b>.</p>`,
          check: { q: 'Enfermera con anti-HBs positivo, HBsAg negativo y anti-HBc negativo. ¿Qué significa?', opts: ['Tuvo hepatitis B y se curó', 'Tiene una hepatitis B aguda', 'Está vacunada contra la B'], a: 2, why: 'La vacuna solo contiene la chamarra del virus, así que deja anti-HBs sin anti-HBc. Si se hubiera infectado y curado, también tendría anti-HBc.' } },
        { h: '6. Otros que atacan a los cocineros', html: `
<ul><li><b>Paracetamol</b>: en dosis altas (>7.5–10 g, o >150 mg/kg) el hígado agota su “antídoto” natural (el glutatión) y se acumula un tóxico. La <b>N-acetilcisteína</b> repone ese antídoto y funciona mejor en las primeras 8 h. Si la dosis es tóxica o no sabes a qué hora la tomó, dala sin esperar.</li>
<li><b>Hepatitis alcohólica</b>: AST:ALT >2, ictericia, fiebre e hígado grande y doloroso. Si es grave (<b>Maddrey ≥32</b>, una cuenta con el TP y la bilirrubina; o MELD >20) → <b>prednisolona</b>, y siempre abstinencia.</li>
<li><b>Autoinmune</b>: mujer joven, IgG alta, anticuerpos antinucleares (ANA) y anti-músculo liso → prednisona ± azatioprina.</li>
<li><b>Hígado graso</b> (MASLD): obesidad y diabetes; ALT un poco más alta que la AST. Se trata bajando 7–10% del peso.</li></ul>
<p>En cualquier hepatitis aguda, si aparecen <b>confusión</b> (encefalopatía) e <b>INR ≥1.5</b>, ya es <b>falla hepática aguda</b>: envía al paciente a un centro de trasplante.</p>`,
          check: { q: 'Joven que tomó 30 tabletas de paracetamol de 500 mg hace 6 h; se siente bien y sus transaminasas son normales. ¿Qué haces?', opts: ['Observarlo, porque aún no hay daño', 'Iniciar N-acetilcisteína de inmediato', 'Repetir transaminasas en 24 horas'], a: 1, why: 'Tomó 15 g, una dosis tóxica. Las transaminasas suben hasta 1 o 2 días después, y la N-acetilcisteína protege más mientras más pronto se dé, sobre todo en las primeras 8 h.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li><b>ALT en miles + anti-HBc IgM positivo</b> → hepatitis B aguda.</li>
<li><b>Solo anti-HBs positivo</b> → vacunado. <b>HBsAg por más de 6 meses</b> → crónica: carga viral y <b>tenofovir o entecavir</b>.</li>
<li><b>Embarazada con hepatitis fulminante tras un viaje</b> → hepatitis E.</li>
<li><b>AST:ALT >2</b> en un bebedor → alcohol. <b>FA alta con GGT normal</b> → hueso.</li>
<li><b>Paracetamol en dosis tóxica</b> → <b>N-acetilcisteína</b>, mejor en las primeras 8 h.</li></ul>
<p class="small muted">Trampa clásica: el periodo de ventana. HBsAg y anti-HBs negativos no descartan hepatitis B: si el anti-HBc IgM es positivo, es una infección aguda. Y en el daño agudo el marcador de función es el INR, no la albúmina (la albúmina tarda semanas en bajar).</p>`,
          check: { q: 'Paciente con ictericia: HBsAg negativo, anti-HBs negativo y anti-HBc IgM positivo. ¿Qué tiene?', opts: ['Hepatitis B en periodo de ventana', 'Nunca ha tenido hepatitis B', 'Hepatitis B crónica sin replicar'], a: 0, why: 'El anti-HBc IgM solo aparece si el virus entró hace poco. El HBsAg ya se fue y el anti-HBs aún no llega: es la ventana de una infección aguda que se está resolviendo.' } }
      ] },

    cirrosis: { title: 'Cirrosis y sus complicaciones desde cero', intro: 'Piensa en el hígado como una aduana en la autopista por donde pasa toda la sangre del intestino. Al terminar vas a poder explicar cada complicación de la cirrosis como tráfico o como aduana que no trabaja, y saber qué se hace en cada urgencia.',
      steps: [
        { h: '1. Una aduana en la autopista', html: `
<p>Toda la sangre que viene del intestino y del bazo viaja por una autopista, la <b>vena porta</b>, y tiene que pasar por una <b>aduana</b>: el hígado. Ahí se revisa la carga (se limpian toxinas como el <b>amoniaco</b>) y se fabrican productos que el cuerpo necesita (<b>albúmina</b>, <b>factores de coagulación</b>).</p>
<p>En la <b>cirrosis</b>, años de daño (alcohol, hígado graso, virus B o C) cambian el tejido normal por <b>cicatriz</b> y nódulos. La aduana se queda con pocas casetas abiertas, y eso causa dos problemas:</p>
<ul><li><b>Tráfico</b>: la sangre se atora antes de la aduana. Es la <b>hipertensión portal</b> → várices, ascitis, bazo grande.</li>
<li><b>Aduana que no trabaja</b>: es la <b>falla hepática</b> → ictericia, sangrado fácil, albúmina baja y confusión por toxinas.</li></ul>
<p>Cada complicación cabe en uno de esos dos problemas.</p>`,
          check: { q: 'Cirrótico con várices esofágicas y bazo grande. ¿De cuál problema vienen?', opts: ['De una infección agregada', 'De la aduana que no fabrica', 'Del tráfico: hipertensión portal'], a: 2, why: 'La sangre atorada antes del hígado busca desvíos (várices) y se estanca en el bazo, que crece. Las dos cosas vienen de la presión alta en la porta, no de la falta de producción.' } },
        { h: '2. El tráfico: hipertensión portal', html: `
<p>Cuando la autopista se atora, pasan tres cosas:</p>
<ul><li><b>Desvíos</b>: la sangre busca caminos alternos por venas pequeñas que no están hechas para tanto flujo. Se hinchan y forman <b>várices</b> en el esófago y el estómago, o la <b>cabeza de medusa</b> alrededor del ombligo. Las várices esofágicas pueden reventar y sangrar mucho.</li>
<li><b>Embotellamiento en el bazo</b>: el bazo desemboca en la porta, así que se llena y crece (<b>esplenomegalia</b>). Un bazo grande atrapa plaquetas: por eso las <b>plaquetas bajas</b> son una pista temprana de cirrosis.</li>
<li><b>Agua que se escurre</b>: la presión empuja líquido fuera de los vasos hacia el abdomen: <b>ascitis</b>. Además el riñón cree que falta volumen y retiene sodio y agua, y la ascitis crece.</li></ul>
<p>Por eso a todo cirrótico se le hace <b>endoscopia</b> al diagnóstico: para encontrar las várices antes de que sangren.</p>`,
          check: { q: 'Paciente bebedor con plaquetas de 85 000 y bazo grande en el ultrasonido. ¿Qué explica mejor las plaquetas bajas?', opts: ['El bazo congestionado las atrapa', 'Se gastan en sangrados ocultos', 'Hay anticuerpos que las destruyen'], a: 0, why: 'La presión alta en la porta congestiona el bazo, que crece y secuestra plaquetas. Plaquetas bajas con bazo grande hacen pensar en hipertensión portal.' } },
        { h: '3. La aduana que no trabaja: falla hepática', html: `
<p>Con pocas casetas funcionando, la aduana deja de hacer sus dos trabajos:</p>
<ul><li><b>No fabrica</b>: baja la <b>albúmina</b> (más edema y ascitis) y bajan los factores de coagulación (sube el <b>INR</b>).</li>
<li><b>No limpia</b>: la <b>bilirrubina</b> se acumula (<b>ictericia</b>), y el <b>amoniaco</b> del intestino pasa sin revisar y llega al cerebro (<b>encefalopatía</b>: confusión y <b>asterixis</b>, el “aleteo” de las manos extendidas). Tampoco elimina bien los estrógenos: <b>arañas vasculares</b>, eritema palmar y ginecomastia.</li></ul>
<p>Para medir qué tan mal está la aduana hay dos escalas:</p>
<ul><li><b>Child-Pugh</b> (bilirrubina, albúmina, INR, ascitis, encefalopatía): A, B o C.</li>
<li><b>MELD</b> (bilirrubina, INR, creatinina, sodio): ordena la lista de <b>trasplante</b>; se refiere con MELD ≥15.</li></ul>
<p class="small muted">Todo cirrótico necesita <b>ultrasonido ± AFP cada 6 meses</b> para buscar hepatocarcinoma.</p>`,
          check: { q: 'Cirrótico que no toma anticoagulantes, con INR de 2.1. ¿Qué te dice ese número?', opts: ['Que tiene várices que están sangrando', 'Que el hígado fabrica pocos factores', 'Que se le acabaron las plaquetas'], a: 1, why: 'Los factores de coagulación se fabrican en el hígado: si el INR sube sin anticoagulante, la aduana ya no produce. Por eso el INR entra en Child-Pugh y en MELD; las plaquetas no lo mueven.' } },
        { h: '4. El agua en el abdomen: ascitis y PBE', html: `
<p>Ante toda <b>ascitis nueva</b>, o un cirrótico con ascitis que se hospitaliza o empeora, haz <b>paracentesis diagnóstica</b> (sacar un poco de líquido con una aguja). Mira dos cosas:</p>
<ul><li><b>GASA</b> (albúmina del suero menos la del líquido): <b>≥1.1</b> = el agua salió por <b>presión</b> (hipertensión portal). Menor de 1.1 = salió por otra causa (cáncer, tuberculosis).</li>
<li><b>Neutrófilos (PMN) ≥250/mm³</b> = <b>peritonitis bacteriana espontánea (PBE)</b>: bacterias del intestino que pasan al líquido. Se trata con <b>cefotaxima o ceftriaxona + albúmina IV</b>; la albúmina protege al riñón.</li></ul>
<p>El tratamiento de la ascitis ataca la retención de sodio: <b>sodio menor de 2 g al día</b> (unos 5 g de sal) y <b>espironolactona + furosemida</b> (proporción 100:40). Si en una paracentesis sacas más de <b>5 L</b>, repón <b>albúmina</b> (6–8 g por litro).</p>`,
          check: { q: 'Cirrótico con ascitis, fiebre y dolor abdominal leve. El líquido tiene 420 PMN/mm³ y crece un solo germen. ¿Qué das?', opts: ['Cirugía urgente por perforación', 'Diuréticos y restricción de sal', 'Ceftriaxona más albúmina IV'], a: 2, why: 'PMN ≥250 con un solo germen es PBE: antibiótico, y albúmina para proteger al riñón. Varios gérmenes, glucosa baja y LDH alta harían pensar en una perforación (peritonitis secundaria).' } },
        { h: '5. Revienta un desvío: sangrado por várices', html: `
<p>Una várice esofágica rota sangra mucho y rápido. Cada paso tiene su lógica:</p>
<ul><li><b>Protege la vía aérea</b> (intubar si hay riesgo de aspiración) y transfunde de forma restrictiva (<b>Hb 7</b>): llenar de más sube la presión en la porta y la várice vuelve a sangrar.</li>
<li><b>Octreotida o terlipresina IV</b>: aprietan las arterias que llevan sangre al intestino; llega menos tráfico a la porta y baja la presión en los desvíos.</li>
<li><b>Ceftriaxona</b> por 7 días: el sangrado facilita que pasen bacterias del intestino; el antibiótico reduce infecciones, resangrado y muerte.</li>
<li><b>Endoscopia en ≤12 h con ligadura</b>: se amarra la várice con una liga.</li></ul>
<p>Si no para: sonda de balón como puente y <b>TIPS</b> (un tubo dentro del hígado que une la porta con las venas de salida: un “libramiento” que se salta la aduana).</p>
<p>Para prevenir: <b>betabloqueador no selectivo</b> (hoy se prefiere <b>carvedilol</b>) o <b>ligaduras</b>.</p>`,
          check: { q: 'Cirrótico con hematemesis, ya con dos vías y líquidos. ¿Qué le das antes de la endoscopia?', opts: ['Plasma hasta corregir el INR', 'Octreotida y ceftriaxona IV', 'Solo IBP IV a dosis altas'], a: 1, why: 'El vasoactivo baja la presión en los desvíos y la ceftriaxona evita las infecciones que hacen resangrar. El IBP no toca la presión portal, y el plasma agrega volumen sin beneficio claro.' } },
        { h: '6. Toxinas en el cerebro y riñones que se apagan', html: `
<p><b>Encefalopatía hepática</b>: el amoniaco del intestino pasa sin revisar y llega al cerebro: somnolencia, confusión, <b>asterixis</b>. Casi siempre hay un <b>desencadenante</b> que aumentó la carga: <b>sangrado digestivo</b> (la sangre es proteína que se vuelve amoniaco), <b>infección</b> (PBE), <b>estreñimiento</b>, deshidratación o sedantes. Búscalo siempre.</p>
<ul><li><b>Lactulosa</b>: atrapa el amoniaco en el colon y lo saca con las heces; la meta es <b>2–3 evacuaciones blandas al día</b>.</li>
<li><b>Rifaximina</b>: antibiótico que baja las bacterias que producen amoniaco; se agrega para que no regrese.</li></ul>
<p><b>Síndrome hepatorrenal</b>: el riñón está sano, pero cree que falta volumen y aprieta sus arterias hasta apagarse. Sospéchalo si la creatinina sube y no mejora tras suspender diuréticos y dar <b>albúmina</b>, sin choque y con sedimento urinario normal. Se trata con <b>terlipresina + albúmina</b>; la cura es el <b>trasplante</b>.</p>`,
          check: { q: 'Cirrótico estable que llega confuso y con asterixis después de 5 días sin evacuar. ¿Qué haces?', opts: ['Lactulosa y buscar otro desencadenante', 'Medir el amonio para confirmar', 'Quitar por completo las proteínas'], a: 0, why: 'Es encefalopatía: el estreñimiento dejó más tiempo al amoniaco en el intestino y la lactulosa lo saca. El amonio en sangre no guía el manejo, y quitar las proteínas empeora la desnutrición.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li><b>Ascitis nueva</b> → <b>paracentesis diagnóstica</b> con GASA y PMN.</li>
<li><b>PMN ≥250</b> en el líquido → PBE → <b>cefotaxima o ceftriaxona + albúmina</b>.</li>
<li><b>Hematemesis en cirrótico</b> → <b>octreotida o terlipresina + ceftriaxona</b> y <b>ligadura en ≤12 h</b>.</li>
<li><b>Confusión + asterixis</b> → encefalopatía → <b>lactulosa</b> y buscar el desencadenante.</li>
<li><b>Creatinina que sube y no responde a albúmina</b>, sedimento normal → hepatorrenal → <b>terlipresina + albúmina</b>.</li></ul>
<p class="small muted">Trampa clásica: PMN ≥250 con varios gérmenes, glucosa baja y LDH alta no es PBE sino una perforación (peritonitis secundaria): TC y cirugía, no solo antibiótico.</p>`,
          check: { q: 'Cirrótico con ascitis a tensión: le sacas 7 L en una paracentesis. ¿Qué le das?', opts: ['Furosemida IV en bolo', 'Solución salina, 2 litros', 'Albúmina IV, 6–8 g por litro'], a: 2, why: 'Al sacar tanto líquido, el volumen dentro de los vasos cae y el riñón puede apagarse. La albúmina retiene el agua dentro de los vasos; la salina agrega sodio que vuelve a convertirse en ascitis.' } }
      ] }
  }
};
