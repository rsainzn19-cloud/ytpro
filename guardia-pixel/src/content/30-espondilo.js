// Tema 21 · Espondiloartropatías y artritis psoriásica (Reumatología, semana 6)
const T = { topic: 'espondilo', subj: 'reuma' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    espondilo: {
      hook: 'Lumbalgia en un joven que despierta de madrugada y mejora al moverse: es inflamatoria. Reconoce la espondiloartritis axial, la artritis reactiva y la psoriásica, y su tratamiento escalonado.',
      nn: [],
      yt: 'ankylosing spondylitis psoriatic arthritis',
      anim: 'espondilo',
      compare: ['espondilo-lumbalgia'],
      video: [
        { ch: 'Una familia de cuatro', sc: [
          { v: { k: 'title', t: 'Espondiloartritis y artritis psoriásica', s: 'Tema 21 · Reumatología' },
            say: 'Bienvenido a la guardia. En este video vas a aprender a reconocer una lumbalgia inflamatoria, a diagnosticar una espondiloartritis axial y a distinguir la artritis reactiva y la psoriásica. Terminamos con el tratamiento escalonado.' },
          { v: { k: 'case', t: 'Consulta externa', p: { name: 'Andrés', age: 24, sex: 'H', skin: '#D9A07A', hair: '#2A1A12', gown: '#7FC8A9' }, text: 'Lumbalgia de 8 meses que lo despierta a las 4 a. m. y mejora al hacer ejercicio. Hace un año tuvo un ojo rojo doloroso con fotofobia.', vit: { FC: '76', PA: '122/78', T: '36.8' } },
            say: 'Conoce a Andrés, de veinticuatro años. Tiene lumbalgia desde hace ocho meses. Lo despierta en la madrugada y, curiosamente, mejora cuando hace ejercicio. Hace un año tuvo un ojo rojo, doloroso y con fotofobia. Esa combinación ya tiene nombre.' },
          { v: { k: 'list', t: 'Las cuatro hermanas (PEAR)', items: ['Psoriásica', 'Enteropática (EII)', 'Anquilosante o axial', 'Reactiva', 'Seronegativas: FR y anti-CCP negativos', 'Asociadas a HLA-B27'] },
            say: 'Las espondiloartritis son una familia de cuatro hermanas: la artritis psoriásica, la enteropática, asociada a enfermedad inflamatoria intestinal, la espondiloartritis axial o anquilosante, y la artritis reactiva. Son seronegativas: factor reumatoide y anti-CCP negativos. Y comparten un gen: el HLA-B veintisiete.' },
          { v: { k: 'anim', id: 'espondilo', step: 0 },
            say: 'Lo que las une es la entesitis. La inflamación no empieza en el sinovio, como en la artritis reumatoide, sino en la entesis: el sitio donde el tendón se inserta en el hueso. Por eso duele el talón, en el tendón de Aquiles o en la fascia plantar. Y por eso aparece la dactilitis, el dedo en salchicha.' }
        ] },
        { ch: 'Lumbalgia inflamatoria', sc: [
          { v: { k: 'vs', cmp: 'espondilo-lumbalgia', rows: [0, 2, 3, 4] },
            say: 'Compara las dos lumbalgias. La inflamatoria empieza antes de los cuarenta y cinco años, de forma insidiosa, y dura más de tres meses. Mejora con el ejercicio y no con el reposo. Despierta al paciente en la segunda mitad de la noche y da rigidez matutina de más de treinta minutos. La mecánica hace lo contrario.' },
          { v: { k: 'list', t: 'Rasgos de espondiloartritis', items: ['Entesitis (talón) y dactilitis', 'Artritis asimétrica de piernas', 'Uveítis anterior', 'Psoriasis o EII', 'Buena respuesta a AINE', 'HLA-B27, PCR alta, familiar afectado'] },
            say: 'Además, busca los rasgos de espondiloartritis: entesitis en el talón, dactilitis, artritis asimétrica de las piernas, uveítis anterior, psoriasis o enfermedad inflamatoria intestinal, buena respuesta a los antiinflamatorios no esteroideos, un familiar afectado, HLA-B veintisiete positivo y proteína C reactiva elevada.' },
          { v: { k: 'organ', t: 'Qué buscas al explorar',
              ids: ['interosseous-sacro-iliac-ligament', 'lumbar-intervertebral-discs', 'anterior-longitudinal-ligament'],
              ls: ['Sacroiliacas: dolor glúteo', 'Lumbar: Schober bajo', 'Lig. anterior: se osifica'], at: [0, 1, 2, 3] },
            say: 'En la exploración buscas dónde duele y cuánto se ha endurecido la columna. A Andrés le duele un glúteo y luego el otro, y la sacroiliaca duele al presionarla: está inflamada. En la columna lumbar, la prueba de Schober modificada mide cuánto se dobla, y en la espondiloartritis se dobla menos. Cuando el ligamento de enfrente de las vértebras se osifica, la columna se fusiona encorvada y aumenta la distancia del occipucio a la pared. Si también se fusionan las costillas con las vértebras, baja la expansión del tórax.' }
        ] },
        { ch: 'Imagen y criterios ASAS', sc: [
          { v: { k: 'anim', id: 'espondilo', step: 1 },
            say: 'El primer sitio que suele inflamarse es la articulación sacroiliaca. En la radiografía tarda años en verse. La resonancia magnética con supresión de grasa muestra antes el edema de la médula ósea: zonas brillantes a los lados de la articulación. Con radiografía normal y edema en la resonancia, es espondiloartritis axial no radiográfica.' },
          { v: { k: 'flow', t: 'Criterios ASAS (axial)', steps: ['Lumbalgia ≥3 meses, inicio <45 años', 'Imagen: sacroileítis + ≥1 rasgo', 'Clínico: HLA-B27 + ≥2 rasgos', 'Sacroileítis: Rx o edema en RM'] },
            say: 'Los criterios de la Sociedad Internacional de Espondiloartritis, o ASAS, se aplican a quien tiene lumbalgia de tres meses o más que empezó antes de los cuarenta y cinco años. Hay dos caminos. El de imagen: sacroileítis en radiografía o resonancia, más un rasgo. El clínico: HLA-B veintisiete positivo, más dos rasgos.' },
          { v: { k: 'predict', q: 'Andrés: HLA-B27 positivo, uveítis previa y alivio con naproxeno. Rx y RM normales. ¿Cumple ASAS?', opts: ['Sí: por el camino clínico', 'No: le falta la imagen', 'No: le falta la PCR alta'], a: 0,
              then: { k: 'big', h: 'ASAS: camino clínico', t: 'B27 + 2', u: 'rasgos', s: 'Andrés: HLA-B27, uveítis y respuesta a AINE. Clasifica aunque la imagen sea normal.' } },
            say: 'Predice. Andrés sale HLA-B veintisiete positivo, ya tuvo una uveítis y el naproxeno le quita casi todo el dolor. Su radiografía y su resonancia son normales. ¿Cumple los criterios ASAS?',
            exp: 'Sí: cumple por el camino clínico, aunque la imagen sea normal. Tiene el HLA-B veintisiete positivo. Y tiene al menos dos rasgos: la uveítis anterior y la buena respuesta al antiinflamatorio. Su lumbalgia lleva más de tres meses y empezó antes de los cuarenta y cinco años, así que los criterios sí aplican.' },
          { v: { k: 'anim', id: 'espondilo', step: 2 },
            say: 'Si la inflamación sigue, el cuerpo forma hueso nuevo. Entre las vértebras crecen puentes delgados y verticales: los sindesmofitos. Cuando se unen todos, la columna queda fusionada y en la radiografía parece una caña de bambú. Esa columna rígida se fractura con caídas menores.' },
          { v: { k: 'quiz', q: 'Hombre de 30 años con lumbalgia mecánica tras cargar, sin rasgos de EspA. HLA-B27 positivo. ¿Tiene EspA?', opts: ['Sí: el HLA-B27 lo confirma', 'No: el HLA-B27 no basta'], a: 1 },
            say: 'Pausa. Hombre de treinta años con lumbalgia mecánica después de cargar una caja, sin ningún rasgo de espondiloartritis. Su HLA-B veintisiete sale positivo. ¿Tiene espondiloartritis?',
            exp: 'No. Hasta ocho por ciento de la población sana tiene HLA-B veintisiete. Solo apoya el diagnóstico cuando hay lumbalgia inflamatoria y otros rasgos.' }
        ] },
        { ch: 'Más allá de la columna', sc: [
          { v: { k: 'anim', id: 'espondilo', step: 3 },
            say: 'La manifestación extraarticular más común es la uveítis anterior aguda. El ojo se pone rojo alrededor de la córnea, duele, hay fotofobia y visión borrosa. Casi siempre es de un solo lado y recurrente. Necesita oftalmología urgente.' },
          { v: { k: 'mech', t: 'Otras manifestaciones',
              nodes: [{ id: 'inf', l: 'Inflamación', ic: 'immune', st: 'up', at: [1, 0] }, { id: 'aor', l: 'Raíz aórtica', ic: 'vessel', st: 'bad', at: [0, 1] },
                { id: 'ia', l: 'Insuf. aórtica', ic: 'heart', st: 'bad', at: [0, 2] }, { id: 'blq', l: 'Bloqueo AV', ic: 'heart', at: [1, 2] },
                { id: 'pul', l: 'Fibr. apical', ic: 'lung', at: [1, 1] }, { id: 'ost', l: 'Osteoporosis', ic: 'bone', st: 'down', at: [2, 1] },
                { id: 'fx', l: 'Fractura', ic: 'bone', st: 'bad', at: [2, 2] }],
              links: [['inf', 'aor'], ['aor', 'ia'], ['aor', 'blq'], ['inf', 'pul'], ['inf', 'ost'], ['ost', 'fx']],
              beats: ['inf', ['aor', 'ia', 'blq'], 'pul', 'ost', 'fx'] },
            say: 'Hay más. La inflamación de la raíz aórtica causa insuficiencia aórtica y bloqueos de conducción. En el pulmón, fibrosis de los vértices. Y aunque se forma hueso nuevo, hay osteoporosis. Ante dolor nuevo tras una caída, pide tomografía: la radiografía puede no ver la fractura.' }
        ] },
        { ch: 'Reactiva y psoriásica', sc: [
          { v: { k: 'list', t: 'Artritis reactiva', items: ['1–4 sem tras infección GU o GI', 'Chlamydia, Salmonella, Shigella, Yersinia', 'Oligoartritis asimétrica de piernas', 'Uretritis + conjuntivitis + artritis', 'Queratodermia blenorrágica'] },
            say: 'La artritis reactiva aparece de una a cuatro semanas después de una infección genitourinaria, por Chlamydia, o intestinal, por Salmonella, Shigella, Campylobacter o Yersinia. Da oligoartritis asimétrica de las piernas, con uretritis y conjuntivitis. Se trata con antiinflamatorios; los antibióticos no cambian su evolución, salvo tratar una Chlamydia activa.' },
          { v: { k: 'predict', q: 'Hermano de Andrés, HLA-B27+: diarrea por Salmonella hace 3 semanas; hoy, rodilla inflamada. ¿Qué crece en el cultivo?', opts: ['Salmonella viva', 'Nada: es estéril', 'Estafilococo'], a: 1,
              then: { k: 'mech', t: 'Artritis reactiva: inflamación sin bacteria',
                nodes: [{ id: 'inf', l: 'Salmonella', ic: 'bacteria', at: [0, 0] }, { id: 'ant', l: 'Restos bacter.', ic: 'toxin', at: [1, 0] },
                  { id: 'b27', l: 'HLA-B27', ic: 'dna', at: [1, 1] }, { id: 'inm', l: 'Ataque inmune', ic: 'immune', st: 'up', at: [2, 1] },
                  { id: 'art', l: 'Artr. estéril', ic: 'joint', st: 'bad', at: [2, 2] }],
                links: [['inf', 'ant'], ['ant', 'inm'], ['b27', 'inm'], ['inm', 'art']],
                beats: ['inf', 'ant', ['b27', 'inm'], 'art'],
                block: { at: 'inm>art', by: 'AINE', ic: 'pill' } } },
            say: 'Predice. El hermano de Andrés, también HLA-B veintisiete positivo, tuvo diarrea por Salmonella hace tres semanas. Hoy tiene la rodilla inflamada. ¿Qué crece en el cultivo del líquido articular?',
            exp: 'Nada: el líquido es estéril, porque la bacteria no está viva en la rodilla. La infección fue en el intestino, y a la articulación solo llegan restos de la bacteria. En alguien con HLA-B veintisiete, esos restos encienden una respuesta inmune exagerada. Esa respuesta inflama la rodilla aunque ya no haya infección: por eso el antibiótico no cambia la evolución. Los antiinflamatorios frenan la inflamación mientras el cuadro se apaga en unos meses.' },
          { v: { k: 'list', t: 'Artritis psoriásica', items: ['~30% de quienes tienen psoriasis', 'IFD con uñas picadas u onicólisis', 'Dactilitis, entesitis, asimetría', 'Mutilante: dedos en telescopio', 'Rx: lápiz en copa + hueso nuevo'] },
            say: 'La artritis psoriásica aparece en cerca de un tercio de las personas con psoriasis, casi siempre después de la piel. Afecta las interfalángicas distales, con uñas picadas u onicólisis. Da dactilitis y entesitis. En su forma mutilante, los dedos se acortan como telescopio. En la radiografía: lápiz en copa, con erosión y hueso nuevo.' },
          { v: { k: 'range', t: 'Criterios CASPAR: los puntos del papá', unit: 'puntos', min: 0, max: 6,
              bands: [[3, 'No clasifica', 'info', 1], [6, 'Clasifica como APs', 'bad']],
              stops: [0, 1, 4], at: [0, 3, 4] },
            say: 'Para clasificarla usas los criterios CASPAR: con enfermedad articular inflamatoria, necesitas tres puntos o más. La psoriasis actual vale dos; si solo la tuvo antes, o la tiene un familiar, vale uno. La distrofia de uñas, el factor reumatoide negativo, la dactilitis y el hueso nuevo junto a la articulación valen uno cada uno. El papá de Andrés tuvo psoriasis de joven y hoy tiene una rodilla inflamada: lleva un punto. Sus uñas están picadas, tiene un dedo en salchicha y su factor reumatoide es negativo: suma cuatro, y clasifica.' },
          { v: { k: 'quiz', q: 'Psoriasis + IFD inflamadas + uñas con piqueteado, FR negativo. ¿Diagnóstico?', opts: ['Artritis reumatoide', 'Artritis psoriásica', 'Osteoartritis erosiva'], a: 1 },
            say: 'Pausa. Mujer con psoriasis, interfalángicas distales inflamadas, uñas con piqueteado y factor reumatoide negativo. ¿Qué tiene?',
            exp: 'Artritis psoriásica. Psoriasis actual, dos puntos; uñas, uno; factor reumatoide negativo, uno. Suma cuatro. La artritis reumatoide respeta las interfalángicas distales.' }
        ] },
        { ch: 'Tratamiento escalonado', sc: [
          { v: { k: 'anim', id: 'espondilo', step: 4 },
            say: 'La enfermedad axial se trata primero con antiinflamatorios no esteroideos a dosis plenas, más ejercicio y fisioterapia todos los días. Si fallan dos antiinflamatorios en un total de cuatro semanas, se agrega un biológico: anti factor de necrosis tumoral o anti interleucina diecisiete.' },
          { v: { k: 'flow', t: 'Enfermedad axial', steps: ['AINE a dosis plenas + ejercicio', 'Falla a 2 AINE en 4 semanas', 'Anti-TNF o anti-IL-17 (o JAK)', 'Uveítis o EII: anticuerpo anti-TNF'] },
            say: 'Si hay uveítis recurrente o enfermedad inflamatoria intestinal, prefiere un anticuerpo anti factor de necrosis tumoral, como adalimumab o infliximab. El etanercept no sirve para el intestino, y los anti interleucina diecisiete pueden empeorarlo. Los inhibidores de JAK son otra opción.' },
          { v: { k: 'tip', kind: 'trap', t: 'Metotrexato y sulfasalazina NO sirven para la columna (solo para la artritis periférica). Esteroides sistémicos: no.' },
            say: 'La trampa clásica: el metotrexato y la sulfasalazina no sirven para la enfermedad axial, solo para la artritis periférica. Y los esteroides sistémicos no se usan para la columna. En cambio, en la artritis psoriásica periférica el metotrexato sí es el primer fármaco, porque también ayuda a la piel.' },
          { v: { k: 'mnemo', t: 'Espondiloartritis = “PEAR”', d: 'Psoriásica, Enteropática, Anquilosante (axial), Reactiva: seronegativas y asociadas a HLA-B27.' },
            say: 'Para recordar a la familia, piensa en PEAR, pera en inglés: psoriásica, enteropática, anquilosante y reactiva. Seronegativas y asociadas a HLA-B veintisiete.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Joven + lumbalgia que mejora con ejercicio + ojo rojo doloroso = espondiloartritis axial. Rx normal: RM de sacroiliacas.' },
            say: 'La perla para el examen: un joven con lumbalgia que mejora con el ejercicio y un ojo rojo doloroso tiene espondiloartritis axial hasta demostrar lo contrario. Si la radiografía es normal, pide resonancia de sacroiliacas. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Lumbalgia inflamatoria', html: `
<ul>
<li>Inicio <b>antes de los 40–45 años</b>, insidioso, de más de 3 meses.</li>
<li><b>Mejora con el ejercicio</b>, no mejora con el reposo; dolor nocturno (despierta en la segunda mitad de la noche).</li>
<li>Rigidez matutina &gt;30 min, dolor glúteo alternante.</li>
<li>Rasgos de espondiloartritis: entesitis (talón), dactilitis (“dedo en salchicha”), artritis asimétrica de miembros inferiores, <b>uveítis anterior aguda</b>, psoriasis, EII, buena respuesta a AINE, familiar con espondiloartritis, <b>HLA-B27</b>, PCR elevada.</li>
</ul>` },
        { h: 'Espondiloartritis axial', html: `
<ul>
<li><b>Criterios ASAS</b>: lumbalgia ≥3 meses con inicio &lt;45 años + (sacroileítis en imagen + ≥1 rasgo) o (HLA-B27 + ≥2 rasgos).</li>
<li><b>Radiográfica</b> (espondilitis anquilosante): sacroileítis bilateral en Rx, sindesmofitos, “columna en caña de bambú”. <b>No radiográfica</b>: Rx normal con edema óseo en la RM.</li>
<li>La <b>RM</b> detecta la sacroileítis temprana (edema de médula ósea).</li>
<li>Exploración: prueba de Schober modificada (flexión lumbar), expansión torácica, distancia occipucio-pared.</li>
<li>Extraarticular: uveítis anterior (la más común), insuficiencia aórtica, bloqueos de conducción, fibrosis apical, osteoporosis y fracturas vertebrales.</li>
<li>Tratamiento: <b>AINE</b> + ejercicio y fisioterapia. Si no responde a 2 AINE: <b>anti-TNF</b> o <b>anti-IL-17</b> (secukinumab, ixekizumab), o inhibidores de JAK. Metotrexato y sulfasalazina no sirven para la enfermedad axial (sí para la periférica). Los esteroides sistémicos no se usan.</li>
</ul>` },
        { h: 'Artritis reactiva', html: `
<ul>
<li>1–4 semanas después de una infección <b>genitourinaria</b> (Chlamydia) o <b>gastrointestinal</b> (Salmonella, Shigella, Campylobacter, Yersinia).</li>
<li>Oligoartritis asimétrica de miembros inferiores, entesitis, dactilitis. Tríada clásica: artritis, uretritis y conjuntivitis.</li>
<li>Piel: queratodermia blenorrágica (palmas y plantas), balanitis circinada.</li>
<li>Tratamiento: AINE; esteroide intraarticular; tratar la Chlamydia si está activa. La mayoría se resuelve en meses.</li>
</ul>` },
        { h: 'Artritis psoriásica', html: `
<ul>
<li>En ~30% de las personas con psoriasis; la piel suele preceder a la artritis.</li>
<li>Patrones: oligoartritis asimétrica (la clásica; en series recientes la poliartritis es igual o más frecuente), predominio en <b>IFD</b> (con cambios ungueales: piqueteado, onicólisis), poliartritis simétrica parecida a AR, artritis mutilante, axial.</li>
<li>Rx: “lápiz en copa”, erosiones con formación de hueso nuevo.</li>
<li><b>Criterios CASPAR</b>: enfermedad articular inflamatoria + ≥3 puntos: psoriasis actual (2), antecedente personal (1) o familiar (1), distrofia ungueal (1), FR negativo (1), dactilitis (1), hueso nuevo yuxtaarticular en Rx (1).</li>
<li>Tratamiento: AINE; periférica: <b>metotrexato</b> (también ayuda a la piel); biológicos anti-TNF, anti-IL-17, anti-IL-23 (guselkumab) o IL-12/23 (ustekinumab); apremilast; JAK.</li>
</ul>` },
        { h: 'Diagnóstico diferencial: las cuatro hermanas y sus imitadores', html: `
<p>Todas comparten la <b>entesitis</b> como lesión inicial, el eje <b>IL-23/IL-17</b> (además del TNF) y la tendencia a formar <b>hueso nuevo</b> después de la inflamación.</p>
<div class="tablewrap"><table class="mini">
<tr><th>Cuadro</th><th>Pistas</th><th>Tratamiento clave</th></tr>
<tr><td><b>Axial (EA)</b></td><td>Hombre joven, lumbalgia inflamatoria, sacroileítis bilateral simétrica, uveítis; HLA-B27 en ~90%</td><td>AINE → anti-TNF o anti-IL-17</td></tr>
<tr><td><b>Reactiva</b></td><td>1–4 semanas tras Chlamydia o diarrea; oligoartritis de piernas, uretritis, conjuntivitis</td><td>AINE, esteroide intraarticular; tratar Chlamydia activa</td></tr>
<tr><td><b>Psoriásica</b></td><td>Psoriasis, IFD, uñas, dactilitis, lápiz en copa; sacroileítis asimétrica</td><td>AINE; metotrexato (periférica); biológicos</td></tr>
<tr><td><b>Enteropática</b></td><td>EII. Tipo 1: oligoartritis de grandes articulaciones que sigue los brotes. Tipo 2: poliartritis de pequeñas, independiente. La axial también es independiente del intestino</td><td>Tratar la EII; anticuerpo anti-TNF; AINE con cautela</td></tr>
</table></div>
<p><b>No confundir con</b>: hernia de disco (dolor radicular que empeora con el movimiento) · <b>DISH</b> (hiperostosis esquelética idiopática difusa: &gt;50 años, a menudo con DM u obesidad, osificación del ligamento longitudinal anterior en ≥4 vértebras contiguas, sacroiliacas normales, PCR normal) · osteítis condensante del ilion (mujer posparto, esclerosis triangular del ilion sin erosiones).</p>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Contraindicación / nota</th></tr>
<tr><td><b>AINE</b> (naproxeno, celecoxib)</td><td>Inhiben la COX</td><td>Úlcera, daño renal, riesgo CV</td><td>ERC, úlcera; pueden activar la EII</td></tr>
<tr><td><b>Anti-TNF</b> (adalimumab, infliximab, certolizumab, golimumab, etanercept)</td><td>Bloquean el TNF-α</td><td>Infecciones, reactivación de TB y VHB</td><td>IC grave, desmielinizantes. Etanercept no sirve para la EII</td></tr>
<tr><td><b>Anti-IL-17</b> (secukinumab, ixekizumab)</td><td>Bloquean la IL-17A</td><td>Candidiasis; pueden desencadenar o empeorar la EII</td><td>EII activa</td></tr>
<tr><td><b>Anti-IL-23 / IL-12/23</b> (guselkumab, risankizumab, ustekinumab)</td><td>Bloquean la IL-23</td><td>Infecciones</td><td>Sirven en piel y artritis periférica, no en la columna</td></tr>
<tr><td><b>JAK</b> (tofacitinib, upadacitinib)</td><td>Inhiben la vía JAK-STAT</td><td>Zóster, trombosis, eventos CV</td><td>≥65 años, fumadores o riesgo CV</td></tr>
<tr><td><b>Metotrexato / sulfasalazina</b></td><td>Antifolato / sulfapiridina + 5-ASA</td><td>Hepatotoxicidad, mielosupresión / agranulocitosis</td><td>Solo artritis periférica; no sirven en la axial</td></tr>
<tr><td><b>Apremilast</b></td><td>Inhibe la PDE4</td><td>Diarrea, pérdida de peso, depresión</td><td>Artritis psoriásica leve; no en la axial</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Hombre joven, lumbalgia nocturna que mejora con ejercicio + ojo rojo doloroso → <b>espondiloartritis axial</b>; Rx normal → <b>RM de sacroiliacas</b>.</li>
<li>Falla a 2 AINE → <b>anti-TNF o anti-IL-17</b>; “metotrexato” o “prednisona” es la trampa.</li>
<li>Uretritis o diarrea + artritis de rodilla y tobillo 2–4 semanas después → <b>artritis reactiva</b>: AINE.</li>
<li>Psoriasis + IFD + uñas + dactilitis → <b>artritis psoriásica</b>; tratamiento periférico: <b>metotrexato</b>.</li>
<li>EA de larga evolución + soplo diastólico → <b>insuficiencia aórtica</b>. Columna en caña de bambú + caída menor → <b>TC</b> por fractura.</li>
<li>EspA + EII que necesita biológico → <b>anticuerpo anti-TNF</b> (no etanercept ni anti-IL-17).</li>
</ul>` }
      ],
      mnemo: { t: 'Espondiloartritis = “PEAR”', d: 'Psoriásica, Enteropática (EII), Anquilosante (axial), Reactiva: cuatro hermanas seronegativas (FR y anti-CCP negativos) asociadas a HLA-B27.' },
      pearl: 'Ojo rojo doloroso con fotofobia en un joven con lumbalgia: uveítis anterior aguda. Requiere oftalmología urgente y orienta a HLA-B27.',
      trap: 'HLA-B27 positivo no diagnostica nada solo: hasta ~8% de la población sana del norte de Europa lo tiene (en México, cerca de 2–4 %). Se interpreta junto con la clínica y la imagen.',
      guide: [
        'Inhibidores de JAK (tofacitinib, upadacitinib): aprobados en espondiloartritis axial y artritis psoriásica, pero con advertencias de seguridad (trombosis, eventos cardiovasculares) en mayores de 65 años o con factores de riesgo según EMA/FDA.',
        'Anti-IL-23 (guselkumab, risankizumab): funcionan en artritis psoriásica periférica; fallaron en la espondiloartritis axial y EULAR 2023 no los recomienda para la afección axial.'
      ],
      refs: [
        'Ramiro S, et al. ASAS-EULAR recommendations for axial spondyloarthritis: 2022 update. Ann Rheum Dis 2023.',
        'Gossec L, et al. EULAR recommendations for psoriatic arthritis: 2023 update. Ann Rheum Dis 2024.',
        'Taylor W, et al. CASPAR criteria. Arthritis Rheum 2006.'
      ]
    }
  },

  compares: {
    'espondilo-lumbalgia': {
      topic: 'espondilo', a: 'Lumbalgia inflamatoria', b: 'Lumbalgia mecánica',
      rows: [
        ['Edad de inicio', '<40–45 años', 'Cualquiera, más en >45'],
        ['Inicio y duración', 'Insidioso, >3 meses', 'Agudo, tras esfuerzo; suele mejorar en semanas'],
        ['Ejercicio', 'Mejora', 'Empeora'],
        ['Reposo y noche', 'No mejora; despierta en la 2ª mitad de la noche', 'Mejora con reposo'],
        ['Rigidez matutina', '>30 min', '<30 min'],
        ['Respuesta a AINE', 'Muy buena en 24–48 h', 'Parcial'],
        ['Laboratorio e imagen', 'PCR alta en ~50%, sacroileítis', 'Normal']
      ]
    }
  },

  anims: {
    espondilo: {
      title: 'De la entesis a la caña de bambú',
      steps: [
        { cap: '<b>Entesitis.</b> La inflamación empieza donde el tendón se inserta en el hueso (la entesis), como el Aquiles en el calcáneo. Es el sello de las espondiloartritis y explica el dolor del talón.',
          labels: [[112, 30, 'Tendón de Aquiles'], [138, 64, 'Entesitis'], [70, 86, 'Calcáneo']] },
        { cap: '<b>Sacroileítis en la RM.</b> Con supresión de grasa, el edema de médula ósea brilla a ambos lados de las sacroiliacas antes de que la Rx cambie: espondiloartritis axial no radiográfica.',
          labels: [[80, 30, 'Sacro'], [26, 30, 'Ilíaco'], [126, 66, 'Edema óseo']] },
        { cap: '<b>Sindesmofitos.</b> Después de la inflamación se forma hueso nuevo: puentes verticales y delgados entre las vértebras. Al fusionarse, la columna queda rígida, en “caña de bambú”.',
          labels: [[80, 11, 'Vértebra'], [124, 37, 'Sindesmofito'], [32, 77, 'Caña de bambú']] },
        { cap: '<b>Uveítis anterior aguda.</b> La manifestación extraarticular más común: ojo rojo alrededor de la córnea, dolor, fotofobia y células en la cámara anterior, casi siempre unilateral. Oftalmología urgente.',
          labels: [[34, 22, 'Fotofobia'], [128, 82, 'Inyección ciliar'], [80, 98, 'Células en cámara anterior']] },
        { cap: '<b>Tratamiento escalonado.</b> Primero AINE a dosis plenas y ejercicio. Si fallan 2 AINE en 4 semanas, anti-TNF o anti-IL-17: los anticuerpos atrapan las citocinas y la inflamación se apaga.',
          labels: [[27, 12, 'AINE + ejercicio'], [80, 12, 'Anti-TNF / IL-17'], [133, 12, 'Inflamación']] }
      ]
    }
  },

  cards: [
    ['Lumbalgia inflamatoria', 'Inicio <40–45 años, mejora con ejercicio, no con reposo, dolor nocturno'],
    ['Manifestación extraarticular más común de la espondiloartritis', 'Uveítis anterior aguda'],
    ['Primera línea en espondiloartritis axial', 'AINE + ejercicio'],
    ['Si fallan 2 AINE en enfermedad axial', 'Anti-TNF o anti-IL-17'],
    ['FAME convencionales en enfermedad axial', 'No funcionan (sí en la periférica)'],
    ['Sacroileítis temprana: mejor estudio', 'RM (edema de médula ósea)'],
    ['Columna en caña de bambú', 'Espondilitis anquilosante avanzada (sindesmofitos)'],
    ['Artritis reactiva: tríada', 'Artritis, uretritis, conjuntivitis'],
    ['Lesión de palmas y plantas en artritis reactiva', 'Queratodermia blenorrágica'],
    ['Artritis psoriásica con afección de IFD', 'Se asocia a cambios ungueales (piqueteado, onicólisis)'],
    ['Rx en artritis psoriásica', 'Lápiz en copa'],
    ['Criterios de artritis psoriásica', 'CASPAR'],
    ['Criterios ASAS: brazo clínico', 'HLA-B27 + ≥2 rasgos de espondiloartritis (lumbalgia ≥3 meses con inicio <45 años)'],
    ['Biológico de elección si hay EII o uveítis recurrente', 'Anticuerpo anti-TNF (adalimumab, infliximab); no etanercept ni anti-IL-17'],
    ['Artritis reactiva post-entérica: ¿antibióticos?', 'No cambian la evolución; AINE. Solo se trata la Chlamydia activa'],
    ['Columna en caña de bambú + caída menor', 'Sospecha fractura: TC (la Rx puede no verla)'],
    ['DISH vs espondilitis anquilosante', 'DISH: >50 años, osificación del ligamento longitudinal anterior en ≥4 vértebras, sacroiliacas normales']
  ],

  questions: [
    q({ id: 'espondilo-01', dif: 1,
      stem: 'Hombre de 24 años con lumbalgia de 8 meses que lo despierta a las 4 a. m. y mejora al hacer ejercicio. Tuvo un episodio de ojo rojo doloroso con fotofobia. ¿Diagnóstico más probable?',
      opts: ['Hernia de disco lumbar', 'Espondiloartritis axial', 'Lumbalgia mecánica', 'Espondilodiscitis infecciosa', 'Osteoartritis facetaria'],
      ans: 1,
      exp: 'Lumbalgia inflamatoria en un joven + uveítis anterior: espondiloartritis axial. Siguiente paso: HLA-B27, PCR y Rx o RM de sacroiliacas.',
      why: ['La hernia discal empeora con el movimiento y la flexión y suele dar radiculopatía; no mejora con el ejercicio.', '', 'El dolor mecánico mejora con el reposo y empeora con la actividad, al revés de este paciente.', 'La espondilodiscitis da dolor continuo con fiebre y datos de infección; no mejora con ejercicio ni explica la uveítis.', 'La artrosis facetaria es de personas mayores, de ritmo mecánico, y no se asocia a uveítis anterior.'],
      ref: 'ASAS 2009 · ASAS-EULAR 2022' }),

    q({ id: 'espondilo-02', dif: 2,
      stem: 'Hombre de 28 años con lumbalgia inflamatoria y HLA-B27 positivo. Rx de sacroiliacas normal. ¿Mejor estudio para buscar sacroileítis temprana?',
      opts: ['TC de articulaciones sacroiliacas', 'RM de articulaciones sacroiliacas', 'Gammagrama óseo con tecnecio', 'Rx de sacroiliacas en proyección de Ferguson', 'Densitometría de columna lumbar'],
      ans: 1,
      exp: 'La RM detecta el edema de médula ósea antes de que haya cambios estructurales visibles en la Rx (espondiloartritis axial no radiográfica).',
      why: ['La TC muestra bien erosiones y esclerosis, pero no el edema de médula ósea de la inflamación activa, y radia.', '', 'El gammagrama capta cualquier hueso con recambio aumentado y es poco específico para sacroileítis.', 'Otra proyección de Rx tampoco ve la inflamación activa; solo detecta daño estructural ya establecido.', 'La densitometría mide la densidad mineral ósea y no evalúa la inflamación de las sacroiliacas.'],
      ref: 'ASAS-EULAR 2022' }),

    q({ id: 'espondilo-03', dif: 2,
      stem: 'Paciente con espondilitis anquilosante sigue con actividad alta tras 4 semanas de naproxeno y luego otras 4 de celecoxib a dosis completas. ¿Siguiente paso?',
      opts: ['Metotrexato o leflunomida', 'Anti-TNF o anti-IL-17', 'Prednisona oral crónica', 'Sulfasalazina', 'Hidroxicloroquina'],
      ans: 1,
      exp: 'Falla a 2 AINE en enfermedad axial: biológico (anti-TNF o anti-IL-17) o inhibidor de JAK. Los FAME convencionales y los esteroides sistémicos no funcionan para la columna.',
      why: ['Ni el metotrexato ni la leflunomida mejoran la enfermedad axial; solo se usan en artritis periférica.', '', 'Los esteroides sistémicos no se recomiendan en enfermedad axial: son poco eficaces y tienen muchos efectos adversos.', 'La sulfasalazina sirve solo para la artritis periférica; no mejora la inflamación de columna y sacroiliacas.', 'La hidroxicloroquina no tiene papel en las espondiloartritis; se usa en lupus y artritis reumatoide.'],
      ref: 'ASAS-EULAR 2022' }),

    q({ id: 'espondilo-04', dif: 1,
      stem: 'Hombre de 26 años con artritis de rodilla y tobillo derechos, conjuntivitis y disuria, 3 semanas después de una relación sexual sin protección. ¿Diagnóstico?',
      opts: ['Artritis gonocócica', 'Artritis reactiva', 'Síndrome de Behçet', 'Artritis reumatoide', 'Fiebre reumática'],
      ans: 1,
      exp: 'Oligoartritis asimétrica de miembros inferiores + uretritis + conjuntivitis tras infección por Chlamydia: artritis reactiva.',
      why: ['La gonocócica da tenosinovitis, pústulas y poliartralgia migratoria o monoartritis purulenta, no conjuntivitis.', '', 'Behçet da úlceras orales y genitales recurrentes con uveítis, no oligoartritis con uretritis y conjuntivitis.', 'La AR es una poliartritis simétrica de manos, sin uretritis ni conjuntivitis.', 'Sigue a una faringitis estreptocócica y da poliartritis migratoria con carditis, no uretritis.'],
      ref: 'Harrison 21e' }),

    q({ id: 'espondilo-05', dif: 2,
      stem: 'Mujer de 45 años con psoriasis en placas, dolor e inflamación en IFD de varios dedos y piqueteado ungueal. FR negativo. ¿Diagnóstico?',
      opts: ['Osteoartritis erosiva', 'Artritis psoriásica', 'Artritis reumatoide', 'Gota tofácea', 'Artritis reactiva'],
      ans: 1,
      exp: 'Psoriasis + artritis de IFD + afección ungueal + FR negativo: artritis psoriásica (CASPAR ≥3 puntos).',
      why: ['Afecta IFD con erosiones centrales, pero no se asocia a psoriasis ni a piqueteado ungueal.', '', 'La AR respeta las IFD y suele tener FR o anti-CCP positivos.', 'No hay tofos, ataques agudos ni cristales que apoyen gota tofácea en estas articulaciones.', 'Sigue a una infección intestinal o genitourinaria y predomina en miembros inferiores, no en IFD con psoriasis.'],
      ref: 'CASPAR 2006' }),

    q({ id: 'espondilo-06', dif: 2,
      stem: 'Hombre de 50 años con artritis psoriásica periférica poliarticular activa y psoriasis cutánea moderada. ¿FAME convencional de elección?',
      opts: ['Hidroxicloroquina', 'Metotrexato', 'Azatioprina', 'Ciclosporina', 'Colchicina'],
      ans: 1,
      exp: 'El metotrexato es el FAME convencional preferido en artritis periférica con psoriasis, porque también mejora la piel. Si no responde: biológicos.',
      why: ['La hidroxicloroquina no es eficaz en artritis psoriásica y se ha asociado a brotes de psoriasis.', '', 'La azatioprina no tiene evidencia sólida en artritis psoriásica ni mejora la piel como el metotrexato.', 'La ciclosporina mejora la piel, pero su toxicidad renal y la hipertensión la dejan como opción de reserva.', 'La colchicina se usa en gota y pericarditis; no controla la artritis psoriásica ni la piel.'],
      ref: 'EULAR PsA 2023' }),

    q({ id: 'espondilo-07', dif: 2,
      stem: 'Paciente con espondilitis anquilosante de larga evolución presenta disnea y soplo diastólico en el borde esternal izquierdo. ¿Qué complicación sospechas?',
      opts: ['Estenosis mitral', 'Insuficiencia aórtica', 'Estenosis aórtica', 'Insuficiencia mitral por prolapso', 'Comunicación interauricular'],
      ans: 1,
      exp: 'La inflamación de la raíz aórtica (aortitis) en la espondiloartritis puede causar insuficiencia aórtica, con soplo diastólico en el borde esternal izquierdo, y bloqueos de conducción.',
      why: ['Da soplo diastólico en retumbo en el ápex, de origen reumático, y no se asocia a espondilitis.', '', 'Da soplo sistólico expulsivo en el foco aórtico, no diastólico en el borde esternal izquierdo.', 'El prolapso mitral da soplo sistólico apical con clic mesosistólico, no un soplo diastólico en el borde esternal.', 'La CIA es congénita y da desdoblamiento fijo del segundo ruido, no un soplo diastólico aspirativo.'],
      ref: 'Harrison 21e' }),

    q({ id: 'espondilo-08', dif: 1,
      stem: '¿Qué hallazgo de laboratorio caracteriza a las espondiloartritis?',
      opts: ['FR y anti-CCP positivos', 'FR negativo y HLA-B27 positivo', 'ANA y anti-DNA de doble cadena positivos', 'Complemento C3 y C4 bajos', 'ANCA positivos y PCR alta'],
      ans: 1,
      exp: 'Son artritis “seronegativas”: sin factor reumatoide ni anti-CCP. El HLA-B27 es positivo con frecuencia: ~90% en la espondilitis anquilosante, menos en las otras.',
      why: ['Es el perfil serológico de la artritis reumatoide; las espondiloartritis son seronegativas.', '', 'Sugieren lupus eritematoso sistémico; en las espondiloartritis los ANA suelen ser negativos.', 'El consumo de complemento sugiere lupus u otra enfermedad por inmunocomplejos, no espondiloartritis.', 'Los ANCA sugieren vasculitis de vasos pequeños, y la PCR alta es inespecífica; no caracterizan las espondiloartritis.'],
      ref: 'Harrison 21e' }),

    q({ id: 'espondilo-09', dif: 3,
      stem: 'Hombre de 35 años con colitis ulcerosa activa presenta artritis de rodilla que empeora con los brotes intestinales. ¿Qué la mejora?',
      opts: ['Tratar la actividad intestinal', 'AINE en dosis altas por tiempo prolongado', 'Colchicina diaria', 'Dieta sin gluten y probióticos', 'Antibiótico como en artritis reactiva'],
      ans: 0,
      exp: 'La artritis periférica enteropática (tipo 1) sigue la actividad de la EII: mejora al controlar el intestino. Los AINE pueden exacerbar la colitis.',
      why: ['', 'Los AINE pueden exacerbar la colitis ulcerosa; a dosis altas y prolongadas se evitan en EII activa.', 'La colchicina se usa en gota y pericarditis; no controla la artritis enteropática.', 'No hay evidencia de que la dieta sin gluten o los probióticos controlen la artritis ligada a la colitis.', 'La artritis enteropática no es infecciosa, y los antibióticos tampoco mejoran la artritis reactiva.'],
      ref: 'Harrison 21e' }),

    q({ id: 'espondilo-10', dif: 2,
      stem: 'Mujer con artritis psoriásica y dedo de la mano completamente inflamado, “en salchicha”. ¿Cómo se llama el hallazgo?',
      opts: ['Tofo gotoso', 'Dactilitis', 'Nódulo de Heberden', 'Tenosinovitis de De Quervain', 'Entesitis'],
      ans: 1,
      exp: 'La dactilitis es la inflamación de todo un dedo (articulaciones, tendones y tejidos blandos); es típica de la artritis psoriásica y reactiva.',
      why: ['El tofo es un depósito nodular de urato en la gota, no la inflamación difusa de todo el dedo.', '', 'Es un osteofito duro de la IFD en la osteoartritis, no la inflamación de todo el dedo.', 'Afecta los tendones del pulgar en la muñeca y da dolor con la maniobra de Finkelstein, no dedo en salchicha.', 'Es la inflamación de la inserción de tendones y ligamentos en el hueso, como en el talón, no del dedo completo.'],
      ref: 'CASPAR 2006' }),

    q({ id: 'espondilo-11', dif: 3,
      stem: 'Hombre de 29 años con espondiloartritis axial activa pese a naproxeno y luego etoricoxib a dosis plenas por 4 semanas en total. Tiene además enfermedad de Crohn activa. ¿Qué biológico prefieres?',
      opts: ['Secukinumab', 'Etanercept', 'Adalimumab', 'Metotrexato', 'Apremilast'],
      ans: 2,
      exp: 'Con EII concomitante se prefiere un anticuerpo monoclonal anti-TNF (adalimumab, infliximab), que trata la columna y el intestino. El etanercept (receptor soluble) no sirve en EII y los anti-IL-17 pueden empeorarla.',
      why: ['Los anti-IL-17 pueden desencadenar o empeorar la EII, aunque son eficaces en la enfermedad axial.', 'Es un anti-TNF eficaz en la columna, pero como receptor soluble no sirve para la EII.', '', 'El metotrexato no mejora la enfermedad axial y no es un biológico.', 'El apremilast no mejora la enfermedad axial ni está indicado para la enfermedad de Crohn.'],
      ref: 'ASAS-EULAR 2022' }),

    q({ id: 'espondilo-12', dif: 2,
      stem: 'Hombre de 58 años con espondilitis anquilosante de 25 años y columna en caña de bambú. Cae de su propia altura y tiene dolor cervical nuevo, sin déficit neurológico. La Rx inicial no muestra fractura evidente. ¿Siguiente paso?',
      opts: ['Analgésicos y alta con cita en 1 semana', 'Inmovilizar y pedir TC cervical', 'Collarín blando y fisioterapia intensiva', 'Infiltración facetaria', 'Repetir la Rx en 6 semanas'],
      ans: 1,
      exp: 'La columna anquilosada se rompe como un hueso largo, a menudo en la unión cervicotorácica, con traumatismos menores y alto riesgo de lesión medular. La Rx pierde muchas fracturas: se inmoviliza y se pide TC (y RM si hay déficit o sospecha de lesión ligamentaria o hematoma epidural).',
      why: ['Una fractura inestable puede pasar inadvertida en la Rx y causar lesión medular tardía.', '', 'Movilizar con fisioterapia una columna anquilosada con posible fractura arriesga una lesión medular.', 'No hay dolor facetario crónico: hay sospecha de fractura aguda que debe descartarse primero.', 'Retrasar el diagnóstico de una fractura en una columna rígida pone en riesgo la médula.'],
      ref: 'Harrison 21e' }),

    q({ id: 'espondilo-13', dif: 2,
      stem: 'Hombre de 30 años con artritis de rodilla y tobillo derechos 3 semanas después de una diarrea por Salmonella ya resuelta. Coprocultivo actual negativo, sin uretritis. ¿Tratamiento?',
      opts: ['Ciprofloxacino por 3 meses', 'Naproxeno a dosis plenas', 'Metotrexato desde el inicio', 'Anti-TNF de primera línea', 'Prednisona 1 mg/kg/día'],
      ans: 1,
      exp: 'La artritis reactiva se trata con AINE a dosis plenas (p. ej., naproxeno) y, si una articulación persiste inflamada, esteroide intraarticular. Los antibióticos no modifican la artritis post-entérica; solo se trata una Chlamydia activa (y a la pareja). Si se vuelve crónica (>6 meses): sulfasalazina o metotrexato.',
      why: ['Los antibióticos no cambian la evolución de la artritis post-entérica; solo se trata una Chlamydia activa.', '', 'Los FAME como metotrexato o sulfasalazina se reservan para formas crónicas de más de 6 meses.', 'Los anti-TNF se consideran solo en formas crónicas refractarias a AINE y FAME convencionales.', 'Los esteroides sistémicos a dosis altas no son de primera línea; si persiste una articulación, se infiltra.'],
      ref: 'Harrison 21e' }),

    q({ id: 'espondilo-14', dif: 3,
      stem: 'Hombre de 27 años con lumbalgia inflamatoria de 6 meses. Rx y RM de sacroiliacas normales. HLA-B27 positivo, entesitis aquílea y gran mejoría con naproxeno. ¿Cumple criterios ASAS de espondiloartritis axial?',
      opts: ['No: sin sacroileítis en imagen no se puede clasificar', 'Sí, por el brazo clínico: HLA-B27 + ≥2 rasgos', 'Sí, por el brazo de imagen: sacroileítis + 1 rasgo', 'No: requiere PCR elevada además del HLA-B27', 'No: le falta uveítis para el brazo clínico'],
      ans: 1,
      exp: 'ASAS axial: lumbalgia ≥3 meses con inicio <45 años + (sacroileítis en imagen + ≥1 rasgo) o (HLA-B27 + ≥2 rasgos). Aquí: HLA-B27 + entesitis + buena respuesta a AINE (la lumbalgia inflamatoria también cuenta como rasgo) = brazo clínico.',
      why: ['El brazo clínico de ASAS permite clasificar con HLA-B27 más dos rasgos aun con imagen normal.', '', 'Su Rx y su RM de sacroiliacas son normales, así que no puede entrar por el brazo de imagen.', 'La PCR elevada es solo uno de los rasgos posibles; no es requisito si ya suma otros dos.', 'La uveítis es un rasgo más, no un requisito; aquí ya cuenta con entesitis y buena respuesta a AINE.'],
      ref: 'ASAS 2009' }),

    q({ id: 'espondilo-15', dif: 2,
      stem: 'Hombre de 71 años con DM2 y obesidad. Refiere rigidez dorsal leve. Rx: osificación gruesa y fluida del ligamento longitudinal anterior en 5 vértebras torácicas contiguas, con discos conservados; sacroiliacas normales. PCR normal. ¿Diagnóstico?',
      opts: ['Espondilitis anquilosante', 'Enfermedad de Forestier (DISH)', 'Artritis psoriásica axial', 'Espondilosis deformante degenerativa', 'Metástasis osteoblásticas de próstata'],
      ans: 1,
      exp: 'Hiperostosis esquelética idiopática difusa (DISH, enfermedad de Forestier): adultos mayores con síndrome metabólico, osificación del ligamento longitudinal anterior en ≥4 vértebras contiguas (típicamente del lado derecho en la columna torácica), discos conservados y sacroiliacas normales. No es inflamatoria.',
      why: ['Empieza en jóvenes con sacroileítis, sindesmofitos delgados y PCR alta; aquí las sacroiliacas y la PCR son normales.', '', 'Daría sindesmofitos gruesos asimétricos con psoriasis y sacroileítis, que aquí no se describen.', 'La espondilosis da osteofitos con disminución del espacio discal; en el DISH los discos están conservados.', 'Las metástasis dan lesiones focales en cuerpos vertebrales, no puentes óseos continuos sobre el ligamento anterior.'],
      ref: 'Harrison 21e' }),
    { topic: 'espondilo', subj: 'reuma', id: 'espondilo-16', dif: 3, stem: 'Hombre de 36 años con 4 meses de dolor e inflamación en las IFD del 2.º y 3.er dedos de la mano derecha y en la rodilla izquierda; el 4.º dedo del pie izquierdo está hinchado en toda su longitud. Uñas con piqueteado y onicólisis. No tiene lesiones de piel; su madre tiene psoriasis. Niega diarrea, uretritis o infecciones recientes. FR y anti-CCP negativos. ¿Cuál es el diagnóstico más probable?', opts: ['Artritis reumatoide seronegativa', 'Artritis psoriásica sin psoriasis cutánea', 'Artritis reactiva tras infección urinaria o intestinal', 'Osteoartritis erosiva de manos', 'Espondiloartritis enteropática'], ans: 1,
      exp: 'En cerca de 15 % de los casos la artritis aparece antes que la psoriasis de la piel. Por CASPAR, con artritis inflamatoria suma 4 puntos (psoriasis en un familiar 1, distrofia ungueal 1, dactilitis 1, FR negativo 1) y bastan 3. IFD, dactilitis y uñas picadas son la firma de la artritis psoriásica.', why: ['La AR respeta las IFD, es simétrica y no causa dactilitis ni distrofia ungueal; FR y anti-CCP negativos tampoco la apoyan.', '', 'La artritis reactiva exige una infección genitourinaria o intestinal 1 a 4 semanas antes, y aquí no hay ninguna.', 'La osteoartritis erosiva afecta IFD e IFP de forma simétrica, sin dactilitis ni distrofia ungueal.', 'La espondiloartritis enteropática se asocia a enfermedad inflamatoria intestinal, que este paciente no tiene.'], ref: 'CASPAR 2006 · Harrison 21e' },
    { topic: 'espondilo', subj: 'reuma', id: 'espondilo-17', dif: 3, stem: 'Hombre de 34 años con psoriasis en placas y artritis psoriásica de predominio axial: lumbalgia inflamatoria, dolor glúteo alternante y sacroileítis en la RM. No tiene artritis periférica ni enfermedad inflamatoria intestinal. Persiste con actividad alta tras naproxeno y luego etoricoxib a dosis plenas, 4 semanas en total. IGRA y serología de VHB negativos. ¿Cuál es el tratamiento más adecuado?', opts: ['Metotrexato 15 mg semanales con ácido fólico', 'Guselkumab (anti-IL-23) subcutáneo', 'Apremilast oral (inhibidor de PDE4)', 'Prednisona 20 mg/día con reducción gradual', 'Adalimumab (anti-TNF) subcutáneo'], ans: 4,
      exp: 'La artritis psoriásica con predominio axial se trata como la espondiloartritis axial: tras fallar 2 AINE en 4 semanas, anti-TNF o anti-IL-17 (o JAK). Metotrexato, apremilast y anti-IL-23 sirven para la piel y la artritis periférica, pero no se recomiendan para la columna. El IGRA y la serología de VHB negativos permiten iniciar el anti-TNF.', why: ['El metotrexato mejora la artritis periférica y la piel, pero no tiene eficacia en la enfermedad axial.', 'Los anti-IL-23 fracasaron en la espondiloartritis axial y EULAR 2023 no los recomienda para la afección axial de la artritis psoriásica.', 'El apremilast se usa en artritis psoriásica periférica leve y no está indicado en la afección axial.', 'Los esteroides sistémicos no se usan para la enfermedad axial y al retirarlos pueden desencadenar un brote de psoriasis.', ''], ref: 'EULAR PsA 2023 · ASAS-EULAR 2022' },
    { topic: 'espondilo', subj: 'reuma', id: 'espondilo-18', dif: 2, stem: 'Hombre de 29 años con espondilitis anquilosante tratada con naproxeno. Desde hace 1 día tiene el ojo derecho rojo y doloroso, con fotofobia intensa y visión borrosa, sin secreción. Exploración: hiperemia alrededor de la córnea (periquerática) y pupila derecha pequeña e irregular; el ojo izquierdo es normal. ¿Cuál es el siguiente paso?', opts: ['Valoración oftalmológica urgente con lámpara de hendidura', 'Antibiótico tópico y revaloración en una semana', 'Lágrimas artificiales y lentes oscuros por 5 días', 'Iniciar adalimumab y citar en consulta de reumatología', 'Timolol tópico por sospecha de glaucoma de ángulo cerrado'], ans: 0,
      exp: 'Ojo rojo unilateral, doloroso, con fotofobia, hiperemia periquerática y pupila pequeña e irregular en un paciente con espondilitis anquilosante es uveítis anterior aguda, la manifestación extraarticular más común. Requiere oftalmología urgente: esteroide y midriático tópicos para evitar sinequias, glaucoma y pérdida visual.', why: ['', 'No hay secreción ni conjuntivitis bacteriana; la hiperemia periquerática con fotofobia y miosis indica uveítis anterior.', 'Tratarlo como ojo seco retrasa el manejo de una uveítis, que sin esteroide tópico puede dejar sinequias y pérdida visual.', 'Un anti-TNF puede reducir recurrencias después, pero el episodio agudo requiere valoración y esteroide tópico hoy mismo.', 'El glaucoma de ángulo cerrado da una pupila en midriasis media arreactiva, no una pupila pequeña e irregular.'], ref: 'ASAS-EULAR 2022' },
    { topic: 'espondilo', subj: 'reuma', id: 'espondilo-19', dif: 2, stem: 'Hombre de 24 años con dolor e inflamación de la rodilla derecha y el tobillo izquierdo desde hace 10 días, y dolor en el talón. Hace 3 semanas inició disuria con secreción uretral clara que persiste; tiene conjuntivitis bilateral leve. Líquido sinovial: 14 000 leucocitos/µL, Gram y cultivo negativos. PCR en orina positiva para Chlamydia trachomatis y negativa para gonococo. ¿Cuál es el tratamiento más adecuado?', opts: ['Solo naproxeno; el antibiótico no cambia la artritis', 'Ceftriaxona IV y lavado articular por artritis séptica', 'Doxiciclina 100 mg cada 12 h por 7 días y naproxeno', 'Prednisona 1 mg/kg/día por 4 semanas', 'Metotrexato semanal para evitar la cronicidad'], ans: 2,
      exp: 'Artritis asimétrica de piernas, entesitis, uretritis y conjuntivitis 3 semanas después de una infección por Chlamydia es artritis reactiva. La artritis se trata con AINE, pero la Chlamydia activa sí se trata (doxiciclina 100 mg cada 12 h por 7 días), junto con la pareja, aunque el antibiótico no acorte la artritis.', why: ['Es cierto en la reactiva postentérica, pero aquí la Chlamydia sigue activa y debe tratarse para curar la infección y evitar contagios.', 'Gram, cultivo y PCR para gonococo son negativos, y 14 000 leucocitos/µL es un líquido inflamatorio, no el rango típico de artritis séptica.', '', 'Los esteroides sistémicos a dosis altas no son el tratamiento inicial; bastan los AINE y, si hace falta, esteroide intraarticular.', 'Los FAME como sulfasalazina o metotrexato se reservan para la artritis reactiva crónica, no para el cuadro agudo.'], ref: 'Harrison 21e · CDC ITS 2021' },
    { topic: 'espondilo', subj: 'reuma', id: 'espondilo-20', dif: 3, stem: 'Hombre de 31 años, cargador en una bodega, con lumbalgia de 2 semanas que empezó al levantar un costal. Empeora al agacharse y al final del día, mejora con el reposo y no lo despierta de noche. Sin uveítis, psoriasis, diarrea, entesitis ni familiares con espondiloartritis. Exploración: contractura paravertebral, Schober normal. PCR normal. Un médico particular pidió HLA-B27, que resultó positivo. ¿Cómo interpretas el resultado?', opts: ['Confirma una espondiloartritis axial no radiográfica', 'Obliga a solicitar RM de sacroiliacas para clasificarlo', 'Cumple criterios ASAS por el brazo clínico', 'Hallazgo frecuente en sanos: su lumbalgia es mecánica', 'Indica riesgo alto de uveítis y requiere AINE continuo'], ans: 3,
      exp: 'Hasta 8 % de la población sana porta HLA-B27, así que solo apoya el diagnóstico cuando hay lumbalgia inflamatoria crónica y otros rasgos. Este dolor es agudo, empeora con el esfuerzo y mejora con el reposo: lumbalgia mecánica, que se maneja con analgesia y actividad. Pedir HLA-B27 sin sospecha clínica genera diagnósticos falsos.', why: ['El HLA-B27 no confirma nada por sí solo; sin lumbalgia inflamatoria ni sacroileítis no hay espondiloartritis.', 'La RM de sacroiliacas se pide ante lumbalgia inflamatoria crónica; este dolor es mecánico y de solo 2 semanas.', 'ASAS exige lumbalgia de 3 meses o más y, en el brazo clínico, HLA-B27 más 2 rasgos; no tiene ninguno.', '', 'Portar HLA-B27 sin enfermedad no justifica AINE continuo ni ningún tratamiento preventivo.'], ref: 'ASAS-EULAR 2022' },
    { topic: 'espondilo', subj: 'reuma', id: 'espondilo-21', dif: 2, stem: 'Hombre de 57 años con espondilitis anquilosante de 30 años de evolución. Acude por 2 episodios de síncope en una semana, sin dolor torácico ni fiebre. FC 38 lpm, PA 150/50 mmHg; soplo diastólico en el borde esternal izquierdo. ECG: ondas P sin relación con complejos QRS anchos, sin cambios del ST. Troponina normal. No toma betabloqueadores ni digoxina. ¿Qué mecanismo explica su trastorno de conducción?', opts: ['Isquemia del nodo AV por un infarto inferior silente', 'Calcificación degenerativa del anillo mitral y aórtico', 'Fibrosis por aortitis que invade el sistema de conducción', 'Miocarditis viral aguda con edema del sistema de conducción', 'Hipertono vagal de un síncope reflejo'], ans: 2,
      exp: 'En la espondilitis anquilosante de larga evolución, la inflamación de la raíz aórtica dilata el anillo (insuficiencia aórtica: soplo diastólico y presión diferencial amplia) y la fibrosis se extiende al septum membranoso y al nodo AV, causando bloqueos de conducción, incluso completos, como este. El bloqueo AV completo sintomático requiere marcapasos.', why: ['No hay dolor, cambios del ST ni troponina elevada; además un infarto no explica la insuficiencia aórtica asociada.', 'La calcificación degenerativa del anillo es propia de ancianos y no explica la insuficiencia aórtica de un paciente con espondilitis.', '', 'No hay fiebre, cuadro viral ni troponina elevada; la miocarditis tampoco explica la insuficiencia aórtica asociada.', 'El hipertono vagal da bradicardia transitoria con QRS angosto, no un bloqueo completo persistente con QRS anchos.'], ref: 'Harrison 21e' },
    { topic: 'espondilo', subj: 'reuma', id: 'espondilo-22', dif: 3, stem: 'Mujer de 32 años con espondiloartritis axial que no respondió a 2 AINE; suspendió los AINE e inició secukinumab hace 4 meses, con buena respuesta lumbar. Desde hace 6 semanas tiene diarrea con sangre, 6 evacuaciones al día, dolor abdominal cólico y pérdida de 4 kg. Coprocultivo y toxina de Clostridioides difficile negativos; calprotectina fecal 850 µg/g. ¿Cuál es la complicación más probable?', opts: ['Colitis por citomegalovirus secundaria a la inmunosupresión', 'Enfermedad inflamatoria intestinal paradójica', 'Colitis por AINE persistente tras suspenderlos', 'Candidiasis esofágica por bloqueo de la IL-17', 'Colitis microscópica linfocítica'], ans: 1,
      exp: 'La IL-17 protege la barrera intestinal; bloquearla puede desencadenar o empeorar la enfermedad inflamatoria intestinal, sobre todo Crohn. Diarrea con sangre, pérdida de peso y calprotectina alta tras iniciar secukinumab obligan a colonoscopia, a suspenderlo y a cambiar a un anticuerpo anti-TNF (adalimumab o infliximab), que trata la columna y el intestino.', why: ['La colitis por citomegalovirus es propia de inmunosupresión profunda, como trasplante o esteroides altos, no del bloqueo aislado de IL-17.', '', 'Suspendió los AINE hace 4 meses; la colitis por AINE mejora al retirarlos en lugar de iniciar después.', 'La candidiasis es un efecto real del anti-IL-17, pero afecta boca y esófago y no causa diarrea con sangre.', 'La colitis microscópica produce diarrea acuosa crónica sin sangre, más frecuente en mujeres mayores de 50 años.'], ref: 'ASAS-EULAR 2022' }
  ]
};
