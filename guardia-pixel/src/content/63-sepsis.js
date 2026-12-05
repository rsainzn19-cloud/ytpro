// Tema 49 · Sepsis y choque séptico (Infectología, semana 5)
const T = { topic: 'sepsis', subj: 'infecto' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Infecto', vs: 'tu guía', name: 'Guía Infecto · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1z8GAmFxqoyJtS21XWHwMlvykDNaoEMW07PgJh45aMwY/edit' };

export default {
  lessons: {
    sepsis: {
      hook: 'Sepsis = infección + disfunción orgánica (SOFA ↑≥2). Choque séptico = vasopresor para PAM ≥65 y lactato >2 pese a líquidos. La primera hora: lactato, hemocultivos, antibiótico, 30 mL/kg de cristaloide si hay hipotensión o lactato ≥4, y norepinefrina.',
      nn: [], yt: 'sepsis septic shock surviving sepsis campaign hour 1 bundle',
      video: [
        { ch: 'Definiciones', sc: [
          { v: { k: 'title', t: 'Sepsis y choque séptico', s: 'Semana 5 · Infectología' },
            say: 'Semana cinco: sepsis y choque séptico. Es una de las causas de muerte más comunes en los hospitales y la que más depende del reloj: cada hora de retraso en el antibiótico aumenta la mortalidad. Hoy vas a ver cómo una infección tumba la presión y qué hacer en la primera hora.' },
          { v: { k: 'case', t: 'Ardor al orinar y ahora confundido', p: { name: 'Don Aurelio', age: 74, sex: 'H', skin: '#C98B62', hair: '#B0B0B0', gown: '#5EEAD4' }, text: 'Sonda urinaria por crecimiento prostático. Dos días con fiebre y orina turbia. Hoy está confundido y frío de las manos.', vit: { T: '39.2', FC: '124', PA: '78/44', FR: '26' } },
            say: 'Don Aurelio tiene setenta y cuatro años y una sonda urinaria por crecimiento prostático. Lleva dos días con fiebre y orina turbia, y hoy está confundido, con las manos frías. Su presión es de setenta y ocho sobre cuarenta y cuatro, la frecuencia cardiaca de ciento veinticuatro y respira veintiséis veces por minuto.' },
          { v: { k: 'mech', t: 'Cómo una infección tumba la presión',
              nodes: [{ id: 'bac', l: 'E. coli', ic: 'bacteria', at: [0, 0] }, { id: 'cit', l: 'Citocinas', ic: 'immune', st: 'up', at: [1, 0] },
                { id: 'vaso', l: 'Vasodilatación', ic: 'vessel', st: 'up', at: [2, 0] }, { id: 'fuga', l: 'Fuga capilar', ic: 'fluid', st: 'up', at: [1, 1] },
                { id: 'pam', l: 'PAM 55', ic: 'gauge', st: 'down', at: [2, 1] }, { id: 'cer', l: 'Confusión', ic: 'brain', st: 'bad', at: [2, 2] }, { id: 'lac', l: 'Lactato', ic: 'acid', st: 'up', at: [1, 2] }],
              links: [['bac', 'cit'], ['cit', 'vaso'], ['cit', 'fuga'], ['vaso', 'pam'], ['fuga', 'pam'], ['pam', 'cer'], ['pam', 'lac']],
              beats: ['bac', 'cit', 'vaso', 'fuga', 'pam', 'cer', 'lac'] },
            say: 'Todo empieza en la vejiga: por la sonda subieron bacterias, muy a menudo E. coli, y pasaron a la sangre. Las defensas reconocen la endotoxina de su pared y sueltan una tormenta de citocinas. Las citocinas y el óxido nítrico abren las arteriolas, como una manguera que de pronto se ensancha: vasodilatación. Además, los capilares se vuelven porosos y el agua se sale a los tejidos: fuga capilar. Con tubos más anchos y menos agua adentro, la presión arterial media se desploma: la de don Aurelio anda en cincuenta y cinco. El cerebro recibe menos sangre y sufre la inflamación: por eso don Aurelio está confundido. Las células con poco oxígeno queman glucosa sin él y fabrican lactato: es la huella de la hipoperfusión.' },
          { v: { k: 'organ', t: 'Urosepsis: el foco y las víctimas', scale: 2, ids: ['right-ureter', 'right-kidney', 'left-kidney', 'left-renal-artery'],
              ls: ['Uréter: la infección sube', 'Riñón: pielonefritis, el foco', 'El otro riñón: también falla', 'Arteria renal: pide PAM ≥65'] },
            say: 'Ahora mira los riñones de un paciente con infección urinaria grave. Desde la vejiga, la infección puede subir por el uréter, contra la corriente de la orina. Si llega al riñón es una pielonefritis, y ese riñón se vuelve el foco que siembra la sangre. Pero los dos riñones son víctimas: con poca presión e inflamación filtran menos, sube la creatinina y baja la orina. Para recibir sangre suficiente por su arteria, los riñones necesitan una presión media de al menos sesenta y cinco: esa es la meta.' },
          { v: { k: 'vs', a: 'Sepsis', b: 'Choque séptico', rows: [['Definición', 'Infección + disfunción orgánica', 'Sepsis + falla circulatoria'], ['Criterio', 'SOFA sube 2 o más', 'Vasopresor para PAM 65 + lactato mayor de 2'], ['Requisito', '—', 'A pesar de volumen adecuado'], ['Mortalidad', 'Más de 10%', 'Más de 40%']] },
            say: 'Con esto ya entiendes las definiciones de Sepsis tres. La sepsis es una infección que daña órganos por una respuesta desregulada del cuerpo, y se mide como un aumento de dos o más puntos en la escala SOFA. El choque séptico es la sepsis que, a pesar de un volumen adecuado, necesita vasopresor para mantener una presión media de sesenta y cinco y además tiene lactato mayor de dos. Su mortalidad pasa de cuarenta por ciento.' },
          { v: { k: 'list', t: 'SOFA mide seis órganos', items: ['Pulmón: PaO2 entre FiO2', 'Coagulación: plaquetas', 'Hígado: bilirrubina', 'Cardiovascular: PAM y vasopresores', 'SNC: Glasgow', 'Riñón: creatinina y uresis'] },
            say: 'SOFA califica seis órganos: el pulmón con el cociente de oxígeno, la coagulación con las plaquetas, el hígado con la bilirrubina, el sistema cardiovascular con la presión media y los vasopresores, el cerebro con el Glasgow y el riñón con la creatinina y la uresis.' },
          { v: { k: 'predict', q: 'Infección, presión normal y creatinina de 0.9 a 2.2. ¿Es sepsis?', opts: ['Sí, por la creatinina', 'No, falta hipotensión', 'No, falta lactato alto'], a: 0,
              then: { k: 'range', t: 'SOFA renal por creatinina', unit: 'mg/dL', min: 0.5, max: 5,
                bands: [[1.2, '0 puntos', 'ok'], [2, '1 punto', 'warn'], [3.5, '2 puntos', 'bad'], [5, '3 o más', 'bad']],
                stops: [0.9, 1.5, 2.2], at: [0, 2, 3] } },
            say: 'Predice. Imagina que don Aurelio llegara con la presión normal, pero con su creatinina de cero punto nueve subida a dos punto dos. ¿Ya tendría sepsis?',
            exp: 'Sí, ya tendría sepsis: la definición pide disfunción orgánica, no hipotensión. Con su creatinina de siempre, cero punto nueve, el riñón suma cero puntos en la escala SOFA. Si subiera a uno punto cinco, sumaría un punto. Con dos punto dos suma dos puntos: el SOFA subió dos, y eso ya es sepsis aunque la presión sea normal.' },
          { v: { k: 'list', t: 'qSOFA: alerta en la cama', items: ['FR 22 o más', 'Alteración mental', 'PAS 100 o menos', 'Dos o más: alto riesgo de muerte', 'No sirve solo como tamizaje'] },
            say: 'El qSOFA es una alerta rápida en la cama: frecuencia respiratoria de veintidós o más, alteración mental y presión sistólica de cien o menos. Dos o más indican alto riesgo de muerte. Pero la guía actual no lo recomienda como única herramienta de tamizaje porque deja pasar casos. Don Aurelio tiene los tres.' }
        ] },
        { ch: 'La primera hora', sc: [
          { v: { k: 'range', t: 'Lactato: cuánto sufren los tejidos', unit: 'mmol/L', min: 0, max: 8,
              bands: [[2, 'Normal', 'ok'], [4, 'Alto: repítelo', 'warn'], [8, 'Grave: 30 mL/kg', 'bad']],
              stops: [1.2, 3, 6, 4.6] },
            say: 'Lo primero es medir el lactato: menos de dos es normal. Entre dos y cuatro ya hay tejidos que sufren: repítelo en dos a cuatro horas para ver si baja. Con cuatro o más van treinta mililitros por kilo de cristaloide, aunque la presión todavía fuera normal. Don Aurelio tiene cuatro punto seis y además hipotensión: doble indicación de volumen.' },
          { v: { k: 'flow', t: 'Paquete de la primera hora', steps: ['Medir lactato', 'Hemocultivos antes del antibiótico', 'Antibiótico amplio en 1 hora o menos', 'Cristaloide 30 mL/kg si hipotensión o lactato ≥4', 'Norepinefrina si PAM menor de 65'] },
            say: 'El lactato es el primero de los cinco pasos del paquete de la primera hora. Toma hemocultivos antes del antibiótico, sin retrasarlo. Da un antibiótico de amplio espectro en la primera hora. Si hay hipotensión o lactato de cuatro o más, inicia treinta mililitros por kilo de cristaloide. Y si la presión media sigue por debajo de sesenta y cinco, norepinefrina.' },
          { v: { k: 'list', t: 'El antibiótico según el foco', items: ['Pulmón: ceftriaxona + azitromicina', 'Urinario: ceftriaxona; con sonda o riesgo: pip-tazo o carbapenémico', 'Abdomen: pip-tazo o carbapenémico', 'Riesgo de MRSA: + vancomicina', 'Neutropenia: cefepime o meropenem'] },
            say: 'El antibiótico se elige por el foco y el riesgo. Pulmón, ceftriaxona con azitromicina. Vía urinaria, ceftriaxona, pero con sonda o antibióticos previos, piperacilina con tazobactam o un carbapenémico. Abdomen, piperacilina con tazobactam o carbapenémico. Si hay riesgo de estafilococo resistente, agrega vancomicina. En la neutropenia, cefepime o meropenem.' },
          { v: { k: 'mech', t: 'Tanque vacío y tubos abiertos',
              nodes: [{ id: 'fuga', l: 'Fuga capilar', ic: 'fluid', st: 'bad', at: [0, 0] }, { id: 'vol', l: 'Corazón vacío', ic: 'heart', st: 'down', at: [1, 0] },
                { id: 'vaso', l: 'Vasos abiertos', ic: 'vessel', st: 'up', at: [1, 2] }, { id: 'pam', l: 'PAM 55', ic: 'gauge', st: 'down', at: [2, 1] },
                { id: 'cris', l: 'Cristaloide', ic: 'catheter', st: 'ok', at: [0, 1] }, { id: 'nor', l: 'Norepinefrina', ic: 'syringe', st: 'ok', at: [0, 2] }],
              links: [['fuga', 'vol'], ['vol', 'pam'], ['vaso', 'pam'], ['cris', 'vol', 'brake'], ['nor', 'vaso', 'brake']],
              beats: ['fuga', 'vol', 'vaso', 'pam', 'cris', 'nor'] },
            say: 'Piensa en el choque séptico como un tanque que pierde agua: los capilares dejan escapar el volumen. Regresa poca sangre al corazón, se llena poco y expulsa menos sangre en cada latido. Al mismo tiempo, los tubos están demasiado abiertos: las arteriolas dilatadas ya no ofrecen resistencia. Las dos cosas juntas hunden la presión media por debajo de sesenta y cinco. El cristaloide rellena el tanque: treinta mililitros por kilo, reevaluando después de cada bolo. La norepinefrina cierra los tubos: contrae las arteriolas, y puede empezar por una vena periférica.' },
          { v: { k: 'predict', q: 'Reanimas a don Aurelio con muchos litros de salina 0.9%. ¿Su pH?', opts: ['Sube', 'Baja', 'No cambia'], a: 1,
              then: { k: 'mech', t: 'Por qué tanta salina acidifica',
                nodes: [{ id: 'sal', l: 'Salina 0.9%', ic: 'fluid' }, { id: 'cl', l: 'Cloro alto', ic: 'crystal', st: 'up' },
                  { id: 'bic', l: 'Bicarbonato', ic: 'gauge', st: 'down' }, { id: 'ph', l: 'pH bajo', ic: 'acid', st: 'bad' }],
                links: [['sal', 'cl'], ['cl', 'bic'], ['bic', 'ph']],
                beats: ['sal', 'cl', 'bic', 'ph'],
                block: { at: 'sal>cl', by: 'Hartmann balanceado', ic: 'fluid' } } },
            say: 'Predice. Si reanimas a don Aurelio con muchos litros de solución salina normal, ¿qué le pasa a su pH?',
            exp: 'Baja: tanta salina normal le produce más acidosis. La salina trae ciento cincuenta y cuatro de cloro por litro, mucho más que el plasma, que anda cerca de cien. Cuando el cloro de la sangre sube, el bicarbonato tiene que bajar para mantener el equilibrio de cargas. Con menos bicarbonato el pH cae: es una acidosis hiperclorémica, que se suma a la del lactato. Por eso se prefiere una solución balanceada como Hartmann, con un cloro más parecido al del plasma.' },
          { v: { k: 'vs', tab: 1, t: 'Qué solución elegir', rows: [['Balanceadas (Hartmann)', 'Preferidas', 'Menos acidosis hiperclorémica'], ['Salina 0.9%', 'Aceptable', 'Grandes volúmenes: acidosis'], ['Albúmina', 'Si se requieren muchos litros', '—'], ['Almidones', 'No usar', 'Dañan el riñón']] },
            say: 'En resumen: las soluciones balanceadas como Hartmann son las preferidas, y la salina se acepta, pero en grandes volúmenes acidifica. La albúmina se agrega si se necesitan muchos litros. Los almidones no se usan porque dañan el riñón. Y después de cada bolo, reevalúa: llenado capilar, elevación pasiva de piernas o ultrasonido.' },
          { v: { k: 'quiz', q: 'Don Aurelio recibió 30 mL/kg y sigue con PAM de 58. ¿Qué sigue?', opts: ['Más cristaloide', 'Norepinefrina', 'Dopamina'], a: 1 },
            say: 'Pausa. Don Aurelio ya recibió treinta mililitros por kilo y su presión media sigue en cincuenta y ocho. ¿Qué sigue?',
            exp: 'Norepinefrina, el vasopresor de primera línea. Puede iniciarse por una vena periférica mientras se coloca el catéter central. Seguir con volumen sin respuesta lleva a edema pulmonar, y la dopamina da más arritmias.' }
        ] },
        { ch: 'Después de la primera hora', sc: [
          { v: { k: 'flow', t: 'Si la norepinefrina no basta', steps: ['Norepinefrina 0.25 a 0.5 µg/kg/min', '+ vasopresina 0.03 U/min', '+ hidrocortisona 200 mg/día', 'Disfunción cardiaca: + dobutamina', 'Tercera opción: epinefrina'] },
            say: 'Si la norepinefrina sube a dosis de cero punto veinticinco a cero punto cinco microgramos por kilo por minuto, se agrega vasopresina a dosis fija. La vasopresina cierra los vasos por otro receptor, y en el choque prolongado el cuerpo ya agotó la suya. Si el vasopresor sigue alto, se inicia hidrocortisona doscientos miligramos al día, que devuelve a los vasos su respuesta a la norepinefrina. Si hay disfunción del corazón con hipoperfusión, dobutamina. La epinefrina es la tercera opción.' },
          { v: { k: 'predict', q: 'Antibiótico correcto, pero la sonda infectada sigue puesta. ¿Qué pasa?', opts: ['Se controla igual', 'La infección sigue', 'Basta subir la dosis'], a: 1,
              then: { k: 'mech', t: 'Biopelícula: por qué cambiar la sonda',
                nodes: [{ id: 'son', l: 'Sonda vieja', ic: 'catheter' }, { id: 'bio', l: 'Biopelícula', ic: 'bacteria', st: 'bad' },
                  { id: 'san', l: 'Siembra sangre', ic: 'vessel', st: 'bad' }, { id: 'cho', l: 'Choque sigue', ic: 'gauge', st: 'down' }],
                links: [['son', 'bio'], ['bio', 'san'], ['san', 'cho']],
                beats: ['son', 'bio', 'san', 'cho'],
                block: { at: 'bio', by: 'Cambiar la sonda', ic: 'catheter' },
                at: [0, 2, 3, 4, 5] } },
            say: 'Predice. Don Aurelio ya recibe el antibiótico correcto, pero la sonda infectada sigue puesta. ¿Qué pasa con su infección?',
            exp: 'La infección sigue: mientras el foco esté ahí, el antibiótico solo no alcanza. Las bacterias se pegan al plástico de la sonda. Ahí se envuelven en una capa pegajosa, la biopelícula, donde el antibiótico casi no penetra. Desde ese refugio sueltan bacterias a la orina y a la sangre una y otra vez. Por eso la fiebre y el choque persisten o regresan, aunque el antibiótico sea el correcto. La solución es el control del foco: cambiar o retirar la sonda.' },
          { v: { k: 'big', h: 'Control del foco', t: '6 a 12 h', s: 'Drenar el absceso, retirar el catéter o la sonda infectados, desbridar, operar. Sin control del foco, el antibiótico no alcanza.' },
            say: 'El control del foco se hace en las primeras seis a doce horas, y vale para cualquier foco: drenar un absceso, retirar un catéter o una sonda infectados, desbridar tejido muerto u operar.' },
          { v: { k: 'list', t: 'Metas', items: ['PAM 65 o más', 'Uresis 0.5 mL/kg/h o más', 'Lactato que baja', 'Llenado capilar normal', 'Glucosa 144 a 180 mg/dL'] },
            say: 'Las metas: presión media de sesenta y cinco o más, uresis de medio mililitro por kilo por hora, lactato que baja, llenado capilar normal y glucosa entre ciento cuarenta y cuatro y ciento ochenta. Además, transfundir solo con hemoglobina menor de siete, profilaxis de trombosis y ventilación protectora si hay distrés.' },
          { v: { k: 'list', t: 'Desescalar', items: ['Con cultivo y antibiograma', 'Duración: 5 a 7 días en la mayoría', 'Procalcitonina ayuda a suspender', 'No: bicarbonato con pH de 7.2 o más', 'No: vitamina C de rutina'] },
            say: 'En cuanto tengas cultivos, desescala al antibiótico más estrecho que funcione. La mayoría necesita cinco a siete días, y la procalcitonina ayuda a decidir cuándo suspender. No se recomienda bicarbonato con pH de siete punto dos o más, ni vitamina C de rutina.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Don Aurelio: final del caso', items: ['Lactato 4.6, hemocultivos y urocultivo', 'Pip-tazo en 40 minutos', 'Hartmann 30 mL/kg y norepinefrina', 'Cambio de sonda: control del foco', 'E. coli BLEE: cambia a ertapenem'] },
            say: 'A don Aurelio le miden lactato de cuatro punto seis, toman hemocultivos y urocultivo, y a los cuarenta minutos recibe piperacilina con tazobactam. Le pasan treinta mililitros por kilo de Hartmann y necesita norepinefrina. Le cambian la sonda, que es el foco. El cultivo reporta E. coli productora de betalactamasas de espectro extendido, así que se cambia a ertapenem.' },
          { v: { k: 'tip', kind: 'trap', t: 'No esperes el resultado del lactato ni de la TC para dar el antibiótico: en choque séptico va en la primera hora.' },
            say: 'Trampa: esperar estudios para dar el antibiótico. En el choque séptico, el antibiótico va en la primera hora, después de los hemocultivos, aunque falten la tomografía o el lactato.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Choque séptico = vasopresor para PAM ≥65 + lactato >2 pese a volumen. Norepinefrina primero; vasopresina e hidrocortisona después.' },
            say: 'Perla: choque séptico es necesitar vasopresor y tener lactato mayor de dos a pesar del volumen. Norepinefrina primero, después vasopresina e hidrocortisona.' },
          { v: { k: 'mnemo', t: 'Una hora: lactato, cultivos, antibiótico, volumen, norepinefrina', d: 'SOFA +2 = sepsis. Vasopresor + lactato >2 = choque. 30 mL/kg balanceada. Foco en 6–12 h.' },
            say: 'Llévate el paquete de la primera hora: lactato, cultivos, antibiótico, volumen y norepinefrina. Y el control del foco en seis a doce horas. Ahora juega la guardia de don Aurelio y mueve el lactato en el simulador del taller.' }
        ] }
      ],
      sections: [
        { h: 'Definiciones (Sepsis-3)', html: `
<ul>
<li><b>Sepsis</b>: disfunción orgánica potencialmente mortal por una respuesta desregulada a la infección = aumento del <b>SOFA ≥2</b> puntos (PaO₂/FiO₂, plaquetas, bilirrubina, PAM/vasopresores, Glasgow, creatinina/uresis).</li>
<li><b>Choque séptico</b>: sepsis con necesidad de <b>vasopresor para PAM ≥65</b> y <b>lactato &gt;2 mmol/L</b> pese a reanimación con volumen adecuada (mortalidad &gt;40 %).</li>
<li><b>qSOFA</b> (FR ≥22, alteración mental, PAS ≤100): ≥2 = mayor riesgo de muerte; la SSC 2021 no recomienda usarlo solo como tamizaje (prefiere SIRS, NEWS o MEWS).</li>
<li>SIRS (antiguo): T &gt;38 o &lt;36, FC &gt;90, FR &gt;20 o PaCO₂ &lt;32, leucocitos &gt;12,000 o &lt;4000 o &gt;10 % bandas.</li>
<li>Focos más comunes: <b>pulmón</b>, abdomen, vía urinaria, piel, catéteres.</li>
</ul>` },
        { h: 'Paquete de la primera hora', html: `
<ol>
<li><b>Lactato</b> (repetir si &gt;2).</li>
<li><b>Hemocultivos</b> (2 sets) antes del antibiótico, sin retrasarlo.</li>
<li><b>Antibiótico de amplio espectro en ≤1 h</b> en choque o sepsis probable (≤3 h si la sepsis es posible sin choque). Cobertura según foco y riesgo: p. ej., pip-tazo o cefepime o meropenem ± vancomicina (MRSA) ± cobertura de hongos en riesgo.</li>
<li><b>Cristaloide 30 mL/kg</b> en las primeras 3 h si hay hipotensión o lactato ≥4; preferir <b>soluciones balanceadas</b> (Ringer/Hartmann) sobre salina; albúmina si se requieren grandes volúmenes. Reevaluar respuesta (llenado capilar, elevación pasiva de piernas, eco).</li>
<li><b>Norepinefrina</b> (vasopresor de 1ª línea) para PAM ≥65; puede iniciarse por vía periférica mientras se coloca un catéter central.</li>
</ol>` },
        { h: 'Después de la primera hora', html: `
<ul>
<li>Segundo vasopresor: <b>vasopresina</b> (0.03 U/min) si la norepinefrina es 0.25–0.5 µg/kg/min. Epinefrina como tercera opción. <b>Dobutamina</b> si hay disfunción cardiaca con hipoperfusión persistente.</li>
<li><b>Hidrocortisona</b> 200 mg/día si requiere vasopresor de forma persistente (≥0.25 µg/kg/min por ≥4 h).</li>
<li><b>Control del foco</b> en 6–12 h: drenar abscesos, desbridar, retirar catéteres infectados, cirugía.</li>
<li>Metas: PAM ≥65, uresis ≥0.5 mL/kg/h, lactato descendente, llenado capilar normal. Glucosa 144–180 mg/dL. Transfusión con Hb &lt;7. Profilaxis de TEV y de úlcera de estrés (si hay riesgo de sangrado).</li>
<li>Ventilación protectora en SDRA (6 mL/kg de peso ideal, presión meseta &lt;30, prono si PaO₂/FiO₂ &lt;150).</li>
<li><b>Desescalar</b> al tener cultivos; duración corta (5–7 días en la mayoría); procalcitonina ayuda a suspender.</li>
<li>No se recomienda: bicarbonato para la acidosis láctica (solo considerarlo si pH ≤7.2 con LRA grave), almidones (hidroxietil almidón), vitamina C de rutina.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Infección con SOFA +2 → <b>sepsis</b>. Con norepinefrina y lactato 4 → <b>choque séptico</b>.</li>
<li>Hipotensión por sepsis → <b>30 mL/kg de cristaloide</b> → si persiste, <b>norepinefrina</b>.</li>
<li>Choque con norepinefrina alta → agregar <b>vasopresina</b> e <b>hidrocortisona</b>.</li>
<li>Sepsis por catéter → <b>retirarlo</b> (control del foco).</li>
<li>Antibiótico en choque séptico → <b>en la primera hora</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Hora 1: Lactato · Cultivos · Antibiótico · 30 mL/kg · Norepinefrina', d: 'Meta PAM ≥65; segundo vasopresor vasopresina; hidrocortisona si persiste el vasopresor; control del foco.' },
      pearl: 'La norepinefrina es el vasopresor de primera línea; la dopamina ya no se recomienda (más arritmias).',
      trap: 'Un lactato normal no descarta sepsis, y la hipotensión no es necesaria para diagnosticarla: basta la disfunción orgánica (SOFA ≥2).',
      guide: [
        'Surviving Sepsis Campaign 2021: soluciones balanceadas preferidas, no usar qSOFA solo como tamizaje, hidrocortisona con vasopresor persistente.',
        'Tu guía usa las metas de Rivers (PVC 8–12, SvcO₂ ≥70 %); ya no se recomiendan como protocolo (ProCESS, ARISE, ProMISe).'
      ],
      refs: [
        'Singer M, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA 2016.',
        'Evans L, et al. Surviving Sepsis Campaign: International guidelines for management of sepsis and septic shock 2021. Crit Care Med 2021.',
        'Levy MM, et al. The Surviving Sepsis Campaign Bundle: 2018 update. Crit Care Med 2018.'
      ]
    }
  },

  guias: {
    sepsis: { src: SRC,
      puntos: [
        'Sepsis: PAM ≤65, lactato &gt;2 (tu guía dice “&gt;18 mg/dL”), vasodilatación; SIRS (FC &gt;90, T &lt;36 o &gt;38, leucocitos &lt;4 o &gt;12 mil, FR &gt;20 o PaCO₂ &lt;32).',
        'qSOFA: FR ≥22, alteración mental, PAS ≤100 (≥2).',
        'Hemocultivos + lactato; reanimación 20–30 mL/kg IV, norepinefrina, antibiótico de amplio espectro.',
        'SOFA (PaO₂/FiO₂, Glasgow, plaquetas, bilirrubina, PAM, creatinina) a las 24 h y cada 48 h.'
      ],
      ojo: ['Tu guía usa las metas de PVC 8–12 y SvcO₂ ≥70 % (protocolo de Rivers): <b>ya no se recomiendan</b>; hoy se guía por PAM, lactato, llenado capilar y respuesta a volumen.'],
      cards: [['Lactato de choque séptico', '>2 mmol/L (≈18 mg/dL) con vasopresor para PAM ≥65']] }
  },

  cards: [
    ['Sepsis (Sepsis-3)', 'Infección + disfunción orgánica (SOFA ↑≥2)'],
    ['Choque séptico', 'Vasopresor para PAM ≥65 + lactato >2 pese a volumen'],
    ['qSOFA', 'FR ≥22, alteración mental, PAS ≤100'],
    ['Paquete de 1 hora', 'Lactato, hemocultivos, antibiótico, 30 mL/kg, vasopresor'],
    ['Cuándo dar 30 mL/kg', 'Hipotensión o lactato ≥4'],
    ['Cristaloide preferido', 'Balanceado (Ringer/Hartmann)'],
    ['Vasopresor de 1ª línea', 'Norepinefrina'],
    ['Segundo vasopresor', 'Vasopresina'],
    ['Hidrocortisona en choque séptico', 'Si requiere vasopresor persistente'],
    ['Meta de PAM', '≥65 mmHg'],
    ['Control del foco', 'Drenar, desbridar, retirar catéteres en 6–12 h'],
    ['Antibiótico en choque séptico', 'En ≤1 h'],
    ['Foco más común de sepsis', 'Pulmón']
  ],

  questions: [
    q({ id: 'sepsis-01', dif: 1, stem: 'Paciente con neumonía, confusión, FR 26, PA 86/50, lactato 4.6. ¿Primer manejo en la primera hora?', opts: ['Antibiótico oral, hemocultivos y vigilancia en piso', 'Hemocultivos, antibiótico IV y cristaloide 30 mL/kg', 'Hemocultivos y esperar su resultado para dirigir el antibiótico', 'Antibiótico IV y norepinefrina sin bolo de cristaloide', 'Hemocultivos, antibiótico IV y almidón 30 mL/kg'], ans: 1,
      exp: 'Hipotensión y lactato ≥4 activan el paquete de la primera hora: lactato, hemocultivos antes del antibiótico, antibiótico IV de amplio espectro y 30 mL/kg de cristaloide; vasopresor si la PAM sigue <65.', why: ['Con hipotensión y lactato de 4.6 hay choque: el antibiótico debe ser IV y el paciente no es de piso.', '', 'Retrasar el antibiótico hasta tener cultivos aumenta la mortalidad; se toman cultivos y se inicia antibiótico en la primera hora.', 'Con lactato ≥4 o hipotensión se dan 30 mL/kg de cristaloide; el vasopresor se suma si la PAM sigue <65.', 'Los almidones aumentan la lesión renal y la mortalidad en sepsis; la reanimación se hace con cristaloide.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-02', dif: 2, stem: 'Paciente que tras 30 mL/kg de Ringer sigue con PAM de 58. ¿Siguiente paso?', opts: ['Dopamina', 'Norepinefrina', 'Dobutamina', 'Vasopresina', 'Hidrocortisona'], ans: 1,
      exp: 'Si la PAM sigue <65 tras 30 mL/kg de cristaloide, el vasopresor de primera línea es la norepinefrina, con meta de PAM ≥65 mmHg.', why: ['La dopamina causa más arritmias que la norepinefrina y se reserva para bradicardia con bajo riesgo de arritmia.', '', 'La dobutamina es inotrópico y puede bajar la PA; se agrega solo si hay disfunción miocárdica con hipoperfusión.', 'La vasopresina se agrega como segundo vasopresor cuando la norepinefrina no basta, no como primera línea.', 'La hidrocortisona se indica con norepinefrina ≥0.25 µg/kg/min por al menos 4 h, no antes del primer vasopresor.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-03', dif: 2, stem: 'Paciente con choque séptico con norepinefrina a 0.4 µg/kg/min y PAM de 60. ¿Qué agregas?', opts: ['Dopamina', 'Vasopresina', 'Dobutamina', 'Fenilefrina', 'Levosimendán'], ans: 1,
      exp: 'Con norepinefrina de 0.25–0.5 µg/kg/min y PAM <65 se agrega vasopresina (hasta 0.03 U/min) en vez de seguir subiendo la norepinefrina; considerar también hidrocortisona.', why: ['La dopamina no se recomienda como segundo vasopresor porque aumenta las arritmias sin mejorar la supervivencia.', '', 'La dobutamina es inotrópico para disfunción miocárdica con hipoperfusión; no eleva la PAM y puede bajarla.', 'La fenilefrina, agonista alfa puro, no ha mostrado beneficio y se reserva para casos especiales, no como segundo agente.', 'El levosimendán es un inotrópico sensibilizador de calcio que no mejoró desenlaces en choque séptico y causa hipotensión.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-04', dif: 2, stem: '¿Cuál es la definición actual de choque séptico?', opts: ['Sepsis con PAS <90 mmHg que se corrige con 30 mL/kg de cristaloide', 'Sepsis con vasopresor para PAM ≥65 y lactato >2 pese a volumen', 'SIRS con hipotensión que requiere vasopresor', 'Sepsis con lactato >4 mmol/L aunque la PA sea normal', 'Infección con aumento agudo del SOFA de 2 puntos o más'], ans: 1,
      exp: 'Sepsis-3 define choque séptico como sepsis que, pese a reanimación adecuada con volumen, requiere vasopresor para PAM ≥65 mmHg y tiene lactato >2 mmol/L; su mortalidad supera 40 %.', why: ['Una hipotensión que se corrige con líquidos, sin vasopresor, es sepsis con hipotensión, no choque séptico según Sepsis-3.', '', 'Los criterios SIRS se abandonaron en Sepsis-3 por poco específicos; el choque séptico se define a partir de sepsis.', 'El lactato alto con PA normal indica hipoperfusión y gravedad, pero el choque exige además vasopresor para PAM ≥65.', 'Infección con aumento del SOFA de 2 o más puntos es la definición de sepsis, no la de choque séptico.'], ref: 'Sepsis-3' }),
    q({ id: 'sepsis-05', dif: 2, stem: 'Paciente en choque séptico que lleva 6 horas con norepinefrina ≥0.25 µg/kg/min. ¿Qué agregas?', opts: ['Dexametasona 40 mg/día', 'Hidrocortisona 200 mg/día', 'Fludrocortisona 50 µg/día sola', 'Metilprednisolona 1 g/día por 3 días', 'Prednisona 50 mg/día VO'], ans: 1,
      exp: 'Con norepinefrina ≥0.25 µg/kg/min por al menos 4 h se agrega hidrocortisona IV 200 mg/día (50 mg cada 6 h), que acelera la resolución del choque.', why: ['La dexametasona a dosis altas no es el esteroide del choque séptico: carece de efecto mineralocorticoide y no tiene evidencia aquí.', '', 'La fludrocortisona solo se usa como complemento de la hidrocortisona (APROCCHSS); sola no revierte el choque.', 'Los pulsos de metilprednisolona se usan en vasculitis o rechazo; en choque séptico se usan dosis bajas de hidrocortisona.', 'La prednisona oral tiene absorción poco confiable en choque y no es el esquema estudiado en sepsis.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-06', dif: 2, stem: 'Paciente con sepsis por absceso hepático. Además del antibiótico, ¿qué es indispensable?', opts: ['Hepatectomía parcial de urgencia', 'Drenaje percutáneo del absceso', 'Hidrocortisona IV 200 mg/día', 'Laparotomía exploradora inmediata', 'Hemoperfusión con polimixina B'], ans: 1,
      exp: 'Sin control del foco el antibiótico fracasa, porque no esteriliza el pus. El drenaje percutáneo guiado por imagen es el control del foco menos invasivo y debe hacerse en las primeras 6–12 h.', why: ['La resección hepática se reserva para fracaso del drenaje o causas especiales; el control del foco inicial es percutáneo.', '', 'La hidrocortisona solo se indica en choque con vasopresor persistente y no sustituye el drenaje del pus.', 'La cirugía abierta se reserva si falla el drenaje percutáneo o hay rotura del absceso; es más invasiva y riesgosa.', 'La hemoperfusión con polimixina B no redujo la mortalidad en ensayos y no controla el foco infeccioso.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-07', dif: 2, stem: 'Paciente con catéter venoso central y choque séptico por S. aureus. ¿Qué haces con el catéter?', opts: ['Recambiar el catéter sobre guía', 'Retirar el catéter central', 'Sellar el catéter con antibiótico', 'Mantener el catéter con vancomicina IV', 'Lavar el catéter con alteplasa'], ans: 1,
      exp: 'Bacteriemia por S. aureus o choque séptico con el catéter como foco probable: retirar el catéter (control del foco) y, si se necesita, colocar uno nuevo en otro sitio.', why: ['El recambio sobre guía deja el nuevo catéter en un trayecto colonizado; no se usa con S. aureus ni con choque.', '', 'El sellado con antibiótico solo se intenta en bacteriemias no complicadas por gérmenes poco virulentos, no con S. aureus.', 'Con choque séptico y S. aureus el catéter es un foco no controlado; el antibiótico sin retirarlo no basta.', 'La alteplasa intraluminal sirve para desobstruir catéteres trombosados, no para tratar una infección del catéter.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-08', dif: 1, stem: '¿Qué criterios forman el qSOFA?', opts: ['T >38 °C, FC >90, leucocitos >12,000', 'FR ≥22, alteración mental, PAS ≤100', 'Lactato >2, creatinina >1.2, plaquetas <150,000', 'PaO₂/FiO₂ <300, Glasgow <15, bilirrubina >1.2', 'FC >100, PAS ≤90, SatO₂ <92 %'], ans: 1,
      exp: 'qSOFA: FR ≥22 rpm, alteración del estado mental (Glasgow <15) y PAS ≤100 mmHg; con 2 o más se sospecha mal pronóstico, pero no es la definición de sepsis.', why: ['Temperatura, frecuencia cardiaca y leucocitos son criterios SIRS, que Sepsis-3 dejó de usar para definir sepsis.', '', 'Creatinina y plaquetas son componentes del SOFA, que requiere laboratorio; el qSOFA usa solo datos clínicos de cabecera.', 'PaO₂/FiO₂, Glasgow y bilirrubina son componentes del SOFA completo; de ellos, el qSOFA solo comparte la alteración mental.', 'La FC y la saturación no forman parte del qSOFA, y su umbral de presión es PAS ≤100, no ≤90.'], ref: 'Sepsis-3' }),
    q({ id: 'sepsis-09', dif: 2, stem: '¿Qué solución prefieres para la reanimación en sepsis?', opts: ['Hidroxietil almidón al 6 %', 'Ringer lactato o Hartmann', 'Dextrosa al 5 % en agua', 'Salina hipertónica al 3 %', 'Plasma fresco congelado'], ans: 1,
      exp: 'Ringer lactato y Hartmann son cristaloides balanceados: reducen la acidosis hiperclorémica y quizá la LRA frente a la salina; los almidones aumentan LRA y mortalidad.', why: ['Los almidones aumentan la lesión renal, la necesidad de diálisis y la mortalidad en sepsis; están contraindicados.', '', 'La dextrosa al 5 % se distribuye en el agua corporal total y casi no expande el espacio intravascular.', 'La salina al 3 % se usa para hiponatremia grave o hipertensión intracraneal, no para reanimar en sepsis.', 'El plasma se reserva para corregir coagulopatía con sangrado o antes de un procedimiento, no para expandir volumen.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-10', dif: 2, stem: 'Paciente con sepsis sin hipotensión, lactato 2.5 y creatinina que subió de 0.9 a 2.2. ¿Tiene sepsis?', opts: ['No: sin hipotensión solo es infección localizada', 'Sí: hay disfunción orgánica (SOFA ↑≥2)', 'No: le falta un qSOFA ≥2', 'No: requiere hemocultivos positivos para confirmarla', 'Sí: choque séptico por el lactato mayor de 2'], ans: 1,
      exp: 'La hipotensión no es requisito: sepsis es infección con aumento agudo del SOFA ≥2, y la creatinina que subió a 2.2 ya suma puntos renales.', why: ['La hipotensión no es requisito de sepsis; la lesión renal aguda ya es disfunción orgánica causada por la infección.', '', 'El qSOFA es una herramienta pronóstica de tamizaje; su negatividad no descarta sepsis cuando hay disfunción orgánica.', 'Muchos pacientes sépticos tienen hemocultivos negativos; la bacteriemia no es requisito para diagnosticar sepsis.', 'Para choque séptico hace falta vasopresor para PAM ≥65 además de lactato >2; este paciente no está hipotenso.'], ref: 'Sepsis-3' }),
    q({ id: 'sepsis-11', dif: 2, stem: 'Paciente en choque séptico con FEVI de 25 % e hipoperfusión pese a PAM ≥65. ¿Qué agregas?', opts: ['Vasopresina', 'Dobutamina', 'Esmolol', 'Fenilefrina', 'Furosemida'], ans: 1,
      exp: 'Si hay disfunción miocárdica séptica con hipoperfusión persistente pese a PAM ≥65 y volumen adecuado, se agrega un inotrópico: dobutamina (o se cambia a adrenalina).', why: ['La vasopresina sube la PAM pero no mejora la contractilidad; aquí la PAM ya es ≥65 y lo que falla es el gasto.', '', 'Un betabloqueador deprime más la contractilidad de un corazón con FEVI de 25 % e hipoperfusión; está contraindicado aquí.', 'La fenilefrina aumenta la poscarga sin efecto inotrópico y puede reducir aún más el gasto cardiaco.', 'El diurético no corrige la hipoperfusión por bajo gasto y puede agravar la hipovolemia de la sepsis.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-12', dif: 2, stem: '¿Cuál es la meta de glucosa en el paciente séptico en UCI?', opts: ['80–110 mg/dL', '144–180 mg/dL', '200–250 mg/dL', '70–100 mg/dL', '250–300 mg/dL'], ans: 1,
      exp: 'SSC 2021: iniciar insulina con glucosa ≥180 mg/dL y mantener 144–180; el control estricto (80–110) aumentó la hipoglucemia y la mortalidad en NICE-SUGAR.', why: ['Fue la meta del control intensivo; NICE-SUGAR mostró más hipoglucemia y mayor mortalidad que la meta moderada.', '', 'Por arriba de 180 mg/dL aumentan la diuresis osmótica y las infecciones; la insulina se inicia desde 180.', 'Una meta normoglucémica estricta provoca hipoglucemias graves en el paciente crítico y aumenta la mortalidad.', 'Tolerar glucosas de 250–300 favorece infecciones y deshidratación; la insulina se inicia con dos glucosas ≥180.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-13', dif: 2, stem: 'Paciente con sepsis abdominal hospitalizado y riesgo de MRSA y Pseudomonas. ¿Esquema empírico?', opts: ['Ceftriaxona + metronidazol + fluconazol', 'Piperacilina-tazobactam + vancomicina', 'Ertapenem + vancomicina', 'Ampicilina-sulbactam + gentamicina', 'Cefepime + metronidazol'], ans: 1,
      exp: 'Sepsis abdominal nosocomial con riesgo de MRSA y Pseudomonas: betalactámico antipseudomónico con anaerobicida (piperacilina-tazobactam o meropenem) + vancomicina; desescalar con los cultivos.', why: ['Ceftriaxona con metronidazol sirve en infección abdominal comunitaria leve, pero no cubre Pseudomonas ni MRSA; el fluconazol no los suple.', '', 'El ertapenem no cubre Pseudomonas, que es uno de los riesgos señalados en este paciente hospitalizado.', 'Ampicilina-sulbactam ya no se recomienda por la resistencia de E. coli, y ni ella ni la gentamicina cubren MRSA.', 'Cefepime con metronidazol cubre Pseudomonas y anaerobios, pero deja sin cubrir el MRSA que este paciente tiene en riesgo.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-14', dif: 2, stem: '¿Cuál es el principal factor modificable que reduce la mortalidad en choque séptico?', opts: ['Bicarbonato para pH menor de 7.3', 'Antibiótico apropiado en la primera hora', 'Vitamina C, tiamina e hidrocortisona', 'Transfusión liberal para mantener Hb ≥10 g/dL', 'Meta de PVC de 8–12 mmHg en 6 horas'], ans: 1,
      exp: 'En choque séptico cada hora de retraso del antibiótico apropiado aumenta la mortalidad; la meta es administrarlo en la primera hora, después de tomar hemocultivos.', why: ['El bicarbonato no reduce la mortalidad en acidosis láctica; solo se considera con pH ≤7.2 y lesión renal aguda.', '', 'La combinación de vitamina C, tiamina e hidrocortisona no redujo la mortalidad en ensayos aleatorizados (VITAMINS, VICTAS).', 'La transfusión liberal no mejoró la supervivencia en TRISS; en sepsis se transfunde con Hb <7 g/dL.', 'La terapia dirigida por metas con PVC (EGDT) no redujo la mortalidad frente al cuidado usual en ProCESS, ARISE y ProMISe.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-15', dif: 2, stem: 'Paciente séptico con Hb de 8.2 sin isquemia ni sangrado. ¿Transfundes?', opts: ['Sí: meta de Hb de 10 g/dL', 'No: umbral de 7 g/dL', 'Sí: umbral de 9 g/dL en sepsis', 'No: eritropoyetina', 'Sí: Hto <30 % según protocolo EGDT'], ans: 1,
      exp: 'Estrategia restrictiva (TRISS): en sepsis sin isquemia miocárdica, hemorragia activa ni hipoxemia grave se transfunde solo con Hb <7 g/dL; con 8.2 no se transfunde.', why: ['Una meta de Hb de 10 g/dL no mejoró la supervivencia y expone a más reacciones transfusionales y sobrecarga de volumen.', '', 'En sepsis sin isquemia ni sangrado el umbral validado es 7 g/dL; un umbral más alto no mostró beneficio en TRISS.', 'La eritropoyetina no se recomienda para la anemia del paciente séptico y aumenta los eventos trombóticos.', 'El protocolo EGDT, que transfundía con Hto <30 %, no redujo la mortalidad en los ensayos posteriores.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-16', dif: 1, stem: '¿Cuál es el foco infeccioso más común de sepsis?', opts: ['Urinario', 'Pulmonar', 'Abdominal', 'Cutáneo', 'Endovascular'], ans: 1,
      exp: 'La neumonía es el foco más común de sepsis (cerca de la mitad de los casos), seguida del abdomen y la vía urinaria.', why: ['La vía urinaria es causa frecuente, sobre todo en mujeres y ancianos, pero queda después del pulmón y el abdomen.', '', 'El abdomen es el segundo foco más común de sepsis, después de las infecciones respiratorias bajas.', 'La piel y los tejidos blandos causan una minoría de los casos de sepsis, menos que pulmón, abdomen u orina.', 'Endocarditis y catéteres causan bacteriemias graves, pero son un porcentaje pequeño de todos los casos de sepsis.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-17', dif: 2, stem: '¿Cómo valoras la respuesta a líquidos en choque séptico?', opts: ['PVC estática con meta fija de 8–12 mmHg', 'Prueba de elevación pasiva de piernas', 'Saturación venosa central >70 %', 'Balance hídrico acumulado y peso diario', 'Presión de oclusión de arteria pulmonar'], ans: 1,
      exp: 'La PVC estática no predice respuesta a volumen. Se usan parámetros dinámicos: elevación pasiva de piernas (midiendo el gasto), variación de presión de pulso o de volumen sistólico, eco y llenado capilar.', why: ['La PVC es una medida estática que no predice si el gasto aumentará con volumen; SSC desaconseja guiarse por ella.', '', 'La SvcO₂ refleja el balance entre aporte y consumo de oxígeno, pero no predice la respuesta a un bolo.', 'El balance hídrico y el peso miden la sobrecarga acumulada, no si el gasto cardiaco subirá con más volumen.', 'La presión de oclusión es otra medida estática de precarga y predice mal la respuesta a volumen.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-18', dif: 2, stem: 'Paciente con sepsis y lactato inicial 5.2. ¿Qué haces?', opts: ['Bicarbonato IV para depurar el lactato', 'Repetir el lactato en 2–4 h', 'Repetir el lactato al día', 'Medirlo solo si aparece hipotensión', 'Cambiar Hartmann por salina al 0.9 %'], ans: 1,
      exp: 'Con lactato inicial >2 mmol/L se repite en 2–4 h; su descenso (depuración) guía la reanimación y se asocia a menor mortalidad.', why: ['El bicarbonato no corrige la causa de la hiperlactatemia y solo se considera con pH ≤7.2 y lesión renal.', '', 'Esperar un día impide usar la depuración del lactato para ajustar la reanimación en las primeras horas.', 'El lactato elevado indica hipoperfusión aun con PA normal; se vigila sin esperar a que aparezca hipotensión.', 'El lactato del Hartmann se metaboliza en el hígado y no eleva el lactato sérico de forma relevante; el balanceado se prefiere.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-19', dif: 2, stem: 'Paciente en choque séptico sin catéter central disponible. ¿Puedes iniciar norepinefrina?', opts: ['No, debe esperar a tener un catéter central', 'Sí, por vena periférica de forma temporal', 'No, primero 60 mL/kg de cristaloide', 'Sí, por vía intramuscular cada 4 h', 'No, usar dopamina periférica en su lugar'], ans: 1,
      exp: 'SSC 2021: no retrasar el vasopresor; la norepinefrina puede iniciarse por una vena periférica proximal, de forma temporal, mientras se coloca el catéter central, vigilando extravasación.', why: ['Esperar el catéter central retrasa la PAM ≥65; SSC 2021 sugiere iniciar norepinefrina periférica sin demorar el vasopresor.', '', 'Más volumen sin límite causa sobrecarga; con hipotensión persistente tras 30 mL/kg se inicia el vasopresor.', 'La norepinefrina no se administra por vía intramuscular; requiere infusión IV continua y titulada.', 'La dopamina causa más arritmias que la norepinefrina y tampoco evita el riesgo de extravasación periférica.'], ref: 'SSC 2021' }),
    q({ id: 'sepsis-20', dif: 2, stem: 'Paciente con sepsis que mejora y tiene cultivos con E. coli sensible a ceftriaxona. ¿Qué haces con el meropenem?', opts: ['Continuar meropenem 14 días', 'Desescalar a ceftriaxona', 'Agregar vancomicina al meropenem', 'Suspender antibióticos', 'Cambiar a ertapenem por 14 días'], ans: 1,
      exp: 'Con cultivo, antibiograma y mejoría clínica se desescala al antibiótico eficaz más estrecho (ceftriaxona) y se acorta la duración; esto reduce resistencias y efectos adversos.', why: ['Mantener un carbapenémico con antibiograma sensible a ceftriaxona selecciona resistencias y prolonga la exposición sin beneficio.', '', 'No hay grampositivos resistentes aislados que justifiquen vancomicina; ampliar espectro va contra la desescalada.', 'La infección aún requiere tratamiento; suspender todo antes de completar un curso adecuado arriesga recaída.', 'El ertapenem sigue siendo carbapenémico; cambiar a él no desescala cuando la E. coli es sensible a ceftriaxona.'], ref: 'SSC 2021' })
  ]
};
