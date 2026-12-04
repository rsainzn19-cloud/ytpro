// Complemento 3D (grupo endo): hipófisis no funcionante, CAD/EHH, insulina, hipo e hipertiroidismo, suprarrenal y calcio.
// Misma forma que 80-organos3d.js: cond3d.<tema> = { title, sum, scales: [{ organ, name?, focus?, ctx?, find }], stages?: [{ l, t, s, find?: { <órgano>: {...} } }] }
//   find.<idEstructura> = [2 causa | 1 afectado | 0 normal relevante, etiqueta, explicación]. La etapa 0 repite lo base; las demás reescriben todas las estructuras de su órgano.
//   La hipófisis del modelo es una sola pieza (sin lóbulos): la ADH se pinta en los núcleos supraóptico y paraventricular. Las paratiroides no vienen en ningún
//   modelo: en calcio no se pinta la tiroides como si fuera la causa; se muestran sus efectos en el riñón y el hueso.
const A = (l, d) => [1, l, d], N = (l, d) => [0, l, d], K = (l, d) => [2, l, d]; // K = la causa (naranja), A = lo dañado (rojo)
const PIT = ['pituitary-gland', 'optic-chiasm', 'hypothalamus', 'supraoptic-nuclei', 'paraventricular-nuclei']; // encuadra la silla turca y el hipotálamo
const BONES = ['bones-of-shoulder-girdle-and-arm', 'hip-bones', 'bones-of-leg-and-foot'];

