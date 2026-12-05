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
    q({ id: 'vacunas-01', dif: 1, stem: 'Embarazada de 30 semanas. ¿Qué vacuna está indicada?', opts: ['Triple viral', 'Tdap', 'Varicela', 'Fiebre amarilla', 'BCG'], ans: 1,
      exp: 'Tdap en cada embarazo (27–36 semanas) para proteger al recién nacido de tos ferina.', why: ['Viva: contraindicada.', '', 'Viva: contraindicada.', 'Viva: evitar.', 'Viva: contraindicada.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-02', dif: 2, stem: 'Paciente con VIH y CD4 de 110 que viajará a zona de fiebre amarilla. ¿Conducta?', opts: ['Aplicar la vacuna', 'Contraindicada (viva); evitar el viaje o dar exención', 'Aplicar media dosis', 'Aplicar con esteroide', 'Aplicar triple viral'], ans: 1,
      exp: 'Vacunas vivas contraindicadas con CD4 <200.', why: ['Riesgo de enfermedad vacunal.', '', 'No.', 'No.', 'También viva.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-03', dif: 2, stem: 'Hombre de 58 años que tuvo herpes zóster hace 2 años. ¿Vacuna recombinante de zóster?', opts: ['No, ya está inmune', 'Sí, 2 dosis', 'Solo si es inmunosuprimido', 'Solo la viva', 'Esperar a los 70'], ans: 1,
      exp: 'Se recomienda a ≥50 años independientemente de episodios previos.', why: ['Puede recurrir.', '', 'No.', 'Ya no se usa.', 'No.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-04', dif: 2, stem: 'Paciente que será esplenectomizado de forma electiva. ¿Qué vacunas y cuándo?', opts: ['Ninguna', 'Neumococo, meningococo ACWY y B, Hib, al menos 2 semanas antes', 'Solo influenza después', 'BCG', 'Solo hepatitis B'], ans: 1,
      exp: 'Asplenia: riesgo de sepsis por encapsulados.', why: ['Riesgo alto.', '', 'Insuficiente.', 'No.', 'No.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-05', dif: 1, stem: '¿Cuál de estas vacunas es viva atenuada?', opts: ['Influenza inactivada', 'Triple viral (SRP)', 'Hepatitis B', 'Tdap', 'Zóster recombinante'], ans: 1,
      exp: 'SRP, varicela, fiebre amarilla, BCG son vivas.', why: ['Inactivada.', '', 'Recombinante.', 'Toxoides.', 'Recombinante.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-06', dif: 2, stem: 'Mujer con alergia al huevo (urticaria). ¿Puede recibir la vacuna de influenza?', opts: ['No, nunca', 'Sí, cualquier vacuna de influenza apropiada para la edad', 'Solo con desensibilización', 'Solo la intranasal', 'Solo en hospital con UCI'], ans: 1,
      exp: 'ACIP: la alergia al huevo no contraindica.', why: ['Incorrecto.', '', 'No.', 'No.', 'No es necesario.'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-07', dif: 2, stem: 'Hombre de 52 años con DM2 sin vacunas antineumocócicas. ¿Recomendación actual?', opts: ['Esperar a los 65', 'PCV20 o PCV21 en dosis única', 'PPSV23 cada año', 'No necesita', 'BCG'], ans: 1,
      exp: 'ACIP 2024: conjugada a todos desde los 50 años (y antes con riesgo).', why: ['Ya no.', '', 'No.', 'Sí necesita.', 'No.'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-08', dif: 2, stem: 'Paciente con herida sucia en el pie; su última Td fue hace 7 años y tiene esquema completo. ¿Conducta?', opts: ['Nada', 'Refuerzo de Td/Tdap', 'Inmunoglobulina sola', 'Td + inmunoglobulina', 'Esperar síntomas'], ans: 1,
      exp: 'Herida sucia con último refuerzo >5 años: Td; inmunoglobulina solo si el esquema es incompleto o desconocido.', why: ['Requiere refuerzo.', '', 'No.', 'No necesaria con esquema completo.', 'No.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-09', dif: 2, stem: 'Paciente con prednisona 40 mg/día desde hace 1 mes. ¿Qué vacuna está contraindicada?', opts: ['Influenza inactivada', 'Varicela', 'Neumococo conjugada', 'Hepatitis B', 'Zóster recombinante'], ans: 1,
      exp: 'Prednisona ≥20 mg/día por ≥14 días es inmunosupresión: no vivas.', why: ['Segura.', '', 'Segura.', 'Segura.', 'Segura (no viva).'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-10', dif: 2, stem: 'Se aplicó triple viral hoy. ¿Cuándo puede aplicarse la vacuna de varicela?', opts: ['Mañana', 'El mismo día o 4 semanas después', '1 semana después', '6 meses después', 'Nunca juntas'], ans: 1,
      exp: 'Interferencia entre vacunas vivas parenterales.', why: ['No.', '', 'No.', 'Innecesario.', 'Pueden el mismo día.'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-11', dif: 1, stem: '¿Hasta qué edad se recomienda de rutina la vacuna contra VPH?', opts: ['18', '26 años', '45', '60', 'Solo niñas de 12'], ans: 1,
      exp: '27–45 años por decisión compartida.', why: ['No.', '', 'Compartida.', 'No.', 'Incorrecto.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-12', dif: 2, stem: 'Mujer de 28 años que planea embarazarse y no tiene inmunidad a rubéola. ¿Qué haces?', opts: ['Vacunar durante el embarazo', 'Aplicar SRP y evitar el embarazo 4 semanas', 'No vacunar', 'Solo inmunoglobulina', 'BCG'], ans: 1,
      exp: 'Vacuna viva antes del embarazo, con anticoncepción 4 semanas.', why: ['Contraindicada en embarazo.', '', 'Riesgo de rubéola congénita.', 'No.', 'No.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-13', dif: 2, stem: 'Paciente en hemodiálisis sin anti-HBs. ¿Qué vacuna es prioritaria?', opts: ['Fiebre amarilla', 'Hepatitis B (dosis alta) y verificar respuesta', 'BCG', 'Rotavirus', 'Dengue'], ans: 1,
      exp: 'Alto riesgo de VHB en diálisis; menor respuesta: dosis alta y medir anti-HBs.', why: ['No.', '', 'No.', 'No.', 'No.'], ref: 'CDC 2025' }),
    q({ id: 'vacunas-14', dif: 2, stem: 'Mujer de 76 años sin vacuna contra VSR. ¿Recomendación?', opts: ['No indicada', 'Una dosis de vacuna contra VSR', 'Anual', 'Solo si tiene EPOC', 'Solo en embarazo'], ans: 1,
      exp: 'ACIP 2025: ≥75 años una dosis (50–74 si hay riesgo).', why: ['Sí está indicada.', '', 'No es anual.', 'A los 75 no necesita riesgo.', 'También en ancianos.'], ref: 'ACIP 2024' }),
    q({ id: 'vacunas-15', dif: 2, stem: 'Persona mordida por un perro callejero que no se puede observar, sin vacuna antirrábica previa. ¿Conducta?', opts: ['Solo antibiótico', 'Lavar la herida + inmunoglobulina antirrábica + vacuna (días 0, 3, 7, 14)', 'Solo vacuna 1 dosis', 'Observar', 'Solo Td'], ans: 1,
      exp: 'Profilaxis posexposición completa en no vacunados.', why: ['Insuficiente.', '', 'Insuficiente.', 'Peligroso.', 'Insuficiente (aunque también se revisa tétanos).'], ref: 'ACIP' })
  ]
};
