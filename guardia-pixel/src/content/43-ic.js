// Tema 34 · Insuficiencia cardiaca (Cardiología, semana 7)
const T = { topic: 'ic', subj: 'cardio' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Cardio', vs: 'tu guía', name: 'Guía Cardio · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1KD6KncWKFzExg3jRxPwSSYhywjqoqJN6KhAD_fr6TWk/edit' };

export default {
  lessons: {
    ic: {
      hook: 'El corazón que no alcanza: con FEVI reducida hay cuatro fármacos que salvan vidas (los “4 pilares”) y en la descompensación aguda lo que manda es si está húmedo o seco y frío o caliente.',
      nn: [], yt: 'heart failure HFrEF guideline directed medical therapy',
      video: [
        { ch: 'Qué es la insuficiencia cardiaca', sc: [
          { v: { k: 'title', t: 'Insuficiencia cardiaca', s: 'Semana 7 · Cardiología' },
            say: 'Semana siete de Cardio: la insuficiencia cardiaca. Verás por qué un corazón débil se llena de agua, por qué funcionan los cuatro pilares y cómo rescatar un edema agudo.' },
          { v: { k: 'case', t: 'No puede acostarse', p: { name: 'Alfonso', age: 67, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#5BA7E0' }, text: 'Infarto anterior hace 2 años. Disnea de medianos esfuerzos, duerme con 3 almohadas, despierta ahogado, edema de piernas. Ingurgitación yugular, crepitantes, S3.', vit: { FC: '98', PA: '118/74', FEVI: '30%', NTproBNP: '4200' } },
            say: 'Alfonso, de sesenta y siete años, tuvo un infarto anterior hace dos años. Se ahoga con medianos esfuerzos, duerme con tres almohadas, despierta sin aire y tiene las piernas hinchadas. Tiene ingurgitación yugular, crepitantes en las bases y tercer ruido. Su fracción de expulsión es de treinta por ciento.' },
          { v: { k: 'organ', t: 'Dónde empezó la falla de Alfonso', ids: ['left-coronary', 'left-ventricle', 'left-ventricle', 'left-atrium'],
              ls: ['Coronaria izq.: infarto anterior', 'Cicatriz: VI dilatado', 'FEVI 30% · S3', 'Aurícula izq.: presión alta'] },
            say: 'Mira el corazón de Alfonso: ahí empezó todo. Hace dos años se tapó la descendente anterior, rama de la coronaria izquierda, y murió parte del músculo. Esa cicatriz ya no se contrae, y el resto del ventrículo izquierdo se estira y se agranda: es el remodelado. Así dilatado solo saca treinta por ciento de su sangre, y al llenarse de golpe suena el tercer ruido. La sangre que no sale se regresa a la aurícula izquierda, y de ahí al pulmón.' },
          { v: { k: 'mech', t: 'Del ventrículo débil a los síntomas',
              nodes: [{ id: 'pul', l: 'Pulmón húmedo', ic: 'lung', st: 'up', at: [0, 0] }, { id: 'dis', l: 'Ortopnea', ic: 'alveolus', st: 'bad', at: [2, 0] },
                { id: 'vd', l: 'VD se cansa', ic: 'heart', st: 'bad', at: [0, 1] }, { id: 'ven', l: 'Yugular llena', ic: 'vessel', st: 'up', at: [0, 2] },
                { id: 'ede', l: 'Edema, hígado', ic: 'fluid', st: 'bad', at: [2, 2] }],
              links: [['pul', 'dis'], ['pul', 'vd'], ['vd', 'ven'], ['ven', 'ede']],
              beats: ['pul', 'dis', 'vd', 'ven', 'ede'],
              block: { at: 'pul', by: 'Furosemida', ic: 'syringe' },
              at: [0, 1, 2, 3, 4, 6] },
            say: 'En el pulmón, esa presión empuja agua fuera de los vasos: es la congestión pulmonar. Acostado, más sangre regresa al pecho; por eso Alfonso duerme con tres almohadas, despierta ahogado y tiene crepitantes. Luego el ventrículo derecho empuja contra ese pulmón a presión alta, y también falla. La sangre se represa en las venas del cuerpo: yugulares llenas, reflujo hepatoyugular e hígado grande. El agua sale a los tejidos: edema de piernas y ascitis. Por eso la causa número uno de la falla derecha es la falla izquierda. La furosemida saca esa agua por la orina y alivia todo esto, pero no repara el ventrículo: no reduce la mortalidad.' },
          { v: { k: 'range', t: 'Fracción de expulsión (FEVI)', unit: '%', min: 0, max: 80,
              bands: [[40, 'Reducida', 'bad'], [50, 'Levemente reducida', 'warn', 1], [80, 'Preservada', 'ok']],
              stops: [62, 45, 30], at: [0, 2, 3] },
            say: 'La fracción de expulsión es el porcentaje de sangre que sale en cada latido. Cincuenta por ciento o más es preservada; su causa número uno es la hipertensión. De cuarenta y uno a cuarenta y nueve es levemente reducida. Cuarenta o menos es reducida, y su causa número uno es la isquemia: ahí está Alfonso, con treinta. Si con tratamiento sube a más de cuarenta, es con mejoría, y el tratamiento sigue.' },
          { v: { k: 'mech', t: 'FEVI preservada: rígido, no débil',
              nodes: [{ id: 'hta', l: 'Presión alta', ic: 'gauge', st: 'up', at: [0, 0] }, { id: 'pared', l: 'Pared gruesa', ic: 'muscle', st: 'up', at: [1, 0] },
                { id: 'rig', l: 'No se relaja', ic: 'heart', st: 'bad', at: [2, 0] }, { id: 'pll', l: 'P. de llenado', ic: 'gauge', st: 'up', at: [2, 1] },
                { id: 'cong', l: 'Congestión', ic: 'lung', st: 'bad', at: [2, 2] }],
              links: [['hta', 'pared'], ['pared', 'rig'], ['rig', 'pll'], ['pll', 'cong']],
              beats: ['hta', 'pared', 'rig', 'pll', 'cong'] },
            say: 'En la preservada, el culpable típico es la presión alta durante años. Para vencerla, el ventrículo izquierdo engrosa su pared: es la hipertrofia. Una pared gruesa es rígida y no se relaja: expulsa bien, pero se llena mal, y eso es la disfunción diastólica. Para llenarlo hace falta más presión, y esa presión se regresa a la aurícula y al pulmón. Resultado: la misma congestión, aunque la fracción de expulsión sea normal.' },
          { v: { k: 'vs', a: 'NYHA (síntomas)', b: 'ACC/AHA (etapas)', rows: [['I', 'Sin limitación', 'A: riesgo (HTA, DM)'], ['II', 'Con actividad ordinaria', 'B: daño sin síntomas'], ['III', 'Con actividad menor', 'C: síntomas'], ['IV', 'En reposo', 'D: refractaria']] },
            say: 'La NYHA mide síntomas y puede subir o bajar: uno, sin limitación; dos, síntomas con actividad ordinaria; tres, con actividad menor; cuatro, en reposo. Las etapas de la ACC y AHA no regresan: A, en riesgo; B, daño estructural sin síntomas; C, con síntomas, como Alfonso; D, refractaria.' }
        ] },
        { ch: 'Diagnóstico', sc: [
          { v: { k: 'range', t: 'NT-proBNP: el ventrículo estirado', unit: 'pg/mL', min: 0, max: 9000,
              bands: [[125, 'Descarta IC', 'ok'], [300, 'Alto en consulta', 'warn'], [9000, 'Alto también agudo', 'bad']],
              stops: [80, 210, 4200], at: [0, 2, 3] },
            say: 'Cuando el ventrículo se estira, libera péptidos natriuréticos; el más usado es el NT pro BNP. Por debajo de ciento veinticinco, la insuficiencia cardiaca es muy poco probable: su gran valor es descartar. De ciento veinticinco a trescientos ya es alto en consulta, pero en urgencias el corte es trescientos. Alfonso tiene cuatro mil doscientos: su ventrículo está muy estirado. Con BNP los cortes son treinta y cinco en consulta y cien en urgencias. Suben con la edad y la enfermedad renal, y bajan con la obesidad.' },
          { v: { k: 'list', t: 'Estudios', items: ['Ecocardiograma: confirma y mide FEVI', 'ECG: isquemia, FA, BRI', 'Rx: cardiomegalia, Kerley, derrame', 'Na, K, creatinina, TSH', 'Ferritina y saturación: déficit de hierro'] },
            say: 'El ecocardiograma confirma y mide la fracción. El electrocardiograma busca isquemia, fibrilación auricular y bloqueo de rama izquierda. La radiografía, cardiomegalia, líneas B de Kerley y derrame. Y el laboratorio, electrolitos, creatinina, perfil tiroideo y ferritina: el déficit de hierro es común y se trata.' },
          { v: { k: 'list', t: 'Por qué se descompensa', items: ['Falta de apego: sal, fármacos', 'Arritmias: FA', 'Isquemia', 'Infección', 'HTA descontrolada, AINE, embolia'] },
            say: 'Cuando se descompensa, busca el desencadenante: falta de apego a la dieta sin sal o a los fármacos, fibrilación auricular, isquemia, infección, hipertensión descontrolada, antiinflamatorios o embolia pulmonar.' }
        ] },
        { ch: 'Los cuatro pilares', sc: [
          { v: { k: 'mech', t: 'Las alarmas que agrandan el corazón',
              nodes: [{ id: 'gas', l: 'Gasto bajo', ic: 'heart', st: 'down', at: [0, 0] }, { id: 'sns', l: 'Simpático', ic: 'brain', st: 'up', at: [2, 0] },
                { id: 'ang', l: 'Angiotensina', ic: 'kidney', st: 'up', at: [0, 1] }, { id: 'rem', l: 'Remodelado', ic: 'heart', st: 'bad', at: [2, 1] },
                { id: 'ald', l: 'Aldosterona', ic: 'adrenal', st: 'up', at: [0, 2] }, { id: 'sal', l: 'Sal y agua', ic: 'na', st: 'up', at: [2, 2] }],
              links: [['gas', 'sns'], ['gas', 'ang'], ['sns', 'rem'], ['ang', 'rem'], ['ang', 'ald'], ['ald', 'sal']],
              beats: ['gas', 'sns', 'ang', 'ald', 'sal', 'rem'],
              block: [{ at: 'sns', by: 'Betabloqueador', ic: 'pill' }, { at: 'ang', by: 'Sacubitrilo-valsartán', ic: 'pill' }, { at: 'ald', by: 'Espironolactona', ic: 'pill' }],
              at: [0, 2, 3, 4, 5, 6, 7, 8, 9] },
            say: 'Ahora, por qué funcionan los cuatro pilares. Si el corazón de Alfonso bombea poco, el cuerpo cree que le falta sangre y enciende alarmas. La primera es el simpático: acelera el corazón y cierra las arterias. La segunda empieza en el riñón: recibe menos flujo, libera renina y así se forma angiotensina dos. La angiotensina dos ordena a la suprarrenal que libere aldosterona. La aldosterona retiene sal y agua, y la congestión empeora. A la larga, estas alarmas estiran y cicatrizan el músculo: es el remodelado, y el corazón se agranda más. El betabloqueador, como carvedilol, bisoprolol o metoprolol succinato, frena al simpático. El valsartán bloquea la angiotensina y el sacubitrilo cuida los péptidos que hacen orinar sodio; si no se tolera, va un IECA o ARA. La espironolactona bloquea a la aldosterona. El cuarto pilar, dapagliflozina o empagliflozina, hace orinar glucosa y sodio, con o sin diabetes. Los cuatro se inician pronto, a dosis bajas, y juntos reducen la mortalidad.' },
          { v: { k: 'predict', q: 'Alfonso ya toma sacubitrilo-valsartán. ¿Qué péptido usas para seguirlo?', opts: ['El BNP', 'El NT-proBNP', 'Cualquiera de los dos'], a: 1,
              then: { k: 'mech', t: 'El sacubitrilo engaña al BNP',
                nodes: [{ id: 'nep', l: 'Neprilisina', ic: 'enzyme', at: [0, 0] }, { id: 'bnp', l: 'BNP', ic: 'hormone', at: [2, 0] },
                  { id: 'sac', l: 'Sacubitrilo', ic: 'pill', at: [0, 1] }, { id: 'bup', l: 'BNP sube falso', ic: 'hormone', st: 'up', at: [2, 1] },
                  { id: 'nt', l: 'NT-proBNP fiel', ic: 'gauge', st: 'ok', at: [1, 2] }],
                links: [['nep', 'bnp', 'brake'], ['sac', 'nep', 'brake'], ['sac', 'bup']],
                beats: [['nep', 'bnp'], ['sac', 'bup'], 'nt'], at: [0, 2, 3] } },
            say: 'Predice. Alfonso ya toma sacubitrilo con valsartán y quieres seguir su péptido natriurético. ¿Cuál usas?',
            exp: 'El NT pro BNP, porque el sacubitrilo engaña al BNP. En la sangre, una enzima llamada neprilisina rompe al BNP. El sacubitrilo frena a la neprilisina, así que el BNP sube por el fármaco aunque el corazón mejore. Al NT pro BNP no lo rompe la neprilisina: sigue reflejando el estiramiento real del ventrículo.' },
          { v: { k: 'predict', q: 'Alfonso toma enalapril y pasará a sacubitrilo-valsartán. ¿Cuándo lo inicias?', opts: ['Hoy, sin suspender', 'A las 36 horas', 'A las 2 semanas'], a: 1,
              then: { k: 'mech', t: 'IECA más sacubitrilo: bradicinina',
                nodes: [{ id: 'iec', l: 'Enalapril', ic: 'pill', at: [0, 0] }, { id: 'sac', l: 'Sacubitrilo', ic: 'pill', at: [2, 0] },
                  { id: 'bk', l: 'Bradicinina', ic: 'hormone', st: 'up', at: [1, 1] }, { id: 'ede', l: 'Angioedema', ic: 'airway', st: 'bad', at: [1, 2] }],
                links: [['iec', 'bk'], ['sac', 'bk'], ['bk', 'ede']],
                beats: ['iec', 'sac', 'bk', 'ede'], at: [0, 2, 3, 4] } },
            say: 'Predice. Alfonso toma enalapril y lo cambiarás a sacubitrilo con valsartán. ¿Cuándo lo inicias?',
            exp: 'A las treinta y seis horas sin enalapril. El enalapril frena una de las enzimas que destruyen la bradicinina. El sacubitrilo frena la otra, que se llama neprilisina. Con las dos frenadas, la bradicinina se acumula y dilata los vasos. Se hinchan labios, lengua y garganta: es el angioedema.' },
          { v: { k: 'list', t: 'Cuidados de cada pilar', items: ['ARNI: 36 h sin IECA antes (angioedema)', 'BB: iniciar estable y sin congestión', 'Espironolactona: K menor de 5 y TFG mayor de 30', 'iSGLT2: TFG 20 o más', 'Diurético: solo para la congestión'] },
            say: 'El betabloqueador se inicia estable y sin congestión, porque al principio baja un poco la fuerza. La espironolactona retiene potasio: requiere potasio menor de cinco y filtrado mayor de treinta. Los inhibidores de SGLT dos, filtrado de veinte o más. Y el diurético de asa solo quita la congestión.' },
          { v: { k: 'list', t: 'Además', items: ['Ivabradina: sinusal con FC 70 o más pese a BB', 'Hidralazina + nitrato: afroamericanos o intolerancia', 'Hierro IV si ferritina menor de 100', 'DAI: FEVI 35% o menos tras 3 meses', 'Resincronización: + BRI con QRS 150 o más'] },
            say: 'Además: ivabradina si en sinusal la frecuencia sigue en setenta o más pese al betabloqueador; hidralazina con nitrato en afroamericanos o intolerantes a IECA; hierro intravenoso con ferritina menor de cien. Desfibrilador si la fracción sigue en treinta y cinco o menos tras tres meses de tratamiento óptimo, y resincronizador si además hay bloqueo de rama izquierda con QRS de ciento cincuenta o más.' },
          { v: { k: 'tip', kind: 'trap', t: 'En FEVI reducida evita AINE, glitazonas y verapamilo o diltiazem: empeoran la falla.' },
            say: 'Trampa: en la fracción reducida se evitan antiinflamatorios, glitazonas y los calcioantagonistas no dihidropiridínicos como verapamilo y diltiazem, porque empeoran la falla.' },
          { v: { k: 'quiz', q: 'Alfonso, estable, FEVI 30%, con IECA y furosemida. ¿Qué cambia la mortalidad?', opts: ['Duplicar la furosemida', 'Completar los 4 pilares', 'Agregar digoxina diaria'], a: 1 },
            say: 'Pausa. Alfonso, ya estable, toma IECA y furosemida. ¿Qué cambio reduce su mortalidad?',
            exp: 'Cambiar el IECA a sacubitrilo con valsartán, esperando treinta y seis horas, y agregar betabloqueador, espironolactona y un inhibidor de SGLT dos. La furosemida y la digoxina mejoran síntomas pero no la sobrevida.' }
        ] },
        { ch: 'Insuficiencia cardiaca aguda', sc: [
          { v: { k: 'case', t: 'Una madrugada', p: { name: 'Alfonso', age: 67, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#5BA7E0' }, text: 'Comió con sal y olvidó la furosemida. Llega sentado, con espuma rosada, estertores hasta los ápices y piel caliente.', vit: { PA: '210/120', FC: '118', SpO2: '84%', FR: '32' } },
            say: 'Dos meses después, Alfonso come salado en una fiesta y olvida la furosemida. De madrugada llega sentado, ahogado, con espuma rosada y estertores hasta los ápices. Presión de doscientos diez sobre ciento veinte, saturación de ochenta y cuatro y piel caliente.' },
          { v: { k: 'vs', tab: 1, t: 'Falla aguda: los cuatro perfiles', rows: [['Caliente y húmedo', 'El más común', 'Diurético IV ± nitro'], ['Frío y húmedo', 'Choque cardiogénico', 'Dobutamina ± vasopresor'], ['Caliente y seco', 'Compensado', 'Ajustar orales'], ['Frío y seco', 'Le falta volumen', 'Volumen con cuidado']] },
            say: 'La falla aguda se clasifica por perfusión y congestión. Caliente y húmedo, el más común y el de Alfonso: diurético intravenoso y vasodilatador. Frío y húmedo es el choque cardiogénico: necesita inotrópico como dobutamina. Caliente y seco: compensado, se ajusta el tratamiento oral. Frío y seco: le falta volumen, y se repone con cuidado.' },
          { v: { k: 'predict', q: 'Alfonso: edema agudo con PA 210/120. ¿Qué seca el pulmón más rápido?', opts: ['Furosemida IV', 'Nitroglicerina IV', 'Morfina IV'], a: 1,
              then: { k: 'mech', t: 'Edema hipertensivo: abrir venas y arterias',
                nodes: [{ id: 'pa', l: 'PA 210', ic: 'gauge', st: 'up', at: [0, 0] }, { id: 'vi', l: 'VI no vacía', ic: 'heart', st: 'bad', at: [2, 0] },
                  { id: 'ret', l: 'Sangre venosa', ic: 'vessel', st: 'up', at: [0, 2] }, { id: 'pul', l: 'Pulmón inund.', ic: 'lung', st: 'bad', at: [2, 2] }],
                links: [['pa', 'vi'], ['vi', 'pul'], ['ret', 'pul']],
                beats: [['pa', 'vi'], ['ret', 'pul']],
                block: [{ at: 'ret', by: 'Nitro: abre venas', ic: 'syringe' }, { at: 'pa', by: 'Nitro alta: arterias', ic: 'syringe' }],
                at: [0, 2, 3, 4] } },
            say: 'Predice. Alfonso está inundado y con la presión muy alta. ¿Qué le seca el pulmón más rápido?',
            exp: 'La nitroglicerina intravenosa a dosis alta: actúa en minutos, y la furosemida tarda más porque su efecto principal depende de que el riñón orine. La presión altísima no deja que el ventrículo izquierdo se vacíe. La sangre de las venas sigue llegando, y el pulmón se inunda aunque no sobre tanta agua. La nitroglicerina dilata las venas: regresa menos sangre y baja la presión del pulmón. A dosis alta abre también las arterias y el ventrículo se vacía.' },
          { v: { k: 'flow', t: 'Edema agudo de pulmón hipertensivo', steps: ['Sentado, O2 o VMNI (CPAP)', 'Nitroglicerina IV a dosis alta', 'Furosemida IV: 1 a 2.5 × dosis oral', 'Busca el desencadenante', 'No suspender el BB salvo choque'] },
            say: 'Sentado, con oxígeno o ventilación no invasiva con CPAP, que reduce la intubación. Nitroglicerina intravenosa a dosis alta. Furosemida intravenosa, de una a dos veces y media su dosis oral diaria. Busca el desencadenante: en Alfonso, la sal y la furosemida olvidada. Y no le suspendas el carvedilol salvo que esté en choque.' },
          { v: { k: 'quiz', q: 'Edema agudo de pulmón con PA 210/120 y SpO2 84%. ¿Qué es lo primero?', opts: ['Morfina IV y observar', 'CPAP, nitro y furosemida', 'Dobutamina en infusión'], a: 1 },
            say: 'Pausa. Paciente con edema agudo de pulmón, presión de doscientos diez sobre ciento veinte y saturación de ochenta y cuatro. ¿Qué haces primero?',
            exp: 'CPAP o ventilación no invasiva, nitroglicerina intravenosa a dosis alta y furosemida intravenosa. La morfina ya no se recomienda de rutina, y la dobutamina es para el paciente frío y con presión baja.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Alfonso: final del caso', items: ['Sacubitrilo-valsartán, carvedilol, espironolactona, dapagliflozina', 'Furosemida según congestión', 'Ferritina 60: hierro IV', 'A los 3 meses FEVI 32%: DAI', 'Sal menor de 2 g, pesarse diario'] },
            say: 'Alfonso sale del edema agudo con sus cuatro pilares y furosemida según la congestión. Su ferritina es de sesenta: recibe hierro intravenoso. A los tres meses de tratamiento óptimo su fracción sigue en treinta y dos con QRS estrecho: se le coloca un desfibrilador. Aprende a pesarse diario y a consultar si sube dos kilos en tres días.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Los iSGLT2 reducen hospitalizaciones también en FEVI preservada: son el fármaco de primera línea ahí.' },
            say: 'Perla: los inhibidores de SGLT dos reducen hospitalizaciones también en la fracción preservada, donde casi nada más funciona. Ahí, además, se controla la presión.' },
          { v: { k: 'mnemo', t: 'Cuatro pilares: ARNI, BB, ARM, iSGLT2', d: 'FEVI ≤40% reducida. BNP normal casi descarta. Edema agudo: CPAP + nitroglicerina + furosemida. DAI si FEVI ≤35% tras 3 meses.' },
            say: 'Llévate los cuatro pilares: ARNI, betabloqueador, antagonista de mineralocorticoides e inhibidor de SGLT dos. Tres apagan alarmas, y el cuarto hace orinar sodio.' }
        ] }
      ],
      sections: [
        { h: 'Definición y causas', html: `
<ul>
<li>Síndrome clínico (disnea, fatiga, congestión) por una alteración estructural o funcional del corazón, con <b>BNP elevado</b> o congestión demostrada.</li>
<li>Por FEVI: <b>reducida (≤40 %)</b>, levemente reducida (41–49 %), <b>preservada (≥50 %)</b> y con mejoría (subió de ≤40 a &gt;40).</li>
<li>Causas: <b>cardiopatía isquémica</b> (la #1 en FEVI reducida), <b>HTA</b> (la #1 en preservada), valvulopatías, miocardiopatías (dilatada, alcohol, Chagas, periparto), taquicardiomiopatía.</li>
<li><b>Gasto alto</b>: anemia, tirotoxicosis, fístula AV, beriberi, embarazo, sepsis.</li>
<li>Desencadenantes de la descompensación (“FAILURE”): falta de apego (sal, fármacos), arritmias (FA), isquemia, infección, HTA descontrolada, embolia, AINE.</li>
</ul>` },
        { h: 'Clínica y clasificación', html: `
<ul>
<li><b>Izquierda</b>: disnea, <b>ortopnea</b>, disnea paroxística nocturna, estertores, S3, edema pulmonar. <b>Derecha</b>: ingurgitación yugular, reflujo hepatoyugular, hepatomegalia, ascitis, edema de piernas. Causa #1 de falla derecha: la izquierda.</li>
<li><b>NYHA</b> (síntomas): I sin limitación · II con actividad ordinaria · III con actividad menor · IV en reposo.</li>
<li><b>ACC/AHA</b> (etapas, no regresan): A riesgo (HTA, DM) · B daño estructural sin síntomas · C síntomas · D refractaria.</li>
</ul>` },
        { h: 'Diagnóstico', html: `
<ul>
<li><b>BNP &gt;35 pg/mL o NT-proBNP &gt;125</b> (crónico); en agudo BNP &gt;100 o NT-proBNP &gt;300. Su valor predictivo <b>negativo</b> es alto: normal casi descarta IC. Suben con ERC y edad; bajan con obesidad. El sacubitrilo eleva el BNP (usa NT-proBNP).</li>
<li><b>Ecocardiograma</b>: confirma y mide la FEVI, valvas, presión pulmonar.</li>
<li>ECG (isquemia, FA, BRIHH), RX de tórax (cardiomegalia, líneas B de Kerley, redistribución, derrame), BH, creatinina, electrolitos (la <b>hiponatremia</b> da mal pronóstico), TSH, ferritina y saturación (déficit de hierro), glucosa, lípidos.</li>
</ul>` },
        { h: 'Tratamiento crónico con FEVI reducida', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Pilar</th><th>Ejemplos</th><th>Cuidado</th></tr>
<tr><td><b>ARNI</b> (o IECA/ARA)</td><td>Sacubitrilo/valsartán</td><td>36 h sin IECA antes (angioedema); K y creatinina</td></tr>
<tr><td><b>Betabloqueador</b></td><td>Carvedilol, bisoprolol, metoprolol succinato</td><td>Iniciar estable y euvolémico; dosis baja y subir</td></tr>
<tr><td><b>Antagonista de mineralocorticoides</b></td><td>Espironolactona, eplerenona</td><td>K &lt;5.0 y TFG &gt;30; ginecomastia (espironolactona)</td></tr>
<tr><td><b>iSGLT2</b></td><td>Dapagliflozina, empagliflozina</td><td>Con o sin diabetes; TFG ≥20–25</td></tr>
</table></div>
<ul>
<li>Iniciar los cuatro pronto (en semanas), a dosis bajas, y titular. Diurético de asa solo para la congestión.</li>
<li>Otros: <b>ivabradina</b> (ritmo sinusal con FC ≥70 pese a BB), <b>hidralazina + nitrato</b> (afroamericanos o intolerancia a IECA/ARA), <b>hierro IV</b> si ferritina &lt;100 (o 100–299 con saturación &lt;20 %), digoxina (síntomas, FA).</li>
<li>Dispositivos: <b>DAI</b> si FEVI ≤35 % tras ≥3 meses de tratamiento óptimo; <b>resincronización</b> si además BRIHH con QRS ≥150 ms (o ≥130).</li>
<li>Evitar: AINE, glitazonas, calcioantagonistas no dihidropiridínicos (verapamilo, diltiazem) en FEVI reducida.</li>
<li>FEVI preservada: <b>iSGLT2</b>, diurético para la congestión, controlar HTA, FA y peso; finerenona en levemente reducida o preservada.</li>
</ul>` },
        { h: 'Insuficiencia cardiaca aguda', html: `
<ul>
<li>Perfiles por congestión (húmedo/seco) y perfusión (caliente/frío). <b>Húmedo y caliente</b> (el más común): <b>furosemida IV</b> (dosis IV = 1–2.5 veces la oral diaria) ± <b>nitroglicerina</b> si PAS &gt;110.</li>
<li><b>Húmedo y frío</b> (bajo gasto; si además hay hipotensión, choque cardiogénico): <b>inotrópico</b> (dobutamina, milrinona) ± vasopresor (norepinefrina) y diurético.</li>
<li>O₂ si SatO₂ &lt;90 %; <b>VMNI</b> (CPAP/BiPAP) en edema pulmonar con trabajo respiratorio.</li>
<li>No se inicia el betabloqueador en plena descompensación (si ya lo tomaba, se mantiene salvo choque). Busca y trata el desencadenante.</li>
<li>Al egreso: iniciar/optimizar los 4 pilares y revisión temprana (1–2 semanas).</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>FEVI 30 % ya con IECA, BB y diurético → agrega <b>espironolactona</b> e <b>iSGLT2</b> (o cambia IECA por sacubitrilo/valsartán).</li>
<li>Fármaco que <b>no</b> reduce mortalidad → furosemida (o digoxina).</li>
<li>Disnea con BNP normal → busca otra causa.</li>
<li>Edema pulmonar con PA alta → furosemida IV + nitroglicerina.</li>
<li>FEVI 32 % tras 3 meses de tratamiento óptimo → <b>DAI</b>; con BRIHH y QRS 160 → <b>resincronización</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Los 4 pilares: ARNI · BB · ARM · iSGLT2', d: 'Sacubitrilo/valsartán (o IECA/ARA), betabloqueador, espironolactona e iSGLT2: todos reducen la mortalidad en FEVI ≤40 %. El diurético solo quita síntomas.' },
      pearl: 'BNP normal casi descarta insuficiencia cardiaca: su fuerza es el valor predictivo negativo.',
      trap: 'Verapamilo y diltiazem están contraindicados con FEVI reducida (inotrópicos negativos). Para controlar la FC usa betabloqueador o digoxina.',
      guide: [
        'Guías ESC 2021/2023 y AHA 2022: los cuatro pilares se inician juntos o en secuencia rápida; ya no se espera a maximizar uno antes del siguiente.',
        'Tu guía usa los cortes BNP >35 y NT-proBNP >125 (ambulatorio); en urgencias los cortes son BNP >100 y NT-proBNP >300.',
        'Los tres grupos por FEVI (≤40, 41–49 y ≥50 %) son de la AHA 2022 y la ESC 2021. La ESC 2026 dejó solo dos: reducida &lt;50 % y preservada ≥50 %, y pone al iSGLT2 y al antagonista de mineralocorticoides como base con cualquier FEVI. Si el examen no dice la guía, usa los tres grupos.'
      ],
      refs: [
        'McDonagh TA, et al. 2021 ESC Guidelines for heart failure (y actualización 2023). Eur Heart J.',
        'Heidenreich PA, et al. 2022 AHA/ACC/HFSA Guideline for the management of heart failure. Circulation 2022.',
        'McMurray JJV, et al. Dapagliflozin in patients with heart failure and reduced ejection fraction (DAPA-HF). N Engl J Med 2019.',
        'McMurray JJV, et al. Angiotensin–neprilysin inhibition versus enalapril in heart failure (PARADIGM-HF). N Engl J Med 2014.'
      ]
    }
  },

  guias: {
    ic: { src: SRC,
      puntos: [
        'Causas más comunes: <b>enfermedad coronaria, DM e HTA</b>; la diastólica (FEVI preservada) se debe sobre todo a HTA.',
        'Gasto alto: embarazo, anemia, fístulas AV, hipertiroidismo, beriberi, sepsis.',
        'BNP &gt;35 y NT-proBNP &gt;125 pg/mL; alto valor predictivo negativo. Eco TT es el mejor estudio inicial; RX con índice cardiotorácico &gt;0.5 y líneas B de Kerley.',
        'Mal pronóstico: BNP alto, <b>hiponatremia</b>, PAS &lt;120, DM, anemia, S3, hospitalizaciones frecuentes.',
        'Aguda descompensada: furosemida y nitroglicerina; no iniciar BB en esa etapa (si ya lo tomaba, se mantiene salvo choque). Crónica: BB, IECA/ARA, espironolactona, iSGLT2 reducen mortalidad; diuréticos y digoxina solo síntomas.'
      ],
      ojo: [
        'Tu guía pone FEVI reducida en ≤35–40 %; hoy el corte es <b>≤40 %</b> y existe la categoría “levemente reducida” (41–49 %).',
        'El sacubitrilo/valsartán es hoy el bloqueador del SRAA preferido (en lugar del IECA) en FEVI reducida sintomática.'
      ],
      cards: [['Signo de Kussmaul', 'La yugular se ingurgita al inspirar: falla derecha, pericarditis constrictiva']] }
  },

  cards: [
    ['FEVI reducida', '≤40 %'],
    ['FEVI preservada', '≥50 %'],
    ['Causa #1 de IC con FEVI reducida', 'Cardiopatía isquémica'],
    ['Causa #1 de falla derecha', 'Falla izquierda'],
    ['NYHA III', 'Síntomas con actividad menor que la ordinaria; cómodo en reposo'],
    ['Etapa B (ACC/AHA)', 'Daño estructural sin síntomas'],
    ['BNP para descartar IC crónica', '<35 pg/mL (NT-proBNP <125)'],
    ['Los 4 pilares de FEVI reducida', 'ARNI/IECA/ARA, betabloqueador, espironolactona, iSGLT2'],
    ['Betabloqueadores con evidencia en IC', 'Carvedilol, bisoprolol, metoprolol succinato'],
    ['Del IECA al ARNI', 'Suspender el IECA 36 h antes (angioedema)'],
    ['Diurético de asa en IC', 'Quita congestión; no reduce mortalidad'],
    ['Indicación de DAI', 'FEVI ≤35 % tras ≥3 meses de tratamiento óptimo'],
    ['Indicación de resincronización', 'FEVI ≤35 %, BRIHH y QRS ≥150 ms'],
    ['IC aguda húmeda y caliente', 'Furosemida IV ± nitroglicerina'],
    ['IC aguda húmeda y fría', 'Choque cardiogénico: dobutamina/milrinona ± norepinefrina'],
    ['Contraindicados en FEVI reducida', 'Verapamilo, diltiazem, glitazonas, AINE']
  ],

  questions: [
    q({ id: 'ic-01', dif: 1, stem: 'Hombre de 66 años con infarto previo, disnea de medianos esfuerzos y FEVI de 30 %. Toma enalapril y furosemida. ¿Qué fármaco agregas que reduce la mortalidad?', opts: ['Digoxina', 'Bisoprolol', 'Verapamilo', 'Hidroclorotiazida', 'Amlodipino'], ans: 1,
      exp: 'El betabloqueador (carvedilol, bisoprolol o metoprolol succinato) es uno de los cuatro pilares que reducen la mortalidad en FEVI reducida.', why: ['Mejora síntomas y reduce hospitalizaciones, pero no disminuye la mortalidad en IC con FEVI reducida.', '', 'Es inotrópico negativo y está contraindicado en IC con FEVI reducida; puede precipitar una descompensación.', 'Puede aliviar congestión o controlar la PA, pero ningún estudio muestra que reduzca la mortalidad en IC.', 'Es seguro en FEVI reducida para controlar HTA o angina, pero su efecto sobre la mortalidad es neutro.'], ref: 'ESC 2021' }),
    q({ id: 'ic-02', dif: 1, stem: '¿Cuál de estos fármacos NO reduce la mortalidad en insuficiencia cardiaca con FEVI reducida?', opts: ['Espironolactona', 'Dapagliflozina', 'Furosemida', 'Sacubitrilo/valsartán', 'Carvedilol'], ans: 2,
      exp: 'El diurético de asa alivia la congestión, pero no ha demostrado reducir la mortalidad.', why: ['Reduce la mortalidad en FEVI reducida (RALES); es el antagonista mineralocorticoide, uno de los cuatro pilares.', 'Reduce mortalidad y hospitalizaciones en FEVI reducida (DAPA-HF), con o sin diabetes; es uno de los cuatro pilares.', '', 'Redujo la mortalidad frente a enalapril en PARADIGM-HF; es el ARNI, preferido sobre el IECA.', 'Es uno de los tres betabloqueadores con beneficio en mortalidad demostrado en FEVI reducida, junto con bisoprolol y metoprolol succinato.'], ref: 'ESC 2021' }),
    q({ id: 'ic-03', dif: 2, stem: 'Paciente en urgencias con disnea aguda. NT-proBNP de 80 pg/mL. ¿Qué concluyes?', opts: ['IC aguda confirmada; iniciar furosemida IV', 'IC muy poco probable; buscar otra causa', 'Valor indeterminado; pedir ecocardiograma', 'IC con FEVI preservada; iniciar iSGLT2', 'Falso negativo probable; repetir en 3 h'], ans: 1,
      exp: 'NT-proBNP <300 pg/mL en agudo tiene alto valor predictivo negativo: hace muy improbable la IC.', why: ['Un NT-proBNP menor de 300 pg/mL en agudo prácticamente excluye la IC; confirmarla exigiría valores altos.', '', 'La zona gris empieza arriba de 300 pg/mL; con 80 pg/mL el resultado es claramente negativo, no indeterminado.', 'La IC con FEVI preservada también eleva el NT-proBNP; un valor de 80 pg/mL la hace igual de improbable.', 'La obesidad puede bajar los péptidos natriuréticos, pero aquí no hay datos de ello y repetirlo en horas no cambia la conclusión.'], ref: 'ESC 2021' }),
    q({ id: 'ic-04', dif: 2, stem: 'Mujer de 72 años con edema pulmonar agudo, SatO₂ 86 %, PA 172/94, piel caliente. ¿Tratamiento inicial?', opts: ['Dobutamina, norepinefrina y oxígeno', 'Furosemida IV, nitroglicerina y VMNI', 'Metoprolol IV, morfina y oxígeno', 'Bolo de cristaloide, oxígeno y VMNI', 'Digoxina IV, furosemida oral y oxígeno'], ans: 1,
      exp: 'Perfil húmedo y caliente con PA alta: diurético IV, vasodilatador y ventilación no invasiva.', why: ['Dobutamina y norepinefrina son para el paciente frío e hipotenso; esta paciente está caliente y con PA de 172/94.', '', 'El betabloqueador IV no se inicia en edema pulmonar agudo y la morfina ya no se recomienda de rutina.', 'El volumen empeora la congestión pulmonar; los cristaloides solo se usan en el perfil seco y frío.', 'La digoxina IV se reserva para FA rápida y la furosemida oral se absorbe mal con el intestino congestionado.'], ref: 'ESC 2021' }),
    q({ id: 'ic-05', dif: 2, stem: 'Paciente con IC y FEVI 25 %, PA 78/50, extremidades frías, confusión y oliguria, con estertores. ¿Qué indicas?', opts: ['Nitroglicerina IV ± furosemida', 'Dobutamina ± norepinefrina', 'Carvedilol ± ivabradina', 'Cristaloide en bolo ± norepinefrina', 'Sacubitrilo/valsartán ± iSGLT2'], ans: 1,
      exp: 'Húmedo y frío (estertores, PA 78/50, extremidades frías, oliguria y confusión) = choque cardiogénico: requiere inotrópico como la dobutamina, y norepinefrina si persiste la hipotensión.', why: ['La nitroglicerina está contraindicada con PA sistólica menor de 90 mmHg; sirve en el edema pulmonar con PA alta.', '', 'Betabloqueador e ivabradina reducen el gasto cardiaco y empeorarían el choque; se inician cuando el paciente ya está estable.', 'El bolo de líquido empeora el edema pulmonar; tiene estertores, así que no está seco ni hipovolémico.', 'ARNI e iSGLT2 son tratamiento crónico de la FEVI reducida; con PA de 78/50 el ARNI está contraindicado.'], ref: 'ESC 2021' }),
    q({ id: 'ic-06', dif: 2, stem: 'Paciente con FEVI 30 % tras 3 meses de tratamiento óptimo con los 4 pilares. ECG: ritmo sinusal, QRS 110 ms. ¿Qué agregas?', opts: ['Terapia de resincronización cardiaca', 'Desfibrilador implantable (DAI)', 'Marcapasos bicameral DDD', 'Trasplante cardiaco urgente', 'Asistencia ventricular izquierda'], ans: 1,
      exp: 'FEVI ≤35 % persistente pese a tratamiento óptimo: DAI para prevención primaria de muerte súbita. La resincronización requiere QRS ancho.', why: ['La resincronización exige QRS de 130 ms o más, idealmente con BRIHH; aquí el QRS mide 110 ms.', '', 'El marcapasos trata bradicardias o bloqueos AV; este paciente está en ritmo sinusal sin trastorno de conducción.', 'El trasplante se reserva para IC avanzada refractaria (etapa D), no para FEVI de 30 % con opciones aún disponibles.', 'La asistencia ventricular se usa en IC avanzada como puente o terapia de destino; antes corresponde el DAI.'], ref: 'ESC 2021' }),
    q({ id: 'ic-07', dif: 2, stem: 'Paciente con FEVI 28 %, BRIHH con QRS de 168 ms y NYHA III pese a tratamiento óptimo. ¿Qué dispositivo?', opts: ['Marcapasos unicameral VVI', 'Resincronizador con DAI (TRC-D)', 'DAI sin resincronización', 'Balón de contrapulsación intraaórtico', 'Asistencia ventricular izquierda'], ans: 1,
      exp: 'FEVI ≤35 %, BRIHH y QRS ≥150 ms con síntomas (NYHA II–IV) pese a tratamiento óptimo: resincronización, generalmente con desfibrilador (TRC-D). Con QRS de 130–149 ms la indicación es más débil.', why: ['Estimular solo el VD no corrige la disincronía y puede empeorar la FEVI; se usa en bloqueo AV o bradicardia.', '', 'Con BRIHH y QRS de 168 ms, un DAI solo dejaría sin el beneficio en síntomas y mortalidad de resincronizar.', 'El balón intraaórtico es un soporte temporal en choque cardiogénico, no un dispositivo para IC crónica.', 'La asistencia ventricular es para IC avanzada refractaria; antes se ofrece la resincronización, que aquí tiene indicación clara.'], ref: 'ESC 2021' }),
    q({ id: 'ic-08', dif: 3, stem: 'Paciente con IC de FEVI reducida que tomaba enalapril; se cambiará a sacubitrilo/valsartán. ¿Qué precaución?', opts: ['Darlos juntos durante la primera semana', 'Suspender el enalapril 36 horas antes', 'Suspender el enalapril 12 horas antes', 'Suspender el betabloqueador 24 horas antes', 'Duplicar la furosemida los primeros 3 días'], ans: 1,
      exp: 'IECA + inhibidor de neprilisina aumenta mucho el riesgo de angioedema (bradicinina): se deja un lavado de 36 h.', why: ['Dar IECA junto con inhibidor de neprilisina acumula bradicinina y aumenta mucho el riesgo de angioedema; está contraindicado.', '', 'Doce horas no bastan para eliminar el IECA; el lavado mínimo recomendado antes del ARNI es de 36 horas.', 'El betabloqueador es un pilar que reduce mortalidad y debe continuar; no interactúa con el sacubitrilo.', 'El cambio a ARNI no requiere más diurético; al contrario, baja la PA y a veces permite reducir la furosemida.'], ref: 'AHA 2022' }),
    q({ id: 'ic-09', dif: 2, stem: 'Paciente con IC, FEVI 30 % y FA con respuesta rápida. ¿Qué fármaco evitas para controlar la frecuencia?', opts: ['Bisoprolol', 'Digoxina', 'Diltiazem', 'Amiodarona', 'Carvedilol'], ans: 2,
      exp: 'Los calcioantagonistas no dihidropiridínicos deprimen la contractilidad y empeoran la IC con FEVI reducida.', why: ['Es betabloqueador con beneficio en mortalidad en FEVI reducida y controla bien la frecuencia de la FA.', 'Controla la frecuencia sin deprimir la contractilidad; es útil sumada al betabloqueador en FEVI reducida.', '', 'Puede usarse en FA con FEVI reducida para controlar frecuencia o ritmo cuando el betabloqueador no basta.', 'Igual que el bisoprolol, es betabloqueador de elección en FEVI reducida y sirve para controlar la frecuencia.'], ref: 'ESC 2021' }),
    q({ id: 'ic-10', dif: 1, stem: '¿Cuál es la causa más común de insuficiencia cardiaca derecha?', opts: ['Hipertensión arterial pulmonar idiopática', 'Falla ventricular izquierda', 'Tromboembolia pulmonar aguda', 'EPOC con hipoxemia crónica', 'Insuficiencia tricuspídea primaria'], ans: 1,
      exp: 'La falla del ventrículo izquierdo es la causa más común de falla derecha: la congestión pulmonar crónica eleva la presión pulmonar y la poscarga del VD.', why: ['Causa falla derecha, pero es mucho menos frecuente; se diagnostica tras descartar causas izquierdas y pulmonares.', '', 'La TEP masiva causa falla derecha aguda, pero es una causa mucho menos frecuente que la falla izquierda.', 'La EPOC es la principal causa de cor pulmonale, pero la falla izquierda sigue siendo la causa más común de falla derecha.', 'La insuficiencia tricuspídea primaria (endocarditis, carcinoide) sobrecarga de volumen al VD, pero es rara; la mayoría es secundaria.'], ref: 'AHA 2022' }),
    q({ id: 'ic-11', dif: 2, stem: 'Mujer de 70 años con HTA, disnea, BNP 420, FEVI 58 %, hipertrofia ventricular y disfunción diastólica. ¿Qué fármaco ha mostrado reducir hospitalizaciones?', opts: ['Digoxina', 'Empagliflozina', 'Ivabradina', 'Metoprolol succinato', 'Verapamilo'], ans: 1,
      exp: 'En FEVI preservada los iSGLT2 (EMPEROR-Preserved, DELIVER) reducen hospitalización y muerte cardiovascular. Además: diurético si hay congestión y control de HTA.', why: ['La digoxina no reduce hospitalizaciones en FEVI preservada; su uso se limita a controlar la frecuencia en FA.', '', 'La ivabradina beneficia la FEVI reducida en ritmo sinusal con FC de 70 o más; en FEVI preservada no mostró beneficio.', 'El betabloqueador reduce mortalidad en FEVI reducida, pero en FEVI preservada no ha demostrado reducir hospitalizaciones.', 'El verapamilo se usa en miocardiopatía hipertrófica, pero no reduce hospitalizaciones en IC con FEVI preservada.'], ref: 'ESC 2023' }),
    q({ id: 'ic-12', dif: 2, stem: 'Paciente con IC de FEVI reducida en tratamiento óptimo, ritmo sinusal y FC de 82 lpm con bisoprolol a dosis máxima. ¿Qué agregas para bajar la FC?', opts: ['Verapamilo', 'Ivabradina', 'Diltiazem', 'Amiodarona', 'Ranolazina'], ans: 1,
      exp: 'La ivabradina (bloqueo de la corriente If) reduce hospitalizaciones si la FC sigue ≥70 lpm en ritmo sinusal pese a BB máximo.', why: ['Es calcioantagonista no dihidropiridínico e inotrópico negativo; empeora la IC con FEVI reducida y está contraindicado.', '', 'Igual que el verapamilo, deprime la contractilidad y está contraindicado en IC con FEVI reducida.', 'Baja la FC, pero por su toxicidad se reserva para arritmias; no reduce hospitalizaciones por IC en ritmo sinusal.', 'Es un antianginoso que bloquea la corriente tardía de sodio; no baja la FC ni tiene beneficio demostrado en IC.'], ref: 'ESC 2021' }),
    q({ id: 'ic-13', dif: 2, stem: 'Paciente con IC y FEVI 35 %, ferritina 60 ng/mL, saturación de transferrina 14 %, Hb 12.6. ¿Qué agregas?', opts: ['Sulfato ferroso oral', 'Carboximaltosa férrica IV', 'Eritropoyetina subcutánea', 'Transfusión de concentrado eritrocitario', 'Ningún tratamiento: no hay anemia'], ans: 1,
      exp: 'Ferritina menor de 100 ng/mL (o 100–299 con saturación de transferrina <20 %) define déficit de hierro en IC; se trata con hierro IV (carboximaltosa o derisomaltosa) aunque no haya anemia: mejora síntomas y reduce hospitalizaciones.', why: ['El hierro oral se absorbe mal en IC y no mejoró la capacidad de ejercicio (IRONOUT-HF); se prefiere hierro IV.', '', 'Los estimulantes de la eritropoyesis no mejoraron desenlaces en IC (RED-HF) y aumentan trombosis; no están indicados.', 'Con Hb de 12.6 g/dL no hay indicación de transfusión; se reserva para anemia grave o sintomática.', 'En IC el déficit de hierro se trata aunque no haya anemia, y una ferritina de 60 ng/mL ya lo confirma.'], ref: 'ESC 2023' }),
    q({ id: 'ic-14', dif: 1, stem: '¿Qué hallazgo de la RX de tórax sugiere congestión por insuficiencia cardiaca?', opts: ['Hiperinsuflación con diafragmas planos', 'Líneas B de Kerley', 'Adenopatías hiliares bilaterales', 'Cavitación apical', 'Consolidación lobar con broncograma'], ans: 1,
      exp: 'Las líneas B de Kerley reflejan edema intersticial por congestión; otros datos de IC en la RX son redistribución vascular a lóbulos superiores, cardiomegalia y derrame pleural.', why: ['La hiperinsuflación con diafragmas aplanados sugiere EPOC o enfisema, no congestión por insuficiencia cardiaca.', '', 'Las adenopatías hiliares bilaterales sugieren sarcoidosis o linfoma; no son un signo de congestión.', 'La cavitación apical orienta a tuberculosis pulmonar, no a edema por insuficiencia cardiaca.', 'La consolidación lobar con broncograma aéreo sugiere neumonía bacteriana; el edema cardiogénico es intersticial o alveolar difuso.'], ref: 'AHA 2022' }),
    q({ id: 'ic-15', dif: 2, stem: 'Paciente con IC estable que inicia espironolactona. ¿Qué vigilas?', opts: ['Glucosa y hemoglobina glucosilada', 'Potasio y creatinina', 'Calcio y fósforo', 'Transaminasas y bilirrubina', 'Plaquetas y leucocitos'], ans: 1,
      exp: 'Riesgo de hiperkalemia y deterioro renal: K y creatinina a la semana, al mes y después periódicamente. No iniciar si K ≥5.0 o TFG <30.', why: ['La espironolactona no altera la glucosa de forma relevante; la glucemia se vigila más con tiazidas.', '', 'La espironolactona no modifica el calcio ni el fósforo; la hipercalcemia se asocia más a tiazidas.', 'No es hepatotóxica de forma relevante; las pruebas hepáticas se vigilan con amiodarona o estatinas.', 'No causa citopenias de forma habitual; su efecto adverso típico, además de la hiperkalemia, es la ginecomastia.'], ref: 'ESC 2021' }),
    q({ id: 'ic-16', dif: 1, stem: 'Paciente que puede caminar al baño, pero se ahoga al caminar media cuadra; en reposo está bien. ¿Qué clase NYHA?', opts: ['Clase I', 'Clase II', 'Clase III', 'Clase IV', 'Etapa D (ACC/AHA)'], ans: 2,
      exp: 'Síntomas con actividad menor a la ordinaria, sin síntomas en reposo: NYHA III.', why: ['La clase I no tiene limitación: la actividad ordinaria no provoca disnea, y este paciente se ahoga en media cuadra.', 'En clase II la disnea aparece con actividad ordinaria, como subir escaleras; aquí aparece con un esfuerzo menor.', '', 'La clase IV implica síntomas en reposo o con cualquier actividad; este paciente está bien en reposo.', 'La etapa D es de la clasificación ACC/AHA y describe IC avanzada refractaria; no es una clase funcional NYHA.'], ref: 'AHA 2022' }),
    q({ id: 'ic-17', dif: 2, stem: 'Paciente con IC compensada que se descompensa tras iniciar un medicamento para su artrosis de rodilla. ¿Cuál fue más probablemente?', opts: ['Paracetamol', 'Naproxeno', 'Duloxetina', 'Diclofenaco en gel', 'Tramadol'], ans: 1,
      exp: 'Los AINE sistémicos retienen sodio y agua, antagonizan diuréticos e IECA y descompensan la IC.', why: ['El paracetamol no retiene sodio ni antagoniza diuréticos; es el analgésico de elección en IC.', '', 'La duloxetina se usa en dolor crónico por artrosis, pero no retiene sodio ni descompensa la IC.', 'El AINE tópico tiene absorción sistémica mínima; es la opción antiinflamatoria preferida en IC.', 'El tramadol puede dar náusea, sedación o convulsiones, pero no retiene sodio ni descompensa la IC.'], ref: 'AHA 2022' }),
    q({ id: 'ic-18', dif: 3, stem: 'Hombre afroamericano con IC de FEVI 30 % que tuvo angioedema con IECA. ¿Qué combinación reduce la mortalidad como alternativa?', opts: ['Hidralazina + dinitrato de isosorbida', 'Amlodipino + mononitrato de isosorbida', 'Diltiazem + furosemida', 'Clonidina + clortalidona', 'Minoxidil + furosemida'], ans: 0,
      exp: 'Hidralazina + nitrato reduce mortalidad en afroamericanos (A-HeFT) y es alternativa si no se toleran IECA/ARA/ARNI.', why: ['', 'El amlodipino es neutro en mortalidad y el nitrato sin hidralazina no reduce la mortalidad en IC.', 'El diltiazem es inotrópico negativo y está contraindicado en FEVI reducida; la furosemida solo alivia congestión.', 'La clonidina no tiene beneficio en IC y la tiazida solo trata congestión o HTA, sin reducir mortalidad.', 'El minoxidil retiene sodio y agua y puede empeorar la IC; la furosemida no reduce la mortalidad.'], ref: 'AHA 2022' }),
    q({ id: 'ic-19', dif: 2, stem: 'Paciente hospitalizado por IC descompensada que ya tomaba carvedilol, ahora congestivo pero con buena perfusión y PA 128/80. ¿Qué haces con el carvedilol?', opts: ['Suspenderlo hasta el alta', 'Mantenerlo a la misma dosis', 'Duplicar la dosis de inmediato', 'Cambiarlo por verapamilo', 'Cambiarlo por atenolol'], ans: 1,
      exp: 'Si ya lo tomaba se mantiene; suspenderlo aumenta la mortalidad. Solo se reduce o suspende con choque, hipotensión o bradicardia importante.', why: ['Suspender el betabloqueador en la descompensación aumenta la mortalidad; solo se retira con choque o bradicardia importante.', '', 'No se titula hacia arriba durante la descompensación; se aumenta cuando el paciente está euvolémico y estable.', 'El verapamilo es inotrópico negativo y está contraindicado en IC con FEVI reducida.', 'El atenolol no tiene evidencia de beneficio en IC; solo carvedilol, bisoprolol y metoprolol succinato la tienen.'], ref: 'ESC 2021' }),
    q({ id: 'ic-20', dif: 2, stem: '¿Qué hallazgo de laboratorio se asocia con peor pronóstico en insuficiencia cardiaca?', opts: ['Policitemia', 'Hiponatremia', 'Hipercalcemia', 'Hipoglucemia', 'Eosinofilia'], ans: 1,
      exp: 'La hiponatremia dilucional refleja activación neurohormonal intensa (ADH, angiotensina) y predice mayor mortalidad y rehospitalización en IC; otros marcadores de mal pronóstico son NT-proBNP alto, ERC y anemia.', why: ['La policitemia no es propia de la IC, que más bien se asocia a anemia; es la anemia la que empeora el pronóstico.', '', 'La hipercalcemia no es característica de la IC; se busca en neoplasias o hiperparatiroidismo.', 'La hipoglucemia no es un hallazgo típico de la IC ni un marcador pronóstico reconocido.', 'La eosinofilia orienta a miocarditis eosinofílica o de hipersensibilidad, no es marcador pronóstico de la IC habitual.'], ref: 'AHA 2022' }),
    { topic: 'ic', subj: 'cardio', id: 'ic-21', dif: 3, stem: 'Hombre de 64 años con insuficiencia cardiaca isquémica y FEVI de 30 %. Hace 3 meses se cambió el enalapril por sacubitrilo/valsartán; también toma bisoprolol, espironolactona y dapagliflozina. Hoy camina sin disnea, no tiene edema ni estertores y pesa 2 kg menos. Creatinina estable en 1.1 mg/dL. Antes del cambio: BNP 310 pg/mL y NT-proBNP 3800 pg/mL; hoy: BNP 460 pg/mL y NT-proBNP 1100 pg/mL. ¿Qué mecanismo explica el aumento del BNP?', opts: ['Descompensación subclínica con mayor estiramiento del ventrículo izquierdo', 'Menor depuración renal del BNP por el bloqueo de la angiotensina', 'Mayor síntesis ventricular de BNP estimulada por el valsartán', 'Hemoconcentración por la dapagliflozina, que eleva los péptidos', 'Inhibición de la neprilisina, la enzima que degrada el BNP circulante'], ans: 4,
      exp: 'El sacubitrilo inhibe la neprilisina, la enzima que degrada el BNP: el BNP sube por el fármaco aunque el paciente mejore. El NT-proBNP no es sustrato de la neprilisina y sigue reflejando el estiramiento real del ventrículo; por eso, con sacubitrilo/valsartán se vigila con NT-proBNP.', why: ['El NT-proBNP bajó de 3800 a 1100 pg/mL y no hay congestión: el estiramiento del ventrículo disminuyó, no aumentó.', 'La creatinina está estable y, además, la falla renal elevaría ambos péptidos en paralelo, no solo el BNP.', 'El valsartán no estimula la síntesis de BNP; además, BNP y NT-proBNP se liberan juntos y subirían a la par.', 'La hemoconcentración afectaría a ambos péptidos por igual; aquí divergen porque solo uno es degradado por la neprilisina.', ''], ref: 'ESC 2021 · PARADIGM-HF' },
    { topic: 'ic', subj: 'cardio', id: 'ic-22', dif: 3, stem: 'Hombre de 58 años sin tratamiento previo que llega a urgencias con 10 días de disnea progresiva, ortopnea y edema de piernas. PA 112/70 mmHg, FC 108 lpm sinusal, FR 26 rpm, SatO₂ 91 %, extremidades calientes y llenado capilar normal. Ingurgitación yugular, estertores bilaterales hasta la mitad de los campos y S3. Lactato 1.2 mmol/L. El ecocardiograma muestra ventrículo izquierdo dilatado con FEVI de 25 %. ¿Cuál es el tratamiento inicial?', opts: ['Carvedilol oral para frenar la taquicardia y el remodelado', 'Dobutamina IV para mejorar la contractilidad del ventrículo', 'Diltiazem IV para controlar la frecuencia cardiaca', 'Furosemida IV para quitar la congestión pulmonar y sistémica', 'Solución salina 500 mL IV en bolo para corregir la taquicardia'], ans: 3,
      exp: 'Es el perfil caliente y húmedo (perfusión conservada, lactato normal, congestión pulmonar y sistémica), el más común: se trata con diurético de asa IV. El betabloqueador es un pilar, pero no se inicia en plena descompensación porque al principio baja la fuerza; se agrega a dosis baja cuando está euvolémico y estable.', why: ['El betabloqueador reduce la contractilidad al inicio; se inicia estable y euvolémico, no en plena congestión.', 'La dobutamina es para el perfil frío y húmedo con hipoperfusión; este paciente está caliente, con PA conservada y lactato normal.', 'El diltiazem es inotrópico negativo y está contraindicado con FEVI reducida; además, la taquicardia es sinusal compensadora.', '', 'El volumen es para el perfil frío y seco; este paciente está húmedo y un bolo empeoraría el edema pulmonar.'], ref: 'ESC 2021 IC' },
    { topic: 'ic', subj: 'cardio', id: 'ic-23', dif: 2, stem: 'Hombre de 69 años con insuficiencia cardiaca de FEVI 32 % tratado desde hace 8 meses con sacubitrilo/valsartán, carvedilol, espironolactona 25 mg/día, dapagliflozina y furosemida; está en NYHA II. Refiere crecimiento doloroso de ambas mamas desde hace 2 meses. A la exploración: tejido glandular retroareolar bilateral, blando, sin nódulos ni adenopatías. K 4.6 mEq/L, creatinina 1.0 mg/dL. ¿Cuál es la conducta más adecuada?', opts: ['Suspender el antagonista de mineralocorticoides sin reemplazo', 'Cambiar la espironolactona por eplerenona', 'Cambiar el sacubitrilo/valsartán por enalapril', 'Mamografía y biopsia antes de modificar fármacos', 'Suspender el carvedilol y vigilar el tamaño mamario'], ans: 1,
      exp: 'La espironolactona bloquea también los receptores de andrógenos y de progesterona, por eso causa ginecomastia y mastodinia. La eplerenona es un antagonista de mineralocorticoides selectivo, sin ese efecto, y conserva el beneficio en mortalidad. Se siguen vigilando potasio y creatinina.', why: ['Suspenderlo quita un pilar que reduce la mortalidad, cuando existe una alternativa sin efecto antiandrogénico.', '', 'El sacubitrilo/valsartán no causa ginecomastia, y volver al IECA quitaría el beneficio adicional del ARNI en mortalidad.', 'Una ginecomastia bilateral, blanda, sin nódulos ni adenopatías y con fármaco causal claro no requiere biopsia.', 'El carvedilol no tiene efecto antiandrogénico; suspenderlo quita un pilar sin corregir la causa de la ginecomastia.'], ref: 'ESC 2021' },
    { topic: 'ic', subj: 'cardio', id: 'ic-24', dif: 3, stem: 'Mujer de 66 años sin diabetes, con insuficiencia cardiaca de FEVI 32 %, que toma sacubitrilo/valsartán y bisoprolol a dosis objetivo desde hace 2 meses. Refiere disnea al subir un piso. PA 108/68 mmHg, FC 62 lpm en ritmo sinusal, sin edema ni estertores. K 5.4 mEq/L, creatinina 1.3 mg/dL, TFG 42 mL/min/1.73 m². ¿Qué fármaco agregas para reducir su mortalidad?', opts: ['Dapagliflozina 10 mg al día', 'Espironolactona 25 mg al día', 'Ivabradina 5 mg cada 12 horas', 'Eplerenona 25 mg al día', 'Digoxina 0.125 mg al día'], ans: 0,
      exp: 'Le faltan dos pilares, pero los antagonistas de mineralocorticoides exigen potasio menor de 5.0 mEq/L y TFG mayor de 30, así que hoy no proceden. Los iSGLT2 reducen mortalidad y hospitalizaciones con o sin diabetes, se usan con TFG de 20 o más y no elevan el potasio.', why: ['', 'Requiere potasio menor de 5.0 mEq/L; con 5.4 mEq/L provocaría hiperkalemia peligrosa en esta paciente.', 'La ivabradina se agrega en ritmo sinusal con FC de 70 lpm o más pese al betabloqueador; aquí es de 62 lpm.', 'La eplerenona también es antagonista de mineralocorticoides y comparte la contraindicación por potasio mayor de 5.0 mEq/L.', 'La digoxina alivia síntomas y reduce hospitalizaciones, pero no reduce la mortalidad en la FEVI reducida.'], ref: 'ESC 2021 · DAPA-HF' }
  ]
};
