// Tema 60 · Tuberculosis (Neumología, semana 11)
const T = { topic: 'tb', subj: 'neumo' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Neumo', vs: 'tu guía', name: 'Guía Neumo · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1by5z7_drpzSNZPiEH1e9SHIx5ui6osaTPySJ1mnDAWg/edit' };

export default {
  lessons: {
    tb: {
      hook: 'Tos >2–3 semanas con fiebre vespertina, sudoración y pérdida de peso: TB hasta demostrar lo contrario. Se confirma con baciloscopia/PCR (Xpert) y cultivo; se trata con RIPE 2 meses y RI 4 meses. La latente (PPD o IGRA +, RX normal) se trata para que no se active.',
      nn: [], yt: 'tuberculosis diagnosis treatment RIPE latent TB',
      video: [
        { ch: 'El bacilo y sus formas', sc: [
          { v: { k: 'title', t: 'Tuberculosis', s: 'Semana 11 · Neumología' },
            say: 'Semana once: la tuberculosis. México sigue siendo zona endémica y la diabetes es el factor de riesgo que más la empuja aquí. Vas a ver cómo se esconde el bacilo y por qué se trata con cuatro fármacos.' },
          { v: { k: 'case', t: 'Tos y sudores', p: { name: 'Fernando', age: 45, sex: 'H', skin: '#C98B62', hair: '#2A1A12', gown: '#9FD8FF' }, text: 'Diabético mal controlado. Tos de 5 semanas, hemoptisis, fiebre vespertina y sudoración nocturna. Bajó 8 kg. Rx: cavitación apical derecha.', vit: { Tos: '5 sem', Peso: '−8 kg', A1c: '10.2%' } },
            say: 'Conoce a Fernando, de cuarenta y cinco años, diabético con mal control. Tiene cinco semanas con tos, a veces con sangre, fiebre por las tardes, sudoración que le moja la almohada y bajó ocho kilos. La radiografía muestra una cavidad en el vértice derecho.' },
          { v: { k: 'mech', t: 'Del contagio al granuloma dormido',
              nodes: [{ id: 'aer', l: 'Gotitas', ic: 'bacteria', at: [0, 0] }, { id: 'mac', l: 'Macrófago', ic: 'immune', at: [1, 0] }, { id: 'lin', l: 'Linfocitos T', ic: 'cell', st: 'up', at: [2, 0] },
                { id: 'gra', l: 'Granuloma', ic: 'cell', st: 'ok', at: [2, 1] }, { id: 'def', l: 'Defensas bajas', ic: 'glucose', st: 'down', at: [1, 2] }, { id: 'des', l: 'Despierta', ic: 'bacteria', st: 'bad', at: [2, 2] }],
              links: [['aer', 'mac'], ['mac', 'lin'], ['lin', 'gra'], ['gra', 'des'], ['def', 'des']],
              beats: ['aer', 'mac', 'lin', 'gra', 'def', 'des'] },
            say: 'Lo más probable es que Fernando se contagiara hace años, al respirar las gotitas que tosió un enfermo. En el alvéolo, los macrófagos se tragan al bacilo, pero no logran matarlo. Los macrófagos llaman a los linfocitos T, que los activan con interferón gamma y factor de necrosis tumoral. Juntos levantan un muro alrededor del bacilo, el granuloma, y la infección queda dormida: es la tuberculosis latente. Si las defensas bajan, por diabetes mal controlada, VIH o fármacos que bloquean el factor de necrosis tumoral, el muro se debilita. El bacilo despierta, se multiplica y el centro del granuloma se vuelve caseoso.' },
          { v: { k: 'predict', q: 'La reactivación de Fernando fue en el ápice. ¿Por qué ahí?', opts: ['Hay más oxígeno', 'Llega más sangre', 'Entra menos aire'], a: 0,
              then: { k: 'organ', t: 'La caverna de Fernando', scale: 0, stage: 1, ids: ['FMA7338', 'FMA26661', 'FMA7372'],
                ls: ['Caverna: ápice derecho', 'Bronquio: siembra bacilos', 'Ápice izquierdo'] } },
            say: 'Predice. La tuberculosis de Fernando despertó en el ápice, como casi siempre en la reactivación. ¿Por qué ahí y no en las bases?',
            exp: 'Porque ahí hay más oxígeno: en el ápice el aire llega mejor que la sangre, y el bacilo es aerobio estricto. En Fernando, el granuloma del ápice derecho se vació y dejó una caverna llena de bacilos. La caverna se abre al bronquio: siembra otros segmentos y cada tos lanza bacilos al aire. Con frecuencia también se afecta el ápice izquierdo y la enfermedad es bilateral.' },
          { v: { k: 'vs', a: 'Primaria', b: 'Reactivación', rows: [['Cuándo', 'Primer contacto', 'Años después, al bajar las defensas'], ['Lugar', 'Lóbulos medios e inferiores', 'Lóbulos superiores, apicales'], ['Imagen', 'Complejo de Ghon: foco + ganglio hiliar', 'Cavitación, árbol en gemación'], ['Evolución', 'Casi siempre se controla: latente', 'Contagiosa si cavita']] },
            say: 'Compara las dos formas. La primaria es el primer contacto: un foco en los lóbulos medios o inferiores más su ganglio hiliar, el complejo de Ghon, y casi siempre queda latente. La reactivación llega años después a los lóbulos superiores, con cavidades y árbol en gemación en la tomografía, y es la que contagia.' },
          { v: { k: 'list', t: 'Riesgo de reactivación', items: ['VIH: el mayor', 'Diabetes (muy frecuente en México)', 'Anti-TNF, esteroides, trasplante', 'ERC en diálisis, silicosis', 'Desnutrición, alcohol'] },
            say: 'El mayor riesgo de reactivación es el VIH. Le siguen la diabetes, como en Fernando, los bloqueadores del factor de necrosis tumoral, los esteroides y los trasplantes, la enfermedad renal en diálisis, la silicosis, la desnutrición y el alcohol.' },
          { v: { k: 'list', t: 'Formas extrapulmonares', items: ['Ganglionar (escrófula): la más común', 'Pleural: exudado linfocítico, ADA alta', 'Meníngea: base del cráneo, pares craneales', 'Pott: vertebral', 'Renal: piuria estéril; miliar: diseminada'] },
            say: 'Fuera del pulmón, la más común es la ganglionar, la escrófula en el cuello. La pleural da un exudado linfocítico con adenosina desaminasa alta. La meníngea afecta la base del cráneo y los pares craneales. El mal de Pott es vertebral, la renal da piuria estéril y la miliar siembra micronódulos en todo el pulmón.' }
        ] },
        { ch: 'Diagnóstico', sc: [
          { v: { k: 'list', t: 'Sospecha', items: ['Tos de más de 2 a 3 semanas', 'Fiebre vespertina', 'Sudoración nocturna', 'Pérdida de peso', 'Hemoptisis'] },
            say: 'Sospecha tuberculosis ante tos de más de dos o tres semanas, sobre todo con fiebre vespertina, sudoración nocturna, pérdida de peso y hemoptisis.' },
          { v: { k: 'flow', t: 'Confirmar', steps: ['Esputo: Xpert MTB/RIF', 'Baciloscopia seriada (3 muestras)', 'Cultivo con antibiograma: estándar de oro', 'Sin esputo: inducido o lavado bronquial', 'Toda TB: prueba de VIH y glucosa'] },
            say: 'Se confirma en esputo. La prueba molecular Xpert da resultado en dos horas y detecta resistencia a rifampicina. La baciloscopia con Ziehl Neelsen es barata, en tres muestras. El estándar de oro es el cultivo con antibiograma, que tarda de dos a seis semanas. Si no expectora, esputo inducido o lavado broncoalveolar. Y a todo paciente con tuberculosis se le pide prueba de VIH y glucosa.' },
          { v: { k: 'predict', q: 'Fernando tiene una caverna llena de bacilos. ¿Y si le dieras solo isoniazida?', opts: ['Se cura más lento', 'Se vuelve resistente', 'Se cura igual'], a: 1,
              then: { k: 'mech', t: 'Por qué nunca un solo fármaco',
                nodes: [{ id: 'cav', l: 'Caverna', ic: 'lung', st: 'bad', at: [0, 1] }, { id: 'mut', l: 'Mutantes', ic: 'dna', at: [1, 2] }, { id: 'inh', l: 'Monoterapia', ic: 'pill', at: [1, 0] },
                  { id: 'sen', l: 'Sensibles', ic: 'bacteria', st: 'down', at: [2, 1] }, { id: 'res', l: 'Resistentes', ic: 'bacteria', st: 'bad', at: [2, 2] }],
                links: [['cav', 'sen'], ['cav', 'mut'], ['inh', 'sen', 'brake'], ['mut', 'res']],
                beats: ['cav', 'mut', ['inh', 'sen'], 'res'],
                block: { at: 'mut', by: 'RIPE: cuatro juntos', ic: 'pill' } } },
            say: 'Predice. Fernando tiene una caverna llena de bacilos. ¿Qué pasaría si le dieras solo isoniazida?',
            exp: 'Se vuelve resistente: en su caverna hay cientos de millones de bacilos. Por puro azar, más o menos uno de cada millón ya nace resistente a la isoniazida. La isoniazida sola mata a los sensibles, que son casi todos. Los pocos resistentes sobreviven, se multiplican y se quedan con la caverna. Con cuatro fármacos juntos, un bacilo tendría que resistirlos todos a la vez, y eso casi nunca pasa.' },
          { v: { k: 'quiz', q: 'Fernando: Xpert detecta M. tuberculosis, sin resistencia a rifampicina. ¿Esquema?', opts: ['Isoniazida sola, 9 meses', 'RIPE 2 meses + RI 4 meses', 'Levofloxacino, 14 días'], a: 1 },
            say: 'Pausa. El Xpert de Fernando detecta tuberculosis sensible a rifampicina. ¿Qué esquema le das?',
            exp: 'Dos meses de rifampicina, isoniazida, pirazinamida y etambutol, y después cuatro meses de rifampicina con isoniazida, supervisado. La isoniazida sola es un esquema de la forma latente, nunca de la activa.' }
        ] },
        { ch: 'Tratamiento', sc: [
          { v: { k: 'big', h: 'Esquema de TB sensible', t: '2 RIPE + 4 RI', s: 'Fase intensiva de 2 meses y sostén de 4. Supervisado (TAES). Piridoxina con isoniazida.' },
            say: 'El esquema estándar dura seis meses. Fase intensiva de dos meses con cuatro fármacos: rifampicina, isoniazida, pirazinamida y etambutol. Fase de sostén de cuatro meses con rifampicina e isoniazida. Siempre supervisado: alguien ve al paciente tomar cada dosis.' },
          { v: { k: 'mech', t: 'De dónde salen la neuropatía y la gota',
              nodes: [{ id: 'inh', l: 'Isoniazida', ic: 'pill', at: [0, 0] }, { id: 'b6', l: 'Pierde B6', ic: 'enzyme', st: 'down', at: [1, 0] }, { id: 'neu', l: 'Neuropatía', ic: 'muscle', st: 'bad', at: [2, 0] },
                { id: 'pza', l: 'Pirazinamida', ic: 'pill', at: [0, 2] }, { id: 'uri', l: 'Ácido úrico', ic: 'crystal', st: 'up', at: [1, 2] }, { id: 'got', l: 'Gota', ic: 'joint', st: 'bad', at: [2, 2] }],
              links: [['inh', 'b6'], ['b6', 'neu'], ['pza', 'uri'], ['uri', 'got']],
              beats: [['inh', 'b6'], 'neu', 'pza', 'uri', 'got'],
              block: { at: 'inh>b6', by: 'Piridoxina', ic: 'pill' } },
            say: 'La isoniazida se pega a la vitamina B seis, la piridoxina, y hace que se pierda por la orina. Sin esa vitamina sufren los nervios más largos: hormigueo y ardor en los pies, una neuropatía periférica. La pirazinamida se transforma en el cuerpo en un ácido. Ese ácido no deja que el riñón elimine el ácido úrico, y el ácido úrico sube. Con el ácido úrico alto aparece la gota. Por eso Fernando, diabético y con riesgo de neuropatía, recibe piridoxina junto con la isoniazida.' },
          { v: { k: 'vs', tab: 1, t: 'Cada fármaco, su efecto adverso', rows: [['Isoniazida', 'Neuropatía por déficit de B6', 'Hepatitis, lupus inducido'], ['Rifampicina', 'Orina y lágrimas naranjas', 'Inductor: falla el anticonceptivo'], ['Pirazinamida', 'Hiperuricemia y gota', 'La más hepatotóxica'], ['Etambutol', 'Neuritis óptica', 'Pierde la visión de colores']] },
            say: 'Completa la tabla. La isoniazida además da hepatitis y lupus inducido. La rifampicina pinta de naranja la orina y las lágrimas, y acelera el metabolismo de otros fármacos. La pirazinamida es la más hepatotóxica. Y el etambutol da neuritis óptica, con pérdida de la visión de colores.' },
          { v: { k: 'list', t: 'Cuándo se alarga', items: ['Meníngea: 9 a 12 meses + dexametasona', 'Ósea o Pott: 6 a 9 meses', 'Cavitada con cultivo positivo a los 2 meses: 9 meses', 'Pericárdica: valorar esteroide'] },
            say: 'El tratamiento se alarga en la forma meníngea, nueve a doce meses con dexametasona; en la ósea, seis a nueve meses; y en la cavitada que sigue con cultivo positivo a los dos meses, nueve meses. En la pericárdica se valora agregar esteroide.' },
          { v: { k: 'range', t: 'Transaminasas durante el tratamiento', unit: '× normal', min: 0, max: 10,
              bands: [[3, 'Sigue', 'ok'], [5, 'Si síntomas: parar', 'warn'], [10, 'Parar siempre', 'bad']],
              stops: [1.5, 4, 7, 4] },
            say: 'Los fármacos pueden dañar el hígado; con transaminasas por debajo de tres veces el límite normal, se sigue igual. De tres a cinco veces, se suspende todo si hay síntomas, como náusea, dolor abdominal o ictericia. Con cinco veces o más se suspende aunque no haya síntomas. Al mes, Fernando tiene cuatro veces el límite y se siente bien: sigue el tratamiento, con vigilancia estrecha. Si hay que suspender, se reintroducen uno por uno, primero rifampicina y luego isoniazida, para encontrar al culpable.' },
          { v: { k: 'quiz', q: 'Mujer en el mes 2 de RIPE ya no distingue el rojo del verde. ¿Culpable?', opts: ['Isoniazida', 'Rifampicina', 'Etambutol', 'Pirazinamida'], a: 2 },
            say: 'Pausa. Una paciente en el segundo mes de tratamiento ya no distingue el rojo del verde. ¿Qué fármaco es?',
            exp: 'Etambutol. Causa neuritis óptica, y lo primero que se pierde es la visión de colores rojo y verde. Se suspende y se vigila la agudeza visual.' }
        ] },
        { ch: 'Resistencia, VIH y latente', sc: [
          { v: { k: 'list', t: 'TB resistente', items: ['RR: resistente a rifampicina', 'MDR: rifampicina + isoniazida', 'XDR: + fluoroquinolona y bedaquilina o linezolid', 'Régimen oral BPaLM 6 meses'] },
            say: 'La resistente se nombra por lo que falla: resistente a rifampicina; multirresistente si falla rifampicina e isoniazida; y extensamente resistente si además falla una fluoroquinolona y bedaquilina o linezolid. Hoy se trata con un régimen oral de seis meses: bedaquilina, pretomanid, linezolid y moxifloxacino.' },
          { v: { k: 'tip', kind: 'pearl', t: 'TB + VIH: iniciar antirretrovirales en 2 semanas (en meníngea, esperar 4 a 8). Vigila el síndrome de reconstitución inmune.' },
            say: 'Perla: en el paciente con VIH y tuberculosis, se empieza el tratamiento antifímico y los antirretrovirales se inician en las primeras dos semanas. En la meníngea se espera de cuatro a ocho semanas porque la inflamación de la reconstitución inmune puede ser grave.' },
          { v: { k: 'mech', t: 'Qué miden la tuberculina y el IGRA',
              nodes: [{ id: 'bac', l: 'Bacilo', ic: 'bacteria', at: [0, 0] }, { id: 'mem', l: 'Memoria T', ic: 'immune', st: 'up', at: [0, 1] }, { id: 'igr', l: 'IGRA (sangre)', ic: 'rbc', at: [1, 0] },
                { id: 'ppd', l: 'PPD (piel)', ic: 'gauge', at: [1, 2] }, { id: 'bcg', l: 'Vacuna BCG', ic: 'syringe', at: [0, 2] }, { id: 'rx', l: 'Rx de tórax', ic: 'lung', at: [2, 1] }],
              links: [['bac', 'mem'], ['mem', 'igr'], ['mem', 'ppd'], ['bcg', 'ppd'], ['igr', 'rx'], ['ppd', 'rx']],
              beats: ['bac', 'mem', ['igr', 'ppd'], 'bcg', 'rx'] },
            say: 'Ahora la familia: Rosa, la esposa de Fernando, no tiene síntomas, pero el bacilo pudo dejarle su huella. Esa huella son linfocitos T de memoria que reconocen las proteínas del bacilo, esté dormido o activo. La tuberculina en la piel y el ensayo de interferón gamma en sangre solo miden esa memoria: no cuentan bacilos. La vacuna BCG también deja memoria que da positiva la tuberculina, pero no el ensayo en sangre: por eso en vacunados se prefiere el ensayo en sangre. Y como cualquiera de las dos sale positiva en la latente y en la activa, siempre sigue una radiografía de tórax.' },
          { v: { k: 'range', t: 'Tuberculina: cuándo es positiva', unit: 'mm', min: 0, max: 25,
              bands: [[5, 'Negativa', 'ok'], [10, '+ VIH o contacto', 'warn'], [15, '+ diabetes, salud', 'warn'], [25, '+ en cualquiera', 'bad']],
              stops: [3, 7, 12, 18, 8] },
            say: 'Con menos de cinco milímetros de induración, la tuberculina es negativa en cualquier persona. De cinco a nueve es positiva en VIH, contactos de un caso, inmunosuprimidos o fibrosis en la radiografía. De diez a catorce ya es positiva en diabéticos, renales, personal de salud y migrantes. Con quince o más es positiva en cualquier persona. Rosa mide ocho milímetros: como contacto de Fernando es positiva, aunque haya recibido la BCG.' },
          { v: { k: 'flow', t: 'PPD o IGRA positivo', steps: ['Rx de tórax y síntomas', 'Si hay datos: estudiar TB activa', 'Si es normal: TB latente', 'Tratar: 3HP, 4R o isoniazida 6 a 9 meses'] },
            say: 'Una prueba positiva obliga a buscar la forma activa con síntomas y radiografía. Rosa no tiene síntomas y su radiografía es normal: es latente, y se trata para que no se active. Puede recibir isoniazida con rifapentina semanal por tres meses, rifampicina por cuatro meses o isoniazida de seis a nueve meses; Rosa empieza rifampicina.' },
          { v: { k: 'predict', q: 'Rosa toma anticonceptivos orales y empieza rifampicina. ¿Qué pasa con su anticonceptivo?', opts: ['Funciona menos', 'Funciona igual', 'Funciona más'], a: 0,
              then: { k: 'mech', t: 'Rifampicina: el gran inductor',
                nodes: [{ id: 'rif', l: 'Rifampicina', ic: 'pill' }, { id: 'enz', l: 'Enzimas CYP', ic: 'liver', st: 'up' }, { id: 'hor', l: 'Hormonas', ic: 'hormone', st: 'down' }, { id: 'emb', l: 'Sin protección', ic: 'cell', st: 'bad' }],
                links: [['rif', 'enz'], ['enz', 'hor'], ['hor', 'emb']],
                beats: ['rif', 'enz', 'hor', 'emb'] } },
            say: 'Predice. Rosa toma anticonceptivos orales y empieza rifampicina, que acelera el metabolismo de otros fármacos. ¿Qué pasa con su anticonceptivo?',
            exp: 'Funciona menos: es una interacción muy preguntada. La rifampicina enciende las enzimas del hígado que destruyen fármacos, el citocromo P cuatrocientos cincuenta. Esas enzimas destruyen más rápido las hormonas de la pastilla, y sus niveles bajan. Con hormonas bajas la pastilla ya no protege: Rosa necesita un dispositivo intrauterino de cobre o un método de barrera. Lo mismo pasa con la warfarina y con varios antirretrovirales.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Fernando: final del caso', items: ['Xpert positivo, sensible a rifampicina', 'VIH negativo; insulina para la diabetes', 'RIPE supervisado + piridoxina', 'Cultivo negativo al mes 2: sigue RI 4 meses', 'Estudio de contactos en casa'] },
            say: 'Fernando tiene tuberculosis sensible, su prueba de VIH sale negativa y se inicia insulina para su diabetes. Recibe el esquema supervisado con piridoxina, su cultivo se negativiza al segundo mes y completa cuatro meses de rifampicina con isoniazida. Y se estudia a todos sus contactos de casa.' },
          { v: { k: 'tip', kind: 'trap', t: 'PPD positivo ≠ TB latente: primero descarta TB activa con Rx. Dar isoniazida sola a una TB activa genera resistencia.' },
            say: 'La trampa final: una tuberculina positiva no significa tuberculosis latente. Primero descarta la activa con radiografía, porque darle isoniazida sola a una activa genera resistencia.' },
          { v: { k: 'mnemo', t: 'RIPE 2 + RI 4', d: 'Isoniazida: nervios (B6). Rifampicina: naranja e interacciones. Pirazinamida: gota. Etambutol: ojos.' },
            say: 'Llévate esto: rifampicina, isoniazida, pirazinamida y etambutol dos meses, y rifampicina con isoniazida cuatro. Isoniazida, nervios. Rifampicina, naranja e interacciones. Pirazinamida, gota. Etambutol, ojos. Ahora practica en el taller con el algoritmo de la tuberculina y la guardia de Fernando.' }
        ] }
      ],
      sections: [
        { h: 'Patogenia y formas', html: `
<ul>
<li><b>Primaria</b>: foco de Ghon (lóbulos medios/inferiores) + ganglio hiliar = <b>complejo de Ghon</b>; calcificado = complejo de Ranke. Casi siempre controlada → <b>latente</b> (5–10 % se reactiva en la vida).</li>
<li><b>Reactivación</b>: <b>lóbulos superiores</b> (segmentos apicales y posteriores), <b>cavitación</b>, granulomas caseificantes. Riesgo: <b>VIH</b> (el mayor), DM, desnutrición, ERC/diálisis, silicosis, <b>anti-TNF</b>, esteroides, trasplante.</li>
<li>Extrapulmonar: <b>ganglionar</b> (escrófula, la más común), <b>pleural</b> (exudado linfocítico, ADA alto), meníngea (base del cráneo, pares craneales, LCR con glucosa baja), miliar, <b>Pott</b> (vertebral), renal (piuria estéril), pericárdica, intestinal (ileocecal), suprarrenal.</li>
</ul>` },
        { h: 'Diagnóstico', html: `
<ul>
<li>Sospecha: tos &gt;2–3 semanas, fiebre vespertina, <b>sudoración nocturna</b>, pérdida de peso, hemoptisis.</li>
<li>Esputo: <b>baciloscopia (Ziehl-Neelsen)</b> seriada (3 muestras), <b>NAAT/Xpert MTB/RIF</b> (rápido, detecta resistencia a rifampicina), <b>cultivo</b> (estándar de oro; Löwenstein-Jensen o líquido MGIT; 2–6 semanas) con antibiograma. Si no expectora: esputo inducido, lavado broncoalveolar, aspirado gástrico (niños).</li>
<li>Imagen: RX/TC (cavidades apicales, árbol en gemación, adenopatías, miliar).</li>
<li>Extrapulmonar: biopsia con granulomas caseificantes + cultivo/PCR; ADA en líquidos pleural, peritoneal, pericárdico.</li>
<li>Toda TB → <b>prueba de VIH</b> y glucosa.</li>
</ul>` },
        { h: 'Tratamiento de la TB activa', html: `
<ul>
<li><b>Fase intensiva (2 meses)</b>: rifampicina + isoniazida + pirazinamida + etambutol (RIPE, “HRZE”). <b>Fase de sostén (4 meses)</b>: rifampicina + isoniazida. Tratamiento <b>supervisado</b> (TAES/DOTS). Piridoxina con isoniazida en riesgo de neuropatía.</li>
<li>Extender: meníngea (9–12 meses + <b>dexametasona</b>), ósea/Pott (6–9 meses), pericárdica (± esteroides), cavitada con cultivo positivo a los 2 meses (9 meses).</li>
<li>Efectos: <b>isoniazida</b> (hepatitis, neuropatía periférica por déficit de B6, lupus inducido, inhibe CYP), <b>rifampicina</b> (orina y lágrimas naranjas, hepatitis, <b>inductor de CYP</b>: anticonceptivos, warfarina, antirretrovirales → rifabutina con inhibidores de proteasa), <b>pirazinamida</b> (hiperuricemia/gota, hepatitis), <b>etambutol</b> (<b>neuritis óptica</b>: agudeza visual y colores).</li>
<li>Hepatotoxicidad: suspender si ALT &gt;3× con síntomas o &gt;5× sin síntomas; reintroducir uno por uno.</li>
<li><b>TB resistente</b>: RR (rifampicina), MDR (rifampicina + isoniazida), pre-XDR/XDR (+ fluoroquinolona ± bedaquilina/linezolid). Régimen oral corto <b>BPaLM</b> (bedaquilina, pretomanid, linezolid ± moxifloxacino) 6 meses.</li>
<li>VIH: iniciar TAR en 2 semanas (8 semanas en meníngea); vigilar síndrome inflamatorio de reconstitución inmune.</li>
</ul>` },
        { h: 'TB latente', html: `
<ul>
<li>Tamizar a grupos de riesgo: contactos, VIH, candidatos a anti-TNF/trasplante, diálisis, silicosis, personal de salud, migrantes de zonas endémicas.</li>
<li><b>PPD (tuberculina)</b>: positivo ≥<b>5 mm</b> en VIH, contactos, inmunosuprimidos, fibrosis en RX; ≥<b>10 mm</b> en DM, ERC, personal de salud, migrantes, drogas IV, niños &lt;4; ≥<b>15 mm</b> en personas sin riesgo. Falsos +: BCG, micobacterias no TB; falsos −: inmunosupresión. <b>IGRA</b> (QuantiFERON) preferido en vacunados con BCG.</li>
<li>Positivo → <b>RX de tórax</b> (y síntomas) para descartar activa. Si es normal → tratar latente: <b>3HP</b> (isoniazida + rifapentina semanal 3 meses), <b>4R</b> (rifampicina 4 meses), 3HR, o isoniazida 6–9 meses + piridoxina.</li>
<li><b>BCG</b>: protege contra formas graves en niños (meníngea y miliar); no previene la infección del adulto; contraindicada en inmunosuprimidos.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Tos crónica, sudoración y cavidad apical → <b>baciloscopia/Xpert</b> → RIPE.</li>
<li>PPD de 12 mm en diabético con RX normal → <b>TB latente</b>: tratar.</li>
<li>Alteración de la visión de colores en tratamiento → <b>etambutol</b>.</li>
<li>Anticonceptivo que falla en paciente con TB → <b>rifampicina</b>.</li>
<li>Parestesias en pies → <b>isoniazida</b> (piridoxina).</li>
<li>Gota en tratamiento antifímico → <b>pirazinamida</b>.</li>
<li>Antes de infliximab → <b>IGRA/PPD</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'RIPE 2 meses + RI 4 meses', d: 'Isoniazida: neuropatía (B6). Rifampicina: naranja e interacciones. Pirazinamida: gota. Etambutol: ojo (colores).' },
      pearl: 'Toda persona con TB debe hacerse prueba de VIH, y todo paciente con VIH debe tamizarse para TB.',
      trap: 'Un PPD positivo no distingue latente de activa: siempre pide RX de tórax (y baciloscopia si hay síntomas) antes de tratar como latente; si es activa, dar solo isoniazida genera resistencia.',
      guide: [
        'OMS 2022: régimen de 4 meses (rifapentina-moxifloxacino) en mayores de 12 años y BPaLM de 6 meses para TB MDR/RR.',
        'NOM-006-SSA2-2013 (México): tratamiento acortado estrictamente supervisado; tu guía usa el esquema clásico 2HRZE/4HR.'
      ],
      refs: [
        'WHO consolidated guidelines on tuberculosis. Module 4: Treatment, 2022.',
        'Nahid P, et al. Official ATS/CDC/IDSA Clinical Practice Guidelines: Treatment of drug-susceptible tuberculosis. Clin Infect Dis 2016.',
        'Sterling TR, et al. Guidelines for the treatment of latent tuberculosis infection (NTCA/CDC). MMWR 2020.',
        'NOM-006-SSA2-2013, Para la prevención y control de la tuberculosis.'
      ]
    }
  },

  guias: {
    tb: { src: SRC,
      puntos: [
        'Primaria: foco y complejo de Ghon (lóbulos medio/inferior); reactivación: lóbulos superiores con cavitación (VIH, anti-TNF, DM).',
        'Diagnóstico: ≥3 esputos (Ziehl-Neelsen), NAAT (diagnóstico rápido inicial), cultivo (estándar de oro, 2–6 semanas).',
        'PPD: &gt;5 mm (VIH, contactos, inmunosupresión), &gt;10 mm (endémicos, salud, IVDU, DM, ERC, &lt;5 años), &gt;15 mm (sanos); IGRA preferido con BCG.',
        'Activa: 2 meses RIPE + 4 meses RI con piridoxina; meníngea 2 + 7–10 meses con esteroide. Latente: 3HP, 4R o isoniazida 6–9 meses.',
        'Efectos: isoniazida (hepatitis, B6, lupus), rifampicina (CYP, naranja), pirazinamida (hiperuricemia), etambutol (neuropatía óptica).'
      ],
      ojo: ['Para TB resistente la OMS recomienda hoy regímenes orales cortos (<b>BPaLM</b>, 6 meses) en lugar de inyectables (amikacina, estreptomicina).'],
      cards: [['Complejo de Ghon', 'Foco pulmonar + ganglio hiliar (TB primaria)']] }
  },

  cards: [
    ['TB primaria', 'Complejo de Ghon: lóbulos medio/inferior + ganglio hiliar'],
    ['TB de reactivación', 'Lóbulos superiores, cavitación'],
    ['Mayor factor de riesgo de reactivación', 'VIH'],
    ['Diagnóstico rápido de TB', 'Xpert MTB/RIF (detecta resistencia a rifampicina)'],
    ['Estándar de oro', 'Cultivo'],
    ['Tratamiento de TB sensible', '2 meses RIPE + 4 meses RI'],
    ['TB meníngea', '9–12 meses + dexametasona'],
    ['Isoniazida', 'Hepatitis, neuropatía (dar piridoxina), lupus inducido'],
    ['Rifampicina', 'Fluidos naranjas, inductor CYP (anticonceptivos, warfarina)'],
    ['Pirazinamida', 'Hiperuricemia/gota, hepatitis'],
    ['Etambutol', 'Neuritis óptica (agudeza y colores)'],
    ['PPD ≥5 mm positivo en', 'VIH, contactos, inmunosuprimidos'],
    ['PPD ≥10 mm positivo en', 'DM, ERC, personal de salud, migrantes, drogas IV'],
    ['TB latente: regímenes', '3HP, 4R, 3HR o isoniazida 6–9 meses'],
    ['IGRA vs PPD', 'IGRA preferido en vacunados con BCG'],
    ['TB MDR', 'Resistente a rifampicina e isoniazida; BPaLM']
  ],

  questions: [
    q({ id: 'tb-01', dif: 1, stem: 'Hombre de 45 años con DM, tos de 6 semanas, fiebre vespertina, sudoración nocturna, pérdida de peso y cavidad apical derecha. ¿Estudio inicial?', opts: ['Biopsia pulmonar por broncoscopia', 'Baciloscopias de esputo y Xpert MTB/RIF', 'PPD o IGRA para confirmar la infección', 'Broncoscopia con lavado broncoalveolar', 'Hemocultivos y tomografía de tórax con contraste'], ans: 1,
      exp: 'Ante sospecha de TB pulmonar se manda esputo para baciloscopia (BAAR), prueba molecular Xpert MTB/RIF (que además detecta resistencia a rifampicina) y cultivo.', why: ['La biopsia es invasiva y no es el estudio inicial; se reserva cuando el esputo y el lavado no dan el diagnóstico.', '', 'El PPD y el IGRA detectan infección, pero no distinguen latente de activa y no confirman la enfermedad.', 'El lavado broncoalveolar se usa cuando el paciente no expectora o el esputo sale negativo; no es el primer paso.', 'Los hemocultivos no detectan TB pulmonar y la tomografía no confirma el bacilo; primero se estudia el esputo.'], ref: 'ATS/CDC/IDSA 2016' }),
    q({ id: 'tb-02', dif: 1, stem: '¿Cuál es el esquema de tratamiento para TB pulmonar sensible?', opts: ['Isoniazida sola por 9 meses', '2 meses de RIPE + 4 meses de RI', '12 meses de RIPE sin fase de sostén', '2 meses de RIPE + 7 meses de RI', 'Rifampicina sola por 4 meses'], ans: 1,
      exp: 'TB pulmonar sensible: 6 meses supervisados, fase intensiva de 2 meses con 4 fármacos (RIPE/HRZE) y fase de sostén de 4 meses con rifampicina e isoniazida (RI).', why: ['La isoniazida sola por 9 meses trata la TB latente; en TB activa un solo fármaco genera resistencia.', '', 'Dar los cuatro fármacos 12 meses solo añade toxicidad; pirazinamida y etambutol se suspenden a los 2 meses.', 'Prolongar el sostén a 7 meses (9 en total) se indica, por ejemplo, en TB cavitada con cultivo aún positivo al segundo mes.', 'La rifampicina sola por 4 meses (4R) es un esquema de TB latente, no de enfermedad activa.'], ref: 'WHO 2022' }),
    q({ id: 'tb-03', dif: 2, stem: 'Paciente en tratamiento antifímico con disminución de la agudeza visual y de la visión de colores. ¿Fármaco responsable?', opts: ['Isoniazida', 'Rifampicina', 'Pirazinamida', 'Etambutol', 'Estreptomicina'], ans: 3,
      exp: 'El etambutol causa neuritis óptica retrobulbar: baja la agudeza visual y se altera la visión de colores (rojo-verde); se suspende de inmediato.', why: ['La isoniazida causa neuropatía periférica y hepatitis; su efecto típico no es la pérdida de visión de colores.', 'La rifampicina tiñe de naranja orina y lágrimas, induce el CYP450 y causa hepatitis, no neuritis óptica.', 'La pirazinamida produce hiperuricemia con gota y hepatotoxicidad, no alteraciones de la agudeza visual.', '', 'La estreptomicina es un aminoglucósido que causa ototoxicidad y nefrotoxicidad, no neuritis óptica.'], ref: 'ATS/CDC/IDSA 2016' }),
    q({ id: 'tb-04', dif: 2, stem: 'Paciente con TB que refiere parestesias en pies durante el tratamiento. ¿Qué agregas?', opts: ['Cianocobalamina (vitamina B12)', 'Piridoxina (vitamina B6)', 'Tiamina (vitamina B1)', 'Ácido fólico (vitamina B9)', 'Tocoferol (vitamina E)'], ans: 1,
      exp: 'La isoniazida aumenta la eliminación de vitamina B6 y causa neuropatía periférica (parestesias en pies); se previene y trata con piridoxina sin suspender el esquema.', why: ['La B12 trata la neuropatía por déficit de cobalamina (metformina, anemia perniciosa), no la causada por isoniazida.', '', 'La tiamina se da en alcoholismo para prevenir Wernicke; la isoniazida agota la B6, no la B1.', 'El ácido fólico corrige anemia megaloblástica por folato; no previene ni trata la neuropatía por isoniazida.', 'La vitamina E no corrige la neuropatía por isoniazida, que se debe a la pérdida de piridoxina.'], ref: 'ATS/CDC/IDSA 2016' }),
    q({ id: 'tb-05', dif: 2, stem: 'Mujer en tratamiento antifímico que se embaraza pese a usar anticonceptivos orales. ¿Explicación?', opts: ['Inducción del CYP450 por la isoniazida', 'Inducción del CYP450 por la rifampicina', 'Menor absorción intestinal por la pirazinamida', 'Antagonismo hormonal directo del etambutol', 'Falla del método sin relación con los fármacos'], ans: 1,
      exp: 'La rifampicina es un potente inductor del CYP450 y reduce el anticonceptivo; también acelera el metabolismo de warfarina y antirretrovirales, por eso se indica un método no hormonal.', why: ['La isoniazida inhibe el CYP450, no lo induce; por eso eleva niveles de fenitoína, no los baja.', '', 'La pirazinamida no altera la absorción de hormonas; sus efectos adversos son hepatitis e hiperuricemia.', 'El etambutol no tiene efecto hormonal ni interacciones relevantes; su toxicidad típica es la neuritis óptica.', 'La interacción rifampicina-anticonceptivo es conocida y esperable; no debe atribuirse a falla del método.'], ref: 'ATS/CDC/IDSA 2016' }),
    q({ id: 'tb-06', dif: 2, stem: 'Enfermera con PPD de 13 mm, asintomática, RX normal. ¿Conducta?', opts: ['Sin tratamiento; repetir PPD en un año', 'Tratamiento de TB latente con 3HP o 4R', 'RIPE por 6 meses como TB activa', 'Refuerzo con BCG y vigilar síntomas', 'Baciloscopias seriadas antes de decidir'], ans: 1,
      exp: 'Personal de salud: PPD positivo desde 10 mm; asintomática con RX normal = TB latente, que se trata con 3HP, 4R o isoniazida 6 a 9 meses.', why: ['En personal de salud el PPD es positivo desde 10 mm; con 13 mm y RX normal se trata para evitar reactivación.', '', 'Sin síntomas y con RX normal no hay TB activa; RIPE es para enfermedad, no para infección latente.', 'La BCG no trata la infección latente ni previene su reactivación en el adulto; solo protege a niños de formas graves.', 'Asintomática y con RX normal no necesita baciloscopias; se diagnostica latente y se trata directamente.'], ref: 'CDC 2020' }),
    q({ id: 'tb-07', dif: 2, stem: 'Paciente con VIH con PPD de 7 mm y RX normal. ¿Interpretación?', opts: ['Negativo: no requiere tratamiento', 'Positivo: tratar TB latente', 'Dudoso: repetir el PPD en 2 semanas', 'Falso positivo por la BCG', 'Positivo: TB activa, iniciar RIPE'], ans: 1,
      exp: 'En VIH el PPD es positivo desde 5 mm; con RX normal y sin síntomas es TB latente y se trata, porque el VIH es el mayor factor de reactivación.', why: ['En VIH el corte de positividad es 5 mm; con 7 mm el PPD es positivo y se trata la latente.', '', 'Una induración de 7 mm en VIH no es dudosa: rebasa el corte de 5 mm y no requiere repetir la prueba.', 'En VIH la BCG previa no cambia la interpretación; desde 5 mm se considera infección y se trata.', 'La TB activa requiere síntomas o RX anormal; con RX normal y sin síntomas es infección latente.'], ref: 'CDC 2020' }),
    q({ id: 'tb-08', dif: 2, stem: 'Paciente que iniciará adalimumab. IGRA positivo, RX normal. ¿Qué haces?', opts: ['Iniciar adalimumab y vigilar síntomas de TB', 'Tratar TB latente antes de iniciar el anti-TNF', 'Contraindicar cualquier anti-TNF de por vida', 'RIPE por 6 meses antes del anti-TNF', 'Repetir el IGRA y tratar solo si persiste positivo'], ans: 1,
      exp: 'Los anti-TNF reactivan la TB; con IGRA positivo y RX normal se trata la TB latente y el anti-TNF se inicia idealmente tras al menos 1 mes de tratamiento.', why: ['Los anti-TNF reactivan la TB latente con alto riesgo de formas graves; vigilar no basta con IGRA positivo.', '', 'El IGRA positivo no contraindica el anti-TNF de forma permanente; basta con tratar antes la TB latente.', 'Con RX normal y sin síntomas no hay TB activa; RIPE de 6 meses es para enfermedad activa.', 'Un IGRA positivo en candidato a anti-TNF se trata; repetirlo buscando un negativo solo retrasa la profilaxis.'], ref: 'CDC 2020' }),
    q({ id: 'tb-09', dif: 2, stem: 'Paciente en tratamiento con RIPE con ALT 6 veces lo normal sin síntomas. ¿Conducta?', opts: ['Continuar igual y repetir ALT en 2 semanas', 'Suspender y reintroducir los fármacos uno a uno', 'Bajar la dosis de los cuatro fármacos a la mitad', 'Agregar piridoxina y continuar el esquema', 'Cambiar a un esquema para TB MDR'], ans: 1,
      exp: 'Se suspenden los fármacos hepatotóxicos si la ALT es >5 veces el límite sin síntomas o >3 veces con síntomas; al normalizarse se reintroducen uno por uno.', why: ['Una ALT mayor de 5 veces el límite aun sin síntomas obliga a suspender; seguir arriesga una falla hepática.', '', 'Bajar las dosis no evita la hepatitis y favorece la resistencia; hay que suspender y reintroducir.', 'La piridoxina previene la neuropatía por isoniazida, no protege al hígado ni corrige la hepatitis.', 'La hepatitis no es resistencia; tras normalizar la ALT se reintroducen los fármacos de primera línea.'], ref: 'ATS/CDC/IDSA 2016' }),
    q({ id: 'tb-10', dif: 2, stem: 'Paciente con TB meníngea. ¿Qué se agrega al antifímico?', opts: ['Ceftriaxona IV por 14 días', 'Dexametasona por 6 a 8 semanas', 'Inmunoglobulina IV por 5 días', 'Fenitoína profiláctica por 6 meses', 'Manitol IV durante todo el tratamiento'], ans: 1,
      exp: 'La dexametasona, con descenso en 6 a 8 semanas, reduce la mortalidad en TB meníngea; el antifímico dura 9 a 12 meses.', why: ['La ceftriaxona cubre meningitis bacteriana piógena; en TB meníngea confirmada no aporta beneficio.', '', 'La inmunoglobulina IV no ha mostrado beneficio en TB meníngea; se usa en Guillain-Barré o Kawasaki.', 'Los anticonvulsivantes se indican solo si hay crisis convulsivas; no forman parte del tratamiento de rutina de la TB meníngea.', 'El manitol se usa por periodos cortos en hipertensión intracraneal aguda, no de rutina durante todo el tratamiento.'], ref: 'WHO 2022' }),
    q({ id: 'tb-11', dif: 1, stem: '¿Cuál es el estándar de oro para el diagnóstico de TB?', opts: ['Baciloscopia seriada de esputo', 'Cultivo con antibiograma', 'Xpert MTB/RIF en esputo', 'IGRA (QuantiFERON) en sangre', 'Biopsia con granuloma caseificante'], ans: 1,
      exp: 'El cultivo es el estándar de oro: más sensible que la baciloscopia y permite antibiograma, aunque tarda de 2 a 6 semanas.', why: ['La baciloscopia es rápida y barata, pero menos sensible y no distingue M. tuberculosis de otras micobacterias.', '', 'Xpert da resultado en horas y detecta resistencia a rifampicina, pero el cultivo sigue siendo la referencia.', 'El IGRA detecta infección (latente o activa) por respuesta inmune; no confirma enfermedad ni aísla el bacilo.', 'El granuloma caseificante sugiere TB, pero también aparece en hongos como Histoplasma; no aísla al bacilo.'], ref: 'ATS/CDC/IDSA 2016' }),
    q({ id: 'tb-12', dif: 2, stem: 'Xpert detecta M. tuberculosis con resistencia a rifampicina. ¿Qué implica?', opts: ['Falso positivo: iniciar RIPE y esperar cultivo', 'Probable TB MDR: régimen de segunda línea', 'Monorresistencia: isoniazida sola por 9 meses', 'Contaminación: repetir el Xpert en 6 meses', 'TB XDR: cirugía de resección pulmonar'], ans: 1,
      exp: 'La resistencia a rifampicina en Xpert predice TB MDR; se refiere y se trata con un régimen oral para TB resistente, como BPaLM de 6 meses.', why: ['Iniciar RIPE con resistencia a rifampicina detectada lleva a fracaso y amplía la resistencia.', '', 'Isoniazida sola es tratamiento de latente; en TB activa resistente un solo fármaco genera más resistencia.', 'Esperar 6 meses deja al paciente contagiando y empeorando; la resistencia se trata de inmediato.', 'XDR exige también resistencia a fluoroquinolona y a bedaquilina o linezolid; Xpert MTB/RIF solo detecta la de rifampicina.'], ref: 'WHO 2022' }),
    q({ id: 'tb-13', dif: 2, stem: 'Paciente con TB que en el tratamiento presenta dolor e inflamación del primer ortejo con ácido úrico alto. ¿Fármaco?', opts: ['Isoniazida', 'Rifampicina', 'Pirazinamida', 'Etambutol', 'Estreptomicina'], ans: 2,
      exp: 'La pirazinamida reduce la excreción renal de ácido úrico: produce hiperuricemia y gota; el etambutol la eleva menos.', why: ['La isoniazida causa neuropatía periférica y hepatitis, no hiperuricemia ni gota.', 'La rifampicina tiñe de naranja los fluidos e induce el CYP450; no eleva el ácido úrico.', '', 'El etambutol puede elevar algo el ácido úrico, pero el causante clásico de gota es la pirazinamida.', 'La estreptomicina causa ototoxicidad y nefrotoxicidad, no hiperuricemia ni ataques de gota.'], ref: 'ATS/CDC/IDSA 2016' }),
    q({ id: 'tb-14', dif: 2, stem: '¿Qué estudio pides a todo paciente recién diagnosticado con TB?', opts: ['TC de cráneo y punción lumbar', 'Prueba de VIH y glucosa', 'Ecocardiograma y ECG', 'Densitometría y calcio sérico', 'Perfil tiroideo y cortisol'], ans: 1,
      exp: 'El VIH cambia el pronóstico y el manejo (TAR); la DM es factor de riesgo común en México.', why: ['La TC y la punción lumbar se piden solo si hay datos de TB meníngea, como cefalea o pares craneales.', '', 'El ecocardiograma se pide si hay sospecha de pericarditis tuberculosa, no de rutina en todo paciente.', 'La densitometría no forma parte del estudio inicial de TB; no cambia el tratamiento antifímico.', 'El cortisol se mide solo si hay datos de insuficiencia suprarrenal por TB; no es un estudio de rutina.'], ref: 'WHO 2022' }),
    q({ id: 'tb-15', dif: 2, stem: 'Niño con dolor lumbar, giba dorsal y destrucción de dos cuerpos vertebrales con absceso paravertebral. ¿Diagnóstico?', opts: ['Espondilodiscitis por S. aureus', 'Espondilitis tuberculosa', 'Leucemia linfoblástica aguda', 'Escoliosis idiopática', 'Histiocitosis de Langerhans'], ans: 1,
      exp: 'Espondilitis tuberculosa (mal de Pott): afecta discos y cuerpos vertebrales contiguos con abscesos fríos y giba; requiere tratamiento antifímico prolongado.', why: ['La piógena por S. aureus suele ser aguda, con fiebre alta; la giba y dos cuerpos destruidos con absceso frío son típicos de Pott.', '', 'La leucemia da dolor óseo y aplastamientos vertebrales, pero no absceso paravertebral ni destrucción del disco entre dos vértebras.', 'La escoliosis es una curva lateral sin destrucción vertebral, dolor intenso ni absceso paravertebral.', 'La histiocitosis aplana una sola vértebra (vértebra plana) sin absceso paravertebral ni giba angular.'], ref: 'WHO 2022' })
  ]
};
