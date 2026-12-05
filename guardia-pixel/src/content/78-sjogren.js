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
<li>Sistémico: <b>hidroxicloroquina</b> (artralgias, piel, fatiga); afección grave o vasculitis: glucocorticoide + <b>rituximab</b> o ciclofosfamida; EPI: micofenolato.</li>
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
    q({ id: 'sjogren-01', dif: 1, stem: 'Mujer de 50 años con ojos y boca secos y parótidas aumentadas. ¿Anticuerpo más útil?', opts: ['Anti-CCP', 'Anti-Ro/SSA', 'Anti-Scl-70', 'ANCA', 'Anti-Jo-1'], ans: 1,
      exp: 'Anti-Ro/SSA es criterio (3 puntos) de Sjögren.', why: ['AR.', '', 'Esclerosis.', 'Vasculitis.', 'Miositis.'], ref: 'ACR/EULAR 2016' }),
    q({ id: 'sjogren-02', dif: 2, stem: '¿Qué biopsia apoya el diagnóstico de Sjögren?', opts: ['Parótida mayor', 'Glándula salival menor del labio', 'Piel', 'Riñón', 'Médula ósea'], ans: 1,
      exp: 'Biopsia de glándula salival menor con focus score ≥1 (3 puntos).', why: ['Solo si se sospecha linfoma.', '', 'No.', 'Solo si hay nefritis.', 'No.'], ref: 'ACR/EULAR 2016' }),
    q({ id: 'sjogren-03', dif: 2, stem: 'Paciente con Sjögren de 10 años con parótida que crece de forma persistente, púrpura en piernas y C4 bajo. ¿Qué sospechas?', opts: ['Parotiditis viral', 'Linfoma no Hodgkin (MALT)', 'Sarcoidosis', 'Litiasis salival', 'Brote leve'], ans: 1,
      exp: 'Predictores de linfoma: parótida persistente, púrpura/crioglobulinas, C4 bajo.', why: ['No persistente con estos datos.', '', 'No.', 'No.', 'Datos de alarma.'], ref: 'Ramos-Casals 2020' }),
    q({ id: 'sjogren-04', dif: 2, stem: 'Mujer con Sjögren, debilidad, K 2.8 y pH urinario 6.8 con acidosis hiperclorémica. ¿Qué tiene?', opts: ['Acidosis tubular proximal', 'Acidosis tubular distal (tipo 1)', 'Hiperaldosteronismo', 'Diarrea', 'SIADH'], ans: 1,
      exp: 'Nefritis intersticial con ATR distal: no acidifica la orina (pH >5.5), hipokalemia, litiasis.', why: ['Menos típica.', '', 'Alcalosis.', 'pH urinario bajo.', 'No.'], ref: 'Firestein' }),
    q({ id: 'sjogren-05', dif: 1, stem: 'Fármaco para la xerostomía del Sjögren.', opts: ['Atropina', 'Pilocarpina', 'Prednisona', 'Amitriptilina', 'Oxibutinina'], ans: 1,
      exp: 'Agonista muscarínico: pilocarpina o cevimelina.', why: ['Empeora.', '', 'No.', 'Anticolinérgica: empeora.', 'Anticolinérgica.'], ref: 'Ramos-Casals 2020' }),
    q({ id: 'sjogren-06', dif: 2, stem: 'Antes de diagnosticar Sjögren primario en un paciente con sequedad y crioglobulinas, ¿qué infección excluyes?', opts: ['Hepatitis B', 'Hepatitis C', 'Influenza', 'H. pylori', 'Sífilis'], ans: 1,
      exp: 'VHC causa sialoadenitis y crioglobulinemia: es criterio de exclusión.', why: ['Menos relacionada.', '', 'No.', 'No.', 'No.'], ref: 'ACR/EULAR 2016' }),
    q({ id: 'sjogren-07', dif: 2, stem: 'Embarazada con Sjögren y anti-Ro positivo. ¿Qué vigilas en el feto?', opts: ['Peso', 'Intervalo PR (bloqueo AV congénito)', 'Malformaciones del tubo neural', 'Hidrocefalia', 'Polihidramnios'], ans: 1,
      exp: 'Ecocardiografía fetal semanas 16–26; hidroxicloroquina reduce el riesgo.', why: ['No específico.', '', 'No.', 'No.', 'No.'], ref: 'EULAR' }),
    q({ id: 'sjogren-08', dif: 1, stem: '¿Qué valor de Schirmer apoya el ojo seco?', opts: ['≥15 mm en 5 min', '≤5 mm en 5 min', '10 mm en 1 min', '≥30 mm', 'No se usa'], ans: 1,
      exp: 'Schirmer ≤5 mm/5 min: 1 punto.', why: ['Normal.', '', 'No.', 'Normal.', 'Sí se usa.'], ref: 'ACR/EULAR 2016' }),
    q({ id: 'sjogren-09', dif: 1, stem: 'Mujer de 38 años con dolor difuso de 2 años, fatiga, sueño no reparador y colon irritable; exploración y laboratorio normales. ¿Diagnóstico?', opts: ['AR temprana', 'Fibromialgia', 'Polimiositis', 'Polimialgia reumática', 'LES'], ans: 1,
      exp: 'Dolor generalizado crónico con síntomas somáticos y laboratorio normal.', why: ['Habría sinovitis.', '', 'CK alta, debilidad.', 'Edad mayor, VSG alta.', 'Habría datos inmunológicos.'], ref: 'ACR 2016' }),
    q({ id: 'sjogren-10', dif: 1, stem: '¿Cuál es el tratamiento con mejor evidencia en fibromialgia?', opts: ['Opioides', 'Ejercicio aeróbico gradual', 'Prednisona', 'AINE', 'Reposo'], ans: 1,
      exp: 'EULAR 2016: el ejercicio es la recomendación más fuerte.', why: ['No indicados.', '', 'No.', 'Poco efecto.', 'Empeora.'], ref: 'EULAR 2016' }),
    q({ id: 'sjogren-11', dif: 2, stem: 'Paciente con fibromialgia, insomnio y dolor. ¿Fármaco de inicio?', opts: ['Tramadol', 'Amitriptilina en dosis baja en la noche', 'Morfina', 'Prednisona', 'Diclofenaco'], ans: 1,
      exp: 'Amitriptilina 10–25 mg mejora sueño y dolor.', why: ['Evitar opioides.', '', 'Contraindicado.', 'No.', 'Poco efecto.'], ref: 'EULAR 2016' }),
    q({ id: 'sjogren-12', dif: 2, stem: 'Mujer de 70 años con "fibromialgia" de 2 meses: dolor de hombros y caderas, rigidez matutina, VSG 85. ¿Qué haces?', opts: ['Ejercicio y amitriptilina', 'Pensar en polimialgia reumática y preguntar por arteritis', 'Opioides', 'Duloxetina', 'Nada'], ans: 1,
      exp: 'VSG alta y edad >50: no es fibromialgia; polimialgia reumática, que responde a prednisona baja.', why: ['Diagnóstico equivocado.', '', 'No.', 'No.', 'No.'], ref: 'EULAR/ACR 2015' }),
    q({ id: 'sjogren-13', dif: 2, stem: '¿Qué estudios mínimos se piden ante sospecha de fibromialgia?', opts: ['Ninguno', 'BH, VSG o PCR, TSH y CK', 'RM de columna completa', 'Electromiografía', 'Biopsia muscular'], ans: 1,
      exp: 'Para descartar inflamación, hipotiroidismo o miopatía; evitar estudios innecesarios.', why: ['Se recomienda un mínimo.', '', 'Innecesaria.', 'Innecesaria.', 'Innecesaria.'], ref: 'ACR 2016' }),
    q({ id: 'sjogren-14', dif: 2, stem: 'Sjögren con artralgias y fatiga, sin afección de órganos. ¿Tratamiento sistémico?', opts: ['Ciclofosfamida', 'Hidroxicloroquina', 'Rituximab', 'Prednisona alta', 'Nada'], ans: 1,
      exp: 'Hidroxicloroquina para manifestaciones articulares y cutáneas.', why: ['Para afección grave.', '', 'Para afección grave/vasculitis.', 'No.', 'Puede ayudar.'], ref: 'Ramos-Casals 2020' }),
    q({ id: 'sjogren-15', dif: 3, stem: '¿Qué tipo de linfoma es el más asociado a Sjögren?', opts: ['Hodgkin', 'B de la zona marginal (MALT)', 'Burkitt', 'T periférico', 'Folicular'], ans: 1,
      exp: 'Linfoma B de zona marginal extraganglionar (MALT), sobre todo en parótida.', why: ['No.', '', 'No.', 'No.', 'Menos.'], ref: 'Ramos-Casals 2020' })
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
