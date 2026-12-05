// Tema 29 · Diálisis y trasplante renal (Nefrología, semana 5)
const T = { topic: 'dialisis', subj: 'nefro' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    dialisis: {
      hook: 'Cuándo dializar de urgencia (AEIOU), cómo elegir entre hemodiálisis y diálisis peritoneal, qué complicaciones esperar y por qué el trasplante es el mejor tratamiento de la ERC terminal.',
      nn: [['hemodialysis-nclex', 'Hemodialysis'], ['chronic-kidney-disease', 'Chronic Kidney Disease']],
      yt: 'dialysis kidney transplant',
      anim: 'dialisis',
      compare: ['hemo-peritoneal'],
      video: [
        { ch: 'Cuándo dializar de urgencia', sc: [
          { v: { k: 'title', t: 'Diálisis y trasplante renal', s: 'Tema 29 · Nefrología' },
            say: 'Bienvenido a la guardia. En este video vas a aprender cuándo dializar de urgencia, cómo funcionan la hemodiálisis y la diálisis peritoneal, qué complicaciones esperar y por qué el trasplante es el mejor tratamiento de la enfermedad renal terminal.' },
          { v: { k: 'case', t: 'Llega a urgencias', p: { name: 'Rosa', age: 67, sex: 'M', skin: '#C98E66', hair: '#8C8C96', gown: '#7FC8A9' }, text: 'ERC G5, aún sin diálisis. Disnea, frote pericárdico y confusión. K 7.1 mEq/L con T picudas; pH 7.08. No orina pese a furosemida.', vit: { FC: '112', PA: '168/98', SpO2: '88%' } },
            say: 'Imagina a Rosa, de sesenta y siete años, con enfermedad renal crónica avanzada que aún no se dializa. Llega con disnea, frote pericárdico y confusión. Su potasio es de siete punto uno con ondas T picudas, el pH de siete punto cero ocho, y no orina pese a la furosemida.' },
          { v: { k: 'mnemo', t: 'AEIOU', d: 'Acidosis grave · Electrólitos (K⁺ refractario) · Intoxicaciones dializables · Overload (sobrecarga de volumen) · Uremia (pericarditis, encefalopatía, sangrado)' },
            say: 'Rosa cumple casi todas las vocales de la diálisis urgente, el famoso AEIOU. A, acidosis grave que no corrige. E, electrólitos, sobre todo hiperkalemia refractaria. I, intoxicaciones dializables: metanol, etilenglicol, litio, salicilatos y metformina. O, sobrecarga de volumen que no responde a diuréticos. Y U, uremia: pericarditis, encefalopatía o sangrado.' },
          { v: { k: 'quiz', q: 'El frote de Rosa es una pericarditis urémica. ¿Qué la trata?', opts: ['AINE y colchicina', 'Iniciar hemodiálisis'], a: 1 },
            say: 'Pausa. El frote de Rosa es una pericarditis urémica. ¿Qué la trata?',
            exp: 'La diálisis. La pericarditis urémica es indicación de diálisis, de preferencia sin heparina por el riesgo de sangrado pericárdico. Si aparece en alguien que ya se dializa, su diálisis es insuficiente.' }
        ] },
        { ch: 'Hemodiálisis: cómo limpia', sc: [
          { v: { k: 'anim', id: 'dialisis', step: 0 },
            say: 'Así funciona la hemodiálisis. La sangre pasa por un filtro de un lado de una membrana semipermeable, y el líquido de diálisis corre del otro lado en sentido contrario. La urea y el potasio cruzan por difusión, de donde hay más a donde hay menos. Los eritrocitos y la albúmina no cruzan.' },
          { v: { k: 'anim', id: 'dialisis', step: 1 },
            say: 'El segundo mecanismo es la ultrafiltración. La máquina genera presión y empuja agua de la sangre hacia el dializado, y esa agua arrastra solutos con ella. Así se quita el exceso de volumen en cada sesión, hasta llegar al peso seco del paciente.' },
          { v: { k: 'range', t: 'TFG: prepararse no es dializar', unit: 'mL/min', min: 0, max: 60,
              bands: [[15, 'G5 · falla renal', 'bad', 1], [30, 'G4 · referir', 'warn', 1], [60, 'G3 · vigilar', 'info']],
              stops: [45, 22, 10, 7], at: [0, 1, 2, 4] },
            say: 'Sigue la tasa de filtración glomerular: mientras está en treinta o más, el riñón se protege y se vigila. Cuando baja de treinta, refiere a Nefrología para preparar a tiempo la fístula y el trasplante. Por debajo de quince ya es falla renal, etapa cinco, pero la cifra sola no obliga a dializar. La diálisis crónica se inicia por síntomas o complicaciones: el estudio IDEAL mostró que empezar temprano no mejora la supervivencia. Rosa está en etapa cinco y además tiene uremia, potasio alto y acidosis que no ceden: ella sí la necesita, y hoy. La hemodiálisis típica es de tres sesiones por semana, de unas cuatro horas.' }
        ] },
        { ch: 'El acceso vascular', sc: [
          { v: { k: 'anim', id: 'dialisis', step: 2 },
            say: 'Para la hemodiálisis crónica necesitas un buen acceso. La fístula arteriovenosa une una arteria con una vena del antebrazo. La vena recibe presión arterial, se engrosa y se puede puncionar. Al tocarla sientes un frémito continuo: si desaparece, sospecha trombosis.' },
          { v: { k: 'organ', t: 'Dónde va cada acceso', ids: ['radial-arteries', 'cephalic-veins', 'jugular-veins', 'subclavian-veins'],
              ls: ['Radial (muñeca): fístula', 'Cefálica: madura y se punciona', 'Yugular der.: catéter', 'Subclavia: evítala'], at: [0, 1, 2, 4, 5] },
            say: 'Rosa necesitará un acceso para la diálisis crónica, y el orden es fístula, luego injerto protésico y al final catéter. La fístula ideal une la arteria radial, en la muñeca del brazo no dominante, con la vena cefálica. La vena tarda semanas en madurar antes de poder puncionarla, por eso la fístula se planea meses antes. Y esas venas se cuidan desde hoy: nada de venopunciones ni catéteres centrales de inserción periférica en ese brazo. Hoy Rosa no tiene fístula y la diálisis es urgente: el catéter va en la yugular interna derecha, aunque tiene más infecciones, trombosis y mortalidad. Evita la subclavia: si se estrecha, arruina los accesos futuros de todo ese brazo.' }
        ] },
        { ch: 'Diálisis peritoneal', sc: [
          { v: { k: 'anim', id: 'dialisis', step: 3 },
            say: 'En la diálisis peritoneal la membrana es el propio peritoneo. Por un catéter se infunde líquido con glucosa, permanece unas horas en el abdomen y luego se drena. La urea y el potasio salen de los capilares al líquido, y la glucosa jala agua. Parte de esa glucosa se absorbe.' },
          { v: { k: 'vs', cmp: 'hemo-peritoneal', rows: [1, 3, 5] },
            say: 'Compáralas. La hemodiálisis se hace en una unidad, tres veces por semana, y es muy eficiente. La diálisis peritoneal se hace en casa todos los días, conserva mejor la función renal residual y es más estable. No conviene con un abdomen con muchas cirugías, con hernias o sin capacidad de autocuidado.' }
        ] },
        { ch: 'Complicaciones', sc: [
          { v: { k: 'predict', q: 'Rosa empieza diálisis con la urea altísima. Si la bajas muy rápido, ¿qué arriesga?', opts: ['Edema cerebral', 'Edema pulmonar', 'Hiperkalemia'], a: 0,
              then: { k: 'mech', t: 'Síndrome de desequilibrio',
                nodes: [{ id: 'ure', l: 'Urea muy alta', ic: 'toxin', st: 'up', at: [0, 0] }, { id: 'san', l: 'Caída rápida', ic: 'vessel', st: 'down', at: [1, 0] },
                  { id: 'cer', l: 'Cerebro: urea', ic: 'brain', st: 'up', at: [2, 0] }, { id: 'agu', l: 'Agua a neurona', ic: 'fluid', at: [2, 1] },
                  { id: 'ede', l: 'Edema cerebral', ic: 'brain', st: 'bad', at: [1, 1] }],
                links: [['ure', 'san'], ['san', 'cer'], ['cer', 'agu'], ['agu', 'ede']],
                beats: ['ure', 'san', ['cer', 'agu'], 'ede'],
                block: { at: 'ure>san', by: 'Sesión corta y suave', ic: 'dialysis' } } },
            say: 'Predice. Rosa empieza la hemodiálisis con la urea altísima. Si en su primera sesión la bajas muy rápido, ¿qué arriesgas?',
            exp: 'Edema cerebral: es el síndrome de desequilibrio, el riesgo de quien empieza con la urea muy alta. Una sesión larga y muy eficiente baja la urea de la sangre en pocas horas. La del cerebro sale lento, y el agua, que va hacia donde hay más partículas, entra a las neuronas. Las neuronas se hinchan: cefalea, náusea y hasta convulsiones. Por eso las primeras sesiones son cortas y suaves, para que la urea baje poco a poco.' },
          { v: { k: 'list', t: 'Complicaciones de la hemodiálisis', items: ['Hipotensión intradiálisis: la más común', 'Robo de la fístula: mano fría y dolorosa', 'Amiloide β2-microglobulina: túnel del carpo'] },
            say: 'Además del desequilibrio, la complicación más común de la hemodiálisis es la hipotensión durante la sesión: la máquina saca agua de la sangre más rápido de lo que los tejidos la reponen. Una fístula con mucho flujo puede robarle sangre a la mano: mano fría y dolorosa. Y tras años de diálisis se acumula la beta dos microglobulina, que da amiloidosis y túnel del carpo.' },
          { v: { k: 'list', t: 'Peritonitis en diálisis peritoneal', items: ['Dolor abdominal y líquido turbio', '>100 leucocitos/µL con >50% neutrófilos', 'Cultivo + antibiótico intraperitoneal', 'Otras: hiperglucemia, peso ↑, hernias'] },
            say: 'En la diálisis peritoneal, la complicación que debes reconocer es la peritonitis: dolor abdominal y líquido turbio. Se confirma con más de cien leucocitos por microlitro y más de la mitad neutrófilos. Toma cultivo e inicia antibiótico por vía intraperitoneal, que cubra grampositivos y gramnegativos.' },
          { v: { k: 'quiz', q: 'Paciente en hemodiálisis por catéter con fiebre y escalofríos al conectarse. ¿Qué haces primero?', opts: ['Hemocultivos y vancomicina IV', 'Antipirético y seguir la sesión'], a: 0 },
            say: 'Pausa. Un paciente que se dializa por catéter tiene fiebre y escalofríos al conectarse. ¿Qué haces primero?',
            exp: 'Hemocultivos del catéter y periféricos, y vancomicina intravenosa, más cobertura para gramnegativos si está grave. El germen más común es Staphylococcus aureus. Si hay sepsis grave o infección del túnel, se retira el catéter.' }
        ] },
        { ch: 'Trasplante renal', sc: [
          { v: { k: 'anim', id: 'dialisis', step: 4 },
            say: 'El trasplante es el mejor tratamiento de la enfermedad renal terminal: el paciente vive más y mejor que con cualquier diálisis. Lo ideal es anticipado, antes de iniciar diálisis, y de donador vivo. El injerto se coloca en la fosa ilíaca y los riñones nativos se dejan. Para evitar el rechazo, se usa inmunosupresión.' },
          { v: { k: 'list', t: 'Tipos de rechazo', items: ['Hiperagudo: minutos (anticuerpos preformados)', 'Agudo: semanas a meses → biopsia', 'Crónico: años, fibrosis progresiva', 'Prevención: ABO, HLA y prueba cruzada'] },
            say: 'Hay tres tipos de rechazo. El hiperagudo ocurre en minutos, en el quirófano, por anticuerpos preformados: se previene con compatibilidad ABO y prueba cruzada negativa. El agudo aparece en semanas o meses, con creatinina en ascenso, y se confirma con biopsia. El crónico es lento, de años, con fibrosis.' },
          { v: { k: 'mech', t: 'Tacrolimus: frena el rechazo, aprieta el riñón',
              nodes: [{ id: 'lt', l: 'Linfocito T', ic: 'immune', at: [0, 0] }, { id: 'cal', l: 'Calcineurina', ic: 'enzyme', st: 'up', at: [1, 0] },
                { id: 'rech', l: 'Rechazo', ic: 'kidney', st: 'bad', at: [2, 0] }, { id: 'tac', l: 'Tacrolimus', ic: 'pill', at: [1, 1] },
                { id: 'afe', l: 'Aferente tensa', ic: 'vessel', at: [1, 2] }, { id: 'cr', l: 'Creatinina', ic: 'gauge', st: 'up', at: [2, 2] },
                { id: 'k', l: 'K↑ Mg↓ temblor', ic: 'k', at: [0, 2] }],
              links: [['lt', 'cal'], ['cal', 'rech'], ['tac', 'cal', 'brake'], ['tac', 'afe'], ['afe', 'cr'], ['tac', 'k']],
              beats: ['lt', 'cal', 'rech', 'tac', 'afe', 'cr', 'k'], at: [0, 1, 2, 3, 4, 5, 6] },
            say: 'Imagina que Rosa recibe un riñón: sus linfocitos T lo reconocen como extraño. Para activarse, el linfocito usa una enzima, la calcineurina, que enciende la interleucina dos. La interleucina dos multiplica a los linfocitos, y estos atacan al injerto: es el rechazo. El tacrolimus bloquea la calcineurina, y por eso es la base del mantenimiento, junto con micofenolato y prednisona. Pero también aprieta la arteriola aferente, la que lleva la sangre al glomérulo. Llega menos sangre a filtrar y la creatinina sube: es su nefrotoxicidad. Además da hiperkalemia, hipomagnesemia, temblor y diabetes después del trasplante. Vigila infecciones por citomegalovirus, virus BK y Pneumocystis, que se previene con trimetoprim con sulfametoxazol. El cáncer más común es el de piel.' },
          { v: { k: 'tip', kind: 'trap', t: 'Trasplantado con tacrolimus que inicia claritromicina, fluconazol o diltiazem: se inhibe el CYP3A4, el tacrolimus sube y aparece LRA con temblor e hiperkalemia.' },
            say: 'Ojo con esta trampa. Un trasplantado que toma tacrolimus inicia claritromicina, fluconazol o diltiazem. Esos fármacos inhiben el citocromo CYP3A4, el nivel de tacrolimus sube y aparece lesión renal aguda con temblor e hiperkalemia. Mide niveles y ajusta la dosis.' },
          { v: { k: 'predict', q: 'Rosa trasplantada: creatinina en ascenso, tacrolimus en rango y virus BK alto. ¿Y la inmunosupresión?', opts: ['Subirla', 'Bajarla', 'Mantenerla'], a: 1,
              then: { k: 'mech', t: 'Virus BK: el daño es por exceso de freno',
                nodes: [{ id: 'inm', l: 'Inmunosupres.', ic: 'pill', st: 'up', at: [0, 0] }, { id: 'lt', l: 'Linfocitos T', ic: 'immune', st: 'down', at: [1, 0] },
                  { id: 'bk', l: 'Virus BK', ic: 'virus', st: 'up', at: [2, 0] }, { id: 'inj', l: 'Injerto dañado', ic: 'kidney', st: 'bad', at: [2, 1] },
                  { id: 'cr', l: 'Creatinina', ic: 'gauge', st: 'up', at: [1, 1] }],
                links: [['inm', 'lt'], ['lt', 'bk'], ['bk', 'inj'], ['inj', 'cr']],
                beats: ['inm', 'lt', ['bk', 'inj', 'cr']],
                block: { at: 'lt>bk', by: 'Bajar inmunosupresión', ic: 'pill' } } },
            say: 'Predice. Meses después del trasplante, la creatinina de Rosa sube, su tacrolimus está en rango y el virus BK sale alto en sangre. ¿Qué haces con la inmunosupresión?',
            exp: 'Bajarla, aunque la creatinina suba y parezca rechazo. La inmunosupresión frena a los linfocitos T que vigilan al virus. El virus BK, dormido en el riñón, despierta, se multiplica y daña el injerto: por eso sube la creatinina. No hay antiviral eficaz: al bajar la inmunosupresión, los linfocitos vuelven a controlar al virus.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Diálisis urgente = AEIOU refractario. Pericarditis urémica = diálisis, no AINE. El mejor tratamiento de la ERC terminal es el trasplante.' },
            say: 'La perla para el examen: la diálisis urgente se indica por AEIOU que no responde al tratamiento médico. La pericarditis urémica se trata con diálisis, no con antiinflamatorios. Y el mejor tratamiento de la enfermedad renal terminal es el trasplante. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Indicaciones urgentes: AEIOU', html: `
<ul>
<li><b>A</b>cidosis metabólica grave refractaria (pH &lt;7.1–7.15).</li>
<li><b>E</b>lectrólitos: hiperkalemia refractaria o con cambios en el ECG.</li>
<li><b>I</b>ntoxicaciones dializables: metanol, etilenglicol, litio, salicilatos, metformina (acidosis láctica), valproato, teofilina. Si son graves se dializan de entrada, sin esperar a que falle otro tratamiento; en metanol y etilenglicol se da además fomepizol.</li>
<li><b>O</b>verload: sobrecarga de volumen refractaria a diuréticos (edema pulmonar).</li>
<li><b>U</b>remia: pericarditis, encefalopatía, sangrado urémico.</li>
</ul>` },
        { h: 'Diálisis crónica', html: `
<ul>
<li>Se inicia por <b>síntomas o complicaciones</b> (uremia, volumen, potasio, acidosis, desnutrición), no por una cifra de TFG sola; suele ser con TFG 5–10 (estudio IDEAL).</li>
<li>Referir a Nefrología con TFG &lt;30 para planear. <b>Fístula arteriovenosa</b> meses antes; cuidar las venas del brazo no dominante (sin venopunciones ni catéteres centrales de inserción periférica).</li>
<li><b>Hemodiálisis</b>: difusión + ultrafiltración; 3 sesiones por semana de ~4 h. Acceso: fístula (mejor) &gt; injerto &gt; catéter (más infecciones). Adecuación: spKt/V mínimo 1.2 por sesión, con meta de 1.4 (KDOQI 2015).</li>
<li><b>Diálisis peritoneal</b> (continua ambulatoria o automatizada nocturna): en casa, preserva la función renal residual, mejor estabilidad hemodinámica. Contraindicaciones: cirugías abdominales extensas, hernias no reparables, incapacidad de autocuidado sin apoyo.</li>
<li>Pacientes inestables en UCI: terapia de reemplazo renal continua.</li>
</ul>` },
        { h: 'Complicaciones', html: `
<ul>
<li><b>Hemodiálisis</b>: <b>hipotensión intradiálisis</b> (la más común), calambres, <b>síndrome de desequilibrio</b> (edema cerebral en las primeras sesiones con urea muy alta: cefalea, náusea, convulsiones; se previene con sesiones cortas y de baja eficiencia), bacteriemia por catéter (S. aureus), trombosis o estenosis de la fístula, síndrome de robo, amiloidosis por β2-microglobulina (túnel del carpo).</li>
<li><b>Diálisis peritoneal</b>: <b>peritonitis</b> (líquido turbio, dolor; &gt;100 leucocitos/µL con &gt;50% neutrófilos; gérmenes de la piel como estafilococo; antibiótico intraperitoneal), infección del orificio de salida, hiperglucemia y aumento de peso (glucosa del dializado), hipoalbuminemia, hernias.</li>
</ul>` },
        { h: 'Trasplante renal', html: `
<ul>
<li>Mejor supervivencia y calidad de vida que cualquier diálisis. Ideal: <b>anticipado</b> (antes de iniciar diálisis) y de donador vivo.</li>
<li>Requisitos inmunológicos: compatibilidad ABO, tipificación HLA, <b>prueba cruzada</b> negativa.</li>
<li>Inmunosupresión de mantenimiento: <b>tacrolimus</b> + micofenolato + prednisona.</li>
<li>Rechazo: <b>hiperagudo</b> (minutos, anticuerpos preformados), <b>agudo</b> (semanas a meses; creatinina ↑; biopsia; pulsos de esteroide o tratamiento de rechazo humoral), <b>crónico</b> (años, fibrosis).</li>
<li>Toxicidad de tacrolimus: nefrotoxicidad (vasoconstricción de la arteriola aferente), hiperkalemia, hipomagnesemia, HTA, diabetes postrasplante, temblor. Interacciones: azoles, macrólidos, diltiazem lo elevan; rifampicina y anticonvulsivos lo bajan.</li>
<li>Infecciones: CMV, virus BK (nefropatía), Pneumocystis (profilaxis con TMP-SMX). Cáncer: piel (el más común), enfermedad linfoproliferativa postrasplante (VEB).</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Difusión</b>: los solutos pequeños (urea, creatinina, potasio) pasan de la sangre al dializado a favor de su gradiente; el bicarbonato hace el camino inverso y corrige la acidosis. El flujo a <b>contracorriente</b> mantiene el gradiente a lo largo de todo el filtro.</li>
<li><b>Ultrafiltración</b>: la presión transmembrana saca agua, y al pasar arrastra solutos (<b>convección</b>, la base de la hemodiafiltración). Así se lleva al paciente a su <b>peso seco</b>.</li>
<li><b>Lo que no se quita bien</b>: moléculas medianas como la β2-microglobulina (amiloidosis tras años de diálisis) y fármacos muy unidos a proteínas o con gran volumen de distribución. Por eso el litio, el metanol y los salicilatos sí se dializan, y la digoxina no.</li>
<li><b>Diálisis peritoneal</b>: el peritoneo es la membrana y la glucosa del dializado es el agente osmótico que saca agua; parte se absorbe (hiperglucemia, aumento de peso, dislipidemia). La icodextrina se usa en permanencias largas.</li>
<li><b>Síndrome de desequilibrio</b>: la urea baja rápido en el plasma y lento en el cerebro → gradiente osmótico → el agua entra a las neuronas → edema cerebral.</li>
</ul>` },
        { h: 'Fármacos clave del trasplante', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Ojo con</th></tr>
<tr><td><b>Tacrolimus</b> (y ciclosporina)</td><td>Inhibe la calcineurina → ↓ IL-2 y activación del linfocito T</td><td>Nefrotoxicidad (vasoconstricción aferente), hiperkalemia, hipomagnesemia, HTA, diabetes postrasplante, temblor. Ciclosporina: hirsutismo e hiperplasia gingival</td><td>Inhibidores del CYP3A4 (azoles, macrólidos, diltiazem, toronja) lo suben; rifampicina, fenitoína y carbamazepina lo bajan</td></tr>
<tr><td><b>Micofenolato</b></td><td>Inhibe la IMPDH: bloquea la síntesis de purinas del linfocito</td><td>Diarrea, leucopenia</td><td>Teratogénico: contraindicado en el embarazo</td></tr>
<tr><td><b>Prednisona</b></td><td>Bloquea la transcripción de citocinas</td><td>Hiperglucemia, osteoporosis, infecciones, cataratas</td><td>Usar la dosis mínima eficaz</td></tr>
<tr><td><b>Azatioprina</b></td><td>Antimetabolito de purinas</td><td>Mielosupresión, hepatotoxicidad</td><td>Alopurinol o febuxostat (inhiben la xantina oxidasa → toxicidad grave); medir TPMT</td></tr>
<tr><td><b>Sirolimus / everolimus</b></td><td>Inhiben mTOR</td><td>Mala cicatrización, dislipidemia, proteinuria, neumonitis, aftas</td><td>Evitar en el posoperatorio inmediato</td></tr>
<tr><td><b>Basiliximab / timoglobulina</b></td><td>Inducción: anti-CD25 (receptor de IL-2) / anticuerpos policlonales contra linfocitos T</td><td>Timoglobulina: liberación de citocinas, leucopenia</td><td>Más riesgo de CMV y linfoma con la timoglobulina</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>ERC con hiperkalemia, acidosis o edema pulmonar que no responden al manejo médico → <b>hemodiálisis urgente</b> (AEIOU).</li>
<li>ERC G5 asintomático que pregunta si ya debe dializarse → <b>no se inicia por la cifra</b>: prepara el acceso y vigila (IDEAL).</li>
<li>Primera sesión con BUN muy alto: cefalea, vómito y convulsión → <b>síndrome de desequilibrio</b>.</li>
<li>Diálisis peritoneal con líquido turbio y dolor abdominal → <b>peritonitis</b>: conteo celular, cultivo y antibiótico intraperitoneal.</li>
<li>Trasplantado que inicia claritromicina o fluconazol y sube la creatinina con temblor → <b>toxicidad por tacrolimus</b>.</li>
<li>Trasplantado con creatinina en ascenso, tacrolimus en rango y viremia por BK → <b>nefropatía por BK</b>: reducir la inmunosupresión (no subirla).</li>
</ul>` }
      ],
      mnemo: { t: 'AEIOU', d: 'Acidosis, Electrólitos (potasio), Intoxicaciones, Overload (volumen), Uremia: las cinco vocales de la diálisis urgente.' },
      pearl: 'Pericarditis urémica en un paciente con ERC: es indicación de diálisis (no de AINE). En quien ya se dializa, indica diálisis insuficiente.',
      trap: 'Paciente trasplantado que inicia claritromicina o fluconazol: el tacrolimus sube y aparece LRA por toxicidad. Ajusta la dosis y mide niveles.',
      guide: [
        'Inicio de diálisis crónica: KDIGO 2024 insiste en iniciar por síntomas o complicaciones, no por TFG; libros antiguos daban cifras fijas (TFG <15 o <10).',
        'Peritonitis en diálisis peritoneal: la ISPD 2022 usa >100 leucocitos/µL con >50% de neutrófilos tras un tiempo de permanencia ≥2 h.',
        'Acceso vascular: la KDOQI 2019 cambió “fístula primero” por un plan de acceso individualizado (el acceso correcto, para el paciente correcto, en el momento correcto). ⚠️ Depende de la guía: en el examen, la fístula AV nativa sigue siendo la respuesta de “mejor acceso”.'
      ],
      refs: [
        'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD. Kidney Int 2024.',
        'Cooper BA, et al. IDEAL trial. N Engl J Med 2010.',
        'Li PK, et al. ISPD peritonitis guideline recommendations: 2022 update. Perit Dial Int 2022.',
        'KDIGO Clinical Practice Guideline for the Care of Kidney Transplant Recipients. Am J Transplant 2009.',
        'Lok CE, et al. KDOQI Clinical Practice Guideline for Vascular Access: 2019 Update. Am J Kidney Dis 2020.',
        'NKF KDOQI Clinical Practice Guideline for Hemodialysis Adequacy: 2015 Update. Am J Kidney Dis 2015.'
      ]
    }
  },

  compares: {
    'hemo-peritoneal': {
      topic: 'dialisis', a: 'Hemodiálisis', b: 'Diálisis peritoneal',
      rows: [
        ['Membrana', 'Dializador sintético (filtro)', 'Peritoneo del propio paciente'],
        ['Dónde y cuánto', '3 sesiones/semana de ~4 h, en unidad', 'Diaria, en casa (manual o nocturna)'],
        ['Acceso', 'Fístula AV > injerto > catéter', 'Catéter peritoneal (Tenckhoff)'],
        ['Ventajas', 'Muy eficiente; útil en urgencias', 'Preserva función residual; más estable'],
        ['Complicación típica', 'Hipotensión, bacteriemia por catéter', 'Peritonitis, hiperglucemia, hernias'],
        ['No conviene si…', 'Muy inestable (mejor terapia continua)', 'Abdomen hostil, hernias, sin autocuidado']
      ]
    }
  },

  anims: {
    dialisis: {
      title: 'Cómo limpia la diálisis',
      steps: [
        { cap: '<b>Difusión.</b> La sangre (arriba) y el dializado (abajo) corren en sentidos opuestos a los lados de una membrana semipermeable. La urea (blanca) y el potasio (verde) cruzan a favor de su gradiente; eritrocitos y albúmina se quedan. A contracorriente, el gradiente se mantiene en todo el filtro (gráfica).',
          labels: [[22, 28, 'Sangre'], [136, 64, 'Dializado'], [118, 45, 'Membrana'], [80, 92, 'Gradiente']] },
        { cap: '<b>Ultrafiltración.</b> La presión empuja agua de la sangre al dializado y arrastra solutos con ella (convección). Así baja el volumen del paciente, sesión tras sesión, hasta su peso seco.',
          labels: [[65, 5, 'Presión'], [62, 102, 'Ultrafiltrado'], [143, 84, 'Volumen']] },
        { cap: '<b>Fístula arteriovenosa.</b> Se une la arteria radial con la vena cefálica: la vena se arterializa, engrosa y da frémito. Una aguja lleva la sangre al dializador y otra la regresa. Es el mejor acceso: menos infecciones y trombosis que el catéter.',
          labels: [[50, 74, 'Anastomosis'], [128, 72, 'Vena cefálica'], [128, 95, 'Arteria radial'], [80, 28, 'Dializador']] },
        { cap: '<b>Diálisis peritoneal.</b> El peritoneo es la membrana. Se infunde dializado con glucosa, permanece horas en el abdomen y se drena. La urea y el potasio salen de los capilares al líquido, y la glucosa jala agua (y se absorbe: hiperglucemia).',
          labels: [[66, 33, 'Peritoneo'], [122, 88, 'Catéter'], [144, 34, 'Glucosa'], [144, 103, 'Drenaje']] },
        { cap: '<b>Trasplante renal.</b> El injerto va en la fosa ilíaca, unido a los vasos ilíacos y a la vejiga; los riñones nativos se quedan. La inmunosupresión (tacrolimus + micofenolato + prednisona) frena a los linfocitos T que causan el rechazo.',
          labels: [[30, 36, 'Injerto'], [114, 36, 'Riñón nativo'], [82, 116, 'Vejiga'], [132, 60, 'Linfocitos T']] }
      ]
    }
  },

  cards: [
    ['Indicaciones urgentes de diálisis', 'AEIOU: acidosis, electrólitos, intoxicaciones, sobrecarga, uremia'],
    ['Intoxicaciones dializables', 'Metanol, etilenglicol, litio, salicilatos, metformina, valproato, teofilina'],
    ['Inicio de diálisis crónica', 'Por síntomas o complicaciones, no por TFG sola'],
    ['Mejor acceso para hemodiálisis', 'Fístula arteriovenosa'],
    ['Complicación más común de la hemodiálisis', 'Hipotensión intradiálisis'],
    ['Síndrome de desequilibrio', 'Edema cerebral en las primeras sesiones con urea muy alta'],
    ['Peritonitis en DP: criterio', '>100 leucocitos/µL con >50% neutrófilos'],
    ['Ventaja de la diálisis peritoneal', 'Preserva la función renal residual; en casa'],
    ['Mejor tratamiento de la ERC terminal', 'Trasplante renal'],
    ['Inmunosupresión de mantenimiento', 'Tacrolimus + micofenolato + prednisona'],
    ['Rechazo hiperagudo', 'Minutos; anticuerpos preformados'],
    ['Profilaxis en trasplante', 'TMP-SMX contra Pneumocystis'],
    ['Cáncer más común en trasplantados', 'Cáncer de piel no melanoma'],
    ['Pericarditis urémica', 'Indicación de diálisis (sin heparina); si ya se dializa, la diálisis es insuficiente'],
    ['Exploración de una fístula AV funcional', 'Frémito palpable y soplo continuo; si desaparecen, sospecha trombosis'],
    ['Síndrome de robo de la fístula', 'Mano fría, pálida y dolorosa, peor durante la diálisis: isquemia distal'],
    ['Virus BK en trasplante renal', 'Nefropatía con creatinina en ascenso; se trata reduciendo la inmunosupresión'],
    ['CMV en trasplante renal', 'Fiebre, leucopenia, diarrea o hepatitis en los primeros meses; profilaxis y tratamiento con valganciclovir']
  ],

  questions: [
    q({ id: 'dialisis-01', dif: 1,
      stem: 'Hombre con LRA oligúrica, K 7.2 con ondas T picudas que no baja con gluconato de calcio, insulina con glucosa y salbutamol. ¿Siguiente paso?',
      opts: ['Furosemida IV en dosis alta', 'Hemodiálisis urgente con baño de K bajo', 'Patirómero oral y repetir K en 24 h', 'Bicarbonato de sodio IV en bolo', 'Repetir gluconato de calcio y monitorizar ECG'],
      ans: 1,
      exp: 'Hiperkalemia refractaria a las medidas de redistribución, con cambios en el ECG, es indicación urgente de diálisis (la “E” de AEIOU). La hemodiálisis es lo que más rápido extrae potasio, sobre todo con baño bajo en potasio.',
      why: ['En LRA oligúrica la furosemida no logra eliminar potasio suficiente y solo retrasa la diálisis.', '', 'Los quelantes de potasio tardan horas en actuar; no sirven para una hiperkalemia refractaria con cambios en el ECG.', 'El bicarbonato mete potasio a la célula sobre todo si hay acidosis, y su efecto es pequeño, lento y transitorio.', 'El calcio estabiliza la membrana pero no baja el potasio; repetirlo no resuelve una hiperkalemia refractaria.'],
      ref: 'KDIGO LRA' }),

    q({ id: 'dialisis-02', dif: 2,
      stem: 'Paciente con intoxicación por litio, nivel de 4.8 mEq/L, confusión y LRA. ¿Manejo?',
      opts: ['Solución salina IV y vigilar niveles', 'Hemodiálisis intermitente urgente', 'Carbón activado en dosis múltiples', 'Diálisis peritoneal continua', 'Furosemida IV para forzar diuresis'],
      ans: 1,
      exp: 'El litio es pequeño, no se une a proteínas y se dializa bien. Con nivel alto, síntomas neurológicos o falla renal está indicada la hemodiálisis.',
      why: ['Los líquidos ayudan si hay hipovolemia, pero con 4.8 mEq/L, confusión y LRA no bastan.', '', 'El carbón activado no adsorbe el litio, igual que no adsorbe otros metales como el hierro.', 'La diálisis peritoneal depura el litio mucho más lento que la hemodiálisis; solo se usa si esta no está disponible.', 'Forzar la diuresis con furosemida no aumenta la eliminación de litio y la hipovolemia que causa la empeora.'],
      ref: 'EXTRIP' }),

    q({ id: 'dialisis-03', dif: 2,
      stem: 'Hombre con ERC G5, TFG 9, sin síntomas, sin hiperkalemia, sin acidosis grave y bien nutrido. Pregunta si debe iniciar diálisis ya. ¿Respuesta?',
      opts: ['Sí: con TFG menor de 10 debe iniciarse', 'No: se inicia por síntomas o complicaciones', 'No: se espera a que aparezca hiperkalemia grave', 'Sí: iniciar diálisis peritoneal urgente', 'Sí: iniciar temprano mejora la supervivencia'],
      ans: 1,
      exp: 'El estudio IDEAL mostró que iniciar temprano (TFG 10–14) no mejora la supervivencia frente a iniciar tarde (5–7). Se inicia por síntomas urémicos o complicaciones (hiperkalemia, acidosis, sobrecarga, desnutrición); mientras, se prepara el acceso y se vigila de cerca.',
      why: ['La cifra de TFG sola no obliga a iniciar; sin síntomas ni complicaciones puede vigilarse con el acceso preparado.', '', 'La hiperkalemia es una de varias indicaciones; también cuentan los síntomas urémicos, la sobrecarga y la desnutrición.', 'No hay urgencia sin síntomas ni complicaciones; la modalidad se elige con calma y con acceso planeado.', 'El estudio IDEAL mostró que iniciar temprano no mejora la supervivencia frente a iniciar por clínica.'],
      ref: 'IDEAL 2010 · KDIGO 2024' }),

    q({ id: 'dialisis-04', dif: 2,
      stem: 'Paciente con BUN de 190 mg/dL en su primera sesión de hemodiálisis presenta cefalea, náusea, desorientación y una convulsión al final de la sesión. ¿Diagnóstico?',
      opts: ['Hipoglucemia por baño sin glucosa', 'Síndrome de desequilibrio dialítico', 'Embolia gaseosa por el circuito', 'Hemorragia subaracnoidea por heparina', 'Encefalopatía hipertensiva'],
      ans: 1,
      exp: 'La urea baja rápido en sangre pero no en el cerebro: el agua entra a las neuronas (edema cerebral). Se previene con sesiones iniciales cortas y de baja eficiencia.',
      why: ['La hipoglucemia puede dar confusión y convulsión, pero no explica el cuadro ligado a un BUN muy alto en la primera sesión.', '', 'La embolia gaseosa es súbita, con disnea, dolor torácico o colapso, no progresiva al final de la sesión.', 'La hemorragia subaracnoidea daría cefalea súbita e intensa desde el inicio; la urea muy alta en la primera sesión apunta a desequilibrio.', 'La encefalopatía hipertensiva requiere PA muy elevada y no se relaciona con la caída rápida de la urea.'],
      ref: 'Harrison 21e' }),

    q({ id: 'dialisis-05', dif: 2,
      stem: 'Mujer en diálisis peritoneal con dolor abdominal y líquido turbio. Recuento del dializado: 680 leucocitos/µL, 85% neutrófilos. ¿Manejo?',
      opts: ['Laparotomía exploradora urgente', 'Cultivo y antibiótico intraperitoneal empírico', 'Retirar el catéter y pasar a hemodiálisis', 'Cultivo y ciprofloxacino oral ambulatorio', 'Vancomicina IV y suspender la diálisis peritoneal'],
      ans: 1,
      exp: 'Peritonitis asociada a DP (líquido turbio, más de 100 leucocitos/µL con más de 50% neutrófilos): se cultiva el dializado y se inicia antibiótico intraperitoneal, la vía preferida. Se cubre grampositivos (vancomicina o cefalosporina de 1ª) y gramnegativos (ceftazidima o aminoglucósido), y se ajusta por cultivo.',
      why: ['La laparotomía solo se indica si se sospecha peritonitis secundaria por perforación, con flora mixta o aire libre.', '', 'La mayoría responde a antibiótico intraperitoneal; el catéter se retira si es refractaria, recurrente o fúngica.', 'La vía oral es menos eficaz y no se recomienda como tratamiento empírico de la peritonitis por DP.', 'La vía intraperitoneal es la preferida y la vancomicina sola no cubre gramnegativos; no hace falta suspender la DP.'],
      ref: 'ISPD 2022' }),

    q({ id: 'dialisis-06', dif: 1,
      stem: '¿Cuál es el acceso vascular preferido para hemodiálisis crónica?',
      opts: ['Catéter venoso central tunelizado', 'Fístula arteriovenosa nativa', 'Injerto arteriovenoso protésico', 'Catéter femoral temporal', 'Catéter subclavio no tunelizado'],
      ans: 1,
      exp: 'La fístula tiene menos infecciones y trombosis y mayor duración. Requiere semanas a meses para madurar, por eso se planea con anticipación.',
      why: ['El catéter tunelizado tiene más infecciones, trombosis y mortalidad; se usa como puente o si no hay otra opción.', '', 'El injerto protésico es la segunda opción: puede usarse antes, pero se trombosa e infecta más que la fístula.', 'El catéter femoral temporal sirve para diálisis aguda por días, no para hemodiálisis crónica.', 'El catéter subclavio no tunelizado es temporal y con frecuencia causa estenosis venosa central que compromete una futura fístula.'],
      ref: 'KDOQI Vascular Access 2019' }),

    q({ id: 'dialisis-07', dif: 2,
      stem: 'Paciente con trasplante renal hace 2 años, en tacrolimus, inicia claritromicina por neumonía. A los 5 días: creatinina de 1.2 a 2.1, K 5.8, temblor. ¿Causa más probable?',
      opts: ['Rechazo crónico por anticuerpos', 'Nefrotoxicidad aguda por tacrolimus', 'Nefropatía por poliomavirus BK', 'Rechazo agudo celular por subinmunosupresión', 'Nefritis intersticial por claritromicina'],
      ans: 1,
      exp: 'Los macrólidos (claritromicina) inhiben el CYP3A4 y elevan el tacrolimus: vasoconstricción aferente, hiperkalemia y temblor. Se miden niveles y se ajusta la dosis.',
      why: ['El rechazo crónico evoluciona en meses a años y no explica el temblor ni la relación con el macrólido.', '', 'La nefropatía por BK es más lenta, suele aparecer en el primer año y no causa temblor.', 'La claritromicina sube el tacrolimus en lugar de bajarlo, así que un rechazo por subinmunosupresión es improbable.', 'La nefritis intersticial daría leucocituria, exantema o eosinofilia, y no explica el temblor ni la hiperkalemia.'],
      ref: 'KDIGO Trasplante' }),

    q({ id: 'dialisis-08', dif: 2,
      stem: 'En la cirugía de trasplante, minutos después de restablecer el flujo, el riñón se torna cianótico y moteado. ¿Qué ocurrió?',
      opts: ['Rechazo agudo celular por linfocitos T', 'Rechazo hiperagudo por anticuerpos preformados', 'Rechazo humoral agudo por anticuerpos de novo', 'Nefrotoxicidad aguda por tacrolimus', 'Infección del injerto por citomegalovirus del donador'],
      ans: 1,
      exp: 'Anticuerpos preformados (ABO o anti-HLA) activan complemento y trombosis inmediatamente. Se previene con compatibilidad ABO y prueba cruzada negativa. El injerto se pierde.',
      why: ['El rechazo celular agudo aparece en días a meses, no minutos después de la reperfusión.', '', 'El rechazo humoral por anticuerpos de novo aparece en semanas a meses, no en el quirófano.', 'La nefrotoxicidad por tacrolimus es funcional y tarda días; no produce un riñón cianótico al reperfundir.', 'El CMV aparece en los primeros meses por la inmunosupresión, no minutos después de la anastomosis.'],
      ref: 'Harrison 21e' }),

    q({ id: 'dialisis-09', dif: 1,
      stem: 'Para un paciente con ERC terminal y sin contraindicaciones, ¿qué tratamiento ofrece mejor supervivencia y calidad de vida?',
      opts: ['Hemodiálisis en centro', 'Trasplante renal', 'Diálisis peritoneal', 'Hemodiálisis domiciliaria', 'Tratamiento conservador'],
      ans: 1,
      exp: 'El trasplante reduce la mortalidad frente a permanecer en diálisis en lista de espera, y mejora la calidad de vida. Mejor aún si es anticipado y de donador vivo.',
      why: ['La hemodiálisis en centro mantiene con vida, pero su supervivencia es inferior a la del trasplante.', '', 'La diálisis peritoneal tiene supervivencia similar a la hemodiálisis, y ambas son inferiores al trasplante.', 'La hemodiálisis domiciliaria da más flexibilidad, pero no iguala la supervivencia ni la calidad de vida del trasplante.', 'El manejo conservador es para quien no desea o no se beneficia de la diálisis, como adultos mayores muy frágiles.'],
      ref: 'KDIGO 2024' }),

    q({ id: 'dialisis-10', dif: 2,
      stem: 'Paciente en hemodiálisis por 12 años presenta parestesias en ambas manos de predominio nocturno. ¿Causa asociada a la diálisis?',
      opts: ['Neuropatía por déficit de vitamina B12', 'Amiloidosis por β2-microglobulina', 'Polineuropatía urémica sensitiva', 'Hipotiroidismo primario', 'Hiperparatiroidismo secundario'],
      ans: 1,
      exp: 'La β2-microglobulina no se elimina bien con la diálisis y, tras años de tratamiento, se deposita como amiloide en articulaciones y en el túnel del carpo: parestesias nocturnas en las manos por síndrome del túnel del carpo.',
      why: ['El déficit de B12 da neuropatía simétrica de predominio en pies y ataxia, no un túnel del carpo nocturno.', '', 'La polineuropatía urémica empieza en los pies, en forma distal y simétrica, y mejora con diálisis adecuada.', 'El hipotiroidismo puede causar túnel del carpo, pero no es la causa ligada a 12 años de diálisis.', 'El hiperparatiroidismo secundario causa osteodistrofia y prurito, no compresión del nervio mediano en el carpo.'],
      ref: 'Harrison 21e' }),

    q({ id: 'dialisis-11', dif: 2,
      stem: 'Hombre de 58 años con ERC G5 (TFG 8) que aún no se dializa. Tiene dolor torácico que mejora al inclinarse hacia adelante, frote pericárdico y BUN de 160 mg/dL. Ecocardiograma: derrame pericárdico leve sin taponamiento. ¿Tratamiento?',
      opts: ['Ibuprofeno y colchicina por 3 meses', 'Iniciar hemodiálisis sin heparina', 'Pericardiocentesis guiada por eco', 'Prednisona oral a 1 mg/kg/día', 'Vancomicina y ceftriaxona IV empíricas'],
      ans: 1,
      exp: 'La pericarditis urémica es indicación de diálisis (la “U” de AEIOU) y suele mejorar en 1–2 semanas de diálisis intensiva. Se evita o minimiza la heparina por el riesgo de pericarditis hemorrágica y taponamiento. La pericardiocentesis se reserva para el taponamiento.',
      why: ['Es el tratamiento de la pericarditis viral; no corrige la uremia y los AINE dañan la función renal residual.', '', 'La pericardiocentesis se reserva para el taponamiento; este derrame es leve y sin compromiso hemodinámico.', 'Los esteroides no tratan la causa urémica y se reservan para la pericarditis autoinmune o refractaria.', 'Con BUN de 160 en ERC G5 sin diálisis el cuadro es urémico; la pericarditis purulenta es rara y se ve séptica.'],
      ref: 'KDIGO 2024 · Harrison 21e' }),

    q({ id: 'dialisis-12', dif: 2,
      stem: 'Mujer de 71 años con DM2, a quien hace 3 semanas le hicieron una fístula braquiocefálica. Refiere que la mano izquierda se pone fría, pálida y dolorosa durante la hemodiálisis, con parestesias. El frémito de la fístula es intenso y el pulso radial débil. ¿Diagnóstico?',
      opts: ['Trombosis de la fístula', 'Síndrome de robo arterial', 'Túnel del carpo por β2-microglobulina', 'Estenosis venosa central', 'Infección de la fístula'],
      ans: 1,
      exp: 'La fístula “roba” flujo arterial a la mano: síndrome de robo con isquemia distal, peor durante la diálisis. Es más común en diabéticos, adultos mayores y fístulas proximales (braquiales). Se valora por cirugía vascular; los casos graves requieren corregir el acceso.',
      why: ['En la trombosis desaparecen el frémito y el soplo; aquí el frémito es intenso.', '', 'Aparece tras años de diálisis, no a las 3 semanas, y no da mano fría ni pálida.', 'Da edema de todo el brazo y circulación colateral, no isquemia de la mano.', 'La infección daría eritema, calor, dolor local o fiebre, no isquemia de la mano durante la sesión.'],
      ref: 'KDOQI Vascular Access 2019' }),

    q({ id: 'dialisis-13', dif: 2,
      stem: 'Hombre de 63 años en hemodiálisis por catéter yugular tunelizado. Al conectarse presenta fiebre de 39 °C y escalofríos, sin otro foco. PA 118/70. ¿Conducta inicial?',
      opts: ['Amoxicilina oral y continuar la sesión', 'Hemocultivos y vancomicina IV empírica', 'Hemocultivos y esperar el resultado', 'Hemocultivos y fluconazol IV empírico', 'Retirar de inmediato el catéter tunelizado'],
      ans: 1,
      exp: 'Fiebre o escalofríos al iniciar la sesión en un paciente con catéter = bacteriemia relacionada con catéter hasta demostrar lo contrario; el germen más común es S. aureus (incluido el resistente a meticilina). Se toman hemocultivos del catéter y periféricos, se inicia vancomicina IV y se agrega cobertura para gramnegativos según la gravedad. Se retira el catéter si hay sepsis grave, infección del túnel, S. aureus, Pseudomonas u hongos, o bacteriemia persistente.',
      why: ['Un antibiótico oral es insuficiente ante una posible bacteriemia por S. aureus en un paciente con catéter.', '', 'Retrasar el antibiótico en una bacteriemia probable aumenta la mortalidad; se inicia en cuanto se toman los cultivos.', 'Los hongos no son la causa más probable; el germen principal es S. aureus, incluido el resistente a meticilina.', 'Con el paciente estable y sin infección del túnel, la retirada no es el primer paso; sin antibiótico no basta.'],
      ref: 'IDSA 2009 infección por catéter · KDOQI 2019' }),

    q({ id: 'dialisis-14', dif: 3,
      stem: 'Hombre con trasplante renal hace 8 meses, en tacrolimus, micofenolato y prednisona. La creatinina sube de 1.3 a 2.0 mg/dL. Niveles de tacrolimus en rango. PCR de virus BK en plasma alta; la biopsia muestra inclusiones virales en los túbulos, sin rechazo. ¿Conducta?',
      opts: ['Pulsos de metilprednisolona', 'Reducir la inmunosupresión', 'Aumentar la dosis de tacrolimus', 'Agregar timoglobulina', 'Valganciclovir oral'],
      ans: 1,
      exp: 'La nefropatía por poliomavirus BK aparece por exceso de inmunosupresión, típicamente en el primer año. No hay antiviral eficaz: se reduce la inmunosupresión (sobre todo el antimetabolito) y se vigilan la viremia y la creatinina, con cuidado de no provocar rechazo.',
      why: ['Los pulsos son el tratamiento del rechazo celular agudo; aquí no hay rechazo y empeorarían la infección por BK.', '', 'Subir el tacrolimus aumenta la inmunosupresión y con ello la replicación del poliomavirus BK.', 'La timoglobulina trata el rechazo grave; una inmunosupresión más intensa agravaría la nefropatía por BK.', 'El valganciclovir trata y previene el CMV; no tiene actividad útil contra el poliomavirus BK.'],
      ref: 'KDIGO Trasplante · AST IDCOP 2019' }),

    q({ id: 'dialisis-15', dif: 2,
      stem: 'Mujer de 45 años con ERC G5 por nefropatía diabética que ya necesita diálisis por síntomas urémicos; está en lista de espera de trasplante, sin donador vivo. Trabaja de tiempo completo, vive a 2 h del centro de hemodiálisis, orina 1 L/día, no tiene cirugías abdominales y tiene buena destreza. ¿Qué modalidad conviene más?',
      opts: ['Hemodiálisis en centro 3 veces por semana', 'Diálisis peritoneal en domicilio', 'Manejo conservador sin diálisis', 'Hemodiálisis por catéter femoral', 'Esperar el trasplante sin diálisis'],
      ans: 1,
      exp: 'La diálisis peritoneal se hace en casa (manual o con cicladora nocturna), conserva mejor la función renal residual y da más independencia. Es ideal con abdomen sin cirugías, autocuidado y lejanía del centro. Contraindicaciones: abdomen hostil, hernias no reparables o falta de autocuidado.',
      why: ['Es posible, pero los traslados y horarios chocan con su trabajo, y pierde antes la función renal residual.', '', 'No es apropiado en una paciente joven, con síntomas urémicos y candidata a trasplante.', 'El catéter femoral es temporal, tiene alto riesgo de infección y no sirve para diálisis crónica.', 'Ya tiene síntomas urémicos: necesita diálisis mientras llega el injerto.'],
      ref: 'KDIGO 2024 · ISPD' }),
    { topic: 'dialisis', subj: 'nefro', id: 'dialisis-16', dif: 2, stem: 'Hombre de 59 años con ERC G5 en hemodiálisis 3 veces por semana por fístula. Llegó con 4.2 kg por encima de su peso seco y se programó retirarlos en una sola sesión de 3 h. A las 2 h presenta mareo, náusea y calambres en las piernas; PA 82/50 mmHg (152/88 mmHg al inicio), FC 108 lpm, afebril, sin dolor torácico. ¿Qué mecanismo explica este cuadro?', opts: ['Retiro de agua más rápido que el rellenado del plasma', 'Gradiente de urea entre plasma y cerebro que produce edema cerebral', 'Activación del complemento por la membrana del dializador', 'Pirógenos por contaminación del agua del dializado', 'Isquemia miocárdica que deprime la contractilidad'], ans: 0,
      exp: 'La hipotensión intradiálisis es la complicación más común de la hemodiálisis. La ultrafiltración retira agua del plasma y el agua del intersticio tarda en regresar al vaso: si se retira más rápido que ese rellenado, cae el volumen circulante. Quitar 4.2 kg en solo 3 h lo favorece. Se trata con Trendelenburg, bajar o detener la ultrafiltración y bolo de solución salina.', why: ['', 'El síndrome de desequilibrio da cefalea, vómito o convulsiones en las primeras sesiones con urea muy alta, no hipotensión en un paciente crónico.', 'La reacción a la membrana aparece en los primeros minutos con urticaria, disnea o broncoespasmo, no a las 2 h con calambres.', 'La contaminación del agua o del circuito produce fiebre y escalofríos durante la sesión; este paciente está afebril.', 'Sin dolor torácico, la isquemia es poco probable; el exceso de ultrafiltración es la causa habitual de hipotensión intradiálisis.'], ref: 'Harrison 21e' },
    { topic: 'dialisis', subj: 'nefro', id: 'dialisis-17', dif: 3, stem: 'Mujer de 38 años con trasplante renal de donador fallecido hace 4 meses, en tacrolimus, micofenolato y prednisona. Reconoce haber olvidado varias dosis el último mes. Asintomática, afebril, PA 146/90 mmHg. La Cr sube de 1.1 a 1.9 mg/dL en 2 semanas. Nivel de tacrolimus por debajo del rango, PCR de virus BK en plasma negativa, EGO sin leucocituria y ultrasonido Doppler del injerto sin hidronefrosis y con flujo arterial normal. ¿Cuál es el siguiente paso?', opts: ['Suspender el tacrolimus por nefrotoxicidad', 'Reducir la inmunosupresión por nefropatía por BK', 'Iniciar valganciclovir empírico contra citomegalovirus', 'Gammagrama renal para valorar la perfusión del injerto', 'Biopsia percutánea del injerto renal'], ans: 4,
      exp: 'Creatinina en ascenso a los meses del trasplante, con mala adherencia y tacrolimus bajo, sugiere rechazo agudo. Antes se descartan obstrucción y problema vascular (Doppler), toxicidad por tacrolimus (nivel) y virus BK (PCR). Con todo eso normal, la biopsia del injerto confirma el rechazo y distingue el celular del humoral, que se tratan distinto.', why: ['El nivel de tacrolimus está bajo el rango, lo opuesto a la toxicidad; suspenderlo aumentaría aún más el riesgo de rechazo.', 'La PCR de BK negativa en plasma hace muy improbable la nefropatía por BK; bajar la inmunosupresión ante un probable rechazo dañaría más el injerto.', 'No hay fiebre, leucopenia ni diarrea que sugieran citomegalovirus, y el antiviral no explica ni trata el ascenso de creatinina.', 'El Doppler ya mostró flujo normal; un gammagrama no distingue el tipo de rechazo ni sustituye a la histología.', ''], ref: 'KDIGO 2009 trasplante renal' },
    { topic: 'dialisis', subj: 'nefro', id: 'dialisis-18', dif: 3, stem: 'Hombre de 56 años con trasplante renal hace 9 años, en azatioprina, tacrolimus y prednisona, con función estable. Hace 3 semanas su médico inició alopurinol por gota tofácea. Ahora tiene fiebre de 38.5 °C, úlceras orales y fatiga. Hb 8.1 g/dL, leucocitos 1,200/µL, neutrófilos 400/µL, plaquetas 52,000/µL. Cr 1.3 mg/dL, igual a su basal. Nivel de tacrolimus en rango. ¿Cuál es la causa más probable de la pancitopenia?', opts: ['Infección por citomegalovirus con supresión medular', 'Toxicidad por tacrolimus por interacción farmacológica', 'Acumulación de azatioprina por inhibición de la xantina oxidasa', 'Enfermedad linfoproliferativa postrasplante con infiltración medular', 'Anemia aplásica por reacción idiosincrática al alopurinol'], ans: 2,
      exp: 'La xantina oxidasa inactiva la 6-mercaptopurina, metabolito de la azatioprina. El alopurinol y el febuxostat la inhiben, los metabolitos activos se acumulan y causan mielosupresión grave: neutropenia febril y pancitopenia semanas después de iniciar el inhibidor. Si se necesita alopurinol, se reduce mucho la azatioprina o se cambia a micofenolato.', why: ['El citomegalovirus puede dar leucopenia, pero no explica una pancitopenia profunda que coincide con el inicio de alopurinol.', 'El nivel de tacrolimus está en rango y su toxicidad es renal, con hiperkalemia y temblor, no mielosupresión.', '', 'La enfermedad linfoproliferativa se asocia al virus de Epstein-Barr y da adenopatías o masas; no aparece semanas después de un fármaco nuevo.', 'La reacción idiosincrática grave al alopurinol es cutánea, como DRESS o Stevens-Johnson; aquí lo decisivo es la interacción con azatioprina.'], ref: 'Harrison 21e · KDIGO 2009 trasplante renal' },
    { topic: 'dialisis', subj: 'nefro', id: 'dialisis-19', dif: 3, stem: 'Mujer de 78 años con ERC G4 (TFG 22 mL/min/1.73 m²) y fibrilación auricular, en digoxina 0.25 mg/día. Tiene 3 días con náusea, vómito y visión amarilla. FC 42 lpm, PA 100/60 mmHg. ECG: bloqueo AV de segundo grado con extrasístoles ventriculares frecuentes. K 6.1 mEq/L, digoxina sérica 4.2 ng/mL, pH 7.33. ¿Cuál es el tratamiento indicado?', opts: ['Hemodiálisis urgente para retirar la digoxina', 'Anticuerpos Fab antidigoxina por vía intravenosa', 'Gluconato de calcio IV en bolo y suspender la digoxina', 'Carbón activado en dosis múltiples como medida única', 'Marcapasos transcutáneo como tratamiento definitivo'], ans: 1,
      exp: 'Náusea, visión amarilla, bradiarritmia con ectopia ventricular, hiperkalemia y digoxina alta en una paciente con ERC son toxicidad digitálica grave. Aunque parezca cumplir la E y la I de AEIOU, la digoxina no se dializa: tiene un gran volumen de distribución y se une a los tejidos. El tratamiento son los fragmentos Fab antidigoxina, que además corrigen el potasio.', why: ['La digoxina tiene un volumen de distribución enorme y se une a los tejidos, por lo que la hemodiálisis apenas la retira.', '', 'El calcio no revierte la toxicidad digitálica; la hiperkalemia de la intoxicación digitálica se corrige con el antídoto.', 'El carbón activado sirve en ingestión reciente, pero no basta ante arritmias graves e hiperkalemia por toxicidad digitálica.', 'El marcapasos es un puente si no hay antídoto, pero no trata la intoxicación ni la ectopia ventricular que la acompaña.'], ref: 'Harrison 21e · EXTRIP' },
    { topic: 'dialisis', subj: 'nefro', id: 'dialisis-20', dif: 3, stem: 'Mujer de 52 años en hemodiálisis 3 veces por semana desde hace 2 años por catéter; a menudo acorta las sesiones por calambres. Desde hace 5 días refiere dolor pleurítico en el pecho que cede al sentarse inclinada, y se ausculta roce pericárdico. PA 136/82 mmHg, FC 92 lpm, sin pulso paradójico. Ecocardiografía: poco líquido pericárdico, sin colapso de cavidades. BUN prediálisis 118 mg/dL, Kt/V 0.9. ¿Cuál es el manejo indicado?', opts: ['Ibuprofeno con colchicina, sin cambiar el esquema de diálisis', 'Hemodiálisis intensificada a diario, sin heparina', 'Pericardiocentesis urgente guiada por ecocardiograma', 'Prednisona oral, sin cambiar el esquema de diálisis', 'Ventana pericárdica quirúrgica programada'], ans: 1,
      exp: 'Pericarditis en quien ya se dializa, con Kt/V de 0.9 (mínimo 1.2 por sesión) y sesiones acortadas, significa diálisis insuficiente. Se trata intensificando la hemodiálisis, a diario durante varios días, sin heparina para no provocar hemopericardio. Sin taponamiento no se drena.', why: ['Los AINE tratan la pericarditis viral, pero esta se debe a diálisis insuficiente y no mejorará sin aumentar la dosis de diálisis.', '', 'La pericardiocentesis se reserva para el taponamiento; aquí el derrame es pequeño, sin pulso paradójico ni compromiso hemodinámico.', 'Los esteroides no corrigen la uremia que causa la pericarditis y aumentan el riesgo de infección en un paciente con catéter.', 'La ventana pericárdica se considera en derrames grandes recurrentes o que no responden a la diálisis intensiva, no como primer paso.'], ref: 'Harrison 21e · KDOQI 2015' },
    { topic: 'dialisis', subj: 'nefro', id: 'dialisis-21', dif: 2, stem: 'Mujer de 29 años con trasplante renal de donador vivo hace 2 años, en tacrolimus, micofenolato y prednisona. Cr estable de 1.1 mg/dL, PA 124/78 mmHg, sin proteinuria ni episodios de rechazo. Desea embarazarse en los próximos meses y acude a consejería. ¿Qué ajuste de la inmunosupresión es el indicado antes de la concepción?', opts: ['Suspender toda la inmunosupresión durante el embarazo', 'Cambiar el tacrolimus por sirolimus y mantener micofenolato', 'Mantener el esquema actual sin cambios', 'Suspender la prednisona y mantener tacrolimus con micofenolato', 'Cambiar el micofenolato por azatioprina antes de concebir'], ans: 4,
      exp: 'El micofenolato es teratogénico (pérdida gestacional, microtia, labio y paladar hendido), por lo que se cambia por azatioprina al menos 6 semanas antes de concebir. Tacrolimus y prednisona se mantienen con vigilancia de niveles. Esta paciente cumple las condiciones para embarazarse: más de 1 año del trasplante, función estable, sin proteinuria ni rechazo reciente.', why: ['Suspender la inmunosupresión provoca rechazo y pérdida del injerto; el embarazo se lleva con fármacos compatibles, no sin ellos.', 'El sirolimus no se recomienda en el embarazo, y mantener el micofenolato conserva el riesgo de malformaciones.', 'El micofenolato es teratogénico: causa aborto y malformaciones de oído, labio y paladar; debe retirarse antes de concebir.', 'La prednisona en dosis bajas es compatible con el embarazo; el fármaco que debe retirarse es el micofenolato.', ''], ref: 'KDIGO 2009 trasplante renal' },
    { topic: 'dialisis', subj: 'nefro', id: 'dialisis-22', dif: 2, stem: 'Hombre de 47 años con trasplante renal hace 8 meses; el donador era seropositivo para CMV y el receptor seronegativo. Recibió valganciclovir profiláctico por 6 meses, que terminó hace 6 semanas. Tiene 1 semana con fiebre de 38.6 °C, fatiga y diarrea. Leucocitos 2,300/µL, plaquetas 98,000/µL, ALT 145 U/L. Cr 1.4 mg/dL (basal 1.3). Nivel de tacrolimus en rango. ¿Cuál es el diagnóstico más probable?', opts: ['Rechazo agudo celular del injerto', 'Toxicidad digestiva y medular por micofenolato', 'Enfermedad por citomegalovirus', 'Enfermedad linfoproliferativa postrasplante', 'Nefropatía por virus BK'], ans: 2,
      exp: 'Fiebre, leucopenia, trombocitopenia, diarrea y transaminasas altas en el primer año del trasplante son enfermedad por CMV. El receptor seronegativo de un donador seropositivo (D+/R−) tiene el mayor riesgo, y la enfermedad suele aparecer al terminar la profilaxis. Se confirma con PCR de CMV en plasma y se trata con valganciclovir o ganciclovir IV ajustados a la función renal.', why: ['El rechazo agudo se manifiesta por creatinina en ascenso, sin leucopenia, diarrea ni hepatitis; aquí la creatinina apenas cambió y el tacrolimus está en rango.', 'El micofenolato da diarrea y leucopenia, pero no fiebre ni hepatitis, y el cuadro coincide con el fin de la profilaxis.', '', 'La enfermedad linfoproliferativa se asocia al virus de Epstein-Barr y da adenopatías o masas, no este cuadro agudo tras la profilaxis.', 'El virus BK causa nefropatía con creatinina en ascenso, sin fiebre, leucopenia, diarrea ni hepatitis.'], ref: 'KDIGO 2009 trasplante renal · AST IDCOP 2019' }
  ]
};
