// Tema 42 · Cáncer colorrectal y tamizaje (Gastroenterología, semana 8)
const T = { topic: 'ccr', subj: 'gastro' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Gastro', vs: 'tu guía', name: 'Guía Gastro · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/16oAVd4UCRwVvWLOsO8DuHlzTN2RKAGSIKTtHIAqqnq4/edit' };

export default {
  lessons: {
    ccr: {
      hook: 'El cáncer de colon derecho sangra en silencio (anemia ferropénica en un adulto mayor); el izquierdo obstruye (cambio en el calibre de las heces). Tamizaje desde los 45 años, y antes si hay familiar de primer grado o síndrome hereditario.',
      nn: [], yt: 'colorectal cancer screening Lynch FAP',
      video: [
        { ch: 'Del pólipo al cáncer', sc: [
          { v: { k: 'title', t: 'Cáncer colorrectal', s: 'Semana 8 · Gastroenterología' },
            say: 'Semana ocho: el cáncer colorrectal. Es de los pocos cánceres que se pueden prevenir, porque casi todos nacen de un pólipo que tarda años en volverse maligno y que se puede quitar en una colonoscopia. Vas a aprender a quién tamizar, cómo se presenta según el lado y cómo se trata por etapa.' },
          { v: { k: 'case', t: 'Cansancio y anemia', p: { name: 'Don Javier', age: 63, sex: 'H', skin: '#C98B62', hair: '#9A9A9A', gown: '#FF9B3D' }, text: 'Tres meses con cansancio. Nunca se ha hecho colonoscopia. Hb 8.9, VCM 71, ferritina 6. Sin sangrado visible.', vit: { Hb: '8.9', VCM: '71', Ferritina: '6' } },
            say: 'Don Javier tiene sesenta y tres años y tres meses con cansancio. Nunca se ha hecho una colonoscopia. Su hemoglobina es de ocho punto nueve, microcítica, con ferritina de seis. No ha visto sangre en las evacuaciones.' },
          { v: { k: 'mech', t: 'Secuencia adenoma-carcinoma',
              nodes: [{ id: 'muc', ic: 'cell', l: 'Mucosa sana', st: 'ok', at: [0, 0] }, { id: 'apc', ic: 'dna', l: 'APC: pólipo', at: [1, 0] }, { id: 'kras', ic: 'dna', l: 'KRAS: crece', st: 'up', at: [2, 0] },
                { id: 'p53', ic: 'dna', l: 'p53: cáncer', st: 'bad', at: [2, 1] }, { id: 'san', ic: 'rbc', l: 'Sangra: anemia', st: 'bad', at: [2, 2] }],
              links: [['muc', 'apc'], ['apc', 'kras'], ['kras', 'p53'], ['p53', 'san']],
              beats: ['muc', 'apc', 'kras', 'p53', 'san'],
              block: { at: 'kras>p53', by: 'Polipectomía', ic: 'scalpel' } },
            say: 'Casi todo cáncer de colon empieza en una mucosa sana que va acumulando errores en sus genes. El primer error suele estar en el gen APC, y aparece un pólipo pequeño: un adenoma. Luego una mutación en KRAS hace que el adenoma crezca, y entre más grande, más riesgo. Cuando se pierde p cincuenta y tres, el freno que detiene a las células dañadas, el adenoma se vuelve carcinoma. En el colon derecho de don Javier, ese cáncer sangra poco a poco y le produce la anemia. Todo esto tarda de diez a quince años: si en ese tiempo una colonoscopia quita el pólipo, la cadena se rompe antes del cáncer.' },
          { v: { k: 'list', t: 'Factores de riesgo', items: ['Edad mayor de 45', 'Adenomas: vellosos, mayores de 1 cm, displasia alta', 'Familiar de primer grado', 'EII con colitis extensa', 'Carne roja y procesada, obesidad, tabaco, alcohol'] },
            say: 'Los factores de riesgo son la edad, los adenomas de alto riesgo, que son los vellosos, los mayores de un centímetro o con displasia de alto grado, un familiar de primer grado con cáncer, la enfermedad inflamatoria intestinal con colitis extensa, la carne roja y procesada, la obesidad, el tabaco y el alcohol.' },
          { v: { k: 'vs', a: 'Síndrome de Lynch', b: 'Poliposis adenomatosa familiar', rows: [['Gen', 'Reparación: MLH1, MSH2', 'APC'], ['Pólipos', 'Pocos', 'Cientos a miles'], ['Lado', 'Colon derecho, joven', 'Todo el colon'], ['Otros cánceres', 'Endometrio, ovario, estómago', 'Gardner: osteomas, desmoides'], ['Manejo', 'Colonoscopia cada 1 a 2 años desde 20 a 25', 'Colectomía profiláctica']] },
            say: 'Dos síndromes hereditarios. La poliposis adenomatosa familiar hereda dañado el mismo gen APC: cientos a miles de pólipos y cáncer casi seguro a los cuarenta, así que se hace colectomía profiláctica; la variante de Gardner suma osteomas y tumores desmoides. El síndrome de Lynch hereda dañado un gen de reparación: pocos pólipos, pero cáncer joven en el colon derecho, y también de endometrio, ovario y estómago.' },
          { v: { k: 'mech', t: 'Lynch: falla el corrector del ADN',
              nodes: [{ id: 'gen', ic: 'dna', l: 'Gen reparador', st: 'down', at: [0, 0] }, { id: 'err', ic: 'dna', l: 'Errores: MSI', st: 'up', at: [1, 0] }, { id: 'can', ic: 'cell', l: 'Cáncer joven', st: 'bad', at: [2, 0] },
                { id: 'ant', ic: 'enzyme', l: 'Proteína rara', st: 'up', at: [1, 1] }, { id: 'inm', ic: 'immune', l: 'Inmunoterapia', st: 'ok', at: [1, 2] }],
              links: [['gen', 'err'], ['err', 'can'], ['err', 'ant'], ['ant', 'inm']],
              beats: ['gen', 'err', 'can', 'ant', 'inm'] },
            say: 'En el síndrome de Lynch se hereda dañado un gen corrector, el que repara los errores al copiar el material genético. Sin corrector, los errores se acumulan en secuencias repetidas: es la inestabilidad de microsatélites. Por eso los pólipos se vuelven cáncer más rápido, en gente joven y sobre todo en el colon derecho. Tantos errores fabrican proteínas raras, que el sistema inmune reconoce como extrañas. Por eso estos tumores responden muy bien a la inmunoterapia, que le suelta el freno a los linfocitos.' }
        ] },
        { ch: 'Clínica y diagnóstico', sc: [
          { v: { k: 'organ', t: 'Derecho sangra, izquierdo obstruye', ids: ['ascending-colon', 'descending-colon', 'rectum'], ls: ['Derecho: sangra oculto', 'Izquierdo: obstruye', 'Recto: tenesmo'], at: [0, 1, 3, 5] },
            say: 'La clínica depende del lado del colon. El colon derecho, donde está el tumor de don Javier, es ancho y lleva heces todavía líquidas. Ahí el tumor crece sin tapar el paso y sangra poco a poco, sin que se vea: anemia ferropénica. El colon izquierdo y el sigmoides son estrechos, y las heces ya son sólidas. Ahí el tumor rodea la luz como un anillo: heces delgadas, cambio del hábito, sangre roja y obstrucción. En el recto, el tumor da sangre roja y tenesmo, la sensación de evacuación incompleta.' },
          { v: { k: 'tip', kind: 'trap', t: 'Anemia ferropénica en hombre o mujer posmenopáusica = colonoscopia y endoscopia alta, aunque no haya sangrado visible.' },
            say: 'Trampa: dar hierro y no buscar la causa. Una anemia ferropénica en un hombre o en una mujer después de la menopausia obliga a colonoscopia y endoscopia alta, aunque no haya sangrado visible.' },
          { v: { k: 'flow', t: 'Diagnóstico y estadificación', steps: ['Colonoscopia completa con biopsia', 'TC de tórax, abdomen y pelvis', 'Recto: RM pélvica', 'CEA basal para seguimiento'] },
            say: 'El diagnóstico es la colonoscopia con biopsia, y debe ser completa porque puede haber otro tumor al mismo tiempo. Se estadifica con tomografía de tórax, abdomen y pelvis, y en el recto con resonancia pélvica. El antígeno carcinoembrionario se mide al inicio, solo para el seguimiento. A don Javier la colonoscopia le encuentra una masa en el ciego: es un adenocarcinoma, y la tomografía no muestra metástasis.' },
          { v: { k: 'predict', q: 'Si el tumor del ciego se disemina por la sangre, ¿a qué órgano llega primero?', opts: ['Hígado', 'Pulmón', 'Cerebro'], a: 0,
              then: { k: 'organ', t: 'La ruta de las metástasis', scale: 1, ids: ['splenic-mesenteric-veins', 'portal-vein', 'internal-iliac-veins', 'inferior-vena-cava'], ls: ['Venas mesentéricas', 'Porta → hígado', 'Iliacas (recto bajo)', 'Cava → pulmón'] } },
            say: 'Predice. Si el tumor del ciego de don Javier se disemina por la sangre, ¿a qué órgano llega primero?',
            exp: 'Al hígado. La sangre del colon sale por las venas mesentéricas. Esas venas forman la vena porta, que entra directo al hígado: por eso es el sitio más común de metástasis. El recto bajo es distinto, porque drena por las venas iliacas internas sin pasar por el hígado. Llega a la vena cava y de ahí al pulmón: por eso la estadificación incluye tomografía de tórax.' },
          { v: { k: 'quiz', q: 'Hemocultivo con Streptococcus gallolyticus en un hombre de 70 años. ¿Qué pides además del eco?', opts: ['TC de cráneo', 'Colonoscopia', 'Prueba de VIH'], a: 1 },
            say: 'Pausa. Un hombre de setenta años tiene bacteriemia por Streptococcus gallolyticus, antes llamado bovis. Además del ecocardiograma, ¿qué pides?',
            exp: 'Colonoscopia. Streptococcus gallolyticus se asocia fuertemente con cáncer colorrectal y adenomas: entra a la sangre a través de la mucosa del colon dañada.' }
        ] },
        { ch: 'Tratamiento por etapa', sc: [
          { v: { k: 'mech', t: 'Etapa III: por qué va quimio después',
              nodes: [{ id: 'tum', ic: 'cell', l: 'Tumor en ciego', st: 'bad', at: [0, 0] }, { id: 'lin', ic: 'lymph', l: 'Ganglios 2/15', st: 'bad', at: [1, 0] },
                { id: 'mic', ic: 'cell', l: 'Células libres', st: 'up', at: [2, 0] }, { id: 'rec', ic: 'liver', l: 'Recaída hígado', st: 'bad', at: [2, 1] }],
              links: [['tum', 'lin'], ['lin', 'mic'], ['mic', 'rec']],
              beats: ['tum', 'lin', 'mic', 'rec'],
              block: { at: 'mic', by: 'CAPOX adyuvante', ic: 'pill' } },
            say: 'A don Javier le hacen hemicolectomía derecha: le quitan el tumor del ciego con su grasa y sus ganglios. El patólogo encuentra cáncer en dos de quince ganglios, y eso lo hace etapa tres. Si el tumor ya llegó a los ganglios, seguramente dejó células sueltas que ninguna tomografía puede ver. La cirugía no las quita, y meses después crecen como recaída, sobre todo en el hígado. La quimioterapia adyuvante con CAPOX va por esas células invisibles y baja la recaída.' },
          { v: { k: 'vs', tab: 1, t: 'Colon: tratamiento por etapa', rows: [['I', 'Cirugía', '12 ganglios o más'], ['II', 'Cirugía', 'Quimio si alto riesgo'], ['III: ganglios +', 'Cirugía + quimio', 'FOLFOX o CAPOX adyuvante'], ['IV: metástasis', 'Quimio + biológico', 'Resecar metástasis si se puede']] },
            say: 'Con esa lógica se arma la tabla del colon. Etapas uno y dos: cirugía con al menos doce ganglios, para no subestimar la etapa, y en la dos de alto riesgo se considera quimioterapia. Etapa tres: cirugía más quimioterapia adyuvante con FOLFOX o CAPOX. Etapa cuatro: quimioterapia con biológicos, y si las metástasis del hígado o del pulmón se pueden quitar, se operan con intención curativa.' },
          { v: { k: 'predict', q: 'El tumor tiene KRAS mutado. ¿Sirve el cetuximab, un anti-EGFR?', opts: ['Sí, funciona mejor', 'No, no funciona', 'Solo a dosis doble'], a: 1,
              then: { k: 'mech', t: 'Cetuximab y KRAS mutado',
                nodes: [{ id: 'cet', ic: 'syringe', l: 'Cetuximab', at: [0, 0] }, { id: 'rec', ic: 'receptor', l: 'Receptor EGFR', st: 'down', at: [1, 0] },
                  { id: 'kras', ic: 'dna', l: 'KRAS mutado', st: 'bad', at: [1, 1] }, { id: 'cre', ic: 'cell', l: 'Crece igual', st: 'up', at: [1, 2] }],
                links: [['cet', 'rec', 'brake'], ['rec', 'kras'], ['kras', 'cre']],
                beats: [['cet', 'rec'], 'kras', 'cre'], at: [0, 2, 4] } },
            say: 'Predice. En un tumor avanzado con KRAS mutado, ¿sirve el cetuximab, que bloquea el receptor del factor de crecimiento epidérmico?',
            exp: 'No sirve. El cetuximab tapa el receptor que está en la superficie de la célula. Pero KRAS está debajo de ese receptor, en la misma vía que da la orden de crecer. Si KRAS está mutado, se queda encendido solo, aunque el receptor esté bloqueado. La célula sigue creciendo: por eso antes de un cetuximab se confirma que RAS no esté mutado.' },
          { v: { k: 'list', t: 'Recto y biología', items: ['Recto II a III: neoadyuvancia + escisión mesorrectal', 'Anti-EGFR (cetuximab): solo si RAS no mutado', 'Anti-VEGF: bevacizumab', 'dMMR o MSI alta: inmunoterapia', 'Seguimiento: CEA, TC, colonoscopia al año'] },
            say: 'En el recto, las etapas dos y tres reciben quimiorradioterapia antes de la cirugía y luego escisión total del mesorrecto. En la enfermedad avanzada se agrega un biológico: cetuximab solo si RAS no está mutado, o bevacizumab, que frena los vasos nuevos del tumor. Con inestabilidad de microsatélites alta, inmunoterapia, como viste en Lynch. El seguimiento es con antígeno carcinoembrionario, tomografía y colonoscopia al año.' }
        ] },
        { ch: 'Tamizaje', sc: [
          { v: { k: 'range', t: 'Riesgo promedio: edad del tamizaje', unit: 'años', min: 20, max: 95,
              bands: [[44, 'Aún no', 'info'], [75, 'Tamizar a todos', 'ok'], [85, 'Individualizar', 'warn'], [95, 'Ya no', 'bad']],
              stops: [35, 50, 80, 90, 63], at: [0, 1, 2, 3, 4] },
            say: 'Sin factores de riesgo, a los treinta y cinco años todavía no se tamiza. Desde los cuarenta y cinco y hasta los setenta y cinco años, se tamiza a todos. De setenta y seis a ochenta y cinco se individualiza, según su salud y sus estudios previos. Después de los ochenta y cinco ya no se recomienda. Don Javier, con sesenta y tres, debió empezar hace dieciocho años. Las opciones son colonoscopia cada diez años o prueba inmunoquímica fecal cada año. También valen la prueba de heces con material genético, la sigmoidoscopia y la colonografía por tomografía, y cualquier prueba positiva se completa con colonoscopia.' },
          { v: { k: 'range', t: 'Edad del familiar al diagnóstico', unit: 'años', min: 40, max: 70,
              bands: [[60, 'Menor de 60', 'bad', 1], [70, '60 o más', 'warn']],
              stops: [50, 63], at: [0, 2] },
            say: 'Si un familiar de primer grado tuvo cáncer antes de los sesenta, por ejemplo a los cincuenta, el riesgo es mayor. Se empieza a los cuarenta, o diez años antes de su diagnóstico si eso es más temprano, con colonoscopia cada cinco años. Don Javier tiene sesenta y tres: sus hijos empezarán a los cuarenta, con los intervalos del riesgo promedio.' },
          { v: { k: 'vs', tab: 1, t: 'Alto riesgo: cuándo y cada cuánto', rows: [['Lynch', 'Desde 20 a 25 años', 'Colonoscopia cada 1 a 2 años'], ['Poliposis familiar', 'Desde 10 a 12 años', 'Anual; luego colectomía'], ['Colitis extensa', 'A 8 años de enfermedad', 'Colonoscopia cada 1 a 3 años']] },
            say: 'Los síndromes y la colitis empiezan mucho antes. Lynch, desde los veinte a veinticinco años, con colonoscopia cada uno a dos años. La poliposis adenomatosa familiar, desde los diez a doce años, cada año, hasta la colectomía. Y la colitis extensa, a los ocho años de enfermedad, cada uno a tres años.' },
          { v: { k: 'quiz', q: 'Su padre tuvo cáncer de colon a los 48 años. ¿Cuándo empieza la colonoscopia del hijo?', opts: ['A los 45', 'A los 38', 'A los 50'], a: 1 },
            say: 'Pausa. El padre de un paciente tuvo cáncer de colon a los cuarenta y ocho años. ¿Cuándo empieza el hijo su tamizaje?',
            exp: 'A los treinta y ocho: diez años antes de la edad del diagnóstico del familiar, porque eso ocurre antes que los cuarenta. Después, colonoscopia cada cinco años.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Don Javier: final del caso', items: ['Colonoscopia: masa en ciego', 'Biopsia: adenocarcinoma', 'TC: sin metástasis; CEA basal', 'Hemicolectomía derecha: 2 de 15 ganglios', 'Etapa III: CAPOX adyuvante'] },
            say: 'Repasa a don Javier: anemia ferropénica sin sangrado visible, masa en el ciego y adenocarcinoma sin metástasis. Hemicolectomía derecha con dos de quince ganglios positivos: etapa tres y CAPOX adyuvante. Lo seguirán con antígeno carcinoembrionario, tomografía y colonoscopia al año.' },
          { v: { k: 'tip', kind: 'pearl', t: 'El CEA no sirve para tamizar ni diagnosticar: se usa para el seguimiento tras la cirugía.' },
            say: 'Perla: el antígeno carcinoembrionario no sirve para tamizar ni para diagnosticar. Se usa para detectar recurrencia después de la cirugía.' },
          { v: { k: 'mnemo', t: 'Derecho sangra, izquierdo obstruye', d: 'APC → KRAS → p53. Tamizaje desde 45. Familiar <60: a los 40 o 10 años antes. Etapa III: quimio adyuvante.' },
            say: 'Llévate esto: el derecho sangra, el izquierdo obstruye. Tamizaje desde los cuarenta y cinco. Familiar joven, diez años antes. Y etapa tres, quimioterapia adyuvante.' }
        ] }
      ],
      sections: [
        { h: 'Factores de riesgo y genética', html: `
<ul>
<li>Edad &gt;45–50, <b>pólipos adenomatosos</b> (vellosos, &gt;1 cm, displasia alta), antecedente familiar, <b>EII</b>, dieta con carne roja/procesada y poca fibra, obesidad, tabaco, alcohol, DM. <i>Streptococcus gallolyticus</i> (bovis) en hemocultivo o endocarditis → colonoscopia.</li>
<li>Vía clásica: inestabilidad cromosómica (<b>APC → KRAS → p53</b>).</li>
<li><b>Síndrome de Lynch</b> (cáncer colorrectal hereditario no polipósico): AD, genes de reparación (MLH1, MSH2, MSH6, PMS2), inestabilidad de microsatélites; colon derecho, edad joven; también endometrio, ovario, estómago, urotelio. Criterios de Ámsterdam (3-2-1: 3 familiares, 2 generaciones, 1 &lt;50 años).</li>
<li><b>Poliposis adenomatosa familiar</b>: APC, cientos a miles de pólipos, cáncer ~100 % a los 40 → colectomía profiláctica. Variante Gardner (osteomas, quistes epidermoides, desmoides); Turcot (tumores del SNC).</li>
<li>Pólipos hamartomatosos: Peutz-Jeghers (manchas en labios), poliposis juvenil.</li>
</ul>` },
        { h: 'Clínica, diagnóstico y estadificación', html: `
<ul>
<li><b>Derecho</b>: anemia ferropénica, fatiga, masa, sangre oculta. <b>Izquierdo</b>: cambio del hábito intestinal, <b>heces delgadas</b>, hematoquecia, obstrucción (“corazón de manzana” en el colon por enema). <b>Recto</b>: tenesmo, sangre roja, dolor.</li>
<li><b>Colonoscopia con biopsia</b> (completa, para lesiones sincrónicas). En obstrucción: TC.</li>
<li>Estadificación: <b>TC de tórax, abdomen y pelvis</b> (hígado es el sitio #1 de metástasis por la porta; recto bajo también a pulmón); RM pélvica en recto. <b>CEA</b> basal para seguimiento (no tamizaje ni diagnóstico).</li>
<li>TNM: I–II localizado, <b>III ganglios positivos</b>, IV metástasis.</li>
</ul>` },
        { h: 'Tratamiento', html: `
<ul>
<li><b>Colon</b>: resección quirúrgica con linfadenectomía (≥12 ganglios). <b>Quimioterapia adyuvante</b> (FOLFOX/CAPOX) en estadio III (y II de alto riesgo).</li>
<li><b>Recto</b> (II–III): quimiorradioterapia neoadyuvante (o terapia neoadyuvante total) y resección mesorrectal total.</li>
<li>Metástasis hepáticas o pulmonares resecables: cirugía con intención curativa. Enfermedad avanzada: quimioterapia + anti-VEGF (bevacizumab) o anti-EGFR (cetuximab, solo si <b>RAS no mutado</b>, izquierdo); inmunoterapia si hay <b>inestabilidad de microsatélites alta (dMMR)</b>.</li>
<li>Seguimiento: CEA cada 3–6 meses, TC anual, colonoscopia al año.</li>
</ul>` },
        { h: 'Tamizaje', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Riesgo</th><th>Cuándo empezar</th><th>Cómo</th></tr>
<tr><td><b>Promedio</b></td><td>45 años hasta 75 (76–85 individualizar)</td><td>Colonoscopia c/10 años · <b>FIT anual</b> · FIT-ADN c/1–3 años · sigmoidoscopia c/5 años · colonografía por TC c/5 años</td></tr>
<tr><td>Familiar de 1er grado con CCR o adenoma avanzado &lt;60 años (o 2 familiares de cualquier edad)</td><td><b>40 años o 10 años antes</b> del diagnóstico del familiar</td><td>Colonoscopia c/5 años</td></tr>
<tr><td>Familiar de 1er grado ≥60 años</td><td>40 años</td><td>Como riesgo promedio</td></tr>
<tr><td><b>Lynch</b></td><td>20–25 años</td><td>Colonoscopia c/1–2 años</td></tr>
<tr><td><b>PAF</b></td><td>10–12 años</td><td>Sigmoidoscopia/colonoscopia anual; colectomía</td></tr>
<tr><td><b>EII</b> (colitis extensa)</td><td>8 años tras el diagnóstico</td><td>Colonoscopia c/1–3 años (anual con CEP)</td></tr>
</table></div>
<ul><li>Una prueba no invasiva positiva (FIT, FIT-ADN) siempre requiere <b>colonoscopia</b>.</li></ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Hombre de 68 años con anemia ferropénica y sin sangrado visible → <b>colonoscopia</b> (cáncer de colon derecho).</li>
<li>Bacteriemia por <i>S. gallolyticus</i> → <b>colonoscopia</b>.</li>
<li>Paciente de 45 años sin factores de riesgo → <b>iniciar tamizaje</b>.</li>
<li>Padre con CCR a los 50 → empezar a los <b>40</b> con colonoscopia c/5 años.</li>
<li>Joven con cáncer de colon derecho, madre con cáncer de endometrio → <b>Lynch</b>.</li>
<li>CEA → <b>seguimiento</b> de recurrencia, no diagnóstico.</li>
</ul>` }
      ],
      mnemo: { t: 'Derecho sangra, izquierdo obstruye', d: 'Colon derecho: anemia ferropénica oculta. Colon izquierdo: obstrucción y heces delgadas. Lynch: 3-2-1 (3 familiares, 2 generaciones, 1 menor de 50).' },
      pearl: 'Anemia ferropénica en hombre o mujer posmenopáusica = colonoscopia (y endoscopia alta) hasta demostrar lo contrario.',
      trap: 'El CEA no sirve para tamizar ni para diagnosticar: se usa para vigilar recurrencia después de la cirugía.',
      guide: [
        'USPSTF 2021 y ACS 2018: el tamizaje en riesgo promedio inicia a los 45 años (antes 50).',
        'Tu guía dice “sanos sin HF: todos a los 45 hasta 75”, en línea con lo actual.'
      ],
      refs: [
        'US Preventive Services Task Force. Screening for colorectal cancer. JAMA 2021.',
        'Shaukat A, et al. ACG Clinical Guidelines: Colorectal cancer screening 2021. Am J Gastroenterol 2021.',
        'NCCN Guidelines: Colon cancer / Rectal cancer, 2025.',
        'Syngal S, et al. ACG Clinical Guideline: Genetic testing and management of hereditary GI cancer syndromes. Am J Gastroenterol 2015.'
      ]
    }
  },

  guias: {
    ccr: { src: SRC,
      puntos: [
        'Factores: edad &gt;50, síndromes hereditarios (PAF, Lynch), familiar &lt;60 años, CUCI, pólipos adenomatosos, dieta baja en fibra, <i>S. bovis</i>.',
        'Vía: APC → KRAS → TP53/DCC; microsatélites en Lynch (MLH1, MSH2).',
        'Derecho: anemia, pérdida de peso, melena (anemia ferropénica en adulto mayor). Izquierdo: obstrucción, “corazón de manzana”, heces delgadas, hematoquecia. Recto: tenesmo, dolor.',
        'Diagnóstico: colonoscopia con biopsia; metástasis (hígado) con TC; CEA para seguimiento, no diagnóstico.',
        'Tamizaje: 45–75 años; familiar de 1er grado a los 40 o 10 años antes, cada 5; Lynch anual desde los 25; PAF sigmoidoscopia anual desde los 12.'
      ],
      ojo: ['Además de la colonoscopia, el <b>FIT anual</b> es una opción aceptada de tamizaje en riesgo promedio (si sale positivo → colonoscopia).'],
      cards: [['Imagen en “corazón de manzana”', 'Cáncer de colon izquierdo anular']] }
  },

  cards: [
    ['Tamizaje de CCR en riesgo promedio', 'De 45 a 75 años'],
    ['Colonoscopia normal: siguiente', 'En 10 años'],
    ['FIT', 'Anual; positivo → colonoscopia'],
    ['Familiar de 1er grado <60 años', 'Iniciar a los 40 o 10 años antes; colonoscopia c/5 años'],
    ['Síndrome de Lynch', 'AD, reparación de errores (MLH1, MSH2); colonoscopia desde 20–25 c/1–2 años'],
    ['Criterios de Ámsterdam', '3-2-1: 3 familiares, 2 generaciones, 1 <50 años'],
    ['PAF', 'Gen APC; miles de pólipos; colectomía profiláctica'],
    ['Síndrome de Gardner', 'PAF + osteomas + quistes epidermoides + desmoides'],
    ['Colon derecho', 'Anemia ferropénica, sangrado oculto'],
    ['Colon izquierdo', 'Obstrucción, heces delgadas, “corazón de manzana”'],
    ['Sitio #1 de metástasis', 'Hígado'],
    ['Uso del CEA', 'Seguimiento de recurrencia, no tamizaje'],
    ['Quimio adyuvante en colon', 'Estadio III (ganglios positivos)'],
    ['S. gallolyticus (bovis)', 'Bacteriemia/endocarditis → colonoscopia']
  ],

  questions: [
    q({ id: 'ccr-01', dif: 1, stem: 'Hombre de 67 años con fatiga. Hb 9.1, VCM 72, ferritina 8. Sin sangrado visible. ¿Siguiente estudio?', opts: ['Hierro oral y BH de control en 3 meses', 'Colonoscopia y endoscopia alta', 'Electroforesis de hemoglobina y frotis', 'Aspirado y biopsia de médula ósea', 'Sangre oculta en heces y CEA'], ans: 1,
      exp: 'Anemia ferropénica sin causa aparente en un hombre o una mujer posmenopáusica: buscar sangrado digestivo con colonoscopia y endoscopia alta, sobre todo cáncer de colon derecho, que sangra de forma oculta.', why: ['Dar hierro sin buscar la causa puede retrasar el diagnóstico de un cáncer de colon que está sangrando.', '', 'Sirve para talasemia, pero aquí la ferritina de 8 confirma ferropenia y no hemoglobinopatía.', 'La ferritina baja ya confirma deficiencia de hierro; la médula ósea no está indicada para esto.', 'Una sangre oculta negativa no descarta cáncer y el CEA no diagnostica; la ferropenia exige endoscopia de todas formas.'], ref: 'ACG 2021' }),
    q({ id: 'ccr-02', dif: 1, stem: 'Mujer de 45 años sin antecedentes familiares ni síntomas. ¿Qué recomiendas?', opts: ['Posponer el tamizaje hasta los 50 años', 'Iniciar tamizaje colorrectal ahora', 'CEA sérico anual como tamizaje', 'Colonoscopia cada año desde ahora', 'Colonografía por TC cada año'], ans: 1,
      exp: 'En riesgo promedio el tamizaje de cáncer colorrectal inicia a los 45 años (USPSTF 2021), con colonoscopia cada 10 años o FIT anual, entre otras opciones, hasta los 75 años.', why: ['Los 50 años eran el umbral previo; desde 2021 la USPSTF y las guías inician el tamizaje a los 45.', '', 'El CEA no es sensible ni específico para detectar cáncer temprano; se usa en el seguimiento tras el tratamiento.', 'En riesgo promedio con colonoscopia normal el intervalo es cada 10 años, no anual.', 'La colonografía por TC es una opción de tamizaje, pero cada 5 años, no cada año.'], ref: 'USPSTF 2021' }),
    q({ id: 'ccr-03', dif: 2, stem: 'Hombre de 35 años cuyo padre tuvo cáncer de colon a los 48 años. ¿Cuándo inicia tamizaje?', opts: ['A los 45 años, con colonoscopia cada 10 años', 'A los 38 años, con colonoscopia cada 5 años', 'A los 38 años, con FIT cada año', 'A los 25 años, con colonoscopia cada 1–2 años', 'A los 40 años, con colonoscopia cada 5 años'], ans: 1,
      exp: 'Familiar de primer grado con CCR antes de los 60: iniciar a los 40 años o 10 años antes de la edad del diagnóstico del familiar, lo que ocurra primero (aquí 48 − 10 = 38), con colonoscopia cada 5 años.', why: ['Es el esquema de riesgo promedio; con un familiar de primer grado diagnosticado antes de los 60 se adelanta.', '', 'La edad es correcta, pero con familiar de primer grado con CCR antes de los 60 se recomienda colonoscopia, no FIT.', 'Iniciar a los 20–25 años con colonoscopia cada 1–2 años es el esquema del síndrome de Lynch.', 'Se inicia a los 40 o 10 años antes del diagnóstico del padre, lo que ocurra primero; aquí 48 − 10 = 38.'], ref: 'ACG 2021' }),
    q({ id: 'ccr-04', dif: 2, stem: 'Mujer de 38 años con cáncer de colon derecho; su madre tuvo cáncer de endometrio a los 45 y su tío cáncer de colon a los 50. ¿Síndrome?', opts: ['Poliposis adenomatosa familiar (PAF)', 'Síndrome de Lynch (CCHNP)', 'Síndrome de Peutz-Jeghers', 'Poliposis asociada a MUTYH (PAM)', 'Síndrome de Turcot'], ans: 1,
      exp: 'CCR joven derecho + cáncer de endometrio en la familia: Lynch (genes de reparación de errores, inestabilidad de microsatélites).', why: ['La PAF se manifiesta con cientos a miles de pólipos y no se asocia a cáncer de endometrio.', '', 'Da hamartomas en intestino delgado y manchas pigmentadas en labios y mucosa oral, no este patrón familiar.', 'Es autosómica recesiva con decenas a cientos de adenomas; no explica cáncer de endometrio en varias generaciones.', 'Asocia poliposis o cáncer de colon con tumores del sistema nervioso central, que esta familia no tiene.'], ref: 'ACG 2015' }),
    q({ id: 'ccr-05', dif: 2, stem: 'Joven de 16 años con cientos de pólipos adenomatosos en el colon y mutación de APC. ¿Tratamiento?', opts: ['Polipectomías endoscópicas anuales', 'Colectomía profiláctica', 'Celecoxib como quimioprevención única', 'Quimioterapia adyuvante con FOLFOX', 'Vigilancia con colonoscopia anual'], ans: 1,
      exp: 'En la PAF el riesgo de cáncer es casi 100 % hacia los 40 años: colectomía profiláctica (habitualmente en la adolescencia tardía).', why: ['Con cientos de pólipos es imposible resecarlos todos y el riesgo de cáncer se acerca al 100 %.', '', 'Los AINE reducen el número de pólipos, pero solo son coadyuvantes y no sustituyen la cirugía.', 'La quimioterapia se usa cuando ya hay cáncer con ganglios; aquí solo hay pólipos.', 'La colonoscopia anual se usa en portadores de APC con pocos pólipos; con cientos de adenomas se indica colectomía.'], ref: 'ACG 2015' }),
    q({ id: 'ccr-06', dif: 2, stem: 'Paciente con endocarditis por Streptococcus gallolyticus (bovis). ¿Qué estudio adicional pides?', opts: ['TC de cráneo simple', 'Colonoscopia completa', 'Endoscopia digestiva alta', 'Ecocardiograma de estrés', 'PET-CT de cuerpo entero'], ans: 1,
      exp: 'Streptococcus gallolyticus (antes S. bovis biotipo I) se asocia fuertemente con adenomas y cáncer colorrectal: todo paciente con bacteriemia o endocarditis por este germen requiere colonoscopia.', why: ['Se pide si hay datos neurológicos por émbolos sépticos, pero no busca la causa asociada a esta bacteria.', '', 'La asociación fuerte de S. gallolyticus es con adenomas y cáncer de colon, no con lesiones gástricas.', 'Evalúa isquemia miocárdica y no aporta nada a la búsqueda de la neoplasia asociada.', 'No es el estudio indicado: la colonoscopia ve y biopsia directamente las lesiones de colon.'], ref: 'ACG 2021' }),
    q({ id: 'ccr-07', dif: 1, stem: '¿Para qué sirve el antígeno carcinoembrionario (CEA) en cáncer colorrectal?', opts: ['Tamizaje en población de riesgo promedio', 'Diagnóstico inicial ante síntomas sospechosos', 'Detectar recurrencia tras la cirugía', 'Decidir si el tumor es resecable', 'Seleccionar candidatos a anti-EGFR'], ans: 2,
      exp: 'El CEA basal y seriado sirve para detectar recurrencia tras el tratamiento del cáncer colorrectal; no es sensible ni específico para tamizaje ni para diagnóstico.', why: ['El CEA tiene baja sensibilidad en etapas tempranas y se eleva en fumadores e inflamación; no sirve como tamizaje.', 'Un CEA normal no descarta cáncer; el diagnóstico se hace con colonoscopia y biopsia.', '', 'La resecabilidad se define con estudios de imagen y la extensión anatómica, no con el valor del CEA.', 'Para indicar anti-EGFR se estudian las mutaciones de RAS y BRAF en el tumor, no el CEA.'], ref: 'NCCN 2025' }),
    q({ id: 'ccr-08', dif: 2, stem: 'Paciente con adenocarcinoma de colon sigmoides resecado con 3 de 15 ganglios positivos y sin metástasis. ¿Qué sigue?', opts: ['Vigilancia con CEA y TC sin tratamiento', 'Quimioterapia adyuvante con FOLFOX o CAPOX', 'Radioterapia adyuvante pélvica con capecitabina', 'Colectomía total complementaria', 'Quimioterapia solo si se eleva el CEA'], ans: 1,
      exp: 'Estadio III (ganglios positivos, sin metástasis): quimioterapia adyuvante con FOLFOX o CAPOX, que reduce la recurrencia y la mortalidad; en riesgo bajo (T1-3 N1) bastan 3 meses de CAPOX.', why: ['En estadio III la vigilancia sola deja una recurrencia mucho mayor; la adyuvancia mejora la supervivencia.', '', 'La quimiorradioterapia es para cáncer de recto; en colon la radioterapia no tiene papel adyuvante habitual.', 'La cirugía ya fue completa; la ampliación no trata la enfermedad micrometastásica que deja el estadio III.', 'Esperar a que suba el CEA es tratar la recurrencia, no prevenirla; la adyuvancia se da después de la cirugía.'], ref: 'NCCN 2025' }),
    q({ id: 'ccr-09', dif: 2, stem: 'Hombre de 70 años con estreñimiento progresivo, heces delgadas y hematoquecia. Enema baritado: estenosis en “corazón de manzana” en sigmoides. ¿Diagnóstico?', opts: ['Diverticulitis con estenosis', 'Cáncer de colon izquierdo', 'Vólvulo de sigmoides', 'Colitis isquémica con estenosis', 'Enfermedad hemorroidal'], ans: 1,
      exp: 'Lesión anular estenosante con cambio de calibre de las heces: cáncer de colon izquierdo.', why: ['La estenosis diverticular es larga, de bordes lisos y con divertículos, no una lesión anular corta en corazón de manzana.', '', 'El vólvulo da imagen en pico de pájaro y cuadro obstructivo agudo, no estreñimiento progresivo.', 'La isquemia da huellas digitales y estenosis lisas, no una lesión anular con bordes elevados.', 'Las hemorroides explican la hematoquecia, pero no las heces delgadas ni la estenosis anular.'], ref: 'NCCN 2025' }),
    q({ id: 'ccr-10', dif: 2, stem: 'Paciente de riesgo promedio con FIT positivo. ¿Siguiente paso?', opts: ['Repetir FIT en un año', 'Colonoscopia diagnóstica', 'Colonografía por TC', 'CEA y TC de abdomen', 'Prueba de ADN multiobjetivo en heces'], ans: 1,
      exp: 'Toda prueba de tamizaje no invasiva positiva (FIT, ADN en heces o colonografía) requiere colonoscopia diagnóstica, idealmente en los siguientes meses; nunca se repite la prueba.', why: ['Un FIT positivo no se repite: retrasar la colonoscopia aumenta el riesgo de cáncer avanzado.', '', 'Es otra prueba de tamizaje; si encontrara algo igual requeriría colonoscopia para biopsiar o resecar.', 'El CEA no diagnostica y la TC no detecta pólipos pequeños; son estudios de estadificación.', 'Es otra prueba de tamizaje en heces; tras un FIT positivo ya no se busca otra prueba no invasiva.'], ref: 'USPSTF 2021' }),
    q({ id: 'ccr-11', dif: 2, stem: '¿Cuál es el órgano más frecuente de metástasis del cáncer de colon?', opts: ['Pulmón', 'Hígado', 'Hueso', 'Cerebro', 'Suprarrenal'], ans: 1,
      exp: 'El drenaje venoso por la porta lleva las células al hígado; el recto bajo drena también a la cava y da metástasis pulmonares.', why: ['Es el segundo sitio; destaca en cáncer de recto bajo, que drena también a la cava inferior.', '', 'Las metástasis óseas son raras en cáncer de colon; son típicas de próstata, mama y pulmón.', 'Las metástasis cerebrales son raras en cáncer de colon y casi siempre tardías.', 'Las suprarrenales son sitio frecuente de metástasis de pulmón, no de cáncer de colon.'], ref: 'NCCN 2025' }),
    q({ id: 'ccr-12', dif: 2, stem: 'Paciente con colonoscopia de tamizaje normal a los 50 años, riesgo promedio. ¿Cuándo repite?', opts: ['1 año', '3 años', '5 años', '10 años', '6 meses'], ans: 3,
      exp: 'Colonoscopia normal de buena calidad en riesgo promedio: repetir en 10 años.', why: ['Un intervalo anual corresponde al FIT, no a una colonoscopia de buena calidad normal.', 'Tres años es el intervalo tras resecar un adenoma avanzado o de 5 a 10 adenomas.', 'Cinco años es para familiar de primer grado con CCR antes de los 60 o colonografía por TC.', '', 'Seis meses es el control tras resección fragmentada de un pólipo de 20 mm o más, no tras una colonoscopia normal.'], ref: 'ACG 2021' }),
    q({ id: 'ccr-13', dif: 3, stem: 'Paciente con CCR metastásico, RAS mutado. ¿Qué fármaco NO es útil?', opts: ['Bevacizumab', 'Cetuximab', 'Oxaliplatino', 'Capecitabina', 'Irinotecán'], ans: 1,
      exp: 'Los anti-EGFR (cetuximab, panitumumab) solo funcionan si RAS es nativo (no mutado).', why: ['El bevacizumab es anti-VEGF y funciona sin importar el estado de RAS.', '', 'El oxaliplatino forma parte de FOLFOX y CAPOX, útiles en cualquier estado de RAS.', 'La capecitabina es una fluoropirimidina oral útil en enfermedad metastásica con RAS mutado o nativo.', 'El irinotecán forma parte de FOLFIRI y es útil independientemente de RAS.'], ref: 'NCCN 2025' }),
    q({ id: 'ccr-14', dif: 1, stem: '¿Qué tipo de pólipo tiene mayor riesgo de malignidad?', opts: ['Pólipo hiperplásico de 5 mm en recto', 'Adenoma velloso mayor de 1 cm', 'Pólipo inflamatorio en colitis', 'Pólipo juvenil hamartomatoso único', 'Adenoma tubular de 6 mm'], ans: 1,
      exp: 'El riesgo crece con tamaño (>1 cm), histología vellosa y displasia de alto grado.', why: ['Los hiperplásicos pequeños de recto y sigmoides prácticamente no tienen potencial maligno.', '', 'El pseudopólipo inflamatorio es tejido regenerativo de la colitis y no es una lesión premaligna.', 'Un pólipo juvenil aislado tiene riesgo bajo; el riesgo aumenta en la poliposis juvenil con múltiples pólipos.', 'Es neoplásico, pero pequeño y tubular, con riesgo mucho menor que un adenoma velloso de más de 1 cm.'], ref: 'ACG 2021' }),
    q({ id: 'ccr-15', dif: 2, stem: 'Paciente con adenocarcinoma de recto medio T3N1. ¿Secuencia de tratamiento?', opts: ['Escisión mesorrectal total y luego vigilancia', 'Neoadyuvancia y luego escisión mesorrectal total', 'Escisión mesorrectal y luego quimiorradioterapia', 'Resección local transanal y luego radioterapia', 'Quimioterapia paliativa sin cirugía'], ans: 1,
      exp: 'Cáncer de recto medio localmente avanzado (T3 o N+): quimiorradioterapia neoadyuvante, o terapia neoadyuvante total, y luego resección con escisión mesorrectal total. La neoadyuvancia baja la recurrencia local.', why: ['La cirugía sola en T3N1 deja una recurrencia local alta; se da tratamiento neoadyuvante antes.', '', 'La quimiorradioterapia posoperatoria fue el estándar previo; la preoperatoria tiene menos recurrencia local y toxicidad.', 'La resección local transanal solo es para tumores T1 pequeños sin ganglios, no para un T3N1.', 'Sin metástasis la intención es curativa; la quimioterapia paliativa es para enfermedad irresecable.'], ref: 'NCCN 2025' })
  ]
};
