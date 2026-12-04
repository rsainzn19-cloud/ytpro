// “Entiéndelo desde cero” · Endocrinología (grupo endo2a): adenomas de hipófisis, insulina, hipotiroidismo.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una analogía por tema: central de mando en un cuarto chico (hipofisis) · la tina de la glucosa (insulina) ·
// el termostato y la caldera (hipotiroidismo).
export default {
  facil: {
    hipofisis: { title: 'Hipófisis desde cero', intro: 'Piensa en la hipófisis como una central de mando metida en un cuarto chico. Al terminar vas a poder explicar por qué un adenoma da síntomas, qué estudio pedir para cada tumor y cuál es su tratamiento.',
      steps: [
        { h: '1. Una central de mando en un cuarto chico', html: `
<p>La <b>hipófisis</b> es una <b>central de mando</b> del tamaño de un garbanzo. Ahí trabajan operadores que mandan órdenes (hormonas) a otras glándulas: a la tiroides (<b>TSH</b>), a la suprarrenal (<b>ACTH</b>), a ovarios y testículos (<b>LH y FSH</b>), al crecimiento (<b>GH</b>) y a la mama (<b>prolactina o PRL</b>).</p>
<p>El jefe vive arriba, en el <b>hipotálamo</b>, y baja sus instrucciones por un cable: el <b>tallo</b>. A casi todos los operadores les dice “trabaja”. Al de la PRL le dice lo contrario: “cállate”, con <b>dopamina</b>.</p>
<p>La central vive en un <b>cuarto chico de hueso</b> (la silla turca). Justo encima se cruzan los nervios de la vista: el <b>quiasma óptico</b>.</p>
<p>Un <b>adenoma</b> (tumor benigno) da problemas de dos formas: por lo que <b>secreta</b> (un operador grita órdenes sin parar) y por lo que <b>comprime</b> (crece y aplasta a sus vecinos).</p>`,
          check: { q: 'Un adenoma de 3 cm no produce ninguna hormona. ¿Puede dar síntomas?', opts: ['No: si no secreta nada, no molesta', 'Solo si se convierte en un cáncer', 'Sí: al crecer aplasta lo que tiene cerca'], a: 2, why: 'Un adenoma molesta por lo que secreta o por lo que comprime. Aunque no secrete, al crecer aprieta el quiasma y a los otros operadores.' } },
        { h: '2. Cuando el tumor crece: lo que aplasta', html: `
<p>Un <b>microadenoma</b> mide menos de 1 cm; un <b>macroadenoma</b>, 1 cm o más. Los grandes son los que aplastan:</p>
<ul><li><b>Arriba, el quiasma</b>: ahí se cruzan las fibras que ven hacia los lados. Por eso se pierde la visión de los dos lados: <b>hemianopsia bitemporal</b>. También da <b>cefalea</b>.</li>
<li><b>A los lados, el seno cavernoso</b>: por ahí pasan los nervios que mueven el ojo (pares III, IV y VI). Si se aplastan, hay visión doble.</li>
<li><b>Los otros operadores</b>: se apagan en un orden típico, <b>GH → LH/FSH → TSH → ACTH</b>. Eso es el <b>hipopituitarismo</b>. Perder la ACTH (y con ella el cortisol) es lo más peligroso.</li>
<li><b>El cable (tallo)</b>: si se aplasta, el “cállate” (dopamina) ya no llega y la <b>PRL sube un poco</b> mientras las demás bajan. Es el <b>efecto tallo</b>.</li></ul>`,
          check: { q: 'Hombre con un adenoma de 3 cm, pérdida de la visión a los lados y PRL de 60 ng/mL, que sigue en 60 al diluir la muestra. ¿Qué explica mejor la PRL alta?', opts: ['El tumor aplasta el tallo y la dopamina no llega', 'Es un prolactinoma que fabrica mucha prolactina', 'La compresión del quiasma estimula la prolactina'], a: 0, why: 'Un prolactinoma de 3 cm daría PRL en cientos o miles, y la dilución ya descartó el efecto gancho. Una PRL apenas alta con un tumor grande indica que se perdió el freno de dopamina por el tallo aplastado.' } },
        { h: '3. Prolactinoma: el operador que no se calla', html: `
<p>Es el adenoma que secreta <b>más común</b>. La PRL alta hace dos cosas: produce leche (<b>galactorrea</b>) y <b>apaga ovarios y testículos</b>.</p>
<ul><li><b>Mujer</b>: amenorrea, galactorrea e infertilidad. Lo nota pronto, así que suele ser <b>micro</b>.</li>
<li><b>Hombre</b>: baja la libido y hay disfunción eréctil. Consulta tarde, ya con un <b>macro</b>.</li></ul>
<p>Antes de culpar al tumor, descarta lo que también sube la PRL: <b>embarazo</b>, <b>hipotiroidismo</b> (la tiroides trabaja poco; lo verás en la trampa del final), <b>fármacos</b> que bloquean la dopamina (antipsicóticos, metoclopramida) e insuficiencia renal. Una PRL <b>mayor de 250 ng/mL</b> casi siempre es prolactinoma.</p>
<p>El tratamiento le devuelve el “cállate”: un <b>agonista de dopamina</b>, la <b>cabergolina</b>. Encoge el tumor aunque sea grande y ya afecte la vista. La cirugía queda para quien no responde o no la tolera.</p>
<p class="small muted">Efecto gancho: en un tumor gigante, tanta PRL satura la prueba y el resultado sale falsamente “casi normal”. Se pide <b>diluir la muestra</b>.</p>`,
          check: { q: 'Hombre de 45 años con disfunción eréctil, hemianopsia bitemporal y PRL de 3,000 ng/mL. ¿Qué haces primero?', opts: ['Cirugía transesfenoidal urgente', 'Cabergolina por vía oral', 'Radioterapia a la hipófisis'], a: 1, why: 'Una PRL tan alta es un prolactinoma grande. La cabergolina le devuelve el freno de dopamina, encoge el tumor y suele recuperar la vista sin cirugía.' } },
        { h: '4. Acromegalia: el operador del crecimiento', html: `
<p>Si el que grita es el operador de la <b>GH</b> (hormona de crecimiento), el hígado responde fabricando <b>IGF-1</b>, que es la que hace crecer los tejidos. En el adulto los huesos largos ya no crecen, así que crecen <b>las puntas y las partes blandas</b>:</p>
<ul><li>manos y pies (ya no le quedan los <b>anillos ni los zapatos</b>), mandíbula salida, dientes separados, lengua grande, piel gruesa y sudorosa;</li>
<li>también crece por dentro: túnel del carpo, apnea del sueño, corazón grande, <b>pólipos de colon</b>;</li>
<li>la GH se opone a la insulina: aparecen <b>diabetes</b> e hipertensión.</li></ul>
<p><b>Diagnóstico</b>: se mide la <b>IGF-1</b>. Se confirma dando <b>75 g de glucosa</b>: en una persona sana la GH baja; en la acromegalia <b>no baja de 1 ng/mL</b>. Después, RM.</p>
<p><b>Tratamiento</b>: <b>cirugía transesfenoidal</b> (se entra por la nariz). Si queda tumor: análogos de somatostatina (copias del freno natural de la GH, como la octreotida), pegvisomant (bloquea el receptor de la GH) o radioterapia.</p>`,
          check: { q: 'Paciente con manos grandes y diabetes nueva. ¿Por qué pides IGF-1 y no una GH aislada?', opts: ['La IGF-1 la fabrica el propio adenoma', 'La GH solo se puede medir en niños', 'La GH sube y baja; la IGF-1 es estable'], a: 2, why: 'La GH sale en pulsos, así que una sola medición puede salir normal o alta por casualidad. La IGF-1 refleja la GH de todo el día.' } },
        { h: '5. Enfermedad de Cushing: el operador del estrés', html: `
<p>Si el que grita es el operador de la <b>ACTH</b>, las suprarrenales fabrican <b>cortisol</b> de más. Es la causa más común de síndrome de Cushing (exceso de cortisol) que nace dentro del cuerpo (sin contar los esteroides que toma el paciente).</p>
<p>Se busca en dos pasos:</p>
<ul><li><b>¿Hay cortisol de más?</b> Necesitas <b>2 pruebas positivas</b>: cortisol en orina de 24 h, cortisol en saliva a medianoche (debería estar bajo) o supresión con <b>1 mg de dexametasona</b>. La dexametasona es un esteroide que en una persona sana apaga la ACTH de la noche, y el cortisol de la mañana sale bajo.</li>
<li><b>¿De dónde viene?</b> Mide la <b>ACTH</b>. Si está <b>baja</b>, el problema es la suprarrenal. Si está <b>normal o alta</b>, alguien manda la orden → <b>RM de hipófisis</b>. Si la RM no lo encuentra o es dudosa, se toma sangre directo de las venas que drenan la hipófisis: <b>cateterismo de senos petrosos</b>.</li></ul>
<p><b>Tratamiento</b>: cirugía transesfenoidal.</p>`,
          check: { q: 'Cushing ya confirmado, con ACTH alta. ¿Qué estudio sigue?', opts: ['TAC de las suprarrenales', 'RM de la hipófisis', 'Otra prueba con dexametasona'], a: 1, why: 'ACTH alta significa que alguien manda la orden, y lo más común es un adenoma de hipófisis. Con ACTH baja buscarías en la suprarrenal.' } },
        { h: '6. Cuando la central se apaga: reponer en orden', html: `
<p>Si los operadores dejan de trabajar (tumor, cirugía o <b>síndrome de Sheehan</b>: la hipófisis se infarta tras una hemorragia del parto y la primera pista es que <b>no puede lactar</b>), hay que <b>reponer lo que fabrican las glándulas</b> que ya no reciben órdenes: cortisol, hormona tiroidea y estrógeno o testosterona.</p>
<ul><li><b>Falta de ACTH</b>: poco cortisol → cansancio, presión baja, sodio bajo, glucosa baja. A diferencia de cuando falla la suprarrenal, <b>no se oscurece la piel ni sube el potasio</b>: la aldosterona no depende de la ACTH.</li>
<li><b>Regla de oro</b>: da <b>hidrocortisona antes que levotiroxina</b>. La hormona tiroidea hace que se gaste más cortisol y puede desatar una crisis suprarrenal.</li>
<li><b>Falta de TSH</b>: la TSH sale baja o “normal” aunque falte hormona tiroidea; por eso la levotiroxina se ajusta con la <b>T4 libre</b>.</li></ul>
<p><b>Apoplejía hipofisaria</b>: el adenoma sangra o se infarta de golpe → cefalea súbita terrible, visión doble, pérdida visual e hipotensión → <b>hidrocortisona IV de inmediato</b>.</p>`,
          check: { q: 'Mujer con hipopituitarismo después de una cirugía: cortisol bajo y T4 libre baja. ¿Qué haces?', opts: ['Hidrocortisona y luego levotiroxina', 'Levotiroxina y luego hidrocortisona', 'Solo levotiroxina, ajustada con TSH'], a: 0, why: 'Si das hormona tiroidea primero, el cuerpo gasta más del poco cortisol que tiene y puede caer en crisis suprarrenal. Primero cortisol; después tiroides, ajustada con la T4 libre.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Amenorrea y galactorrea: primero descarta <b>embarazo, hipotiroidismo y fármacos</b>. Si es prolactinoma → <b>cabergolina</b>, aunque sea macro y afecte la vista.</li>
<li>Anillos y zapatos que ya no quedan → <b>IGF-1</b>; se confirma con una GH que <b>no baja tras 75 g de glucosa</b>; tratamiento: <b>cirugía transesfenoidal</b>.</li>
<li>Cushing con ACTH normal o alta → <b>RM de hipófisis</b>; si no se ve → <b>senos petrosos</b>.</li>
<li>Cefalea súbita, visión doble e hipotensión en alguien con adenoma → apoplejía → <b>hidrocortisona IV</b>.</li>
<li>Orina mucho y tiene sodio alto 1 a 2 días después de la cirugía → falta la hormona que retiene agua (<b>diabetes insípida central</b>, hoy “deficiencia de AVP”) → <b>desmopresina</b>.</li></ul>
<p><b>La trampa</b>: PRL moderadamente alta con <b>TSH alta</b> es <b>hipotiroidismo primario</b>, no prolactinoma. Trata la tiroides primero.</p>`,
          check: { q: 'Mujer con galactorrea, PRL de 70 ng/mL, TSH de 25 y T4 libre baja. ¿Qué haces?', opts: ['Iniciar cabergolina', 'Pedir RM de hipófisis', 'Iniciar levotiroxina'], a: 2, why: 'En el hipotiroidismo primario el hipotálamo sube la TRH (la señal que pide TSH), y la TRH también estimula la PRL. Al corregir la tiroides la PRL baja sola.' } }
      ] },

    insulina: { title: 'Insulina desde cero', intro: 'Piensa en la glucosa como el agua de una tina con dos llaves. Al terminar vas a saber cuándo iniciar insulina, con cuánto, cómo ajustarla y qué hacer si la glucosa baja de más.',
      steps: [
        { h: '1. La tina de la glucosa', html: `
<p>Imagina la sangre como una <b>tina</b>. El nivel del agua es la <b>glucosa</b>. Le entra agua por dos llaves:</p>
<ul><li>la <b>llave del hígado</b>, que gotea <b>todo el día y toda la noche</b>, aunque no comas, para que nunca te falte combustible;</li>
<li>la <b>llave de la comida</b>, que se abre fuerte unas 3 veces al día.</li></ul>
<p>La <b>insulina</b> controla el nivel de dos maneras: <b>cierra casi toda la llave del hígado</b> y <b>abre la coladera</b> hacia el músculo y la grasa, que se llevan la glucosa.</p>
<p>Por eso el tratamiento tiene <b>dos piezas</b>:</p>
<ul><li><b>Basal</b>: un poco de insulina constante que frena al hígado en <b>ayuno y de noche</b>;</li>
<li><b>Prandial</b> (o bolo): una dosis rápida antes de <b>cada comida</b>, que abre la coladera justo cuando entra el agua de la comida.</li></ul>
<p class="small muted">De paso, la insulina mete <b>potasio</b> a las células: por eso puede bajar el potasio de la sangre.</p>`,
          check: { q: 'Un paciente con diabetes amanece con la glucosa alta, sin haber comido en toda la noche. ¿Qué pieza le falta?', opts: ['La prandial, que cubre las comidas', 'La basal, que frena al hígado de noche', 'Ninguna: en ayuno no hace falta insulina'], a: 1, why: 'En ayuno no entra comida: el agua que sube viene de la llave del hígado. La que la cierra es la insulina basal.' } },
        { h: '2. Los tipos: qué tan rápido actúan y cuánto duran', html: `
<p>Todas las insulinas hacen lo mismo; cambia <b>cuándo empiezan y cuánto duran</b>:</p>
<ul><li><b>Ultrarrápidas</b> (lispro, aspart): empiezan en 5–15 min y duran 3–5 h. Son el chorro de cada <b>comida</b>: se ponen justo antes de comer.</li>
<li><b>Regular</b> (humana o cristalina): empieza en 30 min y dura 6–8 h. Es la que se usa <b>por vía IV</b>: en infusión en la cetoacidosis y en bolo (con glucosa) en la hiperkalemia.</li>
<li><b>NPH</b> (intermedia): dura 12–16 h y tiene un <b>pico</b> a las 4–10 h. Si se pone en la noche, ese pico puede vaciar la tina de madrugada.</li>
<li><b>Glargina, detemir, degludec</b> (larga y ultralarga): duran cerca de 24 h (degludec, más de 36 h) y <b>no tienen pico</b>. Son la basal ideal, con <b>menos hipoglucemia</b> (glucosa baja) <b>nocturna</b> que la NPH.</li></ul>
<p class="small muted">Si mezclas NPH y regular en la misma jeringa, carga primero la regular: “clara antes que turbia”. La glargina no se mezcla.</p>`,
          check: { q: 'Paciente con NPH en la noche despierta sudando y temblando a las 3 a. m. ¿Qué cambio tiene más sentido?', opts: ['Cambiar la NPH por regular, que dura menos', 'Agregar ultrarrápida antes de dormir', 'Pasar de NPH a glargina, que no tiene pico'], a: 2, why: 'El pico de la NPH cae en la madrugada y vacía la tina de más. Una basal sin pico frena al hígado de forma pareja y da menos hipoglucemia nocturna.' } },
        { h: '3. Cuándo empezar insulina', html: `
<ul><li><b>DM1</b>: siempre, desde el diagnóstico. El páncreas ya no fabrica insulina: necesita basal y prandial (esquema <b>basal-bolo</b> o bomba).</li>
<li><b>DM2, de entrada</b>: cuando la tina ya se desbordó. <b>HbA1c mayor de 10 %</b>, glucosa de <b>300 mg/dL o más</b>, señales de que el cuerpo se está “comiendo” a sí mismo (<b>pérdida de peso</b>, mucha orina y sed) o <b>cetosis</b> (cetonas en sangre u orina). Sin insulina el cuerpo quema grasa y músculo; solo la insulina lo frena rápido.</li>
<li><b>DM2, escalando</b>: si con pastillas no llega a la meta. Antes de la insulina se prefiere un <b>arGLP-1</b> (como semaglutida o liraglutida): baja igual la glucosa, sin hipoglucemia y sin subir de peso.</li>
<li>También se usa en el <b>embarazo</b>, en el <b>hospital</b> y en la ERC avanzada.</li></ul>
<p>La insulina se suma, no sustituye: la <b>metformina se mantiene</b>.</p>`,
          check: { q: 'Hombre con DM2 que bajó 8 kg en 2 meses, orina mucho y tiene HbA1c de 11.5 %. ¿Qué le das?', opts: ['Insulina además de la metformina', 'Una segunda pastilla para la diabetes', 'Solo dieta y ejercicio más estrictos'], a: 0, why: 'Pérdida de peso con HbA1c mayor de 10 % indica falta grave de insulina: el cuerpo se está consumiendo. Ninguna pastilla lo frena tan rápido.' } },
        { h: '4. La basal: iniciar y ajustar', html: `
<p>Para cerrar la llave del hígado:</p>
<ul><li><b>Dosis inicial</b>: <b>10 U al día</b> o <b>0.1–0.2 U/kg/día</b> de glargina o degludec (o NPH al acostarse).</li>
<li><b>Cómo se ajusta</b>: con la <b>glucosa en ayuno</b>, porque en ayuno solo está abierta la llave del hígado. Se sube <b>2 U cada 3 días</b> hasta llegar a <b>80–130 mg/dL</b>.</li>
<li>Si aparece hipoglucemia sin causa clara, <b>baja la dosis 10–20 %</b>.</li>
<li><b>Las pastillas</b>: la metformina se queda. La <b>sulfonilurea</b> (glibenclamida, glimepirida) se <b>suspende o reduce</b>: obliga al páncreas a soltar insulina aunque la glucosa ya esté baja y suma hipoglucemias.</li></ul>
<p><b>Ojo con pasarse</b>: si la basal ya supera <b>0.5 U/kg/día</b> y la glucosa sigue alta después de comer, el problema ya no es el hígado sino la comida. Subir más la basal solo vacía la tina de noche.</p>`,
          check: { q: 'Paciente con glargina: sus glucosas en ayuno son 170, 165 y 172, sin hipoglucemias. ¿Qué haces?', opts: ['Subir la glargina 2 U cada 3 días', 'Agregar ultrarrápida en cada comida', 'Cambiar la glargina por NPH nocturna'], a: 0, why: 'La glucosa en ayuno mide qué tan cerrada está la llave del hígado, y eso depende de la basal. Se sube poco a poco hasta llegar a 80–130.' } },
        { h: '5. Cuando la basal ya no alcanza: cubrir las comidas', html: `
<p>Si la glucosa en <b>ayuno ya está en meta</b> pero la <b>HbA1c</b> (el promedio de 3 meses) sigue alta, la tina se desborda <b>después de comer</b>. Falta la <b>prandial</b>:</p>
<ul><li>Empieza con <b>4 U (o 10 % de la basal)</b> de ultrarrápida antes de la <b>comida más grande</b>, y ve subiendo. Otra opción es agregar un arGLP-1.</li>
<li>Si hace falta en todas las comidas, ya es <b>basal-bolo</b>: basal más ultrarrápida antes de cada comida. Es lo que más se parece a un páncreas sano.</li></ul>
<p><b>En el hospital</b> la meta es <b>140–180 mg/dL</b>. Al que come se le da <b>basal-bolo más corrección</b> (unidades extra si la glucosa sale alta). La <b>escala móvil sola</b> (insulina solo cuando la glucosa ya subió) se desaconseja: siempre llega tarde.</p>
<p class="small muted">Prednisona en la mañana: la glucosa sube en la tarde. Se cubre con NPH en la mañana, junto con el esteroide.</p>`,
          check: { q: 'Paciente con glargina 0.4 U/kg: ayuno de 110, pero HbA1c de 8.5 %. ¿Qué haces?', opts: ['Subir la glargina hasta normalizar la HbA1c', 'Cambiar la glargina por NPH dos veces al día', 'Agregar ultrarrápida antes de la comida mayor'], a: 2, why: 'Con el ayuno en meta, la llave del hígado ya está cerrada: lo que se desborda es la comida. Subir la basal solo daría hipoglucemias de noche.' } },
        { h: '6. Cuando la tina se vacía: hipoglucemia', html: `
<p><b>Hipoglucemia</b> es glucosa <b>menor de 70 mg/dL</b>. Avisa de dos formas:</p>
<ul><li>la <b>alarma</b> (adrenalina): temblor, sudor, palpitaciones, hambre. Los <b>betabloqueadores</b> la apagan;</li>
<li>el <b>cerebro sin combustible</b>: confusión, conducta rara, convulsiones, coma.</li></ul>
<p><b>Si está despierto y puede tragar</b>: <b>regla del 15</b>. 15 g de glucosa oral, revisa a los 15 min y repite si sigue menor de 70. <b>Si está inconsciente</b>: <b>glucagón</b> (IM, SC o nasal), que abre de golpe la llave del hígado, o <b>dextrosa al 50 % IV</b>.</p>
<p><b>La glucosa de las 3 a. m.</b> separa dos causas de glucosa alta al despertar:</p>
<ul><li><b>Fenómeno del alba</b>: de madrugada suben hormonas que abren la llave del hígado; a las 3 a. m. no hay hipoglucemia → <b>sube</b> la basal.</li>
<li><b>Efecto Somogyi</b>: a las 3 a. m. hay hipoglucemia y luego rebote → <b>baja</b> la dosis de la noche.</li></ul>
<p class="small muted">Hoy se sabe que ese rebote es raro, pero la regla no cambia: hipoglucemia de madrugada → baja la dosis.</p>`,
          check: { q: 'Glucosa de ayuno de 210. A las 3 a. m. midieron 48. ¿Qué haces con la insulina de la noche?', opts: ['Subirla para bajar la de ayuno', 'Bajarla para evitar la hipoglucemia', 'Dejarla igual y sumar metformina'], a: 1, why: 'El 48 de madrugada dice que la tina se vació por exceso de insulina; el 210 de la mañana es un rebote. Subir la dosis lo empeoraría.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>DM2 con <b>HbA1c mayor de 10 %</b>, pérdida de peso o cetosis → <b>insulina desde el inicio</b>, junto con metformina.</li>
<li>Basal: <b>10 U o 0.1–0.2 U/kg</b>; se ajusta con la <b>glucosa en ayuno</b>, +2 U cada 3 días hasta <b>80–130</b>.</li>
<li>Ayuno en meta y HbA1c alta → <b>agrega prandial</b> (o arGLP-1); no subas la basal.</li>
<li>Insulina IV en la cetoacidosis → <b>regular</b>. Paciente inconsciente con glucosa de 38 en casa → <b>glucagón</b>.</li>
<li>Al iniciar basal en alguien que toma glibenclamida → <b>suspende o reduce la sulfonilurea</b>.</li></ul>
<p><b>La trampa</b>: glucosa alta en ayuno no siempre es falta de insulina. Si a las 3 a. m. hay hipoglucemia (Somogyi), subir la dosis lo empeora. <b>Mide la glucosa de madrugada</b>.</p>`,
          check: { q: 'Paciente hospitalizado que come normal tiene glucosas de 250 con escala móvil sola. ¿Qué es mejor?', opts: ['Basal-bolo con dosis de corrección', 'Escala móvil con dosis más altas', 'Quitarle los dulces y esperar'], a: 0, why: 'La escala móvil sola da insulina cuando la glucosa ya subió, así que siempre llega tarde. La basal y el bolo se adelantan al hígado y a la comida.' } }
      ] },

    hipotiroidismo: { title: 'Hipotiroidismo desde cero', intro: 'Piensa en la tiroides como la caldera de una casa y en la hipófisis como su termostato. Al terminar vas a poder leer la TSH y la T4 libre, explicar los síntomas y dar levotiroxina sin caer en las trampas.',
      steps: [
        { h: '1. El termostato y la caldera', html: `
<p>Piensa en tu cuerpo como una casa con <b>calefacción</b>:</p>
<ul><li>la <b>tiroides</b> es la <b>caldera</b>: fabrica <b>T4</b> (y algo de T3), las hormonas que mantienen el “fuego” del metabolismo: calor, latido, movimiento del intestino, energía;</li>
<li>la <b>hipófisis</b> es el <b>termostato</b>: mide cuánta hormona hay y, si falta, manda la orden <b>TSH</b> (“¡prende más!”).</li></ul>
<p>Si la caldera se descompone, la casa se enfría y el termostato <b>grita</b>: la <b>TSH sube</b> mucho mientras la <b>T4 libre baja</b>. Es el <b>hipotiroidismo primario</b>, el 95 % de los casos.</p>
<p>Si lo que se descompone es el termostato, nadie pide calor: la T4 libre baja, pero la <b>TSH sale baja o “normal”</b>. Es el <b>hipotiroidismo central</b>, raro.</p>
<p>El termostato es muy sensible: la <b>TSH cambia antes que la T4</b>. Por eso es el mejor tamizaje.</p>`,
          check: { q: 'Mujer con T4 libre baja y TSH de 40. ¿Dónde está la falla?', opts: ['En la tiroides: la caldera no responde', 'En la hipófisis: el termostato no manda', 'En los dos órganos al mismo tiempo'], a: 0, why: 'La TSH alta indica que el termostato sí funciona y grita pidiendo calor. Si la falla fuera de la hipófisis, la TSH estaría baja o normal.' } },
        { h: '2. Por qué se apaga la caldera', html: `
<ul><li><b>Tiroiditis de Hashimoto</b>: la causa <b>número 1</b> donde se come suficiente yodo. Las defensas atacan la caldera poco a poco. Se reconoce por los anticuerpos <b>anti-TPO</b>.</li>
<li><b>Falta de yodo</b>: el yodo es la materia prima de la T4. Es la causa número 1 en el mundo.</li>
<li><b>La quitaron o la quemaron</b>: después de una tiroidectomía o de yodo radiactivo.</li>
<li><b>Fármacos</b>: <b>amiodarona</b> y <b>litio</b>.</li>
<li><b>Tiroiditis</b> que inflaman la caldera: primero se sale la hormona guardada (unas semanas de exceso) y después queda apagada un tiempo. Son la de <b>De Quervain</b> (sigue a un virus y el cuello <b>duele</b>) y la <b>posparto</b> (no duele).</li>
<li><b>Riedel</b>, muy rara: la caldera se vuelve fibrosa, “dura como piedra”.</li></ul>
<p>El <b>central</b> es raro: tumores de hipófisis, cirugía o <b>Sheehan</b> (infarto de la hipófisis tras una hemorragia del parto).</p>`,
          check: { q: 'Mujer de 40 años con fatiga, TSH alta y anti-TPO positivos. ¿Cuál es la causa más probable?', opts: ['Tiroiditis de De Quervain', 'Falta de yodo en la dieta', 'Tiroiditis de Hashimoto'], a: 2, why: 'Los anti-TPO dicen que las defensas atacan la tiroides: eso es Hashimoto. De Quervain duele y sigue a un virus; la falta de yodo es rara donde la sal lleva yodo.' } },
        { h: '3. La casa fría y lenta: los síntomas', html: `
<p>Con poca hormona, todo el cuerpo trabaja <b>en cámara lenta</b> y produce <b>menos calor</b>:</p>
<ul><li><b>Frío</b>: no tolera el frío; piel seca y fría.</li>
<li><b>Lento</b>: fatiga, sueño, depresión, <b>bradicardia</b>, <b>estreñimiento</b> (el intestino se mueve poco) y <b>reflejos que regresan lento</b>.</li>
<li><b>Gasta poco</b>: sube unos kilos, sobre todo por agua retenida, aunque coma poco.</li>
<li><b>Se acumula agua y material en los tejidos</b>: cara hinchada, voz ronca, <b>edema que no deja fóvea</b> (mixedema), derrame pericárdico.</li>
<li><b>Menstruación abundante</b> (menorragia).</li></ul>
<p>Los <b>laboratorios</b> también van lentos: el hígado limpia menos colesterol (<b>LDL alto</b>), el riñón elimina menos agua (<b>sodio bajo</b>), el músculo se daña (<b>CK alta</b>) y puede haber anemia. La <b>PRL</b> sube porque la señal del hipotálamo que pide TSH también estimula la PRL.</p>`,
          check: { q: 'Paciente con LDL nuevo de 210, estreñimiento y frío constante. ¿Qué pides antes de iniciar una estatina?', opts: ['Otro perfil de lípidos en ayuno', 'TSH para buscar hipotiroidismo', 'Ultrasonido del hígado y vías'], a: 1, why: 'Con poca hormona tiroidea el hígado limpia menos colesterol. Al tratar el hipotiroidismo el LDL baja, y la estatina podría no hacer falta.' } },
        { h: '4. Leer el termostato: TSH y T4 libre', html: `
<p>Se pide primero la <b>TSH</b> y se confirma con la <b>T4 libre</b> (la que va suelta en la sangre y sí funciona). Hay 4 patrones:</p>
<ul><li><b>TSH alta + T4 libre baja</b> → hipotiroidismo <b>primario</b> (falla la caldera). Pide <b>anti-TPO</b> para Hashimoto.</li>
<li><b>TSH alta + T4 libre normal</b> → <b>subclínico</b>: el termostato grita y, por ahora, la caldera alcanza a cumplir.</li>
<li><b>TSH baja o normal + T4 libre baja</b> → <b>central</b> (falla el termostato). Revisa las otras hormonas de la hipófisis, sobre todo el cortisol.</li>
<li><b>Paciente grave en la UCI</b> con T3 baja y TSH normal o baja → <b>síndrome del eutiroideo enfermo</b>: el cuerpo baja el fuego para ahorrar energía mientras está grave. La tiroides está sana y <b>no se trata</b>. Por eso no conviene pedir perfil tiroideo al paciente crítico sin una sospecha fuerte.</li></ul>`,
          check: { q: 'Paciente en la UCI por sepsis: T3 baja, TSH normal y T4 libre normal. ¿Qué haces?', opts: ['Iniciar levotiroxina por vía IV', 'Dar T3 para corregir la cifra', 'No tratar y repetir al recuperarse'], a: 2, why: 'Durante una enfermedad grave el cuerpo baja la T3 para ahorrar energía, pero la tiroides está sana. Dar hormona no ayuda: se revalora cuando el paciente se recupera.' } },
        { h: '5. El tratamiento: reponer la hormona', html: `
<p>Como la caldera no produce, le das la hormona ya hecha: <b>levotiroxina</b> (T4).</p>
<ul><li><b>Dosis</b>: <b>1.6 µg/kg/día</b>, en <b>ayunas</b> y separada del <b>calcio, el hierro y los IBP</b>, que estorban su absorción.</li>
<li><b>Ancianos o con angina</b>: empieza con <b>25–50 µg</b> y sube despacio. Calentar de golpe una casa vieja acelera el corazón y puede provocar isquemia.</li>
<li><b>Control</b>: <b>TSH a las 6–8 semanas</b> de cada cambio, que es lo que tarda en estabilizarse; luego cada año. En el <b>central</b> se ajusta con la <b>T4 libre</b>, porque ese termostato no sirve para medir.</li>
<li><b>Embarazo</b>: el bebé también usa la calefacción → <b>sube la dosis 25–30 %</b> en cuanto se confirma.</li>
<li><b>Subclínico</b>: se trata si la <b>TSH es de 10 o más</b>. Por debajo de 10 se decide caso por caso: pesan el embarazo o el deseo de embarazo, los síntomas y los anti-TPO.</li></ul>
<p class="small muted">Pasarse de dosis también daña: fibrilación auricular y osteoporosis, sobre todo en ancianas.</p>`,
          check: { q: 'Hombre de 75 años con angina estable y TSH de 30. ¿Cómo inicias la levotiroxina?', opts: ['Dosis baja y subir despacio', 'Dosis completa según su peso', 'Esperar a que la TSH baje sola'], a: 0, why: 'La hormona tiroidea acelera el corazón y le hace gastar más oxígeno. En un corazón con isquemia, la dosis completa de golpe puede desatar angina o un infarto.' } },
        { h: '6. Coma mixedematoso: la casa congelada', html: `
<p>Es el hipotiroidismo grave que se descompensa, casi siempre por un empujón: <b>infección</b>, frío, cirugía o <b>sedantes</b>.</p>
<p>La casa se congela y todo se apaga: <b>alteración mental</b>, <b>hipotermia</b>, bradicardia, hipotensión, respira poco (<b>hipoventilación</b>, con CO₂ alto), <b>sodio bajo</b> y <b>glucosa baja</b>.</p>
<p><b>Tratamiento en la UCI</b>, en este orden:</p>
<ul><li>asegurar la vía aérea y la ventilación;</li>
<li><b>hidrocortisona IV primero</b>: puede haber una insuficiencia suprarrenal escondida, y la hormona tiroidea gastaría el poco cortisol que queda;</li>
<li>después <b>levotiroxina IV</b>;</li>
<li>calentar con cobijas (<b>calentamiento pasivo</b>): el calor externo intenso dilata los vasos y baja más la presión;</li>
<li>dar glucosa y tratar lo que lo desencadenó.</li></ul>`,
          check: { q: 'Mujer de 80 años con hipotiroidismo y neumonía: 33 °C, sodio de 122 y somnolienta. Ya aseguraste la vía aérea. ¿Qué sigue?', opts: ['Levotiroxina IV en dosis alta', 'Hidrocortisona IV, luego levotiroxina', 'Calentamiento rápido con calor externo'], a: 1, why: 'Puede tener una insuficiencia suprarrenal escondida: si das hormona tiroidea primero, gasta el poco cortisol que queda y se cae la presión. Primero cortisol, después tiroides.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Mejor tamizaje: <b>TSH</b>; se confirma con <b>T4 libre</b>. Causa más común donde hay yodo suficiente: <b>Hashimoto</b> (anti-TPO).</li>
<li>Tratamiento: <b>levotiroxina</b> en ayunas, con control de <b>TSH a las 6–8 semanas</b>. Anciano o con cardiopatía isquémica → <b>dosis baja</b>.</li>
<li>Embarazada con hipotiroidismo → <b>sube la dosis</b> en cuanto se confirma.</li>
<li>Coma con hipotermia e hiponatremia → <b>hidrocortisona y luego levotiroxina IV</b>.</li>
<li>Tiroides dolorosa con fiebre después de un virus → <b>De Quervain</b> → AINE.</li></ul>
<p><b>La trampa</b>: en el hipotiroidismo <b>central</b> la TSH sale normal o baja. Si ajustas la levotiroxina con la TSH, lo dejas hipotiroideo: <b>ajusta con la T4 libre</b>.</p>`,
          check: { q: 'Paciente operado de un adenoma de hipófisis toma levotiroxina: TSH de 0.2 y T4 libre baja. ¿Qué haces?', opts: ['Bajar la dosis, porque la TSH está baja', 'Dejar igual, porque la TSH no está alta', 'Subir la dosis, porque la T4 libre es baja'], a: 2, why: 'Su termostato no funciona, así que la TSH no refleja cuánta hormona le falta. La T4 libre baja dice que todavía le falta: hay que subir la dosis.' } }
      ] }
  }
};
