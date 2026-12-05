// Capítulos completos (estilo libro) de los temas nuevos de Reumatología: LES y síndrome antifosfolípidos, Esclerosis sistémica y miopatías inflamatorias, Síndrome de Sjögren y fibromialgia.
// No hay guía de la rotación para estos temas; se basan en Harrison y las guías vigentes. libro.<tema> = { secs: [{ h, html }], refs: [] }.
const s = (h, html) => ({ h, html });

export default {
  libro: {
    // LES y síndrome antifosfolípidos
    les: {
      secs: [
        s('Definición, epidemiología y patogenia', `<p>El <b>lupus eritematoso sistémico (LES)</b> es una enfermedad autoinmune crónica, en brotes, que puede dañar casi cualquier órgano; su sello son los anticuerpos contra el núcleo celular. Predomina en <b>mujeres en edad fértil (9:1)</b> y es más grave en hispanas y afrodescendientes. Lo desencadenan la luz ultravioleta, infecciones como el virus de Epstein-Barr y los estrógenos; la deficiencia de C1q, C2 o C4 predispone.</p>
<p>El sol o una infección matan células, y en el lupus sus restos nucleares no se limpian bien: el sistema inmune pierde la tolerancia y fabrica anticuerpos antinucleares. Estos forman inmunocomplejos que activan y gastan el complemento (bajan el C3 y el C4) e inflaman donde se depositan: glomérulo, piel, sinovial y serosas (hipersensibilidad tipo III). Otros atacan directo a las células de la sangre (tipo II): de ahí las citopenias.</p>`),
        s('Cuadro clínico', `<p>Hay síntomas generales (fiebre, fatiga, pérdida de peso) y luego los de cada órgano.</p><ul><li><i>Piel</i>: <b>eritema malar</b> que respeta los surcos nasogenianos, fotosensibilidad, lupus discoide (deja cicatriz), cutáneo subagudo (anti-Ro), alopecia no cicatricial y <b>úlceras orales indoloras</b>.</li>
<li><i>Articulaciones</i>: artritis de manos no erosiva. En la <b>artropatía de Jaccoud</b> las deformidades se corrigen con la mano porque lo laxo son tendones y ligamentos, no el hueso. Tras esteroides, el dolor inguinal sugiere osteonecrosis femoral.</li>
<li><i>Serosas y corazón</i>: pleuritis, <b>pericarditis</b> (la manifestación cardiaca más común) y endocarditis estéril de Libman-Sacks.</li>
<li><i>Sangre</i>: leucopenia, linfopenia, trombocitopenia y <b>anemia hemolítica con Coombs directo positivo</b>.</li>
<li><i>Riñón</i>: proteinuria y hematuria con cilindros eritrocitarios. <i>Sistema nervioso</i>: convulsiones, psicosis (anti-P ribosomal), mielitis.</li></ul>
<p>En el brote la <b>velocidad de sedimentación globular (VSG) sube</b> por el exceso de inmunoglobulinas, pero la <b>proteína C reactiva (PCR) queda normal</b>, porque el interferón tipo I, muy alto en el lupus, frena su producción en el hígado. Si en una lúpica febril la PCR sube mucho, piensa primero en <b>infección</b> (o serositis).</p>`),
        s('Anticuerpos y criterios de clasificación', `<p>El <b>anticuerpo antinuclear (ANA)</b> es la entrada: sensibilidad de ~98 %, así que negativo casi descarta lupus. Pero 10 a 15 % de los sanos lo tienen positivo a título bajo: un ANA positivo sin clínica no es lupus.</p>
<table class="mini"><tr><th>Anticuerpo</th><th>Qué indica</th></tr>
<tr><td>Anti-ADN de doble cadena (anti-DNAdc)</td><td>Específico; sigue la actividad y la nefritis</td></tr>
<tr><td>Anti-Smith (anti-Sm)</td><td>El más específico; poco sensible</td></tr>
<tr><td>Anti-Ro/SSA</td><td>Lupus neonatal, cutáneo subagudo, Sjögren</td></tr>
<tr><td>Antihistona</td><td>Lupus inducido por fármacos</td></tr>
<tr><td>Anti-U1 ribonucleoproteína</td><td>Enfermedad mixta del tejido conectivo</td></tr></table>
<p>Si el anti-DNAdc sube y el C3 baja, el lupus está activo: revisa la orina. Los <b>criterios EULAR/ACR 2019</b> (Liga Europea contra el Reumatismo y Colegio Americano de Reumatología) exigen un <b>ANA ≥1:80 alguna vez</b> y luego <b>≥10 puntos</b>, con al menos un criterio clínico, sumados de dominios clínicos (fiebre, hematológico, neuropsiquiátrico, mucocutáneo, serosas, musculoesquelético, renal) e inmunológicos (antifosfolípidos, complemento, anti-DNAdc o anti-Sm). Con el ANA de entrada, una <b>biopsia con nefritis clase III o IV vale 10</b> y basta por sí sola para clasificar.</p>`),
        s('Lupus inducido por fármacos', `<p>Lo causan sobre todo <b>hidralazina, procainamida, isoniazida, minociclina</b> y los anti factor de necrosis tumoral (anti-TNF). Da artralgias, fiebre y serositis, con anticuerpos <b>antihistona</b>; anti-DNAdc y complemento suelen ser normales, salvo con anti-TNF, que puede dar anti-DNAdc. Rara vez afecta riñón o sistema nervioso central, y remite al suspender el fármaco, que es el tratamiento.</p>`),
        s('Nefritis lúpica', `<p>La nefritis se busca en cada consulta. Con <b>proteinuria ≥0.5 g/día o sedimento activo</b> se hace biopsia renal, porque solo la histología dice cuánto inmunosuprimir. Hay seis clases histológicas (ISN/RPS: Sociedad Internacional de Nefrología y de Patología Renal): I y II mesangiales, leves; <b>III focal y IV difusa proliferativas</b>, las graves; <b>V membranosa</b>, que da <b>síndrome nefrótico</b>; VI esclerosante, camino a la diálisis.</p>
<p>Clase III/IV: la inducción combina <b>pulsos de metilprednisolona</b>, que apagan rápido la inflamación, con <b>micofenolato o ciclofosfamida intravenosa</b> en dosis baja (Euro-Lupus), que frenan a los linfocitos.</p><p>La terapia triple agrega belimumab, que bloquea la señal de supervivencia de los linfocitos B (con micofenolato o ciclofosfamida), o voclosporina (solo con micofenolato): KDIGO 2024 (Kidney Disease: Improving Global Outcomes) la acepta como opción y el Colegio Americano de Reumatología (ACR) 2024 la prefiere. Mantenimiento: micofenolato o azatioprina <b>≥3 años</b>.</p>
<p>Todos reciben hidroxicloroquina, control de presión arterial y lípidos, y un inhibidor de la enzima convertidora de angiotensina (IECA) o un antagonista del receptor de angiotensina II, sin antiinflamatorios no esteroideos (AINE). Micofenolato y ciclofosfamida son teratogénicos.</p>`),
        s('Tratamiento general y embarazo', `<p>La <b>hidroxicloroquina</b> se da a todo paciente con lupus, salvo contraindicación: reduce brotes, daño, trombosis y mortalidad. Dosis <b>≤5 mg/kg/día de peso real</b>, porque la retinopatía depende de dosis y tiempo: <b>fondo de ojo basal y anual desde los 5 años</b> de uso (antes si hay riesgo), apoyado en tomografía de coherencia óptica y campimetría, que ven el daño temprano.</p>
<p>El resto se escala por gravedad (EULAR 2023). En la forma leve bastan hidroxicloroquina, AINE por periodos cortos, esteroide tópico y fotoprotección. En la moderada se agregan prednisona en dosis baja, metotrexato o azatioprina, y belimumab o anifrolumab (bloquea el receptor del interferón tipo I). En la grave se usan pulsos de esteroide con micofenolato, ciclofosfamida o rituximab.</p>
<p>La meta es <b>prednisona ≤5 mg/día</b>, porque por encima crecen la osteoporosis, las infecciones y el daño cardiovascular. Se suman vacunas inactivadas y anticoncepción sin estrógenos si hay antifosfolípidos.</p>
<p><i>Embarazo</i>: planearlo con <b>remisión ≥6 meses</b>, seguir la hidroxicloroquina, <b>aspirina desde la semana 12</b> contra la preeclampsia y usar <b>azatioprina</b> (compatible) en vez de micofenolato o metotrexato. El anti-Ro materno, una inmunoglobulina G que cruza la placenta, fibrosa el nodo auriculoventricular fetal y causa <b>bloqueo auriculoventricular (AV) congénito</b> aunque la madre esté sana: se vigila el intervalo PR fetal.</p>`),
        s('Síndrome antifosfolípidos: mecanismo y clínica', `<p>El <b>síndrome antifosfolípidos (SAF)</b>, primario o secundario a lupus, se debe a anticuerpos contra proteínas unidas a fosfolípidos, como la β2 glicoproteína I. El <b>anticoagulante lúpico alarga el tiempo de tromboplastina parcial activado (TTPa)</b> porque en el tubo acapara los fosfolípidos del reactivo, y no corrige con plasma normal. En el cuerpo, en cambio, activa endotelio y plaquetas: <b>causa trombosis, no sangrado</b>.</p>
<p>Da trombosis venosa (la más común, la trombosis venosa profunda) y arterial (un infarto cerebral en un joven obliga a buscarlo); en el embarazo, <b>≥3 pérdidas tempranas o 1 tardía</b>: según los criterios de Sydney 2006, ≥3 abortos consecutivos antes de la semana 10, ≥1 muerte fetal desde la semana 10, o parto antes de la semana 34 por preeclampsia grave o insuficiencia placentaria; además livedo reticularis, trombocitopenia y valvulopatía.</p>`),
        s('Diagnóstico y tratamiento del SAF', `<p>Se piden <b>anticoagulante lúpico, anticardiolipinas y anti-β2 glicoproteína I</b>, positivos <b>dos veces con ≥12 semanas</b> de separación, porque las infecciones dan positivos transitorios; anticardiolipinas y anti-β2 glicoproteína I solo cuentan a título medio o alto (&gt;40 unidades o arriba del percentil 99). El <b>triple positivo</b> tiene el mayor riesgo. Como la prueba de sífilis VDRL (Venereal Disease Research Laboratory) usa cardiolipina, puede salir falsamente positiva.</p>
<ul><li><i>Trombosis venosa</i>: warfarina con INR (razón normalizada internacional) <b>2–3 indefinida</b> si no fue provocada (si lo fue, la duración habitual).</li><li><i>Trombosis arterial</i>: también warfarina, no aspirina sola, con INR 2–3 o 3–4; si recurre, se sube a INR 3–4 o se agrega aspirina, según el caso.</li>
<li><b>No anticoagulantes orales directos</b> en triple positivos ni en trombosis arterial: en el estudio TRAPS el rivaroxabán tuvo más eventos que la warfarina (EULAR 2019).</li>
<li><i>Embarazo</i>: heparina de bajo peso molecular (HBPM) más aspirina; HBPM profiláctica sin trombosis previa, terapéutica con ella. La warfarina es teratogénica.</li>
<li>Alto riesgo sin eventos: aspirina en dosis baja.</li></ul>
<p>El <b>SAF catastrófico</b> (trombosis en <b>≥3 órganos en &lt;1 semana</b>) se trata con <b>heparina, glucocorticoide y recambio plasmático o inmunoglobulina intravenosa</b>.</p>`),
        s('Pronóstico y puntos clave', `<p>La mortalidad tiene dos picos: temprano por actividad e infecciones, y tarde por aterosclerosis acelerada.</p>
<ul><li>ANA ≥1:80 abre la puerta; anti-Sm es el más específico; anti-DNAdc y complemento miden actividad.</li>
<li>Hidroxicloroquina para todos, a ≤5 mg/kg/día.</li>
<li>Proteinuria ≥0.5 g/día o sedimento activo: biopsia; clase III/IV, metilprednisolona más micofenolato o ciclofosfamida.</li>
<li>Lúpica febril con PCR muy alta: busca infección.</li>
<li>Hidralazina y antihistona: lupus inducido, se suspende. Bloqueo AV congénito: anti-Ro materno.</li>
<li>SAF: warfarina INR 2–3, no rivaroxabán en triple positivo; embarazo, HBPM más aspirina.</li></ul>`),
      ],
      refs: [
        'Harrison 21e: lupus eritematoso sistémico y síndrome antifosfolípidos.',
        'Aringer M, et al. 2019 EULAR/ACR classification criteria for SLE. Arthritis Rheumatol 2019.',
        'Fanouriakis A, et al. EULAR recommendations for SLE: 2023 update. Ann Rheum Dis 2024; KDIGO 2024 nefritis lúpica.',
        'Tektonidou MG, et al. EULAR recommendations for antiphospholipid syndrome. Ann Rheum Dis 2019; Pengo V (TRAPS), Blood 2018.',
      ],
    },
    // Esclerosis sistémica y miopatías inflamatorias
    escleromio: {
      secs: [
        s('Esclerosis sistémica: definición y patogenia', `<p>La <b>esclerosis sistémica</b> (esclerodermia) es una enfermedad autoinmune que combina daño de los vasos pequeños, autoanticuerpos y <b>fibrosis</b> de la piel y de órganos internos. Predomina en mujeres de edad media.</p>
<p>Empieza en el endotelio: el vaso pequeño se lesiona, su pared se engruesa, la luz se cierra y se espasma con el frío. Por eso el <b>fenómeno de Raynaud</b> llega años antes que lo demás. El daño atrae linfocitos que fabrican anticuerpos específicos, y sus señales despiertan a los fibroblastos, que producen colágeno de más: se endurecen la piel, el esófago y el pulmón.</p>`),
        s('Formas clínicas, anticuerpos y criterios', `<table class="mini"><tr><th>Rasgo</th><th>Limitada (CREST)</th><th>Difusa</th></tr>
<tr><td>Piel</td><td>Distal a codos y rodillas, y cara</td><td>Proximal y tronco</td></tr>
<tr><td>Evolución</td><td>Lenta; Raynaud por años</td><td>Rápida, en los primeros 3–5 años</td></tr>
<tr><td>Anticuerpo</td><td>Anticentrómero</td><td>Anti-Scl-70 (topoisomerasa I) o anti-ARN polimerasa III</td></tr>
<tr><td>Complicación</td><td>Hipertensión arterial pulmonar, calcinosis, telangiectasias</td><td>Pulmón intersticial (Scl-70) y crisis renal (ARN polimerasa III)</td></tr></table>
<p><b>CREST</b> resume la forma limitada: Calcinosis, Raynaud, dismotilidad Esofágica, eSclerodactilia y Telangiectasias.</p>
<p>Los criterios ACR/EULAR 2013 (Colegio Americano de Reumatología y Liga Europea contra el Reumatismo) se cumplen con ≥9 puntos. El <b>engrosamiento de la piel proximal a las metacarpofalángicas</b>, en los dedos de ambas manos, basta por sí solo (9 puntos); si no lo hay, se suman dedos hinchados o esclerodactilia, lesiones de pulpejos, telangiectasias, capilaroscopia anormal, hipertensión pulmonar o enfermedad intersticial, Raynaud y anticuerpos.</p>`),
        s('Órganos afectados', `<ul><li><i>Raynaud</i> (&gt;95 %): dedos blancos, luego azules y luego rojos con el frío. La capilaroscopia muestra megacapilares y zonas sin capilares; puede haber úlceras y pérdida de pulpejos.</li>
<li><i>Digestivo</i>: el <b>esófago es el órgano interno más afectado</b>. El músculo liso de sus dos tercios inferiores se fibrosa: no hay peristalsis y el esfínter inferior queda <b>abierto y sin tono</b>, al revés que en la acalasia. Resultan reflujo, disfagia y esófago de Barrett; también sobrecrecimiento bacteriano y estómago en sandía.</li>
<li><i>Pulmón</i>: la <b>enfermedad pulmonar intersticial (EPI)</b>, con patrón de neumonía intersticial no específica, y la <b>hipertensión arterial pulmonar (HAP)</b> son las <b>principales causas de muerte</b>. La pista de la HAP es una <b>difusión de monóxido de carbono (DLCO) baja con espirometría normal</b>.</li>
<li><i>Corazón</i>: fibrosis miocárdica, arritmias y pericarditis.</li></ul>
<p>Como ambas avanzan en silencio al principio, al diagnóstico se busca la EPI con tomografía de alta resolución y pruebas de función respiratoria con DLCO (ACR/CHEST 2023, con el Colegio Americano de Médicos del Tórax), porque las pruebas solas no ven la EPI temprana. Después el tamizaje es <b>anual</b>, con pruebas de función respiratoria con DLCO y ecocardiograma; la HAP se confirma con cateterismo derecho.</p>`),
        s('Crisis renal esclerodérmica', `<p>Aparece en la <b>forma difusa temprana</b>, sobre todo con anti-ARN polimerasa III. Las arteriolas del riñón se cierran; el riñón percibe poca sangre y libera <b>renina</b> en exceso. La angiotensina II contrae todas las arterias, la presión se dispara y daña más las arteriolas, en un círculo vicioso. Resulta <b>hipertensión maligna súbita</b> (en ~10 % con presión normal) con cefalea, <b>lesión renal aguda</b> con creatinina que sube en días y anemia hemolítica microangiopática con esquistocitos, porque los eritrocitos se rompen en arteriolas estrechas.</p>
<p>El tratamiento es un <b>inhibidor de la enzima convertidora de angiotensina (IECA)</b>, de preferencia <b>captopril titulado</b>, que corta el círculo; se mantiene <b>aunque la creatinina suba al inicio</b>, con diálisis si hace falta. Otro antihipertensivo no lo sustituye.</p>
<p>Los glucocorticoides la precipitan: con prednisona ≤5 mg/día el riesgo es el menor, hasta 15 mg/día se usa con presión vigilada, y la <b>prednisona &gt;15 mg/día</b> en la difusa temprana puede desencadenarla.</p>`),
        s('Tratamiento de la esclerosis sistémica', `<p>Se trata cada órgano por separado (EULAR 2023):</p>
<ul><li><i>Raynaud</i>: abrigo, dejar de fumar y <b>nifedipino</b>, que abre las arterias; evitar betabloqueadores y vasoconstrictores. Úlceras digitales: iloprost intravenoso o inhibidores de fosfodiesterasa 5 (sildenafil); bosentán previene úlceras nuevas.</li>
<li><i>Piel difusa</i>: metotrexato o micofenolato; en casos graves y tempranos, trasplante autólogo de progenitores hematopoyéticos.</li>
<li><i>EPI</i>: <b>micofenolato</b> (o ciclofosfamida), con nintedanib (antifibrótico), tocilizumab o rituximab.</li>
<li><i>HAP</i>: <b>combinación inicial de ambrisentán y tadalafilo</b>; epoprostenol si es grave.</li>
<li><i>Esófago</i>: inhibidor de la bomba de protones y procinéticos.</li></ul><p>En toda la enfermedad se evitan los glucocorticoides en dosis altas (prednisona &gt;15 mg/día), por el riesgo de crisis renal.</p>`),
        s('Miopatías inflamatorias: mecanismo', `<p>Las <b>miopatías inflamatorias</b> son enfermedades autoinmunes del músculo. Producen <b>debilidad proximal simétrica subaguda</b> (cuesta subir escaleras, peinarse o levantarse de una silla), a veces disfagia, con <b>creatina cinasa (CK) y aldolasa altas</b> porque las fibras dañadas liberan su contenido.</p>
<p>En la <b>dermatomiositis</b> el ataque empieza en los vasos: el complemento se deposita en los capilares del músculo y los destruye. Las fibras del borde del fascículo, las peor irrigadas, se atrofian: es la <b>atrofia perifascicular</b>, con linfocitos T CD4.</p><p>En la <b>polimiositis</b>, rara y diagnóstico de exclusión, los vasos se respetan y los <b>linfocitos T CD8 invaden las fibras</b>. La <b>miopatía necrosante inmunomediada</b> da CK muy alta con anti-SRP (partícula de reconocimiento de señal) o anti-HMGCR, dirigido contra la hidroximetilglutaril-coenzima A reductasa, la enzima que bloquean las estatinas.</p>`),
        s('Piel, anticuerpos y búsqueda de cáncer', `<p>La dermatomiositis suma piel: <b>heliotropo</b> (eritema violáceo de párpados), <b>pápulas de Gottron</b> en los nudillos, eritema en V y en chal, manos de mecánico, capilares periungueales alterados y calcinosis en niños. Hay una forma amiopática, con piel y sin debilidad.</p>
<table class="mini"><tr><th>Anticuerpo</th><th>Fenotipo</th></tr>
<tr><td>Anti-Jo-1 (antisintetasa)</td><td>EPI, manos de mecánico, artritis, fiebre, Raynaud</td></tr>
<tr><td>Anti-Mi-2</td><td>Dermatomiositis clásica, buen pronóstico</td></tr>
<tr><td>Anti-TIF1-γ, anti-NXP2</td><td>Cáncer en el adulto</td></tr>
<tr><td>Anti-MDA5</td><td>Amiopática con EPI rápidamente progresiva y úlceras</td></tr>
<tr><td>Anti-HMGCR, anti-SRP</td><td>Miopatía necrosante</td></tr></table>
<p>La <b>dermatomiositis del adulto obliga a buscar cáncer</b>, sobre todo en los <b>primeros 3 años</b>: ovario, pulmón, páncreas, estómago, colon y linfoma. El tumor expresa proteínas que también tiene el músculo; la respuesta contra el tumor daña músculo y piel, y por eso <b>tratar el cáncer mejora la miositis</b>. Se pide tomografía de tórax, abdomen y pelvis, endoscopias, mamografía y, en mujeres, ultrasonido pélvico y CA-125, según edad y sexo.</p>`),
        s('Diagnóstico y tratamiento de las miopatías', `<p>El estudio incluye CK y aldolasa, <b>electromiografía</b> (patrón miopático), resonancia magnética (edema; guía la biopsia), <b>biopsia muscular</b>, anticuerpos, tomografía de alta resolución y pruebas respiratorias, y electrocardiograma y ecocardiograma. Se clasifican con los criterios EULAR/ACR 2017.</p>
<p>Se trata con <b>prednisona 1 mg/kg/día más un ahorrador desde el inicio</b>, metotrexato o azatioprina. Si es refractaria se agregan inmunoglobulina intravenosa o rituximab. La EPI se trata con micofenolato, tacrolimus o ciclofosfamida, y la piel con hidroxicloroquina y fotoprotección; la fisioterapia recupera la fuerza.</p>
<h4>Diagnóstico diferencial</h4>
<ul><li><b>Miositis por cuerpos de inclusión</b>: &gt;50 años, cuádriceps y flexores profundos de los dedos, asimétrica, vacuolas ribeteadas; <b>no responde a esteroides</b>.</li>
<li>Estatinas: sus mialgias ceden al suspenderlas; si la debilidad con CK alta persiste, sospecha miopatía necrosante anti-HMGCR, que se confirma con el anticuerpo y requiere inmunosupresión. El hipotiroidismo también sube la CK.</li>
<li><b>Polimialgia reumática</b>: &gt;50 años con dolor y rigidez de cinturas y sedimentación alta, pero <b>sin debilidad y con CK normal</b>, porque inflama bolsas y sinoviales, no la fibra. Responde a prednisona 12.5–25 mg/día; pregunta por arteritis de células gigantes.</li></ul>`),
        s('Pronóstico y puntos clave', `<p>La EPI y la HAP deciden la supervivencia en la esclerosis sistémica; en las miopatías, el cáncer y la EPI (el anti-MDA5 es el perfil más letal).</p>
<ul><li>Anticentrómero: limitada e HAP. Anti-Scl-70: difusa y EPI. Anti-ARN polimerasa III: crisis renal.</li>
<li>Crisis renal: captopril titulado aunque suba la creatinina; la prednisona &gt;15 mg/día la precipita.</li>
<li>DLCO baja aislada en la forma limitada: HAP.</li>
<li>Raynaud: nifedipino. EPI: micofenolato, con nintedanib o tocilizumab.</li>
<li>Heliotropo, Gottron y debilidad proximal: dermatomiositis; busca cáncer los primeros 3 años.</li>
<li>Jo-1, pulmón; TIF1-γ, cáncer; MDA5, EPI rápida; HMGCR, estatinas.</li>
<li>Polimialgia: dolor sin debilidad y CK normal.</li></ul>`),
      ],
      refs: [
        'Harrison 21e: esclerosis sistémica; miopatías inflamatorias.',
        'van den Hoogen F, et al. 2013 ACR/EULAR classification criteria for systemic sclerosis. Arthritis Rheum 2013.',
        'Del Galdo F, et al. EULAR recommendations for the treatment of systemic sclerosis: 2023 update. Ann Rheum Dis 2025.',
        'Lundberg IE, et al. 2017 EULAR/ACR classification criteria for idiopathic inflammatory myopathies. Ann Rheum Dis 2017.',
      ],
    },
    // Síndrome de Sjögren y fibromialgia
    sjogren: {
      secs: [
        s('Síndrome de Sjögren: definición y mecanismo', `<p>El <b>síndrome de Sjögren</b> es una enfermedad autoinmune en la que los linfocitos infiltran las glándulas exocrinas, sobre todo las lagrimales y salivales; por eso se le llama epitelitis autoinmune. Predomina en <b>mujeres de 40 a 60 años</b> (9:1) y puede ser primario o secundario a artritis reumatoide, lupus o esclerosis sistémica.</p>
<p>Los linfocitos destruyen poco a poco los acinos que producen la secreción: baja la lágrima y baja la saliva. A la vez, los linfocitos B sobreestimulados fabrican anticuerpos (anti-Ro, anti-La, factor reumatoide) e inmunoglobulinas en exceso, lo que explica la hipergammaglobulinemia policlonal y la sedimentación alta. Esa misma estimulación crónica de los linfocitos B es la que, años después, puede terminar en linfoma.</p>`),
        s('Cuadro clínico', `<ul><li><i>Ojo</i>: <b>queratoconjuntivitis seca</b>, con sensación de arena y ardor.</li>
<li><i>Boca</i>: <b>xerostomía</b>; sin saliva que lave la boca aparecen caries nuevas, candidiasis y disfagia para alimentos secos.</li>
<li><i>Glándulas</i>: <b>crecimiento parotídeo</b> intermitente; sequedad vaginal, cutánea y traqueal.</li>
<li><i>Fuera de las glándulas</i>: artralgias o artritis no erosiva, Raynaud, <b>púrpura palpable por crioglobulinemia</b>, enfermedad pulmonar intersticial (neumonía intersticial no específica o linfocítica), <b>neuropatía periférica sensitiva</b>, citopenias y tiroiditis autoinmune.</li></ul>
<h4>El riñón: acidosis tubular distal</h4>
<p>Los linfocitos infiltran el intersticio que rodea a los túbulos: <b>nefritis tubulointersticial</b>, con poca proteinuria. El túbulo distal ya no secreta ácido, así que hay <b>acidosis metabólica hiperclorémica</b> con <b>orina que no se acidifica (pH &gt;5.5)</b>. Como no puede intercambiar sodio por ácido, lo intercambia por potasio: <b>hipokalemia</b> con debilidad. La acidosis aumenta el calcio y reduce el citrato urinarios, y se forman <b>litos y nefrocalcinosis</b>. El citrato de potasio corrige la acidosis y repone el potasio.</p>`),
        s('Diagnóstico', `<p>Se clasifica con los <b>criterios ACR/EULAR 2016</b> (Colegio Americano de Reumatología y Liga Europea contra el Reumatismo): en un paciente con síntomas de sequedad se necesitan <b>≥4 puntos</b>.</p>
<table class="mini"><tr><th>Criterio</th><th>Puntos</th></tr>
<tr><td>Biopsia de glándula salival menor del labio con focus score ≥1 (≥1 foco de 50 linfocitos por 4 mm²)</td><td>3</td></tr>
<tr><td>Anti-Ro/SSA positivo</td><td>3</td></tr>
<tr><td>Tinción de la superficie ocular ≥5 (o van Bijsterveld ≥4) en al menos un ojo</td><td>1</td></tr>
<tr><td>Prueba de Schirmer ≤5 mm en 5 minutos (al menos un ojo)</td><td>1</td></tr>
<tr><td>Flujo salival no estimulado ≤0.1 mL/min</td><td>1</td></tr></table>
<p>La <b>prueba de Schirmer</b> mide cuánto moja la lágrima una tira de papel en el párpado: lo normal es &gt;10 mm en 5 minutos, y de 5 a 10 mm todavía no suma. El <b>anti-Ro</b> es el único anticuerpo de los criterios; el <b>anti-La ya no cuenta</b>. Además suelen salir anticuerpos antinucleares, factor reumatoide, hipergammaglobulinemia, sedimentación alta y leucopenia.</p>
<p>Antes de diagnosticarlo se <b>excluyen otras causas de sequedad</b>: radioterapia de cabeza y cuello, <b>hepatitis C</b> (imita al Sjögren con sialoadenitis y crioglobulinas), virus de la inmunodeficiencia humana (VIH), sarcoidosis, amiloidosis, enfermedad relacionada con inmunoglobulina G4 (IgG4), enfermedad injerto contra huésped y fármacos anticolinérgicos.</p>`),
        s('Linfoma, tratamiento y embarazo', `<p>El riesgo de <b>linfoma no Hodgkin B</b> es <b>15 a 20 veces mayor</b>: la estimulación sin descanso hace que los linfocitos B se dividan una y otra vez, hasta que una clona escapa al control. El más frecuente es el <b>de la zona marginal tipo MALT</b> (tejido linfoide asociado a mucosas), casi siempre en la parótida. Sus predictores son <b>crecimiento parotídeo persistente, púrpura, crioglobulinemia, C4 bajo</b>, linfopenia, componente monoclonal y centros germinales en la biopsia: obligan a biopsiar.</p>
<p>El tratamiento es sobre todo sintomático. Para el ojo, lágrimas artificiales sin conservadores, ciclosporina tópica y tapones lagrimales. Para la boca, saliva artificial, flúor, revisión dental y <b>pilocarpina o cevimelina</b>, agonistas muscarínicos que estimulan las glándulas que quedan; los anticolinérgicos empeoran la sequedad.</p>
<p>Con artralgias o lesiones de piel sin daño de órganos, el sistémico de elección es la <b>hidroxicloroquina</b>, aunque mejora poco la fatiga y la sequedad (ensayo JOQUER). La afección grave o la vasculitis llevan glucocorticoide con rituximab o ciclofosfamida, y la enfermedad intersticial, micofenolato (EULAR 2020).</p>
<p>En la embarazada con <b>anti-Ro</b>, el anticuerpo cruza la placenta y daña el nodo auriculoventricular fetal (bloqueo congénito en 1–2 %, además de lupus neonatal): se mide con ecocardiografía fetal el <b>intervalo PR fetal entre las semanas 16 y 26</b>, y la hidroxicloroquina reduce el riesgo.</p>`),
        s('Fibromialgia: definición y mecanismo', `<p>La <b>fibromialgia</b> es un dolor crónico generalizado por <b>sensibilización central</b>. Los músculos y las articulaciones están sanos y mandan señales normales, pero la médula y el cerebro las amplifican, como un radio con el volumen al máximo: un roce duele (alodinia) y lo que duele, duele más (hiperalgesia). Además falla el freno natural del dolor, que baja del cerebro con serotonina y noradrenalina.</p>
<p>El mismo cerebro alterado explica la fatiga, el sueño no reparador y la niebla mental. Afecta sobre todo a mujeres de 20 a 50 años y se asocia a ansiedad, depresión, colon irritable, migraña, disfunción temporomandibular y cistitis intersticial. Como no hay inflamación ni fibras rotas, la exploración y el laboratorio son normales.</p>`),
        s('Fibromialgia: diagnóstico', `<p>El diagnóstico es clínico con los criterios ACR 2016 (la revisión de 2016 de los criterios ACR de 2010). Se cuenta en cuántas de 19 zonas dolió la última semana: el índice de dolor generalizado (WPI, por sus siglas en inglés). La escala de gravedad de síntomas (SSS, de 0 a 12) suma fatiga, sueño no reparador y problemas cognitivos (0 a 3 cada uno), más 1 punto por cada uno de cefalea, dolor abdominal bajo y depresión en los últimos 6 meses.</p>
<ul><li><b>WPI ≥7 y SSS ≥5</b>, o <b>WPI 4–6 y SSS ≥9</b>.</li>
<li>Dolor generalizado en ≥4 de 5 regiones.</li>
<li>Síntomas por <b>≥3 meses</b>.</li></ul>
<p>Ya <b>no se buscan los 18 puntos dolorosos</b>, y el diagnóstico <b>no excluye otra enfermedad</b>: puede coexistir con artritis reumatoide o lupus.</p>
<p>Basta un <b>laboratorio mínimo</b>: biometría hemática, VSG (velocidad de sedimentación) o proteína C reactiva, hormona estimulante de la tiroides (TSH) y creatina cinasa (CK), y vitamina D según el caso. No se piden anticuerpos antinucleares de rutina sin datos de autoinmunidad.</p><p>Si la <b>VSG o la CK salen altas</b>, o hay debilidad, artritis, fiebre o pérdida de peso, no lo atribuyas solo a fibromialgia hasta descartar <b>polimialgia reumática</b>, miositis, hipotiroidismo, artritis reumatoide o lupus. La mujer de 70 años con dolor de cinturas y VSG alta sugiere polimialgia reumática: pregunta por arteritis de células gigantes.</p>`),
        s('Fibromialgia: tratamiento', `<p>Primero lo no farmacológico (EULAR 2016): educación, <b>ejercicio aeróbico y de fuerza gradual</b>, que es la única recomendación fuerte y la intervención con mejor evidencia, <b>terapia cognitivo-conductual</b>, higiene del sueño, hidroterapia, tai chi o yoga. El ejercicio refuerza el freno descendente del dolor y mejora el sueño.</p>
<p>Si hacen falta fármacos, se eligen por el síntoma que domina:</p>
<ul><li><b>Amitriptilina en dosis baja, 10–25 mg en la noche</b>: dolor con insomnio.</li>
<li><b>Duloxetina o milnaciprán</b>: dolor con depresión; suben serotonina y noradrenalina.</li>
<li><b>Pregabalina</b>: dolor y sueño. Ciclobenzaprina como alternativa.</li></ul>
<p>No se usan <b>opioides fuertes</b>: no bajan el volumen del amplificador y, usados por meses, sensibilizan más la médula (hiperalgesia por opioides), con tolerancia y dependencia. Tampoco glucocorticoides, porque no hay inflamación, y los antiinflamatorios no esteroideos ayudan poco.</p>`),
        s('Puntos clave', `<ul><li>Ojos y boca secos, parótidas grandes y anti-Ro: Sjögren; ≥4 puntos ACR/EULAR 2016 (biopsia de labio 3, anti-Ro 3; Schirmer, tinción y flujo 1 cada uno).</li>
<li>Antes de diagnosticarlo, excluye hepatitis C, VIH, IgG4, sarcoidosis y fármacos anticolinérgicos.</li>
<li>Parótida que crece de forma persistente, púrpura, crioglobulinas y C4 bajo: linfoma MALT.</li>
<li>Sjögren con hipokalemia y pH urinario alto: acidosis tubular distal.</li>
<li>Xerostomía: pilocarpina. Artralgias sin daño de órganos: hidroxicloroquina. Embarazo con anti-Ro: PR fetal de la semana 16 a la 26.</li>
<li>Fibromialgia: dolor difuso ≥3 meses con fatiga y sueño no reparador y laboratorio normal; si la VSG o la CK suben, busca otra causa.</li>
<li>Su mejor tratamiento es el ejercicio aeróbico gradual; dolor con insomnio, amitriptilina 10–25 mg en la noche; sin opioides fuertes.</li></ul>`),
      ],
      refs: [
        'Harrison 21e: síndrome de Sjögren; fibromialgia.',
        'Shiboski CH, et al. 2016 ACR/EULAR classification criteria for primary Sjögren’s syndrome. Ann Rheum Dis 2017.',
        'Ramos-Casals M, et al. EULAR recommendations for the management of Sjögren’s syndrome. Ann Rheum Dis 2020.',
        'Wolfe F, et al. 2016 revisions to the fibromyalgia criteria; Macfarlane GJ, et al. EULAR fibromyalgia 2016. Ann Rheum Dis 2017.',
      ],
    },
  },
};
