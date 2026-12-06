// Tema 30 · Abordaje del paciente reumatológico (Reumatología, semanas 1–2)
const T = { topic: 'abordaje', subj: 'reuma' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    abordaje: {
      hook: 'Antes de pedir anticuerpos, cuenta articulaciones, mide el tiempo de rigidez y decide si el dolor es articular o periarticular. Y ante una monoartritis aguda: punciona.',
      nn: [],
      yt: 'approach to joint pain arthritis',
      anim: 'abordaje',
      compare: ['articular-periarticular', 'inflamatorio-mecanico'],
      video: [
        { ch: 'Cinco preguntas', sc: [
          { v: { k: 'title', t: 'Abordaje del paciente reumatológico', s: 'Tema 30 · Reumatología' },
            say: 'Bienvenido a la guardia. Antes de pedir anticuerpos, un buen reumatólogo hace cinco preguntas junto a la cama. En este video vas a aprender a contestarlas y a reconocer la única urgencia que no puede esperar: la monoartritis aguda.' },
          { v: { k: 'list', t: 'Las cinco preguntas', items: ['¿Articular o periarticular?', '¿Inflamatorio o mecánico?', '¿Cuántas? Mono, oligo o poli', '¿Cuánto tiempo? Aguda <6 sem o crónica', '¿Cuáles? Simetría, tamaño, axial'] },
            say: 'Estas son las cinco preguntas. ¿El dolor viene de la articulación o de fuera de ella? ¿Es inflamatorio o mecánico? ¿Cuántas articulaciones están afectadas? ¿Cuánto tiempo lleva, menos o más de seis semanas? Y ¿cuáles son: grandes o pequeñas, simétricas o no, periféricas o de la columna?' }
        ] },
        { ch: '¿Articular o periarticular?', sc: [
          { v: { k: 'anim', id: 'abordaje', step: 0 },
            say: 'Primera pregunta. Si el problema está dentro de la articulación, duele en todo el arco de movimiento, tanto si el paciente se mueve como si tú lo mueves. Si el problema es periarticular, como un tendón o una bursa, duele con un movimiento activo específico, y el movimiento pasivo casi no duele.' },
          { v: { k: 'vs', cmp: 'articular-periarticular', rows: [1, 3, 4] },
            say: 'Explora así. En la articulación, el dolor a la palpación es difuso en la línea articular y el rango pasivo está limitado. En lo periarticular, el dolor es puntual sobre el tendón, la bursa o la entesis, y el rango pasivo se conserva. Ejemplos: bursitis, tendinitis y entesitis.' },
          { v: { k: 'quiz', q: 'Hombro: duele al elevar el brazo activamente entre 60° y 120°; el pasivo es casi completo. ¿Origen?', opts: ['Articular: artritis glenohumeral', 'Periarticular: manguito rotador'], a: 1 },
            say: 'Pausa. A una mujer le duele el hombro cuando ella eleva el brazo, entre sesenta y ciento veinte grados, pero cuando tú lo mueves el arco es casi completo. ¿De dónde viene el dolor?',
            exp: 'Es periarticular: una tendinopatía del manguito rotador con arco doloroso. Si fuera artritis de la articulación, dolerían y se limitarían tanto el movimiento activo como el pasivo.' }
        ] },
        { ch: '¿Inflamatorio o mecánico?', sc: [
          { v: { k: 'anim', id: 'abordaje', step: 1 },
            say: 'Segunda pregunta. El dolor inflamatorio tiene rigidez al despertar que dura más de una hora y mejora conforme el paciente se mueve. El dolor mecánico casi no da rigidez, menos de media hora, y empeora con el uso, así que es peor al final del día.' },
          { v: { k: 'mech', t: 'Por qué la rigidez inflamatoria cede al moverse',
              nodes: [{ id: 'sin', l: 'Sinovitis', ic: 'immune', st: 'up', at: [0, 0] }, { id: 'quie', l: 'Horas quieto', ic: 'gauge', at: [0, 2] },
                { id: 'liq', l: 'Líquido', ic: 'fluid', st: 'up', at: [1, 1] }, { id: 'rig', l: 'Rígido al alba', ic: 'joint', st: 'bad', at: [2, 1] }],
              links: [['sin', 'liq'], ['quie', 'liq'], ['liq', 'rig']],
              beats: ['sin', 'quie', 'liq', 'rig'],
              block: { at: 'liq', by: 'Moverse', ic: 'muscle' },
              at: [0, 1, 2, 3, 4] },
            say: 'En el dolor inflamatorio, la membrana sinovial está inflamada y deja salir líquido de más: es la sinovitis. Durante la noche la articulación pasa horas sin moverse, y nada empuja ese líquido hacia fuera. El líquido se acumula dentro y alrededor de la articulación, como en una esponja empapada. Al despertar, la articulación está hinchada y tiesa: esa es la rigidez matutina larga. Al moverse, los músculos exprimen ese líquido hacia las venas y los linfáticos, y la rigidez cede. En el dolor mecánico casi no hay sinovitis: la rigidez dura minutos y el dolor empeora con el uso.' },
          { v: { k: 'vs', cmp: 'inflamatorio-mecanico', rows: [3, 5, 6] },
            say: 'Busca más pistas. En el inflamatorio hay sinovitis: aumento de volumen blando y calor. Puede haber fiebre, fatiga y pérdida de peso, y la velocidad de sedimentación y la proteína C reactiva suben. En el mecánico hay crepitación y crecimiento óseo, con laboratorios normales. El ejemplo clásico es la osteoartritis.' },
          { v: { k: 'range', t: 'Rigidez matutina en minutos', unit: 'min', min: 0, max: 120,
              bands: [[30, 'Mecánica', 'ok'], [60, 'Zona gris', 'warn'], [120, 'Inflamatoria', 'bad']],
              stops: [15, 45, 90] },
            say: 'Mide la rigidez de la mañana en minutos: hasta treinta es la del dolor mecánico, como en la osteoartritis. De treinta a sesenta es zona gris: algunos textos ya la llaman inflamatoria. Más de sesenta minutos orienta a inflamación, y mientras más dure, más probable es que lo sea.' }
        ] },
        { ch: 'Cuántas, cuáles y desde cuándo', sc: [
          { v: { k: 'anim', id: 'abordaje', step: 2 },
            say: 'Tercera pregunta: cuenta. Una sola articulación es monoartritis, y te obliga a pensar en infección o cristales. De dos a cuatro es oligoartritis, típica de las espondiloartritis y la artritis reactiva. Cinco o más es poliartritis: artritis reumatoide, lupus o una infección viral.' },
          { v: { k: 'organ', t: 'El patrón de la artritis reumatoide', stage: 1,
              ids: ['articular-capsules-of-metacarpophalangeal-joints', 'articular-capsules-of-proximal-interphalangeal-joints', 'articular-capsule-of-radiocarpal-joint', 'articular-capsules-of-metatarsophalangeal-joints'],
              ls: ['MCF de ambas manos', 'IFP (respeta las IFD)', 'Muñecas', 'MTF de los pies'], at: [0, 2, 3, 4, 5] },
            say: 'Luego mira cuáles. Este es el patrón de la artritis reumatoide: una poliartritis simétrica de articulaciones pequeñas. Toma las metacarpofalángicas, los nudillos, de las dos manos por igual. Toma también las interfalángicas proximales, las de en medio de los dedos, y respeta las distales. Las muñecas casi siempre se inflaman, también de los dos lados. Y en los pies toma las metatarsofalángicas: duele al apretar el antepié.' },
          { v: { k: 'list', t: 'Otros patrones que orientan', items: ['Oligo asimétrica de piernas + entesitis → EspA', 'IFD → osteoartritis o psoriásica', '1ª MTF aguda → gota', 'Migratoria → fiebre reumática, gonococo'] },
            say: 'Oligoartritis asimétrica de miembros inferiores con entesitis: espondiloartritis. Interfalángicas distales: osteoartritis o artritis psoriásica. Primera metatarsofalángica aguda: gota. Y si es migratoria, piensa en fiebre reumática o gonococo.' },
          { v: { k: 'range', t: '¿Aguda o crónica?', unit: 'semanas', min: 0, max: 16,
              bands: [[6, 'Aguda', 'warn', 1], [16, 'Crónica', 'info']],
              stops: [2, 12], at: [0, 2] },
            say: 'La cuarta pregunta es el tiempo. Una artritis de menos de seis semanas es aguda: infecciones, cristales o virus. De seis semanas o más es crónica: artritis reumatoide, espondiloartritis o lupus.' },
          { v: { k: 'predict', q: 'Maestra de kínder, 30 años: poliartritis simétrica de manos de 10 días y exantema. ¿Qué piensas?', opts: ['Artritis reumatoide', 'Artritis por virus', 'Gota poliarticular'], a: 1,
              then: { k: 'range', t: 'Diez días de artritis', unit: 'días', min: 0, max: 112,
                bands: [[42, 'Aguda (<6 sem)', 'warn', 1], [112, 'Crónica (≥6 sem)', 'info']],
                stops: [10, 56], at: [0, 3] } },
            say: 'Predice. Una maestra de kínder de treinta años tiene desde hace diez días dolor e hinchazón en las dos manos, con un exantema. ¿Qué piensas?',
            exp: 'Una artritis viral, sobre todo por parvovirus B19, que contagian los niños de su salón. Con diez días es aguda, y ese virus da justo este patrón: simétrico, en las manos y con exantema. Lo mismo pueden hacer las hepatitis B y C o el chikungunya, y la del parvovirus suele quitarse sola en pocas semanas. Si la artritis siguiera después de seis semanas, entonces sí piensas en artritis reumatoide.' }
        ] },
        { ch: 'Monoartritis aguda: punciona', sc: [
          { v: { k: 'case', t: 'Llega a urgencias', p: { name: 'Jorge', age: 55, sex: 'H', skin: '#D9A07A', hair: '#2A1A12', gown: '#C6E84A' }, text: 'Rodilla derecha caliente, roja y con derrame desde ayer. Fiebre de 38.5 °C. Diabético. No tolera que le muevan la rodilla.', vit: { FC: '104', PA: '132/80', Temp: '38.5 °C' } },
            say: 'Imagina a Jorge, de cincuenta y cinco años y diabético. Desde ayer tiene la rodilla derecha caliente, roja y con derrame, y fiebre de treinta y ocho punto cinco. No tolera que le muevan la pierna. Antes de pensar en gota, piensa en la peor posibilidad: una artritis séptica.' },
          { v: { k: 'anim', id: 'abordaje', step: 3 },
            say: 'Por eso la regla es puncionar. La artrocentesis es obligada en toda monoartritis aguda: tinción de Gram, cultivo, conteo de células y búsqueda de cristales. Sin líquido no puedes descartar infección, y recuerda que cristales e infección pueden coexistir.' },
          { v: { k: 'anim', id: 'abordaje', step: 4 },
            say: 'Así se lee el líquido. Normal: menos de doscientos leucocitos. No inflamatorio, como en la osteoartritis: de doscientos a dos mil. Inflamatorio, como en la artritis reumatoide o la gota: de dos mil a cincuenta mil, con predominio de neutrófilos. Séptico: más de cincuenta mil, casi todos neutrófilos.' },
          { v: { k: 'quiz', q: 'Líquido de Jorge: 85,000 leucocitos/µL, 92% neutrófilos, Gram sin bacterias, sin cristales. ¿Conducta?', opts: ['Tratar como séptica', 'Esperar el cultivo'], a: 0 },
            say: 'Pausa. El líquido de Jorge tiene ochenta y cinco mil leucocitos, noventa y dos por ciento de neutrófilos, Gram sin bacterias y sin cristales. ¿Qué haces?',
            exp: 'Lo tratas como artritis séptica: antibiótico intravenoso empírico y drenaje de la articulación. Un Gram negativo no la descarta, porque su sensibilidad es baja. El germen más común es Staphylococcus aureus.' },
          { v: { k: 'predict', q: 'Jorge espera su cultivo con mucho dolor. ¿Le infiltras esteroide en la rodilla?', opts: ['Sí: calma el dolor', 'No: ayuda al germen', 'Sí: el Gram salió limpio'], a: 1,
              then: { k: 'mech', t: 'Artritis séptica: el cartílago en días',
                nodes: [{ id: 'est', l: 'Esteroide', ic: 'syringe', st: 'bad', at: [0, 0] }, { id: 'bac', l: 'Bacterias', ic: 'bacteria', st: 'up', at: [1, 0] },
                  { id: 'neu', l: 'Neutrófilos', ic: 'immune', st: 'up', at: [2, 0] }, { id: 'enz', l: 'Enzimas', ic: 'enzyme', st: 'up', at: [2, 1] },
                  { id: 'cart', l: 'Cartílago roto', ic: 'joint', st: 'bad', at: [2, 2] }],
                links: [['est', 'bac'], ['bac', 'neu'], ['neu', 'enz'], ['enz', 'cart']],
                beats: [['est', 'bac'], 'neu', ['enz', 'cart']],
                block: [{ at: 'bac', by: 'Antibiótico IV', ic: 'syringe' }, { at: 'enz', by: 'Drenaje', ic: 'catheter' }] } },
            say: 'Predice. Jorge espera su cultivo y le duele mucho la rodilla. ¿Le infiltras esteroide para calmarlo?',
            exp: 'No: el esteroide apaga las defensas de la rodilla y las bacterias crecen sin freno. Contra ellas llega una avalancha de neutrófilos: por eso el líquido séptico trae más de cincuenta mil leucocitos. Esos neutrófilos sueltan enzimas que digieren el cartílago en pocos días, y ese daño ya no se repara. Por eso, si el líquido parece séptico, va antibiótico intravenoso contra las bacterias. Y el drenaje saca el pus con sus enzimas, y así salva el cartílago.' },
          { v: { k: 'mnemo', t: 'Monoartritis caliente: “pica antes de pensar”', d: 'Punciona antes de dar esteroide: una artritis séptica destruye el cartílago en días. Joven con vida sexual activa: piensa en gonococo.' },
            say: 'Para no olvidarlo: monoartritis caliente, pica antes de pensar. Nunca infiltres esteroide sin descartar infección. Y en un joven con vida sexual activa con tenosinovitis, pústulas en la piel y dolores articulares migratorios, piensa en gonococo diseminado.' }
        ] },
        { ch: 'Laboratorio con criterio', sc: [
          { v: { k: 'list', t: 'Pide con sospecha clínica', items: ['VSG y PCR: inflamación, no diagnóstico', 'FR: sensible, poco específico', 'Anti-CCP: ~95% específico para AR', 'ANA: muy sensible para LES, poco específico', 'HLA-B27: apoya EspA, no diagnostica'] },
            say: 'La última herramienta es el laboratorio, pero con criterio. La sedimentación y la proteína C reactiva miden inflamación, no dan diagnóstico. El factor reumatoide es poco específico; el anticuerpo contra péptidos cíclicos citrulinados es el más específico para artritis reumatoide. Los anticuerpos antinucleares son muy sensibles para lupus, pero poco específicos. Y el HLA B27 solo apoya.' },
          { v: { k: 'tip', kind: 'trap', t: 'ANA 1:80 sin clínica no es lupus: lo tiene ~13% de las personas sanas. Pide anticuerpos solo con sospecha clínica.' },
            say: 'Ojo con esta trampa. Un anticuerpo antinuclear positivo a título bajo, de uno a ochenta, sin manifestaciones clínicas, no es lupus. Lo tiene alrededor del trece por ciento de las personas sanas, sobre todo mujeres y adultos mayores. No trates un número: trata al paciente.' },
          { v: { k: 'tip', kind: 'pearl', t: 'El diagnóstico sale de la historia y la exploración; el laboratorio confirma. Monoartritis aguda = artrocentesis.' },
            say: 'La perla para el examen: el diagnóstico reumatológico sale de la historia y la exploración, y el laboratorio solo lo confirma. Y ante una monoartritis aguda, la respuesta correcta casi siempre es la artrocentesis. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Cinco preguntas', html: `
<ul>
<li><b>¿Articular o periarticular?</b> Articular: dolor en todo el arco de movimiento, activo y pasivo; derrame, limitación. Periarticular (bursitis, tendinitis, entesitis): dolor localizado, con movimientos activos específicos, el pasivo suele ser menos doloroso.</li>
<li><b>¿Inflamatorio o mecánico?</b> Inflamatorio: rigidez matutina &gt;60 min (&gt;30 en muchos textos), mejora con la actividad, aumento de volumen blando, calor, síntomas sistémicos, PCR/VSG ↑. Mecánico: empeora con el uso, rigidez &lt;30 min.</li>
<li><b>¿Cuántas?</b> Monoartritis (1), oligoartritis (2–4), poliartritis (≥5).</li>
<li><b>¿Cuánto tiempo?</b> Aguda (&lt;6 semanas: infecciones, cristales, viral) vs crónica (≥6 semanas: AR, espondiloartritis, LES).</li>
<li><b>¿Cuáles y cómo?</b> Simétrica vs asimétrica, pequeñas vs grandes, axial, migratoria o aditiva.</li>
</ul>` },
        { h: 'Patrones que orientan', html: `
<ul>
<li>Poliartritis simétrica de MCF, IFP y muñecas → <b>AR</b>; si es aguda, viral (parvovirus B19, hepatitis B y C, chikungunya) o LES.</li>
<li>Oligoartritis asimétrica de miembros inferiores + entesitis o lumbalgia inflamatoria → <b>espondiloartritis</b> o artritis reactiva.</li>
<li><b>IFD</b> → osteoartritis o artritis psoriásica.</li>
<li><b>1ª MTF</b> aguda → gota.</li>
<li>Migratoria → fiebre reumática, gonococo, endocarditis.</li>
<li>Manifestaciones extraarticulares: piel (psoriasis, eritema malar, nódulos), ojos (uveítis, escleritis, ojo seco), úlceras orales, Raynaud, serositis, diarrea o uretritis.</li>
</ul>` },
        { h: 'Monoartritis aguda', html: `
<ul>
<li><b>Artrocentesis siempre</b>: Gram, cultivo, conteo celular y cristales. No se puede descartar infección sin líquido.</li>
<li>Artritis séptica: <b>S. aureus</b> la causa más común; <b>gonococo</b> en jóvenes con vida sexual activa (tríada: tenosinovitis, pústulas en piel, poliartralgias migratorias).</li>
<li>Gota y pseudogota pueden coexistir con infección.</li>
</ul>
<div class="tablewrap"><table class="mini"><tr><th>Líquido sinovial</th><th>Leucocitos/µL</th><th>Neutrófilos</th></tr>
<tr><td>Normal</td><td>&lt;200</td><td>&lt;25%</td></tr>
<tr><td>No inflamatorio (OA, trauma)</td><td>200–2,000</td><td>&lt;25%</td></tr>
<tr><td>Inflamatorio (AR, gota)</td><td>2,000–50,000</td><td>≥50%</td></tr>
<tr><td>Séptico</td><td>&gt;50,000 (a menudo &gt;100,000)</td><td>≥75–90%</td></tr></table></div>` },
        { h: 'Laboratorio con criterio', html: `
<ul>
<li><b>VSG y PCR</b>: inflamación, no diagnóstico.</li>
<li><b>Factor reumatoide</b>: sensible pero poco específico (hepatitis C, endocarditis, edad avanzada). <b>Anti-CCP</b>: especificidad ~95% para AR.</li>
<li><b>ANA</b>: muy sensible para LES (&gt;95%) pero poco específico: son positivos en ~30% de sanos a 1:40, ~13% a 1:80 y ~5% a 1:160 (Tan 1997). Pídelos solo con sospecha clínica; los criterios EULAR/ACR 2019 de LES exigen ANA ≥1:80 como criterio de entrada. Específicos de LES: <b>anti-dsDNA</b> y <b>anti-Sm</b>.</li>
<li><b>HLA-B27</b>: apoya espondiloartritis, no diagnostica.</li>
<li><b>Ácido úrico</b>: puede ser normal durante un ataque de gota.</li>
<li>Complemento, ANCA, CK, anti-Ro/La según la sospecha.</li>
</ul>` },
        { h: 'Interrogatorio y exploración dirigidos', html: `
<ul>
<li><b>Quién</b>: edad y sexo orientan (mujer joven → LES; hombre joven → espondiloartritis o gonococo; adulto mayor → OA, gota, pseudogota, polimialgia).</li>
<li><b>Cómo empezó y cómo avanza</b>: súbito (cristales, infección, trauma) vs insidioso; <b>migratorio</b> (una articulación mejora y otra empieza: fiebre reumática, gonococo), <b>aditivo</b> (se suman sin que las previas mejoren: AR) o <b>intermitente</b> (ataques con intervalos libres: gota).</li>
<li><b>Antecedentes clave</b>: faringitis, diarrea o uretritis previas (reactiva, fiebre reumática), ITS, viajes o picaduras (chikungunya), fármacos (diuréticos → gota; hidralazina, procainamida, isoniazida → lupus inducido), trauma, anticoagulantes (hemartrosis).</li>
<li><b>Extraarticular</b>: psoriasis y uñas, eritema malar, úlceras orales, Raynaud, ojo rojo (uveítis, escleritis), diarrea o EII, uretritis, nódulos, serositis. Familia con psoriasis, EII o espondilitis.</li>
<li><b>Exploración</b>: sinovitis (aumento blando, calor, derrame: peloteo rotuliano) vs crecimiento óseo duro (OA); rango activo vs pasivo; entesis (Aquiles, fascia plantar); <b>dactilitis</b> (“dedo en salchicha”: EspA).</li>
<li><b>Banderas rojas</b>: fiebre con monoartritis, articulación muy caliente que no se deja mover, inmunosupresión o prótesis, déficit neurológico o pérdida de peso.</li>
</ul>` },
        { h: 'Diagnóstico diferencial por patrón', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Patrón</th><th>Agudo (&lt;6 semanas)</th><th>Crónico (≥6 semanas)</th></tr>
<tr><td><b>Mono</b></td><td>Artritis séptica, gota, pseudogota, trauma o hemartrosis, gonococo</td><td>OA, tuberculosis u hongos, sinovitis villonodular, cuerpo extraño</td></tr>
<tr><td><b>Oligo</b></td><td>Artritis reactiva, gonococo, cristales, fiebre reumática</td><td>Espondiloartritis (reactiva, psoriásica, enteropática), AIJ, sarcoidosis</td></tr>
<tr><td><b>Poli</b></td><td>Viral (parvovirus B19, VHB, VHC, chikungunya, rubéola), inicio de LES o AR</td><td>AR, LES, artritis psoriásica, OA de manos (mecánica), pseudogota poliarticular</td></tr>
</table></div>
<p><b>Simulan artritis</b>: fibromialgia (dolor difuso con puntos dolorosos, sin sinovitis y con laboratorios normales), polimialgia reumática (rigidez de cinturas en &gt;50 años, VSG alta), bursitis y tendinitis, neuropatía y dolor óseo.</p>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Monoartritis aguda, caliente, con o sin fiebre → <b>artrocentesis</b> antes de cualquier tratamiento.</li>
<li>Líquido con &gt;50,000 leucocitos y predominio de neutrófilos, Gram negativo → <b>tratar como séptica</b> (antibiótico IV y drenaje).</li>
<li>Joven con vida sexual activa: tenosinovitis + pústulas + poliartralgias migratorias → <b>gonococo diseminado</b>: ceftriaxona.</li>
<li>Dolor de hombro con arco doloroso activo y pasivo conservado → <b>periarticular</b> (manguito rotador).</li>
<li>Poliartritis simétrica aguda de manos con exantema tras contacto con un niño → <b>parvovirus B19</b>, no AR.</li>
<li>ANA 1:80 sin clínica, o FR positivo en un paciente con VHC → <b>no diagnostica nada</b>: interpreta según la clínica.</li>
</ul>` }
      ],
      mnemo: { t: 'Monoartritis caliente = “pica antes de pensar”', d: 'Punciona la articulación antes de dar esteroide: una artritis séptica destruye el cartílago en días.' },
      pearl: 'Un ANA positivo a título bajo (1:80) sin clínica no es lupus: es frecuente en personas sanas, sobre todo mujeres y adultos mayores.',
      trap: 'No infiltres esteroide en una articulación caliente sin descartar infección con el líquido sinovial.',
      guide: [
        'Rigidez matutina “inflamatoria”: unos textos usan >30 min y otros >60 min (los criterios ACR de 1987 para AR pedían ≥1 h). En la práctica, a más tiempo, más probable que sea inflamatoria.',
        'Umbrales del líquido sinovial: son orientativos; una artritis séptica puede tener <50,000 leucocitos (sobre todo en inmunosuprimidos o gonococo) y una gota puede superar los 50,000.'
      ],
      refs: [
        'Harrison. Principios de Medicina Interna, 21e. Cap. Abordaje de los trastornos articulares y musculoesqueléticos.',
        'Margaretten ME, et al. Does this adult patient have septic arthritis? JAMA 2007.',
        'Firestein & Kelley\'s Textbook of Rheumatology, 11e. History and physical examination.',
        'Tan EM, et al. Range of antinuclear antibodies in "healthy" individuals. Arthritis Rheum 1997.'
      ]
    }
  },

  compares: {
    'articular-periarticular': {
      topic: 'abordaje', a: 'Articular', b: 'Periarticular',
      rows: [
        ['Dolor con el movimiento', 'Activo y pasivo, en todo el arco', 'Activo, en un movimiento específico'],
        ['Palpación', 'Difusa en la línea articular', 'Puntual: tendón, bursa o entesis'],
        ['Aumento de volumen', 'Derrame articular difuso', 'Localizado (bursa) o ausente'],
        ['Rango pasivo', 'Limitado', 'Conservado'],
        ['Ejemplos', 'Artritis, sinovitis, OA', 'Bursitis, tendinitis, entesitis']
      ]
    },
    'inflamatorio-mecanico': {
      topic: 'abordaje', a: 'Inflamatorio', b: 'Mecánico',
      rows: [
        ['Rigidez matutina', '>60 min (>30 en algunos textos)', '<30 min'],
        ['Con la actividad', 'Mejora', 'Empeora; mejora con el reposo'],
        ['Peor momento', 'Al despertar y tras el reposo', 'Al final del día'],
        ['Exploración', 'Sinovitis: aumento blando y calor', 'Crepitación, crecimiento óseo'],
        ['Síntomas sistémicos', 'Fiebre, fatiga, pérdida de peso', 'Ausentes'],
        ['VSG y PCR', 'Elevadas', 'Normales'],
        ['Ejemplos', 'AR, espondiloartritis, LES, gota', 'Osteoartritis, trauma, sobreuso']
      ]
    }
  },

  anims: {
    abordaje: {
      title: 'Del dolor al líquido sinovial',
      steps: [
        { cap: '<b>¿Articular o periarticular?</b> Si el problema es la articulación (izquierda), duele todo el arco, activo y pasivo. Si es un tendón o una bursa (derecha), duele solo un tramo del movimiento activo (arco doloroso) y el pasivo casi no.',
          labels: [[40, 8, 'Articular'], [120, 8, 'Periarticular'], [40, 111, 'Todo el arco'], [120, 111, 'Arco doloroso']] },
        { cap: '<b>¿Inflamatorio o mecánico?</b> La rigidez inflamatoria (rojo) dura más de 60 minutos al despertar y mejora con el movimiento. El dolor mecánico (azul) da rigidez breve, menos de 30 minutos, y empeora con el uso hacia el final del día.',
          labels: [[52, 22, 'Inflamatorio'], [120, 38, 'Mecánico'], [41, 112, 'Mañana'], [109, 112, 'Resto del día']] },
        { cap: '<b>¿Cuántas articulaciones?</b> Mono = 1 (piensa en infección o cristales), oligo = 2 a 4 (espondiloartritis, reactiva) y poli = 5 o más (AR, LES, viral). En la AR se van sumando de forma aditiva y simétrica en manos y pies.',
          labels: [[27, 112, 'Mono: 1'], [80, 112, 'Oligo: 2–4'], [133, 112, 'Poli: ≥5']] },
        { cap: '<b>Monoartritis aguda: punciona.</b> La artrocentesis es obligada: Gram, cultivo, conteo celular y cristales. Sin líquido no puedes descartar una artritis séptica, y cristales e infección pueden coexistir.',
          labels: [[72, 14, 'Derrame'], [93, 38, 'Aguja'], [86, 62, 'Rótula'], [130, 114, 'Laboratorio']] },
        { cap: '<b>Líquido sinovial.</b> A más leucocitos y neutrófilos (barra violeta), más inflamación: normal &lt;200/µL, no inflamatorio 200–2,000, inflamatorio 2,000–50,000 y séptico &gt;50,000 (turbio, purulento).',
          labels: [[22, 16, 'Normal'], [61, 16, 'No infl.'], [100, 16, 'Inflam.'], [139, 16, 'Séptico'], [22, 110, '<200'], [61, 110, '200–2 mil'], [100, 110, '2–50 mil'], [139, 110, '>50 mil']] }
      ]
    }
  },

  cards: [
    ['Dolor articular verdadero', 'Todo el arco de movimiento, activo y pasivo'],
    ['Dolor periarticular', 'Localizado; duele más el movimiento activo específico'],
    ['Rigidez de patrón inflamatorio', '>30–60 min, mejora con la actividad'],
    ['Oligoartritis', '2–4 articulaciones'],
    ['Poliartritis', '≥5 articulaciones'],
    ['Artritis aguda vs crónica', '<6 semanas vs ≥6 semanas'],
    ['Monoartritis aguda: paso obligado', 'Artrocentesis: Gram, cultivo, células, cristales'],
    ['Causa más común de artritis séptica', 'Staphylococcus aureus'],
    ['Tríada de gonococo diseminado', 'Tenosinovitis, pústulas cutáneas, poliartralgias migratorias'],
    ['Líquido séptico', '>50,000 leucocitos con ≥75–90% neutrófilos'],
    ['Anticuerpo más específico para AR', 'Anti-CCP'],
    ['ANA', 'Muy sensible para LES, poco específico'],
    ['Anticuerpos específicos de LES', 'Anti-dsDNA y anti-Sm'],
    ['Poliartritis aguda simétrica + exantema', 'Viral: parvovirus B19, hepatitis B/C, chikungunya'],
    ['Lipohemartrosis (gotas de grasa en un líquido hemático)', 'Fractura intraarticular: pide Rx o TC'],
    ['Bursitis prepatelar', 'Aumento de volumen sobre la rótula con flexión pasiva conservada: periarticular'],
    ['Nódulos de Heberden y Bouchard', 'Heberden: IFD · Bouchard: IFP · osteoartritis (crecimiento óseo duro)'],
    ['FR positivo sin artritis reumatoide', 'VHC (crioglobulinemia), endocarditis, Sjögren, infecciones crónicas, edad avanzada'],
    ['Dactilitis (“dedo en salchicha”)', 'Espondiloartritis: artritis psoriásica o reactiva']
  ],

  questions: [
    q({ id: 'abordaje-01', dif: 1,
      stem: 'Hombre de 55 años con rodilla derecha caliente, roja y con derrame desde hace 24 h, y fiebre de 38.5 °C. ¿Primer paso?',
      opts: ['Colchicina oral y reevaluar en 24 h', 'Artrocentesis con Gram, cultivo y cristales', 'Infiltración intraarticular de metilprednisolona', 'Rx de rodilla y alta con AINE oral', 'Ácido úrico sérico para decidir el tratamiento'],
      ans: 1,
      exp: 'Monoartritis aguda con fiebre: la artritis séptica es la urgencia a descartar. Solo el líquido sinovial (Gram, cultivo, conteo celular y cristales) diferencia infección de cristales, y ambos pueden coexistir.',
      why: ['Tratar como gota sin puncionar puede dejar pasar una artritis séptica, que destruye la articulación en días.', '', 'Un esteroide intraarticular en una articulación infectada empeora la infección; primero se descarta sepsis.', 'La Rx aporta poco en las primeras horas, y dar de alta deja sin diagnosticar una posible artritis séptica.', 'El ácido úrico puede ser normal durante el ataque de gota y su valor no descarta infección.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-02', dif: 2,
      stem: 'Líquido sinovial: 85,000 leucocitos/µL, 92% neutrófilos, Gram sin bacterias, sin cristales. ¿Cómo lo manejas?',
      opts: ['Colchicina oral como en un ataque de gota', 'Antibiótico IV empírico y drenaje articular', 'AINE oral y reposo como en la OA', 'Repetir la artrocentesis en una semana sin tratar', 'Esteroide intraarticular y AINE oral'],
      ans: 1,
      exp: 'Un líquido con >50,000 leucocitos y predominio de neutrófilos se trata como artritis séptica aunque el Gram sea negativo (sensibilidad ~50%): antibiótico IV empírico (vancomicina ± cefalosporina) y drenaje.',
      why: ['Sin cristales no hay base para tratar gota, y un líquido con 85,000 leucocitos se maneja como séptico.', '', 'La OA da líquido no inflamatorio con menos de 2,000 leucocitos, no 85,000 con 92% de neutrófilos.', 'Esperar una semana permite que la infección destruya el cartílago; la artritis séptica es una urgencia.', 'El esteroide intraarticular está contraindicado mientras no se descarte infección en la articulación.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-03', dif: 1,
      stem: 'Mujer de 22 años con vida sexual activa: poliartralgias migratorias, tenosinovitis del dorso de la mano y pústulas en las extremidades. ¿Diagnóstico más probable?',
      opts: ['Artritis reumatoide de inicio agudo', 'Infección gonocócica diseminada', 'Fiebre reumática aguda posestreptocócica', 'Lupus eritematoso sistémico', 'Artritis reactiva postvenérea'],
      ans: 1,
      exp: 'Tríada de infección gonocócica diseminada: tenosinovitis, dermatitis pustulosa y poliartralgias migratorias. Se busca N. gonorrhoeae en mucosas y se trata con ceftriaxona.',
      why: ['La AR es una poliartritis simétrica aditiva, no migratoria, y no produce tenosinovitis con pústulas cutáneas.', '', 'La fiebre reumática sigue a una faringitis estreptocócica y da poliartritis migratoria con carditis, no pústulas.', 'El LES da artritis no erosiva con eritema malar o fotosensibilidad, no tenosinovitis con pústulas.', 'La artritis reactiva es estéril y da oligoartritis de miembros inferiores con entesitis, no tenosinovitis con pústulas dispersas.'],
      ref: 'CDC STI 2021' }),

    q({ id: 'abordaje-04', dif: 2,
      stem: 'Mujer de 45 años con dolor en el hombro derecho al elevar el brazo activamente entre 60° y 120°; el movimiento pasivo es casi completo y menos doloroso. ¿Origen más probable?',
      opts: ['Artrosis glenohumeral con osteofitos', 'Tendinopatía del manguito rotador', 'Capsulitis adhesiva (hombro congelado)', 'Artritis séptica glenohumeral', 'Polimialgia reumática'],
      ans: 1,
      exp: 'Arco doloroso (60–120°) en el movimiento activo con pasivo casi completo indica un problema periarticular: tendinopatía del manguito rotador (supraespinoso) o bursitis subacromial. Si el pasivo también está limitado, piensa en un problema articular.',
      why: ['La artrosis glenohumeral duele y limita tanto el movimiento activo como el pasivo.', '', 'La capsulitis adhesiva limita el movimiento pasivo en todas las direcciones, sobre todo la rotación externa.', 'La artritis séptica es aguda y febril, y limita por dolor todo movimiento, activo y pasivo.', 'La polimialgia da dolor y rigidez bilateral de cinturas en mayores de 50 años con VSG alta.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-05', dif: 2,
      stem: 'Mujer de 30 años con artralgias inespecíficas, sin otros síntomas ni hallazgos. ANA 1:80 moteado. ¿Interpretación?',
      opts: ['Diagnóstico de lupus eritematoso sistémico', 'Hallazgo inespecífico, frecuente en sanos', 'Lupus incompleto que requiere hidroxicloroquina', 'Probable nefritis lúpica: pedir biopsia renal', 'Enfermedad mixta del tejido conectivo'],
      ans: 1,
      exp: 'Hasta 15–30% de las personas sanas tienen ANA 1:40–1:80. Sin manifestaciones clínicas el ANA no indica enfermedad autoinmune: no se diagnostica lupus ni se trata.',
      why: ['Para clasificar LES se requieren ANA ≥1:80 más manifestaciones que sumen al menos 10 puntos; aquí no hay ninguna.', '', 'Sin manifestaciones clínicas ni otros anticuerpos no hay lupus incompleto ni indicación de hidroxicloroquina.', 'Sin proteinuria, hematuria ni sedimento activo no hay sospecha de nefritis que justifique una biopsia.', 'La EMTC requiere anti-U1 RNP a títulos altos con Raynaud, manos edematosas y sinovitis o miositis.'],
      ref: 'EULAR/ACR 2019 LES' }),

    q({ id: 'abordaje-06', dif: 1,
      stem: '¿Qué anticuerpo es más específico para artritis reumatoide?',
      opts: ['Factor reumatoide', 'Anti-CCP', 'ANA', 'Anti-dsDNA', 'ANCA'],
      ans: 1,
      exp: 'El anti-CCP tiene especificidad ~95% para AR y predice enfermedad más erosiva. El FR es menos específico (hepatitis C, endocarditis, edad).',
      why: ['El FR es sensible pero poco específico: aparece en hepatitis C, endocarditis, Sjögren y adultos mayores.', '', 'Los ANA aparecen en muchas enfermedades autoinmunes y en sanos; son la prueba de entrada del LES, no de la AR.', 'El anti-dsDNA es muy específico de lupus eritematoso sistémico y se relaciona con nefritis, no con AR.', 'Los ANCA orientan a vasculitis de vasos pequeños, como granulomatosis con poliangitis, no a AR.'],
      ref: 'ACR/EULAR 2010' }),

    q({ id: 'abordaje-07', dif: 2,
      stem: 'Mujer de 34 años con poliartritis simétrica aguda de manos de 10 días y exantema reticular, tras convivir con su hijo que tuvo “mejillas abofeteadas”. ¿Diagnóstico más probable?',
      opts: ['Artritis reumatoide temprana', 'Artritis por parvovirus B19', 'Lupus eritematoso sistémico', 'Artritis por virus de hepatitis B', 'Fiebre reumática aguda'],
      ans: 1,
      exp: 'El parvovirus B19 en adultos causa poliartritis simétrica aguda que imita a la AR; suele resolverse en semanas. Se confirma con IgM anti-parvovirus.',
      why: ['Para pensar en AR la sinovitis debe persistir 6 semanas o más; antes se descartan causas virales.', '', 'El LES puede dar artritis y exantema, pero el contacto con un niño con eritema infeccioso apunta a parvovirus.', 'La hepatitis B da poliartritis con exantema urticariforme en el pródromo, sin relación con mejillas abofeteadas.', 'La fiebre reumática sigue a una faringitis estreptocócica y da artritis migratoria de grandes articulaciones.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-08', dif: 2,
      stem: 'Líquido sinovial con 1,200 leucocitos/µL y 15% de neutrófilos, viscoso y claro. ¿Cómo se clasifica?',
      opts: ['Normal, sin enfermedad articular', 'No inflamatorio (grupo I)', 'Inflamatorio por cristales (grupo II)', 'Séptico (grupo III)', 'Hemorrágico por trauma'],
      ans: 1,
      exp: 'Entre 200 y 2,000 leucocitos/µL con predominio de mononucleares, claro y viscoso: líquido no inflamatorio (grupo I), típico de osteoartritis o trauma.',
      why: ['El líquido normal tiene menos de 200 leucocitos/µL, y este tiene 1,200.', '', 'El inflamatorio tiene 2,000 a 50,000 leucocitos con predominio de neutrófilos y es turbio y poco viscoso.', 'El séptico suele tener más de 50,000 leucocitos con franco predominio de neutrófilos y aspecto purulento.', 'El hemorrágico es rojo o xantocrómico por abundantes eritrocitos; este líquido es claro y viscoso.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-09', dif: 1,
      stem: 'Hombre de 30 años con rigidez matutina de 90 minutos en manos y rodillas que mejora al moverse, y aumento de volumen blando en varias articulaciones. ¿Qué tipo de dolor es?',
      opts: ['Mecánico, por daño del cartílago', 'Inflamatorio, por sinovitis', 'Neuropático, por lesión nerviosa', 'Difuso, por fibromialgia', 'Referido, desde la columna'],
      ans: 1,
      exp: 'Rigidez prolongada que mejora con la actividad y sinovitis (aumento de volumen blando) son datos de patrón inflamatorio.',
      why: ['El dolor mecánico empeora con el uso y da rigidez breve, de menos de 30 minutos.', '', 'El dolor neuropático es urente o con parestesias en el trayecto de un nervio, sin aumento de volumen articular.', 'La fibromialgia da dolor difuso con fatiga y mal sueño, sin sinovitis ni aumento de volumen articular.', 'El dolor referido de la columna no produce aumento de volumen blando en varias articulaciones periféricas.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-10', dif: 2,
      stem: 'En una monoartritis aguda de rodilla, el líquido muestra cristales en forma de aguja con birrefringencia negativa y 30,000 leucocitos. El Gram es negativo, pero el paciente tiene fiebre alta y una prótesis valvular. ¿Qué haces?',
      opts: ['Tratar solo la gota: el Gram negativo descarta infección', 'Tratar la gota y cubrir infección hasta tener el cultivo', 'Infiltrar esteroide intraarticular para aliviar de inmediato', 'Iniciar alopurinol a dosis plena para cortar el ataque', 'Dar de alta con colchicina y cita en una semana'],
      ans: 1,
      exp: 'Cristales e infección pueden coexistir, y un Gram negativo no descarta sepsis (sensibilidad ~50%). En un paciente de alto riesgo (fiebre alta, prótesis valvular) se trata la gota y se inicia antibiótico empírico tras tomar hemocultivos y cultivo sinovial, hasta que el cultivo descarte la infección.',
      why: ['La sensibilidad del Gram es de alrededor de 50%: un Gram negativo no descarta artritis séptica.', '', 'Un esteroide intraarticular sin descartar infección puede agravar una artritis séptica, sobre todo con fiebre alta.', 'El alopurinol no alivia el ataque agudo; es terapia para bajar el urato a largo plazo.', 'Con fiebre alta y prótesis valvular no es seguro dar de alta sin descartar infección articular o bacteriemia.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-11', dif: 2,
      stem: 'Hombre de 42 años que instala pisos y trabaja de rodillas. Tiene aumento de volumen fluctuante sobre la rótula derecha, doloroso al tacto, sin fiebre. Flexiona y extiende la rodilla en forma pasiva sin dolor y no hay peloteo rotuliano. ¿Diagnóstico más probable?',
      opts: ['Artritis séptica de rodilla', 'Bursitis prepatelar', 'Ataque de gota en la rodilla', 'Desgarro de menisco', 'Quiste de Baker'],
      ans: 1,
      exp: 'Aumento de volumen superficial sobre la rótula con rango pasivo completo y sin derrame articular = proceso periarticular: bursitis prepatelar (“rodilla de alfombrero”) por presión repetida. Si hay fiebre, eritema intenso o celulitis, se aspira la bursa para descartar infección (S. aureus).',
      why: ['Una artritis daría derrame (peloteo) y dolor con todo el movimiento pasivo.', '', 'La gota es articular: derrame y dolor con cualquier movimiento.', 'Da dolor en la línea articular y bloqueo, no aumento de volumen sobre la rótula.', 'Está en la fosa poplítea, no delante de la rótula.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-12', dif: 2,
      stem: 'Mujer de 66 años con dolor de rodillas que empeora al caminar y al final del día y mejora con el reposo. Rigidez matutina de 10 minutos. Crepitación, nódulos duros en las IFD y VSG normal. ¿Qué haces?',
      opts: ['Pedir FR, anti-CCP y ANA antes de decidir', 'Diagnóstico clínico de osteoartritis', 'Metotrexato por AR seronegativa', 'Prednisona por polimialgia reumática', 'Artrocentesis de ambas rodillas'],
      ans: 1,
      exp: 'Dolor que empeora con el uso, rigidez breve, crepitación y crecimiento óseo duro (nódulos de Heberden en IFD) = patrón mecánico típico de osteoartritis. El diagnóstico es clínico: la Rx se pide solo si hay duda, no hacen falta anticuerpos y la VSG normal lo apoya.',
      why: ['Pedir anticuerpos sin sospecha de enfermedad inflamatoria solo genera falsos positivos y estudios innecesarios.', '', 'No hay sinovitis ni rigidez prolongada, y la afección de IFD apunta a OA, no a AR.', 'La polimialgia da dolor y rigidez de cinturas escapular y pélvica con VSG alta, no dolor mecánico de rodillas.', 'Sin derrame ni datos de inflamación no hay indicación de puncionar las rodillas.'],
      ref: 'Harrison 21e · ACR 2019 OA' }),

    q({ id: 'abordaje-13', dif: 2,
      stem: 'Hombre de 27 años con dolor e inflamación de la rodilla izquierda y el tobillo derecho, dolor en el talón (inserción del tendón de Aquiles) y ojo rojo. Tres semanas antes tuvo diarrea con sangre. ¿Diagnóstico más probable?',
      opts: ['Artritis reumatoide', 'Artritis reactiva', 'Gota', 'Artritis gonocócica', 'Fiebre reumática'],
      ans: 1,
      exp: 'Oligoartritis asimétrica de miembros inferiores + entesitis + conjuntivitis 1–4 semanas después de una infección gastrointestinal (Shigella, Salmonella, Campylobacter, Yersinia) o genitourinaria (Chlamydia) = artritis reactiva, una espondiloartritis. Es estéril; se trata con AINE.',
      why: ['La AR es una poliartritis simétrica de pequeñas articulaciones de las manos, sin entesitis, conjuntivitis ni diarrea previa.', '', 'La gota suele ser monoarticular, con ataques muy dolorosos, y no da entesitis ni conjuntivitis después de una diarrea.', 'La artritis gonocócica da tenosinovitis, pústulas y poliartralgias migratorias, sin antecedente de diarrea con sangre.', 'La fiebre reumática sigue a una faringitis estreptocócica y da artritis migratoria de grandes articulaciones con carditis.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-14', dif: 3,
      stem: 'Mujer de 35 años que se torció la rodilla esquiando. Derrame a tensión en 2 h. La artrocentesis obtiene sangre con gotas de grasa que flotan en la superficie. ¿Qué indica?',
      opts: ['Artritis séptica aguda', 'Fractura intraarticular', 'Hemofilia no diagnosticada', 'Rotura del ligamento cruzado anterior', 'Ataque de pseudogota'],
      ans: 1,
      exp: 'La grasa en un líquido hemático viene de la médula ósea: una fractura comunica la médula con la articulación (lipohemartrosis). Pide Rx (nivel grasa-líquido en la proyección lateral) o TC. Una hemartrosis sin grasa tras un trauma sugiere lesión del ligamento cruzado anterior.',
      why: ['El líquido séptico es turbio y purulento, no hemático con grasa, y no aparece 2 h después de un trauma.', '', 'La hemofilia da hemartrosis con traumas mínimos, sin gotas de grasa, y es muy rara en mujeres.', 'La rotura del cruzado anterior da hemartrosis rápida, pero sin gotas de grasa, que vienen de la médula ósea.', 'La pseudogota da líquido inflamatorio con cristales romboidales de birrefringencia positiva, no sangre con grasa.'],
      ref: 'Harrison 21e' }),

    q({ id: 'abordaje-15', dif: 2,
      stem: 'Hombre de 52 años con hepatitis C crónica y artralgias de manos sin sinovitis a la exploración. Le pidieron un factor reumatoide, que salió positivo. ¿Interpretación?',
      opts: ['Confirma artritis reumatoide: iniciar metotrexato', 'FR inespecífico por el VHC: no hay AR', 'Sugiere lupus: pedir ANA y anti-DNAdc', 'Dudoso: repetir el FR en una semana', 'AR en fase inicial: biopsia sinovial'],
      ans: 1,
      exp: 'El FR aparece en VHC (sobre todo con crioglobulinemia), endocarditis, Sjögren, infecciones crónicas y adultos mayores. Sin artritis clínica no se diagnostica AR. El anti-CCP (~95% específico) ayuda cuando la duda es real; además, el metotrexato es hepatotóxico en un paciente con VHC.',
      why: ['Sin sinovitis no hay AR, y el metotrexato es hepatotóxico en un paciente con hepatitis C crónica.', '', 'El FR no forma parte de los criterios de LES y el paciente no tiene datos clínicos de lupus.', 'Repetir el FR no cambia su baja especificidad; con hepatitis C seguirá positivo.', 'La biopsia sinovial es invasiva y no está indicada si no hay artritis a la exploración.'],
      ref: 'ACR/EULAR 2010 AR' }),
    { topic: 'abordaje', subj: 'reuma', id: 'abordaje-16', dif: 3, stem: 'Mujer de 59 años con artritis reumatoide de 10 años, tratada con metotrexato 20 mg/semana y prednisona 7.5 mg/día. Desde hace 3 días la rodilla derecha está mucho más caliente, roja y dolorosa que sus otras articulaciones. Temperatura 38.2 °C, FC 102 lpm. Artrocentesis: líquido turbio con 34,000 leucocitos/µL, 90 % neutrófilos, Gram sin bacterias, sin cristales; cultivo en proceso. ¿Cuál es la conducta más adecuada?', opts: ['Infiltrar triamcinolona en la rodilla por brote de la AR', 'Antibiótico IV empírico y drenaje de la articulación', 'Aumentar la prednisona a 30 mg/día y esperar el cultivo', 'Agregar un anti-TNF por artritis reumatoide refractaria', 'Repetir la artrocentesis en 48 h antes de decidir'], ans: 1,
      exp: 'Una sola articulación desproporcionadamente inflamada, con fiebre, en una paciente inmunosuprimida es séptica hasta demostrar lo contrario. El umbral de 50,000 leucocitos/µL es orientativo: en inmunosuprimidos la séptica puede tener menos, y el Gram es poco sensible. Se da antibiótico IV empírico y se drena mientras llega el cultivo; S. aureus es el germen más común.', why: ['Infiltrar esteroide en una articulación posiblemente infectada favorece al germen; primero se descarta la infección con el cultivo.', '', 'Subir el esteroide enmascara la fiebre y empeora una posible artritis séptica, que destruye el cartílago en días.', 'Un anti-TNF aumenta el riesgo de infección y nunca se inicia con una posible artritis séptica activa.', 'Esperar 48 h sin antibiótico permite que la infección destruya el cartílago; se trata de forma empírica mientras llega el cultivo.'], ref: 'Harrison 21e' },
    { topic: 'abordaje', subj: 'reuma', id: 'abordaje-17', dif: 2, stem: 'Mujer de 21 años con vida sexual activa y pareja nueva. Desde hace 4 días tiene dolor que salta de la muñeca derecha al tobillo izquierdo y luego a la rodilla, con dolor e hinchazón sobre los tendones del dorso de la mano. Temperatura 38.1 °C. Hay 5 pústulas indoloras sobre base eritematosa en antebrazos y piernas. No hay derrame articular a tensión. ¿Cuál es el tratamiento inicial?', opts: ['Vancomicina 15 mg/kg IV cada 12 horas', 'Ciprofloxacino 500 mg VO cada 12 horas', 'Penicilina G benzatínica 2.4 millones UI IM', 'Ceftriaxona 1 g IV cada 24 horas', 'Azitromicina 1 g VO en dosis única'], ans: 3,
      exp: 'Joven sexualmente activa con poliartralgias migratorias, tenosinovitis y pústulas: infección gonocócica diseminada (la tríada). Se trata con ceftriaxona 1 g IV o IM cada 24 h, tomando antes hemocultivos y cultivos de mucosas; si no se descartó clamidia, se agrega doxiciclina. La pareja también se estudia y se trata.', why: ['La vancomicina cubre S. aureus resistente, causa de séptica monoarticular; el cuadro migratorio con pústulas es gonocócico y no lo cubre.', 'El gonococo tiene alta resistencia a las quinolonas, por lo que ya no se usan para tratar la gonorrea.', 'La penicilina benzatínica trata la sífilis; el gonococo produce betalactamasas y no responde de forma fiable a la penicilina.', '', 'La azitromicina sola no basta para la infección diseminada y el gonococo le ha desarrollado resistencia creciente.'], ref: 'CDC STI 2021' },
    { topic: 'abordaje', subj: 'reuma', id: 'abordaje-18', dif: 2, stem: 'Mujer de 72 años con 6 semanas de dolor y rigidez en ambos hombros, cuello y caderas; por la mañana tarda 2 horas en poder peinarse y levantarse de la cama. Bajó 3 kg. La fuerza es normal al vencer resistencia; no hay sinovitis en manos ni derrames. Sin cefalea ni alteraciones visuales. VSG 72 mm/h, PCR 48 mg/L, CK normal, FR negativo. ¿Cuál es el diagnóstico más probable?', opts: ['Polimialgia reumática', 'Polimiositis idiopática', 'Fibromialgia', 'Artritis reumatoide de inicio tardío', 'Osteoartritis de hombros y caderas'], ans: 0,
      exp: 'Mayor de 50 años con dolor y rigidez inflamatoria de las cinturas escapular y pélvica, sin debilidad real, CK normal y VSG y PCR altas: polimialgia reumática, una de las enfermedades que simulan artritis. Responde de forma notable a prednisona en dosis baja (12.5–25 mg/día). Pregunta siempre por cefalea, claudicación mandibular y síntomas visuales: entre 10 y 20 % tiene arteritis de células gigantes.', why: ['', 'La polimiositis da debilidad proximal con CK elevada; esta paciente tiene fuerza normal y CK normal: le duele, pero no está débil.', 'La fibromialgia da dolor difuso con puntos dolorosos y laboratorio normal; una VSG de 72 mm/h obliga a buscar inflamación.', 'La AR del anciano puede iniciar en hombros, pero produce sinovitis periférica con FR o anti-CCP; aquí no hay sinovitis.', 'La OA da dolor mecánico con rigidez menor de 30 minutos y laboratorio normal, no rigidez de 2 horas con VSG alta.'], ref: 'Harrison 21e' },
    { topic: 'abordaje', subj: 'reuma', id: 'abordaje-19', dif: 2, stem: 'Hombre de 52 años con hipertensión tratada con hidroclorotiazida. Despertó con dolor intenso, calor y eritema en la primera metatarsofalángica derecha; no tolera ni el roce de la sábana. Ha tenido dos episodios parecidos que se quitaron solos en una semana. Temperatura 37.4 °C. Ácido úrico sérico 6.1 mg/dL. ¿Cómo interpretas el ácido úrico?', opts: ['Descarta gota porque está por debajo de 6.8 mg/dL', 'Orienta a pseudogota, que cursa con ácido úrico normal', 'Es compatible con gota: en el ataque puede salir normal', 'Confirma gota porque supera la meta terapéutica de 6 mg/dL', 'Indica que la hidroclorotiazida no participa en el cuadro'], ans: 2,
      exp: 'Podagra recurrente en un hombre que toma tiazida es gota hasta demostrar lo contrario. Durante el ataque el ácido úrico puede ser normal, porque las citocinas inflamatorias aumentan su excreción renal. Se confirma con cristales en aguja de birrefringencia negativa, y el urato se repite unas 2 semanas después del ataque.', why: ['Un ácido úrico normal durante el ataque no excluye gota: las citocinas aumentan su excreción y puede bajar de 6.8 mg/dL.', 'La pseudogota prefiere la rodilla y la muñeca, y la podagra recurrente en un hombre con tiazida es gota hasta demostrar lo contrario.', '', 'La meta de menos de 6 mg/dL guía el tratamiento reductor de urato; la gota se confirma con cristales, no con el nivel.', 'Las tiazidas reducen la excreción renal de ácido úrico y favorecen la gota aunque el nivel medido en el ataque sea normal.'], ref: 'Harrison 21e' },
    { topic: 'abordaje', subj: 'reuma', id: 'abordaje-20', dif: 2, stem: 'Mujer de 38 años con 4 meses de dolor e hinchazón de MCF, IFP y muñecas de ambas manos. Al despertar tiene las manos tiesas durante 90 minutos y mejoran conforme las usa; por la tarde casi no le molestan. A la exploración hay aumento de volumen blando y calor en esas articulaciones. VSG 48 mm/h. ¿Qué mecanismo explica que su rigidez ceda al moverse?', opts: ['La actividad libera endorfinas que bloquean el dolor articular', 'El movimiento separa los osteofitos que traban la articulación', 'El ejercicio regenera el cartílago que se adelgazó durante la noche', 'La contracción muscular estira la cápsula fibrosada y retraída', 'El movimiento bombea el líquido acumulado a venas y linfáticos'], ans: 4,
      exp: 'Rigidez matutina de 90 minutos, sinovitis blanda y VSG alta: dolor inflamatorio. La sinovial inflamada filtra líquido de más; en las horas quietas de la noche se acumula dentro y alrededor de la articulación, que amanece hinchada y tiesa. Al moverse, los músculos lo exprimen hacia venas y linfáticos y la rigidez cede. En el dolor mecánico ocurre lo contrario: empeora con el uso.', why: ['Las endorfinas del ejercicio no explican la rigidez inflamatoria, que se debe al líquido que la sinovitis acumula durante el reposo.', 'Los osteofitos son crecimiento óseo de la OA, con rigidez menor de 30 minutos; esta paciente tiene sinovitis blanda, no hueso.', 'El cartílago no se regenera en minutos ni se adelgaza cada noche; la rigidez matutina depende del líquido acumulado.', 'La fibrosis y retracción de la cápsula dan una limitación fija que no cede en minutos, como en el hombro congelado.', ''], ref: 'Harrison 21e' },
    { topic: 'abordaje', subj: 'reuma', id: 'abordaje-21', dif: 3, stem: 'Hombre de 46 años, agricultor de Chiapas, con 5 meses de aumento de volumen de la rodilla izquierda, dolor moderado y febrícula vespertina; bajó 4 kg. Hay derrame y engrosamiento sinovial con poco calor. La radiografía de tórax es normal. Dos artrocentesis: líquido turbio con 18,000 leucocitos/µL y 70 % de linfocitos, sin cristales; Gram y cultivos bacterianos negativos. ¿Cuál es el siguiente paso?', opts: ['Infiltración de esteroide y revaloración en 4 semanas', 'Biopsia sinovial con cultivo para micobacterias', 'Repetir el cultivo bacteriano del líquido en medio aerobio', 'Iniciar metotrexato por monoartritis inflamatoria crónica', 'Determinar HLA-B27 para buscar una espondiloartritis'], ans: 1,
      exp: 'Monoartritis crónica (≥6 semanas) con síntomas constitucionales, líquido inflamatorio y cultivos bacterianos negativos: piensa en tuberculosis articular, frecuente en México. El frotis del líquido rara vez muestra bacilos; la biopsia sinovial con cultivo e histología (granulomas caseosos) da el mayor rendimiento. Una radiografía de tórax normal no la descarta.', why: ['Infiltrar esteroide en una monoartritis crónica sin diagnóstico puede agravar una infección por micobacteria u hongo.', '', 'Repetir cultivos bacterianos de rutina no detecta micobacterias, que requieren medios especiales y semanas de incubación.', 'El metotrexato inmunosuprime y está contraindicado mientras no se descarte una infección crónica de la articulación.', 'El HLA-B27 solo apoya una espondiloartritis; la febrícula, la pérdida de peso y el líquido linfocítico sugieren tuberculosis.'], ref: 'Harrison 21e' },
    { topic: 'abordaje', subj: 'reuma', id: 'abordaje-22', dif: 2, stem: 'Adolescente varón de 15 años con 5 días de fiebre de 38.6 °C y artritis que pasa en 1 o 2 días de una rodilla al tobillo y luego al codo, mientras la anterior mejora. Tres semanas antes tuvo faringitis que no se trató. No tiene vida sexual activa ni diarrea previa. Soplo holosistólico apical nuevo. ASLO 800 UI/mL, VSG 85 mm/h, PR de 0.24 s. ¿Cuál es el diagnóstico más probable?', opts: ['Artritis reactiva posestreptocócica', 'Infección gonocócica diseminada', 'Artritis reactiva posdisentérica', 'Fiebre reumática aguda', 'Artritis idiopática juvenil sistémica'], ans: 3,
      exp: 'Artritis migratoria de grandes articulaciones con carditis (soplo nuevo de insuficiencia mitral) tras una faringitis y con ASLO alto: fiebre reumática aguda por criterios de Jones (dos mayores más evidencia de estreptococo). La fiebre y la VSG alta son criterios menores; el PR largo no cuenta aparte si ya hay carditis. El patrón migratorio, una articulación mejora y otra empieza, es la pista clave.', why: ['La reactiva posestreptocócica es persistente y no migratoria, responde mal a la aspirina y rara vez da carditis; el soplo nuevo inclina a fiebre reumática.', 'El gonococo diseminado ocurre con vida sexual activa, con tenosinovitis y pústulas; este adolescente no tiene ninguno de esos datos.', 'La reactiva posdisentérica sigue a una diarrea, es una oligoartritis asimétrica de piernas con entesitis y no da carditis.', '', 'La AIJ sistémica da fiebre en picos y exantema asalmonado durante semanas, sin faringitis previa, ASLO alto ni soplo de insuficiencia mitral.'], ref: 'Harrison 21e · AHA 2015 (Jones)' }
  ]
};
