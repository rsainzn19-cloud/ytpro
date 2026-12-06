// Tema 66 · Trombosis, trombofilias y anticoagulantes (Hematología, semana 11)
const T = { topic: 'trombosis', subj: 'hemato' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    trombosis: {
      hook: 'TVP: Wells → dímero D o USG → anticoagular (ACOD casi siempre). Duración: 3 meses si fue provocada; considerar indefinida si no lo fue. Trombofilia solo en casos seleccionados y nunca en plena trombosis. Warfarina: SAF, válvula mecánica, ERC terminal. Heparina en embarazo.',
      nn: [], yt: 'deep vein thrombosis thrombophilia anticoagulants DOAC warfarin heparin',
      video: [
        { ch: 'Por qué se forma un trombo', sc: [
          { v: { k: 'title', t: 'Trombosis y anticoagulantes', s: 'Semana 11 · Hematología' },
            say: 'Semana once de Hematología: trombosis, trombofilias y anticoagulantes. Es el tema que más vas a usar en cualquier piso: diagnosticar una trombosis venosa profunda, elegir el anticoagulante correcto, decidir cuánto tiempo darlo y saber cuándo sí y cuándo no buscar trombofilia.' },
          { v: { k: 'case', t: 'Pierna hinchada', p: { name: 'Sra. Lorena', age: 38, sex: 'M', skin: '#E2B08A', hair: '#2A1A12', gown: '#FF8FD0' }, text: 'Pierna izquierda hinchada, caliente y dolorosa desde hace 3 días. Sin cirugía ni viajes. Toma anticonceptivos combinados. Su madre tuvo TEP a los 45.', vit: { FC: '86', SpO2: '98%', Perímetro: '+4 cm' } },
            say: 'La señora Lorena tiene treinta y ocho años y tres días con la pierna izquierda hinchada, caliente y dolorosa. No ha tenido cirugía ni viajes, toma anticonceptivos combinados, y su madre tuvo una tromboembolia a los cuarenta y cinco años. La pantorrilla mide cuatro centímetros más que la otra.' },
          { v: { k: 'mech', t: 'Virchow: tres ingredientes para un trombo',
              nodes: [{ id: 'sta', l: 'Estasis', ic: 'vessel', at: [0, 0] }, { id: 'end', l: 'Pared dañada', ic: 'scalpel', at: [0, 1] },
                { id: 'hip', l: 'Coagula de más', ic: 'hormone', st: 'up', at: [0, 2] }, { id: 'tro', l: 'Trombo', ic: 'clot', st: 'bad', at: [1, 1] },
                { id: 'ede', l: 'Pierna +4 cm', ic: 'fluid', st: 'up', at: [2, 0] }, { id: 'tep', l: 'TEP', ic: 'lung', st: 'bad', at: [2, 2] }],
              links: [['sta', 'tro'], ['end', 'tro'], ['hip', 'tro'], ['tro', 'ede'], ['tro', 'tep']],
              beats: ['sta', 'end', 'hip', 'tro', 'ede', 'tep'],
              block: { at: 'tro>tep', by: 'Anticoagulante', ic: 'pill' }, at: [0, 2, 3, 4, 5, 6, 7] },
            say: 'Un trombo venoso necesita tres ingredientes, la tríada de Virchow. El primero es la sangre quieta, la estasis: inmovilidad, viajes largos o insuficiencia cardiaca. El segundo es la pared de la vena lastimada: cirugía, trauma o un catéter. El tercero es sangre que coagula de más: cáncer, embarazo, trombofilias y estrógenos, como los anticonceptivos de Lorena. Con eso se forma un trombo en una vena profunda, casi siempre de la pierna. La sangre ya no regresa bien, y la pierna se hincha, duele y se calienta: la de Lorena mide cuatro centímetros más. Lo grave es que un pedazo se suelte y viaje al pulmón: es la tromboembolia pulmonar. El anticoagulante no disuelve el trombo: evita que crezca y se suelte, y el propio cuerpo lo va deshaciendo.' },
          { v: { k: 'vs', tab: 1, t: 'Trombofilias hereditarias', rows: [['Factor V Leiden', 'Resistencia a la proteína C activada', 'La más común'], ['Protrombina G20210A', 'Más protrombina', '2a más común'], ['Déficit de proteína C o S', 'Falla el freno', 'Necrosis cutánea con warfarina'], ['Déficit de antitrombina', 'Falta el freno mayor', 'La más trombogénica']] },
            say: 'Las trombofilias hereditarias, que podrían estar detrás de la madre de Lorena. La más común es el factor cinco Leiden, que hace al factor cinco resistente a la proteína C activada. Le sigue la mutación de la protrombina. Los déficits de proteína C y S quitan un freno natural, y el de proteína C se asocia a necrosis cutánea al iniciar warfarina. Y el déficit de antitrombina es el más trombogénico; más adelante verás qué le hace a la heparina.' }
        ] },
        { ch: 'Diagnóstico de la TVP', sc: [
          { v: { k: 'range', t: 'Escala de Wells para TVP', unit: 'puntos', min: -2, max: 9,
              bands: [[1, 'TVP improbable', 'ok'], [9, 'TVP probable', 'bad']],
              stops: [0, 4, 2], at: [0, 2, 3] },
            say: 'Primero se calcula la probabilidad con la escala de Wells. Con uno o menos, la trombosis es improbable. Con dos o más es probable, y cada punto viene de un dato de la exploración o del riesgo. Lorena suma al menos dos: toda la pierna hinchada y la pantorrilla con más de tres centímetros de diferencia.' },
          { v: { k: 'flow', t: 'Abordaje', steps: ['Probabilidad con Wells', 'Improbable: dímero D', 'Dímero D negativo: descartada', 'Probable o dímero positivo: USG de compresión', 'USG positivo: anticoagular'] },
            say: 'Con ese número decides. Si es improbable, pide dímero D; si sale negativo, la descartas. Si la probabilidad es alta o el dímero sale positivo, ultrasonido de compresión: si la vena no se colapsa al apretarla, hay trombosis y se anticoagula.' },
          { v: { k: 'tip', kind: 'trap', t: 'El dímero D solo sirve para DESCARTAR con probabilidad baja. Sube en cáncer, embarazo, cirugía, infección y edad: un positivo no confirma nada.' },
            say: 'Trampa: el dímero D solo sirve para descartar cuando la probabilidad es baja. Sube en cáncer, embarazo, cirugía, infección y con la edad, así que un dímero positivo no confirma nada. En mayores de cincuenta se ajusta: edad por diez.' },
          { v: { k: 'quiz', q: 'Lorena: Wells probable. ¿Qué pides?', opts: ['Dímero D sérico', 'USG de compresión', 'Venografía con contraste'], a: 1 },
            say: 'Pausa. Lorena tiene probabilidad clínica alta. ¿Qué pides?',
            exp: 'Ultrasonido de compresión. Con probabilidad alta, un dímero D negativo no basta para descartar. La venografía con contraste ya casi no se usa.' },
          { v: { k: 'organ', t: 'Las venas de la pierna de Lorena', ids: ['popliteal-veins', 'femoral-veins', 'common-iliac-veins', 'great-saphenous-veins'], ls: ['Poplítea y arriba: proximal', 'Femoral: el trombo de Lorena', 'Iliaca izq.: May-Thurner', 'Safena: superficial, no TVP'] },
            say: 'Mira las venas de la pierna izquierda de Lorena. De la vena poplítea, detrás de la rodilla, hacia arriba, la trombosis es proximal: siempre se anticoagula. Su ultrasonido muestra el trombo en la vena femoral, que no se colapsa al apretarla. Más arriba, la iliaca común izquierda pasa apretada entre una arteria y la columna; por eso la pierna izquierda se trombosa más. La safena mayor es superficial: su trombosis es tromboflebitis, no trombosis profunda, salvo que llegue cerca de la femoral.' }
        ] },
        { ch: 'Los anticoagulantes', sc: [
          { v: { k: 'mech', t: 'Dónde frena cada anticoagulante',
              nodes: [{ id: 'vk', l: 'Hígado + vit K', ic: 'liver', at: [0, 0] }, { id: 'xa', l: 'Factor Xa', ic: 'enzyme', at: [1, 0] },
                { id: 'iia', l: 'Trombina', ic: 'enzyme', at: [2, 0] }, { id: 'fib', l: 'Fibrina', ic: 'clot', st: 'bad', at: [2, 1] },
                { id: 'hep', l: 'Heparina', ic: 'syringe', at: [0, 1] }, { id: 'at', l: 'Antitrombina', ic: 'antibody', st: 'up', at: [1, 1] }],
              links: [['vk', 'xa'], ['xa', 'iia'], ['iia', 'fib'], ['hep', 'at'], ['at', 'xa', 'brake'], ['at', 'iia', 'brake']],
              beats: ['vk', 'xa', 'iia', 'fib', ['hep', 'at']],
              block: [{ at: 'iia', by: 'Dabigatrán', ic: 'pill' }, { at: 'xa', by: 'Apixabán, rivaroxabán', ic: 'pill' }, { at: 'vk', by: 'Warfarina', ic: 'pill' }],
              at: [0, 2, 3, 4, 5, 6, 7, 8] },
            say: 'Para elegir el anticoagulante, entiende la cascada. El hígado usa vitamina K para fabricar varios factores de coagulación. Esos factores se encienden uno tras otro hasta llegar al factor diez activado. El factor diez activado convierte la protrombina en trombina, la jefa de la coagulación. La trombina convierte el fibrinógeno en fibrina: la malla que arma el trombo. El cuerpo tiene un freno natural, la antitrombina, y la heparina lo vuelve mil veces más fuerte. Ahora de abajo hacia arriba: el dabigatrán bloquea directo a la trombina. El apixabán y el rivaroxabán bloquean directo al factor diez activado. Y la warfarina bloquea el reciclaje de la vitamina K, así que el hígado fabrica factores que no funcionan.' },
          { v: { k: 'predict', q: 'Si a Lorena le faltara antitrombina, ¿cómo funcionaría la heparina?', opts: ['Igual', 'Mucho menos', 'Más fuerte'], a: 1,
              then: { k: 'mech', t: 'Déficit de antitrombina: heparina sin freno',
                nodes: [{ id: 'hep', l: 'Heparina', ic: 'syringe', at: [0, 0] }, { id: 'at', l: 'Antitrombina', ic: 'antibody', st: 'down', at: [1, 0] },
                  { id: 'iia', l: 'Trombina libre', ic: 'enzyme', st: 'up', at: [2, 0] }, { id: 'tro', l: 'Trombo crece', ic: 'clot', st: 'bad', at: [2, 1] }],
                links: [['hep', 'at'], ['at', 'iia', 'brake'], ['iia', 'tro']],
                beats: ['hep', 'at', 'iia', 'tro'] } },
            say: 'Predice. Si a Lorena le faltara antitrombina, ¿cómo funcionaría la heparina?',
            exp: 'Mucho menos: la heparina no frena nada por sí sola. Su trabajo es acelerar a la antitrombina, el freno natural. Sin antitrombina, la trombina queda libre. Y el trombo sigue creciendo aunque subas la dosis: es la resistencia a la heparina, típica de ese déficit.' },
          { v: { k: 'vs', tab: 1, t: 'Anticoagulantes: acción, medición y antídoto', rows: [['Heparina no fraccionada', 'Activa antitrombina: IIa y Xa', 'TTPa; antídoto protamina'], ['Enoxaparina (HBPM)', 'Sobre todo Xa', 'Anti-Xa; ajustar en ERC'], ['Warfarina', 'Bloquea vitamina K: II, VII, IX, X', 'INR 2 a 3; vitamina K y CCP'], ['Apixabán, rivaroxabán', 'Anti-Xa directo', 'Andexanet o CCP'], ['Dabigatrán', 'Anti-IIa directo', 'Idarucizumab']] },
            say: 'Cómo se miden y se revierten. La heparina no fraccionada se mide con el TTPa y se revierte con protamina; sirve en insuficiencia renal grave o si podría ir a cirugía. La enoxaparina actúa sobre todo contra el factor diez y se ajusta en enfermedad renal. La warfarina se mide con el INR. Los directos no necesitan monitoreo; al dabigatrán lo revierte el idarucizumab, y a los anti diez, el andexanet o el concentrado de complejo protrombínico.' },
          { v: { k: 'list', t: 'Cuándo NO usar ACOD', items: ['Síndrome antifosfolípidos triple positivo: warfarina', 'Válvula mecánica: warfarina', 'Estenosis mitral moderada a grave: warfarina', 'Embarazo y lactancia: heparina', 'TFG menor de 15 o diálisis: warfarina o HNF'] },
            say: 'Los directos son de elección en la mayoría, pero no en todos. En el síndrome antifosfolípidos triple positivo, válvulas mecánicas y estenosis mitral moderada a grave, warfarina. En el embarazo, heparina de bajo peso. Y con filtrado menor de quince o en diálisis, warfarina o heparina no fraccionada.' },
          { v: { k: 'predict', q: 'Inicias warfarina sola. Los primeros días, ¿la sangre coagula más o menos?', opts: ['Menos', 'Igual', 'Más'], a: 2,
              then: { k: 'mech', t: 'Warfarina: el freno cae primero',
                nodes: [{ id: 'war', l: 'Warfarina', ic: 'pill', at: [0, 1] }, { id: 'pc', l: 'Proteína C', ic: 'enzyme', st: 'down', at: [1, 0] },
                  { id: 'fac', l: 'II y X siguen', ic: 'enzyme', at: [1, 2] }, { id: 'pro', l: 'Coagula de más', ic: 'clot', st: 'bad', at: [2, 1] },
                  { id: 'nec', l: 'Necrosis piel', ic: 'toxin', st: 'bad', at: [2, 2] }],
                links: [['war', 'pc'], ['war', 'fac'], ['pc', 'pro'], ['fac', 'pro'], ['pro', 'nec']],
                beats: ['war', 'pc', 'fac', 'pro', 'nec'],
                block: { at: 'pro', by: 'Heparina 5 días', ic: 'syringe' } } },
            say: 'Predice. Empiezas warfarina sola, sin heparina. Los primeros días, ¿la sangre coagula más o menos?',
            exp: 'Más, al revés de lo que esperas. La proteína C, un freno natural que también depende de la vitamina K, dura pocas horas y es la primera en caer. La protrombina y el factor diez duran días, así que tardan en bajar. Mientras tanto el freno ya cayó y el acelerador no: la sangre coagula de más. En un déficit de proteína C puede trombosarse la piel: es la necrosis cutánea por warfarina. Por eso se traslapa con heparina al menos cinco días, hasta que el INR esté en rango veinticuatro horas.' },
          { v: { k: 'range', t: 'INR con warfarina', min: 0, max: 15,
              bands: [[2, 'No protege', 'warn'], [3, 'Meta 2 a 3', 'ok'], [10, 'Riesgo de sangrar', 'warn'], [15, 'Vitamina K oral', 'bad']],
              stops: [2.5, 6, 12, 1], at: [0, 1, 2, 4] },
            say: 'Una vez en rango, la meta del INR en la trombosis venosa es de dos a tres. Arriba de tres aumenta el riesgo de sangrado. Con más de diez sin sangrado se da vitamina K oral; con sangrado grave, vitamina K intravenosa y concentrado de complejo protrombínico de cuatro factores. Y vigila las interacciones, como antibióticos, amiodarona y azoles, que lo mueven. Debajo de dos no protege: Lorena, antes de cualquier anticoagulante, tiene uno.' }
        ] },
        { ch: 'Cuánto tiempo y trombofilia', sc: [
          { v: { k: 'vs', tab: 1, t: 'Cuánto tiempo anticoagular', rows: [['Provocado por factor transitorio mayor (cirugía)', '3 meses', '—'], ['No provocado', '3 meses y considerar indefinido', 'Según riesgo de sangrado'], ['Cáncer activo', 'Mientras el cáncer esté activo', 'ACOD o HBPM'], ['Recurrente no provocado', 'Indefinido', '—']] },
            say: 'La duración: si la trombosis fue provocada por un factor transitorio mayor, como una cirugía, tres meses. Si no fue provocada, al menos tres meses y considerar indefinida según el riesgo de sangrado. Con cáncer activo, mientras siga activo, con un anticoagulante directo o heparina de bajo peso. Y si es recurrente sin causa, indefinida.' },
          { v: { k: 'list', t: 'A quién buscar trombofilia', items: ['Trombosis en sitios raros (cerebral, esplácnica)', 'Joven con historia familiar fuerte', 'Pérdidas fetales: antifosfolípidos', 'Necrosis cutánea con warfarina', 'NO en plena trombosis aguda ni con anticoagulante'] },
            say: 'La trombofilia no se busca en todos: casi nunca cambia el tratamiento. Se busca en trombosis de sitios raros, en jóvenes con historia familiar fuerte como Lorena, en pérdidas fetales, buscando antifosfolípidos, o tras necrosis cutánea con warfarina. Pero no ahora: mira por qué.' },
          { v: { k: 'predict', q: 'Mides proteína C, S y antitrombina a Lorena hoy, con trombosis aguda y heparina. ¿Cómo salen?', opts: ['Bajas', 'Normales', 'Altas'], a: 0,
              then: { k: 'mech', t: 'Trombofilia en plena trombosis: falso déficit',
                nodes: [{ id: 'war', l: 'Warfarina', ic: 'pill', at: [0, 0] }, { id: 'tro', l: 'Trombo agudo', ic: 'clot', st: 'bad', at: [0, 1] },
                  { id: 'hep', l: 'Heparina', ic: 'syringe', at: [0, 2] }, { id: 'pcs', l: 'Proteína C y S', ic: 'enzyme', st: 'down', at: [1, 0] },
                  { id: 'at', l: 'Antitrombina', ic: 'antibody', st: 'down', at: [1, 2] }, { id: 'res', l: 'Falso déficit', ic: 'gauge', st: 'bad', at: [2, 1] }],
                links: [['war', 'pcs'], ['tro', 'pcs'], ['tro', 'at'], ['hep', 'at'], ['pcs', 'res'], ['at', 'res']],
                beats: ['res', ['tro', 'pcs', 'at'], 'hep', 'war'] } },
            say: 'Predice. Si hoy, con la trombosis aguda y heparina, mides a Lorena proteína C, proteína S y antitrombina, ¿cómo saldrán?',
            exp: 'Bajas, aunque Lorena no tuviera ninguna trombofilia: es un falso déficit. El trombo que se está formando gasta proteína C, proteína S y antitrombina. La heparina hace que baje todavía más la antitrombina. Y la warfarina baja la proteína C y la S, porque dependen de la vitamina K. Por eso se miden después de terminar el anticoagulante; el factor cinco Leiden y la protrombina, que son genéticos, sí se pueden medir.' },
          { v: { k: 'quiz', q: 'Hombre de 50 años con TVP tras cirugía de rodilla. ¿Cuánto tiempo anticoagulas?', opts: ['3 meses', 'De por vida', '2 semanas'], a: 0 },
            say: 'Pausa. Hombre de cincuenta años con trombosis venosa profunda después de una cirugía de rodilla. ¿Cuánto tiempo lo anticoagulas?',
            exp: 'Tres meses. Es un evento provocado por un factor transitorio mayor, con bajo riesgo de recurrencia al suspender. No requiere estudio de trombofilia.' }
        ] },
        { ch: 'Cierre del caso', sc: [
          { v: { k: 'list', t: 'Lorena: final del caso', items: ['USG: TVP femoral izquierda', 'Apixabán 10 mg c/12 h 7 días, luego 5 mg c/12 h', 'Suspender estrógenos: DIU como anticoncepción', 'Factor hormonal: 3 a 6 meses', 'Trombofilia: discutir al terminar, no ahora'] },
            say: 'El ultrasonido de Lorena muestra trombosis femoral izquierda. Inicia apixabán diez miligramos cada doce horas por siete días y luego cinco. Suspende los anticonceptivos con estrógenos y se cambia a un dispositivo intrauterino. Como el estrógeno fue un factor, la anticoagulación será de tres a seis meses. El estudio de trombofilia, por su madre, se discutirá al terminar el tratamiento, no ahora.' },
          { v: { k: 'tip', kind: 'pearl', t: 'Embarazo y lactancia: HBPM. La warfarina es teratogénica y los ACOD pasan a la leche.' },
            say: 'Perla: en el embarazo y la lactancia, heparina de bajo peso molecular. La warfarina es teratogénica y los anticoagulantes directos pasan a la leche.' },
          { v: { k: 'mnemo', t: 'Wells → dímero o USG → ACOD · 3 meses si provocada', d: 'Warfarina: SAF, válvula mecánica, EM, diálisis. Heparina: embarazo. Trombofilia: casos selectos, nunca en agudo.' },
            say: 'Llévate el camino: Wells, dímero o ultrasonido, anticoagulante directo, y tres meses si fue provocada. Ahora practica eligiendo anticoagulantes en el algoritmo del taller.' }
        ] }
      ],
      sections: [
        { h: 'Factores de riesgo', html: `
<ul>
<li><b>Virchow</b>: estasis (inmovilización, viajes &gt;4 h, IC, parálisis), daño endotelial (cirugía ortopédica, trauma, catéteres), hipercoagulabilidad (cáncer, embarazo y puerperio, estrógenos/tamoxifeno, síndrome nefrótico, EII, SAF, NMP/JAK2, HPN, HIT, COVID).</li>
<li><b>Trombofilias hereditarias</b>: factor V Leiden (la más común; resistencia a la proteína C activada), protrombina G20210A, déficit de proteína C, S y <b>antitrombina</b> (la más trombogénica; resistencia a heparina).</li>
<li>Adquiridas: <b>síndrome antifosfolípidos</b>, cáncer, NMP, HPN, hiperhomocisteinemia.</li>
</ul>` },
        { h: 'Diagnóstico de la TVP', html: `
<ul>
<li>Clínica: edema unilateral, dolor, calor, diferencia de perímetro &gt;3 cm, venas superficiales dilatadas. <b>Flegmasia cerulea dolens</b>: urgencia (isquemia).</li>
<li><b>Wells</b> (TVP improbable ≤1, probable ≥2). Improbable → <b>dímero D</b> (ajustado por edad &gt;50: edad × 10 µg/L); negativo descarta. Probable o dímero + → <b>USG de compresión</b>.</li>
<li>El dímero D no confirma (sube en cáncer, embarazo, cirugía, infección, edad).</li>
<li>TVP distal aislada (pantorrilla) de bajo riesgo: puede vigilarse con USG seriado a 2 semanas.</li>
</ul>` },
        { h: 'Anticoagulantes', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Blanco</th><th>Monitoreo</th><th>Reversión</th><th>Notas</th></tr>
<tr><td>HNF</td><td>Antitrombina → IIa y Xa</td><td>TTPa / anti-Xa</td><td><b>Protamina</b></td><td>ERC grave, posible cirugía, trombólisis; HIT</td></tr>
<tr><td>HBPM (enoxaparina)</td><td>Sobre todo Xa</td><td>Anti-Xa (embarazo, obesidad, ERC)</td><td>Protamina parcial</td><td><b>Embarazo</b>, cáncer</td></tr>
<tr><td>Fondaparinux</td><td>Xa (vía antitrombina)</td><td>—</td><td>Ninguno</td><td>Útil en HIT</td></tr>
<tr><td><b>Warfarina</b></td><td>VKOR: II, VII, IX, X, C, S</td><td><b>INR 2–3</b></td><td>Vitamina K + <b>CCP 4 factores</b></td><td>Traslape ≥5 días; interacciones; teratógena</td></tr>
<tr><td>Apixabán, rivaroxabán, edoxabán</td><td>Xa directo</td><td>No</td><td>CCP 4F (el andexanet se retiró de EE. UU. en 2025)</td><td>De elección en la mayoría</td></tr>
<tr><td>Dabigatrán</td><td>IIa directo</td><td>No</td><td><b>Idarucizumab</b>; dializable</td><td>Eliminación renal</td></tr>
</table></div>
<ul><li><b>No usar ACOD</b>: SAF triple positivo, <b>válvula mecánica</b>, estenosis mitral moderada-grave, embarazo/lactancia, TFG &lt;15 o diálisis (en general).</li></ul>` },
        { h: 'Duración y situaciones especiales', html: `
<ul>
<li>Provocada por factor transitorio mayor (cirugía, trauma, inmovilización): <b>3 meses</b>.</li>
<li>Factor transitorio menor (estrógenos, viaje, inmovilidad parcial): 3–6 meses.</li>
<li>No provocada: ≥3 meses y considerar <b>extendida</b> (dosis reducida de apixabán/rivaroxabán) si el riesgo de sangrado es bajo.</li>
<li><b>Cáncer activo</b>: apixabán, rivaroxabán, edoxabán o HBPM mientras esté activo (cuidado con tumores GI/GU por sangrado).</li>
<li><b>Embarazo</b>: HBPM durante el embarazo y ≥6 semanas posparto (total ≥3 meses).</li>
<li><b>Lactancia</b>: HBPM o warfarina (las dos son compatibles); evitar ACOD.</li>
<li>Filtro de vena cava: solo si hay contraindicación absoluta para anticoagular; retirarlo cuando se pueda.</li>
<li><b>Puente perioperatorio</b>: con warfarina por FA, en general no se hace puente (BRIDGE); sí en válvula mecánica mitral o TEV reciente. ACOD: suspender 1–2 días antes (más si ERC o cirugía de alto riesgo hemorrágico), sin puente.</li>
</ul>` },
        { h: 'Estudio de trombofilia', html: `
<ul>
<li>No en todos (rara vez cambia el manejo). Considerar en: trombosis en sitios inusuales, jóvenes con historia familiar de primer grado, pérdidas fetales (antifosfolípidos), necrosis cutánea por warfarina, decisión de duración en casos dudosos.</li>
<li>No medir proteína C, S ni antitrombina <b>en fase aguda ni con anticoagulantes</b> (salen falsamente bajas); el factor V Leiden y la protrombina (genéticos) sí se pueden.</li>
<li>Antifosfolípidos: dos veces con 12 semanas de diferencia.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Pierna edematosa con Wells probable → <b>USG de compresión</b>.</li>
<li>Wells improbable con dímero D negativo → <b>descartada</b>.</li>
<li>TVP tras cirugía → <b>3 meses</b>; no provocada → considerar indefinida.</li>
<li>Embarazada con TVP → <b>HBPM</b>.</li>
<li>Válvula mecánica o SAF triple positivo → <b>warfarina</b>.</li>
<li>Necrosis cutánea al iniciar warfarina → <b>déficit de proteína C</b>.</li>
<li>Paciente que no responde a heparina → <b>déficit de antitrombina</b>.</li>
<li>Sangrado con dabigatrán → <b>idarucizumab</b>; con warfarina → vitamina K + CCP.</li>
</ul>` }
      ],
      mnemo: { t: 'Wells → dímero o USG → ACOD · 3 meses si provocada', d: 'Warfarina: SAF, válvula mecánica, EM, diálisis. HBPM: embarazo. Trombofilia: casos selectos y nunca en agudo.' },
      pearl: 'La warfarina baja primero la proteína C (vida media corta): por eso se traslapa con heparina al menos 5 días y puede causar necrosis cutánea en el déficit de proteína C.',
      trap: 'Medir proteína C, S o antitrombina durante la trombosis aguda o con anticoagulantes da falsos déficits; y un dímero D positivo no confirma trombosis.',
      guide: [
        'ASH 2020 y CHEST 2021: ACOD preferidos sobre warfarina en TEV; tratamiento extendido con dosis reducida en eventos no provocados con bajo riesgo de sangrado.',
        'ASH 2023 (trombofilia): el estudio solo se sugiere en escenarios seleccionados; no de rutina tras una TVP provocada.',
        'Tu guía de Hemato (Ximena) solo cubre anemias; este tema sigue guías internacionales. TEP tiene su propio tema en Cardio.'
      ],
      refs: [
        'Ortel TL, et al. ASH 2020 guidelines for management of venous thromboembolism: treatment. Blood Adv 2020.',
        'Stevens SM, et al. Antithrombotic therapy for VTE disease: second update of the CHEST guideline. Chest 2021.',
        'Middeldorp S, et al. ASH 2023 guidelines for management of VTE: thrombophilia testing. Blood Adv 2023.',
        'Douketis JD, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation (BRIDGE). N Engl J Med 2015.'
      ]
    }
  },

  cards: [
    ['Tríada de Virchow', 'Estasis, daño endotelial, hipercoagulabilidad'],
    ['Trombofilia hereditaria más común', 'Factor V Leiden (resistencia a proteína C activada)'],
    ['Trombofilia más trombogénica', 'Déficit de antitrombina (resistencia a heparina)'],
    ['Necrosis cutánea con warfarina', 'Déficit de proteína C'],
    ['TVP improbable + dímero D negativo', 'Descartada'],
    ['TVP probable', 'USG de compresión directo'],
    ['Dímero D ajustado por edad', '>50 años: edad × 10 µg/L'],
    ['Duración: TVP provocada por cirugía', '3 meses'],
    ['Duración: no provocada', '≥3 meses y luego extendida si el riesgo de sangrado es bajo'],
    ['Anticoagulante en embarazo', 'HBPM'],
    ['Cuándo warfarina y no ACOD', 'SAF triple +, válvula mecánica, EM moderada-grave, diálisis'],
    ['Traslape de warfarina', 'Heparina ≥5 días y hasta INR 2–3 por 24 h'],
    ['Reversión de warfarina con sangrado grave', 'Vitamina K IV + CCP de 4 factores'],
    ['Reversión de dabigatrán', 'Idarucizumab'],
    ['Reversión de heparina no fraccionada', 'Protamina'],
    ['Cuándo NO pedir proteína C/S/AT', 'En fase aguda o con anticoagulantes']
  ],

  questions: [
    q({ id: 'trombosis-01', dif: 1, stem: 'Paciente con edema unilateral de pierna y Wells probable. ¿Estudio inicial?', opts: ['Dímero D de alta sensibilidad', 'Ultrasonido de compresión', 'Venografía con contraste', 'Angiotomografía de tórax', 'Resonancia magnética venosa'], ans: 1,
      exp: 'Con probabilidad alta se va directo al USG; el dímero D negativo no descarta.', why: ['El dímero D va primero solo con probabilidad improbable; con Wells probable un resultado negativo no descarta TVP.', '', 'La venografía fue el estándar de oro, pero es invasiva y hoy casi no se usa como estudio inicial.', 'La angiotomografía de tórax busca TEP; aquí la sospecha es TVP de pierna sin síntomas respiratorios.', 'La venografía por resonancia se reserva para trombosis pélvicas o de cava, no como estudio inicial de la pierna.'], ref: 'ASH 2020' }),
    q({ id: 'trombosis-02', dif: 1, stem: 'Wells improbable y dímero D negativo. ¿Conducta?', opts: ['Hacer USG de compresión de todos modos', 'Descartar TVP sin más estudios', 'Anticoagular empíricamente 3 meses', 'Repetir el dímero D en una semana', 'Venografía para confirmar'], ans: 1,
      exp: 'Con Wells improbable, un dímero D negativo tiene alto valor predictivo negativo y descarta TVP sin necesidad de ultrasonido.', why: ['Con baja probabilidad y dímero D negativo el ultrasonido no añade beneficio y solo genera hallazgos incidentales.', '', 'Anticoagular sin diagnóstico expone a sangrado; el tratamiento empírico se da solo con alta sospecha mientras llega el estudio.', 'Repetir el dímero D no cambia la conducta: un primer resultado negativo con baja probabilidad ya excluye TVP.', 'La venografía es invasiva y no está indicada cuando la baja probabilidad con dímero negativo ya descarta TVP.'], ref: 'ASH 2020' }),
    q({ id: 'trombosis-03', dif: 2, stem: 'TVP tras artroplastia de rodilla, sin otros factores. ¿Duración de la anticoagulación?', opts: ['6 semanas', '3 meses', '1 año', 'De forma indefinida', '6 meses'], ans: 1,
      exp: 'TVP provocada por un factor transitorio mayor (cirugía ortopédica) recurre poco: se anticoagula 3 meses y se suspende; la anticoagulación indefinida se plantea en TVP no provocada o con factor persistente.', why: ['Menos de 3 meses aumenta la recurrencia; 3 meses es el mínimo para toda TVP proximal.', '', 'Un año de anticoagulación no aporta beneficio cuando el factor provocador fue transitorio y ya desapareció.', 'La anticoagulación indefinida se considera en TVP no provocada o con un factor persistente, como cáncer activo.', 'Prolongar a 6 meses no reduce la recurrencia de una TVP provocada por factor transitorio y aumenta el sangrado.'], ref: 'CHEST 2021' }),
    q({ id: 'trombosis-04', dif: 2, stem: 'Embarazada de 20 semanas con TVP. ¿Anticoagulante?', opts: ['Warfarina con meta de INR de 2 a 3', 'Rivaroxabán 15 mg cada 12 h por 3 semanas', 'Enoxaparina 1 mg/kg cada 12 h', 'Apixabán 10 mg cada 12 h', 'Aspirina 100 mg al día'], ans: 2,
      exp: 'En el embarazo la TVP se trata con HBPM (enoxaparina) a dosis terapéutica porque no cruza la placenta; se continúa hasta al menos 6 semanas posparto.', why: ['La warfarina cruza la placenta y es teratogénica entre las semanas 6 y 12; además puede causar sangrado fetal.', 'Los anticoagulantes orales directos cruzan la placenta y no se recomiendan durante el embarazo.', '', 'El apixabán, como todos los ACOD, no se usa en el embarazo por falta de seguridad fetal.', 'La aspirina sirve para prevenir preeclampsia, pero no basta para tratar una TVP establecida.'], ref: 'ASH 2018 embarazo' }),
    q({ id: 'trombosis-05', dif: 2, stem: 'Paciente con válvula mecánica mitral. ¿Anticoagulante?', opts: ['Apixabán 5 mg cada 12 h', 'Dabigatrán 150 mg cada 12 h', 'Warfarina con INR meta 2.5 a 3.5', 'Aspirina 100 mg como monoterapia', 'Enoxaparina profiláctica 40 mg al día'], ans: 2,
      exp: 'Toda válvula mecánica se anticoagula con warfarina; en posición mitral la meta de INR es 3.0 (2.5-3.5). Los ACOD están contraindicados (RE-ALIGN).', why: ['El apixabán tuvo más eventos tromboembólicos que la warfarina en válvulas mecánicas (PROACT Xa); no se usa.', 'El dabigatrán aumentó la trombosis valvular y el sangrado frente a warfarina en RE-ALIGN; está contraindicado.', '', 'La aspirina sola no previene la trombosis de una prótesis mecánica; solo puede sumarse a la warfarina.', 'La dosis profiláctica de HBPM es insuficiente para una válvula mecánica y se asocia a trombosis valvular.'], ref: 'ACC/AHA 2020' }),
    q({ id: 'trombosis-06', dif: 2, stem: 'Al iniciar warfarina sin heparina, una paciente presenta necrosis cutánea en mama y muslos. ¿Qué déficit sospechas?', opts: ['Déficit de antitrombina', 'Déficit de proteína C', 'Factor V Leiden', 'Mutación de protrombina G20210A', 'Déficit de factor XII'], ans: 1,
      exp: 'Al iniciar warfarina la proteína C (vida media corta, unas 8 h) cae antes que los factores II, IX y X: estado procoagulante transitorio con necrosis cutánea; por eso se empieza junto con heparina.', why: ['El déficit de antitrombina causa resistencia a la heparina, no necrosis cutánea al iniciar warfarina.', '', 'El factor V Leiden causa resistencia a la proteína C activada, pero no se asocia de forma típica a necrosis por warfarina.', 'La mutación de protrombina eleva el factor II; no provoca la caída brusca de un anticoagulante natural con warfarina.', 'El déficit de factor XII alarga el TTPa sin sangrado ni trombosis cutánea; no explica la necrosis.'], ref: 'Hoffman' }),
    q({ id: 'trombosis-07', dif: 2, stem: 'Paciente con TVP que no logra TTPa terapéutico con dosis altas de heparina. ¿Qué sospechas?', opts: ['Mutación del factor V Leiden', 'Déficit de antitrombina', 'Déficit de proteína S', 'Anticuerpos anti-PF4/heparina', 'Déficit de vitamina K'], ans: 1,
      exp: 'La heparina solo funciona potenciando a la antitrombina; si esta falta, no se alcanza el TTPa terapéutico aun con dosis altas (resistencia a la heparina).', why: ['El factor V Leiden causa resistencia a la proteína C activada, no a la heparina; el TTPa responde normal.', '', 'El déficit de proteína S predispone a trombosis, pero la heparina actúa por la antitrombina y conserva su efecto.', 'La TIH baja las plaquetas y causa trombosis, pero no impide alcanzar un TTPa terapéutico con heparina.', 'El déficit de vitamina K prolonga TP y TTPa, así que facilitaría la anticoagulación en lugar de impedirla.'], ref: 'Hoffman' }),
    q({ id: 'trombosis-08', dif: 2, stem: '¿Cuándo NO se deben medir proteína C, S y antitrombina?', opts: ['Tres meses después de suspender el anticoagulante', 'En la fase aguda o bajo anticoagulación', 'En pacientes menores de 50 años', 'En trombosis de sitios inusuales', 'Con antecedente familiar de trombosis en primer grado'], ans: 1,
      exp: 'En la trombosis aguda las proteínas C, S y antitrombina se consumen, la heparina baja la antitrombina y la warfarina baja C y S: salen falsamente bajas; se miden semanas después de suspender el anticoagulante.', why: ['Es el momento adecuado: sin trombo activo ni anticoagulante los niveles reflejan el valor real.', '', 'Un TEV no provocado antes de los 50 años es justamente cuando se considera estudiar trombofilia.', 'Las trombosis en sitios inusuales, como esplácnicas o cerebrales, son motivo para estudiar trombofilia, no para evitarlo.', 'La historia familiar fuerte de TEV es una de las indicaciones para buscar trombofilia hereditaria.'], ref: 'ASH 2023' }),
    q({ id: 'trombosis-09', dif: 2, stem: 'Sangrado grave con warfarina e INR 6. ¿Reversión?', opts: ['Suspender warfarina y vigilar el INR', 'Vitamina K IV y CCP de 4 factores', 'Protamina IV y plasma fresco congelado', 'Idarucizumab 5 g IV', 'Vitamina K oral y omitir 2 dosis'], ans: 1,
      exp: 'Sangrado grave con warfarina: concentrado de complejo protrombínico de 4 factores, que corrige el INR en minutos, más vitamina K IV 5-10 mg, que sostiene el efecto cuando el CCP se acaba.', why: ['Suspender sin revertir es la conducta con INR alto sin sangrado; con hemorragia grave hay que revertir de inmediato.', '', 'La protamina revierte la heparina, no la warfarina, y el plasma es más lento y menos eficaz que el CCP.', 'El idarucizumab es el antídoto específico del dabigatrán y no tiene efecto sobre la warfarina.', 'La vitamina K oral con omisión de dosis se usa con INR elevado sin sangrado, no ante hemorragia grave.'], ref: 'ACC 2020' }),
    q({ id: 'trombosis-10', dif: 1, stem: '¿Cuál es el antídoto específico del dabigatrán?', opts: ['Sulfato de protamina IV', 'Idarucizumab 5 g IV', 'Vitamina K 10 mg IV', 'Andexanet alfa IV', 'Plasma fresco congelado'], ans: 1,
      exp: 'El idarucizumab es un fragmento de anticuerpo monoclonal que se une al dabigatrán y lo neutraliza en minutos; el dabigatrán además es dializable.', why: ['La protamina neutraliza la heparina no fraccionada y en parte la HBPM; no actúa sobre el dabigatrán.', '', 'La vitamina K revierte la warfarina al permitir sintetizar factores; el dabigatrán inhibe directamente la trombina.', 'El andexanet alfa revierte inhibidores del factor Xa como apixabán y rivaroxabán, no al dabigatrán.', 'El plasma no revierte el dabigatrán porque el fármaco circulante también inhibe la trombina que aporta.'], ref: 'ACC 2020' }),
    q({ id: 'trombosis-11', dif: 2, stem: 'TVP con cáncer de páncreas activo. ¿Anticoagulación?', opts: ['Warfarina con INR 2 a 3 por 3 meses', 'Apixabán o HBPM de forma prolongada', 'Aspirina 100 mg diarios de forma indefinida', 'Filtro de vena cava inferior sin anticoagulación', 'HBPM 3 meses y suspender'], ans: 1,
      exp: 'TVP con cáncer activo: ACOD (apixabán, rivaroxabán, edoxabán) o HBPM, por al menos 6 meses y mientras el cáncer siga activo o en tratamiento.', why: ['La warfarina es inferior a HBPM y ACOD en cáncer por más recurrencia, y 3 meses es poco con cáncer activo.', '', 'La aspirina no trata una TVP establecida; en cáncer la recurrencia es alta y requiere anticoagulación plena.', 'El filtro solo se usa si hay contraindicación absoluta para anticoagular, lo que no ocurre en este paciente.', 'Con cáncer activo el riesgo de recurrencia persiste; suspender a los 3 meses corresponde a una TVP con factor transitorio.'], ref: 'ASH 2021 cáncer' }),
    q({ id: 'trombosis-12', dif: 2, stem: 'Indicación de filtro de vena cava inferior.', opts: ['Toda TVP proximal recién diagnosticada', 'TVP proximal con hemorragia activa', 'TEP en paciente con cáncer activo', 'TVP en el tercer trimestre del embarazo', 'Profilaxis antes de cirugía bariátrica'], ans: 1,
      exp: 'El filtro de cava solo se indica en TEV agudo con contraindicación absoluta para anticoagular, como una hemorragia activa; se retira y se anticoagula en cuanto la contraindicación desaparece.', why: ['La TVP proximal se trata con anticoagulación; el filtro no la reemplaza y aumenta la TVP a largo plazo.', '', 'El cáncer no es indicación de filtro; se anticoagula con HBPM o ACOD si no hay contraindicación.', 'En el embarazo la TVP se trata con HBPM; el filtro solo se considera si no se puede anticoagular.', 'El filtro profiláctico antes de cirugía no reduce mortalidad y añade complicaciones; se usa tromboprofilaxis farmacológica.'], ref: 'CHEST 2021' }),
    q({ id: 'trombosis-13', dif: 3, stem: 'Paciente con warfarina por FA (CHA2DS2-VASc 3) que se operará de hernia. ¿Puente con heparina?', opts: ['Suspender 5 días antes y dar puente con HBPM', 'Suspender 5 días antes, sin puente', 'Cambiar a dabigatrán 2 días antes de operar', 'Operar sin suspender la warfarina', 'Pasar a heparina IV y suspenderla 4 h antes'], ans: 1,
      exp: 'BRIDGE: en FA sin válvula mecánica el puente con heparina aumenta el sangrado sin reducir tromboembolia; la warfarina se suspende 5 días antes y se reinicia 12-24 h después si la hemostasia es adecuada.', why: ['En BRIDGE el puente con HBPM aumentó el sangrado mayor sin reducir tromboembolia en FA sin válvula mecánica.', '', 'Cambiar de anticoagulante justo antes de operar no tiene sustento y suma riesgo de sangrado sin beneficio.', 'Una hernioplastia no es de riesgo hemorrágico mínimo; con INR terapéutico el sangrado sería excesivo.', 'La heparina IV también es terapia puente y aumenta el sangrado sin beneficio en FA; se reserva para válvula mecánica.'], ref: 'BRIDGE 2015' }),
    q({ id: 'trombosis-14', dif: 2, stem: 'Trombofilia hereditaria más común en población caucásica/mestiza.', opts: ['Déficit de antitrombina', 'Factor V Leiden', 'Déficit de proteína S', 'Disfibrinogenemia congénita', 'Déficit de proteína C'], ans: 1,
      exp: 'El factor V Leiden (resistencia a la proteína C activada) es la trombofilia hereditaria más frecuente en población caucásica; le sigue la mutación G20210A de la protrombina.', why: ['El déficit de antitrombina es la trombofilia hereditaria más trombogénica, pero es rara en la población general.', '', 'El déficit de proteína S es raro y más difícil de diagnosticar porque baja también por causas adquiridas.', 'La disfibrinogenemia congénita es muy rara y causa más a menudo sangrado que trombosis.', 'El déficit de proteína C es raro; se recuerda por la necrosis cutánea al iniciar warfarina.'], ref: 'Hoffman' }),
    q({ id: 'trombosis-15', dif: 2, stem: 'Mujer con TVP mientras tomaba anticonceptivos combinados. ¿Qué haces con la anticoncepción?', opts: ['Seguir con el mismo anticonceptivo', 'Cambiar a DIU o a progestágeno solo', 'Cambiar a parche de etinilestradiol', 'Cambiar a anillo vaginal combinado', 'Cambiar a combinado de dosis baja de estrógeno'], ans: 1,
      exp: 'Tras un TEV los anticonceptivos con estrógeno (píldora, parche o anillo) son categoría 4 de los criterios de elegibilidad; se cambian por DIU de cobre o de levonorgestrel o por progestágeno solo.', why: ['Los anticonceptivos con estrógeno están contraindicados tras un TEV porque aumentan varias veces el riesgo de recurrencia.', '', 'El parche contiene etinilestradiol y da una exposición estrogénica igual o mayor que la píldora combinada.', 'El anillo vaginal libera etinilestradiol, así que conserva el riesgo trombótico de los anticonceptivos combinados.', 'Bajar la dosis de etinilestradiol reduce poco el riesgo; cualquier estrógeno está contraindicado tras un TEV.'], ref: 'CDC MEC' }),
    { topic: 'trombosis', subj: 'hemato', id: 'trombosis-16', dif: 3, stem: 'Mujer de 76 años con dolor y aumento de volumen leve en la pantorrilla derecha de 2 días, sin cáncer, cirugía ni inmovilización. La diferencia de perímetro es de 2 cm, sin edema con fóvea ni venas colaterales; su puntaje de Wells es de 1 (TVP improbable). FC 78 lpm, PA 134/80 mmHg. Dímero D de 640 µg/L (referencia habitual menor de 500 µg/L). ¿Cuál es la interpretación correcta?', opts: ['Dímero D positivo: confirma la TVP e inicia anticoagulación', 'Dímero D positivo: requiere USG de compresión de la pierna', 'Dímero D no interpretable en mayores de 70 años: pide venografía', 'Dímero D indeterminado: repetirlo en 48 h antes de decidir', 'Dímero D negativo para su edad: la TVP queda descartada'], ans: 4,
      exp: 'En mayores de 50 años el corte del dímero D se ajusta: edad × 10 µg/L, aquí 760 µg/L. Con Wells improbable y 640 µg/L, el dímero es negativo y descarta la TVP sin USG. El ajuste, validado en la sospecha de TVP y de TEP, evita estudios innecesarios en ancianos, en quienes el dímero sube con la edad.', why: ['Aun por encima del corte, el dímero D nunca confirma la TVP; un valor positivo solo obliga a hacer USG de compresión.', 'Con el corte ajustado por edad, 760 µg/L, este resultado es negativo; el USG sería necesario si lo superara.', 'El dímero D sí sirve en ancianos si se ajusta el corte por edad; la venografía con contraste ya casi no se usa.', 'No hay zona indeterminada que obligue a repetirlo: con probabilidad baja y valor bajo el corte ajustado, la TVP se descarta.', ''], ref: 'Schouten, BMJ 2013 (dímero ajustado por edad)' },
    { topic: 'trombosis', subj: 'hemato', id: 'trombosis-17', dif: 2, stem: 'Hombre de 58 años que hace 6 meses tuvo una TVP femoral izquierda sin factor desencadenante: sin cirugía, viajes, inmovilización ni cáncer (tamizaje apropiado para su edad negativo). Ha tomado apixabán sin sangrado. No tiene antecedente de hemorragia; Hb 14.8 g/dL, Cr 0.9 mg/dL, plaquetas 240 000/µL. Prefiere seguir protegido. ¿Cuál es la conducta más adecuada?', opts: ['Suspender el apixabán al completar los 6 meses y vigilar', 'Continuar apixabán a dosis reducida de forma indefinida', 'Cambiar a aspirina 100 mg al día de forma indefinida', 'Suspender el apixabán y pedir estudio de trombofilia', 'Continuar apixabán 10 mg cada 12 h de forma indefinida'], ans: 1,
      exp: 'Una TVP no provocada tiene alto riesgo de recurrir al suspender el anticoagulante. Con riesgo de sangrado bajo, tras la fase inicial se sugiere tratamiento extendido indefinido con dosis reducida de un anticoagulante oral directo: apixabán 2.5 mg cada 12 h o rivaroxabán 10 mg al día, que conservan la eficacia con poco sangrado.', why: ['Tras una TVP no provocada el riesgo de recurrencia al suspender es alto; suspender convendría si el riesgo de sangrado fuera alto.', '', 'La aspirina previene mucho menos la recurrencia que un anticoagulante y no se prefiere si el paciente puede anticoagularse con seguridad.', 'El estudio de trombofilia rara vez cambia la decisión tras una TVP no provocada, y suspender expone a recurrencia sin necesidad.', 'La dosis de 10 mg cada 12 h solo se usa los primeros 7 días; mantenerla aumenta el sangrado sin beneficio.'], ref: 'ASH 2020 · CHEST 2021' },
    { topic: 'trombosis', subj: 'hemato', id: 'trombosis-18', dif: 3, stem: 'Mujer de 32 años con TVP poplítea derecha sin factor desencadenante, tratada en la fase aguda con heparina de bajo peso molecular. Tiene 2 pérdidas fetales después de la semana 10. El anticoagulante lúpico, los anticuerpos anticardiolipina IgG y los anti-β2 glucoproteína I salen positivos en títulos altos y se confirman 12 semanas después. No está embarazada ni busca embarazo; usa DIU de cobre. ¿Cuál es el anticoagulante de mantenimiento?', opts: ['Rivaroxabán 20 mg una vez al día de forma indefinida', 'Apixabán 5 mg cada 12 horas de forma indefinida', 'Aspirina 100 mg al día sin anticoagulante', 'Warfarina con INR de 2 a 3 de forma indefinida', 'Dabigatrán 150 mg cada 12 horas de forma indefinida'], ans: 3,
      exp: 'Trombosis no provocada, pérdidas fetales y tres anticuerpos positivos confirmados a las 12 semanas: síndrome antifosfolípidos triple positivo. Es una de las excepciones a los anticoagulantes directos: se anticoagula con warfarina, INR de 2 a 3, de forma indefinida. Si se embarazara, se cambiaría a heparina de bajo peso con aspirina.', why: ['En el síndrome antifosfolípidos triple positivo el rivaroxabán causó más trombosis arteriales que la warfarina en el estudio TRAPS.', 'El apixabán tampoco se recomienda en el antifosfolípidos de alto riesgo; tuvo más eventos trombóticos que la warfarina en estudios comparativos.', 'La aspirina sola no basta tras una trombosis venosa en el síndrome antifosfolípidos; se considera solo en portadores sin trombosis.', '', 'Los anticoagulantes directos, incluido el dabigatrán, no se recomiendan en el antifosfolípidos triple positivo, que se trata con warfarina.'], ref: 'EULAR 2019 (SAF) · TRAPS 2018' },
    { topic: 'trombosis', subj: 'hemato', id: 'trombosis-19', dif: 2, stem: 'Mujer de 61 años con TVP femoral y estenosis mitral reumática grave con fibrilación auricular, por lo que se elige warfarina. Inició enoxaparina 1 mg/kg cada 12 h y warfarina el mismo día. Al tercer día el INR es de 2.3 y el residente propone suspender la enoxaparina. Tú indicas mantenerla al menos 5 días y hasta tener INR en rango 24 h. ¿Qué mecanismo justifica esta indicación?', opts: ['La proteína C cae en horas, antes que la protrombina y el factor X', 'La warfarina tarda 5 días en absorberse por completo en el intestino', 'La warfarina inhibe la antitrombina durante la primera semana', 'La enoxaparina potencia la carboxilación de los factores de la vitamina K', 'El INR elevado temprano se debe a una interacción con la enoxaparina'], ans: 0,
      exp: 'La warfarina frena la síntesis de factores dependientes de vitamina K, pero los ya formados desaparecen según su vida media. La proteína C (unas 8 h) y el factor VII caen primero y suben el INR, mientras la protrombina (unos 3 días) persiste: hay un periodo procoagulante. Por eso el traslape dura al menos 5 días y hasta tener INR en rango 24 h.', why: ['', 'La warfarina se absorbe casi por completo en pocas horas; su retraso depende de la vida media larga de los factores ya formados.', 'La warfarina no actúa sobre la antitrombina; bloquea la epóxido reductasa de la vitamina K y la carboxilación de los factores.', 'La enoxaparina no participa en la carboxilación; acelera a la antitrombina, que inactiva sobre todo al factor Xa.', 'La enoxaparina apenas modifica el INR; su elevación temprana refleja la caída del factor VII, que tiene vida media corta.'], ref: 'CHEST 2012, antagonistas de vitamina K' },
    { topic: 'trombosis', subj: 'hemato', id: 'trombosis-20', dif: 3, stem: 'Hombre de 67 años con TVP no provocada que toma warfarina con INR estable entre 2 y 3. Hace 6 días inició trimetoprim con sulfametoxazol por una infección urinaria y hoy toma la última dosis. Acude a su control sin sangrado, equimosis ni melena. PA 132/80 mmHg, FC 76 lpm. Hb 14.1 g/dL, plaquetas 230 000/µL, INR 6.8. ¿Cuál es la conducta más adecuada?', opts: ['Vitamina K IV y concentrado de complejo protrombínico de 4 factores', 'Plasma fresco congelado 15 mL/kg y repetir el INR en 6 h', 'Omitir la warfarina 1 o 2 dosis y repetir el INR en 1 o 2 días', 'Vitamina K oral 2.5 mg además de omitir la warfarina', 'Continuar la misma dosis de warfarina y repetir el INR en 1 semana'], ans: 2,
      exp: 'El trimetoprim con sulfametoxazol inhibe el metabolismo de la warfarina y sube el INR. Con INR entre 4.5 y 10 sin sangrado basta omitir una o dos dosis y repetir el INR; la vitamina K oral se reserva para INR mayor de 10, y la IV con complejo protrombínico para el sangrado grave. En adelante, vigila el INR con cada antibiótico nuevo.', why: ['La vitamina K IV con concentrado de complejo protrombínico se reserva para el sangrado grave; este paciente no sangra.', 'El plasma no se usa para corregir un INR sin sangrado; además expone a sobrecarga de volumen y a reacciones transfusionales.', '', 'Con INR de 4.5 a 10 sin sangrado no se da vitamina K de rutina; la vitamina K oral se reserva para INR mayor de 10.', 'Mantener la dosis con INR de 6.8 expone a sangrado, y el efecto del antibiótico persiste unos días; se omiten dosis y se vigila.'], ref: 'CHEST 2012 · ACC 2020 (reversión de anticoagulantes)' },
    { topic: 'trombosis', subj: 'hemato', id: 'trombosis-21', dif: 2, stem: 'Hombre de 64 años con cáncer de páncreas metastásico que en 12 h presenta dolor intenso y aumento de volumen masivo de toda la pierna izquierda, desde el pie hasta la ingle. La pierna está tensa, de color azul violáceo, fría en los dedos y con flictenas; los pulsos pedios son débiles. FC 118 lpm, PA 96/60 mmHg. El USG muestra un trombo oclusivo en las venas femoral e iliaca. ¿Cuál es el diagnóstico más probable?', opts: ['Oclusión arterial aguda por embolia en la arteria femoral', 'Flegmasia cerulea dolens por TVP iliofemoral masiva', 'Celulitis necrosante de la pierna con choque séptico', 'Síndrome compartimental por hematoma intramuscular', 'Flegmasia alba dolens por TVP iliofemoral parcial'], ans: 1,
      exp: 'Una trombosis iliofemoral masiva ocluye casi todo el drenaje venoso: la pierna se llena de sangre, se pone azul y con flictenas, y la presión del edema compromete la circulación arterial. Es flegmasia cerulea dolens, una urgencia que puede terminar en gangrena venosa: anticoagula de inmediato y valora trombólisis dirigida por catéter o trombectomía.', why: ['En la oclusión arterial la pierna está pálida, fría y sin pulsos pero sin edema masivo, y aquí el USG muestra trombo venoso.', '', 'La celulitis necrosante da eritema, crepitación y fiebre; aquí hay cianosis con edema masivo y un trombo venoso oclusivo demostrado.', 'Un hematoma intramuscular requiere trauma o anticoagulación excesiva, y no explica el trombo iliofemoral oclusivo que muestra el USG.', 'La flegmasia alba dolens es la fase previa, con pierna pálida y edematosa; la cianosis, las flictenas y la isquemia indican cerulea.'], ref: 'Harrison 21e, TVP y TEP' },
    { topic: 'trombosis', subj: 'hemato', id: 'trombosis-22', dif: 2, stem: 'Mujer de 79 años que pesa 58 kg, con TVP poplítea y depuración de creatinina de 22 mL/min por nefropatía diabética. Recibe enoxaparina 60 mg subcutánea cada 12 h. Al quinto día presenta dolor lumbar y caída de Hb de 11.8 a 8.1 g/dL; la TC muestra un hematoma retroperitoneal. Plaquetas 210 000/µL, TP normal y actividad anti-Xa muy por arriba del rango terapéutico. ¿Qué explica esta complicación?', opts: ['Trombocitopenia inducida por enoxaparina con hemorragia', 'Acumulación de enoxaparina por su eliminación renal', 'Déficit de antitrombina con resistencia a la heparina', 'Dosis de enoxaparina excesiva para el peso de la paciente', 'Déficit de vitamina K con caída de los factores II, VII, IX y X'], ans: 1,
      exp: 'La enoxaparina se elimina por el riñón: con depuración menor de 30 mL/min se acumula, sube la actividad anti-Xa y aumenta el sangrado. En ese caso se ajusta a 1 mg/kg cada 24 h con medición de anti-Xa, o se prefiere heparina no fraccionada, que no depende del riñón y se revierte por completo con protamina.', why: ['La trombocitopenia inducida por heparina causa trombosis, no sangrado, y esta paciente tiene plaquetas normales de 210 000/µL.', '', 'El déficit de antitrombina reduce el efecto de la heparina y favorece la trombosis; aquí la actividad anti-Xa está elevada.', 'Los 60 mg equivalen a 1 mg/kg, la dosis correcta para su peso; el error fue no ajustarla a la función renal.', 'El déficit de vitamina K alargaría el TP, porque el factor VII es el primero en caer; aquí el TP es normal.'], ref: 'CHEST 2012 · Harrison 21e' }
  ],

  algos: {
    anticoag: {
      title: '¿Qué anticoagulante y por cuánto tiempo?', topics: ['trombosis', 'tep'], start: 'emb',
      nodes: {
        emb: { q: '¿Embarazo o lactancia?', opts: [{ t: 'Sí', go: 'hbpm' }, { t: 'No', go: 'esp' }] },
        esp: { q: '¿Válvula mecánica, SAF triple positivo, estenosis mitral o diálisis?', opts: [{ t: 'Sí', go: 'warf' }, { t: 'No', go: 'acod' }] },
        acod: { q: 'ACOD (apixabán o rivaroxabán). ¿Qué provocó la trombosis?', opts: [{ t: 'Factor transitorio (cirugía, trauma, estrógenos)', go: 'tres' }, { t: 'Nada (no provocada)', go: 'ext' }, { t: 'Cáncer activo', go: 'cancer' }] },
        hbpm: { end: 'HBPM', d: 'Durante el embarazo y ≥6 semanas posparto.' },
        warf: { end: 'Warfarina (INR 2–3)', d: 'Traslape con heparina ≥5 días y hasta INR en rango 24 h.' },
        tres: { end: 'ACOD por 3 meses', d: 'Sin estudio de trombofilia.' },
        ext: { end: 'ACOD ≥3 meses y considerar extendido', d: 'Dosis reducida si el riesgo de sangrado es bajo.' },
        cancer: { end: 'ACOD o HBPM mientras el cáncer esté activo', d: 'Cuidado con tumores GI/GU por sangrado.' }
      },
      cases: [
        { t: 'Lorena, 38 años, TVP con anticonceptivos.', data: [['Embarazo', 'No'], ['Factor', 'Estrógenos']], path: { emb: 1, esp: 1, acod: 0 }, end: 'tres' },
        { t: 'Embarazada de 28 semanas con TVP.', data: [['Embarazo', 'Sí']], path: { emb: 0 }, end: 'hbpm' },
        { t: 'Hombre con válvula mecánica aórtica y TVP.', data: [['Válvula', 'Mecánica']], path: { emb: 1, esp: 0 }, end: 'warf' },
        { t: 'Hombre de 55 años con TEP sin causa.', data: [['Factor', 'Ninguno'], ['Sangrado', 'Bajo riesgo']], path: { emb: 1, esp: 1, acod: 1 }, end: 'ext' },
        { t: 'Mujer con cáncer de mama metastásico y TVP.', data: [['Cáncer', 'Activo']], path: { emb: 1, esp: 1, acod: 2 }, end: 'cancer' }
      ]
    }
  },

  sliders: {
    inr: { title: 'Warfarina: el INR', topics: ['trombosis', 'sangrado'], label: 'INR', unit: '', min: 0.8, max: 12, step: 0.1, start: 2.5,
      intro: 'Meta habitual 2–3 (válvula mecánica mitral: 2.5–3.5). Así se maneja un INR fuera de rango sin sangrado.',
      bands: [[1.9, 'Subterapéutico', 'warn', 'Riesgo de trombosis. Revisa apego, dieta (vitamina K) e interacciones (rifampicina, carbamazepina); ajusta dosis.'], [3, 'En rango', 'ok', 'INR 2–3: meta para TEV y FA.'], [4.5, 'Arriba de la meta', 'warn', 'Sin sangrado: omite o baja la dosis y revisa interacciones (antibióticos, amiodarona, azoles).'], [10, 'Muy alto', 'bad', 'INR 4.5–10 sin sangrado: suspende 1–2 dosis; vitamina K oral solo si hay alto riesgo de sangrado.'], [12, 'Más de 10', 'bad', 'Sin sangrado: suspende y da vitamina K oral 2.5–5 mg. Con sangrado grave a cualquier INR: vitamina K IV + CCP de 4 factores.']] }
  },

  cases: [
    { id: 'g-trombosis', topic: 'trombosis', subj: 'hemato',
      title: 'La pierna izquierda', place: 'Urgencias',
      patient: { name: 'Sra. Lorena', age: 38, sex: 'M', skin: '#E2B08A', hair: '#2A1A12', gown: '#FF8FD0' },
      intro: 'Tres días con pierna izquierda hinchada y dolorosa. Toma anticonceptivos combinados. Madre con TEP a los 45.',
      extra: { label: 'Wells', unit: '' },
      start: { FC: 86, PAS: 122, PAD: 76, SpO2: 98, FR: 16, X: 3 },
      nodes: [
        { tag: 'Llegada', ecg: 'normal',
          text: 'Wells 3 (probable).',
          q: '¿Qué pides?',
          A: { t: 'USG Doppler de compresión de toda la pierna', ok: true, res: 'TVP femoral izquierda.' },
          B: { t: 'Dímero D y USG si resulta positivo', ok: false, res: 'Con probabilidad alta, el dímero negativo no descarta.' },
          why: 'Probable: USG directo.' },
        { tag: 'Tratamiento', ecg: 'normal',
          text: 'TVP confirmada. TFG normal, sin sangrado.',
          q: '¿Qué indicas?',
          A: { t: 'Apixabán 10 mg c/12 h por 7 días y suspender estrógenos', ok: true, res: 'Mejora el dolor en 5 días.' },
          B: { t: 'Proteína C, S y antitrombina hoy antes de anticoagular', ok: false, res: 'Salen bajas por consumo agudo: falso diagnóstico de trombofilia.' },
          why: 'ACOD; no estudiar trombofilia en agudo.' },
        { tag: '3 meses', ecg: 'normal', vit: { FC: 74 },
          text: 'Sin síntomas. Factor transitorio menor (estrógeno).',
          q: '¿Qué haces?',
          A: { t: 'Suspender a los 3–6 meses y usar un DIU como anticonceptivo', ok: true, res: 'Suspende a los 6 meses sin recurrencia.' },
          B: { t: 'Suspender a los 3–6 meses y reanudar el anticonceptivo combinado', ok: false, res: 'Nueva trombosis al año.' },
          why: 'Estrógenos contraindicados tras TEV.' }
      ] }
  ]
};
