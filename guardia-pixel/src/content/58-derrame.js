// Tema 59 · Derrame pleural (Neumología, semana 10)
const T = { topic: 'derrame', subj: 'neumo' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Neumo', vs: 'tu guía', name: 'Guía Neumo · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1by5z7_drpzSNZPiEH1e9SHIx5ui6osaTPySJ1mnDAWg/edit' };

export default {
  lessons: {
    derrame: {
      hook: 'Ante un derrame: ¿trasudado o exudado? Lo deciden los criterios de Light (proteínas y DHL). El trasudado se trata tratando la causa (IC, cirrosis); el exudado se estudia. Y si un derrame paraneumónico tiene pH <7.2, glucosa <60 o pus: sonda.',
      nn: [], yt: 'pleural effusion Light criteria parapneumonic empyema',
      video: [
        { ch: 'Qué es un derrame', sc: [
          { v: { k: 'title', t: 'Derrame pleural', s: 'Semana 10 · Neumología' },
            say: 'Semana diez: el derrame pleural. Entre las dos pleuras siempre hay unos mililitros de líquido; hay derrame cuando se produce de más o se absorbe de menos. Todo el tema gira alrededor de una pregunta: es trasudado o exudado. Vamos a verlo con tres pacientes.' },
          { v: { k: 'case', t: 'Neumonía que no mejora', p: { name: 'Héctor', age: 48, sex: 'H', skin: '#C98B62', hair: '#2A1A12', gown: '#9FD8FF' }, text: 'Día 4 de ceftriaxona + azitromicina por neumonía derecha. Sigue con fiebre y dolor pleurítico. Matidez y murmullo abolido en la base derecha.', vit: { T: '38.8', FR: '26', SpO2: '92%' } },
            say: 'Héctor, de cuarenta y ocho años, lleva cuatro días con ceftriaxona y azitromicina por una neumonía derecha. Sigue con fiebre y le duele el costado al respirar. En la base derecha hay matidez y no se escucha el murmullo vesicular.' },
          { v: { k: 'predict', q: 'Héctor tiene líquido en la base derecha. ¿Qué pasa ahí con las vibraciones vocales?', opts: ['Aumentan', 'Disminuyen', 'No cambian'], a: 1,
              then: { k: 'mech', t: 'Por qué el derrame se oye así',
                nodes: [{ id: 'liq', l: 'Líquido', ic: 'fluid', st: 'bad', at: [1, 1] }, { id: 'vib', l: 'Vibraciones', ic: 'gauge', st: 'down', at: [0, 0] }, { id: 'mur', l: 'Murmullo', ic: 'lung', st: 'down', at: [2, 0] },
                  { id: 'mat', l: 'Matidez', ic: 'bone', at: [0, 2] }, { id: 'traq', l: 'Tráquea desv.', ic: 'airway', at: [2, 2] }],
                links: [['liq', 'vib'], ['liq', 'mur'], ['liq', 'mat'], ['liq', 'traq']],
                beats: ['liq', ['vib', 'mur'], 'mat', 'traq'] } },
            say: 'Antes de seguir, predice. Pones la mano en la espalda de Héctor y le pides que diga treinta y tres. ¿Qué pasa con las vibraciones vocales en la base derecha?',
            exp: 'Disminuyen: el líquido se mete entre las dos pleuras y separa al pulmón de la pared. La voz viaja mal a través del agua, así que las vibraciones disminuyen y el murmullo vesicular casi no se oye. Al percutir, el agua suena maciza: eso es la matidez. Si el derrame es enorme, empuja el mediastino y la tráquea se desvía al lado contrario. En una neumonía sin derrame es al revés: el pulmón sólido transmite mejor y las vibraciones aumentan.' },
          { v: { k: 'organ', t: 'El pulmón derecho de Héctor', scale: 0, stage: 1, ids: ['FMA7364', 'FMA7362', 'FMA7363'],
              ls: ['Neumonía: basal anterior', 'Líquido: abajo y atrás', 'Ángulo costofrénico'] },
            say: 'Mira el pulmón derecho de Héctor; al inicio, cuando las pleuras inflamadas se rozan, puede oírse un frote pleural. La neumonía está en la base, en el segmento basal anterior, y es la causa del derrame. El líquido baja por gravedad, se junta abajo y atrás, y aplasta el segmento basal posterior. También llena el ángulo costofrénico, que en la radiografía se ve borrado.' },
          { v: { k: 'list', t: 'Imagen', items: ['Rx PA: borra el ángulo con más de 200 mL', 'Decúbito lateral: detecta 50 mL', 'USG: el más sensible y guía la punción', 'TC: pleura y pulmón debajo'] },
            say: 'En la radiografía de frente, de pie, el ángulo costofrénico se borra cuando hay más de doscientos mililitros. Acostado de lado, en decúbito lateral, el líquido corre y se ve desde cincuenta mililitros. El ultrasonido es el más sensible: distingue líquido de engrosamiento, ve tabiques y guía la punción. La tomografía muestra la pleura y el pulmón que está debajo.' }
        ] },
        { ch: 'Trasudado o exudado', sc: [
          { v: { k: 'mech', t: 'Dos formas de llenar la pleura',
              nodes: [{ id: 'ic', l: 'Corazón falla', ic: 'heart', st: 'bad', at: [0, 0] }, { id: 'pres', l: 'Presión', ic: 'gauge', st: 'up', at: [1, 0] }, { id: 'tras', l: 'Trasudado', ic: 'fluid', at: [2, 0] },
                { id: 'alb', l: 'Albúmina baja', ic: 'liver', st: 'down', at: [1, 1] },
                { id: 'neu', l: 'Neumonía', ic: 'bacteria', st: 'bad', at: [0, 2] }, { id: 'por', l: 'Capilar poroso', ic: 'vessel', st: 'up', at: [1, 2] }, { id: 'exu', l: 'Exudado', ic: 'enzyme', at: [2, 2] }],
              links: [['ic', 'pres'], ['pres', 'tras'], ['alb', 'tras'], ['neu', 'por'], ['por', 'exu']],
              beats: ['ic', 'pres', 'tras', 'alb', 'neu', 'por', 'exu'] },
            say: 'En la cama de al lado está don Ramiro, con insuficiencia cardiaca: su corazón izquierdo ya no saca bien la sangre. La sangre se represa hacia atrás y sube la presión dentro de los capilares: es la presión hidrostática. Esa presión empuja agua casi sin proteínas hacia la pleura, de los dos lados: es un trasudado. Pasa lo mismo cuando falta albúmina, como en la cirrosis o el síndrome nefrótico: baja la presión oncótica y la sangre ya no retiene el agua. Héctor es distinto: su neumonía está pegada a la pleura. La inflamación abre poros en los capilares de la pleura: aumenta la permeabilidad. Por esos poros sale agua con proteínas, células y deshidrogenasa láctica: es un exudado.' },
          { v: { k: 'vs', a: 'Trasudado', b: 'Exudado', rows: [['Mecanismo', 'Presión hidrostática u oncótica', 'Permeabilidad por inflamación'], ['Causa #1', 'Insuficiencia cardiaca', 'Paraneumónico'], ['Otras', 'Cirrosis, nefrótico, diálisis', 'Cáncer, TB, TEP, pancreatitis, AR'], ['Lado', 'Bilateral casi siempre', 'Unilateral con frecuencia'], ['Qué hacer', 'Tratar la causa', 'Estudiar el líquido']] },
            say: 'Ahora ordena las causas. La insuficiencia cardiaca es la causa número uno de todos los derrames; entre los trasudados le siguen la cirrosis y el síndrome nefrótico. Esos trasudados suelen ser bilaterales y se tratan tratando la causa. Entre los exudados, el más común es el paraneumónico, y le siguen cáncer, tuberculosis, tromboembolia y pancreatitis. Suelen ser de un solo lado, y se estudian puncionando el líquido.' },
          { v: { k: 'list', t: 'Criterios de Light: exudado si hay uno', items: ['Proteínas pleura entre suero mayor de 0.5', 'DHL pleura entre suero mayor de 0.6', 'DHL pleural mayor de 2/3 del límite normal'] },
            say: 'Los criterios de Light miden justo lo que se escapó por los poros. Es exudado si cumple al menos uno. Proteínas del líquido entre las del suero, mayor de cero punto cinco. Deshidrogenasa láctica del líquido entre la del suero, mayor de cero punto seis. O deshidrogenasa láctica del líquido mayor de dos tercios del límite superior normal del suero.' },
          { v: { k: 'predict', q: 'Don Ramiro lleva tres días con furosemida. ¿Qué le pasa a las proteínas de su líquido pleural?', opts: ['Se concentran', 'Se diluyen', 'No cambian'], a: 0,
              then: { k: 'mech', t: 'Trampa: el diurético disfraza el trasudado',
                nodes: [{ id: 'fur', l: 'Furosemida', ic: 'pill' }, { id: 'agua', l: 'Sale agua', ic: 'fluid', st: 'down' }, { id: 'prot', l: 'Proteínas', ic: 'enzyme', st: 'up' },
                  { id: 'light', l: 'Light: exudado', ic: 'gauge', st: 'bad' }, { id: 'grad', l: 'Gradiente >1.2', ic: 'liver', st: 'ok' }],
                links: [['fur', 'agua'], ['agua', 'prot'], ['prot', 'light'], ['light', 'grad']],
                beats: ['fur', 'agua', 'prot', 'light', 'grad'] } },
            say: 'Predice. Don Ramiro lleva tres días con furosemida cuando le puncionan el derrame. ¿Qué les pasa a las proteínas de su líquido pleural?',
            exp: 'Se concentran, y es una trampa clásica. La furosemida saca agua del líquido pleural más rápido de lo que salen las proteínas. Las proteínas quedan concentradas en menos agua. Entonces Light puede decir exudado aunque sea un trasudado. Resta la albúmina del líquido a la del suero: si ese gradiente es mayor de uno punto dos, es trasudado, como el uno punto seis de don Ramiro.' },
          { v: { k: 'quiz', q: 'Proteínas pleura/suero 0.7, DHL pleura/suero 0.4. ¿Qué es?', opts: ['Trasudado', 'Exudado', 'Indeterminado'], a: 1 },
            say: 'Pausa. El cociente de proteínas es cero punto siete y el de deshidrogenasa láctica, cero punto cuatro. ¿Trasudado o exudado?',
            exp: 'Exudado. Basta un criterio de Light, y el de proteínas es mayor de cero punto cinco. No importa que la deshidrogenasa láctica no cumpla.' }
        ] },
        { ch: 'Pistas del líquido', sc: [
          { v: { k: 'list', t: 'Qué te dice el líquido', items: ['pH menor de 7.2 y glucosa baja: empiema, AR, TB, cáncer', 'Linfocitos y ADA mayor de 40: tuberculosis', 'Amilasa alta: pancreatitis o rotura esofágica', 'Triglicéridos mayor de 110: quilotórax', 'Hto pleural mayor de 50% del sérico: hemotórax'] },
            say: 'Una vez que es exudado, el líquido da pistas. pH menor de siete punto dos con glucosa baja: empiema, artritis reumatoide, tuberculosis o cáncer. Linfocitos con adenosina desaminasa mayor de cuarenta: tuberculosis. Amilasa alta: pancreatitis o rotura de esófago. Triglicéridos mayores de ciento diez: quilotórax. Y hematocrito pleural mayor de la mitad del de la sangre: hemotórax.' },
          { v: { k: 'case', t: 'Otro paciente: derrame linfocítico', p: { name: 'Lorena', age: 30, sex: 'M', skin: '#D9A07A', hair: '#2A1A12', gown: '#9FD8FF' }, text: 'Fiebre y sudoración nocturna de 3 semanas. Derrame izquierdo moderado. Exudado con 85% linfocitos y ADA 72.', vit: { ADA: '72', Linfos: '85%' } },
            say: 'Lorena, de treinta años, tiene tres semanas con fiebre y sudoración nocturna y un derrame izquierdo. El líquido es exudado, con ochenta y cinco por ciento de linfocitos y adenosina desaminasa de setenta y dos.' },
          { v: { k: 'mech', t: 'Pleuritis tuberculosa: pocos bacilos, mucha reacción',
              nodes: [{ id: 'foc', l: 'Foco pulmonar', ic: 'lung', at: [0, 0] }, { id: 'bac', l: 'Pocos bacilos', ic: 'bacteria', at: [1, 0] }, { id: 'lin', l: 'Linfocitos T', ic: 'immune', st: 'up', at: [2, 0] },
                { id: 'ada', l: 'ADA >40', ic: 'enzyme', st: 'up', at: [2, 1] }, { id: 'cul', l: 'Cultivo neg.', ic: 'bacteria', st: 'down', at: [0, 1] }, { id: 'gra', l: 'Granulomas', ic: 'cell', at: [1, 1] }],
              links: [['foc', 'bac'], ['bac', 'lin'], ['lin', 'ada'], ['bac', 'cul'], ['lin', 'gra']],
              beats: ['foc', 'bac', 'lin', 'ada', 'cul', 'gra'] },
            say: 'En Lorena, un foco de tuberculosis pegado a la pleura se abrió hacia el espacio pleural. Entran muy pocos bacilos, pero la pleura reacciona con fuerza contra ellos: es una reacción de hipersensibilidad. Llegan linfocitos T en masa, y por eso el exudado es linfocítico. Los linfocitos y macrófagos activados liberan adenosina desaminasa, que sube por encima de cuarenta. Como hay tan pocos bacilos, el cultivo del líquido casi siempre sale negativo. Lo que confirma es la biopsia pleural, que muestra los granulomas.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Pleuritis TB: exudado linfocítico con ADA >40. El cultivo del líquido casi siempre sale negativo; la biopsia pleural confirma. Se trata con RIPE.' },
            say: 'Perla: en la práctica no esperes el cultivo. Con un exudado linfocítico y adenosina desaminasa alta en zona endémica, a Lorena se le inicia el tratamiento antifímico de cuatro fármacos.' }
        ] },
        { ch: 'Paraneumónico y empiema', sc: [
          { v: { k: 'mech', t: 'Bacterias en la pleura: por qué baja el pH',
              nodes: [{ id: 'bac', l: 'Bacterias', ic: 'bacteria', st: 'bad' }, { id: 'neu', l: 'Neutrófilos', ic: 'immune', st: 'up' }, { id: 'glu', l: 'Glucosa <60', ic: 'glucose', st: 'down' },
                { id: 'aci', l: 'pH <7.2', ic: 'acid', st: 'bad' }, { id: 'fib', l: 'Tabiques', ic: 'clot' }],
              links: [['bac', 'neu'], ['neu', 'glu'], ['glu', 'aci'], ['neu', 'fib']],
              beats: ['bac', 'neu', 'glu', 'aci', 'fib'],
              block: { at: 'bac', by: 'Sonda + antibiótico', ic: 'catheter' } },
            say: 'Volvamos con Héctor: las bacterias de su neumonía pasaron del pulmón al líquido pleural. Llegan neutrófilos a pelear, y el líquido se llena de células y se pone turbio. Bacterias y neutrófilos se comen la glucosa del líquido, y la glucosa baja de sesenta. Al quemarla sin oxígeno producen ácido láctico y dióxido de carbono, y el pH cae debajo de siete punto dos. La inflamación además deposita fibrina, que levanta tabiques y encierra el líquido en bolsas. El antibiótico solo no limpia esa colección ácida y encerrada: hay que vaciarla con una sonda pleural mientras sigue el antibiótico.' },
          { v: { k: 'quiz', q: 'Héctor: líquido turbio, pH 7.05, glucosa 38, Gram con cocos positivos. ¿Qué haces?', opts: ['Meropenem y observar', 'Sonda y antibiótico', 'Punción en una semana'], a: 1 },
            say: 'Pausa. Puncionan a Héctor: líquido turbio, pH de siete punto cero cinco, glucosa de treinta y ocho y cocos grampositivos. ¿Qué haces?',
            exp: 'Colocar sonda pleural y continuar el antibiótico. Con pH ácido, glucosa baja y bacterias en el Gram es un derrame paraneumónico complicado: hay que drenarlo.' },
          { v: { k: 'range', t: 'pH del líquido en un paraneumónico', min: 6.8, max: 7.8,
              bands: [[7.2, 'Complicado: sonda', 'bad'], [7.8, 'Solo antibiótico', 'ok']],
              stops: [7.45, 7.05] },
            say: 'Con un pH de siete punto dos o más, el derrame paraneumónico es simple y basta el antibiótico. Por debajo de siete punto dos es complicado: Héctor tiene siete punto cero cinco, así que lleva sonda.' },
          { v: { k: 'vs', a: 'No complicado', b: 'Complicado o empiema', rows: [['pH', '7.2 o más', 'Menor de 7.2'], ['Glucosa', '60 o más', 'Menor de 60'], ['Gram o cultivo', 'Negativo', 'Positivo o pus franco'], ['Aspecto', 'Libre', 'Tabicado'], ['Manejo', 'Solo antibiótico', 'Antibiótico + sonda pleural']] },
            say: 'El pH no es la única señal. También piden sonda una glucosa menor de sesenta, un Gram o un cultivo positivos, un líquido tabicado en el ultrasonido o pus franco, que es el empiema. Si no hay ninguna, el derrame no es complicado: corre libre y basta el antibiótico.' },
          { v: { k: 'mech', t: 'Empiema tabicado: cómo se destapa',
              nodes: [{ id: 'pus', l: 'Pus', ic: 'bacteria', st: 'bad', at: [0, 1] }, { id: 'tab', l: 'Tabiques', ic: 'clot', st: 'up', at: [1, 0] }, { id: 'esp', l: 'Pus espeso', ic: 'dna', st: 'up', at: [1, 2] },
                { id: 'bol', l: 'Bolsas', ic: 'fluid', at: [2, 1] }, { id: 'nod', l: 'No drena', ic: 'catheter', st: 'bad', at: [2, 2] }],
              links: [['pus', 'tab'], ['pus', 'esp'], ['tab', 'bol'], ['esp', 'bol'], ['bol', 'nod']],
              beats: ['pus', ['tab', 'esp'], 'bol', 'nod'],
              block: [{ at: 'tab', by: 'Alteplasa: rompe fibrina', ic: 'syringe' }, { at: 'esp', by: 'DNasa: adelgaza el pus', ic: 'syringe' }] },
            say: 'Si sale pus franco es un empiema: sonda pleural y un antibiótico que cubra anaerobios, como ampicilina con sulbactam. Con los días, la fibrina levanta tabiques y el material genético de los neutrófilos muertos vuelve el pus espeso como miel. El líquido queda repartido en bolsas que no se comunican. Por la sonda sale muy poco y la fiebre sigue: la sonda ya no drena. La alteplasa, un activador del plasminógeno, rompe la fibrina de los tabiques. La desoxirribonucleasa corta ese material genético y adelgaza el pus; las dos se meten juntas por la sonda. Si aun así no drena, toca cirugía: toracoscopia o decorticación.' }
        ] },
        { ch: 'Cierre y otros escenarios', sc: [
          { v: { k: 'predict', q: 'Derrame maligno masivo: le sacan 3 litros de golpe. ¿Qué arriesgas?', opts: ['Edema de ese pulmón', 'Infarto de ese pulmón', 'Fibrosis de ese pulmón'], a: 0,
              then: { k: 'mech', t: 'Edema por reexpansión',
                nodes: [{ id: 'sac', l: 'Sacas 3 L', ic: 'syringe' }, { id: 'neg', l: 'Succión', ic: 'gauge', st: 'up' }, { id: 'reex', l: 'Se reabre', ic: 'lung' },
                  { id: 'cap', l: 'Capilar dañado', ic: 'vessel', st: 'bad' }, { id: 'ede', l: 'Edema', ic: 'fluid', st: 'bad' }],
                links: [['sac', 'neg'], ['neg', 'reex'], ['reex', 'cap'], ['cap', 'ede']],
                beats: ['sac', 'neg', 'reex', 'cap', 'ede'] } },
            say: 'Última predicción. Una paciente con cáncer de mama tiene un derrame enorme, y le sacan tres litros de golpe. ¿Qué arriesgas?',
            exp: 'Edema pulmonar de ese mismo lado: se llama edema por reexpansión. Al sacar tanto líquido de golpe, la presión dentro del tórax se vuelve muy negativa y succiona. El pulmón, que llevaba días aplastado, se reabre de un jalón. Sus capilares, dañados por el estiramiento y la falta de oxígeno, dejan escapar líquido al alvéolo. Aparecen tos, disnea e hipoxemia: por eso nunca saques más de uno a uno y medio litros por vez.' },
          { v: { k: 'list', t: 'Otros derrames', items: ['Maligno recurrente: catéter tunelizado o pleurodesis', 'Evacuar máximo 1 a 1.5 L por vez', 'Hemotórax: sonda gruesa; cirugía si drena mucho', 'Quilotórax: dieta con TCM, octreotida', 'IC típica bilateral: diurético, sin punción'] },
            say: 'Otros escenarios. El derrame maligno que se reproduce se maneja con catéter pleural tunelizado o pleurodesis con talco. El hemotórax necesita sonda gruesa, y toracotomía si drena más de un litro y medio de entrada o más de doscientos mililitros por hora. El quilotórax, dieta con triglicéridos de cadena media y octreotida. Y el derrame bilateral típico de don Ramiro no se punciona: se da diurético.' },
          { v: { k: 'list', t: 'Héctor: final del caso', items: ['Sonda pleural: 600 mL de líquido turbio', 'Tabicado: tPA + DNasa por 3 días', 'Ampicilina-sulbactam', 'Afebril al día 3; se retira la sonda al día 6'] },
            say: 'A Héctor le colocan sonda pleural y drenan seiscientos mililitros de líquido turbio. El ultrasonido muestra tabiques, así que recibe alteplasa y desoxirribonucleasa por la sonda tres días, con ampicilina y sulbactam. Al tercer día ya no tiene fiebre y la sonda se retira al sexto.' },
          { v: { k: 'mnemo', t: 'Light: 0.5 – 0.6 – 2/3', d: 'Uno basta para exudado. Paraneumónico con pH <7.2, glucosa <60, Gram + o pus = sonda.' },
            say: 'Llévate los números de Light: cero punto cinco, cero punto seis y dos tercios; uno basta para exudado. Y en el paraneumónico, pH menor de siete punto dos, glucosa menor de sesenta, Gram positivo o pus significan sonda. Ahora practica con el simulador de pH pleural y el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Causas y clínica', html: `
<ul>
<li><b>Trasudado</b> (↑ hidrostática o ↓ oncótica, bilateral): <b>IC</b> (la causa #1 de derrame), cirrosis (hidrotórax hepático, derecho), síndrome nefrótico, diálisis peritoneal, hipoalbuminemia, atelectasia.</li>
<li><b>Exudado</b> (↑ permeabilidad): <b>paraneumónico</b> (#1 exudado), <b>cáncer</b> (pulmón, mama, linfoma; causa #1 de derrame masivo), <b>TB</b>, TEP, pancreatitis (amilasa), LES/AR (glucosa muy baja en AR), post-cardiotomía, quilotórax, hemotórax.</li>
<li>Clínica: disnea, dolor pleurítico, tos seca; <b>matidez</b>, vibraciones vocales <b>disminuidas</b>, murmullo abolido, frote pleural.</li>
<li>Imagen: RX (borramiento del ángulo costofrénico &gt;200 mL en PA; decúbito lateral detecta &gt;50 mL), <b>USG</b> (más sensible y guía la punción), TC (pleura y parénquima).</li>
</ul>` },
        { h: 'Toracocentesis y análisis', html: `
<ul>
<li>Indicada en derrame nuevo de causa no clara con espesor &gt;1 cm en decúbito/USG. No es necesaria en IC típica bilateral que responde a diuréticos.</li>
<li><b>Criterios de Light</b> (exudado si ≥1): proteínas pleura/suero <b>&gt;0.5</b>; DHL pleura/suero <b>&gt;0.6</b>; DHL pleural <b>&gt;2/3</b> del límite superior normal sérico. Si el paciente con IC recibió diuréticos: <b>gradiente de albúmina suero-pleura &gt;1.2 g/dL</b> o NT-proBNP alto → trasudado.</li>
<li>Pistas: <b>pH &lt;7.2</b> y glucosa &lt;60 → empiema, AR, TB, cáncer, rotura esofágica. <b>Linfocitos</b> → TB, cáncer, linfoma; <b>ADA &gt;40</b> → TB. <b>Amilasa</b> alta → pancreatitis o rotura esofágica. <b>Triglicéridos &gt;110</b> → quilotórax (conducto torácico: trauma, linfoma). Hematocrito pleural &gt;50 % del sérico → hemotórax. Citología para cáncer (repetir si negativa; biopsia por toracoscopia).</li>
</ul>` },
        { h: 'Derrame paraneumónico y empiema', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Tipo</th><th>Características</th><th>Manejo</th></tr>
<tr><td>No complicado</td><td>pH ≥7.2, glucosa ≥60, Gram/cultivo negativos, libre</td><td>Solo antibiótico</td></tr>
<tr><td><b>Complicado</b></td><td><b>pH &lt;7.2</b>, glucosa &lt;60, DHL &gt;1000, loculado o Gram/cultivo +</td><td>Antibiótico + <b>sonda pleural</b></td></tr>
<tr><td><b>Empiema</b></td><td>Pus franco</td><td>Sonda; fibrinolíticos (tPA + DNasa) si está tabicado; <b>toracoscopia/decorticación</b> si falla</td></tr>
</table></div>` },
        { h: 'Otros escenarios', html: `
<ul>
<li><b>Derrame maligno</b> recurrente sintomático: toracocentesis evacuadora (máx 1–1.5 L por vez: edema por reexpansión), <b>catéter pleural tunelizado</b> o <b>pleurodesis</b> (talco).</li>
<li><b>Hemotórax</b>: sonda de grueso calibre; toracotomía si drena &gt;1.5 L de entrada o &gt;200 mL/h.</li>
<li><b>Quilotórax</b>: dieta con triglicéridos de cadena media, octreotida, ligadura del conducto torácico.</li>
<li><b>Pleuritis tuberculosa</b>: exudado linfocítico, ADA alta; cultivo del líquido poco sensible → biopsia pleural; RIPE.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Derrame bilateral en IC descompensada → <b>trasudado</b>: diurético, sin punción.</li>
<li>Proteínas 0.7 y DHL 0.8 de la relación → <b>exudado</b>.</li>
<li>Neumonía con derrame de pH 7.05 → <b>sonda pleural</b>.</li>
<li>Exudado linfocítico con ADA 70 → <b>TB pleural</b>.</li>
<li>Líquido lechoso con triglicéridos 300 → <b>quilotórax</b>.</li>
<li>Derrame con glucosa muy baja en mujer con artritis → <b>AR</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Light: 0.5 · 0.6 · 2/3', d: 'Proteínas pleura/suero >0.5, DHL pleura/suero >0.6, DHL pleural >2/3 del límite superior: con uno basta para exudado.' },
      pearl: 'La IC es la causa más común de derrame pleural (trasudado bilateral); la neumonía es la causa más común de exudado.',
      trap: 'Los criterios de Light clasifican como exudado hasta 25 % de los trasudados por IC tratados con diuréticos: usa el gradiente de albúmina (>1.2 = trasudado).',
      guide: [
        'BTS 2023: el USG torácico es obligatorio para guiar la toracocentesis; los fibrinolíticos intrapleurales (tPA + DNasa) se usan en infección pleural loculada.',
        'Tu guía usa pH <7 para empiema y pH >7.2 como simple; el corte práctico para colocar sonda es pH <7.2.'
      ],
      refs: [
        'Light RW. Pleural effusion. N Engl J Med 2002.',
        'Roberts ME, et al. British Thoracic Society Guideline for pleural disease. Thorax 2023.',
        'Rahman NM, et al. Intrapleural use of tissue plasminogen activator and DNase in pleural infection (MIST2). N Engl J Med 2011.'
      ]
    }
  },

  guias: {
    derrame: { src: SRC,
      puntos: [
        'Trasudado: ICC, cirrosis, nefrótico, ERC (bilateral). Exudado: infecciones, neoplasias, TEP, autoinmunes, trauma, pancreatitis, hemotórax, quilotórax.',
        'Criterios de Light: proteínas &gt;0.5, DHL &gt;0.6, DHL &gt;2/3 del límite superior; colesterol &gt;55 sugiere exudado.',
        'Linfocítico: neoplasia, TB, ICC, quilotórax; neutrofílico: paraneumónico, TEP; ADA: TB; triglicéridos &gt;100: quilotórax.',
        'Paraneumónico simple (pH &gt;7.2, glucosa &gt;40) → antibiótico; complicado (pH &lt;7, glucosa &lt;40) y empiema → sonda, fibrinolíticos, decorticación.',
        'Toracocentesis si hay &gt;10 mm en decúbito lateral; evacuadora 400–500 mL; pleurodesis con talco o doxiciclina.'
      ],
      ojo: ['El corte práctico para colocar sonda en un paraneumónico es <b>pH &lt;7.2</b> o glucosa &lt;60 (BTS), no pH &lt;7.'],
      cards: [['Gradiente de albúmina suero-pleura >1.2', 'Trasudado (aunque Light diga exudado tras diuréticos)']] }
  },

  cards: [
    ['Causa #1 de derrame pleural', 'Insuficiencia cardiaca (trasudado)'],
    ['Causa #1 de exudado', 'Derrame paraneumónico'],
    ['Causa #1 de derrame masivo', 'Cáncer'],
    ['Criterios de Light (exudado)', 'Proteínas P/S >0.5, DHL P/S >0.6, DHL >2/3 del límite superior'],
    ['Exploración del derrame', 'Matidez, vibraciones disminuidas, murmullo abolido'],
    ['Paraneumónico complicado', 'pH <7.2, glucosa <60, Gram/cultivo + o loculado → sonda'],
    ['Empiema', 'Pus: sonda ± fibrinolíticos; decorticación si falla'],
    ['ADA >40 con linfocitos', 'Pleuritis tuberculosa'],
    ['Triglicéridos >110 en líquido', 'Quilotórax'],
    ['Amilasa alta en líquido', 'Pancreatitis o rotura esofágica'],
    ['Glucosa muy baja en líquido', 'Empiema, AR, TB, cáncer'],
    ['Derrame maligno recurrente', 'Catéter tunelizado o pleurodesis']
  ],

  questions: [
    q({ id: 'derrame-01', dif: 1, stem: 'Paciente con IC descompensada y derrame pleural bilateral pequeño. ¿Conducta?', opts: ['Toracocentesis diagnóstica antes del diurético', 'Tratar la IC con diurético y vigilar', 'Sonda pleural bilateral', 'Pleurodesis con talco para evitar recurrencia', 'Antibiótico empírico por posible neumonía'], ans: 1,
      exp: 'Derrame bilateral típico de IC: trasudado; se punciona solo si es atípico, unilateral, con fiebre o no responde.', why: ['En la IC típica con derrame bilateral no se punciona; solo si es unilateral, hay fiebre, dolor o no responde al diurético.', '', 'La sonda pleural se usa en empiema, hemotórax o neumotórax; un trasudado pequeño por IC se resuelve con diurético.', 'La pleurodesis se reserva para derrames recurrentes sintomáticos, sobre todo malignos, no para un trasudado que responde al diurético.', 'No se describen fiebre ni consolidación: el derrame bilateral pequeño en IC descompensada es un trasudado, no un paraneumónico.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-02', dif: 2, stem: 'Líquido pleural: proteínas 4.2 (suero 6.5), DHL 260 (suero 300; límite superior 220). ¿Clasificación?', opts: ['Trasudado', 'Exudado', 'Quilotórax', 'Hemotórax', 'Indeterminado'], ans: 1,
      exp: 'Proteínas 4.2/6.5 = 0.65 (>0.5) y DHL 260/300 = 0.87 (>0.6): exudado.', why: ['Ambos cocientes superan el corte de Light (proteínas 0.65 >0.5 y DHL 0.87 >0.6), y basta uno para exudado.', '', 'El quilotórax se define por triglicéridos mayores de 110 mg/dL en líquido lechoso; aquí no se reporta ese dato.', 'El hemotórax exige un hematocrito pleural mayor del 50 % del sanguíneo; con proteínas y DHL no se puede afirmar.', 'No hay duda: con que se cumpla un solo criterio de Light ya es exudado, y aquí se cumplen dos.'], ref: 'Light, NEJM 2002' }),
    q({ id: 'derrame-03', dif: 2, stem: 'Paciente con neumonía y derrame: pH 7.05, glucosa 35, Gram negativo. ¿Conducta?', opts: ['Solo antibiótico IV', 'Antibiótico + sonda pleural', 'Antibiótico + pleurodesis con talco', 'Decorticación quirúrgica de entrada', 'Antibiótico + esteroide sistémico'], ans: 1,
      exp: 'Derrame paraneumónico complicado: con pH <7.2 o glucosa <60 mg/dL (aquí pH 7.05 y glucosa 35) se coloca sonda pleural y se sigue el antibiótico; el pus o un Gram o cultivo positivo también obligan a drenar.', why: ['Con pH menor de 7.2 y glucosa baja el derrame es complicado; el antibiótico solo no limpia la colección ácida.', '', 'La pleurodesis está contraindicada con infección pleural activa; primero hay que drenar el líquido infectado.', 'La cirugía (VATS o decorticación) se reserva para cuando fallan la sonda y los fibrinolíticos intrapleurales.', 'Los esteroides sistémicos no mejoran el desenlace de la infección pleural; el pH bajo obliga a drenar con sonda.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-04', dif: 2, stem: 'Exudado linfocítico con ADA 85 en un joven con fiebre y pérdida de peso. ¿Diagnóstico?', opts: ['Derrame pleural maligno', 'Pleuritis tuberculosa', 'Derrame paraneumónico', 'Quilotórax', 'Pleuritis viral'], ans: 1,
      exp: 'Exudado linfocítico con ADA >40 en un joven con fiebre y pérdida de peso es muy sugestivo de pleuritis tuberculosa; la biopsia pleural confirma.', why: ['El maligno también es linfocítico, pero suele tener ADA menor de 40; un ADA de 85 en un joven apunta a TB.', '', 'El paraneumónico es de predominio neutrofílico y aparece con neumonía, no con fiebre y pérdida de peso crónicas.', 'El quilotórax puede ser linfocítico, pero es lechoso con triglicéridos mayores de 110 mg/dL y no eleva el ADA.', 'La pleuritis viral da derrames pequeños y autolimitados sin pérdida de peso ni ADA por arriba de 40.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-05', dif: 2, stem: 'Líquido pleural lechoso con triglicéridos de 320 mg/dL tras cirugía torácica. ¿Diagnóstico?', opts: ['Empiema', 'Quilotórax', 'Seudoquilotórax', 'Hemotórax', 'Derrame paraneumónico'], ans: 1,
      exp: 'Líquido lechoso con triglicéridos >110 mg/dL (con quilomicrones) tras cirugía torácica: quilotórax por lesión del conducto torácico.', why: ['El empiema es pus turbio con pH bajo y bacterias; al centrifugarlo se aclara el sobrenadante, y sus triglicéridos no suben.', '', 'El seudoquilotórax es un derrame crónico (AR, TB) con colesterol mayor de 200 y triglicéridos normales.', 'El hemotórax es líquido hemático con hematocrito mayor del 50 % del sanguíneo, no lechoso ni rico en triglicéridos.', 'El paraneumónico acompaña a una neumonía y es un exudado neutrofílico, no un líquido lechoso con triglicéridos de 320.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-06', dif: 2, stem: 'Paciente con IC tratado con furosemida; Light clasifica su derrame como exudado, pero el gradiente de albúmina suero-pleura es 1.6. ¿Interpretación?', opts: ['Exudado verdadero que requiere estudio', 'Trasudado concentrado por el diurético', 'Indeterminado: repetir sin diurético', 'Exudado maligno por infiltración pleural', 'Exudado por pleuritis tuberculosa'], ans: 1,
      exp: 'Los diuréticos concentran el líquido: con ellos Light clasifica como exudado hasta 25 % de los trasudados por IC. Un gradiente de albúmina suero-pleura >1.2 g/dL (aquí 1.6) indica trasudado.', why: ['Tras diurético, Light da falsos exudados en hasta 25 % de las IC; un gradiente de albúmina mayor de 1.2 g/dL reclasifica.', '', 'No hace falta suspender el diurético ni repetir: el gradiente de albúmina mayor de 1.2 g/dL resuelve la discordancia.', 'El gradiente de albúmina de 1.6 indica trasudado; el derrame maligno daría un gradiente menor de 1.2 g/dL.', 'La TB pleural es un exudado verdadero con gradiente de albúmina bajo; el gradiente de 1.6 indica trasudado por IC.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-07', dif: 1, stem: '¿Qué hallazgo de exploración física es típico del derrame pleural?', opts: ['Hiperresonancia con murmullo vesicular abolido', 'Matidez con vibraciones vocales disminuidas', 'Matidez con soplo tubario y egofonía', 'Sonoridad normal con estertores crepitantes', 'Hiperresonancia con espiración prolongada'], ans: 1,
      exp: 'El líquido entre pulmón y pared torácica da matidez a la percusión y amortigua la transmisión de la voz, por eso las vibraciones vocales disminuyen; en la consolidación aumentan.', why: ['La hiperresonancia con murmullo abolido es típica del neumotórax, donde hay aire y no líquido en la pleura.', '', 'El soplo tubario y la egofonía sobre zona mate son de consolidación, donde las vibraciones vocales aumentan.', 'Los estertores crepitantes con percusión normal sugieren edema pulmonar o fibrosis, no líquido pleural.', 'La hiperresonancia con espiración prolongada es propia del enfisema o la crisis asmática, no del derrame.'], ref: 'Light, NEJM 2002' }),
    q({ id: 'derrame-08', dif: 2, stem: 'Empiema loculado que no drena bien con la sonda. ¿Siguiente paso?', opts: ['Retirar la sonda y completar antibiótico oral', 'tPA más DNasa instilados por la sonda', 'Pleurodesis con talco por la sonda', 'Estreptoquinasa intrapleural sola', 'Prolongar el antibiótico IV sin drenaje'], ans: 1,
      exp: 'Infección pleural tabicada que no drena: fibrinolíticos intrapleurales, tPA + DNasa juntos (MIST2), que mejoran el drenaje aunque cada uno solo no sirve. Si fallan, toracoscopia (VATS) con decorticación.', why: ['Retirar la sonda deja colecciones infectadas sin drenar; el empiema tabicado necesita romper los tabiques, no menos drenaje.', '', 'La pleurodesis está contraindicada con infección pleural activa; se usa en derrames malignos recurrentes.', 'En MIST1 la estreptoquinasa sola no redujo la mortalidad ni la necesidad de cirugía; el beneficio se vio con tPA más DNasa.', 'El antibiótico no penetra bien en bolsas de pus tabicadas; sin drenaje eficaz la infección persiste.'], ref: 'MIST2, NEJM 2011' }),
    q({ id: 'derrame-09', dif: 2, stem: 'Mujer con cáncer de mama y derrame pleural masivo recurrente que la limita. ¿Manejo?', opts: ['Toracocentesis de 4 L en una sola sesión', 'Catéter pleural tunelizado permanente', 'Furosemida oral y restricción de sodio', 'Antibiótico empírico y sonda pleural', 'Pleurectomía abierta por toracotomía'], ans: 1,
      exp: 'Derrame maligno recurrente sintomático: catéter pleural tunelizado permanente o pleurodesis con talco, ambos de primera línea; en cada evacuación no se sacan más de 1 a 1.5 L por riesgo de edema por reexpansión.', why: ['Sacar más de 1 a 1.5 L por sesión puede causar edema pulmonar por reexpansión, y además el derrame vuelve a llenarse.', '', 'El derrame maligno es un exudado por infiltración pleural; el diurético no lo controla porque no es un trasudado.', 'No hay datos de infección; el antibiótico y la sonda son para empiema, no para un derrame maligno recurrente.', 'La pleurectomía abierta tiene alta morbilidad y fue desplazada por el catéter tunelizado y la pleurodesis con talco.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-10', dif: 2, stem: 'Derrame izquierdo con amilasa muy elevada y pH 6.8 tras vómito intenso; dolor torácico. ¿Sospecha?', opts: ['Pancreatitis aguda con derrame', 'Rotura esofágica de Boerhaave', 'Empiema por neumonía', 'Adenocarcinoma pulmonar con derrame', 'Tromboembolia pulmonar'], ans: 1,
      exp: 'Amilasa (salival) muy alta y pH muy bajo tras vómito intenso: rotura esofágica espontánea o síndrome de Boerhaave, una urgencia quirúrgica.', why: ['La pancreatitis eleva la amilasa pancreática pero rara vez baja el pH a 6.8; el vómito intenso previo sugiere rotura esofágica.', '', 'El empiema puede bajar el pH, pero no eleva la amilasa del líquido ni se relaciona con vómito intenso.', 'El adenocarcinoma puede elevar la amilasa salival en el líquido, pero no explica el inicio agudo tras vómito.', 'La tromboembolia da dolor y derrame pequeño, pero no eleva la amilasa ni produce un pH tan bajo.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-11', dif: 2, stem: '¿Cuál es el mejor método de imagen para guiar una toracocentesis?', opts: ['Radiografía en decúbito lateral', 'Ultrasonido torácico', 'Tomografía de tórax', 'Radiografía PA y lateral', 'Fluoroscopia torácica'], ans: 1,
      exp: 'El ultrasonido localiza el líquido, detecta tabiques y reduce complicaciones como el neumotórax; la BTS lo recomienda para guiar toda toracocentesis.', why: ['El decúbito lateral detecta 50 mL y muestra si el líquido corre libre, pero no marca el sitio ni guía la aguja.', '', 'La TC muestra pleura y parénquima, pero no guía la punción en tiempo real junto a la cama y radia al paciente.', 'La radiografía PA confirma el derrame (más de 200 mL), pero no localiza tabiques ni el sitio seguro para puncionar.', 'La fluoroscopia radia al paciente y no distingue líquido de engrosamiento pleural ni detecta tabiques.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-12', dif: 2, stem: 'Mujer con AR seropositiva y derrame exudado con glucosa de 15 mg/dL, cultivo negativo. ¿Causa?', opts: ['Pleuritis lúpica', 'Derrame reumatoide', 'Pleuritis tuberculosa', 'Derrame maligno', 'Tromboembolia pulmonar'], ans: 1,
      exp: 'La AR da exudados con glucosa muy baja y pH bajo (también colesterol alto, seudoquilotórax).', why: ['El lupus da exudado con glucosa casi normal (mayor de 60 mg/dL); una glucosa de 15 es típica de la AR.', '', 'La TB pleural puede bajar algo la glucosa, pero rara vez a 15 mg/dL, y aquí el contexto es AR seropositiva.', 'El maligno puede tener glucosa baja con gran carga tumoral, pero en AR seropositiva el derrame reumatoide es lo típico.', 'La tromboembolia da exudado pequeño con glucosa normal, no un derrame con glucosa de 15 mg/dL.'], ref: 'Light, NEJM 2002' }),
    q({ id: 'derrame-13', dif: 2, stem: 'Paciente con trauma torácico; la sonda drena 1,700 mL de sangre al colocarla. ¿Conducta?', opts: ['Vigilar el gasto horario por la sonda', 'Toracotomía urgente en quirófano', 'Pinzar la sonda para hacer tamponade', 'Fibrinolíticos intrapleurales', 'VATS diferida a los 3 a 7 días'], ans: 1,
      exp: 'Hemotórax masivo: un drenaje inicial >1.5 L (aquí 1,700 mL) o >200 mL/h obliga a toracotomía urgente para controlar el sangrado.', why: ['Vigilar el gasto sirve si el drenaje inicial es menor de 1.5 L; con 1,700 mL de entrada ya está indicada la cirugía.', '', 'Pinzar la sonda no detiene el sangrado y oculta la pérdida; la sangre se acumula y comprime el pulmón.', 'Los fibrinolíticos se usan en hemotórax retenido coagulado y estable; con sangrado activo masivo están contraindicados.', 'La VATS a los 3 a 7 días es para hemotórax retenido; un drenaje inicial mayor de 1.5 L exige toracotomía inmediata.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-14', dif: 2, stem: 'Derrame exudado linfocítico con citología negativa en un fumador con pérdida de peso. ¿Siguiente paso si persiste la sospecha?', opts: ['Alta y control con radiografía en 6 meses', 'Biopsia pleural guiada por toracoscopia', 'Antibiótico empírico por 2 semanas', 'Pleurodesis con talco sin diagnóstico', 'Diurético y repetir la radiografía'], ans: 1,
      exp: 'La citología detecta ~60 % de los derrames malignos; si es negativa y persiste la sospecha se repite y se hace biopsia pleural por toracoscopia, que aumenta el rendimiento a más del 90 %.', why: ['Una citología negativa no descarta cáncer: detecta solo alrededor del 60 %, y dar de alta retrasa el diagnóstico.', '', 'Un exudado linfocítico sin fiebre ni consolidación no sugiere infección bacteriana; el antibiótico no aclara el diagnóstico.', 'Antes de la pleurodesis hay que tener diagnóstico; la toracoscopia permite biopsiar y, si es maligno, hacer talco en el mismo acto.', 'El diurético es para trasudados; este es un exudado linfocítico que debe estudiarse con biopsia.'], ref: 'BTS 2023' }),
    q({ id: 'derrame-15', dif: 1, stem: '¿Cuál es el mecanismo del trasudado?', opts: ['Más permeabilidad del capilar pleural', 'Más presión hidrostática o menos presión oncótica', 'Obstrucción del drenaje linfático pleural por tumor', 'Rotura del conducto torácico con fuga de quilo', 'Inflamación pleural por infección bacteriana'], ans: 1,
      exp: 'En el trasudado la pleura está sana: sube la presión hidrostática (IC) o baja la oncótica (cirrosis, nefrótico), y el líquido sale pobre en proteínas.', why: ['El aumento de permeabilidad deja salir proteínas y produce exudado, como en neumonía, cáncer o TB.', '', 'La obstrucción linfática por tumor impide reabsorber proteínas y produce exudado, típico del derrame maligno.', 'La rotura del conducto torácico produce quilotórax, con triglicéridos mayores de 110 mg/dL, no un trasudado.', 'La inflamación por infección aumenta la permeabilidad y produce exudado, como en el derrame paraneumónico.'], ref: 'Light, NEJM 2002' })
  ]
};
