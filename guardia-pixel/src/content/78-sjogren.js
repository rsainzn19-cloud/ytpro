// Tema 63 · Síndrome de Sjögren y fibromialgia (Reumatología, semana 10)
const T = { topic: 'sjogren', subj: 'reuma' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    sjogren: {
      hook: 'Sjögren: ojo y boca secos + anti-Ro/La; vigila el linfoma (parótida que crece, crioglobulinas, C4 bajo). Fibromialgia: dolor difuso de más de 3 meses con fatiga y sueño no reparador, laboratorio normal; se trata con ejercicio, sueño y TCC, no con opioides.',
      nn: [], yt: 'Sjogren syndrome fibromyalgia',
      video: [
        { ch: 'Sjögren: la epitelitis autoinmune', sc: [
          { v: { k: 'title', t: 'Sjögren y fibromialgia', s: 'Semana 10 · Reumatología' },
            say: 'Semana diez de Reumatología: el síndrome de Sjögren y la fibromialgia. Dos temas muy distintos que tu temario junta. En Sjögren vas a aprender a diagnosticar la sequedad autoinmune y a no olvidar el linfoma. En fibromialgia, a diagnosticarla sin estudios de más y a tratarla sin opioides.' },
          { v: { k: 'case', t: 'Ojos con arena', p: { name: 'Patricia', age: 52, sex: 'M', skin: '#E2B08A', hair: '#5A4A3A', gown: '#C6E84A' }, text: 'Un año con sensación de arena en los ojos y boca seca: necesita agua para tragar pan. Caries nuevas. Parótidas crecidas de forma intermitente. Artralgias.', vit: { VSG: '52', 'Anti-Ro': '+', Schirmer: '3 mm' } },
            say: 'Patricia tiene cincuenta y dos años y un año con sensación de arena en los ojos y boca seca: necesita agua para tragar el pan, y le salieron caries nuevas. Sus parótidas se hinchan a ratos y le duelen las articulaciones.' },
          { v: { k: 'mech', t: 'Por qué se seca todo: linfocitos en las glándulas',
              nodes: [{ id: 'lt', l: 'Linfocitos', ic: 'immune', st: 'up', at: [0, 0] }, { id: 'aci', l: 'Acinos', ic: 'cell', st: 'bad', at: [1, 0] }, { id: 'sec', l: 'Lágrima/saliva', ic: 'fluid', st: 'down', at: [2, 0] },
                { id: 'car', l: 'Caries, hongos', ic: 'bacteria', st: 'bad', at: [2, 1] }, { id: 'lb', l: 'Anti-Ro, FR', ic: 'antibody', st: 'up', at: [0, 1] }, { id: 'vsg', l: 'VSG alta', ic: 'gauge', st: 'up', at: [1, 1] }],
              links: [['lt', 'aci'], ['aci', 'sec'], ['sec', 'car'], ['lt', 'lb'], ['lb', 'vsg']],
              beats: ['lt', 'aci', 'sec', 'car', 'lb', 'vsg'] },
            say: 'Los linfocitos invaden las glándulas que fabrican lágrima y saliva: por eso la llaman epitelitis autoinmune. Ahí destruyen poco a poco los acinos, las bolsitas que producen la secreción. Baja la lágrima y baja la saliva: ojo seco con arena, la queratoconjuntivitis, y boca seca, la xerostomía. Sin saliva que lave la boca crecen bacterias y hongos: caries nuevas, como las de Patricia, y candidiasis. Los linfocitos B, sobreestimulados, fabrican anticuerpos: anti Ro, anti La y factor reumatoide. Tantos anticuerpos llenan la sangre de inmunoglobulinas, y por eso su sedimentación está en cincuenta y dos. Afecta a nueve mujeres por cada hombre, de cuarenta a sesenta años, y puede ser primario o acompañar a la artritis reumatoide o al lupus.' },
          { v: { k: 'list', t: 'Fuera de las glándulas', items: ['Artralgias, Raynaud', 'Púrpura por crioglobulinas', 'Pulmón: intersticial', 'Neuropatía periférica', 'Citopenias', 'Riñón: túbulos'] },
            say: 'Fuera de las glándulas: artralgias y Raynaud, púrpura palpable por vasculitis crioglobulinémica, enfermedad pulmonar intersticial, neuropatía periférica y citopenias. Y el riñón, que vale la pena ver de cerca.' },
          { v: { k: 'organ', t: 'El riñón en Sjögren: túbulos, no glomérulos', ids: ['right-kidney', 'left-kidney', 'right-ureter'],
              ls: ['Intersticio y túbulos', 'Nefrocalcinosis', 'Uréter: litos'], at: [0, 1, 2, 3] },
            say: 'Mira el riñón de Patricia. Los mismos linfocitos infiltran el intersticio que rodea a los túbulos: nefritis tubulointersticial, con poca proteinuria. Con el tiempo se depositan cristales de calcio dentro del riñón: nefrocalcinosis. Y bajan litos por el uréter: cólico renal. Una mujer con boca seca, potasio bajo y litos te debe hacer pensar en Sjögren.' },
          { v: { k: 'predict', q: 'Patricia: acidosis metabólica y potasio de 2.9. ¿Cómo esperas el pH de su orina?', opts: ['Ácido, menor de 5.5', 'Alcalino, mayor de 5.5'], a: 1,
              then: { k: 'mech', t: 'Acidosis tubular distal',
                nodes: [{ id: 'tub', l: 'Túbulo distal', ic: 'kidney', st: 'bad', at: [1, 0] }, { id: 'h', l: 'Acidosis', ic: 'acid', st: 'up', at: [0, 1] }, { id: 'ph', l: 'Orina pH >5.5', ic: 'fluid', st: 'up', at: [1, 1] },
                  { id: 'k', l: 'Hipokalemia', ic: 'k', st: 'down', at: [2, 1] }, { id: 'lit', l: 'Litos', ic: 'stone', st: 'bad', at: [1, 2] }],
                links: [['tub', 'h'], ['tub', 'ph'], ['tub', 'k'], ['h', 'lit'], ['ph', 'lit']],
                beats: ['tub', ['h', 'ph'], 'k', 'lit'],
                block: [{ at: 'h', by: 'Citrato de potasio', ic: 'pill' }, { at: 'k', by: 'El potasio del citrato', ic: 'pill' }] } },
            say: 'Predice. Los laboratorios de Patricia muestran acidosis metabólica y potasio de dos punto nueve. ¿Cómo esperas el pH de su orina?',
            exp: 'Alcalino, arriba de cinco punto cinco, aunque su sangre esté ácida: el túbulo distal infiltrado ya no secreta ácido. El ácido se queda en la sangre, acidosis metabólica, y la orina no logra acidificarse. Como el túbulo ya no puede cambiar sodio por ácido, lo cambia por potasio, que se va en la orina: hipokalemia y debilidad. La acidosis sube el calcio y baja el citrato en la orina: se forman litos y nefrocalcinosis. El citrato de potasio corrige la acidosis y así frena los litos. Y su potasio repone el que se perdió.' }
        ] },
        { ch: 'Diagnóstico', sc: [
          { v: { k: 'flow', t: 'Criterios ACR/EULAR 2016 (4 o más)', steps: ['Biopsia de glándula salival menor: foco ≥1 (3 puntos)', 'Anti-Ro/SSA positivo (3 puntos)', 'Tinción ocular ≥5 (1 punto)', 'Schirmer ≤5 mm en 5 min (1 punto)', 'Flujo salival bajo (1 punto)'] },
            say: 'Se clasifica con los criterios de ACR y EULAR de dos mil dieciséis: se necesitan cuatro puntos. La biopsia de glándula salival menor del labio con al menos un foco de cincuenta linfocitos por cada cuatro milímetros cuadrados vale tres; los anti Ro positivos valen tres; y valen uno cada una la tinción ocular alterada, la prueba de Schirmer de cinco milímetros o menos en cinco minutos y el flujo salival bajo.' },
          { v: { k: 'range', t: 'Prueba de Schirmer', unit: 'mm en 5 min', min: 0, max: 30,
              bands: [[5, 'Seco: suma 1 punto', 'bad'], [10, 'Zona gris', 'warn'], [30, 'Normal', 'ok']],
              stops: [20, 8, 3] },
            say: 'La prueba de Schirmer mide cuánto moja la lágrima una tira de papel en el párpado en cinco minutos: lo normal es más de diez milímetros. Entre cinco y diez es zona gris, y todavía no suma. Cinco o menos suma un punto, y Patricia moja apenas tres milímetros.' },
          { v: { k: 'list', t: 'Laboratorio', items: ['ANA positivos, factor reumatoide positivo', 'Anti-Ro (SSA) y anti-La (SSB)', 'Hipergammaglobulinemia, VSG alta', 'Descarta: VHC, VIH, IgG4, sarcoidosis, radioterapia'] },
            say: 'En el laboratorio hay ANA y factor reumatoide positivos, anti Ro y anti La, hipergammaglobulinemia y sedimentación alta. Antes de diagnosticarlo se descartan otras causas de sequedad: hepatitis C, VIH, enfermedad por IgG cuatro, sarcoidosis, radioterapia de cabeza y cuello, y fármacos anticolinérgicos.' },
          { v: { k: 'quiz', q: 'Patricia: anti-Ro positivo, Schirmer 3 mm y biopsia con foco 2. ¿Cumple criterios?', opts: ['No: falta el anti-La', 'Sí: suma siete puntos', 'No: falta la parótida'], a: 1 },
            say: 'Pausa. Patricia tiene anti Ro positivo, Schirmer de tres milímetros y la biopsia de labio muestra un foco de dos. ¿Cumple criterios?',
            exp: 'Sí: anti Ro vale tres, la biopsia tres y el Schirmer uno, siete puntos. El anti La ya no forma parte de los criterios.' }
        ] },
        { ch: 'Linfoma y tratamiento', sc: [
          { v: { k: 'mech', t: 'Del linfocito B activado al linfoma',
              nodes: [{ id: 'gla', l: 'Glándula', ic: 'cell', st: 'bad', at: [0, 0] }, { id: 'lb', l: 'Linfocito B', ic: 'immune', st: 'up', at: [1, 0] }, { id: 'clo', l: 'Clon B', ic: 'dna', st: 'bad', at: [2, 0] },
                { id: 'lin', l: 'Linfoma MALT', ic: 'lymph', st: 'bad', at: [2, 1] }, { id: 'cri', l: 'Crioglobulina', ic: 'antibody', st: 'up', at: [1, 1] },
                { id: 'c4', l: 'C4 bajo', ic: 'enzyme', st: 'down', at: [0, 1] }, { id: 'pur', l: 'Púrpura', ic: 'vessel', st: 'bad', at: [1, 2] }],
              links: [['gla', 'lb'], ['lb', 'clo'], ['clo', 'lin'], ['lb', 'cri'], ['cri', 'c4'], ['cri', 'pur']],
              beats: ['gla', 'lb', 'clo', 'lin', 'cri', ['c4', 'pur']], at: [0, 2, 3, 4, 5, 6] },
            say: 'La complicación que no puedes olvidar es el linfoma. La glándula inflamada estimula a los linfocitos B durante años, sin descanso. Los linfocitos B se multiplican una y otra vez, y cada división es una oportunidad de error. Tarde o temprano un clon escapa al control y crece solo. Ese clon es un linfoma B de la zona marginal, tipo MALT, casi siempre en la parótida: quince a veinte veces más frecuente. Los mismos linfocitos B fabrican crioglobulinas, anticuerpos que se precipitan con el frío. Las crioglobulinas gastan el C cuatro y tapan vasos pequeños de la piel: púrpura palpable. Por eso una parótida que crece sin parar, púrpura, crioglobulinas, C cuatro bajo o citopenias obligan a buscar linfoma.' },
          { v: { k: 'vs', tab: 1, t: 'Sjögren: tratamiento por problema', rows: [['Ojo seco', 'Lágrimas artificiales sin conservadores', 'Ciclosporina tópica'], ['Boca seca', 'Pilocarpina o cevimelina', 'Flúor, higiene dental'], ['Artralgias, piel', 'Hidroxicloroquina', '—'], ['Órganos graves, vasculitis', 'Glucocorticoide + rituximab o ciclofosfamida', '—']] },
            say: 'El tratamiento es sobre todo sintomático: lágrimas artificiales sin conservadores y ciclosporina tópica para el ojo. Para la boca, pilocarpina o cevimelina, que estimulan los receptores muscarínicos de las glándulas que quedan, más flúor e higiene dental. Hidroxicloroquina para artralgias y piel. Y si hay afección grave de órganos o vasculitis, glucocorticoide con rituximab o ciclofosfamida.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Embarazada con anti-Ro: vigilar el PR fetal entre las semanas 16 y 26 por riesgo de bloqueo AV congénito; hidroxicloroquina lo reduce.' },
            say: 'Perla: una embarazada con anti Ro, por Sjögren o lupus, tiene riesgo de que su bebé tenga bloqueo auriculoventricular congénito. Se vigila el PR fetal entre las semanas dieciséis y veintiséis, y la hidroxicloroquina reduce el riesgo.' }
        ] },
        { ch: 'Fibromialgia', sc: [
          { v: { k: 'case', t: 'Me duele todo', p: { name: 'Gabriela', age: 41, sex: 'M', skin: '#D9A07A', hair: '#2A1A12', gown: '#C6E84A' }, text: 'Dos años con dolor en todo el cuerpo, cansancio, sueño no reparador, colon irritable y "niebla mental". Exploración articular normal.', vit: { Dolor: '2 años', Sueño: 'No reparador', Sinovitis: 'No' } },
            say: 'Gabriela tiene cuarenta y un años y dos años con dolor en todo el cuerpo, cansancio, sueño que no descansa, colon irritable y dificultad para concentrarse. Sus articulaciones no están inflamadas y tiene fuerza normal.' },
          { v: { k: 'mech', t: 'Fibromialgia: el volumen del dolor al máximo',
              nodes: [{ id: 'sen', l: 'Señal normal', ic: 'receptor', at: [0, 0] }, { id: 'amp', l: 'Amplificador', ic: 'brain', st: 'up', at: [1, 0] }, { id: 'dol', l: 'Dolor difuso', ic: 'muscle', st: 'bad', at: [2, 0] },
                { id: 'fre', l: 'Freno central', ic: 'hormone', st: 'down', at: [1, 1] }, { id: 'fat', l: 'Fatiga, niebla', ic: 'brain', st: 'bad', at: [2, 1] }],
              links: [['sen', 'amp'], ['amp', 'dol'], ['fre', 'amp', 'brake'], ['amp', 'fat']],
              beats: ['sen', 'amp', 'dol', 'fre', 'fat'],
              block: { at: 'sen>amp', by: 'Ejercicio, duloxetina', ic: 'pill' } },
            say: 'En la fibromialgia los tejidos están sanos: músculos y articulaciones mandan señales normales. Pero la médula y el cerebro las amplifican, como un radio con el volumen al máximo: es la sensibilización central. Por eso un roce o una presión leve se sienten como dolor, en todo el cuerpo. Además falla el freno natural del dolor, que baja desde el cerebro con serotonina y noradrenalina. El mismo cerebro alterado da fatiga, sueño que no descansa y niebla mental. El ejercicio y fármacos como la duloxetina o la amitriptilina refuerzan ese freno y bajan el volumen. Afecta sobre todo a mujeres de veinte a cincuenta años, y se asocia a ansiedad, depresión, colon irritable y migraña.' },
          { v: { k: 'predict', q: 'Con este mecanismo, ¿cómo esperas la VSG y la CK de Gabriela?', opts: ['Altas', 'Normales'], a: 1,
              then: { k: 'tip', kind: 'trap', t: 'Fibromialgia con VSG o CK altas: no es fibromialgia (o hay algo más). Busca polimialgia, miositis, hipotiroidismo.' } },
            say: 'Predice. Con lo que acabas de ver, ¿cómo esperas la sedimentación y la CK de Gabriela?',
            exp: 'Normales: el problema está en cómo el sistema nervioso procesa el dolor, no en el músculo ni en la articulación. Sin inflamación ni fibras rotas, la sedimentación y la CK salen normales. Solo se pide un laboratorio mínimo, biometría, sedimentación o proteína C reactiva, TSH y CK, para descartar otra causa. Si algo sale alto, no es fibromialgia o hay algo más: polimialgia, miositis o hipotiroidismo.' },
          { v: { k: 'range', t: 'Índice de dolor generalizado', unit: 'de 19 zonas', min: 0, max: 19,
              bands: [[3, 'No alcanza', 'ok'], [6, '4–6: gravedad ≥9', 'warn'], [19, '≥7: gravedad ≥5', 'bad']],
              stops: [2, 5, 14], at: [0, 2, 3] },
            say: 'El diagnóstico es clínico: cuenta en cuántas de diecinueve zonas del cuerpo le dolió la última semana, el índice de dolor generalizado. Con muy pocas zonas no alcanza. De cuatro a seis zonas se necesita una escala de gravedad de síntomas de nueve o más, que mide fatiga, sueño y niebla mental. Con siete zonas o más basta una escala de cinco o más, y Gabriela marca catorce. Además, el dolor debe estar en cuatro de cinco regiones por tres meses o más; ya no se buscan puntos dolorosos, y puede coexistir con artritis reumatoide o lupus.' },
          { v: { k: 'predict', q: 'Si Gabriela toma oxicodona por meses, ¿qué pasa con su dolor?', opts: ['Mejora mucho', 'Igual o peor'], a: 1,
              then: { k: 'mech', t: 'Opioides en fibromialgia: más volumen',
                nodes: [{ id: 'op', l: 'Opioide diario', ic: 'pill', st: 'up', at: [0, 0] }, { id: 'amp', l: 'Amplificador', ic: 'brain', st: 'up', at: [1, 0] },
                  { id: 'dol', l: 'Más dolor', ic: 'muscle', st: 'bad', at: [2, 0] }, { id: 'dep', l: 'Dependencia', ic: 'brain', st: 'bad', at: [1, 1] }],
                links: [['op', 'amp'], ['amp', 'dol'], ['op', 'dep']],
                beats: ['op', 'amp', 'dol', 'dep'] } },
            say: 'Predice. Si Gabriela toma oxicodona por meses, ¿qué pasa con su dolor?',
            exp: 'Igual o peor: el opioide no baja el volumen del amplificador. Usado por meses, sensibiliza todavía más la médula: es la hiperalgesia por opioides. El dolor crece y se piden dosis mayores, en un círculo. Y llegan la tolerancia y la dependencia, sin beneficio.' },
          { v: { k: 'vs', tab: 1, t: 'Fibromialgia: qué sí y qué no', rows: [['Lo más eficaz', 'Ejercicio aeróbico gradual', 'Con educación, TCC e higiene del sueño'], ['Si hacen falta fármacos', 'Amitriptilina baja, duloxetina, milnaciprán o pregabalina', '—'], ['No sirven', 'Esteroides y opioides', 'AINE: poco efecto. Estudios de más: no']] },
            say: 'El tratamiento más eficaz es el ejercicio aeróbico gradual, con educación, terapia cognitivo conductual e higiene del sueño. Si hacen falta fármacos: amitriptilina a dosis baja en la noche, duloxetina o milnaciprán, o pregabalina. Los esteroides no sirven, porque no hay inflamación, y los antiinflamatorios ayudan poco.' },
          { v: { k: 'quiz', q: 'Gabriela pide algo fuerte para el dolor. ¿Qué es lo más eficaz?', opts: ['Tramadol cada ocho horas', 'Ejercicio aeróbico gradual', 'Prednisona en dosis baja', 'Reposo en cama dos semanas'], a: 1 },
            say: 'Pausa. Gabriela pide algo fuerte para el dolor. ¿Qué es lo más eficaz?',
            exp: 'Ejercicio aeróbico gradual con educación y terapia cognitivo conductual, y si hace falta, amitriptilina en dosis baja o duloxetina. Los opioides y los esteroides no están indicados.' }
        ] },
        { ch: 'Cierre de los casos', sc: [
          { v: { k: 'list', t: 'Patricia y Gabriela', items: ['Patricia: Sjögren primario; lágrimas, pilocarpina, hidroxicloroquina', 'Patricia: acidosis tubular → citrato de potasio', 'Patricia: C4 normal, sin crioglobulinas; vigilar parótidas', 'Gabriela: fibromialgia; ejercicio, TCC, sueño', 'Gabriela: amitriptilina 10 mg; sin opioides'] },
            say: 'Patricia tiene Sjögren primario: recibe lágrimas sin conservadores, pilocarpina e hidroxicloroquina, y citrato de potasio para su acidosis tubular. Su C cuatro es normal y no tiene crioglobulinas, pero se vigilarán sus parótidas. Gabriela tiene fibromialgia con laboratorio normal: inicia ejercicio, terapia cognitivo conductual, higiene del sueño y amitriptilina diez miligramos en la noche, sin opioides.' },
          { v: { k: 'mnemo', t: 'Sjögren: seco + Ro/La + vigila linfoma · Fibro: dolor difuso, labs normales, ejercicio', d: 'Criterios Sjögren ≥4: biopsia 3, anti-Ro 3, Schirmer 1, tinción 1, flujo 1. Fibromialgia: sin opioides ni esteroides.' },
            say: 'Llévate esto: Sjögren es sequedad con anti Ro, y siempre vigila el linfoma. Fibromialgia es dolor difuso con laboratorio normal, y se trata con ejercicio, no con opioides. Ahora practica en el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Síndrome de Sjögren: clínica', html: `
<ul>
<li>Infiltrado linfocítico de glándulas exocrinas; mujeres 40–60 años. <b>Primario</b> o <b>secundario</b> (AR, LES, esclerosis sistémica).</li>
<li>Glandular: <b>queratoconjuntivitis seca</b> (arena, ardor), <b>xerostomía</b> (caries, candidiasis, disfagia para secos), crecimiento parotídeo, sequedad vaginal, cutánea y traqueal.</li>
<li>Extraglandular: artralgias/artritis no erosiva, Raynaud, <b>púrpura por crioglobulinemia</b>, EPI (NSIP, neumonía intersticial linfocítica), <b>nefritis intersticial con acidosis tubular distal</b> (hipokalemia, litiasis), neuropatía periférica (sensitiva), citopenias, tiroiditis autoinmune.</li>
</ul>` },
        { h: 'Diagnóstico', html: `
<ul>
<li><b>ACR/EULAR 2016</b> (≥4 puntos, con síntomas de sequedad): biopsia de glándula salival menor con focus score ≥1 (<b>3</b>), <b>anti-Ro/SSA</b> (<b>3</b>), tinción ocular ≥5 (1), <b>Schirmer ≤5 mm/5 min</b> (1), flujo salival no estimulado ≤0.1 mL/min (1).</li>
<li>Laboratorio: ANA, FR, anti-Ro/La, hipergammaglobulinemia policlonal, VSG alta, leucopenia.</li>
<li>Excluir: radioterapia de cabeza y cuello, <b>VHC</b>, VIH, sarcoidosis, amiloidosis, enfermedad por <b>IgG4</b>, injerto contra huésped; fármacos anticolinérgicos.</li>
</ul>` },
        { h: 'Linfoma y tratamiento', html: `
<ul>
<li>Riesgo de <b>linfoma no Hodgkin B</b> (zona marginal/MALT, parótida) 15–20 veces mayor. Predictores: crecimiento parotídeo persistente, <b>púrpura</b>, <b>crioglobulinemia</b>, <b>C4 bajo</b>, linfopenia, componente monoclonal, centros germinales en la biopsia.</li>
<li>Sequedad: lágrimas sin conservadores, <b>ciclosporina tópica</b>, tapones lagrimales; saliva artificial, <b>pilocarpina o cevimelina</b> (agonistas muscarínicos), flúor y revisión dental.</li>
<li>Sistémico: <b>hidroxicloroquina</b> (artralgias y piel; mejora poco la fatiga y la sequedad); afección grave o vasculitis: glucocorticoide + <b>rituximab</b> o ciclofosfamida; EPI: micofenolato.</li>
<li>Embarazo con anti-Ro: riesgo de <b>bloqueo AV congénito</b> y lupus neonatal; ecocardiografía fetal (PR) semanas 16–26; hidroxicloroquina reduce el riesgo.</li>
</ul>` },
        { h: 'Fibromialgia: diagnóstico', html: `
<ul>
<li>Dolor crónico generalizado por <b>sensibilización central</b> (alodinia, hiperalgesia). Mujeres 20–50 años; asociada a ansiedad, depresión, SII, migraña, disfunción temporomandibular, cistitis intersticial.</li>
<li><b>ACR 2016</b>: dolor generalizado (≥4 de 5 regiones), ≥3 meses, <b>WPI ≥7 y SSS ≥5</b> (o WPI 4–6 y SSS ≥9). Ya no se requieren los 18 puntos dolorosos. El diagnóstico <b>no excluye</b> otra enfermedad.</li>
<li>Laboratorio mínimo: BH, VSG/PCR, TSH, CK (y vitamina D según el caso). Evitar estudios innecesarios (ANA de rutina sin datos de autoinmunidad).</li>
<li>VSG o CK altas, debilidad, artritis, fiebre o pérdida de peso → busca otra causa (polimialgia, miositis, hipotiroidismo, AR, LES).</li>
</ul>` },
        { h: 'Fibromialgia: tratamiento', html: `
<ul>
<li><b>No farmacológico primero</b> (EULAR 2016): educación, <b>ejercicio aeróbico y de fuerza gradual</b> (la recomendación más fuerte), terapia cognitivo-conductual, higiene del sueño, hidroterapia, tai chi o yoga.</li>
<li>Fármacos si hace falta: <b>amitriptilina</b> en dosis baja (10–25 mg en la noche; sueño), <b>duloxetina</b> o milnaciprán (dolor + depresión), <b>pregabalina</b> (sueño, dolor), ciclobenzaprina.</li>
<li><b>No</b>: opioides fuertes (hiperalgesia, dependencia), glucocorticoides, AINE como base.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Ojos y boca secos, parótidas grandes, anti-Ro + → <b>Sjögren</b>; prueba de Schirmer y biopsia de labio.</li>
<li>Sjögren con parótida que crece de forma persistente, púrpura y C4 bajo → <b>linfoma MALT</b>.</li>
<li>Sjögren con hipokalemia y pH urinario alto → <b>acidosis tubular distal</b>.</li>
<li>Sequedad con hepatitis C → excluir antes de diagnosticar Sjögren.</li>
<li>Dolor difuso de 2 años, fatiga, sueño no reparador y laboratorio normal → <b>fibromialgia</b> → ejercicio aeróbico.</li>
<li>Mejor tratamiento de la fibromialgia → <b>ejercicio</b>; fármaco para dolor con insomnio → amitriptilina.</li>
</ul>` }
      ],
      mnemo: { t: 'Seco + Ro + vigila linfoma · Dolor difuso + labs normales + ejercicio', d: 'Sjögren ≥4 puntos (biopsia 3, anti-Ro 3, Schirmer, tinción, flujo 1). Fibromialgia: sin opioides.' },
      pearl: 'En Sjögren, la parótida que crece persistentemente con púrpura, crioglobulinas o C4 bajo obliga a descartar linfoma.',
      trap: 'Un dolor generalizado con VSG o CK altas no es fibromialgia hasta descartar polimialgia, miositis o hipotiroidismo; y los opioides no se usan en fibromialgia.',
      guide: [
        'ACR/EULAR 2016 para Sjögren (el anti-La ya no es criterio) y EULAR 2019 para su tratamiento sistémico.',
        'ACR 2016 (revisión de criterios) y EULAR 2016 para fibromialgia: el ejercicio es la intervención con mejor evidencia.',
        'No encontré una guía de Reuma de tu rotación en Drive; si tu profesor tiene diapositivas, compártelas y ajusto los puntos.'
      ],
      refs: [
        'Shiboski CH, et al. 2016 ACR/EULAR classification criteria for primary Sjögren’s syndrome. Ann Rheum Dis 2017.',
        'Ramos-Casals M, et al. EULAR recommendations for the management of Sjögren’s syndrome. Ann Rheum Dis 2020.',
        'Wolfe F, et al. 2016 Revisions to the 2010/2011 fibromyalgia diagnostic criteria. Semin Arthritis Rheum 2016.',
        'Macfarlane GJ, et al. EULAR revised recommendations for the management of fibromyalgia. Ann Rheum Dis 2017.'
      ]
    }
  },

  cards: [
    ['Anticuerpos de Sjögren', 'Anti-Ro/SSA (criterio, 3 puntos) y anti-La/SSB'],
    ['Biopsia en Sjögren', 'Glándula salival menor (labio): focus score ≥1 = 3 puntos'],
    ['Prueba de Schirmer positiva', '≤5 mm en 5 minutos'],
    ['Linfoma en Sjögren', 'B de zona marginal (MALT) de parótida; riesgo 15–20 veces'],
    ['Predictores de linfoma en Sjögren', 'Parótida que crece, púrpura, crioglobulinas, C4 bajo, citopenias'],
    ['Alteración renal típica de Sjögren', 'Nefritis intersticial con acidosis tubular distal (hipokalemia)'],
    ['Boca seca en Sjögren: fármaco', 'Pilocarpina o cevimelina'],
    ['Antes de diagnosticar Sjögren, excluir', 'VHC, VIH, IgG4, sarcoidosis, radioterapia, anticolinérgicos'],
    ['Embarazo con anti-Ro', 'Riesgo de bloqueo AV congénito: vigilar PR fetal 16–26 semanas'],
    ['Criterio de fibromialgia (ACR 2016)', 'Dolor generalizado ≥3 meses, WPI ≥7 y SSS ≥5'],
    ['Mecanismo de la fibromialgia', 'Sensibilización central del dolor'],
    ['Tratamiento más eficaz de la fibromialgia', 'Ejercicio aeróbico gradual + educación y TCC'],
    ['Fármacos en fibromialgia', 'Amitriptilina baja, duloxetina, milnaciprán, pregabalina'],
    ['Lo que NO se usa en fibromialgia', 'Opioides y glucocorticoides'],
    ['Dolor difuso con VSG alta', 'No es fibromialgia: busca polimialgia, miositis, hipotiroidismo']
  ],

  questions: [
    q({ id: 'sjogren-01', dif: 1, stem: 'Mujer de 50 años con ojos y boca secos y parótidas aumentadas. ¿Anticuerpo más útil?', opts: ['Anti-CCP', 'Anti-Ro/SSA', 'Anti-La/SSB', 'Factor reumatoide', 'Anticentrómero'], ans: 1,
      exp: 'Sequedad ocular y oral con parotidomegalia orienta a Sjögren; el anti-Ro/SSA es el único anticuerpo de los criterios ACR/EULAR 2016 y vale 3 puntos.', why: ['Es específico de artritis reumatoide y en el Sjögren primario suele ser negativo.', '', 'Suele acompañar al anti-Ro, pero aislado ya no cuenta en los criterios ACR/EULAR 2016.', 'Es frecuente en el Sjögren pero inespecífico y no forma parte de los criterios de clasificación.', 'Se asocia a esclerosis sistémica limitada; puede verse en algún Sjögren, pero no es criterio.'], ref: 'ACR/EULAR 2016' }),
    q({ id: 'sjogren-02', dif: 2, stem: '¿Qué biopsia apoya el diagnóstico de Sjögren?', opts: ['Parotidectomía superficial', 'Glándula salival menor del labio', 'Glándula lagrimal por vía conjuntival', 'Riñón por punción percutánea', 'Médula ósea de la cresta ilíaca posterior'], ans: 1,
      exp: 'La biopsia de glándulas salivales menores del labio con sialoadenitis linfocítica focal y focus score ≥1 foco/4 mm² vale 3 puntos en los criterios ACR/EULAR 2016.', why: ['Se reserva para la parótida que crece de forma persistente con sospecha de linfoma, no para el diagnóstico inicial.', '', 'Es invasiva y riesgosa; la función lagrimal se evalúa con la prueba de Schirmer y la tinción ocular.', 'Solo se indica si hay afección renal, como nefritis intersticial, no para confirmar el Sjögren.', 'Sirve para estadificar un linfoma o estudiar citopenias, no para diagnosticar Sjögren.'], ref: 'ACR/EULAR 2016' }),
    q({ id: 'sjogren-03', dif: 2, stem: 'Paciente con Sjögren de 10 años con parótida que crece de forma persistente, púrpura en piernas y C4 bajo. ¿Qué sospechas?', opts: ['Parotiditis viral recurrente', 'Linfoma no Hodgkin (MALT)', 'Sarcoidosis con afección parotídea', 'Litiasis del conducto de Stensen', 'Brote glandular benigno'], ans: 1,
      exp: 'En Sjögren de larga evolución, parótida que crece de forma persistente, púrpura por crioglobulinas y C4 bajo predicen linfoma no Hodgkin, sobre todo B de zona marginal (MALT): hay que biopsiar.', why: ['La parotiditis viral es aguda y dolorosa y no explica púrpura, crioglobulinas ni C4 bajo.', '', 'Puede agrandar las parótidas y simular Sjögren, pero no se acompaña de púrpura ni C4 bajo.', 'Da crecimiento doloroso intermitente con las comidas, no crecimiento persistente con púrpura y consumo de complemento.', 'Con parótida persistente, púrpura y C4 bajo no se asume un brote: son predictores de linfoma.'], ref: 'Ramos-Casals 2020' }),
    q({ id: 'sjogren-04', dif: 2, stem: 'Mujer con Sjögren, debilidad, K 2.8 y pH urinario 6.8 con acidosis hiperclorémica. ¿Qué tiene?', opts: ['Acidosis tubular proximal (tipo 2)', 'Acidosis tubular distal (tipo 1)', 'Acidosis tubular hiperkalémica (tipo 4)', 'Hiperaldosteronismo primario', 'Diarrea con pérdida de bicarbonato'], ans: 1,
      exp: 'En Sjögren la nefritis intersticial causa ATR distal: acidosis hiperclorémica con hipokalemia y orina que no se acidifica (pH >5.5), con riesgo de litiasis y nefrocalcinosis.', why: ['Es menos típica del Sjögren y la orina se acidifica (pH <5.5) cuando baja el bicarbonato sérico.', '', 'Cursa con hiperkalemia, no con K de 2.8, y aparece en diabetes o con hipoaldosteronismo.', 'Da hipokalemia, pero con alcalosis metabólica e hipertensión, no con acidosis hiperclorémica.', 'Causa acidosis hiperclorémica con hipokalemia, pero el riñón sano acidifica la orina y el pH urinario es bajo.'], ref: 'Firestein' }),
    q({ id: 'sjogren-05', dif: 1, stem: 'Fármaco para la xerostomía del Sjögren.', opts: ['Atropina', 'Pilocarpina', 'Hidroxicloroquina', 'Amitriptilina', 'Rituximab'], ans: 1,
      exp: 'La pilocarpina (o cevimelina) es un agonista muscarínico que estimula las glándulas residuales y mejora la xerostomía; evitar anticolinérgicos, que la empeoran.', why: ['Es antimuscarínica: reduce la secreción salival y empeora la xerostomía.', '', 'Se usa para artralgias, fatiga y lesiones cutáneas del Sjögren; no aumenta la secreción salival.', 'Tiene efecto anticolinérgico y empeora la boca seca, por lo que conviene evitarla en Sjögren.', 'Se reserva para afección sistémica grave o vasculitis; en ensayos clínicos no mejoró de forma significativa la sequedad.'], ref: 'Ramos-Casals 2020' }),
    q({ id: 'sjogren-06', dif: 2, stem: 'Antes de diagnosticar Sjögren primario en un paciente con sequedad y crioglobulinas, ¿qué infección excluyes?', opts: ['Virus de hepatitis B', 'Virus de hepatitis C', 'Virus de Epstein-Barr', 'Parvovirus B19', 'Treponema pallidum'], ans: 1,
      exp: 'El VHC causa sialoadenitis linfocítica, sequedad y crioglobulinemia que imitan al Sjögren; por eso la infección activa por VHC es criterio de exclusión, igual que VIH, sarcoidosis o enfermedad por IgG4.', why: ['Puede causar crioglobulinemia con menos frecuencia, pero no es criterio de exclusión del Sjögren.', '', 'Se ha propuesto como desencadenante del Sjögren, pero no figura entre los criterios de exclusión.', 'Causa artritis aguda autolimitada y aplasia eritroide, no sialoadenitis crónica con crioglobulinas.', 'La sífilis secundaria da exantema y adenopatías, no sialoadenitis crónica con crioglobulinas.'], ref: 'ACR/EULAR 2016' }),
    q({ id: 'sjogren-07', dif: 2, stem: 'Embarazada con Sjögren y anti-Ro positivo. ¿Qué vigilas en el feto?', opts: ['Peso fetal (restricción del crecimiento)', 'Intervalo PR (bloqueo AV congénito)', 'Translucencia nucal (cromosomopatía)', 'Tubo neural (defecto de cierre)', 'Líquido amniótico (polihidramnios)'], ans: 1,
      exp: 'El anti-Ro materno cruza la placenta y lesiona el nodo AV fetal (bloqueo cardiaco congénito en 1–2 %): ecocardiografía fetal seriada midiendo el PR entre las semanas 16 y 26; la hidroxicloroquina reduce el riesgo.', why: ['La restricción del crecimiento no es el riesgo específico del anti-Ro, que daña el sistema de conducción fetal.', '', 'Tamiza aneuploidías y no se relaciona con los anticuerpos maternos anti-Ro.', 'Los defectos del tubo neural se relacionan con deficiencia de folato o fármacos, no con anti-Ro.', 'Puede aparecer si ya hay hidrops, pero para detectar el daño temprano se vigila el intervalo PR.'], ref: 'EULAR' }),
    q({ id: 'sjogren-08', dif: 1, stem: '¿Qué valor de Schirmer apoya el ojo seco?', opts: ['≥15 mm en 5 minutos', '≤5 mm en 5 minutos', '≤5 mm en 1 minuto', '≥10 mm en 5 minutos', '≤1.5 mL en 15 minutos'], ans: 1,
      exp: 'En los criterios ACR/EULAR 2016, Schirmer ≤5 mm en 5 minutos en al menos un ojo vale 1 punto, igual que el flujo salival no estimulado ≤0.1 mL/min.', why: ['Es un resultado normal: humedecer 15 mm o más en 5 minutos descarta hipofunción lagrimal.', '', 'La prueba de Schirmer se lee a los 5 minutos; un minuto no es el tiempo estandarizado.', 'Indica producción lagrimal normal o limítrofe; el criterio de ojo seco exige 5 mm o menos.', 'Es el criterio de flujo salival no estimulado para boca seca, no la prueba de Schirmer.'], ref: 'ACR/EULAR 2016' }),
    q({ id: 'sjogren-09', dif: 1, stem: 'Mujer de 38 años con dolor difuso de 2 años, fatiga, sueño no reparador y colon irritable; exploración y laboratorio normales. ¿Diagnóstico?', opts: ['AR temprana', 'Fibromialgia', 'Polimiositis', 'Polimialgia reumática', 'Lupus eritematoso sistémico'], ans: 1,
      exp: 'Dolor generalizado de más de 3 meses con fatiga, sueño no reparador y síntomas somáticos, con exploración y laboratorio normales, es fibromialgia (criterios ACR 2016).', why: ['La AR temprana da sinovitis visible y rigidez matutina prolongada; aquí la exploración articular es normal.', '', 'Causaría debilidad proximal objetiva con CK elevada, no dolor difuso con laboratorio normal.', 'Afecta a mayores de 50 años con rigidez de cinturas y VSG elevada, no a una mujer de 38 años.', 'Daría datos objetivos como artritis, exantema, citopenias o ANA positivos, que aquí no aparecen.'], ref: 'ACR 2016' }),
    q({ id: 'sjogren-10', dif: 1, stem: '¿Cuál es el tratamiento con mejor evidencia en fibromialgia?', opts: ['Opioides potentes de acción prolongada', 'Ejercicio aeróbico gradual', 'Prednisona en dosis baja', 'AINE de forma continua', 'Reposo con actividad limitada'], ans: 1,
      exp: 'EULAR 2016: el ejercicio aeróbico y de fuerza, iniciado suave y aumentado de forma gradual, es la única recomendación fuerte a favor en fibromialgia.', why: ['Los opioides potentes no tienen eficacia demostrada en fibromialgia y causan dependencia; EULAR recomienda no usarlos.', '', 'La fibromialgia no es inflamatoria; los glucocorticoides no mejoran el dolor y EULAR recomienda no usarlos.', 'Tienen poco efecto en el dolor central de la fibromialgia y exponen a daño gástrico y renal.', 'La inactividad aumenta el dolor y la fatiga; el tratamiento central es mantener y aumentar la actividad física.'], ref: 'EULAR 2016' }),
    q({ id: 'sjogren-11', dif: 2, stem: 'Paciente con fibromialgia, insomnio y dolor. ¿Fármaco de inicio?', opts: ['Morfina de liberación prolongada 10 mg', 'Amitriptilina 10 mg en la noche', 'Prednisona 10 mg en la mañana', 'Diclofenaco 100 mg de liberación prolongada', 'Clonazepam 0.5 mg en la noche'], ans: 1,
      exp: 'Amitriptilina en dosis baja (10–25 mg en la noche) mejora el sueño y el dolor en fibromialgia; duloxetina o pregabalina son alternativas, siempre junto con ejercicio.', why: ['Los opioides potentes no son eficaces en fibromialgia y EULAR recomienda no usarlos por dependencia e hiperalgesia.', '', 'La fibromialgia no es inflamatoria; los glucocorticoides no mejoran el dolor y además alteran el sueño.', 'Los AINE tienen poco efecto en el dolor central de la fibromialgia y añaden riesgo gástrico y renal.', 'Las benzodiacepinas no tratan el dolor de la fibromialgia y generan tolerancia, dependencia y somnolencia diurna.'], ref: 'EULAR 2016' }),
    q({ id: 'sjogren-12', dif: 2, stem: 'Mujer de 70 años con "fibromialgia" de 2 meses: dolor de hombros y caderas, rigidez matutina, VSG 85. ¿Qué haces?', opts: ['Iniciar ejercicio aeróbico y amitriptilina', 'Sospechar polimialgia y buscar arteritis', 'Pedir anti-CCP y empezar metotrexato', 'Iniciar duloxetina y terapia cognitivo-conductual', 'Medir CK y solicitar biopsia muscular'], ans: 1,
      exp: 'Edad >50 con dolor y rigidez de cinturas y VSG alta no es fibromialgia: es polimialgia reumática, que responde a prednisona baja; preguntar por cefalea, claudicación mandibular y síntomas visuales de arteritis.', why: ['Es el manejo de la fibromialgia, pero a los 70 años con VSG 85 ese diagnóstico es erróneo.', '', 'Sin sinovitis periférica no hay datos de AR; el dolor de cinturas con VSG alta orienta a polimialgia.', 'Trata la fibromialgia, que no eleva la VSG ni suele debutar a los 70 años con rigidez matutina.', 'Sin debilidad no hay sospecha de miopatía; la polimialgia cursa con CK normal y no requiere biopsia.'], ref: 'EULAR/ACR 2015' }),
    q({ id: 'sjogren-13', dif: 2, stem: '¿Qué estudios mínimos se piden ante sospecha de fibromialgia?', opts: ['Ninguno: el diagnóstico es clínico', 'BH, VSG o PCR, TSH y CK', 'RM de columna y gammagrama óseo', 'ANA, FR, anti-CCP y HLA-B27', 'Polisomnografía y EMG'], ans: 1,
      exp: 'Ante sospecha de fibromialgia basta un laboratorio mínimo: biometría hemática, VSG o PCR, TSH y CK para descartar inflamación, hipotiroidismo o miopatía; evitar estudios innecesarios.', why: ['Aunque el diagnóstico es clínico, se recomienda un laboratorio mínimo para descartar enfermedades que la imitan.', '', 'Los estudios de imagen no son necesarios sin datos de alarma y generan hallazgos incidentales que confunden.', 'La serología extensa sin datos de enfermedad autoinmune da falsos positivos; ANA y FR solo con sospecha clínica.', 'Solo se piden si hay sospecha de apnea del sueño o neuropatía, no de rutina en fibromialgia.'], ref: 'ACR 2016' }),
    q({ id: 'sjogren-14', dif: 2, stem: 'Sjögren con artralgias y fatiga, sin afección de órganos. ¿Tratamiento sistémico?', opts: ['Ciclofosfamida intravenosa', 'Hidroxicloroquina', 'Rituximab', 'Prednisona 1 mg/kg', 'Pilocarpina'], ans: 1,
      exp: 'En Sjögren con artralgias y fatiga sin afección de órganos, la hidroxicloroquina es el tratamiento sistémico de elección; inmunosupresores y rituximab se reservan para afección orgánica grave.', why: ['Se reserva para afección orgánica grave, como vasculitis o neuropatía, no para artralgias y fatiga.', '', 'Se usa en enfermedad sistémica grave o refractaria, como vasculitis crioglobulinémica, no en artralgias leves.', 'Las dosis altas de esteroide son excesivas para artralgias sin daño orgánico y tienen mucha toxicidad.', 'Trata la sequedad oral como agonista muscarínico, pero no controla las artralgias ni la fatiga.'], ref: 'Ramos-Casals 2020' }),
    q({ id: 'sjogren-15', dif: 3, stem: '¿Qué tipo de linfoma es el más asociado a Sjögren?', opts: ['Hodgkin de esclerosis nodular', 'B de la zona marginal (MALT)', 'B difuso de células grandes', 'T periférico sin otra especificación', 'B folicular de bajo grado'], ans: 1,
      exp: 'La activación crónica de linfocitos B en el Sjögren aumenta el riesgo de linfoma; el más frecuente es el B de zona marginal extraganglionar (MALT), sobre todo en parótida.', why: ['El linfoma de Hodgkin no se asocia de forma particular al Sjögren; el riesgo es de linfoma B no Hodgkin.', '', 'Aparece en Sjögren con menos frecuencia, a menudo por transformación de un linfoma MALT previo.', 'La activación crónica en el Sjögren es de linfocitos B, no T; los linfomas T son raros.', 'Es un linfoma B ganglionar común en la población general, sin asociación especial con el Sjögren.'], ref: 'Ramos-Casals 2020' }),
    { topic: 'sjogren', subj: 'reuma', id: 'sjogren-16', dif: 3, stem: 'Mujer de 47 años con 2 años de sensación de arena en los ojos y boca seca que la obliga a tomar agua para comer. No toma anticolinérgicos ni recibió radioterapia; VHC y VIH negativos. ANA 1:640, factor reumatoide positivo, anti-Ro/SSA negativo y anti-La/SSB positivo. Schirmer 4 mm en 5 min, tinción ocular de 5 y flujo salival no estimulado de 0.08 mL/min. ¿Cuál es el siguiente paso?', opts: ['Confirmar Sjögren por el anti-La e iniciar hidroxicloroquina', 'Descartar Sjögren porque el anti-Ro/SSA es negativo', 'Biopsia de parótida por vía preauricular', 'Gammagrafía de glándulas salivales con tecnecio', 'Biopsia de glándula salival menor del labio'], ans: 4,
      exp: 'Con anti-Ro negativo solo suma 3 puntos: Schirmer ≤5 mm, tinción ocular ≥5 y flujo salival ≤0.1 mL/min valen 1 cada uno, y el anti-La aislado ya no cuenta. Necesita 4: la biopsia de glándula salival menor con focus score ≥1 vale 3 y es el paso que decide la clasificación.', why: ['El anti-La aislado ya no suma en los criterios ACR/EULAR 2016; con 3 puntos todavía no se clasifica como Sjögren.', 'Un anti-Ro negativo no excluye Sjögren: la biopsia de labio vale 3 puntos y puede completar los 4 necesarios.', 'La biopsia de parótida se reserva para la glándula que crece de forma persistente con sospecha de linfoma, no para clasificar.', 'La gammagrafía salival formaba parte de criterios antiguos; no está en los ACR/EULAR 2016 y no sustituye a la biopsia.', ''], ref: 'ACR/EULAR 2016' },
    { topic: 'sjogren', subj: 'reuma', id: 'sjogren-17', dif: 2, stem: 'Mujer de 46 años con síndrome de Sjögren primario acude por cólico renal izquierdo y debilidad. La TAC muestra un lito ureteral de 4 mm y nefrocalcinosis bilateral. Na 140 mEq/L, K 2.9 mEq/L, Cl 115 mEq/L, HCO3 15 mEq/L; pH urinario 6.7, sin glucosuria. Tras expulsar el lito, ¿cuál es el tratamiento de base para corregir el trastorno y prevenir nuevos litos?', opts: ['Hidroclorotiazida por vía oral', 'Citrato de potasio por vía oral', 'Cloruro de potasio por vía oral', 'Acetazolamida por vía oral', 'Dieta con restricción de calcio'], ans: 1,
      exp: 'Acidosis hiperclorémica con brecha aniónica normal (140 − 115 − 15 = 10), hipokalemia, pH urinario >5.5 y nefrocalcinosis en Sjögren es acidosis tubular distal por nefritis intersticial. El citrato de potasio corrige la acidosis, repone el potasio y aumenta el citrato urinario, que impide que el calcio precipite: es el tratamiento de base.', why: ['Reduce la calciuria en la hipercalciuria idiopática, pero no corrige la acidosis y agrava la pérdida de potasio.', '', 'Repone el potasio, pero no corrige la acidosis ni aumenta el citrato urinario que inhibe la formación de litos.', 'Inhibe la anhidrasa carbónica y provoca acidosis hiperclorémica con orina alcalina: empeora la acidosis y favorece los litos de fosfato de calcio.', 'Restringir el calcio aumenta la absorción de oxalato y no corrige la acidosis tubular, que es la causa de los litos.'], ref: 'Harrison 21e' },
    { topic: 'sjogren', subj: 'reuma', id: 'sjogren-18', dif: 3, stem: 'Mujer de 58 años con Sjögren primario de 9 años, tratada con hidroxicloroquina, consulta por 3 semanas de púrpura palpable en piernas, ardor en ambos pies y caída del pie derecho. Crioglobulinas positivas, C4 bajo, factor reumatoide alto y creatinina 0.8 mg/dL; VHC, VHB y VIH negativos. La electromiografía muestra mononeuritis múltiple y el estudio de linfoma es negativo. ¿Cuál es el tratamiento indicado?', opts: ['Glucocorticoide más rituximab', 'Aumentar la dosis de hidroxicloroquina', 'Pilocarpina con lágrimas artificiales', 'Antivirales de acción directa contra VHC', 'Pregabalina para el dolor neuropático'], ans: 0,
      exp: 'Púrpura palpable, crioglobulinas, C4 bajo y mononeuritis múltiple en Sjögren son vasculitis crioglobulinémica, una afección sistémica grave. EULAR recomienda glucocorticoide con rituximab (o ciclofosfamida en casos graves). Esos mismos datos, púrpura, crioglobulinas y C4 bajo, predicen linfoma, así que hay que vigilarlo de cerca.', why: ['', 'La hidroxicloroquina sirve para artralgias y piel; no controla una vasculitis con mononeuritis múltiple que amenaza la función.', 'Mejoran solo la sequedad glandular y no actúan sobre la vasculitis crioglobulinémica ni sobre la neuropatía.', 'Son el tratamiento de la crioglobulinemia por hepatitis C, pero aquí la serología de VHC es negativa.', 'Alivia el dolor neuropático, pero no detiene la vasculitis que está dañando los nervios; usarla sola retrasa el tratamiento.'], ref: 'EULAR 2019 Sjögren (Ramos-Casals)' },
    { topic: 'sjogren', subj: 'reuma', id: 'sjogren-19', dif: 2, stem: 'Mujer de 39 años con 3 años de dolor en ambos lados del cuerpo y en la espalda, fatiga, sueño no reparador y dificultad para concentrarse; un roce leve le duele. Fuerza normal y sin sinovitis; BH, VSG, TSH y CK normales. Inicia ejercicio aeróbico y duloxetina 60 mg al día, y a las 8 semanas su dolor baja a la mitad. ¿Qué mecanismo explica el beneficio de la duloxetina?', opts: ['Bloquea la subunidad alfa-2-delta de los canales de calcio', 'Inhibe la ciclooxigenasa y la síntesis de prostaglandinas', 'Activa receptores opioides mu en la médula espinal', 'Refuerza la inhibición descendente con serotonina y noradrenalina', 'Reduce la inflamación de las inserciones musculares'], ans: 3,
      exp: 'Dolor difuso con alodinia, fatiga, sueño no reparador y laboratorio normal es fibromialgia, causada por sensibilización central: la médula y el cerebro amplifican señales normales y falla el freno descendente del dolor. La duloxetina inhibe la recaptura de serotonina y noradrenalina y refuerza esa inhibición descendente, igual que la amitriptilina.', why: ['Es el mecanismo de la pregabalina, que reduce la liberación de neurotransmisores excitadores; la duloxetina actúa sobre la recaptura de monoaminas.', 'Es el mecanismo de los AINE, que ayudan poco en fibromialgia porque no hay inflamación periférica que bloquear.', 'Describe a los opioides potentes, que en fibromialgia no se recomiendan porque no la mejoran y pueden causar hiperalgesia y dependencia.', '', 'En la fibromialgia los tejidos están sanos y no hay inflamación muscular, como lo confirman la VSG y la CK normales.'], ref: 'EULAR 2016' },
    { topic: 'sjogren', subj: 'reuma', id: 'sjogren-20', dif: 3, stem: 'Mujer de 44 años con fibromialgia diagnosticada hace 3 años recibió tramadol y luego oxicodona, con aumento progresivo de la dosis hasta 40 mg al día en 10 meses. Ahora refiere dolor más intenso y extenso que antes de los opioides, y le duele el roce de la ropa. Sin fiebre, sinovitis ni debilidad; VSG, PCR, CK y TSH normales. ¿Cuál es la complicación que explica su empeoramiento?', opts: ['Miopatía inflamatoria de inicio insidioso', 'Polimialgia reumática de inicio temprano', 'Hiperalgesia inducida por opioides', 'Artritis reumatoide en fase prodrómica', 'Miopatía hipotiroidea con mialgias difusas'], ans: 2,
      exp: 'En fibromialgia los opioides no bajan el volumen del amplificador central y, usados por meses, sensibilizan más la médula. Dolor que se extiende y empeora mientras sube la dosis, con alodinia y laboratorio normal, es hiperalgesia inducida por opioides. Se retiran de forma gradual y se refuerzan el ejercicio, la terapia cognitivo-conductual y la duloxetina o amitriptilina.', why: ['Una miopatía inflamatoria cursa con debilidad y CK alta; esta paciente tiene fuerza y CK normales.', 'La polimialgia aparece después de los 50 años, con rigidez de cinturas y VSG alta, que aquí es normal.', '', 'No hay sinovitis ni elevación de reactantes de fase aguda que sugieran una artritis reumatoide en evolución.', 'La TSH normal descarta el hipotiroidismo como causa de las mialgias y del empeoramiento del dolor.'], ref: 'EULAR 2016' },
    { topic: 'sjogren', subj: 'reuma', id: 'sjogren-21', dif: 3, stem: 'Mujer de 52 años con artritis reumatoide seropositiva tratada con metotrexato 20 mg semanales, en remisión desde hace 1 año. Desde hace 6 meses tiene dolor en ambos hemicuerpos, arriba y abajo de la cintura, y en la espalda, con fatiga y sueño no reparador. Sin articulaciones tumefactas; el ultrasonido no muestra sinovitis. PCR 0.3 mg/dL (normal <0.5), VSG 12 mm/h, TSH y CK normales. ¿Cuál es la conducta más adecuada?', opts: ['Ejercicio aeróbico gradual sin cambiar el tratamiento de la AR', 'Agregar adalimumab porque la artritis reumatoide no está controlada', 'Iniciar prednisona 10 mg al día por 3 meses', 'Cambiar el metotrexato por leflunomida', 'Agregar tramadol cada 8 horas para el dolor'], ans: 0,
      exp: 'Dolor difuso con fatiga y sueño no reparador, sin sinovitis y con reactantes normales, es fibromialgia concomitante: los criterios ACR 2016 no excluyen otra enfermedad, y es frecuente en la AR. Se trata con ejercicio aeróbico gradual, educación e higiene del sueño; escalar FARME o dar esteroides no ayuda, porque la AR está en remisión.', why: ['', 'Sin sinovitis clínica ni ecográfica y con PCR normal la AR está en remisión; escalar el biológico no trata el dolor central.', 'Los glucocorticoides no sirven en la fibromialgia porque no hay inflamación, y añaden efectos adversos sin beneficio.', 'Cambiar el FARME no tiene sentido si la AR está en remisión; el dolor actual no proviene de sinovitis.', 'El tramadol solo tiene evidencia débil para el dolor intenso refractario; no es el primer paso y los opioides favorecen hiperalgesia.'], ref: 'ACR 2016; EULAR 2016' },
    { topic: 'sjogren', subj: 'reuma', id: 'sjogren-22', dif: 2, stem: 'Mujer de 47 años con fibromialgia tratada con amitriptilina, cuya dosis se subió de 25 a 75 mg en la noche hace 2 meses. Desde entonces tiene boca seca, ojos irritados, estreñimiento y somnolencia matutina. Sin crecimiento parotídeo, artralgias ni púrpura. ANA y anti-Ro/SSA negativos; VHC negativo; Schirmer 8 mm en 5 min. ¿Cuál es la causa más probable de la sequedad?', opts: ['Síndrome de Sjögren primario seronegativo', 'Sjögren secundario a la fibromialgia', 'Enfermedad relacionada con IgG4 de glándulas salivales', 'Efecto anticolinérgico de la amitriptilina', 'Sialoadenitis crónica por hepatitis C'], ans: 3,
      exp: 'La sequedad apareció al subir la amitriptilina y se acompaña de estreñimiento y somnolencia: es su efecto anticolinérgico, una causa de sequedad que se excluye antes de diagnosticar Sjögren. En fibromialgia la amitriptilina se usa en dosis bajas, 10 a 25 mg en la noche; se reduce la dosis o se cambia a duloxetina.', why: ['La sequedad empezó al subir la dosis, con anti-Ro negativo y Schirmer normal; primero se retira el fármaco antes de estudiar Sjögren.', 'La fibromialgia no es autoinmune y no causa Sjögren secundario, que acompaña a la artritis reumatoide, el lupus o la esclerosis sistémica.', 'Produce crecimiento firme de glándulas salivales o lagrimales, ausente aquí, y no explica el estreñimiento ni la somnolencia.', '', 'La serología de hepatitis C es negativa, así que no puede explicar la sequedad de esta paciente.'], ref: 'ACR/EULAR 2016; EULAR 2016' }
  ],

  cases: [
    { id: 'g-sjogren', topic: 'sjogren', subj: 'reuma',
      title: 'La parótida que no baja', place: 'Consulta',
      patient: { name: 'Patricia', age: 52, sex: 'M', skin: '#E2B08A', hair: '#5A4A3A', gown: '#C6E84A' },
      intro: 'Un año con ojos y boca secos, caries nuevas, parótidas que se hinchan a ratos y artralgias.',
      extra: { label: 'C4', unit: 'mg/dL' },
      start: { FC: 78, PAS: 122, PAD: 76, SpO2: 98, FR: 16, X: 18 },
      nodes: [
        { tag: 'Consulta 1', ecg: 'normal',
          text: 'ANA 1:320, FR positivo.',
          q: '¿Qué pides para confirmar?',
          A: { t: 'Anti-Ro, Schirmer, biopsia de glándula salival menor, VHC y VIH', ok: true, res: 'Anti-Ro +, Schirmer 3 mm, biopsia focus 2. VHC y VIH negativos.' },
          B: { t: 'Anti-CCP, FR cuantitativo y radiografías de manos y pies', ok: false, res: 'No explica la sequedad.' },
          why: 'Criterios ACR/EULAR 2016 y exclusión de VHC/VIH.' },
        { tag: 'Tratamiento', ecg: 'normal',
          text: 'Sjögren primario sin afección de órganos.',
          q: '¿Qué indicas?',
          A: { t: 'Lágrimas artificiales, pilocarpina e hidroxicloroquina', ok: true, res: 'Mejora la sequedad y las artralgias.' },
          B: { t: 'Lágrimas artificiales y rituximab 1 g IV en 2 dosis', ok: false, res: 'Efectos adversos y costo sin beneficio en la sequedad: no hay afección de órganos.' },
          why: 'Tratamiento sintomático e hidroxicloroquina para artralgias.' },
        { tag: '3 años después', ecg: 'normal', vit: { X: 8 },
          text: 'Parótida derecha crecida hace 4 meses, púrpura en piernas, crioglobulinas positivas, C4 bajo.',
          q: '¿Qué haces?',
          A: { t: 'Biopsia de la parótida y TC para descartar linfoma', ok: true, res: 'Linfoma MALT de parótida: se refiere a hematología.' },
          B: { t: 'Prednisona 0.5 mg/kg por vasculitis crioglobulinémica', ok: false, res: 'La púrpura mejora y la parótida baja a medias: el esteroide enmascara el linfoma.' },
          why: 'Parótida persistente + púrpura + crioglobulinas + C4 bajo: alto riesgo de linfoma.' }
      ] }
  ],

  algos: {
    sjogrenalgo: {
      title: 'Sequedad o dolor difuso: ¿Sjögren, fibromialgia u otra cosa?', topics: ['sjogren'], start: 'tipo',
      nodes: {
        tipo: { q: '¿Qué predomina?', opts: [{ t: 'Ojos y boca secos', go: 'excl' }, { t: 'Dolor difuso crónico', go: 'labs' }] },
        excl: { q: '¿Hay causa alternativa? (VHC, VIH, radioterapia, IgG4, anticolinérgicos)', opts: [{ t: 'Sí', go: 'otra' }, { t: 'No', go: 'crit' }] },
        crit: { q: 'Criterios: biopsia (3) + anti-Ro (3) + Schirmer/tinción/flujo (1 c/u). ¿Suma 4 o más?', opts: [{ t: 'Sí', go: 'alarma' }, { t: 'No', go: 'sicca' }] },
        alarma: { q: '¿Datos de linfoma? (parótida persistente, púrpura, crioglobulinas, C4 bajo)', opts: [{ t: 'No', go: 'sjtx' }, { t: 'Sí', go: 'linfoma' }] },
        labs: { q: 'BH, VSG/PCR, TSH y CK:', opts: [{ t: 'Normales', go: 'fibro' }, { t: 'VSG alta en mayor de 50 con rigidez de cinturas', go: 'pmr' }, { t: 'CK alta con debilidad', go: 'mio' }] },
        otra: { end: 'Sequedad secundaria a otra causa', d: 'Trata o suspende la causa (VHC, fármacos anticolinérgicos).' },
        sicca: { end: 'Síndrome seco sin criterios', d: 'Tratamiento sintomático y reevaluar.' },
        sjtx: { end: 'Sjögren: sintomático + hidroxicloroquina', d: 'Lágrimas, pilocarpina, flúor; vigilar datos de linfoma.' },
        linfoma: { end: 'Descartar linfoma MALT', d: 'Biopsia de parótida, imagen; hematología.' },
        fibro: { end: 'Fibromialgia', d: 'Ejercicio gradual, educación, TCC, sueño; amitriptilina o duloxetina si hace falta. Sin opioides.' },
        pmr: { end: 'Polimialgia reumática', d: 'Prednisona 12.5–25 mg; buscar arteritis de células gigantes.' },
        mio: { end: 'Miopatía', d: 'Estudio de miositis o hipotiroidismo.' }
      },
      cases: [
        { t: 'Patricia, 52 años, con sequedad.', data: [['VHC/VIH', 'Negativos'], ['Anti-Ro', '+'], ['Biopsia', 'Focus 2'], ['C4', 'Normal']], path: { tipo: 0, excl: 1, crit: 0, alarma: 0 }, end: 'sjtx' },
        { t: 'Gabriela, 41 años, con dolor de todo el cuerpo.', data: [['Labs', 'Normales']], path: { tipo: 1, labs: 0 }, end: 'fibro' },
        { t: 'Hombre con boca seca que toma amitriptilina y oxibutinina.', data: [['Anti-Ro', '−']], path: { tipo: 0, excl: 0 }, end: 'otra' },
        { t: 'Mujer de 72 años con dolor de hombros y caderas.', data: [['VSG', '90'], ['CK', 'Normal']], path: { tipo: 1, labs: 1 }, end: 'pmr' },
        { t: 'Sjögren de 8 años con parótida crecida 5 meses y púrpura.', data: [['Crioglobulinas', '+'], ['C4', 'Bajo']], path: { tipo: 0, excl: 1, crit: 0, alarma: 1 }, end: 'linfoma' }
      ]
    }
  },

  sliders: {
    wpi: { title: 'Fibromialgia: índice de dolor generalizado (WPI)', topics: ['sjogren'], label: 'Regiones dolorosas (WPI, de 19)', unit: '', min: 0, max: 19, step: 1, start: 8,
      intro: 'ACR 2016: WPI ≥7 con SSS ≥5, o WPI 4–6 con SSS ≥9; dolor en ≥4 de 5 regiones y ≥3 meses.',
      bands: [[3, 'WPI bajo', 'ok', 'No cumple el criterio de dolor generalizado. Busca dolor regional (tendinopatía, OA).'], [6, 'WPI 4 a 6', 'warn', 'Cumple solo si la escala de gravedad de síntomas (SSS) es ≥9.'], [19, 'WPI ≥7', 'bad', 'Cumple con SSS ≥5 y dolor ≥3 meses en ≥4 regiones. Laboratorio mínimo normal → fibromialgia: ejercicio, TCC, sueño.']] }
  }
};
