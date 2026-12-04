// “Entiéndelo desde cero” · Gastroenterología (grupo 2b): SII, EII, cáncer colorrectal y enfermedad diverticular.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una sola analogía por tema: alarma de humo demasiado sensible (sii) · manguera atacada por sus propios guardias (eii) ·
// bulto que crece despacio dentro de una tubería (ccr) · manguera a presión que hace burbujas en sus puntos débiles (diverticular).
export default {
  facil: {
    sii: { title: 'Síndrome de intestino irritable desde cero', intro: 'Piensa en una alarma de humo demasiado sensible. Al terminar vas a poder diagnosticar el SII con criterios, reconocer cuándo no es SII y elegir el tratamiento según el subtipo.',
      steps: [
        { h: '1. Una alarma demasiado sensible', html: `
<p>Imagina una casa con una <b>alarma de humo muy sensible</b>: suena con el vapor de la regadera o con un pan tostado. No hay incendio, pero el ruido es real y molesta.</p>
<p>Eso es el <b>síndrome de intestino irritable (SII)</b>. El intestino, la casa, está <b>sano por dentro</b>: no hay úlceras, tumores ni inflamación que se vean. Lo que falla es la <b>alarma</b>, es decir, los nervios del intestino y la forma en que el cerebro interpreta sus señales. Por eso hoy se llama <b>trastorno de la interacción intestino-cerebro</b>.</p>
<p>El dolor es <b>real</b>, no es imaginado. Pero como no hay incendio, el diagnóstico no se hace buscando fuego en todos los cuartos: se hace reconociendo el <b>patrón de la alarma</b> y revisando que no haya señales de fuego de verdad.</p>`,
          check: { q: 'Una paciente con SII te pregunta si su dolor es inventado, porque sus estudios salieron normales. ¿Qué le explicas?', opts: ['Es inventado: los estudios normales lo prueban', 'Es real: tiene una inflamación escondida', 'Es real: sus nervios amplifican señales normales'], a: 2, why: 'En el SII no hay lesión que se vea, pero los nervios del intestino y el cerebro amplifican señales normales. Es una alarma que suena de más, no un incendio escondido ni un invento.' } },
        { h: '2. Por qué suena de más', html: `
<p>Hay varias piezas, y casi siempre se suman:</p>
<ul><li><b>Hipersensibilidad visceral</b>, la pieza central: el intestino duele con una distensión que a otra persona no le molestaría. La alarma tiene el umbral muy bajo.</li>
<li><b>Ritmo alterado</b>: los mismos nervios mueven el intestino. Si va <b>rápido</b>, hay diarrea; si va <b>lento</b>, estreñimiento.</li>
<li><b>Más “humo”</b>: ciertos azúcares que se absorben mal, los <b>FODMAP</b> (cebolla, ajo, frijoles, lácteos, algunas frutas), llegan al colon, las bacterias los fermentan y producen <b>gas y agua</b>. Esa distensión dispara la alarma.</li>
<li><b>Después de una infección</b>: cerca de <b>10%</b> de quienes tienen una gastroenteritis bacteriana quedan con SII.</li>
<li><b>Estrés, ansiedad y depresión</b> le suben el volumen a la alarma.</li></ul>`,
          check: { q: 'Paciente con SII que empeora cada vez que come mucha cebolla y frijoles. ¿Qué está pasando?', opts: ['Fermentan en el colon, hacen gas y lo distienden', 'Le causan una alergia en la pared del colon', 'Le inflaman la mucosa hasta hacerla sangrar'], a: 0, why: 'Son FODMAP: se absorben mal, las bacterias los fermentan y el gas distiende un intestino que duele con poco. No es alergia ni daño de la mucosa.' } },
        { h: '3. El patrón de la alarma: Roma IV', html: `
<p>Como no hay lesión, el SII se diagnostica por su <b>patrón</b>, con los <b>criterios de Roma IV</b>:</p>
<ul><li><b>Dolor abdominal</b> en promedio <b>al menos 1 día por semana</b> en los últimos <b>3 meses</b>, que empezó hace al menos <b>6 meses</b>.</li>
<li>Con <b>2 o más</b> de estas 3: se relaciona con <b>evacuar</b> (mejora o empeora), cambia la <b>frecuencia</b> de las evacuaciones, cambia la <b>forma</b> de las heces.</li></ul>
<p>Tiene lógica: el dolor nace del intestino que se mueve y se distiende, por eso va de la mano con las evacuaciones. La <b>distensión</b> es muy común pero <b>no es criterio</b>, y sin dolor no es SII.</p>
<p>El subtipo se elige con la <b>escala de Bristol</b>, unos dibujos de la forma de las heces: <b>SII-E</b> (estreñimiento), <b>SII-D</b> (diarrea) o <b>SII-M</b> (mixto). Importa porque cambia el tratamiento.</p>
<p class="small muted">Mnemotecnia: “1 día, 3 meses, 6 meses, 2 de 3”.</p>`,
          check: { q: 'Mujer de 28 años con distensión y heces sueltas desde hace un año, pero sin dolor. ¿Cumple Roma IV?', opts: ['Sí, porque la distensión cuenta como criterio', 'No, porque Roma IV exige dolor abdominal', 'Sí, porque lleva más de 6 meses así'], a: 1, why: 'Roma IV pide dolor recurrente; la distensión lo acompaña mucho pero no basta. Sin dolor se piensa en otro trastorno, como la diarrea funcional.' } },
        { h: '4. Cuándo sí hay incendio: datos de alarma', html: `
<p>Antes de decir “es solo la alarma”, busca señales de <b>fuego de verdad</b>. Son los <b>datos de alarma</b>, y cada uno apunta a una lesión que el SII no explica:</p>
<ul><li><b>Inicio después de los 45–50 años</b>: es la edad del cáncer colorrectal.</li>
<li><b>Sangrado rectal</b> o <b>anemia ferropénica</b>: algo en la pared está perdiendo sangre.</li>
<li><b>Pérdida de peso</b>, <b>fiebre</b> o <b>síntomas que la despiertan</b> de noche: una alarma sensible no adelgaza ni despierta; una inflamación o un tumor sí.</li>
<li><b>Familiar</b> con cáncer colorrectal, enfermedad inflamatoria intestinal (EII) o enfermedad celiaca.</li></ul>
<p>Con datos de alarma: <b>colonoscopia</b>. Sin ellos, el diagnóstico es <b>positivo</b> y con pocos estudios. Si hay diarrea (SII-D o SII-M), pide <b>serología de celiaca</b>, <b>PCR</b> y <b>calprotectina fecal</b>, una proteína de los neutrófilos que aparece en las heces cuando el intestino está inflamado.</p>`,
          check: { q: 'Hombre de 58 años con “colon irritable” nuevo: dolor, cambio del hábito intestinal y anemia con ferritina baja. ¿Qué haces?', opts: ['Colonoscopia antes de pensar en SII', 'Dieta baja en FODMAP y cita en 2 meses', 'Amitriptilina en dosis baja en la noche'], a: 0, why: 'La edad y la anemia ferropénica son datos de alarma: sugieren una lesión que sangra, como un cáncer de colon. Primero se busca el incendio.' } },
        { h: '5. Tratamiento: bajar el volumen y hacer menos humo', html: `
<p>Cada tratamiento ataca una pieza del mecanismo:</p>
<ul><li><b>Para todas</b>: explicarle qué tiene (entenderlo ya baja el volumen), ejercicio y una buena relación médico-paciente.</li>
<li><b>Menos humo</b>: dieta <b>baja en FODMAP</b> (quitar y luego reintroducir) y <b>fibra soluble</b> (psyllium), que forma un gel y suaviza las heces. El <b>salvado</b> (fibra insoluble) no: suele distender más.</li>
<li><b>Bajar el volumen</b>: <b>antiespasmódicos</b> (hioscina, aceite de menta) y <b>amitriptilina en dosis baja</b>, que reduce el dolor y además frena el intestino: ideal en <b>SII-D</b>. La terapia cognitivo-conductual y la hipnoterapia trabajan el mismo eje.</li>
<li><b>SII-E</b>: polietilenglicol (ayuda a evacuar, no quita el dolor) o <b>linaclotida</b> (mete agua al intestino y baja el dolor).</li>
<li><b>SII-D</b>: loperamida (frena la diarrea, no el dolor) o <b>rifaximina</b>, un antibiótico que no se absorbe y ajusta las bacterias.</li></ul>`,
          check: { q: 'Paciente con SII-D que tiene dolor casi diario. ¿Qué fármaco le ayuda con las dos cosas a la vez?', opts: ['Loperamida antes de comer', 'Polietilenglicol diario', 'Amitriptilina en dosis baja'], a: 2, why: 'La amitriptilina baja la percepción del dolor y, por su efecto anticolinérgico, frena el tránsito. La loperamida no quita el dolor y el polietilenglicol es para el estreñimiento.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>SII = <b>Roma IV</b>: dolor <b>≥1 día por semana</b>, últimos 3 meses, inicio hace 6, y 2 de 3 (evacuación, frecuencia, forma). Diagnóstico <b>positivo</b>, no de exclusión.</li>
<li>SII con diarrea → <b>serología de celiaca</b>, <b>calprotectina fecal</b> y PCR. Con datos de alarma → <b>colonoscopia</b>.</li>
<li>Diarrea nocturna, pérdida de peso o calprotectina alta → no es SII: piensa en <b>EII</b> y pide ileocolonoscopia.</li>
<li>Para todas: educación, ejercicio, <b>fibra soluble</b> y dieta <b>baja en FODMAP</b>. Dolor → antiespasmódico o <b>amitriptilina</b> en dosis baja.</li></ul>
<p><b>Trampa clásica</b>: mujer de 58 años con “colon irritable” nuevo y anemia ferropénica. No es SII: es <b>colonoscopia</b>.</p>`,
          check: { q: 'Mujer de 25 años con SII-D: ahora la diarrea la despierta de noche y bajó 5 kg. ¿Qué sigue?', opts: ['Subir la dosis de loperamida', 'Calprotectina e ileocolonoscopia', 'Agregar rifaximina por 14 días'], a: 1, why: 'Despertar por diarrea y bajar de peso no lo explica una alarma sensible: sugieren inflamación real, como una EII. Se busca con calprotectina e ileocolonoscopia.' } }
      ] },

    eii: { title: 'Enfermedad inflamatoria intestinal desde cero', intro: 'Piensa en una manguera atacada por sus propios guardias. Al terminar vas a distinguir Crohn de CUCI, saber qué estudios pedir y reconocer la colitis grave que no puede esperar.',
      steps: [
        { h: '1. Una manguera atacada por sus propios guardias', html: `
<p>Imagina el intestino como una <b>manguera</b> por la que pasan comida y millones de bacterias. Sus <b>guardias</b>, el sistema inmune, deben vigilar sin atacar a esas bacterias vecinas.</p>
<p>En la <b>enfermedad inflamatoria intestinal (EII)</b>, en una persona con genes que la predisponen, los guardias pierden la calma y <b>atacan la propia manguera</b>. Es crónica y va en brotes. Hay dos maneras de atacar:</p>
<ul><li><b>Enfermedad de Crohn</b>: los guardias hacen <b>agujeros salteados</b> que <b>atraviesan toda la pared</b>, en cualquier tramo de la boca al ano.</li>
<li><b>Colitis ulcerosa (CUCI)</b>: los guardias <b>raspan solo el forro interno</b> (la mucosa), siempre empezando en la <b>salida, el recto</b>, y subiendo <b>sin saltarse</b> tramos. Se queda en el colon.</li></ul>
<p>Casi todo lo demás sale de esas dos frases.</p>`,
          check: { q: 'Un paciente tiene lesiones en el íleon y en el colon, con tramos sanos entre ellas. ¿Qué patrón es?', opts: ['CUCI, porque afecta el colon', 'Crohn, porque salta tramos sanos', 'Ninguno: la EII siempre es continua'], a: 1, why: 'La CUCI empieza en el recto, avanza sin saltarse y se queda en el colon. Las lesiones salteadas que alcanzan el íleon son del Crohn.' } },
        { h: '2. Qué tan hondo y dónde: lo que se ve', html: `
<p>La profundidad del ataque explica lo que se ve en la colonoscopia y en la biopsia:</p>
<ul><li><b>Crohn</b> (toda la pared, en parches): el sitio más común es el <b>íleon terminal</b>, el final del intestino delgado. Se ven <b>úlceras aftosas</b> (pequeñas y superficiales) y mucosa en <b>empedrado</b> (úlceras profundas con islas de mucosa sana). La biopsia muestra <b>granulomas no caseificantes</b>, nidos de células inflamatorias. El recto a menudo se respeta.</li>
<li><b>CUCI</b> (solo el forro, continua): mucosa roja, sin el dibujo de sus vasos, <b>friable</b> (sangra al tocarla) y con <b>pseudopólipos</b>. Si es crónica, en la radiografía el colon pierde sus pliegues: “<b>tubo de plomo</b>”. La biopsia muestra <b>abscesos de criptas</b>, pus en las glándulas de la mucosa.</li></ul>
<p>Un dato raro pero preguntado: el <b>tabaco empeora el Crohn</b> y en cambio <b>protege de la CUCI</b>.</p>`,
          check: { q: 'Biopsia de íleon terminal con granulomas no caseificantes en un joven con dolor abdominal crónico. ¿Qué esperas en la endoscopia?', opts: ['Mucosa continua y friable desde el recto', 'Pseudopólipos en todo el colon izquierdo', 'Úlceras profundas en empedrado, salteadas'], a: 2, why: 'Íleon y granulomas apuntan a Crohn, que daña toda la pared en parches: úlceras profundas con islas de mucosa sana. La mucosa continua y friable desde el recto es de la CUCI.' } },
        { h: '3. Qué siente el paciente y por qué', html: `
<ul><li><b>CUCI</b>: el forro raspado <b>sangra</b> y el recto inflamado se siente siempre lleno: <b>diarrea con sangre</b>, <b>urgencia</b> y <b>tenesmo</b> (ganas de evacuar sin que salga nada).</li>
<li><b>Crohn</b>: el íleon inflamado duele en la <b>fosa iliaca derecha</b> y absorbe mal: <b>pérdida de peso</b> y falta de <b>B12</b> y de sales biliares, que se absorben justo ahí. Como el agujero atraviesa la pared, aparecen <b>fístulas</b> (túneles hacia otro órgano o la piel), <b>abscesos</b>, <b>estenosis</b> (cicatriz que estrecha) y enfermedad <b>perianal</b>.</li>
<li>Los guardias también atacan <b>fuera del intestino</b>. Siguen a los brotes: <b>artritis periférica</b>, <b>eritema nodoso</b>, aftas, epiescleritis. Van por su cuenta: espondilitis, uveítis, <b>pioderma gangrenoso</b> y la <b>colangitis esclerosante primaria</b>, una inflamación de los conductos biliares, sobre todo en la CUCI.</li></ul>`,
          check: { q: 'Paciente con Crohn al que le quitaron el íleon terminal hace 2 años. Ahora tiene anemia macrocítica. ¿Por qué?', opts: ['Perdió el sitio donde se absorbe la B12', 'Sangra poco a poco por una fístula', 'Es anemia de la inflamación crónica'], a: 0, why: 'La B12 se absorbe en el íleon terminal; sin él, falta B12 y los eritrocitos salen grandes. Un sangrado crónico da eritrocitos pequeños por falta de hierro, y la inflamación da eritrocitos normales o pequeños.' } },
        { h: '4. Los estudios: ver la manguera y descartar intrusos', html: `
<ul><li><b>Colonoscopia con ileoscopia y biopsias</b>: es el estudio que confirma. Se entra hasta el íleon porque ahí vive el Crohn.</li>
<li><b>TC o RM enterografía</b>: muestran el intestino delgado que el colonoscopio no alcanza, y las fístulas y abscesos del Crohn.</li>
<li><b>Calprotectina fecal</b>: una proteína de los neutrófilos en las heces. Alta = hay guardias peleando en la pared. Separa la EII del SII y sirve para seguir los brotes.</li>
<li>En sangre: <b>anemia</b> (por sangrado e inflamación), <b>PCR y VSG</b> altas, <b>albúmina</b> baja.</li></ul>
<p>Regla de oro: en <b>todo brote</b> descarta una infección antes de subir la inmunosupresión, sobre todo <b><i>Clostridioides difficile</i></b> (y citomegalovirus si no responde). Un intruso se parece a un brote, y frenar más a los guardias lo empeora.</p>`,
          check: { q: 'Paciente con CUCI conocida llega con un brote nuevo de diarrea con sangre. Antes de subirle la inmunosupresión, ¿qué haces?', opts: ['Pedir anticuerpos p-ANCA', 'Hacer colonoscopia completa urgente', 'Buscar C. difficile en heces'], a: 2, why: 'Una infección por C. difficile imita un brote y empeora si se inmunosuprime más. Los p-ANCA no miden actividad, y una colonoscopia completa en pleno brote es riesgosa y no responde la pregunta.' } },
        { h: '5. Tratamiento: calmar a los guardias', html: `
<p>La idea: <b>apagar el brote</b> (inducir la remisión) y después <b>mantener</b> a los guardias tranquilos.</p>
<ul><li><b>Mesalazina (5-ASA)</b>: antiinflamatorio que actúa <b>en el forro</b>, por contacto. Por eso sirve en la <b>CUCI leve-moderada</b>, oral más rectal (supositorio si solo es el recto, enema si llega al colon izquierdo). En Crohn casi no sirve.</li>
<li><b>Esteroides</b>: calman a todos los guardias rápido. Solo para <b>apagar el brote</b>, <b>nunca de mantenimiento</b>.</li>
<li><b>Mantenimiento</b> en moderada-grave: azatioprina y <b>biológicos</b>, anticuerpos que bloquean una señal concreta de los guardias: <b>anti-TNF</b> (infliximab, adalimumab), vedolizumab, ustekinumab. En Crohn moderado-grave se empiezan <b>temprano</b>.</li>
<li>Antes de un biológico: busca <b>TB latente</b> (IGRA o PPD) y hepatitis B.</li>
<li><b>Cirugía</b>: quitar colon y recto (<b>proctocolectomía</b>) <b>cura la CUCI</b>. En Crohn no cura, porque puede volver en cualquier tramo.</li></ul>`,
          check: { q: 'Paciente con Crohn que va a iniciar infliximab. ¿Qué estudio pides antes?', opts: ['Colonoscopia de control completa', 'IGRA o PPD para TB latente', 'Anticuerpos ASCA y p-ANCA'], a: 1, why: 'El TNF es la señal que mantiene encerrada a la tuberculosis en sus granulomas; al bloquearlo, una TB latente puede despertar. Por eso se busca y se trata antes.' } },
        { h: '6. La urgencia: colitis grave y megacolon tóxico', html: `
<p>Cuando el ataque es muy intenso, la CUCI se vuelve urgencia. Es <b>colitis grave</b> (criterios de <b>Truelove y Witts</b>) si hay <b>6 o más evacuaciones con sangre al día</b> y al menos uno: <b>FC mayor de 90</b>, <b>temperatura mayor de 37.8 °C</b>, <b>Hb menor de 10.5</b> o <b>VSG mayor de 30</b>.</p>
<ul><li>Hospitalizar, <b>metilprednisolona IV</b>, <b>profilaxis de trombosis</b> (la inflamación hace la sangre más coagulable) y descartar <i>C. difficile</i> y CMV.</li>
<li>Sin respuesta al <b>día 3</b>: <b>infliximab o ciclosporina</b>. Si falla, perfora o se dilata: <b>colectomía</b>.</li></ul>
<p>El <b>megacolon tóxico</b> es la manguera tan inflamada que pierde su fuerza y se <b>dilata</b>: colon transverso <b>mayor de 6 cm</b> con paciente tóxico (fiebre, taquicardia). Ayuno, sonda, esteroide IV y antibiótico. Prohibidos los <b>opioides y antidiarreicos</b>: paralizan más el colon y lo dilatan.</p>`,
          check: { q: 'Mujer con CUCI: 8 evacuaciones con sangre al día, FC 110 y Hb 9.8. ¿Cuál es el manejo inicial?', opts: ['Hospitalizar y metilprednisolona IV', 'Mesalazina oral a dosis alta en casa', 'Loperamida y control en una semana'], a: 0, why: 'Seis o más evacuaciones con sangre más taquicardia y anemia es colitis grave: esteroide IV hospitalizada. La loperamida puede precipitar un megacolon tóxico.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Joven con dolor en FID, pérdida de peso, fístula perianal, empedrado y <b>granulomas</b> → <b>Crohn</b>.</li>
<li>Diarrea con sangre, continua desde el <b>recto</b>, abscesos de criptas → <b>CUCI</b>.</li>
<li>CUCI con <b>fosfatasa alcalina alta</b> → <b>colangitis esclerosante primaria</b>: colangiorresonancia.</li>
<li>CUCI leve-moderada → <b>mesalazina</b> oral + rectal. CUCI grave → <b>metilprednisolona IV</b>.</li>
<li>Antes de un anti-TNF → <b>IGRA o PPD</b>. Vigilancia de cáncer: colonoscopia desde los <b>8 años</b> de colitis que pasa del recto (con colangitis esclerosante, desde el diagnóstico y cada año).</li></ul>
<p><b>Trampa clásica</b>: subir la inmunosupresión en un brote sin descartar <i>C. difficile</i>, o dejar esteroides como mantenimiento.</p>`,
          check: { q: 'Hombre de 30 años con CUCI tiene comezón y fosfatasa alcalina 3 veces lo normal. ¿Qué estudio pides?', opts: ['Anticuerpos antimitocondriales', 'Biopsia de hígado de entrada', 'Colangiorresonancia (CPRM)'], a: 2, why: 'FA alta en un paciente con CUCI sugiere colangitis esclerosante primaria: conductos biliares con estrecheces que se ven en la colangiorresonancia. Los antimitocondriales son de otra enfermedad, la colangitis biliar primaria.' } }
      ] },

    ccr: { title: 'Cáncer colorrectal desde cero', intro: 'Piensa en un bulto que crece despacio dentro de una tubería. Al terminar vas a saber por qué el colon derecho sangra y el izquierdo obstruye, cómo se trata cada etapa y a quién tamizar y desde cuándo.',
      steps: [
        { h: '1. Un bulto que crece despacio en una tubería', html: `
<p>Imagina el colon como una <b>tubería</b> larga. En su pared interna a veces sale un <b>bultito</b>: un <b>pólipo</b>. El más importante es el <b>adenoma</b>: un pólipo de células que ya crecen desordenadas (displasia), aunque todavía no invaden.</p>
<p>Con los años ese bultito acumula más errores (la secuencia clásica es <b>APC → KRAS → p53</b>) y puede volverse <b>cáncer</b>. Ese camino suele tardar <b>años</b>, muchas veces cerca de una década.</p>
<p>Esa lentitud es la clave del tema: si revisas la tubería con una cámara (la <b>colonoscopia</b>) y <b>quitas los bultitos</b> antes de que se vuelvan cáncer, lo <b>previenes</b>. Por eso existe el <b>tamizaje</b>: buscar en personas sin síntomas.</p>
<p>Los pólipos más peligrosos son los <b>grandes (más de 1 cm)</b>, los <b>vellosos</b> y los que ya tienen <b>displasia de alto grado</b>.</p>`,
          check: { q: 'A un hombre de 50 años le quitan un adenoma de 2 cm en su colonoscopia de tamizaje. ¿Qué se logró?', opts: ['Cortar la secuencia antes del cáncer', 'Curar un cáncer que ya era invasor', 'Nada: los adenomas no se malignizan'], a: 0, why: 'El adenoma es el paso previo al cáncer. Quitarlo interrumpe la secuencia de años que lo convertiría en cáncer: eso es prevención, no tratamiento.' } },
        { h: '2. Quién tiene más bultos: riesgo y genes', html: `
<ul><li><b>Riesgo común</b>: edad (sube después de los 45–50), adenomas previos, familiar con CCR, <b>EII</b> de años, carne roja o procesada, poca fibra, obesidad, tabaco, alcohol y diabetes.</li>
<li><b>Síndrome de Lynch</b>: falla el <b>equipo que corrige los errores de copia del ADN</b> (genes de reparación MLH1, MSH2, MSH6, PMS2). Hay pocos bultos, pero se vuelven cáncer <b>más rápido</b>: colon <b>derecho</b>, en <b>jóvenes</b>, y también <b>endometrio</b>, ovario, estómago y vías urinarias. Pista: criterios de Ámsterdam <b>3-2-1</b> (3 familiares, 2 generaciones, 1 menor de 50 años).</li>
<li><b>Poliposis adenomatosa familiar (PAF)</b>: mutación de <b>APC</b>; la tubería se llena de <b>cientos a miles</b> de pólipos. El cáncer llega casi en el <b>100% hacia los 40 años</b>, así que se quita el colon de forma preventiva.</li></ul>
<p class="small muted">Si un hemocultivo crece <i>Streptococcus gallolyticus</i> (antes <i>bovis</i>), pide colonoscopia: se asocia a tumores de colon.</p>`,
          check: { q: 'Mujer de 38 años con cáncer de colon derecho; su madre tuvo cáncer de endometrio a los 45 y su abuelo, de colon. ¿Qué sospechas?', opts: ['Poliposis adenomatosa familiar', 'Cáncer esporádico por la edad', 'Síndrome de Lynch hereditario'], a: 2, why: 'Colon derecho en una joven, con cáncer de colon y de endometrio en varias generaciones, es el patrón de Lynch: falla la reparación del ADN. En la PAF verías cientos de pólipos.' } },
        { h: '3. Qué siente: el lado de la tubería importa', html: `
<p>Los síntomas dependen de <b>en qué parte de la tubería</b> está el bulto:</p>
<ul><li><b>Colon derecho</b>: tubo <b>ancho</b> y heces todavía <b>líquidas</b>. El tumor crece sin tapar el paso, pero <b>sangra poco a poco</b> sin que se vea: <b>anemia ferropénica</b>, cansancio, a veces una masa. Es el cáncer silencioso.</li>
<li><b>Colon izquierdo</b>: tubo más <b>estrecho</b> y heces ya <b>sólidas</b>. El tumor rodea la pared y la cierra: <b>cambio del hábito intestinal</b>, <b>heces delgadas</b>, sangre visible y hasta <b>obstrucción</b>. En el estudio con contraste se ve como “<b>corazón de manzana</b>”.</li>
<li><b>Recto</b>: sangre roja, <b>tenesmo</b> (ganas de evacuar sin lograr vaciar) y dolor.</li></ul>
<p class="small muted">Mnemotecnia: <b>derecho sangra, izquierdo obstruye</b>.</p>`,
          check: { q: 'Hombre de 70 años, cansado, con Hb 9, VCM 72 y ferritina baja. No ha visto sangre. ¿Dónde sospechas el tumor?', opts: ['En el colon izquierdo', 'En el colon derecho', 'En el recto bajo'], a: 1, why: 'En el colon derecho, ancho y con heces líquidas, el tumor no obstruye y sangra sin que se vea: da anemia ferropénica. El izquierdo y el recto dan obstrucción o sangre visible.' } },
        { h: '4. Confirmar y ver hasta dónde llegó', html: `
<ul><li><b>Colonoscopia con biopsia</b>: confirma. Debe ser <b>completa</b>, porque puede haber otro tumor en otro tramo al mismo tiempo.</li>
<li><b>TC de tórax, abdomen y pelvis</b>: busca si el cáncer salió de la tubería. La sangre del colon drena por la <b>vena porta</b> directo al hígado, por eso el <b>hígado</b> es el sitio <b>número 1</b> de metástasis. En el recto se agrega <b>RM de pelvis</b>.</li>
<li><b>CEA</b> (antígeno carcinoembrionario): se mide <b>al inicio</b> como referencia, para luego vigilar si el cáncer regresa. <b>No sirve</b> para tamizar ni para diagnosticar: puede ser normal con cáncer y alto sin él, por ejemplo en fumadores.</li></ul>
<p>Etapas (TNM), lo esencial: <b>I</b> = no pasa la capa muscular; <b>II</b> = atraviesa la pared, pero <b>sin ganglios</b>; <b>III</b> = ya hay <b>ganglios</b> con cáncer; <b>IV</b> = <b>metástasis</b> a distancia.</p>`,
          check: { q: 'A un paciente con cáncer de colon le midieron CEA antes de operarlo. ¿Para qué sirve ese valor?', opts: ['Para confirmar que es cáncer', 'Para decidir si necesita colonoscopia', 'Para vigilar si el cáncer regresa'], a: 2, why: 'El CEA basal es la referencia: si después de la cirugía vuelve a subir, sugiere recurrencia. No sirve para diagnosticar ni para tamizar porque falla en ambos sentidos.' } },
        { h: '5. Tratamiento: quitar el tramo y limpiar lo que escapó', html: `
<ul><li><b>Colon</b>: se <b>quita el tramo</b> de tubería con el tumor y sus ganglios (al menos <b>12 ganglios</b>, para estadificar bien).</li>
<li>Si había <b>ganglios positivos (etapa III)</b>, pueden quedar células sueltas que no se ven: <b>quimioterapia adyuvante</b> (después de la cirugía) con <b>FOLFOX o CAPOX</b>. También en algunas etapas II de alto riesgo.</li>
<li><b>Recto</b> (etapa II–III): primero <b>quimiorradioterapia neoadyuvante</b> (antes de operar, para encoger el tumor y que no regrese en la pelvis) y luego <b>resección mesorrectal total</b>: quitar el recto junto con la grasa y los ganglios que lo rodean.</li>
<li><b>Metástasis</b> en hígado o pulmón que se pueden quitar: cirugía con intención de <b>curar</b>.</li>
<li>Enfermedad avanzada: quimioterapia más un fármaco dirigido. El <b>cetuximab</b> (anti-EGFR) solo sirve si el gen <b>RAS no está mutado</b>. Si el tumor tiene <b>inestabilidad de microsatélites alta</b> (falla la reparación del ADN, como en Lynch o en algunos esporádicos), responde a <b>inmunoterapia</b>.</li></ul>`,
          check: { q: 'Le resecan un cáncer de sigmoides: 3 de 15 ganglios tienen cáncer y la TC no muestra metástasis. ¿Qué sigue?', opts: ['Quimioterapia adyuvante FOLFOX o CAPOX', 'Solo vigilancia con CEA y TC', 'Radioterapia a la pelvis por 5 semanas'], a: 0, why: 'Ganglios positivos sin metástasis es etapa III: pueden quedar células microscópicas, y la quimioterapia adyuvante baja el riesgo de que regrese. La radioterapia se usa en el recto, no en el colon.' } },
        { h: '6. Tamizaje: revisar la tubería antes de que avise', html: `
<ul><li><b>Riesgo promedio</b>: de los <b>45 a los 75 años</b>. Opciones: <b>colonoscopia cada 10 años</b> o <b>FIT anual</b>, una prueba que busca sangre oculta en heces. También FIT-ADN, sigmoidoscopia o colonografía por TC.</li>
<li><b>Cualquier prueba en heces positiva → colonoscopia</b>. No se repite la prueba.</li>
<li><b>Familiar de primer grado</b> con CCR o adenoma avanzado <b>antes de los 60</b> (o 2 familiares): empezar a los <b>40 años o 10 años antes</b> de la edad del diagnóstico del familiar, lo que llegue primero, con <b>colonoscopia cada 5 años</b>.</li>
<li><b>Lynch</b>: colonoscopia desde los <b>20–25 años</b>, cada 1–2 años. <b>PAF</b>: desde los <b>10–12 años</b>, anual.</li>
<li><b>EII</b> con colitis extensa: desde los <b>8 años</b> del diagnóstico.</li></ul>`,
          check: { q: 'Mujer de 35 años; su padre tuvo cáncer de colon a los 48. ¿Cuándo y cómo empieza su tamizaje?', opts: ['A los 45 años, con FIT anual', 'A los 38 años, con colonoscopia', 'A los 40 años, con FIT anual'], a: 1, why: 'Con un padre diagnosticado antes de los 60 se empieza a los 40 o 10 años antes de su edad al diagnóstico, lo que llegue primero: 48 − 10 = 38. Y se usa colonoscopia, no pruebas en heces.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Adulto mayor con <b>anemia ferropénica</b> sin sangrado visible → <b>colonoscopia</b> (cáncer de colon derecho) y endoscopia alta.</li>
<li>Riesgo promedio → tamizaje desde los <b>45 años</b>: colonoscopia cada 10 años o FIT anual.</li>
<li>Familiar de primer grado con CCR antes de los 60 → desde los <b>40</b> (o 10 años antes), colonoscopia cada 5 años.</li>
<li>Joven con cáncer de colon derecho y madre con cáncer de endometrio → <b>Lynch</b>.</li>
<li>Bacteriemia o endocarditis por <i>S. gallolyticus</i> → <b>colonoscopia</b>.</li></ul>
<p><b>Trampa clásica</b>: usar el <b>CEA</b> para tamizar o diagnosticar. Solo sirve para <b>vigilar recurrencia</b> después de la cirugía.</p>`,
          check: { q: 'Hombre de 50 años sin síntomas con FIT positivo. ¿Qué sigue?', opts: ['Colonoscopia completa', 'Repetir el FIT en un mes', 'Medir el CEA en sangre'], a: 0, why: 'Un FIT positivo significa sangre oculta en heces y siempre se sigue de colonoscopia. Un segundo FIT negativo no descarta nada, y el CEA no sirve para diagnosticar.' } }
      ] },

    diverticular: { title: 'Enfermedad diverticular desde cero', intro: 'Piensa en una manguera a presión que hace burbujas en sus puntos débiles. Al terminar vas a distinguir el sangrado diverticular de la diverticulitis y sabrás qué estudio y qué tratamiento toca en cada caso.',
      steps: [
        { h: '1. Una manguera a presión que hace burbujas', html: `
<p>Imagina una <b>manguera vieja</b> a la que se le exige mucha <b>presión</b>. En sus <b>puntos débiles</b>, la capa de adentro se asoma hacia afuera y forma <b>burbujas</b>.</p>
<p>Eso es un <b>divertículo</b>: una bolsita de <b>mucosa y submucosa</b> que se sale a través del músculo del colon. Como no lleva todas las capas, se llama <b>divertículo falso</b>. Tener muchos es la <b>diverticulosis</b>; en occidente aparecen sobre todo en el <b>sigmoides</b>, el último tramo del colon, estrecho y con más presión.</p>
<p>Casi siempre las burbujas <b>no dan síntomas</b>. Se vuelven problema de dos maneras, y casi nunca las dos a la vez:</p>
<ul><li><b>Sangran</b>: sangrado diverticular.</li>
<li><b>Se tapan y se inflaman</b>: diverticulitis.</li></ul>`,
          check: { q: 'A un hombre de 65 años sin síntomas le encuentran muchos divertículos en el sigmoides durante una colonoscopia de tamizaje. ¿Qué tiene?', opts: ['Diverticulitis crónica leve', 'Diverticulosis sin complicación', 'Sangrado diverticular oculto'], a: 1, why: 'Las burbujas sin complicación son diverticulosis y casi nunca dan síntomas. La diverticulitis y el sangrado son sus dos complicaciones, y las dos dan síntomas claros.' } },
        { h: '2. Por qué se forman: presión y puntos débiles', html: `
<p>Los <b>puntos débiles</b> de la pared son los sitios donde los <b>vasos sanguíneos</b> la atraviesan para llegar a la mucosa. Ahí el músculo tiene un hueco.</p>
<p>La <b>presión</b> viene de las heces: con una <b>dieta baja en fibra</b>, las heces son pequeñas y duras, y el colon tiene que <b>apretar más fuerte</b> para moverlas. Ese apretón empuja la mucosa por los huecos. Por eso influyen la <b>edad</b> (la pared se debilita), el <b>estreñimiento</b>, la obesidad, el sedentarismo, el tabaco y los AINE.</p>
<p>La prevención sale del mismo mecanismo: <b>fibra</b> (heces más grandes y blandas, menos presión), <b>ejercicio</b> y <b>bajar de peso</b>.</p>
<p class="small muted">Mito: las <b>semillas y nueces no</b> aumentan el riesgo. No hay que prohibirlas.</p>`,
          check: { q: 'Paciente con diverticulosis pregunta qué puede hacer para evitar complicaciones. ¿Qué le recomiendas?', opts: ['Dieta alta en fibra y ejercicio', 'Evitar semillas, nueces y palomitas', 'Antibiótico preventivo cada mes'], a: 0, why: 'La fibra hace las heces blandas y baja la presión que infla las burbujas; el ejercicio también ayuda. Las semillas no aumentan el riesgo y no se usan antibióticos preventivos.' } },
        { h: '3. Cuando la burbuja sangra', html: `
<p>El vaso que pasa por el punto débil queda <b>estirado sobre el techo de la burbuja</b>, cubierto por una pared muy delgada. Con el tiempo se rompe y <b>sangra directo al colon</b>, como una tubería que revienta.</p>
<ul><li>Es la <b>causa más común de sangrado digestivo bajo</b> en adultos.</li>
<li>Da <b>hematoquecia</b> (sangre roja o marrón por el recto) <b>abundante</b> y <b>sin dolor</b>: es un vaso roto, no una inflamación.</li>
<li>Es más frecuente en el <b>colon derecho</b> y se <b>detiene sola</b> en cerca de <b>80%</b>.</li></ul>
<p>Manejo: primero <b>reanimar</b> (líquidos, sangre). Si es masivo, descarta que venga de arriba con endoscopia alta. Luego <b>colonoscopia</b> con preparación durante el internamiento: encuentra el vaso y lo cierra con <b>clips</b>. Si sangra tanto que está <b>inestable</b>: <b>angio-TC</b> para localizarlo y <b>embolización</b>. Cirugía si no para.</p>`,
          check: { q: 'Hombre de 78 años con sangre roja abundante por el recto y sin dolor abdominal. ¿Qué es lo más probable?', opts: ['Diverticulitis complicada', 'Cáncer de colon izquierdo', 'Sangrado diverticular'], a: 2, why: 'Sangrado abundante e indoloro en un anciano es el retrato del vaso roto sobre un divertículo. La diverticulitis duele y casi nunca sangra; el cáncer suele sangrar poco y por largo tiempo.' } },
        { h: '4. Cuando la burbuja se tapa: diverticulitis', html: `
<p>Si la boca de la burbuja se <b>tapa</b>, se inflama y hace una <b>microperforación</b>: un agujerito por el que sale un poco de contenido a la grasa de alrededor. Eso es la <b>diverticulitis</b>.</p>
<ul><li>Como casi siempre es en el sigmoides: <b>dolor en la fosa iliaca izquierda</b> (FII).</li>
<li>Como hay infección e inflamación: <b>fiebre</b> y <b>leucocitosis</b>.</li>
<li>Puede haber náusea, cambio del hábito, masa palpable, y <b>disuria</b> si la inflamación toca la vejiga.</li></ul>
<p>El estudio de elección es la <b>TC de abdomen y pelvis con contraste</b>: muestra la pared engrosada, la grasa inflamada y si hay <b>absceso</b> o <b>aire libre</b>. <b>No</b> se hace colonoscopia ni enema en la fase aguda: meterle aire o presión a una burbuja recién perforada puede romperla del todo.</p>
<p class="small muted">Mnemotecnia: <b>FII + fiebre + leucocitosis → TC</b>.</p>`,
          check: { q: 'Mujer de 67 años con 2 días de dolor en la fosa iliaca izquierda, 38.4 °C y 15 000 leucocitos. ¿Qué estudio pides?', opts: ['TC de abdomen con contraste', 'Colonoscopia ese mismo día', 'Colon por enema con bario'], a: 0, why: 'Es la tríada de la diverticulitis, y la TC la confirma y busca absceso o perforación. La colonoscopia y el enema meten presión a un colon recién perforado.' } },
        { h: '5. Tratamiento: según qué tanto se rompió', html: `
<p>La TC dice si es <b>no complicada</b> (solo inflamación) o <b>complicada</b> (absceso, perforación, fístula, obstrucción). La <b>clasificación de Hinchey</b> ordena las complicadas: <b>I</b> absceso junto al colon · <b>II</b> absceso pélvico o lejano · <b>III</b> peritonitis purulenta · <b>IV</b> peritonitis fecal.</p>
<ul><li><b>No complicada</b>: en casa si tolera la vía oral y no tiene otras enfermedades graves; dieta líquida y analgesia. El <b>antibiótico ya no es obligatorio</b>: se da si está inmunosuprimida, frágil, con sepsis o con datos de riesgo en la TC.</li>
<li><b>Absceso mayor de 3–4 cm</b>: hospital, antibiótico IV y <b>drenaje percutáneo</b>.</li>
<li><b>Peritonitis</b> (Hinchey III–IV): <b>cirugía</b>: quitar el tramo roto, ya sea dejando una colostomía (cirugía de Hartmann) o uniendo los extremos (anastomosis).</li></ul>
<p>A las <b>6–8 semanas</b>, colonoscopia para descartar un cáncer escondido, si no tiene una reciente. Una <b>fístula colovesical</b> (túnel del colon a la vejiga) da <b>aire y heces en la orina</b> e infecciones urinarias repetidas.</p>`,
          check: { q: 'Paciente con diverticulitis; la TC muestra un absceso pericólico de 6 cm, sin aire libre. ¿Qué haces?', opts: ['Antibiótico oral y manejo en casa', 'Cirugía de Hartmann de urgencia', 'Antibiótico IV y drenaje percutáneo'], a: 2, why: 'Un absceso de más de 3–4 cm no se cura solo con antibiótico: se drena por la piel guiado por imagen. La cirugía se reserva para la peritonitis purulenta o fecal.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Anciano con <b>hematoquecia abundante e indolora</b> → <b>sangrado diverticular</b>: reanimar y colonoscopia; si está inestable, angio-TC.</li>
<li>Dolor en <b>FII + fiebre + leucocitosis</b> → <b>TC con contraste</b>.</li>
<li>Diverticulitis no complicada en paciente sano → manejo en casa, <b>antibiótico solo selectivo</b>.</li>
<li>Absceso de más de 3–4 cm → <b>drenaje percutáneo</b>. Aire libre con peritonitis → <b>cirugía</b>.</li>
<li><b>Neumaturia y fecaluria</b> después de una diverticulitis → <b>fístula colovesical</b>.</li></ul>
<p><b>Trampa clásica</b>: pedir <b>colonoscopia en la diverticulitis aguda</b>. Está contraindicada por riesgo de perforación; se hace 6–8 semanas después.</p>`,
          check: { q: 'Hombre de 62 años que tuvo diverticulitis hace 2 meses ahora orina con burbujas de aire y tiene infecciones urinarias repetidas. ¿Qué sospechas?', opts: ['Cistitis por E. coli resistente', 'Fístula entre colon y vejiga', 'Absceso pélvico Hinchey II'], a: 1, why: 'La diverticulitis puede abrir un túnel del colon a la vejiga: por él pasan aire y heces a la orina y causan infecciones repetidas. Una cistitis simple no explica el aire.' } }
      ] }
  }
};
