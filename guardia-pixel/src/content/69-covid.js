// Tema 55 · COVID-19 (Infectología, semana 11)
const T = { topic: 'covid', subj: 'infecto' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Infecto', vs: 'tu guía', name: 'Guía Infecto · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1z8GAmFxqoyJtS21XWHwMlvykDNaoEMW07PgJh45aMwY/edit' };

export default {
  lessons: {
    covid: {
      hook: 'El tratamiento de COVID-19 depende de la gravedad: ambulatorio con riesgo → nirmatrelvir/ritonavir en los primeros 5 días; hospitalizado con O₂ → dexametasona (± remdesivir); grave → dexametasona + inmunomodulador. Los esteroides NO se dan sin hipoxemia.',
      nn: [], yt: 'COVID-19 treatment by severity dexamethasone Paxlovid remdesivir',
      video: [
        { ch: 'Virus y clínica', sc: [
          { v: { k: 'title', t: 'COVID-19', s: 'Semana 11 · Infectología' },
            say: 'Semana once: COVID diecinueve, que sigue hospitalizando a mayores y a personas con comorbilidades. El examen pregunta qué tratamiento toca a cada nivel de gravedad, y sobre todo cuándo sí y cuándo no dar dexametasona.' },
          { v: { k: 'case', t: 'Fiebre y tos', p: { name: 'Don Ernesto', age: 68, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#5EEAD4' }, text: 'Diabético y obeso. Dos días con fiebre, tos y perdió el olfato. Antígeno positivo. Toma atorvastatina y apixabán por FA.', vit: { T: '38.3', SpO2: '96%', FR: '18' } },
            say: 'Don Ernesto tiene sesenta y ocho años, diabetes y obesidad. Lleva dos días con fiebre, tos y perdió el olfato. Su prueba de antígeno es positiva y satura noventa y seis por ciento. Toma atorvastatina y apixabán por fibrilación auricular.' },
          { v: { k: 'mech', t: 'Del contagio a la hipoxemia',
              nodes: [{ id: 'vir', l: 'Proteína S', ic: 'virus', at: [0, 0] }, { id: 'ace', l: 'Receptor ACE2', ic: 'receptor', at: [1, 0] }, { id: 'nar', l: 'Anosmia', ic: 'brain', st: 'bad', at: [2, 0] },
                { id: 'alv', l: 'Neumocito', ic: 'alveolus', at: [1, 1] }, { id: 'inf', l: 'Inflamación', ic: 'immune', st: 'up', at: [1, 2] }, { id: 'hip', l: 'Hipoxemia', ic: 'o2', st: 'down', at: [2, 2] }],
              links: [['vir', 'ace'], ['ace', 'nar'], ['ace', 'alv'], ['alv', 'inf'], ['inf', 'hip']],
              beats: ['vir', 'ace', 'nar', 'alv', 'inf', 'hip'] },
            say: 'El virus de don Ernesto lleva en su superficie una llave: la proteína espiga. Esa llave abre una cerradura de nuestras células, el receptor llamado enzima convertidora de angiotensina dos. En la nariz infecta las células que sostienen al nervio del olfato: por eso don Ernesto perdió el olfato. Si el virus baja al pulmón, entra a los neumocitos que recubren el alvéolo. El sistema inmune responde con inflamación, que llena los alvéolos de líquido y células. El oxígeno ya no pasa bien a la sangre y aparece la hipoxemia, a veces sin que el paciente se sienta ahogado.' },
          { v: { k: 'list', t: 'Contagio y riesgo', items: ['SARS-CoV-2: coronavirus de ARN', 'Gotas y aerosoles', 'Incubación de 2 a 14 días', 'Gravedad: edad, obesidad, DM, inmunosupresión', 'También ERC, embarazo, no vacunados'] },
            say: 'Se contagia por gotas y aerosoles, con incubación de dos a catorce días. El riesgo de enfermedad grave lo dan la edad avanzada, la obesidad y la diabetes, como en don Ernesto, y también la enfermedad renal, la inmunosupresión, el embarazo y no estar vacunado.' },
          { v: { k: 'organ', t: 'Dónde se mete el virus', scale: 0, stage: 1, ids: ['FMA7394', 'FMA7362', 'FMA7380', 'FMA7363'],
              ls: ['Vía aérea: fase leve', 'Vidrio: base derecha', 'Vidrio: base izquierda', 'Periférico: junto a la pleura'] },
            say: 'Mira dónde se mete el virus en el pulmón. En la fase leve, como hoy don Ernesto, está en nariz, garganta y tráquea. Si baja, el vidrio despulido aparece en las bases, abajo y atrás. Es bilateral: la base izquierda se afecta igual. Y es periférico, pegado a la pleura: por eso la tomografía lo ve antes que la radiografía.' },
          { v: { k: 'list', t: 'Diagnóstico', items: ['RT-PCR: el estándar', 'Antígeno: rápido, menos sensible', 'Antígeno negativo con síntomas: repetir en 48 h', 'TC: vidrio despulido periférico y basal', 'Mal pronóstico: linfopenia, dímero D, ferritina'] },
            say: 'El diagnóstico se hace con la prueba molecular de reacción en cadena de la polimerasa, que es el estándar, o con antígeno, más rápido pero menos sensible: si sale negativo con síntomas, se repite a las cuarenta y ocho horas. Los marcadores de mal pronóstico son linfopenia y dímero D, ferritina, deshidrogenasa láctica y proteína C reactiva altos.' }
        ] },
        { ch: 'Tratamiento por gravedad', sc: [
          { v: { k: 'predict', q: 'Don Ernesto lleva 2 días de síntomas. ¿Qué lo daña más ahora?', opts: ['El virus', 'Su inflamación', 'Una bacteria'], a: 0,
              then: { k: 'mech', t: 'Dos fases, dos tratamientos',
                nodes: [{ id: 'rep', l: 'Virus se copia', ic: 'virus', st: 'up' }, { id: 'inf', l: 'Inflamación', ic: 'immune', st: 'up' }, { id: 'hip', l: 'Hipoxemia', ic: 'o2', st: 'down' }],
                links: [['rep', 'inf'], ['inf', 'hip']],
                beats: ['rep', 'inf', 'hip'],
                block: [{ at: 'rep', by: 'Antiviral: días 1 a 5', ic: 'pill' }, { at: 'inf', by: 'Dexametasona', ic: 'pill' }] } },
            say: 'Predice. Don Ernesto lleva dos días de síntomas. ¿Qué lo está dañando más en este momento: el virus o su propia inflamación?',
            exp: 'El virus: en los primeros días domina el virus, que se copia a toda velocidad. Hacia la segunda semana el virus baja, pero el sistema inmune sigue encendido: domina la inflamación. Esa inflamación es la que llena los alvéolos y produce la hipoxemia. Por eso el antiviral sirve al inicio, en los primeros cinco días: frena al virus mientras se copia. Y la dexametasona sirve después, cuando ya hay hipoxemia: apaga la inflamación.' },
          { v: { k: 'flow', t: 'Escalera por gravedad', steps: ['Leve sin riesgo: sintomático', 'Leve con riesgo: nirmatrelvir-ritonavir', 'Hospitalizado sin O2: sin dexametasona', 'Con O2: dexametasona + remdesivir', 'Alto flujo o ventilación: + tocilizumab o baricitinib'] },
            say: 'La escalera sale de esa idea. Leve sin riesgo: solo sintomático. Leve con riesgo de progresar, como don Ernesto: el antiviral nirmatrelvir con ritonavir. Hospitalizado sin oxígeno: todavía no hay dexametasona. Con oxígeno: dexametasona más remdesivir. Con alto flujo o ventilación la inflamación es máxima, y se agrega tocilizumab o baricitinib.' },
          { v: { k: 'range', t: 'Ambulatorio: días para el antiviral', unit: 'días', min: 0, max: 10,
              bands: [[5, 'Nirmatrelvir', 'ok'], [7, 'Solo remdesivir', 'warn'], [10, 'Fuera de ventana', 'bad']],
              stops: [9, 6, 2] },
            say: 'El antiviral solo sirve mientras el virus se copia: con nueve días de síntomas ya pasó la ventana y no se indica. Con seis días ya no toca nirmatrelvir, pero todavía cabe remdesivir intravenoso por tres días. Don Ernesto lleva dos días: está a tiempo para nirmatrelvir con ritonavir por cinco días.' },
          { v: { k: 'vs', tab: 1, t: 'Antivirales: cuándo y con qué cuidado', rows: [['Nirmatrelvir-ritonavir', '5 días, en los primeros 5 días', 'Ritonavir inhibe CYP3A4'], ['Remdesivir', '3 días IV ambulatorio, en 7 días', 'Hospitalizado con O2'], ['Molnupiravir', 'Alternativa', 'No en embarazo']] },
            say: 'El nirmatrelvir siempre va acompañado de ritonavir, y de ahí salen sus interacciones. El remdesivir es intravenoso: tres días en el ambulatorio, o en el hospitalizado que ya necesita oxígeno. El molnupiravir es la última opción y no se usa en el embarazo.' },
          { v: { k: 'range', t: 'Saturación: ¿oxígeno y dexametasona?', unit: '% aire', min: 80, max: 100,
              bands: [[93, 'O2 + dexametasona', 'bad'], [100, 'Sin O2, sin dexa', 'ok']],
              stops: [98, 89, 96] },
            say: 'Con saturación de noventa y cuatro o más al aire ambiente, no necesita oxígeno ni dexametasona. Con noventa y tres o menos, es decir, por debajo de noventa y cuatro, necesita oxígeno, y ahí la dexametasona, seis miligramos al día por diez días, salva vidas. Don Ernesto satura noventa y seis: no le toca dexametasona. En el estudio RECOVERY, sin hipoxemia no ayudó y hasta tendió a dañar.' },
          { v: { k: 'quiz', q: 'Hospitalizado por COVID, SpO2 de 96% al aire ambiente. ¿Le das dexametasona?', opts: ['Sí, por estar internado', 'No, no tiene hipoxemia', 'Sí, si tiene fiebre alta'], a: 1 },
            say: 'Pausa. Paciente hospitalizado por COVID que satura noventa y seis por ciento al aire ambiente. ¿Le das dexametasona?',
            exp: 'No. Con noventa y seis no necesita oxígeno, y sin hipoxemia la dexametasona no salva vidas: solo agrega riesgos.' },
          { v: { k: 'mech', t: 'Alto flujo: frenar la tormenta',
              nodes: [{ id: 'mac', l: 'Macrófagos', ic: 'immune', st: 'up', at: [0, 0] }, { id: 'il6', l: 'Interleucina 6', ic: 'hormone', st: 'up', at: [1, 0] }, { id: 'rec', l: 'Receptor IL-6', ic: 'receptor', at: [2, 0] },
                { id: 'jak', l: 'Vía JAK', ic: 'enzyme', at: [1, 1] }, { id: 'alv', l: 'Alvéolo dañado', ic: 'alveolus', st: 'bad', at: [0, 2] }, { id: 'pcr', l: 'P. C reactiva', ic: 'liver', st: 'up', at: [2, 2] }],
              links: [['mac', 'il6'], ['il6', 'rec'], ['rec', 'jak'], ['jak', 'alv'], ['jak', 'pcr']],
              beats: ['mac', 'il6', 'rec', 'jak', 'alv', 'pcr'],
              block: [{ at: 'il6>rec', by: 'Tocilizumab', ic: 'syringe' }, { at: 'jak', by: 'Baricitinib', ic: 'pill' }] },
            say: 'Si don Ernesto llegara al alto flujo, el problema sería su sistema inmune: macrófagos del pulmón encendidos al máximo. Esos macrófagos sueltan en grandes cantidades una señal de alarma: la interleucina seis. La interleucina seis se pega a su receptor en las células del pulmón, del hígado y de los vasos. El receptor pasa el mensaje hacia dentro de la célula por unas enzimas llamadas cinasas Janus. En el pulmón, ese mensaje mantiene la inflamación que llena los alvéolos y baja el oxígeno. En el hígado ordena fabricar proteína C reactiva: por eso una proteína C reactiva muy alta delata esta fase. El tocilizumab tapa el receptor de la interleucina seis, y la señal ya no entra. El baricitinib bloquea las cinasas de adentro y corta el mensaje un paso después. Los dos se suman a la dexametasona, nunca la reemplazan.' }
        ] },
        { ch: 'Interacciones y lo que no se usa', sc: [
          { v: { k: 'predict', q: 'Don Ernesto toma atorvastatina y apixabán. Con nirmatrelvir-ritonavir, ¿qué pasa con sus niveles?', opts: ['Suben', 'Bajan', 'No cambian'], a: 0,
              then: { k: 'mech', t: 'Ritonavir: apaga la enzima',
                nodes: [{ id: 'rit', l: 'Ritonavir', ic: 'pill', at: [0, 1] }, { id: 'cyp', l: 'CYP3A4', ic: 'enzyme', st: 'down', at: [1, 1] },
                  { id: 'nir', l: 'Nirmatrelvir', ic: 'pill', st: 'up', at: [2, 0] }, { id: 'ato', l: 'Atorvastatina', ic: 'muscle', st: 'bad', at: [2, 1] }, { id: 'api', l: 'Apixabán', ic: 'rbc', st: 'bad', at: [2, 2] }],
                links: [['rit', 'cyp', 'brake'], ['cyp', 'nir'], ['cyp', 'ato'], ['cyp', 'api']],
                beats: ['rit', 'cyp', 'nir', 'ato', 'api'],
                block: { at: 'cyp>ato', by: 'Suspender la estatina', ic: 'pill' },
                at: [0, 2, 3, 4, 5, 6] } },
            say: 'Predice. Don Ernesto toma atorvastatina y apixabán, y le vas a dar nirmatrelvir con ritonavir. ¿Qué pasa con los niveles de sus fármacos?',
            exp: 'Suben, y eso puede ser peligroso. El ritonavir no está ahí para atacar al virus: su trabajo es apagar una enzima. Esa enzima, el citocromo tres A cuatro, es la que normalmente destruye al nirmatrelvir y a muchos otros fármacos. Con la enzima apagada, el nirmatrelvir dura más en la sangre: por eso se dan juntos. Pero la atorvastatina tampoco se destruye, se acumula y puede dañar el músculo. El apixabán también se acumula y aumenta el riesgo de sangrado. Por eso a don Ernesto se le suspende la estatina esos cinco días y tres más, y se ajusta el anticoagulante.' },
          { v: { k: 'list', t: 'Interacciones del ritonavir', items: ['Estatinas: suspender simvastatina o atorvastatina', 'Anticoagulantes directos: ajustar o cambiar', 'Amiodarona, tacrolimus', 'Anticonceptivos hormonales', 'Revisar SIEMPRE la lista de fármacos'] },
            say: 'Además de estatinas y anticoagulantes directos, el ritonavir sube a niveles tóxicos la amiodarona y el tacrolimus. Con los anticonceptivos hormonales es al revés: pueden perder efecto, así que se usa un método de respaldo. Revisa siempre todos los fármacos, y si la interacción no se puede manejar, usa remdesivir.' },
          { v: { k: 'list', t: 'No recomendados', items: ['Ivermectina', 'Hidroxicloroquina', 'Azitromicina sin infección bacteriana', 'Plasma convaleciente de rutina', 'Antibióticos de rutina'] },
            say: 'Lo que no se recomienda, y el examen lo pregunta: ivermectina, hidroxicloroquina, azitromicina si no hay infección bacteriana, plasma convaleciente de rutina y antibióticos de rutina.' },
          { v: { k: 'quiz', q: 'Don Ernesto: 2 días de síntomas, SpO2 96%, diabético y obeso. ¿Qué indicas?', opts: ['Dexametasona por 10 días', 'Nirmatrelvir-ritonavir 5 días', 'Ivermectina con azitromicina'], a: 1 },
            say: 'Pausa. Don Ernesto tiene dos días de síntomas, no tiene hipoxemia y tiene riesgo por edad, diabetes y obesidad. ¿Qué indicas?',
            exp: 'Nirmatrelvir con ritonavir: tiene riesgo y está dentro de los cinco días. La dexametasona no sirve sin hipoxemia, y la ivermectina y la azitromicina no tienen beneficio.' }
        ] },
        { ch: 'Complicaciones y prevención', sc: [
          { v: { k: 'list', t: 'Complicaciones', items: ['SDRA: ventilación protectora y prono', 'Trombosis: profilaxis en hospitalizados', 'Miocarditis, lesión renal', 'Sobreinfección bacteriana', 'COVID prolongado: más de 3 meses'] },
            say: 'Las complicaciones: el síndrome de distrés respiratorio agudo, que se ventila con volúmenes bajos y en posición prona; la trombosis; la miocarditis, la lesión renal y la sobreinfección bacteriana. Y el COVID prolongado: fatiga, disnea y niebla mental por más de tres meses. Ahora mira de dónde sale la trombosis.' },
          { v: { k: 'mech', t: 'Inflamación que coagula',
              nodes: [{ id: 'inf', l: 'Inflamación', ic: 'immune', st: 'up', at: [0, 0] }, { id: 'end', l: 'Endotelio', ic: 'vessel', st: 'bad', at: [1, 0] }, { id: 'coa', l: 'Coagulación', ic: 'platelet', st: 'up', at: [2, 0] },
                { id: 'dd', l: 'Dímero D', ic: 'gauge', st: 'up', at: [1, 1] }, { id: 'tvp', l: 'Trombo pierna', ic: 'clot', st: 'bad', at: [2, 1] }, { id: 'tep', l: 'TEP', ic: 'lung', st: 'bad', at: [2, 2] }],
              links: [['inf', 'end'], ['end', 'coa'], ['coa', 'dd'], ['coa', 'tvp'], ['tvp', 'tep']],
              beats: ['inf', 'end', 'coa', 'dd', 'tvp', 'tep'],
              block: { at: 'coa', by: 'Heparina', ic: 'syringe' } },
            say: 'La inflamación del COVID no se queda en el alvéolo: pasa a la sangre. Ahí daña el endotelio, la capa que tapiza los vasos por dentro y que normalmente impide que la sangre se coagule. Con el endotelio dañado se enciende la coagulación, y se forman microtrombos en los capilares del pulmón. Al deshacerse, esos coágulos liberan dímero D: por eso un dímero D alto es marcador de mal pronóstico. En el paciente hospitalizado y acostado se forman trombos en las venas de las piernas: es la trombosis venosa profunda. Si un trombo se suelta, viaja al pulmón: es la tromboembolia pulmonar, y la hipoxemia empeora de golpe. Por eso todo hospitalizado por COVID recibe heparina, que frena la coagulación.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Hospitalizado no crítico con dímero D alto y bajo riesgo de sangrado: heparina a dosis terapéutica. Crítico: profiláctica.' },
            say: 'Perla: en el hospitalizado que no está en terapia intensiva, con dímero D alto y bajo riesgo de sangrado, la heparina a dosis terapéutica redujo eventos. En el crítico, en cambio, va dosis profiláctica.' },
          { v: { k: 'predict', q: 'SDRA por COVID: lo volteas boca abajo. ¿Qué pasa con su oxígeno?', opts: ['Mejora', 'Empeora', 'No cambia'], a: 0,
              then: { k: 'mech', t: 'Por qué el prono oxigena',
                nodes: [{ id: 'esp', l: 'Boca arriba', ic: 'lung', at: [0, 0] }, { id: 'col', l: 'Atrás colapsa', ic: 'alveolus', st: 'bad', at: [1, 0] },
                  { id: 'san', l: 'Sangre atrás', ic: 'rbc', at: [1, 2] }, { id: 'hip', l: 'Hipoxemia', ic: 'o2', st: 'down', at: [2, 1] }],
                links: [['esp', 'col'], ['col', 'hip'], ['san', 'hip']],
                beats: ['esp', 'col', 'san', 'hip'],
                block: { at: 'col', by: 'Prono 12 a 16 h al día', ic: 'ventilator' },
                at: [0, 2, 3, 4, 5] } },
            say: 'Última predicción. Si don Ernesto llegara a terapia intensiva con distrés respiratorio, lo voltearían boca abajo. ¿Qué crees que pasa con su oxígeno?',
            exp: 'Mejora, aunque parezca al revés. Boca arriba, el peso del corazón y del pulmón inflamado aplasta las zonas de atrás. Ahí los alvéolos se colapsan: son justo las bases de atrás que viste llenas de vidrio despulido. Pero la sangre sigue llegando sobre todo a esas zonas de atrás. Pasa junto a alvéolos cerrados, no se oxigena, y la hipoxemia empeora. Boca abajo, esas zonas quedan arriba, se reabren y reciben aire justo donde está la sangre. En el distrés moderado o grave, el prono de doce a dieciséis horas al día reduce la mortalidad.' },
          { v: { k: 'list', t: 'Prevención', items: ['Vacunación con refuerzo actualizado', 'Mayores y grupos de riesgo: anual', 'Reduce hospitalización y muerte', 'Aislamiento mientras haya síntomas'] },
            say: 'La prevención es la vacuna, con refuerzo actualizado en mayores y grupos de riesgo, que reduce hospitalización y muerte, y aislamiento mientras haya síntomas, con cubrebocas después.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Don Ernesto: final del caso', items: ['Nirmatrelvir-ritonavir 5 días', 'Atorvastatina en pausa', 'Apixabán: ajustado por interacción', 'Día 4: SpO2 de 97%, mejorando', 'Sin hospitalización'] },
            say: 'Don Ernesto recibe nirmatrelvir con ritonavir por cinco días, sin atorvastatina y con el apixabán ajustado. Al cuarto día satura noventa y siete por ciento y va mejorando, sin necesidad de hospital.' },
          { v: { k: 'tip', kind: 'trap', t: 'Dexametasona en COVID sin hipoxemia: no. Antivirales tardíos (más de 5 a 7 días) en el hospitalizado grave: poco beneficio.' },
            say: 'Las trampas: dar dexametasona a quien no necesita oxígeno, y esperar a que el paciente se agrave para dar el antiviral, que funciona al inicio.' },
          { v: { k: 'mnemo', t: 'Riesgo → antiviral · O2 → dexametasona · alto flujo → tocilizumab', d: 'Nirmatrelvir-ritonavir en ≤5 días. Dexametasona 6 mg × 10 días solo con O2. Cuida el CYP3A4.' },
            say: 'Llévate la escalera: riesgo, antiviral; oxígeno, dexametasona; alto flujo, tocilizumab o baricitinib. Ahora practica en el algoritmo de COVID del taller.' }
        ] }
      ],
      sections: [
        { h: 'Virus, clínica y diagnóstico', html: `
<ul>
<li>SARS-CoV-2 (betacoronavirus, ARN): proteína S se une a <b>ACE2</b> (activada por TMPRSS2). Transmisión respiratoria (gotas y aerosoles). Incubación 2–14 días (media ~5; menor con ómicron).</li>
<li>Clínica: fiebre, tos, odinofagia, rinorrea, mialgias, cefalea, <b>anosmia/ageusia</b>, diarrea; disnea e hipoxemia (a veces “silenciosa”). Riesgo de gravedad: edad avanzada, obesidad, DM, ERC, inmunosupresión, enfermedad cardiopulmonar, embarazo, no vacunados.</li>
<li>Diagnóstico: <b>RT-PCR</b> (estándar), <b>antígeno</b> (rápido, menos sensible; repetir a las 48 h si es negativo con síntomas). Serología: epidemiología, no diagnóstico agudo.</li>
<li>Imagen: <b>vidrio despulido</b> bilateral, periférico y basal; consolidaciones en grave.</li>
<li>Laboratorio de mal pronóstico: linfopenia, dímero D, ferritina, PCR, LDH, troponina, IL-6 altos.</li>
</ul>` },
        { h: 'Tratamiento por gravedad (IDSA/NIH)', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Escenario</th><th>Tratamiento</th></tr>
<tr><td>Leve sin riesgo</td><td>Sintomático (paracetamol), aislamiento</td></tr>
<tr><td><b>Leve-moderado con riesgo de progresión</b> (ambulatorio)</td><td><b>Nirmatrelvir/ritonavir</b> 5 días (≤5 días de síntomas); alternativa <b>remdesivir</b> 3 días IV (≤7 días), molnupiravir</td></tr>
<tr><td>Hospitalizado sin O₂</td><td>Remdesivir si hay riesgo; <b>no dexametasona</b>; profilaxis de TEV</td></tr>
<tr><td><b>Hospitalizado con O₂ convencional</b> (SatO₂ &lt;94 %)</td><td><b>Dexametasona 6 mg/día × 10 días</b> + remdesivir; heparina profiláctica (terapéutica en no críticos con dímero D alto y bajo riesgo de sangrado)</td></tr>
<tr><td><b>Alto flujo/VMNI o ventilación mecánica</b></td><td>Dexametasona + <b>tocilizumab o baricitinib</b>; ventilación protectora, prono</td></tr>
</table></div>
<ul>
<li>No recomendados: ivermectina, hidroxicloroquina, azitromicina (sin infección bacteriana), plasma convaleciente de rutina.</li>
<li>Nirmatrelvir/ritonavir: ritonavir inhibe CYP3A4 (estatinas, amiodarona, tacrolimus, DOAC, anticonceptivos); ajustar en ERC; no con TFG &lt;30 (actualmente se ajusta), rebote clínico posible.</li>
</ul>` },
        { h: 'Prevención y complicaciones', html: `
<ul>
<li>Vacunas: ARNm (Pfizer, Moderna), vector viral, proteína; refuerzos actualizados anuales en mayores y riesgo. Reducen hospitalización y muerte.</li>
<li>Complicaciones: SDRA, <b>trombosis</b> (TEP/TVP; profilaxis en hospitalizados), miocarditis, LRA, sobreinfección, <b>COVID prolongado</b> (fatiga, disnea, niebla mental &gt;3 meses), síndrome inflamatorio multisistémico (niños: MIS-C).</li>
<li>Aislamiento según recomendaciones vigentes (≥5 días y hasta mejoría de síntomas, mascarilla después).</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>COVID leve, 68 años, DM, 2 días de síntomas → <b>nirmatrelvir/ritonavir</b>.</li>
<li>COVID sin hipoxemia → <b>no</b> dexametasona.</li>
<li>Hospitalizado con SatO₂ 89 % → <b>dexametasona 6 mg × 10 días</b> (+ remdesivir).</li>
<li>En alto flujo con progresión → + <b>tocilizumab o baricitinib</b>.</li>
<li>Paciente con atorvastatina que iniciará Paxlovid → suspender temporalmente la estatina (interacción).</li>
</ul>` }
      ],
      mnemo: { t: 'Sin O₂: no esteroide · Con O₂: dexametasona 6 mg × 10 días', d: 'Riesgo ambulatorio: nirmatrelvir/ritonavir ≤5 días. Grave (alto flujo/VM): + tocilizumab o baricitinib. Siempre profilaxis de TEV en hospitalizados.' },
      pearl: 'La dexametasona reduce la mortalidad en COVID con oxígeno o ventilación (RECOVERY), pero puede aumentarla en pacientes sin hipoxemia.',
      trap: 'Nirmatrelvir/ritonavir tiene interacciones peligrosas por el ritonavir (CYP3A4): revisa estatinas, anticoagulantes, antiarrítmicos e inmunosupresores antes de recetarlo.',
      guide: [
        'IDSA/NIH 2024: nirmatrelvir/ritonavir es el antiviral oral preferido en ambulatorios de riesgo; tocilizumab o baricitinib en enfermedad grave con inflamación.',
        'Tu guía menciona dexametasona con SatO₂ <92 % y remdesivir; el umbral de O₂ suplementario en las guías actuales es SatO₂ <94 %.'
      ],
      refs: [
        'Bhimraj A, et al. IDSA Guidelines on the treatment and management of patients with COVID-19. 2024.',
        'NIH COVID-19 Treatment Guidelines Panel (archivado 2024).',
        'RECOVERY Collaborative Group. Dexamethasone in hospitalized patients with Covid-19. N Engl J Med 2021.',
        'Hammond J, et al. Oral nirmatrelvir for high-risk, nonhospitalized adults with Covid-19 (EPIC-HR). N Engl J Med 2022.'
      ]
    }
  },

  guias: {
    covid: { src: SRC,
      puntos: [
        'SARS-CoV-2: betacoronavirus; proteína S a ACE2, activada por TMPRSS2.',
        'Incubación ~5 días (2–14): fiebre, tos, disnea, fatiga, anosmia, odinofagia, cefalea, diarrea; neumonía periférica en vidrio despulido.',
        'PCR (infección activa, alta sensibilidad), antígeno (confirmar con PCR si es discordante), serología (epidemiología, no inmunidad).',
        'Leves: paracetamol; moderados-graves: O₂, dexametasona 6 mg/día si SatO₂ &lt;92 %, remdesivir.',
        'Vacunas ARN (Pfizer, Moderna), vector viral (AstraZeneca, J&amp;J), virus completo (Sinovac).'
      ],
      ojo: ['Para ambulatorios con riesgo de progresión hoy se usa <b>nirmatrelvir/ritonavir</b> en los primeros 5 días; y el umbral de O₂ en guías es SatO₂ &lt;94 %.'],
      cards: [['Receptor de SARS-CoV-2', 'ACE2 (activado por TMPRSS2)']] }
  },

  cards: [
    ['Receptor del SARS-CoV-2', 'ACE2'],
    ['Diagnóstico estándar de COVID', 'RT-PCR'],
    ['Antígeno negativo con síntomas', 'Repetir a las 48 h o hacer PCR'],
    ['Imagen típica de neumonía COVID', 'Vidrio despulido bilateral periférico'],
    ['Ambulatorio con riesgo', 'Nirmatrelvir/ritonavir ≤5 días de síntomas'],
    ['Hospitalizado con O₂', 'Dexametasona 6 mg × 10 días + remdesivir'],
    ['Sin hipoxemia', 'No dexametasona'],
    ['COVID crítico', 'Dexametasona + tocilizumab o baricitinib'],
    ['Interacciones de Paxlovid', 'Ritonavir inhibe CYP3A4 (estatinas, DOAC, amiodarona, tacrolimus)'],
    ['Hospitalizado por COVID', 'Profilaxis de TEV con heparina'],
    ['No recomendados', 'Ivermectina, hidroxicloroquina']
  ],

  questions: [
    q({ id: 'covid-01', dif: 1, stem: 'Hombre de 66 años con DM, COVID leve de 2 días, SatO₂ 97 %. ¿Tratamiento?', opts: ['Dexametasona 6 mg/día por 10 días', 'Nirmatrelvir/ritonavir 5 días', 'Azitromicina 500 mg/día por 3 días', 'Oseltamivir 75 mg c/12 h por 5 días', 'Paracetamol y vigilancia en casa'], ans: 1,
      exp: 'Tiene factores de riesgo (66 años, DM) y solo 2 días de síntomas: nirmatrelvir/ritonavir por 5 días, iniciado dentro de los primeros 5 días. La dexametasona se reserva para la hipoxemia.', why: ['Sin hipoxemia la dexametasona no da beneficio y puede dañar; se reserva para el paciente que requiere oxígeno.', '', 'La azitromicina no tiene beneficio en COVID; solo se usaría ante sospecha de sobreinfección bacteriana.', 'Es el antiviral para influenza; no tiene actividad contra el SARS-CoV-2.', 'Bastaría en un joven sin factores de riesgo; con 66 años y DM tiene riesgo de progresión y requiere antiviral.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-02', dif: 2, stem: 'Paciente hospitalizado por COVID con SatO₂ 89 % al aire ambiente que requiere puntas nasales. ¿Tratamiento?', opts: ['Remdesivir 200 mg IV y luego 100 mg/día por 5 días', 'Dexametasona 6 mg/día por 10 días más remdesivir', 'Hidroxicloroquina 400 mg/día más zinc por 5 días', 'Tocilizumab 8 mg/kg IV más baricitinib 4 mg/día', 'Ceftriaxona 1 g/día más azitromicina por 5 días'], ans: 1,
      exp: 'Con SatO₂ <94 % que requiere oxígeno, la dexametasona 6 mg/día por 10 días reduce la mortalidad (RECOVERY) y se suma remdesivir. Además, todo hospitalizado por COVID recibe profilaxis de TEV con heparina.', why: ['Sin dexametasona se pierde la reducción de mortalidad que demostró RECOVERY en pacientes que requieren oxígeno.', '', 'La hidroxicloroquina no mostró beneficio y prolonga el QT; el zinc tampoco mejoró la evolución del COVID.', 'No se combinan dos inmunomoduladores; uno de ellos se agrega a la dexametasona si el oxígeno va en aumento con inflamación.', 'Los antibióticos se indican solo con sospecha de sobreinfección bacteriana, no de rutina en la neumonía por COVID.'], ref: 'RECOVERY 2021' }),
    q({ id: 'covid-03', dif: 2, stem: 'Paciente con COVID, sin hipoxemia, hospitalizado por otra causa. ¿Dexametasona?', opts: ['Sí: 6 mg/día por 10 días para prevenir progresión', 'No: puede aumentar la mortalidad sin hipoxemia', 'Sí: si la PCR o el dímero D están elevados', 'Sí: dosis alta, 20 mg/día por 5 días', 'No: se reserva para pacientes en ventilación mecánica'], ans: 1,
      exp: 'RECOVERY: en pacientes sin oxígeno la dexametasona no dio beneficio y hubo tendencia a mayor mortalidad. Regla: el esteroide se indica solo cuando hay hipoxemia que requiere oxígeno.', why: ['RECOVERY no mostró beneficio sin oxígeno; la progresión se previene con antiviral en el paciente de riesgo.', '', 'Los marcadores inflamatorios no indican el esteroide; el criterio es la hipoxemia que requiere oxígeno suplementario.', 'Sin hipoxemia no se indica a ninguna dosis; además, la dosis alta aumentó la mortalidad en RECOVERY.', 'El beneficio abarca a todo paciente con oxígeno suplementario, no solo al ventilado; aquí no se da porque no hay hipoxemia.'], ref: 'RECOVERY 2021' }),
    q({ id: 'covid-04', dif: 2, stem: 'Paciente con COVID grave en cánula de alto flujo, PCR muy elevada, con dexametasona. ¿Qué agregas?', opts: ['Ivermectina o hidroxicloroquina', 'Tocilizumab o baricitinib', 'Plasma convaleciente de alto título', 'Bolos de metilprednisolona 1 g/día', 'Colchicina o azitromicina'], ans: 1,
      exp: 'En enfermedad grave (alto flujo o ventilación) con inflamación sistémica (PCR alta), a la dexametasona se agrega un inmunomodulador: tocilizumab (anti-IL-6) o baricitinib (inhibidor de JAK).', why: ['Ninguna de las dos mostró beneficio en ensayos clínicos; no se recomiendan en ninguna fase del COVID.', '', 'No mostró beneficio en hospitalizados inmunocompetentes y no se recomienda de rutina.', 'Subir el esteroide a bolos no ha demostrado mejorar la evolución; con inflamación grave el paso es agregar un inmunomodulador.', 'Ambas se probaron en RECOVERY sin reducir la mortalidad en pacientes hospitalizados.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-05', dif: 2, stem: 'Paciente con simvastatina, amiodarona y apixabán que tiene COVID con riesgo. ¿Qué precaución con nirmatrelvir/ritonavir?', opts: ['Ninguna: el ritonavir induce el CYP3A4 y baja sus niveles', 'Revisar interacciones por CYP3A4 o cambiar de antiviral', 'Reducir nirmatrelvir a 150 mg c/12 h por las interacciones', 'Suspender el apixabán y mantener estatina y amiodarona', 'Prolongarlo a 10 días o repetir el ciclo si hay rebote'], ans: 1,
      exp: 'El ritonavir inhibe el CYP3A4 y eleva los niveles de estatinas, amiodarona y anticoagulantes con riesgo de toxicidad. Si la interacción no se puede manejar suspendiendo o ajustando, se prefiere otro antiviral como remdesivir.', why: ['El ritonavir inhibe, no induce, el CYP3A4: eleva estatina, amiodarona y apixabán con riesgo de toxicidad.', '', 'Esa reducción corresponde a TFG de 30 a 60 mL/min; no corrige el efecto del ritonavir sobre el CYP3A4.', 'La amiodarona tiene vida media muy larga y su combinación con ritonavir está contraindicada; la simvastatina también interactúa.', 'El esquema es de 5 días; el rebote suele ser leve y autolimitado y no requiere prolongar ni repetir el ciclo.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-06', dif: 1, stem: '¿Qué estudio es el estándar para diagnosticar infección activa por SARS-CoV-2?', opts: ['Serología IgG en suero', 'RT-PCR de exudado nasofaríngeo', 'Tomografía de tórax de alta resolución', 'Antígeno rápido nasofaríngeo', 'Dímero D y ferritina séricos'], ans: 1,
      exp: 'La RT-PCR de exudado nasofaríngeo es el estándar porque es la prueba más sensible para infección activa; el antígeno es más rápido pero menos sensible y la serología indica infección pasada.', why: ['La IgG tarda semanas en aparecer e indica infección pasada o vacunación; no sirve para infección activa.', '', 'Puede sugerir la neumonía, pero sus hallazgos son inespecíficos y no confirman la infección.', 'Es rápido y útil, pero menos sensible que la RT-PCR; un negativo con síntomas obliga a repetir.', 'Son marcadores de inflamación y gravedad, inespecíficos; no identifican al virus.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-07', dif: 2, stem: 'Paciente con síntomas de COVID y antígeno negativo. ¿Qué haces?', opts: ['Descartar COVID y regresar a sus actividades', 'Repetir el antígeno en 48 h o hacer PCR', 'Solicitar serología IgM e IgG', 'Tomografía de tórax para confirmar', 'Iniciar nirmatrelvir/ritonavir de forma empírica'], ans: 1,
      exp: 'El antígeno es menos sensible que la PCR, sobre todo en los primeros días de síntomas; si sale negativo con síntomas, se repite a las 48 h o se confirma con RT-PCR.', why: ['Un antígeno negativo no descarta COVID por su menor sensibilidad, sobre todo en los primeros días.', '', 'Los anticuerpos tardan una a tres semanas en aparecer; no diagnostican la infección aguda.', 'La tomografía no confirma ni descarta COVID; sus hallazgos son inespecíficos y se reserva para complicaciones.', 'Sin confirmación de la infección no se indica el antiviral; primero se repite la prueba o se hace PCR.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-08', dif: 2, stem: '¿Qué medida reduce trombosis en pacientes hospitalizados por COVID?', opts: ['Clopidogrel 75 mg/día a todos los hospitalizados', 'Heparina de bajo peso molecular profiláctica', 'Warfarina con meta de INR entre 2 y 3', 'Medias de compresión elástica sin fármaco', 'Filtro de vena cava inferior profiláctico'], ans: 1,
      exp: 'El COVID genera un estado protrombótico, por lo que todo hospitalizado recibe tromboprofilaxis con heparina. En el no crítico con dímero D alto y bajo riesgo de sangrado se usa dosis terapéutica; en el crítico, profiláctica.', why: ['Los antiagregantes P2Y12 no mejoraron la evolución ni redujeron la mortalidad en hospitalizados por COVID.', '', 'Su inicio es lento y requiere puente; no es el esquema de tromboprofilaxis del hospitalizado.', 'La compresión mecánica se reserva para cuando la anticoagulación está contraindicada, como sangrado activo.', 'El filtro se usa en TEV ya establecida con contraindicación absoluta de anticoagular; no es profilaxis.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-09', dif: 2, stem: '¿Qué hallazgo tomográfico es típico de la neumonía por COVID?', opts: ['Consolidación lobar única con broncograma aéreo', 'Vidrio despulido bilateral periférico y basal', 'Cavitación apical con nódulos centrolobulillares', 'Derrame pleural masivo unilateral', 'Nódulos miliares difusos de 1–3 mm'], ans: 1,
      exp: 'La neumonía por COVID da vidrio despulido bilateral, periférico y de predominio basal; en casos avanzados aparece el patrón en empedrado y consolidaciones.', why: ['Es el patrón típico de la neumonía bacteriana por neumococo, no de la neumonía viral por COVID.', '', 'Sugiere tuberculosis pulmonar posprimaria, con cavitación apical y diseminación broncógena en árbol en gemación.', 'El derrame es raro en COVID; uno masivo sugiere empiema, cáncer o insuficiencia cardiaca.', 'Es el patrón de la tuberculosis miliar por diseminación hematógena, no de COVID.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-10', dif: 2, stem: 'Paciente con COVID moderado que no puede tomar nirmatrelvir/ritonavir por interacciones, 4 días de síntomas, alto riesgo. ¿Alternativa?', opts: ['Ivermectina 3 días', 'Remdesivir IV 3 días', 'Azitromicina oral 5 días', 'Prednisona oral 5 días', 'Tocilizumab IV dosis única'], ans: 1,
      exp: 'Remdesivir IV por 3 días en ambulatorios de alto riesgo, iniciado dentro de los primeros 7 días de síntomas, redujo la hospitalización (PINETREE); es la alternativa cuando el ritonavir tiene interacciones.', why: ['No mostró beneficio en ensayos clínicos controlados y no se recomienda para COVID.', '', 'No tiene efecto antiviral útil en COVID; solo se indicaría ante sobreinfección bacteriana.', 'Sin hipoxemia el esteroide no se indica y podría empeorar la evolución.', 'Es inmunomodulador para enfermedad grave con oxígeno de alto flujo, no antiviral para el ambulatorio.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-11', dif: 1, stem: '¿Cuál es el periodo de incubación promedio del SARS-CoV-2?', opts: ['~12 horas (6–24 h)', '~5 días (2–14)', '~10 días (7–21)', '~21 días (14–42)', '~8 semanas (4–12)'], ans: 1,
      exp: 'El periodo de incubación del SARS-CoV-2 es de 2 a 14 días con un promedio de ~5 días; con ómicron es más corto, alrededor de 3 días.', why: ['Es propio de intoxicaciones alimentarias por toxinas bacterianas; incluso la influenza, de incubación corta, tarda 1 a 4 días.', '', 'Es más largo que el real: 14 días es el límite superior de la incubación, no el promedio.', 'Se acerca a la incubación de la hepatitis A; el SARS-CoV-2 rara vez pasa de 14 días.', 'Es una incubación larga, propia de virus como la hepatitis B; el SARS-CoV-2 rara vez pasa de 14 días.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-12', dif: 2, stem: '¿Qué tratamiento NO se recomienda para COVID-19?', opts: ['Dexametasona en hospitalizados con O₂', 'Hidroxicloroquina en hospitalizados', 'Remdesivir en hospitalizados con O₂', 'Nirmatrelvir/ritonavir en ambulatorios de riesgo', 'Tocilizumab en enfermedad grave'], ans: 1,
      exp: 'La hidroxicloroquina no mostró beneficio en ensayos como RECOVERY y prolonga el QT con riesgo de arritmias, por lo que no se recomienda en ningún escenario de COVID-19.', why: ['Sí se recomienda: reduce la mortalidad en pacientes que requieren oxígeno (RECOVERY).', '', 'Sí se recomienda en el hospitalizado que requiere oxígeno, junto con la dexametasona.', 'Sí se recomienda: es el antiviral oral preferido si se inicia en los primeros 5 días.', 'Sí se recomienda agregado a dexametasona en alto flujo o ventilación con inflamación sistémica.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-13', dif: 2, stem: 'Paciente con fatiga, disnea y dificultad para concentrarse 4 meses después de COVID. ¿Diagnóstico?', opts: ['Reinfección por SARS-CoV-2', 'COVID prolongado', 'Hipotiroidismo', 'Trastorno de ansiedad', 'Síndrome inflamatorio multisistémico post-COVID'], ans: 1,
      exp: 'Fatiga, disnea y niebla mental que persisten más de 3 meses tras la infección definen el COVID prolongado (condición post-COVID); antes deben descartarse TEP, miocarditis, anemia y alteraciones tiroideas.', why: ['Una reinfección daría un cuadro agudo con fiebre o síntomas respiratorios, no síntomas persistentes durante meses.', '', 'Debe descartarse con TSH, pero no explica por sí solo el inicio de los síntomas tras el COVID.', 'Es un diagnóstico de exclusión; la secuencia posinfecciosa con disnea y niebla mental apunta a COVID prolongado.', 'Suele aparecer semanas después de la infección con fiebre, choque y falla orgánica; aquí no hay fiebre ni gravedad aguda.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-14', dif: 2, stem: 'Paciente con COVID grave intubado con PaO₂/FiO₂ 120. ¿Medida ventilatoria?', opts: ['Volumen corriente de 10–12 mL/kg y PEEP de 0', 'Volumen corriente de 6 mL/kg de peso ideal y prono', 'Hiperventilar a PaCO₂ de 25 mmHg y FiO₂ al 100 %', 'ECMO venovenosa inmediata y sedación profunda', 'Volumen corriente de 6 mL/kg; prono hasta PaO₂/FiO₂ <100'], ans: 1,
      exp: 'PaO₂/FiO₂ de 120 es SDRA moderado: ventilación protectora con volumen corriente de 6 mL/kg de peso ideal, presión meseta <30 cmH₂O y decúbito prono 12–16 h al día si PaO₂/FiO₂ <150.', why: ['El volumen alto causa volutrauma y sin PEEP colapsan los alvéolos; ambos aumentan la mortalidad en SDRA.', '', 'La hiperventilación solo se usa como puente en herniación cerebral; aquí aumenta presiones y lesión pulmonar.', 'La ECMO es rescate cuando fallan la ventilación protectora y el prono, no la primera medida.', 'El prono está indicado desde PaO₂/FiO₂ <150 y reduce la mortalidad; esperar a 100 retrasa un beneficio probado.'], ref: 'IDSA 2024' }),
    q({ id: 'covid-15', dif: 1, stem: '¿A qué receptor se une la proteína S del SARS-CoV-2?', opts: ['CD4', 'ACE2', 'CCR5', 'Ácido siálico', 'ICAM-1'], ans: 1,
      exp: 'La proteína S del SARS-CoV-2 se une a ACE2, activada por la proteasa TMPRSS2; ACE2 está en neumocitos tipo II, endotelio, intestino y corazón.', why: ['Es el receptor principal del VIH en los linfocitos T cooperadores.', '', 'Es el correceptor que usa el VIH con tropismo R5 para entrar a la célula.', 'Es el receptor al que se une la hemaglutinina del virus de la influenza.', 'Es el receptor de la mayoría de los rinovirus, causantes del resfriado común.'], ref: 'IDSA 2024' })
  ]
};
