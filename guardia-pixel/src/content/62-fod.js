// Tema 48 · Fiebre y fiebre de origen desconocido (Infectología, semana 4)
const T = { topic: 'fod', subj: 'infecto' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Infecto', vs: 'tu guía', name: 'Guía Infecto · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1z8GAmFxqoyJtS21XWHwMlvykDNaoEMW07PgJh45aMwY/edit' };

export default {
  lessons: {
    fod: {
      hook: 'FOD clásica: >38.3 °C en varias ocasiones por ≥3 semanas sin diagnóstico tras un estudio básico. Las causas se reparten en infecciones, cáncer e inflamatorias; la clave está en una historia minuciosa y en no dar antibiótico “a ciegas”.',
      nn: [], yt: 'fever of unknown origin approach',
      video: [
        { ch: 'Qué es y qué no es', sc: [
          { v: { k: 'title', t: 'Fiebre de origen desconocido', s: 'Semana 4 · Infectología' },
            say: 'Semana cuatro: la fiebre de origen desconocido. Es el paciente que lleva semanas con fiebre y nadie sabe por qué. Aquí no gana quien pide más estudios, sino quien sigue un orden. Vamos con una paciente.' },
          { v: { k: 'case', t: 'Cuatro semanas con fiebre', p: { name: 'Amparo', age: 68, sex: 'M', skin: '#E2B08A', hair: '#B0B0B0', gown: '#5EEAD4' }, text: 'Fiebre de 38.5 casi a diario por 4 semanas. Cansancio, bajó 4 kg, dolor de cabeza nuevo y le duele la mandíbula al masticar. Ya tomó dos antibióticos sin mejoría.', vit: { T: '38.5', VSG: '98' } },
            say: 'Amparo tiene sesenta y ocho años y cuatro semanas con fiebre de treinta y ocho punto cinco casi diario. Está cansada, bajó cuatro kilos, tiene dolor de cabeza nuevo y le duele la mandíbula al masticar. Ya tomó dos antibióticos sin mejorar. Su velocidad de sedimentación es de noventa y ocho.' },
          { v: { k: 'mech', t: 'Cómo se fabrica la fiebre',
              nodes: [{ id: 'pir', l: 'Pirógeno', ic: 'bacteria', at: [0, 0] }, { id: 'cit', l: 'Citocinas', ic: 'immune', st: 'up', at: [1, 0] },
                { id: 'vsg', l: 'Hígado: VSG', ic: 'liver', st: 'up', at: [1, 1] }, { id: 'ter', l: 'Termostato', ic: 'brain', st: 'up', at: [2, 0] },
                { id: 'fie', l: 'Fiebre', ic: 'gauge', st: 'bad', at: [2, 1] }],
              links: [['pir', 'cit'], ['cit', 'vsg'], ['cit', 'ter'], ['ter', 'fie']],
              beats: ['pir', 'cit', 'vsg', 'ter', 'fie'],
              block: { at: 'cit>ter', by: 'Paracetamol o AINE', ic: 'pill' } },
            say: 'La fiebre empieza con un pirógeno: una bacteria, un tumor o una enfermedad inflamatoria. Las células de defensa responden con citocinas, como las interleucinas uno y seis y el factor de necrosis tumoral. La interleucina seis llega al hígado, que fabrica proteínas de inflamación: por eso la sedimentación de Amparo está en noventa y ocho. En el hipotálamo, las citocinas hacen que se fabrique prostaglandina E dos, que sube el termostato del cuerpo. El cuerpo se siente frío, cierra los vasos de la piel y tiembla hasta llegar al nuevo punto fijo: eso es la fiebre. El paracetamol y los antiinflamatorios frenan esa prostaglandina y bajan el termostato: por eso la fiebre cede con ellos.' },
          { v: { k: 'range', t: 'Temperatura: cuándo cuenta para FOD', unit: '°C', min: 36, max: 43,
              bands: [[37.7, 'Normal', 'ok'], [38.2, 'Aún no es FOD', 'info'], [41.5, 'Fiebre', 'warn'], [43, 'Hiperpirexia', 'bad']],
              stops: [37, 38, 39.5, 42, 38.5] },
            say: 'La temperatura normal ronda los treinta y siete grados. Treinta y ocho todavía no cuenta: el corte para esta definición es treinta y ocho punto tres. De ahí para arriba es fiebre, y debe repetirse en varias ocasiones por tres semanas o más. Arriba de cuarenta y uno punto cinco es hiperpirexia, y hay que bajar la temperatura de inmediato. Amparo, con treinta y ocho punto cinco casi diario por cuatro semanas, cumple la definición clásica si sigue sin diagnóstico tras un estudio inicial.' },
          { v: { k: 'predict', q: 'Golpe de calor con 41.5 °C. ¿Le baja el paracetamol?', opts: ['Sí, baja rápido', 'No, no la baja', 'Solo a dosis alta'], a: 1,
              then: { k: 'mech', t: 'Hipertermia: el termostato está normal',
                nodes: [{ id: 'ter', l: 'Termostato', ic: 'brain', st: 'ok', at: [1, 0] }, { id: 'cal', l: 'Músculo: calor', ic: 'muscle', st: 'up', at: [0, 2] },
                  { id: 'tmp', l: 'Más de 41 °C', ic: 'gauge', st: 'bad', at: [2, 2] }],
                links: [['cal', 'tmp']],
                beats: ['ter', 'cal', 'tmp'],
                block: [{ at: 'ter', by: 'Paracetamol', ic: 'pill' }, { at: 'cal>tmp', by: 'Enfriar por fuera', ic: 'fluid' }] } },
            say: 'Predice. Un hombre con golpe de calor llega con cuarenta y uno punto cinco grados. ¿Le baja el paracetamol?',
            exp: 'No, casi nada: en la hipertermia el termostato del hipotálamo está normal. El problema es que entra o se produce más calor del que el cuerpo alcanza a perder, como en el golpe de calor o la hipertermia maligna. La temperatura sube sin freno y puede pasar de cuarenta y uno. El paracetamol baja un termostato que nunca subió, así que no sirve. Lo que salva es enfriar por fuera y quitar la causa.' },
          { v: { k: 'vs', tab: 1, t: 'Otros tipos de fiebre: qué pensar', rows: [['Nosocomial', 'C. difficile, catéter, fármacos', 'TEP, sinusitis'], ['Neutropénica', 'Menos de 500 neutrófilos', 'Antibiótico en 1 hora'], ['VIH', 'MAC, TB, CMV', 'Linfoma, criptococo'], ['Hipertermia', 'Golpe de calor, maligna', 'No responde a antipirético']] },
            say: 'Hay otros tipos que se manejan distinto. La nosocomial, en un hospitalizado: difficile, catéteres, fármacos, tromboembolia. La neutropénica, con menos de quinientos neutrófilos, es una urgencia que se trata en la primera hora. En VIH, piensa en micobacterias, citomegalovirus, linfoma y criptococo. Y recuerda que la hipertermia no es fiebre.' }
        ] },
        { ch: 'Las cuatro familias de causas', sc: [
          { v: { k: 'list', t: 'Infecciones', items: ['TB extrapulmonar o miliar', 'Endocarditis (cultivo negativo: HACEK, Coxiella)', 'Abscesos abdominales, hepáticos, dentales', 'Osteomielitis, brucelosis, tifoidea', 'VIH agudo, CMV, VEB'] },
            say: 'Primera familia, infecciones: tuberculosis extrapulmonar o miliar, endocarditis, incluida la de cultivo negativo por HACEK o Coxiella, abscesos abdominales, hepáticos o dentales, osteomielitis, brucelosis por leche sin pasteurizar, tifoidea y virus como VIH agudo, citomegalovirus y Epstein Barr.' },
          { v: { k: 'list', t: 'Neoplasias', items: ['Linfoma: la más común', 'Leucemia', 'Carcinoma renal', 'Hepatocarcinoma y metástasis hepáticas', 'Mixoma auricular'] },
            say: 'Segunda, neoplasias. La más común es el linfoma, con síntomas B: fiebre, sudoración nocturna y pérdida de peso. También leucemia, carcinoma renal, hígado con tumor o metástasis, y el mixoma auricular.' },
          { v: { k: 'list', t: 'Inflamatorias', items: ['Arteritis de células gigantes (mayor de 50)', 'Still del adulto: ferritina altísima', 'Lupus y otras vasculitis', 'Sarcoidosis, EII'] },
            say: 'Tercera, enfermedades inflamatorias. En mayores de cincuenta, la arteritis de células gigantes. En jóvenes, el Still del adulto, con fiebre en picos, exantema color salmón, artritis y ferritina altísima. También lupus, otras vasculitis, sarcoidosis y enfermedad inflamatoria intestinal.' },
          { v: { k: 'list', t: 'Otras', items: ['Fiebre por fármacos: betalactámicos, anticonvulsivos', 'TEP y TVP', 'Hipertiroidismo', 'Hematomas', 'Facticia'] },
            say: 'Cuarta, otras: fiebre por fármacos, que cede a las cuarenta y ocho o setenta y dos horas de suspenderlos; tromboembolia; hipertiroidismo; hematomas que se reabsorben; y fiebre facticia.' },
          { v: { k: 'quiz', q: 'Amparo: 68 años, cefalea nueva, claudicación mandibular, VSG 98. ¿Qué sospechas?', opts: ['Linfoma con síntomas B', 'Arteritis de células gigantes', 'Endocarditis con cultivo negativo'], a: 1 },
            say: 'Pausa. Con lo que sabes de Amparo, sesenta y ocho años, cefalea nueva, dolor de mandíbula al masticar y sedimentación de noventa y ocho, ¿qué sospechas?',
            exp: 'Arteritis de células gigantes. Es la causa inflamatoria más común de fiebre de origen desconocido en mayores de cincuenta. La claudicación mandibular es muy específica, y el riesgo es la ceguera por neuropatía óptica isquémica.' },
          { v: { k: 'mech', t: 'Arteritis: de la arteria a los síntomas',
              nodes: [{ id: 'gra', l: 'Granulomas', ic: 'immune', st: 'bad', at: [0, 0] }, { id: 'il6', l: 'IL-6: fiebre', ic: 'hormone', st: 'up', at: [0, 1] },
                { id: 'par', l: 'Pared gruesa', ic: 'vessel', st: 'up', at: [1, 0] }, { id: 'man', l: 'Mandíbula', ic: 'bone', st: 'bad', at: [2, 0] },
                { id: 'ojo', l: 'Nervio óptico', ic: 'brain', st: 'bad', at: [2, 1] }],
              links: [['gra', 'il6'], ['gra', 'par'], ['par', 'man'], ['par', 'ojo']],
              beats: ['gra', 'il6', 'par', 'man', 'ojo'],
              block: { at: 'gra', by: 'Prednisona 40 a 60 mg', ic: 'pill' } },
            say: 'En la arteritis de células gigantes, el sistema inmune forma granulomas en la pared de la aorta y sus ramas, como la arteria temporal. Esa inflamación suelta interleucina seis: de ahí la fiebre, el cansancio y la sedimentación tan alta de Amparo. La pared de la arteria se engrosa y su luz se estrecha. Al masticar, el músculo pide más sangre y no le llega: le duele la mandíbula, es la claudicación mandibular. Si se estrechan las arterias que nutren al nervio óptico, aparece una ceguera súbita que no se recupera. La prednisona apaga la inflamación desde el origen; por eso se inicia el mismo día, sin esperar la biopsia.' }
        ] },
        { ch: 'El abordaje en orden', sc: [
          { v: { k: 'list', t: 'Historia que se repite', items: ['Viajes, animales, leche sin pasteurizar', 'Contactos de TB, prácticas sexuales', 'Todos los fármacos', 'Prótesis, válvulas, catéteres', 'Explorar a diario: soplos, ganglios, temporales'] },
            say: 'El primer estudio es la historia, y se repite. Pregunta viajes, animales, leche sin pasteurizar, contactos de tuberculosis, prácticas sexuales, todos los fármacos, prótesis y válvulas. Y explora todos los días: un soplo nuevo, un ganglio, una arteria temporal engrosada o un bazo que crece.' },
          { v: { k: 'flow', t: 'Estudio escalonado', steps: ['BH con frotis, VSG, PCR, PFH, LDH, EGO', '3 hemocultivos, VIH, PPD o IGRA, ANA, FR, ferritina', 'TC de tórax, abdomen y pelvis', 'PET-CT si la TC no aclara', 'Biopsia dirigida a lo anormal'] },
            say: 'Luego, laboratorio básico: biometría con frotis, sedimentación, proteína C reactiva, pruebas de función hepática, deshidrogenasa láctica y examen de orina. Tres hemocultivos antes de cualquier antibiótico, VIH, prueba de tuberculosis, anticuerpos antinucleares, factor reumatoide y ferritina. Después, tomografía de tórax, abdomen y pelvis. Si no aclara, PET CT, que es el estudio de imagen con más rendimiento. Y al final, biopsia de lo que salga anormal.' },
          { v: { k: 'mech', t: 'Trampa: tratar a ciegas esconde la causa',
              nodes: [{ id: 'atb', l: 'Antibiótico', ic: 'pill', at: [0, 0] }, { id: 'bac', l: 'Bacteriemia', ic: 'bacteria', st: 'down', at: [1, 0] },
                { id: 'hc', l: 'Cultivo neg.', ic: 'rbc', st: 'bad', at: [2, 0] }, { id: 'est', l: 'Esteroide', ic: 'pill', at: [0, 2] },
                { id: 'lin', l: 'Linfoma encoge', ic: 'lymph', st: 'down', at: [1, 2] }, { id: 'bio', l: 'Biopsia dudosa', ic: 'scalpel', st: 'bad', at: [2, 2] },
                { id: 'dx', l: 'Dx retrasado', ic: 'gauge', st: 'bad', at: [2, 1] }],
              links: [['atb', 'bac', 'brake'], ['bac', 'hc'], ['est', 'lin', 'brake'], ['lin', 'bio'], ['hc', 'dx'], ['bio', 'dx']],
              beats: ['atb', 'bac', 'hc', 'est', 'lin', 'bio', 'dx'] },
            say: 'La gran trampa es tratar a ciegas a un paciente estable, empezando por el antibiótico. El antibiótico frena a las bacterias de una endocarditis, pero no la cura. Los hemocultivos salen negativos y la endocarditis queda escondida: por eso importan los dos antibióticos que ya tomó Amparo. El esteroide a ciegas es igual de peligroso. Encoge por un tiempo los ganglios de un linfoma y apaga una vasculitis. La biopsia que se toma después puede salir sin diagnóstico. En los dos casos se pierden semanas: a ciegas solo se trata al paciente grave o neutropénico. La prednisona de una arteritis no es a ciegas: va contra una sospecha concreta que amenaza la vista.' },
          { v: { k: 'quiz', q: 'Fiebre de 4 semanas en un estable. TC de tórax, abdomen y pelvis normal. ¿Qué sigue?', opts: ['Ceftriaxona empírica', 'PET-CT de cuerpo entero', 'Prednisona de prueba'], a: 1 },
            say: 'Pausa. Paciente estable, cuatro semanas con fiebre, laboratorio inicial sin pista y tomografía normal. ¿Qué sigue?',
            exp: 'PET CT con fluorodesoxiglucosa: cuando la tomografía no aclara, es el estudio de imagen con más rendimiento. Antibiótico o esteroide a ciegas solo esconderían el diagnóstico.' },
          { v: { k: 'predict', q: '¿El PET-CT solo sirve para encontrar cáncer?', opts: ['Sí, solo tumores', 'No, ve más cosas', 'Solo infecciones'], a: 1,
              then: { k: 'mech', t: 'PET-CT: se enciende lo que come glucosa',
                nodes: [{ id: 'fdg', l: 'FDG: glucosa', ic: 'glucose', at: [0, 1] }, { id: 'tum', l: 'Tumor', ic: 'cell', at: [1, 0] },
                  { id: 'inf', l: 'Inflamación', ic: 'immune', at: [1, 1] }, { id: 'abs', l: 'Absceso', ic: 'bacteria', at: [1, 2] },
                  { id: 'bri', l: 'Brilla en PET', ic: 'gauge', st: 'up', at: [2, 1] }],
                links: [['fdg', 'tum'], ['fdg', 'inf'], ['fdg', 'abs'], ['tum', 'bri'], ['inf', 'bri'], ['abs', 'bri']],
                beats: ['fdg', 'tum', 'inf', 'abs', 'bri'] } },
            say: 'Predice. ¿El PET CT solo sirve para encontrar cáncer?',
            exp: 'No, ve mucho más: el PET usa fluorodesoxiglucosa, una glucosa marcada que brilla. Las células de un tumor comen mucha glucosa y la atrapan. Los leucocitos de una inflamación también, como los de la aorta en una arteritis como la de Amparo. Y los de un absceso o una infección escondida, igual. Por eso el PET CT enciende focos que la tomografía no ve y señala dónde tomar la biopsia.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Amparo: final del caso', items: ['Arteria temporal engrosada y dolorosa', 'Prednisona 40 a 60 mg HOY', 'Biopsia en las siguientes 2 semanas', 'Biopsia: arteritis granulomatosa', 'Fiebre cede en 48 h'] },
            say: 'Al explorar a Amparo, su arteria temporal está engrosada y duele. Ese mismo día inicia prednisona de cuarenta a sesenta miligramos. La biopsia, hecha en las siguientes dos semanas, muestra arteritis granulomatosa, y la fiebre cede en cuarenta y ocho horas.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Arteritis de células gigantes con síntomas visuales o alta sospecha: esteroide antes de la biopsia. La biopsia sigue siendo útil hasta 2 semanas después.' },
            say: 'Perla: en la arteritis de células gigantes, el esteroide va antes que la biopsia. La biopsia sigue siendo útil hasta dos semanas después de iniciarlo, pero la ceguera no se recupera.' },
          { v: { k: 'mnemo', t: 'Infección · cáncer · inflamación · otras', d: '3 semanas, >38.3 °C. Historia repetida → laboratorio → TC → PET-CT → biopsia. Nada a ciegas si está estable.' },
            say: 'Llévate las cuatro familias: infección, cáncer, inflamación y otras. Y el orden: historia repetida, laboratorio, tomografía, PET CT y biopsia, sin tratamiento a ciegas si está estable. Ahora practica en el taller con el algoritmo de fiebre.' }
        ] }
      ],
      sections: [
        { h: 'Definición y tipos', html: `
<ul>
<li><b>Fiebre</b>: temperatura central ≥38.3 °C (oral ≥37.8 en la mañana). Hiperpirexia &gt;41.5 °C. Hipertermia (golpe de calor, maligna, neuroléptico maligno) no responde a antipiréticos.</li>
<li><b>FOD clásica</b>: &gt;38.3 °C en varias ocasiones, <b>≥3 semanas</b>, sin diagnóstico tras ≥3 visitas, 3 días de hospital o 1 semana de estudio ambulatorio dirigido.</li>
<li>Otras: <b>nosocomial</b> (hospitalizado sin infección al ingreso: <i>C. difficile</i>, catéteres, sinusitis, fármacos, TEP), <b>neutropénica</b> (&lt;500 neutrófilos: urgencia, antibiótico antipseudomonas en 1 h), <b>VIH</b> (MAC, TB, CMV, linfoma, criptococo).</li>
<li>Patrones: continua, remitente, intermitente (abscesos, malaria), recurrente (Pel-Ebstein en Hodgkin), ondulante (brucelosis), bifásica (dengue, leptospirosis). Disociación pulso-temperatura (Faget): tifoidea, <i>Legionella</i>, fármacos.</li>
</ul>` },
        { h: 'Causas', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Grupo</th><th>Causas más importantes</th></tr>
<tr><td><b>Infecciones</b></td><td>TB extrapulmonar/miliar, <b>endocarditis</b> (cultivo negativo: HACEK, <i>Coxiella</i>, <i>Bartonella</i>), abscesos abdominales/hepáticos/dentales, osteomielitis, brucelosis, tifoidea, CMV/VEB, VIH agudo, paludismo</td></tr>
<tr><td><b>Neoplasias</b></td><td><b>Linfoma</b> (síntomas B), leucemia, carcinoma renal, hepatocarcinoma/metástasis hepáticas, mixoma auricular</td></tr>
<tr><td><b>Inflamatorias</b></td><td><b>Still del adulto</b> (fiebre en picos, rash asalmonado, artritis, ferritina muy alta), <b>arteritis de células gigantes</b> (&gt;50 años, cefalea, claudicación mandibular, VSG alta), LES, vasculitis, sarcoidosis, EII</td></tr>
<tr><td><b>Otras</b></td><td><b>Fiebre por fármacos</b> (betalactámicos, anticonvulsivos, sulfas; mejora a las 48–72 h de suspender), TEP/TVP, hipertiroidismo, hematomas, fiebre facticia, síndromes periódicos (FMF)</td></tr>
</table></div>` },
        { h: 'Abordaje', html: `
<ol>
<li>Historia exhaustiva y repetida: viajes, animales (brucelosis: leche no pasteurizada; Q: granjas), contactos de TB, prácticas sexuales, fármacos, prótesis, síntomas B; exploración diaria (soplos, adenopatías, hígado/bazo, arterias temporales, piel, fondo de ojo).</li>
<li>Laboratorio básico: BH con frotis, VSG, PCR, química con PFH, CPK, LDH, EGO y urocultivo, <b>3 hemocultivos</b> (antes de antibióticos), <b>VIH</b>, ANA, FR, ferritina, electroforesis, PPD/IGRA, RX de tórax.</li>
<li>Imagen: <b>TC de tórax, abdomen y pelvis</b> → <b>PET-CT con FDG</b> si no es concluyente (el de mayor rendimiento). Eco transesofágico si se sospecha endocarditis.</li>
<li><b>Biopsia</b> dirigida (ganglio, hígado, médula ósea en citopenias, arteria temporal en &gt;50 años con VSG alta).</li>
<li>Paciente estable: <b>no</b> dar antibióticos ni esteroides empíricos. Paciente grave/neutropénico: tratar sin esperar.</li>
</ol>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Fiebre 4 semanas, sudoración y adenopatías → <b>linfoma</b> → biopsia ganglionar.</li>
<li>Mayor de 60 años con FOD, cefalea y VSG 100 → <b>arteritis de células gigantes</b> → prednisona y biopsia.</li>
<li>Fiebre en picos, rash asalmonado, artritis y ferritina 15,000 → <b>Still del adulto</b>.</li>
<li>Fiebre en paciente con eosinofilia y nuevo fármaco → <b>fiebre por fármacos</b>: suspender.</li>
<li>Tras TC normal → <b>PET-CT</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'FOD: infección · cáncer · inflamación · otras', d: '≥3 semanas, >38.3 °C, sin diagnóstico tras estudio básico. TC → PET-CT → biopsia. No antibiótico ni esteroide a ciegas.' },
      pearl: 'En mayores de 50 años con FOD y VSG alta, piensa en arteritis de células gigantes: el retraso puede costar la visión.',
      trap: 'El antibiótico empírico en un paciente estable con FOD negativiza los hemocultivos de una endocarditis y retrasa el diagnóstico.',
      guide: [
        'Hoy la definición de FOD clásica pide un estudio mínimo (hemocultivos, TC, etc.) en lugar de un número fijo de días de hospitalización.',
        'Tu guía describe los patrones de fiebre; para el examen lo más útil es la tabla de causas y el uso del PET-CT.'
      ],
      refs: [
        'Wright WF, Auwaerter PG. Fever and fever of unknown origin: review, recent advances, and lingering dogma. Open Forum Infect Dis 2020.',
        'Haidar G, Singh N. Fever of unknown origin. N Engl J Med 2022.',
        'Freifeld AG, et al. Clinical practice guideline for antimicrobial agents in neutropenic patients with cancer: IDSA. Clin Infect Dis 2011.'
      ]
    }
  },

  guias: {
    fod: { src: SRC,
      puntos: [
        'FOD: &gt;38.3 °C por ≥3 semanas, ≥3 visitas o ≥3 días hospitalizado sin diagnóstico.',
        'Patrones: intermitente (abscesos, malaria, Still), remitente (TB, endocarditis, tifoidea), recurrente (Pel-Ebstein, brucelosis), bifásica (leptospira, dengue), ondulante (brucelosis).',
        'Tipos: clásica (TB #1, endocarditis, abscesos, linfoma, Still, LES), nosocomial (neumonía, IVU, sondas, C. difficile, TEP), inmunodeficiencia (neutropenia febril), VIH.',
        'Abordaje: 3 hemocultivos (aerobios y anaerobios), PCR, VSG, BH.'
      ],
      ojo: ['El estudio de imagen con mejor rendimiento cuando la TC no es diagnóstica es el <b>PET-CT con FDG</b>.'],
      cards: [['Pel-Ebstein', 'Fiebre que va y viene por semanas: linfoma de Hodgkin']] }
  },

  cards: [
    ['Definición de FOD clásica', '>38.3 °C varias veces por ≥3 semanas sin diagnóstico tras estudio básico'],
    ['Grupos de causas de FOD', 'Infección, neoplasia, inflamatoria, otras'],
    ['Infección más común en FOD', 'TB extrapulmonar (y endocarditis, abscesos)'],
    ['Neoplasia más común en FOD', 'Linfoma'],
    ['FOD en >50 años con VSG alta', 'Arteritis de células gigantes'],
    ['Still del adulto', 'Fiebre en picos, rash asalmonado, artritis, ferritina muy alta'],
    ['Fiebre por fármacos', 'Mejora 48–72 h tras suspender'],
    ['Imagen tras TC no diagnóstica', 'PET-CT con FDG'],
    ['FOD en paciente estable', 'No antibiótico ni esteroide empírico'],
    ['Neutropenia febril', 'Urgencia: antipseudomonas (cefepime) en ≤1 h'],
    ['Disociación pulso-temperatura', 'Tifoidea, Legionella, fármacos']
  ],

  questions: [
    q({ id: 'fod-01', dif: 1, stem: '¿Qué define la fiebre de origen desconocido clásica?', opts: ['>37.5 °C por 3 días sin diagnóstico', '>38.3 °C por ≥3 semanas sin diagnóstico', '>38.3 °C con neutrófilos <500/µL', '>38 °C por ≥1 semana sin diagnóstico', '>38.3 °C en hospitalizado sin foco al ingreso'], ans: 1,
      exp: 'FOD clásica (Petersdorf modificada): temperatura >38.3 °C en varias ocasiones durante ≥3 semanas sin diagnóstico tras un estudio básico (3 visitas, 3 días hospitalizado o una semana de estudio ambulatorio).', why: ['37.5 °C no cumple la definición de fiebre de la FOD y tres días es muy poco tiempo.', '', 'Fiebre con menos de 500 neutrófilos define la neutropenia febril, que es urgencia, no FOD clásica.', 'Una semana de fiebre suele deberse a infecciones autolimitadas; la FOD clásica exige al menos 3 semanas.', 'Fiebre en un hospitalizado sin infección al ingreso define la fiebre nosocomial, no la FOD clásica.'], ref: 'Haidar, NEJM 2022' }),
    q({ id: 'fod-02', dif: 2, stem: 'Mujer de 72 años con fiebre de 4 semanas, cefalea temporal, claudicación mandibular y VSG 105. ¿Conducta?', opts: ['Antibiótico empírico y hemocultivos seriados', 'Prednisona inmediata y biopsia temporal', 'Biopsia temporal y esteroide según el resultado', 'PET-CT y después decidir esteroide', 'AINE y control de VSG en 2 semanas'], ans: 1,
      exp: 'Arteritis de células gigantes: esteroide de inmediato por riesgo de ceguera; la biopsia sigue siendo útil días después.', why: ['Cefalea temporal, claudicación mandibular y VSG de 105 en mayor de 50 años sugieren arteritis, no infección.', '', 'Esperar la biopsia para iniciar esteroide expone a ceguera irreversible; la biopsia sigue siendo útil días después.', 'El PET-CT puede mostrar vasculitis de grandes vasos, pero no debe retrasar el esteroide con síntomas craneales.', 'Los AINE no previenen la pérdida visual de la arteritis de células gigantes; se requiere esteroide a dosis altas.'], ref: 'Haidar, NEJM 2022' }),
    q({ id: 'fod-03', dif: 2, stem: 'Joven con fiebre diaria en picos de 39.5 °C, rash asalmonado evanescente, artritis, leucocitosis y ferritina de 18,000. ¿Diagnóstico?', opts: ['Lupus eritematoso sistémico', 'Enfermedad de Still del adulto', 'Linfoma de Hodgkin', 'Endocarditis infecciosa subaguda', 'Fiebre reumática aguda'], ans: 1,
      exp: 'Enfermedad de Still del adulto: fiebre en picos diarios, exantema asalmonado evanescente, artritis, leucocitosis con neutrofilia y ferritina muy alta; es diagnóstico de exclusión tras descartar infección y linfoma.', why: ['El lupus suele dar leucopenia, ANA positivos y complemento bajo, no leucocitosis con ferritina tan alta.', '', 'El linfoma debe descartarse antes de diagnosticar Still, pero no explica el exantema asalmonado evanescente con artritis.', 'La endocarditis da fiebre y artralgias, pero no exantema asalmonado ni ferritina de 18,000; se descarta con hemocultivos.', 'La fiebre reumática sigue a faringitis estreptocócica, con poliartritis migratoria y carditis, sin ferritina tan alta.'], ref: 'Haidar, NEJM 2022' }),
    q({ id: 'fod-04', dif: 2, stem: 'Paciente con FOD, estable, TC de tórax, abdomen y pelvis normal. ¿Siguiente estudio de imagen?', opts: ['RM de cráneo', 'PET-CT con 18F-FDG', 'Gammagrama con leucocitos marcados', 'Ultrasonido abdominal', 'Repetir TC en 3 meses'], ans: 1,
      exp: 'Con TC normal, el PET-CT con 18F-FDG es el siguiente estudio de imagen en FOD: localiza focos infecciosos, inflamatorios (vasculitis de grandes vasos) y neoplásicos para dirigir la biopsia.', why: ['La RM de cráneo sin síntomas neurológicos no tiene un blanco y rinde muy poco en FOD.', '', 'El gammagrama con leucocitos marcados es menos sensible que el PET-CT para focos no infecciosos como linfoma o vasculitis.', 'Si la TC de abdomen ya fue normal, el ultrasonido abdominal casi no agrega información.', 'Repetir la TC meses después retrasa el diagnóstico; el PET-CT detecta focos que la TC no muestra.'], ref: 'Wright 2020' }),
    q({ id: 'fod-05', dif: 2, stem: 'Paciente con FOD estable sin diagnóstico. ¿Qué NO debes hacer?', opts: ['Tomar 3 sets de hemocultivos', 'Iniciar antibiótico y esteroide empíricos', 'Repetir la historia de viajes, animales y exposición', 'Pedir prueba de VIH de cuarta generación', 'Revisar todos los fármacos que recibe'], ans: 1,
      exp: 'En FOD estable, los antibióticos y esteroides empíricos ocultan la causa (endocarditis, TB, linfoma, vasculitis) y retrasan el diagnóstico; se reservan para el paciente inestable o neutropénico, o ante sospecha fundada de arteritis de células gigantes.', why: ['Los hemocultivos, al menos tres sets antes de antibiótico, son parte del estudio básico obligatorio de la FOD.', '', 'La historia de exposiciones se repite porque a menudo revela la pista diagnóstica, como brucelosis o fiebre Q.', 'La prueba de VIH forma parte del estudio básico de toda FOD porque cambia el diagnóstico diferencial.', 'Revisar los fármacos detecta la fiebre por fármacos, una causa frecuente y fácil de corregir.'], ref: 'Haidar, NEJM 2022' }),
    q({ id: 'fod-06', dif: 2, stem: 'Hombre con fiebre, sudoración nocturna, pérdida de peso y adenopatías cervicales indoloras de 5 semanas. ¿Estudio definitivo?', opts: ['Biopsia excisional de ganglio', 'Aspirado con aguja fina del ganglio', 'Hemocultivo para micobacterias', 'Serología para virus de Epstein-Barr', 'PET-CT de cuerpo entero'], ans: 0,
      exp: 'Síntomas B con adenopatías indoloras sugieren linfoma; el estudio definitivo es la biopsia excisional del ganglio, que conserva la arquitectura para el diagnóstico y la clasificación histológica.', why: ['', 'La aguja fina no conserva la arquitectura ganglionar y es insuficiente para diagnosticar y clasificar un linfoma.', 'Los hemocultivos para micobacterias se piden en VIH avanzado; aquí los síntomas B con adenopatías piden tejido.', 'La serología de Epstein-Barr orienta a mononucleosis, pero no confirma ni descarta linfoma con 5 semanas de síntomas B.', 'El PET-CT ayuda a elegir el ganglio que se biopsia y a estadificar, pero no da el diagnóstico histológico.'], ref: 'Haidar, NEJM 2022' }),
    q({ id: 'fod-07', dif: 2, stem: 'Paciente hospitalizado con fiebre 5 días después de iniciar fenitoína, con eosinofilia y rash, sin foco infeccioso. ¿Diagnóstico?', opts: ['Sinusitis nosocomial', 'Fiebre por fármacos', 'Bacteriemia asociada a catéter', 'Tromboembolia pulmonar', 'Infección urinaria'], ans: 1,
      exp: 'Fiebre con exantema y eosinofilia días después de iniciar un anticonvulsivo, sin foco infeccioso, es fiebre por fármacos: se suspende la fenitoína y la fiebre cede en 48–72 h. Si aparecen hepatitis, adenopatías o edema facial, piensa en DRESS, que suele iniciar 2 a 8 semanas después.', why: ['La sinusitis nosocomial se asocia a sondas nasales y no explica la eosinofilia con exantema tras iniciar fenitoína.', '', 'La bacteriemia por catéter daría hemocultivos positivos o flebitis, no eosinofilia con exantema sin foco.', 'La TEP puede dar fiebre baja, pero no eosinofilia ni exantema relacionados con un fármaco nuevo.', 'La infección urinaria es causa frecuente de fiebre nosocomial, pero no explica la eosinofilia ni el exantema.'], ref: 'Wright 2020' }),
    q({ id: 'fod-08', dif: 3, stem: 'Ganadero con fiebre ondulante, sudoración, artralgias y hepatoesplenomegalia tras tomar leche no pasteurizada. ¿Agente?', opts: ['Salmonella Typhi', 'Brucella melitensis', 'Leptospira interrogans', 'Coxiella burnetii', 'Mycobacterium tuberculosis'], ans: 1,
      exp: 'Brucelosis: zoonosis de ganaderos y de quienes toman leche o queso sin pasteurizar; da fiebre ondulante, sudoración, artralgias (sacroileítis) y hepatoesplenomegalia. Se trata con doxiciclina más rifampicina (o estreptomicina) por 6 semanas.', why: ['Salmonella Typhi se adquiere por agua o alimentos contaminados y da fiebre continua con bradicardia relativa, no ondulante.', '', 'Leptospira se adquiere por agua con orina de roedores y da mialgias, sufusión conjuntival e ictericia.', 'Coxiella (fiebre Q) se inhala en granjas y da neumonía atípica, hepatitis o endocarditis; la fiebre ondulante es de brucelosis.', 'La tuberculosis da fiebre vespertina y pérdida de peso; fiebre ondulante tras leche cruda en un ganadero orienta a brucelosis.'], ref: 'Wright 2020' }),
    q({ id: 'fod-09', dif: 2, stem: 'Paciente con quimioterapia, neutrófilos 300 y fiebre de 38.6 °C, estable. ¿Conducta?', opts: ['Hemocultivos y observar 48 h sin antibiótico', 'Hemocultivos y cefepime IV en la primera hora', 'Hemocultivos y ceftriaxona IV en la primera hora', 'Paracetamol y biometría hemática en 24 h', 'Filgrastim y observar sin antibiótico'], ans: 1,
      exp: 'Neutropenia febril (neutrófilos <500 y fiebre ≥38.3 °C o ≥38 °C sostenida): urgencia; se toman hemocultivos y se inicia un betalactámico antipseudomonas (cefepime, piperacilina-tazobactam o meropenem) en la primera hora.', why: ['La neutropenia febril es una urgencia; observar sin antibiótico aumenta la mortalidad por bacteriemia por gramnegativos.', '', 'La ceftriaxona no cubre Pseudomonas, que debe cubrirse en el esquema empírico de la neutropenia febril.', 'El paracetamol baja la fiebre pero no trata la infección; el antibiótico no puede esperar 24 h.', 'El filgrastim no se usa de rutina en neutropenia febril establecida y no sustituye al antibiótico empírico.'], ref: 'IDSA 2011' }),
    q({ id: 'fod-10', dif: 2, stem: 'Paciente con FOD, soplo nuevo y hemocultivos negativos tras antibióticos previos. ¿Qué debes sospechar?', opts: ['Fiebre facticia por autoinyección', 'Endocarditis con cultivos negativos', 'Mixoma auricular izquierdo', 'Hipertiroidismo con soplo de flujo', 'Fiebre reumática aguda'], ans: 1,
      exp: 'Soplo nuevo con fiebre obliga a pensar en endocarditis; los cultivos salen negativos por antibiótico previo o por agentes difíciles de cultivar (HACEK, Coxiella, Bartonella). Se pide ecocardiograma transesofágico y serologías.', why: ['La fiebre facticia da cultivos con flora mixta y no explica un soplo nuevo.', '', 'El mixoma puede dar fiebre y soplo, pero es raro; con antibiótico previo y soplo nuevo lo primero es endocarditis.', 'El hipertiroidismo da soplos funcionales y febrícula, pero no fiebre prolongada con soplo valvular nuevo.', 'La fiebre reumática aguda es rara en adultos y requiere faringitis estreptocócica previa y criterios de Jones.'], ref: 'Haidar, NEJM 2022' }),
    q({ id: 'fod-11', dif: 2, stem: '¿Qué hallazgo apoya hipertermia (y no fiebre)?', opts: ['Variación diurna con picos vespertinos', 'Falta de respuesta a antipiréticos', 'Escalofríos intensos con piloerección', 'Leucocitosis con neutrofilia', 'PCR y procalcitonina elevadas'], ans: 1,
      exp: 'En la hipertermia el termostato hipotalámico no cambia: la temperatura sube por calor ambiental, ejercicio o fármacos y no responde a antipiréticos, mientras que la fiebre sí baja con paracetamol; se trata con enfriamiento físico (y dantroleno en hipertermia maligna).', why: ['Conservar la variación diurna con picos vespertinos es propio de la fiebre, porque el termostato hipotalámico sigue funcionando a un punto más alto.', '', 'Los escalofríos con piloerección suben la temperatura hacia un termostato elevado, propio de la fiebre.', 'La leucocitosis es inespecífica: aparece en infección, estrés y golpe de calor, y no distingue fiebre de hipertermia.', 'PCR y procalcitonina altas orientan a inflamación o infección bacteriana, es decir, a fiebre.'], ref: 'Wright 2020' }),
    q({ id: 'fod-12', dif: 2, stem: 'Paciente con VIH (CD4 30), fiebre prolongada, diarrea, anemia, FA alta y hepatoesplenomegalia. ¿Agente probable?', opts: ['Cryptosporidium parvum', 'Mycobacterium avium complex', 'Citomegalovirus', 'Toxoplasma gondii', 'Salmonella enterica no tifoidea'], ans: 1,
      exp: 'MAC diseminado aparece con CD4 <50: fiebre prolongada, diarrea, anemia, FA alta y hepatoesplenomegalia; se diagnostica con hemocultivo para micobacterias y se trata con claritromicina más etambutol.', why: ['Cryptosporidium da diarrea acuosa crónica con CD4 bajos y puede dar colangiopatía, pero no fiebre prolongada con hepatoesplenomegalia y anemia.', '', 'El citomegalovirus con CD4 <50 causa retinitis y colitis, pero no suele dar hepatoesplenomegalia con anemia y FA alta.', 'Toxoplasma con CD4 <100 causa encefalitis con lesiones con refuerzo en anillo, no fiebre con hepatoesplenomegalia.', 'Salmonella no tifoidea da bacteriemia recurrente con diarrea aguda, no un cuadro prolongado con FA alta y hepatoesplenomegalia.'], ref: 'Wright 2020' }),
    q({ id: 'fod-13', dif: 1, stem: '¿Cuál es la neoplasia que con más frecuencia causa FOD?', opts: ['Cáncer de mama', 'Linfoma', 'Carcinoma renal', 'Melanoma', 'Cáncer de colon'], ans: 1,
      exp: 'El linfoma (con síntomas B) es la neoplasia que más causa FOD; le siguen leucemias, carcinoma renal, hepatocarcinoma y metástasis hepáticas.', why: ['El cáncer de mama rara vez causa fiebre prolongada sin otros datos y no es causa típica de FOD.', '', 'El carcinoma renal es causa clásica de fiebre paraneoplásica, pero es menos frecuente que el linfoma como causa de FOD.', 'El melanoma no es causa característica de FOD, salvo con metástasis hepáticas extensas.', 'El cáncer de colon puede dar fiebre por abscesos o bacteriemia, pero es causa poco frecuente de FOD.'], ref: 'Haidar, NEJM 2022' }),
    q({ id: 'fod-14', dif: 2, stem: 'Enfermera con fiebre recurrente documentada, cultivos con flora mixta, sin hallazgos y discrepancia entre temperatura y pulso. ¿Sospecha?', opts: ['Endocarditis infecciosa', 'Fiebre facticia', 'Brucelosis', 'Tuberculosis miliar', 'Fiebre mediterránea familiar'], ans: 1,
      exp: 'Trastorno facticio, típico de personal de salud: cultivos con flora mixta sugieren autoinyección de material contaminado, y fiebre sin taquicardia sugiere manipulación del termómetro. Se confirma midiendo la temperatura de forma supervisada.', why: ['La endocarditis da hemocultivos persistentes con un solo germen y soplo, no flora mixta con exploración normal.', '', 'La brucelosis requiere exposición a ganado o leche cruda y da hemocultivos con Brucella, no flora mixta.', 'La tuberculosis miliar da fiebre con taquicardia proporcional y lesiones en imagen, no cultivos con flora mixta.', 'La fiebre mediterránea familiar da crisis de 1 a 3 días con serositis desde la infancia, no cultivos con flora mixta.'], ref: 'Wright 2020' }),
    q({ id: 'fod-15', dif: 2, stem: '¿Qué estudio debe incluirse siempre en el abordaje básico de una FOD?', opts: ['Biopsia de médula ósea', 'Prueba de VIH', 'Punción lumbar', 'Colonoscopia', 'Ecocardiograma transesofágico'], ans: 1,
      exp: 'La prueba de VIH forma parte del estudio básico de toda FOD, junto con hemocultivos, examen de orina, VSG/PCR y TC; el VIH agudo o con oportunistas es causa importante y cambia todo el abordaje.', why: ['La biopsia de médula ósea se reserva para citopenias o sospecha hematológica; no es parte del abordaje básico.', '', 'La punción lumbar se hace si hay datos neurológicos o meníngeos, no de rutina en la FOD.', 'La colonoscopia se indica por síntomas digestivos o sangrado oculto, no como estudio básico de FOD.', 'El ecocardiograma transesofágico se pide si hay soplo o hemocultivos positivos, no de rutina en toda FOD.'], ref: 'Haidar, NEJM 2022' })
  ]
};
