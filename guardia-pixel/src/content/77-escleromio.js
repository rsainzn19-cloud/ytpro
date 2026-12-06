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
            say: 'Semana nueve de Reumatología: la esclerosis sistémica y las miopatías inflamatorias, dermatomiositis y polimiositis. Son raras, pero el examen las pregunta por patrones: qué anticuerpo va con qué complicación, y qué no puedes dejar de buscar.' },
          { v: { k: 'case', t: 'Dedos blancos y piel dura', p: { name: 'Sra. Elena', age: 46, sex: 'M', skin: '#E2B08A', hair: '#3A2A1E', gown: '#C6E84A' }, text: 'Dos años con dedos que se ponen blancos, luego morados y rojos con el frío. Hace 6 meses la piel de manos, antebrazos y tórax se endureció. Agruras y disnea al subir escaleras.', vit: { PA: '128/78', SpO2: '93%', Cr: '0.8' } },
            say: 'La señora Elena tiene cuarenta y seis años. Desde hace dos años sus dedos se ponen blancos, luego morados y después rojos con el frío. Hace seis meses se le endureció la piel de manos, antebrazos y tórax. Tiene agruras y se ahoga al subir escaleras.' },
          { v: { k: 'mech', t: 'Tres procesos: vasos, autoinmunidad y fibrosis',
              nodes: [{ id: 'end', l: 'Endotelio', ic: 'vessel', st: 'bad', at: [0, 0] }, { id: 'ray', l: 'Raynaud', ic: 'o2', st: 'down', at: [0, 1] },
                { id: 'inm', l: 'Autoinmunidad', ic: 'antibody', st: 'up', at: [1, 0] }, { id: 'fib', l: 'Fibroblasto', ic: 'cell', st: 'up', at: [2, 0] },
                { id: 'pie', l: 'Piel dura', ic: 'plaque', st: 'bad', at: [2, 1] }, { id: 'org', l: 'Esóf. y pulmón', ic: 'lung', st: 'bad', at: [1, 1] }],
              links: [['end', 'ray'], ['end', 'inm'], ['inm', 'fib'], ['fib', 'pie'], ['fib', 'org']],
              beats: ['end', 'ray', 'inm', 'fib', ['pie', 'org']] },
            say: 'Todo empieza con un daño del endotelio, el forro interno de los vasos pequeños. Esos vasos se engruesan, se cierran y se espasman con el frío: por eso el Raynaud de Elena llegó años antes que lo demás. El daño atrae linfocitos que fabrican anticuerpos específicos, como el anticentrómero o el anti Scl setenta. Las señales de esa inflamación despiertan a los fibroblastos, que fabrican colágeno de más. Ese colágeno endurece la piel de manos y tórax, y también el esófago y el pulmón: de ahí sus agruras y su falta de aire.' },
          { v: { k: 'vs', a: 'Limitada', b: 'Difusa', rows: [['Piel', 'Distal a codos y rodillas, cara', 'Proximal: tronco y brazos'], ['Evolución', 'Lenta, años de Raynaud antes', 'Rápida'], ['Anticuerpo', 'Anticentrómero', 'Anti-Scl-70 (topoisomerasa I), anti-RNA pol III'], ['Complicación típica', 'Hipertensión arterial pulmonar', 'Enfermedad pulmonar intersticial, crisis renal'], ['CREST', 'Sí', '—']] },
            say: 'Hay dos formas. La limitada afecta la piel distal a codos y rodillas y la cara, avanza lento tras años de Raynaud, tiene anticentrómero y su complicación típica es la hipertensión arterial pulmonar. Incluye el antiguo CREST: calcinosis, Raynaud, esófago, esclerodactilia y telangiectasias. La difusa afecta el tronco y la parte proximal de los brazos, avanza rápido, tiene anti Scl setenta o anti RNA polimerasa tres, y da enfermedad pulmonar intersticial y crisis renal.' }
        ] },
        { ch: 'Órganos y complicaciones', sc: [
          { v: { k: 'list', t: 'Clínica', items: ['Raynaud: casi en todos, primero', 'Esclerodactilia, boca pequeña', 'Esófago: el órgano interno más común', 'EPI y HAP: primera causa de muerte', 'Capilaroscopia: megacapilares'] },
            say: 'El Raynaud aparece en casi todos y suele ser lo primero. Luego esclerodactilia, úlceras digitales y piel tirante en la cara con boca pequeña. El órgano interno más afectado es el esófago. La primera causa de muerte es el pulmón: enfermedad intersticial e hipertensión pulmonar. Y la capilaroscopia muestra capilares gigantes y zonas sin capilares.' },
          { v: { k: 'predict', q: 'En la acalasia el esfínter esofágico inferior no se abre. ¿Y en la esclerosis sistémica?', opts: ['Cerrado y apretado', 'Abierto y sin tono'], a: 1,
              then: { k: 'organ', t: 'El esófago sin músculo', scale: 0, ids: ['esophagus', 'main-bronchi'], ls: ['Esófago distal: sin tono', 'Bronquios: aspiración'], at: [0, 1, 3] } },
            say: 'Predice. En la acalasia, el esfínter de abajo del esófago no se abre. En la esclerosis sistémica, ¿cómo queda?',
            exp: 'Abierto y sin tono, al revés que en la acalasia. El músculo liso de los dos tercios de abajo del esófago se atrofia y se llena de fibrosis. Sin músculo no hay peristalsis, y el esfínter ya no cierra. El ácido sube libre, causa las agruras de Elena, y puede aspirarse a los bronquios y empeorar el pulmón.' },
          { v: { k: 'organ', t: 'Dónde se cierran los vasos', scale: 2, stage: 1, ids: ['ulnar-arteries', 'pulmonary-arteries', 'renal-arteries'],
              ls: ['Arterias a la mano: Raynaud', 'Pulmón: HAP (limitada)', 'Riñón: crisis (difusa)'], at: [0, 1, 2, 4] },
            say: 'Mira dónde se cierran los vasos pequeños. En las manos, las arterias se espasman con el frío sobre una pared ya engrosada: Raynaud, úlceras y pérdida de pulpejos. En el pulmón, las arteriolas se engruesan y se cierran: hipertensión arterial pulmonar, típica de la limitada con anticentrómero. La pista es una difusión de monóxido de carbono baja con espirometría casi normal, y se busca con ecocardiograma cada año. En el riñón se cierran las arterias pequeñas de adentro: la crisis renal de la difusa temprana.' },
          { v: { k: 'quiz', q: 'Esclerosis difusa con anti-RNA pol III: cefalea, PA 210/120, creatinina de 0.9 a 2.4 y esquistocitos. ¿Tratamiento?', opts: ['Pulsos de metilprednisolona', 'Captopril titulado', 'Nifedipino oral', 'Plasmaféresis'], a: 1 },
            say: 'Pausa. Paciente con esclerosis difusa y anti RNA polimerasa tres, con cefalea, presión de doscientos diez sobre ciento veinte, creatinina que sube de cero punto nueve a dos punto cuatro y esquistocitos. ¿Qué das?',
            exp: 'Captopril titulado. Es crisis renal esclerodérmica: el IECA es el único tratamiento que cambió su pronóstico, y se sigue aunque la creatinina suba al inicio. Los esteroides la empeoran.' },
          { v: { k: 'mech', t: 'Crisis renal: el círculo de la renina',
              nodes: [{ id: 'art', l: 'Arteriolas', ic: 'vessel', st: 'bad', at: [0, 0] }, { id: 'ren', l: 'Renina', ic: 'kidney', st: 'up', at: [1, 0] }, { id: 'ang', l: 'Angiotensina 2', ic: 'hormone', st: 'up', at: [2, 0] },
                { id: 'hta', l: 'HTA maligna', ic: 'gauge', st: 'up', at: [2, 1] }, { id: 'cr', l: 'Creatinina', ic: 'kidney', st: 'up', at: [1, 1] }, { id: 'esq', l: 'Esquistocitos', ic: 'rbc', st: 'bad', at: [0, 1] }],
              links: [['art', 'ren'], ['ren', 'ang'], ['ang', 'hta'], ['hta', 'cr'], ['art', 'esq']],
              beats: ['art', 'ren', 'ang', 'hta', 'cr', 'esq'],
              block: { at: 'ren>ang', by: 'Captopril (IECA)', ic: 'pill' }, at: [0, 2, 3, 4, 5, 6, 7] },
            say: 'Por qué el captopril. En la difusa temprana se cierran las arteriolas de dentro del riñón. El riñón siente que le llega poca sangre y suelta renina en cantidades enormes. La renina produce angiotensina dos, que aprieta todas las arterias del cuerpo. La presión se dispara: hipertensión maligna con cefalea, que lastima aún más las arteriolas. El riñón, con menos flujo, falla rápido y la creatinina sube en días. Y los glóbulos rojos se rompen al pasar por esas arteriolas estrechas: anemia hemolítica con esquistocitos. El captopril frena la formación de angiotensina dos y corta el círculo; antes de los IECA, era mortal.' },
          { v: { k: 'range', t: 'Prednisona en esclerosis difusa', unit: 'mg/día', min: 0, max: 60,
              bands: [[5, 'Mínima', 'ok'], [15, 'Baja: vigila PA', 'warn'], [60, 'Riesgo de crisis', 'bad']],
              stops: [2, 10, 40, 4], at: [0, 2, 3, 4] },
            say: 'La prednisona también puede provocar la crisis renal, y la dosis importa. Con cinco miligramos o menos al día, el riesgo es el más bajo. Hasta quince miligramos se puede usar, pero tomando la presión con frecuencia. Más de quince miligramos al día, sobre todo en la difusa temprana, puede precipitar la crisis renal. Por eso, si Elena necesita esteroide, recibe la dosis mínima y se mide la presión en casa.' },
          { v: { k: 'tip', kind: 'trap', t: 'En esclerosis sistémica difusa evita prednisona mayor de 15 mg/día: precipita crisis renal. Y en la crisis renal, IECA, no otro antihipertensivo.' },
            say: 'Trampa: prednisona alta en la difusa, o tratar la crisis renal con cualquier antihipertensivo. Lo que la corta es el IECA.' },
          { v: { k: 'vs', tab: 1, t: 'Esclerosis sistémica: se trata por órgano', rows: [['Raynaud', 'Nifedipino; iloprost o sildenafil si hay úlceras', 'Evitar frío y tabaco'], ['EPI', 'Micofenolato; nintedanib; tocilizumab', 'Ciclofosfamida'], ['HAP', 'Ambrisentán + tadalafilo', 'Eco anual de tamizaje'], ['Esófago', 'IBP, procinéticos', '—'], ['Piel difusa', 'Metotrexato o micofenolato', 'Trasplante autólogo en graves']] },
            say: 'El resto se trata por órgano: Raynaud con abrigo, sin tabaco y con nifedipino, que abre las arterias; iloprost o sildenafil si hay úlceras. Enfermedad intersticial con micofenolato, nintedanib o tocilizumab. Hipertensión pulmonar con ambrisentán y tadalafilo juntos. El esófago, con inhibidores de bomba y procinéticos. Y la piel difusa con metotrexato o micofenolato.' }
        ] },
        { ch: 'Miopatías inflamatorias', sc: [
          { v: { k: 'case', t: 'No puede peinarse', p: { name: 'Don Armando', age: 58, sex: 'H', skin: '#C98B62', hair: '#7A6A5A', gown: '#C6E84A' }, text: 'Dos meses con debilidad para subir escaleras y peinarse. Eritema violáceo en párpados y pápulas en nudillos. Bajó 7 kg. Fumador.', vit: { CK: '4800', Aldolasa: 'Alta' } },
            say: 'Don Armando tiene cincuenta y ocho años y fuma. Desde hace dos meses le cuesta subir escaleras y levantar los brazos para peinarse. Tiene un eritema violáceo en los párpados y pápulas rojizas sobre los nudillos. Bajó siete kilos. Su CK es de cuatro mil ochocientos.' },
          { v: { k: 'mech', t: 'Dermatomiositis: el ataque empieza en los capilares',
              nodes: [{ id: 'ac', l: 'Anticuerpos', ic: 'antibody', st: 'up', at: [0, 0] }, { id: 'com', l: 'Complemento', ic: 'immune', st: 'up', at: [1, 0] }, { id: 'cap', l: 'Capilares', ic: 'vessel', st: 'down', at: [2, 0] },
                { id: 'per', l: 'Atrofia perif.', ic: 'cell', st: 'bad', at: [2, 1] }, { id: 'ck', l: 'CK alta', ic: 'enzyme', st: 'up', at: [1, 1] }, { id: 'deb', l: 'Debilidad', ic: 'muscle', st: 'bad', at: [2, 2] }],
              links: [['ac', 'com'], ['com', 'cap'], ['cap', 'per'], ['per', 'ck'], ['per', 'deb']],
              beats: ['ac', 'com', 'cap', 'per', 'ck', 'deb'] },
            say: 'En la dermatomiositis el ataque empieza en los vasos: los anticuerpos marcan los capilares del músculo. Sobre ellos se deposita el complemento, que perfora y destruye esos capilares. El músculo se queda con menos capilares y le llega menos sangre. Sufren más las fibras de la orilla de cada fascículo: es la atrofia perifascicular de la biopsia. Las fibras dañadas sueltan su contenido a la sangre: por eso la CK de don Armando está en cuatro mil ochocientos. Y fallan los músculos grandes de hombros y cadera: no puede peinarse ni subir escaleras. En la polimiositis, en cambio, los vasos se respetan: los linfocitos CD ocho invaden directamente la fibra.' },
          { v: { k: 'vs', a: 'Dermatomiositis', b: 'Polimiositis', rows: [['Piel', 'Heliotropo, Gottron, chal, manos de mecánico', 'No'], ['Debilidad', 'Proximal simétrica', 'Proximal simétrica'], ['Biopsia', 'Inflamación perifascicular, CD4, complemento', 'Endomisial, CD8 invade fibras'], ['Cáncer asociado', 'Sí, sobre todo en mayores', 'Menos']] },
            say: 'Ambas dan debilidad proximal simétrica, con CK alta. La dermatomiositis además da piel: heliotropo violáceo en párpados, pápulas de Gottron en los nudillos, eritema en V del escote y en chal, y manos de mecánico. La polimiositis no tiene piel, es rara y se diagnostica por exclusión. Y la dermatomiositis del adulto se asocia a cáncer, sobre todo de ovario, pulmón, páncreas, estómago y colon.' },
          { v: { k: 'flow', t: 'Diagnóstico', steps: ['CK y aldolasa altas', 'EMG: patrón miopático', 'RM: edema muscular, guía la biopsia', 'Biopsia muscular', 'Anticuerpos específicos de miositis'] },
            say: 'El diagnóstico: CK y aldolasa altas, electromiografía con patrón miopático, resonancia que muestra edema muscular y guía la biopsia, biopsia muscular y anticuerpos específicos de miositis.' },
          { v: { k: 'vs', tab: 1, t: 'Miositis: el anticuerpo predice el cuadro', rows: [['Anti-Jo-1 (antisintetasa)', 'EPI, manos de mecánico, artritis, fiebre, Raynaud', '—'], ['Anti-Mi-2', 'Dermato clásica, buen pronóstico', '—'], ['Anti-TIF1 gamma', 'Cáncer en el adulto', '—'], ['Anti-MDA5', 'EPI rápidamente progresiva, amiopática', '—'], ['Anti-HMGCR', 'Miopatía necrosante por estatinas', '—']] },
            say: 'Los anticuerpos predicen el fenotipo. Anti Jo uno es el síndrome antisintetasa: enfermedad intersticial, manos de mecánico, artritis, fiebre y Raynaud. Anti Mi dos, dermatomiositis clásica con buen pronóstico. Anti TIF uno gamma, cáncer en el adulto. Anti MDA cinco, enfermedad pulmonar rápidamente progresiva con poca o ninguna debilidad. Y anti HMGCR, miopatía necrosante por estatinas, que no mejora al suspenderlas.' },
          { v: { k: 'quiz', q: 'Don Armando: dermatomiositis con anti-TIF1-γ. ¿Qué es obligatorio buscar?', opts: ['Hepatitis C crónica', 'Un cáncer oculto', 'Hipotiroidismo', 'Tuberculosis latente'], a: 1 },
            say: 'Pausa. Don Armando tiene dermatomiositis con anti TIF uno gamma, es fumador y bajó de peso. ¿Qué es obligatorio buscar?',
            exp: 'Cáncer: tomografía de tórax, abdomen y pelvis, colonoscopia y endoscopia según la edad, y en mujeres, ultrasonido pélvico y CA ciento veinticinco. El riesgo es mayor en los primeros tres años del diagnóstico.' }
        ] },
        { ch: 'Tratamiento y diferenciales', sc: [
          { v: { k: 'list', t: 'Tratamiento de la miositis', items: ['Prednisona 1 mg/kg', '+ ahorrador desde el inicio: metotrexato o azatioprina', 'Refractaria: IgIV, rituximab', 'EPI: micofenolato, tacrolimus', 'Fotoprotección; hidroxicloroquina en piel'] },
            say: 'La miositis se trata con prednisona a un miligramo por kilo, con un ahorrador de esteroide desde el inicio, como metotrexato o azatioprina. Si es refractaria, inmunoglobulina intravenosa o rituximab. La enfermedad intersticial, con micofenolato o tacrolimus. Y la piel, con fotoprotección.' },
          { v: { k: 'vs', tab: 1, t: 'Lo que se confunde con miositis', rows: [['Miositis por cuerpos de inclusión', 'Mayor de 50, cuádriceps y flexores de dedos, asimétrica', 'No responde a esteroide'], ['Hipotiroidismo', 'CK alta, TSH alta', '—'], ['Estatinas', 'Mialgias; anti-HMGCR si persiste', '—'], ['Polimialgia reumática', 'Dolor, no debilidad; CK normal, VSG alta', 'Responde a prednisona baja']] },
            say: 'Diferenciales: la miositis por cuerpos de inclusión, en mayores de cincuenta, afecta cuádriceps y flexores de los dedos de forma asimétrica y no responde a esteroides. El hipotiroidismo sube la CK. Las estatinas dan mialgias; si la debilidad persiste al suspenderlas, busca anti HMGCR. Y la polimialgia reumática se confunde mucho con la miositis.' },
          { v: { k: 'predict', q: 'Mujer de 72 años: dolor y rigidez de hombros y caderas, VSG 80. ¿Cómo esperas su CK?', opts: ['Muy alta', 'Normal'], a: 1,
              then: { k: 'tip', kind: 'pearl', t: 'Debilidad proximal sin dolor con CK alta = miopatía. Dolor de cinturas sin debilidad con CK normal y VSG alta = polimialgia reumática.' } },
            say: 'Predice. Mujer de setenta y dos años con dolor y rigidez de hombros y caderas, y sedimentación de ochenta. ¿Cómo esperas su CK?',
            exp: 'Normal. En la polimialgia la inflamación está en las bolsas y sinoviales alrededor de hombros y caderas, no en la fibra muscular. Sin fibras rotas la CK no sube, y la fuerza se conserva aunque el dolor limite. En la miositis es al revés: la fibra se rompe, hay CK alta y debilidad sin tanto dolor.' }
        ] },
        { ch: 'Cierre de los casos', sc: [
          { v: { k: 'predict', q: 'La TC de don Armando muestra un cáncer de pulmón y se lo tratan. ¿Qué le pasa a su miositis?', opts: ['Mejora', 'Empeora', 'No cambia'], a: 0,
              then: { k: 'mech', t: 'Miositis paraneoplásica: anti-TIF1-γ',
                nodes: [{ id: 'tum', l: 'Cáncer pulmón', ic: 'lung', st: 'bad', at: [0, 0] }, { id: 'ant', l: 'TIF1-γ tumoral', ic: 'dna', at: [1, 0] },
                  { id: 'ac', l: 'Anti-TIF1-γ', ic: 'antibody', st: 'up', at: [2, 0] }, { id: 'mus', l: 'Músculo y piel', ic: 'muscle', st: 'bad', at: [2, 1] }],
                links: [['tum', 'ant'], ['ant', 'ac'], ['ac', 'mus']],
                beats: ['tum', 'ant', 'ac', 'mus'],
                block: { at: 'tum', by: 'Tratar el cáncer', ic: 'scalpel' } } },
            say: 'Predice. La tomografía de don Armando muestra un cáncer de pulmón, y se lo tratan. ¿Qué le pasa a su miositis?',
            exp: 'Mejora: su miositis es una reacción contra el tumor. Las células del cáncer llevan TIF uno gamma, a veces alterado, una proteína que también está en el músculo y la piel. El sistema inmune la reconoce en el tumor y fabrica anticuerpos anti TIF uno gamma. Esa respuesta, dirigida al tumor, también daña el músculo y la piel. Si se trata el cáncer, se apaga el estímulo y la miositis mejora.' },
          { v: { k: 'list', t: 'Sra. Elena y don Armando', items: ['Elena: difusa, anti-Scl-70; TC con EPI', 'Elena: micofenolato, nifedipino, IBP; sin prednisona alta', 'Armando: biopsia perifascicular, anti-TIF1-γ', 'Armando: TC muestra cáncer de pulmón', 'Armando: tratar el cáncer + prednisona y metotrexato'] },
            say: 'La señora Elena tiene esclerosis sistémica difusa con anti Scl setenta, y la tomografía muestra enfermedad intersticial: recibe micofenolato, nifedipino e inhibidor de bomba, sin prednisona alta, y ecocardiograma cada año. Don Armando tiene dermatomiositis con anti TIF uno gamma y cáncer de pulmón: se trata el cáncer, junto con prednisona y metotrexato.' },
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
<li>HAP: terapia combinada inicial (ambrisentán + tadalafilo), salvo comorbilidad cardiopulmonar (por ejemplo, DLCO &lt;45 %), en la que se empieza con uno (ESC/ERS 2022); epoprostenol si es grave.</li>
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
    ['Anti-TIF1 gamma', 'Dermatomiositis asociada a cáncer'],
    ['Anti-MDA5', 'DM amiopática con EPI rápidamente progresiva'],
    ['Anti-HMGCR', 'Miopatía necrosante por estatinas'],
    ['Debilidad de cuádriceps y flexores de dedos, >50 años, no responde a esteroide', 'Miositis por cuerpos de inclusión']
  ],

  questions: [
    q({ id: 'escleromio-01', dif: 1, stem: 'Mujer con Raynaud de 10 años, esclerodactilia, telangiectasias y calcinosis. ¿Anticuerpo más probable?', opts: ['Anti-Scl-70', 'Anticentrómero', 'Anti-RNA polimerasa III', 'Anti-U1-RNP', 'Anti-Jo-1'], ans: 1,
      exp: 'Raynaud de larga evolución con esclerodactilia, telangiectasias y calcinosis es esclerosis sistémica limitada (CREST); su anticuerpo típico es el anticentrómero, que se asocia a hipertensión arterial pulmonar.', why: ['Marca la esclerosis sistémica difusa con enfermedad pulmonar intersticial, no el CREST de evolución lenta con calcinosis.', '', 'Se asocia a esclerosis difusa de progresión rápida y crisis renal, no a la forma limitada.', 'Define la enfermedad mixta del tejido conectivo, con manos hinchadas y miositis, no el CREST clásico.', 'Es el anticuerpo del síndrome antisintetasa con miositis y EPI, no de la esclerosis sistémica limitada.'], ref: 'ACR/EULAR 2013' }),
    q({ id: 'escleromio-02', dif: 2, stem: 'Paciente con esclerosis sistémica limitada y disnea progresiva; espirometría normal con DLCO muy baja. ¿Qué sospechas?', opts: ['Enfermedad pulmonar intersticial', 'Hipertensión arterial pulmonar', 'Asma de inicio tardío', 'Restricción por piel torácica engrosada', 'Derrame pleural bilateral'], ans: 1,
      exp: 'DLCO baja aislada con volúmenes normales en la forma limitada: HAP. Ecocardiograma y cateterismo derecho.', why: ['La EPI suele bajar la CVF junto con la DLCO; una DLCO muy baja con volúmenes normales orienta a HAP.', '', 'El asma produce obstrucción reversible en la espirometría y no explica una DLCO muy baja.', 'La piel engrosada del tórax da restricción extrapulmonar, propia de la forma difusa, con espirometría alterada.', 'Un derrame bilateral reduce los volúmenes y daría restricción, no una espirometría normal con DLCO baja aislada.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-03', dif: 2, stem: 'Esclerosis difusa de 1 año con PA 200/115, creatinina en ascenso y esquistocitos. ¿Tratamiento?', opts: ['Metilprednisolona en bolos', 'Captopril titulado', 'Plasmaféresis', 'Nitroprusiato en infusión', 'Nifedipino oral'], ans: 1,
      exp: 'Esclerosis difusa temprana con HTA maligna, creatinina en ascenso y esquistocitos es crisis renal esclerodérmica: IECA de acción corta (captopril) titulado, aunque la creatinina suba al inicio.', why: ['Los glucocorticoides en dosis alta precipitan y empeoran la crisis renal esclerodérmica.', '', 'Es el tratamiento de la PTT; aquí la microangiopatía es renal por esclerosis y responde al IECA.', 'Baja la presión pero no bloquea la vía renina-angiotensina, que es lo que cambia el pronóstico de la crisis renal.', 'Los calcioantagonistas se agregan si el IECA a dosis máxima no controla la presión, pero no lo sustituyen.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-04', dif: 2, stem: '¿Qué fármaco precipita crisis renal en esclerosis sistémica difusa?', opts: ['Nifedipino 30 mg/día', 'Prednisona >15 mg/día', 'Micofenolato 2 g/día', 'Ciclofosfamida IV 500 mg/m²', 'Captopril 12.5 mg c/8 h'], ans: 1,
      exp: 'Los glucocorticoides en dosis alta (prednisona >15 mg/día), sobre todo en la esclerosis difusa temprana con anti-RNA pol III, precipitan la crisis renal; si se necesitan, usar la dosis mínima y vigilar la presión.', why: ['Es el vasodilatador de primera línea para el Raynaud y no precipita la crisis renal.', '', 'Es el inmunosupresor de elección para la EPI de la esclerosis sistémica y no se relaciona con crisis renal.', 'Es una alternativa para EPI grave; su toxicidad es medular y vesical, no la crisis renal.', 'Es el tratamiento de la crisis renal, no su desencadenante; se titula aunque suba la creatinina.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-05', dif: 1, stem: '¿Cuál es el órgano interno más frecuentemente afectado en la esclerosis sistémica?', opts: ['Riñón', 'Esófago', 'Pulmón', 'Miocardio', 'Intestino delgado'], ans: 1,
      exp: 'El tubo digestivo se afecta en hasta 90 % de los pacientes con esclerosis sistémica y el esófago es el sitio más frecuente: dismotilidad con ERGE y disfagia.', why: ['La crisis renal afecta a una minoría, sobre todo en la forma difusa temprana con anti-RNA pol III.', '', 'La EPI es la principal causa de muerte, pero es menos frecuente que la dismotilidad esofágica.', 'La fibrosis miocárdica suele ser subclínica y es mucho menos frecuente que la afección esofágica.', 'Puede dar seudoobstrucción y sobrecrecimiento bacteriano, pero se afecta con menos frecuencia que el esófago.'], ref: 'Firestein' }),
    q({ id: 'escleromio-06', dif: 2, stem: 'Esclerosis difusa con anti-Scl-70 y TCAR con vidrio despulido basal (NSIP). ¿Tratamiento?', opts: ['Prednisona 1 mg/kg (± azatioprina)', 'Micofenolato (± nintedanib)', 'Pirfenidona (± oxígeno)', 'Bosentán (± sildenafil)', 'Metotrexato (± hidroxicloroquina)'], ans: 1,
      exp: 'En la EPI de la esclerosis sistémica (anti-Scl-70, patrón NSIP) el inmunosupresor de elección es micofenolato; nintedanib o tocilizumab se agregan o son alternativas (EULAR 2023).', why: ['Los esteroides en dosis alta no frenan la EPI esclerodérmica y en la forma difusa precipitan crisis renal.', '', 'Es un antifibrótico de la fibrosis pulmonar idiopática; en la EPI esclerodérmica el antifibrótico aprobado es nintedanib.', 'Son vasodilatadores para hipertensión pulmonar y úlceras digitales; no tratan la inflamación intersticial.', 'El metotrexato se usa para la piel y la artritis de la esclerosis sistémica, no para la EPI.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-07', dif: 1, stem: 'Fármaco de primera línea para el fenómeno de Raynaud.', opts: ['Propranolol', 'Nifedipino', 'Sumatriptán', 'Bosentán', 'Iloprost intravenoso'], ans: 1,
      exp: 'El calcioantagonista dihidropiridínico (nifedipino) es la primera línea del Raynaud, junto con abrigo y dejar de fumar; evitar betabloqueadores y vasoconstrictores.', why: ['Los betabloqueadores favorecen la vasoconstricción periférica y pueden empeorar los episodios de Raynaud.', '', 'Es un agonista 5-HT1 vasoconstrictor para la migraña y empeora los episodios de Raynaud.', 'Se usa para prevenir nuevas úlceras digitales en esclerosis sistémica, no como primera línea del Raynaud.', 'Se reserva para Raynaud grave con úlceras o isquemia digital que no responde al tratamiento oral.'], ref: 'EULAR 2023' }),
    q({ id: 'escleromio-08', dif: 1, stem: 'Mujer con debilidad para subir escaleras, eritema violáceo palpebral y pápulas en nudillos. ¿Diagnóstico?', opts: ['Polimiositis', 'Dermatomiositis', 'Lupus eritematoso sistémico', 'Miastenia gravis', 'Polimialgia reumática'], ans: 1,
      exp: 'Debilidad proximal con heliotropo (eritema violáceo palpebral) y pápulas de Gottron (sobre los nudillos) es dermatomiositis; la piel la distingue de la polimiositis.', why: ['Da la misma debilidad proximal, pero sin heliotropo ni pápulas de Gottron, que son propios de la dermatomiositis.', '', 'El lupus da eritema malar y lesiones entre los nudillos, no pápulas sobre ellos ni heliotropo.', 'Da debilidad fatigable con ptosis y diplopía, sin lesiones cutáneas como el heliotropo o las pápulas de Gottron.', 'Produce dolor y rigidez de cinturas en mayores de 50 años, sin debilidad real ni lesiones cutáneas.'], ref: 'EULAR/ACR 2017' }),
    q({ id: 'escleromio-09', dif: 2, stem: 'Hombre de 62 años con dermatomiositis recién diagnosticada. ¿Qué estudio es prioritario?', opts: ['Densitometría ósea antes del esteroide', 'Búsqueda de cáncer oculto', 'Tipificación de HLA-B27', 'Ecocardiograma de estrés con dobutamina', 'Anticuerpos anti-CCP'], ans: 1,
      exp: 'La dermatomiositis del adulto, sobre todo después de los 50 años o con anti-TIF1-γ, se asocia a cáncer en los primeros 3 años: TC de tórax, abdomen y pelvis, endoscopias y tamizajes según edad y sexo.', why: ['Es útil al iniciar glucocorticoides, pero no es lo prioritario frente al riesgo de cáncer asociado.', '', 'Se relaciona con espondiloartritis y no aporta al diagnóstico ni al pronóstico de la dermatomiositis.', 'Evalúa isquemia coronaria sin síntomas que lo indiquen y no cambia el manejo inicial de la dermatomiositis.', 'Es el anticuerpo de la artritis reumatoide; no ayuda en la dermatomiositis ni orienta a cáncer.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-10', dif: 2, stem: 'Miositis con EPI, artritis, fiebre y manos de mecánico. ¿Anticuerpo?', opts: ['Anti-Mi-2', 'Anti-Jo-1', 'Anti-TIF1-γ', 'Anti-HMGCR', 'Anti-SRP'], ans: 1,
      exp: 'Miositis con EPI, artritis, fiebre, Raynaud y manos de mecánico es el síndrome antisintetasa; su anticuerpo más frecuente es anti-Jo-1.', why: ['Marca la dermatomiositis clásica con mucha piel, buena respuesta a esteroides y poca EPI.', '', 'Se asocia a dermatomiositis con cáncer en el adulto, no al cuadro de EPI con manos de mecánico.', 'Es el anticuerpo de la miopatía necrosante por estatinas, con CK muy alta y sin EPI.', 'Causa miopatía necrosante grave con CK muy alta, sin artritis, fiebre ni manos de mecánico.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-11', dif: 3, stem: 'Hombre con atorvastatina que desarrolla debilidad proximal y CK 9000 que persiste 3 meses tras suspenderla. ¿Anticuerpo?', opts: ['Anti-Jo-1', 'Anti-HMGCR', 'Anti-SRP', 'Anti-TIF1-γ', 'Anti-PM/Scl'], ans: 1,
      exp: 'Debilidad con CK muy alta que persiste meses tras suspender la estatina es miopatía necrosante inmunomediada anti-HMGCR; no es toxicidad simple y requiere inmunosupresión.', why: ['Define el síndrome antisintetasa con EPI, artritis y manos de mecánico, sin relación con estatinas.', '', 'También causa miopatía necrosante con CK muy alta, pero no se relaciona con el uso de estatinas.', 'Se asocia a dermatomiositis con lesiones cutáneas y cáncer, no a miopatía necrosante tras estatinas.', 'Marca el síndrome de superposición miositis-esclerosis sistémica, con Raynaud y engrosamiento cutáneo.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-12', dif: 2, stem: 'Hallazgo de biopsia típico de dermatomiositis.', opts: ['CD8 invadiendo fibras sanas', 'Atrofia perifascicular', 'Vacuolas ribeteadas', 'Fibras rojas rasgadas', 'Granulomas no caseificantes'], ans: 1,
      exp: 'En la dermatomiositis el complemento daña la microvasculatura del perimisio y las fibras del borde del fascículo se atrofian: atrofia perifascicular.', why: ['Es el hallazgo de la polimiositis y de la miositis por cuerpos de inclusión, no de la dermatomiositis.', '', 'Son típicas de la miositis por cuerpos de inclusión del adulto mayor, refractaria a esteroides.', 'Indican miopatía mitocondrial por acúmulo de mitocondrias anormales, no daño microvascular por complemento.', 'Sugieren miositis sarcoidea; la dermatomiositis no forma granulomas sino daño vascular perifascicular.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-13', dif: 2, stem: 'Hombre de 70 años con debilidad asimétrica de cuádriceps y flexores de los dedos que no mejoró con prednisona. ¿Diagnóstico?', opts: ['Polimiositis', 'Miositis por cuerpos de inclusión', 'Miopatía necrosante inmunomediada anti-SRP', 'Miopatía por esteroides', 'Polimialgia reumática'], ans: 1,
      exp: 'La miositis por cuerpos de inclusión es típica de hombres mayores de 50 años: debilidad asimétrica de cuádriceps y flexores profundos de los dedos, refractaria a esteroides; la biopsia muestra vacuolas ribeteadas.', why: ['Da debilidad proximal simétrica, no afecta los flexores de los dedos y suele responder a prednisona.', '', 'Produce debilidad proximal simétrica de progresión rápida con CK muy alta, no afección asimétrica distal.', 'Causa debilidad proximal simétrica de cadera con CK normal, no afección asimétrica de cuádriceps y flexores de dedos.', 'Da dolor y rigidez de cinturas sin debilidad real y responde de forma espectacular a prednisona baja.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-14', dif: 2, stem: 'Mujer de 72 años con dolor y rigidez matutina de hombros y caderas, sin debilidad; CK normal y VSG 90. ¿Diagnóstico y tratamiento?', opts: ['Polimiositis; prednisona 1 mg/kg más metotrexato', 'Polimialgia reumática; prednisona 12.5–25 mg', 'Fibromialgia; duloxetina 60 mg al día', 'AR de inicio tardío; metotrexato 15 mg semanal', 'Arteritis de células gigantes; prednisona 60 mg'], ans: 1,
      exp: 'Mayor de 50 años con dolor y rigidez de hombros y caderas, CK normal y VSG alta es polimialgia reumática: responde rápido a prednisona 12.5–25 mg/día; preguntar por síntomas de arteritis de células gigantes.', why: ['La CK normal y la falta de debilidad descartan miopatía inflamatoria; el problema es dolor y rigidez.', '', 'La fibromialgia no eleva la VSG ni suele debutar a los 72 años con rigidez de cinturas.', 'La AR de inicio tardío afecta articulaciones periféricas con sinovitis; aquí solo hay dolor de cinturas.', 'Sin cefalea, claudicación mandibular ni síntomas visuales no hay arteritis, que es lo único que justifica dosis alta.'], ref: 'EULAR/ACR 2015' }),
    q({ id: 'escleromio-15', dif: 2, stem: 'Tratamiento inicial de la dermatomiositis sin cáncer.', opts: ['Hidroxicloroquina + fotoprotección', 'Prednisona 1 mg/kg + metotrexato', 'Prednisona 10 mg + fisioterapia', 'IgIV + rituximab de entrada', 'Metilprednisolona en bolos + ciclofosfamida'], ans: 1,
      exp: 'Dermatomiositis sin cáncer: glucocorticoide en dosis alta (prednisona 1 mg/kg/día) con ahorrador desde el inicio, metotrexato o azatioprina; IgIV o rituximab si es refractaria.', why: ['Sirve para la piel de la dermatomiositis, pero no controla la miositis ni ahorra esteroide.', '', 'La dosis baja es insuficiente para la miositis activa; se inicia con prednisona 1 mg/kg/día.', 'Se reservan para la dermatomiositis refractaria o grave, no como tratamiento inicial.', 'Se reserva para enfermedad grave como EPI rápidamente progresiva, no para la dermatomiositis sin complicaciones.'], ref: 'Lundberg 2021' }),
    q({ id: 'escleromio-16', dif: 3, stem: 'Dermatomiositis amiopática con úlceras en pliegues y disnea que empeora en semanas. ¿Anticuerpo?', opts: ['Anti-Mi-2', 'Anti-MDA5', 'Anti-Jo-1', 'Anti-TIF1-γ', 'Anti-SRP'], ans: 1,
      exp: 'Dermatomiositis amiopática con úlceras cutáneas en pliegues y palmas y EPI rápidamente progresiva es el perfil anti-MDA5; tiene alta mortalidad y requiere inmunosupresión combinada temprana.', why: ['Se asocia a dermatomiositis clásica con mucha piel, buena respuesta a esteroides y poca EPI.', '', 'Da EPI crónica dentro del síndrome antisintetasa, no dermatomiositis amiopática con úlceras y deterioro en semanas.', 'Se asocia a cáncer en la dermatomiositis del adulto, no a EPI rápidamente progresiva.', 'Causa miopatía necrosante con debilidad grave y CK muy alta, sin lesiones cutáneas ni EPI rápida.'], ref: 'Lundberg 2021' }),
    { topic: 'escleromio', subj: 'reuma', id: 'escleromio-17', dif: 2, stem: 'Mujer de 54 años con esclerosis sistémica limitada y anticentrómero positivo desde hace 9 años. Desde hace un año refiere agruras diarias, regurgitación nocturna y disfagia tanto para sólidos como para líquidos, sin pérdida de peso. La endoscopia muestra esofagitis erosiva leve, sin estenosis ni tumor. Se solicita manometría esofágica de alta resolución. ¿Qué hallazgo esperas en la manometría?', opts: ['Aperistalsis de los dos tercios distales con esfínter inferior hipotónico', 'Esfínter inferior hipertónico que no se relaja al deglutir, con aperistalsis', 'Contracciones simultáneas prematuras intercaladas con peristalsis normal', 'Peristalsis conservada con contracciones distales de amplitud excesiva', 'Debilidad del esfínter superior y del tercio proximal con peristalsis distal normal'], ans: 0,
      exp: 'La esclerosis sistémica atrofia y fibrosa el músculo liso de los dos tercios distales del esófago: se pierde la peristalsis y el esfínter inferior queda hipotónico, al revés que en la acalasia. Por eso predominan el reflujo, la esofagitis y la disfagia para sólidos y líquidos; se trata con IBP y procinéticos.', why: ['', 'Es el patrón de la acalasia; en la esclerosis sistémica el esfínter inferior queda abierto y sin tono, y por eso hay reflujo.', 'Describe el espasmo esofágico distal, un trastorno motor primario que no se debe a fibrosis del músculo liso.', 'Corresponde al esófago hipercontráctil, lo contrario del músculo liso atrofiado y sin fuerza de la esclerosis sistémica.', 'Es el patrón de las miopatías inflamatorias, que dañan el músculo estriado proximal; la esclerosis sistémica afecta el músculo liso distal.'], ref: 'Harrison 21e; EULAR 2023' },
    { topic: 'escleromio', subj: 'reuma', id: 'escleromio-18', dif: 3, stem: 'Hombre de 41 años con esclerosis sistémica difusa de 10 meses y anti-RNA polimerasa III positivo ingresó por crisis renal: PA 206/118 mmHg, creatinina 2.1 mg/dL y esquistocitos. Se inició captopril 12.5 mg cada 8 horas. A las 48 horas tiene menos cefalea; PA 168/102 mmHg, creatinina 2.9 mg/dL, K 4.9 mEq/L y diuresis conservada. ¿Cuál es la conducta más adecuada?', opts: ['Suspender el captopril por el ascenso de la creatinina', 'Cambiar el captopril por losartán a dosis plena', 'Subir la dosis de captopril hasta controlar la PA', 'Agregar amlodipino y mantener el captopril sin cambios', 'Agregar bolos de metilprednisolona por 3 días'], ans: 2,
      exp: 'Es una crisis renal esclerodérmica: difusa temprana, anti-RNA polimerasa III, HTA maligna, lesión renal y esquistocitos. El IECA se titula hasta controlar la PA aunque la creatinina suba en los primeros días, lo cual es esperable, y se continúa aun si llega a diálisis. Solo si con IECA a dosis máxima la PA sigue alta se agrega un calcioantagonista.', why: ['La creatinina suele subir al inicio del IECA en la crisis renal; suspenderlo empeora el pronóstico, aun si llega a requerir diálisis.', 'Los ARA II no han demostrado el beneficio de los IECA en la crisis renal esclerodérmica y no deben sustituirlos.', '', 'Un calcioantagonista se agrega solo cuando el IECA ya está en dosis máxima y la PA sigue alta; aquí la dosis es baja.', 'Los glucocorticoides en dosis altas precipitan y agravan la crisis renal esclerodérmica; no tienen papel en su tratamiento.'], ref: 'EULAR 2023' },
    { topic: 'escleromio', subj: 'reuma', id: 'escleromio-19', dif: 3, stem: 'Mujer de 58 años con esclerosis sistémica limitada de 12 años y anticentrómero positivo. Desde hace 6 meses tiene disnea al caminar una cuadra (clase funcional II), sin síncope ni edema y sin otra enfermedad cardiaca o pulmonar. CVF 92 % y DLCO 48 % del predicho; la TCAR no muestra enfermedad intersticial. El cateterismo derecho reporta presión media pulmonar 36 mmHg, presión de enclavamiento 9 mmHg y resistencia vascular pulmonar 6 unidades Wood. ¿Cuál es el tratamiento inicial?', opts: ['Sildenafil en monoterapia y reevaluar en 6 meses', 'Nifedipino en dosis altas por vía oral', 'Epoprostenol en infusión intravenosa continua', 'Ambrisentán más tadalafilo desde el inicio', 'Micofenolato de mofetilo más prednisona'], ans: 3,
      exp: 'DLCO baja con CVF normal y sin enfermedad intersticial, en la forma limitada con anticentrómero, es HAP; el cateterismo la confirma (presión media >20 mmHg, enclavamiento ≤15 mmHg, RVP >2 UW). Sin comorbilidad cardiopulmonar ni datos de alto riesgo, EULAR 2023 recomienda iniciar la combinación oral de antagonista de endotelina e inhibidor de PDE-5: ambrisentán con tadalafilo.', why: ['La monoterapia inicial se reserva para pacientes con comorbilidad cardiopulmonar; sin ella, se prefiere la combinación oral desde el principio.', 'Los calcioantagonistas en dosis altas solo sirven en la HAP idiopática, hereditaria o por fármacos con vasorreactividad positiva, rara en esclerosis sistémica.', 'El epoprostenol intravenoso se reserva para la HAP de alto riesgo, con clase funcional IV o falla derecha, que esta paciente no tiene.', '', 'La inmunosupresión se usa para la enfermedad intersticial; la vasculopatía pulmonar de la esclerosis sistémica no responde a ella.'], ref: 'EULAR 2023; ESC/ERS 2022' },
    { topic: 'escleromio', subj: 'reuma', id: 'escleromio-20', dif: 2, stem: 'Mujer de 49 años con 4 meses de debilidad para subir escaleras, calambres y dolor muscular leve. Refiere aumento de 5 kg, estreñimiento, intolerancia al frío y piel seca. No toma estatinas. FC 56 lpm; fuerza proximal 4/5 simétrica, sin lesiones en párpados ni nudillos; reflejos aquíleos con relajación lenta. CK 1450 U/L (normal <170). ¿Cuál es el siguiente paso?', opts: ['Biopsia del cuádriceps guiada por resonancia magnética', 'Medir TSH y tiroxina libre en suero', 'Panel de anticuerpos específicos de miositis', 'Iniciar prednisona 1 mg/kg con metotrexato', 'Electromiografía de las cuatro extremidades'], ans: 1,
      exp: 'Debilidad proximal con CK alta parece miositis, pero bradicardia, aumento de peso, estreñimiento, intolerancia al frío y reflejos con relajación lenta apuntan a hipotiroidismo, que eleva la CK y causa miopatía. Antes de biopsiar o dar esteroides se mide la TSH; la debilidad y la CK se corrigen con levotiroxina.', why: ['La biopsia se indica cuando persiste la sospecha de miositis tras excluir causas tratables como el hipotiroidismo, no como primer paso.', '', 'Los anticuerpos de miositis se piden si se confirma una miopatía inflamatoria; antes hay que descartar el hipotiroidismo que sugiere el cuadro.', 'Tratar como miositis sin descartar hipotiroidismo expone a esteroides innecesarios; la miopatía hipotiroidea mejora con levotiroxina.', 'La electromiografía puede mostrar patrón miopático también en el hipotiroidismo, así que no distingue la causa ni cambia el primer paso.'], ref: 'Harrison 21e; Lundberg 2021' },
    { topic: 'escleromio', subj: 'reuma', id: 'escleromio-21', dif: 2, stem: 'Mujer de 44 años con 3 meses de debilidad simétrica para levantarse de una silla y peinarse, sin lesiones cutáneas ni disfagia. No toma estatinas y su TSH es normal. CK 5800 U/L, electromiografía con patrón miopático y resonancia con edema en ambos muslos. La biopsia muestra linfocitos endomisiales que rodean e invaden fibras no necróticas, sin atrofia perifascicular ni vacuolas ribeteadas. ¿Qué mecanismo explica el daño muscular?', opts: ['Depósito de complemento en los capilares con isquemia de las fibras perifasciculares', 'Agregados de proteínas en vacuolas que degeneran las fibras de forma lenta', 'Anticuerpos contra HMG-CoA reductasa que necrosan fibras con poca inflamación', 'Falla de la cadena respiratoria mitocondrial con fibras rojas rasgadas', 'Linfocitos T CD8 citotóxicos que atacan fibras que expresan MHC clase I'], ans: 4,
      exp: 'Debilidad proximal simétrica sin piel, CK alta y biopsia con infiltrado endomisial que invade fibras no necróticas es polimiositis, un diagnóstico de exclusión. El ataque es celular y directo: linfocitos T CD8 reconocen fibras que expresan MHC clase I. En la dermatomiositis, en cambio, el blanco son los capilares, dañados por complemento.', why: ['Es el mecanismo de la dermatomiositis, que deja atrofia perifascicular y lesiones cutáneas; esta paciente y su biopsia no las tienen.', 'Corresponde a la miositis por cuerpos de inclusión, de mayores de 50 años, asimétrica y con vacuolas ribeteadas, ausentes aquí.', 'Es la miopatía necrosante inmunomediada, con necrosis abundante y escaso infiltrado, no linfocitos que invaden fibras no necróticas.', 'Las miopatías mitocondriales dan intolerancia al ejercicio y fibras rojas rasgadas, sin infiltrado inflamatorio endomisial.', ''], ref: 'Lundberg 2021' },
    { topic: 'escleromio', subj: 'reuma', id: 'escleromio-22', dif: 3, stem: 'Mujer de 50 años con esclerosis sistémica difusa de 3 años y anti-RNA polimerasa III positivo. Refiere fatiga y disnea de esfuerzo progresivas, sin melena ni hematemesis; no toma AINE ni tiene hepatopatía. Hb 7.8 g/dL, VCM 71 fL, ferritina 5 ng/mL; sangre oculta en heces positiva. La colonoscopia es normal. En la endoscopia alta el esófago no tiene lesiones y el antro muestra franjas rojas longitudinales que convergen en el píloro, sin úlceras. ¿Cuál es la causa más probable de su anemia?', opts: ['Úlcera péptica por Helicobacter pylori', 'Gastropatía por hipertensión portal', 'Ectasia vascular antral gástrica', 'Esofagitis erosiva por reflujo con sangrado crónico', 'Malabsorción de hierro por sobrecrecimiento bacteriano'], ans: 2,
      exp: 'Las franjas rojas longitudinales que convergen en el píloro, el "estómago en sandía", son la ectasia vascular antral gástrica (GAVE), complicación digestiva de la esclerosis sistémica, sobre todo difusa y con anti-RNA polimerasa III. Sangra de forma crónica y oculta y causa anemia ferropénica; se trata con hierro y ablación endoscópica con argón plasma.', why: ['La úlcera péptica sangra, pero la endoscopia no muestra úlceras y las franjas rojas antrales tienen otra causa.', 'Da un patrón en mosaico de predominio en fondo y cuerpo y requiere hipertensión portal; esta paciente no tiene hepatopatía.', '', 'La endoscopia describe un esófago sin lesiones, así que la esofagitis no puede ser la fuente del sangrado.', 'El sobrecrecimiento bacteriano causa diarrea y déficit de vitamina B12, y no explica la sangre oculta positiva en las heces.'], ref: 'Harrison 21e' }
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
