// Tema 7 · Síndrome nefrótico y nefrítico, glomerulonefritis (Nefrología, semanas 3–4)
const T = { topic: 'glomerulo', subj: 'nefro' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    glomerulo: {
      hook: 'Primero decide el patrón (nefrótico o nefrítico); luego la edad, el complemento y dónde están los depósitos te dan el nombre.',
      anim: 'glomerulo',
      compare: ['nefrotico-nefritico'],
      nn: [['nephrotic-syndrome', 'Nephrotic Syndrome'], ['nephritic-syndrome', 'Nephritic Syndrome']],
      yt: 'nephrotic nephritic syndrome',
      video: [
        { ch: 'Dos patrones', sc: [
          { v: { k: 'title', t: 'Síndrome nefrótico y nefrítico', s: 'Tema 7 · Nefrología' },
            say: 'Bienvenido a la guardia. Hoy vas a aprender a distinguir el síndrome nefrótico del nefrítico, y a ponerle nombre a la glomerulopatía con tres pistas: la edad, el complemento y el lugar donde están los depósitos. Es de los temas que más preguntan.' },
          { v: { k: 'anim', id: 'glomerulo', step: 0 },
            say: 'Primero, la barrera de filtración. La sangre del capilar cruza tres capas: el endotelio con poros, la membrana basal y los pedicelos de los podocitos. Pasan el agua y las moléculas pequeñas. La albúmina y los eritrocitos se quedan en la sangre.' },
          { v: { k: 'anim', id: 'glomerulo', step: 1 },
            say: 'Si el daño está en el podocito, los pedicelos se fusionan y la barrera pierde su carga negativa. La albúmina se fuga en grandes cantidades, sin inflamación. Ese es el patrón nefrótico. En cambio, si el glomérulo se inflama, se rompen los capilares y se escapan eritrocitos: es el patrón nefrítico.' },
          { v: { k: 'vs', cmp: 'nefrotico-nefritico', rows: [1, 2, 5] },
            say: 'Compáralos así. El nefrótico tiene proteinuria mayor de tres punto cinco gramos al día y cuerpos ovales grasos en la orina. El nefrítico tiene menos proteína, pero trae eritrocitos dismórficos, cilindros eritrocitarios, hipertensión, oliguria y elevación de la creatinina.' }
        ] },
        { ch: 'Nefrótico: quién y por qué', sc: [
          { v: { k: 'mech', t: 'Nefrótico: del filtro roto al edema',
              nodes: [{ id: 'pod', l: 'Podocito', ic: 'cell', st: 'bad', at: [0, 0] }, { id: 'prot', l: 'Prot. >3.5 g', ic: 'kidney', st: 'up', at: [1, 0] },
                { id: 'alb', l: 'Albúmina <3', ic: 'vessel', st: 'down', at: [2, 0] }, { id: 'ede', l: 'Edema', ic: 'fluid', st: 'bad', at: [2, 1] },
                { id: 'na', l: 'Retiene sodio', ic: 'na', st: 'up', at: [2, 2] }, { id: 'liv', l: 'Lipoproteínas', ic: 'liver', st: 'up', at: [1, 1] },
                { id: 'lipu', l: 'Lipiduria', ic: 'fat', at: [0, 1] }],
              links: [['pod', 'prot'], ['prot', 'alb'], ['alb', 'ede'], ['na', 'ede'], ['alb', 'liv'], ['liv', 'lipu']],
              beats: ['pod', 'prot', 'alb', 'ede', 'na', 'liv', 'lipu'] },
            say: 'Ahora sigue la cadena completa del nefrótico, desde el podocito dañado. Por el filtro roto se escapa la albúmina: más de tres punto cinco gramos al día en la orina. Tanta pérdida vacía la sangre, y la albúmina baja de tres gramos por decilitro. Sin albúmina, la sangre ya no retiene el agua dentro de los vasos y el agua se sale a los tejidos: edema. Además, el riñón retiene sodio y agua, y el edema crece. El hígado intenta reponer la albúmina y de paso fabrica más lipoproteínas: hiperlipidemia. Esas grasas se filtran y salen en la orina como cuerpos ovales grasos, con imagen en cruz de Malta.' },
          { v: { k: 'list', t: 'Nefrótico según el paciente', items: ['Niño: cambios mínimos', 'Adulto: membranosa o GEFS', 'Diabético: nefropatía diabética', 'Mieloma o inflamación crónica: amiloidosis', 'VIH: GEFS colapsante · Hodgkin: cambios mínimos'] },
            say: 'Ahora fíjate en la edad y el contexto. En el niño, piensa en cambios mínimos. En el adulto, en nefropatía membranosa o en glomeruloesclerosis focal y segmentaria. La causa secundaria más común es la diabetes. Con mieloma o inflamación crónica, amiloidosis. Con VIH, la variante colapsante. Y con linfoma de Hodgkin, otra vez cambios mínimos.' },
          { v: { k: 'anim', id: 'glomerulo', step: 2 },
            say: 'En la nefropatía membranosa los inmunocomplejos se depositan del lado del podocito, debajo del epitelio, y forman espigas. En la forma primaria, el anticuerpo contra el receptor de fosfolipasa A2 es positivo en la mayoría. Si sale negativo en un adulto mayor, busca un cáncer sólido.' },
          { v: { k: 'mech', t: 'Nefrótico: por qué se complica',
              nodes: [{ id: 'fuga', l: 'Fuga proteica', ic: 'kidney', st: 'bad', at: [0, 1] }, { id: 'at3', l: 'Antitrombina', ic: 'enzyme', st: 'down', at: [1, 0] },
                { id: 'tvr', l: 'Trombosis', ic: 'clot', st: 'bad', at: [2, 0] }, { id: 'igg', l: 'IgG', ic: 'antibody', st: 'down', at: [1, 1] },
                { id: 'neu', l: 'Neumococo', ic: 'bacteria', st: 'bad', at: [2, 1] }, { id: 'lip', l: 'Lípidos altos', ic: 'fat', st: 'up', at: [1, 2] },
                { id: 'ate', l: 'Aterosclerosis', ic: 'plaque', st: 'bad', at: [2, 2] }],
              links: [['fuga', 'at3'], ['at3', 'tvr'], ['fuga', 'igg'], ['igg', 'neu'], ['fuga', 'lip'], ['lip', 'ate']],
              beats: ['fuga', ['at3', 'tvr'], ['igg', 'neu'], ['lip', 'ate']] },
            say: 'El nefrótico también se complica. Pierde antitrombina tres por la orina y se vuelve protrombótico: la clásica es la trombosis de la vena renal en la membranosa. Pierde inmunoglobulinas, y el niño puede hacer peritonitis por neumococo. Y el colesterol alto, mantenido por meses, acelera la aterosclerosis.' },
          { v: { k: 'quiz', q: 'Niño de 5 años: edema, proteinuria 4 g/día, PA y C3 normales, sin hematuria. ¿Qué haces?', opts: ['Biopsia antes de tratar', 'Prednisona sin biopsia'], a: 1 },
            say: 'Pausa. Un niño de cinco años con edema, proteinuria de cuatro gramos al día, presión y complemento normales y sin hematuria. ¿Qué haces?',
            exp: 'Prednisona sin biopsia. Un nefrótico puro en un niño es cambios mínimos hasta demostrar lo contrario, y casi todos responden. Solo se biopsia si no responde o si hay datos atípicos.' }
        ] },
        { ch: 'Nefrítico: el reloj y el complemento', sc: [
          { v: { k: 'vs', a: 'Postinfecciosa', b: 'IgA', rows: [['Inicio', '1–3 semanas tras faringitis', '1–2 días tras la infección'], ['C3', 'Bajo (normaliza en 6–8 sem)', 'Normal'], ['Depósito', 'Subepitelial: jorobas', 'Mesangial de IgA'], ['Paciente', 'Niño', 'Adulto joven']] },
            say: 'En el nefrítico, el reloj es tu mejor pista. Si la orina oscura aparece de una a tres semanas después de una faringitis, con complemento C3 bajo, es la glomerulonefritis postestreptocócica. Si aparece uno o dos días después de una infección respiratoria, con C3 normal, es la nefropatía por IgA. El reloj tiene lógica: en la postestreptocócica, el cuerpo tarda semanas en fabricar anticuerpos nuevos contra el estreptococo. En la IgA, la infección de la mucosa dispara de inmediato una IgA defectuosa que ya existía.' },
          { v: { k: 'anim', id: 'glomerulo', step: 4 },
            say: 'En la nefropatía por IgA los depósitos quedan en el mesangio, entre los capilares. Es la glomerulonefritis primaria más común del mundo. Da brotes de hematuria macroscópica, y su pronóstico depende de la proteinuria, la presión arterial y la función renal.' },
          { v: { k: 'anim', id: 'glomerulo', step: 3 },
            say: 'Cuando los depósitos están del lado de la sangre, debajo del endotelio, activan el complemento y atraen neutrófilos. Hay mucha inflamación. Es el patrón del lupus, sobre todo la clase cuatro, con C3 y C4 bajos y anti DNA de doble cadena alto. También es el de la membranoproliferativa.' },
          { v: { k: 'predict', q: 'La postestreptocócica deja jorobas del lado del podocito, como la membranosa. ¿Por qué es nefrítica?', opts: ['Inflama todo el glomérulo', 'Sus jorobas son de IgA', 'Solo daña al podocito'], a: 0,
              then: { k: 'mech', t: 'Postestreptocócica: la excepción',
                nodes: [{ id: 'str', l: 'Estreptococo', ic: 'bacteria', at: [0, 0] }, { id: 'c3', l: 'C3 se gasta', ic: 'enzyme', st: 'down', at: [1, 0] },
                  { id: 'neu', l: 'Neutrófilos', ic: 'immune', st: 'up', at: [2, 0] }, { id: 'hem', l: 'Hematuria', ic: 'rbc', st: 'bad', at: [2, 1] },
                  { id: 'tfg', l: 'Filtra menos', ic: 'kidney', st: 'down', at: [1, 1] }, { id: 'hta', l: 'Edema e HTA', ic: 'na', st: 'up', at: [0, 1] }],
                links: [['str', 'c3'], ['c3', 'neu'], ['neu', 'hem'], ['neu', 'tfg'], ['tfg', 'hta']],
                beats: ['str', 'c3', ['neu', 'hem'], ['tfg', 'hta']] } },
            say: 'Predice. La postestreptocócica deja jorobas del lado del podocito, igual que la membranosa. Entonces, ¿por qué da un síndrome nefrítico?',
            exp: 'Porque inflama todo el glomérulo: es la gran excepción a la regla de los depósitos. El antígeno del estreptococo activa el complemento en todo el glomérulo, y por eso el C3 baja. Llegan neutrófilos que llenan y rompen los capilares, y salen eritrocitos: la orina se pone oscura. El glomérulo inflamado filtra menos y retiene sodio y agua: edema e hipertensión.' },
          { v: { k: 'mnemo', t: 'Complemento bajo: “PoLiMeroS”', d: 'Postinfecciosa · Lupus · Membranoproliferativa (y crioglobulinemia). IgA, anti-MBG y ANCA: complemento normal.' },
            say: 'Para el complemento bajo, recuerda PoLiMeroS: postinfecciosa, lupus y membranoproliferativa, incluida la crioglobulinemia por hepatitis C. La nefropatía por IgA, la enfermedad por anticuerpos contra la membrana basal y las vasculitis por anticuerpos contra el citoplasma del neutrófilo, los ANCA, tienen complemento normal.' },
          { v: { k: 'quiz', q: 'Hematuria macroscópica 2 días después de una gripe. PA normal, C3 normal. ¿Diagnóstico?', opts: ['GN postestreptocócica', 'Nefropatía por IgA', 'Nefritis lúpica'], a: 1 },
            say: 'Pausa. Un joven tiene hematuria macroscópica dos días después de una gripe, con presión y complemento normales. ¿Cuál es el diagnóstico?',
            exp: 'Nefropatía por IgA. La hematuria aparece casi junto con la infección y el C3 es normal. La postestreptocócica tarda semanas y baja el C3, y el lupus baja C3 y C4.' }
        ] },
        { ch: 'Urgencia: GN rápidamente progresiva', sc: [
          { v: { k: 'case', t: 'Llega a urgencias', p: { name: 'Daniel', age: 26, sex: 'H', skin: '#E0A27A', hair: '#5A3A22', gown: '#B48CFF' }, text: 'Una semana de hemoptisis y orina oscura. Cr 4.6 mg/dL (normal hace 1 mes). Cilindros eritrocitarios. Infiltrados alveolares bilaterales.', vit: { FC: '108', PA: '158/96', SpO2: '91%' } },
            say: 'Ahora conoce a Daniel, de veintiséis años y fumador. Lleva una semana con tos con sangre y orina oscura. Su creatinina subió a cuatro punto seis en un mes, tiene cilindros eritrocitarios e infiltrados alveolares en ambos pulmones. Esto es un síndrome pulmón riñón, y es una urgencia.' },
          { v: { k: 'list', t: 'GN rápidamente progresiva: 3 tipos', items: ['I · Anti-MBG, IF lineal: Goodpasture', 'II · Inmunocomplejos, IF granular: LES, IgA', 'III · Pauciinmune, sin depósitos: ANCA'] },
            say: 'La glomerulonefritis rápidamente progresiva pierde función en días o semanas, y la biopsia muestra semilunas. Hay tres tipos según la inmunofluorescencia. Tipo uno: anticuerpos contra la membrana basal, con depósito lineal. Tipo dos: inmunocomplejos, con patrón granular, como el lupus o la IgA. Tipo tres: pauciinmune, sin depósitos, por vasculitis ANCA.' },
          { v: { k: 'anim', id: 'glomerulo', step: 5 },
            say: 'En la enfermedad de Goodpasture, los anticuerpos atacan el colágeno tipo cuatro de la membrana basal. Se pegan en forma lineal a lo largo de todo el glomérulo, y también en el alveolo. Por eso Daniel sangra por el pulmón y pierde el riñón al mismo tiempo.' },
          { v: { k: 'predict', q: 'Daniel: anti-MBG con el riñón muy inflamado. ¿Cómo esperas su C3?', opts: ['Bajo', 'Normal', 'Alto'], a: 1,
              then: { k: 'mech', t: 'Por qué el C3 baja o no baja',
                nodes: [{ id: 'mbg', l: 'Anti-MBG', ic: 'antibody', at: [0, 0] }, { id: 'peg', l: 'Pegado a MBG', ic: 'kidney', at: [1, 0] },
                  { id: 'nor', l: 'C3 normal', ic: 'gauge', st: 'ok', at: [2, 0] }, { id: 'ic', l: 'Inmunocomplejo', ic: 'antibody', at: [0, 1] },
                  { id: 'gas', l: 'Gasta C3', ic: 'enzyme', at: [1, 1] }, { id: 'baj', l: 'C3 bajo', ic: 'gauge', st: 'down', at: [2, 1] }],
                links: [['mbg', 'peg'], ['peg', 'nor'], ['ic', 'gas'], ['gas', 'baj']],
                beats: ['mbg', 'peg', 'nor', ['ic', 'gas', 'baj']] } },
            say: 'Predice. Daniel tiene enfermedad anti membrana basal y el riñón muy inflamado. ¿Cómo esperas su complemento C3?',
            exp: 'Normal, aunque el riñón de Daniel esté muy inflamado. Su anticuerpo no viaja en complejos: se pega directo al colágeno de la membrana basal. Como no hay inmunocomplejos circulando, el complemento de la sangre no se gasta y el C3 sale normal. En cambio, la postinfecciosa, el lupus y la membranoproliferativa forman inmunocomplejos que se comen el complemento: por eso su C3 baja.' },
          { v: { k: 'flow', t: 'Síndrome pulmón-riñón', steps: ['Sospecha: hemoptisis + nefrítico', 'Anti-MBG, ANCA y C3 urgentes', 'Pulsos de metilprednisolona ya', 'Anti-MBG: recambio + ciclofosfamida', 'Biopsia urgente; no retrasa el manejo'] },
            say: 'El manejo no espera. Pides de inmediato anticuerpos contra la membrana basal, ANCA y complemento, e inicias pulsos de metilprednisolona. Si es enfermedad anti membrana basal, agregas recambio plasmático y ciclofosfamida. En la vasculitis ANCA, rituximab o ciclofosfamida. La biopsia se hace urgente, pero nunca retrasa el tratamiento.' }
        ] },
        { ch: 'Biopsia y tratamiento', sc: [
          { v: { k: 'list', t: 'Cuándo biopsiar', items: ['Adulto con síndrome nefrótico', 'Todo nefrítico rápidamente progresivo (urgente)', 'LES con proteinuria o sedimento activo', 'Niño con nefrótico atípico o sin respuesta'] },
            say: 'La biopsia renal da el nombre y define el tratamiento. Se hace en el adulto con nefrótico, de forma urgente en todo nefrítico rápidamente progresivo y en el lupus con afección renal. Al niño con nefrótico típico no se le biopsia: recibe prednisona. Y según KDIGO, en la membranosa con anticuerpo positivo y función normal puede omitirse.' },
          { v: { k: 'mech', t: 'Soporte: bajar la presión del glomérulo',
              nodes: [{ id: 'ang', l: 'Angiotensina', ic: 'hormone', st: 'up', at: [0, 0] }, { id: 'efe', l: 'Eferente tensa', ic: 'vessel', at: [1, 0] },
                { id: 'pres', l: 'Presión glom.', ic: 'gauge', st: 'up', at: [2, 0] }, { id: 'prot', l: 'Proteinuria', ic: 'kidney', st: 'bad', at: [2, 1] },
                { id: 'na', l: 'Retiene sodio', ic: 'na', st: 'up', at: [0, 2] }, { id: 'ede', l: 'Edema', ic: 'fluid', st: 'bad', at: [1, 2] }],
              links: [['ang', 'efe'], ['efe', 'pres'], ['pres', 'prot'], ['na', 'ede']],
              beats: ['ang', 'efe', 'pres', 'prot', ['na', 'ede']],
              block: [{ at: 'ang>efe', by: 'IECA o ARA-II', ic: 'pill' }, { at: 'na>ede', by: 'Sal baja + furosemida', ic: 'pill' }] },
            say: 'Todos reciben soporte, y el más importante es frenar a la angiotensina dos dentro del riñón. La angiotensina dos aprieta la arteriola de salida del glomérulo, la eferente. Con la salida apretada, sube la presión dentro del glomérulo. Esa presión empuja más proteína por el filtro dañado y, con los años, lo cicatriza. Aparte, el riñón enfermo retiene sodio y agua, y eso aumenta el edema. Un IECA o un ARA dos afloja la eferente: baja la presión dentro del glomérulo y baja la proteinuria. Para el edema, restringe la sal y usa un diurético de asa. Agrega estatina para los lípidos y, en la membranosa con albúmina muy baja y poco riesgo de sangrado, anticoagulación profiláctica.' },
          { v: { k: 'list', t: 'Tratamiento específico', items: ['Cambios mínimos → prednisona', 'Membranosa → rituximab según riesgo', 'Lúpica III–IV → esteroide + micofenolato', 'ANCA → esteroide + rituximab', 'Postestreptocócica → solo soporte'] },
            say: 'Luego viene el tratamiento específico. Cambios mínimos: prednisona. Membranosa: según el riesgo de progresión, rituximab. Nefritis lúpica clase tres o cuatro: esteroide más micofenolato o ciclofosfamida, sin suspender la hidroxicloroquina. Vasculitis ANCA: esteroide más rituximab o ciclofosfamida. Y la postestreptocócica solo necesita soporte.' },
          { v: { k: 'quiz', q: 'Mujer de 25 años con LES: cilindros eritrocitarios, proteinuria 2.8 g/día, C3 y C4 bajos. ¿Siguiente paso?', opts: ['Biopsia renal ahora', 'Hidroxicloroquina sola', 'Observar seis meses'], a: 0 },
            say: 'Pausa. Una mujer de veinticinco años con lupus tiene cilindros eritrocitarios, proteinuria de dos punto ocho gramos y complemento bajo. ¿Cuál es el siguiente paso?',
            exp: 'Biopsia renal. La clase de nefritis lúpica define el tratamiento: las clases tres y cuatro necesitan inducción con esteroide más micofenolato o ciclofosfamida. La hidroxicloroquina se mantiene, pero no basta.' }
        ] },
        { ch: 'Trampas de examen', sc: [
          { v: { k: 'tip', kind: 'trap', t: 'C3 que sigue bajo 8 semanas después de una “postestreptocócica”: no lo era. Biopsia: membranoproliferativa o glomerulopatía C3.' },
            say: 'Una trampa frecuente. Si el C3 de una supuesta glomerulonefritis postestreptocócica sigue bajo después de ocho semanas, no era postestreptocócica. Piensa en membranoproliferativa o en glomerulopatía C3, y pide biopsia.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Hematuria a los 1–2 días de una infección = IgA (C3 normal). A las 1–3 semanas = postestreptocócica (C3 bajo). Hemoptisis + GNRP: trata antes de la biopsia.' },
            say: 'La perla para el examen: hematuria uno o dos días después de una infección es IgA, con C3 normal. Hematuria una a tres semanas después es postestreptocócica, con C3 bajo. Y la hemoptisis con glomerulonefritis rápidamente progresiva se trata antes de tener la biopsia. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Dos patrones', html: `
<ul>
<li><b>Nefrótico</b>: proteinuria &gt;3.5 g/24 h (cociente proteína/creatinina &gt;3–3.5 g/g), albúmina &lt;3 g/dL, edema, hiperlipidemia y lipiduria (cuerpos ovales grasos con “cruz de Malta”). La lesión está en el podocito o la membrana basal.</li>
<li><b>Nefrítico</b>: hematuria con eritrocitos dismórficos y <b>cilindros eritrocitarios</b>, HTA, oliguria, edema, LRA y proteinuria &lt;3.5 g. Hay inflamación.</li>
<li><b>Complicaciones del nefrótico</b>: trombosis (pérdida de antitrombina III; trombosis de vena renal, sobre todo en membranosa), infecciones (pérdida de IgG; peritonitis por neumococo), hiperlipidemia, LRA, pérdida de proteína transportadora de vitamina D y de TBG.</li>
</ul>` },
        { h: 'Causas de síndrome nefrótico', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Enfermedad</th><th>Pistas</th></tr>
<tr><td><b>Cambios mínimos</b></td><td>La más común en niños. IF negativa, microscopía de luz normal, fusión de pedicelos en microscopía electrónica. Asociada a AINE y linfoma de Hodgkin. Responde a esteroides</td></tr>
<tr><td><b>Nefropatía membranosa</b></td><td>Adultos. Anti-PLA2R positivo en ~70–80% de las primarias. Depósitos subepiteliales con “espigas”. Secundaria a cáncer sólido, LES (clase V), VHB, fármacos. Mayor riesgo de trombosis</td></tr>
<tr><td><b>GEFS</b> (glomeruloesclerosis focal y segmentaria)</td><td>Adultos; frecuente en población afrodescendiente e hispana. Secundaria a VIH (variante colapsante), heroína, obesidad, nefronas reducidas, variantes de APOL1</td></tr>
<tr><td><b>Nefropatía diabética</b></td><td>Causa secundaria más frecuente. Expansión mesangial, nódulos de Kimmelstiel-Wilson. Primer signo: albuminuria</td></tr>
<tr><td><b>Amiloidosis</b></td><td>Mieloma (AL) o inflamación crónica (AA). Rojo Congo con birrefringencia verde manzana. Macroglosia, hepatomegalia, cardiomiopatía</td></tr>
</table></div>` },
        { h: 'Causas de síndrome nefrítico', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Enfermedad</th><th>Pistas</th></tr>
<tr><td><b>GN postinfecciosa</b> (postestreptocócica)</td><td>1–3 semanas después de faringitis o 3–6 después de piodermitis. ASLO o anti-DNasa B, <b>C3 bajo</b>. “Jorobas” subepiteliales. Niños; soporte (diurético, antihipertensivo)</td></tr>
<tr><td><b>Nefropatía por IgA</b></td><td>La GN primaria más común del mundo. Hematuria macroscópica 1–2 días después de una infección respiratoria (sinfaringítica). <b>C3 normal</b>. Depósitos mesangiales de IgA</td></tr>
<tr><td><b>Vasculitis por IgA</b> (Henoch-Schönlein)</td><td>Púrpura palpable en piernas, artralgias, dolor abdominal y nefritis</td></tr>
<tr><td><b>Nefritis lúpica</b></td><td>LES con <b>C3 y C4 bajos</b>, anti-dsDNA alto. Clase IV (difusa) es la más frecuente y grave. Depósitos subendoteliales (“asas de alambre”)</td></tr>
<tr><td><b>Membranoproliferativa</b></td><td>C3 bajo, “doble contorno” de la membrana basal; VHC con crioglobulinemia (C4 bajo, púrpura)</td></tr>
<tr><td><b>GN rápidamente progresiva</b> (semilunas)</td><td>Tipo I anti-MBG (IF lineal; con hemoptisis = Goodpasture). Tipo II por inmunocomplejos (IF granular: LES, IgA, postinfecciosa). Tipo III pauciinmune (ANCA: granulomatosis con poliangeítis c-ANCA/PR3; poliangeítis microscópica p-ANCA/MPO; EGPA con asma y eosinofilia)</td></tr>
</table></div>` },
        { h: 'Complemento y depósitos', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Complemento bajo</th><th>Complemento normal</th></tr>
<tr><td>Postinfecciosa (C3), lúpica (C3 y C4), membranoproliferativa (C3), crioglobulinemia (C4), endocarditis</td><td>IgA, anti-MBG, ANCA, cambios mínimos, membranosa, GEFS</td></tr>
</table></div>
<div class="tablewrap"><table class="mini">
<tr><th>Dónde está el depósito</th><th>Enfermedad</th></tr>
<tr><td>Subepitelial</td><td>Postinfecciosa (jorobas), membranosa (espigas)</td></tr>
<tr><td>Subendotelial</td><td>Lúpica (asas de alambre), membranoproliferativa tipo I</td></tr>
<tr><td>Mesangial</td><td>IgA</td></tr>
<tr><td>Lineal en la membrana basal</td><td>Anti-MBG</td></tr>
<tr><td>Sin depósitos (pauciinmune)</td><td>ANCA</td></tr>
</table></div>` },
        { h: 'Abordaje y tratamiento', html: `
<ul>
<li><b>Estudios</b>: EGO con sedimento, cociente proteína/creatinina, creatinina, complemento C3/C4, ANA y anti-dsDNA, ANCA, anti-MBG, ASLO, VHB, VHC, VIH, anti-PLA2R; en &gt;50 años electroforesis y cadenas ligeras libres.</li>
<li><b>Biopsia renal</b>: adulto con nefrótico (puede omitirse en membranosa anti-PLA2R+ con TFG normal), todo nefrítico rápidamente progresivo (urgente) y LES con afección renal. Los niños con nefrótico típico reciben esteroides sin biopsia.</li>
<li><b>Soporte</b>: IECA o ARA-II para la proteinuria, diurético de asa, restricción de sodio, estatina; anticoagulación en membranosa con albúmina muy baja (&lt;2–2.5 g/dL) y bajo riesgo de sangrado.</li>
<li><b>Específico</b>: cambios mínimos → prednisona; membranosa → según riesgo, rituximab; GNRP por ANCA → pulsos de metilprednisolona + rituximab o ciclofosfamida; anti-MBG → recambio plasmático + esteroides + ciclofosfamida; lúpica III/IV → esteroides + micofenolato o ciclofosfamida (± belimumab o voclosporina); IgA → IECA/ARA-II, iSGLT2; postestreptocócica → soporte.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>La barrera</b>: endotelio fenestrado → membrana basal (colágeno IV, carga negativa) → pedicelos de los podocitos con su diafragma de hendidura (nefrina). Detiene la albúmina por tamaño y por carga.</li>
<li><b>Nefrótico = falla del filtro sin inflamación</b>: daño del podocito o de la membrana basal → proteinuria masiva → hipoalbuminemia → edema (baja la presión oncótica y el riñón retiene sodio) → el hígado fabrica más lipoproteínas (hiperlipidemia y lipiduria).</li>
<li><b>Por qué se trombosa</b>: pierde antitrombina III y proteínas C y S por la orina, sube el fibrinógeno y hay hemoconcentración. <b>Por qué se infecta</b>: pierde IgG y factores del complemento.</li>
<li><b>Nefrítico = inflamación</b>: inmunocomplejos o anticuerpos activan el complemento y atraen leucocitos → se rompe la pared capilar → hematuria dismórfica y cilindros eritrocitarios; cae la TFG → retención de sodio y agua → HTA, edema y oliguria.</li>
<li><b>El sitio del depósito predice la clínica</b>: del lado de la sangre (subendotelial, mesangial) hay contacto con leucocitos → nefrítico. Del lado del podocito (subepitelial) → nefrótico (membranosa); la excepción es la postinfecciosa, que es nefrítica.</li>
</ul>` },
        { h: 'Causas por edad y diagnóstico diferencial', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Edad</th><th>Nefrótico</th><th>Nefrítico</th></tr>
<tr><td>Niños</td><td>Cambios mínimos (la gran mayoría)</td><td>Postestreptocócica, vasculitis por IgA (Henoch-Schönlein), Alport</td></tr>
<tr><td>Adultos jóvenes</td><td>GEFS, membranosa, nefritis lúpica clase V</td><td>Nefropatía por IgA, nefritis lúpica, anti-MBG (primer pico, con hemorragia pulmonar)</td></tr>
<tr><td>Adultos mayores</td><td>Membranosa (descarta cáncer), diabética, amiloidosis</td><td>Vasculitis ANCA, anti-MBG (segundo pico, a menudo solo renal)</td></tr>
</table></div>
<ul>
<li><b>Hematuria glomerular vs urológica</b>: glomerular = eritrocitos dismórficos (acantocitos), cilindros eritrocitarios, proteinuria, sin coágulos. Urológica = eritrocitos isomórficos, coágulos, sin cilindros → en adulto mayor o fumador, cistoscopía y uro-TC para descartar cáncer.</li>
<li><b>Síndrome de Alport</b>: hematuria persistente desde la infancia + sordera neurosensorial + lenticono anterior; mutación del colágeno IV (la mayoría ligada al X). Progresa a ERC en varones jóvenes.</li>
<li><b>Vasculitis por IgA</b>: púrpura palpable en glúteos y piernas con plaquetas normales, artralgias, dolor abdominal (riesgo de invaginación) y nefritis; mismos depósitos mesangiales de IgA.</li>
<li><b>Endocarditis y abscesos</b>: GN por inmunocomplejos con complemento bajo; busca fiebre, soplo y hemocultivos positivos.</li>
<li><b>No es glomerular</b>: tira reactiva con “sangre” pero sin eritrocitos en el sedimento = hemoglobinuria o mioglobinuria; cilindros granulosos pardos = NTA; cilindros leucocitarios con eosinófilos = nefritis intersticial.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Niño con edema, proteinuria masiva, PA y C3 normales → <b>cambios mínimos</b>: prednisona sin biopsia.</li>
<li>Orina “Coca-Cola” 1–3 semanas después de una faringitis (3–6 tras impétigo), ASLO alta y C3 bajo → <b>postestreptocócica</b>: soporte; si el C3 sigue bajo a las 8 semanas, biopsia.</li>
<li>Hematuria macroscópica a los 1–2 días de una infección respiratoria, C3 normal → <b>nefropatía por IgA</b>.</li>
<li>Adulto mayor con nefrótico, anti-PLA2R negativo y pérdida de peso → <b>membranosa secundaria</b>: busca cáncer sólido.</li>
<li>Hemoptisis + creatinina que sube en días + cilindros eritrocitarios → <b>síndrome pulmón-riñón</b> (anti-MBG o ANCA): pulsos de esteroide ± recambio plasmático sin esperar la biopsia.</li>
<li>VHC + púrpura palpable + artralgias + C4 muy bajo → <b>crioglobulinemia</b> con patrón membranoproliferativo: antivirales de acción directa.</li>
</ul>` }
      ],
      mnemo: { t: 'Complemento bajo: “PoLiMeroS”', d: 'Postinfecciosa, Lupus, Membranoproliferativa (y crioglobulinemia). IgA, anti-MBG y ANCA tienen complemento normal.' },
      pearl: 'Hematuria a los 1–2 días de una faringitis = IgA (C3 normal). Hematuria a las 1–3 semanas (3–6 si fue impétigo) = postestreptocócica (C3 bajo).',
      trap: 'Un adulto con hemoptisis y GN rápidamente progresiva no puede esperar resultados: recambio plasmático y pulsos de esteroides en cuanto se sospecha (anti-MBG o ANCA), y biopsia urgente.',
      guide: [
        'Biopsia en membranosa: KDIGO 2021 acepta no biopsiar a un adulto con nefrótico, anti-PLA2R positivo y TFG normal. Muchos profesores siguen enseñando “biopsia a todo nefrótico adulto”. ⚠️ Pregunta cuál prefieren en el examen.',
        'Nefropatía por IgA: KDIGO 2021 se apoyaba en IECA/ARA-II a dosis máxima y reservaba los esteroides para el alto riesgo; KDIGO 2025 fija una meta de proteinuria <0.5 g/día (ideal <0.3) y agrega budesonida de liberación dirigida, sparsentan e iSGLT2. ⚠️ Depende de la guía: el primer paso sigue siendo bloquear el SRAA.'
      ],
      refs: [
        'KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int 2021.',
        'KDIGO 2024 Lupus Nephritis y ANCA-associated vasculitis guidelines.'
      ]
    }
  },

  compares: {
    'nefrotico-nefritico': {
      topic: 'glomerulo', a: 'Nefrótico', b: 'Nefrítico',
      rows: [
        ['Lesión', 'Podocito o membrana basal (fuga de proteína)', 'Inflamación glomerular'],
        ['Proteinuria', '>3.5 g/24 h', '<3.5 g/24 h'],
        ['Sedimento', 'Cuerpos ovales grasos (cruz de Malta)', 'Eritrocitos dismórficos y cilindros hemáticos'],
        ['Albúmina', 'Baja (<3 g/dL)', 'Normal o poco baja'],
        ['Edema', 'Intenso, generalizado', 'Moderado, periorbitario'],
        ['PA y función renal', 'Normales al inicio', 'HTA, oliguria, LRA'],
        ['Lípidos', 'Hiperlipidemia', 'Normales'],
        ['Ejemplos', 'Cambios mínimos, membranosa, GEFS, diabética, amiloide', 'Postinfecciosa, IgA, lúpica, ANCA, anti-MBG']
      ]
    }
  },

  anims: {
    glomerulo: {
      title: 'La barrera de filtración y sus depósitos',
      steps: [
        { cap: '<b>Barrera normal.</b> La sangre del capilar (arriba) cruza el endotelio fenestrado, la membrana basal y los pedicelos de los podocitos hacia el espacio de Bowman (abajo). Pasan agua y solutos pequeños; la albúmina y los eritrocitos no.',
          labels: [[20, 10, 'Capilar'], [138, 46, 'Endotelio'], [128, 58, 'Membrana basal'], [138, 72, 'Podocitos'], [24, 108, 'Bowman']] },
        { cap: '<b>Cambios mínimos.</b> Los pedicelos se fusionan y la barrera pierde su carga negativa: la albúmina se escapa a la orina en grandes cantidades, sin inflamación ni depósitos. Patrón nefrótico.',
          labels: [[112, 72, 'Pedicelos fusionados'], [60, 108, 'Albúmina en orina']] },
        { cap: '<b>Depósitos subepiteliales.</b> Inmunocomplejos entre la membrana basal y los podocitos: “jorobas” en la postinfecciosa y “espigas” en la membranosa.',
          labels: [[130, 72, 'Subepitelial'], [40, 30, 'Inmunocomplejos']] },
        { cap: '<b>Depósitos subendoteliales.</b> Del lado de la sangre activan el complemento y atraen neutrófilos: inflamación, hematuria y cilindros eritrocitarios. Típico del lupus (clase IV) y de la membranoproliferativa.',
          labels: [[128, 46, 'Subendotelial'], [60, 108, 'Eritrocitos en orina']] },
        { cap: '<b>Mesangio e IgA.</b> En la nefropatía por IgA los depósitos quedan en el mesangio, entre los capilares. Da hematuria a los pocos días de una infección respiratoria, con complemento normal.',
          labels: [[80, 92, 'Mesangio: IgA']] },
        { cap: '<b>Anti-MBG.</b> Los anticuerpos se pegan de forma lineal a lo largo de toda la membrana basal (colágeno IV). En el pulmón hacen lo mismo: hemoptisis + GN rápidamente progresiva = Goodpasture.',
          labels: [[134, 58, 'IgG lineal'], [40, 30, 'Anti-MBG']] }
      ]
    }
  },

  cards: [
    ['Definición de síndrome nefrótico', 'Proteinuria >3.5 g/24 h, albúmina <3 g/dL, edema, hiperlipidemia, lipiduria'],
    ['Definición de síndrome nefrítico', 'Hematuria con cilindros eritrocitarios, HTA, oliguria, LRA, proteinuria <3.5 g'],
    ['Nefrótico más común en niños', 'Cambios mínimos (responde a esteroides)'],
    ['Anticuerpo de la membranosa primaria', 'Anti-PLA2R'],
    ['Complicación trombótica clásica de la membranosa', 'Trombosis de la vena renal'],
    ['Cambios mínimos se asocia a…', 'AINE y linfoma de Hodgkin'],
    ['GEFS colapsante', 'VIH'],
    ['Postestreptocócica: tiempo y complemento', '1–3 semanas tras faringitis; C3 bajo; jorobas subepiteliales'],
    ['IgA: tiempo y complemento', '1–2 días tras infección respiratoria; C3 normal; depósitos mesangiales'],
    ['IF lineal + hemoptisis', 'Anti-MBG (Goodpasture): recambio plasmático + esteroides + ciclofosfamida'],
    ['c-ANCA (PR3)', 'Granulomatosis con poliangeítis'],
    ['p-ANCA (MPO)', 'Poliangeítis microscópica y EGPA'],
    ['Complemento bajo en GN', 'Postinfecciosa, lupus, membranoproliferativa, crioglobulinemia'],
    ['Clase de nefritis lúpica más común y grave', 'Clase IV (difusa)'],
    ['Síndrome de Alport', 'Hematuria persistente + sordera neurosensorial + lenticono anterior; colágeno IV, casi siempre ligado al X'],
    ['Vasculitis por IgA (Henoch-Schönlein)', 'Púrpura palpable con plaquetas normales + artralgias + dolor abdominal + nefritis; depósitos mesangiales de IgA'],
    ['C3 bajo más de 8 semanas tras una “postestreptocócica”', 'No era postestreptocócica: biopsia (membranoproliferativa o glomerulopatía C3)'],
    ['Membranosa anti-PLA2R negativa en adulto mayor', 'Piensa en secundaria: busca cáncer sólido (pulmón, colon, mama, próstata)'],
    ['Hematuria glomerular vs urológica', 'Glomerular: eritrocitos dismórficos (acantocitos) y cilindros; urológica: isomórficos y coágulos → cistoscopía']
  ],

  questions: [
    q({ id: 'glo-01', dif: 1,
      stem: 'Niño de 5 años con edema palpebral y de piernas de 1 semana. Proteinuria 4.2 g/24 h, albúmina 1.9 g/dL, colesterol 360 mg/dL. EGO sin eritrocitos. PA y creatinina normales, C3 normal. ¿Conducta?',
      opts: ['Biopsia renal antes de iniciar tratamiento', 'Prednisona oral sin biopsia previa', 'Ciclofosfamida oral por 8 semanas', 'Rituximab como primera línea', 'Furosemida y albúmina sin esteroide'],
      ans: 1,
      exp: 'Nefrótico puro en un niño = cambios mínimos hasta demostrar lo contrario. Se trata con prednisona sin biopsia; la gran mayoría responde. Se biopsia si no responde o si hay datos atípicos (hematuria, HTA, complemento bajo, edad atípica).',
      why: ['En un niño con nefrótico puro típico se trata primero; la biopsia se reserva para corticorresistencia o datos atípicos.', '', 'La ciclofosfamida se usa en el nefrótico con recaídas frecuentes o corticodependiente, no en el primer episodio.', 'El rituximab se reserva para el nefrótico corticodependiente o con recaídas frecuentes, no como tratamiento inicial.', 'Diurético y albúmina solo alivian el edema; sin prednisona no se induce la remisión de los cambios mínimos.'],
      ref: 'KDIGO 2021 glomerulopatías' }),

    q({ id: 'glo-02', dif: 1,
      stem: 'Niño de 8 años con orina color “Coca-Cola”, edema facial y PA 140/90, 2 semanas después de una faringoamigdalitis. ASLO elevada, C3 bajo, C4 normal. ¿Diagnóstico y manejo?',
      opts: ['Nefropatía por IgA; IECA y esteroide', 'GN postestreptocócica; diurético y antihipertensivo', 'Nefritis lúpica; esteroide y micofenolato', 'Cambios mínimos; prednisona y albúmina IV', 'GN rápidamente progresiva; recambio plasmático y ciclofosfamida'],
      ans: 1,
      exp: 'Nefrítico 1–3 semanas después de faringitis, con ASLO alta y C3 bajo = GN postestreptocócica. El tratamiento es de soporte: restricción de sodio y agua, diurético de asa y antihipertensivo; el C3 se normaliza en 6–8 semanas. Si no se normaliza, piensa en otra causa (glomerulopatía C3).',
      why: ['La IgA da hematuria a los 1–2 días de la infección y con C3 normal, no a las 2 semanas.', '', 'La nefritis lúpica tendría C3 y C4 bajos y anti-dsDNA; aquí el C4 es normal y la ASLO está alta.', 'Los cambios mínimos dan nefrótico puro, sin hematuria, hipertensión ni complemento bajo.', 'No hay deterioro rápido de la función renal que sugiera GN rápidamente progresiva; la postestreptocócica no requiere inmunosupresión.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-03', dif: 1,
      stem: 'Hombre de 22 años con hematuria macroscópica que empezó 2 días después de un cuadro gripal. PA y creatinina normales. C3 normal. ¿Diagnóstico más probable?',
      opts: ['GN postestreptocócica', 'Nefropatía por IgA', 'Nefropatía membranosa', 'Enfermedad anti-MBG', 'Cistitis hemorrágica'],
      ans: 1,
      exp: 'Hematuria sinfaringítica (a los pocos días de la infección) con C3 normal = nefropatía por IgA, la GN primaria más común del mundo. La biopsia muestra depósitos mesangiales de IgA.',
      why: ['La postestreptocócica aparece 1–3 semanas después de la infección y cursa con C3 bajo.', '', 'La membranosa produce síndrome nefrótico en adultos mayores, no hematuria macroscópica tras una infección.', 'La anti-MBG da GN rápidamente progresiva con creatinina en ascenso y a menudo hemoptisis; aquí la función es normal.', 'La cistitis hemorrágica se asocia a ciclofosfamida o adenovirus y da disuria; no es glomerular ni sigue a un cuadro gripal.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-04', dif: 2,
      stem: 'Hombre de 26 años con hemoptisis y oliguria. Cr 4.8 mg/dL, hematuria con cilindros eritrocitarios. Biopsia: semilunas con depósito lineal de IgG en la membrana basal. ¿Tratamiento?',
      opts: ['Pulsos de esteroides y micofenolato oral', 'Recambio plasmático, esteroides y ciclofosfamida', 'Hemodiálisis y esteroide oral sin recambio', 'IECA, restricción de sodio y vigilancia', 'Rituximab y avacopan con esquema reducido de esteroide'],
      ans: 1,
      exp: 'IF lineal + hemorragia pulmonar + GN rápidamente progresiva = enfermedad anti-MBG (Goodpasture). El recambio plasmático retira los anticuerpos circulantes; esteroides y ciclofosfamida frenan su producción. Es una urgencia.',
      why: ['El micofenolato no es la inducción de la anti-MBG; sin recambio persisten los anticuerpos que dañan riñón y pulmón.', '', 'La diálisis puede necesitarse, pero sin recambio ni ciclofosfamida se pierden el riñón y el pulmón.', 'El IECA sirve en proteinuria crónica; una GN rápidamente progresiva con hemorragia pulmonar exige inmunosupresión urgente.', 'Es la inducción de la vasculitis ANCA; en la anti-MBG el recambio plasmático es indispensable para retirar los anticuerpos circulantes.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-05', dif: 2,
      stem: 'Mujer de 54 años con sinusitis crónica con secreción sanguinolenta, nódulos pulmonares cavitados y Cr que sube de 1.0 a 3.6 en 2 semanas con cilindros eritrocitarios. c-ANCA (PR3) positivo. ¿Diagnóstico?',
      opts: ['Poliangeítis microscópica', 'Granulomatosis con poliangeítis', 'Granulomatosis eosinofílica con poliangeítis', 'Sarcoidosis con afección renal', 'Enfermedad anti-MBG (Goodpasture)'],
      ans: 1,
      exp: 'Vía aérea superior + nódulos pulmonares + GN pauciinmune + c-ANCA/PR3 = granulomatosis con poliangeítis. Tratamiento de inducción: pulsos de esteroides + rituximab o ciclofosfamida; recambio plasmático en casos seleccionados.',
      why: ['La poliangeítis microscópica suele ser p-ANCA/MPO y no produce granulomas ni afección destructiva de los senos paranasales.', '', 'La EGPA cursa con asma y eosinofilia, y cuando tiene ANCA suele ser p-ANCA/MPO.', 'La sarcoidosis da granulomas no necrosantes e hipercalcemia, no GN rápidamente progresiva con c-ANCA.', 'La anti-MBG da hemorragia pulmonar sin nódulos cavitados ni sinusitis, y se diagnostica por anti-MBG, no por c-ANCA.'],
      ref: 'KDIGO 2024 vasculitis ANCA' }),

    q({ id: 'glo-06', dif: 2,
      stem: 'Mujer de 25 años con LES. Proteinuria 2.8 g/24 h, hematuria con cilindros eritrocitarios, C3 y C4 bajos, anti-dsDNA alto. Cr 1.4 mg/dL. ¿Siguiente paso?',
      opts: ['Hidroxicloroquina y control en 3 meses', 'Biopsia renal para clasificar la nefritis', 'Rituximab IV y prednisona oral', 'IECA y repetir proteinuria en 6 meses', 'Ciclofosfamida IV sin biopsia previa'],
      ans: 1,
      exp: 'Toda sospecha de nefritis lúpica se biopsia: la clase define el tratamiento. Las clases III y IV (proliferativas) se inducen con esteroides + micofenolato o ciclofosfamida (± belimumab o voclosporina). La hidroxicloroquina se mantiene en todos.',
      why: ['La hidroxicloroquina se mantiene en todo paciente con lupus, pero no basta para inducir remisión de una nefritis activa.', '', 'El rituximab no es la inducción estándar de la nefritis lúpica y no se debe tratar sin conocer la clase histológica.', 'El IECA ayuda contra la proteinuria, pero esperar 6 meses con una nefritis activa lleva a ERC.', 'La ciclofosfamida es opción de inducción en las clases III y IV, pero primero hay que confirmar la clase con biopsia.'],
      ref: 'KDIGO 2024 nefritis lúpica' }),

    q({ id: 'glo-07', dif: 2,
      stem: 'Hombre de 52 años con nefropatía membranosa (albúmina 1.7 g/dL). Presenta dolor en flanco izquierdo, hematuria macroscópica y LDH elevada. ¿Complicación más probable?',
      opts: ['Pielonefritis aguda', 'Trombosis de la vena renal', 'Litiasis renal', 'Infarto por embolia cardiaca', 'Necrosis papilar'],
      ans: 1,
      exp: 'El nefrótico es protrombótico (pérdida urinaria de antitrombina III, ↑ fibrinógeno). La membranosa con albúmina muy baja tiene el mayor riesgo de trombosis de la vena renal. Se confirma con Doppler o angio-TC; se anticoagula.',
      why: ['La pielonefritis daría fiebre, disuria y leucocituria, no un cuadro trombótico en un nefrótico grave.', '', 'La litiasis da cólico con hematuria, pero no se explica por la hipoalbuminemia grave de la membranosa.', 'El infarto renal embólico requiere una fuente como fibrilación auricular; aquí el riesgo trombótico viene del nefrótico.', 'La necrosis papilar se asocia a AINE, diabetes, drepanocitosis y pielonefritis, no a la membranosa.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-08', dif: 2,
      stem: 'Hombre de 24 años con adenopatías cervicales, sudoración nocturna y síndrome nefrótico de inicio brusco. ¿Qué glomerulopatía esperas en la biopsia?',
      opts: ['Nefropatía membranosa', 'Cambios mínimos', 'GEFS colapsante', 'Amiloidosis AL', 'Nefropatía por IgA'],
      ans: 1,
      exp: 'El linfoma de Hodgkin se asocia a enfermedad de cambios mínimos (citocinas de los linfocitos T). La membranosa se asocia más a tumores sólidos.',
      why: ['La membranosa paraneoplásica se asocia a tumores sólidos como pulmón, colon y mama, no al linfoma de Hodgkin.', '', 'La GEFS colapsante se asocia a VIH, COVID-19 y pamidronato, no típicamente al linfoma de Hodgkin.', 'La amiloidosis AL acompaña al mieloma y a otras discrasias de células plasmáticas, no al Hodgkin.', 'La IgA da hematuria tras infecciones y se asocia a cirrosis o celiaquía, no a un nefrótico paraneoplásico.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-09', dif: 1,
      stem: 'Hombre con VIH sin tratamiento, con proteinuria de 9 g/24 h y deterioro rápido de la función renal. Riñones grandes en el USG. ¿Diagnóstico más probable?',
      opts: ['GEFS variante colapsante', 'Enfermedad de cambios mínimos', 'Nefropatía membranosa', 'Nefropatía por IgA', 'GN postinfecciosa'],
      ans: 0,
      exp: 'La nefropatía asociada a VIH es una GEFS colapsante, con proteinuria masiva, progresión rápida y riñones grandes. Mejora con antirretrovirales; agrega IECA o ARA-II.',
      why: ['', 'Los cambios mínimos dan nefrótico sin deterioro rápido de la función renal y no se asocian a VIH.', 'La membranosa se asocia a VHB, lupus y tumores sólidos, y no progresa tan rápido a falla renal.', 'La IgA suele dar hematuria con proteinuria moderada, no proteinuria masiva con riñones grandes.', 'La GN postinfecciosa es un cuadro nefrítico con C3 bajo, no un nefrótico masivo con riñones grandes.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-10', dif: 1,
      stem: 'Hombre con DM2 de 15 años. ¿Cuál es el primer hallazgo de nefropatía diabética y qué muestra la biopsia en fases avanzadas?',
      opts: ['Hematuria dismórfica; semilunas glomerulares', 'Albuminuria; nódulos de Kimmelstiel-Wilson', 'Cilindros eritrocitarios; depósito lineal de IgG', 'Creatinina elevada; fibrosis intersticial difusa', 'Leucocituria; granulomas intersticiales'],
      ans: 1,
      exp: 'La albuminuria (A2) es el marcador temprano. La histología muestra engrosamiento de la membrana basal, expansión mesangial y nódulos de Kimmelstiel-Wilson; es la causa secundaria más común de nefrótico.',
      why: ['La hematuria dismórfica con semilunas sugiere GN rápidamente progresiva, no el patrón de la nefropatía diabética.', '', 'Los cilindros eritrocitarios con depósito lineal de IgG son propios de la enfermedad anti-MBG.', 'La creatinina sube tarde, después de la albuminuria, y la fibrosis intersticial no es la lesión característica de la diabetes.', 'La leucocituria con granulomas sugiere nefritis intersticial por sarcoidosis o tuberculosis, no nefropatía diabética.'],
      ref: 'KDIGO 2022 DM en ERC' }),

    q({ id: 'glo-11', dif: 2,
      stem: 'Hombre de 67 años con proteinuria de 8 g/24 h, macroglosia, hepatomegalia y anemia. Biopsia de grasa abdominal con rojo Congo positivo y birrefringencia verde manzana. ¿Qué buscas a continuación?',
      opts: ['Anticuerpos anti-PLA2R en suero', 'Cadenas ligeras libres e inmunofijación', 'Niveles de transtiretina y prueba genética', 'Anticuerpos anti-MBG y ANCA en suero', 'Complemento C3 y C4 séricos'],
      ans: 1,
      exp: 'Amiloidosis con macroglosia y nefrótico en un adulto mayor sugiere amiloidosis AL por una discrasia de células plasmáticas (mieloma). El siguiente paso es buscar la proteína monoclonal: electroforesis e inmunofijación en suero y orina, y cadenas ligeras libres en suero.',
      why: ['El anti-PLA2R se pide ante una nefropatía membranosa; aquí el rojo Congo ya demostró amiloide.', '', 'La transtiretina causa amiloidosis cardiaca y neuropática; la macroglosia con nefrótico apunta a amiloidosis AL.', 'El anti-MBG y los ANCA se piden en GN rápidamente progresiva, no ante un nefrótico por amiloide.', 'El complemento orienta en glomerulopatías nefríticas por complejos inmunes; no tipifica la amiloidosis.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-12', dif: 1,
      stem: '¿En cuál de estas glomerulopatías esperas el complemento C3 bajo?',
      opts: ['Nefropatía por IgA', 'Enfermedad anti-MBG', 'Vasculitis asociada a ANCA', 'GN postestreptocócica', 'Enfermedad de cambios mínimos'],
      ans: 3,
      exp: 'Complemento bajo: postinfecciosa, lúpica, membranoproliferativa y crioglobulinemia. IgA, anti-MBG, ANCA y las nefróticas primarias tienen complemento normal.',
      why: ['La nefropatía por IgA cursa con complemento normal pese a los depósitos mesangiales de IgA.', 'La anti-MBG cursa con C3 sérico normal; se diagnostica por anticuerpos y depósito lineal de IgG.', 'La vasculitis ANCA es pauciinmune: sin complejos inmunes, el complemento se mantiene normal.', '', 'Los cambios mínimos son una podocitopatía sin complejos inmunes, con complemento normal.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-13', dif: 2,
      stem: 'Mujer de 50 años con hepatitis C, púrpura palpable en piernas, artralgias, hematuria con proteinuria de 2 g/24 h y C4 muy bajo. ¿Diagnóstico?',
      opts: ['Nefropatía por IgA asociada a cirrosis', 'Glomerulonefritis crioglobulinémica', 'Nefropatía membranosa asociada a VHC', 'Vasculitis por IgA del adulto', 'Nefritis lúpica proliferativa'],
      ans: 1,
      exp: 'VHC + púrpura palpable + artralgias + GN + C4 bajo = crioglobulinemia mixta con patrón membranoproliferativo. Se trata el VHC con antivirales de acción directa; en casos graves, rituximab.',
      why: ['La IgA secundaria a cirrosis tiene complemento normal y no explica la púrpura con C4 muy bajo.', '', 'La membranosa es nefrótica, no da púrpura ni consumo de C4, y se asocia más a VHB que a VHC.', 'La vasculitis por IgA da púrpura y artritis, pero con complemento normal y sin relación con el VHC.', 'La nefritis lúpica baja C3 y C4 con anti-dsDNA positivo; VHC con C4 aislado muy bajo apunta a crioglobulinas.'],
      ref: 'KDIGO 2022 VHC en ERC' }),

    q({ id: 'glo-14', dif: 1,
      stem: 'En el sedimento urinario de un paciente edematoso se observan cuerpos ovales grasos que con luz polarizada muestran “cruces de Malta”. ¿Qué indican?',
      opts: ['Síndrome nefrítico (hematuria glomerular)', 'Síndrome nefrótico (lipiduria)', 'Necrosis tubular aguda', 'Nefritis intersticial aguda', 'Embolia de colesterol'],
      ans: 1,
      exp: 'Los cuerpos ovales grasos son células tubulares cargadas de lípidos que se filtran en el nefrótico; con luz polarizada los ésteres de colesterol dan la imagen en cruz de Malta.',
      why: ['El nefrítico da hematuria dismórfica y cilindros eritrocitarios, no cuerpos grasos con cruz de Malta.', '', 'La NTA da cilindros granulosos pardos y células tubulares, sin lipiduria.', 'La nefritis intersticial da cilindros leucocitarios y leucocituria estéril, a veces con eosinófilos.', 'La ateroembolia da LRA con livedo reticularis y eosinofiluria; los cristales de colesterol quedan en las arteriolas, no en la orina.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-15', dif: 1,
      stem: 'Adulto con síndrome nefrótico por GEFS: proteinuria 6 g/24 h, PA 138/86, edema. Mientras llega el tratamiento específico, ¿qué medida reduce la proteinuria?',
      opts: ['IECA o ARA-II a dosis máxima tolerada', 'Dieta alta en proteínas (2 g/kg/día)', 'Albúmina IV diaria con furosemida', 'Amlodipino como antihipertensivo inicial', 'Atorvastatina a dosis alta'],
      ans: 0,
      exp: 'El bloqueo del SRAA baja la presión intraglomerular y la proteinuria; se titula hasta la dosis máxima tolerada. Se acompaña de restricción de sodio, diurético de asa, estatina y, según el caso, anticoagulación.',
      why: ['', 'Más proteína en la dieta aumenta la proteinuria sin corregir la albúmina; se recomiendan 0.8–1 g/kg/día.', 'La albúmina IV se pierde por la orina en horas; se reserva para edema refractario o hipovolemia.', 'El amlodipino baja la PA pero no la presión intraglomerular, y no reduce la proteinuria como el bloqueo del SRAA.', 'La estatina trata la dislipidemia del nefrótico, pero no disminuye la proteinuria.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-16', dif: 2,
      stem: 'Niño de 7 años con púrpura palpable en glúteos y piernas, dolor abdominal cólico y artralgias de rodillas, 10 días después de una infección respiratoria. EGO: hematuria microscópica y proteinuria leve. Plaquetas 280,000/µL. ¿Diagnóstico más probable?',
      opts: ['Púrpura trombocitopénica inmune', 'Vasculitis por IgA (Schönlein-Henoch)', 'GN postestreptocócica', 'Síndrome urémico hemolítico típico', 'Meningococcemia con púrpura fulminante'],
      ans: 1,
      exp: 'Púrpura palpable con plaquetas normales + dolor abdominal + artralgias + nefritis en un niño = vasculitis por IgA, la vasculitis más común de la infancia. Comparte los depósitos mesangiales de IgA con la nefropatía por IgA. Vigila la función renal y la proteinuria; el dolor abdominal puede deberse a invaginación.',
      why: ['La PTI tiene plaquetas bajas y la púrpura no es palpable; aquí hay 280,000 plaquetas.', '', 'La GN postestreptocócica no da púrpura palpable, artralgias ni dolor abdominal cólico.', 'Da anemia hemolítica microangiopática y trombocitopenia, con LRA después de una diarrea.', 'Sería un niño febril y grave, en choque, con petequias que progresan en horas.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-17', dif: 3,
      stem: 'Niño de 9 años diagnosticado con GN postestreptocócica (ASLO alta, C3 bajo). A las 12 semanas persisten la hematuria y una proteinuria de 1.5 g/día, y el C3 sigue bajo. ¿Qué haces?',
      opts: ['Vigilar C3 y EGO cada mes hasta los 6 meses', 'Biopsia renal con inmunofluorescencia', 'Penicilina oral por 10 días', 'Prednisona oral empírica', 'Repetir ASLO y cultivo faríngeo'],
      ans: 1,
      exp: 'En la GN postestreptocócica el C3 se normaliza en 6–8 semanas y la hematuria macroscópica cede en días. Si el C3 sigue bajo o la enfermedad persiste, probablemente era otra cosa: GN membranoproliferativa, glomerulopatía C3 o nefritis lúpica. La biopsia con inmunofluorescencia lo define.',
      why: ['El C3 de la postestreptocócica se normaliza en 6–8 semanas; seguir esperando retrasa el diagnóstico.', '', 'El antibiótico erradica el estreptococo, pero no cambia la evolución renal ni explica el C3 bajo persistente.', 'Inmunosuprimir sin diagnóstico histológico no está indicado; la biopsia define si hay una glomerulopatía tratable.', 'La ASLO solo confirma la infección previa; no explica por qué persisten la hematuria y el C3 bajo.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-18', dif: 2,
      stem: 'Hombre de 68 años, fumador, con pérdida de 8 kg en 4 meses y síndrome nefrótico. La biopsia muestra nefropatía membranosa; el anti-PLA2R es negativo. ¿Siguiente paso más importante?',
      opts: ['Rituximab IV según riesgo de progresión', 'Tamizaje de cáncer con TC de tórax', 'Prednisona oral sola por 6 meses', 'Ciclofosfamida y esteroide alternados', 'Repetir la biopsia renal en 6 meses'],
      ans: 1,
      exp: 'La membranosa con anti-PLA2R negativo en un adulto mayor obliga a buscar causas secundarias, sobre todo cáncer sólido (pulmón, colon, mama, próstata), además de VHB, LES y fármacos. En un fumador con pérdida de peso se empieza por TC de tórax. Tratar la neoplasia puede remitir la nefropatía.',
      why: ['El rituximab es para la membranosa primaria; con anti-PLA2R negativo y pérdida de peso primero se descarta cáncer.', '', 'Los esteroides solos no inducen remisión de la membranosa y no buscan la causa secundaria.', 'El esquema de Ponticelli trata la membranosa primaria de alto riesgo; aquí antes debe descartarse una neoplasia.', 'Repetir la biopsia no añade información y retrasa el diagnóstico de una posible neoplasia.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-19', dif: 2,
      stem: 'Niño de 6 años con síndrome nefrótico en recaída presenta fiebre de 39 °C, dolor abdominal difuso con rebote y ascitis. ¿Complicación y germen más probables?',
      opts: ['Apendicitis aguda por Escherichia coli', 'Peritonitis espontánea por neumococo', 'Peritonitis espontánea por Staphylococcus aureus', 'Pancreatitis aguda por esteroides', 'Gastroenteritis aguda por rotavirus'],
      ans: 1,
      exp: 'El niño nefrótico pierde IgG y factores del complemento por la orina, y la ascitis facilita la infección: la peritonitis bacteriana espontánea por neumococo (también gramnegativos) es la infección clásica. Paracentesis, cultivo y ceftriaxona. Por eso se vacunan contra neumococo.',
      why: ['Con nefrótico en recaída y ascitis, la infección espontánea del líquido es más probable que una apendicitis.', '', 'El S. aureus es causa típica de peritonitis en diálisis peritoneal, no de la peritonitis espontánea del niño nefrótico.', 'La pancreatitis por esteroides es rara y no explica fiebre alta con ascitis infectada.', 'El rotavirus da diarrea y vómito, no fiebre alta con rebote peritoneal en un niño con ascitis.'],
      ref: 'KDIGO 2021' }),

    q({ id: 'glo-20', dif: 2,
      stem: 'Hombre de 19 años con hematuria microscópica persistente desde la infancia, proteinuria creciente y Cr 1.8 mg/dL. Usa auxiliares auditivos y un tío materno está en diálisis. El oftalmólogo describe lenticono anterior. ¿Diagnóstico?',
      opts: ['Nefropatía por IgA', 'Síndrome de Alport', 'Enfermedad de membrana basal delgada', 'Enfermedad anti-MBG', 'Enfermedad de Fabry'],
      ans: 1,
      exp: 'Hematuria persistente + sordera neurosensorial + lenticono anterior + herencia por línea materna = síndrome de Alport, por mutaciones del colágeno IV (COL4A5, ligado al X en la mayoría). Progresa a ERC en varones jóvenes; el IECA frena la progresión. Tras un trasplante puede aparecer enfermedad anti-MBG contra el colágeno “nuevo”.',
      why: ['La nefropatía por IgA no da sordera ni lenticono, y no se hereda ligada al X.', '', 'La membrana basal delgada da hematuria benigna, sin sordera ni progresión a ERC.', 'La anti-MBG es autoinmune y aguda (GN rápidamente progresiva), no hereditaria con sordera.', 'Fabry da angioqueratomas, dolor neuropático y proteinuria; en el ojo da córnea verticilada, no lenticono.'],
      ref: 'KDIGO 2021' }),
    { topic: 'glomerulo', subj: 'nefro', id: 'glo-21', dif: 3, stem: 'Hombre de 31 años, fumador, con 6 días de tos con sangre y orina oscura. FC 112 lpm, PA 156/94 mmHg, SpO2 90 % al aire ambiente, afebril. Radiografía de tórax con infiltrados alveolares bilaterales. Cr 4.3 mg/dL (1.0 mg/dL hace 3 semanas); EGO con eritrocitos dismórficos y cilindros eritrocitarios. C3 normal. Se enviaron anti-MBG y ANCA, cuyos resultados tardarán 72 h, y la biopsia renal se programó para mañana. ¿Cuál es el siguiente paso?', opts: ['Esperar anti-MBG y ANCA para elegir la inmunosupresión', 'Pulsos de metilprednisolona IV hoy, sin esperar biopsia ni anticuerpos', 'Hacer la biopsia renal y tratar según la inmunofluorescencia', 'Antibiótico IV de amplio espectro y repetir la radiografía en 48 h', 'IECA a dosis máxima, restricción de sodio y furosemida IV'], ans: 1,
      exp: 'Hemoptisis con infiltrados alveolares, creatinina que se cuadruplica en 3 semanas y cilindros eritrocitarios forman un síndrome pulmón-riñón (anti-MBG o ANCA). Los pulsos de metilprednisolona se inician en cuanto se sospecha; la biopsia y los anticuerpos son urgentes, pero no retrasan el tratamiento. Con hemorragia alveolar e hipoxemia se agrega recambio plasmático desde el inicio; luego ciclofosfamida (o rituximab si es ANCA).', why: ['Esperar 72 h en un síndrome pulmón-riñón permite perder riñón y pulmón; los anticuerpos guían el tratamiento posterior, no el inicio.', '', 'La biopsia es urgente y confirma el tipo, pero nunca debe retrasar los esteroides en una GN rápidamente progresiva con hemorragia pulmonar.', 'No hay fiebre y los cilindros eritrocitarios indican glomerulonefritis; los infiltrados son hemorragia alveolar, no neumonía.', 'El bloqueo del sistema renina-angiotensina sirve en la proteinuria crónica; una GN rápidamente progresiva exige inmunosupresión urgente.'], ref: 'KDIGO 2024 vasculitis ANCA · KDIGO 2021' },
    { topic: 'glomerulo', subj: 'nefro', id: 'glo-22', dif: 2, stem: 'Mujer de 27 años con LES desde hace 3 años, en hidroxicloroquina. Desde hace 1 mes tiene edema de piernas y orina espumosa. PA 148/92 mmHg. Cr 1.3 mg/dL, proteinuria 3.1 g/24 h, sedimento con eritrocitos dismórficos y cilindros eritrocitarios, C3 y C4 bajos, anti-dsDNA alto. Prueba de embarazo negativa. La biopsia renal informa nefritis lúpica clase IV con lesiones activas. ¿Cuál es el tratamiento inicial?', opts: ['Hidroxicloroquina sola e IECA, con control de proteinuria en 3 meses', 'Prednisona oral en dosis altas como único inmunosupresor por 6 meses', 'Rituximab con avacopan, suspendiendo la hidroxicloroquina', 'Glucocorticoide con micofenolato, sin suspender la hidroxicloroquina', 'Recambio plasmático con ciclofosfamida, suspendiendo la hidroxicloroquina'], ans: 3,
      exp: 'LES con nefrítico, complemento bajo y biopsia con clase IV activa requiere inducción: pulsos de metilprednisolona y prednisona en descenso más micofenolato (o ciclofosfamida IV en dosis bajas); se puede agregar belimumab o un inhibidor de calcineurina. La hidroxicloroquina se mantiene siempre porque reduce brotes y daño renal. La prueba de embarazo importa: el micofenolato es teratogénico.', why: ['La hidroxicloroquina se mantiene en todo lupus, pero una clase IV activa necesita inducción inmunosupresora; el IECA solo es soporte.', 'El esteroide solo tiene más recaídas y progresión; la inducción de las clases III y IV lo combina con micofenolato o ciclofosfamida.', 'Rituximab con avacopan es una opción de inducción en la vasculitis ANCA; en el lupus la hidroxicloroquina se mantiene salvo toxicidad.', '', 'El recambio plasmático es para la enfermedad anti-MBG; no mejora la nefritis lúpica y la hidroxicloroquina debe continuar.'], ref: 'KDIGO 2024 nefritis lúpica' },
    { topic: 'glomerulo', subj: 'nefro', id: 'glo-23', dif: 3, stem: 'Hombre de 64 años, fumador de 40 paquetes-año, con 2 episodios de orina roja con coágulos en el último mes, sin dolor ni disuria. PA 128/78 mmHg, sin edema. EGO: eritrocitos isomórficos abundantes, sin cilindros, proteinuria negativa. Urocultivo negativo. Cr 0.9 mg/dL. ¿Cuál es el siguiente paso?', opts: ['Biopsia renal con inmunofluorescencia', 'C3, C4, ANCA y anticuerpos antinucleares', 'Cistoscopía y urotomografía', 'Repetir el EGO en 6 meses', 'Ciprofloxacino oral por 7 días'], ans: 2,
      exp: 'Eritrocitos isomórficos, coágulos y ausencia de cilindros y de proteinuria indican hematuria urológica, no glomerular. En un hombre mayor y fumador, la hematuria macroscópica es cáncer urotelial hasta demostrar lo contrario: se estudia con cistoscopía (vejiga) y urotomografía (riñones y uréteres).', why: ['La biopsia renal se indica en hematuria glomerular, con dismorfia, cilindros o proteinuria; aquí todo apunta a un origen urológico.', 'Esos estudios clasifican una glomerulonefritis; sin cilindros, dismorfia ni proteinuria no hay sospecha de daño glomerular.', '', 'La hematuria macroscópica en un fumador mayor nunca se vigila sin estudiar: el riesgo de cáncer urotelial obliga a evaluarla ya.', 'El urocultivo es negativo y no hay disuria; tratar una infección inexistente solo retrasa el diagnóstico de un posible tumor.'], ref: 'AUA/SUFU 2020 hematuria · Harrison 21e' },
    { topic: 'glomerulo', subj: 'nefro', id: 'glo-24', dif: 3, stem: 'Mujer de 45 años con GEFS primaria, proteinuria 4.8 g/24 h, PA 142/90 mmHg y Cr basal 1.00 mg/dL. Inicia enalapril y la dosis se sube a 20 mg cada 12 h. A las 2 semanas: PA 124/78 mmHg, proteinuria 2.6 g/24 h, Cr 1.18 mg/dL y K 4.9 mEq/L. No toma AINE ni diuréticos y está asintomática. ¿Qué mecanismo explica el ascenso de la creatinina?', opts: ['Constricción de la arteriola aferente que reduce el flujo glomerular', 'Necrosis tubular aguda por hipoperfusión renal sostenida', 'Nefritis intersticial alérgica por hipersensibilidad al enalapril', 'Dilatación de la arteriola eferente que baja la presión glomerular', 'Progresión acelerada de la esclerosis glomerular por la GEFS de base'], ans: 3,
      exp: 'La angiotensina II contrae la arteriola eferente; el IECA la dilata y baja la presión intraglomerular, y con ella la proteinuria y el filtrado. Un aumento de creatinina de hasta 30 % tras iniciar IECA o ARA-II es hemodinámico y esperado (aquí 18 %): se continúa el fármaco. Solo se reconsidera si sube más de 30 % o aparece hiperkalemia importante.', why: ['La constricción aferente explica la caída del filtrado por AINE o tacrolimus; el IECA actúa dilatando la eferente.', 'No hubo hipotensión ni choque, y un aumento de 18 % con proteinuria en descenso no corresponde a necrosis tubular.', 'La nefritis intersticial da fiebre, exantema, eosinofilia o leucocituria; aquí está asintomática y el ascenso es pequeño y esperado.', '', 'La GEFS no progresa en 2 semanas, y su progresión no coincidiría con una caída de la proteinuria casi a la mitad.'], ref: 'KDIGO 2024 ERC · KDIGO 2021' }
  ],

  cases: [
    { id: 'g-glomerulo', topic: 'glomerulo', subj: 'nefro',
      title: 'Hemoptisis y orina oscura', place: 'Urgencias',
      patient: { name: 'Daniel', age: 26, sex: 'H', skin: '#E0A27A', hair: '#5A3A22', gown: '#B48CFF' },
      intro: 'Estudiante de ingeniería, fumador. Una semana de tos con sangre, cansancio y orina oscura. Hoy casi no ha orinado.',
      extra: { label: 'Cr', unit: 'mg/dL' },
      start: { FC: 108, PAS: 158, PAD: 96, SpO2: 91, FR: 24, X: 4.6 },
      nodes: [
        { tag: 'Llegada', ecg: 'tachy',
          text: 'Cr 4.6 mg/dL (hace 1 mes era normal). EGO: eritrocitos dismórficos y cilindros eritrocitarios. Rx: infiltrados alveolares bilaterales.',
          q: '¿Qué haces?',
          A: { t: 'Síndrome pulmón-riñón: anti-MBG, ANCA y complemento urgentes, y biopsia renal', ok: true, res: 'Pides los anticuerpos y coordinas la biopsia para mañana temprano.' },
          B: { t: 'Neumonía grave con LRA séptica: ceftriaxona más claritromicina y reanimación con cristaloides', ok: false, res: 'Los líquidos empeoran la hipoxemia y la creatinina sigue subiendo.', vit: { SpO2: 86, X: 5.4 } },
          why: 'Hemoptisis + nefrítico rápidamente progresivo = síndrome pulmón-riñón (anti-MBG o ANCA). Es una urgencia diagnóstica y terapéutica.' },
        { tag: 'Horas después', ecg: 'tachy', vit: { SpO2: 88, X: 5.2 },
          text: 'Anti-MBG positivo, ANCA negativo, complemento normal. Empeora la oxigenación. La biopsia está programada para mañana.',
          q: '¿Esperas la biopsia para tratar?',
          A: { t: 'No: recambio plasmático, metilprednisolona IV y ciclofosfamida desde hoy', ok: true, res: 'Tras 3 sesiones de recambio plasmático mejora la oxigenación. La biopsia confirma IgG lineal con semilunas.', ecg: 'normal', vit: { FC: 92, SpO2: 95, X: 4.1 } },
          B: { t: 'Sí: metilprednisolona IV mientras tanto y recambio plasmático al confirmar con biopsia', ok: false, res: 'En 24 h tiene hemorragia alveolar masiva y requiere intubación.', vit: { SpO2: 80, FR: 32 } },
          why: 'En la enfermedad anti-MBG con hemorragia pulmonar se inicia el tratamiento en cuanto hay sospecha fundada; la biopsia no debe retrasarlo.' },
        { tag: 'Día 3', ecg: 'normal', vit: { FC: 84, SpO2: 96, X: 4.4 },
          text: 'K 6.8 mEq/L con T picudas, pH 7.12, edema pulmonar y uresis de 150 mL en 24 h.',
          q: '¿Qué indicas?',
          A: { t: 'Hemodiálisis urgente por hiperkalemia, acidosis y edema pulmonar', ok: true, res: 'Tras la diálisis se corrigen el potasio y el edema.', vit: { X: 3.6 } },
          B: { t: 'Insulina con glucosa, bicarbonato y furosemida 160 mg IV; diálisis si no responde', ok: false, res: 'No orina y aparece una arritmia por la hiperkalemia.', ecg: 'wide' },
          why: 'AEIOU: acidosis, electrolitos y sobrecarga refractarios son indicación de diálisis urgente.' }
      ] }
  ]
};
