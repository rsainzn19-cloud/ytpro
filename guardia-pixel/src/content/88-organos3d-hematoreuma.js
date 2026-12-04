// Complemento 3D de hematología y reumatología (NMP, mieloma, trombosis, urgencias oncológicas, LES, esclerosis, Sjögren): misma forma que 80-organos3d.js.
// cond3d.<tema> = { title, sum, scales: [{ organ, name?, focus?, ctx?, find }], stages?: [{ l, t, s, find?: { <organ>: {...} } }] }
//   find.<idEstructura> = [2 causa | 1 afectado | 0 normal relevante, etiqueta, explicación].
const A = (l, d) => [1, l, d], N = (l, d) => [0, l, d], K = (l, d) => [2, l, d]; // K = la causa (naranja), A = lo dañado (rojo)
const BONES = ['bones-of-shoulder-girdle-and-arm', 'hip-bones', 'bones-of-leg-and-foot'];

export default {
  cond3d: {
    mieloprolif: { title: 'Bazo grande y trombosis en las neoplasias mieloproliferativas', sum: 'Un clon de la médula (BCR::ABL1 o JAK2) fabrica células maduras de más: el bazo crece al atraparlas o al fabricar sangre fuera de la médula, y la sangre espesa se coagula en sitios raros.',
      scales: [
        { organ: 'spleen', find: {
          spleen: A('Bazo (esplenomegalia)', 'Crece hacia abajo y hacia la fosa iliaca derecha. En la LMC lo llenan granulocitos: se palpa varios centímetros bajo el reborde costal y se reduce con imatinib.'),
          stomach: N('Estómago (llenura temprana)', 'El bazo grande lo empuja: el paciente se llena con poco, como don Rubén.'),
          'left-kidney': N('Riñón izquierdo', 'Queda detrás del bazo y también da masa en el flanco izquierdo. El bazo tiene escotadura, baja con la inspiración y no le alcanzas el borde superior; el riñón sí se pelotea.'),
          'splenic-vein': N('Vena esplénica', 'Lleva la sangre del bazo a la porta. Un bazo enorme manda tanto flujo que puede dar hipertensión portal.') } },
        { organ: 'vessels', name: 'Trombosis', focus: ['portal-vein', 'splenic-mesenteric-veins', 'inferior-vena-cava'], find: {
          'inferior-vena-cava': N('Cava inferior (Budd-Chiari)', 'Aquí, bajo el diafragma, desembocan las venas hepáticas; su trombosis es el Budd-Chiari: dolor, hepatomegalia y ascitis. En una mujer joven con Budd-Chiari busca JAK2 y HPN.'),
          'portal-vein': A('Vena porta (trombosis)', 'Las NMP son de las causas principales de trombosis de la porta sin cirrosis; pide JAK2 aunque la biometría parezca casi normal.'),
          'splenic-mesenteric-veins': A('Venas esplénica y mesentérica', 'Trombosis mesentérica: dolor abdominal desproporcionado por isquemia intestinal. Se anticoagula y se trata la NMP.'),
          'femoral-veins': N('Venas de las piernas', 'También dan TVP común, pero lo que delata a una NMP es la trombosis en sitios raros (abdomen): ahí sí se busca JAK2.') } }
      ],
      stages: [
        { l: 'LMC', t: 'BCR::ABL1', s: 'Granulocitos en todas sus etapas, basófilos y bazo grande: PCR de BCR::ABL1 e imatinib.' },
        { l: 'Policitemia vera', t: 'JAK2 · Hb alta', s: 'Hb >16.5 (H) o >16 (M) con EPO baja, prurito con el agua caliente y trombosis venosas y arteriales (IAM, EVC): flebotomía a Hto <45% + aspirina; hidroxiurea si ≥60 años o trombosis previa.',
          find: { spleen: { spleen: A('Bazo (moderado)', 'Esplenomegalia moderada: el clon JAK2 hace de más las tres series (panmielosis). Bazo grande con Hb alta orienta a PV; en la secundaria (EPOC, apnea, tabaco) el bazo es normal y la EPO alta.') } } },
        { l: 'Mielofibrosis', t: 'Aspirado seco', s: 'La médula se llena de fibras: dacriocitos, leucoeritroblastosis y bazo masivo. Ruxolitinib reduce el bazo; el trasplante alogénico es lo único curativo.',
          find: { spleen: { spleen: A('Bazo masivo', 'Con la médula llena de fibras, la sangre se fabrica en el bazo (hematopoyesis extramedular): puede llegar a la pelvis y da saciedad temprana y dolor.'),
            'splenic-artery': N('Arteria esplénica', 'Un bazo tan grande rebasa lo que esta arteria alcanza a irrigar: infartos esplénicos con dolor en el hipocondrio izquierdo.') } } }
      ] },

    mieloma: { title: 'Mieloma múltiple: hueso perforado y riñón tapado', sum: 'Las células plasmáticas clonales llenan la médula: activan osteoclastos (lesiones líticas, hipercalcemia) y sus cadenas ligeras sobrantes tapan los túbulos del riñón.',
      scales: [
        { organ: 'joints', name: 'Huesos', focus: ['vertebrae', 'skull-hyoid-and-larynx', 'hip-bones'], ctx: ['bones-of-shoulder-girdle-and-arm', 'bones-of-leg-and-foot'], find: {
          vertebrae: A('Vértebras (líticas, fracturas)', 'El sitio más afectado: dolor lumbar y fracturas por aplastamiento. Si aparece debilidad de piernas es compresión medular: dexametasona y RM urgente.'),
          'skull-hyoid-and-larynx': A('Cráneo en sacabocado', 'Lesiones líticas redondas sin borde de hueso nuevo. La gammagrafía sale negativa: pide TC de cuerpo entero de baja dosis, PET-CT o RM.'),
          'thoracic-cage': A('Costillas y esternón', 'Fracturas patológicas. El hueso destruido libera calcio: hipercalcemia, la C de CRAB (salina, calcitonina, zoledronato).'),
          'hip-bones': A('Pelvis', 'Hueso con mucha médula roja: lesiones líticas. Ácido zoledrónico o denosumab a todos los pacientes con mieloma.'),
          'lumbar-intervertebral-discs': N('Discos intervertebrales', 'Respetados: el mieloma destruye el cuerpo vertebral, no el disco. Un disco destruido con fiebre sugiere espondilodiscitis.') } },
        { organ: 'kidneys', find: {
          'right-kidney': A('Túbulos (riñón de mieloma)', 'Las cadenas ligeras libres se filtran y en el túbulo distal se unen a la proteína de Tamm-Horsfall: cilindros que tapan la nefrona → LRA.'),
          'left-kidney': A('Riñón izquierdo', 'Precipitan la LRA la deshidratación, la hipercalcemia, los AINE y el contraste. Hidratar y empezar bortezomib-dexametasona pronto.'),
          'right-ureter': N('Orina (Bence Jones)', 'La tira reactiva no detecta las cadenas ligeras: pide inmunofijación en orina y cadenas ligeras libres en suero.') } }
      ],
      stages: [
        { l: 'Mieloma activo', t: 'CRAB', s: 'Calcio >11, creatinina >2, Hb <10 o lesiones líticas, con ≥10% de plasmáticas clonales: inducción con daratumumab + bortezomib + lenalidomida + dexametasona.' },
        { l: 'Amiloidosis AL', t: 'Cadenas λ', s: 'Las cadenas ligeras se pliegan en fibras de amiloide: nefrótico, miocardiopatía restrictiva y macroglosia. Rojo Congo con birrefringencia verde manzana.',
          find: { kidneys: { 'right-kidney': A('Glomérulos (amiloide)', 'El amiloide se deposita en el glomérulo: síndrome nefrótico con proteinuria >3.5 g, a diferencia de los cilindros del mieloma.'),
            'left-kidney': A('Riñón izquierdo (grande)', 'Riñones de tamaño normal o grandes aun con ERC avanzada. Tratamiento: daratumumab-CyBorD.') },
          joints: { vertebrae: N('Vértebras', 'En la amiloidosis AL sin mieloma no hay lesiones líticas: el daño lo hace el depósito de proteína, no el tumor.'),
            'skull-hyoid-and-larynx': N('Cráneo', 'Sin lesiones líticas. Busca la púrpura periorbitaria y la lengua grande.'),
            'thoracic-cage': N('Costillas', 'Sin fracturas ni hipercalcemia en la AL pura.'),
            'hip-bones': N('Pelvis', 'Sin lesiones líticas; el clon de plasmáticas suele ser pequeño.') } } }
      ] },

    trombosis: { title: 'Trombosis venosa profunda de la pierna', sum: 'Estasis, daño del endotelio e hipercoagulabilidad (Virchow) forman un trombo en las venas profundas de la pierna; el que llega a la poplítea o más arriba es el que más emboliza al pulmón.',
      scales: [
        { organ: 'vessels', name: 'Venas de la pierna', focus: ['femoral-veins', 'popliteal-veins', 'external-iliac-veins', 'common-iliac-veins'], find: {
          'femoral-veins': A('Vena femoral (trombo)', 'TVP proximal: edema unilateral, dolor y pantorrilla >3 cm más gruesa que la otra. El USG de compresión la confirma: la vena no se colapsa al apretarla.'),
          'popliteal-veins': A('Vena poplítea', 'De aquí hacia arriba es TVP proximal: siempre se anticoagula. Abajo, en la pantorrilla, la distal de bajo riesgo puede vigilarse con USG a las 2 semanas.'),
          'external-iliac-veins': A('Iliacas externas (iliofemoral)', 'La TVP iliofemoral da la pierna más hinchada; si tapa todo el drenaje hay flegmasia cerulea dolens (pierna azul con isquemia), una urgencia.'),
          'common-iliac-veins': A('Iliaca común (May-Thurner)', 'La izquierda pasa apretada entre la arteria iliaca común derecha y la columna: por eso la TVP iliofemoral es más común en la pierna izquierda.'),
          'great-saphenous-veins': N('Safena mayor (superficial)', 'Vena superficial: su trombosis es tromboflebitis, no TVP. Si llega a <3 cm de la unión con la femoral se trata como TVP.') } },
        { organ: 'vessels', name: 'Ruta del émbolo', focus: ['femoral-veins', 'inferior-vena-cava', 'pulmonary-arteries'], find: {
          'femoral-veins': K('Trombo en la femoral', 'Un trombo proximal se suelta: por eso se anticoagula (ACOD casi siempre) 3 meses si fue provocada y se considera indefinido si no lo fue.'),
          'inferior-vena-cava': N('Vena cava inferior', 'Camino del émbolo al corazón derecho. El filtro de cava solo va si no se puede anticoagular, y se retira en cuanto se pueda.'),
          'pulmonary-arteries': A('Arterias pulmonares (TEP)', 'Donde se atora el émbolo: TEP. Disnea súbita y taquicardia en un paciente con TVP obligan a buscarlo.'),
          'subclavian-veins': N('Subclavias (TVP de brazo)', 'Catéteres y marcapasos causan TVP del brazo: también se anticoagula, en general 3 meses.') } }
      ] },

    urgonco: { title: 'Tres urgencias oncológicas: cava, riñón y médula', sum: 'El tumor aprieta (vena cava superior, médula espinal) o se rompe de golpe con la quimioterapia y suelta su contenido (lisis tumoral): cada uno tiene un tratamiento que no espera.',
      scales: [
        { organ: 'vessels', name: 'Vena cava superior', focus: ['superior-vena-cava', 'brachiocephalic-veins', 'jugular-veins', 'azygos-system'], find: {
          'superior-vena-cava': A('Vena cava superior', 'La comprime un tumor del mediastino (cáncer de pulmón, linfoma) o la tapa un trombo por catéter: edema de cara y brazos que empeora al agacharse.'),
          'brachiocephalic-veins': A('Venas braquiocefálicas', 'La sangre de cabeza y brazos se estanca: plétora facial y colaterales en el tórax. Si se sospecha linfoma, biopsia antes del esteroide.'),
          'jugular-veins': A('Yugulares (ingurgitadas)', 'Venas del cuello distendidas. Estridor o edema cerebral son la urgencia: stent endovascular y luego tratar la causa.'),
          'azygos-system': N('Sistema ácigos (colateral)', 'Desvía la sangre hacia la cava inferior: por eso el síndrome se instala en semanas y casi nunca mata de golpe.') } },
        { organ: 'kidneys', name: 'Lisis tumoral', find: {
          'right-kidney': A('Túbulos (urato y fosfato)', 'Las células rotas sueltan potasio, fósforo y ácidos nucleicos (que se vuelven ácido úrico); el urato y el fosfato de calcio cristalizan en los túbulos: LRA. Prevención: 2–3 L/m² al día de líquidos + alopurinol.'),
          'left-kidney': A('Riñón izquierdo (K y P altos)', 'Con el riñón fallando suben más el potasio (arritmias) y el fósforo, y el calcio baja: no se repone si no hay síntomas. Diálisis si es refractario.'),
          'right-ureter': N('Uretero (uresis)', 'Meta de uresis ≥80–100 mL/h, sin alcalinizar la orina. Rasburicasa en alto riesgo, nunca con déficit de G6PD.') } },
        { organ: 'joints', name: 'Compresión medular', focus: ['posterior-longitudinal-ligament', 'thoracic-intervertebral-discs'], ctx: ['hip-bones'], find: {
          'posterior-longitudinal-ligament': A('Pared anterior del canal (LLP)', 'Este ligamento tapiza la cara posterior de los cuerpos vertebrales: por aquí empuja la metástasis (pulmón, mama, próstata, riñón, mieloma) contra la médula, sobre todo torácica. Dolor de espalda nuevo, luego debilidad, nivel sensitivo y esfínteres.'),
          'ligamenta-flava': N('Ligamento amarillo', 'Cierra el canal por detrás: la médula no tiene a dónde escapar. Dexametasona IV y RM de toda la columna urgente → radioterapia o cirugía descompresiva.'),
          'thoracic-intervertebral-discs': N('Discos torácicos', 'El tumor respeta el disco; la infección (espondilodiscitis) lo destruye.') } }
      ] },

    les: { title: 'Lupus: riñón, articulaciones y trombosis', sum: 'Autoanticuerpos contra el núcleo forman inmunocomplejos que se depositan y activan el complemento (C3 y C4 bajan): se inflaman el glomérulo, las serosas y la sinovial; los antifosfolípidos además coagulan la sangre.',
      scales: [
        { organ: 'kidneys', find: {
          'right-kidney': A('Glomérulos (nefritis lúpica)', 'Inmunocomplejos en el glomérulo: proteinuria y hematuria con cilindros eritrocitarios. Biopsia si la proteinuria es ≥0.5 g/día; las clases III y IV son las graves.'),
          'left-kidney': A('Riñón izquierdo', 'Clase III/IV: pulsos de metilprednisolona + micofenolato o ciclofosfamida, más belimumab o voclosporina. Hidroxicloroquina e IECA o ARA II a todos.'),
          'right-renal-artery': N('Arteria renal (SAF)', 'En el SAF el riñón se daña por coágulos (trombosis de la arteria renal o microangiopatía), no por inmunocomplejos: la biopsia los distingue y el tratamiento es anticoagular.') } },
        { organ: 'joints', focus: ['articular-capsules-of-metacarpophalangeal-joints', 'articular-capsules-of-proximal-interphalangeal-joints', 'articular-capsule-of-radiocarpal-joint', 'articular-capsule-of-hip-joint'], ctx: BONES, find: {
          'articular-capsules-of-metacarpophalangeal-joints': A('Metacarpofalángicas', 'Artritis simétrica de las manos que no erosiona: la Rx no muestra erosiones, a diferencia de la AR.'),
          'articular-capsules-of-proximal-interphalangeal-joints': A('Interfalángicas proximales', 'Artropatía de Jaccoud: desviación cubital y cuello de cisne que se corrigen con la mano, porque lo laxo son tendones y ligamentos.'),
          'articular-capsule-of-radiocarpal-joint': A('Muñecas', 'Dolor e inflamación simétricos; responde a hidroxicloroquina y, si persiste, a metotrexato.'),
          'articular-capsule-of-hip-joint': N('Cadera (osteonecrosis)', 'Dolor inguinal en una paciente que recibió esteroides: necrosis avascular de la cabeza femoral, no artritis lúpica. Se ve en la RM.') } },
        { organ: 'vessels', name: 'Trombosis (SAF)', focus: ['femoral-veins', 'inferior-vena-cava', 'pulmonary-arteries', 'carotid-arteries'], find: {
          'femoral-veins': A('Venas femorales (TVP)', 'La trombosis venosa es la forma más común del síndrome antifosfolípidos. Warfarina INR 2–3 indefinida; nada de ACOD si es triple positivo.'),
          'pulmonary-arteries': A('Arterias pulmonares (TEP)', 'El trombo de la pierna puede embolizar al pulmón: TVP o TEP en una joven con lupus → pide antifosfolípidos dos veces, con 12 semanas de diferencia.'),
          'carotid-arteries': A('Arterias al cerebro (EVC)', 'El SAF también tapa arterias, y el territorio arterial más afectado es el cerebro: EVC o AIT en una persona joven → busca antifosfolípidos. Con trombosis arterial también se evitan los ACOD.'),
          'inferior-vena-cava': N('Vena cava inferior', 'Camino del trombo de la pierna al pulmón. El SAF también tapa venas en sitios raros: hepáticas (Budd-Chiari), renales o senos cerebrales.') } }
      ] },

    escleromio: { title: 'Esclerosis sistémica: órganos que se endurecen y vasos que se cierran', sum: 'Daño del endotelio + autoinmunidad + fibroblastos que fabrican colágeno de más: la piel y los órganos se fibrosan (esófago, pulmón) y las arterias pequeñas se cierran (Raynaud, HAP, riñón).',
      scales: [
        { organ: 'esophagus', name: 'Esófago', find: {
          esophagus: A('Esófago (2/3 distales)', 'El músculo liso de los 2/3 distales se atrofia y fibrosa: sin peristalsis y con el esfínter inferior sin tono (al revés de la acalasia). Es el órgano interno más afectado: disfagia y reflujo grave.'),
          stomach: A('Estómago (GAVE)', 'Se vacía lento y puede formar ectasia vascular antral («estómago en sandía»): sangrado oculto y anemia. Con el reflujo: IBP y procinéticos.'),
          'main-bronchi': N('Bronquios (aspiración)', 'Aquí llega lo aspirado: el reflujo de la esclerosis empeora la EPI. En la miositis falla el músculo estriado de la faringe y el esófago alto (disfagia alta): neumonía por aspiración.') } },
        { organ: 'lungs', name: 'Pulmón', find: {
          FMA7362: A('Basal posterior derecho (EPI)', 'La EPI (NSIP) empieza en las bases posteriores: estertores tipo velcro. TCAR y PFR con DLCO al diagnóstico y cada año.'),
          FMA7380: A('Basal posterior izquierdo', 'Bilateral y simétrica, sobre todo en la difusa con anti-Scl-70. Con la HAP es la principal causa de muerte: micofenolato o nintedanib.'),
          FMA7363: A('Basal lateral derecho', 'La fibrosis disminuye la capacidad vital forzada (patrón restrictivo) y la DLCO.'),
          FMA7379: A('Basal lateral izquierdo', 'Bilateral, basal y periférica. La miositis da la misma EPI: anti-Jo-1 (antisintetasa, manos de mecánico) y anti-MDA5 (EPI rápidamente progresiva).'),
          FMA7338: N('Ápice derecho', 'Los ápices se respetan: una fibrosis de lóbulos superiores sugiere otra causa (TB, sarcoidosis).') } },
        { organ: 'vessels', name: 'Vasos que se cierran', focus: ['palmar-arches', 'ulnar-arteries', 'pulmonary-arteries', 'renal-arteries'], find: {
          'palmar-arches': A('Arterias de la mano (Raynaud)', 'Vasoespasmo con el frío (blanco → azul → rojo) sobre una íntima engrosada: úlceras y pérdida de pulpejos. Abrigo, dejar de fumar y nifedipino.'),
          'ulnar-arteries': A('Arterias cubitales', 'En la esclerosis sistémica se ocluyen con frecuencia y se asocian a más úlceras digitales.'),
          'pulmonary-arteries': A('Arterias pulmonares (HAP)', 'Las arteriolas pulmonares se engruesan y cierran: HAP, típica de la limitada con anticentrómero. Pista: DLCO baja aislada; eco cada año.'),
          'renal-arteries': A('Arterias renales (crisis renal)', 'Se cierran sus ramas pequeñas dentro del riñón (interlobulares), no el tronco: renina alta, HTA maligna súbita y LRA. Captopril titulado aunque suba la creatinina.'),
          'pulmonary-veins': N('Venas pulmonares', 'Normales en la HAP (precapilar, PCP ≤15). Si la presión viene de aquí (PCP >15) es hipertensión pulmonar por corazón izquierdo.') } }
      ],
      stages: [
        { l: 'Limitada (CREST)', t: 'Anticentrómero', s: 'Piel distal a codos y rodillas, Raynaud por años, calcinosis y telangiectasias; la complicación típica es la HAP.',
          find: { vessels: { 'renal-arteries': N('Arterias renales', 'La crisis renal es rara en la limitada: es de la difusa temprana con anti-RNA polimerasa III.') } } },
        { l: 'Difusa', t: 'Scl-70 · RNA pol III', s: 'Piel proximal y del tronco en los primeros 3–5 años: EPI (anti-Scl-70) y crisis renal (anti-RNA polimerasa III). Evita prednisona >15 mg/día.' }
      ] },

    sjogren: { title: 'Sjögren fuera de las glándulas: riñón y linfoma', sum: 'Linfocitos infiltran las glándulas que producen lágrimas y saliva (ojo y boca secos) y también el riñón; la estimulación crónica de los linfocitos B puede volverse linfoma.',
      scales: [
        { organ: 'kidneys', find: {
          'right-kidney': A('Túbulos e intersticio', 'Los linfocitos infiltran el intersticio como en las glándulas: nefritis tubulointersticial. El túbulo distal no secreta ácido: acidosis tubular distal con pH urinario >5.5 e hipokalemia.'),
          'left-kidney': A('Riñones (nefrocalcinosis)', 'La acidosis crónica aumenta el calcio y baja el citrato en la orina: litos y nefrocalcinosis. Se corrige con citrato de potasio.'),
          'right-ureter': A('Uretero (litos)', 'Cólico por litos de fosfato de calcio. Mujer con boca seca, hipokalemia y litiasis → piensa en Sjögren.'),
          'right-renal-artery': N('Arteria renal (sana)', 'Normal: el daño es del intersticio, con poca proteinuria. Si hay hematuria y proteinuria con C4 bajo, piensa en glomerulonefritis por crioglobulinas.') } },
        { organ: 'lymph', name: 'Linfoma', find: {
          follicles: A('Folículos B (linfoma MALT)', 'En la glándula inflamada se forman folículos B como estos; la estimulación crónica selecciona un clon de su zona marginal: linfoma MALT, 15–20 veces más frecuente, sobre todo en la parótida.'),
          'afferent-vessels': N('Linfáticos aferentes', 'Traen antígenos de la glándula inflamada y mantienen activados a los linfocitos B. Parótida que crece con púrpura, crioglobulinas o C4 bajo → biopsia.'),
          paracortex: N('Paracorteza (zona T)', 'En la glándula predominan los linfocitos T CD4, pero el linfoma que aparece es B, no T.') } }
      ] }
  }
};
