// Tema 54 · Vacunación del adulto (Infectología, semana 10)
const T = { topic: 'vacunas', subj: 'infecto' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Infecto', vs: 'tu guía', name: 'Guía Infecto · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1z8GAmFxqoyJtS21XWHwMlvykDNaoEMW07PgJh45aMwY/edit' };

export default {
  lessons: {
    vacunas: {
      hook: 'Las vacunas vivas (triple viral, varicela, fiebre amarilla, BCG) están contraindicadas en embarazo e inmunosupresión grave. Todos los adultos: influenza cada año y Td cada 10 años (Tdap en cada embarazo). A los 50: zóster recombinante y neumococo conjugada (PCV20 o PCV21; antes si hay riesgo).',
      nn: [], yt: 'adult immunization schedule live vaccines contraindications',
      video: [
        { ch: 'Vivas o inactivadas', sc: [
          { v: { k: 'title', t: 'Vacunación del adulto', s: 'Semana 10 · Infectología' },
            say: 'Semana diez: vacunación en el adulto. En el examen la preguntan de dos formas: qué vacuna le toca a un paciente y a quién no se le puede poner una vacuna viva. Vamos con una paciente de consulta.' },
          { v: { k: 'case', t: 'Consulta de revisión', p: { name: 'Marta', age: 62, sex: 'M', skin: '#E2B08A', hair: '#7A6A5A', gown: '#5EEAD4' }, text: 'Diabética e hipertensa. Tuvo herpes zóster hace 3 años. Última vacuna: tétanos hace 12 años. Va a iniciar adalimumab por artritis reumatoide.', vit: { Edad: '62', A1c: '7.4%' } },
            say: 'Marta tiene sesenta y dos años, es diabética e hipertensa, tuvo herpes zóster hace tres años y su última vacuna fue la del tétanos hace doce. Además, su reumatólogo va a iniciar adalimumab. ¿Qué vacunas le tocan y en qué orden?' },
          { v: { k: 'mech', t: 'Vacuna viva: por qué necesita defensas',
              nodes: [{ id: 'viva', l: 'Vacuna viva', ic: 'syringe', at: [0, 1] }, { id: 'rep', l: 'Virus se copia', ic: 'virus', st: 'up', at: [1, 0] }, { id: 'dis', l: 'Diseminada', ic: 'virus', st: 'bad', at: [2, 0] },
                { id: 'inm', l: 'Defensas', ic: 'immune', st: 'ok', at: [1, 2] }, { id: 'mem', l: 'Memoria fuerte', ic: 'antibody', st: 'ok', at: [2, 2] }],
              links: [['viva', 'rep'], ['rep', 'dis'], ['viva', 'inm'], ['inm', 'rep', 'brake'], ['inm', 'mem']],
              beats: ['viva', 'rep', 'dis', 'inm', 'mem'],
              block: { at: 'inm', by: 'Biológico o prednisona', ic: 'pill' } },
            say: 'Una vacuna viva lleva el virus o la bacteria debilitados, pero vivos. Ese microbio se multiplica un poco dentro del cuerpo, como una infección muy leve. Si nadie lo frenara, podría causar la enfermedad completa y diseminarse. En una persona sana, las defensas lo frenan a tiempo. Y de esa pelea queda una memoria fuerte y duradera, por eso las vivas protegen tanto. Pero un biológico como el adalimumab de Marta, la quimioterapia o la prednisona alta apagan esas defensas, y el virus vacunal queda sin freno. Por eso las vivas se prohíben en la inmunosupresión grave, y también en el embarazo, por el riesgo teórico de infectar al feto.' },
          { v: { k: 'vs', a: 'Vivas atenuadas', b: 'Inactivadas', rows: [['Ejemplos', 'Triple viral, varicela, fiebre amarilla', 'Influenza inyectable, Tdap, neumococo'], ['Más', 'BCG, rotavirus, polio oral, dengue', 'Zóster recombinante, VPH, hepatitis'], ['Embarazo', 'Contraindicadas', 'Seguras'], ['Inmunosupresión grave', 'Contraindicadas', 'Seguras, pero responden menos']] },
            say: 'Entonces hay que saber cuáles son vivas: triple viral, varicela, fiebre amarilla, BCG, rotavirus, polio oral, influenza intranasal y dengue. Las inactivadas no se replican, así que son seguras en el embarazo y en el inmunosuprimido, aunque este responde menos: influenza inyectable, tétanos, neumococo, zóster recombinante, VPH y hepatitis.' },
          { v: { k: 'list', t: 'Inmunosupresión grave', items: ['VIH con CD4 menor de 200', 'Quimioterapia', 'Prednisona 20 mg o más por 14 días o más', 'Biológicos: anti-TNF, rituximab', 'Trasplante'] },
            say: 'Se considera inmunosupresión grave el VIH con CD4 menores de doscientos, la quimioterapia, la prednisona de veinte miligramos o más por catorce días o más, los biológicos como anti TNF y rituximab, y el trasplante.' },
          { v: { k: 'predict', q: 'VIH con CD4 de 350, nunca tuvo varicela. ¿Puede recibir la vacuna?', opts: ['No, nunca en VIH', 'Sí, tiene más de 200', 'Solo con más de 500'], a: 1,
              then: { k: 'range', t: 'VIH: ¿vacuna viva?', unit: 'CD4/µL', min: 0, max: 1000,
                bands: [[200, 'Nada vivo', 'bad'], [1000, 'Varicela y SRP sí', 'ok']], stops: [350, 120, 350] } },
            say: 'Predice. Un paciente con VIH tiene trescientos cincuenta CD4 y nunca tuvo varicela. ¿Puede recibir la vacuna, que es viva?',
            exp: 'Sí, porque tiene más de doscientos CD4. Por debajo de doscientos, sus defensas ya no frenarían al virus vacunal, y se prohíben todas las vivas. Con trescientos cincuenta todavía lo frenan, así que la varicela y la triple viral sí se pueden poner.' },
          { v: { k: 'list', t: 'Reglas que preguntan', items: ['Dos vivas: el mismo día o separadas 4 semanas', 'Alergia al huevo ya no contraindica influenza', 'Enfermedad leve no contraindica', 'Antes de un biológico: vivas 4 semanas antes', 'Evitar embarazo 4 semanas tras triple viral'] },
            say: 'Reglas que preguntan: dos vacunas vivas inyectables se aplican el mismo día o separadas cuatro semanas. La alergia al huevo ya no contraindica la vacuna de influenza. Un resfriado leve no es contraindicación. Antes de iniciar un biológico, las vivas se ponen al menos cuatro semanas antes. Y tras la triple viral o la varicela, evitar embarazo cuatro semanas.' }
        ] },
        { ch: 'El esquema del adulto', sc: [
          { v: { k: 'list', t: 'Para todos', items: ['Influenza: cada año', 'Tdap una vez; Td o Tdap cada 10 años', 'Hepatitis B: 19 a 59 años', 'COVID según recomendación vigente'] },
            say: 'Para todos los adultos: influenza cada año. Tdap una vez en la vida y después refuerzo de tétanos cada diez años. Hepatitis B de los diecinueve a los cincuenta y nueve años. Y COVID según la recomendación vigente.' },
          { v: { k: 'range', t: 'La edad decide qué se suma', unit: 'años', min: 19, max: 90,
              bands: [[26, 'VPH hasta 26', 'info'], [50, 'Solo las de todos', 'ok', 1], [75, 'Zóster · neumococo', 'warn', 1], [90, 'Más VSR', 'bad']],
              stops: [22, 35, 80, 62] },
            say: 'Hasta los veintiséis años se agrega el virus del papiloma humano, y de los diecinueve a los cincuenta y nueve, la hepatitis B. De los veintisiete a los cuarenta y nueve van solo las de todos; un riesgo como diabetes o asplenia adelanta el neumococo. Desde los setenta y cinco se suma el virus sincitial respiratorio, que de los cincuenta a los setenta y cuatro solo va si hay riesgo. Marta tiene sesenta y dos: desde los cincuenta se suman zóster recombinante en dos dosis y neumococo conjugada de veinte o veintiún serotipos.' },
          { v: { k: 'predict', q: 'Marta ya tuvo herpes zóster hace 3 años. ¿Le pones la vacuna?', opts: ['No, ya quedó inmune', 'Sí, puede volver a darle', 'Solo si tiene lesiones'], a: 1,
              then: { k: 'mech', t: 'Por qué el zóster puede repetir',
                nodes: [{ id: 'gan', l: 'Virus dormido', ic: 'virus', at: [0, 0] }, { id: 'baj', l: 'Defensa baja', ic: 'immune', st: 'down', at: [0, 2] },
                  { id: 'rea', l: 'Reactivación', ic: 'virus', st: 'up', at: [1, 1] }, { id: 'zos', l: 'Otro zóster', ic: 'virus', st: 'bad', at: [2, 1] }],
                links: [['gan', 'rea'], ['baj', 'rea'], ['rea', 'zos']],
                beats: ['gan', 'baj', ['rea', 'zos']],
                block: { at: 'baj', by: 'Vacuna recombinante', ic: 'syringe' }, at: [0, 2, 3, 4] } },
            say: 'Predice. Marta ya tuvo herpes zóster hace tres años. ¿Le pones la vacuna contra zóster?',
            exp: 'Sí, porque el zóster puede repetir. El virus de la varicela sigue dormido en los ganglios de sus nervios. Lo mantiene dormido la defensa celular, que baja con la edad y con fármacos como el adalimumab. Cuando baja, el virus despierta, viaja por el nervio y da otro zóster. La vacuna recombinante sube esa defensa celular, así que se pone igual, en dos dosis.' },
          { v: { k: 'quiz', q: 'Marta va a iniciar adalimumab. ¿Puede recibir la vacuna de zóster?', opts: ['No: la vacuna de zóster es viva', 'Sí: la recombinante no es viva', 'Solo al suspender el biológico'], a: 1 },
            say: 'Pausa. Marta va a iniciar adalimumab. ¿Puede recibir la vacuna contra zóster?',
            exp: 'Sí. La vacuna recombinante es inactivada y está indicada en adultos que van a recibir inmunosupresores, idealmente antes de iniciarlos. La vacuna viva de zóster ya no se usa.' },
          { v: { k: 'tip', kind: 'pearl', t: 'La vacuna de zóster recombinante es inactivada: sirve en inmunosuprimidos y se pone aunque ya haya tenido zóster.' },
            say: 'Perla: la vacuna recombinante contra zóster no es viva, así que también se puede poner en inmunosuprimidos, desde los diecinueve años.' }
        ] },
        { ch: 'Embarazo y situaciones especiales', sc: [
          { v: { k: 'predict', q: 'Embarazada de 30 semanas; se puso Tdap en su embarazo anterior. ¿Otra Tdap?', opts: ['No, ya está protegida', 'Sí, en cada embarazo', 'Solo después del parto'], a: 1,
              then: { k: 'mech', t: 'Tdap en el embarazo: protege al bebé',
                nodes: [{ id: 'tdap', l: 'Tdap', ic: 'syringe' }, { id: 'igg', l: 'IgG materna', ic: 'antibody', st: 'up' }, { id: 'pla', l: 'Placenta', ic: 'vessel' },
                  { id: 'rn', l: 'Bebé', ic: 'immune', st: 'ok' }, { id: 'tos', l: 'Tos ferina', ic: 'bacteria' }],
                links: [['tdap', 'igg'], ['igg', 'pla'], ['pla', 'rn'], ['rn', 'tos', 'brake']],
                beats: ['tdap', 'igg', 'pla', 'rn', 'tos'] } },
            say: 'Predice. Una embarazada de treinta semanas ya se puso Tdap en su embarazo anterior, hace dos años. ¿Le pones otra?',
            exp: 'Sí, en cada embarazo, aunque se haya vacunado antes. Los anticuerpos de la madre suben unas dos semanas después de la vacuna y luego bajan con los meses. Esos anticuerpos cruzan la placenta, sobre todo en el tercer trimestre: por eso va de la semana veintisiete a la treinta y seis. El bebé nace con ellos ya puestos. Así queda protegido de la tos ferina en sus primeros meses, antes de que le toquen sus propias vacunas.' },
          { v: { k: 'list', t: 'Embarazo', items: ['Tdap de las 27 a 36 semanas, en cada embarazo', 'Influenza en cualquier trimestre', 'COVID', 'VSR de las 32 a 36 semanas', 'Nada vivo'] },
            say: 'En el embarazo, además de Tdap: influenza en cualquier trimestre, COVID, y virus sincitial respiratorio de las treinta y dos a las treinta y seis semanas, que también protege al bebé. Ninguna vacuna viva.' },
          { v: { k: 'mech', t: 'Asplenia: por qué neumo, meningo y Hib',
              nodes: [{ id: 'cap', l: 'Capsuladas', ic: 'bacteria', at: [0, 0] }, { id: 'esp', l: 'Sin bazo', ic: 'spleen', st: 'bad', at: [0, 1] },
                { id: 'san', l: 'Bacteriemia', ic: 'vessel', st: 'up', at: [1, 0] }, { id: 'sep', l: 'Sepsis grave', ic: 'gauge', st: 'bad', at: [2, 0] }],
              links: [['cap', 'san'], ['esp', 'san'], ['san', 'sep']],
              beats: ['cap', 'esp', 'san', 'sep'],
              block: { at: 'cap>san', by: 'Vacunas anti-cápsula', ic: 'syringe' }, at: [0, 1, 2, 3, 4] },
            say: 'Neumococo, meningococo y Haemophilus tienen una cápsula que las defensas reconocen mal. El bazo es el filtro que las atrapa en la sangre; sin él, ese filtro desaparece. Las bacterias capsuladas circulan libres y se multiplican: bacteriemia. En horas puede ser una sepsis fulminante, con alta mortalidad. Las vacunas enseñan a hacer anticuerpos contra la cápsula, y así el hígado puede atraparlas aunque falte el bazo. Por eso, sin bazo se vacuna contra neumococo, meningococo ACWY y B, y Haemophilus tipo b. Si la esplenectomía es programada, dos semanas antes; si fue urgente, dos semanas después.' },
          { v: { k: 'mech', t: 'Tétanos: la toxina y los anticuerpos',
              nodes: [{ id: 'her', l: 'Herida sucia', ic: 'bacteria' }, { id: 'tox', l: 'Toxina', ic: 'toxin', st: 'bad' }, { id: 'ner', l: 'Sin freno', ic: 'brain', st: 'down' },
                { id: 'esp', l: 'Espasmos', ic: 'muscle', st: 'bad' }],
              links: [['her', 'tox'], ['tox', 'ner'], ['ner', 'esp']],
              beats: ['her', 'tox', 'ner', 'esp'],
              block: { at: 'tox', by: 'Anticuerpos: Td o IgT', ic: 'antibody' }, at: [0, 1, 2, 3, 4] },
            say: 'Las esporas del tétanos viven en la tierra y entran por una herida sucia o profunda, donde falta oxígeno. Ahí germinan y sueltan una toxina, la tetanospasmina. La toxina viaja por los nervios y apaga las neuronas que frenan a los músculos. Sin ese freno, los músculos se contraen sin parar: trismus y espasmos. Los anticuerpos neutralizan la toxina antes de que llegue al nervio. Con esquema completo, un refuerzo de toxoide despierta la memoria y en pocos días hay anticuerpos de sobra. Si el esquema está incompleto o se desconoce, no hay memoria segura: en una herida sucia se agregan anticuerpos ya hechos, la inmunoglobulina antitetánica.' },
          { v: { k: 'quiz', q: 'Herida sucia con clavo oxidado. Última vacuna de tétanos hace 7 años, esquema completo. ¿Qué das?', opts: ['Nada, está protegido', 'Refuerzo de Td o Tdap', 'Td más inmunoglobulina'], a: 1 },
            say: 'Pausa. Herida sucia con un clavo oxidado. La última dosis de tétanos fue hace siete años y el esquema está completo. ¿Qué das?',
            exp: 'Td o Tdap. En una herida sucia el refuerzo se da si pasaron más de cinco años. La inmunoglobulina solo se agrega si el esquema primario está incompleto o se desconoce.' },
          { v: { k: 'range', t: 'Tétanos: años desde la última dosis', unit: 'años', min: 0, max: 20,
              bands: [[5, 'No necesita', 'ok'], [10, 'Herida sucia: Td', 'warn'], [20, 'Toda herida: Td', 'bad']],
              stops: [3, 7, 12] },
            say: 'Con esquema completo y última dosis hace menos de cinco años, ninguna herida necesita refuerzo. Entre cinco y diez años, la herida limpia no lo necesita, pero la sucia sí, porque el riesgo es mayor y los anticuerpos ya bajaron. Con más de diez años toda herida lleva refuerzo, y aun sin herida ya toca: Marta, con doce años, lo necesita hoy.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Marta: su plan', items: ['Influenza hoy', 'Tdap hoy (Td vencido)', 'Neumococo PCV20 hoy (50 o más y DM)', 'Zóster recombinante: 2 dosis', 'Hepatitis B por diabetes; luego adalimumab'] },
            say: 'Plan para Marta: hoy, influenza, Tdap porque su refuerzo está vencido, y neumococo conjugada de veinte serotipos por tener más de cincuenta años y diabetes. Zóster recombinante en dos dosis, aunque ya tuvo zóster. Hepatitis B por la diabetes. Y como va a iniciar adalimumab, también se le hace tamizaje de tuberculosis latente. Todo es inactivado: ninguna está prohibida con el biológico, aunque lo ideal es ponerlas antes de iniciarlo.' },
          { v: { k: 'tip', kind: 'trap', t: 'Vacuna viva en embarazada o en paciente con biológico o prednisona ≥20 mg por ≥14 días: contraindicada.' },
            say: 'Trampa: poner una vacuna viva a una embarazada o a un paciente con biológicos o prednisona alta. Si el paciente está por iniciar inmunosupresión, las vivas van al menos cuatro semanas antes.' },
          { v: { k: 'mnemo', t: 'Vivas: SRP, varicela, amarilla, BCG', d: 'Nunca en embarazo ni inmunosupresión grave. Zóster recombinante ≥50. Neumococo ≥50. Tdap en cada embarazo.' },
            say: 'Llévate las vivas: triple viral, varicela, fiebre amarilla y BCG, nunca en embarazo ni en inmunosupresión grave. Y las de edad: zóster y neumococo desde los cincuenta. Ahora practica en el algoritmo de vacunas del taller.' }
        ] }
      ],
      sections: [
        { h: 'Vacunas vivas y contraindicaciones', html: `
<ul>
<li><b>Vivas atenuadas</b>: triple viral (SRP), varicela, fiebre amarilla, BCG, influenza intranasal, polio oral, tifoidea oral, rotavirus, dengue. La de zóster viva ya no se usa (se prefiere la <b>recombinante</b>, inactivada).</li>
<li><b>Contraindicadas</b> en: <b>embarazo</b>, inmunosupresión grave (VIH con CD4 &lt;200, quimioterapia, prednisona ≥20 mg/día por ≥14 días, biológicos, trasplante). En VIH con CD4 ≥200: SRP y varicela sí.</li>
<li>Dos vivas parenterales: el mismo día o separadas <b>≥4 semanas</b>. Tras inmunoglobulinas o sangre se difieren SRP y varicela.</li>
<li>Contraindicación general: anafilaxia a una dosis previa o a un componente. <b>Alergia al huevo ya no contraindica</b> la de influenza. Enfermedad leve no es contraindicación.</li>
<li>Embarazo: inactivadas sí (<b>Tdap 27–36 semanas</b> en cada embarazo, influenza, COVID, VSR 32–36 semanas); evitar embarazarse 4 semanas tras SRP o varicela.</li>
</ul>` },
        { h: 'Esquema del adulto (CDC 2025)', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Vacuna</th><th>A quién</th></tr>
<tr><td><b>Influenza</b></td><td>Todos ≥6 meses, cada año</td></tr>
<tr><td><b>Td/Tdap</b></td><td>Tdap una vez; refuerzo Td/Tdap cada 10 años; Tdap en cada embarazo; heridas: refuerzo si &gt;5 años (sucias) o &gt;10 (limpias)</td></tr>
<tr><td><b>Zóster recombinante</b> (RZV)</td><td>≥50 años (≥19 si inmunosuprimidos), 2 dosis separadas 2–6 meses, aunque haya tenido zóster</td></tr>
<tr><td><b>Neumococo</b></td><td>≥50 años (ACIP 2024; antes ≥65) y 19–49 con riesgo (DM, EPOC, IC, ERC, tabaco, alcohol, asplenia, inmunosupresión, implante coclear, fístula de LCR): <b>PCV20 o PCV21</b> (o PCV15 → PPSV23)</td></tr>
<tr><td><b>VSR</b></td><td>≥75 años; 50–74 con riesgo (ACIP 2025); embarazo 32–36 semanas</td></tr>
<tr><td><b>VPH</b></td><td>Hasta 26 años (27–45 decisión compartida); 2 dosis si se inicia &lt;15 años, 3 si ≥15</td></tr>
<tr><td><b>Hepatitis B</b></td><td>Todos 19–59 años; ≥60 con riesgo (DM, diálisis, VIH, salud)</td></tr>
<tr><td>Hepatitis A</td><td>Riesgo: hepatopatía crónica, viajeros, HSH, drogas, VIH, sin techo</td></tr>
<tr><td>SRP / varicela</td><td>Sin evidencia de inmunidad (nacidos después de 1957 para SRP); 2 dosis en personal de salud y universitarios</td></tr>
<tr><td>Meningococo ACWY/B</td><td>Asplenia, complemento deficiente, eculizumab, VIH (ACWY), universitarios en dormitorios, viajeros</td></tr>
<tr><td>COVID-19</td><td>Según recomendación vigente (mayores y grupos de riesgo)</td></tr>
</table></div>` },
        { h: 'Situaciones especiales', html: `
<ul>
<li><b>Asplenia</b>: neumococo, meningococo ACWY + B, Hib; 2 semanas antes de esplenectomía electiva o 2 semanas después de una urgente.</li>
<li><b>ERC/diálisis</b>: hepatitis B a dosis alta, neumococo, influenza.</li>
<li><b>Personal de salud</b>: hepatitis B (verificar anti-HBs), influenza, SRP, varicela, Tdap.</li>
<li><b>Herida con riesgo de tétanos</b>: limpia y menor → Td si &gt;10 años; sucia o grave → Td si &gt;5 años; esquema incompleto o desconocido → Td + <b>inmunoglobulina antitetánica</b> en heridas sucias.</li>
<li><b>Postexposición a rabia</b> (no vacunado): lavar la herida, inmunoglobulina antirrábica + vacuna (días 0, 3, 7, 14).</li>
<li>Antes de inmunosupresores/biológicos: actualizar esquema (vivas ≥4 semanas antes).</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Embarazada → <b>Tdap</b> a las 27–36 semanas (y en cada embarazo); nunca SRP ni varicela.</li>
<li>Hombre de 55 años que ya tuvo zóster → <b>zóster recombinante</b> igual.</li>
<li>VIH con CD4 120 → <b>no</b> vacunas vivas.</li>
<li>Esplenectomía programada → neumococo, meningococo y Hib <b>2 semanas antes</b>.</li>
<li>Herida sucia en paciente con última Td hace 7 años → <b>Td</b>.</li>
<li>Alergia al huevo → influenza <b>sí</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Vivas: SRP, varicela, fiebre amarilla, BCG, influenza nasal', d: 'No en embarazo ni inmunosupresión grave. Todos: influenza anual y Td cada 10 años. 50: zóster recombinante y neumococo conjugada.' },
      pearl: 'La vacuna recombinante de zóster se aplica aunque el paciente ya haya tenido herpes zóster y también en inmunosuprimidos (no es viva).',
      trap: 'La alergia al huevo ya no contraindica la vacuna de influenza; lo que la contraindica es la anafilaxia a una dosis previa.',
      guide: [
        'ACIP 2024: neumococo conjugada (PCV20 o PCV21) a todos desde los 50 años; VSR a ≥75 y a 50–74 con riesgo (ACIP 2025).',
        'Tu guía usa PCV13 + PPSV23 a los ≥65; hoy se usa PCV20/PCV21 en dosis única (o PCV15 seguida de PPSV23) desde los 50.'
      ],
      refs: [
        'CDC. Adult Immunization Schedule by Age, United States, 2025.',
        'Kobayashi M, et al. Use of 21-valent pneumococcal conjugate vaccine among adults: ACIP 2024. MMWR 2024.',
        'Anderson TC, et al. Use of recombinant zoster vaccine in immunocompromised adults: ACIP 2022. MMWR 2022.',
        'Kroger A, et al. General Best Practice Guidelines for Immunization (ACIP). 2024.'
      ]
    }
  },

  guias: {
    vacunas: { src: SRC,
      puntos: [
        'Vivas: esperar 4 semanas entre dos vivas. Influenza: 1 dosis anual (inactivada o recombinante) desde los 19; la viva no en alergia, asplenia o inmunocompromiso.',
        'Tdap/Td cada 10 años; Tdap en el 3er trimestre de cada embarazo.',
        'SRP 1 dosis (2 en estudiantes y personal de salud); no en embarazo ni CD4 &lt;200. Varicela 2 dosis.',
        'Zóster: recombinante (Shingrix) 2 dosis con 2–6 meses de diferencia.',
        'Neumococo &gt;65 años; meningococo ACWY y B en asplenia; VPH hasta 26 años; hepatitis A y B en riesgo.'
      ],
      ojo: ['ACIP 2024: neumococo conjugada desde los <b>50 años</b> (PCV20 o PCV21 en dosis única); hepatitis B universal en 19–59 años.'],
      cards: [['Herida sucia y última Td hace >5 años', 'Refuerzo de Td/Tdap']] }
  },

  cards: [
    ['Vacunas vivas', 'SRP, varicela, fiebre amarilla, BCG, influenza nasal'],
    ['Vivas: contraindicaciones', 'Embarazo, inmunosupresión grave (VIH CD4 <200)'],
    ['Dos vacunas vivas', 'Mismo día o separadas ≥4 semanas'],
    ['Influenza', 'Todos, cada año'],
    ['Td', 'Cada 10 años'],
    ['Tdap en embarazo', 'Semanas 27–36 de cada embarazo'],
    ['Zóster recombinante', '≥50 años, 2 dosis; aunque haya tenido zóster'],
    ['Neumococo (ACIP 2024)', 'PCV20 o PCV21 desde los 50 años o con riesgo'],
    ['VSR', '≥75 años; 50–74 con riesgo'],
    ['VPH', 'Hasta 26 años'],
    ['Asplenia', 'Neumococo, meningococo ACWY y B, Hib'],
    ['Alergia al huevo', 'No contraindica influenza'],
    ['Herida sucia + esquema desconocido', 'Td + inmunoglobulina antitetánica']
  ],

  questions: [
    q({ id: 'vacunas-01', dif: 1, stem: 'Embarazada de 30 semanas. ¿Qué vacuna está indicada?', opts: ['Triple viral', 'Tdap', 'Varicela', 'VPH', 'Zóster recombinante'], ans: 1,
      exp: 'Tdap en cada embarazo (27–36 semanas) para proteger al recién nacido de tos ferina.', why: ['La triple viral es vacuna viva y está contraindicada en el embarazo; se aplica antes o en el puerperio.', '', 'La varicela es vacuna viva y está contraindicada en el embarazo; se aplica en el puerperio si no hay inmunidad.', 'La vacuna de VPH no se recomienda durante el embarazo; el esquema se completa después del parto.', 'La zóster recombinante es para adultos de 50 años o más o inmunosuprimidos, no para embarazadas.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-02', dif: 2, stem: 'Paciente con VIH y CD4 de 110 que viajará a zona de fiebre amarilla. ¿Conducta?', opts: ['Aplicar la vacuna y vigilar 10 días', 'No vacunar; evitar el viaje o dar exención', 'Aplicar media dosis de la vacuna', 'Iniciar TAR y aplicar la vacuna la misma semana', 'Aplicar triple viral en su lugar'], ans: 1,
      exp: 'La de fiebre amarilla es vacuna viva: contraindicada con CD4 <200 (o <15 %); se recomienda evitar el viaje o dar un certificado de exención. Con CD4 de 200 a 499 se valora con precaución.', why: ['Con CD4 menores de 200 la vacuna viva puede causar enfermedad viscerotrópica o neurológica grave; vigilar no lo evita.', '', 'No hay esquema de media dosis para inmunosuprimidos; la vacuna sigue siendo viva y contraindicada.', 'El TAR tarda meses en subir los CD4 por arriba de 200; mientras tanto la vacuna viva sigue contraindicada.', 'La triple viral también es viva, está contraindicada con CD4 menores de 200 y no protege contra fiebre amarilla.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-03', dif: 2, stem: 'Hombre de 58 años que tuvo herpes zóster hace 2 años. ¿Vacuna recombinante de zóster?', opts: ['No, el episodio previo lo protege', 'Sí, 2 dosis con 2 a 6 meses', 'No, salvo que sea inmunosuprimido', 'Sí, 1 dosis de vacuna viva', 'No, hasta cumplir 65 años'], ans: 1,
      exp: 'Zóster recombinante: 2 dosis separadas 2 a 6 meses a todos los ≥50 años aunque ya hayan tenido zóster, una vez resuelto el episodio agudo; en inmunosuprimidos desde los 19 años.', why: ['El zóster puede recurrir y el episodio previo no da protección suficiente; la vacuna se indica igual.', '', 'La recombinante se indica a todos desde los 50 años; en inmunosuprimidos se adelanta a los 19.', 'La vacuna viva de zóster ya se retiró; se usa la recombinante, que no es viva y requiere 2 dosis.', 'La recombinante se indica desde los 50 años; esperar a los 65 deja años sin protección.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-04', dif: 2, stem: 'Paciente que será esplenectomizado de forma electiva. ¿Qué vacunas y cuándo?', opts: ['Influenza, al alta de la cirugía', 'Neumococo, meningococos y Hib, ≥2 semanas antes', 'Neumococo y hepatitis B, el mismo día de la cirugía', 'BCG y triple viral, 1 mes antes', 'Neumococo PPSV23 sola, 1 semana antes'], ans: 1,
      exp: 'Asplenia: riesgo de sepsis fulminante por encapsulados. Vacunar contra neumococo (conjugada), meningococo ACWY y B y Hib al menos 2 semanas antes de la esplenectomía electiva (o 2 semanas después si no se pudo antes).', why: ['La influenza se aplica cada año, pero no cubre los encapsulados que causan la sepsis posesplenectomía.', '', 'Faltan meningococo y Hib, y vacunar el día de la cirugía da menor respuesta que hacerlo 2 semanas antes.', 'BCG y triple viral no protegen contra bacterias encapsuladas; la asplenia por sí sola no las indica.', 'La PPSV23 sola deja sin cubrir meningococo y Hib, y hoy se prefiere la neumococo conjugada.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-05', dif: 1, stem: '¿Cuál de estas vacunas es viva atenuada?', opts: ['Influenza inactivada', 'Triple viral (SRP)', 'Hepatitis B recombinante', 'Tdap (toxoides)', 'Zóster recombinante'], ans: 1,
      exp: 'Son vivas atenuadas la triple viral (SRP), varicela, fiebre amarilla, BCG, influenza intranasal y tifoidea oral; están contraindicadas en embarazo e inmunosupresión.', why: ['La influenza inyectable es inactivada; la única de influenza viva atenuada es la intranasal.', '', 'La de hepatitis B es recombinante de antígeno de superficie y no contiene virus vivo.', 'La Tdap contiene toxoides y antígenos acelulares, no microorganismos vivos.', 'La de zóster actual es recombinante con adyuvante; la viva atenuada ya se retiró.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-06', dif: 2, stem: 'Mujer con alergia al huevo (urticaria). ¿Puede recibir la vacuna de influenza?', opts: ['No, está contraindicada por el huevo', 'Sí, cualquiera apropiada para su edad', 'Sí, tras desensibilización con dosis graduadas', 'Sí, con premedicación antihistamínica', 'Sí, pero en hospital con UCI'], ans: 1,
      exp: 'ACIP: la alergia al huevo, de cualquier gravedad, no contraindica la vacuna de influenza ni obliga a precauciones extra; puede recibir cualquier vacuna apropiada para su edad con la vigilancia habitual.', why: ['ACIP indica que la alergia al huevo, incluso grave, no contraindica ninguna vacuna de influenza.', '', 'La desensibilización no se requiere: el contenido de ovoalbúmina es mínimo y no provoca reacciones graves en alérgicos al huevo.', 'La premedicación con antihistamínico no se requiere ni previene anafilaxia; se vacuna con las precauciones habituales.', 'No se requiere UCI ni observación especial; se aplican las precauciones habituales de cualquier vacuna.'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-07', dif: 2, stem: 'Hombre de 52 años con DM2 sin vacunas antineumocócicas. ¿Recomendación actual?', opts: ['Esperar a los 65 años para PCV20', 'PCV20 o PCV21 en dosis única', 'PPSV23 sola, repetida cada 5 años', 'PCV15 sola, sin PPSV23 después', 'PCV13 y PPSV23 cada año'], ans: 1,
      exp: 'ACIP 2024: vacuna conjugada para todos desde los 50 años (y desde los 19 con riesgo, como diabetes): PCV20 o PCV21 en dosis única, o PCV15 seguida de PPSV23.', why: ['ACIP bajó en 2024 la edad a 50 años para todos, y la diabetes ya era indicación antes de esa edad.', '', 'La PPSV23 sola protege menos y no genera memoria inmunitaria; hoy se prefiere una conjugada.', 'Si se usa PCV15 debe seguirse de PPSV23; sola es un esquema incompleto.', 'La PCV13 ya fue sustituida y la PPSV23 no se aplica cada año; el esquema actual es de dosis única.'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-08', dif: 2, stem: 'Paciente con herida sucia en el pie; su última Td fue hace 7 años y tiene esquema completo. ¿Conducta?', opts: ['Lavar la herida, sin vacuna', 'Refuerzo de Td o Tdap', 'Inmunoglobulina antitetánica', 'Td o Tdap + inmunoglobulina', 'Reiniciar esquema de 3 dosis'], ans: 1,
      exp: 'Herida sucia con último refuerzo >5 años: Td; inmunoglobulina solo si el esquema es incompleto o desconocido.', why: ['La limpieza es necesaria, pero en herida sucia con último refuerzo hace más de 5 años también se da Td.', '', 'La inmunoglobulina sola no da inmunidad duradera y no se necesita con esquema completo.', 'La inmunoglobulina se agrega solo si el esquema es incompleto o desconocido; aquí está completo.', 'Un esquema completo no se reinicia; basta un refuerzo, porque la memoria inmunitaria persiste.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-09', dif: 2, stem: 'Paciente con prednisona 40 mg/día desde hace 1 mes. ¿Qué vacuna está contraindicada?', opts: ['Influenza inyectable', 'Varicela', 'Neumococo conjugada', 'Tdap', 'Zóster recombinante'], ans: 1,
      exp: 'Prednisona ≥20 mg/día por ≥14 días es inmunosupresión: se contraindican las vacunas vivas (varicela, SRP, fiebre amarilla) hasta al menos 1 mes después de suspenderla.', why: ['La influenza inyectable es inactivada y está recomendada en pacientes con esteroides; solo la intranasal es viva.', '', 'La neumococo conjugada es inactivada y de hecho está indicada en inmunosuprimidos.', 'La Tdap contiene toxoides, no microorganismos vivos, y es segura con esteroides.', 'La zóster recombinante no es viva y está indicada en inmunosuprimidos desde los 19 años.'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-10', dif: 2, stem: 'Se aplicó triple viral hoy. ¿Cuándo puede aplicarse la vacuna de varicela?', opts: ['Al día siguiente o 2 semanas después', 'El mismo día o 4 semanas después', 'El mismo día o 1 semana después', 'Separadas por 3 meses, no el mismo día', 'A los 6 meses de la triple viral'], ans: 1,
      exp: 'Dos vacunas vivas parenterales se aplican el mismo día o separadas al menos 4 semanas, porque la respuesta a la primera (interferón) reduce la respuesta a la segunda.', why: ['Las vivas parenterales se aplican juntas o separadas al menos 28 días; un intervalo menor reduce la respuesta.', '', 'Una semana es menos de los 28 días necesarios; la segunda vacuna viva podría no generar respuesta.', 'Sí pueden aplicarse el mismo día; si se separan, basta esperar 4 semanas, no 3 meses.', 'Seis meses es una espera innecesaria; el intervalo mínimo entre vivas parenterales es de 4 semanas.'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-11', dif: 1, stem: '¿Hasta qué edad se recomienda de rutina la vacuna contra VPH?', opts: ['Hasta los 9 años', 'Hasta los 26 años', 'Hasta los 18 años', 'Hasta los 45 años', 'Sin límite de edad'], ans: 1,
      exp: 'VPH: rutina a los 11–12 años (puede iniciarse a los 9) y de recuperación hasta los 26; de 27 a 45 años solo por decisión compartida.', why: ['A los 9 años puede iniciarse el esquema, pero la vacunación de rutina continúa hasta los 26.', '', 'La recomendación de rutina no termina a los 18; se ofrece de recuperación hasta los 26 años.', 'De 27 a 45 años no es rutina: se aplica solo por decisión compartida con el paciente.', 'Después de los 45 años no se recomienda, porque la mayoría ya tuvo exposición al virus.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-12', dif: 2, stem: 'Mujer de 28 años que planea embarazarse y no tiene inmunidad a rubéola. ¿Qué haces?', opts: ['Vacunar con SRP una vez embarazada', 'Aplicar SRP y evitar el embarazo 4 semanas', 'No vacunar y medir anticuerpos al embarazarse', 'Inmunoglobulina sin vacuna antes de embarazarse', 'Aplicar SRP y evitar el embarazo 6 meses'], ans: 1,
      exp: 'La SRP es viva: se aplica antes del embarazo y se indica anticoncepción por 4 semanas (28 días); si se aplicó sin saber del embarazo, no es indicación de interrumpirlo.', why: ['La SRP es viva y está contraindicada durante el embarazo; se aplica antes de embarazarse.', '', 'Sin inmunidad hay riesgo de rubéola congénita; medir anticuerpos sin vacunar no la protege.', 'La inmunoglobulina no da inmunidad duradera contra rubéola; la protección se logra con la vacuna.', 'Basta evitar el embarazo 4 semanas después de la SRP; esperar 6 meses es innecesario.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-13', dif: 2, stem: 'Paciente en hemodiálisis sin anti-HBs. ¿Qué vacuna es prioritaria?', opts: ['Hepatitis A de 2 dosis, sin control', 'Hepatitis B en dosis alta y medir anti-HBs', 'Hepatitis B dosis habitual, sin control', 'Influenza intranasal cada temporada', 'Inmunoglobulina contra hepatitis B cada 3 meses'], ans: 1,
      exp: 'En hemodiálisis el riesgo de VHB es alto y la respuesta a la vacuna menor: dosis alta (40 µg), medir anti-HBs 1–2 meses después de completar el esquema y revacunar si es <10 mUI/mL.', why: ['La hepatitis A no es el riesgo principal en hemodiálisis; el contagio por sangre de VHB sí lo es.', '', 'Los pacientes en diálisis responden menos: requieren dosis alta y medir anti-HBs al terminar el esquema.', 'La influenza intranasal es viva y no es la prioridad; en diálisis se usa la inyectable cada año.', 'La inmunoglobulina es para posexposición y da protección pasiva breve; no sustituye a la vacuna.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-14', dif: 2, stem: 'Mujer de 76 años sin vacuna contra VSR. ¿Recomendación?', opts: ['No indicada después de los 70 años', 'Una dosis de vacuna contra VSR', 'Una dosis cada año antes del invierno', 'Si tiene EPOC o insuficiencia cardiaca', 'Dos dosis separadas un mes'], ans: 1,
      exp: 'ACIP: una dosis única de vacuna contra VSR a todos los ≥75 años y a los de 50 a 74 con riesgo (EPOC, IC, diabetes, residencia de cuidados); no se repite cada año.', why: ['No hay límite superior de edad; al contrario, desde los 75 años la vacuna se recomienda a todos.', '', 'La vacuna contra VSR no es anual; por ahora se aplica una sola dosis en la vida.', 'Las comorbilidades se exigen entre 50 y 74 años; desde los 75 se vacuna a todos sin requisito.', 'En adultos mayores el esquema es de una sola dosis; no se aplica una segunda al mes.'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-15', dif: 2, stem: 'Persona mordida por un perro callejero que no se puede observar, sin vacuna antirrábica previa. ¿Conducta?', opts: ['Lavado y vacuna días 0, 3, 7, 14 sin inmunoglobulina', 'Lavado, inmunoglobulina y vacuna días 0, 3, 7, 14', 'Lavado, inmunoglobulina y vacuna días 0 y 3', 'Lavado, suturar y observar al perro 10 días', 'Lavado, antibiótico y refuerzo de Td'], ans: 1,
      exp: 'No vacunado con exposición de riesgo: lavar la herida 15 minutos con agua y jabón, inmunoglobulina antirrábica (20 UI/kg, infiltrada en la herida) y vacuna los días 0, 3, 7 y 14; revisar también el tétanos.', why: ['Sin vacunación previa la inmunoglobulina es indispensable, porque la vacuna tarda 7 a 14 días en generar anticuerpos.', '', 'El esquema de dos dosis (días 0 y 3) es para previamente vacunados, que además no reciben inmunoglobulina.', 'La observación de 10 días solo aplica si el perro puede vigilarse; aquí no, y la profilaxis no debe retrasarse.', 'El antibiótico y la Td pueden necesitarse, pero no protegen contra la rabia; falta la profilaxis antirrábica completa.'], ref: 'ACIP' })
  ]
};
