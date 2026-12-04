// Complemento 3D (grupo cardio): insuficiencia cardiaca, bradiarritmias, taquiarritmias, endocarditis y EPOC.
// Misma forma que 80-organos3d.js: cond3d.<tema> = { title, sum, scales: [{ organ, name?, focus?, ctx?, find }], stages?: [{ l, t, s, find?: { <órgano>: {...} } }] }
//   find.<idEstructura> = [2 causa | 1 afectado | 0 normal relevante, etiqueta, explicación]. El modelo del corazón no trae válvulas ni sistema de conducción:
//   se pinta la cavidad o la pared donde están (p. ej. el nodo sinusal y el nodo AV en la aurícula derecha, la mitral en el piso de la aurícula izquierda).
const A = (l, d) => [1, l, d], N = (l, d) => [0, l, d], K = (l, d) => [2, l, d]; // K = la causa (naranja), A = lo dañado (rojo)

export default {
  cond3d: {
    ic: { title: 'Insuficiencia cardiaca con FEVI reducida y preservada', sum: 'Un infarto deja una cicatriz (o la HTA engrosa y endurece la pared) y el ventrículo izquierdo ya no maneja su sangre. La presión de llenado se regresa a la aurícula izquierda, al pulmón y luego al lado derecho, mientras el riñón mal perfundido retiene sodio y agua.',
      scales: [
        { organ: 'heart', find: {
          'left-coronary': K('Coronaria izquierda (infarto)', 'La causa #1 de FEVI reducida es la cardiopatía isquémica: el infarto anterior previo dejó una cicatriz que no se contrae.'),
          'left-ventricle': A('VI dilatado (FEVI ≤40%)', 'El músculo que queda se estira y se remodela: expulsa 40% o menos, libera BNP y se oye un S3. Los 4 pilares (ARNI, BB, ARM, iSGLT2) frenan el remodelado.'),
          'left-atrium': A('Aurícula izquierda', 'La presión de llenado alta pasa hacia atrás, a las venas pulmonares: ortopnea y disnea paroxística nocturna.'),
          'right-ventricle': A('Ventrículo derecho', 'La causa #1 de falla derecha es la falla izquierda: ingurgitación yugular, hepatomegalia y edema de piernas.'),
          'ascending-aorta': N('Aorta (poscarga)', 'Con presión alta el VI empuja contra más resistencia. En el edema agudo hipertensivo, la nitroglicerina IV a dosis alta baja la poscarga y la precarga.') } },
        { organ: 'lungs', find: {
          FMA7362: A('Base derecha (congestión)', 'Por gravedad el líquido se junta en las bases: crepitantes bibasales y líneas B de Kerley en la Rx.'),
          FMA7380: A('Base izquierda (congestión)', 'Edema intersticial que se quita con diurético de asa; el diurético alivia, pero no cambia la mortalidad.'),
          FMA7363: A('Basal lateral der. (derrame)', 'El derrame de la IC es un trasudado bilateral o derecho y se va con el diurético; si es solo izquierdo o hay fiebre, puncionar.'),
          FMA7338: N('Lóbulo sup. der. (cefalización)', 'En la Rx sus venas se ven más gruesas que las de las bases (redistribución): primer signo de presión venosa pulmonar alta.') } },
        { organ: 'kidneys', find: {
          'right-renal-artery': A('Arteria renal der. (bajo gasto)', 'Llega menos sangre: se activa renina-angiotensina-aldosterona y se retienen sodio y agua, lo que empeora la congestión.'),
          'left-renal-artery': A('Arteria renal izq. (bajo gasto)', 'La hipoperfusión es de ambos riñones; por eso los IECA/ARNI y los ARM se vigilan con creatinina y potasio.'),
          'right-kidney': A('Riñón derecho (cardiorrenal)', 'Bajo gasto más congestión venosa suben la creatinina; la hiponatremia (por ADH) es de mal pronóstico.'),
          'left-kidney': A('Riñón izquierdo (cardiorrenal)', 'Aquí actúan dos pilares: espironolactona (K <5, TFG >30) e iSGLT2 (TFG ≥20).'),
          'right-ureter': N('Uretero der. (sin obstrucción)', 'Normal: el daño renal de la IC es por poco flujo y congestión venosa, no posrenal.'),
          'left-ureter': N('Uretero izq. (sin obstrucción)', 'Normal: si hubiera hidronefrosis en el eco, la creatinina alta sería posrenal y no por la IC.') } }
      ],
      stages: [
        { l: 'FEVI reducida', t: '≤40% · isquémica', s: 'El VI dilatado no expulsa: 4 pilares desde el inicio y DAI si la FEVI sigue ≤35% tras 3 meses de tratamiento óptimo.' },
        { l: 'FEVI preservada', t: '≥50% · HTA', s: 'El VI expulsa bien pero es rígido y no se llena: congestiona igual. iSGLT2, diurético si hay congestión y control de la presión.',
          find: { heart: { 'left-coronary': N('Coronaria izquierda', 'No es la causa típica aquí: la #1 de FEVI preservada es la HTA.'),
            'ascending-aorta': K('Aorta (HTA crónica)', 'Años de presión alta obligan al VI a engrosarse para vencer la poscarga.'),
            'ventricular-wall': A('Pared del VI (hipertrofia)', 'Pared gruesa y rígida que relaja mal (disfunción diastólica): se oye S4.'),
            'left-ventricle': A('VI pequeño y rígido', 'Cavidad normal o pequeña con FEVI ≥50%; la presión de llenado y el BNP suben.'),
            'left-atrium': A('Aurícula izquierda (dilatada)', 'Empuja contra un VI rígido y se dilata: dato del eco que apoya FEVI preservada, y por eso estos pacientes hacen FA.') } } },
        { l: 'Edema agudo', t: 'Húmedo y caliente', s: 'Congestión con buena perfusión, el perfil más común: furosemida IV (1–2.5 veces la dosis oral) ± nitroglicerina; CPAP si hay trabajo respiratorio.',
          find: { lungs: { FMA7359: A('Segmento anterior der. (edema)', 'El líquido inunda los alvéolos alrededor de los hilios: alas de mariposa en la Rx, estertores que suben desde las bases y SpO2 baja.'),
            FMA7373: A('Segmento anterior izq. (edema)', 'Es bilateral. Sentado, CPAP, nitroglicerina IV a dosis alta si la PA está alta y furosemida IV.'),
            FMA7360: A('Lóbulo medio (edema)', 'Si ya tomaba betabloqueador no se suspende, salvo choque; la morfina ya no es de rutina.') } } }
      ] },

    bradi: { title: 'Disfunción sinusal y bloqueos AV', sum: 'El impulso nace en el nodo sinusal, se frena en el nodo AV y baja por el His y sus ramas. Si falla arriba del His el escape es estrecho y benigno; si falla abajo, es ancho, lento y va a marcapasos.',
      scales: [{ organ: 'heart', find: {
        'right-atrium': K('Nodo sinusal (aurícula der.)', 'Está en la aurícula derecha, junto a la cava superior, y marca el paso a 60–100 lpm. En el anciano se fibrosa: pausas >3 s → marcapasos si hay síntomas.'),
        'left-atrium': A('Aurícula izquierda (FA)', 'Síndrome taqui-bradi: las aurículas fibrilan y al terminar la FA viene una pausa larga. Marcapasos y anticoagulación por CHA2DS2-VASc.'),
        'superior-vena-cava': N('Vena cava superior', 'Referencia anatómica: el nodo sinusal está en su unión con la aurícula derecha.'),
        'right-coronary': N('Coronaria derecha', 'Irriga el nodo sinusal (~60%) y el nodo AV (~90%): por eso el infarto inferior da bradicardia.') } }],
      stages: [
        { l: 'Nodo sinusal', t: 'Ancianos', s: 'Bradicardia sintomática, pausas e incompetencia cronotrópica: la indicación más común de marcapasos. Antes, suspende BB, verapamilo, diltiazem o digoxina y pide TSH.' },
        { l: 'Bloqueo nodal', t: '1er grado · Mobitz I', s: 'El PR se alarga hasta que una P no conduce: el bloqueo está en el nodo AV, el QRS es estrecho, responde a atropina y suele ser benigno.',
          find: { heart: { 'right-coronary': K('Coronaria derecha (IAM inferior)', 'Su oclusión deja sin sangre al nodo AV: Mobitz I con QRS estrecho que suele resolver con la reperfusión.'),
            'right-atrium': A('Nodo AV (piso de la AD)', 'Está en el piso de la aurícula derecha, junto al septum: aquí se alarga el PR (Wenckebach). Si da síntomas, atropina 1 mg IV.'),
            'left-atrium': N('Aurícula izquierda', 'Normal: las P salen regulares; el problema es que no todas cruzan el nodo.'),
            'ventricular-wall': N('Septum (His y ramas)', 'Sanos: por eso el QRS es estrecho. Si el nodo se bloquea del todo, el escape sale de la unión: QRS estrecho a 40–60 lpm.') } } },
        { l: 'Bloqueo infranodal', t: 'Mobitz II · 3er grado', s: 'El bloqueo está en el His o sus ramas: escape ancho de 20–40 lpm, la atropina casi no sirve y puede caer en asistolia → marcapasos aunque no haya síntomas.',
          find: { heart: { 'left-coronary': K('DA (infarto anterior)', 'Sus ramas septales irrigan las ramas del His: el bloqueo del infarto anterior es infranodal, indica necrosis extensa del septum y es de mal pronóstico.'),
            'ventricular-wall': A('Septum (His y ramas)', 'Aquí se bloquean el Mobitz II y el completo de QRS ancho. Fuera del infarto, la causa más común es la fibrosis del anciano (Lev-Lenègre); también endocarditis aórtica con absceso o tras TAVI.'),
            'left-ventricle': A('Ventrículos (escape lento)', 'Los mueve un escape de 20–40 lpm con QRS ancho: síncope e hipotensión. Marcapasos transcutáneo, dopamina o epinefrina y luego marcapasos definitivo.'),
            'right-atrium': N('Aurículas (P regulares)', 'Las P siguen a su ritmo sin relación con los QRS: disociación AV del bloqueo completo.'),
            'left-atrium': N('Aurícula izquierda', 'Late normal: la falla está debajo del nodo, no en las aurículas.') } } }
      ] },

    taqui: { title: 'Fibrilación auricular, flutter y taquicardia ventricular', sum: 'En la FA, disparos de las venas pulmonares hacen fibrilar una aurícula dilatada: el pulso se vuelve irregular y en la orejuela se forman trombos que embolizan. El circuito cambia de lugar en el flutter (aurícula derecha) y en la TV (cicatriz del ventrículo).',
      scales: [
        { organ: 'heart', find: {
          'left-atrium': K('Aurícula izquierda (FA)', 'Disparos desde las venas pulmonares en una aurícula dilatada (HTA, mitral, alcohol, apnea, hipertiroidismo): fibrila a 350–600/min y no hay onda P.'),
          'right-atrium': A('Aurícula derecha', 'También fibrila. En su piso está el nodo AV, que deja pasar impulsos al azar: RR irregularmente irregular.'),
          'left-ventricle': A('Ventrículo izquierdo (FC alta)', 'Late rápido e irregular y pierde la patada auricular. Meta FC <110: BB o diltiazem; con FEVI reducida nada de diltiazem: BB, digoxina o amiodarona.'),
          'pulmonary-trunk': N('Tronco pulmonar', 'Normal: el trombo de la orejuela izquierda sale por la aorta (EVC), no al pulmón. La TEP viene de las venas de las piernas.') } },
        { organ: 'vessels', name: 'Venas pulmonares y émbolos', focus: ['pulmonary-veins', 'aortic-arch', 'carotid-arteries', 'superior-mesenteric-artery'], find: {
          'pulmonary-veins': K('Venas pulmonares (disparos)', 'Los focos que inician la FA están donde desembocan en la aurícula izquierda. La ablación con catéter las aísla eléctricamente.'),
          'carotid-arteries': A('Carótidas (EVC embólico)', 'Un trombo de la orejuela izquierda sube por aquí: EVC cardioembólico. Anticoagula (ACOD) con CHA2DS2-VASc ≥2 en hombres o ≥3 en mujeres.'),
          'superior-mesenteric-artery': A('Mesentérica superior', 'Otro destino clásico del émbolo de la FA: isquemia mesentérica aguda, dolor desproporcionado a la exploración.'),
          'aortic-arch': N('Arco aórtico', 'Camino del émbolo: nace en el corazón izquierdo, así que va al cerebro y al resto del cuerpo, no al pulmón.') } }
      ],
      stages: [
        { l: 'Fibrilación auricular', t: 'Irregular sin P', s: 'Control de frecuencia y anticoagulación por CHA2DS2-VASc. Para cardiovertir con ≥48 h: 3 semanas de anticoagulación antes (o ETE sin trombo) y 4 después.' },
        { l: 'Flutter auricular', t: 'Regular a 150', s: 'Un circuito gira en la aurícula derecha a 300/min y el nodo deja pasar 1 de cada 2. Se anticoagula como la FA y se cura con ablación del istmo cavotricuspídeo.',
          find: { heart: { 'right-atrium': K('Aurícula derecha (circuito)', 'Macrorreentrada alrededor de la tricúspide a ~300/min: dientes de sierra en DII, DIII y aVF.'),
            'left-atrium': N('Aurícula izquierda', 'Organizada, pero igual pueden formarse trombos: el flutter se anticoagula igual que la FA.'),
            'left-ventricle': A('Ventrículos a 150 (2:1)', 'El nodo AV conduce 1 de cada 2 ondas: taquicardia regular de QRS estrecho a 150 → piensa en flutter.') },
            vessels: { 'pulmonary-veins': N('Venas pulmonares', 'No son el origen del flutter típico (está en la aurícula derecha), aunque flutter y FA suelen coexistir.') } } },
        { l: 'Taquicardia ventricular', t: 'QRS ancho regular', s: 'Con cardiopatía o infarto previo, asume TV. Inestable → cardioversión sincronizada; estable → amiodarona 150 mg IV; sin pulso → desfibrilar.',
          find: { heart: { 'left-coronary': K('Coronaria (infarto previo)', 'El infarto previo es la causa #1 de TV monomorfa: deja una cicatriz con islas de músculo vivo. Busca también isquemia activa, K y Mg.'),
            'ventricular-wall': A('Pared del VI (cicatriz)', 'Un circuito de reentrada gira alrededor de la cicatriz: TV monomorfa, QRS ancho y regular. Prevención de muerte súbita: DAI.'),
            'pulmonary-trunk': N('Tronco pulmonar', 'Sin papel en la TV monomorfa: el circuito está en la cicatriz del ventrículo izquierdo.'),
            'left-ventricle': A('Ventrículo izquierdo', 'A más de 150 lpm se llena poco: hipotensión, síncope o paro. Nunca verapamilo en un QRS ancho.'),
            'right-atrium': N('Aurículas (disociación AV)', 'Las P siguen su propio ritmo sin relación con los QRS: dato que confirma TV, igual que los latidos de captura y de fusión.'),
            'left-atrium': N('Aurícula izquierda', 'Sin papel aquí: la TV no mata por embolia sino por bajo gasto y fibrilación ventricular.') },
            vessels: { 'pulmonary-veins': N('Venas pulmonares', 'Sin papel en la TV: el circuito está en el ventrículo.'),
              'carotid-arteries': A('Carótidas (bajo gasto)', 'En la TV rápida cae el flujo al cerebro: síncope o paro por bajo gasto, no por émbolo.'),
              'superior-mesenteric-artery': N('Mesentérica superior', 'Sin émbolos en la TV: el riesgo embólico es de las arritmias auriculares.') } } }
      ] },

    endocarditis: { title: 'Endocarditis infecciosa: válvula y émbolos', sum: 'Las bacterias de la sangre se pegan a una válvula y forman una vegetación de plaquetas, fibrina y bacterias: rompe la válvula (insuficiencia e IC), lanza émbolos y siembra infección.',
      scales: [
        { organ: 'heart', find: {
          'left-atrium': K('Mitral (piso de la AI)', 'La válvula más afectada. La vegetación crece en su cara auricular (donde pega el chorro), la perfora y aparece un soplo holosistólico nuevo de insuficiencia mitral.'),
          'ascending-aorta': A('Válvula y raíz aórtica', 'Segunda en frecuencia. Si se rompe: insuficiencia aórtica aguda → cirugía urgente. Un absceso de la raíz da bloqueo AV nuevo.'),
          'left-ventricle': A('Ventrículo izquierdo', 'Recibe de golpe el reflujo de la válvula rota: IC aguda, la indicación de cirugía más común.'),
          'aortic-arch': N('Arco aórtico', 'Por aquí salen los émbolos del lado izquierdo: cerebro (EVC), bazo, riñón y piel (lesiones de Janeway).'),
          'right-atrium': N('Tricúspide (piso de la AD)', 'Respetada en el paciente típico; se afecta en quien se inyecta drogas.') } },
        { organ: 'spleen', find: {
          spleen: A('Bazo (infarto séptico)', 'Los émbolos del lado izquierdo lo infartan: dolor en hipocondrio izquierdo; puede abscedarse. La esplenomegalia es común en la subaguda.'),
          'splenic-artery': A('Arteria esplénica (émbolo)', 'Un fragmento de la vegetación se atora en sus ramas. Por eso se opera una vegetación >10 mm que ya embolizó.'),
          'left-kidney': A('Riñón izquierdo', 'Émbolos → infarto renal (dolor en flanco, hematuria); además glomerulonefritis por inmunocomplejos (fenómeno inmunológico).'),
          'celiac-trunk': N('Tronco celiaco', 'De la aorta sale aquí la esplénica: el émbolo llega del corazón izquierdo por la aorta. No se anticoagula por la endocarditis.') } },
        { organ: 'lungs', find: {
          FMA7362: A('Base derecha (edema)', 'Si la vegetación rompe la mitral o la aórtica, la sangre regresa al pulmón: edema agudo → cirugía valvular urgente.'),
          FMA7380: A('Base izquierda (edema)', 'La IC por destrucción valvular es la indicación quirúrgica más común: el antibiótico no repara la válvula.'),
          FMA7339: N('Lóbulo sup. der. (sin émbolos)', 'Los émbolos del lado izquierdo van a la circulación sistémica, no al pulmón: el pulmón solo se encharca.') } }
      ],
      stages: [
        { l: 'Lado izquierdo', t: 'Mitral > aórtica', s: 'Lo más común: soplo nuevo de insuficiencia y émbolos sistémicos. 3 hemocultivos antes del antibiótico, eco (TE si hace falta) y vancomicina + ceftriaxona.' },
        { l: 'Lado derecho', t: 'Drogas IV · S. aureus', s: 'Vegetación en la tricúspide: soplo que aumenta con la inspiración y émbolos sépticos al pulmón (nódulos cavitados), no al cerebro.',
          find: { heart: { 'right-atrium': K('Tricúspide (piso de la AD)', 'En drogas IV, S. aureus crece en la tricúspide: soplo holosistólico que aumenta con la inspiración.'),
            'right-ventricle': A('Ventrículo derecho', 'Recibe el reflujo tricuspídeo y bombea los fragmentos de la vegetación en cada latido.'),
            'pulmonary-trunk': A('Tronco pulmonar (émbolos)', 'Camino de los émbolos sépticos: del ventrículo derecho van directo a los pulmones.'),
            'left-atrium': N('Mitral (piso de la AI)', 'Sana en la tricuspídea aislada: por eso no hay embolias al cerebro ni a la piel.'),
            'ascending-aorta': N('Válvula aórtica', 'Sana en este caso.'),
            'left-ventricle': N('Ventrículo izquierdo', 'Sin sobrecarga: la tricuspídea rara vez da IC izquierda.') },
            spleen: { spleen: N('Bazo', 'Sin infartos: la vegetación tricuspídea emboliza al pulmón. Puede crecer por la bacteriemia.'),
              'splenic-artery': N('Arteria esplénica', 'Sin émbolos: el filtro de los émbolos derechos es el pulmón.'),
              'left-kidney': A('Riñón (glomerulonefritis)', 'Sin infartos, pero la glomerulonefritis por inmunocomplejos aparece en cualquier lado: hematuria y proteinuria.') },
            lungs: { FMA7362: A('Base derecha (émbolo séptico)', 'Fragmentos infectados de la vegetación: nódulos periféricos que cavitan, con tos y dolor pleurítico.'),
              FMA7380: A('Base izquierda (émbolo séptico)', 'Son múltiples y bilaterales; pueden dar empiema o neumotórax.'),
              FMA7339: A('Lóbulo sup. der. (nódulo)', 'Varios nódulos a la vez en ambos pulmones distinguen al émbolo séptico de una neumonía común. S. aureus: cefazolina u oxacilina si es sensible; vancomicina o daptomicina si es MRSA.') } } }
      ] },

    epoc: { title: 'EPOC: bronquitis crónica y enfisema', sum: 'El humo del tabaco o de la leña inflama los bronquios (moco, obstrucción) y destruye las paredes alveolares (enfisema); el aire queda atrapado. La hipoxemia crónica contrae las arterias pulmonares y termina fallando el ventrículo derecho.',
      scales: [
        { organ: 'lungs', find: {
          FMA26661: A('Bronquios derechos (moco)', 'El humo inflama la vía aérea: hipersecreción de moco y tos productiva ≥3 meses por 2 años seguidos. Obstrucción: FEV1/FVC <0.70 posbroncodilatador.'),
          FMA26662: A('Bronquios izquierdos', 'Se estrechan y atrapan aire: hiperinsuflación y diafragmas planos en la Rx. LAMA + LABA los abren (grupos B y E).'),
          FMA7338: N('Segmento apical derecho', 'En la bronquitis crónica los alvéolos se conservan: DLCO normal, pero hipoxemia e hipercapnia tempranas (abotagado azul).') } },
        { organ: 'heart', find: {
          'pulmonary-trunk': K('Tronco pulmonar (hipertensión)', 'La hipoxemia crónica contrae las arteriolas pulmonares: hipertensión pulmonar y P2 intenso. El oxígeno ≥15 h/día reduce la mortalidad.'),
          'right-ventricle': A('VD (cor pulmonale)', 'Empuja contra la presión alta: se hipertrofia y luego falla. Edema, ingurgitación yugular y hepatomegalia.'),
          'right-atrium': A('Aurícula derecha', 'Se dilata con la presión venosa alta; con cor pulmonale basta PaO2 56–59 para indicar oxígeno.'),
          'left-ventricle': N('Ventrículo izquierdo', 'Normal: el cor pulmonale es falla derecha por enfermedad del pulmón, no por falla izquierda.') } }
      ],
      stages: [
        { l: 'Bronquitis crónica', t: 'Abotagado azul', s: 'Tos productiva ≥3 meses en 2 años seguidos; hipoxemia, hipercapnia, policitemia y cor pulmonale temprano.' },
        { l: 'Enfisema por tabaco', t: 'Centrolobulillar', s: 'Se destruyen las paredes alveolares de los lóbulos superiores: soplador rosado, delgado, labios fruncidos, DLCO baja.',
          find: { lungs: { FMA7338: A('Segmento apical der. (enfisema)', 'El enfisema del tabaco es centrolobulillar y predomina arriba: bulas y DLCO baja.'),
            FMA7372: A('Apicoposterior izq. (bulas)', 'Las bulas apicales pueden romperse y dar neumotórax; con enfisema heterogéneo superior se puede reducir volumen.'),
            FMA26661: A('Vía aérea derecha (colapso)', 'Sin alvéolos que la sostengan, la vía aérea pequeña se cierra al exhalar: atrapamiento de aire.'),
            FMA26662: A('Vía aérea izquierda (colapso)', 'Por el aire atrapado suben el volumen residual y la CPT: tórax en tonel y diafragmas planos.'),
            FMA7362: N('Base derecha', 'Respetada en el del tabaco; enfisema basal en un joven → déficit de alfa-1 antitripsina.') } } },
        { l: 'Déficit de alfa-1', t: 'Joven · bases', s: 'Sin antitripsina, la elastasa de los neutrófilos digiere todo el acino: enfisema panlobulillar basal y hepatopatía. Mide alfa-1 una vez en todo paciente con EPOC.',
          find: { lungs: { FMA7362: A('Base derecha (panlobulillar)', 'Enfisema de las bases en un joven (30–40 años si fuma): el patrón del déficit de alfa-1 antitripsina.'),
            FMA7380: A('Base izquierda (panlobulillar)', 'Bilateral y simétrico; la proteína anómala se queda atrapada en el hígado: transaminasas altas o cirrosis.'),
            FMA26661: A('Vía aérea derecha (colapso)', 'Sin alvéolos que la sostengan, la vía aérea pequeña se cierra al exhalar: atrapamiento de aire.'),
            FMA26662: A('Vía aérea izquierda (colapso)', 'Por el aire atrapado suben el volumen residual y la CPT: tórax en tonel y diafragmas planos.'),
            FMA7338: N('Segmento apical derecho', 'Menos afectado que las bases: al revés que en el enfisema del tabaco.') } } }
      ] }
  }
};
