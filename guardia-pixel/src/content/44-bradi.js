// Tema 35 · Bradiarritmias y bloqueos (Cardiología, semana 10)
const T = { topic: 'bradi', subj: 'cardio' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Cardio', vs: 'tu guía', name: 'Guía Cardio · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1KD6KncWKFzExg3jRxPwSSYhywjqoqJN6KhAD_fr6TWk/edit' };

export default {
  lessons: {
    bradi: {
      hook: 'Una bradicardia preocupa por dos cosas: si da síntomas (síncope, hipotensión) y si el bloqueo está debajo del nodo AV (Mobitz II y completo), porque esos terminan en marcapasos.',
      nn: [], yt: 'bradyarrhythmias AV block Mobitz pacemaker',
      video: [
        { ch: 'El sistema de conducción', sc: [
          { v: { k: 'title', t: 'Bradiarritmias', s: 'Semana 10 · Cardiología' },
            say: 'Semana diez: las bradiarritmias. Todo se reduce a dos preguntas: dónde está el bloqueo, en el nodo o debajo de él, y si el paciente está estable. Con eso decides entre observar, atropina o marcapasos.' },
          { v: { k: 'case', t: 'Se desmayó en el mercado', p: { name: 'Don Rafael', age: 79, sex: 'H', skin: '#C98B62', hair: '#B0B0B0', gown: '#5BA7E0' }, text: 'Síncope sin pródromo. Mareo desde hace una semana. Toma metoprolol por HTA. Pulso lento y regular.', vit: { FC: '36', PA: '84/50', Glasgow: '15' } },
            say: 'Don Rafael tiene setenta y nueve años y se desmayó en el mercado, de golpe, sin aviso. Lleva una semana mareado. Toma metoprolol para la presión. Su pulso es de treinta y seis por minuto y la presión de ochenta y cuatro sobre cincuenta.' },
          { v: { k: 'mech', t: 'Por qué se desmaya don Rafael',
              nodes: [{ id: 'blq', l: 'Bloqueo AV', ic: 'heart', st: 'bad', at: [0, 0] }, { id: 'esc', l: 'Escape a 36', ic: 'gauge', st: 'down', at: [1, 0] },
                { id: 'gas', l: 'Gasto bajo', ic: 'heart', st: 'down', at: [2, 0] }, { id: 'pa', l: 'PA 84/50', ic: 'vessel', st: 'down', at: [2, 1] },
                { id: 'sin', l: 'Síncope', ic: 'brain', st: 'bad', at: [2, 2] }],
              links: [['blq', 'esc'], ['esc', 'gas'], ['gas', 'pa'], ['pa', 'sin']],
              beats: ['blq', 'esc', 'gas', 'pa', 'sin'],
              block: { at: 'esc', by: 'Marcapasos', ic: 'catheter' } },
            say: 'Mira lo que le pasa a don Rafael: el impulso de las aurículas ya no llega a los ventrículos; es un bloqueo. Los ventrículos se quedan con un marcapasos de rescate, el escape, que dispara a solo treinta y seis por minuto. Cada latido saca más o menos la misma sangre, así que con tan pocos latidos cae el gasto cardiaco. Con poco gasto baja la presión: ochenta y cuatro sobre cincuenta. Y cuando el cerebro se queda unos segundos sin flujo, se desmaya de golpe, sin aviso. Un marcapasos sube la frecuencia y apaga toda la cadena.' },
          { v: { k: 'flow', t: 'Camino del impulso', steps: ['Nodo sinusal: marca el paso', 'Aurículas: onda P', 'Nodo AV: retrasa (el PR)', 'His y ramas: QRS estrecho'] },
            say: 'El impulso normal nace en el nodo sinusal, en la aurícula derecha. Despolariza las aurículas, y eso es la onda P. Se retrasa en el nodo auriculoventricular: ese retraso es el intervalo PR. Luego baja rápido por el haz de His y sus ramas, y da un QRS estrecho.' },
          { v: { k: 'range', t: 'Quién marca el paso', unit: 'lpm', min: 20, max: 100,
              bands: [[40, 'Escape ventricular', 'bad'], [60, 'Escape nodal', 'warn'], [100, 'Nodo sinusal', 'ok']],
              stops: [75, 50, 36] },
            say: 'El nodo sinusal manda a sesenta a cien latidos por minuto. Si falla, toma el mando el nodo auriculoventricular: escape nodal, a cuarenta a sesenta, con QRS estrecho. Si el bloqueo está más abajo, solo queda el ventrículo: escape a veinte a cuarenta, con QRS ancho y más inestable, como los treinta y seis de don Rafael.' },
          { v: { k: 'mech', t: 'Lo que frena al corazón y se puede quitar',
              nodes: [{ id: 'farm', l: 'BB, verapamilo', ic: 'pill', at: [0, 0] }, { id: 'k', l: 'Potasio alto', ic: 'k', st: 'up', at: [0, 1] },
                { id: 'tir', l: 'Hipotiroidismo', ic: 'thyroid', st: 'down', at: [0, 2] }, { id: 'iam', l: 'IAM inferior', ic: 'plaque', at: [1, 2] },
                { id: 'pic', l: 'PIC alta', ic: 'brain', st: 'up', at: [1, 0] }, { id: 'nodo', l: 'Nodo lento', ic: 'heart', st: 'down', at: [1, 1] },
                { id: 'fc', l: 'Bradicardia', ic: 'gauge', st: 'down', at: [2, 1] }],
              links: [['farm', 'nodo'], ['k', 'nodo'], ['tir', 'nodo'], ['iam', 'nodo'], ['pic', 'nodo'], ['nodo', 'fc']],
              beats: ['farm', 'k', 'tir', 'iam', 'pic', ['nodo', 'fc']],
              at: [0, 2, 3, 4, 5, 6] },
            say: 'Antes de pensar en marcapasos, busca lo que frena al corazón y se puede quitar. Primero los fármacos: betabloqueadores como el metoprolol de don Rafael, verapamilo, diltiazem, digoxina y amiodarona. El potasio alto vuelve menos excitables a las células y frena la conducción. El hipotiroidismo y la hipotermia hacen todo lento, también al nodo. En el infarto inferior, la coronaria derecha deja sin sangre a los nodos. Y la presión intracraneal alta sube la presión arterial y provoca bradicardia refleja: la tríada de Cushing. Todas terminan igual, en un nodo lento que se recupera al quitar la causa.' }
        ] },
        { ch: 'Nodo sinusal', sc: [
          { v: { k: 'list', t: 'Disfunción del nodo sinusal', items: ['Bradicardia sinusal sintomática', 'Pausas de más de 3 segundos', 'Incompetencia cronotrópica', 'Síndrome taqui-bradi: alterna con FA', 'Marcapasos si los síntomas coinciden'] },
            say: 'La disfunción del nodo sinusal es típica del anciano, por fibrosis: bradicardia sinusal con síntomas, pausas de más de tres segundos, frecuencia que no sube con el esfuerzo, llamada incompetencia cronotrópica, y el síndrome taqui bradi. Es la indicación más común de marcapasos, cuando los síntomas coinciden con la bradicardia.' },
          { v: { k: 'mech', t: 'Síndrome taqui-bradi: la pausa al final',
              nodes: [{ id: 'fib', l: 'Fibrosis', ic: 'cell', st: 'bad', at: [0, 0] }, { id: 'fa', l: 'FA rápida', ic: 'heart', st: 'up', at: [2, 0] },
                { id: 'sup', l: 'Nodo apagado', ic: 'heart', st: 'down', at: [1, 1] }, { id: 'pau', l: 'Pausa larga', ic: 'gauge', st: 'bad', at: [0, 2] },
                { id: 'sin', l: 'Síncope', ic: 'brain', st: 'bad', at: [2, 2] }],
              links: [['fib', 'fa'], ['fib', 'sup'], ['fa', 'sup'], ['sup', 'pau'], ['pau', 'sin']],
              beats: ['fib', 'fa', 'sup', 'pau', 'sin'],
              block: { at: 'pau', by: 'Marcapasos', ic: 'catheter' },
              at: [0, 2, 3, 4, 5, 6] },
            say: 'Así funciona el síndrome taqui bradi. En el anciano, la fibrosis daña al nodo sinusal y también a las aurículas. Esas aurículas enfermas caen en fibrilación auricular rápida: es la parte taqui. Mientras fibrilan, el nodo sinusal queda apagado, y como está enfermo, tarda en despertar. Cuando la fibrilación se corta, viene una pausa de varios segundos: es la parte bradi. Esa pausa marea o desmaya al paciente. El marcapasos cubre las pausas, y la fibrilación se trata y se anticoagula aparte.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Bradicardia sinusal en un atleta o al dormir es normal. Solo se trata si da síntomas.' },
            say: 'Perla: una bradicardia sinusal en un atleta o durante el sueño es normal. Solo se estudia y se trata si da síntomas.' }
        ] },
        { ch: 'Bloqueos auriculoventriculares', sc: [
          { v: { k: 'range', t: 'Intervalo PR', unit: 'ms', min: 100, max: 360,
              bands: [[120, 'Corto', 'info'], [200, 'Normal', 'ok'], [360, 'Largo', 'warn']],
              stops: [160, 250, 280, 315] },
            say: 'Empieza por el PR, que normalmente mide de ciento veinte a doscientos milisegundos. Si mide más de doscientos, pero es fijo y todas las P conducen, es bloqueo de primer grado y no se trata. En el Mobitz uno, o Wenckebach, el PR se alarga latido a latido. Se alarga cada vez más, hasta que una P no conduce, y el ciclo vuelve a empezar.' },
          { v: { k: 'vs', tab: 1, t: 'Los cuatro bloqueos auriculoventriculares', rows: [['1er grado', 'PR mayor de 200 ms; todas conducen', 'Nodo AV'], ['2o Mobitz I', 'PR se alarga hasta que una P no conduce', 'Nodo AV'], ['2o Mobitz II', 'PR fijo y una P se bloquea de golpe', 'His-Purkinje'], ['3er grado', 'P y QRS sin relación: disociación AV', 'Nodo o debajo']] },
            say: 'Los cuatro bloqueos auriculoventriculares. El primer grado y el Mobitz uno están en el nodo. En el Mobitz dos, el PR es fijo y de pronto una P se bloquea, sin aviso: está debajo del nodo. Y en el tercer grado, las P y los QRS van cada quien a su ritmo: es la disociación auriculoventricular.' },
          { v: { k: 'organ', t: 'Dónde se cortó el impulso de don Rafael', stage: 2, ids: ['right-atrium', 'ventricular-wall', 'left-coronary'],
              ls: ['Aurículas: P a su ritmo', 'His cortado: escape a 36', 'DA: infarto anterior'], at: [0, 1, 2, 4] },
            say: 'Ahora mira dónde se cortó el impulso de don Rafael. Sus aurículas laten bien: las P salen regulares, a su propio ritmo. El corte está abajo, en el haz de His y sus ramas, dentro del septum; en el anciano, la causa más común es la fibrosis. Debajo del corte solo queda el músculo del ventrículo, que dispara lento y con QRS ancho. En el infarto anterior pasa lo mismo: la descendente anterior irriga el septum, y su bloqueo es infranodal y de mal pronóstico.' },
          { v: { k: 'predict', q: 'Mobitz II con FC de 40. Le das atropina. ¿Qué hace la frecuencia ventricular?', opts: ['Sube a lo normal', 'No sube, o baja', 'Pasa a sinusal'], a: 1,
              then: { k: 'mech', t: 'Atropina en Mobitz II: más P, más bloqueo',
                nodes: [{ id: 'atr', l: 'Atropina', ic: 'syringe', at: [0, 0] }, { id: 'mas', l: 'Más P llegan', ic: 'heart', st: 'up', at: [2, 0] },
                  { id: 'his', l: 'His enfermo', ic: 'heart', st: 'bad', at: [2, 1] }, { id: 'fc', l: 'FC no sube', ic: 'gauge', st: 'down', at: [2, 2] }],
                links: [['atr', 'mas'], ['mas', 'his'], ['his', 'fc']],
                beats: ['atr', 'mas', 'his', 'fc'], at: [0, 2, 3, 4] } },
            say: 'Predice. Un paciente con Mobitz dos tiene frecuencia de cuarenta y le das atropina. ¿Qué hace la frecuencia de los ventrículos?',
            exp: 'No sube, y hasta puede bajar: es una trampa clásica. La atropina quita el freno del vago, que actúa sobre el nodo sinusal y el nodo auriculoventricular. Por eso salen más P y cruzan el nodo más rápido. Pero en el Mobitz dos el corte está más abajo, en el His, y el vago casi no actúa ahí. Al His enfermo le llegan más P de las que puede conducir, bloquea más y los ventrículos no aceleran.' },
          { v: { k: 'vs', a: 'Nodal', b: 'Infranodal', rows: [['Bloqueos', '1er grado, Mobitz I', 'Mobitz II, muchos de 3er grado'], ['QRS de escape', 'Estrecho, 40 a 60', 'Ancho, 20 a 40'], ['Atropina', 'Funciona', 'Casi no sirve'], ['Pronóstico', 'Benigno', 'Progresa a asistolia'], ['Marcapasos', 'Solo si da síntomas', 'Sí, aun sin síntomas']] },
            say: 'Junta todo. Si el bloqueo es nodal, como el primer grado y el Mobitz uno, el escape es estrecho, la atropina funciona y es benigno: solo se trata si da síntomas. Si es infranodal, como el Mobitz dos y muchos bloqueos completos, el escape es ancho y lento, la atropina casi no sirve y puede caer en asistolia: lleva marcapasos aunque no haya síntomas.' },
          { v: { k: 'quiz', q: 'ECG: PR fijo de 170 ms y de pronto una P sin QRS; QRS ancho. Asintomático. ¿Qué haces?', opts: ['Observar y repetir ECG', 'Marcapasos definitivo', 'Atropina oral diaria'], a: 1 },
            say: 'Pausa. PR fijo de ciento setenta milisegundos y de pronto una P sin QRS, con QRS ancho. El paciente no tiene síntomas. ¿Qué haces?',
            exp: 'Marcapasos definitivo. Es Mobitz dos, un bloqueo infranodal que puede progresar a bloqueo completo o asistolia sin aviso, aunque hoy no dé síntomas.' },
          { v: { k: 'predict', q: 'Infarto inferior con Wenckebach a 50 y PA normal. ¿Qué suele pasar?', opts: ['Se resuelve al reperfundir', 'Progresa a asistolia', 'Deja bloqueo permanente'], a: 0,
              then: { k: 'organ', t: 'Infarto inferior: el bloqueo es nodal', stage: 1, ids: ['right-coronary', 'right-atrium', 'ventricular-wall'],
                ls: ['Coronaria derecha: ocluida', 'Nodo AV: isquemia', 'His sano: QRS estrecho'] } },
            say: 'Predice. Un paciente con infarto inferior hace Wenckebach a cincuenta por minuto, con presión normal. ¿Qué suele pasar con ese bloqueo?',
            exp: 'Casi siempre se resuelve cuando se abre la arteria. La coronaria derecha irriga el nodo auriculoventricular en nueve de cada diez personas. Al taparse, el nodo sufre isquemia y mucho tono vagal: se alarga el PR y cae un latido. Pero el His está sano, así que el QRS es estrecho, responde a atropina y el bloqueo es transitorio.' },
          { v: { k: 'list', t: 'Otras causas de bloqueo', items: ['Fibrosis del anciano (Lev-Lenègre)', 'Congénito: lupus materno (anti-Ro)', 'Lyme y sarcoidosis', 'Endocarditis aórtica con absceso', 'Tras implante valvular (TAVI)'] },
            say: 'Otras causas de bloqueo: la fibrosis del anciano, como la de don Rafael; el bloqueo completo congénito por lupus materno con anticuerpos anti Ro; la enfermedad de Lyme y la sarcoidosis; el absceso de una endocarditis aórtica; y el implante de una válvula aórtica por catéter.' }
        ] },
        { ch: 'Bloqueos de rama', sc: [
          { v: { k: 'vs', a: 'Rama derecha', b: 'Rama izquierda', rows: [['QRS', '120 ms o más', '120 ms o más'], ['V1', 'rSR prima: orejas de conejo', 'QS o rS profunda'], ['V6 y DI', 'S ancha', 'R ancha y mellada'], ['Significado', 'Puede ser normal; nuevo en TEP', 'Casi siempre hay cardiopatía']] },
            say: 'Los bloqueos de rama ensanchan el QRS a ciento veinte milisegundos o más. En el de rama derecha, V uno muestra rSR prima, como orejas de conejo, y hay S ancha en V seis; puede ser normal, y si es nuevo piensa en tromboembolia. En el de rama izquierda, V uno es negativo y V seis tiene una R ancha y mellada; casi siempre hay cardiopatía, y si es nuevo con dolor torácico se trata como síndrome coronario de alto riesgo. Si un bloqueo de rama derecha se suma a un hemibloqueo, es bifascicular: con síncope, se estudia y suele ir a marcapasos.' }
        ] },
        { ch: 'La bradicardia inestable', sc: [
          { v: { k: 'list', t: 'Datos de inestabilidad', items: ['Hipotensión', 'Alteración mental', 'Choque', 'Dolor isquémico', 'Falla cardiaca aguda'] },
            say: 'Una bradicardia es inestable si causa hipotensión, alteración mental, choque, dolor isquémico o falla cardiaca aguda.' },
          { v: { k: 'flow', t: 'Algoritmo', steps: ['Atropina 1 mg IV c/3 a 5 min (máx 3 mg)', 'Sin respuesta: marcapasos transcutáneo', 'O dopamina 5 a 20 µg/kg/min', 'O epinefrina 2 a 10 µg/min', 'Luego marcapasos transvenoso'] },
            say: 'El algoritmo: atropina un miligramo intravenosa cada tres a cinco minutos, hasta tres miligramos. Si no responde, marcapasos transcutáneo, o infusión de dopamina o epinefrina, y después marcapasos transvenoso. La atropina casi no sirve en bloqueos infranodales ni en el corazón trasplantado.' },
          { v: { k: 'predict', q: 'Si fuera sobredosis de metoprolol y la atropina falla, ¿qué antídoto das?', opts: ['Glucagón IV', 'Naloxona IV', 'Flumazenil IV'], a: 0,
              then: { k: 'mech', t: 'Glucagón: otra puerta al mismo mensajero',
                nodes: [{ id: 'met', l: 'Metoprolol', ic: 'pill', at: [0, 0] }, { id: 'rb', l: 'Receptor beta', ic: 'receptor', at: [2, 0] },
                  { id: 'amp', l: 'AMP cíclico', ic: 'cell', at: [2, 1] }, { id: 'fc', l: 'FC y fuerza', ic: 'heart', st: 'up', at: [2, 2] },
                  { id: 'glu', l: 'Glucagón', ic: 'syringe', at: [0, 1] }],
                links: [['met', 'rb', 'brake'], ['rb', 'amp'], ['amp', 'fc'], ['glu', 'amp']],
                beats: [['met', 'rb'], 'amp', 'glu', 'fc'], at: [0, 2, 3, 4] } },
            say: 'Predice. Imagina que la bradicardia de don Rafael fuera una sobredosis de metoprolol y la atropina no sirviera. ¿Qué antídoto das?',
            exp: 'Glucagón intravenoso, porque entra por otra puerta. El metoprolol tapa el receptor beta, la puerta por la que la adrenalina acelera al corazón. Sin esa señal baja el AMP cíclico, el mensajero que dentro de la célula sube la frecuencia y la fuerza. El glucagón tiene su propio receptor, que no está bloqueado, y vuelve a subir el AMP cíclico. Así suben otra vez la frecuencia y la fuerza del latido.' },
          { v: { k: 'list', t: 'Antídotos', items: ['Hiperkalemia: gluconato de calcio', 'Betabloqueador: glucagón', 'Calcioantagonista: calcio, insulina a dosis alta', 'Digoxina: anticuerpos antidigoxina'] },
            say: 'Los demás antídotos: en hiperkalemia, gluconato de calcio; en intoxicación por calcioantagonista, calcio e insulina a dosis alta; y por digoxina, anticuerpos antidigoxina.' },
          { v: { k: 'quiz', q: 'Don Rafael: bloqueo AV completo con QRS ancho, FC 36, PA 84/50. Atropina sin respuesta. ¿Siguiente?', opts: ['Repetir atropina, 3 mg', 'Transcutáneo o dopamina', 'Vigilar en piso con ECG'], a: 1 },
            say: 'Pausa. Don Rafael tiene bloqueo completo con QRS ancho, frecuencia de treinta y seis y presión de ochenta y cuatro. La atropina no funcionó. ¿Qué sigue?',
            exp: 'Marcapasos transcutáneo o infusión de dopamina o epinefrina, como puente al marcapasos transvenoso. Con escape ancho el bloqueo es infranodal y la atropina no va a funcionar.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Don Rafael: final del caso', items: ['ECG: bloqueo AV completo, escape ancho a 36', 'Marcapasos transcutáneo, luego transvenoso', 'K normal; se suspende el metoprolol', '48 h sin metoprolol: sigue el bloqueo', 'Marcapasos definitivo'] },
            say: 'El electrocardiograma de don Rafael muestra bloqueo completo con escape ancho. Recibe marcapasos transcutáneo y luego transvenoso. Su potasio es normal y se suspende el metoprolol; como a las cuarenta y ocho horas el bloqueo persiste, no era el fármaco: se le coloca marcapasos definitivo.' },
          { v: { k: 'tip', kind: 'trap', t: 'Atropina en bloqueo infranodal (Mobitz II, completo con QRS ancho): casi no funciona. No pierdas tiempo: marcapasos.' },
            say: 'Trampa: insistir con atropina en un bloqueo infranodal. No funciona; ve directo al marcapasos.' },
          { v: { k: 'mnemo', t: 'Nodal: benigno, atropina · Infranodal: marcapasos', d: 'Mobitz I: PR que se alarga. Mobitz II: PR fijo con P bloqueada. 3er grado: disociación. Inestable: atropina → marcapasos o dopamina.' },
            say: 'Llévate esto: nodal, benigno y responde a atropina; infranodal, marcapasos aunque no haya síntomas. Ahora mueve el simulador de ECG del taller, del ritmo normal al bloqueo completo.' }
        ] }
      ],
      sections: [
        { h: 'Disfunción del nodo sinusal', html: `
<ul>
<li><b>Bradicardia sinusal</b> (&lt;60 lpm): fisiológica en atletas y al dormir; patológica si da síntomas. Causas: fármacos (BB, calcioantagonistas no DHP, digoxina, amiodarona), <b>hipotiroidismo</b>, hipotermia, hiperkalemia, <b>hipertensión intracraneal</b> (Cushing), infarto inferior, apnea del sueño.</li>
<li><b>Enfermedad del nodo sinusal</b> (ancianos, fibrosis): bradicardia, pausas &gt;3 s, incompetencia cronotrópica y <b>síndrome taqui-bradi</b> (alterna con FA).</li>
<li>Tratamiento: suspender lo que la causa; <b>marcapasos</b> si hay síntomas que se correlacionan con la bradicardia (es la indicación más común de marcapasos).</li>
</ul>` },
        { h: 'Bloqueos AV', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Bloqueo</th><th>ECG</th><th>Sitio</th><th>Manejo</th></tr>
<tr><td><b>1er grado</b></td><td>PR &gt;200 ms, todas conducen</td><td>Nodo AV</td><td>Observar</td></tr>
<tr><td><b>2º Mobitz I</b> (Wenckebach)</td><td>PR que se alarga hasta que una P no conduce; RR que se acorta</td><td>Nodo AV</td><td>Observar; atropina si hay síntomas</td></tr>
<tr><td><b>2º Mobitz II</b></td><td>PR fijo; P bloqueada de forma súbita; QRS a menudo ancho</td><td>His-Purkinje</td><td><b>Marcapasos</b> aun sin síntomas</td></tr>
<tr><td><b>2:1 y avanzado</b></td><td>2:1: una P conduce y la siguiente no; avanzado: 2 o más P seguidas sin conducir</td><td>Variable</td><td>Avanzado: <b>marcapasos</b> aun sin síntomas; 2:1: si es infranodal o sintomático</td></tr>
<tr><td><b>3er grado</b></td><td>Disociación AV: P regulares, QRS regulares, sin relación</td><td>Nodo o infranodal</td><td><b>Marcapasos</b></td></tr>
</table></div>
<ul>
<li>Escape nodal: QRS estrecho, 40–60 lpm. Escape ventricular: QRS ancho, 20–40 lpm (más inestable).</li>
<li>El infarto <b>inferior</b> (coronaria derecha irriga el nodo AV) da bloqueos nodales transitorios; el <b>anterior</b> da bloqueos infranodales de mal pronóstico.</li>
<li>Bloqueo completo congénito: lupus materno (anti-Ro). Adquirido: degeneración (Lev-Lenègre), Lyme, sarcoidosis, endocarditis aórtica con absceso, post TAVI.</li>
</ul>` },
        { h: 'Bloqueos de rama', html: `
<ul>
<li>QRS ≥120 ms. <b>Derecha (BRDHH)</b>: rSR′ en V1 (“orejas de conejo”), S ancha en DI y V6; puede ser normal; nuevo en TEP.</li>
<li><b>Izquierda (BRIHH)</b>: QS o rS en V1, R ancha y mellada en DI, aVL, V5–V6; casi siempre hay cardiopatía (HTA, isquemia, estenosis aórtica). Nuevo con dolor torácico: tratar como SCA de alto riesgo.</li>
<li>Hemibloqueo anterior izquierdo: eje a la izquierda (–45°). Bifascicular (BRDHH + hemibloqueo) con síncope → estudio y marcapasos.</li>
</ul>` },
        { h: 'Manejo agudo de la bradicardia', html: `
<ol>
<li>¿Hay datos de inestabilidad? Hipotensión, alteración mental, choque, dolor isquémico, falla cardiaca aguda.</li>
<li><b>Atropina 1 mg IV</b> cada 3–5 min (máx 3 mg). Poco útil en bloqueo infranodal y en el corazón trasplantado.</li>
<li>Si no responde: <b>marcapasos transcutáneo</b> o infusión de <b>dopamina</b> (5–20 µg/kg/min) o <b>epinefrina</b> (2–10 µg/min); luego transvenoso.</li>
<li>Causas reversibles: hiperkalemia (calcio IV), intoxicación por BB (glucagón), por calcioantagonistas (calcio, insulina en dosis alta), digoxina (anticuerpos antidigoxina).</li>
</ol>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Asintomático con PR de 240 ms → <b>nada</b>.</li>
<li>PR que se alarga y cae un QRS, joven sano dormido → Wenckebach benigno.</li>
<li>PR fijo con caída súbita y QRS ancho, asintomático → <b>marcapasos</b>.</li>
<li>Síncope con disociación AV y FC 35 → bloqueo completo → marcapasos.</li>
<li>Bradicardia con hipotensión → <b>atropina</b>, después transcutáneo.</li>
</ul>` }
      ],
      mnemo: { t: 'Más largo, más largo, cae = Wenckebach', d: 'PR que se alarga hasta que una P no conduce: Mobitz I. Si el PR no cambia y de pronto cae, es Mobitz II. Si P y QRS no se ponen de acuerdo, es completo.' },
      pearl: 'Mobitz II y bloqueo completo van a marcapasos aunque el paciente no tenga síntomas: el bloqueo está debajo del nodo y puede causar asistolia.',
      trap: 'La atropina mejora los bloqueos nodales, pero en el Mobitz II puede empeorar la conducción (más P llegan a un His que no conduce). Ve directo a marcapasos transcutáneo.',
      guide: [
        'ACLS 2020: la dosis de atropina subió a 1 mg (antes 0.5 mg), máximo 3 mg.',
        'Guías ESC 2021 de estimulación: marcapasos en Mobitz II, 2:1 infranodal, avanzado y completo aunque no haya síntomas.'
      ],
      refs: [
        'Glikson M, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J 2021.',
        'Kusumoto FM, et al. 2018 ACC/AHA/HRS Guideline on the evaluation and management of bradycardia. Circulation 2019.',
        'Panchal AR, et al. 2020 AHA Guidelines for CPR and ECC: Adult advanced life support. Circulation 2020.'
      ]
    }
  },

  guias: {
    bradi: { src: SRC,
      puntos: [
        'Bradicardia sinusal patológica cuando &lt;40 o da síntomas; atropina e isoproterenol; marcapasos si es definitiva y sintomática.',
        'Enfermedad del nodo sinusal: síndrome taqui-bradi que coexiste con FA; la indicación más común de marcapasos; anticoagular la FA.',
        'Bloqueos: 1º sin tratamiento; Mobitz I atropina; Mobitz II marcapasos aun asintomático; 3º marcapasos.',
        'Ritmo de escape nodal (QRS estrecho) vs ventricular (QRS ancho).'
      ],
      ojo: ['La atropina ya no se recomienda en dosis de 0.5 mg: <b>1 mg IV</b> cada 3–5 min (ACLS 2020).'],
      cards: [['Asistolia que da síncope', 'Pausa ≥3 s']] }
  },

  cards: [
    ['Bloqueo AV de 1er grado', 'PR >200 ms; todas las P conducen'],
    ['Mobitz I (Wenckebach)', 'PR que se alarga hasta que una P no conduce; nodal, benigno'],
    ['Mobitz II', 'PR fijo con P bloqueada súbita; infranodal → marcapasos'],
    ['Bloqueo AV de 3er grado', 'Disociación AV → marcapasos'],
    ['Primer fármaco en bradicardia inestable', 'Atropina 1 mg IV (máx 3 mg)'],
    ['Bradicardia que no responde a atropina', 'Marcapasos transcutáneo o dopamina/epinefrina'],
    ['Indicación más común de marcapasos', 'Enfermedad del nodo sinusal sintomática'],
    ['Síndrome taqui-bradi', 'Enfermedad del nodo sinusal que alterna con FA'],
    ['IAM inferior y bloqueo AV', 'Nodal, transitorio (coronaria derecha)'],
    ['BRDHH en ECG', 'rSR′ en V1, S ancha en DI y V6'],
    ['BRIHH en ECG', 'QS en V1; R ancha y mellada en DI, aVL, V5–V6'],
    ['Bloqueo completo congénito', 'Lupus materno (anti-Ro)'],
    ['Intoxicación por betabloqueador', 'Glucagón IV']
  ],

  questions: [
    q({ id: 'bradi-01', dif: 1, stem: 'Hombre de 40 años asintomático con PR de 230 ms y todas las P conducidas. ¿Conducta?', opts: ['Marcapasos definitivo bicameral', 'Atropina IV y monitoreo', 'Vigilancia sin tratamiento', 'Estudio electrofisiológico urgente', 'Marcapasos temporal transvenoso'], ans: 2,
      exp: 'El bloqueo AV de primer grado (PR mayor de 200 ms con todas las P conducidas) es benigno: si es asintomático no requiere tratamiento, solo revisar fármacos que alarguen el PR.', why: ['El bloqueo AV de primer grado asintomático no se estimula; el marcapasos se indica en bloqueos avanzados o sintomáticos.', 'La atropina se usa en bradicardia sintomática; este paciente está asintomático y conduce todas las P.', '', 'El estudio electrofisiológico se reserva para síncope o bloqueos de nivel incierto, no para un PR largo aislado.', 'El marcapasos temporal es para bradicardia inestable; un PR de 230 ms sin síntomas no tiene riesgo inmediato.'], ref: 'ACC/AHA/HRS 2018' }),
    q({ id: 'bradi-02', dif: 2, stem: 'ECG: PR que se alarga progresivamente (200, 280, 340 ms) hasta que una P no conduce, y se repite. Paciente asintomático. ¿Diagnóstico y conducta?', opts: ['Mobitz II: marcapasos definitivo', 'Mobitz I: observación clínica', 'Bloqueo AV completo: marcapasos', 'Paro sinusal: Holter de 24 h', 'Bloqueo AV 2:1: marcapasos'], ans: 1,
      exp: 'Wenckebach: bloqueo nodal, generalmente benigno; en asintomáticos solo se observa y se revisan fármacos.', why: ['En Mobitz II el PR es fijo antes de la P bloqueada; aquí el PR se alarga progresivamente.', '', 'En el bloqueo completo no hay relación entre P y QRS; aquí el PR se alarga en un patrón ordenado.', 'En el paro sinusal falta la onda P; aquí la P aparece a tiempo pero no conduce al ventrículo.', 'En el bloqueo 2:1 cada segunda P no conduce con PR constante; aquí se ve el alargamiento progresivo del PR.'], ref: 'ACC/AHA/HRS 2018' }),
    q({ id: 'bradi-03', dif: 2, stem: 'Mujer de 74 años asintomática. ECG: PR fijo de 180 ms con P bloqueadas súbitas y QRS de 140 ms. ¿Conducta?', opts: ['Observación y ECG anual', 'Marcapasos definitivo', 'Marcapasos transcutáneo', 'Isoproterenol en infusión', 'Holter de 24 h'], ans: 1,
      exp: 'Mobitz II (infranodal, QRS ancho) tiene riesgo de progresar a bloqueo completo y asistolia: marcapasos aun sin síntomas.', why: ['El Mobitz II con QRS ancho es infranodal y puede progresar a bloqueo completo; no se observa aunque no haya síntomas.', '', 'La estimulación transcutánea es un puente en bradicardia inestable; esta paciente está estable y necesita uno definitivo.', 'El isoproterenol es un puente temporal en bradicardia inestable, no el tratamiento de un bloqueo infranodal crónico.', 'El diagnóstico ya está hecho en el ECG; el Holter sirve para documentar bloqueos intermitentes, no para retrasar el marcapasos.'], ref: 'ESC 2021' }),
    q({ id: 'bradi-04', dif: 1, stem: 'Hombre de 80 años con síncope. ECG: P a 80 lpm y QRS anchos a 34 lpm sin relación entre ellos. ¿Diagnóstico?', opts: ['Bloqueo AV de 2º grado Mobitz I', 'Bloqueo AV de 3er grado', 'Bradicardia sinusal', 'Bloqueo AV de 1er grado', 'FA con respuesta lenta'], ans: 1,
      exp: 'Disociación AV (P a 80 lpm sin relación con QRS anchos a 34 lpm) con escape ventricular: bloqueo AV completo. Con síncope requiere marcapasos definitivo.', why: ['En Mobitz I el PR se alarga hasta que una P no conduce, pero sí hay relación entre P y QRS.', '', 'En la bradicardia sinusal cada P va seguida de su QRS; aquí las P y los QRS van independientes.', 'En el primer grado todas las P conducen con PR largo; aquí hay más P que QRS y sin relación entre ellos.', 'En la FA no hay ondas P sino ondas f y el ritmo es irregular; aquí hay P regulares a 80 lpm.'], ref: 'ESC 2021' }),
    q({ id: 'bradi-05', dif: 2, stem: 'Paciente con FC 36, PA 76/40 y confusión. ¿Primer fármaco?', opts: ['Adenosina 6 mg IV en bolo rápido', 'Atropina 1 mg IV en bolo', 'Amiodarona 150 mg IV en 10 min', 'Diltiazem 20 mg IV', 'Epinefrina 1 mg IV en bolo'], ans: 1,
      exp: 'Bradicardia inestable: atropina 1 mg IV, repetible hasta 3 mg; si no responde, marcapasos transcutáneo o dopamina/epinefrina.', why: ['La adenosina bloquea el nodo AV y sirve para terminar una TSV; en bradicardia empeoraría el ritmo.', '', 'La amiodarona es antiarrítmico para taquicardias y puede bajar aún más la frecuencia cardiaca.', 'El diltiazem frena el nodo AV y baja la PA; está contraindicado en bradicardia con hipotensión.', 'El bolo de 1 mg de epinefrina es la dosis del paro; en bradicardia con pulso se usa en infusión de 2–10 µg/min.'], ref: 'AHA 2020' }),
    q({ id: 'bradi-06', dif: 2, stem: 'La bradicardia sintomática del caso anterior no responde a 3 mg de atropina. ¿Siguiente paso?', opts: ['Atropina 1 mg IV adicional', 'Marcapasos transcutáneo', 'Cardioversión sincronizada', 'Lidocaína 1 mg/kg IV', 'Glucagón IV en bolo'], ans: 1,
      exp: 'Si la atropina falla tras 3 mg, se usa marcapasos transcutáneo o, como alternativa, infusión de dopamina o epinefrina; ambos son puente al marcapasos transvenoso o definitivo.', why: ['Ya se alcanzó la dosis máxima de 3 mg de atropina; dosis adicionales no agregan efecto vagolítico.', '', 'La cardioversión trata taquiarritmias inestables; en una bradicardia no tiene ningún papel.', 'La lidocaína es antiarrítmico para TV y puede suprimir el escape ventricular, empeorando la bradicardia.', 'El glucagón es el antídoto en intoxicación por betabloqueador; aquí no hay datos de esa intoxicación.'], ref: 'AHA 2020' }),
    q({ id: 'bradi-07', dif: 2, stem: 'Paciente con IAM inferior y bloqueo AV de 2º grado Mobitz I con QRS estrecho, PA normal. ¿Conducta?', opts: ['Marcapasos definitivo inmediato', 'Vigilancia con monitoreo continuo', 'Amiodarona IV en infusión', 'Isoproterenol en infusión', 'Marcapasos transcutáneo profiláctico'], ans: 1,
      exp: 'El infarto inferior (la coronaria derecha irriga el nodo AV) causa bloqueos nodales con QRS estrecho que suelen ser transitorios y resolver con la reperfusión: basta vigilar si la PA es normal.', why: ['El bloqueo nodal del infarto inferior suele resolverse con la reperfusión; el marcapasos definitivo se valora solo si persiste.', '', 'La amiodarona no trata los bloqueos AV y puede empeorar la conducción nodal.', 'El isoproterenol aumenta el consumo de oxígeno del miocardio isquémico; además el paciente está estable.', 'La estimulación transcutánea se reserva para bradicardia inestable; con PA normal y Mobitz I no se necesita.'], ref: 'ESC 2023' }),
    q({ id: 'bradi-08', dif: 2, stem: 'Mujer de 78 años con mareo. Holter: episodios de FA rápida que terminan en pausas de 5 segundos. ¿Diagnóstico?', opts: ['Bloqueo AV de 2º grado Mobitz II', 'Síndrome taquicardia-bradicardia', 'Síndrome de Wolff-Parkinson-White', 'Bloqueo AV de 3er grado', 'Taquicardia sinusal inapropiada'], ans: 1,
      exp: 'Alternancia de taquiarritmias auriculares y pausas: enfermedad del nodo sinusal. Marcapasos (para poder dar fármacos para la FA) y anticoagulación según CHA₂DS₂-VASc.', why: ['El Mobitz II produce P bloqueadas súbitas con PR fijo; no explica episodios de FA que terminan en pausas.', '', 'El WPW produce PR corto con onda delta y taquicardias por vía accesoria, no pausas largas tras la FA.', 'El bloqueo completo da disociación AV persistente con escape lento, no alternancia de FA rápida y pausas.', 'La taquicardia sinusal inapropiada es una FC sinusal alta sin causa, típica de mujeres jóvenes, sin pausas ni FA.'], ref: 'ESC 2021' }),
    q({ id: 'bradi-09', dif: 3, stem: 'Paciente con ERC que llega con FC 38, QRS ancho y T picudas. ¿Qué das primero?', opts: ['Atropina 1 mg IV', 'Gluconato de calcio IV', 'Marcapasos transcutáneo', 'Bicarbonato de sodio IV', 'Insulina con glucosa IV'], ans: 1,
      exp: 'Bradicardia por hiperkalemia: el calcio estabiliza la membrana de inmediato; después insulina con glucosa y eliminar K.', why: ['La atropina no corrige la causa; la bradicardia por hiperkalemia responde mal y se trata primero con calcio.', '', 'La causa es reversible y con hiperkalemia el miocardio puede no capturar; primero se estabiliza la membrana con calcio.', 'El bicarbonato mete potasio a la célula solo si hay acidosis y tarda; no estabiliza la membrana de inmediato.', 'Insulina con glucosa empieza a bajar el potasio en 10 a 20 minutos, pero va después del calcio, que actúa en 1 a 3 minutos.'], ref: 'AHA 2020' }),
    q({ id: 'bradi-10', dif: 2, stem: 'Paciente con intento suicida con propranolol: FC 40, PA 70/40, glucosa baja. ¿Antídoto específico?', opts: ['Naloxona IV', 'Glucagón IV', 'Flumazenil IV', 'Atropina IV', 'Bicarbonato de sodio IV'], ans: 1,
      exp: 'El glucagón aumenta el AMPc por una vía independiente del receptor β: es el antídoto de la intoxicación por betabloqueadores.', why: ['La naloxona revierte la intoxicación por opioides, que da miosis y depresión respiratoria, no bradicardia con hipoglucemia.', '', 'El flumazenil revierte benzodiacepinas y puede causar convulsiones; no actúa sobre la vía del receptor β.', 'La atropina se usa como medida inicial, pero suele ser insuficiente y no es el antídoto específico del betabloqueador.', 'El bicarbonato trata el QRS ancho por bloqueo de canales de sodio, como en tricíclicos; no revierte el bloqueo del receptor β.'], ref: 'AHA 2020' }),
    q({ id: 'bradi-11', dif: 1, stem: '¿Qué hallazgo del ECG define al bloqueo de rama derecha?', opts: ['QS en V1 con R mellada en V6', 'rSR′ en V1 con S ancha en DI y V6', 'PR corto con onda delta y QRS ancho', 'qR en DI y rS en DIII con eje a –60°', 'T picudas y simétricas en precordiales'], ans: 1,
      exp: 'BRDHH: QRS ≥120 ms con rSR′ (“orejas de conejo”) en V1 y S ancha en derivaciones laterales.', why: ['QS o rS en V1 con R ancha y mellada en V6 define el bloqueo de rama izquierda, no el derecho.', '', 'PR corto con onda delta es la preexcitación del WPW; el QRS se ensancha por la vía accesoria, no por bloqueo de rama.', 'El eje a la izquierda con qR en DI y rS en DIII corresponde al hemibloqueo anterior izquierdo.', 'Las T picudas y simétricas sugieren hiperkalemia; no definen un trastorno de conducción de rama.'], ref: 'Guía Cardio (rotación)' }),
    q({ id: 'bradi-12', dif: 2, stem: 'Recién nacido con bradicardia fetal y bloqueo AV completo. ¿Qué anticuerpo materno buscas?', opts: ['Anti-dsDNA', 'Anti-Ro (SSA)', 'Anticentrómero', 'Anti-Scl-70', 'Anticardiolipina'], ans: 1,
      exp: 'El anti-Ro cruza la placenta y daña el sistema de conducción fetal (lupus neonatal).', why: ['El anti-DNA de doble cadena es específico de lupus y se asocia a nefritis; no se relaciona con bloqueo cardiaco congénito.', '', 'El anticentrómero se asocia a esclerosis sistémica limitada (CREST), no a bloqueo AV congénito.', 'El anti-Scl-70 se asocia a esclerosis sistémica difusa con enfermedad pulmonar intersticial, no a lupus neonatal.', 'Los antifosfolípidos causan pérdidas fetales y trombosis placentaria, pero no bloqueo AV congénito.'], ref: 'ESC 2021' }),
    q({ id: 'bradi-13', dif: 2, stem: 'Paciente con hipotermia, edema periorbitario, piel seca y FC 48. ¿Qué estudio pides para la causa de la bradicardia?', opts: ['Troponina y CK-MB', 'TSH y T4 libre', 'Dímero D y gasometría', 'Cortisol y ACTH', 'Potasio y magnesio'], ans: 1,
      exp: 'Hipotermia, edema periorbitario, piel seca y bradicardia sugieren hipotiroidismo (mixedema), causa reversible de bradicardia sinusal; se confirma con TSH alta y T4 libre baja.', why: ['No hay dolor torácico ni datos de isquemia; la troponina buscaría un infarto, que no explica el mixedema.', '', 'Nada sugiere TEP, que además suele dar taquicardia, no bradicardia con hipotermia.', 'La insuficiencia suprarrenal da hipotensión, hiperpigmentación e hiponatremia, no edema periorbitario con piel seca.', 'La hiperkalemia causa bradicardia, pero la hipotermia, el edema periorbitario y la piel seca apuntan al tiroides.'], ref: 'ACC/AHA/HRS 2018' }),
    q({ id: 'bradi-14', dif: 3, stem: 'Paciente con traumatismo craneoencefálico que presenta HTA, bradicardia y respiración irregular. ¿Qué indica?', opts: ['Hipotiroidismo descompensado', 'Hipertensión intracraneal', 'Bloqueo AV de alto grado', 'Choque neurogénico', 'Intoxicación por betabloqueador'], ans: 1,
      exp: 'La tríada de Cushing (HTA, bradicardia, respiración irregular) indica herniación inminente por hipertensión intracraneal.', why: ['El hipotiroidismo da bradicardia, pero no explica la HTA aguda ni la respiración irregular tras un TCE.', '', 'El bloqueo AV no causa respiración irregular ni HTA; en un TCE la bradicardia sugiere un reflejo central.', 'El choque neurogénico por lesión medular da bradicardia con hipotensión, no con hipertensión.', 'Nada en la historia sugiere ingesta de betabloqueador, que además daría hipotensión y no respiración irregular.'], ref: 'ACC/AHA/HRS 2018' }),
    q({ id: 'bradi-15', dif: 2, stem: 'Paciente con BRIHH nuevo y dolor torácico típico de 1 hora. ¿Cómo se maneja?', opts: ['Como angina estable: prueba de esfuerzo', 'Como IAMCEST: reperfusión urgente', 'Como bloqueo aislado: marcapasos', 'Como dolor no cardiaco: AINE y alta', 'Como SCA sin elevación: troponinas seriadas'], ans: 1,
      exp: 'El BRIHH nuevo con dolor isquémico en curso se maneja como IAMCEST de alto riesgo: reperfusión urgente, de preferencia angioplastia primaria, sin esperar troponinas.', why: ['Un dolor típico de 1 hora con BRIHH nuevo no es angina estable; la prueba de esfuerzo sería peligrosa y no interpretable.', '', 'El BRIHH no requiere marcapasos por sí mismo; la prioridad es descartar una oclusión coronaria aguda.', 'Dar de alta un dolor típico con BRIHH nuevo pasaría por alto un infarto con oclusión coronaria.', 'Con BRIHH y síntomas isquémicos en curso no se esperan troponinas: se maneja como IAMCEST con reperfusión inmediata.'], ref: 'ESC 2023' })
  ]
};
