// Tema 15 · Tromboembolia pulmonar (Cardiología, semana 5)
const T = { topic: 'tep', subj: 'cardio' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    tep: {
      hook: 'El algoritmo cabe en una tarjeta: ¿está estable? → probabilidad clínica → dímero D o angio-TC → riesgo (PESI, VD, troponina) → anticoagulante o trombólisis.',
      anim: 'tep',
      nn: [['pulmonary-embolism-etiology-pathophysiology-diagnosis-clinical-features-treatment', 'Venous Thromboembolism']],
      yt: 'pulmonary embolism',
      video: [
        { ch: 'Del trombo al pulmón', sc: [
          { v: { k: 'title', t: 'Tromboembolia pulmonar', s: 'Tema 15 · Cardiología' },
            say: 'Bienvenido a la guardia. La tromboembolia pulmonar es la gran simuladora de urgencias. En este video vas a aprender a sospecharla, a confirmarla con el algoritmo correcto, a medir su riesgo y a elegir entre anticoagular y trombolizar.' },
          { v: { k: 'case', t: 'Después del vuelo de 14 horas', p: { name: 'Valeria', age: 36, sex: 'M', skin: '#E2B08A', hair: '#1E1A18', gown: '#62E3FF' }, text: 'Regresó ayer de un vuelo largo. Toma anticonceptivos combinados. Dolor y edema en la pantorrilla izquierda y falta de aire.', vit: { FC: '104', PA: '122/76', SpO2: '92%' } },
            say: 'Conoce a Valeria, de treinta y seis años. Ayer regresó de un vuelo de catorce horas y toma anticonceptivos orales combinados. Hoy le duele la pantorrilla izquierda, la tiene hinchada y le falta el aire. Tiene taquicardia y satura noventa y dos por ciento.' },
          { v: { k: 'mech', t: 'Tríada de Virchow: cómo nace el trombo',
              nodes: [{ id: 'vue', l: 'Vuelo: estasis', ic: 'muscle', at: [0, 0] }, { id: 'est', l: 'Estrógenos', ic: 'hormone', st: 'up', at: [0, 1] },
                { id: 'endo', l: 'Endotelio roto', ic: 'vessel', st: 'bad', at: [0, 2] }, { id: 'tvp', l: 'Trombo venoso', ic: 'clot', st: 'bad', at: [1, 1] },
                { id: 'pie', l: 'Edema pierna', ic: 'fluid', st: 'up', at: [2, 1] }],
              links: [['vue', 'tvp'], ['est', 'tvp'], ['endo', 'tvp'], ['tvp', 'pie']],
              beats: ['vue', 'est', 'endo', 'tvp', 'pie'] },
            say: 'Valeria cumple la tríada de Virchow, y el primer lado es la estasis: catorce horas sentada, sin que la pantorrilla bombee la sangre. El segundo es la sangre más coagulable, la hipercoagulabilidad: la causan sus estrógenos, el embarazo, el cáncer y las trombofilias. El tercero es el daño del endotelio, la pared de la vena, como en la cirugía ortopédica o un trauma. Cuando se juntan dos o tres lados, la sangre se coagula dentro de la vena: trombosis venosa profunda. El coágulo estorba el regreso de la sangre, y por eso su pantorrilla izquierda está hinchada y duele.' },
          { v: { k: 'anim', id: 'tep', step: 0 },
            say: 'El trombo se forma en las venas profundas de la pierna. Un fragmento se desprende, sube por la vena cava, cruza la aurícula y el ventrículo derechos y se atora en la arteria pulmonar.' },
          { v: { k: 'anim', id: 'tep', step: 1 },
            say: 'Ahí tapa las ramas pulmonares. Hay alvéolos ventilados que ya no reciben sangre: espacio muerto. El flujo se desvía y se altera la relación entre ventilación y perfusión. Por eso hay hipoxemia y, como la paciente hiperventila, alcalosis respiratoria.' }
        ] },
        { ch: 'Clínica y primeros estudios', sc: [
          { v: { k: 'list', t: 'Clínica', items: ['Disnea súbita: lo más común', 'Dolor pleurítico y taquipnea', 'Taquicardia; a veces hemoptisis', 'Síncope o choque si es masiva', 'Pierna edematosa si hay TVP'] },
            say: 'El síntoma más común es la disnea súbita. Puede haber dolor pleurítico, taquipnea, taquicardia y a veces hemoptisis. Si el émbolo es grande, síncope o choque. Y busca siempre la pierna: una pantorrilla hinchada orienta a trombosis venosa profunda.' },
          { v: { k: 'quiz', q: '¿Cuál es el hallazgo más frecuente en el ECG del TEP?', opts: ['S1Q3T3', 'Taquicardia sinusal', 'Bloqueo de rama derecha'], a: 1 },
            say: 'Pausa. ¿Cuál es el hallazgo más frecuente en el electrocardiograma de una tromboembolia pulmonar?',
            exp: 'Taquicardia sinusal. El patrón S uno, Q tres, T tres es clásico, pero poco frecuente. El bloqueo de rama derecha nuevo y las ondas T invertidas de V uno a V cuatro indican sobrecarga del ventrículo derecho.' },
          { v: { k: 'list', t: 'Otros estudios iniciales', items: ['Gasometría: hipoxemia y alcalosis respiratoria', 'Rx de tórax: ¿qué esperas?', 'Descartan neumonía o neumotórax'] },
            say: 'La gasometría muestra hipoxemia con alcalosis respiratoria. Junto con la radiografía, sirve más para descartar otras causas, como una neumonía o un neumotórax, que para confirmar.' },
          { v: { k: 'predict', q: 'Si Valeria tiene émbolos pulmonares, ¿cómo sale su Rx de tórax?', opts: ['Casi normal', 'Opacidad lobar', 'Derrame masivo'], a: 0,
              then: { k: 'organ', t: 'Rx en la TEP: lo poco que se ve', scale: 1, ids: ['FMA7364', 'FMA7362'], ls: ['Menos sangre: Westermark', 'Infarto: joroba de Hampton'], at: [0, 2, 3] } },
            say: 'Predice. Si Valeria tiene émbolos en las arterias pulmonares, ¿qué esperas ver en su radiografía de tórax?',
            exp: 'Casi normal, en la mayoría de los casos. El émbolo tapa la sangre, no el aire: los alvéolos siguen llenos de aire y se ven negros, como siempre. A veces, detrás de un émbolo grande, una zona se ve más negra porque le llega menos sangre: el signo de Westermark. Si se tapa una rama pequeña de la periferia, ese pedazo se infarta y deja una sombra en cuña pegada a la pleura: la joroba de Hampton. Ese infarto irrita la pleura y sangra hacia los bronquios: de ahí el dolor pleurítico y, a veces, la hemoptisis.' }
        ] },
        { ch: 'El algoritmo diagnóstico', sc: [
          { v: { k: 'flow', t: 'Sospecha de TEP', steps: ['¿Choque o hipotensión?', 'Sí → eco a la cabecera', 'No → probabilidad (Wells)', 'Improbable → dímero D', 'Probable → angio-TC directa'] },
            say: 'Primera pregunta: ¿está inestable? Si hay choque o hipotensión, eco a la cabecera; si el ventrículo derecho está dilatado y no puede ir a tomografía, trátalo como alto riesgo. Si está estable, calcula la probabilidad con Wells. Improbable, dímero D. Probable, angiotomografía directa.' },
          { v: { k: 'mnemo', t: 'Wells >4 = TEP probable', d: 'Signos de TVP 3 · TEP es el dx más probable 3 · FC >100 1.5 · inmovilización o cirugía 1.5 · TVP/TEP previo 1.5 · hemoptisis 1 · cáncer 1.' },
            say: 'La escala de Wells da tres puntos por signos de trombosis venosa y tres si la tromboembolia es el diagnóstico más probable. Uno punto cinco por frecuencia mayor de cien, por inmovilización o cirugía reciente y por un evento previo. Un punto por hemoptisis y uno por cáncer. Más de cuatro es probable.' },
          { v: { k: 'mech', t: 'Dímero D: por qué solo descarta',
              nodes: [{ id: 'coag', l: 'Coágulo', ic: 'clot', at: [0, 0] }, { id: 'plas', l: 'Plasmina', ic: 'enzyme', at: [1, 0] },
                { id: 'dd', l: 'Dímero D', ic: 'gauge', st: 'up', at: [2, 0] }, { id: 'otros', l: 'Edad, cáncer…', ic: 'cell', at: [1, 1] },
                { id: 'neg', l: 'Solo descarta', ic: 'lung', st: 'ok', at: [2, 1] }, { id: 'corte', l: 'Corte edad×10', ic: 'gauge', at: [1, 2] }],
              links: [['coag', 'plas'], ['plas', 'dd'], ['otros', 'dd'], ['dd', 'neg'], ['otros', 'corte']],
              beats: ['coag', 'plas', 'dd', 'otros', 'neg', 'corte'] },
            say: 'Cuando hay un coágulo en cualquier parte, el cuerpo empieza a disolverlo. La plasmina corta la fibrina y suelta fragmentos pequeños: el dímero D. Casi toda trombosis lo sube, así que un dímero D normal hace muy improbable un coágulo. Pero también sube con la edad, el cáncer, el embarazo, una infección o una cirugía: positivo no confirma nada. Por eso solo sirve para descartar, y solo cuando la probabilidad clínica no es alta. En mayores de cincuenta años usa el corte ajustado: la edad multiplicada por diez, en microgramos por litro. A los setenta y dos años, el corte es setecientos veinte.' },
          { v: { k: 'quiz', q: 'Valeria tiene Wells 7.5. ¿Qué pides?', opts: ['Dímero D primero', 'Angio-TC directa'], a: 1 },
            say: 'Pausa. Valeria tiene signos de trombosis venosa, taquicardia y no hay un diagnóstico más probable. Su Wells es de siete punto cinco. ¿Qué pides?',
            exp: 'Angiotomografía pulmonar directa. Con probabilidad alta, un dímero D negativo no descarta la tromboembolia. Mientras esperas la imagen, puedes iniciar anticoagulación si no hay contraindicación.' },
          { v: { k: 'list', t: 'Situaciones especiales', items: ['Alergia al contraste o ERC → gammagrama V/Q', 'Embarazo + síntomas de TVP → USG Doppler primero', 'Probabilidad muy baja + PERC negativo → nada más'] },
            say: 'Tres situaciones especiales. Si no puedes usar contraste, pide un gammagrama de ventilación perfusión. En el embarazo con síntomas en la pierna, empieza con ultrasonido Doppler: si hay trombosis, ya puedes tratar. Y con probabilidad muy baja y criterios PERC negativos, no pidas nada más.' }
        ] },
        { ch: 'Estratificar el riesgo', sc: [
          { v: { k: 'anim', id: 'tep', step: 2 },
            say: 'Confirmada la tromboembolia, mide el riesgo. La clave es el ventrículo derecho. Es de pared delgada y no tolera un aumento brusco de la poscarga: se dilata, empuja el tabique hacia el ventrículo izquierdo y sufre isquemia. Por eso sube la troponina.' },
          { v: { k: 'vs', tab: 1, t: 'TEP: el riesgo decide el tratamiento', rows: [['Alto', 'Choque o hipotensión', 'HNF + trombólisis sistémica'], ['Interm.-alto', 'sPESI ≥1 + VD dilatado + troponina ↑', 'Anticoagular y vigilar'], ['Interm.-bajo', 'sPESI ≥1 con uno o ningún hallazgo', 'Anticoagular en hospital'], ['Bajo', 'sPESI 0, VD y troponina normales', 'ACOD; alta temprana']] },
            say: 'Riesgo alto es choque o hipotensión: trombólisis. Estable, con PESI simplificado de uno o más, ventrículo derecho dilatado y troponina alta: intermedio alto, se anticoagula y se vigila. Con uno o ningún hallazgo, intermedio bajo. Y con PESI simplificado de cero y ventrículo normal, riesgo bajo: anticoagulante oral y alta temprana.' },
          { v: { k: 'list', t: 'sPESI: 1 punto cada uno', items: ['Edad >80 años', 'Cáncer', 'Enfermedad cardiopulmonar crónica', 'FC ≥110 lpm · PAS <100 mmHg', 'SatO₂ <90%'] },
            say: 'El PESI simplificado da un punto por cada dato: edad mayor de ochenta años, cáncer, enfermedad cardiopulmonar crónica, frecuencia cardiaca de ciento diez o más, presión sistólica menor de cien y saturación menor de noventa por ciento.' }
        ] },
        { ch: 'Tratamiento', sc: [
          { v: { k: 'anim', id: 'tep', step: 3 },
            say: 'En el riesgo alto, el ventrículo izquierdo recibe tan poca sangre que cae el gasto: es un choque obstructivo. Se da heparina no fraccionada y trombólisis sistémica con alteplasa, cien miligramos en dos horas. Si está contraindicada, embolectomía quirúrgica o por catéter.' },
          { v: { k: 'list', t: 'Anticoagulación', items: ['ACOD de elección: apixabán o rivaroxabán', 'Dabigatrán o edoxabán: tras ≥5 días de heparina', 'Embarazo: HBPM', 'SAF triple positivo: warfarina', 'Filtro de cava: solo si no se puede anticoagular'] },
            say: 'Para la mayoría, un anticoagulante oral directo: apixabán o rivaroxabán desde el inicio, o dabigatrán y edoxabán tras cinco días de heparina. En el embarazo, heparina de bajo peso molecular. En el síndrome antifosfolípido triple positivo, warfarina. Y el filtro de vena cava, solo si no se puede anticoagular.' },
          { v: { k: 'predict', q: 'Valeria inicia apixabán. ¿Qué le hace al coágulo que ya tiene?', opts: ['Lo disuelve en horas', 'Frena que crezca', 'Lo rompe en trozos'], a: 1,
              then: { k: 'mech', t: 'Anticoagular no es disolver',
                nodes: [{ id: 'xa', l: 'Factor Xa', ic: 'enzyme', at: [0, 0] }, { id: 'tro', l: 'Trombina', ic: 'enzyme', at: [1, 0] },
                  { id: 'coag', l: 'Coágulo crece', ic: 'clot', st: 'up', at: [2, 0] }, { id: 'plas', l: 'Su plasmina', ic: 'enzyme', st: 'ok', at: [2, 2] }],
                links: [['xa', 'tro'], ['tro', 'coag'], ['plas', 'coag', 'brake']],
                beats: ['coag', ['xa', 'tro'], 'plas'],
                block: { at: 'xa', by: 'Apixabán', ic: 'pill' } } },
            say: 'Predice. Valeria empieza un anticoagulante oral, como el apixabán. ¿Qué le hace al coágulo que ya tiene en el pulmón?',
            exp: 'Frena que crezca, pero no lo disuelve. El coágulo crece porque el factor diez activado forma trombina, y la trombina teje fibrina nueva. Mientras tanto, la plasmina de Valeria lo va disolviendo por su cuenta, en semanas o meses. El apixabán bloquea el factor diez activado: sin trombina nueva, el coágulo ya no crece y la plasmina le gana. La alteplasa, en cambio, activa la plasmina y lo disuelve en horas, pero también disuelve los coágulos que tapan heridas: por eso sangra más.' },
          { v: { k: 'big', h: 'TEP provocado por cirugía', t: '3 meses', s: 'No provocado o factor persistente: considerar indefinida. Cáncer activo: mientras siga activo.' },
            say: 'La duración depende de la causa. Si la provocó un factor transitorio mayor, como una cirugía, tres meses. Si no hubo desencadenante o el factor persiste, se considera anticoagulación indefinida, revalorando el sangrado. Con cáncer activo, mientras siga activo.' },
          { v: { k: 'quiz', q: 'TEP estable, VD dilatado y troponina alta. ¿Trombolizas?', opts: ['Sí: alteplasa ya', 'No: anticoagular'], a: 1 },
            say: 'Pausa. Paciente con tromboembolia, presión normal, ventrículo derecho dilatado y troponina alta. ¿Trombolizas?',
            exp: 'No. Es riesgo intermedio alto. En el estudio PEITHO, la trombólisis evitó descompensaciones, pero causó más hemorragias graves sin bajar la mortalidad. Se anticoagula, se vigila y se reserva la trombólisis de rescate.' }
        ] },
        { ch: 'Cierre del caso y trampas', sc: [
          { v: { k: 'list', t: 'Valeria: final del caso', items: ['Angio-TC: TEP segmentario bilateral', 'sPESI 0, VD y troponina normales', 'Riesgo bajo → apixabán y alta temprana', 'Sin estrógenos: DIU como anticonceptivo'] },
            say: 'Regresemos con Valeria. La angiotomografía muestra tromboembolia segmentaria bilateral. Su PESI simplificado es cero y el ventrículo y la troponina son normales: riesgo bajo. Recibe apixabán y se va a casa al día siguiente. Además, deja los estrógenos y cambia a un dispositivo intrauterino.' },
          { v: { k: 'tip', kind: 'trap', t: 'Dímero D con probabilidad alta: un resultado negativo NO descarta. Ve directo a la angio-TC.' },
            say: 'Trampa clásica: pedir dímero D con probabilidad alta. Un resultado negativo no descarta nada y solo retrasa el diagnóstico. Con Wells mayor de cuatro, ve directo a la angiotomografía.' },
          { v: { k: 'tip', kind: 'pearl', t: 'La trombólisis es solo para el TEP con inestabilidad. Estable con VD dilatado = anticoagular y vigilar.' },
            say: 'La perla final: la trombólisis sistémica es para el paciente inestable. Si está estable, aunque el ventrículo derecho sufra, anticoagula y vigila. Ahora ve a las preguntas del tema y a la guardia de Valeria para practicar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Sospecha', html: `
<ul>
<li><b>Tríada de Virchow</b>: estasis, daño endotelial, hipercoagulabilidad.</li>
<li><b>Factores</b>: cirugía mayor u ortopédica, inmovilización, cáncer, embarazo y puerperio, estrógenos, trombofilias, TVP previa, obesidad, viajes largos.</li>
<li><b>Clínica</b>: disnea súbita (lo más común), dolor pleurítico, taquicardia, taquipnea, hemoptisis; síncope o choque si es masiva. Pierna edematosa si hay TVP.</li>
<li><b>ECG</b>: taquicardia sinusal (lo más frecuente); S1Q3T3, BRDHH nuevo, T invertidas en V1–V4 por sobrecarga del VD.</li>
<li>Gasometría con hipoxemia y alcalosis respiratoria. La Rx suele ser casi normal (raros: Westermark, joroba de Hampton).</li>
</ul>` },
        { h: 'Diagnóstico (ESC 2019)', html: `
<ol>
<li><b>¿Inestable?</b> (choque o hipotensión): ecocardiograma a la cabecera; si hay dilatación del VD y no puede ir a angio-TC, se trata como TEP de alto riesgo.</li>
<li><b>Estable</b>: probabilidad clínica con <b>Wells</b> o Ginebra (calculadora en Más → Calculadoras).</li>
<li>Probabilidad baja/intermedia o “improbable” (Wells ≤4) → <b>dímero D</b> (ajustado por edad &gt;50 años: edad × 10 µg/L). Negativo = descartado. Positivo → angio-TC.</li>
<li>Probabilidad alta o “probable” (Wells &gt;4) → <b>angio-TC directa</b> (el dímero D no sirve para descartar).</li>
<li>Contraindicación al contraste o embarazo con Rx normal → <b>gammagrama V/Q</b>. En el embarazo, si hay síntomas de TVP, primero USG Doppler.</li>
<li>En urgencias, con probabilidad muy baja, los criterios <b>PERC</b> negativos permiten no pedir dímero D.</li>
</ol>` },
        { h: 'Estratificación del riesgo', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Riesgo</th><th>Definición</th><th>Tratamiento</th></tr>
<tr><td><b>Alto</b></td><td>Inestabilidad: paro, choque (PAS &lt;90 o vasopresor con hipoperfusión) o hipotensión persistente</td><td>Heparina no fraccionada + <b>trombólisis sistémica</b> (alteplasa 100 mg en 2 h). Si está contraindicada: embolectomía quirúrgica o por catéter</td></tr>
<tr><td>Intermedio-alto</td><td>sPESI ≥1 + disfunción del VD (eco o TC) + troponina elevada</td><td>Anticoagulación y vigilancia estrecha; trombólisis de rescate si se descompensa</td></tr>
<tr><td>Intermedio-bajo</td><td>sPESI ≥1 con uno o ninguno de esos hallazgos</td><td>Anticoagulación hospitalaria</td></tr>
<tr><td>Bajo</td><td>sPESI 0, sin disfunción del VD</td><td>Anticoagulante oral; alta temprana o manejo ambulatorio</td></tr>
</table></div>` },
        { h: 'Anticoagulación', html: `
<ul>
<li><b>ACOD</b> de elección en la mayoría: rivaroxabán o apixabán (sin heparina previa); dabigatrán y edoxabán (tras ≥5 días de heparina).</li>
<li><b>Warfarina</b> (INR 2–3) con traslape de heparina ≥5 días y hasta INR en rango 24 h. Indicada en síndrome antifosfolípido (sobre todo triple positivo), válvulas mecánicas y ERC muy avanzada.</li>
<li><b>Embarazo</b>: heparina de bajo peso molecular (ACOD y warfarina contraindicados).</li>
<li><b>Cáncer</b>: HBPM o ACOD (edoxabán, rivaroxabán, apixabán); cuidado con tumores digestivos o urinarios por sangrado.</li>
<li><b>Filtro de vena cava</b>: solo si la anticoagulación está absolutamente contraindicada.</li>
<li><b>Duración</b>: provocada por un factor transitorio mayor (cirugía, trauma) → 3 meses. No provocada o factor persistente → se considera indefinida. Cáncer activo → mientras esté activo (≥6 meses).</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Hipoxemia</b>: sobre todo por desequilibrio V/Q (el flujo se desvía a zonas sanas que quedan sobreperfundidas) y, a veces, cortocircuito por un foramen oval permeable. Las zonas ventiladas sin flujo son <b>espacio muerto</b>.</li>
<li><b>Alcalosis respiratoria</b>: la hipoxemia y los receptores pulmonares estimulan la taquipnea.</li>
<li><b>Espiral del VD</b>: ↑ resistencia vascular pulmonar → dilatación del VD → insuficiencia tricuspídea y desplazamiento del tabique → menor llenado del VI → ↓ gasto e hipotensión → isquemia del VD (troponina y BNP altos) → más falla.</li>
<li>La muerte en el TEP es por <b>falla aguda del VD</b>; por eso la estratificación gira alrededor del VD.</li>
</ul>` },
        { h: 'Fármacos clave', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Fármaco</th><th>Mecanismo</th><th>Efecto adverso clave</th><th>Cuándo evitarlo · antídoto</th></tr>
<tr><td><b>Heparina no fraccionada</b></td><td>Potencia la antitrombina (IIa y Xa)</td><td>Sangrado; trombocitopenia inducida por heparina (TIH)</td><td>De elección si está inestable, si se trombolizará o con ERC grave. Antídoto: protamina</td></tr>
<tr><td><b>HBPM</b> (enoxaparina)</td><td>Antitrombina, sobre todo anti-Xa</td><td>Sangrado; TIH (menos frecuente)</td><td>Ajustar o evitar en ERC grave. De elección en el embarazo</td></tr>
<tr><td><b>Apixabán, rivaroxabán, edoxabán</b></td><td>Inhibidores directos del factor Xa</td><td>Sangrado (digestivo y urinario en cáncer)</td><td>Embarazo, SAF triple positivo, ERC muy avanzada. Reversión: CCP 4F (el andexanet alfa se retiró de EE. UU. en 2025)</td></tr>
<tr><td><b>Dabigatrán</b></td><td>Inhibidor directo de la trombina</td><td>Dispepsia, sangrado</td><td>ERC grave (eliminación renal). Antídoto: idarucizumab</td></tr>
<tr><td><b>Warfarina</b></td><td>Antagonista de vitamina K (II, VII, IX, X)</td><td>Sangrado; necrosis cutánea; teratógena</td><td>Embarazo. Revertir: vitamina K + concentrado de complejo protrombínico</td></tr>
<tr><td><b>Alteplasa</b></td><td>Activa el plasminógeno → lisis del trombo</td><td>Hemorragia, incluida la intracraneal</td><td>Solo TEP de alto riesgo; mismas contraindicaciones absolutas que en el IAM</td></tr>
</table></div>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Posoperatorio o viaje largo + disnea súbita + taquicardia + pierna edematosa → <b>Wells alto: angio-TC directa</b>.</li>
<li>Probabilidad baja + dímero D negativo (ajustado por edad) → <b>TEP descartado</b>, sin imagen.</li>
<li>TEP + PAS &lt;90 mmHg → <b>trombólisis sistémica</b>; con contraindicación absoluta → embolectomía quirúrgica o por catéter.</li>
<li>TEP estable + VD dilatado + troponina alta → <b>anticoagular y vigilar</b> (la trombólisis es la trampa).</li>
<li>Embarazada → <b>HBPM</b>; SAF triple positivo → <b>warfarina</b>; alergia al contraste o ERC avanzada → <b>gammagrama V/Q</b>.</li>
<li>Inestable que no puede ir a la TC → <b>eco a la cabecera</b>: un VD dilatado basta para tratar como alto riesgo.</li>
</ul>` }
      ],
      mnemo: { t: 'Wells en una frase: “Pierna, Primer diagnóstico, Pulso, Paciente quieto, Previo, Pulmón sangra, Proceso maligno”', d: 'Signos de TVP (3) · TEP es el diagnóstico más probable (3) · FC >100 (1.5) · inmovilización o cirugía reciente (1.5) · TVP/TEP previos (1.5) · hemoptisis (1) · cáncer (1). Más de 4 = probable.' },
      pearl: 'El dímero D solo sirve para descartar: úsalo cuando la probabilidad es baja o intermedia. Con probabilidad alta, ve directo a la angio-TC.',
      trap: 'Trombolizar a un TEP estable con troponina alta y VD dilatado (intermedio-alto): PEITHO mostró más sangrados sin beneficio en mortalidad. Se anticoagula y se vigila.',
      guide: [
        'Esta lección sigue la ESC 2019 (riesgo alto, intermedio-alto, intermedio-bajo y bajo), que es la clasificación que más se pregunta. En 2026 salió la primera guía AHA/ACC de TEP aguda: clasifica la gravedad en categorías clínicas de la A a la E e incluye la terapia con catéter entre las opciones de reperfusión. ⚠️ Confirma cuál usa tu profesor. El ajuste del dímero D por edad y el algoritmo YEARS son aceptados; si tu profesor usa otro umbral de dímero D, apréndete el suyo.',
        'Cáncer: la ESC 2019 propone HBPM o edoxabán/rivaroxabán (con cuidado en tumores digestivos); tras Caravaggio (2020), la CHEST 2021 incluye apixabán y prefiere un anti-Xa oral sobre la HBPM. ⚠️ Depende de la guía.'
      ],
      refs: [
        'Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J 2020.',
        'Stevens SM, et al. Antithrombotic Therapy for VTE Disease: CHEST Guideline 2021.'
      ]
    }
  },

  anims: {
    tep: {
      title: 'Del trombo al choque obstructivo',
      steps: [
        { cap: '<b>Trombo venoso.</b> Un trombo en las venas profundas de la pierna se desprende y viaja por la vena cava, cruza el corazón derecho y llega a la arteria pulmonar.',
          labels: [[24, 104, 'TVP'], [70, 50, 'VD'], [130, 14, 'Arteria pulmonar']] },
        { cap: '<b>Oclusión.</b> El émbolo tapa ramas pulmonares: hay alvéolos ventilados sin perfusión (espacio muerto) e hipoxemia. Aumenta la resistencia vascular pulmonar.',
          labels: [[130, 30, 'Émbolo'], [120, 80, 'V/Q alterada']] },
        { cap: '<b>Sobrecarga del VD.</b> El VD, de pared delgada, se dilata para vencer la resistencia. Empuja el tabique hacia el VI (forma de “D”) y sube la troponina por isquemia del VD.',
          labels: [[60, 60, 'VD dilatado'], [104, 60, 'VI comprimido']] },
        { cap: '<b>Choque obstructivo.</b> El VI recibe poca sangre y cae el gasto: hipotensión y síncope. Es un TEP de alto riesgo: trombólisis sistémica.',
          labels: [[104, 60, 'Gasto ↓'], [80, 104, 'Trombólisis']] }
      ]
    }
  },

  cards: [
    ['ECG más frecuente en TEP', 'Taquicardia sinusal'],
    ['Wells >4', 'TEP probable: angio-TC directa'],
    ['Wells ≤4', 'Improbable: dímero D; si es negativo, se descarta'],
    ['Dímero D ajustado por edad', 'Edad × 10 µg/L en >50 años'],
    ['TEP de alto riesgo', 'Choque o hipotensión: heparina no fraccionada + trombólisis'],
    ['Intermedio-alto', 'VD dilatado + troponina alta, estable: anticoagular y vigilar'],
    ['sPESI', 'Edad >80, cáncer, enfermedad cardiopulmonar crónica, FC ≥110, PAS <100, SatO₂ <90%'],
    ['TEP en el embarazo', 'Heparina de bajo peso molecular'],
    ['TEP con síndrome antifosfolípido', 'Warfarina (no ACOD)'],
    ['Contraste contraindicado', 'Gammagrama V/Q'],
    ['Duración tras TEP provocado por cirugía', '3 meses'],
    ['Filtro de vena cava', 'Solo si no se puede anticoagular'],
    ['Criterios PERC (todos deben ser negativos)', 'Edad ≥50, FC ≥100, SatO₂ <95%, hemoptisis, estrógenos, TVP/TEP previos, edema unilateral, cirugía o trauma reciente'],
    ['Antídoto del dabigatrán', 'Idarucizumab'],
    ['Antídoto de apixabán y rivaroxabán', 'Concentrado de complejo protrombínico 4F (el andexanet alfa se retiró de EE. UU. en 2025)'],
    ['Signo de McConnell', 'Eco en TEP: acinesia de la pared libre del VD con ápex conservado'],
    ['Trombocitopenia inducida por heparina', 'Plaquetas ↓ >50% a los 5–10 días ± trombosis: suspender toda heparina; argatrobán o fondaparinux']
  ],

  questions: [
    q({ id: 'tep-01', dif: 1,
      stem: 'Mujer de 34 años con dolor pleurítico y disnea leve. FC 92, sin signos de TVP, sin antecedentes; TEP no es el diagnóstico más probable. Wells 0. ¿Siguiente paso?',
      opts: ['Angio-TC pulmonar de inmediato', 'Dímero D; si es negativo, se descarta TEP', 'Anticoagular con HBPM mientras se obtiene la angio-TC', 'Gammagrama V/Q como estudio inicial', 'Ecocardiograma; si el VD es normal, se descarta TEP'],
      ans: 1,
      exp: 'Con probabilidad baja (Wells ≤4) se pide dímero D; un resultado negativo descarta TEP sin imagen. Solo si es positivo se pide angio-TC.',
      why: ['Con probabilidad baja la angio-TC inicial expone a radiación y contraste sin necesidad; se reserva para el dímero D positivo.', '', 'La anticoagulación empírica mientras llega la imagen se justifica con probabilidad alta, no con un Wells de 0.', 'El V/Q se reserva para contraindicación al contraste o embarazo; no es el primer paso con probabilidad baja.', 'Un ecocardiograma normal no descarta TEP; solo orienta en el paciente inestable que no puede ir a tomografía.'],
      ref: 'ESC 2019 TEP' }),

    q({ id: 'tep-02', dif: 1,
      stem: 'Hombre de 58 años, 10 días después de un reemplazo de cadera. Pierna derecha edematosa y dolorosa, disnea súbita, FC 112. Estable. Wells 7.5. ¿Siguiente paso?',
      opts: ['Dímero D y angio-TC si es positivo', 'Angio-TC pulmonar urgente', 'Rx de tórax; si es normal, alta', 'Ecocardiograma transtorácico', 'Troponina y BNP seriados'],
      ans: 1,
      exp: 'Con probabilidad alta (Wells >4), el dímero D no basta para descartar: se va directo a la angio-TC (y se puede iniciar anticoagulación mientras, si no hay contraindicación).',
      why: ['Con Wells mayor de 4 un dímero D negativo no descarta TEP; se va directo a la imagen.', '', 'Una Rx de tórax normal no descarta TEP; darlo de alta con Wells de 7.5 sería peligroso.', 'En el paciente estable el eco no confirma ni descarta TEP; se usa en el inestable que no puede trasladarse.', 'Troponina y BNP estratifican el riesgo una vez confirmado el TEP, pero no lo diagnostican.'],
      ref: 'ESC 2019 TEP' }),

    q({ id: 'tep-03', dif: 2,
      stem: 'Mujer de 72 años con sospecha de TEP y probabilidad baja. Dímero D 620 µg/L (punto de corte habitual 500). ¿Cómo lo interpretas?',
      opts: ['Positivo: supera 500 µg/L, pedir angio-TC', 'Negativo: su corte ajustado es 720 µg/L', 'Indeterminado: repetir el dímero D en 24 h', 'Positivo: el ajuste es para mayores de 80', 'No interpretable: pedir gammagrama V/Q'],
      ans: 1,
      exp: 'El dímero D sube con la edad. En mayores de 50 años se usa el punto de corte ajustado (edad × 10 µg/L): a los 72 años es 720 µg/L, así que 620 es negativo y, con probabilidad baja, se descarta TEP sin imagen. Este ajuste mantiene la seguridad y evita estudios innecesarios (ADJUST-PE).',
      why: ['El corte de 500 µg/L aplica hasta los 50 años; a los 72 años el corte ajustado es 720 µg/L.', '', 'El dímero D no se repite para aclararlo; con el corte ajustado por edad este resultado ya es negativo.', 'El ajuste por edad (edad × 10 µg/L) se usa a partir de los 50 años, no solo en mayores de 80.', 'Sí se interpreta con el corte ajustado por edad; el V/Q se reserva para contraindicación al contraste.'],
      ref: 'Righini M, et al. ADJUST-PE, JAMA 2014' }),

    q({ id: 'tep-04', dif: 1,
      stem: 'Mujer con 20 semanas de embarazo y TEP confirmado, estable. ¿Anticoagulante?',
      opts: ['Warfarina con INR meta de 2 a 3', 'Rivaroxabán 15 mg cada 12 h', 'Heparina de bajo peso molecular', 'Dabigatrán tras 5 días de heparina', 'Ácido acetilsalicílico 100 mg/día'],
      ans: 2,
      exp: 'La HBPM no cruza la placenta y es el tratamiento de elección en el embarazo. La warfarina es teratogénica y los ACOD no se recomiendan.',
      why: ['La warfarina cruza la placenta y es teratogénica (embriopatía), sobre todo entre las semanas 6 y 12.', 'Los anticoagulantes orales directos cruzan la placenta y no se recomiendan durante el embarazo.', '', 'El dabigatrán, como los demás ACOD, no se recomienda en el embarazo por falta de seguridad fetal.', 'La aspirina en dosis baja previene preeclampsia, pero no trata un TEP ya establecido.'],
      ref: 'ESC 2019 TEP · ASH 2018 embarazo' }),

    q({ id: 'tep-05', dif: 2,
      stem: 'Mujer de 40 años con TEP y síndrome antifosfolípido triple positivo. ¿Anticoagulante de largo plazo?',
      opts: ['Rivaroxabán 20 mg una vez al día', 'Apixabán 5 mg cada 12 horas', 'Warfarina con INR meta de 2 a 3', 'Aspirina 100 mg al día', 'Filtro de vena cava inferior'],
      ans: 2,
      exp: 'En el síndrome antifosfolípido (sobre todo triple positivo), los ACOD tuvieron más eventos trombóticos que la warfarina (TRAPS). Se usa warfarina.',
      why: ['En SAF triple positivo el rivaroxabán tuvo más trombosis, sobre todo arteriales, que la warfarina (TRAPS).', 'Los ACOD, incluido el apixabán, no se recomiendan en SAF de alto riesgo por más eventos trombóticos.', '', 'La aspirina sola no basta para tratar un TEP; en SAF con trombosis venosa se necesita anticoagulación.', 'El filtro se reserva para quien no puede anticoagularse; no previene las trombosis del SAF.'],
      ref: 'Pengo V, et al. TRAPS, Blood 2018' }),

    q({ id: 'tep-06', dif: 2,
      stem: 'Hombre de 65 años con TEP. PA 124/78, FC 104. Eco con VD dilatado y troponina elevada. sPESI 1. ¿Tratamiento?',
      opts: ['Trombólisis sistémica inmediata con alteplasa 100 mg en 2 h', 'Anticoagular y monitorizar; trombólisis si se descompensa', 'Alta con apixabán y consulta en una semana', 'Trombólisis a media dosis seguida de HBPM', 'Embolectomía quirúrgica urgente'],
      ans: 1,
      exp: 'Riesgo intermedio-alto: estable, con disfunción del VD y troponina alta. La trombólisis primaria no redujo mortalidad y aumentó hemorragias (PEITHO), así que se anticoagula con vigilancia estrecha en un área monitorizada y se da trombólisis de rescate solo si se descompensa.',
      why: ['Con PA normal, la trombólisis primaria en riesgo intermedio-alto no redujo la mortalidad y aumentó las hemorragias (PEITHO).', '', 'Con VD dilatado y troponina alta es riesgo intermedio-alto; el alta temprana es solo para sPESI 0 sin disfunción del VD.', 'La trombólisis a dosis reducida no se recomienda de rutina en el paciente estable; la reperfusión se reserva como rescate si se descompensa.', 'La embolectomía se reserva para TEP de alto riesgo con contraindicación o falla de la trombólisis.'],
      ref: 'PEITHO, NEJM 2014 · ESC 2019' }),

    q({ id: 'tep-07', dif: 1,
      stem: 'Hombre de 45 años con TEP 3 semanas después de una cirugía de rodilla, sin otros factores. ¿Duración de la anticoagulación?',
      opts: ['6 semanas', '3 meses', '5 días', 'De por vida', '1 mes'],
      ans: 1,
      exp: 'Un TEP provocado por un factor transitorio mayor (cirugía) tiene bajo riesgo de recurrencia: 3 meses de anticoagulación.',
      why: ['Seis semanas se asocian a más recurrencia que 3 meses; ningún TEP se trata menos de 3 meses.', '', 'Cinco días es solo la fase inicial de heparina antes del dabigatrán o el edoxabán; el tratamiento total dura al menos 3 meses.', 'La anticoagulación indefinida se considera en TEP no provocado o con factor de riesgo persistente, como cáncer activo.', 'Un mes es insuficiente: la fase de tratamiento de cualquier TEP dura al menos 3 meses.'],
      ref: 'ESC 2019 · CHEST 2021' }),

    q({ id: 'tep-08', dif: 2,
      stem: 'Mujer de 55 años con TEP sin factor desencadenante identificado, bajo riesgo de sangrado. Terminó 3 meses de apixabán. ¿Qué haces?',
      opts: ['Suspender el apixabán y vigilar síntomas', 'Continuar el apixabán de forma indefinida', 'Cambiar a aspirina 100 mg al día por tiempo indefinido', 'Colocar filtro de vena cava y suspender el apixabán', 'Repetir angio-TC y suspender si ya no hay trombo'],
      ans: 1,
      exp: 'El TEP no provocado tiene alto riesgo de recurrencia al suspender. Con bajo riesgo de sangrado se recomienda anticoagulación extendida (indefinida), reevaluando cada año el riesgo de sangrado y las preferencias; puede usarse dosis reducida de apixabán (2.5 mg cada 12 h) o rivaroxabán (10 mg al día).',
      why: ['El TEP no provocado tiene alto riesgo de recurrencia al suspender; con bajo riesgo de sangrado conviene continuar.', '', 'La aspirina previene mucho menos la recurrencia que el rivaroxabán a dosis reducida (EINSTEIN-CHOICE).', 'El filtro no sustituye a la anticoagulación; se indica solo cuando esta está contraindicada.', 'La desaparición del trombo en la imagen no define la duración; esta depende del desencadenante y del sangrado.'],
      ref: 'ESC 2019 · CHEST 2021' }),

    q({ id: 'tep-09', dif: 1,
      stem: '¿Cuál es el hallazgo electrocardiográfico más frecuente en el TEP?',
      opts: ['Patrón S1Q3T3', 'Taquicardia sinusal', 'Fibrilación auricular', 'Bloqueo de rama derecha', 'Desviación del eje a la derecha'],
      ans: 1,
      exp: 'El S1Q3T3 es clásico pero poco frecuente. Lo que más se ve es taquicardia sinusal; los signos de sobrecarga del VD indican mayor gravedad.',
      why: ['El S1Q3T3 es el signo clásico de sobrecarga aguda del VD, pero aparece en una minoría de los casos.', '', 'La fibrilación auricular puede aparecer en el TEP, pero es mucho menos frecuente que la taquicardia sinusal.', 'El bloqueo de rama derecha indica sobrecarga del VD y mayor gravedad, pero es poco frecuente.', 'La desviación del eje a la derecha sugiere sobrecarga del VD, pero se ve en pocos pacientes con TEP.'],
      ref: 'ESC 2019 TEP' }),

    q({ id: 'tep-10', dif: 2,
      stem: 'Hombre de 70 años con ERC G4 y alergia grave al contraste yodado. Sospecha de TEP con Rx de tórax normal. ¿Estudio de imagen?',
      opts: ['Angio-TC con premedicación con esteroide', 'Gammagrama de ventilación/perfusión', 'Angiorresonancia pulmonar con gadolinio', 'Arteriografía pulmonar convencional', 'Ecocardiograma transesofágico'],
      ans: 1,
      exp: 'El gammagrama V/Q no usa contraste yodado y es útil con Rx de tórax normal. Un estudio normal descarta TEP; uno de alta probabilidad lo confirma.',
      why: ['Con alergia grave y ERC G4, el contraste yodado tiene riesgo de anafilaxia y daño renal, y hay alternativa sin contraste.', '', 'La angio-RM pulmonar tuvo muchos estudios inadecuados (PIOPED III) y el gadolinio se evita en ERC avanzada.', 'La arteriografía es invasiva y también usa contraste yodado; ya casi no se usa para diagnosticar TEP.', 'El ETE puede ver trombos centrales, pero no evalúa las arterias segmentarias ni descarta TEP.'],
      ref: 'ESC 2019 TEP' }),

    q({ id: 'tep-11', dif: 2,
      stem: 'Hombre de 66 años con TEP confirmado y PAS de 76 mmHg pese a norepinefrina. Hace 3 semanas tuvo una hemorragia intracraneal. ¿Mejor estrategia de reperfusión?',
      opts: ['Alteplasa 100 mg IV en 2 horas', 'Tenecteplasa o alteplasa a media dosis', 'Embolectomía quirúrgica o por catéter', 'Heparina no fraccionada como único tratamiento', 'Filtro de vena cava inferior y vasopresores'],
      ans: 2,
      exp: 'TEP de alto riesgo con contraindicación absoluta para trombólisis (hemorragia intracraneal reciente): la alternativa es la embolectomía quirúrgica o la terapia percutánea dirigida por catéter, en un centro con experiencia, junto con heparina no fraccionada.',
      why: ['Una hemorragia intracraneal previa es contraindicación absoluta para la trombólisis sistémica.', 'Reducir la dosis del fibrinolítico no elimina el riesgo de sangrado cerebral; la contraindicación absoluta se mantiene.', '', 'La heparina sola no resuelve un choque obstructivo; con PAS de 76 mmHg se necesita reperfusión.', 'El filtro no retira el émbolo ya alojado en la arteria pulmonar, y los vasopresores solo son un puente.'],
      ref: 'ESC 2019 TEP' }),

    q({ id: 'tep-12', dif: 3,
      stem: 'Mujer de 29 años con 28 semanas de embarazo, disnea súbita y edema doloroso de la pierna izquierda. Hemodinámicamente estable. ¿Primer estudio?',
      opts: ['Angio-TC pulmonar con protección abdominal', 'Ultrasonido de compresión de la pierna', 'Dímero D y angio-TC si resulta positivo', 'Gammagrama de perfusión a dosis reducida', 'Rx de tórax y alta si resulta normal'],
      ans: 1,
      exp: 'En la embarazada con síntomas de TVP se empieza con ultrasonido Doppler de compresión de la pierna: si muestra trombosis, ya está indicada la HBPM y se evita la radiación. Si es negativo, se sigue el algoritmo (Rx de tórax y luego V/Q o angio-TC).',
      why: ['La angio-TC expone a radiación cuando un ultrasonido de la pierna positivo ya bastaría para anticoagular.', '', 'En el embarazo el dímero D suele estar elevado; con síntomas de TVP el ultrasonido resuelve antes y sin radiación.', 'La perfusión se usa si el ultrasonido es negativo y la Rx es normal; no es el primer estudio aquí.', 'Una Rx de tórax normal no descarta TEP; dar de alta a esta paciente sería peligroso.'],
      ref: 'ESC 2019 TEP (embarazo)' }),

    q({ id: 'tep-13', dif: 3,
      stem: 'Hombre de 63 años con adenocarcinoma gástrico no resecado y TEP de bajo riesgo. ¿Anticoagulante más adecuado?',
      opts: ['Edoxabán tras 5 días de heparina', 'Heparina de bajo peso molecular', 'Warfarina con INR meta de 2 a 3', 'Rivaroxabán 15 mg cada 12 h', 'Filtro de vena cava inferior'],
      ans: 1,
      exp: 'En la trombosis asociada a cáncer sirven la HBPM o los anti-Xa orales, pero en tumores digestivos luminales no resecados el edoxabán y el rivaroxabán aumentaron el sangrado gastrointestinal (Hokusai-VTE Cancer, SELECT-D). Aquí la HBPM es la opción más segura.',
      why: ['En cáncer gastrointestinal luminal el edoxabán aumentó el sangrado digestivo frente a la HBPM (Hokusai-VTE Cancer).', '', 'La warfarina es menos eficaz que la HBPM en la trombosis asociada a cáncer y tiene muchas interacciones.', 'El rivaroxabán también aumentó el sangrado en tumores digestivos no resecados (SELECT-D).', 'El filtro se reserva para cuando la anticoagulación está contraindicada, que no es el caso.'],
      ref: 'ESC 2019 TEP · CHEST 2021' }),

    q({ id: 'tep-14', dif: 2,
      stem: 'Mujer de 70 años hospitalizada por TEP, con heparina no fraccionada. Al día 7 sus plaquetas bajan de 240 000 a 90 000/µL y aparece una TVP nueva en el brazo. ¿Conducta?',
      opts: ['Seguir con heparina y transfundir plaquetas', 'Suspender la heparina e iniciar argatrobán', 'Suspender la heparina y cambiar a enoxaparina', 'Suspender la heparina sin otro anticoagulante', 'Suspender la heparina e iniciar warfarina'],
      ans: 1,
      exp: 'Caída de plaquetas >50% a los 5–10 días con trombosis nueva: trombocitopenia inducida por heparina. Se suspende toda heparina (incluida HBPM y lavados) y se usa un anticoagulante no heparínico, como argatrobán o fondaparinux. La warfarina se inicia solo cuando se recuperan las plaquetas.',
      why: ['Seguir con heparina perpetúa la TIH, y transfundir plaquetas puede empeorar la trombosis.', '', 'La enoxaparina tiene reactividad cruzada con los anticuerpos de la TIH; se suspende toda heparina.', 'La TIH es protrombótica y ya hay una TVP nueva: necesita un anticoagulante no heparínico.', 'La warfarina sola en la fase aguda de la TIH puede causar gangrena venosa; se inicia al recuperar plaquetas.'],
      ref: 'ASH 2018 TIH' }),

    q({ id: 'tep-15', dif: 2,
      stem: 'Hombre de 32 años con dolor pleurítico. Tu impresión es de probabilidad muy baja de TEP. FC 82, SatO₂ 98%, sin hemoptisis, estrógenos, cirugía reciente, TVP/TEP previos ni edema de piernas. ¿Siguiente paso respecto al TEP?',
      opts: ['Dímero D: si es negativo, se descarta TEP', 'Angio-TC pulmonar para descartar con certeza', 'Ningún estudio: PERC negativo descarta TEP', 'Gammagrama V/Q: evita el contraste yodado', 'HBPM empírica mientras llega el dímero D'],
      ans: 2,
      exp: 'Con probabilidad clínica baja y los 8 criterios PERC negativos (edad <50, FC <100, SatO₂ ≥95%, sin hemoptisis, estrógenos, TVP/TEP previos, edema unilateral ni cirugía o trauma reciente), el riesgo de TEP es tan bajo que no se piden más estudios.',
      why: ['Con PERC negativo y baja probabilidad, el dímero D solo agrega falsos positivos y estudios innecesarios.', 'La angio-TC no está indicada con riesgo tan bajo; expone a radiación y contraste y genera hallazgos incidentales.', '', 'El V/Q también irradia y no hace falta cuando la regla PERC ya descartó TEP con baja probabilidad.', 'La anticoagulación empírica se reserva para probabilidad alta mientras se obtiene la imagen, no para este caso.'],
      ref: 'ESC 2019 TEP · PROPER, JAMA 2018' }),
    { topic: 'tep', subj: 'cardio', id: 'tep-16', dif: 3, stem: 'Mujer de 47 años que toma anticonceptivos combinados y regresó ayer de un vuelo de 13 horas. Presenta disnea súbita y síncope. Sin cirugía, sangrado ni EVC previos. PA 78/50 mmHg pese a 1 L de cristaloide, FC 128 lpm, FR 30 rpm, SatO₂ 86 %. Pantorrilla derecha edematosa. Está demasiado inestable para trasladarla a tomografía. El ecocardiograma a la cabecera muestra un VD dilatado con el tabique desplazado hacia el VI, sin derrame pericárdico. ¿Cuál es el tratamiento inmediato?', opts: ['Trasladarla a angio-TC para confirmar antes de trombolizar', 'Enoxaparina subcutánea y vigilancia en terapia intensiva', 'Heparina no fraccionada y alteplasa sin esperar la TC', 'Colocar un filtro de vena cava inferior de urgencia', 'Dobutamina en infusión y nuevo ecocardiograma en 6 horas'], ans: 2,
      exp: 'Está en choque obstructivo (PAS <90 mmHg) y no puede ir a la TC: si el eco a la cabecera muestra VD dilatado, se trata como TEP de alto riesgo (ESC 2019). Sin contraindicaciones, se da heparina no fraccionada y trombólisis sistémica con alteplasa 100 mg en 2 horas. La guía AHA/ACC 2026 acepta también la terapia dirigida por catéter donde haya equipo con experiencia.', why: ['Llevar a tomografía a una paciente en choque es peligroso; con VD dilatado en el eco ya se trata como TEP de alto riesgo.', 'Anticoagular y vigilar es el manejo del TEP estable; en choque con VD dilatado se requiere reperfusión inmediata.', '', 'El filtro de cava no disuelve el émbolo ni corrige el choque; se reserva para quien no puede anticoagularse.', 'La dobutamina puede apoyar al VD, pero retrasar la reperfusión en un TEP con choque aumenta la mortalidad.'], ref: 'ESC 2019 TEP · AHA/ACC 2026 TEP' },
    { topic: 'tep', subj: 'cardio', id: 'tep-17', dif: 2, stem: 'Hombre de 44 años con disnea y dolor pleurítico derecho de 2 días, 10 días después de un esguince de tobillo inmovilizado con férula. Sin cáncer ni enfermedad cardiaca o pulmonar crónica. PA 128/80 mmHg, FC 96 lpm, SatO₂ 95 %. Angio-TC: TEP segmentario derecho con relación VD/VI normal. Troponina normal, creatinina 0.9 mg/dL. No hay contraindicación para anticoagular y tiene apoyo familiar en casa. ¿Cuál es el tratamiento más adecuado?', opts: ['Hospitalizar con heparina no fraccionada en infusión', 'Alteplasa 100 mg en 2 horas y luego apixabán', 'Dabigatrán desde el primer día, sin heparina previa', 'Filtro de vena cava y anticoagulación hospitalaria', 'Apixabán oral con alta temprana y seguimiento'], ans: 4,
      exp: 'Su sPESI es 0 (menor de 80 años, sin cáncer ni enfermedad cardiopulmonar crónica, FC <110 lpm, PAS ≥100 mmHg, SatO₂ ≥90 %) y el VD y la troponina son normales: TEP de riesgo bajo. Se trata con un ACOD que no requiere heparina previa, apixabán o rivaroxabán, con alta temprana o manejo ambulatorio.', why: ['La infusión de heparina no fraccionada se prefiere en el TEP de alto riesgo o con ERC grave; aquí el riesgo es bajo.', 'La trombólisis se reserva para el TEP con choque o hipotensión; en el riesgo bajo solo añade sangrado.', 'El dabigatrán y el edoxabán requieren al menos 5 días de heparina parenteral antes de iniciarse.', 'El filtro de cava solo se usa cuando la anticoagulación está contraindicada, lo que no sucede aquí.', ''], ref: 'ESC 2019 TEP' },
    { topic: 'tep', subj: 'cardio', id: 'tep-18', dif: 2, stem: 'Hombre de 66 años con TEP bilateral confirmado por angio-TC. PA 84/52 mmHg, FC 124 lpm, yugulares ingurgitadas y campos pulmonares limpios. Ecocardiograma: VD dilatado con relación VD/VI de 1.4, VI pequeño e hiperdinámico y sin derrame pericárdico. Troponina elevada. ¿Qué mecanismo explica principalmente su hipotensión?', opts: ['Disfunción sistólica primaria del VI por isquemia coronaria', 'Menor llenado del VI por el VD dilatado que desplaza el tabique', 'Vasodilatación sistémica por mediadores liberados del trombo', 'Taponamiento por derrame pericárdico secundario al infarto pulmonar', 'Hipovolemia por fuga capilar hacia el tercer espacio pulmonar'], ans: 1,
      exp: 'Es un choque obstructivo: el émbolo eleva de golpe la poscarga del VD, que se dilata y empuja el tabique hacia el VI (forma de D). El VI se llena poco, cae el gasto y aparece la hipotensión; la isquemia del VD sube la troponina y cierra la espiral. Por eso la muerte en el TEP es por falla aguda del VD.', why: ['El VI es pequeño e hiperdinámico: su función sistólica está conservada y el problema es que le llega poca sangre.', '', 'Los mediadores del trombo, como serotonina y tromboxano, contraen la circulación pulmonar; el choque del TEP es obstructivo, no distributivo.', 'El eco no muestra derrame pericárdico; el taponamiento colapsaría las cavidades derechas en lugar de dilatarlas.', 'Las yugulares ingurgitadas y el VD dilatado indican presión venosa alta, lo contrario de una hipovolemia.'], ref: 'Harrison 21e · ESC 2019 TEP' },
    { topic: 'tep', subj: 'cardio', id: 'tep-19', dif: 2, stem: 'Mujer de 39 años, que vive a nivel del mar, con disnea súbita y dolor pleurítico izquierdo desde hace 6 horas; toma anticonceptivos combinados. FC 112 lpm, FR 28 rpm, SatO₂ 91 % al aire ambiente. Pulmones limpios y Rx de tórax normal. Gasometría arterial al aire ambiente: pH 7.49, PaCO₂ 29 mmHg, PaO₂ 63 mmHg, HCO₃⁻ 22 mEq/L. ¿Cómo interpretas la gasometría?', opts: ['Alcalosis metabólica con hipoxemia por hipoventilación compensadora', 'Alcalosis respiratoria con hipoxemia y gradiente A-a normal', 'Acidosis respiratoria aguda con hipoxemia por hipoventilación', 'Alcalosis respiratoria aguda con hipoxemia y gradiente A-a amplio', 'Alcalosis respiratoria crónica con compensación renal completa'], ans: 3,
      exp: 'El pH alto con PaCO₂ baja es alcalosis respiratoria por taquipnea, y el HCO₃⁻ de 22 mEq/L corresponde a un trastorno agudo. El gradiente A-a es de unos 50 mmHg (PAO₂ ≈ 150 − 29/0.8 ≈ 114 mmHg) por el desequilibrio V/Q. Hipoxemia con alcalosis respiratoria, pulmones limpios y Rx normal es el patrón típico del TEP.', why: ['La PaCO₂ está baja, no alta; en la alcalosis metabólica el HCO₃⁻ estaría elevado y aquí es de 22 mEq/L.', 'El gradiente A-a calculado es de unos 50 mmHg, muy por arriba de lo normal para su edad, por el desequilibrio V/Q.', 'Con pH de 7.49 y PaCO₂ de 29 mmHg hay alcalosis por hiperventilación, no acidosis por hipoventilación.', '', 'En 6 horas el riñón apenas compensa; el HCO₃⁻ bajó solo 2 mEq/L, lo esperado en un trastorno agudo.'], ref: 'Harrison 21e' },
    { topic: 'tep', subj: 'cardio', id: 'tep-20', dif: 3, stem: 'Mujer de 52 años con TVP femoral y TEP de bajo riesgo, egresada de otro hospital con warfarina 10 mg/día desde el inicio, sin heparina. En el día 4 aparecen placas dolorosas, violáceas y bien delimitadas en muslos y mamas, que forman ampollas hemorrágicas y escaras. Nunca ha recibido heparina. Afebril, PA 122/76 mmHg. INR 2.1, plaquetas 260 000/µL, creatinina 0.8 mg/dL. ¿Cuál es la complicación más probable?', opts: ['Necrosis cutánea por warfarina', 'Trombocitopenia inducida por heparina', 'Síndrome del dedo morado por warfarina', 'Calcifilaxis por enfermedad renal', 'Vasculitis leucocitoclástica por fármacos'], ans: 0,
      exp: 'La warfarina baja primero la proteína C, de vida media corta, que los factores II, IX y X: los primeros días hay un estado procoagulante que trombosa los vasos de la piel en zonas con grasa. Por eso se traslapa con heparina al menos 5 días y hasta tener INR en rango 24 h. Se suspende la warfarina, se da vitamina K y se anticoagula con heparina.', why: ['', 'La TIH requiere exposición a heparina y causa caída de plaquetas; esta paciente nunca la recibió y sus plaquetas son normales.', 'El dedo morado aparece semanas después por émbolos de colesterol en los dedos de los pies, no en mamas y muslos.', 'La calcifilaxis ocurre en la ERC avanzada o en diálisis; su creatinina es normal y el cuadro coincidió con la warfarina.', 'La vasculitis leucocitoclástica da púrpura palpable pequeña en las piernas, no placas necróticas extensas en zonas con grasa.'], ref: 'Harrison 21e' },
    { topic: 'tep', subj: 'cardio', id: 'tep-21', dif: 3, stem: 'Hombre de 70 años, hipertenso, hospitalizado hace 4 días por una hemorragia intracerebral talámica. Hoy presenta disnea súbita y edema de la pierna izquierda. PA 132/84 mmHg, FC 104 lpm, SatO₂ 93 %. Ultrasonido: trombosis de la vena femoral común izquierda. Angio-TC: TEP segmentario bilateral con VD normal. Troponina normal. ¿Cuál es el tratamiento más adecuado?', opts: ['Alteplasa a dosis reducida con vigilancia neurológica', 'Embolectomía pulmonar quirúrgica urgente', 'Apixabán a dosis reducida desde hoy', 'Filtro de vena cava inferior recuperable', 'Enoxaparina a dosis terapéutica ajustada'], ans: 3,
      exp: 'Tiene TVP proximal y TEP estable, pero la anticoagulación está contraindicada de forma absoluta por una hemorragia intracerebral de hace 4 días. Esa es la indicación del filtro de vena cava inferior, de preferencia recuperable; la anticoagulación se inicia en cuanto el riesgo de sangrado lo permita.', why: ['La trombólisis está contraindicada de forma absoluta tras una hemorragia intracraneal, y además este TEP es estable.', 'La embolectomía es para el TEP de alto riesgo con trombólisis contraindicada; este paciente está estable y con VD normal.', 'Un anticoagulante, aun a dosis reducida, puede expandir el hematoma en los primeros días de una hemorragia intracerebral.', '', 'La HBPM a dosis terapéutica también está contraindicada por la hemorragia intracerebral reciente.'], ref: 'ESC 2019 TEP' },
    { topic: 'tep', subj: 'cardio', id: 'tep-22', dif: 2, stem: 'Mujer de 58 años en el día 5 de una histerectomía abdominal presenta disnea súbita y opresión torácica leve. PA 112/70 mmHg, FC 118 lpm, SatO₂ 88 %, pulmones limpios y pantorrilla izquierda edematosa. ECG: taquicardia sinusal, onda S profunda en DI, onda Q y T invertida en DIII, y T invertidas de V1 a V4, sin elevación del ST. Troponina levemente elevada. ¿Cómo interpretas el ECG?', opts: ['Isquemia anterior por oclusión subtotal de la descendente anterior', 'Pericarditis aguda en fase de inversión de la onda T', 'Sobrecarga aguda del VD por tromboembolia pulmonar', 'Hipertrofia del VI con patrón de sobrecarga sistólica', 'Infarto inferior antiguo con isquemia anterior asociada'], ans: 2,
      exp: 'S1Q3T3, T invertidas de V1 a V4 y BRDHH nuevo traducen sobrecarga aguda del VD; la inversión de T a la vez en DIII y en V1 orienta más a TEP que a isquemia anterior. Con posoperatorio, pierna edematosa e hipoxemia, sigue la angio-TC. La troponina sube por isquemia del VD.', why: ['Las T invertidas de V1 a V4 imitan isquemia anterior, pero el patrón S1Q3T3, la hipoxemia y la pierna edematosa apuntan a TEP.', 'La pericarditis da elevación difusa del ST y descenso del PR antes de invertir las T, sin S1Q3T3 ni hipoxemia.', '', 'La hipertrofia del VI da voltaje alto y cambios en DI, aVL, V5 y V6, no T invertidas en precordiales derechas.', 'Un infarto inferior antiguo daría Q en DII, DIII y aVF; una Q aislada en DIII con S en DI es el patrón S1Q3T3.'], ref: 'ESC 2019 TEP' }
  ],

  cases: [
    { id: 'g-tep', topic: 'tep', subj: 'cardio',
      title: 'Después del vuelo de 14 horas', place: 'Urgencias',
      patient: { name: 'Valeria', age: 36, sex: 'M', skin: '#E2B08A', hair: '#1E1A18', gown: '#62E3FF' },
      intro: 'Regresó ayer de un viaje largo. Toma anticonceptivos orales combinados. Desde hoy tiene dolor en la pantorrilla izquierda y falta de aire.',
      extra: { label: 'Trop.', unit: '' },
      start: { FC: 104, PAS: 122, PAD: 76, SpO2: 92, FR: 24, X: 'normal' },
      nodes: [
        { tag: 'Llegada', ecg: 'tachy',
          text: 'Pantorrilla izquierda con edema y dolor a la palpación. No hay otro diagnóstico más probable. Wells 7.5.',
          q: '¿Qué pides?',
          A: { t: 'Dímero D de alta sensibilidad y angio-TC si resulta positivo', ok: false, res: 'Con probabilidad alta, un dímero D negativo no descarta el TEP.' },
          B: { t: 'Angio-TC pulmonar y anticoagular mientras se realiza', ok: true, res: 'Angio-TC: TEP segmentario bilateral. VD de tamaño normal.' },
          why: 'Con Wells >4 se va directo a la angio-TC.' },
        { tag: 'Estratificación', ecg: 'tachy',
          text: 'sPESI 0. VD normal en la TC, troponina normal. Sin riesgo de sangrado.',
          q: '¿Tratamiento?',
          A: { t: 'Alteplasa 100 mg IV en 2 h porque el TEP es bilateral', ok: false, res: 'Expusiste a la paciente a riesgo de hemorragia sin beneficio.' },
          B: { t: 'Apixabán 10 mg c/12 h por 7 días y egreso temprano con seguimiento', ok: true, res: 'Inicia apixabán y se va a casa al día siguiente con indicaciones.' },
          why: 'TEP de bajo riesgo: ACOD y manejo ambulatorio o alta temprana.' },
        { tag: 'Al alta', ecg: 'normal', vit: { FC: 88, SpO2: 96, FR: 18 },
          text: 'Pregunta si puede seguir con sus anticonceptivos.',
          q: '¿Qué le dices?',
          A: { t: 'Suspender los estrógenos y cambiar a un método sin estrógenos, como el DIU', ok: true, res: 'Se la refiere a Ginecología para un DIU.' },
          B: { t: 'Cambiar a un combinado con dosis baja de etinilestradiol (20 µg)', ok: false, res: 'Sigue siendo un estrógeno: la dosis baja no quita el riesgo de recurrencia.' },
          why: 'Los estrógenos aumentan el riesgo de trombosis: se suspenden tras un evento tromboembólico.' },
        { tag: 'Otra paciente, misma noche', ecg: 'tachy', vit: { FC: 128, PAS: 78, PAD: 46, SpO2: 86, FR: 30, X: '↑' },
          text: 'Mujer de 50 años con TEP masivo confirmado: PAS de 78 mmHg sostenida por 20 min. Sin contraindicaciones.',
          q: '¿Qué haces?',
          A: { t: 'HNF en bolo y alteplasa 100 mg IV en 2 h', ok: true, res: 'A la hora la PA sube a 104/66 y mejora la saturación.', vit: { FC: 104, PAS: 104, PAD: 66, SpO2: 93 } },
          B: { t: 'Enoxaparina 1 mg/kg y norepinefrina hasta PAM ≥65 mmHg', ok: false, res: 'Sin reperfusión el VD claudica: paro cardiaco por choque obstructivo.', vit: { PAS: 60, PAD: 30, SpO2: 78 } },
          why: 'TEP de alto riesgo (inestabilidad): trombólisis sistémica, o embolectomía si está contraindicada.' }
      ] }
  ]
};
