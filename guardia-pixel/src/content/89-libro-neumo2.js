// Capítulos completos (estilo libro) de los temas nuevos de Neumología: Asma, EPOC, Neumonía, Derrame pleural, Tuberculosis.
// Integran la guía de la rotación con las guías vigentes. libro.<tema> = { secs: [{ h, html }], refs: [] } — se muestra en la lección como “📖 Capítulo completo”.
const s = (h, html) => ({ h, html });
const GUIA = 'Guía Neumo de la rotación (X. Cors, EMIS 5).';

export default {
  libro: {
    // Asma
    asma: {
      secs: [
        s('Definición y fenotipos', `<p>El asma es una enfermedad inflamatoria crónica de la vía aérea con síntomas que van y vienen (sibilancias, disnea, opresión torácica, tos) y una obstrucción al flujo de aire que también varía y suele revertir. Detrás está la <b>hiperreactividad bronquial</b>: el bronquio se cierra ante estímulos que a otra persona no le harían nada.</p>
<p>El fenotipo más común es el <b>asma alérgica (extrínseca)</b>: inicia en la infancia, con atopia (rinitis, dermatitis) y buena respuesta al corticoide inhalado. La <b>no alérgica (intrínseca)</b> suele iniciar en el adulto, a menudo después de los 40 años. La guía de la rotación todavía clasifica por gravedad (intermitente o persistente); la Global Initiative for Asthma (<b>GINA</b>) ahora clasifica por control y por el escalón de tratamiento que necesita.</p>`),
        s('Fisiopatología', `<p>Un alérgeno o un virus activa de más a los linfocitos T cooperadores tipo 2 (<b>Th2</b>) y sus interleucinas (IL): la IL-4 induce inmunoglobulina E (IgE), la IL-5 recluta eosinófilos y la IL-13 produce moco e hiperreactividad. La IgE arma a los mastocitos, que liberan histamina y leucotrienos y contraen el músculo liso en minutos.</p>
<p>El bronquio se estrecha por tres causas juntas: espasmo, edema y tapones de moco. El aire entra pero le cuesta salir: silba (sibilancias) y queda atrapado. La célula típica es el <b>eosinófilo</b> (en la enfermedad pulmonar obstructiva crónica, EPOC, el neutrófilo). En el esputo hay <b>espirales de Curschmann</b> (moldes de moco) y <b>cristales de Charcot-Leyden</b> (restos de eosinófilos).</p>
<p>Si la inflamación dura años, la pared se engruesa y la obstrucción deja de revertir: remodelación. El salbutamol solo relaja el espasmo; el corticoide inhalado apaga la inflamación, por eso es la base del tratamiento.</p>`),
        s('Desencadenantes, AINE y betabloqueadores', `<p>Las crisis las disparan sobre todo los virus respiratorios; también ácaros, polen, mascotas, ejercicio con aire frío, humo y reflujo gastroesofágico.</p>
<p>Los antiinflamatorios no esteroideos (AINE) y la aspirina bloquean la ciclooxigenasa 1; el ácido araquidónico se desvía y se fabrican leucotrienos de más, que cierran el bronquio e inflaman la nariz. Es la <b>tríada de Samter</b> o enfermedad respiratoria exacerbada por aspirina: <b>asma + pólipos nasales + reacción a aspirina/AINE</b>. Se evitan la aspirina y los AINE que bloquean la ciclooxigenasa 1 (el celecoxib y el paracetamol a dosis baja suelen tolerarse), ayuda el <b>montelukast</b> (antagonista de leucotrienos) y cabe la desensibilización con aspirina.</p>
<p>Los betabloqueadores no selectivos bloquean el receptor β2 que mantiene abierto el bronquio, <b>incluso el timolol en gotas</b>: baja por el conducto nasolagrimal y se absorbe sin primer paso hepático. Se suspende y se cambia por un análogo de prostaglandina (latanoprost). Los cardioselectivos (metoprolol, bisoprolol) no están prohibidos: se usan con vigilancia si hay una indicación fuerte, como el infarto.</p>`),
        s('Cuadro clínico y diagnóstico', `<p>Sospecha asma con síntomas variables, de noche o madrugada y con desencadenantes. Hay sibilancias espiratorias y espiración prolongada, pero entre crisis la exploración puede ser normal.</p>
<h4>Paso 1: espirometría antes y después de salbutamol</h4>
<p>El volumen espiratorio forzado en el primer segundo (FEV₁) cae más que la capacidad vital forzada (FVC): <b>FEV₁/FVC &lt;0.7</b> (o bajo el límite inferior de la normalidad) es obstrucción. Si tras salbutamol el FEV₁ sube ≥12 % y ≥200 mL, es reversible y apoya el asma.</p>
<h4>Paso 2: si la espirometría es normal</h4>
<p>Entre crisis el bronquio puede estar abierto. El <b>reto con metacolina</b> con <b>caída del FEV₁ ≥20 %</b> demuestra hiperreactividad; un reto negativo hace muy improbable el asma. También sirve una <b>variabilidad del flujo espiratorio pico (FEP) &gt;10 %</b> en el adulto, como promedio diario de mediciones de mañana y noche durante 2 semanas.</p>
<h4>Paso 3: fenotipo tipo 2</h4>
<p>Eosinófilos en sangre <b>≥150–300/µL</b>, fracción exhalada de óxido nítrico alta e IgE elevada orientan al corticoide y, en el asma grave, al biológico.</p>`),
        s('Diagnóstico diferencial', `<table class="mini"><tr><th>Dato</th><th>Asma</th><th>EPOC</th></tr>
<tr><td>Inicio</td><td>Joven, con atopia</td><td>&gt;40 años, tabaco o leña</td></tr>
<tr><td>Síntomas</td><td>Variables</td><td>Persistentes y progresivos</td></tr>
<tr><td>Obstrucción</td><td>Reversible</td><td>Persistente</td></tr>
<tr><td>Célula</td><td>Eosinófilo</td><td>Neutrófilo</td></tr>
<tr><td>Base del tratamiento</td><td>Corticoide inhalado</td><td>Broncodilatador de acción larga</td></tr></table>
<p>También dan sibilancias la insuficiencia cardiaca, la disfunción de cuerdas vocales y las bronquiectasias. La <b>aspergilosis broncopulmonar alérgica</b> es una hipersensibilidad a <i>Aspergillus</i> en asma o fibrosis quística: sensibilización a <i>Aspergillus</i>, <b>IgE total muy alta</b> (≥500 UI/mL en los criterios ISHAM 2024; los antiguos pedían &gt;1000 UI/mL), eosinofilia, bronquiectasias centrales y moco café. Se trata con prednisona o itraconazol, y con ambos si recae.</p>`),
        s('Tratamiento crónico por escalones (GINA)', `<p>Regla de oro: <b>nunca agonista β2 de acción corta (SABA) solo</b>. Alivia pero deja la inflamación, y sin corticoide inhalado (CSI) hay más crisis graves y muertes. Tampoco un agonista β2 de acción larga (LABA) sin CSI. La guía de la rotación aún pone SABA solo en el paso 1; <b>GINA</b> ya no lo acepta en ningún paso desde 2019 (tampoco GINA 2024 ni la vigente de 2026).</p>
<p>La vía preferida usa budesonida-formoterol: el formoterol abre en minutos pero dura horas, y cada rescate lleva antiinflamatorio. Si el mismo inhalador se usa a diario y también como rescate, el esquema se llama MART (mantenimiento y rescate).</p>
<table class="mini"><tr><th>Paso</th><th>Vía 1 (preferida)</th><th>Vía 2</th></tr>
<tr><td>1–2</td><td><b>Budesonida-formoterol a demanda</b> (dosis baja)</td><td>CSI dosis baja cada vez que use SABA, o diario + SABA</td></tr>
<tr><td>3</td><td>MART dosis baja</td><td>CSI-LABA dosis baja + SABA</td></tr>
<tr><td>4</td><td>MART dosis media</td><td>CSI-LABA dosis media-alta</td></tr>
<tr><td>5</td><td>+ antimuscarínico de acción larga (tiotropio), referir, biológico</td><td>Igual</td></tr></table>
<p>El control se mide con 4 datos de las últimas 4 semanas: síntomas diurnos <b>&gt;2 veces por semana</b>, rescate &gt;2 veces por semana (sin contar la dosis previa al ejercicio), cualquier despertar nocturno y cualquier limitación de la actividad. Con 1–2 datos el asma está parcialmente controlada; con 3–4, no controlada.</p><p>Antes de subir se revisan <b>técnica del inhalador y apego</b> (las causas más frecuentes), desencadenantes y comorbilidades (rinitis, reflujo, obesidad). Tras <b>3 meses controlado</b> se baja, sin suspender el CSI. Si solo hay síntomas con el ejercicio, budesonida-formoterol 5–20 min antes.</p>
<p>El CSI da <b>candidiasis oral y disfonía</b> (espaciador y enjuague); los β2, temblor, taquicardia e hipokalemia (meten potasio a la célula vía bomba Na-K-ATPasa).</p>`),
        s('Asma grave y biológicos', `<p>En el paso 5 se agrega tiotropio, se refiere y se estudia el fenotipo. Cada biológico corta un eslabón de la cadena Th2:</p>
<ul><li><b>Omalizumab</b> (anti-IgE): asma alérgica.</li>
<li><b>Mepolizumab</b> (anti-IL-5) y <b>benralizumab</b> (anti-receptor de IL-5): asma eosinofílica.</li>
<li><b>Dupilumab</b> (anti-receptor de IL-4): bloquea IL-4 e IL-13.</li>
<li><b>Tezepelumab</b>: contra la linfopoyetina estromal tímica, la alarma del epitelio.</li></ul>
<p>Otras opciones: azitromicina y, como último recurso, esteroide oral.</p>`),
        s('Crisis asmática', `<p>Crisis grave: habla en palabras, agitación, frecuencia respiratoria &gt;30 rpm, frecuencia cardiaca &gt;120 lpm, saturación (SatO₂) &lt;90 % o <b>FEP ≤50 %</b>. <b>Amenaza vital</b>: somnolencia, confusión, <b>tórax silencioso</b>, bradicardia, hipotensión y presión arterial de CO₂ (PaCO₂) normal o alta.</p>
<p>Al inicio la taquipnea saca CO₂: <b>alcalosis respiratoria</b>. El aire atrapado agota al diafragma, que mueve menos aire; se apagan las sibilancias y el CO₂ sube. Una PaCO₂ que se normaliza (40 mmHg) es agotamiento, no mejoría, y &gt;45 mmHg anuncia la falla.</p>
<ul><li>O₂ con meta de <b>SatO₂ 93–95 %</b> en el adulto, según GINA 2024, la que sigue este curso; GINA 2026 lo da solo si la SatO₂ es &lt;92 % y apunta a 92–95 %.</li>
<li><b>Salbutamol cada 20 min la 1ª hora</b> (3 dosis; inhalador con espaciador o nebulizado), reevaluando tras cada dosis (GINA 2026 pide no repetir dosis altas por rutina: dan taquicardia, hipokalemia y acidosis láctica). Se agrega <b>ipratropio</b> en la crisis grave (GINA lo acepta desde la moderada).</li>
<li>Esteroide sistémico temprano: <b>prednisona 40–50 mg 5–7 días</b> o metilprednisolona intravenosa (IV).</li>
<li><b>Sulfato de magnesio 2 g IV</b> en 20 min si es grave o no responde.</li>
<li>Si se deteriora: terapia intensiva, ventilación no invasiva con cuidado o intubación. Vigila el potasio.</li></ul>
<p>Al egreso se termina la prednisona, se inicia o se sube el CSI (en el adulto, de preferencia budesonida-formoterol como MART), se da un plan de acción escrito y se revisa en 2–7 días: la crisis demostró que el tratamiento previo no bastaba.</p>`),
        s('Pronóstico y puntos clave', `<p>Con CSI, buena técnica y apego, la mayoría vive sin limitaciones; las muertes se concentran en quien usa solo SABA o subestima la crisis.</p>
<ul><li>Reversibilidad: FEV₁ ↑ <b>≥12 % y ≥200 mL</b>; espirometría normal con sospecha: metacolina (caída ≥20 %).</li>
<li>Nunca SABA solo ni LABA sin CSI; pasos 1–2, budesonida-formoterol a demanda; paso 3, MART.</li>
<li>Antes de subir el escalón, técnica y apego; tras 3 meses controlado, baja.</li>
<li>Crisis: O₂ a SatO₂ 93–95 % (GINA 2024; 92–95 % en GINA 2026), salbutamol + ipratropio si es grave, esteroide sistémico; sin respuesta, magnesio 2 g IV.</li>
<li>PaCO₂ normal o alta con somnolencia y tórax silencioso es agotamiento: intubar.</li>
<li>Asma + pólipos + aspirina = Samter: sin AINE, con montelukast; los betabloqueadores no selectivos, aun en gotas (timolol), precipitan crisis.</li></ul>`),
      ],
      refs: [
        'GINA 2024. Global Strategy for Asthma Management and Prevention',
        'Reddel HK, et al. GINA 2026 executive summary. Am J Respir Crit Care Med 2026',
        'Reddel HK, et al. GINA 2022 executive summary. Eur Respir J 2022',
        'Harrison 21e: asma.',
        GUIA,
      ],
    },
    // EPOC
    epoc: {
      secs: [
        s('Definición y fenotipos', `<p>La <b>enfermedad pulmonar obstructiva crónica (EPOC)</b> une síntomas respiratorios crónicos (disnea, tos, expectoración) y una obstrucción al flujo de aire persistente (puede mejorar algo con el broncodilatador, pero no se normaliza) que suele progresar, por daño de la vía aérea pequeña y de los alvéolos tras años de inhalar humo.</p>
<p>La bronquitis crónica es una definición clínica: <b>tos productiva ≥3 meses al año durante 2 años seguidos</b>. El enfisema es anatómico: destrucción de las paredes alveolares con espacios aéreos agrandados. El del fumador es <b>centrolobulillar</b>, de lóbulos superiores; el <b>panlobulillar (panacinar)</b> de las bases sugiere déficit de alfa-1 antitripsina.</p>`),
        s('Etiología y factores de riesgo', `<p>El tabaco es la causa principal (la guía de la rotación lo cita en alrededor del 90 % de los casos). Se mide con el <b>índice tabáquico = cigarros al día × años / 20</b> (paquetes-año). En México le sigue el <b>humo de leña (biomasa)</b>, sobre todo en mujeres que cocinaron con fogón sin haber fumado; se mide en horas al día × años.</p>
<p>Otros: polvos laborales, mal desarrollo pulmonar infantil y el <b>déficit de alfa-1 antitripsina</b>, hereditario (genotipo grave PiZZ). Sospéchalo en un adulto joven (menor de 45 años), fume o no (el tabaco lo adelanta mucho), con <b>enfisema basal y hepatopatía</b>: la proteína anómala se queda atrapada en el hepatocito y al pulmón le falta el freno de la elastasa. Se mide una vez en todo paciente con EPOC.</p>`),
        s('Fisiopatología', `<p>El humo enciende una inflamación crónica con <b>neutrófilos</b> y macrófagos. Sus proteasas, como la elastasa, superan a las antiproteasas y destruyen las fibras elásticas: el alvéolo se rompe y el pulmón pierde el resorte que empuja el aire hacia afuera.</p>
<p>Los bronquiolos pierden la tracción que los mantenía abiertos y se cierran antes de tiempo al exhalar. El aire queda atrapado y el pulmón se hiperinsufla: suben el <b>volumen residual y la capacidad pulmonar total</b>, y el diafragma se aplana y trabaja en desventaja. En la bronquitis crónica, además, el moco tapa la vía aérea.</p>
<p>Las zonas mal ventiladas siguen recibiendo sangre: el desequilibrio ventilación/perfusión (V/Q) da hipoxemia y, en fases avanzadas, retención de CO₂.</p>`),
        s('Cuadro clínico', `<p>Disnea progresiva de esfuerzo, tos y expectoración, sobre todo tras los 40 años, con tórax en tonel, murmullo vesicular disminuido y respiración con <b>labios fruncidos</b>, que frena la salida del aire y mantiene abiertos los bronquiolos.</p>
<table class="mini"><tr><th>Dato</th><th>Enfisema: soplador rosado</th><th>Bronquitis: abotagado azul</th></tr>
<tr><td>Aspecto</td><td>Delgado, disnea intensa</td><td>Tos productiva, cianosis, edema</td></tr>
<tr><td>Gases</td><td>Hipoxemia leve</td><td><b>Hipoxemia + hipercapnia</b>, bicarbonato (HCO₃) alto por compensación renal</td></tr>
<tr><td>Difusión de monóxido de carbono (DLCO)</td><td>Baja (se destruyó el lecho capilar)</td><td>Normal</td></tr>
<tr><td>Complicaciones</td><td>Bulas, neumotórax</td><td>Policitemia, cor pulmonale</td></tr></table>`),
        s('Diagnóstico', `<p>EPOC = síntomas + exposición + <b>FEV₁/FVC &lt;0.70 posbroncodilatador</b> (volumen espiratorio forzado en el primer segundo entre capacidad vital forzada). Sin espirometría no hay EPOC, aunque el paciente fume y tosa. Se mide tras el broncodilatador para quedarse con la obstrucción fija. El FEV₁ en porcentaje del predicho no diagnostica: gradúa la gravedad.</p>
<ul><li>Radiografía: hiperinsuflación, <b>diafragmas aplanados</b>, más espacio retroesternal, costillas horizontales y bulas.</li>
<li>Gasometría; biometría hemática (policitemia y eosinófilos, que guían el corticoide inhalado); alfa-1 antitripsina; ecocardiograma si hay cor pulmonale.</li></ul>
<p>Diferencial: asma (reversible, DLCO normal), insuficiencia cardiaca y bronquiectasias.</p>`),
        s('Clasificación GOLD', `<p>La Global Initiative for Chronic Obstructive Lung Disease (GOLD) separa el grado, que mide el daño con el FEV₁, del grupo, que decide el tratamiento.</p>
<table class="mini"><tr><th>Grado</th><th>FEV₁ posbroncodilatador</th></tr>
<tr><td>GOLD 1 leve</td><td>≥80 %</td></tr>
<tr><td>GOLD 2 moderado</td><td>50–79 %</td></tr>
<tr><td>GOLD 3 grave</td><td>30–49 %</td></tr>
<tr><td>GOLD 4 muy grave</td><td>&lt;30 %</td></tr></table>
<ul><li><b>Grupo E</b>: <b>≥2 exacerbaciones al año o ≥1 que hospitalizó</b>.</li>
<li><b>Grupo B</b>: 0–1 exacerbación sin hospitalización y escala modificada del Medical Research Council (mMRC) ≥2 o COPD Assessment Test (CAT) ≥10.</li>
<li>Grupo A: lo mismo con mMRC 0–1 y CAT &lt;10.</li></ul>
<p>Desde GOLD 2023, C y D se fusionaron en el E; la guía de la rotación aún usa A–D y el examen puede preguntar ambas. Estos umbrales son los de GOLD 2023–2025, que sigue este curso; GOLD 2026 los bajó y ya pone en el grupo E a quien tuvo 1 exacerbación moderada o grave en el último año.</p>`),
        s('Tratamiento del paciente estable', `<p>Dejar de fumar es lo único que frena la caída acelerada del FEV₁: <b>vareniclina</b> (1 mg cada 12 h, la más eficaz), reemplazo de nicotina o bupropión, con consejería. Además: evitar la leña, vacunas (<b>influenza anual, neumococo, COVID-19</b>, tétanos-difteria-tos ferina, herpes zóster desde los 50 años y <b>virus sincitial respiratorio desde los 60 años</b>, que en Estados Unidos se extendió en 2025 a los 50–59 años con EPOC) y rehabilitación pulmonar en B y E.</p>
<p>La parte reversible de la obstrucción depende sobre todo del tono vagal. El antimuscarínico de acción larga (LAMA, tiotropio) bloquea la acetilcolina y el agonista β2 de acción larga (LABA) relaja por otra vía; juntos abren más.</p>
<ul><li>Grupo A: un broncodilatador, de preferencia de acción larga; GOLD 2027 (noviembre de 2026) ya elige un LAMA, que mejora la disnea desde las fases leves.</li>
<li>Grupos B y E: <b>LAMA + LABA</b>. En el E se agrega corticoide inhalado (CSI) si los <b>eosinófilos son ≥300/µL</b>; si siguen las exacerbaciones con LAMA + LABA, basta ≥100/µL para considerarlo.</li>
<li>Todos llevan agonista β2 de acción corta (SABA) de rescate.</li></ul>
<p>El CSI <b>aumenta las neumonías</b> y nunca va sin broncodilatador de acción larga; se considera retirarlo si da neumonías de repetición o si no hacía falta (sin exacerbaciones y con eosinófilos &lt;100/µL). Si persisten las exacerbaciones con eosinófilos &lt;100/µL: <b>roflumilast</b> (FEV₁ &lt;50 % y bronquitis crónica) o <b>azitromicina</b> (en no fumadores actuales). Con exacerbaciones pese a triple terapia y <b>eosinófilos ≥300/µL</b> se agrega un biológico: dupilumab (si además hay bronquitis crónica) o mepolizumab.</p>`),
        s('Oxígeno crónico y opciones avanzadas', `<p>La hipoxemia crónica cierra las arteriolas pulmonares (vasoconstricción hipóxica), sube la presión pulmonar y el ventrículo derecho falla: cor pulmonale, hipertensión pulmonar del grupo 3. La hipoxemia también estimula la eritropoyetina renal: policitemia. El oxígeno rompe esa cadena y por eso <b>reduce la mortalidad</b>.</p>
<ul><li><b>PaO₂ ≤55 mmHg o SatO₂ ≤88 %</b> en reposo (presión arterial y saturación de oxígeno): siempre.</li>
<li><b>PaO₂ 56–59 mmHg</b> solo con cor pulmonale, insuficiencia cardiaca derecha o <b>hematocrito &gt;55 %</b>.</li></ul>
<p>Se usa <b>≥15 h/día</b>, titulado a SatO₂ ≥90 % en reposo (la guía de la rotación dice &gt;90 %). En la desaturación moderada no mejora la supervivencia (estudio LOTT).</p>
<p>Enfisema grave: <b>reducción de volumen pulmonar</b> (heterogéneo de lóbulos superiores; cirugía o válvulas endobronquiales), bullectomía o trasplante.</p>`),
        s('Exacerbación', `<p>Es el empeoramiento agudo de disnea, tos o esputo, sobre todo por infección viral (rinovirus) o bacteriana (<i>H. influenzae</i>, neumococo, <i>Moraxella</i>); descarta neumonía, tromboembolia, insuficiencia cardiaca y neumotórax. El moco aprieta más, el pulmón se infla, el diafragma se cansa y el CO₂ se acumula: acidosis respiratoria.</p>
<p><b>Oxígeno controlado, meta SatO₂ 88–92 %</b>, con Venturi y gasometría. El exceso de O₂ sube el CO₂: perfunde zonas mal ventiladas (peor V/Q), la hemoglobina oxigenada suelta su CO₂ (<b>efecto Haldane</b>) y baja el impulso; el paciente se duerme (narcosis por CO₂).</p>
<ul><li>Salbutamol + ipratropio y <b>prednisona 40 mg por 5 días</b>.</li>
<li><b>Antibiótico 5–7 días</b> con los 3 cardinales de Anthonisen (más disnea, más volumen de esputo, esputo purulento), <b>con 2 si uno es la purulencia</b>, o si requiere ventilación: amoxicilina-clavulanato, doxiciclina o macrólido; con riesgo de <i>Pseudomonas</i>, levofloxacino.</li>
<li>Ventilación mecánica no invasiva (VMNI) si <b>pH ≤7.35 con presión arterial de CO₂ (PaCO₂) &gt;45 mmHg</b>: descansa al diafragma y reduce intubación y mortalidad. Se intuba si falla, no se tolera o hay paro.</li></ul>`),
        s('Complicaciones, pronóstico y puntos clave', `<p>Complicaciones: cor pulmonale, policitemia, insuficiencia respiratoria y <b>neumotórax espontáneo secundario</b> por rotura de una bula, mal tolerado; suele requerir sonda pleural. Las tres medidas que más se preguntan porque <b>reducen la mortalidad</b> son dejar de fumar, el O₂ crónico en la hipoxemia y la VMNI en la exacerbación con acidosis; GOLD suma, en pacientes seleccionados, la rehabilitación tras una hospitalización, la triple terapia en exacerbadores, la VMNI domiciliaria en la hipercapnia crónica y la reducción de volumen pulmonar.</p>
<ul><li>Sin espirometría posbroncodilatador (FEV₁/FVC &lt;0.70) no hay EPOC.</li>
<li>El FEV₁ da el grado; el grupo (A, B, E) da el tratamiento.</li>
<li>A: un broncodilatador, de preferencia de acción larga (GOLD 2027: LAMA); B y E: LAMA + LABA; CSI en el E con eosinófilos ≥300/µL.</li>
<li>O₂ crónico ≥15 h/día con PaO₂ ≤55 mmHg o SatO₂ ≤88 %.</li>
<li>Exacerbación: SatO₂ 88–92 %, prednisona 40 mg 5 días, antibiótico si hay purulencia y otro cardinal; VMNI con pH ≤7.35 y PaCO₂ &gt;45 mmHg.</li>
<li>Joven con enfisema basal y hepatopatía: alfa-1 antitripsina.</li></ul>`),
      ],
      refs: [
        'GOLD 2025 Report (y actualizaciones GOLD 2026–2027)',
        'Agustí A, et al. GOLD 2023 executive summary. Eur Respir J 2023',
        'LOTT Research Group. Long-term oxygen for COPD with moderate desaturation. N Engl J Med 2016',
        'Harrison 21e: enfermedad pulmonar obstructiva crónica.',
        GUIA,
      ],
    },
    // Neumonía
    neumonia: {
      secs: [
        s('Definición y clasificación', `<p>La neumonía es la infección del parénquima pulmonar: los alvéolos se llenan de microorganismos, neutrófilos y líquido. Se confirma con un <b>infiltrado nuevo en la radiografía</b>. Se clasifica por el lugar donde se adquiere, porque el lugar predice el germen y, con él, el antibiótico:</p>
<ul><li><b>Neumonía adquirida en la comunidad (NAC)</b>: fuera del hospital o en las primeras 48 horas del ingreso.</li>
<li>Neumonía intrahospitalaria (NIH): 48 horas o más después del ingreso; asociada al ventilador (NAV): 48 horas o más después de intubar.</li></ul>
<p>La guía 2019 de la Sociedad Torácica Americana y la Sociedad de Enfermedades Infecciosas de América (ATS/IDSA) eliminó la <b>neumonía asociada a cuidados de la salud</b>: el amplio espectro depende de factores de riesgo concretos.</p>`),
        s('Etiología: el germen según el escenario', `<p>El <b><i>Streptococcus pneumoniae</i> (neumococo)</b> es la causa número uno de la NAC en todos los escenarios. Le siguen los virus, <i>Haemophilus influenzae</i> y <i>Moraxella</i> (sobre todo en la enfermedad pulmonar obstructiva crónica, EPOC). Los atípicos (<i>Mycoplasma</i>, <i>Chlamydia pneumoniae</i>, antes llamada <i>Chlamydophila</i>, y <i>Legionella</i>) no se ven en el Gram ni crecen en cultivos habituales.</p>
<table class="mini"><tr><th>Agente</th><th>Pista de examen</th></tr>
<tr><td>Neumococo</td><td>Inicio súbito, <b>esputo herrumbroso</b>, consolidación lobar</td></tr>
<tr><td><i>Mycoplasma</i></td><td>Joven; tos seca paroxística, <b>miringitis bullosa</b>, anemia hemolítica por crioaglutininas</td></tr>
<tr><td><i>Legionella</i></td><td>Agua contaminada; <b>diarrea, hiponatremia, confusión</b>, transaminasas altas</td></tr>
<tr><td><i>S. aureus</i></td><td><b>Tras influenza</b>; cavitación, neumatoceles</td></tr>
<tr><td><i>Klebsiella</i></td><td>Alcohólico; lóbulo superior, esputo en <b>jalea de grosella</b></td></tr>
<tr><td>Anaerobios orales</td><td>Aspiración (alcohol, convulsiones, disfagia); esputo fétido</td></tr></table>
<p>En la NIH y la NAV dominan <i>Pseudomonas</i>, enterobacterias, <i>Acinetobacter</i> y <i>S. aureus</i> resistente a meticilina (MRSA). Con virus de la inmunodeficiencia humana (VIH) y CD4 &lt;200 células/µL, piensa en <i>Pneumocystis</i>. La guía de la rotación llama atípica a la NAC por los tres atípicos y los virus.</p>`),
        s('Fisiopatología', `<p>Casi siempre empieza con la microaspiración de bacterias de la orofaringe. En el alvéolo, los neutrófilos lo llenan de pus, fibrina y líquido; sin aire, el lóbulo se vuelve sólido: es la <b>consolidación</b>. La sangre lo cruza sin oxigenarse, y por eso baja la saturación y el paciente respira rápido. Donde la consolidación toca la pleura la irrita: dolor pleurítico.</p>
<p>Las citocinas pasan a la sangre y dan fiebre; si dilatan los vasos, cae la presión y el cerebro y el riñón reciben menos sangre: confusión y urea alta. Es la sepsis, y por eso CURB-65 mide gravedad.</p>
<p>Lo aspirado entra por el bronquio derecho, más corto y vertical. Acostado cae al <b>segmento superior del lóbulo inferior derecho</b> o al posterior del superior derecho; de pie, a las bases.</p>`),
        s('Cuadro clínico y exploración', `<p>Da fiebre, tos con esputo, disnea y dolor pleurítico. La neumonía típica inicia de golpe, con fiebre alta y esputo purulento; la atípica inicia gradual, con tos seca, febrícula y cefalea, y su radiografía se ve peor de lo que se ausculta. La distinción orienta, pero no basta para elegir el antibiótico.</p>
<p>El pulmón consolidado transmite mejor el sonido: <b>matidez, vibraciones vocales aumentadas, soplo tubario y egofonía</b>, con estertores (en el derrame, en cambio, las vibraciones disminuyen). En el anciano puede presentarse solo con <b>confusión o caídas, sin fiebre</b>.</p>`),
        s('Diagnóstico', `<p>La radiografía (RX) de tórax con un infiltrado nuevo confirma el diagnóstico. Muestra broncograma aéreo (bronquios con aire dentro del lóbulo blanco) y <b>signo de la silueta</b>: el lóbulo enfermo borra el borde del diafragma o del corazón que toca. Si hay duda, se pide tomografía.</p>
<p>Se piden biometría hemática, química con urea, proteína C reactiva y gasometría si hay hipoxemia. La procalcitonina sube en la infección bacteriana (la guía de la rotación toma <b>≥0.25 ng/mL</b> a favor de antibiótico), pero su uso principal es <b>apoyar la suspensión</b>; no debe retrasar el antibiótico inicial.</p>
<p>Los cultivos no son de rutina en la NAC ambulatoria. En el hospitalizado grave, con riesgo de MRSA o <i>Pseudomonas</i>, o que recibió antibiótico intravenoso en los últimos 90 días, se piden hemocultivos y esputo; en el grave, además, <b>antígenos urinarios</b> de neumococo y <i>Legionella</i>. La prueba molecular (reacción en cadena de la polimerasa) para influenza se pide a toda NAC mientras circula el virus, y la de SARS-CoV-2 según la epidemiología.</p><p>El esputo sirve con <b>≥25 polimorfonucleares (PMN) y &lt;10 células epiteliales</b> por campo de bajo aumento (100×); si no, es saliva.</p>`),
        s('Gravedad: CURB-65 y criterios de UCI', `<p><b>CURB-65</b> da un punto por cada órgano que la infección ya daña: Confusión; Urea &gt;7 mmol/L (nitrógeno ureico, <b>BUN &gt;19 mg/dL</b>); Respiración ≥30/min; Baja presión, sistólica &lt;90 mmHg o diastólica ≤60 mmHg; y edad <b>≥65 años</b>, con menos reserva.</p>
<p>Con <b>0 a 1 punto</b>, casa; con 2, hospital; con <b>3 a 5</b>, NAC grave: se valora la unidad de cuidados intensivos (UCI). Son los cortes de la Sociedad Británica de Tórax (BTS); la ATS/IDSA 2019 prefiere el índice de gravedad de neumonía (PSI), más completo, siempre junto con el juicio clínico.</p>
<p>Para la UCI la ATS/IDSA pide <b>1 criterio mayor o ≥3 menores</b>. Mayores: <b>choque con vasopresor</b> y <b>ventilación mecánica</b>. Menores: frecuencia respiratoria ≥30/min, PaO<sub>2</sub>/FiO<sub>2</sub> (oxígeno arterial entre fracción inspirada) ≤250, afección multilobar, confusión, BUN ≥20 mg/dL, leucocitos &lt;4,000/µL, plaquetas &lt;100,000/µL, temperatura &lt;36 °C e hipotensión que requiere líquidos agresivos. Un CURB-65 de 2 con ≥3 menores también va a la UCI.</p>`),
        s('Tratamiento empírico de la NAC', `<table class="mini"><tr><th>Escenario</th><th>Esquema (ATS/IDSA 2019)</th></tr>
<tr><td>Casa, sano</td><td><b>Amoxicilina 1 g c/8 h</b> o doxiciclina</td></tr>
<tr><td>Casa, con comorbilidades</td><td>Amoxicilina-clavulanato o cefalosporina + macrólido o doxiciclina, o levofloxacino o moxifloxacino solo</td></tr>
<tr><td>Piso</td><td><b>Ceftriaxona + azitromicina</b>, o quinolona respiratoria sola</td></tr>
<tr><td>UCI</td><td>Ceftriaxona + azitromicina o + quinolona</td></tr>
<tr><td>Riesgo de MRSA</td><td>Agregar <b>vancomicina o linezolid</b></td></tr>
<tr><td>Riesgo de <i>Pseudomonas</i></td><td>En lugar de ceftriaxona: piperacilina-tazobactam, cefepime, ceftazidima o meropenem (+ macrólido o quinolona)</td></tr></table>
<p>Comorbilidades: enfermedad crónica de corazón, pulmón, hígado o riñón, diabetes, alcoholismo, cáncer o asplenia. La guía de la rotación pone el macrólido de primera línea en el sano; la IDSA lo acepta <b>solo si la resistencia del neumococo es &lt;25 %</b>, y en México suele ser mayor.</p>
<p>¿Por qué dos fármacos? La ceftriaxona rompe la pared, pero <i>Mycoplasma</i> no tiene pared y <i>Legionella</i> vive dentro de las células: <b>los atípicos no responden a betalactámicos</b>, y el macrólido o la quinolona sí entran a la célula.</p>
<p>MRSA o <i>Pseudomonas</i> se cubren solo con riesgo. Un <b>aislamiento respiratorio previo</b> del germen obliga a cubrirlo. La <b>hospitalización con antibiótico intravenoso en 90 días</b> obliga a cubrir de entrada solo en la NAC grave; en la no grave se toman cultivos y se cubre si salen positivos. MRSA también se cubre en la neumonía necrotizante o cavitada tras influenza. Con absceso o empiema por aspiración: ampicilina-sulbactam.</p>`),
        s('Duración, falta de respuesta y nosocomial', `<p>El antibiótico dura <b>al menos 5 días</b> y hasta la estabilidad clínica (afebril, con signos vitales normales): se suspende cuando el paciente lleva <b>48 a 72 horas estable</b>. Dura <b>7 días</b> con MRSA o <i>Pseudomonas</i>, y pasa a vía oral al mejorar. La actualización de la ATS de 2025, que la IDSA no avaló, acepta un mínimo de 3 días en la NAC no grave ya estable.</p><p>Se agrega oseltamivir si hay influenza. En la NAC grave sin influenza se considera <b>hidrocortisona</b>: redujo la mortalidad en el ensayo CAPE COD y la sugieren la Sociedad de Medicina Crítica (SCCM 2024) y la ATS 2025; en la no grave, no.</p>
<p>Si a las 72 horas no mejora, no cambies el antibiótico a ciegas: busca empiema o absceso, un germen no cubierto u otro diagnóstico (tromboembolia, cáncer, tuberculosis). Si el paciente mejoró, la RX no se repite de rutina. Se repite a las <b>6 a 8 semanas</b> si persisten síntomas o signos, y en el <b>fumador mayor de 50 años</b>: un cáncer puede esconderse tras la neumonía.</p>
<p>En la NIH y la NAV, los antibióticos cambian la flora de la garganta por gérmenes resistentes, y en el intubado las secreciones bajan junto al tubo. Se tratan con un <b>antipseudomonas ± vancomicina o linezolid</b> según el riesgo de MRSA, por 7 días (IDSA/ATS 2016). Con riesgo alto de mortalidad o de resistencia (sobre todo choque séptico, antibiótico intravenoso en 90 días o resistencia local &gt;10 %) se dan <b>dos antipseudomonas de clases distintas</b>.</p>`),
        s('Complicaciones, prevención y puntos clave', `<p>Las complicaciones son <b>derrame paraneumónico y empiema</b> (los complicados se drenan), absceso, síndrome de dificultad respiratoria aguda y choque. Prevención: influenza anual y vacuna antineumocócica conjugada (PCV) <b>PCV20</b> o PCV21 en dosis única, o <b>PCV15 seguida de la polisacárida PPSV23</b>, desde los 65 años (50 según el comité asesor de vacunas de EUA, ACIP 2024) o con riesgo.</p>
<ul><li>Neumococo: causa número uno de NAC en todos los escenarios.</li>
<li>CURB-65: 0–1 casa, 2 hospital, ≥3 valorar UCI; 1 mayor o ≥3 menores de ATS/IDSA: UCI.</li>
<li>Casa y sano: amoxicilina o doxiciclina. Piso: ceftriaxona + azitromicina.</li>
<li>Los atípicos no responden a betalactámicos: nunca ceftriaxona sola al hospitalizado.</li>
<li><i>Legionella</i>: diarrea, hiponatremia y confusión; antígeno urinario; macrólido o quinolona.</li>
<li>Mínimo 5 días y hasta estar estable (48–72 h); sin mejoría a las 72 h, busca empiema.</li></ul>`),
      ],
      refs: [
        'Metlay JP, et al. ATS/IDSA guideline: community-acquired pneumonia in adults. Am J Respir Crit Care Med 2019',
        'Kalil AC, et al. IDSA/ATS guideline: hospital-acquired and ventilator-associated pneumonia. Clin Infect Dis 2016',
        'Dequin PF, et al. Hydrocortisone in severe community-acquired pneumonia (CAPE COD). N Engl J Med 2023',
        'Harrison 21e: Pneumonia',
        GUIA,
      ],
    },
    // Derrame pleural
    derrame: {
      secs: [
        s('Definición y fisiología pleural', `<p>Entre la pleura visceral y la parietal hay normalmente unos mililitros de líquido que lubrican el roce. Ese líquido sale de los capilares de la pleura parietal y lo retiran sus linfáticos, que pueden aumentar mucho su drenaje. Hay <b>derrame pleural</b> cuando se produce más líquido del que los linfáticos alcanzan a sacar, o cuando los linfáticos se obstruyen (tumor, lesión del conducto torácico) y sale menos.</p>
<p>Todo el tema gira en una pregunta: <b>¿trasudado o exudado?</b> En el trasudado la pleura está sana y el problema son las presiones; en el exudado la pleura está enferma. La respuesta decide si basta tratar la causa o si hay que estudiar el líquido.</p>`),
        s('Causas: trasudado y exudado', `<p>El trasudado se forma cuando <b>sube la presión hidrostática</b> o <b>baja la oncótica</b>. En la insuficiencia cardiaca (IC) la sangre se represa, sube la presión capilar y sale agua casi sin proteínas. En la cirrosis y el síndrome nefrótico falta albúmina y la sangre ya no retiene el agua. Por eso suele ser bilateral. Causas: <b>IC, la causa número uno de todos los derrames</b>, cirrosis (hidrotórax hepático, derecho), síndrome nefrótico, enfermedad renal crónica, diálisis peritoneal, hipoalbuminemia y atelectasia.</p>
<p>El exudado se forma cuando la inflamación o el tumor <b>aumentan la permeabilidad</b>: por los poros sale agua con proteínas, células y deshidrogenasa láctica (DHL). Suele ser unilateral. Causas: <b>derrame paraneumónico, el exudado más común</b>; cáncer (pulmón, mama, linfoma), la causa número uno del <b>derrame masivo</b>; tuberculosis (TB), tromboembolia pulmonar (TEP), pancreatitis, lupus y artritis reumatoide (AR), trauma, después de cirugía cardiaca, hemotórax y quilotórax.</p>`),
        s('Cuadro clínico e imagen', `<p>Da disnea, dolor pleurítico y tos seca. El líquido separa el pulmón de la pared y la voz viaja mal por el agua: <b>matidez, vibraciones vocales disminuidas y murmullo vesicular abolido</b>. Al inicio puede oírse un frote pleural; si el derrame es enorme, la tráquea se desvía al lado contrario. En la consolidación las vibraciones aumentan: así se distinguen.</p>
<p>En la radiografía (RX) posteroanterior de pie, el <b>ángulo costofrénico se borra con más de 200 mL</b>; en decúbito lateral el líquido corre y se ve desde <b>50 mL</b>. El ultrasonido (USG) es el más sensible: separa líquido de engrosamiento, ve tabiques y guía la punción. La tomografía (TC) muestra la pleura y el pulmón de debajo.</p>`),
        s('Diagnóstico: toracocentesis y criterios de Light', `<p>Se punciona todo derrame nuevo de causa no clara con espesor <b>&gt;1 cm (10 mm)</b> en decúbito lateral o USG, y todo paraneumónico de ese tamaño. No se punciona el derrame <b>bilateral típico de IC</b> que responde al diurético; sí si es unilateral, con fiebre o dolor pleurítico, o si no responde. Según la Sociedad Británica de Tórax (BTS 2023), la punción se guía con USG.</p>
<p>Los criterios de Light dicen exudado si se cumple <b>al menos uno</b>:</p>
<ul><li>Proteínas pleura/suero <b>&gt;0.5</b>.</li><li>DHL pleura/suero <b>&gt;0.6</b>.</li><li>DHL pleural <b>&gt;2/3 del límite superior normal</b> de la sérica.</li></ul>
<p>Basta uno: con cociente de proteínas de 0.7 es exudado aunque la DHL no cumpla. La guía de la rotación añade que un colesterol pleural &gt;55 mg/dL sugiere exudado.</p>
<p>La trampa: Light es muy sensible para exudado y, si el paciente con IC ya recibió diurético, el agua sale del derrame antes que las proteínas y estas se concentran. Así, hasta <b>25 % de los trasudados por IC</b> parecen exudados. Se resuelve con el <b>gradiente de albúmina suero-pleura &gt;1.2 g/dL</b>, que indica trasudado, o con un fragmento N-terminal del péptido natriurético tipo B (NT-proBNP) alto, por lo general <b>&gt;1500 pg/mL</b>.</p>`),
        s('Pistas del líquido pleural', `<p>Una vez que es exudado, el líquido orienta la causa:</p>
<table class="mini"><tr><th>Hallazgo</th><th>Sugiere</th></tr>
<tr><td>Predominio de linfocitos</td><td>TB, cáncer, linfoma; también IC y quilotórax</td></tr>
<tr><td>Predominio de neutrófilos</td><td>Paraneumónico, TEP</td></tr>
<tr><td>pH &lt;7.2 y glucosa &lt;60 mg/dL</td><td>Empiema, AR, TB, cáncer, rotura esofágica</td></tr>
<tr><td>Glucosa muy baja con cultivo negativo</td><td>Derrame reumatoide</td></tr>
<tr><td><b>Adenosina desaminasa (ADA) &gt;40 U/L</b></td><td>TB</td></tr>
<tr><td>Amilasa alta</td><td>Pancreatitis o <b>rotura esofágica</b> (amilasa salival)</td></tr>
<tr><td><b>Triglicéridos &gt;110 mg/dL</b></td><td>Quilotórax</td></tr>
<tr><td><b>Hematocrito &gt;50 % del sérico</b></td><td>Hemotórax</td></tr></table>
<p>La guía de la rotación usa un corte de triglicéridos de 100 mg/dL. La citología detecta alrededor de 60 % de los derrames malignos; si es negativa y la sospecha sigue, se repite y se hace <b>biopsia pleural por toracoscopia</b>, que rinde más de 90 %.</p>`),
        s('Paraneumónico y empiema: clasificación y tratamiento', `<p>Las bacterias de la neumonía pasan al líquido y llegan neutrófilos. Bacterias y neutrófilos consumen la glucosa, que baja de <b>60 mg/dL</b>, y al quemarla sin oxígeno producen ácido láctico y CO<sub>2</sub>: el <b>pH cae debajo de 7.2</b>. La fibrina levanta tabiques y encierra el líquido; el antibiótico no limpia esa bolsa ácida, y hay que drenarla.</p>
<table class="mini"><tr><th>Tipo</th><th>Líquido</th><th>Manejo</th></tr>
<tr><td>No complicado</td><td>pH ≥7.2, glucosa ≥60 mg/dL, Gram y cultivo negativos, libre</td><td>Solo antibiótico</td></tr>
<tr><td>Complicado</td><td>pH &lt;7.2, glucosa &lt;60 mg/dL, tabicado o Gram/cultivo con bacterias; una DHL &gt;1000 U/L apoya, pero sola no basta</td><td>Antibiótico + sonda pleural</td></tr>
<tr><td>Empiema</td><td><b>Pus franco</b></td><td>Sonda; fibrinolíticos si está tabicado; cirugía si falla</td></tr></table>
<p>Basta uno de esos datos (no la DHL sola): un Gram con bacterias pide sonda aunque el pH sea de 7.31. La guía de la rotación todavía llama complicado al de <b>pH &lt;7 y glucosa &lt;40 mg/dL</b>; la BTS coloca sonda desde <b>pH &lt;7.2 o glucosa &lt;60 mg/dL</b>.</p>
<p>El antibiótico debe cubrir <b>anaerobios</b> (ampicilina-sulbactam, o cefalosporina + metronidazol); los aminoglucósidos se evitan. Si el empiema tabicado no drena, se instilan por la sonda <b>alteplasa (activador tisular del plasminógeno) + desoxirribonucleasa (DNasa)</b> juntas (MIST2): la alteplasa rompe la fibrina de los tabiques y la DNasa adelgaza el pus. Si falla: toracoscopia o decorticación.</p>`),
        s('Pleuritis tuberculosa y derrame maligno', `<p>En la pleuritis tuberculosa un foco subpleural se rompe y deja pasar muy pocos bacilos, pero la pleura responde con hipersensibilidad tardía: linfocitos T en masa, que con los macrófagos liberan ADA. Por eso es un <b>exudado linfocítico con ADA &gt;40 U/L</b> y cultivo del líquido poco sensible (positivo en menos de la mitad); la biopsia pleural con granulomas confirma. En zona endémica, con ese líquido se inicia el tratamiento de 4 fármacos sin esperar el cultivo.</p>
<p>El derrame maligno recurrente y sintomático se maneja con <b>catéter pleural tunelizado</b> o <b>pleurodesis con talco</b> (la doxiciclina es alternativa), que pega las dos pleuras. En cada punción evacuadora se sacan como máximo <b>1 a 1.5 L</b>, y se detiene si aparecen tos, dolor torácico o disnea; la guía de la rotación dice 400 a 500 mL, un límite más conservador.</p>`),
        s('Otros derrames, complicaciones y puntos clave', `<p>El hemotórax lleva sonda gruesa y <b>toracotomía</b> si drena <b>&gt;1.5 L de entrada o &gt;200 mL/h</b> sostenidos durante 2 a 4 horas. El quilotórax es líquido lechoso por lesión del conducto torácico (cirugía, trauma, linfoma): dieta con triglicéridos de cadena media, octreotida o ligadura. En el hidrotórax hepático la ascitis pasa por defectos del diafragma derecho. La <b>rotura esofágica</b> (Boerhaave) da amilasa alta y pH muy bajo tras vómito intenso: urgencia quirúrgica.</p>
<p>Sacar mucho líquido de golpe vuelve muy negativa la presión pleural: el pulmón colapsado se reexpande de un jalón y sus capilares dañados filtran. Es el <b>edema por reexpansión</b>, del mismo lado.</p>
<ul><li>IC: la causa más común de derrame (trasudado bilateral); neumonía: el exudado más común.</li>
<li>Light: 0.5, 0.6 y 2/3; un criterio basta para exudado.</li>
<li>IC con diurético y Light de exudado: gradiente de albúmina &gt;1.2 g/dL indica trasudado.</li>
<li>Paraneumónico con pH &lt;7.2, glucosa &lt;60 mg/dL, Gram o cultivo con bacterias, tabiques o pus: sonda.</li>
<li>Exudado linfocítico con ADA &gt;40 U/L: TB pleural.</li>
<li>No más de 1 a 1.5 L por punción: edema por reexpansión.</li></ul>`),
      ],
      refs: [
        'Light RW. Pleural effusion. N Engl J Med 2002',
        'Roberts ME, et al. British Thoracic Society Guideline for pleural disease. Thorax 2023',
        'Rahman NM, et al. Intrapleural tPA and DNase in pleural infection (MIST2). N Engl J Med 2011',
        'Harrison 21e: Disorders of the pleura',
        GUIA,
      ],
    },
    // Tuberculosis
    tb: {
      secs: [
        s('Definición y transmisión', `<p>La tuberculosis (TB) es la infección por <i>Mycobacterium tuberculosis</i>, un bacilo <b>aerobio estricto</b> y de crecimiento muy lento. Su pared, rica en ácidos micólicos, retiene el colorante tras lavarlo con ácido y alcohol: por eso es un <b>bacilo ácido-alcohol resistente</b> que se ve con la tinción de Ziehl-Neelsen. El crecimiento lento explica que el cultivo tarde semanas y que el tratamiento dure meses.</p>
<p>Se contagia por vía aérea: el enfermo con TB pulmonar tose <b>núcleos de gotitas</b> de 1 a 5 µm que quedan suspendidos en el aire; por eso se usan aislamiento aéreo y respirador N95. México sigue siendo zona endémica, y aquí la diabetes mellitus (DM), por lo común que es, es el factor de riesgo que más casos aporta.</p>`),
        s('Patogenia: primaria, latente y reactivación', `<p>En el alvéolo, los macrófagos se tragan al bacilo pero no lo matan. Llaman a los linfocitos T, que los activan con interferón gamma y factor de necrosis tumoral (TNF), y juntos levantan un muro: el granuloma. La infección queda dormida: es la TB latente.</p>
<p>La primaria es el primer contacto: deja un foco en los <b>lóbulos medio o inferiores</b>, donde entra más aire, y ese foco con su ganglio hiliar forma el <b>complejo de Ghon</b>; cuando se calcifica se llama complejo de Ranke. Casi siempre se controla, y sin virus de la inmunodeficiencia humana (VIH) solo <b>5 a 10 %</b> de los infectados se reactiva en la vida.</p>
<p>Si las defensas bajan, el muro se debilita y el bacilo despierta: es la reactivación. Aparece en los <b>segmentos apicales y posteriores de los lóbulos superiores</b> (y en el segmento superior de los inferiores), donde hay más oxígeno; el centro del granuloma se vuelve caseoso, se vacía y deja una caverna llena de bacilos que se abre al bronquio y contagia.</p><p>El mayor riesgo de reactivación es el <b>VIH</b>. También lo elevan mucho el trasplante, la silicosis y la enfermedad renal crónica en diálisis; la DM lo eleva menos, 2 a 3 veces, pero es el factor más frecuente. Completan la lista anti-TNF, esteroides, desnutrición y alcohol.</p>`),
        s('Cuadro clínico y formas extrapulmonares', `<p>Sospecha TB ante <b>tos de más de 2 a 3 semanas</b>, sobre todo con <b>fiebre vespertina, sudoración nocturna, pérdida de peso</b> y hemoptisis. La reactivación muestra cavidades apicales; la primaria, un infiltrado inferior con adenopatía hiliar en un contacto reciente. La miliar siembra micronódulos por la sangre.</p>
<ul><li><b>Ganglionar</b> (escrófula en el cuello): la extrapulmonar más común.</li>
<li>Pleural: exudado linfocítico con adenosina desaminasa (ADA) alta.</li>
<li>Meníngea: base del cráneo, pares craneales, líquido cefalorraquídeo con glucosa baja.</li>
<li><b>Mal de Pott</b>: vertebral, con giba y absceso frío. Renal: piuria estéril.</li>
<li>También pericárdica, intestinal (ileocecal) y suprarrenal.</li></ul>`),
        s('Diagnóstico', `<h4>Esputo</h4>
<p>Se piden <b>baciloscopia seriada (3 muestras)</b> con Ziehl-Neelsen, barata pero poco sensible; la prueba molecular <b>Xpert MTB/RIF</b>, una amplificación de ácidos nucleicos que da resultado en unas 2 horas y <b>detecta resistencia a rifampicina</b> (la Organización Mundial de la Salud, OMS, y la guía de la rotación la recomiendan como prueba inicial, en lugar de la baciloscopia o junto con ella).</p><p>El cultivo con antibiograma es el <b>estándar de oro</b> y tarda <b>2 a 6 semanas</b>: menos en medio líquido y más en el sólido de Löwenstein-Jensen. Si no expectora: esputo inducido, lavado broncoalveolar o, en niños, aspirado gástrico.</p>
<h4>Imagen y extrapulmonar</h4>
<p>La radiografía y la tomografía muestran cavidades apicales, árbol en gemación, adenopatías o patrón miliar. En la extrapulmonar, la <b>biopsia con granulomas caseificantes</b> más cultivo o reacción en cadena de la polimerasa confirma; en los líquidos pleural, peritoneal y pericárdico ayuda la ADA.</p>
<p>A <b>toda persona con TB se le pide prueba de VIH y glucosa</b>, y a todo paciente con VIH se le busca TB.</p>`),
        s('Tratamiento de la TB sensible', `<p>¿Por qué cuatro fármacos? En una caverna hay cientos de millones de bacilos y, por azar, cerca de <b>1 de cada millón ya es resistente</b> a isoniazida. La monoterapia mata a los sensibles y deja crecer a los resistentes; con cuatro juntos, un bacilo tendría que resistirlos todos a la vez.</p>
<ul><li><b>Fase intensiva, 2 meses</b>: rifampicina, isoniazida, pirazinamida y etambutol (<b>RIPE</b> o HRZE).</li>
<li><b>Fase de sostén, 4 meses</b>: rifampicina e isoniazida (RI).</li></ul>
<p>Siempre supervisado: la NOM-006-SSA2-2013 lo llama tratamiento acortado estrictamente supervisado (TAES). Se da <b>piridoxina</b> con la isoniazida si hay riesgo de neuropatía (DM, VIH, alcohol, desnutrición, embarazo); la guía de la rotación la da a todos. La OMS (2022) acepta además un régimen de 4 meses con rifapentina y moxifloxacino en mayores de 12 años.</p>
<p>Se alarga en la <b>meníngea, 9 a 12 meses con dexametasona</b> (que se retira en 6 a 8 semanas); en la ósea, 6 a 9 meses; en la <b>cavitada con cultivo positivo a los 2 meses, 9 meses</b>. En la pericárdica se valora esteroide.</p>`),
        s('Efectos adversos y hepatotoxicidad', `<table class="mini"><tr><th>Fármaco</th><th>Efecto que se pregunta</th></tr>
<tr><td>Isoniazida</td><td>Hepatitis, <b>neuropatía periférica</b> (aumenta la pérdida de vitamina B6), lupus inducido; inhibe el citocromo P450</td></tr>
<tr><td>Rifampicina</td><td><b>Orina y lágrimas naranjas</b>, hepatitis; induce el citocromo P450</td></tr>
<tr><td>Pirazinamida</td><td>La más hepatotóxica; <b>hiperuricemia y gota</b> (frena la excreción renal de ácido úrico)</td></tr>
<tr><td>Etambutol</td><td><b>Neuritis óptica</b>: baja agudeza visual y pérdida de colores rojo-verde</td></tr></table>
<p>Como la rifampicina acelera la destrucción de otros fármacos, <b>falla el anticonceptivo oral</b> (se usa dispositivo de cobre o barrera), baja el efecto de la warfarina y de varios antirretrovirales: el bictegravir no se combina con ella (se usa <b>dolutegravir 50 mg cada 12 horas</b>), y con inhibidores de proteasa se cambia la rifampicina por rifabutina.</p>
<p>Si sube la alanina aminotransferasa (ALT), los hepatotóxicos se suspenden con <b>ALT ≥5 veces el límite sin síntomas</b> o <b>≥3 veces con síntomas</b> o ictericia; por debajo se sigue con vigilancia estrecha. Al normalizarse se <b>reintroducen uno por uno</b>, primero rifampicina y luego isoniazida.</p>`),
        s('TB resistente y TB con VIH', `<p>La resistente se nombra por lo que falla: resistente a rifampicina (RR); <b>multirresistente (MDR)</b> si fallan rifampicina e isoniazida; pre-XDR si además falla una fluoroquinolona, y extensamente resistente (XDR) si también falla bedaquilina o linezolid. Un Xpert con resistencia a rifampicina sugiere MDR. La OMS recomienda hoy el régimen oral <b>BPaLM</b> (bedaquilina, pretomanid, linezolid ± moxifloxacino) por 6 meses; la guía de la rotación aún menciona inyectables (amikacina, estreptomicina).</p>
<p>Con VIH se empieza el antifímico y el <b>tratamiento antirretroviral en las primeras 2 semanas</b> (OMS, con cualquier CD4; las guías de EUA: 2 semanas si CD4 &lt;50 células/µL y hasta 8 si es mayor). En la <b>meníngea se espera 4 a 8 semanas</b>, porque el síndrome inflamatorio de reconstitución inmune puede ser grave.</p>`),
        s('TB latente: tamizaje y tratamiento', `<p>Se tamiza a contactos, VIH, candidatos a anti-TNF o trasplante, diálisis, silicosis, personal de salud y migrantes de zonas endémicas. La tuberculina (derivado proteico purificado, PPD) y el ensayo de liberación de interferón gamma (IGRA) miden la memoria de los linfocitos T, no cuentan bacilos. La BCG (bacilo de Calmette-Guérin) da tuberculina positiva pero no IGRA, por eso el <b>IGRA se prefiere en vacunados</b>.</p>
<table class="mini"><tr><th>Induración</th><th>Positiva en</th></tr>
<tr><td><b>≥5 mm</b></td><td>VIH, contactos de un caso, inmunosuprimidos, fibrosis en la radiografía</td></tr>
<tr><td><b>≥10 mm</b></td><td>DM, enfermedad renal crónica, personal de salud, migrantes, drogas intravenosas, niños &lt;4 años</td></tr>
<tr><td><b>≥15 mm</b></td><td>Cualquier persona sin riesgo</td></tr></table>
<p>La guía de la rotación incluye en 10 mm a los menores de 5 años. Ninguna prueba distingue latente de activa: <b>siempre radiografía de tórax</b> (y esputo si hay síntomas). Si es normal y no hay síntomas, se trata la latente.</p><p>Se prefieren los esquemas cortos con rifamicina (guía 2020 de los Centros para el Control y la Prevención de Enfermedades de EUA, CDC): <b>3HP</b> (isoniazida + rifapentina semanal, 3 meses), <b>4R</b> (rifampicina, 4 meses) o 3HR (isoniazida + rifampicina diarias, 3 meses); la alternativa es isoniazida 6 a 9 meses con piridoxina. Antes de un anti-TNF se trata y este se inicia tras al menos 1 mes.</p>`),
        s('Prevención y puntos clave', `<p>La <b>BCG</b> protege a los niños de las formas graves (meníngea y miliar), pero protege poco y de forma variable contra la TB pulmonar del adulto (no evita la infección), y está contraindicada en inmunosuprimidos. A cada caso se le estudian sus contactos.</p>
<ul><li>Tos &gt;2–3 semanas con fiebre vespertina, sudoración y pérdida de peso: baciloscopia, Xpert y cultivo.</li>
<li>Primaria en lóbulos medio e inferiores (Ghon); reactivación apical cavitada.</li>
<li>TB sensible: 2 meses de RIPE + 4 de RI, supervisado.</li>
<li>Isoniazida: nervios (B6). Rifampicina: naranja e interacciones. Pirazinamida: gota. Etambutol: ojos.</li>
<li>PPD o IGRA positivo: radiografía antes de tratar como latente; la isoniazida sola en una activa crea resistencia.</li>
<li>Toda TB: prueba de VIH y glucosa; con VIH, antirretrovirales en 2 semanas (meníngea, 4 a 8).</li></ul>`),
      ],
      refs: [
        'WHO consolidated guidelines on tuberculosis. Module 4: Treatment, 2022',
        'Nahid P, et al. ATS/CDC/IDSA guidelines: treatment of drug-susceptible tuberculosis. Clin Infect Dis 2016',
        'Sterling TR, et al. Guidelines for the treatment of latent tuberculosis infection (NTCA/CDC). MMWR 2020',
        'NOM-006-SSA2-2013, Para la prevención y control de la tuberculosis',
        GUIA,
      ],
    },
  },
};
