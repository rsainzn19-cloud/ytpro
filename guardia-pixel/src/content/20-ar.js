// Tema 11 · Artritis reumatoide (Reumatología, semana 5)
const T = { topic: 'ar', subj: 'reuma' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    ar: {
      hook: 'Poliartritis simétrica de manos que respeta las IFD, anti-CCP positivo y metotrexato lo antes posible: esa es la columna del tema.',
      anim: 'ar',
      compare: ['ar-oa'],
      nn: [],
      yt: 'rheumatoid arthritis',
      video: [
        { ch: 'Qué pasa en la articulación', sc: [
          { v: { k: 'title', t: 'Artritis reumatoide', s: 'Tema 11 · Reumatología' },
            say: 'Bienvenido a la guardia. En este video vas a aprender a reconocer la artritis reumatoide, a confirmarla con los criterios de clasificación y a tratarla a tiempo, antes de que destruya las articulaciones. Es tema seguro en el examen.' },
          { v: { k: 'case', t: 'Consulta de Reumatología', p: { name: 'Mariana', age: 34, sex: 'M', skin: '#E2B08A', hair: '#3A2418', gown: '#C6E84A' }, text: 'Contadora. 10 semanas con dolor e inflamación en ambas manos y muñecas. Por las mañanas tarda 2 horas en “soltarse”.', vit: { FC: '82', PA: '118/74', T: '37.3' } },
            say: 'Conoce a Mariana, de treinta y cuatro años. Lleva diez semanas con dolor e inflamación en ambas manos y muñecas. Por las mañanas tarda dos horas en soltarse. Eso ya te dice mucho: rigidez larga, articulaciones pequeñas y de los dos lados. Veamos qué pasa dentro de sus articulaciones.' },
          { v: { k: 'anim', id: 'ar', step: 0 },
            say: 'Así se ve una articulación sana. Dos huesos cubiertos de cartílago liso, separados por líquido sinovial. La membrana sinovial que la recubre es delgada, apenas unas cuantas capas de células.' },
          { v: { k: 'anim', id: 'ar', step: 1 },
            say: 'En la artritis reumatoide el sistema inmune ataca al sinovio. En personas con predisposición genética, como el epítope compartido del HLA-DR4, y que fuman, aparecen anticuerpos contra proteínas citrulinadas. Llegan linfocitos y macrófagos que liberan factor de necrosis tumoral, interleucina seis e interleucina uno. El sinovio se engrosa y la articulación se hincha.' },
          { v: { k: 'anim', id: 'ar', step: 2 },
            say: 'Con el tiempo, ese sinovio inflamado crece como un tejido invasor llamado pannus. El pannus se come el cartílago y erosiona el hueso en los bordes, donde el cartílago no lo protege. Son las erosiones marginales. Ese daño ya no se revierte, y por eso hay prisa en tratar.' }
        ] },
        { ch: 'Cómo se presenta', sc: [
          { v: { k: 'organ', t: 'Patrón típico: articulaciones pequeñas',
              ids: ['articular-capsules-of-metacarpophalangeal-joints', 'articular-capsules-of-proximal-interphalangeal-joints', 'articular-capsule-of-radiocarpal-joint', 'articular-capsules-of-metatarsophalangeal-joints', 'articular-capsules-of-distal-interphalangeal-joints'],
              ls: ['MCF: nudillos de la mano', 'IFP: mitad del dedo', 'Muñecas', 'MTF: nudillos del pie', 'IFD: respetada'] },
            say: 'El patrón es muy típico: poliartritis simétrica de articulaciones pequeñas, con fatiga y febrícula, sobre todo en mujeres de treinta a cincuenta años. Se inflaman los nudillos de la mano: las metacarpofalángicas. También la articulación de en medio del dedo: la interfalángica proximal. Las muñecas se afectan muy pronto, como las de Mariana. En los pies, los nudillos de los dedos: las metatarsofalángicas. Y respeta la última articulación del dedo: la interfalángica distal.' },
          { v: { k: 'vs', cmp: 'ar-oa', rows: [1, 2, 5] },
            say: 'Tu primer diagnóstico diferencial es la osteoartritis. En la reumatoide la rigidez dura más de una hora y el dolor mejora con el movimiento. En la osteoartritis la rigidez dura menos de treinta minutos y el dolor empeora con el uso. Y en la reumatoide el laboratorio sale inflamatorio, mientras que en la osteoartritis es normal.' },
          { v: { k: 'list', t: 'Deformidades de la mano', items: ['Desviación cubital de los dedos', 'Cuello de cisne: IFP en hiperextensión', 'En ojal: IFP en flexión', 'Pulgar en Z', 'Túnel del carpo por sinovitis'] },
            say: 'Si no se trata, aparecen deformidades. Desviación cubital de los dedos. Cuello de cisne, con la interfalángica proximal en hiperextensión y la distal en flexión. En ojal, al revés: proximal en flexión y distal en hiperextensión. Y el pulgar en zeta. La sinovitis de la muñeca también puede comprimir el nervio mediano.' },
          { v: { k: 'list', t: 'Fuera de la articulación', items: ['Nódulos reumatoides (codos)', 'Pulmón: enfermedad intersticial (NIU)', 'Sjögren secundario, escleritis', 'Felty: AR + esplenomegalia + neutropenia', 'C1–C2: subluxación atlantoaxoidea', '1ª causa de muerte: cardiovascular'] },
            say: 'La artritis reumatoide es sistémica. Busca nódulos reumatoides en los codos. En el pulmón, enfermedad intersticial, sobre todo con patrón de neumonía intersticial usual. Ojos secos por Sjögren secundario, o escleritis. El síndrome de Felty: artritis, esplenomegalia y neutropenia. La subluxación entre el atlas y el axis. Pero la principal causa de muerte es cardiovascular.' },
          { v: { k: 'quiz', q: 'Mujer de 58 años: dolor en IFD con nódulos duros dorsales y rigidez de 10 min. ¿Qué piensas?', opts: ['Artritis reumatoide temprana', 'Osteoartritis nodal de manos'], a: 1 },
            say: 'Pausa. Mujer de cincuenta y ocho años con dolor en las interfalángicas distales, nódulos duros en el dorso y rigidez de diez minutos. ¿Qué piensas?',
            exp: 'Osteoartritis con nódulos de Heberden. La artritis reumatoide respeta las interfalángicas distales y da rigidez de más de una hora. Si ves distales inflamadas con uñas picadas, piensa en artritis psoriásica.' }
        ] },
        { ch: 'Laboratorio, imagen y criterios', sc: [
          { v: { k: 'vs', a: 'Factor reumatoide', b: 'Anti-CCP', rows: [['Sensibilidad', '~70%', '~60–70%'], ['Especificidad', 'Baja', '>95%'], ['Falsos +', 'Ancianos, VHC, endocarditis', 'Raros'], ['Pronóstico', 'Título alto: extraarticular', 'Predice erosiones']] },
            say: 'Pide dos anticuerpos. El factor reumatoide es sensible, pero poco específico: sale positivo en adultos mayores sanos, en hepatitis C, en endocarditis y en Sjögren. El anti péptido cíclico citrulinado, o anti-CCP, es el más específico, con más de noventa y cinco por ciento, y predice enfermedad erosiva. Suma velocidad de sedimentación y proteína C reactiva.' },
          { v: { k: 'big', h: 'Criterios ACR/EULAR 2010', t: '≥6/10', s: 'Articulaciones 0–5 · serología 0–3 · reactantes 0–1 · duración ≥6 sem 1. Requiere ≥1 articulación con sinovitis.' },
            say: 'Para clasificarla se usan los criterios del Colegio Americano de Reumatología y la Liga Europea, de dos mil diez. Se aplican si hay al menos una articulación con sinovitis sin otra explicación. Sumas cuatro dominios: articulaciones, serología, reactantes de fase aguda y duración. Con seis puntos de diez, es artritis reumatoide.' },
          { v: { k: 'predict', q: 'Mamá de Mariana: 72 años, sin sinovitis, FR positivo bajo. ¿Tiene AR?', opts: ['Sí: lo confirma el FR', 'No: le falta sinovitis', 'Sí: si la VSG está alta'], a: 1,
              then: { k: 'mech', t: 'Dos anticuerpos, dos orígenes',
                nodes: [{ id: 'est', ic: 'virus', l: 'Edad o VHC', at: [0, 0] }, { id: 'fr', ic: 'antibody', l: 'Factor reum.', st: 'up', at: [1, 0] },
                  { id: 'tab', ic: 'smoke', l: 'Tabaco', at: [0, 1] }, { id: 'cit', ic: 'enzyme', l: 'Citrulinación', at: [1, 1] },
                  { id: 'ccp', ic: 'antibody', l: 'Anti-CCP', st: 'up', at: [2, 1] }, { id: 'dr4', ic: 'dna', l: 'HLA-DR4', at: [2, 2] }],
                links: [['est', 'fr'], ['tab', 'cit'], ['cit', 'ccp'], ['dr4', 'ccp']],
                beats: ['est', 'fr', ['tab', 'cit'], ['dr4', 'ccp']] } },
            say: 'Predice. La mamá de Mariana tiene setenta y dos años y ninguna articulación inflamada. Su factor reumatoide sale positivo bajo. ¿Tiene artritis reumatoide?',
            exp: 'No: sin sinovitis no es artritis reumatoide, y su factor reumatoide se explica por la edad. Es un anticuerpo contra otros anticuerpos que se enciende con cualquier estímulo inmune crónico. El anti-CCP viene de otro camino: el tabaco vuelve citrulinadas algunas proteínas. Quien tiene HLA-DR4 forma anticuerpos contra ellas: el anti-CCP, casi exclusivo de la artritis reumatoide.' },
          { v: { k: 'range', t: 'Criterios 2010: los puntos de Mariana', unit: 'de 10', min: 0, max: 10,
              bands: [[6, 'No clasifica', 'info', 1], [10, 'Clasifica como AR', 'bad']],
              stops: [0, 3, 5, 8], at: [0, 4, 5, 7] },
            say: 'Los detalles que preguntan. Más de diez articulaciones, con al menos una pequeña, dan cinco puntos. De cuatro a diez pequeñas, tres. De una a tres pequeñas, dos. Mariana tiene seis en los dedos y las dos muñecas, que también cuentan como pequeñas: ocho, tres puntos. Su proteína C reactiva alta y sus diez semanas suman dos más: con cinco, todavía no clasifica. La serología positiva alta, más de tres veces el límite, da tres; la baja, dos. Su factor reumatoide alto le suma tres: ocho puntos, y ya clasifica. La radiografía no forma parte de los criterios.' },
          { v: { k: 'quiz', q: '6 IFP/MCF inflamadas por 7 semanas, FR positivo bajo, PCR normal. ¿Cumple criterios?', opts: ['Sí: suma 6', 'No: suma 5'], a: 0 },
            say: 'Pausa. Seis articulaciones pequeñas inflamadas por siete semanas, factor reumatoide positivo bajo y proteína C reactiva normal. ¿Cumple criterios?',
            exp: 'Sí. Seis articulaciones pequeñas dan tres puntos. El factor reumatoide positivo bajo da dos. La duración de más de seis semanas da uno. La proteína C reactiva normal no suma. Total, seis: cumple.' },
          { v: { k: 'list', t: 'Radiografía de manos y pies', items: ['Osteopenia yuxtaarticular (lo más temprano)', 'Erosiones marginales', 'Espacio articular reducido y simétrico', 'Sin osteofitos', 'USG y RM ven sinovitis antes'] },
            say: 'En la radiografía, lo primero es la osteopenia alrededor de la articulación. Luego aparecen erosiones marginales y una disminución simétrica del espacio articular, sin osteofitos. El ultrasonido y la resonancia detectan sinovitis y erosiones mucho antes que la radiografía.' }
        ] },
        { ch: 'Tratar a una meta', sc: [
          { v: { k: 'flow', t: 'Tratamiento inicial', steps: ['Diagnóstico → metotrexato ya', '+ ácido fólico; prednisona puente breve', 'Meta: remisión o baja actividad', 'Revalorar a 3 meses; meta a 6 meses', 'Sin meta → biológico o JAK'] },
            say: 'La regla es tratar a una meta. En cuanto haces el diagnóstico, inicias un fármaco modificador de la enfermedad: metotrexato, con ácido fólico. Puedes dar prednisona a dosis baja como puente, por el menor tiempo posible. La meta es remisión o baja actividad. Si a los tres meses no mejora, o a los seis no llegas a la meta, escalas.' },
          { v: { k: 'big', h: 'Metotrexato', t: '1×/sem', u: '15–25 mg', s: 'Oral o subcutáneo, con ácido fólico. Nunca diario.' },
            say: 'El metotrexato es el ancla del tratamiento. Se da una vez a la semana, de quince a veinticinco miligramos, oral o subcutáneo, con ácido fólico. Escribirlo diario es un error que puede ser mortal. Vigila biometría hemática, pruebas de función hepática y creatinina.' },
          { v: { k: 'mech', t: 'Metotrexato: dos caminos, dos efectos',
              nodes: [{ id: 'mtx', ic: 'pill', l: 'Metotrexato', at: [1, 0] }, { id: 'ade', ic: 'hormone', l: 'Adenosina', st: 'up', at: [0, 1] },
                { id: 'cal', ic: 'joint', l: 'Sinovio calma', st: 'ok', at: [0, 2] }, { id: 'fol', ic: 'dna', l: 'Folato activo', st: 'down', at: [2, 1] },
                { id: 'med', ic: 'marrow', l: 'Médula y boca', st: 'bad', at: [2, 2] }, { id: 'hig', ic: 'liver', l: 'Hígado, pulmón', st: 'bad', at: [1, 1] },
                { id: 'ren', ic: 'kidney', l: 'Riñón falla', at: [1, 2] }],
              links: [['mtx', 'ade'], ['ade', 'cal'], ['mtx', 'fol'], ['fol', 'med'], ['mtx', 'hig'], ['ren', 'med']],
              beats: ['mtx', 'ade', 'cal', 'fol', 'med', 'hig', 'ren'],
              block: { at: 'fol>med', by: 'Ácido fólico', ic: 'pill' } },
            say: 'El metotrexato funciona por dos caminos. Por el primero, las células liberan adenosina, una señal que apaga la inflamación. Así el sinovio de Mariana se calma y el pannus deja de avanzar. Por el segundo, bloquea la enzima que activa el folato, que las células necesitan para dividirse. Sufren primero las que se dividen rápido: la médula ósea y la boca, con citopenias y úlceras. Además puede dañar el hígado, por eso nada de alcohol, y el pulmón: neumonitis. Se elimina por el riñón: si el riñón falla, se acumula y se vuelve tóxico. El ácido fólico repone el folato de las células sanas: menos úlceras y citopenias, sin perder efecto contra la artritis.' },
          { v: { k: 'predict', q: 'Mariana tomó 15 mg de metotrexato diario: úlceras y pancitopenia. ¿Qué le das?', opts: ['Ácido fólico', 'Leucovorina', 'Prednisona'], a: 1,
              then: { k: 'mech', t: 'Rescate: rodear la enzima bloqueada',
                nodes: [{ id: 'mtx', ic: 'pill', l: 'MTX diario', st: 'up', at: [1, 0] }, { id: 'fa', ic: 'pill', l: 'Ácido fólico', at: [0, 1] },
                  { id: 'enz', ic: 'enzyme', l: 'Enzima DHFR', st: 'bad', at: [1, 1] }, { id: 'leu', ic: 'syringe', l: 'Leucovorina', at: [2, 0] },
                  { id: 'thf', ic: 'dna', l: 'Folato activo', st: 'up', at: [2, 1] }, { id: 'med', ic: 'marrow', l: 'Médula y boca', st: 'ok', at: [2, 2] }],
                links: [['mtx', 'enz', 'brake'], ['fa', 'enz'], ['leu', 'thf'], ['thf', 'med']],
                beats: [['mtx', 'enz'], 'fa', ['leu', 'thf'], 'med'], at: [0, 2, 3, 4] } },
            say: 'Predice. Mariana tomó metotrexato diario por error, y tiene úlceras y pancitopenia. ¿Qué le das?',
            exp: 'Leucovorina, que es ácido folínico. Tomado diario, el metotrexato bloquea casi por completo la enzima que activa el folato. El ácido fólico necesita esa misma enzima, y se queda atorado. La leucovorina ya es folato activo: rodea el bloqueo. Así rescata la médula y la boca de Mariana.' },
          { v: { k: 'anim', id: 'ar', step: 3 },
            say: 'Si con metotrexato no llegas a la meta, agregas un biológico, como un anti factor de necrosis tumoral, o un inhibidor de JAK. La guía europea también acepta combinar fármacos convencionales si no hay factores de mal pronóstico. Al apagar la inflamación, el pannus retrocede y se detiene el daño.' },
          { v: { k: 'list', t: 'Antes de un biológico o JAK', items: ['TB latente: IGRA o PPD', 'Serología de VHB y VHC', 'Vacunas inactivadas al día', 'Nada de vacunas vivas', 'Anti-TNF: no en IC III–IV ni desmielinizantes'] },
            say: 'Antes de iniciar un biológico, busca tuberculosis latente con IGRA o PPD, y hepatitis B y C. Pon al día las vacunas inactivadas y evita las vivas. Los anti factor de necrosis tumoral se evitan en insuficiencia cardiaca grave y en enfermedades desmielinizantes. Y los inhibidores de JAK, con cuidado en mayores con riesgo cardiovascular.' },
          { v: { k: 'quiz', q: 'Mariana va a iniciar adalimumab. IGRA positivo, Rx de tórax normal, sin síntomas. ¿Qué haces?', opts: ['Iniciar adalimumab hoy mismo', 'Tratar TB latente, luego iniciar', 'Tratar TB activa con 4 fármacos'], a: 1 },
            say: 'Pausa. Mariana va a iniciar adalimumab. Su IGRA sale positivo, pero la radiografía de tórax es normal y no tiene síntomas. ¿Qué haces?',
            exp: 'Tratas primero la tuberculosis latente, por ejemplo con rifampicina por cuatro meses, y después de al menos un mes inicias el biológico. Los anti factor de necrosis tumoral reactivan la tuberculosis.' }
        ] },
        { ch: 'Embarazo y trampas', sc: [
          { v: { k: 'list', t: 'Embarazo', items: ['La AR suele mejorar en el embarazo', 'No: metotrexato ni leflunomida', 'Sí: hidroxicloroquina, sulfasalazina', 'Sí: prednisona baja, certolizumab', 'Leflunomida: lavado con colestiramina'] },
            say: 'En el embarazo la artritis reumatoide suele mejorar, pero hay que planearlo. El metotrexato se suspende de uno a tres meses antes de buscarlo. La leflunomida también es teratogénica y dura meses en el cuerpo: se hace lavado con colestiramina. Son compatibles la hidroxicloroquina, la sulfasalazina, la prednisona a dosis baja y el certolizumab.' },
          { v: { k: 'tip', kind: 'trap', t: 'AR de larga evolución que va a cirugía con intubación: pide Rx cervical en flexión y extensión (subluxación C1–C2).' },
            say: 'Una trampa clásica: paciente con artritis reumatoide de larga evolución que va a cirugía con intubación. Antes, pide radiografía cervical en flexión y extensión. Si hay subluxación atlantoaxoidea, hiperextender el cuello puede lesionar la médula.' },
          { v: { k: 'mnemo', t: 'AR: “MANOS que no tocan la última falange”', d: 'MCF, IFP y muñecas en ambos lados; la IFD se respeta. Metotrexato una vez a la semana, con ácido fólico.' },
            say: 'Para recordarlo: manos que no tocan la última falange. Metacarpofalángicas, interfalángicas proximales y muñecas, en ambos lados, y la distal se respeta. Y el metotrexato, una vez a la semana con ácido fólico.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Anti-CCP = la prueba más específica. Metotrexato semanal desde el diagnóstico. Sin meta en 6 meses: escala.' },
            say: 'La perla para el examen: el anti-CCP es la prueba más específica, el metotrexato va desde el diagnóstico y una vez a la semana, y si no llegas a la meta en seis meses, escalas. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Clínica', html: `
<ul>
<li><b>Poliartritis simétrica</b> de articulaciones pequeñas: MCF, IFP, muñecas y MTF. <b>Respeta las IFD</b> y la columna lumbar.</li>
<li>Rigidez matutina &gt;1 h, mejora con el movimiento; fatiga, febrícula.</li>
<li><b>Deformidades</b>: cuello de cisne, en ojal (boutonnière), desviación cubital, pulgar en Z.</li>
<li><b>Columna cervical</b>: subluxación atlantoaxoidea (C1–C2). Pide Rx en flexión y extensión antes de intubar o de una cirugía.</li>
<li><b>Extraarticular</b>: nódulos reumatoides, enfermedad pulmonar intersticial (patrón NIU), Sjögren secundario, escleritis, vasculitis, <b>síndrome de Felty</b> (AR + esplenomegalia + neutropenia), anemia de inflamación, túnel del carpo.</li>
<li><b>La enfermedad cardiovascular es la principal causa de muerte</b>: controla factores de riesgo.</li>
</ul>` },
        { h: 'Laboratorio e imagen', html: `
<ul>
<li><b>Factor reumatoide</b>: sensibilidad ~70%, poco específico (adultos mayores, hepatitis C, endocarditis, Sjögren).</li>
<li><b>Anti-CCP (ACPA)</b>: especificidad &gt;95%; predice erosiones y enfermedad más agresiva.</li>
<li>VSG y PCR elevadas.</li>
<li><b>Rx</b>: osteopenia yuxtaarticular, erosiones marginales y disminución simétrica del espacio articular. USG y RM detectan sinovitis temprana.</li>
</ul>` },
        { h: 'Criterios ACR/EULAR 2010 (≥6/10)', html: `
<p>Se aplican a un paciente con ≥1 articulación con sinovitis no explicada por otra causa.</p>
<div class="tablewrap"><table class="mini">
<tr><th>Dominio</th><th>Puntos</th></tr>
<tr><td><b>Articulaciones</b>: 1 grande 0 · 2–10 grandes 1 · 1–3 pequeñas 2 · 4–10 pequeñas 3 · &gt;10 (≥1 pequeña) 5</td><td>0–5</td></tr>
<tr><td><b>Serología</b>: FR y ACPA negativos 0 · positivo bajo 2 · positivo alto (&gt;3× el límite) 3</td><td>0–3</td></tr>
<tr><td><b>Reactantes de fase aguda</b>: normales 0 · PCR o VSG altas 1</td><td>0–1</td></tr>
<tr><td><b>Duración</b>: &lt;6 semanas 0 · ≥6 semanas 1</td><td>0–1</td></tr>
</table></div>
<p>La calculadora está en Más → Calculadoras.</p>` },
        { h: 'Tratamiento', html: `
<ul>
<li><b>Tratar a una meta</b> (remisión o baja actividad, medida con DAS28 o CDAI) e iniciar FAME en cuanto se diagnostica.</li>
<li><b>Metotrexato</b>: el ancla. 15–25 mg <b>a la semana</b> + ácido fólico. Vigila BH, PFH y creatinina. Efectos: hepatotoxicidad, mielosupresión, neumonitis, estomatitis. Teratogénico: suspender antes de buscar embarazo. Evitar en ERC grave y con alcohol.</li>
<li><b>Alternativas</b>: leflunomida (teratogénica; se “lava” con colestiramina), sulfasalazina (segura en embarazo), hidroxicloroquina (fondo de ojo basal y anual desde los 5 años de uso).</li>
<li><b>Glucocorticoides</b> a dosis bajas, solo como puente y por el menor tiempo posible.</li>
<li><b>Si no llega a la meta en 3–6 meses</b>: agregar biológico (anti-TNF: adalimumab, etanercept, infliximab, certolizumab; abatacept; tocilizumab; rituximab) o inhibidor de JAK (tofacitinib, baricitinib, upadacitinib).</li>
<li><b>Antes de biológicos o JAK</b>: tamizaje de TB latente (IGRA o PPD), VHB y VHC; vacunas inactivadas al día; nada de vacunas vivas.</li>
<li>Anti-TNF: evitar en IC NYHA III–IV y en enfermedades desmielinizantes. JAK: más eventos CV y trombosis en &gt;50 años con factores de riesgo (ORAL Surveillance).</li>
<li>Los AINE alivian síntomas, pero no frenan el daño articular.</li>
<li><b>Embarazo</b>: la AR suele mejorar. Metotrexato y leflunomida contraindicados; hidroxicloroquina, sulfasalazina, prednisona a dosis baja y certolizumab sí.</li>
</ul>` },
        { h: 'Diagnóstico diferencial de la poliartritis', html: `
<ul>
<li><b>Viral</b>: parvovirus B19 (mujer en contacto con niños; poliartritis simétrica de manos que imita AR, a veces con FR transitorio; se resuelve en semanas), hepatitis B y C (la C da FR positivo y crioglobulinas), chikungunya, VIH. Por eso los criterios piden ≥6 semanas para el punto de duración.</li>
<li><b>LES</b>: artritis no erosiva (artropatía de Jaccoud, deformidades reductibles), ANA positivos, citopenias, afección renal y cutánea.</li>
<li><b>Artritis psoriásica</b>: IFD, dactilitis, uñas, asimetría, FR y anti-CCP negativos, “lápiz en copa”.</li>
<li><b>Osteoartritis</b>: IFD/IFP con nódulos óseos, rigidez &lt;30 min, laboratorio normal, osteofitos.</li>
<li><b>Cristales</b>: gota poliarticular (tofos) o CPPD en muñecas con condrocalcinosis (“pseudo-AR”): el líquido sinovial lo resuelve.</li>
<li><b>Polimialgia reumática</b>: &gt;50 años, dolor y rigidez de cinturas, VSG muy alta, sin sinovitis periférica importante.</li>
</ul>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Contraindicación / vigilancia</th></tr>
<tr><td><b>Metotrexato</b></td><td>Antifolato (inhibe la dihidrofolato reductasa; ↑ adenosina)</td><td>Hepatotoxicidad, mielosupresión, neumonitis, estomatitis</td><td>Embarazo, ERC grave, hepatopatía, alcohol. Toxicidad: leucovorina</td></tr>
<tr><td><b>Leflunomida</b></td><td>Inhibe la dihidroorotato deshidrogenasa (pirimidinas)</td><td>Hepatotoxicidad, diarrea, HTA</td><td>Embarazo: lavado con colestiramina</td></tr>
<tr><td><b>Sulfasalazina</b></td><td>Sulfapiridina + 5-ASA</td><td>Náusea, agranulocitosis, oligospermia reversible; hemólisis con déficit de G6PD</td><td>Alergia a sulfas. Segura en embarazo</td></tr>
<tr><td><b>Hidroxicloroquina</b></td><td>Antipalúdico; altera el procesamiento de antígenos</td><td>Retinopatía en “ojo de buey”</td><td>Fondo de ojo basal y anual desde los 5 años</td></tr>
<tr><td><b>Anti-TNF</b> (adalimumab, etanercept, infliximab, certolizumab, golimumab)</td><td>Bloquean el TNF-α</td><td>Infecciones, reactivación de TB y VHB, lupus inducido</td><td>IC NYHA III–IV, desmielinizantes, TB latente no tratada</td></tr>
<tr><td><b>Tocilizumab</b></td><td>Anti receptor de IL-6</td><td>Infecciones (con PCR engañosamente normal), dislipidemia, perforación intestinal</td><td>Diverticulitis</td></tr>
<tr><td><b>Rituximab</b></td><td>Anti-CD20 (depleta linfocitos B)</td><td>Reacción a la infusión, reactivación de VHB, hipogammaglobulinemia</td><td>VHB no tratada</td></tr>
<tr><td><b>Abatacept</b></td><td>Bloquea la coestimulación del linfocito T (CD80/86)</td><td>Infecciones</td><td>Infección activa</td></tr>
<tr><td><b>JAK</b> (tofacitinib, baricitinib, upadacitinib)</td><td>Inhiben la vía JAK-STAT</td><td>Herpes zóster, trombosis, eventos CV, cáncer</td><td>≥65 años, fumadores o riesgo CV: solo si no hay alternativa</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Mujer de 30–50 años con poliartritis simétrica de MCF/IFP y muñecas por &gt;6 semanas y rigidez &gt;1 h → <b>AR</b>; pide FR, anti-CCP, VSG/PCR y Rx de manos y pies.</li>
<li>“¿Prueba más específica?” → <b>anti-CCP</b>. FR positivo en un anciano sano o con VHC → no basta para diagnosticar AR.</li>
<li>AR recién diagnosticada → <b>metotrexato semanal + ácido fólico</b>; “solo AINE” o “esperar” es la trampa.</li>
<li>Tos seca, fiebre y vidrio despulido en los primeros meses de metotrexato → <b>neumonitis por metotrexato</b>. Pancitopenia y mucositis por tomarlo diario → <b>leucovorina</b>.</li>
<li>AR + esplenomegalia + neutropenia → <b>Felty</b>. AR + cirugía con intubación → <b>Rx cervical en flexión-extensión</b>.</li>
<li>Antes de anti-TNF → <b>IGRA/PPD y VHB</b>; con IC NYHA III–IV → <b>biológico no anti-TNF</b>. Quiere embarazarse → suspender metotrexato o lavar leflunomida.</li>
</ul>` }
      ],
      mnemo: { t: 'AR: “MANOS que no tocan la última falange”', d: 'MCF, IFP y muñecas en ambos lados; la IFD se respeta (si está la IFD, piensa en OA o artritis psoriásica). Metotrexato es el primer paso, con ácido fólico, una vez a la semana.' },
      pearl: 'El anti-CCP es la prueba más específica de AR y predice erosiones. El factor reumatoide es más sensible, pero aparece en adultos mayores sanos y en hepatitis C.',
      trap: 'Escribir metotrexato “diario” es un error que puede ser mortal: la dosis es semanal.',
      guide: [
        'Glucocorticoides: el ACR 2021 desaconseja su uso prolongado; EULAR 2022 los acepta como puente al iniciar o cambiar de FAME, reduciéndolos lo antes posible.',
        'Después de metotrexato: el ACR 2021 prefiere agregar un biológico o JAK; EULAR 2022 permite triple terapia convencional en pacientes sin factores de mal pronóstico. ⚠️ Pregunta a tu profesor cuál esquema prefiere.'
      ],
      refs: [
        'Aletaha D, et al. 2010 Rheumatoid arthritis classification criteria (ACR/EULAR). Arthritis Rheum 2010.',
        'Fraenkel L, et al. 2021 American College of Rheumatology Guideline for the Treatment of Rheumatoid Arthritis. Arthritis Care Res 2021.',
        'Smolen JS, et al. EULAR recommendations for the management of rheumatoid arthritis: 2022 update. Ann Rheum Dis 2023.'
      ]
    }
  },

  compares: {
    'ar-oa': {
      topic: 'ar', a: 'Artritis reumatoide', b: 'Osteoartritis',
      rows: [
        ['Naturaleza', 'Inflamatoria, autoinmune', 'Degenerativa, mecánica'],
        ['Rigidez matutina', '>1 h', '<30 min'],
        ['Dolor', 'Mejora con el movimiento', 'Empeora con el uso y mejora con reposo'],
        ['Manos', 'MCF, IFP y muñecas; respeta IFD', 'IFD (Heberden), IFP (Bouchard), 1ª carpometacarpiana'],
        ['Simetría', 'Simétrica', 'Asimétrica, suele dominar un lado'],
        ['Laboratorio', 'FR, anti-CCP, VSG/PCR altas', 'Normal'],
        ['Rx', 'Osteopenia yuxtaarticular, erosiones marginales, espacio reducido simétrico', 'Osteofitos, esclerosis y quistes subcondrales, espacio reducido asimétrico'],
        ['Tratamiento', 'FAME (metotrexato), biológicos', 'Ejercicio, bajar de peso, AINE tópico, infiltración']
      ]
    }
  },

  anims: {
    ar: {
      title: 'Del sinovio al pannus',
      steps: [
        { cap: '<b>Articulación sana.</b> Dos huesos cubiertos de cartílago, separados por líquido sinovial. La membrana sinovial es delgada.',
          labels: [[80, 12, 'Hueso'], [36, 60, 'Sinovial'], [126, 60, 'Cartílago'], [80, 108, 'Hueso']] },
        { cap: '<b>Inflamación.</b> Linfocitos T y B y macrófagos llegan al sinovio y liberan TNF, IL-6 e IL-1. El sinovio se engrosa y produce más líquido: la articulación se hincha y duele.',
          labels: [[36, 60, 'Sinovitis'], [120, 30, 'TNF · IL-6']] },
        { cap: '<b>Pannus.</b> El sinovio inflamado crece como un tejido invasor que se come el cartílago y erosiona el hueso en los bordes (erosiones marginales). El daño es irreversible.',
          labels: [[50, 46, 'Pannus'], [120, 76, 'Erosión']] },
        { cap: '<b>Tratamiento.</b> El metotrexato y los biológicos (anti-TNF, anti-IL-6) apagan la inflamación: el pannus retrocede y se detiene el daño. Por eso se trata temprano.',
          labels: [[80, 12, 'Metotrexato / anti-TNF'], [36, 60, 'Sinovio en calma']] }
      ]
    }
  },

  cards: [
    ['Articulaciones típicas de la AR', 'MCF, IFP, muñecas y MTF, simétricas; respeta IFD'],
    ['Prueba más específica de AR', 'Anti-CCP (ACPA)'],
    ['Criterios ACR/EULAR 2010: puntaje para AR', '≥6 de 10'],
    ['Rx de la AR', 'Osteopenia yuxtaarticular, erosiones marginales, espacio reducido simétrico'],
    ['FAME ancla', 'Metotrexato semanal + ácido fólico'],
    ['Antes de un biológico', 'Tamizaje de TB latente (IGRA/PPD), VHB y VHC'],
    ['Síndrome de Felty', 'AR + esplenomegalia + neutropenia'],
    ['Antes de intubar a un paciente con AR', 'Rx cervical en flexión-extensión (subluxación C1–C2)'],
    ['Principal causa de muerte en AR', 'Enfermedad cardiovascular'],
    ['Hidroxicloroquina: vigilancia', 'Fondo de ojo basal y anual desde los 5 años de uso'],
    ['Leflunomida en mujer que quiere embarazarse', 'Teratogénica: lavado con colestiramina'],
    ['FAME seguros en el embarazo', 'Hidroxicloroquina, sulfasalazina (y certolizumab)'],
    ['Anemia típica de la AR', 'Anemia de la inflamación: hierro y TIBC bajos, ferritina normal o alta (hepcidina por IL-6)'],
    ['Antídoto de la toxicidad por metotrexato', 'Ácido folínico (leucovorina), no ácido fólico'],
    ['Anti-TNF: contraindicaciones', 'IC NYHA III–IV, enfermedad desmielinizante, TB latente no tratada'],
    ['Poliartritis simétrica aguda en mujer en contacto con niños', 'Parvovirus B19: IgM; se resuelve en semanas'],
    ['Cuello de cisne vs en ojal', 'Cisne: IFP en hiperextensión e IFD en flexión · Ojal: IFP en flexión e IFD en hiperextensión']
  ],

  questions: [
    q({ id: 'ar-01', dif: 2,
      stem: 'Mujer de 45 años con sinovitis en 2 MCF y 1 IFP de 8 semanas. Anti-CCP 5 veces el límite superior, FR negativo, PCR elevada. ¿Puntaje ACR/EULAR 2010 y conclusión?',
      opts: ['5 puntos: no cumple, reevaluar luego', '7 puntos: cumple criterios de AR', '4 puntos: artritis indiferenciada', '9 puntos: AR con mal pronóstico', 'No calculable sin Rx de manos y pies'],
      ans: 1,
      exp: '3 articulaciones pequeñas (1–3) = 2 puntos; serología positiva alta (>3× el límite) = 3; PCR alta = 1; ≥6 semanas = 1. Total: 2 + 3 + 1 + 1 = 7. Cumple criterios de AR (≥6).',
      why: ['Subestima la suma: el anti-CCP mayor de 3 veces el límite vale 3 puntos y la PCR elevada suma 1.', '', 'Con 7 puntos supera el umbral de 6; artritis indiferenciada se reserva para quien no llega a 6 puntos.', 'La suma aquí es 7, y el puntaje ACR/EULAR clasifica la AR, pero no mide su gravedad ni su pronóstico.', 'Los criterios ACR/EULAR 2010 se calculan con clínica y laboratorio; las erosiones en Rx no son requisito.'],
      ref: 'ACR/EULAR 2010' }),

    q({ id: 'ar-02', dif: 1,
      stem: '¿Cuál es la prueba de laboratorio más específica para artritis reumatoide?',
      opts: ['Factor reumatoide', 'Anti-CCP', 'ANA', 'VSG', 'HLA-B27'],
      ans: 1,
      exp: 'El anti-CCP (ACPA) tiene especificidad >95% y se asocia a enfermedad erosiva. El factor reumatoide es menos específico.',
      why: ['Es más sensible pero menos específico; aparece en Sjögren, hepatitis C, endocarditis y en ancianos sanos.', '', 'Los ANA son el tamizaje del LES y otras conectivopatías; pueden salir positivos en AR sin ser específicos.', 'La VSG mide inflamación de cualquier causa; suma un punto en los criterios, pero no es específica de AR.', 'El HLA-B27 se asocia a espondiloartritis, que típicamente son seronegativas para FR y anti-CCP.'],
      ref: 'ACR' }),

    q({ id: 'ar-03', dif: 1,
      stem: 'Mujer de 60 años con dolor en las IFD de ambas manos, nódulos duros en el dorso de esas articulaciones y rigidez matutina de 10 minutos. ¿Qué es más probable?',
      opts: ['Artritis reumatoide', 'Osteoartritis', 'Gota tofácea', 'Artritis psoriásica', 'Artropatía lúpica'],
      ans: 1,
      exp: 'Dolor en IFD con nódulos óseos duros (nódulos de Heberden) y rigidez matutina breve, menor de 30 minutos = osteoartritis. La AR respeta las IFD. En IFD con onicopatía piensa también en artritis psoriásica.',
      why: ['La AR respeta las IFD y da rigidez matutina mayor de una hora, no nódulos óseos duros.', '', 'Los tofos pueden asentar en dedos, pero la gota se presenta con ataques agudos muy inflamatorios, no con rigidez breve.', 'Afecta IFD, pero con inflamación, dactilitis y lesión ungueal o psoriasis, que aquí no se describen.', 'La artropatía de Jaccoud del lupus da deformidades reductibles, sin nódulos óseos ni predominio en IFD.'],
      ref: 'ACR' }),

    q({ id: 'ar-04', dif: 1,
      stem: 'Mujer de 38 años con AR recién diagnosticada, PFH y creatinina normales, sin planes de embarazo. ¿Tratamiento de base?',
      opts: ['Metotrexato semanal + ácido fólico', 'Metotrexato diario + ácido fólico', 'Prednisona 40 mg/día por un año', 'Naproxeno continuo como única terapia', 'Infliximab + metotrexato desde el inicio'],
      ans: 0,
      exp: 'Metotrexato 15–25 mg una vez a la semana (oral o subcutáneo) con ácido fólico para reducir efectos adversos. Puede usarse prednisona a dosis baja como puente breve.',
      why: ['', 'La dosis diaria de metotrexato es un error grave que causa mielosupresión y mucositis potencialmente mortales.', 'Los esteroides solo se usan a dosis baja y como puente breve; 40 mg diarios por un año causan daño grave.', 'Los AINE alivian síntomas pero no frenan la erosión articular; toda AR necesita un FAME desde el diagnóstico.', 'El biológico se agrega si no se alcanza la meta tras 3 a 6 meses de metotrexato; no se usa de inicio.'],
      ref: 'ACR 2021 · EULAR 2022' }),

    q({ id: 'ar-05', dif: 2,
      stem: 'Paciente con AR en metotrexato desde hace 4 meses. Presenta tos seca, disnea progresiva y fiebre leve. La TC muestra opacidades en vidrio despulido bilaterales. ¿Qué sospechas?',
      opts: ['Nódulos reumatoides pulmonares', 'Neumonitis por metotrexato', 'Exacerbación de asma', 'Tromboembolia pulmonar', 'Insuficiencia cardiaca congestiva'],
      ans: 1,
      exp: 'La neumonitis por hipersensibilidad al metotrexato suele aparecer en el primer año: tos, disnea, fiebre y vidrio despulido. Se suspende el fármaco, se descarta infección (incluida Pneumocystis) y se dan esteroides.',
      why: ['Los nódulos reumatoides son lesiones redondeadas, a menudo asintomáticas, no vidrio despulido bilateral con fiebre.', '', 'El asma da sibilancias y obstrucción reversible; no produce fiebre ni opacidades en vidrio despulido en la TC.', 'La TEP da disnea súbita y dolor pleurítico; la angiotomografía mostraría defectos de llenado, no vidrio despulido.', 'La IC puede dar vidrio despulido, pero con ortopnea, edema y cardiomegalia, no con fiebre tras iniciar un fármaco.'],
      ref: 'ACR' }),

    q({ id: 'ar-06', dif: 1,
      stem: 'Hombre con AR que va a iniciar adalimumab. ¿Qué estudio es obligatorio antes?',
      opts: ['Densitometría ósea y vitamina D sérica', 'IGRA o PPD y serología de VHB', 'Ecocardiograma y BNP', 'Colonoscopia y sangre oculta', 'Perfil de lípidos y TSH'],
      ans: 1,
      exp: 'Los anti-TNF como el adalimumab pueden reactivar TB latente y hepatitis B: antes de iniciarlos se pide IGRA o PPD y serología de VHB (HBsAg y anti-HBc). Si el IGRA o el PPD son positivos, se trata la TB latente antes (o junto) de iniciar el biológico.',
      why: ['Se vigila la densidad ósea si usa esteroides, pero no es requisito para iniciar un anti-TNF.', '', 'Se pide solo si hay sospecha de IC, porque los anti-TNF están contraindicados en IC NYHA III a IV.', 'El tamizaje de cáncer de colon sigue las reglas de la población general; el biológico no lo exige.', 'El perfil de lípidos se vigila con tocilizumab o inhibidores de JAK; no es el requisito previo de un anti-TNF.'],
      ref: 'ACR 2021' }),

    q({ id: 'ar-07', dif: 2,
      stem: 'Mujer de 30 años con AR controlada con metotrexato que desea embarazarse el próximo año. ¿Qué haces?',
      opts: ['Mantener metotrexato y sumar ácido fólico extra', 'Pasar a hidroxicloroquina antes de concebir', 'Pasar a leflunomida antes de concebir', 'Suspender el metotrexato al tener prueba positiva', 'Pasar a tofacitinib antes de concebir'],
      ans: 1,
      exp: 'El metotrexato es teratogénico (abortos, malformaciones): se suspende al menos 1–3 meses antes de buscar el embarazo y se cambia por fármacos compatibles: hidroxicloroquina, sulfasalazina, prednisona a dosis baja o certolizumab.',
      why: ['El ácido fólico no neutraliza la teratogenicidad del metotrexato, que causa abortos y malformaciones; debe suspenderse antes.', '', 'La leflunomida también es teratogénica y persiste meses; requiere lavado con colestiramina antes de concebir.', 'Suspenderlo hasta la prueba positiva expone la organogénesis; se retira al menos 1 a 3 meses antes de concebir.', 'No hay datos suficientes de seguridad de los inhibidores de JAK en el embarazo; también se suspenden antes de concebir.'],
      ref: 'ACR 2020 salud reproductiva' }),

    q({ id: 'ar-08', dif: 2,
      stem: 'Hombre de 60 años con AR de 15 años, esplenomegalia y neutrófilos de 900/µL con infecciones recurrentes. ¿Diagnóstico?',
      opts: ['Leucemia mieloide crónica', 'Síndrome de Felty', 'Amiloidosis AA', 'Lupus inducido por fármacos', 'Neutropenia por metotrexato'],
      ans: 1,
      exp: 'AR de larga evolución + esplenomegalia + neutropenia = síndrome de Felty. Se asocia a FR alto y nódulos; se trata la AR (metotrexato, rituximab).',
      why: ['La LMC da leucocitosis con neutrofilia y basofilia, no neutropenia, y se confirma con el cromosoma Filadelfia.', '', 'La amiloidosis AA complica la AR de larga evolución, pero se manifiesta con proteinuria y síndrome nefrótico, no neutropenia.', 'El lupus por hidralazina o procainamida da serositis y anticuerpos antihistona, no esplenomegalia con neutropenia aislada.', 'El metotrexato puede dar citopenias, pero no explica la esplenomegalia; la tríada AR, bazo grande y neutropenia es Felty.'],
      ref: 'Reumatología clínica' }),

    q({ id: 'ar-09', dif: 2,
      stem: 'Mujer con AR erosiva de larga evolución que será operada con intubación. Refiere dolor cervical y parestesias en las manos. ¿Qué estudio pides antes?',
      opts: ['Densitometría de columna lumbar', 'Rx cervical en flexión y extensión', 'USG Doppler de arterias carótidas', 'Electromiografía de miembros superiores', 'Rx de tórax posteroanterior y lateral'],
      ans: 1,
      exp: 'La AR afecta la articulación atlantoaxoidea: la hiperextensión al intubar puede comprimir la médula. Se pide Rx en flexión-extensión (o RM) y se planea la intubación.',
      why: ['La densitometría evalúa osteoporosis, pero no detecta la subluxación atlantoaxoidea que pone en riesgo la médula al intubar.', '', 'El Doppler carotídeo evalúa aterosclerosis, no la estabilidad de la columna cervical, que es el riesgo al intubar.', 'La AR puede causar túnel del carpo, pero dolor cervical antes de intubar obliga a descartar inestabilidad atlantoaxoidea.', 'La Rx de tórax forma parte de la valoración preoperatoria general, pero no evalúa la columna cervical.'],
      ref: 'Reumatología clínica' }),

    q({ id: 'ar-10', dif: 1,
      stem: 'Paciente con AR que tomará hidroxicloroquina por tiempo prolongado. ¿Qué vigilancia necesita?',
      opts: ['Audiometría basal y anual por ototoxicidad', 'Examen oftalmológico basal y anual tras 5 años', 'Pruebas de función hepática y BH cada 3 meses', 'Densitometría ósea basal y cada 2 años', 'Ecocardiograma basal y cada 2 años'],
      ans: 1,
      exp: 'La hidroxicloroquina puede causar retinopatía (maculopatía en “ojo de buey”) dependiente de dosis y tiempo. Se pide exploración oftalmológica basal y luego anual a partir de los 5 años de uso (antes si hay factores de riesgo).',
      why: ['La ototoxicidad de los antipalúdicos es rara; la audiometría seriada se usa con aminoglucósidos o cisplatino.', '', 'Es la vigilancia del metotrexato y la leflunomida; la hidroxicloroquina casi no causa hepatotoxicidad ni mielosupresión.', 'La densitometría seriada se indica por el uso crónico de glucocorticoides, no por la hidroxicloroquina.', 'La miocardiopatía por hidroxicloroquina es rara y no justifica ecocardiogramas de rutina; el riesgo principal es retiniano.'],
      ref: 'AAO 2016' }),

    q({ id: 'ar-11', dif: 2,
      stem: 'Mujer de 50 años con AR tratada 6 meses con metotrexato 25 mg semanales y buen apego. Sigue con 8 articulaciones inflamadas y DAS28 de 5.4. ¿Siguiente paso?',
      opts: ['Mantener igual y reevaluar en 6 meses', 'Agregar un biológico o un inhibidor de JAK', 'Cambiar el metotrexato por un AINE a dosis plena', 'Agregar prednisona 30 mg/día de forma crónica', 'Subir el metotrexato a 40 mg semanales'],
      ans: 1,
      exp: 'Tratar a una meta: si no hay remisión o baja actividad tras 3–6 meses con dosis óptimas de metotrexato (25 mg semanales), se escala agregando un biológico o un inhibidor de JAK; EULAR acepta triple terapia convencional si no hay factores de mal pronóstico.',
      why: ['Tratar a una meta exige escalar si no hay baja actividad a los 3 a 6 meses; esperar más acumula erosiones.', '', 'Los AINE alivian el dolor pero no frenan el daño estructural; retirar el FAME es un retroceso.', 'Los esteroides solo se usan a dosis baja y breve como puente; 30 mg crónicos causan osteoporosis, diabetes e infecciones.', 'Ya recibe la dosis máxima habitual de 25 mg semanales; subirla más aumenta la toxicidad sin beneficio claro.'],
      ref: 'ACR 2021 · EULAR 2022' }),

    q({ id: 'ar-12', dif: 1,
      stem: 'Hombre de 55 años con AR de 10 años. ¿Cuál es la principal causa de muerte en pacientes con AR?',
      opts: ['Infecciones respiratorias graves', 'Enfermedad cardiovascular', 'Linfoma no Hodgkin', 'Enfermedad pulmonar intersticial', 'Amiloidosis renal'],
      ans: 1,
      exp: 'La inflamación crónica acelera la aterosclerosis: la ECV es la principal causa de muerte. Controla PA, lípidos, tabaco y glucosa, y apaga la inflamación.',
      why: ['Aumentan por la enfermedad y los inmunosupresores, pero causan menos muertes que la enfermedad cardiovascular.', '', 'La AR aumenta el riesgo de linfoma, sobre todo con actividad alta, pero es una causa de muerte menos frecuente.', 'Es una complicación grave, sobre todo en hombres fumadores, pero causa menos muertes que la aterosclerosis acelerada.', 'La amiloidosis AA renal es hoy rara gracias al mejor control de la inflamación y no es la causa principal de muerte.'],
      ref: 'EULAR 2022 riesgo CV en enfermedades inflamatorias' }),

    q({ id: 'ar-13', dif: 2,
      stem: 'Mujer de 33 años con AR en leflunomida que quiere embarazarse. ¿Qué debes hacer?',
      opts: ['Mantenerla y vigilar con USG fetal', 'Lavado con colestiramina antes de concebir', 'Cambiar a metotrexato antes de concebir', 'Cambiar a micofenolato antes de concebir', 'Suspenderla solo cuando se confirme el embarazo'],
      ans: 1,
      exp: 'La leflunomida es teratogénica y su metabolito tiene vida media muy larga por recirculación enterohepática. Antes de buscar el embarazo se suspende y se hace lavado con colestiramina (8 g tres veces al día por 11 días) hasta confirmar niveles indetectables (<0.02 mg/L).',
      why: ['La leflunomida es teratogénica y está contraindicada en el embarazo; el ultrasonido no sustituye suspenderla antes.', '', 'El metotrexato también es teratogénico y abortivo; cambiar a él no hace seguro el embarazo.', 'El micofenolato también es teratogénico y debe suspenderse al menos 6 semanas antes de concebir.', 'Su metabolito persiste hasta 2 años por recirculación enterohepática; sin lavado previo el feto queda expuesto.'],
      ref: 'ACR 2020 salud reproductiva' }),

    q({ id: 'ar-14', dif: 2,
      stem: 'Hombre de 62 años, fumador, con AR anti-CCP positivo. Tiene disnea progresiva y estertores “en velcro” en las bases. ¿Qué complicación extraarticular sospechas?',
      opts: ['Derrame pleural reumatoide', 'Enfermedad pulmonar intersticial', 'Enfisema centrolobulillar por tabaco', 'Bronquiectasias asociadas a AR', 'Nódulos reumatoides pulmonares'],
      ans: 1,
      exp: 'La enfermedad pulmonar intersticial es una complicación frecuente y grave de la AR (más en hombres, fumadores, anti-CCP alto); el patrón más común es NIU. Se estudia con TC de alta resolución y pruebas funcionales.',
      why: ['El derrame pleural reumatoide da matidez y murmullo abolido, no estertores finos en velcro en ambas bases.', '', 'El enfisema da hiperinsuflación y murmullo disminuido; los estertores en velcro indican fibrosis intersticial.', 'Las bronquiectasias dan tos productiva crónica y estertores gruesos, no estertores finos en velcro.', 'Los nódulos reumatoides suelen ser asintomáticos y no producen estertores difusos ni disnea progresiva.'],
      ref: 'ACR/CHEST 2023 EPI en enfermedades reumáticas' }),

    q({ id: 'ar-15', dif: 1,
      stem: 'Paciente con AR activa que inicia metotrexato. Su médico agrega prednisona 7.5 mg/día. ¿Cuál es el papel de la prednisona?',
      opts: ['Mantenimiento indefinido a dosis baja', 'Puente breve mientras actúa el metotrexato', 'Modificador de la enfermedad a largo plazo', 'Prevención del riesgo cardiovascular de la AR', 'Protección ósea frente a la inflamación'],
      ans: 1,
      exp: 'El metotrexato tarda semanas en actuar. Los glucocorticoides a dosis bajas controlan los síntomas mientras tanto, como puente a la menor dosis y por el menor tiempo posible, y se retiran pronto por sus efectos adversos.',
      why: ['El uso crónico, aun a dosis baja, causa osteoporosis, diabetes, cataratas e infecciones; se retira en cuanto actúa el FAME.', '', 'Los esteroides alivian síntomas pero no sustituyen al FAME, que es el que frena la progresión a largo plazo.', 'Los glucocorticoides elevan la presión arterial, la glucosa y el riesgo cardiovascular; no lo previenen.', 'Los glucocorticoides causan pérdida ósea aun a dosis de 2.5 a 7.5 mg diarios; no protegen el hueso.'],
      ref: 'EULAR 2022' }),

    q({ id: 'ar-16', dif: 2,
      stem: 'Mujer de 29 años, educadora de preescolar. Hace 8 días inició dolor e inflamación simétrica en MCF, IFP y muñecas. Dos semanas antes, varios niños de su grupo tuvieron exantema en “mejillas abofeteadas”. FR débilmente positivo, anti-CCP negativo. ¿Qué es lo más adecuado?',
      opts: ['Metotrexato por AR seropositiva', 'IgM de parvovirus B19 y AINE', 'Prednisona 1 mg/kg/día', 'Artrocentesis en busca de cristales', 'Hidroxicloroquina por probable LES'],
      ans: 1,
      exp: 'El parvovirus B19 en adultos (sobre todo mujeres en contacto con niños) causa una poliartritis aguda simétrica de manos que imita la AR, a veces con FR transitorio. Se confirma con IgM y se resuelve en semanas con AINE. Por eso la AR exige descartar otras causas y suma puntos por duración ≥6 semanas.',
      why: ['Con 8 días de evolución y exposición clara a parvovirus, lo probable es una artritis viral; el FR puede ser transitorio.', '', 'Una artritis viral autolimitada no requiere esteroides a dosis altas; se controla con AINE.', 'Es una poliartritis simétrica de manos, no una monoartritis que sugiera cristales.', 'No hay otros datos de LES, como ANA positivos, citopenias o afección renal, que justifiquen hidroxicloroquina.'],
      ref: 'Harrison 21e · ACR/EULAR 2010' }),

    q({ id: 'ar-17', dif: 2,
      stem: 'Hombre de 64 años con AR activa pese a 6 meses de metotrexato a dosis plenas. Tiene miocardiopatía dilatada con FEVI 30% y disnea con actividad menor a la ordinaria (NYHA III). ¿Qué fármaco debes evitar?',
      opts: ['Abatacept', 'Rituximab', 'Infliximab', 'Tocilizumab', 'Sulfasalazina'],
      ans: 2,
      exp: 'Los anti-TNF (infliximab, adalimumab, etc.) pueden empeorar la IC y están contraindicados en NYHA III–IV. El ACR 2021 recomienda un biológico no anti-TNF (abatacept, rituximab o tocilizumab) en estos pacientes.',
      why: ['Es un biológico no anti-TNF que el ACR 2021 propone como alternativa en pacientes con IC avanzada.', 'Es una alternativa razonable en IC avanzada; antes de iniciarlo se tamiza VHB por riesgo de reactivación.', '', 'Es una alternativa no anti-TNF útil en IC; vigila lípidos, transaminasas, neutrófilos e infecciones.', 'Puede usarse en triple terapia convencional y no empeora la insuficiencia cardiaca.'],
      ref: 'ACR 2021' }),

    q({ id: 'ar-18', dif: 2,
      stem: 'Mujer de 70 años con AR que por error tomó metotrexato 7.5 mg diario durante 10 días. Llega con úlceras orales, fiebre y pancitopenia; creatinina 1.4 mg/dL. Además de suspenderlo, ¿qué antídoto indicas?',
      opts: ['Ácido fólico oral 5 mg cada 8 h', 'Ácido folínico (leucovorina)', 'N-acetilcisteína IV', 'Cianocobalamina IM', 'Vitamina K IV'],
      ans: 1,
      exp: 'La toxicidad por metotrexato (mucositis, mielosupresión) se trata con leucovorina, que aporta folato reducido sin pasar por la dihidrofolato reductasa bloqueada, más hidratación y soporte; en falla renal grave se considera glucarpidasa. Por eso se insiste en que la dosis es semanal.',
      why: ['El ácido fólico necesita la dihidrofolato reductasa, bloqueada por el metotrexato; por eso no sirve como rescate.', '', 'La N-acetilcisteína es el antídoto del paracetamol; no revierte la inhibición de la síntesis de folato reducido.', 'La vitamina B12 corrige la anemia megaloblástica por deficiencia, pero no rescata la toxicidad por metotrexato.', 'La vitamina K revierte a los antagonistas de la vitamina K como la warfarina, no al metotrexato.'],
      ref: 'ACR 2021 · Toxicología clínica' }),

    q({ id: 'ar-19', dif: 2,
      stem: 'Mujer de 52 años con AR activa. Hb 10.4 g/dL, VCM 85 fL, hierro sérico bajo, capacidad total de fijación de hierro baja y ferritina 310 ng/mL. ¿Qué tipo de anemia es más probable?',
      opts: ['Anemia ferropénica', 'Anemia de la inflamación', 'Anemia megaloblástica por metotrexato', 'Anemia hemolítica autoinmune', 'Anemia sideroblástica'],
      ans: 1,
      exp: 'La IL-6 aumenta la hepcidina, que secuestra el hierro en los macrófagos y bloquea su absorción: hierro bajo, TIBC baja y ferritina normal o alta. Es la anemia de la inflamación (de enfermedad crónica), la más frecuente en AR, y mejora al controlar la inflamación.',
      why: ['En la ferropenia la ferritina estaría baja, menor de 30 ng/mL, y la capacidad total de fijación de hierro alta.', '', 'La deficiencia de folato por metotrexato daría VCM alto, y aquí el VCM es normal de 85 fL.', 'Habría reticulocitos, LDH y bilirrubina indirecta altos con Coombs directo positivo, datos que no se describen.', 'Es rara y daría sideroblastos en anillo con hierro sérico alto, no hierro bajo con ferritina elevada.'],
      ref: 'Harrison 21e' }),

    q({ id: 'ar-20', dif: 2,
      stem: 'Hombre de 58 años con AR y sinovitis crónica de la rodilla derecha. De forma súbita presenta dolor, edema y eritema en la pantorrilla derecha. El USG Doppler no muestra trombosis; hay una colección líquida que diseca entre los gemelos y comunica con la rodilla. ¿Diagnóstico?',
      opts: ['Trombosis venosa profunda', 'Quiste de Baker roto', 'Celulitis de la pantorrilla', 'Hematoma muscular', 'Vasculitis reumatoide'],
      ans: 1,
      exp: 'El quiste poplíteo (de Baker) se forma por derrame sinovial crónico; al romperse, el líquido diseca hacia la pantorrilla e imita una TVP (“pseudotromboflebitis”). Siempre se descarta TVP con Doppler; se trata con reposo, AINE y esteroide intraarticular en la rodilla.',
      why: ['El cuadro imita una TVP, pero el Doppler la descartó y mostró una colección que comunica con la rodilla.', '', 'La celulitis da eritema difuso con fiebre, pero no explica una colección líquida que comunica con la rodilla.', 'Un hematoma muscular sigue a un trauma o a anticoagulación y no comunica con la articulación de la rodilla.', 'La vasculitis reumatoide da úlceras, púrpura o mononeuritis múltiple, no una colección líquida en la pantorrilla.'],
      ref: 'Reumatología clínica' }),
    { topic: 'ar', subj: 'reuma', id: 'ar-21', dif: 2, stem: 'Mujer de 41 años con AR activa pese a 6 meses de metotrexato 20 mg semanales; se planea agregar adalimumab. Está asintomática, sin tos, fiebre ni pérdida de peso. El IGRA resulta positivo, la radiografía de tórax es normal y la serología de VHB es negativa. ¿Cuál es el siguiente paso?', opts: ['Iniciar adalimumab hoy y repetir el IGRA en 3 meses', 'Tratamiento antifímico con 4 fármacos por 6 meses', 'Tratar TB latente y empezar adalimumab tras al menos 1 mes', 'Cambiar a etanercept, que no requiere tratar la TB latente', 'Baciloscopias seriadas en esputo antes de decidir'], ans: 2,
      exp: 'IGRA positivo, sin síntomas y con radiografía normal es tuberculosis latente. Antes de un anti-TNF se trata (por ejemplo, rifampicina 4 meses o isoniazida 9 meses) y el biológico se inicia tras al menos un mes de tratamiento. El TNF mantiene el granuloma: bloquearlo sin tratar reactiva la TB, a menudo diseminada.', why: ['Iniciar el anti-TNF sin tratar la infección latente expone a reactivación de tuberculosis, a menudo extrapulmonar o diseminada.', 'Cuatro fármacos son el esquema de tuberculosis activa; sin síntomas y con radiografía normal se trata como infección latente.', '', 'Todos los anti-TNF, incluido etanercept, aumentan el riesgo de reactivación; la TB latente se trata antes con cualquiera de ellos.', 'Sin síntomas respiratorios y con radiografía normal no hay sospecha de TB activa, así que las baciloscopias no cambian la conducta.'], ref: 'ACR 2021' },
    { topic: 'ar', subj: 'reuma', id: 'ar-22', dif: 3, stem: 'Mujer de 66 años con AR tratada con tocilizumab intravenoso mensual y metotrexato; tuvo diverticulitis hace 3 años. Acude por 2 días de dolor en fosa iliaca izquierda que ahora es difuso; evacuaciones normales, sin diarrea. T 37.4 °C, FC 108 lpm, PA 104/66 mmHg; abdomen con rigidez y rebote. Leucocitos 13 800/µL; PCR 0.4 mg/dL (normal <0.5). ¿Cuál es la complicación que debes sospechar?', opts: ['Perforación de un divertículo con peritonitis secundaria', 'Brote de AR con serositis peritoneal estéril', 'Hepatitis tóxica por metotrexato con dolor referido', 'Colitis por Clostridioides difficile sin perforación', 'Diverticulitis no complicada para manejo ambulatorio'], ans: 0,
      exp: 'El tocilizumab bloquea el receptor de IL-6, la señal que hace al hígado producir PCR, y además atenúa la fiebre: una infección grave o una perforación pueden cursar con PCR normal. Con antecedente de diverticulitis, rebote y taquicardia, sospecha perforación y pide TAC urgente. La diverticulitis previa es la precaución clásica del tocilizumab.', why: ['', 'La AR casi nunca causa serositis peritoneal, y la rigidez con rebote y taquicardia indica un abdomen agudo quirúrgico.', 'La hepatotoxicidad por metotrexato eleva transaminasas sin causar peritonitis, rigidez abdominal ni respuesta inflamatoria sistémica.', 'No tiene diarrea, y la rigidez con rebote sugiere peritonitis por perforación más que una colitis infecciosa.', 'La rigidez, el rebote y la taquicardia indican complicación; la PCR normal no tranquiliza porque el tocilizumab la suprime.'], ref: 'Harrison 21e · ACR 2021' },
    { topic: 'ar', subj: 'reuma', id: 'ar-23', dif: 3, stem: 'Mujer de 71 años con AR controlada con metotrexato 20 mg una vez por semana y ácido fólico; toma las dosis correctamente. Hace 10 días tuvo gastroenteritis con deshidratación y su creatinina subió de 0.9 a 2.6 mg/dL. Hoy presenta úlceras orales dolorosas y fiebre de 38.2 °C. Hb 8.9 g/dL, leucocitos 1 600/µL, plaquetas 48 000/µL. No hay esplenomegalia. ¿Qué mecanismo explica el cuadro?', opts: ['Déficit de folato por la baja ingesta durante la diarrea', 'Neutropenia inmune del síndrome de Felty', 'Supresión medular por la infección viral intestinal', 'Acumulación de metotrexato por menor excreción renal', 'Reacción idiosincrática de hipersensibilidad al metotrexato'], ans: 3,
      exp: 'El metotrexato se elimina por el riñón: con la lesión renal aguda se acumula y bloquea la dihidrofolato reductasa en las células que se dividen rápido, la médula y la mucosa oral. Se suspende y se da leucovorina (ácido folínico), que ya es folato activo y rodea el bloqueo; el ácido fólico no basta.', why: ['Diez días de ingesta baja no agotan las reservas de folato, y además recibe ácido fólico de forma regular.', 'El síndrome de Felty requiere esplenomegalia y no explica las úlceras orales ni la caída de las tres líneas celulares.', 'Una gastroenteritis viral no causa pancitopenia grave con mucositis; el dato clave es la lesión renal en quien toma metotrexato.', '', 'Esta toxicidad depende de la dosis acumulada y apareció tras la caída del filtrado, no por una reacción alérgica.'], ref: 'Harrison 21e · ACR 2021' },
    { topic: 'ar', subj: 'reuma', id: 'ar-24', dif: 3, stem: 'Mujer de 46 años con 5 meses de dolor e inflamación simétrica en 12 articulaciones (MCF, IFP y ambas muñecas), con rigidez matutina de 90 minutos. No tiene psoriasis, diarrea, exantema ni úlceras orales; las IFD están respetadas. FR, anti-CCP y ANA negativos; PCR 3.1 mg/dL. Rx de manos: osteopenia yuxtaarticular, erosiones marginales en MCF y espacio articular reducido de forma simétrica, sin osteofitos. ¿Cuál es el diagnóstico más probable?', opts: ['Artritis psoriásica de patrón poliarticular', 'Artritis reumatoide seronegativa', 'Artropatía de Jaccoud por lupus eritematoso', 'Osteoartritis erosiva de manos', 'Artritis por depósito de pirofosfato de calcio'], ans: 1,
      exp: 'Poliartritis simétrica de articulaciones pequeñas por más de 6 semanas, rigidez prolongada, PCR alta y erosiones marginales con osteopenia yuxtaarticular, sin osteofitos, es AR aunque FR y anti-CCP sean negativos: cerca de una cuarta parte de los casos es seronegativa. Por criterios 2010 suma 7 puntos (articulaciones 5, PCR 1, duración 1) y se trata igual, con metotrexato.', why: ['La psoriásica afecta IFD, da dactilitis y lesiones de uñas o piel, y en la Rx combina erosión con hueso nuevo.', '', 'La artropatía de Jaccoud no es erosiva y sus deformidades son reductibles; además los ANA negativos casi descartan lupus.', 'La osteoartritis erosiva afecta IFD e IFP con osteofitos, rigidez breve y PCR normal, no MCF ni muñecas.', 'El depósito de pirofosfato suele mostrar condrocalcinosis en la Rx y se confirma con cristales romboides en el líquido sinovial.'], ref: 'Harrison 21e · ACR/EULAR 2010' }
  ],

  cases: [
    { id: 'g-ar', topic: 'ar', subj: 'reuma',
      title: 'Las manos de Mariana', place: 'Consulta de Reumatología',
      patient: { name: 'Mariana', age: 34, sex: 'M', skin: '#E2B08A', hair: '#3A2418', gown: '#C6E84A' },
      intro: 'Contadora. Lleva 10 semanas con dolor e inflamación en ambas manos y muñecas, peor en las mañanas: tarda 2 horas en “soltarse”.',
      extra: { label: 'DAS28', unit: '' },
      start: { FC: 82, PAS: 118, PAD: 74, SpO2: 98, FR: 16, X: 5.6 },
      nodes: [
        { tag: 'Consulta 1', ecg: 'normal',
          text: 'Sinovitis en 6 MCF/IFP y ambas muñecas. FR positivo alto, anti-CCP positivo, PCR elevada. Rx con osteopenia yuxtaarticular.',
          q: '¿Qué indicas?',
          A: { t: 'Metotrexato 15 mg semanal + ácido fólico y prednisona a dosis baja como puente', ok: true, res: 'Le explicas la dosis semanal y pides BH, PFH y creatinina de control.' },
          B: { t: 'Naproxeno 500 mg c/12 h y prednisona 5 mg/día; FAME si a los 3 meses persiste', ok: false, res: 'A los 3 meses ya tiene erosiones en la Rx: el AINE y la prednisona no frenan el daño.', vit: { X: 6.1 } },
          why: 'AR establecida (ACR/EULAR ≥6): FAME lo antes posible. El metotrexato es el ancla; los AINE no frenan el daño.' },
        { tag: '6 meses después', ecg: 'normal', vit: { X: 5.2 },
          text: 'Toma metotrexato 25 mg semanales con buen apego. Sigue con 7 articulaciones inflamadas (DAS28 5.2).',
          q: '¿Qué haces?',
          A: { t: 'Agregar un anti-TNF tras descartar TB latente y hepatitis B y C', ok: true, res: 'Pides IGRA y serologías antes de iniciar.' },
          B: { t: 'Mantener el metotrexato y subir la prednisona a 15 mg/día de forma continua', ok: false, res: 'La actividad baja un poco, pero acumula efectos adversos del esteroide y sigue el daño articular.', vit: { X: 5.6 } },
          why: 'Tratar a una meta: sin remisión o baja actividad en 3–6 meses con metotrexato óptimo, se escala.' },
        { tag: 'Tamizaje', ecg: 'normal',
          text: 'IGRA positivo. Rx de tórax normal, sin síntomas respiratorios.',
          q: '¿Qué haces con el anti-TNF?',
          A: { t: 'Iniciar el anti-TNF ya: con Rx normal y sin síntomas no hay TB que tratar', ok: false, res: 'A los 4 meses desarrolla TB pulmonar.' },
          B: { t: 'Tratar la TB latente con rifampicina 4 meses e iniciar el anti-TNF tras 1 mes', ok: true, res: 'Inicia adalimumab al mes; a los 3 meses DAS28 2.4 (remisión).', vit: { X: 2.4 } },
          why: 'Los anti-TNF reactivan TB latente: se trata antes (o al menos un mes antes) de iniciarlos.' },
        { tag: '1 año después', ecg: 'normal', vit: { X: 2.2 },
          text: 'En remisión. Quiere embarazarse en los próximos meses.',
          q: '¿Qué ajustas?',
          A: { t: 'Suspender metotrexato 1–3 meses antes de concebir y mantener el anti-TNF', ok: true, res: 'Planean el embarazo con Reumatología y Ginecología.' },
          B: { t: 'Mantener el metotrexato y suspenderlo en cuanto la prueba de embarazo sea positiva', ok: false, res: 'El metotrexato es teratogénico desde etapas tempranas.' },
          why: 'Metotrexato y leflunomida son teratogénicos: se suspenden antes de la concepción.' }
      ] }
  ]
};
