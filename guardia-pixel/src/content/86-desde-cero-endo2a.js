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
          check: { q: 'Un adenoma de 3 cm no produce ninguna hormona. ¿Puede dar síntomas?', opts: ['No: si no secreta nada, no molesta', 'Solo si se vuelve un cáncer', 'Sí: al crecer aplasta lo que tiene cerca'], a: 2, why: 'Un adenoma molesta por lo que secreta o por lo que comprime. Aunque no secrete, al crecer aprieta el quiasma y a los otros operadores.' } },
        { h: '2. Cuando el tumor crece: lo que aplasta', html: `
<p>Un <b>microadenoma</b> mide menos de 1 cm; un <b>macroadenoma</b>, 1 cm o más. Los grandes son los que aplastan:</p>
<ul><li><b>Arriba, el quiasma</b>: ahí se cruzan las fibras que ven hacia los lados. Por eso se pierde la visión de los dos lados: <b>hemianopsia bitemporal</b>. También da <b>cefalea</b>.</li>
<li><b>A los lados, el seno cavernoso</b>: por ahí pasan los nervios que mueven el ojo (pares III, IV y VI). Si se aplastan, hay visión doble.</li>
<li><b>Los otros operadores</b>: se apagan en un orden típico, <b>GH → LH/FSH → TSH → ACTH</b>. Eso es el <b>hipopituitarismo</b>. Perder la ACTH (y con ella el cortisol) es lo más peligroso.</li>
<li><b>El cable (tallo)</b>: si se aplasta, el “cállate” (dopamina) ya no llega y la <b>PRL sube un poco</b> mientras las demás bajan. Es el <b>efecto tallo</b>.</li></ul>`,
          check: { q: 'Hombre con un adenoma de 3 cm, PRL apenas alta (60 ng/mL) y pérdida de la visión a los lados. ¿Qué explica mejor la PRL alta?', opts: ['El tumor aplasta el tallo y la dopamina no llega', 'Es un prolactinoma que fabrica mucha prolactina', 'La compresión del quiasma estimula la prolactina'], a: 0, why: 'Un prolactinoma de 3 cm daría PRL en cientos o miles. Una PRL apenas alta con un tumor grande indica que se perdió el freno de dopamina por el tallo aplastado.' } },
        { h: '3. Prolactinoma: el operador que no se calla', html: `
<p>Es el adenoma que secreta <b>más común</b>. La PRL alta hace dos cosas: produce leche (<b>galactorrea</b>) y <b>apaga ovarios y testículos</b>.</p>
<ul><li><b>Mujer</b>: amenorrea, galactorrea e infertilidad. Lo nota pronto, así que suele ser <b>micro</b>.</li>
<li><b>Hombre</b>: baja la libido y hay disfunción eréctil. Consulta tarde, ya con un <b>macro</b>.</li></ul>
<p>Antes de culpar al tumor, descarta lo que también sube la PRL: <b>embarazo</b>, <b>hipotiroidismo</b>, <b>fármacos</b> que bloquean la dopamina (antipsicóticos, metoclopramida) y ERC. Una PRL <b>mayor de 250 ng/mL</b> casi siempre es prolactinoma.</p>
<p>El tratamiento le devuelve el “cállate”: un <b>agonista de dopamina</b>, la <b>cabergolina</b>. Encoge el tumor aunque sea grande y ya afecte la vista. La cirugía queda para quien no responde o no la tolera.</p>
<p class="small muted">Efecto gancho: un tumor gigante con PRL “casi normal” puede ser un error del laboratorio por exceso de PRL. Se pide <b>diluir la muestra</b>.</p>`,
          check: { q: 'Hombre de 45 años con disfunción eréctil, hemianopsia bitemporal y PRL de 3,000 ng/mL. ¿Qué haces primero?', opts: ['Cirugía transesfenoidal urgente', 'Cabergolina por vía oral', 'Radioterapia a la hipófisis'], a: 1, why: 'Una PRL tan alta es un prolactinoma grande. La cabergolina le devuelve el freno de dopamina, encoge el tumor y suele recuperar la vista sin cirugía.' } },
        { h: '4. Acromegalia: el operador del crecimiento', html: `
<p>Si el que grita es el operador de la <b>GH</b> (hormona de crecimiento), el hígado responde fabricando <b>IGF-1</b>, que es la que hace crecer los tejidos. En el adulto los huesos largos ya no crecen, así que crecen <b>las puntas y las partes blandas</b>:</p>
<ul><li>manos y pies (ya no le quedan los <b>anillos ni los zapatos</b>), mandíbula salida, dientes separados, lengua grande, piel gruesa y sudorosa;</li>
<li>también crece por dentro: túnel del carpo, apnea del sueño, corazón grande, <b>pólipos de colon</b>;</li>
<li>la GH se opone a la insulina: aparecen <b>diabetes</b> e hipertensión.</li></ul>
<p><b>Diagnóstico</b>: se mide la <b>IGF-1</b>. Se confirma dando <b>75 g de glucosa</b>: en una persona sana la GH baja; en la acromegalia <b>no baja</b>. Después, RM.</p>
<p><b>Tratamiento</b>: <b>cirugía transesfenoidal</b> (se entra por la nariz). Si queda tumor: análogos de somatostatina (octreotida), pegvisomant o radioterapia.</p>`,
          check: { q: 'Paciente con manos grandes y diabetes nueva. ¿Por qué pides IGF-1 y no una GH aislada?', opts: ['La IGF-1 la fabrica el propio adenoma', 'La GH solo se puede medir en niños', 'La GH sube y baja; la IGF-1 es estable'], a: 2, why: 'La GH sale en pulsos, así que una sola medición puede salir normal o alta por casualidad. La IGF-1 refleja la GH de todo el día.' } },
        { h: '5. Enfermedad de Cushing: el operador del estrés', html: `
<p>Si el que grita es el operador de la <b>ACTH</b>, las suprarrenales fabrican <b>cortisol</b> de más. Es la causa más común de Cushing que nace dentro del cuerpo (fuera de los esteroides que el paciente toma).</p>
<p>Se busca en dos pasos:</p>
<ul><li><b>¿Hay cortisol de más?</b> Necesitas <b>2 pruebas positivas</b>: cortisol en orina de 24 h, cortisol en saliva a medianoche (debería estar bajo) o supresión con <b>1 mg de dexametasona</b>. La dexametasona es un esteroide que en una persona sana apaga la ACTH de la noche, y el cortisol de la mañana sale bajo.</li>
<li><b>¿De dónde viene?</b> Mide la <b>ACTH</b>. Si está <b>baja</b>, el problema es la suprarrenal. Si está <b>normal o alta</b>, alguien manda la orden → <b>RM de hipófisis</b>. Si la RM no lo encuentra, se toma sangre directo de las venas que drenan la hipófisis: <b>cateterismo de senos petrosos</b>.</li></ul>
<p><b>Tratamiento</b>: cirugía transesfenoidal.</p>`,
          check: { q: 'Cushing ya confirmado, con ACTH alta. ¿Qué estudio sigue?', opts: ['TAC de las suprarrenales', 'RM de la hipófisis', 'Otra prueba con dexametasona'], a: 1, why: 'ACTH alta significa que alguien manda la orden, y lo más común es un adenoma de hipófisis. Con ACTH baja buscarías en la suprarrenal.' } },
        { h: '6. Cuando la central se apaga: reponer en orden', html: `
<p>Si los operadores dejan de trabajar (tumor, cirugía o <b>síndrome de Sheehan</b>: la hipófisis se infarta tras una hemorragia del parto y la primera pista es que <b>no puede lactar</b>), hay que <b>reponer las hormonas finales</b>.</p>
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
      ] }
  }
};
