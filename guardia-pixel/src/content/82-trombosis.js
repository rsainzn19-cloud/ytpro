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
          { v: { k: 'list', t: 'Tríada de Virchow', items: ['Estasis: inmovilidad, viajes, IC', 'Daño endotelial: cirugía, trauma, catéteres', 'Hipercoagulabilidad: cáncer, embarazo, estrógenos', 'Trombofilias hereditarias y adquiridas', 'Edad, obesidad, TVP previa'] },
            say: 'Todo trombo se explica con la tríada de Virchow: estasis, como la inmovilidad, los viajes largos o la insuficiencia cardiaca; daño endotelial, como cirugía, trauma o catéteres; e hipercoagulabilidad, como cáncer, embarazo, estrógenos y trombofilias. Además suman la edad, la obesidad y una trombosis previa.' },
          { v: { k: 'vs', a: 'Trombofilia hereditaria', b: 'Qué hace', rows: [['Factor V Leiden', 'Resistencia a la proteína C activada', 'La más común'], ['Protrombina G20210A', 'Más protrombina', '2a más común'], ['Déficit de proteína C o S', 'Falla el freno', 'Necrosis cutánea con warfarina'], ['Déficit de antitrombina', 'Resistencia a heparina', 'La más trombogénica']] },
            say: 'Las trombofilias hereditarias: la más común es el factor cinco Leiden, que hace al factor cinco resistente a la proteína C activada. Le sigue la mutación de la protrombina. Los déficits de proteína C y S quitan el freno natural, y el de proteína C se asocia a necrosis cutánea al iniciar warfarina. Y el déficit de antitrombina es el más trombogénico y da resistencia a la heparina.' }
        ] },
        { ch: 'Diagnóstico de la TVP', sc: [
          { v: { k: 'flow', t: 'Abordaje', steps: ['Probabilidad con Wells', 'Improbable: dímero D', 'Dímero D negativo: descartada', 'Probable o dímero positivo: USG de compresión', 'USG positivo: anticoagular'] },
            say: 'El abordaje de la trombosis venosa profunda: calcula la probabilidad con Wells. Si es improbable, pide dímero D; si es negativo, la descartas. Si la probabilidad es alta o el dímero sale positivo, ultrasonido de compresión: si la vena no se colapsa, hay trombosis y se anticoagula.' },
          { v: { k: 'tip', kind: 'trap', t: 'El dímero D solo sirve para DESCARTAR con probabilidad baja. Sube en cáncer, embarazo, cirugía, infección y edad: un positivo no confirma nada.' },
            say: 'Trampa: el dímero D solo sirve para descartar cuando la probabilidad es baja. Sube en cáncer, embarazo, cirugía, infección y con la edad, así que un dímero positivo no confirma nada. En mayores de cincuenta se ajusta: edad por diez.' },
          { v: { k: 'quiz', q: 'Lorena: Wells probable. ¿Qué pides?', opts: ['Dímero D y, si sale negativo, alta', 'USG de compresión', 'Venografía con contraste'], a: 1 },
            say: 'Pausa. Lorena tiene probabilidad clínica alta. ¿Qué pides?',
            exp: 'Ultrasonido de compresión. Con probabilidad alta, un dímero D negativo no basta para descartar. La venografía con contraste ya casi no se usa.' }
        ] },
        { ch: 'Los anticoagulantes', sc: [
          { v: { k: 'vs', a: 'Fármaco', b: 'Cómo actúa · cómo se mide', rows: [['Heparina no fraccionada', 'Activa antitrombina: IIa y Xa', 'TTPa; antídoto protamina'], ['Enoxaparina (HBPM)', 'Sobre todo Xa', 'Anti-Xa; ajustar en ERC'], ['Warfarina', 'Bloquea vitamina K: II, VII, IX, X', 'INR 2 a 3; vitamina K y CCP'], ['Apixabán, rivaroxabán', 'Anti-Xa directo', 'Andexanet o CCP'], ['Dabigatrán', 'Anti-IIa directo', 'Idarucizumab']] },
            say: 'Los anticoagulantes. La heparina no fraccionada activa la antitrombina y bloquea trombina y factor diez; se mide con el TTPa y se revierte con protamina; es útil en insuficiencia renal grave o si podría ir a cirugía. La enoxaparina actúa sobre todo contra el factor diez y se ajusta en enfermedad renal. La warfarina bloquea los factores dependientes de vitamina K y se mide con el INR, meta dos a tres. Los anticoagulantes directos, apixabán y rivaroxabán contra el factor diez y dabigatrán contra la trombina, no necesitan monitoreo.' },
          { v: { k: 'list', t: 'Cuándo NO usar ACOD', items: ['Síndrome antifosfolípidos triple positivo: warfarina', 'Válvula mecánica: warfarina', 'Estenosis mitral moderada a grave: warfarina', 'Embarazo y lactancia: heparina', 'TFG menor de 15 o diálisis: warfarina o HNF'] },
            say: 'Los directos son de elección en la mayoría, pero no en todos. En el síndrome antifosfolípidos triple positivo, válvulas mecánicas y estenosis mitral moderada a grave, warfarina. En el embarazo, heparina de bajo peso. Y con filtrado menor de quince o en diálisis, warfarina o heparina no fraccionada.' },
          { v: { k: 'list', t: 'Warfarina: lo que preguntan', items: ['Traslape con heparina 5 días y INR en rango 24 h', 'Necrosis cutánea: déficit de proteína C', 'Interacciones: antibióticos, amiodarona, azoles', 'INR mayor de 10 sin sangrado: vitamina K oral', 'Sangrado grave: vitamina K IV + CCP de 4 factores'] },
            say: 'De la warfarina preguntan: se traslapa con heparina al menos cinco días y hasta que el INR esté en rango veinticuatro horas, porque al inicio baja primero la proteína C y puede trombosar, e incluso causar necrosis cutánea. Tiene muchas interacciones, como antibióticos, amiodarona y azoles. Con INR mayor de diez sin sangrado se da vitamina K oral, y con sangrado grave, vitamina K intravenosa y concentrado de complejo protrombínico de cuatro factores.' }
        ] },
        { ch: 'Cuánto tiempo y trombofilia', sc: [
          { v: { k: 'vs', a: 'Tipo de evento', b: 'Duración', rows: [['Provocado por factor transitorio mayor (cirugía)', '3 meses', '—'], ['No provocado', '3 meses y considerar indefinido', 'Según riesgo de sangrado'], ['Cáncer activo', 'Mientras el cáncer esté activo', 'ACOD o HBPM'], ['Recurrente no provocado', 'Indefinido', '—']] },
            say: 'La duración: si la trombosis fue provocada por un factor transitorio mayor, como una cirugía, tres meses. Si no fue provocada, al menos tres meses y considerar indefinida según el riesgo de sangrado. Con cáncer activo, mientras siga activo, con un anticoagulante directo o heparina de bajo peso. Y si es recurrente sin causa, indefinida.' },
          { v: { k: 'list', t: 'A quién buscar trombofilia', items: ['Trombosis en sitios raros (cerebral, esplácnica)', 'Joven con historia familiar fuerte', 'Pérdidas fetales: antifosfolípidos', 'Necrosis cutánea con warfarina', 'NO en plena trombosis aguda ni con anticoagulante'] },
            say: 'La trombofilia no se busca en todos: casi nunca cambia el tratamiento. Se busca en trombosis de sitios raros, en jóvenes con historia familiar fuerte, en pérdidas fetales, buscando antifosfolípidos, o tras necrosis cutánea con warfarina. Y nunca en plena trombosis ni con anticoagulante, porque las proteínas C, S y antitrombina salen falsamente bajas.' },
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
<tr><td>Apixabán, rivaroxabán, edoxabán</td><td>Xa directo</td><td>No</td><td>Andexanet o CCP</td><td>De elección en la mayoría</td></tr>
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
    ['Duración: no provocada', '≥3 meses y considerar extendida'],
    ['Anticoagulante en embarazo', 'HBPM'],
    ['Cuándo warfarina y no ACOD', 'SAF triple +, válvula mecánica, EM moderada-grave, diálisis'],
    ['Traslape de warfarina', 'Heparina ≥5 días y hasta INR 2–3 por 24 h'],
    ['Reversión de warfarina con sangrado grave', 'Vitamina K IV + CCP de 4 factores'],
    ['Reversión de dabigatrán', 'Idarucizumab'],
    ['Reversión de heparina no fraccionada', 'Protamina'],
    ['Cuándo NO pedir proteína C/S/AT', 'En fase aguda o con anticoagulantes']
  ],

  questions: [
    q({ id: 'trombosis-01', dif: 1, stem: 'Paciente con edema unilateral de pierna y Wells probable. ¿Estudio inicial?', opts: ['Dímero D', 'USG de compresión', 'Venografía', 'Angio-TC', 'Rx de pierna'], ans: 1,
      exp: 'Con probabilidad alta se va directo al USG; el dímero D negativo no descarta.', why: ['Solo si improbable.', '', 'Ya casi no se usa.', 'Para TEP.', 'No.'], ref: 'ASH 2020' }),
    q({ id: 'trombosis-02', dif: 1, stem: 'Wells improbable y dímero D negativo. ¿Conducta?', opts: ['USG de todos modos', 'Descartar TVP', 'Anticoagular empíricamente', 'Venografía', 'Repetir dímero en 1 h'], ans: 1,
      exp: 'Alto valor predictivo negativo con baja probabilidad.', why: ['Innecesario.', '', 'No.', 'No.', 'No.'], ref: 'ASH 2020' }),
    q({ id: 'trombosis-03', dif: 2, stem: 'TVP tras artroplastia de rodilla, sin otros factores. ¿Duración de la anticoagulación?', opts: ['6 semanas', '3 meses', '1 año', 'Indefinida', '10 días'], ans: 1,
      exp: 'Provocada por factor transitorio mayor: 3 meses.', why: ['Insuficiente.', '', 'Innecesario.', 'No.', 'Insuficiente.'], ref: 'CHEST 2021' }),
    q({ id: 'trombosis-04', dif: 2, stem: 'Embarazada de 20 semanas con TVP. ¿Anticoagulante?', opts: ['Warfarina', 'Rivaroxabán', 'Enoxaparina', 'Dabigatrán', 'Aspirina'], ans: 2,
      exp: 'HBPM: no cruza la placenta.', why: ['Teratogénica.', 'Contraindicado.', '', 'Contraindicado.', 'Insuficiente.'], ref: 'ASH 2018 embarazo' }),
    q({ id: 'trombosis-05', dif: 2, stem: 'Paciente con válvula mecánica mitral. ¿Anticoagulante?', opts: ['Apixabán', 'Dabigatrán', 'Warfarina', 'Aspirina sola', 'Rivaroxabán'], ans: 2,
      exp: 'Los ACOD están contraindicados en válvulas mecánicas (RE-ALIGN).', why: ['Contraindicado.', 'Contraindicado (más trombosis y sangrado).', '', 'Insuficiente.', 'Contraindicado.'], ref: 'ACC/AHA 2020' }),
    q({ id: 'trombosis-06', dif: 2, stem: 'Al iniciar warfarina sin heparina, una paciente presenta necrosis cutánea en mama y muslos. ¿Qué déficit sospechas?', opts: ['Antitrombina', 'Proteína C', 'Factor VIII', 'Fibrinógeno', 'Plaquetas'], ans: 1,
      exp: 'La proteína C cae primero (vida media corta): estado procoagulante transitorio.', why: ['Da resistencia a heparina.', '', 'Hemofilia.', 'No.', 'No.'], ref: 'Hoffman' }),
    q({ id: 'trombosis-07', dif: 2, stem: 'Paciente con TVP que no logra TTPa terapéutico con dosis altas de heparina. ¿Qué sospechas?', opts: ['Factor V Leiden', 'Déficit de antitrombina', 'Déficit de proteína S', 'Hemofilia', 'Déficit de vitamina K'], ans: 1,
      exp: 'La heparina necesita antitrombina para funcionar.', why: ['No afecta a la heparina.', '', 'No.', 'No.', 'No.'], ref: 'Hoffman' }),
    q({ id: 'trombosis-08', dif: 2, stem: '¿Cuándo NO se deben medir proteína C, S y antitrombina?', opts: ['En consulta 3 meses después', 'Durante la trombosis aguda o con anticoagulantes', 'En jóvenes', 'Nunca se miden', 'En mujeres'], ans: 1,
      exp: 'Salen falsamente bajas por consumo o por warfarina/heparina.', why: ['Ese es el momento adecuado.', '', 'No.', 'Sí, en casos seleccionados.', 'No.'], ref: 'ASH 2023' }),
    q({ id: 'trombosis-09', dif: 2, stem: 'Sangrado grave con warfarina e INR 6. ¿Reversión?', opts: ['Solo suspender', 'Vitamina K IV + concentrado de complejo protrombínico de 4 factores', 'Protamina', 'Idarucizumab', 'Plaquetas'], ans: 1,
      exp: 'CCP 4F actúa rápido; la vitamina K sostiene el efecto.', why: ['Insuficiente.', '', 'Heparina.', 'Dabigatrán.', 'No.'], ref: 'ACC 2020' }),
    q({ id: 'trombosis-10', dif: 1, stem: 'Antídoto del dabigatrán.', opts: ['Protamina', 'Idarucizumab', 'Vitamina K', 'Andexanet', 'Naloxona'], ans: 1,
      exp: 'Anticuerpo monoclonal específico; también es dializable.', why: ['Heparina.', '', 'Warfarina.', 'Anti-Xa.', 'Opioides.'], ref: 'ACC 2020' }),
    q({ id: 'trombosis-11', dif: 2, stem: 'TVP con cáncer de páncreas activo. ¿Anticoagulación?', opts: ['Warfarina 3 meses', 'Apixabán o HBPM mientras el cáncer esté activo', 'Aspirina', 'Filtro de vena cava', 'No anticoagular'], ans: 1,
      exp: 'Cáncer activo: ACOD (apixabán, rivaroxabán, edoxabán) o HBPM, de forma prolongada.', why: ['Inferior y corto.', '', 'Insuficiente.', 'Solo si contraindicación.', 'Alto riesgo de recurrencia.'], ref: 'ASH 2021 cáncer' }),
    q({ id: 'trombosis-12', dif: 2, stem: 'Indicación de filtro de vena cava inferior.', opts: ['Toda TVP proximal', 'TVP con contraindicación absoluta para anticoagular', 'TEP con cáncer', 'TVP en embarazo', 'Antes de cirugía menor'], ans: 1,
      exp: 'Solo cuando no se puede anticoagular; retirarlo al poder hacerlo.', why: ['No.', '', 'No.', 'No.', 'No.'], ref: 'CHEST 2021' }),
    q({ id: 'trombosis-13', dif: 3, stem: 'Paciente con warfarina por FA (CHA2DS2-VASc 3) que se operará de hernia. ¿Puente con heparina?', opts: ['Sí, siempre', 'No: suspender warfarina 5 días antes sin puente', 'Cambiar a dabigatrán el día de la cirugía', 'No suspender', 'Aspirina'], ans: 1,
      exp: 'BRIDGE: el puente aumenta sangrado sin reducir tromboembolia en FA sin válvula mecánica.', why: ['No en FA de este riesgo.', '', 'No.', 'Sangrado.', 'No.'], ref: 'BRIDGE 2015' }),
    q({ id: 'trombosis-14', dif: 2, stem: 'Trombofilia hereditaria más común en población caucásica/mestiza.', opts: ['Déficit de antitrombina', 'Factor V Leiden', 'Déficit de proteína S', 'Disfibrinogenemia', 'Déficit de proteína C'], ans: 1,
      exp: 'Factor V Leiden; le sigue la mutación de la protrombina G20210A.', why: ['Rara.', '', 'Rara.', 'Rara.', 'Rara.'], ref: 'Hoffman' }),
    q({ id: 'trombosis-15', dif: 2, stem: 'Mujer con TVP mientras tomaba anticonceptivos combinados. ¿Qué haces con la anticoncepción?', opts: ['Seguir igual', 'Suspender estrógenos; usar DIU o progestina sola', 'Cambiar a parche con estrógeno', 'Doble dosis', 'Anillo vaginal'], ans: 1,
      exp: 'Los estrógenos están contraindicados tras un TEV.', why: ['No.', '', 'Sigue siendo estrógeno.', 'No.', 'Contiene estrógeno.'], ref: 'CDC MEC' })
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
