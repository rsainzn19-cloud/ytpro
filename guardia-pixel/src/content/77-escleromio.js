// Tema 62 · Esclerosis sistémica, dermatomiositis y polimiositis (Reumatología, semana 9)
const T = { topic: 'escleromio', subj: 'reuma' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    escleromio: {
      hook: 'Raynaud + piel dura = esclerosis sistémica: limitada (anticentrómero, HAP) o difusa (anti-Scl-70, pulmón; anti-RNA pol III, crisis renal → IECA). Debilidad proximal + CK alta (+ piel en dermato) = miopatía inflamatoria: busca cáncer y pulmón.',
      nn: [], yt: 'systemic sclerosis dermatomyositis polymyositis',
      video: [
        { ch: 'Esclerosis sistémica: qué es', sc: [
          { v: { k: 'title', t: 'Esclerosis sistémica y miopatías', s: 'Semana 9 · Reumatología' },
            say: 'Semana nueve de Reumatología: la esclerosis sistémica y las miopatías inflamatorias, dermatomiositis y polimiositis. Son raras, pero en el examen se preguntan por patrones muy claros: qué anticuerpo va con qué complicación, y qué no puedes dejar de buscar.' },
          { v: { k: 'case', t: 'Dedos blancos y piel dura', p: { name: 'Sra. Elena', age: 46, sex: 'M', skin: '#E2B08A', hair: '#3A2A1E', gown: '#C6E84A' }, text: 'Dos años con dedos que se ponen blancos, luego morados y rojos con el frío. Hace 6 meses la piel de manos, antebrazos y tórax se endureció. Agruras y disnea al subir escaleras.', vit: { PA: '128/78', SpO2: '93%', Cr: '0.8' } },
            say: 'La señora Elena tiene cuarenta y seis años. Desde hace dos años sus dedos se ponen blancos, luego morados y después rojos con el frío. Hace seis meses se le endureció la piel de manos, antebrazos y tórax. Tiene agruras y se ahoga al subir escaleras.' },
          { v: { k: 'flow', t: 'Tres procesos', steps: ['Vasculopatía: Raynaud, úlceras, HAP, riñón', 'Autoinmunidad: anticuerpos específicos', 'Fibrosis: piel, pulmón, tubo digestivo'] },
            say: 'La esclerosis sistémica combina tres procesos: daño de los vasos pequeños, que da Raynaud, úlceras digitales, hipertensión pulmonar y crisis renal; autoinmunidad con anticuerpos muy específicos; y fibrosis de la piel, el pulmón y el tubo digestivo.' },
          { v: { k: 'vs', a: 'Limitada', b: 'Difusa', rows: [['Piel', 'Distal a codos y rodillas, cara', 'Proximal: tronco y brazos'], ['Evolución', 'Lenta, años de Raynaud antes', 'Rápida'], ['Anticuerpo', 'Anticentrómero', 'Anti-Scl-70 (topoisomerasa I), anti-RNA pol III'], ['Complicación típica', 'Hipertensión arterial pulmonar', 'Enfermedad pulmonar intersticial, crisis renal'], ['CREST', 'Sí', '—']] },
            say: 'Hay dos formas. La limitada afecta la piel distal a codos y rodillas y la cara, evoluciona lento con años de Raynaud antes, tiene anticuerpos anticentrómero y su complicación típica es la hipertensión arterial pulmonar; incluye el antiguo CREST: calcinosis, Raynaud, esófago, esclerodactilia y telangiectasias. La difusa afecta el tronco y la parte proximal de los brazos, avanza rápido, tiene anti Scl setenta o anti RNA polimerasa tres, y da enfermedad pulmonar intersticial y crisis renal.' }
        ] },
        { ch: 'Órganos y complicaciones', sc: [
          { v: { k: 'list', t: 'Clínica', items: ['Raynaud: casi en todos, primero', 'Esclerodactilia, úlceras digitales', 'Esófago: reflujo, disfagia (el órgano interno más común)', 'Pulmón: EPI y HAP (primera causa de muerte)', 'Capilaroscopia: patrón esclerodermiforme'] },
            say: 'El Raynaud aparece en casi todos y suele ser lo primero. Luego esclerodactilia, úlceras digitales y piel tirante en la cara con boca pequeña. El órgano interno más afectado es el esófago: reflujo y disfagia. Y la primera causa de muerte es el pulmón: enfermedad intersticial e hipertensión pulmonar. La capilaroscopia muestra capilares gigantes y zonas sin capilares.' },
          { v: { k: 'list', t: 'Crisis renal esclerodérmica', items: ['Difusa temprana, anti-RNA pol III', 'HTA maligna súbita + LRA', 'Anemia hemolítica microangiopática', 'Desencadenante: prednisona mayor de 15 mg', 'Tratamiento: IECA (captopril) aunque suba la creatinina'] },
            say: 'La crisis renal esclerodérmica aparece en la forma difusa temprana, sobre todo con anti RNA polimerasa tres: hipertensión maligna súbita con lesión renal aguda y anemia hemolítica microangiopática. La precipitan dosis de prednisona mayores de quince miligramos. Se trata con un IECA de acción corta, como captopril, titulado, aunque suba la creatinina. Antes de los IECA era mortal.' },
          { v: { k: 'tip', kind: 'trap', t: 'En esclerosis sistémica difusa evita prednisona mayor de 15 mg/día: precipita crisis renal. Y en la crisis renal, IECA, no otro antihipertensivo.' },
            say: 'Trampa: dar prednisona alta en esclerosis difusa. Más de quince miligramos al día precipita la crisis renal. Y si aparece, el tratamiento es IECA, no cualquier antihipertensivo.' },
          { v: { k: 'vs', a: 'Complicación', b: 'Tratamiento', rows: [['Raynaud', 'Nifedipino; iloprost o sildenafil si hay úlceras', 'Evitar frío y tabaco'], ['EPI', 'Micofenolato; nintedanib; tocilizumab', 'Ciclofosfamida'], ['HAP', 'Ambrisentán + tadalafilo', 'Eco anual de tamizaje'], ['Esófago', 'IBP, procinéticos', '—'], ['Piel difusa', 'Metotrexato o micofenolato', 'Trasplante autólogo en graves']] },
            say: 'El tratamiento es por órgano: Raynaud con nifedipino, e iloprost o sildenafil si hay úlceras. Enfermedad intersticial con micofenolato, nintedanib o tocilizumab. Hipertensión pulmonar con ambrisentán y tadalafilo, y tamizaje anual con ecocardiograma y pruebas de función pulmonar. El esófago, con inhibidores de bomba. Y la piel difusa con metotrexato o micofenolato.' },
          { v: { k: 'quiz', q: 'Esclerosis difusa con anti-RNA pol III: cefalea, PA 210/120, creatinina de 0.9 a 2.4 y esquistocitos. ¿Tratamiento?', opts: ['Pulsos de metilprednisolona', 'Captopril titulado', 'Nifedipino solo', 'Plasmaféresis'], a: 1 },
            say: 'Pausa. Paciente con esclerosis difusa y anti RNA polimerasa tres, con cefalea, presión de doscientos diez sobre ciento veinte, creatinina que sube de cero punto nueve a dos punto cuatro y esquistocitos. ¿Qué das?',
            exp: 'Captopril titulado. Es crisis renal esclerodérmica: el IECA es el único tratamiento que cambió su pronóstico, y se sigue aunque la creatinina suba al inicio. Los esteroides la empeoran.' }
        ] },
        { ch: 'Miopatías inflamatorias', sc: [
          { v: { k: 'case', t: 'No puede peinarse', p: { name: 'Don Armando', age: 58, sex: 'H', skin: '#C98B62', hair: '#7A6A5A', gown: '#C6E84A' }, text: 'Dos meses con debilidad para subir escaleras y peinarse. Eritema violáceo en párpados y pápulas en nudillos. Bajó 7 kg. Fumador.', vit: { CK: '4800', Aldolasa: 'Alta' } },
            say: 'Don Armando tiene cincuenta y ocho años y fuma. Desde hace dos meses le cuesta subir escaleras y levantar los brazos para peinarse. Tiene un eritema violáceo en los párpados y pápulas rojizas sobre los nudillos. Bajó siete kilos. Su CK es de cuatro mil ochocientos.' },
          { v: { k: 'vs', a: 'Dermatomiositis', b: 'Polimiositis', rows: [['Piel', 'Heliotropo, Gottron, chal, manos de mecánico', 'No'], ['Debilidad', 'Proximal simétrica', 'Proximal simétrica'], ['Biopsia', 'Inflamación perifascicular, CD4, complemento', 'Endomisial, CD8 invade fibras'], ['Cáncer asociado', 'Sí, sobre todo en mayores', 'Menos']] },
            say: 'Ambas dan debilidad proximal simétrica, con CK alta. La dermatomiositis además da piel: heliotropo violáceo en párpados, pápulas de Gottron en los nudillos, eritema en V del escote y en chal, y manos de mecánico. En la biopsia hay atrofia perifascicular por daño de los vasos. La polimiositis no tiene piel, y en la biopsia los linfocitos CD ocho invaden las fibras. La dermatomiositis se asocia a cáncer, sobre todo de ovario, pulmón, páncreas, estómago y colon.' },
          { v: { k: 'flow', t: 'Diagnóstico', steps: ['CK y aldolasa altas', 'EMG: patrón miopático', 'RM: edema muscular, guía la biopsia', 'Biopsia muscular', 'Anticuerpos específicos de miositis'] },
            say: 'El diagnóstico: CK y aldolasa altas, electromiografía con patrón miopático, resonancia que muestra edema muscular y guía la biopsia, biopsia muscular y anticuerpos específicos de miositis.' },
          { v: { k: 'vs', a: 'Anticuerpo', b: 'Fenotipo', rows: [['Anti-Jo-1 (antisintetasa)', 'EPI, manos de mecánico, artritis, fiebre, Raynaud', '—'], ['Anti-Mi-2', 'Dermato clásica, buen pronóstico', '—'], ['Anti-TIF1-γ', 'Cáncer en el adulto', '—'], ['Anti-MDA5', 'EPI rápidamente progresiva, amiopática', '—'], ['Anti-HMGCR', 'Miopatía necrosante por estatinas', '—']] },
            say: 'Los anticuerpos predicen el fenotipo. Anti Jo uno es el síndrome antisintetasa: enfermedad intersticial, manos de mecánico, artritis, fiebre y Raynaud. Anti Mi dos, dermatomiositis clásica con buen pronóstico. Anti TIF uno gamma, cáncer en el adulto. Anti MDA cinco, enfermedad pulmonar rápidamente progresiva con poca o ninguna debilidad. Y anti HMGCR, miopatía necrosante por estatinas, que no mejora al suspenderlas.' },
          { v: { k: 'quiz', q: 'Don Armando: dermatomiositis con anti-TIF1-γ. ¿Qué es obligatorio buscar?', opts: ['Hepatitis C', 'Cáncer (TC de tórax, abdomen y pelvis, endoscopias según edad)', 'Hipotiroidismo solo'], a: 1 },
            say: 'Pausa. Don Armando tiene dermatomiositis con anti TIF uno gamma, es fumador y bajó de peso. ¿Qué es obligatorio buscar?',
            exp: 'Cáncer: tomografía de tórax, abdomen y pelvis, colonoscopia y endoscopia según la edad, y en mujeres, ultrasonido pélvico y CA ciento veinticinco. El riesgo es mayor en los primeros tres años del diagnóstico.' }
        ] },
        { ch: 'Tratamiento y diferenciales', sc: [
          { v: { k: 'list', t: 'Tratamiento de la miositis', items: ['Prednisona 1 mg/kg', '+ ahorrador desde el inicio: metotrexato o azatioprina', 'Refractaria: IgIV, rituximab', 'EPI: micofenolato, tacrolimus', 'Fotoprotección; hidroxicloroquina en piel'] },
            say: 'La miositis se trata con prednisona a un miligramo por kilo, con un ahorrador de esteroide desde el inicio, como metotrexato o azatioprina. Si es refractaria, inmunoglobulina intravenosa o rituximab. La enfermedad intersticial, con micofenolato o tacrolimus. Y la piel, con fotoprotección.' },
          { v: { k: 'vs', a: 'Diferencial', b: 'Pista', rows: [['Miositis por cuerpos de inclusión', 'Mayor de 50, cuádriceps y flexores de dedos, asimétrica', 'No responde a esteroide'], ['Hipotiroidismo', 'CK alta, TSH alta', '—'], ['Estatinas', 'Mialgias; anti-HMGCR si persiste', '—'], ['Polimialgia reumática', 'Dolor, no debilidad; CK normal, VSG alta', 'Responde a prednisona baja']] },
            say: 'Diferenciales: la miositis por cuerpos de inclusión, en mayores de cincuenta, afecta cuádriceps y flexores de los dedos de forma asimétrica y no responde a esteroides. El hipotiroidismo sube la CK. Las estatinas dan mialgias. Y la polimialgia reumática duele pero no debilita, con CK normal y sedimentación alta.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Debilidad proximal sin dolor con CK alta = miopatía. Dolor de cinturas sin debilidad con CK normal y VSG alta = polimialgia reumática.' },
            say: 'Perla: debilidad sin dolor con CK alta es miopatía; dolor de hombros y caderas sin debilidad, con CK normal y sedimentación alta, es polimialgia reumática.' }
        ] },
        { ch: 'Cierre de los casos', sc: [
          { v: { k: 'list', t: 'Sra. Elena y don Armando', items: ['Elena: difusa, anti-Scl-70; TC con EPI', 'Elena: micofenolato, nifedipino, IBP; sin prednisona alta', 'Armando: biopsia perifascicular, anti-TIF1-γ', 'Armando: TC muestra cáncer de pulmón', 'Armando: tratar el cáncer + prednisona y metotrexato'] },
            say: 'La señora Elena tiene esclerosis sistémica difusa con anti Scl setenta y la tomografía muestra enfermedad intersticial: recibe micofenolato, nifedipino e inhibidor de bomba, y se evita la prednisona alta; además se le hará ecocardiograma anual. Don Armando tiene dermatomiositis con anti TIF uno gamma, y la tomografía encuentra un cáncer de pulmón: tratarlo mejora también la miositis, junto con prednisona y metotrexato.' },
          { v: { k: 'mnemo', t: 'Centrómero → limitada y HAP · Scl-70 → difusa y pulmón · RNA pol III → riñón', d: 'Crisis renal: IECA. Miositis: CK + biopsia; Jo-1 pulmón, TIF1-γ cáncer, MDA5 EPI rápida, HMGCR estatinas.' },
            say: 'Llévate los pares: anticentrómero, limitada e hipertensión pulmonar; Scl setenta, difusa y pulmón; RNA polimerasa tres, riñón, y crisis renal con IECA. Y en las miositis: Jo uno pulmón, TIF uno gamma cáncer. Ahora practica en el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Esclerosis sistémica: formas y anticuerpos', html: `
<div class="tablewrap"><table class="mini">
<tr><th></th><th>Limitada (CREST)</th><th>Difusa</th></tr>
<tr><td>Piel</td><td>Distal a codos/rodillas y cara</td><td>Proximal y tronco</td></tr>
<tr><td>Evolución</td><td>Lenta; Raynaud por años</td><td>Rápida (primeros 3–5 años)</td></tr>
<tr><td>Anticuerpo</td><td><b>Anticentrómero</b></td><td><b>Anti-Scl-70</b> (topoisomerasa I), <b>anti-RNA polimerasa III</b></td></tr>
<tr><td>Complicación</td><td><b>Hipertensión arterial pulmonar</b>, calcinosis, telangiectasias</td><td><b>EPI</b> (Scl-70), <b>crisis renal</b> (RNA pol III)</td></tr>
</table></div>
<ul>
<li>CREST: Calcinosis, Raynaud, dismotilidad Esofágica, eSclerodactilia, Telangiectasias.</li>
<li>Criterios ACR/EULAR 2013: engrosamiento de la piel proximal a las MCF basta (9 puntos); si no, se suman esclerodactilia, lesiones de pulpejos, telangiectasias, capilaroscopia anormal, HAP/EPI, Raynaud y anticuerpos (≥9).</li>
</ul>` },
        { h: 'Órganos afectados', html: `
<ul>
<li><b>Raynaud</b> (&gt;95 %): blanco → azul → rojo; capilaroscopia con megacapilares y zonas avasculares; úlceras y pérdida de pulpejos.</li>
<li>Digestivo: <b>esófago</b> (el órgano interno más común): ERGE, disfagia, esófago de Barrett; sobrecrecimiento bacteriano; estómago en sandía (GAVE).</li>
<li>Pulmón: <b>EPI</b> (NSIP; TCAR) y <b>HAP</b>: las principales causas de muerte. Tamizaje anual: PFR con DLCO y ecocardiograma.</li>
<li><b>Crisis renal</b>: HTA maligna súbita + LRA + microangiopatía; difusa temprana, anti-RNA pol III; precipitada por <b>prednisona &gt;15 mg/día</b>. Tratamiento: <b>IECA</b> (captopril) titulado aun con creatinina en ascenso; diálisis si es necesario.</li>
<li>Corazón: fibrosis miocárdica, arritmias, pericarditis.</li>
</ul>` },
        { h: 'Tratamiento de la esclerosis sistémica', html: `
<ul>
<li>Raynaud: abrigo, dejar de fumar, <b>nifedipino</b>; úlceras: iloprost IV, inhibidores de PDE-5, bosentán (prevención de nuevas úlceras).</li>
<li>Piel difusa: metotrexato o micofenolato; casos graves y tempranos: trasplante autólogo de progenitores.</li>
<li>EPI: <b>micofenolato</b> (o ciclofosfamida), <b>nintedanib</b> (antifibrótico), tocilizumab, rituximab.</li>
<li>HAP: terapia combinada inicial (ambrisentán + tadalafilo); epoprostenol si es grave.</li>
<li>Esófago: IBP, procinéticos. Evitar glucocorticoides en dosis altas.</li>
</ul>` },
        { h: 'Miopatías inflamatorias', html: `
<ul>
<li><b>Debilidad proximal simétrica</b> subaguda (escaleras, peinarse, levantarse de una silla), disfagia, CK y aldolasa altas.</li>
<li><b>Dermatomiositis</b>: heliotropo, <b>pápulas de Gottron</b>, signo del chal y de la V, manos de mecánico, calcinosis (niños), capilares periungueales alterados. Biopsia: <b>atrofia perifascicular</b>, CD4, depósito de complemento. Hay forma <b>amiopática</b>.</li>
<li><b>Polimiositis</b> (rara, diagnóstico de exclusión): sin piel; biopsia endomisial con <b>CD8</b> que invaden fibras.</li>
<li><b>Miopatía necrosante inmunomediada</b>: CK muy alta, anti-SRP o <b>anti-HMGCR</b> (estatinas).</li>
<li><b>Miositis por cuerpos de inclusión</b>: &gt;50 años, cuádriceps y flexores profundos de los dedos, asimétrica, vacuolas ribeteadas; no responde a esteroides.</li>
<li>Estudio: CK, aldolasa, EMG (miopático, irritabilidad), <b>RM</b> (edema, guía biopsia), <b>biopsia muscular</b>, anticuerpos, TCAR y PFR, ECG/eco.</li>
<li><b>Cáncer</b> (sobre todo en dermatomiositis del adulto, primeros 3 años): ovario, pulmón, páncreas, estómago, colon, linfoma; anti-TIF1-γ y anti-NXP2. TC tórax-abdomen-pelvis, mamografía, endoscopias y USG pélvico/CA-125 según edad y sexo.</li>
</ul>
<div class="tablewrap"><table class="mini">
<tr><th>Anticuerpo</th><th>Fenotipo</th></tr>
<tr><td><b>Anti-Jo-1</b> (antisintetasa)</td><td>EPI, manos de mecánico, artritis, fiebre, Raynaud</td></tr>
<tr><td>Anti-Mi-2</td><td>DM clásica, buen pronóstico</td></tr>
<tr><td><b>Anti-TIF1-γ</b>, anti-NXP2</td><td>Cáncer en adultos</td></tr>
<tr><td><b>Anti-MDA5</b></td><td>DM amiopática con EPI rápidamente progresiva, úlceras cutáneas</td></tr>
<tr><td>Anti-HMGCR, anti-SRP</td><td>Miopatía necrosante</td></tr>
</table></div>
<ul><li>Tratamiento: <b>prednisona 1 mg/kg</b> + ahorrador desde el inicio (<b>metotrexato</b> o azatioprina); IgIV (también en piel refractaria), rituximab; EPI: micofenolato, tacrolimus, ciclofosfamida. Fisioterapia. Hidroxicloroquina y fotoprotección para la piel.</li></ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Raynaud de años, esclerodactilia, telangiectasias y disnea con DLCO baja aislada → limitada con <b>HAP</b>; anticentrómero.</li>
<li>Esclerosis difusa con HTA súbita y LRA → <b>crisis renal</b> → captopril.</li>
<li>Anti-Scl-70 → <b>EPI</b>; tamizaje con TCAR y PFR.</li>
<li>Debilidad proximal, heliotropo y Gottron → <b>dermatomiositis</b> → busca cáncer.</li>
<li>Miositis + EPI + manos de mecánico → <b>anti-Jo-1</b> (antisintetasa).</li>
<li>Debilidad tras estatina que persiste al suspenderla, CK 9000 → <b>anti-HMGCR</b>.</li>
<li>Anciano con debilidad de cuádriceps y flexores de dedos que no responde a esteroide → <b>cuerpos de inclusión</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Centrómero-HAP · Scl-70-pulmón · RNA pol III-riñón', d: 'Crisis renal: IECA. Miositis: Jo-1 pulmón, TIF1-γ cáncer, MDA5 EPI rápida, HMGCR estatinas.' },
      pearl: 'La dermatomiositis del adulto obliga a buscar cáncer en los primeros años; tratar el cáncer mejora la miositis.',
      trap: 'Prednisona en dosis alta en esclerosis sistémica difusa precipita crisis renal; y la polimialgia reumática duele pero no debilita (CK normal).',
      guide: [
        'Criterios ACR/EULAR 2013 para esclerosis sistémica y EULAR/ACR 2017 para miopatías inflamatorias.',
        'EULAR 2023 (esclerosis sistémica): micofenolato, nintedanib o tocilizumab para EPI; combinación inicial para HAP; IECA en crisis renal.',
        'No encontré una guía de Reuma de tu rotación en Drive; si tu profesor tiene diapositivas, compártelas y ajusto los puntos.'
      ],
      refs: [
        'van den Hoogen F, et al. 2013 ACR/EULAR classification criteria for systemic sclerosis. Arthritis Rheum 2013.',
        'Del Galdo F, et al. EULAR recommendations for the treatment of systemic sclerosis: 2023 update. Ann Rheum Dis 2025.',
        'Lundberg IE, et al. 2017 EULAR/ACR classification criteria for idiopathic inflammatory myopathies. Ann Rheum Dis 2017.',
        'Lundberg IE, et al. Idiopathic inflammatory myopathies. Nat Rev Dis Primers 2021.'
      ]
    }
  },

  cards: [
    ['Anticentrómero', 'Esclerosis sistémica limitada (CREST): riesgo de HAP'],
    ['Anti-Scl-70 (topoisomerasa I)', 'Esclerosis difusa: enfermedad pulmonar intersticial'],
    ['Anti-RNA polimerasa III', 'Esclerosis difusa: crisis renal (y cáncer)'],
    ['Crisis renal esclerodérmica: tratamiento', 'IECA (captopril) titulado, aun si sube la creatinina'],
    ['Qué precipita la crisis renal', 'Prednisona >15 mg/día en esclerosis difusa temprana'],
    ['Órgano interno más afectado en esclerosis sistémica', 'Esófago (ERGE, disfagia)'],
    ['Primera causa de muerte en esclerosis sistémica', 'Pulmón: EPI e HAP'],
    ['CREST', 'Calcinosis, Raynaud, Esófago, eSclerodactilia, Telangiectasias'],
    ['Heliotropo y Gottron', 'Dermatomiositis'],
    ['Biopsia con atrofia perifascicular', 'Dermatomiositis'],
    ['Biopsia con CD8 que invaden fibras', 'Polimiositis'],
    ['Anti-Jo-1', 'Síndrome antisintetasa: EPI, manos de mecánico, artritis'],
    ['Anti-TIF1-γ', 'Dermatomiositis asociada a cáncer'],
    ['Anti-MDA5', 'DM amiopática con EPI rápidamente progresiva'],
    ['Anti-HMGCR', 'Miopatía necrosante por estatinas'],
    ['Debilidad de cuádriceps y flexores de dedos, >50 años, no responde a esteroide', 'Miositis por cuerpos de inclusión']
  ],

  questions: [
    q({ id: 'escleromio-01', dif: 1, stem: 'Mujer con Raynaud de 10 años, esclerodactilia, telangiectasias y calcinosis. ¿Anticuerpo más probable?', opts: ['Anti-Scl-70', 'Anticentrómero', 'Anti-Jo-1', 'Anti-DNAdc', 'Anti-CCP'], ans: 1,
      exp: 'Esclerosis sistémica limitada (CREST): anticentrómero.', why: ['Difusa con EPI.', '', 'Miositis antisintetasa.', 'LES.', 'AR.'], ref: 'ACR/EULAR 2013' }),
    q({ id: 'escleromio-02', dif: 2, stem: 'Paciente con esclerosis sistémica limitada y disnea progresiva; espirometría normal con DLCO muy baja. ¿Qué sospechas?', opts: ['EPI', 'Hipertensión arterial pulmonar', 'Asma', 'EPOC', 'Derrame'], ans: 1,
      exp: 'DLCO baja aislada con volúmenes normales en la forma limitada: HAP. Ecocardiograma y cateterismo derecho.', why: ['Daría patrón restrictivo.', '', 'No.', 'No.', 'No.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-03', dif: 2, stem: 'Esclerosis difusa de 1 año con PA 200/115, creatinina en ascenso y esquistocitos. ¿Tratamiento?', opts: ['Metilprednisolona', 'Captopril titulado', 'Plasmaféresis', 'Hidralazina sola', 'Furosemida'], ans: 1,
      exp: 'Crisis renal esclerodérmica: IECA de acción corta, aunque la creatinina suba.', why: ['La empeora.', '', 'No es el tratamiento.', 'No cambia el pronóstico.', 'No.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-04', dif: 2, stem: '¿Qué fármaco precipita crisis renal en esclerosis sistémica difusa?', opts: ['Nifedipino', 'Prednisona >15 mg/día', 'Micofenolato', 'Omeprazol', 'Captopril'], ans: 1,
      exp: 'Glucocorticoides en dosis altas.', why: ['Para Raynaud.', '', 'Para EPI.', 'Para ERGE.', 'Es el tratamiento.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-05', dif: 1, stem: '¿Cuál es el órgano interno más frecuentemente afectado en la esclerosis sistémica?', opts: ['Riñón', 'Esófago', 'Corazón', 'Hígado', 'Cerebro'], ans: 1,
      exp: 'Dismotilidad esofágica con ERGE y disfagia.', why: ['Crisis renal en minoría.', '', 'Menos común.', 'No.', 'No.'], ref: 'Firestein' }),
    q({ id: 'escleromio-06', dif: 2, stem: 'Esclerosis difusa con anti-Scl-70 y TCAR con vidrio despulido basal (NSIP). ¿Tratamiento?', opts: ['Prednisona 1 mg/kg', 'Micofenolato (± nintedanib)', 'Solo oxígeno', 'Bosentán', 'Azitromicina'], ans: 1,
      exp: 'EPI en esclerosis sistémica: micofenolato; nintedanib o tocilizumab como opciones.', why: ['Riesgo de crisis renal.', '', 'Insuficiente.', 'Para HAP/úlceras.', 'No.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-07', dif: 1, stem: 'Fármaco de primera línea para el fenómeno de Raynaud.', opts: ['Propranolol', 'Nifedipino', 'Sumatriptán', 'Ergotamina', 'Prednisona'], ans: 1,
      exp: 'Calcioantagonista dihidropiridínico. Evitar betabloqueadores y vasoconstrictores.', why: ['Empeora.', '', 'Vasoconstrictor.', 'Vasoconstrictor.', 'No.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-08', dif: 1, stem: 'Mujer con debilidad para subir escaleras, eritema violáceo palpebral y pápulas en nudillos. ¿Diagnóstico?', opts: ['Polimiositis', 'Dermatomiositis', 'LES', 'Miastenia gravis', 'Polimialgia reumática'], ans: 1,
      exp: 'Heliotropo + Gottron + debilidad proximal.', why: ['Sin piel.', '', 'No da Gottron.', 'Fatigable, ptosis.', 'Dolor sin debilidad.'], ref: 'EULAR/ACR 2017' }),
    q({ id: 'escleromio-09', dif: 2, stem: 'Hombre de 62 años con dermatomiositis recién diagnosticada. ¿Qué estudio es prioritario?', opts: ['Densitometría', 'Búsqueda de cáncer (TC de tórax, abdomen y pelvis y endoscopias)', 'HLA-B27', 'Ecocardiograma de estrés', 'Anti-CCP'], ans: 1,
      exp: 'La DM del adulto se asocia a cáncer, sobre todo en los primeros 3 años.', why: ['No prioritario.', '', 'No.', 'No.', 'No.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-10', dif: 2, stem: 'Miositis con EPI, artritis, fiebre y manos de mecánico. ¿Anticuerpo?', opts: ['Anti-Mi-2', 'Anti-Jo-1', 'Anti-TIF1-γ', 'Anti-HMGCR', 'Anti-Ro'], ans: 1,
      exp: 'Síndrome antisintetasa: anti-Jo-1.', why: ['DM clásica.', '', 'Cáncer.', 'Necrosante por estatinas.', 'Sjögren/LES.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-11', dif: 3, stem: 'Hombre con atorvastatina que desarrolla debilidad proximal y CK 9000 que persiste 3 meses tras suspenderla. ¿Anticuerpo?', opts: ['Anti-Jo-1', 'Anti-HMGCR', 'Anti-Mi-2', 'Anti-MDA5', 'Anticentrómero'], ans: 1,
      exp: 'Miopatía necrosante inmunomediada anti-HMGCR: requiere inmunosupresión.', why: ['No.', '', 'No.', 'No.', 'No.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-12', dif: 2, stem: 'Hallazgo de biopsia típico de dermatomiositis.', opts: ['CD8 invadiendo fibras sanas', 'Atrofia perifascicular', 'Vacuolas ribeteadas', 'Fibras rojas rasgadas', 'Granulomas'], ans: 1,
      exp: 'Daño microvascular mediado por complemento: atrofia perifascicular.', why: ['Polimiositis.', '', 'Cuerpos de inclusión.', 'Mitocondrial.', 'Sarcoidosis.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-13', dif: 2, stem: 'Hombre de 70 años con debilidad asimétrica de cuádriceps y flexores de los dedos que no mejoró con prednisona. ¿Diagnóstico?', opts: ['Polimiositis', 'Miositis por cuerpos de inclusión', 'Dermatomiositis', 'Polimialgia reumática', 'Hipotiroidismo'], ans: 1,
      exp: 'Típica: >50 años, cuádriceps y flexores profundos, asimétrica, refractaria a esteroides.', why: ['Simétrica proximal; responde.', '', 'Piel.', 'Sin debilidad.', 'No.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-14', dif: 2, stem: 'Mujer de 72 años con dolor y rigidez matutina de hombros y caderas, sin debilidad; CK normal y VSG 90. ¿Diagnóstico y tratamiento?', opts: ['Polimiositis; prednisona 1 mg/kg', 'Polimialgia reumática; prednisona 12.5–25 mg', 'Fibromialgia; duloxetina', 'AR; metotrexato', 'Hipotiroidismo'], ans: 1,
      exp: 'Polimialgia reumática: responde rápido a prednisona baja; preguntar por síntomas de arteritis de células gigantes.', why: ['CK normal, sin debilidad.', '', 'VSG normal en fibromialgia.', 'No.', 'No.'], ref: 'EULAR/ACR 2015' }),
    q({ id: 'escleromio-15', dif: 2, stem: 'Tratamiento inicial de la dermatomiositis sin cáncer.', opts: ['AINE', 'Prednisona 1 mg/kg + metotrexato o azatioprina', 'Solo fisioterapia', 'Colchicina', 'Hidroxicloroquina sola'], ans: 1,
      exp: 'Glucocorticoide en dosis alta con ahorrador desde el inicio.', why: ['Insuficiente.', '', 'Insuficiente.', 'No.', 'Solo para piel.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-16', dif: 3, stem: 'Dermatomiositis amiopática con úlceras en pliegues y disnea que empeora en semanas. ¿Anticuerpo?', opts: ['Anti-Mi-2', 'Anti-MDA5', 'Anti-Jo-1', 'Anti-TIF1-γ', 'Anti-SRP'], ans: 1,
      exp: 'Anti-MDA5: EPI rápidamente progresiva con alta mortalidad; tratamiento combinado agresivo.', why: ['Buen pronóstico.', '', 'EPI crónica.', 'Cáncer.', 'Necrosante.'], ref: 'Lundberg 2021' })
  ],

  cases: [
    { id: 'g-escleromio', topic: 'escleromio', subj: 'reuma',
      title: 'La presión que se disparó', place: 'Urgencias',
      patient: { name: 'Sra. Rocío', age: 46, sex: 'M', skin: '#E2B08A', hair: '#3A2A1E', gown: '#C6E84A' },
      intro: 'Esclerosis sistémica difusa de 1 año (anti-RNA pol III). Le dieron prednisona 40 mg hace 10 días por artralgias. Hoy cefalea intensa y visión borrosa.',
      extra: { label: 'Cr', unit: 'mg/dL' },
      start: { FC: 98, PAS: 208, PAD: 118, SpO2: 96, FR: 18, X: 2.4 },
      nodes: [
        { tag: 'Llegada', ecg: 'normal',
          text: 'Creatinina basal 0.8. Esquistocitos en el frotis; plaquetas 110 000.',
          q: '¿Qué es?',
          A: { t: 'Crisis renal esclerodérmica', ok: true, res: 'Diagnóstico correcto.' },
          B: { t: 'Púrpura trombocitopénica trombótica', ok: false, res: 'Lo tratarías con recambio, que no corrige la causa y retrasa el IECA.' },
          why: 'Difusa temprana + anti-RNA pol III + esteroide alto + HTA maligna con LRA y microangiopatía.' },
        { tag: 'Tratamiento', ecg: 'normal',
          text: 'PA 208/118.',
          q: '¿Qué das?',
          A: { t: 'Captopril 6.25–12.5 mg y titular cada 4–8 h', ok: true, res: 'En 48 h la PA baja a 140/86.', vit: { PAS: 140, PAD: 86 } },
          B: { t: 'Nitroprusiato IV para bajar 25% la PA en la primera hora', ok: false, res: 'La PA baja pero la función renal sigue empeorando.', vit: { X: 3.6 } },
          why: 'El IECA es el tratamiento de la crisis renal.' },
        { tag: 'Día 3', ecg: 'normal', vit: { X: 2.9 },
          text: 'La creatinina subió de 2.4 a 2.9 con el captopril.',
          q: '¿Suspendes el IECA?',
          A: { t: 'Sí: cambiarlo por nifedipino hasta que baje la creatinina', ok: false, res: 'Sin IECA la crisis renal progresa: creatinina 4.1 y requiere diálisis.', vit: { PAS: 196 } },
          B: { t: 'No: titular el captopril y dializar si hace falta', ok: true, res: 'A las 3 semanas la creatinina baja a 1.6.', vit: { X: 1.6 } },
          why: 'En la crisis renal el IECA se mantiene aunque suba la creatinina.' },
        { tag: 'Egreso', ecg: 'normal', vit: { FC: 80, PAS: 128, PAD: 78, X: 1.4 },
          text: 'Sigue con artralgias.',
          q: '¿Qué haces con la prednisona?',
          A: { t: 'Bajarla a ≤10 mg/día y agregar metotrexato para la artritis', ok: true, res: 'Sin nueva crisis.' },
          B: { t: 'Bajarla a 30 mg/día hasta que ceda la artritis', ok: false, res: 'Riesgo de nueva crisis renal.' },
          why: 'En difusa, prednisona ≤10–15 mg/día.' }
      ] }
  ],

  algos: {
    escleroalgo: {
      title: 'Esclerosis y miositis: ¿qué anticuerpo, qué buscar?', topics: ['escleromio'], start: 'tipo',
      nodes: {
        tipo: { q: '¿Qué predomina?', opts: [{ t: 'Raynaud y piel engrosada', go: 'piel' }, { t: 'Debilidad proximal con CK alta', go: 'mio' }, { t: 'Dolor de cinturas sin debilidad, CK normal, VSG alta', go: 'pmr' }] },
        piel: { q: 'Extensión de la piel y anticuerpo:', opts: [{ t: 'Distal; anticentrómero', go: 'lim' }, { t: 'Proximal/tronco; anti-Scl-70', go: 'dif' }, { t: 'Proximal con HTA súbita y LRA', go: 'crisis' }] },
        mio: { q: '¿Hay lesiones en piel (heliotropo, Gottron)?', opts: [{ t: 'Sí', go: 'dm' }, { t: 'No; EPI y manos de mecánico', go: 'jo' }, { t: 'No; tras estatina, CK muy alta', go: 'hmgcr' }] },
        lim: { end: 'Limitada: tamizar HAP', d: 'Eco y PFR con DLCO anual. Nifedipino para Raynaud.' },
        dif: { end: 'Difusa: buscar EPI', d: 'TCAR y PFR. Micofenolato ± nintedanib. Evita prednisona >15 mg.' },
        crisis: { end: 'Crisis renal: captopril', d: 'Titular aunque suba la creatinina.' },
        dm: { end: 'Dermatomiositis: busca cáncer', d: 'TC tórax-abdomen-pelvis, endoscopias según edad. Prednisona + metotrexato.' },
        jo: { end: 'Síndrome antisintetasa (anti-Jo-1)', d: 'TCAR; prednisona + micofenolato o tacrolimus.' },
        hmgcr: { end: 'Miopatía necrosante anti-HMGCR', d: 'Suspender la estatina e inmunosuprimir (esteroide, IgIV).' },
        pmr: { end: 'Polimialgia reumática', d: 'Prednisona 12.5–25 mg; pregunta por cefalea y claudicación mandibular (arteritis).' }
      },
      cases: [
        { t: 'Sra. Elena, 46 años, con piel dura en tronco.', data: [['Anticuerpo', 'Anti-Scl-70'], ['PA', '128/78']], path: { tipo: 0, piel: 1 }, end: 'dif' },
        { t: 'Mujer de 60 años con Raynaud de 15 años, telangiectasias y disnea.', data: [['Anticuerpo', 'Anticentrómero'], ['Piel', 'Solo dedos y cara']], path: { tipo: 0, piel: 0 }, end: 'lim' },
        { t: 'Don Armando, 58 años, con debilidad y Gottron.', data: [['CK', '4800'], ['Piel', 'Heliotropo y Gottron']], path: { tipo: 1, mio: 0 }, end: 'dm' },
        { t: 'Mujer de 45 años con debilidad, artritis, fiebre y tos seca.', data: [['CK', '2100'], ['Manos', 'Fisuras en pulpejos'], ['TCAR', 'NSIP']], path: { tipo: 1, mio: 1 }, end: 'jo' },
        { t: 'Mujer de 74 años con rigidez de hombros y caderas.', data: [['Fuerza', 'Normal'], ['CK', 'Normal'], ['VSG', '88']], path: { tipo: 2 }, end: 'pmr' }
      ]
    }
  }
};
