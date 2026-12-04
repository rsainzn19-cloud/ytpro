// “Entiéndelo desde cero” · Alta prioridad, Cardiología y Hematología: insuficiencia cardiaca, taquiarritmias y urgencias oncohematológicas.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check?: { q, opts, a, why } }] }
// Una analogía por tema: la bomba de agua de un edificio (ic), una carretera con caseta de cobro (taqui), una ciudad en guerra (urgonco).
export default {
  facil: {
    ic: { title: 'Insuficiencia cardiaca desde cero', intro: 'Piensa en la bomba de agua de un edificio que ya no alcanza. Al final vas a poder explicar cada síntoma, leer el BNP y el eco, y escoger el tratamiento crónico y el de urgencias.',
      steps: [
        { h: '1. Una bomba que no alcanza', html: `
<p>El corazón es la <b>bomba de agua</b> de un edificio. Su <b>tanque</b> (el ventrículo izquierdo) se llena con la sangre que regresa y la empuja a todos los pisos (los órganos).</p>
<p>En la <b>insuficiencia cardiaca (IC)</b> la bomba ya no mueve lo que el cuerpo necesita. Puede fallar de dos maneras:</p>
<ul><li><b>No empuja</b>: el músculo débil saca poca sangre en cada latido. El porcentaje que saca es la <b>FEVI</b> (fracción de eyección del ventrículo izquierdo). Si es <b>≤40 %</b> es IC con <b>FEVI reducida</b>. Causa #1: el <b>infarto</b>.</li>
<li><b>No se llena</b>: empuja bien, pero el tanque está rígido y le entra poca agua. Si la FEVI es <b>≥50 %</b> es IC con <b>FEVI preservada</b>. Causa #1: la <b>hipertensión</b>, que engruesa y endurece el músculo.</li></ul>
<p class="small muted">Entre 41 y 49 % se llama FEVI levemente reducida.</p>
<p>En los dos casos pasa lo mismo: el agua <b>se regresa</b> por las tuberías (congestión) y <b>no llega</b> bien a los pisos (poca perfusión).</p>`,
          check: { q: 'Hombre de 62 años con un infarto hace 3 años. El eco muestra un ventrículo grande que se contrae poco, FEVI 30 %. ¿Qué tipo de falla tiene?', opts: ['FEVI levemente reducida: empuja algo menos', 'FEVI preservada: el tanque no se llena', 'FEVI reducida: la bomba ya no empuja'], a: 2, why: 'El infarto dejó músculo muerto que no se contrae, así que cada latido saca poca sangre: 30 % es reducida (≤40 %). La levemente reducida va de 41 a 49 %, y la preservada es la del corazón rígido que empuja bien pero se llena mal.' } },
        { h: '2. El agua se regresa: de dónde salen los síntomas', html: `
<p>Si la bomba no saca la sangre, la sangre <b>se estanca en las tuberías que llegan a ella</b>. El síntoma depende del lado que falla:</p>
<ul><li><b>Lado izquierdo</b>: recibe la sangre de los <b>pulmones</b>. Si se atasca, sube la presión en los vasos del pulmón y el líquido se sale a los alvéolos: <b>disnea</b> y <b>estertores</b>. Al acostarse, la sangre de las piernas sube al tórax y todo empeora: <b>ortopnea</b> (necesita varias almohadas para dormir) y <b>disnea paroxística nocturna</b> (despierta ahogándose).</li>
<li><b>Lado derecho</b>: recibe la sangre de <b>todo el cuerpo</b>. Si se atasca, se llenan las venas: <b>ingurgitación yugular</b>, <b>hígado grande</b>, <b>ascitis</b> y <b>edema de piernas</b> (la gravedad jala el líquido hacia abajo).</li></ul>
<p>La causa #1 de falla derecha es la <b>falla izquierda</b>: el agua estancada en el pulmón termina regresando hasta el lado derecho.</p>`,
          check: { q: 'Paciente que despierta ahogado a las 3 de la mañana y ya duerme con tres almohadas. ¿Dónde está estancada la sangre?', opts: ['En el pulmón, porque falla el lado izquierdo', 'En las piernas, porque falla el lado derecho', 'En el hígado, porque falla el lado derecho'], a: 0, why: 'Al acostarse llega más sangre al tórax, y un ventrículo izquierdo que no la saca la deja estancada en el pulmón. El edema de piernas y el hígado grande son del lado derecho y no explican que se ahogue acostado.' } },
        { h: '3. Las alarmas que empeoran todo', html: `
<p>Cuando la bomba saca poca sangre, el cuerpo “cree” que se está deshidratando y prende dos alarmas:</p>
<ul><li>El <b>riñón</b>, porque le llega poca sangre, prende el sistema <b>renina-angiotensina-aldosterona</b>: retiene <b>sal y agua</b> y aprieta las arterias.</li>
<li>Los detectores de presión de las arterias (barorreceptores) prenden el <b>sistema simpático</b> (adrenalina): <b>acelera</b> y fuerza a la bomba.</li></ul>
<p>Por unos días ayudan. A la larga son el problema: más agua para una bomba que no puede con ella (más congestión), tubos más apretados contra los que empujar, y una bomba forzada que se <b>agota y se deforma</b> cada vez más (eso se llama <b>remodelación</b>).</p>
<p>Esta es la idea clave del tratamiento: los fármacos que <b>alargan la vida</b> en la FEVI reducida son los que <b>apagan estas alarmas</b>. El diurético solo saca el agua que ya se juntó.</p>`,
          check: { q: 'Un paciente con IC ya tiene las piernas hinchadas, pero su riñón sigue reteniendo sal y agua. ¿Por qué?', opts: ['El diurético dañó el riñón y ya no filtra', 'Al riñón le llega poca sangre y prende la alarma', 'El hígado grande ya no fabrica la albúmina'], a: 1, why: 'El riñón no mide cuánta agua sobra en el cuerpo, sino cuánta sangre le llega. Con una bomba débil le llega poca, así que retiene sal y agua aunque sobre; por eso bloquear esa alarma ayuda tanto.' } },
        { h: '4. Cómo se confirma: el sensor de presión y el eco', html: `
<p>Cuando la sangre estancada <b>estira</b> las paredes del corazón, el músculo suelta una señal a la sangre: el <b>BNP</b> (péptido natriurético; también se mide el NT-proBNP). Es el <b>sensor de presión</b> del tanque.</p>
<ul><li><b>Alto</b> apoya IC. Fuera de urgencias: BNP >35 o NT-proBNP >125 pg/mL; en urgencias: BNP >100 o NT-proBNP >300. Sube también con la edad y la ERC; baja con la obesidad.</li>
<li>Su verdadera fuerza es cuando sale <b>normal</b>: casi <b>descarta</b> IC (alto valor predictivo negativo). Entonces busca otra causa de la disnea.</li></ul>
<p>El estudio que <b>confirma</b> y separa los tipos es el <b>ecocardiograma</b>: mide la <b>FEVI</b> y revisa válvulas y paredes.</p>
<p>Lo demás busca la causa o lo que la descompensó: ECG (infarto, FA), Rx de tórax (corazón grande, líquido en el pulmón), creatinina, potasio, sodio (el sodio bajo es mal pronóstico), TSH y hierro.</p>`,
          check: { q: 'Mujer de 70 años con disnea de un mes. Su NT-proBNP sale normal. ¿Qué haces?', opts: ['Diagnostico IC preservada e inicio furosemida', 'Diagnostico IC leve y repito el BNP en un mes', 'Busco otra causa: la IC es muy poco probable'], a: 2, why: 'Si el corazón estuviera estirado por sangre estancada, el BNP estaría alto. Un valor normal casi descarta IC, así que la disnea viene de otro lado (pulmón, anemia, etc.).' } },
        { h: '5. Tratamiento crónico: apagar las alarmas', html: `
<p>En la <b>FEVI reducida</b> hay <b>4 pilares</b> que <b>reducen la mortalidad</b>. Se inician pronto, a dosis bajas, y se suben poco a poco:</p>
<ul><li><b>ARNI</b> (sacubitrilo/valsartán) o, si no, un IECA (enalapril) o un ARA (losartán): apaga la angiotensina. Deja 36 h sin IECA antes de iniciar el ARNI (riesgo de angioedema: hinchazón de labios y garganta).</li>
<li><b>Betabloqueador</b> (carvedilol, bisoprolol, metoprolol succinato): apaga la adrenalina; la bomba deja de ir forzada.</li>
<li><b>Antagonista de mineralocorticoides</b> (espironolactona): apaga la aldosterona. Vigila el potasio.</li>
<li><b>iSGLT2</b> (dapagliflozina, empagliflozina): hacen orinar azúcar y sal; sirven con o sin diabetes.</li></ul>
<p>La <b>furosemida</b> saca el agua y quita síntomas, pero <b>no</b> alarga la vida. <b>Evita verapamilo y diltiazem</b>: debilitan más la bomba. Si tras ≥3 meses con todo la FEVI sigue <b>≤35 %</b>: <b>DAI</b> (desfibrilador implantable, que previene la muerte súbita por arritmia).</p>
<p>En la <b>FEVI preservada</b>: iSGLT2, diurético si hay congestión y controlar la presión.</p>`,
          check: { q: 'Hombre con FEVI 30 % que toma enalapril, carvedilol y furosemida. ¿Qué le agregas para que viva más?', opts: ['Espironolactona y dapagliflozina', 'Más furosemida y además digoxina', 'Diltiazem para bajar la frecuencia'], a: 0, why: 'Le faltan dos pilares: el que apaga la aldosterona y el iSGLT2. Furosemida y digoxina solo quitan síntomas, y el diltiazem debilita una bomba que ya está débil.' } },
        { h: '6. La descompensación: ¿húmedo o seco, caliente o frío?', html: `
<p>Cuando la bomba se descompensa (dejó sus fármacos, comió con sal, FA, infarto, infección, AINE), haz dos preguntas junto a la cama:</p>
<ul><li><b>¿Sobra agua?</b> Estertores, edema, yugulares llenas → <b>húmedo</b>. Si no, <b>seco</b>.</li>
<li><b>¿Llega sangre a los pisos?</b> Piel tibia y buena presión → <b>caliente</b>. Piel fría, confusión, poca orina, presión baja → <b>frío</b>.</li></ul>
<p><b>Húmedo y caliente</b> (el más común): sacar agua con <b>furosemida IV</b>; si la sistólica es mayor de 110, agrega <b>nitroglicerina</b>, que abre las venas y descarga al pulmón.</p>
<p><b>Húmedo y frío</b> (choque cardiogénico): la bomba no empuja; necesita un <b>inotrópico</b> (dobutamina), que la hace contraer más, ± norepinefrina.</p>
<p>No <b>inicies</b> betabloqueador en plena descompensación; si ya lo tomaba, se mantiene salvo choque. Oxígeno si la saturación es menor de 90 % y mascarilla con presión (<b>CPAP o BiPAP</b>) si el edema pulmonar la hace trabajar mucho para respirar.</p>`,
          check: { q: 'Paciente con estertores hasta la mitad del tórax, piel tibia y PA 170/100. ¿Qué le das?', opts: ['Dobutamina para que la bomba empuje', 'Furosemida IV más nitroglicerina IV', 'Betabloqueador a dosis plena hoy'], a: 1, why: 'Está húmedo (estertores) y caliente (tibio, presión alta): hay que sacar agua y abrir las venas. La dobutamina es para el paciente frío, y el betabloqueador no se inicia en plena descompensación.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li><b>Los 4 pilares</b> de la FEVI reducida (≤40 %): <b>ARNI</b> (o IECA/ARA), <b>betabloqueador</b>, <b>espironolactona</b> e <b>iSGLT2</b>. Todos reducen la mortalidad.</li>
<li>Fármacos que <b>no</b> reducen la mortalidad: <b>furosemida</b> y digoxina (solo quitan síntomas).</li>
<li>El <b>ecocardiograma</b> confirma y mide la FEVI; un <b>BNP normal</b> casi descarta IC.</li>
<li>FEVI <b>≤35 %</b> tras 3 meses de tratamiento óptimo → <b>DAI</b>; si además hay bloqueo de rama izquierda con QRS ≥150 ms → <b>resincronización</b> (marcapasos que coordina los dos ventrículos).</li>
<li>Edema pulmonar con presión alta → <b>furosemida IV + nitroglicerina</b>. Frío y húmedo → <b>inotrópico</b>.</li></ul>
<p><b>Trampa clásica</b>: dar <b>verapamilo o diltiazem</b> para bajar la frecuencia en la FEVI reducida. Debilitan la bomba; usa betabloqueador o digoxina.</p>` }
      ] },

    taqui: { title: 'Taquiarritmias desde cero', intro: 'Piensa en una carretera con una caseta de cobro. Con 3 preguntas vas a poder nombrar casi cualquier taquicardia y decir qué darle.',
      steps: [
        { h: '1. Una carretera con una caseta de cobro', html: `
<p>Imagina el sistema eléctrico del corazón como una <b>carretera</b> por la que viajan los impulsos, como coches:</p>
<ul><li>Salen del <b>nodo sinusal</b>, arriba en la aurícula derecha. Es la salida que marca el ritmo normal: 60 a 100 por minuto.</li>
<li>Cruzan las aurículas y llegan a la <b>caseta de cobro</b>: el <b>nodo AV</b>. Es el <b>único paso</b> normal hacia los ventrículos, y es <b>lento</b> a propósito: frena el tráfico para que los ventrículos alcancen a llenarse.</li>
<li>Después de la caseta, una <b>autopista rápida</b> (el haz de His y sus ramas) reparte el impulso por los dos ventrículos al mismo tiempo. Por eso el <b>QRS normal es estrecho</b>.</li></ul>
<p>Una <b>taquicardia</b> es más de 100 coches por minuto. Para entender cualquiera vas a hacer <b>3 preguntas</b>: ¿está estable?, ¿el QRS es estrecho o ancho?, ¿el ritmo es regular o irregular?</p>`,
          check: { q: 'Un fármaco vuelve muy lento el nodo AV de un paciente. ¿Qué esperas ver?', opts: ['Los ventrículos laten más despacio', 'Las aurículas dejan de contraerse', 'El QRS se vuelve ancho y raro'], a: 0, why: 'La caseta es el único paso normal hacia los ventrículos: si cobra más lento, pasan menos impulsos y los ventrículos laten más despacio. El QRS sigue estrecho porque después de la caseta la autopista funciona igual.' } },
        { h: '2. Pregunta 1: ¿está estable?', html: `
<p>Si los coches pasan demasiado rápido, el ventrículo <b>no alcanza a llenarse</b> entre un latido y otro: sale poca sangre y baja la presión. Eso es lo primero que miras, antes que el ECG.</p>
<p>Está <b>inestable</b> si la taquicardia le causa <b>hipotensión</b> o choque, <b>alteración del estado mental</b>, <b>dolor de pecho</b> isquémico o <b>insuficiencia cardiaca aguda</b>. Casi siempre la frecuencia pasa de 150.</p>
<ul><li>Inestable con pulso → <b>cardioversión eléctrica sincronizada</b>. “Sincronizada” quiere decir que la descarga cae justo sobre el QRS, para no caer sobre la onda T y provocar una fibrilación ventricular.</li>
<li>Sin pulso (fibrilación ventricular, donde el ventrículo solo tiembla, o taquicardia ventricular sin pulso) → <b>desfibrilación</b>, que es una descarga no sincronizada, y RCP.</li>
<li>Estable → hay tiempo: toma un <b>ECG de 12 derivaciones</b> y busca causas como fiebre, hipovolemia, hipoxia, dolor o hipertiroidismo.</li></ul>`,
          check: { q: 'Hombre con taquicardia a 180, PA 70/40, confundido. ¿Qué haces primero?', opts: ['Adenosina 6 mg IV en bolo rápido', 'ECG de 12 derivaciones y amiodarona', 'Cardioversión eléctrica sincronizada'], a: 2, why: 'La presión baja y la confusión dicen que el corazón ya no se llena ni bombea: no hay tiempo para fármacos ni para clasificar el ritmo. Como tiene pulso, la descarga es sincronizada.' } },
        { h: '3. Pregunta 2: ¿QRS estrecho o ancho?', html: `
<p>El ancho del QRS te dice <b>por dónde viajó</b> el impulso para llegar a los ventrículos:</p>
<ul><li><b>Estrecho</b> (menor de 120 ms): pasó por la caseta y usó la autopista. El problema nace <b>arriba</b> de los ventrículos: es <b>supraventricular</b> (taquicardia sinusal, FA, flutter, reentrada nodal: los ves en los pasos 4 y 5).</li>
<li><b>Ancho</b> (≥120 ms): el impulso viajó por <b>terracería</b>, de célula en célula, despacio. Casi siempre nació <b>en el propio ventrículo</b>: <b>taquicardia ventricular (TV)</b>. Menos veces es supraventricular con un bache en la autopista (bloqueo de rama) o con un atajo (WPW, paso 6).</li></ul>
<p>Regla de seguridad: un QRS ancho y regular es <b>TV hasta demostrar lo contrario</b>, sobre todo si hubo infarto. TV estable → <b>amiodarona IV</b> (o procainamida); inestable → cardioversión sincronizada.</p>`,
          check: { q: 'Hombre de 68 años con infarto previo: taquicardia regular de QRS ancho a 160, PA normal, sin datos de alarma. ¿Qué es y qué le das?', opts: ['TSV; maniobras vagales y adenosina', 'TV estable; amiodarona IV en 10 min', 'Sinusal; solo buscar y tratar la causa'], a: 1, why: 'Un QRS ancho en alguien con un infarto previo es TV mientras no se demuestre otra cosa, y estable se trata con amiodarona. Tratarla como TSV retrasa lo que necesita.' } },
        { h: '4. Pregunta 3: ¿regular o irregular?', html: `
<p>Con QRS estrecho, mira si los coches llegan <b>parejos</b> o <b>a lo loco</b>:</p>
<ul><li><b>Irregular</b>, sin ningún patrón: casi siempre <b>fibrilación auricular (FA)</b> (paso 5).</li>
<li><b>Regular</b> a 150–250 en una persona joven y sana: la más común es la <b>reentrada nodal (TRNAV)</b>. Hay un circuito pequeño, como una <b>glorieta</b>, que da vueltas <b>dentro de la caseta</b>, y cada vuelta manda un latido. La onda P casi no se ve: queda escondida en el QRS.</li>
<li><b>Regular</b> a 150 justos: piensa en <b>flutter 2:1</b>, con ondas en “dientes de sierra”.</li></ul>
<p>Para romper la glorieta hay que <b>cerrar la caseta un instante</b>: primero <b>maniobras vagales</b> (Valsalva modificada: pujar 15 segundos y luego acostarse con las piernas elevadas); si fallan, <b>adenosina 6 mg</b> en bolo rápido con lavado y luego <b>12 mg</b>. La adenosina bloquea el nodo AV unos segundos y el circuito se corta. La curación definitiva es la <b>ablación</b>.</p>`,
          check: { q: 'Mujer de 24 años con palpitaciones de inicio súbito: taquicardia regular de QRS estrecho a 190, PA normal. Fallan las maniobras vagales. ¿Qué sigue?', opts: ['Adenosina 6 mg IV en bolo rápido', 'Amiodarona 150 mg IV en 10 min', 'Anticoagular antes de cualquier cosa'], a: 0, why: 'Es una reentrada nodal: el circuito pasa por el nodo AV, y bloquearlo unos segundos con adenosina lo rompe. La amiodarona es para la TV y la anticoagulación es tema de la FA.' } },
        { h: '5. La FA: caos antes de la caseta', html: `
<p>En la <b>fibrilación auricular</b> las aurículas no laten: <b>tiemblan</b>, con cientos de impulsos desordenados. Todos se amontonan en la caseta y pasan al azar: por eso el pulso es <b>irregularmente irregular</b> y no hay ondas P. Busca la causa: hipertensión, válvulas, alcohol, <b>hipertiroidismo</b> (pide TSH).</p>
<p>Tiene dos peligros, cada uno con su tratamiento:</p>
<ul><li><b>Corazón rápido</b> → <b>control de frecuencia</b>: hacer más estricta la caseta con <b>betabloqueador</b> o diltiazem. Con FEVI reducida: betabloqueador, digoxina o amiodarona, nunca diltiazem ni verapamilo.</li>
<li><b>Sangre estancada</b> en una aurícula que no se contrae → coágulo → <b>embolia cerebral</b>. Calcula el <b>CHA₂DS₂-VASc</b>: ≥2 en hombre o ≥3 en mujer → <b>anticoagular</b>, de preferencia con un <b>anticoagulante oral directo</b> (apixabán, rivaroxabán). <b>Warfarina</b> si hay estenosis mitral moderada-grave o válvula mecánica.</li></ul>
<p>Para regresarla a ritmo normal: si lleva <b>48 h o más</b> (o no se sabe), <b>3 semanas</b> de anticoagulación antes (o eco transesofágico sin coágulo) y <b>4 semanas</b> después.</p>`,
          check: { q: 'Mujer de 72 años, hipertensa, con FA desde hace 5 días, estable. ¿Qué haces?', opts: ['Cardioversión eléctrica hoy mismo', 'Aspirina sola y cita en un mes', 'Controlar frecuencia y anticoagular'], a: 2, why: 'Lleva más de 48 h, así que puede haber un coágulo en la aurícula y cardiovertir sin anticoagular lo mandaría al cerebro. Además su CHA₂DS₂-VASc es 3 (edad, sexo, hipertensión): necesita anticoagulante, no aspirina.' } },
        { h: '6. El atajo y el QT largo: las que no perdonan', html: `
<ul><li><b>Wolff-Parkinson-White (WPW)</b>: hay un <b>atajo sin caseta</b> (una vía accesoria) entre aurícula y ventrículo. En el ECG de base: <b>PR corto</b> y <b>onda delta</b>, porque el ventrículo empieza a activarse antes por el atajo. Si a esta persona le da FA, el caos baja por el atajo sin freno: taquicardia <b>irregular, de QRS ancho y muy rápida</b>. Si cierras la caseta (adenosina, betabloqueador, diltiazem, digoxina), <b>todo</b> se va por el atajo y puede volverse <b>fibrilación ventricular</b>. Se da <b>procainamida</b> o cardioversión; la cura es la ablación del atajo.</li>
<li><b>Torsades de pointes</b>: TV cuyos QRS “se tuercen” cambiando de altura, en alguien con <b>QT largo</b> (macrólidos, quinolonas, haloperidol, ondansetrón, potasio o magnesio bajos). Tratamiento: <b>sulfato de magnesio 2 g IV</b>, corregir el potasio y suspender el fármaco.</li></ul>`,
          check: { q: 'Joven de 22 años con taquicardia irregular de QRS ancho a 260, PA normal. Su ECG previo tenía PR corto y onda delta. ¿Qué le das?', opts: ['Diltiazem IV para frenar el nodo AV', 'Procainamida IV o cardioversión', 'Adenosina 6 mg IV en bolo rápido'], a: 1, why: 'Es una FA que baja por el atajo. Frenar la caseta con diltiazem o adenosina manda todo el caos por el atajo y puede provocar fibrilación ventricular; la procainamida frena el atajo mismo.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Taquicardia <b>inestable</b> con pulso → <b>cardioversión sincronizada</b>; sin pulso → <b>desfibrilación</b>.</li>
<li>Regular de QRS estrecho en mujer joven estable → <b>maniobras vagales → adenosina 6 mg → 12 mg</b>.</li>
<li>QRS ancho y regular → asume <b>TV</b>; estable → <b>amiodarona</b>.</li>
<li>FA: anticoagula con <b>CHA₂DS₂-VASc ≥2 en hombre o ≥3 en mujer</b> (equivale al CHA₂DS₂-VA ≥2 de la guía ESC 2024, que quita el punto por ser mujer), de preferencia con anticoagulante oral directo; <b>warfarina</b> en estenosis mitral o válvula mecánica. Pide <b>TSH</b>.</li>
<li>Torsades de pointes → <b>sulfato de magnesio</b>.</li></ul>
<p><b>Trampa clásica</b>: tratar una FA con WPW (irregular, ancha y muy rápida) con adenosina, betabloqueador, diltiazem o digoxina. Bloquear el nodo puede desencadenar fibrilación ventricular: usa <b>procainamida</b> o cardioversión.</p>` }
      ] },

    urgonco: { title: 'Urgencias oncohematológicas y transfusión desde cero', intro: 'Piensa en el paciente con cáncer como una ciudad en guerra. Al final vas a reconocer las urgencias que no pueden esperar, saber qué hacer en la primera hora y cuándo transfundir.',
      steps: [
        { h: '1. Una ciudad en guerra', html: `
<p>Piensa en el paciente con cáncer como una <b>ciudad en guerra</b>: el tumor es el enemigo que vive adentro y la quimioterapia es el <b>bombardeo</b> contra él. Las urgencias salen de esa guerra por cuatro caminos:</p>
<ul><li><b>La ciudad se queda sin ejército</b>: la quimio también golpea la médula ósea, que fabrica los <b>neutrófilos</b> (los soldados contra las bacterias). Cualquier invasor entra: <b>neutropenia febril</b>.</li>
<li><b>Los escombros de la demolición</b>: si el tumor se destruye muy rápido, su contenido inunda la sangre: <b>síndrome de lisis tumoral</b>.</li>
<li><b>El enemigo aplasta una estructura vital</b>: un tumor en una vértebra aplasta la <b>médula espinal</b>; uno en el tórax aprieta la <b>vena cava superior</b> (cara y brazos hinchados).</li>
<li><b>Los convoyes de suministros</b>: las <b>transfusiones</b>. Se mandan solo cuando hacen falta, porque a veces traen problemas.</li></ul>`,
          check: { q: 'Mujer en quimioterapia por cáncer de mama: 10 días después del ciclo tiene fiebre. ¿Qué es lo primero que temes?', opts: ['Que el tumor se esté destruyendo rápido', 'Que necesite una transfusión de plaquetas', 'Que no tenga neutrófilos contra la infección'], a: 2, why: 'La quimio también bombardea la médula, y una o dos semanas después los neutrófilos están en su punto más bajo. Fiebre en ese momento es infección hasta demostrar lo contrario.' } },
        { h: '2. Neutropenia febril: la ciudad sin soldados', html: `
<p>Se define con dos datos:</p>
<ul><li><b>Neutrófilos menores de 500/µL</b> (o menores de 1000 y bajando).</li>
<li><b>Fiebre ≥38.3 °C</b> una vez, o ≥38.0 °C sostenida una hora.</li></ul>
<p>Sin soldados no hay batalla visible: el <b>pus</b> y la mancha de la neumonía en la placa están hechos de neutrófilos, así que pueden <b>no aparecer</b>. La fiebre puede ser la única pista de una infección que avanza muy rápido.</p>
<p>Por eso tomas <b>hemocultivos</b> (de una vena y de cada lumen del catéter) y das el antibiótico en <b>menos de 60 minutos</b>, sin esperar resultados. Debe cubrir <b>Pseudomonas</b>: <b>cefepime</b>, piperacilina-tazobactam o meropenem. La <b>vancomicina</b> se agrega solo con un motivo concreto: choque, infección del catéter o de la piel, neumonía o estafilococo resistente (MRSA) conocido.</p>
<p>Un puntaje <b>MASCC ≥21</b> marca bajo riesgo: puede irse a casa con antibiótico oral.</p>`,
          check: { q: 'Hombre con leucemia en quimio: 38.6 °C, neutrófilos 200, Rx de tórax normal, sin foco aparente. ¿Qué haces?', opts: ['Hemocultivos y cefepime en menos de 1 h', 'Esperar cultivos porque no hay un foco', 'Iniciar vancomicina sola de inmediato'], a: 0, why: 'Sin neutrófilos no se forma el foco que buscas, así que no ver pus ni infiltrado no tranquiliza. Va un betalactámico que cubra Pseudomonas en la primera hora; la vancomicina sola no cubre los gramnegativos.' } },
        { h: '3. Lisis tumoral: los escombros tapan el drenaje', html: `
<p>Cuando un tumor de <b>crecimiento muy rápido</b> (linfoma de Burkitt, leucemia linfoblástica aguda, leucemia con leucocitos muy altos) se destruye de golpe con el tratamiento, sus células revientan y sueltan su contenido. El riñón, el <b>drenaje</b> de la ciudad, se satura:</p>
<ul><li><b>Potasio alto</b>: estaba dentro de las células → <b>arritmias</b>.</li>
<li><b>Fósforo alto</b>: se pega al calcio → <b>calcio bajo</b> (calambres, convulsiones) y cristales en el riñón.</li>
<li><b>Ácido úrico alto</b>: sale del ADN destruido → cristales que tapan el riñón → <b>lesión renal aguda</b>.</li></ul>
<p>Aparece en los primeros días del tratamiento, así que se <b>previene</b> antes de empezar: mucha <b>hidratación IV</b> (lava el drenaje) + <b>alopurinol</b> (frena la fabricación de ácido úrico). En alto riesgo, <b>rasburicasa</b>, que destruye el ácido úrico ya hecho; está <b>contraindicada en déficit de G6PD</b> porque causa hemólisis. No repongas calcio si no hay síntomas: se pega al fósforo y precipita. Diálisis si el riñón no responde.</p>`,
          check: { q: 'Hombre con linfoma de Burkitt, día 2 de quimio: potasio 6.8, fósforo alto, calcio bajo y creatinina subiendo. ¿Qué pasó?', opts: ['La quimio dañó sus paratiroides', 'El tumor reventó y saturó el riñón', 'Se deshidrató por vómito de la quimio'], a: 1, why: 'Potasio, fósforo y ácido úrico estaban dentro de las células del tumor; al reventar de golpe inundan la sangre, y el calcio baja porque se une al fósforo. Una deshidratación no explica ese patrón con fósforo alto y calcio bajo.' } },
        { h: '4. Compresión medular: el enemigo aplasta el cable principal', html: `
<p>La <b>médula espinal</b> es el cable principal de la ciudad: lleva las órdenes del cerebro a las piernas, la vejiga y el intestino. Los cánceres que viajan al hueso (<b>pulmón, mama, próstata</b>, mieloma, riñón) pueden crecer en una vértebra y aplastarla.</p>
<p>Avisa en orden:</p>
<ul><li>Primero, <b>dolor de espalda nuevo</b>, que suele empeorar acostado o de noche.</li>
<li>Después, <b>debilidad</b> de piernas, un <b>nivel sensitivo</b> (no siente de cierta altura para abajo) y al final <b>retención de orina</b> o incontinencia.</li></ul>
<p>Lo que el paciente conserva al llegar es lo que suele conservar después: si llega caminando, casi siempre sigue caminando. Por eso no se espera:</p>
<ul><li><b>Dexametasona IV</b> de inmediato: desinflama la médula aplastada.</li>
<li><b>Resonancia magnética de toda la columna</b>, urgente: puede haber varios niveles.</li>
<li>Luego <b>radioterapia</b> o <b>cirugía</b> para liberar la médula.</li></ul>`,
          check: { q: 'Hombre con cáncer de próstata y 3 semanas de dolor dorsal nuevo; hoy tropieza y siente las piernas débiles. ¿Qué haces?', opts: ['Analgésico y resonancia en un mes', 'Rx simple de columna y vigilar en casa', 'Dexametasona IV y RM urgente de columna'], a: 2, why: 'Dolor de espalda más debilidad en un cáncer que va al hueso es compresión medular. Cada hora cuenta para no perder la marcha: esteroide ya y RM de toda la columna para planear radioterapia o cirugía.' } },
        { h: '5. Transfusión: mandar convoyes solo cuando hacen falta', html: `
<p>Cada transfusión es un convoy de fuera: ayuda, pero puede traer problemas. Por eso hoy se usan <b>umbrales restrictivos</b>:</p>
<ul><li><b>Eritrocitos</b>: transfunde si la <b>Hb es menor de 7 g/dL</b> en un paciente estable, o <b>menor de 8</b> si tiene cardiopatía o cirugía cardiaca u ortopédica. Da <b>una unidad</b> y reevalúa: cada una sube la Hb cerca de <b>1 g/dL</b>.</li>
<li><b>Plaquetas</b>: profilácticas si son <b>menos de 10 000</b>; menos de 50 000 si sangra o va a cirugía mayor. No se dan en la <b>PTT</b> (púrpura trombocitopénica trombótica) ni en la trombocitopenia por heparina: ahí las plaquetas forman trombos y darlas alimenta el problema.</li>
<li><b>Plasma fresco congelado</b>: sangrado con TP o TTPa alargados más de 1.5 veces.</li>
<li><b>Crioprecipitado</b>: plasma concentrado, rico en <b>fibrinógeno</b> (también trae factor VIII y von Willebrand); se da si el fibrinógeno está bajo (menor de 150 mg/dL) y hay sangrado, como en la CID.</li></ul>`,
          check: { q: 'Mujer de 45 años sin cardiopatía, estable tras una cirugía abdominal: Hb 7.6 g/dL y sin síntomas. ¿Qué haces?', opts: ['No transfundo y la sigo vigilando', 'Transfundo dos unidades juntas', 'Transfundo una unidad de inmediato'], a: 0, why: 'Está estable, sin cardiopatía y por arriba de 7: el convoy no hace falta y solo agrega riesgos. Si lo necesitara, sería una unidad a la vez, revisando después de cada una.' } },
        { h: '6. Cuando el convoy trae problemas', html: `
<p>Ante cualquier reacción transfusional, lo primero es <b>suspender la transfusión</b>. Luego distingue por el tiempo y el órgano:</p>
<ul><li><b>Hemolítica aguda</b> (minutos): sangre de grupo ABO equivocado; los anticuerpos del paciente revientan los eritrocitos que entran. Fiebre, escalofríos, <b>dolor lumbar</b>, hipotensión, <b>orina oscura</b>. Solución salina, revisar la identidad y Coombs directo.</li>
<li><b>Febril no hemolítica</b> (1–6 h): solo fiebre, por citocinas que sueltan los leucocitos del donador. Se previene con productos leucorreducidos (con los leucocitos filtrados).</li>
<li><b>Anafiláctica</b> (hipotensión, broncoespasmo), típica del <b>déficit de IgA</b> → epinefrina; después, productos lavados.</li>
<li>Dos que llenan el pulmón de agua en horas: <b>TRALI</b>, donde anticuerpos del donador dañan el pulmón (edema <b>no cardiogénico</b>, presión normal o baja, sin diurético), y <b>TACO</b>, donde entró <b>demasiado volumen</b> (edema por sobrecarga con <b>hipertensión</b> y BNP alto → <b>diurético</b>).</li></ul>`,
          check: { q: 'Hombre con cardiopatía al que le pasaron 3 unidades rápido: a las 4 h tiene disnea, estertores, PA 180/100 y BNP alto. ¿Qué es?', opts: ['TRALI: anticuerpos dañaron el pulmón', 'TACO: entró más volumen del que aguanta', 'Hemolítica aguda por grupo ABO'], a: 1, why: 'La presión alta y el BNP alto dicen que el corazón está sobrecargado de volumen: es TACO y mejora con diurético. En el TRALI la presión es normal o baja, porque el líquido sale por daño del pulmón y no por exceso de volumen.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Quimio + fiebre + neutrófilos menores de 500 → hemocultivos y <b>cefepime</b> (o piperacilina-tazobactam o meropenem) en <b>menos de 1 hora</b>.</li>
<li>Lisis tumoral: se previene con <b>hidratación + alopurinol</b>; <b>rasburicasa</b> en alto riesgo, <b>nunca con déficit de G6PD</b>.</li>
<li>Cáncer + dolor de espalda nuevo + debilidad → <b>dexametasona IV + RM de toda la columna</b>, urgente.</li>
<li>Eritrocitos con <b>Hb menor de 7</b> (menor de 8 en cardiopatía); plaquetas profilácticas con <b>menos de 10 000</b>.</li>
<li>Edema pulmonar tras transfundir: con hipertensión → <b>TACO</b> (diurético); con presión normal o baja → <b>TRALI</b> (soporte, sin diurético).</li></ul>
<p><b>Trampa clásica</b>: reponer calcio en una lisis tumoral sin síntomas (precipita con el fósforo), dar rasburicasa sin pensar en G6PD o transfundir plaquetas en la PTT.</p>` }
      ] }
  }
};
