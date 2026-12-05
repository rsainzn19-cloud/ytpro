// Tema 23 · Valvulopatía mitral (Cardiología, semana 4)
const T = { topic: 'mitral', subj: 'cardio' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    mitral: {
      hook: 'Estenosis mitral: fiebre reumática, aurícula grande y fibrilación auricular. Insuficiencia mitral: primero define si es primaria (la válvula) o secundaria (el ventrículo), porque el tratamiento cambia.',
      compare: ['em-im'],
      nn: [['valvular-heart-diseases-overview', 'Valvular Heart Diseases']],
      yt: 'mitral stenosis mitral regurgitation',
      anim: 'mitral',
      video: [
        { ch: 'Dos problemas, una válvula', sc: [
          { v: { k: 'title', t: 'Valvulopatía mitral', s: 'Tema 23 · Cardiología' },
            say: 'Bienvenido. En este video vas a separar las dos enfermedades de la válvula mitral: la estenosis, que obstruye el llenado del ventrículo, y la insuficiencia, que deja regresar la sangre a la aurícula. Cada una tiene su soplo, sus complicaciones y su tratamiento.' },
          { v: { k: 'case', t: 'Consulta de cardiología', p: { name: 'Lucía', age: 32, sex: 'M', skin: '#B97A57', hair: '#1E1410', gown: '#E79AB3' }, text: 'Disnea progresiva y palpitaciones. Fiebre reumática a los 11 años. R1 intenso, chasquido de apertura y retumbo diastólico apical.', vit: { FC: '112 irr', PA: '108/70', SpO2: '94%' } },
            say: 'Lucía tiene treinta y dos años y tuvo fiebre reumática a los once. Ahora tiene disnea progresiva y palpitaciones. Escuchas un primer ruido intenso, un chasquido de apertura y un retumbo diastólico en el ápex. Su pulso es rápido e irregular.' }
        ] },
        { ch: 'Estenosis mitral', sc: [
          { v: { k: 'anim', id: 'mitral', step: 0 },
            say: 'La fiebre reumática fusiona las comisuras y engruesa las valvas. La sangre pasa a chorro por un orificio estrecho. La presión de la aurícula izquierda sube, la aurícula se dilata y esa presión regresa a los pulmones: congestión e hipertensión pulmonar.' },
          { v: { k: 'mech', t: 'Estenosis mitral: por qué la taquicardia ahoga',
              nodes: [{ id: 'val', l: 'Mitral angosta', ic: 'heart', st: 'bad', at: [0, 0] }, { id: 'dia', l: 'Diástole corta', ic: 'gauge', st: 'down', at: [0, 2] },
                { id: 'pai', l: 'Sangre en AI', ic: 'rbc', st: 'up', at: [1, 1] }, { id: 'dis', l: 'Disnea', ic: 'lung', st: 'bad', at: [2, 1] }],
              links: [['val', 'pai'], ['dia', 'pai'], ['pai', 'dis']],
              beats: ['val', 'dia', 'pai', 'dis'],
              block: { at: 'dia', by: 'Betabloqueador', ic: 'pill' } },
            say: 'La mitral estrecha solo deja pasar la sangre durante la diástole, y la aurícula necesita tiempo para vaciarse. Todo lo que acelera el corazón acorta la diástole: el ejercicio, la fiebre, el embarazo o la fibrilación auricular. Sin tiempo para pasar, la sangre se queda en la aurícula izquierda y su presión sube. Esa presión llega al pulmón y aparece la disnea, como la de Lucía con su pulso rápido e irregular. Por eso el betabloqueador la mejora: frena el corazón, alarga la diástole y deja que la aurícula se vacíe.' },
          { v: { k: 'predict', q: 'La válvula enferma de Lucía es la mitral. ¿Qué ventrículo termina agrandado?', opts: ['El izquierdo', 'El derecho', 'Ninguno'], a: 1,
              then: { k: 'organ', t: 'Estenosis mitral: quién paga la cuenta', ids: ['left-atrium', 'pulmonary-trunk', 'right-ventricle', 'left-ventricle'],
                ls: ['AI gigante: ronquera', 'Hipertensión pulmonar', 'VD hipertrofiado', 'VI protegido'] } },
            say: 'Predice. La válvula enferma de Lucía está del lado izquierdo del corazón. Con los años, ¿qué ventrículo termina agrandado?',
            exp: 'El derecho, aunque la válvula enferma esté del lado izquierdo. La aurícula izquierda recibe toda la presión, se vuelve gigante y puede apretar el nervio laríngeo recurrente: ronquera, el síndrome de Ortner. La presión pasa al pulmón: hipertensión pulmonar, y a veces se rompe una vena bronquial y hay hemoptisis. El ventrículo derecho empuja contra esa presión, se hipertrofia y al final falla: piernas hinchadas, yugulares llenas e hígado grande. El ventrículo izquierdo, detrás de la válvula estrecha, recibe poca sangre: está protegido, normal o pequeño.' },
          { v: { k: 'mnemo', t: 'Chasquido y Retumbo', d: 'R1 intenso + chasquido de apertura + retumbo diastólico apical. Chasquido más pegado al R2 = válvula más estrecha.' },
            say: 'Para auscultarla, piensa en chasquido y retumbo: primer ruido intenso, chasquido de apertura y retumbo diastólico en el ápex, mejor en decúbito lateral izquierdo. Entre más cerca está el chasquido del segundo ruido, más grave es la estenosis.' },
          { v: { k: 'range', t: 'Área mitral por eco', unit: 'cm²', min: 0.5, max: 6,
              bands: [[1, 'Muy grave', 'bad'], [1.5, 'Significativa', 'bad'], [4, 'Leve a moderada', 'warn'], [6, 'Normal', 'ok']],
              stops: [5, 2.5, 1.3, 0.8, 1.1] },
            say: 'El ecocardiograma confirma y mide el área de la válvula: lo normal es de cuatro a seis centímetros cuadrados. Mientras siga por arriba de uno punto cinco, la estenosis es leve o moderada. Con uno punto cinco o menos es significativa: si da síntomas, se interviene. Con un centímetro cuadrado o menos, la estenosis ya es muy grave. Lucía tiene uno punto uno: estenosis significativa, con síntomas y fibrilación auricular.' },
          { v: { k: 'anim', id: 'mitral', step: 1 },
            say: 'La aurícula dilatada termina en fibrilación auricular. Se pierde la contracción auricular, la sangre se estanca en la orejuela y se forma un trombo que puede embolizar al cerebro. Fíjate: en la fibrilación desaparece el refuerzo presistólico del soplo.' },
          { v: { k: 'tip', kind: 'trap', t: 'EM moderada o grave + FA: warfarina (INR 2–3), sin calcular CHA₂DS₂-VA. Los anticoagulantes directos no (INVICTUS).' },
            say: 'Trampa clásica: estenosis mitral moderada o grave con fibrilación auricular se anticoagula con warfarina, con un INR, o índice internacional normalizado, de dos a tres, sin calcular puntajes. Los anticoagulantes orales directos no: en el estudio INVICTUS, el rivaroxabán tuvo más eventos.' }
        ] },
        { ch: 'Tratar la estenosis', sc: [
          { v: { k: 'flow', t: 'EM sintomática, área ≤1.5 cm²', steps: ['Diurético y betabloqueador', '¿Wilkins ≤8, sin trombo, IM leve?', 'Sí → comisurotomía percutánea', 'No → cirugía valvular'] },
            say: 'Para los síntomas, diurético contra la congestión y betabloqueador para alargar la diástole. Si la estenosis es significativa y da síntomas, se interviene. Con anatomía favorable, es decir, puntaje de Wilkins de ocho o menos, sin trombo en la aurícula e insuficiencia no mayor que leve: comisurotomía percutánea con balón. Si no, cirugía.' },
          { v: { k: 'anim', id: 'mitral', step: 4, cap: 'Valvuloplastia con balón' },
            say: 'La comisurotomía percutánea se hace por catéter: entra por la vena femoral, cruza el tabique interauricular y un balón se infla dentro de la válvula. Separa las comisuras fusionadas y el área aumenta. Antes se hace un eco transesofágico para descartar trombo en la aurícula.' },
          { v: { k: 'quiz', q: 'Embarazada de 24 semanas con EM moderada, disnea y FC de 118 en ritmo sinusal. ¿Primer fármaco?', opts: ['Metoprolol', 'Enalapril', 'Digoxina'], a: 0 },
            say: 'Pausa. Embarazada de veinticuatro semanas con estenosis mitral moderada, disnea y frecuencia de ciento dieciocho en ritmo sinusal. ¿Qué fármaco das primero?',
            exp: 'Un betabloqueador, como metoprolol. La taquicardia acorta la diástole y sube la presión de la aurícula; al frenarla, mejora el llenado. Agrega diurético si hay congestión. Los IECA están contraindicados en el embarazo.' },
          { v: { k: 'list', t: 'Prevenir otra fiebre reumática', items: ['Penicilina G benzatínica 1.2 M UI IM', 'Cada 3–4 semanas', 'Con valvulopatía: 10 años o hasta los 40', 'A veces de por vida'] },
            say: 'No olvides la prevención secundaria de fiebre reumática, que en México sigue siendo frecuente: penicilina G benzatínica, un millón doscientas mil unidades intramusculares cada tres a cuatro semanas. Con valvulopatía residual, por diez años o hasta los cuarenta años, lo que dure más.' }
        ] },
        { ch: 'Insuficiencia mitral', sc: [
          { v: { k: 'vs', a: 'IM primaria', b: 'IM secundaria', rows: [['Qué falla', 'La válvula', 'El VI o la AI dilatados'], ['Causas', 'Prolapso, rotura de cuerdas, endocarditis', 'Miocardiopatía isquémica o dilatada, FA'], ['Tratamiento', 'Reparación quirúrgica', 'Tratar la IC; TEER si persiste']] },
            say: 'En la insuficiencia mitral, lo primero es saber si es primaria o secundaria. En la primaria, la válvula está dañada: prolapso, rotura de cuerdas, endocarditis o fiebre reumática. En la secundaria, la válvula es normal, pero el ventrículo o la aurícula dilatados la estiran y no cierra.' },
          { v: { k: 'anim', id: 'mitral', step: 2 },
            say: 'En cada sístole, parte de la sangre regresa a la aurícula. Esa sobrecarga de volumen dilata la aurícula y el ventrículo. Escuchas un soplo holosistólico en el ápex que se irradia a la axila, con un tercer ruido.' },
          { v: { k: 'predict', q: 'IM primaria grave, sin síntomas, FEVI de 58%. ¿Su ventrículo está sano?', opts: ['Sí, está sano', 'No, ya falla'], a: 1,
              then: { k: 'range', t: 'FEVI en la IM primaria grave', unit: '%', min: 30, max: 80,
                bands: [[60, 'Ya falla: operar', 'bad'], [80, 'Normal en la IM', 'ok']], stops: [58, 70, 58], at: [0, 2, 3] } },
            say: 'Predice. Un paciente con insuficiencia mitral primaria grave no tiene síntomas, y su fracción de expulsión es de cincuenta y ocho por ciento. ¿Su ventrículo está sano?',
            exp: 'No: ya está fallando, aunque el número parezca normal. En cada latido, el ventrículo vacía parte de su sangre hacia atrás, a la aurícula, una cámara de baja presión: es como empujar una puerta abierta. Por eso la fracción se ve mejor de lo que es: un ventrículo sano con insuficiencia anda arriba de sesenta por ciento. Sesenta o menos ya es disfunción, así que cincuenta y ocho, que en otro paciente parecería normal, aquí es daño. Con eso, o con un diámetro telesistólico de cuarenta milímetros o más, se opera aunque no haya síntomas.' },
          { v: { k: 'flow', t: 'IM primaria grave', steps: ['Síntomas → cirugía', 'FEVI ≤60% o DTS ≥40 mm → cirugía', 'Reparar mejor que reemplazar', 'Riesgo quirúrgico alto → TEER'] },
            say: 'El algoritmo de la primaria grave: con síntomas, cirugía. Sin síntomas, cirugía si ya hay disfunción del ventrículo. Siempre que se pueda, se repara la válvula en lugar de cambiarla. Y si el riesgo quirúrgico es muy alto, reparación transcatéter borde a borde.' },
          { v: { k: 'anim', id: 'mitral', step: 4, cap: 'TEER: un clip une las valvas' },
            say: 'En la reparación borde a borde, un clip toma las dos valvas por el centro y las une. Quedan dos orificios y el reflujo disminuye. En la insuficiencia secundaria se usa si persisten los síntomas a pesar del tratamiento óptimo de la insuficiencia cardiaca, como en el estudio COAPT.' }
        ] },
        { ch: 'IM aguda: la urgencia', sc: [
          { v: { k: 'case', t: 'Unidad coronaria · día 4', p: { name: 'Arturo', age: 64, sex: 'H', skin: '#C98B62', hair: '#4A3A2A', gown: '#7FB2E5' }, text: 'Día 4 de un IAM inferior. Disnea súbita, estertores bilaterales y un soplo sistólico apical nuevo.', vit: { PA: '86/54', FC: '122', SpO2: '84%' } },
            say: 'Arturo está en el cuarto día de un infarto inferior. De pronto tiene disnea intensa, estertores en ambos campos pulmonares y un soplo sistólico apical nuevo. Su presión cae a ochenta y seis de cincuenta y cuatro.' },
          { v: { k: 'anim', id: 'mitral', step: 3 },
            say: 'Se rompió el músculo papilar posteromedial, que tiene una sola fuente de irrigación. La valva queda flácida y la regurgitación es masiva. La aurícula es pequeña y no se distiende, así que la presión sube de golpe y llega a los pulmones: edema pulmonar y choque.' },
          { v: { k: 'quiz', q: '¿Qué haces con Arturo?', opts: ['Eco y cirugía urgente', 'AINE y colchicina', 'Eco de control en 3 meses'], a: 0 },
            say: 'Pausa. ¿Qué haces con Arturo?',
            exp: 'Ecocardiograma urgente y cirugía urgente. Mientras llega al quirófano, reduce la poscarga con nitroprusiato si la presión lo permite y coloca un balón de contrapulsación. Ojo: en la insuficiencia aguda, el soplo puede ser breve o incluso no oírse.' }
        ] },
        { ch: 'Repaso y trampas', sc: [
          { v: { k: 'vs', cmp: 'em-im', rows: [1, 2, 3, 5] },
            say: 'Repasemos lado a lado. La estenosis da retumbo diastólico con chasquido y primer ruido intenso, y dilata solo la aurícula. La insuficiencia da soplo holosistólico con tercer ruido, y dilata la aurícula y el ventrículo. Con estenosis y fibrilación, warfarina; con insuficiencia, puede ser un anticoagulante directo.' },
          { v: { k: 'tip', kind: 'trap', t: 'Prolapso mitral: de pie o con Valsalva el clic se adelanta y el soplo se alarga. El soplo de IM aumenta con la empuñadura sostenida.' },
            say: 'Dos maniobras que preguntan. En el prolapso mitral, al ponerse de pie o con Valsalva baja la precarga y el clic se adelanta. Y el soplo de la insuficiencia mitral aumenta con la empuñadura sostenida, porque sube la poscarga.' },
          { v: { k: 'tip', kind: 'pearl', t: 'EM: chasquido, retumbo, FA y warfarina; balón si la anatomía es favorable. IM: primero define primaria o secundaria; en la primaria se repara, en la secundaria se trata el ventrículo.' },
            say: 'La perla final. Estenosis mitral: chasquido, retumbo, fibrilación y warfarina, y balón si la anatomía es favorable. Insuficiencia: primero define si es primaria o secundaria, porque en la primaria se repara la válvula y en la secundaria se trata el ventrículo. Ahora ve a las preguntas del tema.' }
        ] }
      ],
      sections: [
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Estenosis</b>: obstáculo al llenado del VI → gradiente AI–VI → ↑ presión de la AI → congestión pulmonar e hipertensión pulmonar poscapilar → al final, falla del VD. El VI está protegido (normal o pequeño).</li>
<li>Todo lo que <b>acorta la diástole</b> la descompensa: taquicardia, FA, fiebre, ejercicio, embarazo. Por eso el betabloqueador mejora los síntomas.</li>
<li><b>Insuficiencia crónica</b>: sobrecarga de volumen → AI y VI se dilatan (hipertrofia excéntrica). La AI distensible amortigua la presión durante años. El VI vacía parte de su volumen hacia la AI, de baja presión: la FEVI “normal” sobreestima la función, y una FEVI ≤60% ya es disfunción.</li>
<li><b>Insuficiencia aguda</b>: la AI es pequeña y rígida → la presión se dispara (onda v gigante) → edema pulmonar súbito y choque, con soplo breve o incluso ausente.</li>
</ul>` },
        { h: 'Estenosis mitral', html: `
<ul>
<li>Causa principal: <b>fiebre reumática</b> (aún frecuente en México); más en mujeres. En adultos mayores: calcificación del anillo.</li>
<li>Fisiopatología: ↑ presión en aurícula izquierda → congestión pulmonar, <b>fibrilación auricular</b>, embolia, hipertensión pulmonar.</li>
<li>Clínica: disnea (empeora con taquicardia, embarazo o FA), hemoptisis, ronquera (compresión del laríngeo recurrente: síndrome de Ortner), embolia sistémica.</li>
<li>Exploración: <b>R1 intenso</b>, <b>chasquido de apertura</b>, <b>retumbo diastólico</b> en el ápex en decúbito lateral izquierdo, con refuerzo presistólico (desaparece en FA). Más grave cuanto más corto el intervalo R2–chasquido.</li>
<li>Gravedad (eco): área valvular <b>≤1.5 cm²</b> = significativa; ≤1.0 cm² = muy grave.</li>
<li>Tratamiento: diuréticos, control de la FC (betabloqueador). <b>Anticoagulación con warfarina</b> si hay FA, embolia previa o trombo en la aurícula (los ACOD no se usan en estenosis mitral reumática moderada-grave).</li>
<li>Intervención en estenosis significativa sintomática: <b>comisurotomía mitral percutánea</b> (valvuloplastia con balón) si la anatomía es favorable (Wilkins ≤8), sin trombo en la aurícula y sin insuficiencia mitral más que leve. Si no: cirugía. Sin síntomas, el balón se considera cuando hay alto riesgo: PSAP &gt;50 mmHg, FA nueva, embolia previa o deseo de embarazo.</li>
</ul>` },
        { h: 'Insuficiencia mitral', html: `
<ul>
<li><b>Primaria</b> (la válvula está dañada): prolapso o rotura de cuerdas (degenerativa), endocarditis, reumática.</li>
<li><b>Secundaria o funcional</b> (válvula normal, ventrículo o aurícula dilatados): miocardiopatía isquémica o dilatada, FA de larga evolución.</li>
<li>Clínica: <b>soplo holosistólico apical irradiado a la axila</b>, R3, desplazamiento del ápex.</li>
<li><b>Aguda</b>: rotura de músculo papilar (posteromedial, tras IAM inferior, días 2–7), rotura de cuerdas o endocarditis → edema pulmonar súbito y choque, con soplo a veces breve o ausente → cirugía urgente; como puente, nitroprusiato (si la PA lo permite) y balón de contrapulsación.</li>
<li>Grave (eco): orificio regurgitante ≥40 mm², volumen regurgitante ≥60 mL, fracción regurgitante ≥50%.</li>
</ul>` },
        { h: 'Cuándo intervenir en IM', html: `
<ul>
<li><b>Primaria grave</b>: cirugía si hay <b>síntomas</b>, o sin síntomas con <b>FEVI ≤60%</b> o <b>diámetro telesistólico ≥40 mm</b>. Considerarla con FA nueva o PSAP &gt;50 mmHg.</li>
<li>Se prefiere <b>reparar</b> la válvula sobre reemplazarla.</li>
<li>Alto riesgo quirúrgico: reparación transcatéter borde a borde (TEER).</li>
<li><b>Secundaria</b>: primero tratamiento óptimo de la insuficiencia cardiaca (incluye resincronización si está indicada). Si persisten los síntomas con anatomía adecuada: TEER (COAPT).</li>
<li><b>Prolapso mitral</b>: clic mesosistólico ± soplo tardío. Con Valsalva o al ponerse de pie (menos precarga) el clic se adelanta y el soplo se alarga.</li>
</ul>` },
        { h: 'Fármacos, procedimientos y prevención', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Opción</th><th>Cuándo</th><th>Ojo con</th></tr>
<tr><td>Diurético de asa</td><td>Congestión en EM o IM</td><td>Hipovolemia; no cambia la historia natural</td></tr>
<tr><td>Betabloqueador</td><td>EM con taquicardia o FA; embarazo</td><td>Alarga la diástole; evitar en IM aguda con choque</td></tr>
<tr><td>Warfarina (INR 2–3)</td><td>EM moderada-grave con FA, embolia previa o trombo en la AI</td><td>Los ACOD no se usan en EM reumática moderada-grave (INVICTUS)</td></tr>
<tr><td>Penicilina G benzatínica 1.2 M UI IM</td><td>Prevención secundaria de fiebre reumática, cada 3–4 semanas</td><td>Con valvulopatía residual: 10 años o hasta los 40 (lo más largo), a veces de por vida</td></tr>
<tr><td>Nitroprusiato y balón de contrapulsación</td><td>IM aguda, como puente a la cirugía</td><td>Hipotensión: el balón ayuda si la PA es baja</td></tr>
<tr><td>Tratamiento de la IC (BB, IECA/ARNI, ARM, iSGLT2, TRC)</td><td>IM secundaria con FEVI reducida: siempre primero</td><td>La IM puede disminuir al remodelar el VI</td></tr>
<tr><td>Comisurotomía mitral percutánea (balón)</td><td>EM significativa sintomática con anatomía favorable</td><td>Contraindicada con trombo en la AI, IM más que leve, calcificación importante o comisuras sin fusionar</td></tr>
<tr><td>Reparación quirúrgica</td><td>IM primaria grave con síntomas o con disfunción del VI</td><td>Preferida sobre el reemplazo</td></tr>
<tr><td>TEER (clip borde a borde)</td><td>IM primaria con riesgo quirúrgico alto; IM secundaria sintomática pese a tratamiento óptimo</td><td>COAPT positivo; MITRA-FR negativo (VI más dilatado)</td></tr>
</table></div>
<p><b>Puntaje de Wilkins</b> (eco): movilidad, engrosamiento, calcificación y afectación subvalvular, de 1 a 4 cada uno (máximo 16). ≤8 = anatomía favorable para el balón.</p>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Mujer joven con antecedente de fiebre reumática, disnea, FA y retumbo diastólico → <b>estenosis mitral</b>; anticoagula con <b>warfarina</b>.</li>
<li>Embarazada con EM que se descompensa en el 2º trimestre → <b>betabloqueador</b> (y diurético); si no basta, valvuloplastia con balón.</li>
<li>EM grave sintomática, Wilkins ≤8, sin trombo → <b>comisurotomía percutánea</b>. Trombo en la orejuela en el ETE → anticoagular y repetir el ETE, o cirugía.</li>
<li>Soplo holosistólico apical que irradia a la axila y aumenta con la empuñadura → <b>IM</b>. El de la MCH disminuye con la empuñadura y aumenta con Valsalva.</li>
<li>IM primaria grave asintomática con FEVI ≤60% o DTS ≥40 mm → <b>cirugía</b> (reparación).</li>
<li>IAM inferior, días 2–7, edema pulmonar súbito y soplo nuevo (o sin soplo) → <b>ruptura del papilar posteromedial</b>: eco y cirugía urgente.</li>
<li>Ronquera en una paciente con EM → <b>síndrome de Ortner</b> (la AI comprime el laríngeo recurrente). Retumbo apical en una insuficiencia aórtica grave → <b>Austin Flint</b>, no estenosis mitral.</li>
</ul>` }
      ],
      mnemo: { t: 'Estenosis mitral = “Chasquido y Retumbo”', d: 'Chasquido de apertura y Retumbo diastólico. Cuanto más pegado está el chasquido al R2, más estrecha la válvula.' },
      pearl: 'Embarazada con estenosis mitral que se descompensa en el segundo trimestre: el aumento del volumen y de la FC acorta la diástole. Betabloqueador y, si no basta, valvuloplastia con balón.',
      trap: 'Estenosis mitral reumática con FA: el anticoagulante es warfarina, no apixabán ni rivaroxabán (INVICTUS mostró más eventos con rivaroxabán).',
      guide: [
        'Umbrales para operar IM primaria asintomática: ACC/AHA 2020 usa FEVI ≤60% o DTSVI ≥40 mm. La ESC/EACTS 2025 mantiene FEVI ≤60% y considera índices ajustados por superficie corporal; confirma la cifra que use tu curso.',
        'Área para estenosis mitral significativa: ESC/EACTS usa ≤1.5 cm²; ACC/AHA 2020 define “grave” como ≤1.5 cm² y “muy grave” ≤1.0 cm².'
      ],
      refs: [
        'Otto CM, et al. 2020 ACC/AHA Guideline for the Management of Valvular Heart Disease. Circulation 2021.',
        'Praz F, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J 2025.',
        'Connolly SJ, et al. INVICTUS. N Engl J Med 2022.',
        'Stone GW, et al. COAPT. N Engl J Med 2018.'
      ]
    }
  },

  compares: {
    'em-im': {
      topic: 'mitral', a: 'Estenosis mitral', b: 'Insuficiencia mitral',
      rows: [
        ['Causa más común', 'Fiebre reumática', 'Degenerativa (prolapso) o secundaria (VI dilatado)'],
        ['Soplo', 'Retumbo diastólico + chasquido de apertura', 'Holosistólico apical irradiado a axila'],
        ['Ruidos', 'R1 intenso', 'R1 suave, R3'],
        ['Cámara que se dilata', 'Aurícula izquierda (VI normal)', 'Aurícula y ventrículo izquierdos'],
        ['Complicación típica', 'FA, embolia, hipertensión pulmonar', 'Disfunción del VI, FA'],
        ['Anticoagulante en FA', 'Warfarina', 'ACOD o warfarina'],
        ['Intervención', 'Valvuloplastia con balón si es favorable', 'Reparación quirúrgica; TEER si alto riesgo']
      ]
    }
  },

  anims: {
    mitral: {
      title: 'La válvula mitral: estenosis e insuficiencia',
      steps: [
        { cap: '<b>Estenosis mitral.</b> La fiebre reumática fusiona las comisuras y engruesa las valvas: en diástole la sangre pasa a chorro por un orificio estrecho (retumbo con chasquido de apertura). La presión de la AI sube, la AI se dilata y la congestión llega al pulmón.',
          labels: [[60, 24, 'AI dilatada'], [100, 52, 'Válvula estrecha'], [136, 22, 'Congestión'], [151, 48, 'P AI'], [130, 114, 'Retumbo']] },
        { cap: '<b>Fibrilación auricular y trombo.</b> La AI dilatada fibrila: se pierde la contracción auricular (y el refuerzo presistólico del soplo), la sangre se estanca en la orejuela y se forma un trombo que puede embolizar al cerebro. Anticoagula con warfarina.',
          labels: [[34, 35, 'Trombo'], [17, 50, 'Embolia'], [8, 101, 'FA'], [151, 48, 'P AI']] },
        { cap: '<b>Insuficiencia mitral crónica.</b> En sístole la válvula no cierra y parte de la sangre regresa a la AI (soplo holosistólico que irradia a la axila). La sobrecarga de volumen dilata la AI y el VI; la AI distensible amortigua la presión.',
          labels: [[60, 22, 'Reflujo'], [60, 78, 'VI dilatado'], [151, 48, 'P AI'], [130, 114, 'Holosistólico']] },
        { cap: '<b>Ruptura de músculo papilar.</b> Días 2–7 después de un IAM inferior se rompe el papilar posteromedial: la valva queda flácida y regurgita de golpe hacia una AI pequeña y rígida. La presión se dispara: edema pulmonar súbito y choque. Cirugía urgente.',
          labels: [[98, 84, 'Papilar roto'], [98, 40, 'Valva flácida'], [136, 22, 'Edema pulmonar'], [151, 48, 'P AI']] },
        { cap: '<b>Tratamiento percutáneo.</b> Por vena femoral y a través del tabique interauricular: en la estenosis, un balón separa las comisuras fusionadas (valvuloplastia); en la insuficiencia, un clip une las valvas por el centro (TEER) y deja dos orificios sin reflujo.',
          labels: [[46, 88, 'Balón (EM)'], [126, 88, 'Clip TEER (IM)'], [22, 112, 'Vía femoral']] }
      ]
    }
  },

  cards: [
    ['Causa principal de estenosis mitral', 'Fiebre reumática'],
    ['Soplo de estenosis mitral', 'Retumbo diastólico apical con chasquido de apertura y R1 intenso'],
    ['Gravedad de la EM por el intervalo R2-chasquido', 'Más corto = más grave'],
    ['Estenosis mitral significativa', 'Área ≤1.5 cm²'],
    ['EM + FA: anticoagulante', 'Warfarina (no ACOD)'],
    ['Tratamiento de EM con anatomía favorable', 'Comisurotomía mitral percutánea (balón)'],
    ['Soplo de insuficiencia mitral', 'Holosistólico apical irradiado a axila'],
    ['IM aguda tras IAM inferior', 'Rotura del músculo papilar posteromedial'],
    ['Cirugía en IM primaria asintomática', 'FEVI ≤60% o diámetro telesistólico ≥40 mm'],
    ['IM primaria: técnica preferida', 'Reparación sobre reemplazo'],
    ['IM secundaria: primer paso', 'Tratamiento óptimo de la insuficiencia cardiaca'],
    ['Prolapso mitral con Valsalva', 'El clic se adelanta y el soplo se alarga'],
    ['IM aguda: puente a la cirugía', 'Nitroprusiato (si la PA lo permite) y balón de contrapulsación'],
    ['IM aguda vs crónica: la aurícula', 'Aguda: AI pequeña y rígida → edema pulmonar súbito. Crónica: AI grande y distensible'],
    ['Prevención secundaria de fiebre reumática', 'Penicilina G benzatínica 1.2 millones UI IM cada 3–4 semanas'],
    ['Duración de la profilaxis con valvulopatía reumática', '10 años o hasta los 40 años (lo que dure más); a veces de por vida'],
    ['Puntaje de Wilkins', 'Movilidad, engrosamiento, calcificación y aparato subvalvular (1–4 cada uno); ≤8 = favorable para el balón']
  ],

  questions: [
    q({ id: 'mitral-01', dif: 1,
      stem: 'Mujer de 34 años con antecedente de fiebre reumática, disnea de esfuerzo y palpitaciones. Se ausculta R1 intenso, chasquido de apertura y retumbo diastólico apical. ¿Diagnóstico?',
      opts: ['Insuficiencia mitral', 'Estenosis mitral', 'Mixoma auricular izquierdo', 'Insuficiencia aórtica', 'Estenosis tricuspídea'],
      ans: 1,
      exp: 'R1 intenso + chasquido de apertura + retumbo diastólico apical: estenosis mitral, casi siempre reumática.',
      why: ['La insuficiencia mitral da soplo holosistólico apical irradiado a la axila, no retumbo diastólico con chasquido.', '', 'El mixoma puede imitarla con retumbo y un plop tumoral que cambia con la posición, pero no se relaciona con fiebre reumática.', 'La insuficiencia aórtica da soplo diastólico aspirativo; su retumbo de Austin Flint no tiene chasquido de apertura.', 'La estenosis tricuspídea se ausculta en el borde esternal izquierdo y aumenta con la inspiración.'],
      ref: 'ACC/AHA 2020 VHD' }),

    q({ id: 'mitral-02', dif: 2,
      stem: 'Mujer con estenosis mitral reumática moderada que desarrolla fibrilación auricular. ¿Anticoagulante?',
      opts: ['Apixabán 5 mg cada 12 h', 'Warfarina con INR de 2 a 3', 'Aspirina 100 mg al día', 'Rivaroxabán 20 mg al día', 'Ninguno si su CHA2DS2-VA es de 0'],
      ans: 1,
      exp: 'En estenosis mitral moderada-grave con FA, la anticoagulación está indicada sin importar el puntaje, y con warfarina: INVICTUS mostró más muertes y eventos con rivaroxabán.',
      why: ['Los ACOD no se recomiendan en estenosis mitral reumática moderada o grave; esos pacientes se excluyeron de sus estudios.', '', 'La aspirina no previene de forma suficiente la embolia en FA con estenosis mitral.', 'En FA con cardiopatía reumática el rivaroxabán tuvo más muertes y eventos que la warfarina (INVICTUS).', 'En estenosis mitral moderada o grave con FA se anticoagula sin importar el puntaje CHA2DS2-VA.'],
      ref: 'INVICTUS 2022 · ESC 2025' }),

    q({ id: 'mitral-03', dif: 2,
      stem: 'Mujer de 30 años con estenosis mitral grave sintomática (área 1.0 cm²), puntaje de Wilkins 7, sin trombo en la aurícula e insuficiencia mitral trivial. ¿Tratamiento de elección?',
      opts: ['Reemplazo valvular mitral quirúrgico', 'Comisurotomía mitral percutánea con balón', 'Diurético y betabloqueador sin intervención', 'Reparación transcatéter borde a borde', 'Vigilancia y esperar a que aparezca FA'],
      ans: 1,
      exp: 'Anatomía favorable (Wilkins ≤8), sin trombo y sin insuficiencia significativa: valvuloplastia con balón, con buenos resultados y sin cirugía abierta.',
      why: ['El reemplazo se reserva para anatomía desfavorable (Wilkins alto, calcificación) o insuficiencia mitral significativa.', '', 'Con estenosis grave sintomática el tratamiento médico solo alivia; está indicada la intervención.', 'La reparación borde a borde (TEER) es para insuficiencia mitral, no para estenosis.', 'La intervención se indica por síntomas y área valvular; no se espera a que aparezca FA.'],
      ref: 'ACC/AHA 2020 · ESC 2025' }),

    q({ id: 'mitral-04', dif: 2,
      stem: 'Hombre de 62 años en el día 4 de un IAM inferior presenta edema pulmonar súbito, hipotensión y un soplo sistólico apical nuevo. ¿Diagnóstico?',
      opts: ['Rotura de la pared libre del VI', 'Rotura de músculo papilar posteromedial', 'Rotura del septum interventricular', 'Reinfarto con isquemia de la pared lateral', 'Aneurisma ventricular izquierdo'],
      ans: 1,
      exp: 'El músculo papilar posteromedial tiene irrigación única (coronaria derecha o circunfleja), por eso se rompe en IAM inferior. Da insuficiencia mitral aguda: cirugía urgente.',
      why: ['La rotura de pared libre causa taponamiento y disociación electromecánica, no un soplo nuevo.', '', 'La rotura septal también da soplo nuevo, pero paraesternal izquierdo, con frémito y salto oximétrico en el VD.', 'Un reinfarto daría dolor y cambios nuevos en el ECG; el edema súbito con soplo apical al día 4 indica rotura mecánica.', 'El aneurisma ventricular es una complicación tardía que da IC, arritmias y ST persistente, no soplo agudo.'],
      ref: 'ESC 2023 SCA' }),

    q({ id: 'mitral-05', dif: 2,
      stem: 'Hombre de 55 años asintomático con insuficiencia mitral primaria grave por prolapso. Eco: FEVI 58%, diámetro telesistólico 42 mm. ¿Manejo?',
      opts: ['Vigilancia con eco cada 6 a 12 meses', 'Reparación quirúrgica de la mitral', 'IECA y eco de control en 6 meses', 'Reparación transcatéter borde a borde', 'Reemplazo mitral al aparecer síntomas'],
      ans: 1,
      exp: 'IM primaria grave con datos de disfunción del VI (FEVI ≤60% o DTS ≥40 mm) aunque no tenga síntomas: cirugía, de preferencia reparación.',
      why: ['Con FEVI ≤60 % o diámetro telesistólico ≥40 mm ya hay disfunción del VI; vigilar no basta.', '', 'En IM primaria los vasodilatadores no retrasan la cirugía ni cambian la historia natural.', 'La TEER se reserva para riesgo quirúrgico alto o prohibitivo; a los 55 años la reparación quirúrgica es mejor.', 'Si se espera a los síntomas, la disfunción del VI puede ser irreversible; la indicación de cirugía ya existe.'],
      ref: 'ACC/AHA 2020 VHD' }),

    q({ id: 'mitral-06', dif: 2,
      stem: 'Paciente con miocardiopatía isquémica, FEVI 30% e insuficiencia mitral grave secundaria. Primer paso:',
      opts: ['Reemplazo valvular mitral con preservación de cuerdas', 'Tratamiento médico óptimo de la IC con FEr', 'Reparación transcatéter borde a borde', 'Anticoagulación con warfarina de por vida', 'Valvuloplastia mitral con balón'],
      ans: 1,
      exp: 'En IM secundaria el problema es el ventrículo: primero se optimiza el tratamiento de la IC con FE reducida (y resincronización si está indicada). Si persiste la IM grave con síntomas, se considera TEER.',
      why: ['En IM secundaria el problema es el ventrículo; la cirugía valvular aislada no es el primer paso ni mejora la supervivencia.', '', 'La TEER se considera solo si la IM grave persiste con síntomas pese al tratamiento óptimo de la IC.', 'La anticoagulación no corrige la IM ni la disfunción ventricular; se indica por FA u otra causa.', 'La valvuloplastia con balón trata la estenosis mitral, no la insuficiencia.'],
      ref: 'ESC 2025 VHD · COAPT' }),

    q({ id: 'mitral-07', dif: 1,
      stem: 'Mujer de 28 años con clic mesosistólico seguido de soplo sistólico tardío. Al ponerse de pie, el clic aparece antes. ¿Diagnóstico?',
      opts: ['Válvula aórtica bicúspide', 'Prolapso de válvula mitral', 'Miocardiopatía hipertrófica', 'Comunicación interauricular', 'Estenosis mitral'],
      ans: 1,
      exp: 'Al ponerse de pie baja la precarga, el ventrículo se hace más pequeño y la válvula prolapsa antes: el clic se adelanta.',
      why: ['La válvula aórtica bicúspide da un clic de eyección temprano que no se mueve con los cambios de posición.', '', 'En la miocardiopatía hipertrófica el soplo aumenta de pie, pero no hay clic mesosistólico.', 'La comunicación interauricular da desdoblamiento fijo del R2 y soplo de flujo pulmonar, sin clic.', 'La estenosis mitral da chasquido de apertura y retumbo diastólico, no clic ni soplo sistólico.'],
      ref: 'Harrison 21e' }),

    q({ id: 'mitral-08', dif: 2,
      stem: 'Embarazada de 24 semanas con estenosis mitral moderada presenta disnea y FC de 118 en ritmo sinusal. ¿Primer fármaco?',
      opts: ['Digitálico (digoxina)', 'Betabloqueador (metoprolol)', 'IECA (enalapril)', 'Antiarrítmico (amiodarona)', 'Antagonista de aldosterona (espironolactona)'],
      ans: 1,
      exp: 'La taquicardia acorta la diástole y eleva la presión en la aurícula. El betabloqueador alarga el llenado diastólico. Diuréticos de asa si hay congestión. Los IECA están contraindicados en el embarazo.',
      why: ['La digoxina controla poco la frecuencia en ritmo sinusal; se usa sobre todo en FA.', '', 'Los IECA están contraindicados en el embarazo por toxicidad renal fetal.', 'La amiodarona no trata la taquicardia sinusal y en el embarazo causa alteraciones tiroideas fetales.', 'La espironolactona tiene efecto antiandrogénico en el feto y no trata la taquicardia.'],
      ref: 'ESC 2025 VHD · ESC 2018 Embarazo' }),

    q({ id: 'mitral-09', dif: 3,
      stem: '¿Qué hallazgo auscultatorio indica una estenosis mitral más grave?',
      opts: ['Retumbo diastólico más corto', 'Intervalo R2–chasquido más corto', 'R1 más suave y apagado', 'Chasquido de apertura más intenso', 'Soplo holosistólico apical agregado'],
      ans: 1,
      exp: 'Con más presión en la aurícula, la válvula se abre antes tras el cierre aórtico: el chasquido se acerca al R2. Además el retumbo se alarga.',
      why: ['En la estenosis grave el retumbo se alarga, porque el gradiente persiste durante más tiempo en la diástole.', '', 'Un R1 suave aparece cuando la válvula se calcifica, pero no mide la gravedad por sí solo.', 'La intensidad del chasquido depende de la movilidad de las valvas, no del grado de estenosis.', 'Un soplo holosistólico apical indica insuficiencia mitral agregada, no mayor estenosis.'],
      ref: 'Harrison 21e' }),

    q({ id: 'mitral-10', dif: 2,
      stem: 'Hombre de 82 años con insuficiencia mitral primaria grave sintomática y riesgo quirúrgico muy alto (STS 12%). Anatomía adecuada. ¿Opción?',
      opts: ['Reparación quirúrgica abierta con anillo', 'Reparación transcatéter borde a borde', 'Valvuloplastia mitral percutánea con balón', 'Diurético de asa y vasodilatador crónico', 'Trasplante cardiaco ortotópico'],
      ans: 1,
      exp: 'Con riesgo quirúrgico prohibitivo (STS 12%) y anatomía favorable, la reparación transcatéter borde a borde (TEER) mejora síntomas y calidad de vida.',
      why: ['Con STS de 12 % el riesgo quirúrgico es muy alto (más de 8 %); la cirugía abierta se prefiere en riesgo bajo o intermedio.', '', 'La valvuloplastia con balón trata la estenosis mitral reumática, no la insuficiencia mitral primaria.', 'El tratamiento médico alivia la congestión, pero existe una opción intervencionista que mejora síntomas y calidad de vida.', 'A los 82 años y con una valvulopatía corregible no es candidato a trasplante cardiaco.'],
      ref: 'ACC/AHA 2020 VHD' }),

    q({ id: 'mitral-11', dif: 3,
      stem: 'Hombre de 58 años con prolapso mitral conocido que presenta disnea súbita y ortopnea. PA 96/60 mmHg, FC 118, estertores bilaterales. El eco muestra una valva posterior flácida por rotura de cuerdas, con insuficiencia mitral grave y AI de tamaño normal. ¿Cuál es el manejo más adecuado?',
      opts: ['Metoprolol IV para bajar la FC y furosemida en bolo', 'Balón de contrapulsación y cirugía mitral urgente', 'Furosemida IV y reparación mitral electiva en 3 meses', 'Cristaloide 2 L en bolo y norepinefrina en infusión', 'Valvuloplastia mitral percutánea con balón urgente'],
      ans: 1,
      exp: 'IM aguda grave (rotura de cuerdas): la AI pequeña y rígida no amortigua el reflujo y aparece edema pulmonar. Reducir la poscarga (nitroprusiato, si la PA lo permite) favorece el flujo hacia la aorta; el balón de contrapulsación lo logra aun con PA baja, y ambos son el puente a la cirugía urgente, de preferencia reparación.',
      why: ['El betabloqueador quita la taquicardia compensadora y deprime la contractilidad: puede precipitar choque.', '', 'Con edema pulmonar e hipotensión por IM aguda no se puede esperar meses; la cirugía es urgente.', 'Un bolo de 2 L empeora el edema pulmonar; la IM aguda necesita reducir la poscarga, no más volumen.', 'La valvuloplastia con balón es para estenosis mitral; aquí hay insuficiencia por rotura de cuerdas.'],
      ref: 'ACC/AHA 2020 VHD · ESC/EACTS 2025' }),

    q({ id: 'mitral-12', dif: 2,
      stem: 'Mujer de 24 años con estenosis mitral reumática moderada; su último episodio de fiebre reumática fue a los 14 años. Pregunta si debe seguir con la penicilina que le aplican cada mes. ¿Qué le indicas?',
      opts: ['Suspenderla: ya cumplió 10 años sin recaída', 'Continuarla cada 3–4 semanas hasta los 40 años', 'Cambiarla por amoxicilina antes del dentista', 'Cambiarla a penicilina V oral por 5 años', 'Aplicarla cuando tenga faringitis'],
      ans: 1,
      exp: 'Prevención secundaria de fiebre reumática: penicilina G benzatínica 1.2 millones UI IM cada 3–4 semanas. Con carditis y valvulopatía residual se mantiene 10 años después del último episodio o hasta los 40 años, lo que dure más (a veces de por vida). Ella tiene 24 años: le faltan al menos 16 años.',
      why: ['Los 10 años tras el último episodio son un mínimo; con valvulopatía residual se sigue hasta los 40 años o más.', '', 'La profilaxis de endocarditis antes del dentista no previene recaídas de fiebre reumática.', 'La penicilina V oral es menos eficaz, y 5 años (o hasta los 21) es la duración para fiebre reumática sin carditis.', 'Las recaídas pueden seguir a infecciones estreptocócicas asintomáticas; la profilaxis debe ser continua.'],
      ref: 'AHA 2009 fiebre reumática · GPC México' }),

    q({ id: 'mitral-13', dif: 3,
      stem: 'Mujer de 38 años con estenosis mitral reumática grave y sintomática (área 0.9 cm²), Wilkins 7 e insuficiencia mitral leve. Está en FA. El eco transesofágico previo a la valvuloplastia muestra un trombo en la orejuela izquierda. ¿Qué haces?',
      opts: ['Valvuloplastia con balón en el mismo procedimiento', 'Warfarina y repetir el ETE antes de la valvuloplastia', 'Cambiar a apixabán y hacer la valvuloplastia en 48 h', 'Cardioversión eléctrica guiada por ETE y luego valvuloplastia', 'Trombólisis con alteplasa y luego valvuloplastia'],
      ans: 1,
      exp: 'El trombo en la AI contraindica la comisurotomía percutánea (riesgo de embolia al manipular la aurícula). Se anticoagula con warfarina y se repite el ETE en algunas semanas: si el trombo desaparece, se hace la valvuloplastia; si persiste, cirugía (comisurotomía abierta o reemplazo con exclusión de la orejuela).',
      why: ['Con trombo en la orejuela, pasar el catéter por la aurícula puede embolizarlo al cerebro.', '', 'Los ACOD no se recomiendan en estenosis mitral reumática moderada o grave; se usa warfarina.', 'Cardiovertir con un trombo en la orejuela puede embolizarlo; primero hay que resolverlo con anticoagulación.', 'La trombólisis no está indicada para un trombo auricular en un paciente estable y aumenta el riesgo de embolia y sangrado.'],
      ref: 'ACC/AHA 2020 VHD · ESC/EACTS 2025' }),

    q({ id: 'mitral-14', dif: 3,
      stem: 'Hombre de 70 años con miocardiopatía isquémica, FEVI 30% e insuficiencia mitral secundaria grave. Lleva 6 meses con tratamiento óptimo (sacubitrilo/valsartán, bisoprolol, espironolactona y dapagliflozina) y resincronizador. Sigue en clase III de la NYHA. Diámetro telesistólico 55 mm. Alto riesgo quirúrgico. ¿Siguiente paso?',
      opts: ['Reemplazo valvular mitral quirúrgico abierto', 'Reparación transcatéter borde a borde (TEER)', 'Valvuloplastia mitral percutánea con balón', 'Suspender el bisoprolol para mejorar el gasto', 'Agregar digoxina y revalorar en 6 meses'],
      ans: 1,
      exp: 'En la IM secundaria grave que sigue sintomática a pesar del tratamiento óptimo de la IC (incluida la resincronización), con anatomía adecuada y sin dilatación extrema del VI, la TEER redujo hospitalizaciones y muerte (COAPT). La cirugía aislada de una IM secundaria no ha demostrado mejorar la supervivencia.',
      why: ['Con alto riesgo quirúrgico, la cirugía aislada de la IM secundaria no ha demostrado mejorar la supervivencia.', '', 'La valvuloplastia con balón trata la estenosis mitral, no la insuficiencia secundaria.', 'El betabloqueador es parte del tratamiento que reduce la mortalidad en la IC con FE reducida; no se suspende.', 'La digoxina puede aliviar síntomas, pero no corrige la insuficiencia mitral ni mejora el pronóstico.'],
      ref: 'COAPT · ESC/EACTS 2025 · ACC/AHA 2020' }),

    q({ id: 'mitral-15', dif: 2,
      stem: 'Hombre de 50 años con soplo sistólico apical que se irradia a la axila. El soplo aumenta con la empuñadura sostenida y no cambia con la maniobra de Valsalva. ¿Diagnóstico más probable?',
      opts: ['Miocardiopatía hipertrófica obstructiva', 'Estenosis aórtica', 'Insuficiencia mitral', 'Comunicación interauricular', 'Soplo inocente'],
      ans: 2,
      exp: 'La empuñadura aumenta la poscarga: más sangre regresa a la AI y el soplo de IM (y de CIV) aumenta. En la MCH y en la estenosis aórtica el soplo disminuye con la empuñadura. Con Valsalva baja la precarga: aumenta el de la MCH y disminuyen casi todos los demás.',
      why: ['Su soplo disminuye con la empuñadura y aumenta con Valsalva.', 'Es eyectivo en el foco aórtico, irradia a carótidas y disminuye con la empuñadura.', '', 'Da desdoblamiento fijo del R2 y soplo de flujo pulmonar.', 'No es holosistólico ni irradia a la axila.'],
      ref: 'Harrison 21e' }),
    { topic: 'mitral', subj: 'cardio', id: 'mitral-16', dif: 3, stem: 'Hombre de 46 años con válvula aórtica bicúspide conocida y disnea de esfuerzo progresiva. Nunca tuvo fiebre reumática. PA 158/48 mmHg y pulso saltón. Soplo diastólico decreciente en el borde esternal izquierdo y, en el ápex, retumbo mesodiastólico de baja frecuencia sin chasquido de apertura; R1 normal y sin soplo holosistólico apical. Eco: valvas mitrales delgadas y móviles, área mitral 4.2 cm² y VI dilatado. ¿Cuál es la causa más probable del retumbo apical?', opts: ['Estenosis mitral reumática con calcificación del anillo', 'Insuficiencia aórtica grave con soplo de Austin Flint', 'Insuficiencia mitral grave con flujo diastólico aumentado', 'Mixoma de la aurícula izquierda que obstruye la mitral', 'Estenosis tricuspídea con soplo transmitido al ápex'], ans: 1,
      exp: 'Presión diferencial amplia, pulso saltón y soplo diastólico decreciente en el borde esternal izquierdo indican insuficiencia aórtica grave, aquí por válvula bicúspide. El chorro regurgitante choca con la valva mitral anterior y crea un retumbo apical funcional: el soplo de Austin Flint. Se distingue de la estenosis mitral porque no hay chasquido, el R1 no es intenso y el área mitral es normal.', why: ['El área mitral de 4.2 cm² con valvas delgadas descarta estenosis; además falta el chasquido y el R1 no está intenso.', '', 'La insuficiencia mitral grave daría un soplo holosistólico apical irradiado a la axila, que este paciente no tiene.', 'El mixoma se vería en el eco como una masa en la aurícula y suele dar síntomas posturales y constitucionales.', 'La estenosis tricuspídea se ausculta en el borde esternal izquierdo bajo y aumenta con la inspiración, no en el ápex.'], ref: 'Harrison 21e' },
    { topic: 'mitral', subj: 'cardio', id: 'mitral-17', dif: 2, stem: 'Mujer de 41 años con estenosis mitral reumática grave (área 0.9 cm²) y fibrilación auricular, que no acude a control desde hace 3 años. Desde hace 2 meses tiene voz ronca, sin tos, fiebre, tabaquismo ni pérdida de peso. La laringoscopia muestra parálisis de la cuerda vocal izquierda con mucosa normal. El eco reporta una aurícula izquierda de 68 mm. ¿Qué mecanismo explica su ronquera?', opts: ['Edema de las cuerdas vocales por congestión venosa sistémica grave', 'Infarto del tronco cerebral por un émbolo de la orejuela', 'Compresión del nervio laríngeo recurrente izquierdo por la AI', 'Infiltración reumática de la mucosa laríngea', 'Laringitis por reflujo al comprimir la AI el esófago'], ans: 2,
      exp: 'Es el síndrome de Ortner: la aurícula izquierda gigante comprime el nervio laríngeo recurrente izquierdo, que rodea el arco aórtico, y paraliza la cuerda vocal. Es una pista clásica de estenosis mitral de larga evolución, junto con la hemoptisis, la FA y la embolia sistémica.', why: ['La congestión no paraliza una cuerda vocal; el edema laríngeo sería bilateral y se vería en la mucosa.', 'Un infarto del tronco que afecte al núcleo ambiguo daría otros déficits neurológicos, no una disfonía aislada de 2 meses.', '', 'La fiebre reumática no infiltra la laringe, y la laringoscopia muestra parálisis con mucosa normal.', 'La AI dilatada puede dar disfagia al comprimir el esófago, pero el reflujo no paraliza una cuerda vocal.'], ref: 'Harrison 21e' },
    { topic: 'mitral', subj: 'cardio', id: 'mitral-18', dif: 2, stem: 'Mujer de 50 años con estenosis mitral reumática grave sin tratamiento. Desde hace 4 meses tiene aumento del perímetro abdominal y edema de piernas. Yugulares ingurgitadas, hepatomegalia dolorosa, ascitis y soplo holosistólico en el borde esternal izquierdo bajo que aumenta con la inspiración. Albúmina 3.8 g/dL; examen general de orina sin proteínas. Eco: área mitral 0.8 cm², PSAP 78 mmHg, VD dilatado y VI de tamaño normal con FEVI 62 %. ¿Qué complicación explica su cuadro actual?', opts: ['Hipertensión pulmonar con falla del VD', 'Disfunción sistólica del VI por sobrecarga', 'Pericarditis constrictiva de origen reumático', 'Cirrosis hepática por hepatitis viral', 'Síndrome nefrótico con hipoalbuminemia'], ans: 0,
      exp: 'La presión alta de la AI se transmite al pulmón: primero hipertensión pulmonar poscapilar y luego un componente arteriolar. El VD se hipertrofia, se dilata y falla, con insuficiencia tricuspídea funcional (soplo que aumenta con la inspiración), yugulares ingurgitadas, hepatomegalia y ascitis. El VI, detrás de la válvula estrecha, sigue normal o pequeño.', why: ['', 'En la estenosis mitral el VI está protegido; aquí es de tamaño normal con FEVI de 62 %.', 'La constricción no explica una PSAP de 78 mmHg con VD dilatado, y la fiebre reumática rara vez deja constricción.', 'La albúmina normal, las yugulares ingurgitadas y la estenosis grave indican una ascitis de origen cardiaco, no cirrosis.', 'No hay proteinuria y la albúmina es de 3.8 g/dL, así que el edema no es por síndrome nefrótico.'], ref: 'Harrison 21e' },
    { topic: 'mitral', subj: 'cardio', id: 'mitral-19', dif: 3, stem: 'Hombre de 49 años con estenosis mitral reumática y disnea de medianos esfuerzos (NYHA III) pese a bisoprolol y furosemida. Ritmo sinusal. Eco: área mitral 1.0 cm², valvas engrosadas con calcificación extensa y aparato subvalvular fusionado (Wilkins 12), insuficiencia mitral moderada y sin trombo en la AI. FEVI 60 %. Riesgo quirúrgico bajo. ¿Cuál es el tratamiento más adecuado?', opts: ['Comisurotomía mitral percutánea con balón', 'Cambio valvular mitral quirúrgico', 'Reparación transcatéter borde a borde', 'Aumentar diurético y eco de control en 1 año', 'Agregar digoxina y reevaluar en 6 meses'], ans: 1,
      exp: 'Tiene estenosis mitral significativa (≤1.5 cm²) y sintomática, así que se interviene. Pero la anatomía es desfavorable para el balón: Wilkins >8, calcificación, fusión subvalvular e insuficiencia más que leve. Con riesgo quirúrgico bajo, la opción es la cirugía, casi siempre cambio valvular.', why: ['Con Wilkins mayor de 8, calcificación extensa e insuficiencia moderada, el balón da mal resultado y puede causar insuficiencia grave.', '', 'El clip borde a borde trata la insuficiencia mitral; en una válvula estenótica aumentaría el gradiente.', 'Una estenosis significativa con síntomas pese al tratamiento médico es indicación de intervenir, no de vigilar.', 'En ritmo sinusal la digoxina no alarga la diástole ni cambia la evolución de una estenosis que ya requiere intervención.'], ref: 'ACC/AHA 2020 valvulopatías' },
    { topic: 'mitral', subj: 'cardio', id: 'mitral-20', dif: 3, stem: 'Hombre de 57 años sin síntomas, con insuficiencia mitral degenerativa grave por prolapso de la valva posterior; camina 5 km diarios sin disnea. Ritmo sinusal, PA 124/78 mmHg. Eco: volumen regurgitante 70 mL, FEVI 57 %, diámetro telesistólico 38 mm, PSAP 32 mmHg. Su cardiólogo indica reparación quirúrgica y él pregunta por qué, si su fracción de expulsión le parece normal. ¿Qué mecanismo explica que esta FEVI ya indique disfunción del VI?', opts: ['La hipertrofia concéntrica eleva la FEVI y oculta la disfunción', 'La fuga aumenta la poscarga y obliga al VI a contraerse menos', 'La fuga reduce la precarga y baja la FEVI por Frank-Starling', 'La fuga a una AI de baja presión baja la poscarga e infla la FEVI', 'La FA asociada hace que la FEVI medida subestime la función'], ans: 3,
      exp: 'En la IM grave el VI vacía parte de su volumen hacia la aurícula, una cámara de baja presión: trabaja con poscarga baja y su FEVI se ve mejor de lo que es. Un VI sano con IM grave tiene FEVI >60 %; por eso una FEVI ≤60 % o un diámetro telesistólico ≥40 mm ya indican disfunción y la reparación, aunque no haya síntomas.', why: ['La insuficiencia mitral crónica es una sobrecarga de volumen que produce hipertrofia excéntrica y dilatación, no hipertrofia concéntrica.', 'En la insuficiencia mitral la poscarga está disminuida, no aumentada, porque el VI se vacía también hacia la aurícula.', 'La sobrecarga de volumen aumenta la precarga del VI en cada diástole; no la reduce.', '', 'Está en ritmo sinusal, y la FA no explicaría por qué una FEVI de 57 % es anormal en la insuficiencia mitral.'], ref: 'ACC/AHA 2020 valvulopatías' },
    { topic: 'mitral', subj: 'cardio', id: 'mitral-21', dif: 2, stem: 'Hombre de 72 años con insuficiencia mitral primaria moderada por prolapso, en seguimiento con eco anual. Acude por palpitaciones de 3 días. Es hipertenso y diabético, sin EVC ni sangrado previo. Creatinina 1.0 mg/dL. ECG: fibrilación auricular con FC de 88 lpm. Eco: sin estenosis mitral, FEVI 62 % y sin prótesis valvulares. CHA₂DS₂-VA de 3. ¿Cuál es la anticoagulación más adecuada?', opts: ['Warfarina con INR de 2 a 3: toda valvulopatía la requiere', 'Warfarina con INR de 2.5 a 3.5 por el prolapso mitral', 'Ácido acetilsalicílico, porque su FA es valvular', 'Sin anticoagulante hasta reparar la válvula mitral', 'Apixabán: la insuficiencia mitral no impide los ACOD'], ans: 4,
      exp: 'La “FA valvular” que obliga a usar warfarina se limita a la estenosis mitral moderada a grave y a las prótesis mecánicas. En la insuficiencia mitral, como en casi todas las valvulopatías nativas, se prefieren los ACOD; con CHA₂DS₂-VA de 3, apixabán. La trampa es aplicar a cualquier soplo la regla de la estenosis mitral (INVICTUS).', why: ['Solo la estenosis mitral moderada a grave y las prótesis mecánicas obligan a warfarina; la insuficiencia mitral admite ACOD.', 'El INR de 2.5 a 3.5 se usa en prótesis mecánicas mitrales, no en una válvula nativa con prolapso.', 'La aspirina no previene de forma adecuada la embolia en la FA, y esta no es una FA por estenosis mitral.', 'Con CHA₂DS₂-VA de 3 se anticoagula desde ahora; la reparación valvular no elimina el riesgo embólico de la FA.', ''], ref: 'ESC 2024 FA; ACC/AHA 2020 valvulopatías' },
    { topic: 'mitral', subj: 'cardio', id: 'mitral-22', dif: 3, stem: 'Hombre de 66 años en el día 4 de un IAM inferior presenta disnea súbita, estertores bilaterales y PA 86/52 mmHg. Se ausculta un soplo sistólico apical suave y breve, sin frémito. Catéter de arteria pulmonar: presión de enclavamiento media 30 mmHg con ondas v gigantes de 55 mmHg; saturación de O₂ de 58 % en la aurícula derecha y de 59 % en la arteria pulmonar. ¿Cómo interpretas estos hallazgos?', opts: ['Insuficiencia mitral aguda por rotura del papilar', 'Rotura del tabique interventricular con cortocircuito', 'Infarto del VD con falla derecha predominante', 'Taponamiento por rotura de la pared libre del VI', 'Choque cardiogénico por falla de bomba sin daño valvular'], ans: 0,
      exp: 'La sangre que regresa a una AI pequeña y rígida dispara su presión en sístole: ondas v gigantes en el enclavamiento y edema pulmonar súbito. Sin salto de saturación entre la aurícula derecha y la arteria pulmonar se descarta la comunicación interventricular. Tras un IAM inferior se rompe el papilar posteromedial, que tiene una sola arteria; requiere cirugía urgente.', why: ['', 'La rotura del tabique daría un salto de saturación de O₂ entre la aurícula derecha y la arteria pulmonar, que aquí no existe.', 'En el infarto del VD la presión de enclavamiento es normal o baja y los pulmones están limpios, no 30 mmHg con estertores.', 'El taponamiento iguala las presiones diastólicas de las cavidades y no produce ondas v gigantes en el enclavamiento.', 'La falla de bomba eleva el enclavamiento, pero las ondas v gigantes con soplo nuevo indican regurgitación mitral aguda.'], ref: 'Harrison 21e' }
  ]
};
