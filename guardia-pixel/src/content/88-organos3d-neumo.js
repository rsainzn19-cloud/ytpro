// Complemento 3D de neumología (asma, neumonía, derrame, TB, COVID): misma forma que 80-organos3d.js.
// cond3d.<tema> = { title, sum, scales: [{ organ, name?, focus?, ctx?, find }], stages?: [{ l, t, s, find?: { <organ>: {...} } }] }
//   find.<idEstructura> = [2 causa | 1 afectado | 0 normal relevante, etiqueta, explicación].
const A = (l, d) => [1, l, d], N = (l, d) => [0, l, d], K = (l, d) => [2, l, d]; // K = la causa (naranja), A = lo dañado (rojo)

export default {
  cond3d: {
    asma: { title: 'Asma: bronquios inflamados que se cierran', sum: 'La inflamación tipo 2 (eosinófilos) vuelve al bronquio hiperreactivo; un desencadenante lo cierra de forma reversible y el aire queda atrapado.',
      scales: [
        { organ: 'lungs', find: {
          FMA26661: A('Árbol bronquial derecho', 'Pared inflamada con eosinófilos, moco y músculo liso contraído: sibilancias espiratorias difusas. Revierte con salbutamol: el FEV₁ sube ≥12% y ≥200 mL.'),
          FMA26662: A('Árbol bronquial izquierdo', 'La obstrucción es difusa y bilateral. El corticoide inhalado apaga la inflamación: por eso nunca SABA solo, el rescate es budesonida-formoterol.'),
          FMA7394: N('Tráquea', 'Vía aérea grande: no se cierra en el asma. Estridor o sibilancia inspiratoria que no cambia con broncodilatador → piensa en obstrucción alta o disfunción de cuerdas vocales.'),
          FMA7362: N('Parénquima (base derecha)', 'Los alvéolos están sanos: la DLCO es normal (en el enfisema baja). El problema es sacar el aire por bronquios cerrados.') } },
        { organ: 'esophagus', name: 'Bronquios y vagos', focus: ['trachea', 'main-bronchi'], find: {
          'main-bronchi': A('Bronquios', 'Su músculo liso (sobre todo en bronquios medianos y pequeños) se contrae con virus, alérgenos, ejercicio, frío, betabloqueadores o AINE. Es reversible, a diferencia de la EPOC.'),
          trachea: N('Tráquea (vía del inhalador)', 'Por aquí debe bajar el inhalador: con mala técnica el corticoide se queda en boca y garganta (candidiasis, disfonía): espaciador y enjuagarse la boca.'),
          'right-vagus-nerve': N('Nervio vago derecho', 'Libera acetilcolina que contrae el bronquio: el ipratropio (crisis grave) y el tiotropio (paso 5) bloquean esta vía.'),
          'left-vagus-nerve': N('Nervio vago izquierdo', 'El tono vagal sube de noche: una razón de la tos y las sibilancias de madrugada del asma mal controlada.'),
          esophagus: N('Esófago (reflujo)', 'El ERGE empeora el asma por microaspiración y reflejo vagal: antes de subir de escalón revisa técnica, apego y comorbilidades.') } }
      ],
      stages: [
        { l: 'Entre crisis', t: 'Inflamación crónica', s: 'Aun sin síntomas el bronquio sigue inflamado: budesonida-formoterol a demanda (pasos 1–2) o de mantenimiento y rescate (paso 3 en adelante).' },
        { l: 'Crisis', t: 'Virus, alérgeno, AINE', s: 'Espasmo + edema + moco: O₂ a SatO₂ 93–95%, salbutamol cada 20 min, ipratropio, esteroide sistémico temprano y magnesio 2 g IV si no responde.',
          find: { lungs: {
            FMA26661: A('Árbol bronquial derecho', 'Cerrado por espasmo, edema y tapones de moco. Habla en palabras, FR >30, FC >120 o FEP ≤50% = crisis grave.'),
            FMA26662: A('Árbol bronquial izquierdo', 'Si ya no se oyen sibilancias (tórax silencioso) casi no entra aire: amenaza vital.'),
            FMA7362: A('Parénquima (aire atrapado)', 'En ambos pulmones el aire entra pero no sale: hiperinflación y fatiga muscular. Un PaCO₂ normal o alto es agotamiento → UCI e intubación.') },
          esophagus: {
            'main-bronchi': A('Bronquios', 'Contraídos: el salbutamol (β2) los relaja en minutos y el ipratropio suma efecto en la crisis grave.') } } },
        { l: 'Remodelación', t: 'Años sin control', s: 'La inflamación crónica engrosa la pared del bronquio: parte de la obstrucción deja de ser reversible.',
          find: { lungs: {
            FMA26661: A('Árbol bronquial derecho', 'Más músculo liso, más glándulas de moco y fibrosis bajo el epitelio: obstrucción que ya no revierte por completo.'),
            FMA26662: A('Árbol bronquial izquierdo', 'Se previene controlando la inflamación con corticoide inhalado desde el inicio.') } } }
      ] },

    neumonia: { title: 'Neumonía lobar del lóbulo inferior derecho', sum: 'La bacteria (sobre todo el neumococo) llega al alvéolo; pus y fibrina lo llenan y el lóbulo se vuelve sólido: no intercambia gas y suena mate.',
      scales: [{ organ: 'lungs', find: {
        FMA7362: A('Basal posterior LID', 'Alvéolos llenos de pus y fibrina: matidez, estertores, soplo tubario, egofonía y vibraciones vocales aumentadas.'),
        FMA7363: A('Basal lateral LID', 'La consolidación respeta los límites del lóbulo: infiltrado lobar con broncograma aéreo en la RX.'),
        FMA7364: A('Basal anterior LID', 'Al tocar el diafragma borra su contorno en la RX (signo de la silueta).'),
        FMA7366: A('Segmento superior LID', 'Cuando la consolidación llega a la pleura da dolor pleurítico y puede dejar derrame paraneumónico.'),
        FMA7360: N('Lóbulo medio (segm. medial)', 'Respetado aquí. Su neumonía borra el borde derecho del corazón; la del lóbulo inferior, el diafragma.'),
        FMA26661: N('Bronquios derechos', 'Abiertos: el aire dentro del lóbulo blanco forma el broncograma aéreo. El derecho es más vertical: por ahí cae lo aspirado.') } }],
      stages: [
        { l: 'Neumococo', t: 'Lobar · el #1', s: 'Fiebre, escalofrío, esputo herrumbroso y un lóbulo consolidado. CURB-65: 0–1 casa (amoxicilina); 2 hospital y ≥3 valorar UCI (ceftriaxona + azitromicina).' },
        { l: 'Aspiración', t: 'Alcohol, convulsiones, disfagia', s: 'Lo de la boca cae por el bronquio derecho; acostado va a los segmentos posteriores. Puede formar absceso: ampicilina-sulbactam.',
          find: { lungs: {
            FMA26661: K('Bronquio derecho (entrada)', 'Más corto, ancho y vertical que el izquierdo: por él entra el contenido aspirado con anaerobios de la boca.'),
            FMA7366: A('Segmento superior LID', 'Sitio clásico de aspiración acostado; puede cavitarse en absceso con nivel hidroaéreo.'),
            FMA7339: A('Posterior del LSD', 'El otro segmento clásico de aspiración en decúbito.'),
            FMA7362: A('Basal posterior LID', 'De pie, lo aspirado cae a las bases derechas.'),
            FMA7363: N('Basal lateral LID', 'Puede respetarse: la aspiración afecta segmentos, no siempre todo el lóbulo.'),
            FMA7364: N('Basal anterior LID', 'Menos afectado que los segmentos posteriores.') } } },
        { l: 'Klebsiella', t: 'Alcohólico', s: 'Lóbulo superior con esputo en “jalea de grosella”; tiende a cavitarse.',
          find: { lungs: {
            FMA7338: A('Apical del LSD', 'Neumonía de lóbulo superior en el alcohólico: necrosa y cavita rápido.'),
            FMA7339: A('Posterior del LSD', 'Consolidación densa; la cavitación también ocurre con S. aureus tras influenza.'),
            FMA7359: A('Anterior del LSD', 'Todo el lóbulo superior se ve blanco en la RX; el lóbulo pesado abomba la cisura hacia abajo.'),
            FMA7362: N('Basal posterior LID', 'Libre en este caso.'), FMA7363: N('Basal lateral LID', 'Libre en este caso.'),
            FMA7364: N('Basal anterior LID', 'Libre en este caso.'), FMA7366: N('Segmento superior LID', 'Libre en este caso.') } } }
      ] },

    derrame: { title: 'Derrame pleural bilateral por insuficiencia cardiaca', sum: 'El corazón izquierdo falla, sube la presión en los capilares pulmonares y el líquido se filtra al espacio pleural; por gravedad baja a las bases y las comprime.',
      scales: [
        { organ: 'lungs', find: {
          FMA7362: A('Basal posterior der. (aplastada)', 'El líquido pleural se junta abajo y atrás y aplasta este segmento: matidez, vibraciones vocales disminuidas y murmullo abolido.'),
          FMA7363: A('Basal lateral der.', 'Borra el ángulo costofrénico en la RX PA con >200 mL (en decúbito lateral se ve desde 50 mL). El USG es el más sensible y guía la punción.'),
          FMA7380: A('Basal posterior izq. (aplastada)', 'El derrame de la IC suele ser bilateral (a menudo mayor a la derecha): trasudado.'),
          FMA7379: A('Basal lateral izq.', 'Se reexpande al quitar el líquido; si se sacan >1–1.5 L de golpe puede dar edema por reexpansión.'),
          FMA7338: N('Ápice derecho', 'Ventila normal: el derrame libre baja por gravedad. Un derrame que no se mueve al acostarse está tabicado.') } },
        { organ: 'heart', find: {
          'left-ventricle': K('Ventrículo izquierdo (falla)', 'La IC es la causa #1 de derrame: sube la presión hidrostática y se filtra un trasudado. Se trata con diurético, sin punción si es típico.'),
          'left-atrium': A('Aurícula izquierda', 'Recibe la presión de atrás y la pasa a venas y capilares pulmonares: congestión, edema y derrame.'),
          'right-atrium': N('Aurícula derecha', 'Si también falla el lado derecho sube la presión venosa: ingurgitación yugular, edema y hepatomegalia, y la linfa de la pleura drena peor.') } }
      ],
      stages: [
        { l: 'Trasudado (IC)', t: 'Causa #1 de derrame', s: 'Bilateral y por presión: Light negativo. Si ya recibió diurético y Light dice exudado, usa el gradiente de albúmina >1.2 g/dL (= trasudado).' },
        { l: 'Exudado paraneumónico', t: 'Causa #1 de exudado', s: 'Del lado de la neumonía: se punciona. pH <7.2, glucosa <60, Gram o cultivo + o pus → sonda pleural.',
          find: {
            lungs: {
              FMA7364: K('Basal anterior der. (neumonía)', 'La neumonía vecina inflama la pleura y la vuelve permeable: exudado (proteínas >0.5 o DHL >0.6 de la sérica).'),
              FMA7362: A('Basal posterior der.', 'Comprimida por el líquido. Si se tabica o es pus (empiema): sonda, fibrinolíticos (tPA + DNasa) o toracoscopia.'),
              FMA7363: A('Basal lateral der.', 'La toracocentesis guiada por USG decide: pH, glucosa, DHL, Gram y cultivo.'),
              FMA7380: N('Basal posterior izq.', 'Libre: el derrame paraneumónico está del lado de la neumonía.'),
              FMA7379: N('Basal lateral izq.', 'Libre.') },
            heart: {
              'left-ventricle': N('Ventrículo izquierdo', 'Normal: aquí el líquido no viene de la presión sino de la inflamación.'),
              'left-atrium': N('Aurícula izquierda', 'Sin congestión.') } } }
      ] },

    tb: { title: 'Tuberculosis: del complejo de Ghon a la caverna apical', sum: 'El bacilo inhalado forma un foco con su ganglio hiliar y queda encerrado en granulomas; si bajan las defensas (VIH, DM, anti-TNF) despierta en los ápices, caseifica y forma cavernas llenas de bacilos.',
      scales: [
        { organ: 'lungs', find: {
          FMA7338: K('Apical del LSD (caverna)', 'La reactivación anida arriba, donde hay más oxígeno: granuloma caseoso que se vacía y deja caverna llena de bacilos. Baciloscopia o Xpert positivos: muy contagioso.'),
          FMA7339: A('Posterior del LSD', 'El otro segmento típico de la reactivación: infiltrado, cavidades y fibrosis que jala el hilio hacia arriba.'),
          FMA7372: A('Apicoposterior del LSI', 'A menudo es bilateral y apical. Tos >2–3 semanas, fiebre vespertina, sudoración nocturna y pérdida de peso.'),
          FMA26661: A('Bronquio der. (diseminación)', 'La caverna se vacía al bronquio: siembra otros segmentos (árbol en gemación en la TC) y la tos lanza bacilos en aerosol.'),
          FMA7362: N('Basal posterior LID', 'Respetada en la reactivación. El foco primario (Ghon) suele estar en lóbulos medios o inferiores.') } },
        { organ: 'lymph', name: 'Ganglio hiliar', find: {
          'afferent-vessels': K('Linfáticos aferentes', 'Traen los bacilos desde el foco pulmonar al ganglio hiliar: foco de Ghon + ganglio = complejo de Ghon.'),
          paracortex: A('Paracorteza (linfocitos T)', 'Linfocitos T (IFN-γ) y macrófagos (TNF) encierran al bacilo en granulomas caseificantes; con VIH o anti-TNF fallan. En el cuello es la escrófula, la TB extrapulmonar más común.'),
          follicles: N('Folículos (linfocitos B)', 'La defensa contra la TB es celular, no de anticuerpos: el PPD y el IGRA miden la respuesta de los linfocitos T.'),
          'efferent-vessel': N('Linfático eferente', 'Salida del ganglio al conducto torácico y a la sangre: por aquí se siembran otros órganos.') } },
        { organ: 'adrenals', name: 'Suprarrenales (Addison)', find: {
          'right-adrenal-gland': A('Suprarrenal derecha', 'Los bacilos llegan por la sangre y destruyen ambas suprarrenales: Addison con hiperpigmentación, hipotensión, hiponatremia e hiperkalemia.'),
          'left-adrenal-gland': A('Suprarrenal izquierda', 'Addison aparece cuando se destruye >90% de ambas glándulas; en la TC se ven grandes al inicio y calcificadas después.'),
          'middle-suprarenal-arteries': N('Arterias suprarrenales', 'La TB extrapulmonar llega por la sangre: puede aparecer años después, a veces con RX de tórax normal.'),
          'right-kidney': N('Riñón derecho', 'Vecino que también puede sembrarse: la TB renal da piuria estéril (leucocitos en orina con urocultivo negativo) → cultivo de orina para micobacterias.') } }
      ],
      stages: [
        { l: 'Primaria', t: 'Primer contacto', s: 'Foco de Ghon + ganglio hiliar = complejo de Ghon. Casi siempre se controla y queda latente: PPD o IGRA + con RX normal → 3HP o 4R.',
          find: {
            lungs: {
              FMA7363: A('Foco de Ghon (base der.)', 'Granuloma subpleural en lóbulo medio o inferior; calcificado junto con su ganglio forma el complejo de Ranke.'),
              FMA7338: N('Apical del LSD', 'Aquí pueden quedar bacilos dormidos: 5–10% de los latentes se reactivan en la vida.'),
              FMA7339: N('Posterior del LSD', 'Sano por ahora.'), FMA7372: N('Apicoposterior del LSI', 'Sano por ahora.'),
              FMA26661: N('Bronquios', 'Sin caverna no hay diseminación bronquial: la TB latente no contagia.') },
            adrenals: {
              'right-adrenal-gland': N('Suprarrenal derecha', 'Aún sana: los bacilos pueden sembrarse aquí por la sangre y quedarse dormidos.'),
              'left-adrenal-gland': N('Suprarrenal izquierda', 'Aún sana.') },
            lymph: {
              'afferent-vessels': K('Linfáticos aferentes', 'En la primaria los bacilos viajan del foco de Ghon al ganglio hiliar: adenopatía hiliar, más visible en niños y en VIH.') } } },
        { l: 'Reactivación', t: 'VIH, DM, anti-TNF', s: 'Cavernas apicales: baciloscopia o Xpert y cultivo; RIPE 2 meses + RI 4 meses supervisado. Toda TB → prueba de VIH.' },
        { l: 'Miliar', t: 'Diseminación por sangre', s: 'Miles de granulomas de 1–3 mm en ambos pulmones y en otros órganos; más en VIH y niños. La BCG protege a los niños de la miliar y la meníngea.',
          find: { lungs: {
            FMA7338: A('LSD apical (miliar)', 'Micronódulos “en granos de mijo” en todo el pulmón, de arriba abajo.'),
            FMA7339: A('LSD posterior (miliar)', 'Los nódulos no respetan segmentos ni lóbulos: el pulmón entero se siembra.'),
            FMA7359: A('LSD anterior (miliar)', 'Los bacilos llegan por la sangre, no por el bronquio.'),
            FMA7361: A('Lóbulo medio lateral (miliar)', 'Patrón difuso; la baciloscopia de esputo suele ser negativa: hemocultivo, orina o biopsia.'),
            FMA7360: A('Lóbulo medio medial (miliar)', 'Más frecuente en VIH con CD4 bajos, niños y ancianos.'),
            FMA7366: A('LID superior (miliar)', 'Al inicio la RX puede ser normal: los nódulos son tan pequeños que la TC los ve antes.'),
            FMA7364: A('LID basal anterior (miliar)', 'Fiebre, pérdida de peso y hepatoesplenomegalia: la siembra es de todo el cuerpo.'),
            FMA7363: A('LID basal lateral (miliar)', 'La biopsia de hígado o de médula ósea muestra los granulomas.'),
            FMA7362: A('LID basal posterior (miliar)', 'Mismos micronódulos.'),
            FMA7372: A('LSI apicoposterior (miliar)', 'Bilateral y simétrico.'),
            FMA7373: A('LSI anterior (miliar)', 'Mismos micronódulos.'),
            FMA7374: A('Língula superior (miliar)', 'Se busca TB meníngea si hay cefalea o alteración mental (punción lumbar).'),
            FMA7375: A('Língula inferior (miliar)', 'Mismos micronódulos.'),
            FMA7376: A('LII superior (miliar)', 'Mismos micronódulos.'),
            FMA7378: A('LII basal anterior (miliar)', 'Mismos micronódulos.'),
            FMA7379: A('LII basal lateral (miliar)', 'Mismos micronódulos.'),
            FMA7380: A('LII basal posterior (miliar)', 'Mismo esquema RIPE; se alarga en la meníngea, que además lleva dexametasona.'),
            FMA26661: N('Bronquios', 'Sin caverna: el patrón no sigue a los bronquios.') },
          lymph: {
            'efferent-vessel': A('Linfático eferente', 'Los bacilos pasan al conducto torácico y a la sangre: siembra miliar en pulmón, meninges, hueso, riñón y suprarrenales.') } } }
      ] },

    covid: { title: 'Neumonía por COVID-19 bilateral y periférica', sum: 'El SARS-CoV-2 entra por ACE2 a las células del alvéolo; la inflamación que sigue llena de vidrio despulido las bases periféricas y activa la coagulación.',
      scales: [
        { organ: 'lungs', find: {
          FMA7362: A('Basal posterior der. (vidrio)', 'El virus entra por ACE2 a los neumocitos: vidrio despulido periférico y basal. La hipoxemia puede ser “silenciosa”.'),
          FMA7363: A('Basal lateral der.', 'Pegado a la pleura: la TC lo ve antes que la RX. SatO₂ <94% = necesita oxígeno.'),
          FMA7380: A('Basal posterior izq. (vidrio)', 'Boca arriba, estas zonas de atrás se colapsan pero siguen recibiendo la mayor parte de la sangre; el prono las reabre y mejora la oxigenación.'),
          FMA7379: A('Basal lateral izq.', 'Bilateral: con O₂ se da dexametasona 6 mg al día por 10 días (+ remdesivir).'),
          FMA7338: N('Ápice derecho', 'Menos afectado. Una consolidación lobar única con esputo purulento sugiere neumonía bacteriana, no COVID.'),
          FMA7394: N('Vía aérea (tráquea)', 'En la fase leve el virus se replica en nariz, garganta y tráquea: tos, odinofagia, anosmia. RT-PCR o antígeno.') } },
        { organ: 'vessels', focus: ['inferior-vena-cava', 'pulmonary-arteries', 'femoral-veins', 'popliteal-veins'], find: {
          'femoral-veins': K('Venas femorales (TVP)', 'La inflamación daña el endotelio y activa la coagulación (dímero D alto): TVP. Todo hospitalizado recibe heparina profiláctica.'),
          'popliteal-veins': A('Venas poplíteas', 'Pierna hinchada y dolorosa → USG Doppler. Hospitalizado no crítico con dímero D alto y bajo riesgo de sangrado: heparina a dosis terapéutica.'),
          'pulmonary-arteries': A('Arterias pulmonares (TEP)', 'Émbolos de la pierna y microtrombos en el propio pulmón: hipoxemia que empeora de golpe → angio-TC.'),
          'inferior-vena-cava': N('Vena cava inferior', 'Camino del trombo de la pierna al corazón derecho y al pulmón.') } }
      ],
      stages: [
        { l: 'Leve', t: 'Días 1–5', s: 'El virus se replica: es cuando sirven los antivirales. Con riesgo de progresar, nirmatrelvir/ritonavir en los primeros 5 días (revisa interacciones por CYP3A4).',
          find: {
            lungs: {
              FMA7394: A('Vía aérea (tráquea)', 'En la fase leve el virus está en nariz, garganta y tráquea: fiebre, tos, odinofagia, anosmia. RT-PCR o antígeno.'),
              FMA7362: N('Basal posterior der.', 'Sin neumonía ni hipoxemia: NO dexametasona (puede aumentar la mortalidad).'),
              FMA7363: N('Basal lateral der.', 'Sano.'), FMA7380: N('Basal posterior izq.', 'Sano.'), FMA7379: N('Basal lateral izq.', 'Sano.') },
            vessels: {
              'femoral-veins': N('Venas femorales', 'En el ambulatorio leve el riesgo de TVP es bajo: no se anticoagula de rutina.'),
              'popliteal-veins': N('Venas poplíteas', 'Sin trombosis.'),
              'pulmonary-arteries': N('Arterias pulmonares', 'Sin trombosis.') } } },
        { l: 'Neumonía con O₂', t: 'Semana 2', s: 'Fase inflamatoria: SatO₂ <94% → dexametasona 6 mg × 10 días + remdesivir y profilaxis de TEV.' },
        { l: 'Crítica · SDRA', t: 'Alto flujo o ventilación', s: 'Daño alveolar difuso en ambos pulmones: dexametasona + tocilizumab o baricitinib, ventilación protectora y prono.',
          find: { lungs: {
            FMA7338: A('Ápice derecho', 'El vidrio despulido y las consolidaciones ya ocupan casi todo el pulmón: SDRA.'),
            FMA7364: A('Basal anterior der.', 'Pulmón rígido y lleno de líquido: ventilación con volumen corriente bajo (6 mL/kg de peso ideal).'),
            FMA7366: A('Segmento superior der.', 'Prono 12–16 horas al día en SDRA moderado o grave.'),
            FMA7378: A('Basal anterior izq.', 'Bilateral y difuso: SDRA con PaO₂/FiO₂ ≤300 (grave si ≤100).'),
            FMA7376: A('Segmento superior izq.', 'Riesgo de sobreinfección bacteriana y de TEP en la UCI.') } } }
      ] }
  }
};
