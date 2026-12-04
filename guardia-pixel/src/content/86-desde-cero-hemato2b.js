// “Entiéndelo desde cero” · Hematología (grupo hemato2b): neoplasias mieloproliferativas, mieloma múltiple y trombosis venosa.
// facil.<tema> = { title, intro, steps: [{ h, html, check?: { q, opts, a, why } }] }
export default {
  facil: {
    mieloprolif: { title: 'Neoplasias mieloproliferativas desde cero', intro: 'Piensa en la médula como una fábrica con el botón de “producir” atorado. Al final vas a saber cuál de las 4 enfermedades es, cómo se confirma y qué tratamiento lleva cada una.',
      steps: [
        { h: '1. Una fábrica con el botón atorado', html: `
<p>La <b>médula ósea</b> es la fábrica de las células de la sangre. Normalmente produce <b>solo cuando le llega una orden</b>: por ejemplo, la <b>EPO</b> (la hormona del riñón que pide eritrocitos).</p>
<p>En las <b>neoplasias mieloproliferativas</b> una célula madre de la fábrica sufre una mutación que deja el botón de “producir” <b>atorado en encendido</b>. Esa célula y todas sus hijas (una <b>clona</b>) fabrican <b>sin que nadie lo pida</b>.</p>
<p>Lo importante: las células salen <b>bien terminadas</b> (maduras). Por eso la sangre se llena de células normales en apariencia, pero <b>demasiadas</b>.</p>
<p>En la <b>leucemia aguda</b> es al revés: la fábrica saca piezas <b>sin terminar</b> (blastos) que no sirven.</p>`,
          check: { q: 'Paciente con leucocitos muy altos; en el frotis se ven células en todas las etapas de maduración y casi ningún blasto. ¿Qué tipo de problema es?', opts: ['Una fábrica que saca piezas sin terminar', 'Una médula que no recibe la orden de producir', 'Una fábrica que produce de más y bien hecho'], a: 2, why: 'Células maduras en exceso = el botón de producir está atorado (mieloproliferativa). Si la mayoría fueran blastos, piezas sin terminar, sería leucemia aguda.' } },
        { h: '2. ¿Qué línea sale de más? Las 4 enfermedades', html: `
<p>La fábrica tiene varias líneas de producción. El nombre de la enfermedad depende de cuál se acelera más:</p>
<ul><li><b>Leucemia mieloide crónica (LMC)</b>: sobran <b>leucocitos</b>. El botón atorado es <b>BCR::ABL1</b>, que nace de un cambio de lugar entre los cromosomas 9 y 22: el <b>cromosoma Filadelfia</b>.</li>
<li><b>Policitemia vera (PV)</b>: sobran <b>eritrocitos</b> (hematocrito alto).</li>
<li><b>Trombocitemia esencial (TE)</b>: sobran <b>plaquetas</b> (≥450 mil, persistentes).</li>
<li><b>Mielofibrosis primaria</b>: el piso de la fábrica se llena de <b>cicatriz</b> (fibrosis) y la producción se muda al <b>bazo</b>.</li></ul>
<p>En las tres últimas el botón atorado suele ser <b>JAK2</b> (o CALR o MPL). Son las “Filadelfia negativas”.</p>`,
          check: { q: 'A un paciente con leucocitos de 150 mil le encuentran el cromosoma Filadelfia. ¿Qué enfermedad tiene?', opts: ['Leucemia mieloide crónica', 'Policitemia vera', 'Trombocitemia esencial'], a: 0, why: 'Filadelfia (BCR::ABL1) es el botón atorado de la LMC, la que llena la sangre de leucocitos. PV y TE suelen deberse a JAK2, CALR o MPL.' } },
        { h: '3. Qué le pasa al paciente: demasiado producto', html: `
<p>Casi todo se explica por el <b>exceso de células</b>:</p>
<ul><li><b>Sangre espesa</b> (muchos eritrocitos) y <b>plaquetas de más</b> → la sangre se coagula fácil: <b>trombosis</b> arteriales y venosas, a veces en sitios raros como las venas del hígado (<b>Budd-Chiari</b>). En la PV además hay <b>cefalea</b> y cara roja (<b>rubicundez</b>).</li>
<li>Las células de más liberan sustancias que dan <b>comezón tras el baño caliente</b> (<b>prurito acuagénico</b>, típico de la PV). Las plaquetas de más dan ardor rojo en manos y pies (<b>eritromelalgia</b>), en la TE y la PV.</li>
<li>El <b>bazo</b> funciona como una bodega extra y un taller de repuesto: <b>crece</b> (esplenomegalia), sobre todo en la LMC y en la mielofibrosis.</li>
<li>Tantas células naciendo y muriendo sueltan <b>ácido úrico</b> → <b>gota</b>. La clona también suelta sustancias de inflamación → fiebre, sudor nocturno y pérdida de peso.</li></ul>`,
          check: { q: 'Mujer de 30 años con trombosis de las venas del hígado (Budd-Chiari) y hemoglobina un poco alta. ¿Qué buscas en sangre?', opts: ['Anticuerpos antinucleares', 'La mutación JAK2 V617F', 'El cromosoma Filadelfia'], a: 1, why: 'Una trombosis en un sitio raro con Hb alta sugiere una fábrica que produce de más sin orden: busca JAK2, el botón de las Filadelfia negativas. El Filadelfia es de la LMC, con leucocitos altos.' } },
        { h: '4. Las pruebas: ¿botón atorado u orden real?', html: `
<p>Antes de culpar a la fábrica, revisa si alguien <b>sí le está mandando una orden</b>. Eso es lo más común:</p>
<ul><li><b>Hematocrito alto</b>: mide la <b>EPO</b>. <b>Alta o normal</b> = hay una orden desde fuera: falta de oxígeno (EPOC, apnea, tabaco, altura), <b>testosterona</b> o un tumor que fabrica EPO (riñón, hígado). Es <b>secundaria</b>. <b>Baja</b> + <b>JAK2</b> = <b>PV</b>, porque la fábrica produce sola.</li>
<li><b>Plaquetas altas</b>: casi siempre son <b>reactivas</b> (ferropenia, inflamación, cáncer, sin bazo). Solo si persisten sin causa buscas JAK2, CALR o MPL.</li>
<li><b>Leucocitos altos</b>: una infección grave puede imitar a la LMC (<b>reacción leucemoide</b>). La LMC tiene <b>basófilos</b> altos y se confirma con <b>BCR::ABL1</b> por PCR o FISH.</li>
<li><b>Mielofibrosis</b>: el aspirado sale <b>seco</b> (la cicatriz no deja sacar médula) y en el frotis hay <b>dacriocitos</b>, eritrocitos en forma de lágrima.</li></ul>`,
          check: { q: 'Fumador con apnea del sueño: hemoglobina 19 y EPO alta. ¿Qué tiene?', opts: ['Policitemia secundaria por hipoxia', 'Policitemia vera por mutación JAK2', 'Mielofibrosis en fase temprana'], a: 0, why: 'La EPO alta significa que la fábrica obedece una orden real (hipoxia). En la PV la fábrica produce sola, así que la EPO está baja.' } },
        { h: '5. El tratamiento: apagar el botón o sacar el exceso', html: `
<ul><li><b>LMC</b>: los <b>inhibidores de tirosina cinasa</b> (el primero fue <b>imatinib</b>) bloquean directamente a BCR::ABL1: <b>apagan el botón</b>. La respuesta se vigila midiendo BCR::ABL1 por <b>PCR cuantitativa</b>.</li>
<li><b>PV</b>: <b>flebotomía</b> (sacar sangre, como vaciar la bodega) hasta un <b>hematocrito menor de 45%</b>, más <b>aspirina en dosis baja</b> para que las plaquetas no formen coágulos. Si tiene <b>60 años o más</b> o ya tuvo trombosis, se agrega <b>hidroxiurea</b>, que frena la fábrica.</li>
<li><b>TE</b>: aspirina si es de bajo riesgo; <b>hidroxiurea</b> si es de alto riesgo (más de 60 años o trombosis previa).</li>
<li><b>Mielofibrosis</b>: <b>ruxolitinib</b> (inhibidor de JAK: baja la señal del botón atorado) encoge el bazo y quita síntomas, pero no cura. El único tratamiento curativo es el <b>trasplante alogénico</b> (médula de un donador).</li></ul>`,
          check: { q: 'Hombre de 45 años con policitemia vera, sin trombosis previa, hematocrito de 56%. ¿Qué indicas?', opts: ['Hidroxiurea sola desde el inicio', 'Ruxolitinib como primera línea', 'Flebotomías y aspirina en dosis baja'], a: 2, why: 'Es de bajo riesgo (menor de 60 años, sin trombosis): basta vaciar el exceso hasta un hematocrito menor de 45% y evitar coágulos con aspirina.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Leucocitosis con <b>basofilia</b> y bazo grande → <b>LMC</b> → <b>BCR::ABL1</b> → <b>imatinib</b>.</li>
<li>Prurito tras el baño, rubicundez, Hb alta y <b>EPO baja</b> → <b>PV</b> → flebotomía a <b>Hto menor de 45%</b> + aspirina.</li>
<li>Hb alta con <b>EPO alta</b> en fumador o con apnea → policitemia <b>secundaria</b>, no PV.</li>
<li>Aspirado seco, <b>dacriocitos</b> y bazo gigante → <b>mielofibrosis</b> → ruxolitinib; solo el trasplante cura.</li>
<li><b>Budd-Chiari</b> en mujer joven → busca <b>JAK2</b>.</li></ul>
<p><b>Trampa clásica</b>: plaquetas de 700 mil con <b>ferritina baja</b> no es trombocitemia esencial: es una <b>trombocitosis reactiva</b> por ferropenia. Y una leucocitosis por infección grave no tiene basofilia ni BCR::ABL1.</p>`,
          check: { q: 'Mujer con sangrado menstrual abundante, plaquetas de 650 mil y ferritina de 6. ¿Qué haces primero?', opts: ['Iniciar hidroxiurea para bajarlas', 'Tratar la ferropenia y repetirlas', 'Pedir JAK2, CALR y MPL de una vez'], a: 1, why: 'La fábrica responde a una orden real: la falta de hierro sube las plaquetas. Corriges la causa; si siguen altas sin explicación, entonces buscas mutaciones.' } }
      ] },

    mieloma: { title: 'Mieloma múltiple desde cero', intro: 'Imagina una imprenta descompuesta que imprime la misma hoja sin parar. Al final vas a reconocer el CRAB, pedir los estudios correctos y separar una GMSI de un mieloma que hay que tratar.',
      steps: [
        { h: '1. Una imprenta que solo imprime una hoja', html: `
<p>Dentro de la médula ósea hay una <b>imprenta de anticuerpos</b>: las <b>células plasmáticas</b>. Cada una imprime un anticuerpo distinto, como volantes con instrucciones contra un microbio diferente.</p>
<p>En el <b>mieloma múltiple</b> una sola célula plasmática se vuelve cancerosa y se copia sin control (una <b>clona</b>). Todas sus copias imprimen <b>la misma hoja</b> miles de veces: un anticuerpo idéntico e inútil llamado <b>proteína M</b>, o solo pedazos de él, las <b>cadenas ligeras</b>.</p>
<p>Esa imprenta descompuesta hace 4 daños: <b>ocupa el espacio</b> de las demás células, <b>rompe el edificio</b> (el hueso), <b>tapa el drenaje</b> (el riñón) y deja al cuerpo <b>sin volantes útiles</b>.</p>`,
          check: { q: 'Un paciente con mieloma tiene las proteínas totales altas, pero da neumonías una tras otra. ¿Por qué?', opts: ['Sus anticuerpos atacan su propio pulmón', 'Casi todo es una sola proteína inútil', 'La médula ya no fabrica neutrófilos'], a: 1, why: 'Las proteínas están altas por la hoja repetida, que no sirve contra los microbios; los anticuerpos útiles están bajos. Por eso hay infecciones, sobre todo por neumococo.' } },
        { h: '2. Lo que le hace al paciente: CRAB', html: `
<p>Cada daño de la imprenta tiene una letra. Juntas forman <b>CRAB</b>:</p>
<ul><li><b>B (bone, hueso)</b>: las células del mieloma activan a los <b>osteoclastos</b> (las células que “comen” hueso) y apagan a los <b>osteoblastos</b> (las que lo reparan). Quedan agujeros: <b>lesiones líticas</b>, <b>dolor de espalda</b> y fracturas con golpes mínimos.</li>
<li><b>C (calcio)</b>: el hueso disuelto suelta su calcio a la sangre: <b>hipercalcemia</b> (sed, estreñimiento, confusión).</li>
<li><b>R (riñón)</b>: las <b>cadenas ligeras</b> se filtran y forman tapones en los túbulos (<b>riñón de mieloma</b>). El calcio alto y la deshidratación lo empeoran.</li>
<li><b>A (anemia)</b>: la clona llena la médula y les quita el espacio a las células que hacen eritrocitos; el riñón dañado además manda menos EPO.</li></ul>
<p>El paciente típico: <b>adulto mayor</b> con dolor lumbar, cansancio, creatinina alta e infecciones.</p>`,
          check: { q: 'Hombre de 70 años con mieloma toma ibuprofeno diario y le van a hacer una TC con contraste. ¿Qué te preocupa?', opts: ['Lesión renal aguda sobre el riñón de mieloma', 'Hipercalcemia provocada por el contraste', 'Un sangrado grave por plaquetas bajas'], a: 0, why: 'Sus túbulos ya reciben cadenas ligeras que los tapan; el AINE y el contraste son golpes extra que precipitan la lesión renal. Hay que evitarlos.' } },
        { h: '3. Cómo encuentras la hoja repetida', html: `
<p>Buscas la <b>proteína M</b> con 3 estudios que se piden juntos:</p>
<ul><li><b>Electroforesis de proteínas en suero</b>: separa las proteínas; un anticuerpo repetido miles de veces se ve como un <b>pico</b> angosto (el <b>pico M</b>).</li>
<li><b>Inmunofijación en suero y orina</b>: dice <b>qué hoja</b> es (IgG, IgA; kappa o lambda).</li>
<li><b>Cadenas ligeras libres en suero</b> (kappa/lambda): atrapa al mieloma que solo imprime pedazos. Ahí la electroforesis puede salir <b>casi normal</b>, y la tira reactiva de orina <b>no</b> las detecta.</li></ul>
<p>Después, la <b>médula ósea</b> (aspirado y biopsia) cuenta las células plasmáticas clonales: <b>≥10%</b> apoya el mieloma.</p>
<p class="small muted">Pista en el frotis: los eritrocitos se apilan como monedas (<b>rouleaux</b>) porque la proteína M los pega; la VSG sale muy alta.</p>`,
          check: { q: 'Paciente con anemia, creatinina alta y lesiones líticas, pero su electroforesis en suero sale casi normal. ¿Qué pides?', opts: ['Examen general de orina con tira', 'Gammagrafía ósea con tecnecio', 'Cadenas ligeras libres en suero'], a: 2, why: 'Si la clona solo imprime cadenas ligeras, no hay un pico grande en la electroforesis; las cadenas ligeras libres en suero lo descubren. La tira de orina no las ve.' } },
        { h: '4. El hueso: por qué la gammagrafía sale negativa', html: `
<p>La <b>gammagrafía ósea</b> se enciende donde los <b>osteoblastos</b> están reparando hueso. En el mieloma los osteoblastos están <b>apagados</b>: hay agujeros, pero nadie los repara. Por eso la <b>gammagrafía sale negativa</b> y la <b>fosfatasa alcalina</b>, otra señal de reparación, sale normal.</p>
<p>Para ver los agujeros usa:</p>
<ul><li><b>TC de cuerpo entero de baja dosis</b>;</li>
<li><b>PET-CT</b> o <b>RM</b> (la RM ve lesiones dentro de la médula antes de que el hueso se rompa).</li></ul>
<p>En la radiografía de cráneo los agujeros se ven redondos y limpios, “en <b>sacabocado</b>”.</p>
<p class="small muted">Compáralo con las metástasis de próstata: ahí los osteoblastos trabajan de más y la gammagrafía sí se enciende.</p>`,
          check: { q: 'Mujer con mieloma y dolor lumbar intenso; su gammagrafía ósea salió normal. ¿Qué concluyes?', opts: ['Que el hueso está sano y no hay lesiones', 'Puede haber lesiones; pide TC de baja dosis', 'Que el dolor es mecánico, no del mieloma'], a: 1, why: 'La gammagrafía solo detecta reparación ósea, que en el mieloma está apagada. Las lesiones líticas se buscan con TC de baja dosis, PET-CT o RM.' } },
        { h: '5. ¿Solo descompuesta o ya destruyendo? GMSI contra mieloma', html: `
<p>No toda imprenta que repite una hoja es mieloma. La pregunta clave es: <b>¿ya hay daño?</b></p>
<ul><li><b>GMSI</b> (gammapatía monoclonal de significado incierto): pico M <b>menor de 3 g/dL</b>, plasmáticas <b>menos de 10%</b> y <b>sin daño</b>. Es común en adultos mayores. Solo se <b>vigila</b>: progresa ~<b>1% al año</b>.</li>
<li><b>Mieloma latente</b>: más producto (pico ≥3 g/dL o plasmáticas de 10 a 59%) pero <b>sin daño</b>. Se vigila y se trata solo si es de alto riesgo.</li>
<li><b>Mieloma activo</b>: plasmáticas <b>≥10%</b> (o un tumor de plasmáticas, el <b>plasmocitoma</b>) <b>más daño</b>: <b>CRAB</b>, o un marcador que anuncia daño inminente (<b>SLiM</b>): ≥<b>60%</b> de plasmáticas, una cadena ligera ≥<b>100</b> veces más alta que la otra (cociente kappa/lambda) o más de una lesión en la RM.</li></ul>`,
          check: { q: 'Hombre de 72 años con pico M de 1.2 g/dL y 4% de plasmáticas; calcio, creatinina, Hb y huesos normales. ¿Qué haces?', opts: ['Iniciar daratumumab y bortezomib', 'Enviarlo de inmediato a trasplante', 'Vigilarlo: es una GMSI sin daño'], a: 2, why: 'Hay una imprenta que repite la hoja, pero poca y sin daño: es una GMSI. Tratar no ayuda; se vigila porque una pequeña parte progresa cada año.' } },
        { h: '6. El tratamiento: apagar la imprenta y proteger el edificio', html: `
<ul><li><b>Inducción</b> con 4 fármacos (<b>D-VRd</b>): <b>daratumumab</b> (anticuerpo que marca a las plasmáticas para que el sistema inmune las destruya), <b>bortezomib</b> (bloquea el <b>proteasoma</b>, el triturador de basura de la célula: la plasmática se ahoga en su propia proteína), <b>lenalidomida</b> (activa al sistema inmune contra la clona) y <b>dexametasona</b>.</li>
<li>Si está en condiciones: <b>trasplante autólogo</b> (con sus propias células madre) y mantenimiento con lenalidomida.</li>
<li>Para el hueso, todos reciben <b>ácido zoledrónico o denosumab</b>, que frenan a los osteoclastos.</li>
<li>Para el riñón: hidratación y <b>nada de AINE ni contraste</b> si se puede evitar.</li>
<li>Efectos que preguntan: bortezomib → <b>neuropatía</b>; lenalidomida → <b>trombosis</b>.</li></ul>
<p>Urgencias: hipercalcemia → suero salino y zoledronato; sangre espesa por exceso de proteína (<b>hiperviscosidad</b>: cefalea, visión borrosa) → <b>plasmaféresis</b>.</p>`,
          check: { q: 'Paciente con mieloma que va a iniciar lenalidomida. ¿Qué prevención agregas?', opts: ['Profilaxis contra trombosis venosa', 'Vitamina B6 para evitar neuropatía', 'Transfusión de plaquetas semanal'], a: 0, why: 'La lenalidomida favorece los coágulos, así que se da aspirina o un anticoagulante. La neuropatía es el efecto típico del bortezomib, no de la lenalidomida.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Adulto mayor con dolor lumbar, anemia, creatinina y calcio altos → <b>mieloma</b> → electroforesis, inmunofijación, <b>cadenas ligeras libres</b> y médula.</li>
<li>Mieloma = <b>≥10% de plasmáticas clonales</b> + <b>CRAB</b> (o SLiM).</li>
<li>Pico menor de 3 g/dL, menos de 10% de plasmáticas, sin daño → <b>GMSI</b>: vigilar.</li>
<li>Síndrome nefrótico, lengua grande y corazón engrosado con voltaje bajo → las cadenas ligeras se depositan en los órganos: <b>amiloidosis AL</b> → biopsia con <b>rojo Congo</b> (verde manzana).</li></ul>
<p><b>Trampa clásica</b>: la <b>gammagrafía ósea es negativa</b> en el mieloma; las lesiones se buscan con TC de baja dosis, PET-CT o RM. Y la tira de orina no detecta cadenas ligeras.</p>`,
          check: { q: 'Mujer de 66 años con dolor lumbar, Hb 9, creatinina 2.6 y calcio 12. ¿Cuál es el estudio inicial?', opts: ['Gammagrafía ósea para buscar lesiones', 'Electroforesis y cadenas ligeras libres', 'Antígeno prostático y TC de abdomen'], a: 1, why: 'Es un CRAB completo: demuestra la proteína M (electroforesis con inmunofijación en suero y orina) y mide las cadenas ligeras libres. La gammagrafía saldría negativa aunque haya lesiones.' } }
      ] },

    trombosis: { title: 'Trombosis venosa desde cero', intro: 'Piensa en las venas de las piernas como una tubería que se puede tapar. Al final vas a saber cómo se confirma una TVP, con qué se anticoagula, por cuánto tiempo y cuándo sí buscar trombofilia.',
      steps: [
        { h: '1. Una tubería que se tapa', html: `
<p>Las venas de las piernas son <b>tuberías de regreso</b>: llevan la sangre de vuelta al corazón, lento y contra la gravedad. La sangre trae un sistema para sellar fugas (la <b>coagulación</b>), pero a veces lo enciende <b>dentro</b> del tubo y forma un tapón: una <b>trombosis venosa profunda (TVP)</b>.</p>
<p>El tapón aparece cuando se junta alguna de 3 cosas, la <b>tríada de Virchow</b>:</p>
<ul><li><b>Agua estancada</b> (estasis): reposo en cama, cirugía, viajes largos, insuficiencia cardiaca.</li>
<li><b>Tubo raspado</b> (daño de la pared): cirugía de cadera o rodilla, trauma, catéteres.</li>
<li><b>Líquido que cuaja fácil</b> (hipercoagulabilidad): cáncer, embarazo, estrógenos, síndrome antifosfolípidos, trombofilias heredadas.</li></ul>`,
          check: { q: 'Mujer que toma anticonceptivos con estrógenos y viaja 12 horas en avión sin moverse. ¿Qué partes de la tríada se juntan?', opts: ['Estasis y daño de la pared', 'Daño de la pared e hipercoagulabilidad', 'Estasis e hipercoagulabilidad'], a: 2, why: 'Horas sentada = sangre estancada; los estrógenos hacen que la sangre cuaje más fácil. La pared de la vena no se lastimó.' } },
        { h: '2. Qué le pasa al paciente: el agua se regresa', html: `
<p>Si el tapón cierra una vena de la pierna, la sangre <b>no puede regresar</b> y se acumula antes del tapón:</p>
<ul><li><b>Edema de una sola pierna</b> (la otra está sana): si la pantorrilla mide <b>más de 3 cm</b> más que la otra, suma en la sospecha.</li>
<li><b>Dolor y calor</b>: el tapón inflama la pared de la vena.</li>
<li><b>Venas superficiales dilatadas</b>: la sangre busca desvíos.</li></ul>
<p>El gran peligro es que un pedazo del tapón se suelte, viaje con la corriente y se atore en el pulmón: <b>tromboembolia pulmonar (TEP)</b>. Por eso la TVP se trata aunque la pierna duela poco.</p>
<p class="small muted">Si la pierna se pone morada, fría y muy dolorosa (<b>flegmasia cerulea dolens</b>), el tapón es tan grande que la sangre atorada aprieta la pierna y ya no deja entrar sangre arterial: es una urgencia.</p>`,
          check: { q: 'Hombre operado de rodilla hace 5 días; su pantorrilla derecha mide 4 cm más que la izquierda y está caliente. ¿Qué sospechas?', opts: ['TVP de la pierna derecha', 'Insuficiencia cardiaca derecha', 'Edema por falta de albúmina'], a: 0, why: 'La cirugía raspa el tubo y deja la sangre estancada, y el edema es de una sola pierna. La insuficiencia cardiaca y la falta de albúmina hinchan las dos piernas.' } },
        { h: '3. Cómo se confirma: primero, ¿qué tan probable es?', html: `
<p>No toda pierna hinchada es TVP. El camino tiene dos pasos:</p>
<ul><li><b>Escala de Wells</b>: suma puntos por cáncer, cirugía, reposo, edema de una pierna, etc. <b>≤1 = improbable</b>; <b>≥2 = probable</b>.</li>
<li><b>Improbable</b> → <b>dímero D</b>: un pedacito que se suelta cuando el cuerpo rompe un coágulo. Si sale <b>negativo</b>, no hay coágulo que se esté rompiendo: <b>se descarta</b>. Si sale positivo, sigue el ultrasonido.</li>
<li><b>Probable</b> → directo al <b>ultrasonido de compresión</b>: se aprieta la vena con el transductor; una vena sana se aplasta, una con tapón <b>no se deja aplastar</b>.</li></ul>
<p>Ojo: el dímero D sube con muchas cosas (cáncer, embarazo, cirugía, infección, edad). <b>Sirve para descartar, no para confirmar</b>. En mayores de 50 años el corte se ajusta por edad (edad × 10).</p>`,
          check: { q: 'Joven con dolor de pantorrilla después de jugar futbol: Wells de 0 y dímero D negativo. ¿Qué haces?', opts: ['Ultrasonido de compresión urgente', 'Descartas TVP; buscas otra causa', 'Anticoagulas mientras se estudia'], a: 1, why: 'Con probabilidad baja, un dímero D negativo significa que no hay coágulo que se esté rompiendo. No necesita ultrasonido ni anticoagulante.' } },
        { h: '4. El tratamiento: frenar el tapón para que el cuerpo lo deshaga', html: `
<p>Los <b>anticoagulantes</b> no disuelven el tapón: <b>impiden que crezca</b> y que se formen otros. Mientras, el propio cuerpo lo va deshaciendo poco a poco.</p>
<ul><li><b>ACOD</b> (anticoagulantes orales directos: <b>apixabán, rivaroxabán</b>, edoxabán, dabigatrán): <b>primera opción en la mayoría</b>. No necesitan análisis de control.</li>
<li><b>Warfarina</b> (bloquea la vitamina K; meta <b>INR 2–3</b>): se usa donde los ACOD fallan o no son seguros: <b>válvula mecánica</b>, <b>síndrome antifosfolípidos triple positivo</b>, estenosis mitral moderada o grave, diálisis.</li>
<li><b>Heparina de bajo peso molecular</b> (enoxaparina): de elección en el <b>embarazo</b>, porque no cruza la placenta; la warfarina daña al bebé y los ACOD no se recomiendan.</li></ul>
<p class="small muted">Si sangra: warfarina → vitamina K + concentrado de complejo protrombínico; dabigatrán → idarucizumab; heparina → protamina.</p>`,
          check: { q: 'Embarazada de 20 semanas con TVP confirmada. ¿Con qué la anticoagulas?', opts: ['Warfarina con INR de 2 a 3', 'Rivaroxabán por 3 meses', 'Enoxaparina subcutánea'], a: 2, why: 'La heparina de bajo peso no atraviesa la placenta. La warfarina es teratógena y los ACOD no se recomiendan en el embarazo.' } },
        { h: '5. ¿Cuánto tiempo? Depende de por qué se tapó', html: `
<p>La pregunta es: <b>¿la causa del tapón ya se fue?</b></p>
<ul><li><b>Provocada por algo pasajero mayor</b> (cirugía, trauma, reposo en cama): la causa ya no está → <b>3 meses</b> y se suspende.</li>
<li>Factor pasajero menor (estrógenos, viaje largo): 3 a 6 meses.</li>
<li><b>No provocada</b> (sin explicación): el tubo tiende a taparse otra vez → al menos 3 meses y <b>considerar tratamiento indefinido</b> (con dosis reducida de apixabán o rivaroxabán) si el riesgo de sangrado es bajo.</li>
<li><b>Cáncer activo</b>: anticoagular mientras el cáncer siga activo (ACOD o heparina de bajo peso).</li>
<li><b>Embarazo</b>: heparina de bajo peso todo el embarazo y al menos <b>6 semanas</b> después del parto.</li></ul>
<p>El <b>filtro de vena cava</b> (una rejilla dentro de la vena) solo se pone si el paciente <b>no puede</b> anticoagularse.</p>`,
          check: { q: 'Hombre con TVP 2 semanas después de una cirugía de cadera; ya camina normal. ¿Cuánto tiempo lo anticoagulas?', opts: ['De por vida, con dosis reducida', 'Tres meses y después suspender', 'Seis semanas y después suspender'], a: 1, why: 'La causa (cirugía y reposo) ya desapareció, así que el riesgo de otro tapón es bajo: 3 meses bastan. Lo indefinido se considera cuando no hay causa.' } },
        { h: '6. ¿Buscar trombofilia? Pocas veces y no en caliente', html: `
<p>Una <b>trombofilia</b> es un defecto que hace que la sangre cuaje fácil. Las heredadas: <b>factor V Leiden</b> (la más común), mutación de la protrombina y déficit de <b>proteína C</b>, <b>proteína S</b> o <b>antitrombina</b>, que son los “frenos” naturales de la coagulación.</p>
<ul><li><b>No se estudia a todos</b>: rara vez cambia el manejo. Se considera en trombosis en sitios raros, jóvenes con familiares directos afectados o pérdidas de embarazo (antifosfolípidos).</li>
<li><b>Proteína C, S y antitrombina: no en plena trombosis ni con anticoagulante</b>. Se gastan en el coágulo y los fármacos los bajan: saldrían <b>falsamente bajos</b>. Las genéticas (factor V Leiden, protrombina) sí se pueden pedir.</li>
<li><b>Déficit de antitrombina</b>: la heparina actúa a través de ella; sin ella, <b>la heparina no funciona</b>.</li>
<li>La warfarina baja primero la <b>proteína C</b> (un freno que dura poco): los primeros días la sangre cuaja más fácil. Por eso se empieza junto con heparina al menos <b>5 días</b>. Con déficit de proteína C puede causar <b>necrosis de la piel</b>.</li></ul>`,
          check: { q: 'Paciente con TVP cuyo TTPa no se alarga a pesar de dosis altas de heparina. ¿Qué déficit sospechas?', opts: ['Déficit de antitrombina', 'Déficit de proteína C', 'Mutación factor V Leiden'], a: 0, why: 'La heparina no actúa sola: necesita a la antitrombina para frenar la coagulación. Si falta antitrombina, la heparina no tiene en quién apoyarse.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Pierna hinchada con <b>Wells probable</b> → <b>ultrasonido de compresión</b>.</li>
<li>Wells improbable + <b>dímero D negativo</b> → TVP <b>descartada</b>.</li>
<li>Elección: <b>ACOD</b>; <b>heparina de bajo peso en el embarazo</b>; <b>warfarina</b> en válvula mecánica o síndrome antifosfolípidos triple positivo.</li>
<li>TVP tras cirugía → <b>3 meses</b>; no provocada → considerar <b>indefinida</b>.</li>
<li>Necrosis de piel al iniciar warfarina → <b>déficit de proteína C</b>.</li></ul>
<p><b>Trampa clásica</b>: un <b>dímero D positivo no confirma</b> la trombosis; y medir proteína C, S o antitrombina en plena trombosis o con anticoagulante da <b>falsos déficits</b>.</p>`,
          check: { q: 'Paciente con TVP hace 3 días, recibiendo heparina. Un residente quiere pedir hoy proteína C, S y antitrombina. ¿Qué le dices?', opts: ['Pedirlas hoy para escoger el fármaco', 'Pedir solo antitrombina por la heparina', 'Esperar: hoy saldrían falsamente bajas'], a: 2, why: 'En plena trombosis los frenos se están gastando y la heparina baja la antitrombina; los resultados engañarían. Si de verdad se necesitan, se miden después, sin coágulo activo.' } }
      ] }
  }
};
