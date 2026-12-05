// Tema 50 · Infecciones del SNC (Infectología, semana 6)
const T = { topic: 'snc', subj: 'infecto' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Infecto', vs: 'tu guía', name: 'Guía Infecto · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1z8GAmFxqoyJtS21XWHwMlvykDNaoEMW07PgJh45aMwY/edit' };

export default {
  lessons: {
    snc: {
      hook: 'Meningitis bacteriana: fiebre, cefalea, rigidez de nuca y alteración mental. No retrases el tratamiento: hemocultivos → dexametasona + antibiótico → TC (si hay indicación) → punción lumbar. Encefalitis con conducta extraña y lóbulo temporal: aciclovir ya.',
      nn: [], yt: 'bacterial meningitis CSF findings empiric treatment HSV encephalitis',
      video: [
        { ch: 'Meningitis: quién y cómo', sc: [
          { v: { k: 'title', t: 'Infecciones del SNC', s: 'Semana 6 · Infectología' },
            say: 'Semana seis: las infecciones del sistema nervioso central. La meningitis bacteriana es una urgencia en la que cada hora sin antibiótico deja más sordera, más secuelas y más muertes. Vas a aprender el orden exacto de acciones, a leer el líquido cefalorraquídeo y a reconocer la encefalitis y el absceso.' },
          { v: { k: 'case', t: 'Cefalea y nuca rígida', p: { name: 'Sofía', age: 20, sex: 'M', skin: '#E2B08A', hair: '#2A1A12', gown: '#5EEAD4' }, text: 'Universitaria, vive en dormitorio. 12 horas con fiebre, cefalea intensa, vómito y rigidez de nuca. Petequias en piernas.', vit: { T: '39.5', FC: '118', PA: '96/60', Glasgow: '14' } },
            say: 'Sofía tiene veinte años y vive en un dormitorio universitario. En doce horas aparecieron fiebre, cefalea intensa, vómito y rigidez de nuca. En las piernas tiene petequias que no desaparecen al presionar. Su presión es de noventa y seis sobre sesenta.' },
          { v: { k: 'mech', t: 'De la nariz a las meninges',
              nodes: [{ id: 'nar', l: 'Nasofaringe', ic: 'airway', at: [0, 0] }, { id: 'san', l: 'Sangre', ic: 'vessel', at: [1, 0] },
                { id: 'lcr', l: 'LCR indefenso', ic: 'fluid', at: [2, 0] }, { id: 'inf', l: 'Inflamación', ic: 'immune', st: 'up', at: [2, 1] },
                { id: 'rig', l: 'Nuca rígida', ic: 'muscle', st: 'bad', at: [1, 1] }, { id: 'pic', l: 'Presión cráneo', ic: 'gauge', st: 'up', at: [2, 2] },
                { id: 'gla', l: 'Glasgow 14', ic: 'brain', st: 'bad', at: [1, 2] }],
              links: [['nar', 'san'], ['san', 'lcr'], ['lcr', 'inf'], ['inf', 'rig'], ['inf', 'pic'], ['pic', 'gla']],
              beats: ['nar', 'san', 'lcr', 'inf', 'rig', 'pic', 'gla'] },
            say: 'El meningococo vive en la nariz y la garganta de mucha gente sana, y en un dormitorio lleno se contagia con facilidad. En Sofía cruzó la mucosa y pasó a la sangre. Desde la sangre atravesó la barrera hacia el líquido cefalorraquídeo, un espacio casi sin anticuerpos, donde se multiplica sin freno. Las paredes de las bacterias encienden una inflamación intensa y el líquido se llena de neutrófilos. Las meninges inflamadas duelen al estirarse: por eso la cefalea y la nuca rígida. El cerebro se hincha y sube la presión dentro del cráneo, que provoca el vómito. Con más presión y más inflamación baja el estado de alerta: Sofía ya tiene Glasgow de catorce.' },
          { v: { k: 'vs', tab: 1, t: 'Meningitis: gérmenes y esquema por edad', rows: [['18 a 50 años', 'Neumococo, meningococo', 'Ceftriaxona + vanco'], ['Mayor de 50, inmunosuprimido, embarazo, alcohol', 'Neumococo + Listeria', '+ ampicilina'], ['Neonato', 'S. agalactiae, E. coli, Listeria', 'Con ampicilina'], ['Neurocirugía o derivación', 'Estafilococos, Pseudomonas', 'Vanco + cefepime']] },
            say: 'Los agentes dependen del paciente. Entre dieciocho y cincuenta años: neumococo, el número uno, y meningococo, en jóvenes que viven juntos, con petequias. En mayores de cincuenta, inmunosuprimidos, embarazadas y alcohólicos se suma Listeria. En neonatos, estreptococo del grupo B y E. coli. Y después de neurocirugía, estafilococos y pseudomonas.' },
          { v: { k: 'list', t: 'Clínica', items: ['Fiebre, cefalea, rigidez de nuca', 'Alteración mental', 'Tríada completa: menos de la mitad', 'Kernig y Brudzinski: poco sensibles', 'Petequias o púrpura: meningococo'] },
            say: 'La clínica clásica es fiebre, cefalea, rigidez de nuca y alteración mental, pero la tríada de fiebre, nuca rígida y alteración mental aparece completa en menos de la mitad. Los signos de Kernig y Brudzinski son específicos pero poco sensibles: si no están, no descartan. Y las petequias o la púrpura apuntan a meningococo.' }
        ] },
        { ch: 'El orden de acciones', sc: [
          { v: { k: 'flow', t: 'Orden de acciones', steps: ['Hemocultivos', 'Dexametasona antes o con el antibiótico', 'Ceftriaxona + vancomicina (± ampicilina)', 'TC solo si hay indicación', 'Punción lumbar'] },
            say: 'El orden importa: primero hemocultivos. Luego dexametasona, antes o junto con la primera dosis de antibiótico. Después ceftriaxona más vancomicina, y ampicilina si hay riesgo de Listeria. La tomografía, solo si hay indicación. Y la punción lumbar. Nunca retrases el antibiótico por esperar la tomografía.' },
          { v: { k: 'predict', q: 'Cae la 1a dosis de ceftriaxona y las bacterias mueren. ¿La inflamación?', opts: ['Baja de inmediato', 'Sube por un rato', 'No cambia nada'], a: 1,
              then: { k: 'mech', t: 'Por qué la dexametasona va primero',
                nodes: [{ id: 'atb', l: 'Antibiótico', ic: 'pill' }, { id: 'lis', l: 'Bacteria rota', ic: 'bacteria' },
                  { id: 'inf', l: 'Inflamación', ic: 'immune', st: 'up' }, { id: 'sor', l: 'Sordera y daño', ic: 'brain', st: 'bad' }],
                links: [['atb', 'lis'], ['lis', 'inf'], ['inf', 'sor']],
                beats: ['atb', 'lis', 'inf', 'sor'],
                block: { at: 'lis>inf', by: 'Dexametasona', ic: 'syringe' } } },
            say: 'Predice. Sofía recibe la primera dosis de ceftriaxona y las bacterias mueren de golpe. ¿Qué pasa con la inflamación en las primeras horas?',
            exp: 'Sube por un rato: el antibiótico mata a miles de bacterias al mismo tiempo. Al romperse, sueltan los pedazos de su pared en el líquido. Esos pedazos disparan una nueva ola de inflamación. Esa ola daña el oído interno y el cerebro: de ahí la sordera y las secuelas. La dexametasona frena esa ola, pero solo si ya está presente cuando llega el antibiótico. Por eso va antes o junto con la primera dosis, nunca horas después.' },
          { v: { k: 'big', h: 'Dexametasona', t: '0.15 mg/kg c/6 h', s: 'Por 4 días, antes o con la 1a dosis. Reduce sordera y muerte en neumococo; se suspende si no es neumococo.' },
            say: 'La dosis es de cero punto quince miligramos por kilo cada seis horas por cuatro días. Reduce la sordera y la mortalidad en la meningitis por neumococo; si el cultivo muestra otro agente, se suspende.' },
          { v: { k: 'mech', t: 'Por qué a veces TC antes de puncionar',
              nodes: [{ id: 'masa', l: 'Masa o edema', ic: 'brain', st: 'bad', at: [0, 0] }, { id: 'pic', l: 'Presión alta', ic: 'gauge', st: 'up', at: [1, 0] },
                { id: 'pl', l: 'Punción lumbar', ic: 'syringe', at: [0, 2] }, { id: 'aba', l: 'Presión abajo', ic: 'gauge', st: 'down', at: [1, 2] },
                { id: 'her', l: 'Herniación', ic: 'brain', st: 'bad', at: [2, 1] }],
              links: [['masa', 'pic'], ['pic', 'her'], ['pl', 'aba'], ['aba', 'her']],
              beats: ['masa', 'pic', 'pl', 'aba', 'her'],
              block: { at: 'pl', by: 'TC de cráneo primero', ic: 'brain' } },
            say: 'Imagina un cerebro que ya está apretado por una masa, un absceso o mucho edema. La presión dentro del cráneo sube y empuja hacia todos lados. Si en ese momento puncionas la columna, sacas líquido de abajo. Abajo queda de pronto mucha menos presión que arriba, en el cráneo. El cerebro se desliza hacia ese hueco y se enclava en el agujero de la base del cráneo: herniación, que puede ser mortal. Por eso, si hay datos de que pueda haber una masa, la tomografía va antes de la punción.' },
          { v: { k: 'list', t: 'TC antes de la punción si', items: ['Inmunosupresión', 'Enfermedad previa del SNC', 'Convulsión en la última semana', 'Papiledema', 'Alerta alterada o déficit focal'] },
            say: 'Esos datos son: inmunosupresión, enfermedad previa del sistema nervioso, una convulsión en la última semana, papiledema, un estado de alerta alterado o un déficit focal. Y mientras esperas la tomografía, el antibiótico y la dexametasona ya deben estar corriendo.' },
          { v: { k: 'quiz', q: 'Hombre de 70 años con meningitis bacteriana. ¿Esquema empírico?', opts: ['Ceftriaxona + vanco + metronidazol', 'Ceftriaxona + vanco + ampicilina', 'Ceftriaxona + vanco + aciclovir'], a: 1 },
            say: 'Pausa. Hombre de setenta años con meningitis bacteriana. ¿Qué esquema empírico das?',
            exp: 'Ceftriaxona más vancomicina más ampicilina, con dexametasona. Por la edad hay que cubrir Listeria, y ninguna cefalosporina la cubre.' }
        ] },
        { ch: 'Leer el líquido', sc: [
          { v: { k: 'range', t: 'Leucocitos en el líquido', unit: 'células/µL', min: 0, max: 10000,
              bands: [[5, 'Normal', 'ok'], [500, 'Viral: linfocitos', 'info'], [1000, 'Zona gris', 'warn'], [10000, 'Bacteriana: PMN', 'bad']],
              stops: [2, 150, 700, 3500] },
            say: 'El líquido normal casi no tiene células: cinco o menos por microlitro. En la meningitis viral suben a decenas o cientos, casi todos linfocitos. Entre quinientos y mil hay una zona gris: ahí deciden la glucosa, las proteínas y el Gram. Más de mil, con neutrófilos, sugiere bacteriana: el líquido de Sofía trae tres mil quinientas células.' },
          { v: { k: 'predict', q: 'Sofía: 3500 células, casi todas neutrófilos. ¿Su glucosa en el líquido?', opts: ['Alta', 'Baja', 'Normal'], a: 1,
              then: { k: 'mech', t: 'Por qué baja la glucosa del líquido',
                nodes: [{ id: 'bac', l: 'Bacterias', ic: 'bacteria' }, { id: 'neu', l: 'Neutrófilos', ic: 'immune', st: 'up' },
                  { id: 'glu', l: 'Glucosa baja', ic: 'glucose', st: 'down' }, { id: 'bar', l: 'Barrera rota', ic: 'vessel', st: 'bad' },
                  { id: 'pro', l: 'Proteínas', ic: 'antibody', st: 'up' }],
                links: [['bac', 'neu'], ['neu', 'glu'], ['neu', 'bar'], ['bar', 'glu'], ['bar', 'pro']],
                beats: ['bac', 'neu', 'glu', 'bar', 'pro'] } },
            say: 'Predice. El líquido de Sofía trae tres mil quinientas células, casi todas neutrófilos. ¿Cómo estará su glucosa?',
            exp: 'Baja: la de Sofía está en veintidós, y todo empieza con las bacterias que se multiplican en el líquido. Las bacterias atraen a miles de neutrófilos, que llenan el líquido. Bacterias, neutrófilos y el cerebro inflamado queman glucosa sin parar, como una fogata que se come la leña. La inflamación también altera la barrera: pasa menos glucosa desde la sangre y se cuelan proteínas. Por eso las proteínas suben mucho, a menudo por arriba de doscientos. En la viral no hay esa fogata de neutrófilos, y la glucosa queda normal.' },
          { v: { k: 'vs', a: 'Bacteriana', b: 'Viral', rows: [['Células', 'Más de 1000, neutrófilos', '10 a 500, linfocitos'], ['Glucosa', 'Baja: menor de 40', 'Normal'], ['Proteínas', 'Muy altas', 'Normales o poco altas'], ['Manejo', 'Antibiótico ya', 'Soporte']] },
            say: 'En resumen: la bacteriana tiene más de mil células con neutrófilos, glucosa menor de cuarenta o menos del cuarenta por ciento de la sérica, y proteínas muy altas. La viral, sobre todo por enterovirus, tiene linfocitos, glucosa normal y proteínas casi normales: solo manejo de soporte.' },
          { v: { k: 'vs', a: 'Tuberculosa', b: 'Criptococo', rows: [['Células', 'Linfocitos', 'Linfocitos'], ['Glucosa', 'Baja', 'Baja'], ['Pista', 'Pares craneales, hidrocefalia', 'VIH, presión de apertura muy alta'], ['Prueba', 'ADA, PCR, cultivo', 'Antígeno criptocócico'], ['Tratamiento', 'RIPE + dexametasona', 'Anfotericina + flucitosina']] },
            say: 'Linfocitos con glucosa baja: piensa en tuberculosis u hongos. La tuberculosa afecta la base del cráneo, da parálisis de pares craneales e hidrocefalia; se trata con antifímicos por un año y dexametasona. La criptocócica aparece en VIH avanzado, con presión de apertura muy alta; se diagnostica con antígeno criptocócico y se trata con anfotericina más flucitosina, con punciones evacuadoras.' },
          { v: { k: 'quiz', q: 'LCR: 2800 células, 90% neutrófilos, glucosa 18, proteínas 320. ¿Qué es?', opts: ['Viral', 'Bacteriana', 'Tuberculosa'], a: 1 },
            say: 'Pausa. Líquido con dos mil ochocientas células, noventa por ciento neutrófilos, glucosa de dieciocho y proteínas de trescientos veinte. ¿Qué es?',
            exp: 'Bacteriana: miles de neutrófilos, glucosa muy baja y proteínas muy altas. Sigue con el antibiótico y la dexametasona, y espera el Gram y el cultivo para ajustar.' }
        ] },
        { ch: 'Encefalitis y absceso', sc: [
          { v: { k: 'mech', t: 'Herpes: del ganglio al lóbulo temporal',
              nodes: [{ id: 'gan', l: 'VHS dormido', ic: 'virus' }, { id: 'rea', l: 'Se replica', ic: 'dna', st: 'up' },
                { id: 'tem', l: 'L. temporal', ic: 'brain', st: 'bad' }, { id: 'sig', l: 'Olor a quemado', ic: 'smoke', st: 'bad' }],
              links: [['gan', 'rea'], ['rea', 'tem'], ['tem', 'sig']],
              beats: ['gan', 'rea', 'tem', 'sig'],
              block: { at: 'rea', by: 'Aciclovir IV', ic: 'syringe' },
              at: [0, 2, 3, 4, 5] },
            say: 'La meningitis inflama las cubiertas; la encefalitis inflama el cerebro mismo. Su causa esporádica número uno es el herpes simple tipo uno, que tras el primer contagio se queda dormido en ganglios de los nervios de la cara. En algunos adultos despierta y se replica: copia su material genético sin parar. Viaja por los nervios hasta el lóbulo temporal y lo inflama con necrosis y sangrado. Ese lóbulo maneja el lenguaje, la memoria y el olfato: por eso hay afasia, convulsiones y olores que no existen, como a quemado. El aciclovir frena la copia del virus, y se inicia en cuanto lo sospechas, sin esperar la confirmación.' },
          { v: { k: 'list', t: 'Encefalitis herpética', items: ['Fiebre + conducta extraña', 'Afasia, convulsiones, alucinaciones olfatorias', 'RM: lóbulo temporal', 'PCR de VHS en LCR', 'Aciclovir IV 10 mg/kg c/8 h YA'] },
            say: 'En el examen: fiebre con conducta extraña, afasia, convulsiones o alucinaciones olfatorias. La resonancia muestra el lóbulo temporal afectado, y se confirma con la reacción en cadena de la polimerasa para herpes en el líquido. Aciclovir intravenoso, diez miligramos por kilo cada ocho horas, con buena hidratación porque puede cristalizar en el riñón.' },
          { v: { k: 'list', t: 'Absceso cerebral', items: ['Por contigüidad: sinusitis, oído, dientes', 'Hematógeno: endocarditis, cardiopatía cianógena', 'TC o RM: realce en anillo', 'Ceftriaxona + metronidazol 6 a 8 semanas', 'Drenaje si mide más de 2.5 cm; NO punción lumbar'] },
            say: 'El absceso cerebral llega por contigüidad desde senos, oído o dientes, o por sangre desde una endocarditis. Da cefalea, y solo la mitad tiene fiebre. En la imagen, una lesión con realce en anillo. Se trata con ceftriaxona más metronidazol por seis a ocho semanas, con drenaje si mide más de dos punto cinco centímetros. Y nunca se hace punción lumbar, por riesgo de herniación.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Mujer joven con psicosis, discinesias y convulsiones: encefalitis anti-NMDA. Busca teratoma de ovario.' },
            say: 'Perla: mujer joven con psicosis aguda, movimientos anormales de la boca y convulsiones. Piensa en encefalitis autoinmune contra el receptor NMDA y busca un teratoma de ovario.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Sofía: final del caso', items: ['Hemocultivos y dexametasona', 'Ceftriaxona + vancomicina en 30 min', 'Alerta alterada: TC, luego PL', 'Gram: diplococos gramnegativos', 'Aislamiento por gotas 24 h'] },
            say: 'A Sofía le toman hemocultivos, recibe dexametasona y a los treinta minutos ceftriaxona con vancomicina. Como su alerta está alterada, le hacen tomografía con el antibiótico ya corriendo; sale normal, la puncionan y el Gram muestra diplococos gramnegativos. Es meningococo. Se suspenden la vancomicina y la dexametasona, se deja ceftriaxona y queda en aislamiento por gotas las primeras veinticuatro horas.' },
          { v: { k: 'tip', kind: 'trap', t: 'Meningococo: profilaxis a contactos cercanos (rifampicina, ciprofloxacino dosis única o ceftriaxona IM), no a todo el hospital.' },
            say: 'No olvides a los contactos: sus compañeras de dormitorio y cualquiera expuesto a sus secreciones reciben profilaxis con ciprofloxacino en dosis única, rifampicina o ceftriaxona intramuscular. El personal que solo la atendió sin exposición a secreciones, no.' },
          { v: { k: 'mnemo', t: 'Cultivos, dexa, ceftri + vanco ± ampi', d: 'Mayor de 50 o inmunosuprimido: ampicilina. Encefalitis: aciclovir. Absceso: no PL.' },
            say: 'Llévate el orden: cultivos, dexametasona, ceftriaxona con vancomicina, y ampicilina si hay riesgo de Listeria. Encefalitis, aciclovir. Absceso, nunca punción. Ahora practica leyendo líquidos en el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Meningitis bacteriana', html: `
<ul>
<li>Agentes del adulto: <b><i>S. pneumoniae</i></b> (#1), <b><i>N. meningitidis</i></b> (jóvenes, dormitorios; petequias/púrpura, Waterhouse-Friderichsen), <b><i>Listeria</i></b> (&gt;50 años, inmunosuprimidos, embarazadas, alcohólicos), <i>H. influenzae</i>. Neonatos: <i>S. agalactiae</i>, <i>E. coli</i>, <i>Listeria</i>. Postquirúrgica/derivación: estafilococos, gramnegativos (Pseudomonas).</li>
<li>Clínica: fiebre, cefalea, <b>rigidez de nuca</b>, alteración mental (la tríada completa solo en ~45 %); Kernig y Brudzinski (poco sensibles); fotofobia, convulsiones, déficits focales.</li>
<li><b>TC antes de la PL</b> si: inmunosupresión, enfermedad del SNC previa, convulsión reciente (&lt;1 semana), papiledema, alteración del estado de alerta, déficit focal.</li>
<li>LCR: presión de apertura alta, <b>&gt;1000 leucocitos con PMN</b>, <b>glucosa &lt;40 o LCR/suero &lt;0.4</b>, proteínas &gt;200; Gram, cultivo, panel PCR.</li>
<li><b>Tratamiento empírico</b> (no retrasarlo por la TC; hemocultivos antes):
<ul><li>18–50 años: <b>ceftriaxona + vancomicina</b>.</li><li>&gt;50, inmunosuprimidos, embarazo, alcohol: + <b>ampicilina</b> (Listeria).</li><li>Postquirúrgica: vancomicina + cefepime/ceftazidima/meropenem.</li></ul></li>
<li><b>Dexametasona</b> 0.15 mg/kg c/6 h × 4 días, antes o con la 1ª dosis: reduce sordera y mortalidad en neumococo (suspender si no es neumococo).</li>
<li>Meningococo: <b>aislamiento por gotas</b> 24 h; <b>quimioprofilaxis a contactos cercanos</b> (rifampicina, ciprofloxacino dosis única o ceftriaxona IM).</li>
</ul>` },
        { h: 'LCR por tipo', html: `
<div class="tablewrap"><table class="mini">
<tr><th></th><th>Células</th><th>Glucosa</th><th>Proteínas</th><th>Pista</th></tr>
<tr><td><b>Bacteriana</b></td><td>&gt;1000, PMN</td><td><b>Baja</b></td><td>Muy altas</td><td>Gram/cultivo</td></tr>
<tr><td><b>Viral</b> (enterovirus)</td><td>10–500, linfocitos</td><td><b>Normal</b></td><td>Normales/leve ↑</td><td>PCR; tratamiento de soporte</td></tr>
<tr><td><b>Tuberculosa</b></td><td>100–500, linfocitos</td><td>Baja</td><td>Muy altas</td><td>Base del cráneo, pares craneales, ADA alta, hidrocefalia</td></tr>
<tr><td><b>Fúngica</b> (Cryptococcus)</td><td>Linfocitos</td><td>Baja</td><td>Altas</td><td>VIH, <b>presión de apertura muy alta</b>; antígeno criptocócico</td></tr>
</table></div>
<ul>
<li>Criptococosis: <b>anfotericina B + flucitosina</b> → fluconazol; punciones evacuadoras si la presión es alta.</li>
<li>TB meníngea: RIPE 2 meses + RI 7–10 meses + <b>dexametasona</b>.</li>
</ul>` },
        { h: 'Encefalitis', html: `
<ul>
<li>Inflamación del parénquima: fiebre + <b>alteración mental, conducta, convulsiones, déficits focales</b>.</li>
<li><b>VHS-1</b> (la causa esporádica #1): afecta el <b>lóbulo temporal</b> (afasia, alucinaciones olfatorias, cambios de personalidad); RM con hiperintensidad temporal; EEG con descargas periódicas; <b>PCR de VHS en LCR</b>; LCR linfocítico con eritrocitos.</li>
<li><b>Aciclovir IV 10 mg/kg c/8 h</b> de inmediato ante la sospecha (14–21 días); hidratar (nefrotoxicidad cristalina).</li>
<li>Otras: arbovirus (Nilo occidental, dengue, Zika), VZV, CMV (inmunosuprimidos: ganciclovir/foscarnet), rabia, encefalitis autoinmune (anti-NMDA: mujer joven, psicosis, discinesias, teratoma ovárico).</li>
</ul>` },
        { h: 'Absceso cerebral', html: `
<ul>
<li>Por contigüidad (sinusitis, otitis, mastoiditis, dental: estreptococos <i>milleri</i>, anaerobios), hematógeno (endocarditis, cardiopatía cianógena: múltiples), trauma/neurocirugía (<i>S. aureus</i>).</li>
<li>Clínica: cefalea (la más común), fiebre (solo la mitad), déficit focal, convulsiones, hipertensión intracraneal.</li>
<li>TC/RM con contraste: lesión con <b>realce en anillo</b> (DWI restringe en absceso, a diferencia del tumor necrótico). En VIH: toxoplasma (múltiples) vs linfoma (único, periventricular, VEB en LCR).</li>
<li>Tratamiento: <b>ceftriaxona + metronidazol</b> (+ vancomicina si trauma/cirugía) 6–8 semanas; <b>drenaje</b> si &gt;2.5 cm, efecto de masa o sin respuesta. No PL (riesgo de herniación).</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Fiebre, rigidez de nuca, LCR con PMN y glucosa baja → <b>ceftriaxona + vancomicina + dexametasona</b>.</li>
<li>Mismo cuadro en paciente de 70 años → + <b>ampicilina</b>.</li>
<li>Meningitis con petequias → meningococo → profilaxis a contactos con <b>rifampicina/ciprofloxacino</b>.</li>
<li>Fiebre, confusión y alucinaciones olfatorias; RM temporal → <b>aciclovir</b>.</li>
<li>VIH con cefalea y presión de apertura muy alta → <b>Cryptococcus</b>.</li>
<li>Paciente con papiledema → <b>TC antes de la PL</b>, pero antibiótico antes de la TC.</li>
</ul>` }
      ],
      mnemo: { t: 'Meningitis: cultivos → dexametasona + ceftriaxona + vancomicina (± ampicilina) → TC → PL', d: 'Nunca retrases el antibiótico por la TC. Encefalitis: aciclovir ya. Absceso: realce en anillo, ceftriaxona + metronidazol, drenar si >2.5 cm.' },
      pearl: 'La dexametasona se da antes o con la primera dosis de antibiótico; reduce sordera y muerte en meningitis neumocócica.',
      trap: 'Ninguna cefalosporina cubre Listeria: en mayores de 50 años, inmunosuprimidos, embarazadas y alcohólicos agrega ampicilina.',
      guide: [
        'ESCMID 2016 / IDSA 2004: dexametasona con la 1ª dosis en meningitis bacteriana sospechada del adulto; TC previa solo con indicaciones específicas.',
        'Tu guía pone “dexametasona antes de ABs”; hoy se acepta antes o junto con la primera dosis, nunca horas después.'
      ],
      refs: [
        'van de Beek D, et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect 2016.',
        'Tunkel AR, et al. Practice guidelines for the management of bacterial meningitis (IDSA). Clin Infect Dis 2004.',
        'Tunkel AR, et al. The management of encephalitis: IDSA guidelines. Clin Infect Dis 2008.',
        'Brouwer MC, et al. Brain abscess. N Engl J Med 2014.'
      ]
    }
  },

  guias: {
    snc: { src: SRC,
      puntos: [
        'Meningitis: <i>S. pneumoniae</i> en adultos; viral la más común; neonatos y &gt;60 años GBS/Listeria; crónica TB, Cryptococcus.',
        'Clínica: fiebre + cefalea + rigidez nucal; Kernig y Brudzinski.',
        'LCR: bacteriana (&gt;1000 PMN, glucosa &lt;40, proteínas altas), viral (linfocitos, glucosa normal), hongos/TB (linfocitos, glucosa baja, presión alta).',
        'TC antes de la PL si hay alteración mental, papiledema o déficit focal. Vancomicina + ceftriaxona/cefotaxima (+ ampicilina si &lt;1 mes o &gt;50 años); dexametasona.',
        'Encefalitis (HSV-1 temporal): aciclovir empírico. Absceso: realce en anillo; metronidazol + cefalosporina 3ª + vancomicina; drenar si &gt;2.5 cm.'
      ],
      ojo: ['Aunque se necesite TC, los <b>hemocultivos, la dexametasona y el antibiótico van antes</b> de la TC: no se retrasa el tratamiento.'],
      cards: [['Encefalitis anti-NMDA', 'Mujer joven, psicosis, discinesias; teratoma ovárico']] }
  },

  cards: [
    ['Agente #1 de meningitis bacteriana del adulto', 'S. pneumoniae'],
    ['Meningitis con petequias en joven', 'N. meningitidis'],
    ['Cuándo cubrir Listeria', '>50 años, inmunosupresión, embarazo, alcoholismo, neonatos → ampicilina'],
    ['Empírico en adulto 18–50', 'Ceftriaxona + vancomicina'],
    ['Dexametasona en meningitis', 'Antes o con la 1ª dosis; reduce sordera y muerte (neumococo)'],
    ['TC antes de la PL si', 'Inmunosupresión, convulsión, papiledema, alteración mental, déficit focal, enfermedad del SNC'],
    ['LCR bacteriano', '>1000 PMN, glucosa <40, proteínas altas'],
    ['LCR viral', 'Linfocitos, glucosa normal'],
    ['LCR con linfocitos y glucosa baja', 'TB o hongos'],
    ['Cryptococcus en VIH', 'Presión de apertura muy alta; anfotericina B + flucitosina'],
    ['Encefalitis por VHS', 'Lóbulo temporal; aciclovir IV'],
    ['Absceso cerebral', 'Realce en anillo; ceftriaxona + metronidazol; drenar >2.5 cm'],
    ['Profilaxis de contactos de meningococo', 'Rifampicina, ciprofloxacino o ceftriaxona IM']
  ],

  questions: [
    q({ id: 'snc-01', dif: 1, stem: 'Hombre de 35 años con fiebre, cefalea y rigidez de nuca. LCR: 2,800 leucocitos (90 % PMN), glucosa 22, proteínas 260. ¿Tratamiento empírico?', opts: ['Ceftriaxona + vancomicina + ampicilina', 'Ceftriaxona + vancomicina + dexametasona', 'Ampicilina + gentamicina + aciclovir', 'Anfotericina B + flucitosina', 'Ceftriaxona + metronidazol + dexametasona'], ans: 1,
      exp: 'LCR con PMN, glucosa baja y proteínas altas en adulto <50 años: meningitis bacteriana; ceftriaxona + vancomicina (neumococo resistente) y dexametasona antes o con la primera dosis.', why: ['La ampicilina contra Listeria se agrega en mayores de 50 años o inmunosuprimidos; este paciente tiene 35 años.', '', 'Este esquema cubre Listeria y VHS, pero no neumococo resistente; el LCR con PMN y glucosa baja indica bacteriana.', 'Anfotericina con flucitosina trata la meningitis criptocócica, que da LCR linfocítico en inmunosuprimidos, no 90 % PMN.', 'Ceftriaxona con metronidazol es el esquema del absceso cerebral; sin vancomicina queda descubierto el neumococo resistente.'], ref: 'ESCMID 2016' }),
    q({ id: 'snc-02', dif: 2, stem: 'Mujer de 72 años con meningitis bacteriana. ¿Qué agregas al esquema?', opts: ['Metronidazol', 'Ampicilina', 'Aciclovir', 'Gentamicina', 'Clindamicina'], ans: 1,
      exp: 'En mayores de 50 años (o inmunosuprimidos, alcohólicos y embarazadas) se agrega ampicilina a ceftriaxona + vancomicina para cubrir Listeria, resistente a las cefalosporinas.', why: ['El metronidazol cubre anaerobios y se agrega en absceso cerebral, no en meningitis bacteriana del adulto mayor.', '', 'El aciclovir se agrega si hay datos de encefalitis por VHS, como confusión o lesión temporal, no por la edad.', 'La gentamicina puede sumarse en listeriosis grave confirmada, pero no es lo que se agrega empíricamente por la edad.', 'La clindamicina penetra mal el LCR y no cubre Listeria; no tiene lugar en el esquema empírico de meningitis.'], ref: 'ESCMID 2016' }),
    q({ id: 'snc-03', dif: 2, stem: 'Paciente con sospecha de meningitis, papiledema y hemiparesia. ¿Orden correcto?', opts: ['PL inmediata, luego antibiótico y después TC', 'Hemocultivos, antibiótico con dexametasona, TC y PL', 'TC de cráneo, luego PL y después antibiótico con dexametasona', 'Hemocultivos, TC, PL y después antibiótico', 'Antibiótico, PL inmediata y TC si empeora'], ans: 1,
      exp: 'Con déficit focal, papiledema, convulsión o inmunosupresión se hace TC antes de la PL, pero nunca se retrasa el antibiótico: hemocultivos, dexametasona con antibiótico, TC y PL solo si es segura.', why: ['Con papiledema y hemiparesia la PL antes de la imagen puede precipitar herniación; primero se descarta lesión con efecto de masa.', '', 'Esperar la TC y la PL para dar el antibiótico lo retrasa; se inicia tras los hemocultivos, antes de la imagen.', 'Hacer TC y PL antes del antibiótico retrasa el tratamiento, y la demora aumenta la mortalidad de la meningitis bacteriana.', 'La PL inmediata es peligrosa con papiledema y déficit focal; la TC debe hacerse antes de puncionar.'], ref: 'IDSA 2004' }),
    q({ id: 'snc-04', dif: 2, stem: 'LCR: 180 leucocitos (95 % linfocitos), glucosa normal, proteínas 60, en joven con cefalea y fotofobia. ¿Diagnóstico más probable?', opts: ['Bacteriana (neumococo)', 'Viral (enterovirus)', 'Tuberculosa (M. tuberculosis)', 'Fúngica (Cryptococcus)', 'Carcinomatosa (metástasis)'], ans: 1,
      exp: 'LCR con linfocitos, glucosa normal y proteínas apenas elevadas en un joven con cefalea y fotofobia: meningitis viral, casi siempre por enterovirus y de curso benigno.', why: ['La bacteriana da LCR con predominio de PMN, glucosa baja y proteínas muy altas, no linfocitos con glucosa normal.', '', 'La tuberculosa es subaguda, con glucosa baja, proteínas muy altas y a menudo afección de pares craneales.', 'La criptocócica afecta sobre todo a inmunosuprimidos, es subaguda y suele bajar la glucosa; aquí no hay inmunosupresión.', 'La meningitis carcinomatosa ocurre en pacientes con cáncer conocido y suele dar glucosa baja con células malignas.'], ref: 'ESCMID 2016' }),
    q({ id: 'snc-05', dif: 2, stem: 'Hombre de 45 años con fiebre, confusión, conducta extraña y alucinaciones olfatorias. RM: hiperintensidad temporal izquierda. ¿Tratamiento?', opts: ['Ceftriaxona IV inmediata', 'Aciclovir IV de inmediato', 'Metilprednisolona IV en pulsos', 'Ganciclovir IV inmediato', 'Aciclovir tras confirmar la PCR'], ans: 1,
      exp: 'Fiebre, alteración conductual, alucinaciones olfatorias y lesión temporal: encefalitis por VHS-1; aciclovir IV 10 mg/kg cada 8 h sin esperar la PCR, por 14–21 días.', why: ['La ceftriaxona cubre la meningitis bacteriana, pero no el VHS; la clínica temporal y la RM sugieren encefalitis herpética.', '', 'Los esteroides no detienen la replicación del VHS; la encefalitis herpética requiere antiviral urgente.', 'El ganciclovir se usa para encefalitis por CMV en inmunosuprimidos; para VHS el fármaco de elección es aciclovir.', 'Esperar la PCR del LCR retrasa el antiviral, y cada hora de demora empeora la mortalidad y las secuelas.'], ref: 'IDSA 2008' }),
    q({ id: 'snc-06', dif: 2, stem: 'Universitaria con meningococemia. ¿Qué haces con su compañera de cuarto?', opts: ['Vacuna conjugada ACWY sin antibiótico', 'Ciprofloxacino 500 mg VO dosis única', 'Amoxicilina 500 mg VO por 7 días', 'Penicilina benzatínica 1.2 MU IM', 'Ceftriaxona 2 g IV cada 12 h por 7 días'], ans: 1,
      exp: 'Contactos cercanos de meningococo (convivientes, compañeros de cuarto): quimioprofilaxis en <24 h con ciprofloxacino 500 mg VO única, rifampicina 600 mg cada 12 h por 2 días o ceftriaxona 250 mg IM única.', why: ['La vacuna tarda días en proteger y no elimina el estado de portador; el contacto necesita antibiótico profiláctico.', '', 'La amoxicilina no erradica el meningococo de la nasofaringe; no es una opción de quimioprofilaxis.', 'La penicilina benzatínica se usa en sífilis y fiebre reumática; no elimina la portación nasofaríngea de meningococo.', 'Es una dosis de tratamiento de meningitis; una contacto asintomática solo necesita profilaxis, como ceftriaxona 250 mg IM única.'], ref: 'ESCMID 2016' }),
    q({ id: 'snc-07', dif: 2, stem: 'Paciente con VIH (CD4 40) con cefalea de 2 semanas, LCR con presión de apertura 38 cmH₂O y antígeno criptocócico positivo. ¿Tratamiento?', opts: ['Fluconazol 1200 mg y acetazolamida', 'Anfotericina B + flucitosina y PL seriadas', 'Anfotericina B + flucitosina y dexametasona', 'Fluconazol 800 mg y derivación VP inmediata', 'Voriconazol + flucitosina y manitol'], ans: 1,
      exp: 'Meningitis criptocócica: inducción con anfotericina B + flucitosina; la presión de apertura ≥25 cmH₂O se controla con punciones lumbares evacuadoras repetidas.', why: ['El fluconazol solo es inferior en la inducción, y la acetazolamida no baja la presión del LCR y causa acidosis.', '', 'Los esteroides aumentaron la mortalidad y la discapacidad en meningitis criptocócica (CryptoDex); no se usan para la presión.', 'El fluconazol es para consolidación y mantenimiento; la derivación se reserva si fallan las punciones repetidas.', 'El voriconazol no es tratamiento estándar del criptococo, y el manitol no sirve para la hipertensión del LCR.'], ref: 'IDSA 2010' }),
    q({ id: 'snc-08', dif: 2, stem: 'Paciente con meningitis de evolución subaguda, parálisis del VI par, hidrocefalia, LCR linfocítico con glucosa baja y ADA alta. ¿Diagnóstico y tratamiento?', opts: ['Viral por enterovirus; soporte', 'TB meníngea; RIPE + dexametasona', 'Bacteriana parcialmente tratada; ceftriaxona', 'Criptocócica; anfotericina B + flucitosina', 'Neurosífilis; penicilina G cristalina IV'], ans: 1,
      exp: 'Meningitis subaguda basal con pares craneales (VI), hidrocefalia, LCR linfocítico, glucosa baja y ADA alta: TB meníngea; RIPE + dexametasona, que reduce la mortalidad.', why: ['La meningitis viral tiene glucosa normal, ADA baja y no causa hidrocefalia ni parálisis de pares craneales.', '', 'La bacteriana suele ser aguda y con PMN; un curso subagudo con ADA alta y pares craneales apunta a tuberculosis.', 'El criptococo puede dar LCR linfocítico con glucosa baja, pero la ADA alta y la meningitis basal sugieren TB.', 'La neurosífilis puede afectar pares craneales, pero no explica la ADA alta ni la hidrocefalia de una meningitis basal.'], ref: 'WHO 2022' }),
    q({ id: 'snc-09', dif: 2, stem: 'Paciente con sinusitis crónica, cefalea, fiebre y hemiparesia; TC con lesión con realce en anillo de 3.5 cm. ¿Manejo?', opts: ['Ceftriaxona + vancomicina y PL diagnóstica', 'Ceftriaxona + metronidazol y drenaje', 'Dexametasona sola y TC de control', 'Biopsia estereotáctica y radioterapia', 'Cefazolina + gentamicina y drenaje'], ans: 1,
      exp: 'Absceso cerebral de origen sinusal (estreptococos y anaerobios): ceftriaxona + metronidazol; si mide >2.5 cm se drena (aspiración estereotáctica). La PL está contraindicada.', why: ['La PL está contraindicada con lesión de masa por riesgo de herniación, y este esquema no cubre anaerobios.', '', 'El esteroide solo no trata la infección; se reserva para edema con efecto de masa, junto con antibiótico.', 'La radioterapia es para tumores; el realce en anillo con sinusitis y fiebre indica absceso, que requiere drenaje.', 'La cefazolina penetra mal el SNC y, con gentamicina, no cubre los anaerobios del absceso de origen sinusal.'], ref: 'Brouwer, NEJM 2014' }),
    q({ id: 'snc-10', dif: 1, stem: '¿Cuándo se administra la dexametasona en la meningitis bacteriana?', opts: ['48 h después de iniciar el antibiótico, si no mejora', 'Antes o con la primera dosis de antibiótico', 'Al aparecer choque séptico refractario', 'Cuando el cultivo confirme neumococo', 'Tras la TC, si no hay edema cerebral'], ans: 1,
      exp: 'Dexametasona 0.15 mg/kg cada 6 h, 10–20 min antes o junto con la primera dosis de antibiótico; si se da tarde, con el antibiótico ya iniciado, el beneficio se pierde.', why: ['El beneficio de la dexametasona se pierde si se inicia tarde, cuando el antibiótico ya lisó a las bacterias.', '', 'En choque séptico se usa hidrocortisona; la dexametasona de la meningitis busca reducir la inflamación subaracnoidea.', 'Esperar el cultivo la retrasa; se inicia de forma empírica y se suspende si el agente no es neumococo.', 'La dexametasona no depende de la TC; se administra antes o con la primera dosis de antibiótico, sin esperar la imagen.'], ref: 'ESCMID 2016' }),
    q({ id: 'snc-11', dif: 2, stem: 'Recién nacido de 10 días con fiebre y fontanela abombada. ¿Esquema empírico?', opts: ['Ceftriaxona + vancomicina', 'Ampicilina + cefotaxima', 'Aciclovir + azitromicina', 'Meropenem + vancomicina', 'Cefazolina + gentamicina'], ans: 1,
      exp: 'Meningitis neonatal (estreptococo del grupo B, E. coli, Listeria): ampicilina + cefotaxima, o ampicilina + gentamicina; la ceftriaxona se evita en neonatos (bilirrubina, precipitación con calcio).', why: ['La ceftriaxona se evita en neonatos porque desplaza bilirrubina y precipita con calcio, y el esquema no cubre Listeria.', '', 'El aciclovir se agrega si se sospecha VHS neonatal, pero no cubre estreptococo del grupo B, E. coli ni Listeria.', 'Meropenem con vancomicina se reserva para infección nosocomial o resistente; el esquema neonatal incluye ampicilina por Listeria.', 'La cefazolina no atraviesa bien la barrera hematoencefálica y este esquema no cubre Listeria.'], ref: 'IDSA 2004' }),
    q({ id: 'snc-12', dif: 2, stem: 'Mujer de 24 años con psicosis aguda, convulsiones, discinesias orofaciales y disautonomía. ¿Qué buscas?', opts: ['Anticuerpos anti-Hu y cáncer pulmonar de células pequeñas', 'Anticuerpos anti-NMDA y teratoma ovárico', 'PCR de VHS en LCR y lesión temporal', 'Anticuerpos anti-AQP4 y lesión medular extensa', 'Anticuerpos anti-Yo y cáncer de ovario'], ans: 1,
      exp: 'Mujer joven con psicosis, convulsiones, discinesias orofaciales y disautonomía: encefalitis anti-receptor NMDA; buscar anticuerpos en LCR y teratoma ovárico (resecarlo mejora el pronóstico).', why: ['Anti-Hu se asocia a encefalomielitis paraneoplásica por cáncer pulmonar de células pequeñas, en adultos mayores fumadores.', '', 'La encefalitis por VHS da fiebre y lesión temporal, pero no suele dar discinesias orofaciales ni disautonomía en una mujer joven.', 'Anti-AQP4 define la neuromielitis óptica, con neuritis óptica y mielitis extensa, no psicosis con discinesias.', 'Anti-Yo se asocia a degeneración cerebelosa paraneoplásica por cáncer de ovario o mama, con ataxia, no psicosis.'], ref: 'IDSA 2008' }),
    q({ id: 'snc-13', dif: 2, stem: 'Paciente con VIH y múltiples lesiones con realce en anillo en ganglios basales. ¿Diagnóstico más probable?', opts: ['Linfoma primario del SNC', 'Toxoplasmosis cerebral', 'Absceso bacteriano piógeno', 'Leucoencefalopatía multifocal progresiva', 'Tuberculoma cerebral'], ans: 1,
      exp: 'En VIH con CD4 <100, lesiones múltiples con realce en anillo en ganglios basales sugieren toxoplasmosis; se trata empíricamente con pirimetamina + sulfadiazina (o TMP-SMX).', why: ['El linfoma primario del SNC suele ser una lesión única periventricular, con VEB positivo en LCR.', '', 'El absceso piógeno es raro en VIH y suele venir de un foco contiguo o de endocarditis, no de ganglios basales múltiples.', 'La LMP da lesiones de sustancia blanca sin realce ni efecto de masa, no lesiones con realce en anillo.', 'Los tuberculomas pueden realzar en anillo, pero son mucho menos frecuentes que la toxoplasmosis en VIH avanzado.'], ref: 'IDSA 2008' }),
    q({ id: 'snc-14', dif: 2, stem: 'Paciente con derivación ventriculoperitoneal y meningitis. ¿Esquema?', opts: ['Ceftriaxona + ampicilina', 'Vancomicina + cefepime', 'Vancomicina + rifampicina', 'Ceftriaxona + metronidazol', 'Oxacilina + amikacina'], ans: 1,
      exp: 'Meningitis asociada a derivación o posquirúrgica: estafilococos (incluidos MRSA y coagulasa negativos) y gramnegativos como Pseudomonas; vancomicina + cefepime, ceftazidima o meropenem.', why: ['Ceftriaxona con ampicilina cubre neumococo y Listeria, pero no Pseudomonas ni los estafilococos resistentes de la derivación.', '', 'Vancomicina con rifampicina cubre estafilococos, pero deja sin cubrir los bacilos gramnegativos como Pseudomonas.', 'Ceftriaxona con metronidazol es el esquema del absceso cerebral; no cubre MRSA ni Pseudomonas.', 'La oxacilina no cubre MRSA ni estafilococos coagulasa negativos resistentes, y la amikacina IV penetra mal el LCR.'], ref: 'IDSA 2017' }),
    q({ id: 'snc-15', dif: 2, stem: '¿Qué hallazgo del LCR es más característico de meningitis bacteriana?', opts: ['Predominio linfocítico mayor de 50 %', 'Cociente glucosa LCR/suero <0.4', 'Proteínas menores de 45 mg/dL', 'Presión de apertura <10 cmH₂O', 'ADA mayor de 10 U/L'], ans: 1,
      exp: 'En la meningitis bacteriana las bacterias y los PMN consumen glucosa: cociente LCR/suero <0.4 (o glucosa en LCR <40 mg/dL), con PMN y proteínas altas.', why: ['El predominio linfocítico sugiere meningitis viral, tuberculosa o fúngica; la bacteriana da predominio de PMN.', '', 'La meningitis bacteriana eleva mucho las proteínas del LCR, a menudo por arriba de 100 mg/dL.', 'La meningitis bacteriana suele elevar la presión de apertura del LCR, no disminuirla.', 'Una ADA alta en LCR orienta a meningitis tuberculosa, no a meningitis bacteriana aguda.'], ref: 'ESCMID 2016' }),
    q({ id: 'snc-16', dif: 2, stem: 'Paciente con aciclovir IV que presenta elevación de creatinina. ¿Prevención?', opts: ['Furosemida y restricción de líquidos', 'Hidratación IV e infusión en 1 hora', 'Cambiar a valaciclovir oral a dosis plena', 'Alcalinizar la orina con bicarbonato IV', 'Dosis plena sin ajustar a la TFG'], ans: 1,
      exp: 'El aciclovir cristaliza en los túbulos (cristaluria y LRA): se previene con hidratación IV adecuada, infusión lenta en al menos 1 hora y ajuste de la dosis a la TFG.', why: ['La furosemida y la restricción de líquidos concentran la orina y favorecen la precipitación de cristales de aciclovir.', '', 'El valaciclovir oral no sustituye al aciclovir IV en la fase aguda de la encefalitis y no evita la cristaluria.', 'La alcalinización urinaria se usa con metotrexato; la cristaluria por aciclovir se previene con hidratación.', 'Sin ajuste a la TFG el aciclovir se acumula, aumenta la cristaluria y puede causar neurotoxicidad.'], ref: 'IDSA 2008' }),
    q({ id: 'snc-17', dif: 1, stem: '¿Cuál es la causa más común de meningitis en general (incluyendo leves)?', opts: ['Neumococo', 'Enterovirus', 'Meningococo', 'Listeria monocytogenes', 'Cryptococcus'], ans: 1,
      exp: 'Las meningitis virales, sobre todo por enterovirus, son las más frecuentes y de curso benigno; entre las bacterianas del adulto predomina el neumococo.', why: ['El neumococo es la causa más común de meningitis bacteriana del adulto, pero las virales son más frecuentes en general.', '', 'El meningococo causa brotes en jóvenes y meningococemia, pero es mucho menos frecuente que las meningitis virales.', 'Listeria afecta a neonatos, mayores de 50 años e inmunosuprimidos; es una causa poco frecuente de meningitis en general.', 'Cryptococcus causa meningitis subaguda sobre todo en VIH avanzado; no es la causa más frecuente en la población general.'], ref: 'ESCMID 2016' }),
    q({ id: 'snc-18', dif: 2, stem: 'Paciente con endocarditis que desarrolla múltiples abscesos cerebrales. ¿Mecanismo?', opts: ['Contigüidad sinusal', 'Diseminación hematógena', 'Inoculación directa por trauma', 'Reactivación de infección latente', 'Diseminación perineural retrógrada'], ans: 1,
      exp: 'La endocarditis siembra émbolos sépticos por vía hematógena, lo que da abscesos múltiples en la unión corticosubcortical, sobre todo en el territorio de la cerebral media.', why: ['La contigüidad desde senos, oído o dientes suele producir un absceso único cercano al foco, no abscesos múltiples.', '', 'La inoculación directa ocurre tras trauma penetrante o neurocirugía, antecedentes que este paciente no tiene.', 'La reactivación de infección latente explica la toxoplasmosis en inmunosuprimidos, no abscesos en un paciente con endocarditis.', 'La vía neural retrógrada la usan virus como rabia o VHS; no explica abscesos bacterianos múltiples.'], ref: 'Brouwer, NEJM 2014' }),
    q({ id: 'snc-19', dif: 2, stem: 'Paciente con meningitis neumocócica confirmada. ¿Qué haces con la dexametasona?', opts: ['Suspenderla de inmediato', 'Continuarla por 4 días', 'Continuarla por 14 días', 'Cambiarla por hidrocortisona', 'Suspenderla al día 2'], ans: 1,
      exp: 'Si se confirma neumococo, la dexametasona 0.15 mg/kg cada 6 h se continúa 4 días; se suspende si se confirma otro agente o se descarta meningitis bacteriana.', why: ['La meningitis neumocócica es justo donde la dexametasona reduce mortalidad y secuelas; suspenderla perdería el beneficio.', '', 'No hay beneficio demostrado con esquemas largos; 14 días solo suman hiperglucemia, infecciones y sangrado digestivo.', 'La hidrocortisona es el esteroide del choque séptico; en meningitis el esquema estudiado es con dexametasona.', 'El esquema con beneficio demostrado dura 4 días; suspenderla al segundo día deja un curso incompleto.'], ref: 'ESCMID 2016' }),
    q({ id: 'snc-20', dif: 2, stem: '¿Qué precaución de aislamiento requiere un paciente con meningitis meningocócica?', opts: ['Aerosoles hasta 3 baciloscopias negativas', 'Gotas hasta 24 h de antibiótico eficaz', 'Contacto durante toda la estancia', 'Gotas hasta completar 7 días de tratamiento', 'Precauciones estándar sin aislamiento'], ans: 1,
      exp: 'Meningitis meningocócica: aislamiento por gotas hasta cumplir 24 h de antibiótico eficaz, y quimioprofilaxis a los contactos cercanos.', why: ['Los aerosoles con cuarto de presión negativa son para TB pulmonar o sarampión; el meningococo se transmite por gotas.', '', 'El aislamiento de contacto es para C. difficile o bacterias multirresistentes, no para la transmisión respiratoria del meningococo.', 'Tras 24 h de antibiótico eficaz el meningococo se erradica de la nasofaringe; prolongar el aislamiento 7 días no aporta.', 'Las precauciones estándar no bastan, porque el meningococo se transmite por gotas respiratorias al inicio del tratamiento.'], ref: 'ESCMID 2016' })
  ]
};
