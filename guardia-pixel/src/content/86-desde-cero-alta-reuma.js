// “Entiéndelo desde cero” · Reumatología (alta prioridad): artritis reumatoide, gota, lupus eritematoso sistémico.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una analogía por tema: castillo tomado desde adentro (ar) · agua con demasiada azúcar (gota) · policía que confunde a los ciudadanos con ladrones (les).
export default {
  facil: {
    ar: { title: 'Artritis reumatoide desde cero', intro: 'Piensa en cada articulación como un castillo que es invadido desde su propio forro. Al terminar vas a poder reconocer la AR, pedir los estudios correctos y explicar por qué el metotrexato va primero.',
      steps: [
        { h: '1. Un castillo tomado desde adentro', html: `
<p>Imagina cada articulación como un <b>castillo</b>. Por dentro, sus muros están forrados con una tela delgada: la <b>membrana sinovial</b>. Su trabajo es tranquilo: fabrica el líquido que lubrica la articulación.</p>
<p>En la <b>artritis reumatoide (AR)</b> el sistema inmune manda <b>tropas</b> a ese forro como si ahí hubiera un enemigo. El forro se inflama (<b>sinovitis</b>), se engrosa y se convierte en un tejido invasor llamado <b>pannus</b>.</p>
<p>El pannus no se queda quieto: <b>excava</b> el cartílago y el hueso de los bordes. Esos agujeros son las <b>erosiones</b>, y ya no se reparan.</p>
<p>Lo ataca en <b>muchos castillos a la vez</b> y de los <b>dos lados</b> del cuerpo: es una <b>poliartritis simétrica</b> y crónica. Toda la AR se entiende así: tropas en el forro, forro que crece, hueso que se come.</p>`,
          check: { q: '¿Qué es lo que termina destruyendo el hueso en la AR?', opts: ['El desgaste por usar mucho la articulación', 'El cartílago que se seca con la edad', 'El forro sinovial que crece y lo excava'], a: 2, why: 'La AR es inflamatoria: el forro tomado por las tropas se vuelve pannus y erosiona. El desgaste por uso es la osteoartritis, otra enfermedad.' } },
        { h: '2. Por qué llegan las tropas y por qué hay prisa', html: `
<p>Las tropas llegan por una <b>confusión del sistema inmune</b>. Algunas proteínas propias se modifican (se “citrulinan”; el <b>tabaco</b> lo favorece) y el cuerpo fabrica anticuerpos contra ellas. Esos anticuerpos son como <b>carteles de “se busca”</b> contra algo que es nuestro.</p>
<p>Ya en el forro, las tropas se llaman entre sí con <b>mensajeros</b>: los más importantes son el <b>TNF</b> y la <b>IL-6</b>. Cada mensajero llama a más tropas y la inflamación se alimenta sola.</p>
<p>Los mensajeros también salen a la sangre. Por eso la AR <b>no es solo de las manos</b>: da cansancio, febrícula, anemia y daña otros órganos.</p>
<p>Lo más importante: las erosiones pueden aparecer <b>desde los primeros meses</b>. Cada mes sin tratamiento es hueso perdido para siempre. Por eso, en la AR, <b>el tiempo es articulación</b>.</p>`,
          check: { q: 'Una paciente con AR de 2 meses pregunta si puede esperar un año para empezar tratamiento. ¿Qué le explicas?', opts: ['El daño al hueso empieza pronto y no se repara', 'Puede esperar porque las erosiones tardan décadas', 'Puede esperar si los AINE le quitan el dolor'], a: 0, why: 'Las erosiones pueden aparecer desde los primeros meses y son permanentes. Quitar el dolor con AINE no saca a las tropas del forro.' } },
        { h: '3. Lo que siente la paciente y por qué', html: `
<p>La típica es una <b>mujer de 30 a 50 años</b>. Cada síntoma sale del forro inflamado:</p>
<ul><li><b>Articulaciones pequeñas de las manos y pies</b>, de los dos lados: <b>MCF</b> (nudillos), <b>IFP</b> (las del medio de los dedos), <b>muñecas</b> y <b>MTF</b> (la base de los dedos del pie). <b>Respeta las IFD</b>, las de la punta.</li>
<li><b>Rigidez matutina de más de 1 hora</b>: en reposo el líquido inflamatorio se acumula; al moverse se “exprime” y mejora. En la osteoartritis dura menos de 30 minutos.</li>
<li>Con los años el pannus afloja tendones y ligamentos: <b>cuello de cisne</b>, <b>ojal</b> y <b>desviación cubital</b>.</li>
<li>En la AR de años puede tomar el castillo del cuello: la unión <b>C1–C2</b> se afloja. Antes de intubar, pide Rx cervical en flexión y extensión.</li></ul>
<p>Fuera de la articulación: <b>nódulos</b> bajo la piel, enfermedad del pulmón (intersticial), ojo seco y <b>Felty</b> (AR + bazo grande + neutrófilos bajos). La principal causa de muerte es <b>cardiovascular</b>.</p>`,
          check: { q: 'Mujer de 40 años con dolor en nudillos y muñecas de ambos lados y rigidez de 2 horas al despertar. ¿Qué la explica mejor?', opts: ['Desgaste del cartílago por la edad', 'Inflamación del forro sinovial', 'Cristales dentro de la articulación'], a: 1, why: 'Articulaciones pequeñas, de los dos lados, con rigidez de más de 1 hora es inflamación sinovial: AR. El desgaste da rigidez corta y prefiere las IFD.' } },
        { h: '4. Los estudios: buscar los carteles y medir el daño', html: `
<ul><li><b>Factor reumatoide (FR)</b>: un anticuerpo que sale en ~70% de las AR. Es <b>sensible pero poco específico</b>: también sale en adultos mayores sanos, hepatitis C y endocarditis.</li>
<li><b>Anti-CCP</b>: el anticuerpo contra las proteínas citrulinadas, el “cartel de se busca” del paso 2. <b>Especificidad mayor de 95%</b>: casi nunca sale en quien no tiene AR. Es la prueba <b>más específica</b> y además avisa que la AR será más agresiva.</li>
<li><b>VSG y PCR</b> altas: el hígado las fabrica cuando le llegan los mensajeros (sobre todo la IL-6). Miden <b>cuánta</b> inflamación hay, no qué la causa.</li>
<li><b>Rx de manos y pies</b>: hueso más claro junto a la articulación (<b>osteopenia yuxtaarticular</b>) y <b>erosiones en los bordes</b>, donde muerde el pannus.</li></ul>
<p>Para clasificarla se suman puntos (ACR/EULAR 2010, <b>6 o más de 10</b>): cuántas articulaciones, serología, VSG o PCR y <b>duración de 6 semanas o más</b>. La duración importa porque virus como el <b>parvovirus B19</b> imitan la AR pero se quitan en semanas.</p>`,
          check: { q: 'Hombre de 75 años sin síntomas articulares con factor reumatoide positivo. ¿Qué concluyes?', opts: ['Tiene AR y debe iniciar metotrexato', 'Necesita biopsia sinovial urgente', 'El FR solo no basta para decir AR'], a: 2, why: 'El FR es poco específico y aparece en personas mayores sanas o con hepatitis C. Sin sinovitis no hay AR; el anti-CCP es el que da especificidad.' } },
        { h: '5. El tratamiento: sacar a las tropas', html: `
<p>La meta es <b>remisión</b> o baja actividad, y se empieza <b>en cuanto se diagnostica</b>. A los fármacos que frenan el daño se les llama <b>FAME</b>.</p>
<ul><li><b>Metotrexato</b> es el primero. Frena a las tropas y apaga la inflamación. Va <b>una vez a la semana</b> con <b>ácido fólico</b>. Vigila biometría, hígado y riñón. Daña al feto: se suspende antes de buscar embarazo.</li>
<li><b>Prednisona</b> a dosis baja solo como <b>puente</b> mientras el metotrexato hace efecto, y por poco tiempo.</li>
<li>Los <b>AINE</b> quitan dolor pero <b>no frenan las erosiones</b>.</li>
<li>Si en <b>3 a 6 meses</b> no llega a la meta: se agrega un <b>biológico</b> que corta un mensajero (anti-TNF como adalimumab, o tocilizumab, que bloquea el receptor de la IL-6) o un <b>inhibidor de JAK</b> (pastilla que corta la señal de esos mensajeros dentro de la célula).</li></ul>
<p>El TNF también mantiene encerrada a la <b>tuberculosis</b> dormida. Por eso, <b>antes de un biológico</b> se busca TB latente (IGRA en sangre o PPD en la piel) y hepatitis B.</p>`,
          check: { q: 'Paciente con AR que va a iniciar adalimumab. ¿Qué estudio es obligatorio antes?', opts: ['Buscar tuberculosis latente con IGRA o PPD', 'Repetir el anti-CCP para confirmar la AR', 'Una Rx de tórax solo si tiene tos o fiebre'], a: 0, why: 'El anti-TNF quita el mensajero que mantiene encerrada a la TB dormida y puede reactivarla. Por eso se busca antes, aunque no haya síntomas.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Poliartritis simétrica de MCF, IFP y muñecas, más de 6 semanas, rigidez de más de 1 hora → <b>AR</b>. Pide FR, anti-CCP, VSG/PCR y Rx de manos y pies.</li>
<li>Prueba <b>más específica</b> → <b>anti-CCP</b>.</li>
<li>Tratamiento inicial → <b>metotrexato semanal + ácido fólico</b>. “Solo AINE” o “esperar” es incorrecto.</li>
<li>Tos seca y vidrio despulido en los primeros meses de metotrexato → <b>neumonitis por metotrexato</b>.</li>
<li>Antes de anti-TNF → <b>IGRA/PPD y hepatitis B</b>. Con insuficiencia cardiaca NYHA III–IV → biológico que <b>no</b> sea anti-TNF.</li></ul>
<p><b>La trampa clásica</b>: el metotrexato es <b>semanal</b>. Tomarlo <b>diario</b> da pancitopenia y úlceras en la boca, y puede matar; se rescata con <b>leucovorina</b>.</p>`,
          check: { q: 'Paciente con AR que por error tomó metotrexato diario y llega con úlceras orales y pancitopenia. ¿Qué das?', opts: ['Ácido fólico oral y observar', 'Leucovorina como rescate', 'Prednisona en dosis alta'], a: 1, why: 'La leucovorina es ácido folínico ya activo: rodea el bloqueo del metotrexato y rescata a la médula. El ácido fólico común no alcanza en una intoxicación.' } }
      ] },

    gota: { title: 'Gota desde cero', intro: 'Piensa en la sangre como un vaso de agua con azúcar disuelta. Al terminar vas a poder explicar por qué duele el dedo gordo, cómo se confirma con los cristales y qué dar en el ataque y después.',
      steps: [
        { h: '1. Agua con demasiada azúcar', html: `
<p>Si le echas azúcar a un vaso de agua, se disuelve. Pero hay un límite: pasado ese punto, el azúcar que sobra ya no se disuelve y se junta en el fondo como <b>cristales</b>. Y en agua <b>fría</b> se forman todavía más fácil.</p>
<p>En tu sangre, el “azúcar” es el <b>urato</b> (ácido úrico), un desecho de las <b>purinas</b>, piezas del ADN y del ARN que vienen de tus células y de la comida. El límite es <b>6.8 mg/dL</b>: arriba de eso el urato forma <b>cristales en aguja</b> que se depositan en las articulaciones.</p>
<p>Prefieren las partes <b>frías</b> del cuerpo, como el <b>dedo gordo del pie</b>. La <b>gota</b> es eso: urato que se pasó del límite, cristales guardados por años y, de vez en cuando, un <b>ataque</b> de inflamación contra ellos.</p>`,
          check: { q: 'Un hombre tiene el urato en 9 mg/dL desde hace años. ¿Por qué el primer ataque fue en el dedo gordo del pie?', opts: ['Porque ahí hay más líquido sinovial', 'Porque el dedo gordo filtra el urato', 'Porque es de las zonas más frías'], a: 2, why: 'El urato cristaliza más fácil cuando baja la temperatura, y el pie es de lo más frío del cuerpo. Por eso la podagra es la presentación típica.' } },
        { h: '2. Por qué sube el urato: la llave y la coladera', html: `
<p>El nivel de urato depende de cuánto entra al vaso (la <b>llave</b>) y cuánto sale (la <b>coladera</b>, que es el <b>riñón</b>).</p>
<ul><li>En <b>~90%</b> de los pacientes la coladera está estrecha: el riñón <b>elimina poco</b> urato. Lo empeoran la <b>enfermedad renal crónica</b>, los <b>diuréticos</b> (tiazidas y de asa), la <b>aspirina a dosis baja</b>, el alcohol y la obesidad.</li>
<li>En <b>~10%</b> la llave está muy abierta: se <b>produce de más</b>, como en la lisis tumoral o los cánceres de la sangre, donde mueren muchas células y sueltan sus purinas.</li></ul>
<p>La comida suma: <b>cerveza</b>, carnes rojas, mariscos y <b>refrescos con fructosa</b>.</p>
<p>Ojo: tener el urato alto <b>sin ataques ni tofos</b> (hiperuricemia asintomática) <b>no se trata con fármacos</b>. Mucha gente vive así sin gota.</p>`,
          check: { q: 'Hombre hipertenso con gota nueva que toma hidroclorotiazida. ¿Qué explica mejor su urato alto?', opts: ['El riñón elimina menos urato por el diurético', 'El diurético hace que produzca más purinas', 'La hipertensión destruye células y suelta urato'], a: 0, why: 'Las tiazidas estrechan la coladera: el riñón retiene urato. Eliminar poco es el mecanismo más común de urato alto; por eso conviene cambiar la tiazida (por ejemplo, por losartán) si se puede.' } },
        { h: '3. El ataque: los cristales encienden la alarma', html: `
<p>Los cristales pueden estar guardados años sin molestar. El ataque empieza cuando algunos <b>se sueltan</b> dentro de la articulación. Pasa cuando el urato <b>cambia de golpe</b>, hacia arriba o hacia abajo: una borrachera, deshidratación, una cirugía o incluso <b>empezar alopurinol</b>.</p>
<p>Las células defensoras (<b>macrófagos</b>) se comen los cristales, los confunden con un invasor y prenden una alarma interna llamada <b>inflamasoma</b>. La alarma suelta <b>IL-1</b>, que llama a miles de <b>neutrófilos</b>.</p>
<p>Por eso el ataque es tan intenso: una sola articulación <b>roja, caliente, hinchada</b> y tan dolorosa que no tolera ni la sábana, típicamente de <b>noche</b>. Al dedo gordo se le llama <b>podagra</b>.</p>
<p>Con los años, los cristales acumulados forman bolitas bajo la piel: los <b>tofos</b> (oreja, codo, tendón de Aquiles).</p>`,
          check: { q: '¿Por qué un paciente con gota puede tener un ataque justo al empezar a bajar su urato?', opts: ['Porque el fármaco forma cristales nuevos', 'Porque los cristales se sueltan al cambiar el nivel', 'Porque el urato bajo es tóxico para la articulación'], a: 1, why: 'Cualquier cambio brusco del urato desprende cristales guardados y los macrófagos los atacan. Por eso al iniciar alopurinol se da profilaxis.' } },
        { h: '4. Cómo se confirma: ver los cristales', html: `
<p>La prueba que confirma es la <b>artrocentesis</b>: sacar líquido de la articulación y verlo con un microscopio de <b>luz polarizada</b>.</p>
<ul><li><b>Gota</b>: cristales en <b>aguja</b>, con <b>birrefringencia negativa</b>. Birrefringencia es el color con que brilla el cristal bajo esa luz: estos se ven <b>amarillos</b> cuando están paralelos al eje del compensador.</li>
<li><b>Pseudogota</b> (pirofosfato de calcio, CPPD): cristales <b>romboides</b>, birrefringencia <b>positiva débil</b> (azules). Adulto mayor, rodilla o muñeca, cartílago calcificado en la Rx.</li></ul>
<p>Siempre pide también <b>Gram y cultivo</b>: una articulación infectada se ve igual y las dos cosas pueden estar juntas.</p>
<p>El <b>ácido úrico en sangre puede salir normal durante el ataque</b>: la inflamación hace que el riñón elimine más urato esos días. Un urato normal <b>no descarta</b> gota.</p>`,
          check: { q: 'Hombre con podagra de 12 horas y ácido úrico sérico de 5.9 mg/dL. ¿Qué haces?', opts: ['Artrocentesis para buscar cristales y cultivar', 'Descartar gota porque el urato es normal', 'Esperar a repetir el urato en un mes'], a: 0, why: 'Durante el ataque el urato puede salir normal. El diagnóstico se hace viendo los cristales, y el cultivo descarta infección.' } },
        { h: '5. Apagar el incendio', html: `
<p>En el ataque no buscas bajar el urato: buscas <b>apagar la inflamación</b>, idealmente en las <b>primeras 24 horas</b>. Hay 3 extintores y eliges según el paciente:</p>
<ul><li><b>Colchicina a dosis baja</b>: frena a los neutrófilos para que no lleguen al fuego. Se ajusta en enfermedad renal y <b>no se da con claritromicina</b> (se acumula y es tóxica).</li>
<li><b>AINE a dosis plenas</b> (naproxeno, indometacina). Evítalos en enfermedad renal, úlcera, insuficiencia cardiaca o anticoagulación.</li>
<li><b>Glucocorticoides</b> (prednisona 30 a 40 mg al día por 5 días, o una inyección en la articulación si ya descartaste infección): el extintor para quien <b>no puede</b> recibir los otros dos, por ejemplo con enfermedad renal.</li></ul>
<p>Si el paciente <b>ya toma alopurinol</b>, <b>no lo suspendas</b>: cambiar el nivel de urato suelta más cristales y empeora el ataque.</p>`,
          check: { q: 'Paciente con ataque de gota, enfermedad renal crónica avanzada y úlcera péptica activa. ¿Qué extintor usas?', opts: ['Naproxeno a dosis plenas', 'Colchicina a la dosis habitual', 'Prednisona por unos 5 días'], a: 2, why: 'El AINE daña riñón y estómago, y la colchicina se acumula si el riñón falla. El glucocorticoide apaga la inflamación sin esos riesgos.' } },
        { h: '6. Vaciar el azúcar del vaso: bajar el urato', html: `
<p>Apagar el ataque no quita los cristales. Para que se <b>disuelvan</b>, el urato debe quedar <b>debajo del límite</b> por meses: la meta es <b>menor de 6 mg/dL</b> (menor de 5 si hay tofos, según EULAR).</p>
<p>Se indica con <b>1 tofo o más</b>, <b>daño en la Rx</b> o <b>2 ataques o más al año</b>.</p>
<ul><li><b>Alopurinol</b>: de primera línea, incluso en enfermedad renal. Cierra la llave: bloquea la <b>xantina oxidasa</b>, la enzima que fabrica el urato. Se empieza con <b>dosis baja</b> (100 mg o menos) y se sube poco a poco hasta la meta.</li>
<li>Al disolverse, los cristales se sueltan y provocan ataques. Por eso se da <b>profilaxis</b> con colchicina (o AINE o prednisona baja) <b>3 a 6 meses</b>.</li>
<li><b>Febuxostat</b> hace lo mismo, pero se evita si hay enfermedad cardiovascular.</li></ul>
<p class="small muted">En personas de origen coreano, chino han o tailandés, y en afrodescendientes, se busca <b>HLA-B*58:01</b> antes del alopurinol: predice reacciones graves de la piel.</p>`,
          check: { q: 'Hombre con 3 ataques de gota este año, sin tratamiento de fondo. ¿Qué plan es el correcto?', opts: ['Alopurinol en dosis alta desde el primer día', 'Alopurinol en dosis baja más colchicina diaria', 'Solo colchicina diaria, sin bajar el urato'], a: 1, why: 'Con 2 ataques o más al año hay que bajar el urato. Se sube despacio y con profilaxis porque los cristales que se disuelven provocan ataques.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Monoartritis aguda del dedo gordo, nocturna, tras alcohol o carne → <b>artrocentesis</b>: cristales + Gram y cultivo.</li>
<li>Urato normal durante el ataque → <b>no descarta</b> gota: manda el cristal.</li>
<li><b>Agujas con birrefringencia negativa</b> = gota · <b>romboides positivos</b> con condrocalcinosis en adulto mayor = <b>pseudogota</b>.</li>
<li>Ataque con enfermedad renal o úlcera → <b>glucocorticoide</b>. Con claritromicina → <b>no colchicina</b>.</li>
<li>Tofo o 2 ataques o más al año → <b>alopurinol</b> en dosis baja, subiendo hasta urato <b>menor de 6</b>, con profilaxis <b>3 a 6 meses</b>.</li>
<li>Urato alto sin ataques → <b>no se trata con fármacos</b>. Gota con infarto previo → <b>evita febuxostat</b>.</li></ul>
<p><b>La trampa clásica</b>: <b>suspender el alopurinol durante un ataque</b>. Se sigue igual; suspenderlo mueve el urato y provoca más ataques.</p>`,
          check: { q: 'Paciente que toma alopurinol desde hace un año llega con un ataque de podagra. ¿Qué haces con el alopurinol?', opts: ['Lo continúas y tratas el ataque aparte', 'Lo suspendes hasta que pase el ataque', 'Lo cambias por febuxostat de inmediato'], a: 0, why: 'Suspenderlo cambia el nivel de urato y suelta más cristales. Se mantiene la misma dosis y el ataque se apaga con colchicina, AINE o esteroide.' } }
      ] },

    les: { title: 'Lupus eritematoso sistémico desde cero', intro: 'Piensa en el lupus como una policía que fabrica órdenes de arresto contra los propios ciudadanos. Al terminar vas a poder explicar por qué daña tantos órganos, leer los anticuerpos y elegir el tratamiento, incluido el del síndrome antifosfolípidos.',
      steps: [
        { h: '1. Una policía que arresta a los ciudadanos', html: `
<p>Tu sistema inmune es la <b>policía</b> del cuerpo. Sus <b>anticuerpos</b> son órdenes de arresto: se pegan a lo que reconocen como ladrón.</p>
<p>En el <b>lupus eritematoso sistémico (LES)</b> la policía se confunde y hace órdenes de arresto contra algo nuestro: lo que hay dentro del <b>núcleo</b> de las células, como el <b>ADN</b>. Por eso se llaman <b>anticuerpos antinucleares (ANA)</b>.</p>
<p>Cuando la orden atrapa a su blanco, se forma un <b>bulto</b>: anticuerpo + blanco = <b>inmunocomplejo</b>. Esos bultos viajan por la sangre y se <b>atoran en los vasos más finos</b> del cuerpo: riñón, piel, articulaciones y las capas que cubren pulmón y corazón.</p>
<p>Donde se atoran llaman a los refuerzos, el <b>complemento</b>, y ahí se inflama. Otras órdenes arrestan directo a las <b>células de la sangre</b> y las destruyen. Por eso el lupus puede dañar <b>casi cualquier órgano</b>.</p>`,
          check: { q: '¿Por qué una misma paciente con lupus puede tener a la vez artritis, proteinuria y pleuritis?', opts: ['Porque tiene tres enfermedades distintas a la vez', 'Porque los bultos se atoran en varios órganos', 'Porque los esteroides dañan esos tres órganos'], a: 1, why: 'Los bultos de anticuerpo y blanco circulan y se atoran en vasos finos de varios órganos: articulación, riñón y pleura. Una sola causa, muchos sitios.' } },
        { h: '2. Quién se enferma y qué lo prende', html: `
<p>La paciente típica es una <b>mujer en edad fértil</b>: por cada hombre hay unas 9 mujeres, en parte porque los <b>estrógenos</b> estimulan a la policía. Es más grave en <b>hispanas</b> y afrodescendientes.</p>
<p>Lo que prende un brote:</p>
<ul><li><b>Sol (luz UV)</b>: quema células de la piel y deja su núcleo al aire. La policía encuentra más blanco, hace más órdenes y viene un brote. Por eso la <b>fotosensibilidad</b> y la <b>fotoprotección</b>.</li>
<li><b>Infecciones</b> y cambios hormonales.</li></ul>
<p>Hay un lupus que no viene de la paciente sino de un <b>fármaco</b>: <b>hidralazina</b>, procainamida, isoniazida o anti-TNF. Aquí la orden de arresto es contra las <b>histonas</b> (<b>antihistona</b>), casi nunca daña riñón ni cerebro y <b>se quita al suspender</b> el fármaco.</p>`,
          check: { q: 'Hombre de 65 años con hidralazina desde hace un año, con artritis, pleuritis y ANA positivos, riñón normal. ¿Qué es lo más probable?', opts: ['Lupus sistémico grave de inicio tardío', 'Artritis reumatoide con serositis', 'Lupus por fármaco, con antihistona positivos'], a: 2, why: 'Hombre mayor, hidralazina y riñón respetado apuntan a lupus por fármaco. Se confirma con antihistona y mejora al suspender la hidralazina.' } },
        { h: '3. Lo que le pasa a la paciente y por qué', html: `
<ul><li><b>Piel</b>: el <b>eritema malar</b> en alas de mariposa, que <b>respeta los surcos de la nariz a la boca</b> y empeora con el sol; <b>úlceras en la boca que no duelen</b>; caída de pelo.</li>
<li><b>Articulaciones</b>: artritis de manos parecida a la AR, pero <b>no erosiva</b>. Aquí no hay pannus que excave hueso; si se deforman los dedos, se pueden enderezar con la mano (<b>Jaccoud</b>).</li>
<li><b>Serosas</b> (las capas que envuelven pulmón y corazón): <b>pleuritis</b> y <b>pericarditis</b>, la manifestación cardiaca más común.</li>
<li><b>Sangre</b>: órdenes de arresto contra las células → <b>anemia hemolítica con Coombs positivo</b>, leucocitos y <b>linfocitos bajos</b>, plaquetas bajas.</li>
<li><b>Riñón</b>: los bultos se atoran en el glomérulo → <b>proteinuria</b>, hematuria con <b>cilindros de eritrocitos</b>. Es lo que más define el pronóstico.</li>
<li>También fiebre, cansancio, convulsiones o psicosis.</li></ul>`,
          check: { q: 'Mujer de 24 años con lupus y examen general de orina con proteínas y cilindros de eritrocitos. ¿Qué está pasando?', opts: ['Inmunocomplejos atorados en el glomérulo', 'Una infección urinaria por los esteroides', 'Daño del riñón por los AINE de la artritis'], a: 0, why: 'Los cilindros de eritrocitos indican inflamación del glomérulo, el filtro donde se atoran los bultos. Es nefritis lúpica y se estudia con biopsia.' } },
        { h: '4. Los estudios: quién entra, quién confirma, quién mide', html: `
<ul><li><b>ANA</b>: es la <b>puerta de entrada</b>. Sale en ~98% de los lupus: si es <b>negativo</b>, casi lo descarta. Pero también sale en gente sana a <b>título bajo</b> (solo aparece con la muestra poco diluida, como 1:40 o 1:80): <b>positivo solo no confirma</b>. Para clasificar se pide <b>1:80 o más</b>.</li>
<li><b>Anti-DNAdc</b> (contra el ADN de doble cadena): específico; <b>sube cuando la enfermedad se activa</b> y se asocia a <b>nefritis</b>.</li>
<li><b>Anti-Sm</b>: el <b>más específico</b>, aunque pocas pacientes lo tienen.</li>
<li><b>Complemento (C3 y C4) bajo</b>: los refuerzos se <b>gastan</b> donde se atoran los bultos. Más bajo = más actividad.</li>
<li><b>VSG alta con PCR normal</b>. Si la PCR sube mucho, piensa en <b>infección</b> o serositis.</li></ul>
<p class="small muted">Anti-Ro en la madre: cruza la placenta y causa <b>bloqueo AV congénito</b> en el bebé.</p>`,
          check: { q: 'Paciente con lupus conocido: en el brote actual su anti-DNAdc subió y el C3 y C4 bajaron. ¿Qué te dicen esos dos datos?', opts: ['Que hay una infección agregada', 'Que la enfermedad está activa', 'Que es lupus inducido por fármacos'], a: 1, why: 'Más órdenes contra el ADN y refuerzos gastados significan muchos inmunocomplejos atorándose: actividad. La infección sube mucho la PCR, no estos dos.' } },
        { h: '5. El tratamiento: calmar a la policía', html: `
<ul><li><b>Hidroxicloroquina a todas</b>, salvo contraindicación: calma a la policía, reduce <b>brotes, daño, trombosis y mortalidad</b>. Requiere <b>fondo de ojo</b> al inicio y cada año desde los 5 años de uso.</li>
<li><b>Glucocorticoides</b> para apagar brotes, pero a la <b>menor dosis y menor tiempo</b> (meta: 5 mg/día de prednisona o menos).</li>
<li>Para bajar el esteroide: <b>azatioprina</b> (se puede en el embarazo), <b>micofenolato</b>, metotrexato; y biológicos como <b>belimumab</b> o <b>anifrolumab</b>.</li>
<li>Fotoprotección y vacunas inactivadas.</li></ul>
<p><b>Nefritis lúpica</b>: biopsia si la proteinuria es de <b>0.5 g/día o más</b> o el sedimento está activo. Las clases <b>III y IV</b> (proliferativas) son las graves: pulsos de <b>metilprednisolona + micofenolato o ciclofosfamida</b>, a veces con belimumab o voclosporina, más IECA o ARA II.</p>`,
          check: { q: 'Mujer con lupus leve, solo artritis y eritema malar, ya controlada. ¿Qué fármaco debe seguir tomando aunque esté bien?', opts: ['Ciclofosfamida mensual', 'Prednisona en dosis alta', 'Hidroxicloroquina diaria'], a: 2, why: 'La hidroxicloroquina se mantiene en todas porque previene brotes, trombosis y muerte. La ciclofosfamida es para nefritis grave y el esteroide alto daña con el tiempo.' } },
        { h: '6. Antifosfolípidos: órdenes que tapan las tuberías', html: `
<p>A veces la policía hace órdenes contra proteínas que se pegan a los <b>fosfolípidos</b>, las grasas de las membranas. Esos anticuerpos hacen la sangre <b>pegajosa</b>: forman coágulos dentro de las tuberías. Es el <b>síndrome antifosfolípidos (SAF)</b>; puede ir con lupus o solo.</p>
<p>Da <b>trombosis venosas o arteriales</b> y <b>pérdidas del embarazo</b>, porque se tapan los vasos de la placenta.</p>
<p>Se confirma con alguno de estos, <b>positivo 2 veces con 12 semanas o más de diferencia</b>: <b>anticoagulante lúpico</b>, <b>anticardiolipinas</b>, <b>anti-β2 glicoproteína I</b>. Ojo con la paradoja: el anticoagulante lúpico <b>alarga el TTPa en el tubo</b>, pero en el cuerpo <b>da trombosis</b>. Si los 3 son positivos (<b>triple positivo</b>), el riesgo es mayor.</p>
<p>Tratamiento de la trombosis: <b>warfarina con INR 2–3</b>, sin fecha de fin. En triple positivos o trombosis arterial, <b>no anticoagulantes directos</b> (rivaroxabán): fallan más. En el <b>embarazo</b>: <b>heparina de bajo peso + aspirina</b> (la warfarina daña al feto).</p>`,
          check: { q: 'Paciente con SAF triple positivo y una trombosis venosa profunda. ¿Qué anticoagulante a largo plazo?', opts: ['Warfarina con INR 2–3', 'Rivaroxabán a dosis plena', 'Aspirina sola en dosis baja'], a: 0, why: 'En el SAF triple positivo los anticoagulantes directos dan más trombosis que la warfarina. La aspirina sola no basta para una trombosis venosa.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Mujer joven con eritema malar, artritis, citopenias y proteinuria → <b>ANA y anti-DNAdc</b>; con proteinuria de 0.5 g/día o más, <b>biopsia renal</b>.</li>
<li>Anticuerpo <b>más específico</b> → <b>anti-Sm</b>. El que sigue la actividad → <b>anti-DNAdc</b> (con el complemento bajo).</li>
<li>Lupus por hidralazina → <b>antihistona</b>; se suspende el fármaco.</li>
<li>Recién nacido con bloqueo AV completo → madre con <b>anti-Ro</b>.</li>
<li><b>Hidroxicloroquina a todas</b>. SAF con trombosis → <b>warfarina</b>; SAF en el embarazo → <b>heparina de bajo peso + aspirina</b>.</li></ul>
<p><b>La trampa clásica</b>: un <b>ANA positivo a título bajo</b> en una persona <b>sin síntomas</b> no es lupus. Y en el SAF triple positivo, el rivaroxabán es la respuesta equivocada.</p>`,
          check: { q: 'Mujer sana de 35 años, sin síntomas, con ANA 1:80 en un chequeo. ¿Qué haces?', opts: ['Inicias hidroxicloroquina por lupus', 'No es lupus: sin clínica no se trata', 'Inicias prednisona y pides biopsia renal'], a: 1, why: 'El ANA sirve para descartar, no para confirmar: sale a título bajo en gente sana. Sin síntomas ni otros hallazgos no hay lupus que tratar.' } }
      ] }
  }
};
