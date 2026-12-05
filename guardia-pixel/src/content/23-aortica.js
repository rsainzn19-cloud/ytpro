// Tema 14 · Valvulopatía aórtica (Cardiología, semana 3)
const T = { topic: 'aortica', subj: 'cardio' };
const q = (o) => ({ ...T, ...o });

export default {
  lessons: {
    aortica: {
      hook: 'Estenosis: soplo sistólico a carótidas, síntomas = cirugía o TAVI. Insuficiencia: soplo diastólico, pulsos saltones y cirugía cuando el VI empieza a fallar.',
      anim: 'aortica',
      compare: ['ea-ia'],
      nn: [['valvular-heart-diseases-overview', 'Valvular Heart Disease'], ['heart-sounds', 'Heart Sounds & Murmurs']],
      yt: 'aortic stenosis aortic regurgitation',
      video: [
        { ch: 'Una válvula, dos problemas', sc: [
          { v: { k: 'title', t: 'Valvulopatía aórtica', s: 'Tema 14 · Cardiología' },
            say: 'Bienvenido a la guardia. Hoy vas a dominar la válvula aórtica: la estenosis, cuando no abre bien, y la insuficiencia, cuando no cierra. Vas a reconocer cada soplo, medir la gravedad y decidir entre cirugía y TAVI.' },
          { v: { k: 'case', t: 'Consulta de cardiología', p: { name: 'Don Ramiro', age: 79, sex: 'H', skin: '#D9A07A', hair: '#C9C9D2', gown: '#7FC8A9' }, text: 'Disnea y opresión al caminar; ayer se desmayó subiendo escaleras. Soplo sistólico rudo en foco aórtico, irradiado a carótidas.', vit: { FC: '78', PA: '118/86', SpO2: '95%' } },
            say: 'Imagina a don Ramiro, de setenta y nueve años. Desde hace meses le falta el aire y siente opresión al caminar. Ayer se desmayó subiendo escaleras. Le escuchas un soplo sistólico rudo en el foco aórtico que se va hacia las carótidas.' },
          { v: { k: 'anim', id: 'aortica', step: 0 },
            say: 'Primero, la válvula sana. Cuando el ventrículo izquierdo se contrae, las tres valvas se abren por completo y la sangre sale a la aorta sin turbulencia. En la diástole se cierran y no dejan regresar nada.' },
          { v: { k: 'anim', id: 'aortica', step: 1 },
            say: 'En la estenosis, las valvas calcificadas casi no se abren. La sangre pasa por un orificio estrecho, rápido y con turbulencia: ese es el soplo sistólico. El ventrículo engrosa su pared para vencer la resistencia. Es una sobrecarga de presión, con hipertrofia concéntrica.' },
          { v: { k: 'list', t: 'Causas de estenosis aórtica', items: ['Degenerativa calcificada: >65–70 años (la más común)', 'Bicúspide: <65 años; coartación y aorta dilatada', 'Reumática: rara y casi siempre con valvulopatía mitral'] },
            say: 'La causa más común es la degenerativa calcificada, después de los sesenta y cinco a setenta años. En menores de sesenta y cinco, piensa en válvula bicúspide, que se asocia a coartación y a dilatación de la aorta. La reumática es rara y casi siempre trae daño mitral.' }
        ] },
        { ch: 'Estenosis: clínica y gravedad', sc: [
          { v: { k: 'mnemo', t: 'ASI: Angina, Síncope, Insuficiencia cardiaca', d: 'Supervivencia media sin tratamiento: 5, 3 y 2 años. Cualquiera de los tres con estenosis grave = intervenir.' },
            say: 'Los síntomas se recuerdan con la palabra ASI: angina, síncope de esfuerzo e insuficiencia cardiaca. Sin tratamiento, la supervivencia media es de cinco, tres y dos años. Por eso, cualquier síntoma con estenosis grave obliga a intervenir.' },
          { v: { k: 'predict', q: 'Don Ramiro tiene angina. ¿Sus coronarias tienen que estar tapadas?', opts: ['Sí, siempre', 'No necesariamente', 'Solo si es diabético'], a: 1,
              then: { k: 'organ', t: 'Estenosis aórtica: angina y síncope', ids: ['ascending-aorta', 'ventricular-wall', 'left-coronary', 'left-ventricle'],
                ls: ['Salida aórtica estrecha', 'Hipertrofia concéntrica', 'Coronarias sanas: no alcanzan', 'Gasto fijo: síncope'] } },
            say: 'Predice. Don Ramiro tiene angina de esfuerzo. ¿Sus coronarias tienen que estar tapadas para que le duela?',
            exp: 'No necesariamente: la estenosis aórtica da angina aun con coronarias sanas. La válvula calcificada obliga al ventrículo a empujar contra una salida estrecha. Para lograrlo, la pared se engrosa: más músculo gasta más oxígeno y aprieta los vasos del subendocardio. Las coronarias pueden estar limpias, pero ya no alcanzan para tanto músculo. Y en el esfuerzo los vasos de las piernas se abren, pero el gasto no puede subir por la salida estrecha: por eso el síncope.' },
          { v: { k: 'list', t: 'La exploración', items: ['Soplo sistólico expulsivo en crescendo-decrescendo', 'Irradia a carótidas', 'Pulso parvus et tardus', 'S2 débil o ausente; S4', 'Grave: pico tardío del soplo'] },
            say: 'Escuchas un soplo sistólico expulsivo, en crescendo y decrescendo, que irradia a las carótidas. El pulso carotídeo es débil y tardío: parvus et tardus. El segundo ruido se apaga y puede haber cuarto ruido. La gravedad la marca el pico tardío, no la intensidad.' },
          { v: { k: 'range', t: 'Estenosis aórtica: velocidad pico por eco', unit: 'm/s', min: 1, max: 6,
              bands: [[2.5, 'Sin estenosis', 'ok'], [3, 'Leve', 'info', 1], [4, 'Moderada', 'warn', 1], [5, 'Grave', 'bad', 1], [6, 'Muy grave', 'bad']],
              stops: [1.3, 2.8, 3.4, 4.3, 5.4, 4.6] },
            say: 'El ecocardiograma confirma y gradúa con la velocidad del chorro: entre más estrecha la válvula, más rápido sale la sangre. De dos punto seis a dos punto nueve metros por segundo es leve. De tres a tres punto nueve metros por segundo es moderada. Cuatro metros por segundo o más es grave, igual que un gradiente medio de cuarenta milímetros de mercurio o más, o un área de un centímetro cuadrado o menos. Con cinco metros por segundo o más es muy grave, y se interviene aunque no haya síntomas. Don Ramiro tiene cuatro punto seis: estenosis grave, y además con síntomas.' },
          { v: { k: 'flow', t: 'Área grave, gradiente <40', steps: ['¿FEVI <50%?', 'Sí → eco con dobutamina', 'No → calcio valvular por TC', 'Grave confirmada → intervenir'] },
            say: 'A veces el área es grave, pero el gradiente es bajo. Si la fracción de expulsión es menor de cincuenta por ciento, pide un eco con dobutamina para separar la estenosis grave verdadera de la seudograve. Si la fracción está conservada, mide el calcio valvular con tomografía.' },
          { v: { k: 'quiz', q: 'Don Ramiro: Vmax 4.6 m/s, FEVI 60% y síncope de esfuerzo. ¿Qué sigue?', opts: ['Vigilar con eco cada año', 'Intervenir la válvula', 'Nitratos y diurético'], a: 1 },
            say: 'Pausa. Don Ramiro tiene velocidad pico de cuatro punto seis metros por segundo, fracción de expulsión normal y síncope de esfuerzo. ¿Qué sigue?',
            exp: 'Intervenir la válvula. Es una estenosis grave y sintomática, y eso basta. Vigilarlo es esperar la muerte súbita, y los nitratos pueden desplomarle la presión.' }
        ] },
        { ch: 'Cirugía o TAVI', sc: [
          { v: { k: 'list', t: 'Estenosis grave: intervenir si…', items: ['Hay síntomas (cualquiera)', 'Asintomática con FEVI <50%', 'Prueba de esfuerzo anormal', 'Muy grave: Vmax ≥5 m/s', 'Irá a otra cirugía cardiaca'] },
            say: 'En la estenosis grave se interviene si hay cualquier síntoma. Sin síntomas, se interviene con fracción de expulsión menor de cincuenta por ciento, prueba de esfuerzo anormal, velocidad de cinco metros por segundo o más, o si irá a otra cirugía cardiaca.' },
          { v: { k: 'vs', a: 'TAVI', b: 'Cirugía (SAVR)', rows: [['Edad', 'ESC: ≥70 · AHA: >80', 'Jóvenes de bajo riesgo'], ['Anatomía', 'Acceso femoral adecuado', 'Bicúspide, aorta dilatada'], ['Riesgo', 'Alto o paciente frágil', 'Bajo; otra cirugía cardiaca']] },
            say: 'Ahora, ¿TAVI o cirugía? El implante transcatéter de válvula aórtica, o TAVI, se prefiere en mayores, frágiles o de alto riesgo, con buen acceso femoral. La cirugía abierta, en jóvenes de bajo riesgo, con bicúspide, aorta dilatada o que necesitan otra cirugía cardiaca.' },
          { v: { k: 'anim', id: 'aortica', step: 3 },
            say: 'Así funciona el TAVI. Una prótesis montada en un stent viaja por un catéter, casi siempre desde la arteria femoral, y se expande dentro de la válvula enferma. No hay que abrir el tórax.' },
          { v: { k: 'tip', kind: 'trap', t: '⚠️ Depende de la guía: TAVI desde ≥70 años (ESC/EACTS 2025) o >80 (ACC/AHA 2020; 65–80 decisión compartida).' },
            say: 'Cuidado, aquí las guías no coinciden. La europea de dos mil veinticinco favorece el TAVI desde los setenta años. La americana de dos mil veinte lo prefiere después de los ochenta, con decisión compartida entre sesenta y cinco y ochenta. Usa la de tu profesor.' }
        ] },
        { ch: 'Insuficiencia aórtica', sc: [
          { v: { k: 'anim', id: 'aortica', step: 2 },
            say: 'Ahora el problema contrario. En la insuficiencia aórtica la válvula no cierra en la diástole y la sangre regresa de la aorta al ventrículo. El ventrículo recibe más volumen y se dilata: sobrecarga de volumen, con hipertrofia excéntrica.' },
          { v: { k: 'list', t: 'Causas de insuficiencia aórtica', items: ['Raíz: HTA, Marfan, sífilis', 'Raíz: espondilitis anquilosante, disección', 'Válvula: bicúspide, endocarditis, reumática', 'Aguda: endocarditis o disección tipo A'] },
            say: 'Las causas son de la raíz aórtica, como hipertensión, Marfan, sífilis, espondilitis anquilosante y disección, o de la propia válvula, como bicúspide, endocarditis y fiebre reumática. Cuando es aguda, piensa en endocarditis o en disección tipo A.' },
          { v: { k: 'mech', t: 'Soplo y pulsos: por qué el pulso salta',
              nodes: [{ id: 'reg', l: 'Reflujo', ic: 'fluid', st: 'bad', at: [0, 0] }, { id: 'dia', l: 'PA diastólica', ic: 'gauge', st: 'down', at: [1, 0] },
                { id: 'vl', l: 'Latido enorme', ic: 'heart', st: 'up', at: [0, 1] }, { id: 'sis', l: 'PA sistólica', ic: 'gauge', st: 'up', at: [1, 1] },
                { id: 'pp', l: 'Pulso saltón', ic: 'vessel', st: 'bad', at: [2, 1] }],
              links: [['reg', 'dia'], ['reg', 'vl'], ['vl', 'sis'], ['sis', 'pp'], ['dia', 'pp']],
              beats: ['reg', 'dia', 'vl', 'sis', 'pp'],
              at: [0, 2, 3, 4, 5] },
            say: 'El soplo es diastólico temprano y decreciente, en el borde esternal izquierdo. Se oye mejor con el paciente sentado, inclinado hacia adelante y en espiración. Como la sangre regresa, la aorta se vacía en la diástole y la presión diastólica cae. El ventrículo dilatado expulsa su llenado normal más lo que regresó: un volumen latido enorme. Ese chorro grande sube la presión sistólica. Sistólica alta con diastólica baja es una presión de pulso amplia: el pulso en martillo de agua. Con cada latido aparecen también el cabeceo de Musset y el pulso capilar de Quincke.' },
          { v: { k: 'vs', cmp: 'ea-ia', rows: [0, 2, 6] },
            say: 'Compáralas de un vistazo. La estenosis es sobrecarga de presión, con pulso débil y tardío. La insuficiencia es sobrecarga de volumen, con pulso saltón. Y en fármacos, en la estenosis grave evitas nitratos; en la insuficiencia, los que bajan la frecuencia, porque alargan la diástole.' }
        ] },
        { ch: 'Insuficiencia aguda y cuándo operar', sc: [
          { v: { k: 'case', t: 'Urgencias, 3 a. m.', p: { name: 'Iván', age: 34, sex: 'H', skin: '#C98E66', hair: '#2A1A12', gown: '#62E3FF' }, text: 'Usuario de drogas IV con endocarditis aórtica por S. aureus. De forma súbita: edema pulmonar, PA 85/40 y soplo diastólico corto.', vit: { FC: '124', PA: '85/40', SpO2: '86%' } },
            say: 'Otro paciente. Iván, de treinta y cuatro años, usa drogas intravenosas y tiene endocarditis aórtica por estafilococo dorado. De pronto entra en edema pulmonar y cae la presión. Se perforó una valva: insuficiencia aórtica aguda. Sin tiempo para dilatarse, no hay pulso saltón y el soplo es corto.' },
          { v: { k: 'quiz', q: '¿Qué necesita Iván?', opts: ['Cirugía valvular urgente', 'Balón de contrapulsación', 'Betabloqueador IV'], a: 0 },
            say: 'Pausa. ¿Qué necesita Iván?',
            exp: 'Cirugía valvular urgente, con antibióticos. El balón de contrapulsación está contraindicado porque aumenta el reflujo. El betabloqueador alarga la diástole y lo empeora. Para ganar tiempo sirven el nitroprusiato y la dobutamina.' },
          { v: { k: 'range', t: 'IA crónica grave sin síntomas: FEVI', unit: '%', min: 20, max: 80,
              bands: [[50, 'Operar (ESC y AHA)', 'bad'], [55, 'Operar según AHA', 'warn'], [80, 'Vigilar con eco', 'ok']],
              stops: [65, 53, 40] },
            say: 'En la insuficiencia crónica grave sin síntomas, vigila con ecocardiograma mientras la fracción de expulsión siga normal. La guía americana ya opera con cincuenta y cinco por ciento o menos. La europea opera con cincuenta o menos, o con diámetro telesistólico mayor de cincuenta milímetros. Y si ya tiene síntomas, se opera sin importar la fracción.' }
        ] },
        { ch: 'Trampas de examen', sc: [
          { v: { k: 'predict', q: 'Don Ramiro espera su TAVI y entra en fibrilación auricular. ¿Qué le pasa?', opts: ['No cambia nada', 'Se descompensa', 'Mejora su gasto'], a: 1,
              then: { k: 'mech', t: 'Estenosis aórtica: vive de la aurícula',
                nodes: [{ id: 'hvi', l: 'Pared gruesa', ic: 'muscle', st: 'up', at: [0, 0] }, { id: 'rig', l: 'VI rígido', ic: 'heart', st: 'bad', at: [1, 0] },
                  { id: 'llen', l: 'Llenado', ic: 'fluid', st: 'down', at: [2, 0] }, { id: 'fa', l: 'FA rápida', ic: 'gauge', st: 'bad', at: [0, 1] },
                  { id: 'aur', l: 'Aurícula (S4)', ic: 'heart', st: 'up', at: [1, 1] }, { id: 'out', l: 'Edema, PA baja', ic: 'lung', st: 'bad', at: [2, 1] }],
                links: [['hvi', 'rig'], ['rig', 'llen'], ['aur', 'llen'], ['fa', 'aur', 'brake'], ['llen', 'out']],
                beats: [['hvi', 'rig'], ['aur', 'llen'], 'fa', 'out'],
                at: [0, 2, 3, 4] } },
            say: 'Predice. Don Ramiro espera su TAVI y entra en fibrilación auricular rápida. ¿Qué le pasa?',
            exp: 'Se descompensa: puede caer en edema pulmonar o en hipotensión. La pared engrosada vuelve rígido al ventrículo, y por sí solo se llena mal. Por eso depende de la contracción de la aurícula, que lo termina de llenar: ese empujón es el cuarto ruido. La fibrilación auricular quita ese empujón, y la frecuencia rápida acorta el tiempo de llenado. Entra poca sangre, cae el gasto y la presión se acumula atrás, en el pulmón.' },
          { v: { k: 'tip', kind: 'trap', t: 'Nitroglicerina en estenosis aórtica grave: el VI depende de la precarga → hipotensión grave.' },
            say: 'Primera trampa: nitroglicerina a un paciente con estenosis aórtica grave. Ese ventrículo depende de la precarga, y al quitarla la presión se desploma. En cambio, en la insuficiencia aórtica crónica los vasodilatadores sí sirven para tratar la hipertensión.' },
          { v: { k: 'list', t: 'Asociaciones que preguntan', items: ['Heyde: estenosis + angiodisplasia que sangra', 'Bicúspide + coartación + Turner', 'Profilaxis de endocarditis: solo alto riesgo', 'Amoxicilina 2 g VO 30–60 min antes'] },
            say: 'Asociaciones de examen. Síndrome de Heyde: estenosis aórtica con angiodisplasia intestinal que sangra, por un von Willebrand adquirido. Válvula bicúspide con coartación y síndrome de Turner. Y profilaxis de endocarditis solo en alto riesgo, como una prótesis: amoxicilina dos gramos antes del procedimiento dental.' },
          { v: { k: 'tip', kind: 'pearl', t: 'La gravedad de la estenosis la marcan el pico tardío del soplo y un S2 que desaparece, no la intensidad.' },
            say: 'La perla final: en la estenosis aórtica, la gravedad la marcan un soplo de pico tardío y un segundo ruido que desaparece, no qué tan fuerte suena. Si el ventrículo falla, el soplo incluso se suaviza. Ahora ve a las preguntas del tema para fijar lo que viste.' }
        ] }
      ],
      sections: [
        { h: 'Estenosis aórtica', html: `
<ul>
<li><b>Causas</b>: degenerativa calcificada (&gt;65–70 años, la más común), válvula bicúspide (&lt;65 años; se asocia a coartación y dilatación de la aorta), reumática (rara y casi siempre con valvulopatía mitral).</li>
<li><b>Síntomas</b>: angina, síncope de esfuerzo, disnea o IC. Sin tratamiento, supervivencia media: angina 5 años, síncope 3, IC 2.</li>
<li><b>Exploración</b>: soplo sistólico expulsivo en crescendo-decrescendo en foco aórtico, irradiado a carótidas; pulso <i>parvus et tardus</i>; S2 disminuido; S4. Cuanto más tardío el pico del soplo, más grave.</li>
<li><b>Síndrome de Heyde</b>: estenosis aórtica + angiodisplasia intestinal sangrante (von Willebrand adquirido).</li>
<li><b>Grave por eco</b>: velocidad pico ≥4 m/s, gradiente medio ≥40 mmHg, área ≤1.0 cm² (≤0.6 cm²/m²). Bajo flujo-bajo gradiente con FEVI baja → eco con dobutamina; con FEVI conservada y bajo flujo (volumen latido indexado ≤35 mL/m²) → calcio valvular por TC (grave si &gt;2000 UA en hombres o &gt;1200 UA en mujeres).</li>
<li><b>Indicación de intervención</b>: grave sintomática; o grave asintomática con FEVI &lt;50%, prueba de esfuerzo anormal, muy grave (≥5 m/s) o si irá a otra cirugía cardiaca. La ESC/EACTS 2025 también permite considerarla (IIa) en la grave asintomática de gradiente alto con FEVI ≥50% y riesgo bajo del procedimiento, como alternativa a la vigilancia estrecha.</li>
<li><b>TAVI vs cirugía (SAVR)</b>: TAVI en pacientes mayores (ESC/EACTS 2025: ≥70 años con anatomía adecuada; ACC/AHA 2020: &gt;80 años, decisión compartida entre 65 y 80) o de alto riesgo; cirugía en jóvenes de bajo riesgo, bicúspide o anatomía desfavorable.</li>
<li>No hay fármaco que frene la estenosis. Cuidado con vasodilatadores y nitratos en estenosis grave (dependiente de precarga).</li>
</ul>` },
        { h: 'Insuficiencia aórtica', html: `
<ul>
<li><b>Causas</b>: de la raíz (HTA, Marfan, sífilis, espondilitis anquilosante, disección) o de la válvula (bicúspide, endocarditis, reumática).</li>
<li><b>Aguda</b> (endocarditis, disección): edema pulmonar y choque sin tiempo para que el VI se adapte → cirugía urgente.</li>
<li><b>Crónica</b>: sobrecarga de volumen → VI dilatado (hipertrofia excéntrica). Soplo diastólico temprano decreciente en borde esternal izquierdo, mejor sentado, inclinado hacia adelante y en espiración.</li>
<li><b>Signos de pulso amplio</b>: presión de pulso ancha, pulso en martillo de agua (Corrigan), de Musset (cabeceo), Quincke (pulso capilar ungueal), Duroziez (soplo femoral), Traube; Austin Flint (retumbo apical funcional).</li>
<li><b>Cirugía</b> si es grave y sintomática; asintomática si FEVI ≤50% o diámetro telesistólico del VI &gt;50 mm (o &gt;25 mm/m²). La ACC/AHA 2020 opera desde FEVI ≤55%.</li>
<li>Vasodilatadores (IECA, ARA-II, dihidropiridinas) para la HTA en insuficiencia aórtica.</li>
</ul>` },
        { h: 'Profilaxis de endocarditis', html: `
<ul>
<li>Solo en alto riesgo: prótesis valvular (o reparación con material protésico), endocarditis previa, ciertas cardiopatías congénitas (y TAVI).</li>
<li>Antes de procedimientos dentales que manipulan encía: amoxicilina 2 g VO 30–60 min antes.</li>
</ul>` },
        { h: 'Fisiopatología en 1 minuto', html: `
<ul>
<li><b>Estenosis = sobrecarga de presión</b>: el VI vence un orificio fijo engrosando su pared (hipertrofia concéntrica). La hipertrofia aumenta el consumo de O₂ y comprime el subendocardio → <b>angina aun con coronarias sanas</b>.</li>
<li><b>Síncope de esfuerzo</b>: con el ejercicio caen las resistencias periféricas, pero el gasto no puede subir a través del orificio fijo → hipoperfusión cerebral (también por arritmias).</li>
<li><b>Dependencia de precarga</b>: el VI rígido necesita buen llenado y la contracción auricular; la FA, la deshidratación y los venodilatadores lo descompensan.</li>
<li><b>Insuficiencia crónica = sobrecarga de volumen</b>: el VI se dilata (hipertrofia excéntrica) y expulsa un volumen latido enorme → sistólica alta, diastólica baja y presión de pulso amplia.</li>
<li><b>Insuficiencia aguda</b>: el VI no tiene tiempo de dilatarse; su presión diastólica sube de golpe → edema pulmonar y choque, con soplo corto y <b>sin</b> pulsos saltones.</li>
</ul>` },
        { h: 'Gravedad por eco y diagnóstico diferencial', html: `
<div class="tablewrap"><table class="mini">
<tr><th>Grave si…</th><th>Estenosis aórtica</th><th>Insuficiencia aórtica</th></tr>
<tr><td>Flujo</td><td>Vmax ≥4 m/s, gradiente medio ≥40 mmHg</td><td>Vena contracta &gt;6 mm; flujo reverso holodiastólico en aorta descendente o abdominal</td></tr>
<tr><td>Orificio / volumen</td><td>Área ≤1.0 cm² (≤0.6 cm²/m²)</td><td>Volumen regurgitante ≥60 mL, fracción ≥50%, ORE ≥0.3 cm²</td></tr>
<tr><td>VI</td><td>Hipertrofia concéntrica</td><td>Dilatación progresiva (DTS &gt;50 mm = operar)</td></tr>
</table></div>
<ul>
<li><b>Esclerosis aórtica</b>: valvas engrosadas sin obstrucción; soplo sistólico suave, sin irradiación, con pulso y S2 normales. No se interviene.</li>
<li><b>Miocardiopatía hipertrófica obstructiva</b>: soplo sistólico en borde esternal izquierdo que <b>aumenta con Valsalva y al ponerse de pie</b> y disminuye en cuclillas; en la estenosis aórtica ocurre lo contrario. Pulso bífido, no tardío.</li>
<li><b>Insuficiencia mitral</b>: holosistólico apical irradiado a axila, aumenta con el handgrip. <b>CIV</b>: holosistólico paraesternal con frémito.</li>
<li><b>Estenosis mitral vs Austin Flint</b>: ambas dan retumbo diastólico apical, pero solo la estenosis mitral tiene chasquido de apertura.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Anciano con angina, síncope o disnea de esfuerzo + soplo sistólico a carótidas + pulso parvus et tardus → <b>estenosis aórtica grave: intervenir</b> (TAVI si es mayor o frágil).</li>
<li>Joven con soplo eyectivo y clic de eyección, ± HTA en brazos con pulsos femorales débiles → <b>válvula bicúspide</b> (busca coartación; piensa en Turner).</li>
<li>Estenosis aórtica + anemia ferropénica por angiodisplasia → <b>síndrome de Heyde</b>.</li>
<li>Soplo diastólico + presión de pulso amplia + cabeceo o pulso capilar → <b>insuficiencia aórtica crónica</b>; si no tiene síntomas, la clave es la FEVI y el diámetro telesistólico.</li>
<li>Dolor desgarrante + soplo diastólico nuevo, o endocarditis + edema pulmonar súbito → <b>insuficiencia aórtica aguda: cirugía urgente</b> (balón de contrapulsación contraindicado).</li>
<li>Estenosis aórtica grave con dolor torácico y “le damos nitroglicerina” → <b>trampa: hipotensión grave</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'Estenosis: “ASI”: Angina, Síncope, Insuficiencia cardiaca', d: 'En ese orden de aparición y de peor pronóstico (5, 3 y 2 años). Cualquiera de los tres con estenosis grave = intervenir.' },
      pearl: 'El dato de mayor gravedad de una estenosis aórtica es un soplo con pico tardío y un S2 que desaparece. La intensidad del soplo baja cuando falla el VI.',
      trap: 'Dar nitroglicerina a un paciente con estenosis aórtica grave: el VI depende de la precarga y puede caer en hipotensión grave.',
      guide: [
        'Edad para TAVI: la ESC/EACTS 2025 bajó el umbral a ≥70 años (antes ≥75); la ACC/AHA 2020 prefiere cirugía <65, decisión compartida entre 65 y 80, y TAVI >80. ⚠️ Verifica qué umbral usa tu profesor.',
        'Insuficiencia aórtica grave asintomática: la ESC/EACTS indica cirugía con FEVI ≤50% o DTS >50 mm (>25 mm/m²) y la considera desde FEVI ≤55% si el riesgo es bajo; la ACC/AHA 2020 la indica (clase 1) desde FEVI ≤55%. ⚠️ Depende de la guía; si no te dan más datos, FEVI ≤50% o DTS >50 mm.'
      ],
      refs: [
        'Praz F, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J 2025.',
        'Otto CM, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation 2021.'
      ]
    }
  },

  compares: {
    'ea-ia': {
      topic: 'aortica', a: 'Estenosis aórtica', b: 'Insuficiencia aórtica',
      rows: [
        ['Sobrecarga del VI', 'De presión (hipertrofia concéntrica)', 'De volumen (dilatación excéntrica)'],
        ['Soplo', 'Sistólico expulsivo, foco aórtico, irradia a carótidas', 'Diastólico temprano decreciente, borde esternal izquierdo'],
        ['Pulso', 'Parvus et tardus (débil y lento)', 'Saltón (martillo de agua), presión de pulso amplia'],
        ['Síntomas', 'Angina, síncope, IC', 'Disnea, palpitaciones; aguda: edema pulmonar'],
        ['Causa típica', 'Calcificación degenerativa, bicúspide', 'Dilatación de raíz, bicúspide, endocarditis'],
        ['Cuándo intervenir', 'Grave sintomática o FEVI <50%', 'Grave sintomática o FEVI ≤50% / VI muy dilatado'],
        ['Fármacos a evitar', 'Nitratos y vasodilatadores potentes en grave', 'Bradicardizantes (alargan la diástole y el reflujo)']
      ]
    }
  },

  anims: {
    aortica: {
      title: 'Flujo por la válvula aórtica',
      steps: [
        { cap: '<b>Válvula sana.</b> En la sístole el VI se contrae, las valvas se abren por completo y la sangre sale a la aorta sin turbulencia.',
          labels: [[66, 106, 'VI'], [120, 14, 'Aorta'], [80, 50, 'Válvula']] },
        { cap: '<b>Estenosis.</b> Valvas calcificadas que casi no se abren: el chorro sale a gran velocidad y con turbulencia (soplo sistólico). El VI se engrosa para vencer la resistencia (hipertrofia concéntrica).',
          labels: [[80, 50, 'Orificio estrecho'], [124, 30, 'Chorro ≥4 m/s'], [66, 106, 'VI hipertrófico']] },
        { cap: '<b>Insuficiencia.</b> En la diástole la válvula no cierra: la sangre regresa de la aorta al VI (soplo diastólico). El VI recibe más volumen y se dilata (hipertrofia excéntrica).',
          labels: [[80, 50, 'Reflujo'], [66, 106, 'VI dilatado']] },
        { cap: '<b>TAVI.</b> Una prótesis montada en un stent se coloca por catéter (por lo general por la arteria femoral) dentro de la válvula enferma y restablece la apertura sin cirugía abierta.',
          labels: [[80, 50, 'Prótesis'], [120, 104, 'Vía femoral']] }
      ]
    }
  },

  cards: [
    ['Tríada de la estenosis aórtica', 'Angina, síncope, IC (supervivencia 5, 3 y 2 años)'],
    ['Soplo de estenosis aórtica', 'Sistólico expulsivo en foco aórtico, irradia a carótidas'],
    ['Estenosis aórtica grave', 'Vmax ≥4 m/s, gradiente medio ≥40 mmHg, área ≤1.0 cm²'],
    ['Pulso de la estenosis aórtica', 'Parvus et tardus'],
    ['Síndrome de Heyde', 'Estenosis aórtica + angiodisplasia sangrante (vWF adquirido)'],
    ['Soplo de insuficiencia aórtica', 'Diastólico decreciente, borde esternal izquierdo, sentado e inclinado'],
    ['Pulso de la insuficiencia aórtica', 'Martillo de agua (Corrigan), presión de pulso amplia'],
    ['Insuficiencia aórtica aguda', 'Endocarditis o disección: cirugía urgente'],
    ['Cirugía en IA asintomática', 'FEVI ≤50% o diámetro telesistólico >50 mm'],
    ['Fármaco a evitar en estenosis aórtica grave', 'Nitratos (dependencia de precarga)'],
    ['Profilaxis de endocarditis', 'Solo alto riesgo (prótesis, endocarditis previa): amoxicilina 2 g antes de procedimiento dental'],
    ['Esclerosis aórtica', 'Valvas engrosadas sin obstrucción: soplo sistólico suave, sin irradiación; pulso y S2 normales'],
    ['Insuficiencia aórtica grave por eco', 'Vena contracta >6 mm, volumen regurgitante ≥60 mL, fracción ≥50%, ORE ≥0.3 cm²'],
    ['Estenosis aórtica con bajo flujo-bajo gradiente y FEVI baja', 'Eco con dobutamina: distingue la grave verdadera de la seudograve'],
    ['Valsalva en un soplo sistólico', 'Aumenta el de miocardiopatía hipertrófica obstructiva; disminuye el de estenosis aórtica'],
    ['Soplo de Austin Flint', 'Retumbo diastólico apical funcional en insuficiencia aórtica grave, sin chasquido de apertura']
  ],

  questions: [
    q({ id: 'aor-01', dif: 1,
      stem: 'Hombre de 78 años con soplo sistólico rudo en el 2º espacio intercostal derecho, irradiado a ambas carótidas, con pulso carotídeo débil y retrasado. ¿Diagnóstico?',
      opts: ['Insuficiencia mitral crónica', 'Estenosis aórtica calcificada', 'Insuficiencia aórtica crónica', 'Comunicación interventricular', 'Miocardiopatía hipertrófica obstructiva'],
      ans: 1,
      exp: 'Soplo sistólico expulsivo en foco aórtico irradiado a carótidas + pulso parvus et tardus = estenosis aórtica. En un adulto mayor, la causa más común es la calcificación degenerativa.',
      why: ['La insuficiencia mitral da soplo holosistólico apical irradiado a la axila, no a las carótidas.', '', 'La insuficiencia aórtica da soplo diastólico y pulso saltón, no un pulso débil y retrasado.', 'La CIV da soplo holosistólico paraesternal izquierdo bajo, sin irradiación a las carótidas.', 'Su soplo aumenta con Valsalva y el pulso es rápido y bífido, no parvus et tardus.'],
      ref: 'ACC/AHA 2020 valvulopatías' }),

    q({ id: 'aor-02', dif: 1,
      stem: 'En la estenosis aórtica grave no tratada, ¿qué síntoma se asocia a la menor supervivencia?',
      opts: ['Angina de esfuerzo', 'Síncope de esfuerzo', 'Insuficiencia cardiaca', 'Palpitaciones aisladas', 'Fatiga leve de esfuerzo'],
      ans: 2,
      exp: 'Supervivencia media sin tratamiento: angina ~5 años, síncope ~3 años e IC ~2 años. Cualquier síntoma con estenosis grave es indicación de intervenir.',
      why: ['La angina se asocia a una supervivencia media de unos 5 años, la más larga de la tríada.', 'El síncope tiene una supervivencia media de unos 3 años, intermedia entre la angina y la IC.', '', 'Las palpitaciones aisladas no forman parte de la tríada clásica en la que se basan estos datos de supervivencia.', 'La fatiga leve es inespecífica y temprana; el síntoma de peor pronóstico es la insuficiencia cardiaca.'],
      ref: 'Ross J, Braunwald E. Circulation 1968' }),

    q({ id: 'aor-03', dif: 2,
      stem: 'Mujer de 84 años con estenosis aórtica grave y disnea de esfuerzo, fragilidad moderada y anatomía femoral adecuada. ¿Mejor opción?',
      opts: ['Tratamiento médico y eco de control cada 6 meses', 'Implante transcatéter (TAVI) por vía femoral', 'Cirugía de reemplazo valvular abierta', 'Valvuloplastia con balón como tratamiento definitivo', 'Diuréticos y vasodilatadores a dosis altas'],
      ans: 1,
      exp: 'Estenosis aórtica grave sintomática en una paciente mayor y frágil con buena anatomía: TAVI transfemoral. Mejora la supervivencia y los síntomas.',
      why: ['Con estenosis grave sintomática el tratamiento médico no cambia el pronóstico; necesita intervención valvular.', '', 'La cirugía abierta tiene mayor riesgo en una paciente frágil de 84 años con anatomía femoral adecuada para TAVI.', 'La valvuloplastia con balón solo sirve como puente, porque la válvula reestenosa en meses.', 'Los vasodilatadores pueden causar hipotensión grave con un orificio aórtico fijo y estrecho.'],
      ref: 'ESC/EACTS 2025 · ACC/AHA 2020' }),

    q({ id: 'aor-04', dif: 2,
      stem: 'Hombre de 52 años con válvula aórtica bicúspide, estenosis grave y síncope de esfuerzo. Bajo riesgo quirúrgico. ¿Tratamiento?',
      opts: ['TAVI por vía transfemoral', 'Reemplazo valvular quirúrgico', 'Vigilancia con eco cada 6 meses', 'Betabloqueador y control de la PA', 'Valvuloplastia con balón'],
      ans: 1,
      exp: 'Paciente joven de bajo riesgo con bicúspide: cirugía de reemplazo (permite además tratar la aorta dilatada si la hay). La TAVI en bicúspide de jóvenes no es la primera opción.',
      why: ['En un paciente de 52 años, de bajo riesgo y con válvula bicúspide, la cirugía es preferible a la TAVI.', '', 'El síncope de esfuerzo con estenosis grave obliga a intervenir; vigilar aumenta el riesgo de muerte súbita.', 'Ningún fármaco alivia la obstrucción fija; el betabloqueador no cambia la historia natural de la estenosis grave.', 'En adultos la valvuloplastia con balón no es definitiva y solo sirve como puente.'],
      ref: 'ESC/EACTS 2025 · ACC/AHA 2020' }),

    q({ id: 'aor-05', dif: 2,
      stem: 'Paciente con estenosis aórtica grave y dolor torácico. El residente quiere dar nitroglicerina sublingual. ¿Qué riesgo hay?',
      opts: ['Bradicardia por estimulación vagal', 'Hipotensión grave por caída de la precarga', 'Metahemoglobinemia por exceso de nitritos', 'Broncoespasmo por bloqueo β2', 'Ningún riesgo, porque mejora la perfusión coronaria'],
      ans: 1,
      exp: 'Con un orificio fijo y estrecho, el gasto depende de la precarga. Los venodilatadores la reducen y pueden causar colapso hemodinámico.',
      why: ['La nitroglicerina suele causar taquicardia refleja, no bradicardia; el peligro aquí es la caída de la precarga.', '', 'La metahemoglobinemia solo ocurre con dosis muy altas de nitratos; no es el riesgo principal con un orificio fijo.', 'El broncoespasmo es un riesgo de los betabloqueadores no selectivos, no de la nitroglicerina.', 'Con estenosis aórtica grave el gasto depende de la precarga, y el nitrato puede causar colapso hemodinámico.'],
      ref: 'ACC/AHA 2020' }),

    q({ id: 'aor-06', dif: 1,
      stem: 'Hombre de 40 años con soplo diastólico decreciente en el borde esternal izquierdo, presión de pulso de 80 mmHg y movimiento de la cabeza con cada latido. ¿Diagnóstico?',
      opts: ['Estenosis aórtica', 'Insuficiencia aórtica', 'Estenosis mitral reumática', 'Insuficiencia tricuspídea', 'Pericarditis constrictiva'],
      ans: 1,
      exp: 'Soplo diastólico temprano en borde esternal izquierdo + presión de pulso amplia + signo de Musset = insuficiencia aórtica crónica.',
      why: ['La estenosis aórtica da soplo sistólico expulsivo con pulso débil y retrasado, no presión de pulso amplia.', '', 'La estenosis mitral da retumbo diastólico apical con chasquido de apertura, sin presión de pulso amplia.', 'La insuficiencia tricuspídea da soplo holosistólico paraesternal que aumenta con la inspiración.', 'La constricción da knock pericárdico y signo de Kussmaul, no soplo diastólico ni pulso saltón.'],
      ref: 'ACC/AHA 2020' }),

    q({ id: 'aor-07', dif: 2,
      stem: 'Hombre de 35 años usuario de drogas IV con endocarditis aórtica por S. aureus. De forma súbita presenta edema pulmonar y PA 85/40. Eco: insuficiencia aórtica grave aguda. ¿Manejo?',
      opts: ['Antibióticos 6 semanas y cirugía al terminar', 'Cirugía valvular urgente más antibióticos IV', 'Balón de contrapulsación como puente a cirugía', 'Esmolol IV para reducir el estrés de la pared', 'Furosemida IV y antibióticos sin cirugía'],
      ans: 1,
      exp: 'La insuficiencia aórtica aguda grave no da tiempo al VI para adaptarse: choque y edema pulmonar. Es indicación de cirugía urgente. El balón de contrapulsación está contraindicado (aumenta el reflujo).',
      why: ['Con edema pulmonar y choque por insuficiencia aguda no sobreviviría la espera; la cirugía es urgente.', '', 'El balón de contrapulsación está contraindicado en la insuficiencia aórtica grave porque aumenta el reflujo.', 'La bradicardia alarga la diástole y aumenta el reflujo; el betabloqueador está contraindicado aquí.', 'Diurético y antibiótico no corrigen una válvula destruida; con choque, la mortalidad sin cirugía es muy alta.'],
      ref: 'ESC 2023 endocarditis · ACC/AHA 2020' }),

    q({ id: 'aor-08', dif: 2,
      stem: 'Mujer de 74 años con estenosis aórtica grave y anemia ferropénica recurrente. La colonoscopia muestra angiodisplasias en el colon derecho. ¿Qué asociación es?',
      opts: ['Síndrome de Heyde', 'Síndrome de Leriche', 'Síndrome de Marfan', 'Síndrome de Felty', 'Síndrome de Plummer-Vinson'],
      ans: 0,
      exp: 'El flujo turbulento de la estenosis aórtica destruye multímeros grandes de von Willebrand (von Willebrand adquirido tipo 2A), y las angiodisplasias sangran. El reemplazo valvular suele resolver el sangrado.',
      why: ['', 'Leriche es la oclusión aortoilíaca con claudicación glútea, impotencia y pulsos femorales ausentes.', 'Marfan da dilatación de la raíz aórtica e insuficiencia, no estenosis aórtica con angiodisplasias.', 'Felty es artritis reumatoide con esplenomegalia y neutropenia, sin relación con la válvula aórtica.', 'Plummer-Vinson es ferropenia con disfagia por membranas esofágicas, no sangrado por angiodisplasias.'],
      ref: 'Heyde syndrome, NEJM 2003' }),

    q({ id: 'aor-09', dif: 2,
      stem: 'Hombre de 55 años con insuficiencia aórtica grave crónica, asintomático. Eco: FEVI 45% y diámetro telesistólico del VI de 54 mm. ¿Qué indicas?',
      opts: ['Eco de control en 6 meses', 'Cirugía de la válvula aórtica', 'Vasodilatador (nifedipino) y vigilancia', 'Betabloqueador para reducir la FC', 'TAVI por vía femoral'],
      ans: 1,
      exp: 'En insuficiencia aórtica grave asintomática, la disfunción del VI (FEVI ≤50%) o la dilatación importante (DTS >50 mm) indican cirugía antes de que el daño sea irreversible.',
      why: ['Con FEVI de 45 % y diámetro telesistólico de 54 mm ya tiene criterios de cirugía; esperar arriesga daño irreversible.', '', 'Los vasodilatadores no sustituyen a la cirugía cuando ya hay disfunción del VI; solo alivian síntomas si no se puede operar.', 'Bajar la FC alarga la diástole y aumenta el volumen regurgitante en la insuficiencia aórtica.', 'La TAVI no es el estándar en la insuficiencia aórtica, porque sin calcio la prótesis no se ancla bien.'],
      ref: 'ACC/AHA 2020 · ESC/EACTS 2025' }),

    q({ id: 'aor-10', dif: 1,
      stem: 'Paciente con prótesis valvular aórtica mecánica que irá a una extracción dental. ¿Qué profilaxis de endocarditis indicas?',
      opts: ['Ninguna con buena higiene dental', 'Amoxicilina 2 g VO 30–60 min antes', 'Ciprofloxacino 500 mg VO c/12 h por 7 días', 'Vancomicina 1 g IV antes del procedimiento', 'Clindamicina 600 mg VO 30–60 min antes'],
      ans: 1,
      exp: 'Las prótesis valvulares son de alto riesgo: profilaxis con amoxicilina 2 g antes de procedimientos dentales que manipulan encía o región periapical (clindamicina ya no se recomienda; con alergia, azitromicina o doxiciclina según la guía).',
      why: ['Las prótesis valvulares son de alto riesgo y requieren profilaxis aunque la higiene dental sea buena.', '', 'Las quinolonas no cubren bien a los estreptococos orales, y la profilaxis es una dosis única, no 7 días.', 'La vancomicina IV no está indicada para la profilaxis dental; los estreptococos orales se cubren con amoxicilina oral.', 'La clindamicina ya no se recomienda por más efectos adversos, como la colitis por C. difficile.'],
      ref: 'AHA 2021 · ESC 2023 endocarditis' }),

    q({ id: 'aor-11', dif: 2,
      stem: 'Hombre de 19 años con síncope mientras jugaba futbol. Soplo sistólico en el borde esternal izquierdo que aumenta con Valsalva y al ponerse de pie, y disminuye en cuclillas. Pulso carotídeo rápido y bífido. ¿Diagnóstico más probable?',
      opts: ['Estenosis aórtica por válvula bicúspide', 'Miocardiopatía hipertrófica obstructiva', 'Insuficiencia aórtica', 'Comunicación interventricular perimembranosa', 'Prolapso de válvula mitral'],
      ans: 1,
      exp: 'El soplo de la miocardiopatía hipertrófica obstructiva aumenta cuando baja la precarga (Valsalva, bipedestación), porque un VI más pequeño acentúa la obstrucción del tracto de salida. En la estenosis aórtica el soplo disminuye con esas maniobras y el pulso es parvus et tardus.',
      why: ['Su soplo disminuye con Valsalva y el pulso es débil y tardío, no rápido y bífido.', '', 'La insuficiencia aórtica da soplo diastólico, no sistólico, y pulso saltón.', 'El soplo de la CIV es holosistólico y disminuye con Valsalva, al contrario del de este paciente.', 'El prolapso da clic mesosistólico con soplo apical tardío; no explica el síncope ni el pulso bífido.'],
      ref: 'AHA/ACC 2024 miocardiopatía hipertrófica · ACC/AHA 2020' }),

    q({ id: 'aor-12', dif: 3,
      stem: 'Hombre de 74 años con disnea. Eco: área valvular aórtica 0.8 cm², gradiente medio 28 mmHg y FEVI 35%. ¿Siguiente paso para definir la gravedad?',
      opts: ['Concluir que es moderada y vigilar', 'Ecocardiograma de estrés con dobutamina', 'Prueba de esfuerzo en banda', 'Calcio valvular por TC como primer estudio', 'Ventriculografía izquierda'],
      ans: 1,
      exp: 'Estenosis de bajo flujo y bajo gradiente con FEVI reducida. La dobutamina aumenta el flujo: si el área sigue ≤1.0 cm² y el gradiente llega a ≥40 mmHg, es grave verdadera; si el área aumenta, es seudograve. Además muestra si hay reserva contráctil.',
      why: ['Con FEVI baja el flujo reducido hace que el gradiente subestime la gravedad; no se puede concluir que sea moderada.', '', 'La prueba de esfuerzo es peligrosa en un paciente sintomático y no mide el área valvular.', 'El calcio valvular por TC se prefiere con FEVI conservada o si la dobutamina no es concluyente.', 'La ventriculografía es invasiva y no distingue la estenosis grave verdadera de la seudograve.'],
      ref: 'ESC/EACTS 2025 · ACC/AHA 2020' }),

    q({ id: 'aor-13', dif: 2,
      stem: 'Adolescente de 16 años con amenorrea primaria, talla baja y cuello alado. PA 150/90 en brazos con pulsos femorales débiles y retrasados. Soplo sistólico eyectivo con clic de eyección. ¿Valvulopatía asociada más probable?',
      opts: ['Estenosis mitral reumática', 'Válvula aórtica bicúspide', 'Prolapso de la válvula mitral', 'Estenosis pulmonar valvular', 'Anomalía de Ebstein'],
      ans: 1,
      exp: 'Síndrome de Turner: se asocia a coartación de aorta (HTA en brazos, pulsos femorales débiles y retrasados) y a válvula aórtica bicúspide, que da clic de eyección y puede evolucionar a estenosis o insuficiencia. Hay que vigilar también la dilatación de la aorta.',
      why: ['La estenosis mitral suele ser reumática y da retumbo diastólico, no clic de eyección con soplo sistólico.', '', 'El prolapso mitral se asocia a Marfan y Ehlers-Danlos y da clic mesosistólico, no de eyección.', 'La estenosis pulmonar es típica de Noonan, de fenotipo parecido pero con cariotipo normal.', 'La anomalía de Ebstein afecta la tricúspide, se asocia al litio materno y no al síndrome de Turner.'],
      ref: 'ACC/AHA 2020 valvulopatías (bicúspide)' }),

    q({ id: 'aor-14', dif: 2,
      stem: 'Hombre de 58 años, hipertenso, con dolor torácico súbito “desgarrante” irradiado a la espalda, diferencia de 30 mmHg en la PA entre ambos brazos y un soplo diastólico nuevo en el borde esternal izquierdo. ¿Qué explica el soplo y qué haces?',
      opts: ['Estenosis aórtica; TAVI electiva', 'Disección tipo A; cirugía urgente', 'Ruptura de músculo papilar; cirugía urgente', 'Pericarditis aguda; AINE y colchicina', 'Disección tipo B; control de FC y PA'],
      ans: 1,
      exp: 'La disección de la aorta ascendente (tipo A) dilata la raíz o desinserta las valvas y causa insuficiencia aórtica aguda. Se confirma con angio-TC (o eco transesofágico si está inestable) y requiere cirugía urgente; mientras, control de FC y PA.',
      why: ['La estenosis aórtica da soplo sistólico de evolución crónica, no soplo diastólico de inicio súbito.', '', 'La ruptura papilar da soplo sistólico apical de insuficiencia mitral, en el contexto de un infarto reciente.', 'La pericarditis da frote y dolor que cambia con la posición, no soplo diastólico ni asimetría de PA.', 'La tipo B no afecta la aorta ascendente, así que no causa insuficiencia aórtica ni un soplo diastólico nuevo.'],
      ref: 'ESC 2024 enfermedades aórticas · ACC/AHA 2022 aorta' }),

    q({ id: 'aor-15', dif: 2,
      stem: 'En un paciente con estenosis aórtica, ¿qué hallazgo de la exploración física sugiere mejor que es grave?',
      opts: ['Soplo sistólico muy intenso', 'Soplo sistólico con pico tardío', 'Irradiación del soplo a ambas carótidas', 'Clic de eyección al inicio de la sístole', 'Presión de pulso amplia con pulso saltón'],
      ans: 1,
      exp: 'La gravedad se correlaciona con un pico tardío del soplo, un S2 que se apaga (o desdoblamiento paradójico) y un pulso parvus et tardus. La intensidad no es fiable: cuando el VI falla, el soplo se hace más suave.',
      why: ['La intensidad depende del flujo: si el VI falla, una estenosis grave puede sonar suave.', '', 'La irradiación a las carótidas ocurre en estenosis de cualquier grado y no indica gravedad.', 'El clic de eyección sugiere válvula bicúspide con valvas aún flexibles, lo que va contra una estenosis muy calcificada.', 'Es típica de la insuficiencia aórtica; en la estenosis grave la presión de pulso es estrecha.'],
      ref: 'ACC/AHA 2020 valvulopatías' }),
    { topic: 'aortica', subj: 'cardio', id: 'aor-16', dif: 3, stem: 'Hombre de 68 años, activo, que camina 5 km al día sin síntomas. En una revisión se le ausculta un soplo sistólico rudo en el foco aórtico, irradiado a carótidas. PA 132/80 mmHg. Ecocardiograma: velocidad pico aórtica 5.3 m/s, gradiente medio 72 mmHg, área valvular 0.6 cm², FEVI 63 %. Riesgo quirúrgico bajo. ¿Cuál es la conducta más adecuada?', opts: ['Vigilancia clínica y ecocardiograma cada 6 meses', 'Estatina de alta intensidad para frenar la progresión', 'Valvuloplastia aórtica con balón como tratamiento definitivo', 'Reemplazo valvular aórtico electivo', 'Cateterismo para medir el gradiente de forma invasiva'], ans: 3,
      exp: 'Velocidad pico ≥5 m/s define una estenosis aórtica muy grave: aun sin síntomas se interviene si el riesgo es bajo (ACC/AHA 2020; la ESC/EACTS 2025 incluso considera intervenir antes en la grave asintomática de bajo riesgo). Otras indicaciones sin síntomas: FEVI <50 %, prueba de esfuerzo anormal o que irá a otra cirugía cardiaca.', why: ['La vigilancia se reserva para la estenosis grave asintomática sin datos de alto riesgo; una velocidad de 5 m/s o más ya indica intervenir.', 'Ningún fármaco, incluidas las estatinas, frena la estenosis aórtica calcificada; su tratamiento es mecánico.', 'La valvuloplastia con balón reestenosa en meses; solo sirve como puente en pacientes inestables o de muy alto riesgo.', '', 'El gradiente invasivo se mide solo si el eco no es concluyente; aquí todos los parámetros coinciden en estenosis muy grave.'], ref: 'ACC/AHA 2020 · ESC/EACTS 2025' },
    { topic: 'aortica', subj: 'cardio', id: 'aor-17', dif: 3, stem: 'Mujer de 81 años que desde hace meses se fatiga al caminar media cuadra; soplo sistólico expulsivo en el foco aórtico con S2 disminuido. PA 128/74 mmHg. Ecocardiograma: orificio aórtico de 0.8 cm², gradiente transvalvular promedio de 31 mmHg, velocidad pico 3.6 m/s, FEVI 62 %, VI pequeño con hipertrofia concéntrica y volumen latido indexado de 29 mL/m². ¿Qué estudio confirma si la estenosis es grave?', opts: ['Tomografía para cuantificar el calcio valvular aórtico', 'Ecocardiograma de estrés con dobutamina', 'Repetir el ecocardiograma en 12 meses', 'Clasificarla como moderada e iniciar un diurético', 'Cateterismo derecho para medir las resistencias pulmonares'], ans: 0,
      exp: 'Área ≤1 cm² con gradiente <40 mmHg y FEVI conservada, pero volumen latido indexado ≤35 mL/m²: es una estenosis de bajo flujo y bajo gradiente paradójica. Se confirma con el calcio valvular por TC (grave si es >1200 UA en mujeres o >2000 UA en hombres). Si es grave y sintomática, se interviene.', why: ['', 'El eco con dobutamina se usa en el bajo gradiente con FEVI menor de 50 % para valorar la reserva contráctil; aquí la FEVI es normal.', 'Con síntomas y un área de 0.8 cm², esperar un año es peligroso si la estenosis es grave; hay que definirlo ahora.', 'El gradiente bajo se explica por el bajo flujo, con volumen latido ≤35 mL/m²; el área sugiere una estenosis grave que debe confirmarse.', 'El cateterismo derecho valora la hipertensión pulmonar, pero no mide la gravedad de la estenosis aórtica.'], ref: 'ESC/EACTS 2025 · ACC/AHA 2020' },
    { topic: 'aortica', subj: 'cardio', id: 'aor-18', dif: 2, stem: 'Hombre de 79 años con estenosis aórtica grave (área 0.7 cm², FEVI 60 %, hipertrofia concéntrica) en espera de TAVI, que hasta ayer solo tenía disnea con esfuerzos grandes. Hoy llega con disnea en reposo, estertores bilaterales y PA 92/60 mmHg. ECG: fibrilación auricular de inicio reciente con respuesta ventricular de 138 lpm. ¿Qué mecanismo explica su descompensación?', opts: ['Mayor gradiente valvular porque la taquicardia eleva la poscarga del VI', 'Insuficiencia mitral aguda por dilatación súbita del anillo mitral', 'Pérdida de la contracción auricular que llena al VI rígido e hipertrófico', 'Embolia coronaria desde un trombo formado en la orejuela izquierda', 'Vasodilatación periférica que reduce la poscarga y el gasto cardiaco'], ans: 2,
      exp: 'La hipertrofia concéntrica de la estenosis aórtica vuelve rígido al VI, que depende de la contracción auricular (el S4) para terminar de llenarse. La FA quita ese aporte y la frecuencia rápida acorta la diástole: cae el gasto y sube la presión en el pulmón. Hay que controlar la frecuencia o restaurar pronto el ritmo sinusal.', why: ['El daño de la taquicardia no está en la poscarga: acorta la diástole y el VI rígido, sin contracción auricular, se llena poco.', 'La dilatación del anillo mitral es un proceso crónico de cavidades dilatadas, no algo que aparezca en horas con un VI pequeño e hipertrófico.', '', 'La embolia coronaria es una complicación rara de la FA y daría datos de infarto, no una descompensación ligada a la frecuencia.', 'Nada sugiere vasodilatación periférica; la hipotensión se debe a que entra poca sangre al VI y cae el gasto.'], ref: 'ESC/EACTS 2025 · Harrison 21e' },
    { topic: 'aortica', subj: 'cardio', id: 'aor-19', dif: 3, stem: 'Hombre de 47 años con válvula aórtica bicúspide y endocarditis por Streptococcus viridans en tratamiento. En la noche presenta disnea súbita y ortopnea. PA 94/38 mmHg, FC 122 lpm, SatO₂ 87 %, estertores bilaterales, soplo diastólico corto y sin pulsos saltones. Eco: insuficiencia aórtica grave por perforación de una valva, FEVI 60 %. La cirugía está programada en 3 h. ¿Qué tratamiento das mientras llega al quirófano?', opts: ['Balón de contrapulsación intraaórtico con dobutamina IV', 'Esmolol IV con nitroprusiato IV', 'Norepinefrina IV con furosemida IV', 'Verapamilo IV con nitroglicerina IV', 'Nitroprusiato IV con dobutamina IV'], ans: 4,
      exp: 'La insuficiencia aórtica aguda grave necesita cirugía urgente; mientras tanto, el nitroprusiato baja la poscarga y reduce el reflujo, y la dobutamina sostiene el gasto y la frecuencia. Están contraindicados el balón de contrapulsación y los fármacos que bajan la frecuencia, porque alargan la diástole y aumentan la regurgitación.', why: ['El balón se infla en diástole y aumenta el reflujo aórtico; la insuficiencia aórtica grave es una contraindicación para usarlo.', 'Es el esquema de la disección aórtica; aquí el esmolol baja la frecuencia, alarga la diástole y aumenta el reflujo.', 'La norepinefrina sube la poscarga y aumenta la sangre que regresa al VI, por lo que empeora el edema pulmonar.', 'El verapamilo baja la frecuencia y la contractilidad y prolonga la diástole; en la insuficiencia aguda puede precipitar el choque.', ''], ref: 'Harrison 21e · ACC/AHA 2020' },
    { topic: 'aortica', subj: 'cardio', id: 'aor-20', dif: 3, stem: 'Hombre de 58 años con insuficiencia aórtica crónica grave por dilatación de la raíz, asintomático. PA 158/50 mmHg con pulso saltón. Además del soplo diastólico decreciente en el borde esternal izquierdo, se ausculta un retumbo mesodiastólico de baja frecuencia en el ápex, sin chasquido de apertura y con S1 normal. Afebril. Eco: valvas mitrales finas y móviles, área mitral 4.2 cm², sin masas auriculares. ¿Qué explica el retumbo apical?', opts: ['Estenosis mitral reumática', 'Soplo de Austin Flint', 'Soplo de Carey Coombs', 'Mixoma auricular izquierdo', 'Soplo de Graham Steell'], ans: 1,
      exp: 'Con insuficiencia aórtica grave y válvula mitral normal, el retumbo apical sin chasquido es el soplo de Austin Flint: el chorro regurgitante choca con la valva anterior mitral y la cierra en parte durante la diástole. Es funcional; se distingue de la estenosis mitral porque no hay chasquido de apertura ni S1 intenso.', why: ['La estenosis mitral da S1 intenso y chasquido de apertura, y el eco mostraría valvas engrosadas con apertura restringida, no un área de 4.2 cm².', '', 'El soplo de Carey Coombs es el retumbo de la carditis reumática aguda, con fiebre; este paciente está afebril y con mitral normal.', 'El mixoma auricular da un retumbo que cambia con la posición y un plop tumoral, y el eco no muestra masas.', 'El soplo de Graham Steell es diastólico en el foco pulmonar, por insuficiencia pulmonar con hipertensión pulmonar, no un retumbo apical.'], ref: 'Harrison 21e · ACC/AHA 2020' },
    { topic: 'aortica', subj: 'cardio', id: 'aor-21', dif: 2, stem: 'Mujer de 52 años con válvula bicúspide y regurgitación aórtica crónica de grado grave, sin síntomas. PA 168/56 mmHg en tres consultas, FC 64 lpm. Eco: FEVI 62 %, dimensión telesistólica del VI de 40 mm y aorta ascendente de calibre normal. Cr 0.9 mg/dL, K 4.3 mEq/L. Todavía no tiene criterios quirúrgicos. ¿Qué antihipertensivo eliges?', opts: ['Metoprolol 100 mg/día', 'Verapamilo LP 240 mg/día', 'Clonidina 0.2 mg c/12 h', 'Amlodipino 5 mg/día', 'Diltiazem LP 240 mg/día'], ans: 3,
      exp: 'En la insuficiencia aórtica crónica con hipertensión se usan vasodilatadores (dihidropiridinas, IECA o ARA-II), que bajan la poscarga y el reflujo. Se evitan los fármacos que bajan la frecuencia: alargan la diástole y con ella el tiempo de regurgitación. Se opera cuando haya síntomas, FEVI ≤50 % o diámetro telesistólico >50 mm.', why: ['Los betabloqueadores bajan la frecuencia y alargan la diástole, lo que aumenta el volumen que regresa al VI.', 'El verapamilo baja la frecuencia y prolonga la diástole, lo que aumenta el reflujo, y además deprime la contractilidad.', 'La clonidina produce bradicardia y rebote hipertensivo al suspenderla; no es de primera línea y alarga la diástole.', '', 'El diltiazem es un calcioantagonista no dihidropiridínico que baja la frecuencia; en insuficiencia aórtica se prefiere una dihidropiridina.'], ref: 'ACC/AHA 2020 · ESC/EACTS 2025' },
    { topic: 'aortica', subj: 'cardio', id: 'aor-22', dif: 2, stem: 'Mujer de 76 años, hipertensa y asintomática, a quien en una revisión se le ausculta un soplo sistólico suave 2/6 en el foco aórtico, que no se irradia a carótidas. Pulso carotídeo de amplitud y ascenso normales, S2 normal. Ecocardiograma: valvas aórticas engrosadas con calcificación leve y apertura conservada, velocidad pico 1.8 m/s, gradiente medio 6 mmHg, área valvular 2.8 cm², FEVI 64 %. ¿Cómo interpretas el ecocardiograma?', opts: ['Esclerosis aórtica sin obstrucción al flujo', 'Estenosis aórtica leve por calcificación degenerativa', 'Estenosis aórtica moderada con gradiente aún bajo', 'Estenosis aórtica grave de bajo flujo y bajo gradiente', 'Seudoestenosis aórtica por disfunción del VI'], ans: 0,
      exp: 'Valvas engrosadas y calcificadas que abren bien, con velocidad pico menor de 2 m/s: es esclerosis aórtica, sin obstrucción. Explica el soplo suave, sin irradiación, con pulso y S2 normales. No se interviene, pero marca mayor riesgo cardiovascular y puede progresar a estenosis (la ACC/AHA llama leve desde 2 m/s; la ecocardiografía europea, desde 2.6 m/s).', why: ['', 'Ni con el umbral americano (2 m/s) ni con el europeo (2.6 m/s) es estenosis leve; con 1.8 m/s y área de 2.8 cm² no hay obstrucción.', 'La estenosis moderada tiene velocidad de 3 a 3.9 m/s y área de 1 a 1.5 cm²; aquí ambas están fuera de ese rango.', 'El bajo flujo y bajo gradiente exige un área de 1 cm² o menos; esta válvula abre 2.8 cm² con FEVI normal.', 'La seudoestenosis ocurre con FEVI baja y un área pequeña que crece con dobutamina; aquí la FEVI es de 64 %.'], ref: 'ACC/AHA 2020 · ESC/EACTS 2025' }
  ]
};