export default {
  cond3d: {
    hipofnf: { title: 'Macroadenoma no funcionante y los trastornos de la ADH', sum: 'Un adenoma que no secreta nada crece y aplasta el quiasma, el tallo y la hipófisis sana. Arriba, en el hipotálamo, se fabrica la ADH: si falta hay diabetes insípida; si sobra, SIADH.',
      scales: [
        { organ: 'pituitary', focus: PIT, find: {
          'pituitary-gland': K('Hipófisis (macroadenoma)', 'Adenoma no funcionante ≥10 mm, el macroadenoma más común. Al aplastar la glándula sana se pierden GH → LH/FSH → TSH → ACTH: repón hidrocortisona antes que levotiroxina.'),
          'optic-chiasm': A('Quiasma óptico (hemianopsia)', 'El tumor lo empuja desde abajo: se pierden los dos campos externos (hemianopsia bitemporal). Con defecto visual se opera por vía transesfenoidal.'),
          'hypophyseal-portal-veins': A('Tallo y vasos porta', 'Aplastados: la dopamina del hipotálamo ya no llega y la PRL sube poco (<100–150). Es efecto tallo, no prolactinoma; la cabergolina no lo encoge.'),
          'right-cavernous-sinus': N('Seno cavernoso (lateral)', 'Si el tumor crece hacia los lados invade el seno cavernoso y comprime los pares III, IV, V1–V2 y VI: diplopía y ptosis.'),
          'supraoptic-nuclei': N('Núcleo supraóptico (ADH)', 'Aquí se fabrica la ADH, arriba del tumor: el adenoma casi nunca da DI de entrada. Si hay DI desde el inicio, piensa en craneofaringioma o metástasis.') } },
        { organ: 'kidneys', find: {
          'right-kidney': A('Túbulo colector (sin cortisol)', 'Sin ACTH falta cortisol y la ADH no se frena: el riñón retiene agua y el Na baja, imitando un SIADH. Se corrige con hidrocortisona.'),
          'left-kidney': A('Riñón izquierdo (Na bajo)', 'Antes de llamar SIADH a una hiponatremia euvolémica revisa TSH y cortisol de las 8 a. m.: el hipopituitarismo la imita.'),
          'right-renal-artery': N('Arteria renal (renina)', 'La aldosterona depende de la renina, no de la ACTH: en el hipopituitarismo no hay hiperkalemia ni hiperpigmentación.') } }
      ],
      stages: [
        { l: 'Macroadenoma', t: 'Efecto de masa', s: 'Cefalea, hemianopsia bitemporal e hipopituitarismo. PRL moderada por efecto tallo. Cirugía transesfenoidal si hay defecto visual o compresión.' },
        { l: 'Diabetes insípida', t: 'Falta ADH', s: 'Orina mucha y diluida (>3 L/día, <300 mOsm), sed y Na alto si no bebe. Si la orina se concentra >50% con desmopresina es central; si no, nefrogénica.',
          find: {
            pituitary: {
              'supraoptic-nuclei': K('Núcleo supraóptico (sin ADH)', 'DI central (AVP-D): estas neuronas se dañan por cirugía de hipófisis, trauma, craneofaringioma o infiltración. Se trata con desmopresina.'),
              'paraventricular-nuclei': A('Núcleo paraventricular', 'También fabrica ADH: la DI se vuelve permanente cuando se pierde más del 80–90% de estas neuronas.'),
              'pituitary-gland': N('Hipófisis (lóbulo posterior)', 'Solo guarda y libera la ADH. Tras cirugía la respuesta es trifásica: DI (días 1–2), SIADH (días 6–10) y DI permanente.'),
              'optic-chiasm': N('Quiasma óptico', 'Sin compresión en la DI pura; si además hay defecto visual, busca un tumor selar.'),
              'hypophyseal-portal-veins': N('Tallo y vasos porta', 'Corren por el tallo junto a los axones que bajan la ADH a la hipófisis posterior: si un trauma o una cirugía cortan el tallo, aparece DI.'),
              'right-cavernous-sinus': N('Seno cavernoso', 'Normal.') },
            kidneys: {
              'right-kidney': A('Túbulo colector (sin ADH)', 'Sin ADH no se insertan acuaporinas 2 (receptor V2): sale mucha orina diluida y el Na sube si el paciente no puede beber.'),
              'left-kidney': A('Colector (si es nefrogénica)', 'Otra causa, en el riñón: hay ADH pero no la oye: litio (la más común), hipercalcemia, hipokalemia. Tiazida, y amilorida si es por litio.'),
              'right-renal-artery': N('Arteria renal', 'Flujo normal: la DI es un problema de ADH, no de perfusión.') } } },
        { l: 'SIADH', t: 'Sobra ADH', s: 'Hiponatremia euvolémica con orina concentrada y Na urinario >30, con TSH y cortisol normales. Restricción hídrica; salina al 3% si convulsiona; no subir el Na >8–10 en 24 h.',
          find: {
            pituitary: {
              'supraoptic-nuclei': K('Núcleo supraóptico (ADH de más)', 'Suelta ADH sin estímulo: EVC, meningitis, trauma, dolor, náusea, ISRS, carbamazepina o el posoperatorio.'),
              'paraventricular-nuclei': A('Núcleo paraventricular', 'También libera ADH de más. Ojo: en el cáncer pulmonar de células pequeñas la ADH no sale de aquí, la fabrica el tumor (ectópica).'),
              'pituitary-gland': N('Hipófisis (lóbulo posterior)', 'Libera la ADH que sobra. Antes de llamarlo SIADH descarta hipotiroidismo e insuficiencia suprarrenal.'),
              'optic-chiasm': N('Quiasma óptico', 'Sin compresión: el SIADH no es un problema de masa selar.'),
              'hypophyseal-portal-veins': N('Tallo y vasos porta', 'Íntegros.'),
              'right-cavernous-sinus': N('Seno cavernoso', 'Normal.') },
            kidneys: {
              'right-kidney': A('Túbulo colector (retiene agua)', 'Reabsorbe agua libre de más: orina concentrada (>100 mOsm) y sangre diluida (Na <135, osmolaridad <275), sin edema.'),
              'left-kidney': A('Riñón (Na urinario >30)', 'El poco volumen extra hace que tire sodio: Na urinario >30 y ácido úrico bajo. Por eso no hay edema.'),
              'right-renal-artery': N('Arteria renal (euvolemia)', 'Volumen normal: con hipovolemia (Na urinario <30) o con edema ya no es SIADH.') } } }
      ] },

    cad: { title: 'Cetoacidosis diabética y estado hiperosmolar', sum: 'Sin insulina el hígado fabrica glucosa y cetonas sin freno; la glucosa sale por la orina arrastrando agua y potasio: acidosis, deshidratación y K corporal vacío.',
      scales: [
        { organ: 'pancreas', find: {
          'pancreatic-body-and-tail': K('Islotes: sin insulina', 'En la DM1 las células β están destruidas: déficit absoluto de insulina. Sin ella se activa la lipólisis y el hígado fabrica cetonas (acidosis con brecha alta).'),
          'portal-vein': A('Vena porta (llega sin insulina)', 'La insulina del páncreas va directo al hígado por aquí. Sin ella el hígado fabrica glucosa y cetonas sin freno; la insulina IV 0.1 U/kg/h es lo que lo apaga.'),
          'pancreatic-head': N('Cabeza del páncreas', 'La pancreatitis puede desencadenar la CAD, pero la amilasa (y a veces la lipasa) sube en la CAD sin pancreatitis: decide con la clínica y la imagen.') } },
        { organ: 'kidneys', find: {
          'right-kidney': A('Riñón (diuresis osmótica)', 'La glucosa rebasa la capacidad del túbulo y arrastra agua: poliuria y deshidratación. Por eso lo primero son líquidos, 1–1.5 L en la 1.ª hora.'),
          'left-kidney': A('Riñón izquierdo (pierde K)', 'Con el agua se van K, fósforo y magnesio: el K corporal está bajo aunque el sérico salga normal o alto. Con K <3.5 no inicies insulina.'),
          'right-renal-artery': A('Arteria renal (hipovolemia)', 'Llega poca sangre: la creatinina sube (LRA prerrenal) y mejora con los líquidos.'),
          'right-ureter': N('Uretero (sin obstrucción)', 'Sin obstrucción: la poliuria es por glucosa en la orina. Busca IVU, uno de los desencadenantes más comunes.') } }
      ],
      stages: [
        { l: 'Cetoacidosis', t: 'Horas · DM1', s: 'Glucosa ≥200, β-hidroxibutirato ≥3 y pH <7.3 o HCO₃ <18: Kussmaul y aliento a manzana. Líquidos → K → insulina → dextrosa a <250 sin quitar la insulina.' },
        { l: 'Hiperosmolar', t: 'Días · DM2 anciano', s: 'Glucosa ≥600 y osmolaridad efectiva >300 sin acidosis importante: confusión a coma y un déficit de 8–10 L de agua.',
          find: {
            pancreas: {
              'pancreatic-body-and-tail': K('Islotes: algo de insulina', 'Déficit relativo (DM2): la poca insulina que queda frena las cetonas pero no la glucosa, que sube a ≥600 en días.'),
              'portal-vein': A('Vena porta (poca insulina)', 'Llega insulina suficiente para frenar la cetogénesis (β-hidroxibutirato <3) pero no la producción de glucosa.'),
              'pancreatic-head': N('Cabeza del páncreas', 'Sin cambios.') },
            kidneys: {
              'right-kidney': A('Riñón (días de glucosuria)', 'Días de diuresis osmótica: deshidratación extrema y osmolaridad >300; la confusión va con la osmolaridad.'),
              'left-kidney': A('Riñón izquierdo (pierde K)', 'También pierde K, fósforo y magnesio: misma regla de K antes de la insulina.'),
              'right-renal-artery': A('Arteria renal (hipovolemia)', 'LRA prerrenal frecuente: líquidos primero y baja la osmolaridad sin prisa (≤3–8 mOsm/kg/h) para no causar edema cerebral.'),
              'right-ureter': N('Uretero (sin obstrucción)', 'Sin obstrucción; la infección (neumonía, IVU) es el desencadenante más común. La EHH da más trombosis: profilaxis con heparina.') } } },
        { l: 'CAD euglucémica', t: 'iSGLT2 · embarazo', s: 'Acidosis con cetonas y glucosa <250: si hay acidosis con brecha alta, mide cetonas aunque la glucosa no impresione.',
          find: {
            pancreas: {
              'pancreatic-body-and-tail': A('Islotes: insulina insuficiente', 'Ayuno, cirugía o dosis menor de insulina: no alcanza para frenar las cetonas aunque la glucosa no sea alta.'),
              'portal-vein': A('Vena porta (poca insulina)', 'Más glucagón que insulina llega al hígado: fabrica cetonas.'),
              'pancreatic-head': N('Cabeza del páncreas', 'Sin cambios.') },
            kidneys: {
              'left-kidney': K('Túbulo proximal (iSGLT2)', 'El iSGLT2 tira glucosa por la orina: la glucosa queda <250 y la cetosis pasa inadvertida. Suspéndelo 3 días antes de una cirugía.'),
              'right-kidney': A('Riñón (diuresis osmótica)', 'La glucosuria sigue arrastrando agua: deshidratación.'),
              'right-renal-artery': N('Arteria renal', 'Hidrata igual: el tratamiento es el mismo, con dextrosa desde el inicio.'),
              'right-ureter': N('Uretero (sin obstrucción)', 'Sin obstrucción: la glucosa sale en la orina aunque en la sangre no esté tan alta.') } } }
      ] },

    insulina: { title: 'Falla de la célula β: qué reemplaza la insulina', sum: 'Las células β sueltan un goteo basal que frena al hígado en ayuno y un pico con cada comida. La basal inyectada imita el goteo y la prandial el pico; el riñón la elimina.',
      scales: [
        { organ: 'pancreas', find: {
          'pancreatic-body-and-tail': K('Islotes (células β que fallan)', 'En la DM1 ya no hay insulina; en la DM2 la célula β se agota con los años. Inicia insulina de entrada si HbA1c >10%, glucosa ≥300, pérdida de peso o cetosis.'),
          'portal-vein': A('Vena porta (insulina basal)', 'La insulina normal llega primero al hígado y frena la glucosa de ayuno. La basal (glargina, degludec) lo imita: 10 U o 0.1–0.2 U/kg y +2 U cada 3 días hasta ayuno 80–130.'),
          duodenum: N('Duodeno (incretinas)', 'Con la comida el intestino suelta incretinas (GIP aquí, GLP-1 más abajo) que suben la insulina. En DM2 se prefiere un arGLP-1 antes que la insulina, salvo HbA1c >10%, glucosa ≥300 o catabolismo.') } },
        { organ: 'kidneys', find: {
          'right-kidney': A('Riñón (depura la insulina)', 'El riñón elimina buena parte de la insulina: en la ERC dura más y da hipoglucemia. Con ERC, en el hospital empieza con 0.2–0.3 U/kg/día.'),
          'left-kidney': A('Riñón izquierdo (sulfonilureas)', 'La glibenclamida se acumula en la ERC: hipoglucemia que dura; vigila 24 h. Al iniciar insulina se suspende o baja la sulfonilurea.'),
          'right-renal-artery': N('Arteria renal (TFG)', 'La TFG decide los orales que siguen con la insulina: la metformina se mantiene, salvo con TFG <30.') } }
      ],
      stages: [
        { l: 'Basal', t: 'Ayuno y noche', s: 'La basal frena al hígado: se titula con la glucosa en ayuno. Si pasa de 0.5 U/kg/día o el ayuno ya está en meta, deja de subirla (sobrebasalización).' },
        { l: 'Prandial', t: 'Cada comida', s: 'Ayuno en meta pero HbA1c alta = problema posprandial: 4 U o 10% de la basal de ultrarrápida antes de la comida más grande.',
          find: { pancreas: {
            'pancreatic-body-and-tail': K('Islotes (sin pico al comer)', 'Normalmente sueltan un pico de insulina con cada comida; la célula β que falla no lo hace y la glucosa posprandial sube.'),
            duodenum: A('Duodeno (llega la glucosa)', 'Aquí empieza a absorberse la comida: la ultrarrápida (lispro, aspart) se pone justo antes de comer; la regular, 30 min antes.'),
            'portal-vein': N('Vena porta (basal en meta)', 'Si el ayuno ya está en 80–130 no subas más la basal: agrega prandial o un arGLP-1.') } } }
      ] },

    hipotiroidismo: { title: 'Hipotiroidismo primario (Hashimoto) y central', sum: 'Los anticuerpos destruyen la tiroides y la T4 baja; la hipófisis, sin freno, sube la TSH. Por eso la TSH alta es el mejor tamizaje del hipotiroidismo primario.',
      scales: [
        { organ: 'esophagus', name: 'Tiroides', focus: ['thyroid-gland', 'trachea'], find: {
          'thyroid-gland': K('Tiroides (Hashimoto)', 'Autoinmune, con anti-TPO: no fabrica T4 y puede dar bocio firme (riesgo de linfoma). Levotiroxina 1.6 µg/kg/día en ayunas, lejos del calcio, hierro e IBP.'),
          'recurrent-laryngeal-nerves': N('Laríngeos recurrentes', 'Pasan detrás de la tiroides. La voz ronca del hipotiroidismo es por edema de las cuerdas, no por lesión de estos nervios.'),
          trachea: N('Tráquea', 'Un bocio grande puede comprimirla. El ultrasonido solo se pide si hay un nódulo palpable.') } },
        { organ: 'pituitary', focus: PIT, find: {
          'pituitary-gland': A('Hipófisis (TSH alta)', 'Sin el freno de la T4 sube la TSH: TSH alta con T4 libre baja es primario. Se revisa la TSH 6–8 semanas después de cada ajuste.'),
          'paraventricular-nuclei': A('Núcleo paraventricular (TRH)', 'Aquí se fabrica la TRH; sin el freno de la T4 sube, y además estimula la prolactina: por eso el hipotiroidismo puede dar hiperprolactinemia.'),
          'optic-chiasm': N('Quiasma óptico', 'Sin compresión en el primario. Si la T4 está baja con TSH normal, estudia la hipófisis: puede ser un tumor.') } }
      ],
      stages: [
        { l: 'Primario', t: '95% de los casos', s: 'TSH alta con T4 libre baja. Levotiroxina 1.6 µg/kg; en ancianos o con cardiopatía isquémica, 25–50 µg y subir despacio.' },
        { l: 'Central', t: 'Hipófisis', s: 'T4 libre baja con TSH baja o “normal”: se ajusta con la T4 libre, no con la TSH, y se revisan los otros ejes (hidrocortisona antes que levotiroxina).',
          find: {
            esophagus: {
              'thyroid-gland': A('Tiroides (sin estímulo)', 'Está sana pero sin TSH no fabrica T4. Si ajustas la levotiroxina con la TSH lo dejarás hipotiroideo: usa la T4 libre.'),
              'recurrent-laryngeal-nerves': N('Laríngeos recurrentes', 'Normales.'),
              trachea: N('Tráquea', 'Sin bocio: no hay TSH que haga crecer la glándula.') },
            pituitary: {
              'pituitary-gland': K('Hipófisis (no suelta TSH)', 'Tumor, Sheehan, cirugía o radioterapia: TSH baja o inapropiadamente normal. Si también falta ACTH, hidrocortisona primero.'),
              'paraventricular-nuclei': N('Núcleo paraventricular (TRH)', 'Si falla la TRH (terciario) se maneja igual: con la T4 libre.'),
              'optic-chiasm': A('Quiasma (si es macroadenoma)', 'Si la causa es un macroadenoma lo comprime desde abajo: hemianopsia bitemporal.') } } }
      ] },

    hipertiroidismo: { title: 'Enfermedad de Graves', sum: 'Anticuerpos que imitan a la TSH encienden toda la tiroides: fabrica hormona de más y acelera todo, sobre todo el corazón, que se vuelve rápido y fibrila.',
      scales: [
        { organ: 'esophagus', name: 'Tiroides', focus: ['thyroid-gland', 'trachea'], find: {
          'thyroid-gland': K('Tiroides (Graves)', 'Los TRAb estimulan el receptor de TSH: bocio difuso y captación alta difusa. Metimazol 12–18 meses + betabloqueador; PTU solo en el 1er trimestre y la tormenta.'),
          'inferior-thyroid-arteries': A('Arterias tiroideas (soplo)', 'La glándula encendida recibe mucho flujo: soplo sobre el bocio, típico de Graves.'),
          'recurrent-laryngeal-nerves': N('Laríngeos recurrentes', 'Pasan detrás de la tiroides: la tiroidectomía puede lesionarlos (disfonía); la otra complicación es hipocalcemia por las paratiroides.'),
          trachea: N('Tráquea', 'Un bocio grande que la comprime es indicación de tiroidectomía.') } },
        { organ: 'heart', find: {
          'left-atrium': A('Aurícula izquierda (FA)', 'El exceso de hormona vuelve irritable a la aurícula: fibrilación auricular, sobre todo en ancianos (hipertiroidismo apático). Pide TSH en toda FA nueva.'),
          'right-atrium': A('Aurícula derecha (taquicardia)', 'El nodo sinusal se acelera: taquicardia y palpitaciones. El betabloqueador (propranolol) las controla en todos.'),
          'left-ventricle': A('Ventrículo izquierdo', 'Gasto alto y taquicardia sostenida pueden llevar a insuficiencia cardiaca, sobre todo en la tormenta tiroidea.'),
          'left-coronary': N('Coronaria izquierda (angina)', 'Sana, pero el corazón acelerado pide más oxígeno: puede aparecer angina en quien ya tiene placas.') } }
      ],
      stages: [
        { l: 'Graves', t: 'Mujer joven', s: 'TSH suprimida, T4 libre alta y TRAb positivos; oftalmopatía y mixedema pretibial. El yodo radiactivo empeora la oftalmopatía.' },
        { l: 'Nódulos tóxicos', t: 'Ancianos', s: 'Bocio multinodular tóxico o adenoma tóxico: captación alta solo en los nódulos. Tratamiento definitivo: yodo radiactivo o cirugía.',
          find: { esophagus: {
            'thyroid-gland': K('Tiroides (nódulos calientes)', 'Nódulos autónomos que fabrican hormona sin TSH; el resto de la glándula se apaga. TRAb negativos.'),
            'inferior-thyroid-arteries': N('Arterias tiroideas', 'Sin el soplo difuso de Graves.'),
            'recurrent-laryngeal-nerves': N('Laríngeos recurrentes', 'Riesgo de lesión si se opera.'),
            trachea: N('Tráquea', 'El bocio multinodular grande puede desviarla o comprimirla.') } } },
        { l: 'Tiroiditis', t: 'Captación baja', s: 'Se rompen los folículos y sale hormona ya hecha: captación baja. Solo betabloqueador (+ AINE en De Quervain); los antitiroideos no sirven.',
          find: { esophagus: {
            'thyroid-gland': A('Tiroides inflamada (De Quervain)', 'Dolorosa tras una infección viral, VSG alta. Las tiroiditis pasan de tirotoxicosis a hipotiroidismo y casi siempre se recuperan.'),
            'inferior-thyroid-arteries': N('Arterias tiroideas', 'Sin flujo aumentado: no hay hiperproducción.'),
            'recurrent-laryngeal-nerves': N('Laríngeos recurrentes', 'Normales.'),
            trachea: N('Tráquea', 'Normal.') } } }
      ] },

    suprarrenal: { title: 'Insuficiencia suprarrenal primaria y secundaria', sum: 'Si se destruye la suprarrenal faltan cortisol y aldosterona, y la ACTH sube y oscurece la piel; si falta la ACTH, solo falta cortisol. Sin cortisol hay hipotensión, hipoglucemia e hiponatremia.',
      scales: [
        { organ: 'adrenals', find: {
          'right-adrenal-gland': K('Suprarrenal derecha (Addison)', 'Corteza destruida (autoinmune anti-21-hidroxilasa; TB en países en desarrollo): faltan cortisol y aldosterona. Hidrocortisona + fludrocortisona.'),
          'left-adrenal-gland': K('Suprarrenal izq. (Addison)', 'La destrucción es bilateral. Causas agudas: hemorragia por anticoagulación o meningococcemia (Waterhouse-Friderichsen).'),
          'left-kidney': A('Riñón (sin aldosterona: K alto)', 'Sin aldosterona no tira K: K alto. Es la pista de la forma primaria; se repone con fludrocortisona.'),
          'right-kidney': A('Riñón (pierde sal)', 'Tampoco retiene Na: hipovolemia, hipotensión ortostática y antojo de sal.'),
          'renal-arteries': N('Arterias renales (renina)', 'El riñón mide la presión que le llega y suelta renina: la renina, no la ACTH, manda sobre la aldosterona. En el Addison la renina está alta.') } },
        { organ: 'pituitary', focus: PIT, find: {
          'pituitary-gland': A('Hipófisis (ACTH alta)', 'Sin cortisol que la frene sube la ACTH, que comparte precursor con la MSH: piel oscura en pliegues, cicatrices y mucosas.'),
          'paraventricular-nuclei': A('Núcleo paraventricular', 'Fabrica CRH y ADH: sin cortisol ambas suben, y la ADH de más diluye el Na. Hiponatremia en las dos formas.'),
          'optic-chiasm': N('Quiasma óptico (sin tumor)', 'Normal: en la primaria el problema está abajo. Si hay hemianopsia bitemporal, piensa en un tumor de hipófisis (secundaria).') } }
      ],
      stages: [
        { l: 'Primaria (Addison)', t: 'Falla la suprarrenal', s: 'Faltan cortisol y aldosterona: ACTH alta, hiperpigmentación, K alto y Na bajo. Hidrocortisona 15–25 mg/día + fludrocortisona.' },
        { l: 'Secundaria', t: 'Esteroide suspendido', s: 'Falta ACTH: solo falta cortisol, sin hiperpigmentación ni hiperkalemia. La causa #1 es suspender de golpe un glucocorticoide.',
          find: {
            adrenals: {
              'right-adrenal-gland': A('Suprarrenal (atrófica)', 'Sin ACTH se atrofia la zona que fabrica cortisol. Tras >3 semanas de esteroide el eje queda dormido: se reduce poco a poco.'),
              'left-adrenal-gland': A('Suprarrenal izquierda', 'La zona glomerulosa sigue funcionando con la renina, no con la ACTH: hay aldosterona.'),
              'left-kidney': N('Riñón (K normal)', 'Con aldosterona retiene Na y tira K: no hay hiperkalemia. El Na baja por la ADH que sube sin cortisol.'),
              'right-kidney': N('Riñón (sin pérdida de sal)', 'Retiene sodio: menos hipotensión ortostática y sin antojo de sal.'),
              'renal-arteries': N('Arterias renales (renina)', 'El eje renina-aldosterona está intacto: por eso en la secundaria solo se da hidrocortisona, sin fludrocortisona.') },
            pituitary: {
              'pituitary-gland': K('Hipófisis (ACTH baja)', 'No libera ACTH: eje frenado por glucocorticoides, tumor, Sheehan u opioides. ACTH baja o normal y piel sin oscurecer.'),
              'paraventricular-nuclei': A('Núcleo paraventricular (CRH)', 'Aquí se fabrica la CRH: el esteroide tomado por semanas la frena y al suspenderlo de golpe el eje tarda en despertar. Sin cortisol suelta más ADH: Na bajo.'),
              'optic-chiasm': N('Quiasma (si es un tumor)', 'Si la causa es un macroadenoma lo comprime desde abajo: hemianopsia bitemporal.') } } },
        { l: 'Crisis suprarrenal', t: 'Choque refractario', s: 'Choque que no responde a líquidos ni vasopresores: hidrocortisona 100 mg IV en bolo sin esperar resultados, salina 0.9% 1 L en la 1.ª hora y glucosa.',
          find: {
            adrenals: {
              'right-adrenal-gland': K('Suprarrenales (sin reserva)', 'Con infección, cirugía o trauma no pueden subir el cortisol. Luego 200 mg/día de hidrocortisona; con ≥50 mg/día no hace falta fludrocortisona.'),
              'left-adrenal-gland': K('Hemorragia suprarrenal', 'Anticoagulación o meningococcemia con púrpura (Waterhouse-Friderichsen) destruyen ambas de golpe.'),
              'left-kidney': A('Riñón (hipovolemia)', 'Hipotensión, Na bajo y K alto en la primaria: salina 0.9% de inmediato.'),
              'right-kidney': A('Riñón (pierde sal)', 'En la primaria sigue perdiendo sodio y agua: la hipovolemia empeora el choque.'),
              'renal-arteries': N('Arterias renales', 'Llega poca sangre y la renina sube; sin cortisol los vasos no responden bien a los vasopresores.') },
            pituitary: {
              'pituitary-gland': N('Hipófisis', 'ACTH alta si es primaria, baja si es secundaria. Toma la muestra si puedes, pero no retrases la hidrocortisona.'),
              'optic-chiasm': N('Quiasma óptico', 'Normal.'),
              'paraventricular-nuclei': A('Núcleo paraventricular (ADH)', 'El estrés y la falta de cortisol disparan la ADH: el Na baja. La salina 0.9% y la hidrocortisona lo corrigen.') } } }
      ] },

    calcio: { title: 'Hiperparatiroidismo primario, hipercalcemia y osteoporosis', sum: 'Un adenoma de una paratiroides (detrás de la tiroides; no viene en el modelo) suelta PTH de más: saca calcio del hueso y el riñón filtra tanto calcio que forma cálculos. Huesos, piedras, quejas abdominales y gemidos psíquicos.',
      scales: [
        { organ: 'kidneys', find: {
          'right-kidney': A('Riñón (litos, nefrocalcinosis)', 'Filtra calcio de más: cálculos y calcio en el parénquima. Litiasis, nefrocalcinosis o TFG <60 son indicación de paratiroidectomía.'),
          'right-ureter': A('Uretero derecho (lito)', 'Las “piedras”: cólico renal. En litiasis recurrente pide calcio y PTH.'),
          'left-kidney': A('Riñón izquierdo (poliuria)', 'El calcio alto impide concentrar la orina (DI nefrogénica): poliuria y deshidratación. Por eso en la grave la salina va primero.'),
          'left-ureter': N('Uretero izquierdo', 'La calciuria también descarta la hipercalcemia hipocalciúrica familiar, que es benigna y no se opera.') } },
        { organ: 'joints', name: 'Huesos', focus: ['vertebrae', 'articular-capsule-of-hip-joint', 'articular-capsule-of-radiocarpal-joint'], ctx: ['thoracic-cage', ...BONES], find: {
          vertebrae: A('Vértebras (fractura)', 'La PTH saca calcio del hueso: osteoporosis o fractura vertebral es indicación de cirugía. Una fractura vertebral por fragilidad ya es osteoporosis.'),
          'articular-capsule-of-radiocarpal-joint': A('Radio distal (hueso cortical)', 'El hiperparatiroidismo adelgaza sobre todo el hueso cortical: por eso la DXA incluye el tercio distal del radio. Dolor óseo y fracturas.'),
          'articular-capsule-of-hip-joint': N('Cadera (cuello del fémur)', 'La DXA mide columna y cadera: T ≤ −2.5 es osteoporosis.') } }
      ],
      stages: [
        { l: 'Paratiroides', t: 'Consulta · PTH alta', s: 'Ca alto con PTH alta o inapropiadamente normal y P bajo. Cirugía si hay síntomas o, en asintomáticos, Ca >1 sobre lo normal, osteoporosis, TFG <60, litiasis o edad <50.' },
        { l: 'Cáncer', t: 'Hospital · PTH baja', s: 'Ca ≥14 con PTH suprimida: PTHrP (carcinoma epidermoide de pulmón), metástasis líticas o calcitriol (linfoma). Salina, calcitonina (horas) y zoledronato (2–4 días).',
          find: {
            kidneys: {
              'left-kidney': A('Riñón (poliuria)', 'Poliuria y deshidratación: salina 0.9% primero. Con falla renal, hemodiálisis; con ERC, denosumab en lugar de zoledronato.'),
              'right-kidney': A('Riñón derecho (LRA)', 'La deshidratación baja la TFG y el calcio sube más: círculo vicioso.'),
              'right-ureter': N('Uretero derecho', 'La litiasis es rara aquí: el calcio sube en semanas, no en años.'),
              'left-ureter': N('Uretero izquierdo', 'Normal.') },
            joints: {
              vertebrae: K('Vértebras (metástasis líticas)', 'Mama y mieloma destruyen hueso y liberan calcio: pide electroforesis de proteínas.'),
              'articular-capsule-of-radiocarpal-joint': N('Radio distal', 'Normal.'),
              'articular-capsule-of-hip-joint': A('Cadera (fémur proximal)', 'Otro sitio típico de metástasis óseas y fracturas patológicas.') } } },
        { l: 'Osteoporosis', t: 'DXA T ≤ −2.5', s: 'Calcio y PTH normales; el hueso es frágil. Calcio + vitamina D y bisfosfonato (alendronato o zoledronato) por 3–5 años.',
          find: {
            kidneys: {
              'right-kidney': N('Riñón (TFG)', 'Los bisfosfonatos no se dan con TFG <30–35: ahí denosumab, que no se suspende sin cubrir.'),
              'left-kidney': N('Riñón (calcio y PTH normales)', 'En la osteoporosis el calcio, la PTH y el riñón están normales: si no, busca una causa secundaria (PTH, TSH, vitamina D).'),
              'right-ureter': N('Uretero derecho', 'Normal.'),
              'left-ureter': N('Uretero izquierdo', 'Normal.') },
            joints: {
              vertebrae: A('Vértebras (aplastamiento)', 'La fractura por fragilidad más común: pérdida de estatura y cifosis. Ya es osteoporosis sin importar el T-score.'),
              'articular-capsule-of-hip-joint': A('Cadera (cuello del fémur)', 'La fractura más grave: diagnostica osteoporosis por sí sola. La DXA de cadera y columna da el T-score.'),
              'articular-capsule-of-radiocarpal-joint': A('Muñeca (radio distal)', 'Fractura de Colles tras una caída de su altura: a menudo la primera fractura por fragilidad.') } } }
      ] }
  }
};
