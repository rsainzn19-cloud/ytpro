// Tema 44 · Cirrosis y sus complicaciones (Gastroenterología, semana 10)
const T = { topic: 'cirrosis', subj: 'gastro' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Gastro', vs: 'tu guía', name: 'Guía Gastro · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/16oAVd4UCRwVvWLOsO8DuHlzTN2RKAGSIKTtHIAqqnq4/edit' };

export default {
  lessons: {
    cirrosis: {
      hook: 'La cirrosis se complica por hipertensión portal (várices, ascitis) y por falla hepática (encefalopatía, coagulopatía). Toda ascitis nueva o paciente cirrótico que empeora: paracentesis. Y el sangrado variceal: octreotida, ceftriaxona y ligadura.',
      nn: [], yt: 'cirrhosis complications ascites SBP variceal bleeding hepatic encephalopathy',
      video: [
        { ch: 'El hígado cicatrizado', sc: [
          { v: { k: 'title', t: 'Cirrosis y sus complicaciones', s: 'Semana 10 · Gastroenterología' },
            say: 'Semana diez: la cirrosis. Vas a ver cómo un hígado lleno de cicatriz frena la sangre de la porta, y cómo de ahí salen la ascitis, las várices, la encefalopatía y el riñón que se apaga.' },
          { v: { k: 'case', t: 'Vomita sangre', p: { name: 'Héctor', age: 54, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#5BA7E0' }, text: 'Cirrosis por alcohol, con ascitis. Hematemesis abundante hace una hora. Somnoliento, con asterixis.', vit: { PA: '88/50', FC: '120', Hb: '6.8', Plaq: '68 000' } },
            say: 'Héctor tiene cincuenta y cuatro años y cirrosis por alcohol con ascitis. Hace una hora vomitó sangre en abundancia. Está somnoliento y tiene asterixis. La presión es de ochenta y ocho sobre cincuenta, la frecuencia de ciento veinte y la hemoglobina de seis punto ocho.' },
          { v: { k: 'mech', t: 'Cicatriz: dos problemas a la vez',
              nodes: [{ id: 'cic', l: 'Cicatriz', ic: 'liver', st: 'bad', at: [1, 1] }, { id: 'por', l: 'Presión portal', ic: 'gauge', st: 'up', at: [0, 1] }, { id: 'var', l: 'Várices', ic: 'vessel', st: 'bad', at: [0, 0] },
                { id: 'baz', l: 'Bazo grande', ic: 'spleen', st: 'up', at: [0, 2] }, { id: 'hep', l: 'Menos función', ic: 'liver', st: 'down', at: [2, 1] },
                { id: 'inr', l: 'INR y albúmina', ic: 'clot', st: 'bad', at: [2, 0] }, { id: 'est', l: 'Estrógenos', ic: 'hormone', st: 'up', at: [2, 2] }],
              links: [['cic', 'por'], ['por', 'var'], ['por', 'baz'], ['cic', 'hep'], ['hep', 'inr'], ['hep', 'est']],
              beats: ['cic', 'por', 'var', 'baz', 'hep', 'inr', 'est'] },
            say: 'Años de alcohol cambian el hígado blando de Héctor por cicatriz y nódulos: eso es la cirrosis. La sangre de la porta choca contra esa cicatriz y la presión sube: hipertensión portal. La sangre busca atajos: se dilatan las venas del esófago, las várices, y las del ombligo, la cabeza de medusa. El bazo se congestiona, crece y atrapa plaquetas: por eso Héctor tiene sesenta y ocho mil. El otro problema: quedan pocos hepatocitos sanos, y el hígado fabrica y limpia menos. Baja la albúmina, sube el INR y la bilirrubina se acumula: ictericia. Y como no degrada los estrógenos, aparecen arañas vasculares, eritema palmar y ginecomastia.' },
          { v: { k: 'list', t: 'Causas', items: ['Alcohol', 'Hígado graso metabólico', 'Hepatitis C y B', 'Autoinmune, CBP, CEP', 'Hemocromatosis, Wilson, alfa-1 antitripsina'] },
            say: 'Las causas principales son el alcohol, el hígado graso metabólico y las hepatitis C y B. Menos comunes: autoinmune, colangitis biliar primaria, colangitis esclerosante, hemocromatosis, Wilson y deficiencia de alfa uno antitripsina.' },
          { v: { k: 'organ', t: 'Por dónde escapa la sangre', scale: 0, ids: ['portal-vein', 'splenic-mesenteric-veins', 'azygos-system', 'inferior-vena-cava'],
              ls: ['Porta: presión alta', 'Esplénica y mesentéricas', 'Ácigos: atajo de las várices', 'Cava: aquí drena el TIPS'] },
            say: 'Míralo en tres dimensiones: el sistema porta de Héctor. La vena porta lleva al hígado la sangre del intestino y del bazo; aquí está la presión alta. Las venas esplénica y mesentéricas, que desembocan en ella, se congestionan, y el bazo crece. La sangre escapa por las venas del esófago hacia el sistema ácigos, sin pasar por el hígado: así nacen las várices. El TIPS es un tubo que une la porta con una vena hepática, que drena en la cava inferior: la presión baja de golpe.' },
          { v: { k: 'range', t: 'Child-Pugh: qué tan avanzada', unit: 'puntos', min: 5, max: 15,
              bands: [[6, 'A: 5 a 6', 'ok'], [9, 'B: 7 a 9', 'warn'], [15, 'C: 10 a 15', 'bad']], stops: [5, 8, 13, 11], at: [0, 1, 2, 3] },
            say: 'Child Pugh suma puntos por bilirrubina, albúmina, INR, ascitis y encefalopatía: cinco o seis es clase A. De siete a nueve es clase B, y la mortalidad ya sube. De diez a quince es clase C, la de peor pronóstico. Héctor tiene bilirrubina de tres punto cinco, albúmina de dos punto seis, INR de uno punto seis, ascitis leve y encefalopatía: suma once. El MELD, con bilirrubina, INR, creatinina y sodio, ordena la lista de trasplante: se refiere con quince o más. Y todo cirrótico necesita ultrasonido cada seis meses para buscar hepatocarcinoma, y endoscopia para buscar várices.' }
        ] },
        { ch: 'Ascitis y peritonitis', sc: [
          { v: { k: 'mech', t: 'Ascitis: el riñón retiene sal por error',
              nodes: [{ id: 'por', l: 'Presión portal', ic: 'gauge', st: 'up', at: [0, 0] }, { id: 'vd', l: 'Vasodilatación', ic: 'vessel', at: [1, 0] }, { id: 'vol', l: 'Volumen bajo', ic: 'fluid', st: 'down', at: [2, 0] },
                { id: 'raa', l: 'Aldosterona', ic: 'adrenal', st: 'up', at: [2, 1] }, { id: 'na', l: 'Retiene sodio', ic: 'na', st: 'up', at: [1, 1] }, { id: 'asc', l: 'Ascitis', ic: 'fluid', st: 'bad', at: [0, 1] }],
              links: [['por', 'vd'], ['vd', 'vol'], ['vol', 'raa'], ['raa', 'na'], ['na', 'asc'], ['por', 'asc']],
              beats: ['por', 'vd', 'vol', 'raa', 'na', 'asc'],
              block: { at: 'raa>na', by: 'Espironolactona', ic: 'pill' } },
            say: 'La ascitis nace en la porta: la presión alta empuja líquido fuera de los vasos del hígado y del intestino. Además, los vasos del intestino se abren de más por óxido nítrico: es la vasodilatación esplácnica. Con tanta sangre estancada ahí, las arterias quedan medio vacías y el riñón cree que falta volumen. Entonces enciende renina, angiotensina y aldosterona, como si el paciente estuviera deshidratado. La aldosterona retiene sodio y agua, aunque al cuerpo ya le sobra líquido. Ese líquido extra se fuga por la presión portal hacia el abdomen: ascitis. La espironolactona bloquea a la aldosterona: por eso es el pilar, junto con poca sal.' },
          { v: { k: 'range', t: 'GASA: ¿la ascitis es portal?', unit: 'g/dL', min: 0, max: 3,
              bands: [[1.1, 'Menor de 1.1', 'info'], [3, '1.1 o más: portal', 'warn']], stops: [0.6, 1.4, 1.9], at: [0, 2, 3] },
            say: 'Para saber de dónde viene la ascitis, resta la albúmina del líquido a la del suero: si da menos de uno punto uno, no es la porta. Piensa entonces en carcinomatosis, tuberculosis, pancreatitis o síndrome nefrótico. Con uno punto uno o más es hipertensión portal: cirrosis, insuficiencia cardiaca o Budd Chiari. A Héctor, como a todo cirrótico hospitalizado, se le punciona: gradiente de uno punto nueve y noventa neutrófilos.' },
          { v: { k: 'flow', t: 'Tratar la ascitis', steps: ['Sodio menor de 2 g al día', 'Espironolactona + furosemida 100 a 40', 'Sin AINE ni IECA', 'Paracentesis de más de 5 L: albúmina 6 a 8 g por litro', 'Refractaria: TIPS o trasplante'] },
            say: 'Se trata con sodio menor de dos gramos al día y espironolactona con furosemida, en proporción de cien a cuarenta. Nada de antiinflamatorios ni inhibidores de la enzima convertidora, que apagan al riñón. Si sacas más de cinco litros, repón seis a ocho gramos de albúmina por litro. La refractaria va a paracentesis seriadas, TIPS o trasplante.' },
          { v: { k: 'list', t: 'Peritonitis bacteriana espontánea', items: ['PMN en líquido 250 o más', 'E. coli, Klebsiella', 'Ceftriaxona o cefotaxima', '+ albúmina 1.5 g/kg día 1 y 1 g/kg día 3', 'Profilaxis después con ciprofloxacino'] },
            say: 'La peritonitis bacteriana espontánea se diagnostica con doscientos cincuenta neutrófilos o más por milímetro cúbico en el líquido; los noventa de Héctor la descartan. La causan Escherichia coli y Klebsiella, que cruzan desde el intestino. Se trata con ceftriaxona o cefotaxima más albúmina, uno punto cinco gramos por kilo el día uno y uno el día tres, porque previene el síndrome hepatorrenal. Después queda con profilaxis.' },
          { v: { k: 'quiz', q: 'Cirrótico con fiebre y dolor abdominal. Líquido de ascitis con 480 PMN. ¿Qué das?', opts: ['Ceftriaxona sola', 'Ceftriaxona y albúmina', 'Esperar el cultivo', 'Albúmina y furosemida'], a: 1 },
            say: 'Pausa. Cirrótico con fiebre y dolor abdominal. Su líquido de ascitis tiene cuatrocientos ochenta neutrófilos. ¿Qué das?',
            exp: 'Ceftriaxona más albúmina intravenosa. Con doscientos cincuenta neutrófilos o más ya es peritonitis bacteriana espontánea, no esperes el cultivo. La albúmina reduce el síndrome hepatorrenal y la mortalidad.' },
          { v: { k: 'tip', kind: 'trap', t: 'PMN altos con varios gérmenes en el Gram, glucosa baja y LDH alta no es PBE: es perforación. TC y cirujano.' },
            say: 'Trampa: neutrófilos altos con varios gérmenes en el Gram, glucosa baja y deshidrogenasa láctica alta no es peritonitis espontánea. Es secundaria a una perforación, y necesita tomografía y cirujano.' }
        ] },
        { ch: 'Sangrado por várices', sc: [
          { v: { k: 'mech', t: 'Por qué revienta la várice y cómo se frena',
              nodes: [{ id: 'res', l: 'Cicatriz', ic: 'liver', st: 'bad', at: [0, 0] }, { id: 'flu', l: 'Más flujo', ic: 'gut', st: 'up', at: [0, 2] }, { id: 'por', l: 'Presión portal', ic: 'gauge', st: 'up', at: [1, 1] },
                { id: 'var', l: 'Várice tensa', ic: 'vessel', st: 'bad', at: [2, 1] }, { id: 'san', l: 'Hematemesis', ic: 'rbc', st: 'bad', at: [2, 2] }],
              links: [['res', 'por'], ['flu', 'por'], ['por', 'var'], ['var', 'san']],
              beats: ['res', 'flu', 'por', 'var', 'san'],
              block: [{ at: 'flu>por', by: 'Terlipresina/octreotida', ic: 'syringe' }, { at: 'var>san', by: 'Ligadura endoscópica', ic: 'catheter' }, { at: 'flu', by: 'Betabloq. no selectivo', ic: 'pill' }] },
            say: 'La várice sangra por presión: la cicatriz frena la salida de la sangre de la porta. Y por la vasodilatación esplácnica, entra más sangre a la porta desde el intestino. Más entrada y menos salida suben la presión portal. La pared delgada de la várice del esófago se estira, como un globo inflado de más. Hasta que revienta: hematemesis masiva, como la de Héctor. La terlipresina o la octreotida cierran los vasos del intestino: entra menos sangre a la porta y baja la presión. La ligadura endoscópica estrangula la várice con una liga y detiene el sangrado. Para prevenir, el betabloqueador no selectivo baja el flujo hacia la porta; hoy se prefiere carvedilol.' },
          { v: { k: 'predict', q: 'Héctor: Hb 6.8 y sigue sangrando. Lo transfundes. ¿Hasta qué hemoglobina?', opts: ['Hasta 7 a 8', 'Hasta 9 a 10', 'Hasta 11 a 12'], a: 0,
              then: { k: 'mech', t: 'Sangre de más, presión de más',
                nodes: [{ id: 'tra', l: 'Transfusión', ic: 'rbc', st: 'up', at: [0, 0] }, { id: 'vol', l: 'Más volumen', ic: 'fluid', st: 'up', at: [1, 0] },
                  { id: 'pp', l: 'Presión portal', ic: 'gauge', st: 'up', at: [2, 0] }, { id: 'res', l: 'Resangrado', ic: 'vessel', st: 'bad', at: [2, 1] }],
                links: [['tra', 'vol'], ['vol', 'pp'], ['pp', 'res']],
                beats: ['tra', 'vol', 'pp', 'res'] } },
            say: 'Predice. Héctor tiene hemoglobina de seis punto ocho y sigue sangrando. Vas a transfundir. ¿Hasta qué hemoglobina?',
            exp: 'Hasta siete a ocho, no más: transfundir de más empeora el sangrado. Cada unidad llena un sistema venoso que ya está a presión. La presión portal vuelve a subir, justo lo contrario de lo que buscas. La várice se tensa otra vez y resangra: la transfusión liberal aumentó el resangrado y la muerte.' },
          { v: { k: 'flow', t: 'Sangrado variceal agudo', steps: ['Vía aérea: intubar si hay riesgo de aspiración', 'Transfundir si Hb menor de 7; meta 7 a 8', 'Octreotida o terlipresina IV', 'Ceftriaxona 1 g al día por 7 días', 'Endoscopia con ligadura en 12 h o menos', 'Falla: balón como puente y TIPS'] },
            say: 'El orden: primero la vía aérea, e intubar si hay riesgo de aspiración. Transfusión restrictiva, con meta de siete a ocho. Terlipresina u octreotida intravenosa. Ceftriaxona por siete días, que reduce infecciones, resangrado y muerte. Endoscopia con ligadura en las primeras doce horas. Y si falla, sonda de balón como puente a TIPS.' },
          { v: { k: 'vs', a: 'Profilaxis primaria', b: 'Profilaxis secundaria', rows: [['Quién', 'Várices grandes o con puntos rojos', 'Ya sangró'], ['Qué', 'Betabloqueador no selectivo o ligadura', 'Betabloqueador + ligaduras seriadas'], ['Betabloqueador', 'Carvedilol, propranolol, nadolol', 'Igual']] },
            say: 'Para prevenir el primer sangrado, en várices grandes o con puntos rojos: betabloqueador no selectivo, de preferencia carvedilol, o ligadura. Después de un sangrado, ambos: betabloqueador más ligaduras seriadas.' }
        ] },
        { ch: 'Encefalopatía y riñón', sc: [
          { v: { k: 'mech', t: 'Encefalopatía: del intestino al cerebro',
              nodes: [{ id: 'pro', l: 'Proteína', ic: 'rbc', at: [0, 0] }, { id: 'bac', l: 'Bacterias', ic: 'bacteria', st: 'up', at: [1, 0] }, { id: 'amo', l: 'Amonio', ic: 'toxin', st: 'up', at: [2, 0] },
                { id: 'sang', l: 'NH3 en sangre', ic: 'vessel', st: 'up', at: [2, 1] }, { id: 'cer', l: 'Cerebro', ic: 'brain', st: 'bad', at: [2, 2] }],
              links: [['pro', 'bac'], ['bac', 'amo'], ['amo', 'sang'], ['sang', 'cer']],
              beats: ['pro', 'bac', 'amo', 'sang', 'cer'],
              block: [{ at: 'amo>sang', by: 'Lactulosa', ic: 'pill' }, { at: 'bac', by: 'Rifaximina', ic: 'pill' }] },
            say: 'La encefalopatía empieza en el intestino: la sangre de las várices que bajó al intestino es un banquete de proteína. Las bacterias del colon se comen esa proteína y la fermentan. De ahí sale amonio, junto con otras toxinas. El amonio pasa a la sangre, y como el hígado no lo limpia y los atajos lo desvían, llega libre a la circulación. En el cerebro hincha los astrocitos: confusión, somnolencia y asterixis. La lactulosa acidifica el colon, atrapa el amonio en las heces y acelera el tránsito: busca dos o tres evacuaciones blandas. La rifaximina reduce las bacterias que fabrican amonio y se agrega para prevenir recurrencias.' },
          { v: { k: 'list', t: 'Encefalopatía: busca el desencadenante', items: ['Sangrado digestivo', 'Infección (PBE)', 'Estreñimiento', 'Hipokalemia, deshidratación, diuréticos', 'Benzodiacepinas u opioides', 'Amonio sérico: no guía el manejo'] },
            say: 'Casi siempre hay un desencadenante que corregir: sangrado digestivo, infección como la peritonitis espontánea, estreñimiento, hipokalemia o deshidratación por diuréticos, y benzodiacepinas u opioides. El amonio en sangre no hace el diagnóstico ni sirve para seguir la evolución: el diagnóstico es clínico.' },
          { v: { k: 'quiz', q: 'Héctor tras el sangrado: más somnoliento, asterixis, 3 días sin evacuar. ¿Qué das?', opts: ['Haloperidol para la agitación', 'Lactulosa y buscar la causa', 'Flumazenil para despertarlo'], a: 1 },
            say: 'Pausa. Después del sangrado, Héctor está más somnoliento, con asterixis y tres días sin evacuar. ¿Qué das?',
            exp: 'Lactulosa, y corregir los desencadenantes: el sangrado digestivo aporta proteína al intestino y el estreñimiento la mantiene. Nada de sedantes, y el flumazenil solo ayuda si recibió benzodiacepinas.' },
          { v: { k: 'predict', q: 'Si Héctor hiciera síndrome hepatorrenal y recibiera un hígado nuevo, ¿qué pasaría con su riñón?', opts: ['Vuelve a funcionar', 'Sigue sin funcionar', 'Necesita trasplante renal'], a: 0,
              then: { k: 'organ', t: 'Hepatorrenal: el riñón está sano', scale: 2, ids: ['right-renal-artery', 'right-kidney'], ls: ['Arteria renal cerrada', 'Riñón sano que filtra poco'] } },
            say: 'Predice. Imagina que Héctor desarrolla síndrome hepatorrenal y recibe un trasplante de hígado. ¿Qué le pasa a su riñón?',
            exp: 'Vuelve a funcionar: en el hepatorrenal el riñón no está dañado, solo le falta sangre. La vasodilatación esplácnica deja medio vacías las arterias, y el cuerpo cierra con fuerza las arterias renales. El riñón, sano por dentro, filtra menos: sube la creatinina, el sedimento es normal y casi no sale sodio en la orina. Por eso se trata con terlipresina, que cierra los vasos del intestino, más albúmina, que llena las arterias.' },
          { v: { k: 'list', t: 'Síndrome hepatorrenal', items: ['Lesión renal sin otra causa', 'Sin respuesta a 2 días de albúmina y sin diurético', 'Sin choque ni nefrotóxicos; sedimento normal', 'Terlipresina + albúmina', 'Definitivo: trasplante'] },
            say: 'Se diagnostica cuando la creatinina sube y no mejora tras dos días sin diuréticos y con albúmina, sin choque, sin nefrotóxicos y con sedimento normal. Se trata con terlipresina más albúmina, y lo definitivo es el trasplante de hígado.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Héctor: final del caso', items: ['Intubado por somnolencia y hematemesis', 'Terlipresina + ceftriaxona', 'Ligadura de várices a las 6 h', 'Child C: TIPS preventivo en 72 h', 'Lactulosa, abstinencia y trasplante'] },
            say: 'A Héctor lo intuban por somnolencia con hematemesis, recibe terlipresina y ceftriaxona, y a las seis horas le ligan las várices. Por ser Child C con once puntos, le colocan un TIPS preventivo en las primeras setenta y dos horas. Inicia lactulosa y egresa con abstinencia de alcohol y referencia a trasplante.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Todo cirrótico con sangrado digestivo recibe ceftriaxona 7 días, aunque no tenga fiebre.' },
            say: 'Perla: todo cirrótico con sangrado digestivo recibe ceftriaxona por siete días, aunque no tenga fiebre. Reduce infecciones, resangrado y mortalidad.' },
          { v: { k: 'mnemo', t: 'GASA ≥1.1 · PMN ≥250 · Hb 7', d: 'PBE: ceftriaxona + albúmina. Várices: vasoactivo + ceftriaxona + ligadura ≤12 h. Encefalopatía: lactulosa y desencadenante.' },
            say: 'Llévate tres números: gradiente de uno punto uno, doscientos cincuenta neutrófilos y hemoglobina de siete.' }
        ] }
      ],
      sections: [
        { h: 'Causas, clínica y pronóstico', html: `
<ul>
<li>Causas: <b>alcohol</b>, <b>hígado graso metabólico (MASLD)</b>, VHC, VHB; autoinmune, colangitis biliar primaria, CEP, hemocromatosis, Wilson, deficiencia de alfa-1 antitripsina, Budd-Chiari, IC derecha.</li>
<li>Clínica: ictericia, <b>arañas vasculares</b>, eritema palmar, ginecomastia y atrofia testicular (estrógenos), ascitis, circulación colateral (cabeza de medusa), esplenomegalia, <b>asterixis</b>, fetor hepático. Laboratorio: <b>plaquetas bajas</b> (hiperesplenismo), albúmina baja, INR alto, bilirrubina alta.</li>
<li>Diagnóstico: USG (hígado nodular, esplenomegalia), elastografía (FibroScan), FIB-4; biopsia rara vez.</li>
<li>Pronóstico: <b>Child-Pugh</b> (bilirrubina, albúmina, INR, ascitis, encefalopatía; A 5–6, B 7–9, C 10–15) y <b>MELD</b> (bilirrubina, INR, creatinina, Na; prioriza el trasplante: referir con MELD ≥15).</li>
<li>Tamizaje de <b>hepatocarcinoma</b>: USG ± AFP cada 6 meses. Endoscopia para várices al diagnóstico.</li>
</ul>` },
        { h: 'Ascitis y peritonitis bacteriana espontánea', html: `
<ul>
<li>Paracentesis diagnóstica en toda ascitis nueva y en todo cirrótico hospitalizado o que se deteriora: celularidad con PMN, albúmina (→ <b>GASA</b>), proteínas totales, cultivo en frascos de hemocultivo.</li>
<li><b>GASA ≥1.1</b>: hipertensión portal (cirrosis, IC, Budd-Chiari; proteínas &gt;2.5 en IC). <b>&lt;1.1</b>: carcinomatosis, TB, pancreatitis, síndrome nefrótico.</li>
<li>Tratamiento: <b>Na &lt;2 g/día</b>, <b>espironolactona + furosemida (100:40)</b>, sin AINE ni IECA. Paracentesis evacuadora: si &gt;5 L, <b>albúmina 6–8 g por litro</b>. Refractaria: paracentesis seriadas, <b>TIPS</b>, trasplante.</li>
<li><b>PBE</b>: PMN en líquido <b>≥250/mm³</b> (E. coli, Klebsiella) → <b>cefotaxima o ceftriaxona</b> + <b>albúmina</b> (1.5 g/kg día 1 y 1 g/kg día 3) para prevenir el síndrome hepatorrenal. Peritonitis secundaria si hay varios gérmenes, glucosa &lt;50, proteínas &gt;1, LDH alta → TC.</li>
<li><b>Profilaxis</b> (ciprofloxacino o TMP-SMX): PBE previa, sangrado digestivo (ceftriaxona 7 días), proteínas en líquido &lt;1.5 con falla renal/hepática.</li>
</ul>` },
        { h: 'Várices y sangrado', html: `
<ul>
<li>Profilaxis primaria de várices grandes o con puntos rojos: <b>betabloqueador no selectivo</b> (propranolol, nadolol, <b>carvedilol</b>) o <b>ligadura</b>.</li>
<li><b>Sangrado agudo</b>: ABC, intubar si hay riesgo de aspiración; transfusión restrictiva (<b>Hb 7</b>); <b>octreotida/terlipresina</b> IV; <b>ceftriaxona</b> 1 g/día por 7 días; <b>endoscopia en ≤12 h con ligadura</b>. Fracaso: sonda de balón como puente, <b>TIPS</b>. TIPS preventivo (en 72 h) en Child C o B con sangrado activo.</li>
<li>Profilaxis secundaria: <b>BB no selectivo + ligaduras</b> seriadas.</li>
<li>Várices gástricas aisladas: cianoacrilato o TIPS; si hay trombosis de la vena esplénica (pancreatitis) → esplenectomía.</li>
</ul>` },
        { h: 'Encefalopatía, síndrome hepatorrenal y otras', html: `
<ul>
<li><b>Encefalopatía hepática</b>: amonio y otras toxinas; grados West-Haven 1–4; <b>asterixis</b>. Buscar el <b>desencadenante</b>: sangrado digestivo, infección (PBE), estreñimiento, hipokalemia/alcalosis, deshidratación o diuréticos, benzodiacepinas/opioides. Tratamiento: <b>lactulosa</b> (2–3 evacuaciones blandas al día) ± <b>rifaximina</b> (prevención de recurrencia). El amonio sérico no sirve para seguimiento.</li>
<li><b>Síndrome hepatorrenal</b> (LRA-SHR): vasoconstricción renal por vasodilatación esplácnica; LRA sin respuesta a 2 días de suspender diuréticos y dar albúmina (1 g/kg), sin choque ni nefrotóxicos, sedimento normal, FENa &lt;1 %. Tratamiento: <b>terlipresina + albúmina</b> (o norepinefrina, o midodrina + octreotida); definitivo: <b>trasplante</b>.</li>
<li><b>Hidrotórax hepático</b> (derecho), <b>síndrome hepatopulmonar</b> (platipnea, ortodeoxia), hipertensión portopulmonar.</li>
<li>Hepatocarcinoma: USG ± AFP c/6 meses; lesión &gt;1 cm con patrón típico en TC/RM multifásica (realce arterial y lavado) basta para el diagnóstico.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Ascitis nueva → <b>paracentesis diagnóstica</b> con GASA.</li>
<li>Cirrótico con fiebre, dolor y PMN 300 → <b>PBE</b> → ceftriaxona + albúmina.</li>
<li>Hematemesis en cirrótico → octreotida + ceftriaxona + <b>ligadura</b>.</li>
<li>Confusión y asterixis tras estreñimiento → encefalopatía → <b>lactulosa</b> y buscar desencadenante.</li>
<li>LRA que no responde a albúmina, sedimento normal → <b>SHR</b> → terlipresina + albúmina.</li>
<li>Paracentesis de 7 L → <b>albúmina</b> IV.</li>
</ul>` }
      ],
      mnemo: { t: 'Várices: octreotida + ceftriaxona + ligadura · EH: lactulosa · PBE: cefalosporina + albúmina', d: 'Las tres urgencias del cirrótico y su tratamiento clave; siempre busca el desencadenante de la encefalopatía.' },
      pearl: 'Todo cirrótico con sangrado digestivo recibe antibiótico profiláctico (ceftriaxona): reduce infecciones, resangrado y mortalidad.',
      trap: 'Una ascitis con PMN ≥250 pero con varios gérmenes en el Gram, glucosa baja y LDH alta no es PBE: es peritonitis secundaria (perforación) y necesita TC y cirugía.',
      guide: [
        'Baveno VII (2022): carvedilol es el betabloqueador preferido para prevenir la descompensación en hipertensión portal clínicamente significativa.',
        'Tu guía usa propranolol para várices; hoy se prefiere carvedilol, y la ligadura es igual de válida en profilaxis primaria.'
      ],
      refs: [
        'Biggins SW, et al. Diagnosis, evaluation, and management of ascites, SBP and hepatorenal syndrome: AASLD 2021 Practice Guidance. Hepatology 2021.',
        'de Franchis R, et al. Baveno VII – Renewing consensus in portal hypertension. J Hepatol 2022.',
        'Vilstrup H, et al. Hepatic encephalopathy in chronic liver disease: AASLD/EASL Practice Guideline. Hepatology 2014.',
        'EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis. J Hepatol 2018.'
      ]
    }
  },

  guias: {
    cirrosis: { src: SRC,
      puntos: [
        'Causas: alcoholismo, VHC, esteatohepatitis, cirrosis biliar. Estrógenos altos: ginecomastia, atrofia testicular, arañas vasculares, eritema palmar.',
        'Ascitis por hipertensión portal + hipoalbuminemia; várices esofágicas, rectales, umbilicales; hiperesplenismo con plaquetas bajas.',
        'Várices: endoscopia al diagnóstico y cada 2 años; propranolol. Ascitis: Na &lt;2 g, espironolactona, paracentesis, TIPS.',
        'PBE: PMN ≥250, GASA &gt;1.1; cefalosporinas o quinolonas IV; profilaxis con cipro o TMP-SMX.',
        'Encefalopatía: lactulosa y rifaximina. Hepatorrenal: FENa &lt;1 %, no responde a líquidos. MELD (mortalidad a 3 meses) y Child-Pugh (A 5–6, B 7–9, C 10–15).'
      ],
      ojo: [
        'Síndrome hepatorrenal: el tratamiento de elección es <b>terlipresina + albúmina</b> (o norepinefrina); tu guía menciona diuréticos de asa, que no se usan para el SHR.',
        'En la PBE se agrega <b>albúmina</b> (1.5 g/kg el día 1 y 1 g/kg el día 3) para prevenir el SHR.'
      ],
      cards: [['GASA', 'Albúmina sérica − albúmina en ascitis; ≥1.1 = hipertensión portal']] }
  },

  cards: [
    ['Causas principales de cirrosis', 'Alcohol, MASLD, VHC, VHB'],
    ['Child-Pugh', 'Bilirrubina, albúmina, INR, ascitis, encefalopatía; A 5–6, B 7–9, C 10–15'],
    ['MELD', 'Bilirrubina, INR, creatinina, Na; prioridad para trasplante'],
    ['Tamizaje de hepatocarcinoma', 'USG ± AFP cada 6 meses'],
    ['GASA ≥1.1', 'Hipertensión portal (cirrosis, IC, Budd-Chiari)'],
    ['Ascitis: diuréticos', 'Espironolactona + furosemida 100:40; Na <2 g/día'],
    ['Paracentesis >5 L', 'Albúmina 6–8 g por litro extraído'],
    ['PBE: diagnóstico', 'PMN ≥250/mm³ en líquido de ascitis'],
    ['PBE: tratamiento', 'Cefotaxima/ceftriaxona + albúmina'],
    ['Sangrado variceal', 'Octreotida + ceftriaxona + ligadura en ≤12 h; Hb meta 7'],
    ['Profilaxis secundaria de várices', 'BB no selectivo (carvedilol/propranolol) + ligaduras'],
    ['Encefalopatía hepática: tratamiento', 'Lactulosa ± rifaximina; buscar desencadenante'],
    ['Desencadenantes de encefalopatía', 'Sangrado, infección, estreñimiento, hipokalemia, sedantes, deshidratación'],
    ['Síndrome hepatorrenal: tratamiento', 'Terlipresina + albúmina; trasplante'],
    ['Plaquetas bajas en cirrosis', 'Hiperesplenismo por hipertensión portal']
  ],

  questions: [
    q({ id: 'cirrosis-01', dif: 1, stem: 'Paciente con ascitis de reciente aparición. ¿Primer estudio?', opts: ['TC de abdomen con contraste', 'Paracentesis diagnóstica', 'Biopsia hepática percutánea', 'Laparoscopia con biopsia peritoneal', 'Ecocardiograma transtorácico'], ans: 1,
      exp: 'Toda ascitis nueva requiere paracentesis diagnóstica: el GASA (≥1.1 = hipertensión portal), la cuenta de PMN y el cultivo definen la causa y descartan infección; se agrega citológico si se sospecha cáncer.', why: ['La TC complementa la búsqueda de la causa, pero no mide el GASA ni descarta infección del líquido.', '', 'La biopsia hepática es invasiva y se reserva para cuando la causa sigue dudosa tras estudiar el líquido.', 'La laparoscopia con biopsia peritoneal se reserva para sospecha de TB o carcinomatosis sin diagnóstico tras la paracentesis.', 'El ecocardiograma se pide si el líquido sugiere ascitis cardiaca (GASA ≥1.1 con proteínas altas), no como primer estudio.'], ref: 'AASLD 2021' }),
    q({ id: 'cirrosis-02', dif: 2, stem: 'Ascitis con albúmina sérica de 3.0 y en líquido de 1.2. ¿Interpretación?', opts: ['GASA 1.8: hipertensión portal', 'GASA 1.8: carcinomatosis peritoneal', 'GASA 0.4: hipertensión portal', 'GASA 0.4: tuberculosis peritoneal', 'GASA 4.2: síndrome nefrótico'], ans: 0,
      exp: 'GASA = albúmina sérica − albúmina del líquido = 3.0 − 1.2 = 1.8; un valor ≥1.1 indica hipertensión portal (cirrosis, IC, Budd-Chiari).', why: ['', 'La carcinomatosis da GASA menor de 1.1; un GASA de 1.8 apunta a hipertensión portal.', '0.4 es el cociente líquido/suero; el GASA se calcula restando la albúmina del líquido a la sérica.', 'El GASA no es 0.4 sino 1.8, y la TB peritoneal da GASA menor de 1.1 con linfocitos.', '4.2 resulta de sumar en vez de restar; además el nefrótico da GASA menor de 1.1.'], ref: 'AASLD 2021' }),
    q({ id: 'cirrosis-03', dif: 2, stem: 'Cirrótico con ascitis, fiebre, dolor abdominal difuso y confusión. Líquido: 520 PMN/mm³, Gram sin bacterias. ¿Tratamiento?', opts: ['Esperar cultivo antes de antibiótico', 'Ceftriaxona IV + albúmina', 'Laparotomía exploradora urgente', 'Solo lactulosa VO', 'Ciprofloxacino VO sin albúmina'], ans: 1,
      exp: 'PBE (PMN ≥250): cefalosporina de 3ª generación de inmediato + albúmina para prevenir SHR.', why: ['Con 520 PMN (≥250) la PBE se trata de inmediato; el cultivo tarda y el retraso aumenta la mortalidad.', '', 'La cirugía es para peritonitis secundaria (polimicrobiana, glucosa baja); aquí el Gram no muestra bacterias.', 'La lactulosa trata la encefalopatía, pero el desencadenante es la PBE y requiere antibiótico IV.', 'La quinolona oral solo sirve en PBE sin encefalopatía ni falla renal, y omitir la albúmina aumenta el riesgo de SHR.'], ref: 'AASLD 2021' }),
    q({ id: 'cirrosis-04', dif: 2, stem: 'Cirrótico con hematemesis masiva, PA 85/50. ¿Qué combinación es correcta en las primeras horas?', opts: ['Omeprazol, Hb meta 10 y endoscopia en 48 h', 'Octreotida, ceftriaxona, Hb meta 7 y ligadura en ≤12 h', 'Propranolol IV, ceftriaxona, Hb meta 7 y ligadura en ≤12 h', 'Octreotida, ceftriaxona, Hb meta 12 y ligadura en ≤12 h', 'Octreotida, plasma fresco, Hb meta 7 y ligadura en ≤12 h'], ans: 1,
      exp: 'Sangrado variceal: vasoactivo IV (octreotida o terlipresina), ceftriaxona profiláctica 7 días, transfusión restrictiva con meta de Hb 7–8 y endoscopia con ligadura en ≤12 h; el betabloqueador se inicia después.', why: ['El IBP no baja la presión portal y una endoscopia a las 48 h es tardía para un sangrado variceal.', '', 'El betabloqueador empeora la hipotensión en el sangrado agudo; se inicia después, como profilaxis secundaria.', 'Transfundir hasta Hb 12 aumenta la presión portal y el resangrado; la meta restrictiva es 7 a 8.', 'Omite el antibiótico profiláctico, que reduce infección, resangrado y muerte; el plasma no corrige la hemostasia en cirrosis.'], ref: 'Baveno VII' }),
    q({ id: 'cirrosis-05', dif: 2, stem: 'Cirrótico que se vuelve somnoliento, con asterixis, tras 4 días sin evacuar. ¿Tratamiento inicial?', opts: ['Rifaximina sola como primera línea', 'Lactulosa hasta 2–3 evacuaciones blandas', 'Dieta sin proteínas hasta despertar', 'Flumazenil IV aunque no use benzodiacepinas', 'Lorazepam IV si presenta agitación'], ans: 1,
      exp: 'Encefalopatía hepática por estreñimiento: lactulosa hasta 2–3 evacuaciones blandas al día y buscar otros desencadenantes (infección, sangrado, diuréticos, electrolitos); la rifaximina se agrega para prevenir recurrencias.', why: ['La rifaximina se agrega para prevenir recurrencias; el tratamiento inicial de la encefalopatía es la lactulosa.', '', 'La restricción proteica ya no se recomienda porque empeora la desnutrición; se dan 1.2 a 1.5 g/kg/día.', 'El flumazenil solo ayuda si hay benzodiacepinas de por medio; no trata la encefalopatía por estreñimiento.', 'Las benzodiacepinas precipitan y empeoran la encefalopatía hepática, por lo que deben evitarse.'], ref: 'AASLD/EASL 2014' }),
    q({ id: 'cirrosis-06', dif: 2, stem: 'Paciente con ascitis a tensión al que se le extraen 8 L. ¿Qué das para evitar disfunción circulatoria?', opts: ['Solución salina 250 mL por litro extraído', 'Albúmina 6–8 g por litro extraído', 'Plasma fresco 15 mL/kg', 'Albúmina 1.5 g/kg el día 1 y 1 g/kg el día 3', 'Dextrán 70, 8 g por litro extraído'], ans: 1,
      exp: 'Paracentesis >5 L: albúmina 6–8 g por cada litro extraído para prevenir la disfunción circulatoria posparacentesis y la LRA; la salina y los expansores sintéticos son menos eficaces.', why: ['La salina previene menos la disfunción circulatoria que la albúmina cuando se extraen más de 5 L.', '', 'El plasma no es un expansor indicado para paracentesis y no previene la disfunción circulatoria; además sobrecarga volumen.', 'Es el esquema de albúmina para PBE, que previene el SHR, no la reposición tras paracentesis.', 'El dextrán es un expansor sintético menos eficaz que la albúmina para prevenir la disfunción posparacentesis.'], ref: 'AASLD 2021' }),
    q({ id: 'cirrosis-07', dif: 2, stem: 'Cirrótico con creatinina que sube de 1.0 a 2.4, sin respuesta a 2 días de suspender diuréticos y dar albúmina; sin choque, sedimento normal, FENa 0.3 %. ¿Diagnóstico y tratamiento?', opts: ['Necrosis tubular aguda; hemodiálisis', 'Hepatorrenal; terlipresina + albúmina', 'Prerrenal; reto con cristaloides IV', 'Glomerulonefritis; pulsos de esteroides', 'Posrenal; sonda vesical y USG renal'], ans: 1,
      exp: 'LRA-SHR: vasoconstricción renal funcional que no responde a 2 días de albúmina, con sedimento normal y FENa <1 %. Terlipresina (o norepinefrina) + albúmina; el trasplante es el tratamiento definitivo.', why: ['La NTA tendría cilindros granulosos y FENa mayor de 2 %; aquí el sedimento es normal y la FENa 0.3 %.', '', 'Ya recibió albúmina 2 días sin mejoría; una causa prerrenal habría respondido al volumen.', 'Una glomerulonefritis daría hematuria, cilindros eritrocitarios o proteinuria, y aquí el sedimento es normal.', 'Nada sugiere obstrucción y el cuadro cumple criterios de SHR; la sonda no corrige la vasoconstricción renal.'], ref: 'AASLD 2021' }),
    q({ id: 'cirrosis-08', dif: 2, stem: 'Cirrótico con várices esofágicas grandes que nunca han sangrado. ¿Profilaxis primaria?', opts: ['Metoprolol 50 a 100 mg al día', 'Carvedilol 6.25 a 12.5 mg al día', 'Escleroterapia endoscópica cada 2 semanas', 'TIPS electivo preventivo', 'Mononitrato de isosorbida 20 mg c/12 h'], ans: 1,
      exp: 'Várices grandes o con puntos rojos que nunca han sangrado: betabloqueador no selectivo (hoy se prefiere carvedilol, 6.25 mg/d hasta 12.5 mg/d; también propranolol o nadolol) o ligadura endoscópica, igual de válida. Tras un sangrado se combinan ambos.', why: ['El metoprolol es cardioselectivo y no reduce el flujo esplácnico; se requiere un betabloqueador no selectivo.', '', 'La escleroterapia tiene más complicaciones y es inferior a la ligadura; ya no se usa como profilaxis.', 'El TIPS se reserva para sangrado refractario o como TIPS preventivo en Child C durante un sangrado agudo, no para profilaxis primaria.', 'Los nitratos solos no previenen el primer sangrado y causan hipotensión; no se recomiendan.'], ref: 'Baveno VII' }),
    q({ id: 'cirrosis-09', dif: 1, stem: '¿Cuál es el tamizaje de hepatocarcinoma en un paciente con cirrosis?', opts: ['TC trifásica cada año', 'USG ± AFP cada 6 meses', 'AFP sola cada año', 'Biopsia hepática cada año', 'RM con gadolinio cada 3 meses'], ans: 1,
      exp: 'Tamizaje de hepatocarcinoma en todo cirrótico candidato a tratamiento: USG cada 6 meses, con o sin AFP; la TC o la RM se usan para caracterizar los nódulos encontrados.', why: ['La TC no es el tamizaje estándar por radiación, contraste y costo; se usa para caracterizar un nódulo hallado.', '', 'La AFP sola tiene baja sensibilidad y el intervalo anual es largo; solo complementa al USG semestral.', 'La biopsia no es un método de tamizaje; se reserva para nódulos con imagen no concluyente.', 'La RM se usa para caracterizar nódulos o cuando el USG es inadecuado, no como tamizaje trimestral.'], ref: 'AASLD 2023' }),
    q({ id: 'cirrosis-10', dif: 2, stem: 'Ascitis con GASA 0.6, proteínas altas, linfocitos predominantes y ADA alta. ¿Causa?', opts: ['Cirrosis descompensada', 'Tuberculosis peritoneal', 'Insuficiencia cardiaca derecha', 'Síndrome de Budd-Chiari', 'Peritonitis bacteriana espontánea'], ans: 1,
      exp: 'GASA <1.1 con linfocitos y ADA alta sugiere TB peritoneal (o carcinomatosis).', why: ['La ascitis cirrótica tiene GASA ≥1.1 y proteínas bajas; aquí el GASA es de 0.6.', '', 'La ascitis cardiaca tiene GASA ≥1.1 con proteínas altas; aquí el GASA es bajo.', 'El Budd-Chiari causa hipertensión portal con GASA ≥1.1, no de 0.6.', 'La PBE ocurre sobre ascitis cirrótica con GASA ≥1.1 y predominan los PMN, no los linfocitos.'], ref: 'AASLD 2021' }),
    q({ id: 'cirrosis-11', dif: 2, stem: '¿Qué escala se usa para priorizar a los pacientes en la lista de trasplante hepático?', opts: ['Child-Pugh-Turcotte', 'MELD (MELD-Na)', 'Escala de Maddrey', 'APACHE II', 'Clasificación de West Haven'], ans: 1,
      exp: 'El MELD (bilirrubina, INR, creatinina, Na) predice mortalidad a 3 meses y prioriza el trasplante.', why: ['Child-Pugh estima reserva hepática y pronóstico, pero tiene variables subjetivas y no se usa para asignar órganos.', '', 'La función discriminante de Maddrey decide esteroides en hepatitis alcohólica, no la prioridad de trasplante.', 'APACHE II estima mortalidad en terapia intensiva; no es específica de hepatopatía ni ordena la lista.', 'West Haven gradúa la encefalopatía hepática; no predice mortalidad ni ordena la lista de trasplante.'], ref: 'EASL 2018' }),
    q({ id: 'cirrosis-12', dif: 2, stem: 'Paciente con PBE tratada. ¿Qué profilaxis secundaria indicas?', opts: ['Ceftriaxona IV por 7 días', 'Ciprofloxacino VO indefinido', 'Vancomicina oral por 10 días', 'Lactulosa a largo plazo', 'Amoxicilina oral por 4 semanas'], ans: 1,
      exp: 'Tras un episodio de PBE la recurrencia es alta: profilaxis antibiótica indefinida, mientras persista la ascitis, con ciprofloxacino o, como alternativa, TMP-SMX.', why: ['La ceftriaxona por 7 días es la profilaxis en sangrado variceal, no la prevención a largo plazo tras PBE.', '', 'La vancomicina oral trata la colitis por C. difficile; no cubre los gramnegativos entéricos de la PBE.', 'La lactulosa previene la encefalopatía hepática, no la recurrencia de la PBE.', 'Un curso corto no basta: tras una PBE la recurrencia es alta y la profilaxis se mantiene indefinidamente.'], ref: 'AASLD 2021' }),
    q({ id: 'cirrosis-13', dif: 2, stem: '¿Qué fármaco evitas en un paciente con cirrosis y ascitis?', opts: ['Espironolactona', 'Ibuprofeno', 'Lactulosa', 'Ceftriaxona', 'Paracetamol'], ans: 1,
      exp: 'Los AINE inhiben las prostaglandinas que sostienen la perfusión renal: causan LRA, resistencia a diuréticos y sangrado digestivo; para el dolor se prefiere paracetamol hasta 2 g al día.', why: ['La espironolactona es el diurético de elección en la ascitis cirrótica por el hiperaldosteronismo secundario.', '', 'La lactulosa es segura y se usa para tratar y prevenir la encefalopatía hepática.', 'La ceftriaxona es segura y es de elección en la PBE y como profilaxis en el sangrado variceal.', 'El paracetamol hasta 2 g al día es el analgésico preferido en cirrosis, a diferencia de los AINE.'], ref: 'AASLD 2021' }),
    q({ id: 'cirrosis-14', dif: 2, stem: 'Ascitis con 900 PMN, Gram con múltiples bacterias, glucosa 20 mg/dL y LDH alta. ¿Diagnóstico?', opts: ['Peritonitis bacteriana espontánea', 'Peritonitis secundaria (perforación)', 'Ascitis neutrocítica con cultivo negativo', 'Tuberculosis peritoneal', 'Carcinomatosis peritoneal'], ans: 1,
      exp: 'Gram polimicrobiano con glucosa menor de 50 mg/dL y LDH alta (criterios de Runyon) indica peritonitis secundaria por perforación: TC urgente y valoración quirúrgica.', why: ['La PBE es monomicrobiana y suele tener glucosa normal; un Gram polimicrobiano con glucosa baja sugiere perforación.', '', 'La ascitis neutrocítica tiene PMN altos con Gram y cultivo negativos; aquí el Gram muestra múltiples bacterias.', 'La TB peritoneal da predominio de linfocitos y ADA alta, no PMN con flora polimicrobiana.', 'La carcinomatosis da GASA bajo con citología positiva, no 900 PMN con múltiples bacterias.'], ref: 'AASLD 2021' }),
    q({ id: 'cirrosis-15', dif: 2, stem: 'Paciente con encefalopatía hepática recurrente pese a lactulosa. ¿Qué agregas?', opts: ['Metronidazol 500 mg c/8 h crónico', 'Rifaximina 550 mg c/12 h', 'Neomicina 1 g c/6 h indefinida', 'Lorazepam 1 mg nocturno', 'Dieta de 0.5 g/kg de proteína'], ans: 1,
      exp: 'La rifaximina 550 mg cada 12 h, agregada a la lactulosa, reduce las recurrencias de encefalopatía hepática y las hospitalizaciones.', why: ['El metronidazol crónico causa neuropatía periférica; solo se usa a corto plazo si no hay rifaximina.', '', 'La neomicina es ototóxica y nefrotóxica, por lo que ya no se usa como mantenimiento.', 'Las benzodiacepinas precipitan y empeoran la encefalopatía hepática, por lo que deben evitarse.', 'La restricción proteica empeora la sarcopenia; se recomiendan 1.2 a 1.5 g/kg/día de proteína.'], ref: 'AASLD/EASL 2014' }),
    q({ id: 'cirrosis-16', dif: 1, stem: '¿Qué hallazgo explica la trombocitopenia en la cirrosis?', opts: ['Déficit de vitamina K por colestasis', 'Secuestro esplénico por hipertensión portal', 'Infiltración de la médula ósea por hepatocarcinoma', 'Déficit de hierro por sangrado crónico', 'Hemólisis por anemia de células en espuela'], ans: 1,
      exp: 'El bazo congestivo por hipertensión portal secuestra plaquetas (hiperesplenismo) y el hígado enfermo produce menos trombopoyetina; por eso la trombocitopenia es un marcador de hipertensión portal.', why: ['La falta de vitamina K reduce los factores II, VII, IX y X y alarga el INR, pero no baja las plaquetas.', '', 'El hepatocarcinoma rara vez infiltra la médula; la trombocitopenia de la cirrosis aparece sin tumor.', 'La ferropenia por sangrado crónico causa anemia microcítica y suele elevar las plaquetas, no reducirlas.', 'La anemia de células en espuela destruye eritrocitos en el bazo, no plaquetas.'], ref: 'EASL 2018' }),
    q({ id: 'cirrosis-17', dif: 2, stem: 'Paciente con sangrado variceal que persiste pese a ligadura y vasoactivo. ¿Siguiente paso?', opts: ['Propranolol IV y repetir endoscopia en 48 h', 'Balón como puente y TIPS de rescate', 'Derivación quirúrgica portocava urgente', 'Plasma fresco y vitamina K IV', 'Omeprazol en infusión y sucralfato'], ans: 1,
      exp: 'Sangrado variceal refractario a ligadura y vasoactivo: balón de taponamiento (Sengstaken o Linton) o prótesis esofágica como puente, y TIPS de rescate.', why: ['El betabloqueador IV empeora la hipotensión del sangrado activo, y esperar 48 h es inaceptable si sigue sangrando.', '', 'La derivación quirúrgica de urgencia tiene alta mortalidad y fue desplazada por el TIPS.', 'El sangrado variceal se debe a hipertensión portal; corregir el INR no lo detiene.', 'El IBP no reduce la presión portal; sirve en la úlcera péptica, no en el sangrado variceal.'], ref: 'Baveno VII' }),
    q({ id: 'cirrosis-18', dif: 2, stem: 'Cirrótico con disnea al estar de pie que mejora acostado e hipoxemia ortostática. ¿Diagnóstico?', opts: ['Hidrotórax hepático', 'Síndrome hepatopulmonar', 'Hipertensión portopulmonar', 'Tromboembolia pulmonar', 'Neumonía por aspiración'], ans: 1,
      exp: 'Platipnea-ortodeoxia en un cirrótico = síndrome hepatopulmonar: dilataciones vasculares intrapulmonares que se confirman con ecocardiograma con burbujas (aparecen en cavidades izquierdas después del tercer latido).', why: ['El hidrotórax hepático da derrame pleural, casi siempre derecho, sin platipnea ni ortodeoxia.', '', 'La hipertensión portopulmonar es vasoconstricción pulmonar con falla derecha, no dilatación vascular con ortodeoxia.', 'La TEP da disnea súbita con dolor pleurítico y no cambia de forma típica con la posición.', 'La neumonía da fiebre, tos e infiltrado; no explica la hipoxemia que empeora al ponerse de pie.'], ref: 'EASL 2018' }),
    q({ id: 'cirrosis-19', dif: 2, stem: 'Paciente con cirrosis que tiene bilirrubina 3.2, albúmina 2.7, INR 1.9, ascitis moderada y encefalopatía grado 1. ¿Child-Pugh?', opts: ['Child A (5 a 6 puntos)', 'Child B (7 a 9 puntos)', 'Child C (10 a 15 puntos)', 'No calculable sin creatinina', 'No calculable sin sodio sérico'], ans: 2,
      exp: 'Bilirrubina >3 (3) + albúmina <2.8 (3) + INR 1.7–2.3 (2) + ascitis moderada (2–3) + encefalopatía 1–2 (2) ≥12 = Child C.', why: ['Child A es de 5 a 6 puntos; aquí la suma de los cinco datos da 12 a 13 puntos.', 'Child B es de 7 a 9 puntos; aquí la suma es de 12 a 13, que corresponde a clase C.', '', 'La creatinina forma parte del MELD, no de Child-Pugh, que se calcula con los cinco datos dados.', 'El sodio se agrega al MELD-Na; Child-Pugh usa bilirrubina, albúmina, INR, ascitis y encefalopatía.'], ref: 'EASL 2018' }),
    q({ id: 'cirrosis-20', dif: 2, stem: '¿Qué diurético es el pilar del tratamiento de la ascitis cirrótica?', opts: ['Hidroclorotiazida', 'Espironolactona', 'Acetazolamida', 'Furosemida sola', 'Amilorida sola'], ans: 1,
      exp: 'La ascitis cirrótica se debe a hiperaldosteronismo secundario que retiene sodio: la espironolactona es el pilar, sola o con furosemida en proporción 100:40.', why: ['La tiazida no actúa sobre el hiperaldosteronismo y causa hiponatremia; no se usa en la ascitis cirrótica.', '', 'La acetazolamida es un diurético débil y puede precipitar encefalopatía al aumentar el amonio; no se usa en ascitis.', 'La furosemida sola es menos eficaz; se combina con espironolactona en proporción 100:40.', 'La amilorida es menos eficaz y queda como alternativa si la espironolactona causa ginecomastia dolorosa.'], ref: 'AASLD 2021' })
  ]
};
