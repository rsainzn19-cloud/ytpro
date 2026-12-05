// Tema 41 · Enfermedad inflamatoria intestinal (Gastroenterología, semana 7)
const T = { topic: 'eii', subj: 'gastro' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Gastro', vs: 'tu guía', name: 'Guía Gastro · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/16oAVd4UCRwVvWLOsO8DuHlzTN2RKAGSIKTtHIAqqnq4/edit' };

export default {
  lessons: {
    eii: {
      hook: 'Crohn salta y atraviesa toda la pared (fístulas, estenosis, cualquier parte de la boca al ano); la CUCI empieza en el recto, es continua y solo mucosa (diarrea con sangre, megacolon). Y la urgencia es la colitis grave: esteroide IV.',
      nn: [], yt: 'Crohn disease vs ulcerative colitis',
      video: [
        { ch: 'Dos enfermedades distintas', sc: [
          { v: { k: 'title', t: 'Enfermedad inflamatoria intestinal', s: 'Semana 7 · Gastroenterología' },
            say: 'Semana siete de Gastro: la enfermedad inflamatoria intestinal. Son dos enfermedades que el examen te pide distinguir: la enfermedad de Crohn y la colitis ulcerosa crónica idiopática. Vas a ver cómo enferma la pared en cada una, y de ahí salen sus síntomas y su tratamiento.' },
          { v: { k: 'case', t: 'Diarrea con sangre', p: { name: 'Andrés', age: 24, sex: 'H', skin: '#C98B62', hair: '#2A1A12', gown: '#FF9B3D' }, text: 'Tres meses con diarrea con sangre, urgencia y tenesmo. Hoy: 10 evacuaciones con sangre, fiebre de 38.4, FC 112. Hb 9.8, PCR alta.', vit: { Evac: '10/día', FC: '112', T: '38.4', Hb: '9.8' } },
            say: 'Andrés tiene veinticuatro años y tres meses con diarrea con sangre, urgencia y sensación de evacuación incompleta. Hoy llega con diez evacuaciones con sangre, fiebre de treinta y ocho punto cuatro, frecuencia cardiaca de ciento doce y hemoglobina de nueve punto ocho.' },
          { v: { k: 'mech', t: 'Por qué sangra el colon de Andrés',
              nodes: [{ id: 'bac', ic: 'bacteria', l: 'Bacterias', at: [0, 0] }, { id: 'inm', ic: 'immune', l: 'Linfocitos T', st: 'up', at: [1, 0] }, { id: 'tnf', ic: 'hormone', l: 'TNF', st: 'up', at: [2, 0] },
                { id: 'neu', ic: 'cell', l: 'Neutrófilos', st: 'up', at: [2, 1] }, { id: 'muc', ic: 'gut', l: 'Mucosa sangra', st: 'bad', at: [1, 1] }, { id: 'cal', ic: 'gauge', l: 'Calprotectina', st: 'up', at: [2, 2] }],
              links: [['bac', 'inm'], ['inm', 'tnf'], ['tnf', 'neu'], ['neu', 'muc'], ['neu', 'cal']],
              beats: ['bac', 'inm', 'tnf', 'neu', 'muc', 'cal'],
              block: { at: 'tnf', by: 'Infliximab', ic: 'syringe' } },
            say: 'Así se enferma el colon de Andrés: todo empieza con las bacterias normales que viven en él. En la enfermedad inflamatoria, el sistema de defensa deja de tolerarlas y sus linfocitos se activan contra ellas. Los linfocitos sueltan mensajeros de inflamación, y uno de los más importantes es el factor de necrosis tumoral. Ese mensajero atrae neutrófilos, que invaden las criptas de la mucosa: son los abscesos de criptas de la biopsia. La mucosa se llena de úlceras que sangran, y aparecen la diarrea con sangre, la urgencia y el tenesmo. Los neutrófilos también caen a las heces con su proteína, la calprotectina: por eso la calprotectina fecal sale alta. El infliximab es un anticuerpo que atrapa al factor de necrosis tumoral y apaga todo lo que sigue.' },
          { v: { k: 'organ', t: 'Colitis ulcerosa: del recto hacia arriba', scale: 1, ids: ['rectum', 'descending-colon', 'transverse-colon', 'jejunum'], ls: ['Recto: siempre', 'Sube sin saltar', 'Transverso', 'Delgado: respetado'] },
            say: 'Ahora mira dónde está la inflamación de Andrés. Siempre empieza en el recto: por eso hay urgencia y sensación de evacuación incompleta, el tenesmo. De ahí sube sin saltarse nada por el sigmoides y el colon izquierdo, y solo daña la mucosa. Si sigue subiendo alcanza el colon transverso, que es el que se dilata en el megacolon tóxico. El intestino delgado queda respetado: la colitis ulcerosa es solo del colon.' },
          { v: { k: 'organ', t: 'Crohn: en parches, de la boca al ano', scale: 0, ids: ['ileum', 'transverse-colon', 'descending-colon', 'rectum'], ls: ['Íleon terminal', 'Sano entre parches', 'Otro parche', 'Recto respetado'] },
            say: 'En el Crohn el mapa es otro. Lo más común es el íleon terminal, el final del intestino delgado: da dolor en la fosa iliaca derecha y pérdida de peso. Entre dos zonas enfermas queda intestino sano: son las lesiones salteadas. Y aparece otro parche más lejos, porque el Crohn puede afectar de la boca al ano. El recto suele respetarse, pero el ano no: ahí salen fístulas y abscesos perianales.' },
          { v: { k: 'vs', a: 'Crohn', b: 'CUCI', rows: [['Pared', 'Transmural', 'Solo mucosa'], ['Endoscopia', 'Salteada, empedrado', 'Continua, friable'], ['Biopsia', 'Granulomas', 'Abscesos de criptas'], ['Tabaco', 'Empeora', 'Protege']] },
            say: 'Junta las diferencias. El Crohn es transmural, y la colitis ulcerosa daña solo la mucosa. En la endoscopia, el Crohn tiene úlceras salteadas con aspecto de empedrado; la colitis, una mucosa continua y friable. En la biopsia, el Crohn tiene granulomas no caseificantes, y la colitis, abscesos de criptas. Y el tabaco empeora el Crohn, pero protege de la colitis ulcerosa.' },
          { v: { k: 'mech', t: 'Crohn atraviesa la pared',
              nodes: [{ id: 'tra', ic: 'gut', l: 'Toda la pared', st: 'bad', at: [1, 0] }, { id: 'fis', ic: 'vessel', l: 'Fístula', st: 'bad', at: [0, 1] }, { id: 'abs', ic: 'bacteria', l: 'Absceso', st: 'bad', at: [0, 2] },
                { id: 'fib', ic: 'muscle', l: 'Cicatriz', at: [2, 1] }, { id: 'est', ic: 'gut', l: 'Estenosis', st: 'bad', at: [2, 2] }],
              links: [['tra', 'fis'], ['fis', 'abs'], ['tra', 'fib'], ['fib', 'est']],
              beats: ['tra', 'fis', 'abs', 'fib', 'est'] },
            say: 'En el Crohn, la inflamación no se queda en la mucosa: atraviesa toda la pared del intestino, es transmural. Al atravesarla abre túneles hacia otra asa, la vejiga o la piel: son las fístulas. Si el túnel termina en un saco cerrado lleno de pus, se forma un absceso. Cada brote que sana deja una cicatriz que se encoge: es la fibrosis. El íleon se vuelve un tubo estrecho, la estenosis, que obstruye y en el tránsito intestinal da el signo de la cuerda.' },
          { v: { k: 'predict', q: 'Crohn con el íleon terminal resecado. ¿Qué cálculo renal le sale?', opts: ['Oxalato de calcio', 'Fosfato amónico magnésico', 'Cistina'], a: 0,
              then: { k: 'mech', t: 'Sin íleon terminal: qué se pierde',
                nodes: [{ id: 'ile', ic: 'gut', l: 'Íleon enfermo', st: 'bad', at: [0, 0] }, { id: 'sal', ic: 'liver', l: 'Sales biliares', st: 'down', at: [1, 0] }, { id: 'gra', ic: 'fat', l: 'Grasa + calcio', st: 'up', at: [2, 0] },
                  { id: 'oxa', ic: 'crystal', l: 'Oxalato libre', st: 'up', at: [2, 1] }, { id: 'cal', ic: 'stone', l: 'Cálculo renal', st: 'bad', at: [2, 2] },
                  { id: 'b12', ic: 'pill', l: 'Vitamina B12', st: 'down', at: [0, 1] }, { id: 'ane', ic: 'rbc', l: 'Anemia macro', st: 'bad', at: [0, 2] }],
                links: [['ile', 'sal'], ['sal', 'gra'], ['gra', 'oxa'], ['oxa', 'cal'], ['ile', 'b12'], ['b12', 'ane']],
                beats: ['ile', ['sal', 'gra'], ['oxa', 'cal'], ['b12', 'ane']] } },
            say: 'Predice. Un paciente con Crohn al que le quitaron el íleon terminal. ¿Qué cálculo renal le sale?',
            exp: 'Oxalato de calcio, porque sin íleon terminal no se reabsorben las sales biliares. Sin sales biliares la grasa no se absorbe, se queda en el intestino y atrapa al calcio. El oxalato de la comida queda libre, el colon lo absorbe de más y en el riñón forma cálculos. Ese mismo íleon absorbe la vitamina B doce: sin él aparece una anemia macrocítica.' }
        ] },
        { ch: 'Fuera del intestino y diagnóstico', sc: [
          { v: { k: 'vs', a: 'Siguen la actividad', b: 'Independientes', rows: [['Articulaciones', 'Artritis periférica', 'Espondilitis, sacroileítis'], ['Piel', 'Eritema nodoso', 'Pioderma gangrenoso'], ['Ojo y boca', 'Aftas, epiescleritis', 'Uveítis'], ['Vía biliar', '—', 'Colangitis esclerosante']] },
            say: 'Fuera del intestino hay dos grupos. Las manifestaciones que siguen la actividad del intestino, y mejoran al controlarlo: artritis periférica, eritema nodoso, aftas y epiescleritis. Y las que van por su lado: espondilitis y sacroileítis, uveítis, pioderma gangrenoso y colangitis esclerosante primaria, que va sobre todo con la colitis ulcerosa y da fosfatasa alcalina alta.' },
          { v: { k: 'list', t: 'Diagnóstico', items: ['Colonoscopia con ileoscopia y biopsias', 'Entero-TC o RM: intestino delgado y fístulas', 'Calprotectina fecal: inflamatorio vs SII', 'En cada brote: descartar C. difficile e infección', 'Colitis refractaria: buscar CMV'] },
            say: 'El diagnóstico se hace con colonoscopia, entrando al íleon, con biopsias. En Crohn se agrega entero tomografía o entero resonancia para ver delgado y fístulas. La calprotectina fecal, que viene de los neutrófilos, separa la inflamación del intestino irritable y sigue la actividad. Y en cada brote se descarta infección, sobre todo Clostridioides difficile, y en la colitis refractaria, citomegalovirus.' },
          { v: { k: 'range', t: 'Truelove y Witts: evacuaciones con sangre', unit: 'al día', min: 0, max: 15,
              bands: [[3, 'Leve', 'info'], [5, 'Moderada', 'warn'], [15, 'Grave si sistémico', 'bad']],
              stops: [2, 4, 10], at: [0, 2, 3] },
            say: 'La gravedad de la colitis ulcerosa se mide con Truelove y Witts, y empieza por contar las evacuaciones con sangre al día. Con menos de cuatro, el brote es leve. Con cuatro o cinco, es moderado. Con seis o más puede ser grave, y Andrés tiene diez.' },
          { v: { k: 'list', t: 'Grave: 6 o más y al menos uno de', items: ['FC mayor de 90', 'T mayor de 37.8 °C', 'Hb menor de 10.5', 'VSG mayor de 30'] },
            say: 'Para llamarlo grave, además de seis o más evacuaciones con sangre, necesitas al menos un dato de que todo el cuerpo sufre. Frecuencia cardiaca mayor de noventa. Temperatura mayor de treinta y siete punto ocho. Hemoglobina menor de diez punto cinco. O sedimentación mayor de treinta.' },
          { v: { k: 'quiz', q: 'Andrés: 10 evacuaciones con sangre, FC 112, T 38.4, Hb 9.8. ¿Qué gravedad tiene?', opts: ['Leve: mesalazina en casa', 'Grave: esteroide IV', 'Moderada: budesonida oral'], a: 1 },
            say: 'Pausa. Andrés tiene diez evacuaciones con sangre, taquicardia, fiebre y anemia. ¿Qué gravedad tiene y qué haces?',
            exp: 'Es colitis ulcerosa grave por Truelove y Witts. Se hospitaliza con metilprednisolona intravenosa, profilaxis de trombosis y se descarta difficile y citomegalovirus.' }
        ] },
        { ch: 'Tratamiento', sc: [
          { v: { k: 'flow', t: 'CUCI por escalones', steps: ['Leve-moderada: mesalazina oral + rectal', 'Sin respuesta: budesonida MMX o prednisona', 'Mantener: tiopurina o biológico', 'Grave: metilprednisolona IV', 'Sin respuesta día 3: infliximab o ciclosporina', 'Refractaria o megacolon: colectomía'] },
            say: 'Colitis ulcerosa por escalones. Leve a moderada: mesalazina, que apaga la inflamación al tocar la mucosa. Por eso va por el recto: supositorio en la proctitis, y enema más mesalazina oral en la colitis izquierda. Sin respuesta, budesonida de liberación en el colon o prednisona. Si necesitó esteroide, para mantener se usa azatioprina o un biológico. En el brote grave, metilprednisolona intravenosa; si al tercer día no responde, rescate con infliximab o ciclosporina. Y si es refractaria o hay megacolon, colectomía, que aquí es curativa porque quita el órgano enfermo.' },
          { v: { k: 'list', t: 'Crohn', items: ['Ileocecal leve: budesonida', 'Moderado-grave: esteroide y biológico temprano', 'Mesalazina: poco papel', 'Perianal: drenaje, setón, antibiótico, anti-TNF', 'Cirugía conservadora: no cura'] },
            say: 'En Crohn, la enfermedad ileocecal leve se trata con budesonida. La moderada a grave, con esteroide para inducir y un biológico temprano. La mesalazina casi no sirve en Crohn, porque la inflamación va más allá de la mucosa. La enfermedad perianal con fístula se drena, se coloca un setón, se da antibiótico y un anti factor de necrosis tumoral. Y la cirugía se hace ahorrando intestino, porque el Crohn vuelve a salir en otro lado: no es curativa.' },
          { v: { k: 'predict', q: 'El TNF mantiene cerrados los granulomas. Con infliximab, ¿qué despierta?', opts: ['Tuberculosis', 'Hepatitis A', 'Sarampión'], a: 0,
              then: { k: 'mech', t: 'Infliximab y la tuberculosis dormida',
                nodes: [{ id: 'inf', ic: 'syringe', l: 'Infliximab', at: [0, 0] }, { id: 'tnf', ic: 'hormone', l: 'TNF', st: 'down', at: [1, 0] }, { id: 'gra', ic: 'cell', l: 'Granuloma roto', st: 'bad', at: [2, 0] },
                  { id: 'tb', ic: 'bacteria', l: 'Bacilo libre', st: 'up', at: [2, 1] }, { id: 'act', ic: 'lung', l: 'TB activa', st: 'bad', at: [2, 2] }],
                links: [['inf', 'tnf', 'brake'], ['tnf', 'gra'], ['gra', 'tb'], ['tb', 'act']],
                beats: [['inf', 'tnf'], 'gra', 'tb', 'act'], at: [0, 2, 3, 4] } },
            say: 'Predice. El factor de necrosis tumoral también mantiene cerrados los granulomas. Si a Andrés le das infliximab, ¿qué infección dormida puede despertar?',
            exp: 'La tuberculosis. El infliximab atrapa al factor de necrosis tumoral, el pegamento que mantiene cerrado un granuloma. Sin ese pegamento, el granuloma de una infección vieja se deshace. El bacilo que dormía ahí queda libre y se multiplica. Aparece una tuberculosis activa, a veces fuera del pulmón o diseminada: por eso se busca la tuberculosis latente antes de empezar.' },
          { v: { k: 'list', t: 'Biológicos y antes de iniciarlos', items: ['Anti-TNF: infliximab, adalimumab', 'Vedolizumab: anti-integrina intestinal', 'Ustekinumab: IL-12 y 23; risankizumab: IL-23', 'Antes: TB latente, VHB, VHC, VIH', 'Vacunas al día'] },
            say: 'Los biológicos: los anti factor de necrosis tumoral, como infliximab y adalimumab; vedolizumab, que bloquea la entrada de linfocitos solo al intestino; ustekinumab, contra las interleucinas doce y veintitrés; y risankizumab, solo contra la veintitrés. Antes de iniciar cualquiera, busca tuberculosis latente con tuberculina o interferón gamma, hepatitis B y C y virus de inmunodeficiencia humana, y pon las vacunas al día.' },
          { v: { k: 'tip', kind: 'trap', t: 'Los esteroides inducen remisión pero NUNCA se usan de mantenimiento en EII.' },
            say: 'Trampa clásica: dejar al paciente con esteroide para mantener la remisión. Los esteroides solo inducen; para mantener se usan tiopurinas o biológicos.' }
        ] },
        { ch: 'Megacolon tóxico y vigilancia', sc: [
          { v: { k: 'predict', q: 'Andrés tiene 10 evacuaciones al día. ¿Qué pasa si le das loperamida?', opts: ['Mejora el brote', 'Se dilata el colon', 'Nada importante'], a: 1,
              then: { k: 'mech', t: 'Megacolon tóxico: por qué se dilata',
                nodes: [{ id: 'bro', ic: 'gut', l: 'Brote grave', st: 'bad', at: [0, 0] }, { id: 'mus', ic: 'muscle', l: 'Músculo quieto', st: 'down', at: [1, 0] }, { id: 'opi', ic: 'pill', l: 'Loperamida', at: [0, 1] },
                  { id: 'k', ic: 'k', l: 'Potasio bajo', st: 'down', at: [1, 1] }, { id: 'dil', ic: 'gut', l: 'Colon > 6 cm', st: 'up', at: [2, 0] }, { id: 'per', ic: 'toxin', l: 'Perforación', st: 'bad', at: [2, 1] }],
                links: [['bro', 'mus'], ['opi', 'mus'], ['k', 'mus'], ['mus', 'dil'], ['dil', 'per']],
                beats: ['bro', 'mus', ['opi', 'k'], 'dil', 'per'], at: [0, 2, 3, 4, 5] } },
            say: 'Predice. Andrés tiene diez evacuaciones al día y pide algo para frenarlas. ¿Qué pasa si le das loperamida?',
            exp: 'Se le puede dilatar el colon: es el camino al megacolon tóxico. En un brote grave, la inflamación baja de la mucosa hasta la capa de músculo. El músculo inflamado se paraliza y deja de empujar. La loperamida, los opioides y el potasio bajo lo paralizan todavía más. El colon se llena de gas y se dilata, sobre todo el transverso, a más de seis centímetros. Si sigue así, la pared se adelgaza y se perfora.' },
          { v: { k: 'big', h: 'Megacolon tóxico', t: '>6 cm', s: 'Colon transverso dilatado más de 6 cm con toxicidad sistémica. Riesgo de perforación.' },
            say: 'La definición: megacolon tóxico es el colon transverso de más de seis centímetros en la radiografía, más toxicidad sistémica: fiebre, taquicardia y leucocitosis.' },
          { v: { k: 'flow', t: 'Manejo del megacolon', steps: ['Ayuno y sonda nasogástrica', 'Esteroide IV y antibiótico', 'Suspender opioides y antidiarreicos', 'Corregir potasio', 'Sin mejoría en 24 a 72 h o perforación: colectomía'] },
            say: 'El manejo ataca cada eslabón. Ayuno y sonda nasogástrica para sacar el gas. Esteroide intravenoso contra la inflamación, y antibiótico por si las bacterias cruzan la pared. Suspender opioides y antidiarreicos, y corregir el potasio, para que el músculo vuelva a moverse. Si no mejora en veinticuatro a setenta y dos horas, o se perfora, colectomía.' },
          { v: { k: 'quiz', q: 'Andrés al día 3 de metilprednisolona: sigue con 9 evacuaciones y PCR alta. ¿Qué sigue?', opts: ['Otra semana de esteroide IV', 'Infliximab o ciclosporina', 'Loperamida y mesalazina oral'], a: 1 },
            say: 'Pausa. Al tercer día de metilprednisolona, Andrés sigue con nueve evacuaciones y la proteína C reactiva alta. ¿Qué sigue?',
            exp: 'Rescate con infliximab o ciclosporina. Si al tercer día de esteroide intravenoso no hay respuesta, esperar aumenta el riesgo de colectomía urgente. Y la loperamida está contraindicada porque favorece el megacolon.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Colitis extensa de 8 años o más: colonoscopia de vigilancia cada 1 a 3 años; anual si hay colangitis esclerosante.' },
            say: 'Perla: años de inflamación aumentan el riesgo de cáncer colorrectal, sobre todo en la colitis ulcerosa extensa. A los ocho años de colitis extensa empieza la colonoscopia de vigilancia cada uno a tres años; con colangitis esclerosante, cada año.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Andrés: final del caso', items: ['C. difficile y CMV negativos', 'Metilprednisolona IV: sin respuesta al día 3', 'Infliximab de rescate: responde', 'TB latente descartada antes', 'Mantenimiento con infliximab'] },
            say: 'A Andrés le descartan difficile y citomegalovirus. Al tercer día de metilprednisolona no responde. Con la tuberculosis latente descartada recibe infliximab de rescate y responde. Se queda con infliximab de mantenimiento y el esteroide se retira poco a poco.' },
          { v: { k: 'mnemo', t: 'Crohn: parches, transmural, granuloma · CUCI: recto, continuo, mucosa', d: 'Brote grave: metilprednisolona IV → día 3 infliximab o ciclosporina → colectomía. Esteroide nunca de mantenimiento.' },
            say: 'Llévate el contraste: Crohn es en parches, transmural y con granulomas; la colitis ulcerosa, desde el recto, continua y de mucosa. Y en el brote grave: metilprednisolona, rescate al tercer día y colectomía si falla.' }
        ] }
      ],
      sections: [
        { h: 'Crohn vs CUCI', html: `
<div class="tablewrap"><table class="mini">
<tr><th></th><th>Enfermedad de Crohn</th><th>Colitis ulcerosa (CUCI)</th></tr>
<tr><td>Localización</td><td>Boca a ano; <b>íleon terminal</b> (+ común); respeta el recto a menudo</td><td><b>Siempre recto</b>, extensión continua proximal; solo colon</td></tr>
<tr><td>Pared</td><td><b>Transmural</b>: fístulas, abscesos, estenosis</td><td>Mucosa/submucosa</td></tr>
<tr><td>Endoscopia</td><td>Lesiones salteadas, úlceras aftosas, <b>empedrado</b></td><td>Continua, friabilidad, pseudopólipos, pérdida de haustras (“tubo de plomo”)</td></tr>
<tr><td>Histología</td><td><b>Granulomas</b> no caseificantes</td><td>Abscesos de criptas</td></tr>
<tr><td>Clínica</td><td>Dolor en FID, diarrea, pérdida de peso, enfermedad perianal</td><td><b>Diarrea con sangre</b>, tenesmo, urgencia</td></tr>
<tr><td>Tabaco</td><td>Empeora</td><td>Protege</td></tr>
<tr><td>Anticuerpos</td><td>ASCA</td><td>p-ANCA</td></tr>
<tr><td>Complicaciones</td><td>Fístulas, estenosis, malabsorción (B12, sales biliares), litiasis de oxalato y biliar</td><td><b>Megacolon tóxico</b>, colangitis esclerosante primaria, cáncer colorrectal</td></tr>
</table></div>` },
        { h: 'Manifestaciones extraintestinales', html: `
<ul>
<li>Siguen la actividad intestinal: <b>artritis periférica</b>, eritema nodoso, aftas, epiescleritis.</li>
<li>Independientes: espondilitis/sacroileítis, uveítis, <b>pioderma gangrenoso</b>, <b>colangitis esclerosante primaria</b> (CUCI; p-ANCA; FA alta; aumenta riesgo de colangiocarcinoma y cáncer de colon).</li>
<li>También: TEV (profilaxis en hospitalizados), anemia (ferropénica y de inflamación), osteoporosis.</li>
</ul>` },
        { h: 'Diagnóstico', html: `
<ul>
<li>Colonoscopia con ileoscopia y <b>biopsias</b> (diagnóstico definitivo). TC o RM enterografía para intestino delgado, fístulas y abscesos (Crohn).</li>
<li>Laboratorio: BH (anemia), PCR, VSG, albúmina, <b>calprotectina fecal</b> (distingue inflamatorio de SII y sigue la actividad).</li>
<li>Siempre descartar infección en un brote: coprocultivo, <b>C. difficile</b>, parásitos; CMV en colitis refractaria.</li>
<li>Gravedad de CUCI (<b>Truelove y Witts</b>): grave = ≥6 evacuaciones con sangre + ≥1 de FC &gt;90, T &gt;37.8 °C, Hb &lt;10.5, VSG &gt;30.</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li><b>CUCI leve-moderada</b>: <b>mesalazina (5-ASA)</b> oral + rectal (supositorio en proctitis, enema en colitis izquierda). Sin respuesta → budesonida MMX o prednisona.</li>
<li><b>Esteroides</b>: solo para inducir remisión; nunca de mantenimiento.</li>
<li><b>Mantenimiento</b> en moderada-grave: tiopurinas (azatioprina; medir TPMT), metotrexato (Crohn), biológicos: <b>anti-TNF</b> (infliximab, adalimumab), vedolizumab (anti-integrina, intestinal), ustekinumab/risankizumab (anti-IL-12/23, IL-23); pequeñas moléculas (tofacitinib, upadacitinib, ozanimod).</li>
<li><b>Crohn</b>: budesonida (ileocecal leve), esteroide sistémico en brote moderado-grave; estrategia temprana con biológico ± inmunomodulador. La mesalazina tiene poco papel. Fístula perianal: antibiótico + drenaje (setón) + anti-TNF. Cirugía conservadora (resección/estricturoplastia): no es curativa.</li>
<li><b>CUCI grave</b>: hospitalizar, <b>metilprednisolona IV</b>, profilaxis de TEV, descartar <i>C. difficile</i>/CMV; sin respuesta al día 3 → <b>infliximab o ciclosporina</b>; refractaria, perforación o megacolon → <b>colectomía</b> (curativa en CUCI).</li>
<li>Antes de biológicos: <b>TB latente</b> (IGRA/PPD), VHB, VHC, VIH, vacunas.</li>
<li><b>Megacolon tóxico</b>: colon transverso &gt;6 cm + toxicidad sistémica → ayuno, SNG, esteroide IV, antibiótico, evitar opioides/antidiarreicos; cirugía si no mejora en 24–72 h o perfora.</li>
<li>Vigilancia de cáncer: colonoscopia desde los <b>8 años</b> de colitis extensa (anual si hay colangitis esclerosante).</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Joven con dolor en FID, pérdida de peso, fístula perianal, empedrado y granulomas → <b>Crohn</b>.</li>
<li>Diarrea con sangre continua desde el recto → <b>CUCI</b>.</li>
<li>CUCI con FA alta e ictericia → <b>colangitis esclerosante primaria</b> → CPRM.</li>
<li>CUCI grave → <b>esteroide IV</b> y descartar <i>C. difficile</i>.</li>
<li>Antes de infliximab → <b>IGRA o PPD</b>.</li>
<li>Crohn ileal resecado con anemia macrocítica → <b>déficit de B12</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'CUCI: recto, continuo, mucosa, sangre', d: 'Crohn: salteado, transmural, fístulas, íleon terminal, granulomas, el tabaco lo empeora. CUCI: recto, continuo, mucosa, diarrea con sangre, megacolon, colangitis esclerosante.' },
      pearl: 'La calprotectina fecal separa inflamación intestinal (EII, alta) de trastorno funcional (SII, normal).',
      trap: 'En todo brote de EII descarta infección por Clostridioides difficile antes de escalar inmunosupresión.',
      guide: [
        'ECCO 2022/ACG 2019: en Crohn moderado-grave se prefiere biológico temprano (“top-down” en alto riesgo) en vez del escalonamiento lento.',
        'Tu guía menciona 5-ASA para Crohn; las guías actuales no lo recomiendan para inducir ni mantener la remisión en Crohn.'
      ],
      refs: [
        'Rubin DT, et al. ACG Clinical Guideline: Ulcerative colitis in adults. Am J Gastroenterol 2019.',
        'Lichtenstein GR, et al. ACG Clinical Guideline: Management of Crohn’s disease in adults. Am J Gastroenterol 2018 (actualización 2025).',
        'Raine T, et al. ECCO Guidelines on therapeutics in ulcerative colitis. J Crohns Colitis 2022.',
        'Torres J, et al. ECCO Guidelines on therapeutics in Crohn’s disease. J Crohns Colitis 2020.'
      ]
    }
  },

  guias: {
    eii: { src: SRC,
      puntos: [
        'Crohn: lesiones salteadas, transmural, ileocecal; fístulas, estenosis, granulomas, empedrado, signo de la cuerda; ASCA; menos riesgo de cáncer que CUCI.',
        'CUCI: siempre recto con extensión proximal; mucosa y submucosa; diarrea con sangre, tenesmo, megacolon tóxico; colangitis esclerosante y pioderma; p-ANCA.',
        'Diagnóstico: VSG, PCR, calprotectina fecal, coprocultivo y <i>C. difficile</i>, colonoscopia y biopsia (definitivo).',
        'Tratamiento: 5-ASA, esteroides para brotes, inmunomoduladores (azatioprina) o biológicos (infliximab) para mantener; cirugía para fístula, absceso o perforación; proctocolectomía en CUCI.',
        'Vigilancia de cáncer en CUCI 8 años después del diagnóstico, colonoscopia anual.'
      ],
      ojo: ['La 5-ASA prácticamente no se usa ya en Crohn; en enfermedad moderada-grave se prefiere biológico temprano.'],
      cards: [['Signo de la cuerda', 'Estenosis ileal en el tránsito intestinal: Crohn']] }
  },

  cards: [
    ['Crohn: localización más común', 'Íleon terminal'],
    ['CUCI: dónde empieza', 'Siempre en el recto, extensión continua'],
    ['Transmural', 'Crohn (fístulas, abscesos, estenosis)'],
    ['Granulomas no caseificantes', 'Crohn'],
    ['Abscesos de criptas', 'CUCI'],
    ['Tabaco y EII', 'Empeora Crohn, protege de CUCI'],
    ['p-ANCA / ASCA', 'CUCI / Crohn'],
    ['Colangitis esclerosante primaria', 'CUCI (FA alta, riesgo de colangiocarcinoma)'],
    ['Truelove-Witts grave', '≥6 evacuaciones con sangre + FC >90, T >37.8, Hb <10.5 o VSG >30'],
    ['CUCI leve-moderada: tratamiento', 'Mesalazina oral + rectal'],
    ['CUCI grave: tratamiento', 'Metilprednisolona IV; rescate infliximab/ciclosporina o colectomía'],
    ['Esteroides en EII', 'Solo inducción, nunca mantenimiento'],
    ['Antes de anti-TNF', 'Descartar TB latente y VHB'],
    ['Megacolon tóxico', 'Colon >6 cm + toxicidad: esteroide IV, ayuno, cirugía si no mejora'],
    ['Vigilancia de cáncer en colitis', 'Colonoscopia a partir de 8 años de colitis extensa'],
    ['Crohn ileal resecado', 'Déficit de B12, diarrea por sales biliares, litiasis de oxalato']
  ],

  questions: [
    q({ id: 'eii-01', dif: 1, stem: 'Joven de 22 años con dolor en FID, diarrea sin sangre, pérdida de peso y fístula perianal. Colonoscopia: lesiones salteadas con empedrado en íleon terminal. ¿Diagnóstico?', opts: ['Colitis ulcerosa crónica idiopática', 'Enfermedad de Crohn', 'Colitis isquémica', 'Síndrome de intestino irritable', 'Tuberculosis intestinal'], ans: 1,
      exp: 'Lesiones salteadas con empedrado en íleon terminal, pérdida de peso y fístula perianal: inflamación transmural de la enfermedad de Crohn. Recuerda: Crohn salta y fistuliza; la CUCI es continua desde el recto y solo mucosa.', why: ['La CUCI es continua desde el recto, afecta solo la mucosa, da diarrea con sangre y no produce fístulas perianales.', '', 'La colitis isquémica es de adultos mayores, afecta el ángulo esplénico y no da empedrado ileal ni fístulas.', 'El SII es un trastorno funcional sin lesiones endoscópicas, sin pérdida de peso y sin fístulas.', 'Es el diferencial ileocecal en zonas endémicas, pero las lesiones salteadas con empedrado y la fístula perianal son típicas de Crohn.'], ref: 'ACG 2018' }),
    q({ id: 'eii-02', dif: 1, stem: 'Hombre de 30 años con diarrea con sangre, tenesmo y urgencia. Colonoscopia: inflamación continua desde el recto hasta el colon descendente. ¿Diagnóstico?', opts: ['Enfermedad de Crohn con afección colónica', 'Colitis ulcerosa crónica idiopática', 'Diverticulitis aguda', 'Cáncer de colon izquierdo', 'Colitis isquémica'], ans: 1,
      exp: 'Inflamación continua de la mucosa que inicia en el recto: colitis ulcerosa.', why: ['El Crohn de colon suele respetar el recto y da lesiones salteadas, no inflamación continua desde el recto.', '', 'La diverticulitis da dolor en fosa iliaca izquierda y fiebre, no inflamación mucosa continua desde el recto.', 'El cáncer es una lesión focal en la colonoscopia, no una inflamación continua desde el recto.', 'La colitis isquémica respeta casi siempre el recto por su doble irrigación y es de adultos mayores.'], ref: 'ACG 2019' }),
    q({ id: 'eii-03', dif: 2, stem: 'Paciente con CUCI con 9 evacuaciones con sangre, FC 110, T 38.2 °C y Hb 9.6. ¿Tratamiento inicial?', opts: ['Mesalazina oral a dosis alta en casa', 'Hospitalizar y metilprednisolona IV', 'Loperamida y mesalazina en enemas', 'Prednisona oral y control en 1 semana', 'Ciprofloxacino y metronidazol orales'], ans: 1,
      exp: 'Colitis grave (Truelove-Witts): hospitalización, esteroide IV, profilaxis de TEV y descartar infección.', why: ['La mesalazina sirve en brotes leves a moderados; con fiebre, taquicardia y anemia es una colitis grave que se hospitaliza.', '', 'Los antidiarreicos están contraindicados en la colitis grave porque favorecen el megacolon tóxico.', 'La prednisona oral ambulatoria es para el brote moderado; con criterios de Truelove-Witts graves se requiere esteroide IV hospitalario.', 'Los antibióticos no tratan la inflamación de la CUCI; solo se usan si se demuestra infección o hay megacolon.'], ref: 'ACG 2019' }),
    q({ id: 'eii-04', dif: 2, stem: 'El paciente anterior no responde tras 3 días de esteroide IV. ¿Siguiente paso?', opts: ['Prolongar metilprednisolona o hidrocortisona IV', 'Rescate con infliximab o ciclosporina', 'Iniciar azatioprina o metotrexato en monoterapia', 'Agregar mesalazina oral o en enemas', 'Cambiar a budesonida MMX o beclometasona oral'], ans: 1,
      exp: 'Colitis grave sin respuesta al día 3 de esteroide IV: rescate médico con infliximab o ciclosporina. Si el rescate falla en 4 a 7 días, o hay perforación o megacolon, colectomía.', why: ['Prolongar el esteroide IV sin respuesta al día 3 retrasa el rescate y aumenta las complicaciones y la mortalidad quirúrgica.', '', 'Los inmunomoduladores tardan de 2 a 3 meses en actuar; sirven para mantener la remisión, no para rescatar un brote grave.', 'La mesalazina no tiene potencia suficiente para una colitis grave que ya no respondió al esteroide IV.', 'Los esteroides orales de acción local son para brotes leves a moderados de CUCI, no para una colitis grave corticorrefractaria.'], ref: 'ECCO 2022' }),
    q({ id: 'eii-05', dif: 2, stem: 'Antes de iniciar infliximab, ¿qué estudios son obligatorios?', opts: ['Ecocardiograma y péptido natriurético', 'IGRA o PPD y serología de hepatitis B', 'Densitometría ósea y vitamina D', 'Colonoscopia y TC de abdomen', 'Niveles valle y anticuerpos antifármaco'], ans: 1,
      exp: 'Los anti-TNF reactivan TB latente y VHB: se descartan antes de iniciar.', why: ['Solo se pide si hay síntomas de insuficiencia cardiaca, porque los anti-TNF están contraindicados en IC clase III-IV.', '', 'Se indica en pacientes con uso prolongado de esteroides, pero no es requisito para iniciar un anti-TNF.', 'Evalúan actividad y complicaciones de la enfermedad, pero no son requisito de seguridad antes del anti-TNF.', 'Se miden durante el tratamiento ante pérdida de respuesta, no antes de la primera dosis.'], ref: 'ECCO 2022' }),
    q({ id: 'eii-06', dif: 2, stem: 'Paciente con CUCI con FA elevada, prurito y colangiografía con estenosis y dilataciones “en cuentas de rosario”. ¿Diagnóstico?', opts: ['Colangitis biliar primaria', 'Colangitis esclerosante primaria', 'Coledocolitiasis con colangitis', 'Colangiocarcinoma perihiliar', 'Hepatitis autoinmune tipo 1'], ans: 1,
      exp: 'La CEP se asocia a CUCI (p-ANCA) y aumenta el riesgo de colangiocarcinoma y cáncer de colon.', why: ['Es de mujeres de edad media con antimitocondriales positivos y afecta conductos microscópicos, con colangiografía normal.', '', 'El lito da dilatación por arriba de una obstrucción única, no estenosis multifocales en cuentas de rosario.', 'Es una complicación de la CEP; da una estenosis dominante única, no múltiples estenosis y dilataciones difusas.', 'La hepatitis autoinmune da patrón hepatocelular con transaminasas altas y vía biliar normal.'], ref: 'ACG 2019' }),
    q({ id: 'eii-07', dif: 2, stem: 'Paciente con CUCI con distensión abdominal, fiebre, taquicardia y RX con colon transverso de 8 cm. ¿Diagnóstico y conducta inicial?', opts: ['Íleo paralítico; laxantes osmóticos y deambulación', 'Megacolon tóxico; esteroide IV y valoración quirúrgica', 'Vólvulo de sigmoides; descompresión con colonoscopia', 'Pseudoobstrucción colónica; neostigmina IV', 'Diverticulitis complicada; antibiótico y drenaje percutáneo'], ans: 1,
      exp: 'Colon transverso mayor de 6 cm con fiebre y taquicardia en CUCI: megacolon tóxico. Manejo: ayuno, SNG, esteroide IV, antibiótico, suspender opioides y antidiarreicos, y valoración quirúrgica; colectomía si no mejora en 24 a 72 h o si perfora.', why: ['Colon transverso mayor de 6 cm con toxicidad en CUCI no es íleo simple, y los laxantes pueden precipitar perforación.', '', 'El vólvulo da imagen en grano de café y no se acompaña de fiebre ni colitis activa.', 'El síndrome de Ogilvie ocurre sin colitis ni toxicidad; con fiebre y CUCI activa la neostigmina es peligrosa.', 'La diverticulitis da dolor localizado y absceso, no dilatación del colon transverso en un brote de CUCI.'], ref: 'ACG 2019' }),
    q({ id: 'eii-08', dif: 1, stem: '¿Qué hábito empeora la enfermedad de Crohn y parece proteger de la CUCI?', opts: ['Consumo de alcohol', 'Tabaquismo activo', 'Consumo de café', 'Uso frecuente de AINE', 'Dieta alta en fibra'], ans: 1,
      exp: 'El tabaco aumenta el riesgo y la gravedad del Crohn; dejarlo es parte del tratamiento.', why: ['El alcohol no se asocia a empeorar el Crohn ni a proteger de la CUCI; el del efecto opuesto es el tabaco.', '', 'El café no se ha asociado de forma consistente con empeorar el Crohn ni con proteger de la CUCI.', 'Los AINE pueden desencadenar brotes en ambas enfermedades; no protegen de la CUCI.', 'La fibra se asocia a menor riesgo de Crohn, no a empeorarlo; solo se restringe si hay estenosis.'], ref: 'ACG 2018' }),
    q({ id: 'eii-09', dif: 2, stem: 'Paciente con Crohn al que se le resecaron 80 cm de íleon terminal. ¿Qué deficiencia vitamínica esperas?', opts: ['Vitamina C (ácido ascórbico)', 'Vitamina B12 (cobalamina)', 'Vitamina B9 (ácido fólico)', 'Vitamina B6 (piridoxina)', 'Vitamina B1 (tiamina)'], ans: 1,
      exp: 'La B12 (unida a factor intrínseco) se absorbe en el íleon terminal; también se pierden sales biliares (diarrea, litiasis biliar y de oxalato).', why: ['La vitamina C se absorbe sin factor intrínseco a lo largo del intestino delgado; su deficiencia típica es por dieta pobre en frutas y verduras.', '', 'El folato se absorbe en el yeyuno proximal, que en este paciente está conservado.', 'La piridoxina se absorbe en el yeyuno por difusión pasiva y no depende del íleon terminal.', 'La tiamina se absorbe en el yeyuno; su deficiencia típica es por alcoholismo o desnutrición, no por resección ileal.'], ref: 'ACG 2018' }),
    q({ id: 'eii-10', dif: 2, stem: 'Paciente con CUCI limitada al recto (proctitis) leve. ¿Tratamiento de primera línea?', opts: ['Mesalazina oral en dosis estándar', 'Mesalazina en supositorio', 'Prednisona oral en dosis alta', 'Infliximab de inducción', 'Metronidazol oral'], ans: 1,
      exp: 'La proctitis leve se trata con mesalazina tópica en supositorio (más eficaz que la oral).', why: ['La mesalazina oral llega poco al recto y es menos eficaz que la tópica en proctitis; se agrega si no responde.', '', 'Los esteroides sistémicos se reservan para brotes moderados a graves o que no responden a mesalazina.', 'Los biológicos se usan en enfermedad moderada a grave o refractaria, no en proctitis leve.', 'El metronidazol se usa en enfermedad perianal de Crohn o pouchitis, no en la proctitis ulcerosa.'], ref: 'ACG 2019' }),
    q({ id: 'eii-11', dif: 2, stem: 'Paciente con Crohn con brote que mejoró con prednisona; al bajar la dosis recae dos veces. ¿Qué haces?', opts: ['Prednisona o budesonida en dosis baja indefinida', 'Biológico o tiopurina como ahorrador de esteroide', 'Mesalazina o sulfasalazina como ahorrador de esteroide', 'Probióticos o fibra soluble como mantenimiento', 'Ciprofloxacino o metronidazol crónicos como ahorrador'], ans: 1,
      exp: 'Recaer al bajar la prednisona es corticodependencia: hay que iniciar un ahorrador de esteroide para mantener la remisión, como anti-TNF, ustekinumab, vedolizumab o tiopurina, solo o combinado con inmunomodulador.', why: ['Los esteroides, incluida la budesonida, no mantienen la remisión en Crohn y su uso crónico causa osteoporosis, diabetes e infecciones.', '', 'Los aminosalicilatos tienen poca o nula eficacia en Crohn y no permiten retirar el esteroide.', 'Los probióticos y la fibra no han demostrado mantener la remisión en Crohn ni permiten retirar el esteroide.', 'Los antibióticos se usan en complicaciones infecciosas o enfermedad perianal, no como ahorradores de esteroide.'], ref: 'ACG 2018' }),
    q({ id: 'eii-12', dif: 2, stem: '¿Qué estudio no invasivo ayuda a distinguir EII de síndrome de intestino irritable?', opts: ['Sangre oculta en heces', 'Calprotectina fecal', 'Elastasa fecal', 'Anticuerpos antitransglutaminasa', 'Prueba de aliento con lactulosa'], ans: 1,
      exp: 'La calprotectina (proteína de neutrófilos) se eleva en inflamación intestinal y es normal en el SII.', why: ['La sangre oculta es inespecífica: puede ser positiva por hemorroides, pólipos o cáncer, y no mide inflamación.', '', 'La elastasa fecal evalúa la función exocrina del páncreas, no la inflamación de la mucosa intestinal.', 'Sirven para buscar enfermedad celiaca, que es otro diferencial del SII, pero no detectan EII.', 'Se usa para buscar sobrecrecimiento bacteriano, no para distinguir inflamación intestinal de un trastorno funcional.'], ref: 'ACG 2019' }),
    q({ id: 'eii-13', dif: 2, stem: 'Paciente con CUCI con úlcera dolorosa necrótica de bordes violáceos en la pierna. ¿Diagnóstico?', opts: ['Eritema nodoso', 'Pioderma gangrenoso', 'Celulitis por estreptococo', 'Úlcera venosa de estasis', 'Vasculitis leucocitoclástica'], ans: 1,
      exp: 'El pioderma gangrenoso es manifestación extraintestinal de EII (más CUCI); no se debe desbridar (patergia).', why: ['El eritema nodoso da nódulos rojos dolorosos en región pretibial que no se ulceran.', '', 'La celulitis es una placa eritematosa caliente y difusa, sin úlcera necrótica de bordes violáceos.', 'La úlcera venosa es poco dolorosa, de bordes regulares, en el maléolo medial y con datos de insuficiencia venosa.', 'La vasculitis leucocitoclástica da púrpura palpable en piernas, no una úlcera necrótica única de bordes violáceos.'], ref: 'ACG 2019' }),
    q({ id: 'eii-14', dif: 2, stem: 'Paciente con CUCI pancolónica de 10 años de evolución. ¿Qué vigilancia necesita?', opts: ['TC de abdomen con contraste cada año', 'Colonoscopia con biopsias cada 1–3 años', 'Sangre oculta en heces cada año', 'CEA sérico cada 6 meses', 'Colonoscopia cada 10 años como población general'], ans: 1,
      exp: 'La colitis extensa aumenta el riesgo de cáncer colorrectal: colonoscopia desde los 8 años de enfermedad (anual si hay CEP).', why: ['La TC no detecta displasia plana ni lesiones tempranas de la mucosa; no es un método de vigilancia en CUCI.', '', 'La sangre oculta no detecta displasia y su resultado se confunde con el sangrado de la propia colitis.', 'El CEA no sirve para tamizaje ni para detectar displasia; se usa en el seguimiento de un cáncer ya tratado.', 'El intervalo de 10 años es para riesgo promedio; la colitis extensa de más de 8 años tiene mayor riesgo de cáncer.'], ref: 'ACG 2019' }),
    q({ id: 'eii-15', dif: 3, stem: 'Paciente con CUCI con brote refractario que al hospitalizarse tiene diarrea más intensa. ¿Qué debes descartar antes de escalar la inmunosupresión?', opts: ['Hipertiroidismo y enfermedad celiaca', 'Infección por C. difficile y CMV', 'Colitis microscópica y por AINE', 'Intolerancia a lactosa y a fructosa', 'Sobrecrecimiento bacteriano y SII'], ans: 1,
      exp: 'C. difficile complica con frecuencia los brotes de EII; CMV en colitis refractaria a esteroides.', why: ['Pueden dar diarrea, pero no explican un brote refractario ni modifican la decisión de aumentar la inmunosupresión.', '', 'La colitis microscópica es un diagnóstico distinto con mucosa normal; no explica un brote refractario de CUCI ya conocida.', 'Las intolerancias a azúcares dan diarrea osmótica sin sangre y no ponen en riesgo al escalar la inmunosupresión.', 'Son diagnósticos funcionales o menores; en un brote grave lo urgente es descartar infecciones que empeoran con inmunosupresión.'], ref: 'ECCO 2022' })
  ]
};
