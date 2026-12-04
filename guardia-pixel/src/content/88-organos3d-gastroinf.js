// Complemento 3D de gastro e infecto (EII, cáncer colorrectal, diverticular, cirrosis, sepsis, IAAS, VIH): misma forma que 80-organos3d.js.
// cond3d.<tema> = { title, sum, scales: [{ organ, name?, focus?, ctx?, find }], stages?: [{ l, t, s, find?: { <organ>: {...} } }] }
//   find.<idEstructura> = [2 causa | 1 afectado | 0 normal relevante, etiqueta, explicación].
const A = (l, d) => [1, l, d], N = (l, d) => [0, l, d], K = (l, d) => [2, l, d]; // K = la causa (naranja), A = lo dañado (rojo)

export default {
  cond3d: {
    eii: { title: 'Crohn contra colitis ulcerosa', sum: 'Crohn salta segmentos y atraviesa toda la pared (fístulas, estenosis), casi siempre en el íleon terminal; la CUCI empieza en el recto y sube continua, solo por la mucosa del colon.',
      scales: [
        { organ: 'intestines', name: 'Crohn', find: {
          ileum: A('Íleon terminal (Crohn)', 'El sitio más común del Crohn: dolor en fosa iliaca derecha, pérdida de peso, y por ser transmural, estenosis, fístulas y abscesos. Enfermo o resecado ya no absorbe B12 ni sales biliares.'),
          'ascending-colon': A('Colon ascendente (ileocolónico)', 'Crohn ileocolónico: úlceras aftosas y empedrado; en la biopsia, granulomas no caseificantes.'),
          'transverse-colon': N('Colon sano entre parches', 'Mucosa normal entre dos zonas enfermas: son las lesiones salteadas del Crohn. En la CUCI nunca hay segmentos sanos en medio.'),
          'descending-colon': A('Otro parche (salteado)', 'Crohn puede afectar de la boca al ano en parches. El tabaco lo empeora: dejar de fumar es parte del tratamiento.'),
          rectum: N('Recto (a menudo respetado)', 'En Crohn el recto suele estar sano, pero el ano no: fístulas y abscesos perianales (antibiótico, drenaje con setón y anti-TNF).') } },
        { organ: 'intestines', name: 'Colitis ulcerosa', find: {
          rectum: A('Recto (siempre)', 'La CUCI siempre empieza aquí: diarrea con sangre, urgencia y tenesmo. Proctitis: supositorio de mesalazina.'),
          'descending-colon': A('Sigmoides y colon izquierdo', 'Sube continua desde el recto, solo la mucosa: friable, pseudopólipos, pérdida de haustras (tubo de plomo). Colitis izquierda: mesalazina oral + enema.'),
          'transverse-colon': A('Colon transverso (megacolon)', 'Megacolon tóxico: transverso >6 cm con fiebre y taquicardia. Ayuno, SNG, esteroide IV y antibiótico, sin opioides ni antidiarreicos; colectomía si no mejora en 24–72 h o perfora.'),
          'ascending-colon': N('Colon derecho', 'Se inflama solo en la pancolitis, y siempre en continuidad con lo de abajo: la CUCI nunca salta. Colitis extensa: colonoscopia de vigilancia a los 8 años del diagnóstico.'),
          jejunum: N('Intestino delgado (respetado)', 'La CUCI es solo del colon. Delgado o íleon inflamados con granulomas o fístulas = Crohn.') } }
      ] },

    ccr: { title: 'Cáncer colorrectal: derecho, izquierdo y recto', sum: 'Un adenoma acumula mutaciones (APC → KRAS → p53) y se vuelve cáncer; dónde crece decide cómo se presenta, y la sangre del colon lo lleva primero al hígado por la porta.',
      scales: [
        { organ: 'intestines', find: {
          'ascending-colon': K('Colon derecho (tumor)', 'Luz ancha y heces líquidas: el tumor crece sin obstruir y sangra en silencio (anemia ferropénica en un adulto mayor = colonoscopia). Lynch predomina aquí.'),
          'transverse-colon': N('Colon transverso', 'La colonoscopia debe ser completa: busca lesiones sincrónicas en el resto del colon.'),
          'descending-colon': N('Colon izquierdo y sigmoides', 'Luz más estrecha y heces formadas: aquí el tumor obstruye. Con anemia ferropénica sin sangrado visible, piensa primero en el derecho.'),
          rectum: N('Recto', 'Sangre roja y tenesmo cuando el tumor está aquí; el tacto rectal es parte de la exploración.') } },
        { organ: 'vessels', name: 'Ruta de las metástasis', focus: ['portal-vein', 'splenic-mesenteric-veins', 'internal-iliac-veins', 'inferior-vena-cava'], find: {
          'splenic-mesenteric-veins': A('Venas mesentéricas', 'Drenan el colon: las células del tumor viajan por aquí hacia la vena porta.'),
          'portal-vein': A('Vena porta → hígado', 'Lleva la sangre del colon al hígado: el sitio #1 de metástasis. TC de tórax, abdomen y pelvis para estadificar; si las metástasis son resecables, cirugía con intención curativa.'),
          'internal-iliac-veins': N('Iliacas internas (recto bajo)', 'El recto bajo drena por aquí a la cava, sin pasar por el hígado.'),
          'inferior-vena-cava': N('Vena cava inferior → pulmón', 'Por eso el cáncer del recto bajo puede dar metástasis pulmonares sin tocar el hígado: la TC de tórax es parte de la estadificación.') } },
        { organ: 'lymph', name: 'Ganglio regional', find: {
          'afferent-vessels': A('Linfáticos aferentes', 'Las células del tumor llegan al ganglio por aquí, siguiendo los vasos del colon.'),
          capsule: A('Ganglio con metástasis (N+)', 'Un ganglio positivo = estadio III: quimioterapia adyuvante (FOLFOX o CAPOX) después de la cirugía. Sin ganglios ni metástasis: estadio I–II, casi siempre solo cirugía.'),
          'efferent-vessel': N('Linfático eferente', 'La siembra avanza de ganglio en ganglio: por eso se resecan al menos 12 para estadificar bien.') } }
      ],
      stages: [
        { l: 'Colon derecho', t: 'Sangra en silencio', s: 'Anemia ferropénica, fatiga, masa y sangre oculta en heces; rara vez obstruye.' },
        { l: 'Colon izquierdo', t: 'Obstruye', s: 'Cambio del hábito, heces delgadas, hematoquecia y obstrucción; imagen en corazón de manzana.',
          find: { intestines: {
            'ascending-colon': N('Colon derecho', 'Revísalo igual: la colonoscopia completa busca un segundo tumor o adenomas.'),
            'descending-colon': K('Colon izq. y sigmoides (tumor)', 'Tumor anular en una luz estrecha con heces formadas: estreñimiento, heces delgadas y obstrucción. Con obstrucción, la TC va primero, antes que la colonoscopia.') } } },
        { l: 'Recto', t: 'Tenesmo', s: 'Sangre roja, tenesmo y dolor. RM pélvica para estadificar; en estadio II–III, quimiorradioterapia neoadyuvante y resección mesorrectal total.',
          find: { intestines: {
            'ascending-colon': N('Colon derecho', 'Libre en este caso; la colonoscopia completa lo confirma.'),
            rectum: K('Recto (tumor)', 'Sangre roja, tenesmo y heces delgadas. En estadio II–III se da quimiorradioterapia (o terapia neoadyuvante total) antes de la resección mesorrectal total.') } } }
      ] },

    diverticular: { title: 'Divertículos del colon: sangrado y diverticulitis', sum: 'La presión alta dentro del colon hernia la mucosa por los puntos débiles donde entran los vasos: los divertículos sangran (indoloro) o se perforan y se inflaman (diverticulitis).',
      scales: [{ organ: 'intestines', find: {
        'descending-colon': A('Colon izquierdo y sigmoides', 'Divertículos falsos (solo mucosa y submucosa), sobre todo en el sigmoides. Casi siempre asintomáticos: fibra, ejercicio y bajar de peso. Las semillas y nueces no los dañan.'),
        'free-taenia': N('Tenias del colon', 'Bandas de músculo longitudinal: los divertículos salen entre ellas, donde los vasos rectos atraviesan la pared.'),
        rectum: N('Recto (sin divertículos)', 'No tiene tenias: su capa muscular es continua y casi nunca forma divertículos.'),
        'ascending-colon': N('Colon derecho', 'Tiene menos divertículos en occidente, pero los suyos sangran más.') } }],
      stages: [
        { l: 'Diverticulosis', t: 'Asintomática', s: 'Hallazgo en la colonoscopia: fibra y estilo de vida; no requiere seguimiento especial.' },
        { l: 'Sangrado', t: 'Indoloro', s: 'La causa más común de sangrado digestivo bajo en adultos: hematoquecia abundante sin dolor que cede sola en ~80%. Reanimar, descartar fuente alta y colonoscopia (clips); inestable → angio-TC y embolización.',
          find: { intestines: {
            'ascending-colon': A('Colon derecho (sangrado)', 'El vaso recto se estira sobre el cuello del divertículo y se rompe: sangra mucho, sin dolor ni fiebre.'),
            'descending-colon': A('Colon izquierdo y sigmoides', 'También puede sangrar. Si hay dolor junto con sangrado, piensa en colitis isquémica o EII, no en divertículo.') } } },
        { l: 'Diverticulitis', t: 'Dolor en FII', s: 'Microperforación inflamada: dolor en fosa iliaca izquierda, fiebre y leucocitosis. TC con contraste; la colonoscopia está contraindicada en la fase aguda (va a las 6–8 semanas).',
          find: { intestines: {
            'descending-colon': A('Colon izquierdo y sigmoides', 'Casi siempre es del sigmoides: pared engrosada y grasa inflamada en la TC. Absceso >3–4 cm: drenaje percutáneo; peritonitis purulenta o fecal (Hinchey III–IV): cirugía.'),
            'ascending-colon': N('Colon derecho', 'Rara vez se inflama; cuando lo hace imita una apendicitis.'),
            rectum: N('Recto', 'Sin divertículos, no se inflama. El sigmoides inflamado sí puede pegarse a la vejiga: fístula colovesical (neumaturia, fecaluria, IVU recurrentes).') } } }
      ] },

    cirrosis: { title: 'Hipertensión portal en la cirrosis', sum: 'El hígado cicatrizado frena la sangre de la porta: la presión sube, la sangre busca atajos (várices), el bazo crece y la vasodilatación esplácnica termina por apagar al riñón.',
      scales: [
        { organ: 'vessels', name: 'Sistema porta', focus: ['portal-vein', 'splenic-mesenteric-veins', 'azygos-system', 'inferior-vena-cava', 'hepatic-artery'], find: {
          'portal-vein': K('Vena porta (presión alta)', 'El hígado fibroso y nodular frena el flujo: hipertensión portal. De aquí salen las várices, la ascitis (GASA ≥1.1) y la esplenomegalia.'),
          'splenic-mesenteric-veins': A('Venas esplénica y mesentéricas', 'Congestionadas: el bazo crece y atrapa plaquetas (plaquetas bajas). La vasodilatación esplácnica baja el volumen arterial efectivo y activa renina-aldosterona: retención de sodio y ascitis.'),
          'azygos-system': A('Sistema ácigos (atajo)', 'La sangre portal escapa por las venas del esófago hacia la ácigos y la cava superior: así nacen las várices esofágicas.'),
          'inferior-vena-cava': N('Vena cava inferior', 'El TIPS une la porta con una vena hepática, que drena aquí: baja la presión portal. Rescate del sangrado que no cede y de la ascitis refractaria.'),
          'hepatic-artery': N('Arteria hepática', 'El hepatocarcinoma se nutre de ella: realce arterial y lavado en TC o RM. Tamizaje con USG ± AFP cada 6 meses.') } },
        { organ: 'esophagus', name: 'Várices esofágicas', find: {
          'left-gastric-vein': K('Vena gástrica izquierda', 'Atajo portosistémico: lleva la presión de la porta a las venas del esófago distal. El betabloqueador no selectivo baja este flujo: profilaxis de várices grandes.'),
          esophagus: A('Esófago distal (várices)', 'Venas submucosas dilatadas que revientan: hematemesis masiva. Octreotida o terlipresina, ceftriaxona 7 días, transfusión con Hb <7 y ligadura en ≤12 h.'),
          'azygos-vein': A('Vena ácigos', 'Recibe la sangre de las várices y la regresa a la cava superior, sin pasar por el hígado.'),
          stomach: N('Fondo gástrico', 'Várices gástricas: cianoacrilato o TIPS. Si son aisladas, busca trombosis de la vena esplénica (pancreatitis).'),
          trachea: N('Tráquea', 'Intuba antes de la endoscopia si hay riesgo de aspiración (hematemesis masiva, encefalopatía).') } },
        { organ: 'kidneys', name: 'Síndrome hepatorrenal', find: {
          'right-renal-artery': A('Arteria renal (vasoconstricción)', 'La vasodilatación esplácnica le roba volumen a la circulación arterial: renina, angiotensina y simpático cierran la arteria renal y el riñón filtra menos.'),
          'left-renal-artery': A('Arteria renal izquierda', 'Por eso el tratamiento es vasoconstrictor esplácnico + volumen: terlipresina + albúmina (o norepinefrina).'),
          'right-kidney': A('Riñón (sin daño estructural)', 'SHR: LRA con sedimento normal y FENa <1% que no mejora tras 2 días sin diuréticos y con albúmina 1 g/kg, sin choque ni nefrotóxicos. Definitivo: trasplante hepático.'),
          'left-kidney': A('Riñón izquierdo', 'Ambos fallan por igual, pero el problema es funcional, no del riñón. Prevención: evita AINE e IECA y da albúmina en la PBE y en paracentesis >5 L.'),
          'right-ureter': N('Uréter (sin obstrucción)', 'El ultrasonido descarta la obstrucción (causa posrenal) antes de llamarlo SHR.') } }
      ] },

    sepsis: { title: 'Sepsis y choque séptico', sum: 'Una infección (pulmón, abdomen, orina) desata una respuesta desregulada: los vasos se dilatan y fugan, cae la PAM y los órganos se quedan sin oxígeno; la disfunción se mide con el SOFA (aumento ≥2 puntos = sepsis).',
      scales: [
        { organ: 'vessels', name: 'Choque', focus: ['jugular-veins', 'thoracic-aorta', 'abdominal-aorta', 'inferior-vena-cava', 'femoral-arteries'], find: {
          'abdominal-aorta': A('Aorta (PAM baja)', 'Óxido nítrico y citocinas dilatan las arteriolas: cae la PAM. Si no llega a 65 tras los líquidos: norepinefrina, el vasopresor de primera línea; luego vasopresina.'),
          'inferior-vena-cava': A('Vena cava inferior', 'Venodilatación y fuga capilar bajan el retorno venoso: 30 mL/kg de cristaloide balanceado si hay hipotensión o lactato ≥4, reevaluando la respuesta.'),
          'femoral-arteries': A('Arterias periféricas', 'Hipoperfusión: piel moteada, llenado capilar lento y lactato alto. Metas: llenado capilar normal, lactato que baja y uresis ≥0.5 mL/kg/h.'),
          'jugular-veins': N('Yugular interna (catéter)', 'Catéter central para vasopresores a dosis altas; la norepinefrina puede iniciarse por una vena periférica mientras se coloca.'),
          'radial-arteries': N('Arteria radial (línea arterial)', 'Mide la PAM latido a latido: la meta es ≥65 mmHg.') } },
        { organ: 'lungs', name: 'Foco y SDRA', find: {
          FMA7362: K('Basal posterior derecho (foco)', 'Neumonía: el foco más común de sepsis. Hemocultivos (2 sets) sin retrasar el antibiótico de amplio espectro: ≤1 h si hay choque.'),
          FMA7363: K('Basal lateral derecho (foco)', 'Consolidación que siembra bacterias y citocinas a la sangre: de aquí parte la respuesta desregulada.'),
          FMA7380: A('Basal posterior izq. (SDRA)', 'Los capilares inflamados fugan líquido al alvéolo: SDRA, edema no cardiogénico bilateral con PaO₂/FiO₂ baja (punto respiratorio del SOFA).'),
          FMA7379: A('Basal lateral izq. (SDRA)', 'Ventilación protectora: 6 mL/kg de peso ideal, presión meseta <30 y prono si PaO₂/FiO₂ <150.'),
          FMA7394: N('Tráquea', 'Se intuba si la hipoxemia o el trabajo respiratorio no ceden; los pulmones con SDRA se ventilan con volumen bajo.') } },
        { organ: 'kidneys', name: 'Riñón y vía urinaria', find: {
          'right-ureter': K('Uréter derecho (lito)', 'Pielonefritis obstructiva: la orina infectada no sale y el antibiótico solo no basta. Control del foco en 6–12 h: catéter doble J o nefrostomía.'),
          'right-kidney': A('Riñón derecho (infectado)', 'La vía urinaria es de los focos más comunes de sepsis: urocultivo y hemocultivos antes del antibiótico.'),
          'left-kidney': A('Riñón izquierdo (LRA séptica)', 'Hipoperfusión e inflamación: sube la creatinina y la uresis cae <0.5 mL/kg/h (punto renal del SOFA). Evita nefrotóxicos y ajusta los antibióticos.'),
          'left-renal-artery': N('Arteria renal', 'Una PAM ≥65 mantiene la presión de perfusión del riñón: por eso es la meta del vasopresor.') } }
      ] },

    iaas: { title: 'Infecciones asociadas a la atención', sum: 'Cada dispositivo es una puerta: el catéter central al torrente, el tubo endotraqueal al pulmón; y los antibióticos abren paso a C. difficile en el colon. Higiene de manos y retirar lo que no se necesita.',
      scales: [
        { organ: 'vessels', name: 'Catéter central', focus: ['jugular-veins', 'subclavian-veins', 'brachiocephalic-veins', 'superior-vena-cava'], find: {
          'jugular-veins': K('Yugular interna (catéter)', 'Puerta de entrada: bacterias de la piel (estafilococo coagulasa negativo, S. aureus) avanzan por fuera del catéter o por el conector. Retíralo con S. aureus, Candida, Pseudomonas, choque o bacteriemia >72 h.'),
          'superior-vena-cava': A('Vena cava superior (punta)', 'El biofilm de la punta siembra la sangre. El hemocultivo del catéter crece ≥2 h antes que el periférico (tiempo diferencial). S. aureus: eco y ≥14 días.'),
          'subclavian-veins': N('Subclavia (la preferida)', 'Menos infección: sitio preferido del bundle, junto con higiene de manos, barreras máximas, clorhexidina y revisar a diario si sigue siendo necesario.'),
          'femoral-veins': N('Vena femoral (evitar)', 'El sitio con más infección y trombosis en adultos: evítalo y retíralo en cuanto se pueda.') } },
        { organ: 'lungs', name: 'Neumonía por ventilador', find: {
          FMA7394: K('Tráquea (tubo endotraqueal)', 'Las secreciones de la boca se fugan alrededor del globo y bajan. Prevención: cabecera a 30–45°, ventanas de sedación, higiene oral y extubar pronto.'),
          FMA26661: A('Bronquio derecho', 'Más vertical y ancho: lo aspirado cae más hacia la derecha.'),
          FMA7362: A('Basal posterior derecho', 'Zona declive del paciente acostado: infiltrado nuevo ≥48 h tras intubar. Pseudomonas, Acinetobacter, enterobacterias BLEE y MRSA.'),
          FMA7380: A('Basal posterior izquierdo', 'Empírico: antipseudomonas (pip-tazo, cefepime o meropenem) ± vancomicina o linezolid si hay riesgo de MRSA; 7 días.'),
          FMA26662: N('Bronquio izquierdo', 'Más horizontal: lo aspirado cae menos de este lado.') } },
        { organ: 'intestines', name: 'C. difficile', find: {
          'descending-colon': A('Colon izquierdo y sigmoides', 'Colitis pseudomembranosa: la toxina deja placas amarillas en la mucosa. ≥3 evacuaciones acuosas en 24 h tras antibióticos (clindamicina, quinolonas, cefalosporinas).'),
          rectum: A('Recto', 'El diagnóstico es en heces diarreicas: GDH + toxina, y PCR si discordan. No se repite para “prueba de curación”.'),
          'ascending-colon': A('Colon derecho', 'Grave si leucocitos ≥15,000 o creatinina >1.5. Fidaxomicina (preferida) o vancomicina oral por 10 días.'),
          'transverse-colon': A('Colon transverso (megacolon)', 'Fulminante: hipotensión, íleo o megacolon. Vancomicina oral a dosis alta (más vía rectal si hay íleo) + metronidazol IV; colectomía si perfora o hay megacolon.'),
          jejunum: N('Intestino delgado (respetado)', 'C. difficile es una colitis: el intestino delgado casi nunca se afecta. Agua y jabón: el alcohol no mata las esporas.') } }
      ] },

    vih: { title: 'VIH: ganglio, pulmón e intestino', sum: 'El VIH entra a los linfocitos CD4 (CD4 + CCR5 o CXCR4) y los destruye poco a poco; al caer los CD4 aparecen oportunistas predecibles. TAR a todos desde el diagnóstico.',
      scales: [
        { organ: 'lymph', name: 'Ganglio (CD4)', find: {
          paracortex: A('Paracorteza (linfocitos CD4)', 'Zona T del ganglio: el VIH infecta y destruye los CD4. CD4 <200 o una enfermedad definitoria = SIDA.'),
          follicles: A('Folículos (reservorio)', 'Guardan virus atrapado y células infectadas latentes: la TAR lo controla pero no lo erradica, por eso es de por vida. Meta: carga viral indetectable (<50).'),
          medulla: N('Médula (células plasmáticas)', 'Producen los anticuerpos que detecta la prueba de 4ª generación junto con el antígeno p24; ventana de ~2–3 semanas.'),
          'afferent-vessels': N('Linfáticos aferentes', 'Traen al ganglio las células que capturaron al virus en las mucosas: en la infección aguda hay adenopatías generalizadas, fiebre, faringitis y rash.') } },
        { organ: 'lungs', name: 'Pneumocystis', find: {
          FMA7360: A('Lóbulo medio, segm. medial', 'Pneumocystis llena los alvéolos de forma difusa: disnea progresiva, hipoxemia, LDH alta y vidrio despulido bilateral. CD4 <200.'),
          FMA7374: A('Língula superior', 'Bilateral y simétrico. TMP-SMX 21 días; prednisona antes o junto si PaO₂ <70 o gradiente A-a ≥35.'),
          FMA7359: A('Segmento anterior derecho', 'Infiltrado difuso de predominio perihiliar; al inicio la placa puede verse casi normal y la hipoxemia con el esfuerzo da la pista.'),
          FMA7373: A('Segmento anterior izquierdo', 'Profilaxis con TMP-SMX desde CD4 <200; se suspende con CD4 >200 por ≥3 meses con TAR.'),
          FMA7338: N('Ápice derecho (TB)', 'La TB puede aparecer ya con CD4 <500. Con CD4 altos da cavernas apicales; con CD4 muy bajos es atípica (bases, adenopatías, sin cavernas).') } },
        { organ: 'intestines', name: 'Diarrea oportunista', find: {
          jejunum: A('Yeyuno (criptosporidiosis)', 'CD4 <100: diarrea acuosa crónica y abundante por daño del delgado. Mejora cuando la TAR recupera los CD4.'),
          duodenum: A('Duodeno (MAC)', 'CD4 <50: MAC diseminado infiltra el delgado proximal; fiebre, diarrea, pérdida de peso y FA alta. Azitromicina profiláctica solo si no inicia TAR.'),
          'ascending-colon': A('Colon (CMV)', 'CD4 <50: colitis por CMV con dolor, diarrea con sangre y úlceras; biopsia y ganciclovir.'),
          rectum: N('Recto (ITS)', 'Proctitis por ITS (gonorrea, clamidia, herpes, sífilis): a todo paciente con una ITS se le hace prueba de VIH.') } }
      ] }
  }
};
