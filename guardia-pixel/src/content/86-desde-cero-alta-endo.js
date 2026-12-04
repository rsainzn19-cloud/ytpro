// “Entiéndelo desde cero” · Endocrinología (alta prioridad): DM2, síndrome metabólico y dislipidemia, hipófisis no funcionante/DI/SIADH,
// cetoacidosis y estado hiperosmolar, hipertiroidismo.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una analogía por tema: llave y cerradura (dm2) · camiones en la carretera (smdl) · oficina de mando con su bodega (hipofnf) ·
// casa que quema sus muebles (cad) · fábrica que produce el acelerador del cuerpo (hipertiroidismo).
export default {
  facil: {
    dm2: { title: 'Diabetes tipo 2 desde cero', intro: 'Piensa en la insulina como la llave que deja entrar la glucosa a las células. Al terminar vas a poder confirmar el diagnóstico, explicar los síntomas y elegir el fármaco según lo que más tiene el paciente.',
      steps: [
        { h: '1. La llave y la cerradura', html: `
<p>Piensa en las células del <b>músculo</b> y de la <b>grasa</b> como casas con la <b>puerta cerrada</b>. Afuera, en la sangre, espera la <b>glucosa</b>: el combustible. Para que entre, alguien tiene que abrir la puerta con una <b>llave</b>: la <b>insulina</b>.</p>
<p>Las llaves las fabrica el páncreas, en las <b>células β</b> (beta). Cuando comes, sube la glucosa y la célula β suelta más llaves.</p>
<p>En la <b>diabetes tipo 2 (DM2)</b> fallan dos cosas:</p>
<ul><li>las <b>cerraduras están duras</b>: la llave entra pero cuesta abrir. Es la <b>resistencia a la insulina</b>, muy ligada a la grasa del abdomen;</li>
<li>el <b>cerrajero se cansa</b>: la célula β fabrica cada vez menos llaves.</li></ul>
<p>Al principio el cerrajero compensa haciendo llaves de más y la glucosa sigue normal. La diabetes aparece cuando <b>ya no alcanza</b>: la glucosa se queda afuera, en la sangre.</p>`,
          check: { q: 'Una persona tiene resistencia a la insulina desde hace 10 años, pero su glucosa sigue normal. ¿Cómo es posible?', opts: ['Su páncreas fabrica más insulina y compensa', 'La resistencia sola nunca sube la glucosa', 'Su hígado dejó de producir glucosa'], a: 0, why: 'Mientras la célula β fabrica llaves de más, las cerraduras duras se abren a la fuerza. La DM2 empieza cuando la célula β ya no puede compensar.' } },
        { h: '2. Qué se rompe y por qué empeora con los años', html: `
<p>La <b>grasa abdominal</b> (la que rodea los órganos) suelta ácidos grasos y sustancias inflamatorias que endurecen las cerraduras del <b>músculo</b>, el <b>hígado</b> y la propia grasa.</p>
<p>Además, otros órganos echan glucosa de más a la sangre:</p>
<ul><li>El <b>hígado</b> guarda glucosa. La insulina le dice “ya no saques”. Si no la oye, <b>sigue sacando glucosa</b> aunque sobre; por eso sube la glucosa en <b>ayuno</b>.</li>
<li>El páncreas suelta <b>glucagón</b>, la orden contraria (“saca glucosa”), y sin freno lo suelta de más.</li>
<li>El <b>riñón</b> recupera de más la glucosa que filtra (con un transportador llamado <b>SGLT2</b>) y la regresa a la sangre.</li></ul>
<p>Y el cerrajero se cansa más cada año: el exceso de glucosa y de grasa lo sigue dañando (<b>glucotoxicidad</b>). Por eso casi todos necesitan <b>más fármacos con el tiempo</b>, y no siempre es porque el paciente “no se cuida”.</p>`,
          check: { q: 'Paciente con DM2 controlada con un solo fármaco durante 6 años. Ahora su glucosa sube aunque toma todo bien. ¿Qué lo explica mejor?', opts: ['Su cuerpo se acostumbró al fármaco', 'Se convirtió en una diabetes tipo 1', 'Su célula β sigue perdiendo fuerza'], a: 2, why: 'La DM2 es progresiva: la célula β pierde función año con año. Necesitar más tratamiento es lo esperado y no demuestra falta de apego. Los fármacos no pierden efecto por costumbre, y la DM2 no se vuelve tipo 1.' } },
        { h: '3. Qué le pasa al paciente', html: `
<p>Al principio la glucosa sube poco y <b>no duele nada</b>: la mayoría no tiene síntomas y se descubre en un análisis. Por eso se busca a <b>todos desde los 35 años</b> (antes si hay sobrepeso y otro factor de riesgo).</p>
<p>Cuando la glucosa sube mucho, el riñón ya no alcanza a recuperarla y se escapa a la orina. La glucosa <b>jala agua</b> con ella:</p>
<ul><li>orina mucho (<b>poliuria</b>) y por eso tiene mucha sed (<b>polidipsia</b>);</li>
<li>pierde calorías en la orina y sus células no reciben combustible: <b>baja de peso</b> aunque coma.</li></ul>
<p>Con los años, el exceso de glucosa daña los vasos. Los <b>pequeños</b>: ojo (<b>retinopatía</b>), riñón (<b>nefropatía</b>) y nervios (<b>neuropatía</b>: pies dormidos que no sienten heridas). Los <b>grandes</b>: infarto y EVC. Por eso cada año se revisan el fondo de ojo, la albúmina en orina y los pies.</p>`,
          check: { q: 'Hombre de 45 años con glucosa de 320 mg/dL dice que se levanta varias veces a orinar. ¿Por qué orina tanto?', opts: ['La insulina le hace orinar más', 'La glucosa en la orina arrastra agua', 'El riñón dañado ya no concentra'], a: 1, why: 'Arriba de cierto nivel el riñón no recupera toda la glucosa; la que se va a la orina se lleva agua. De ahí vienen la sed y la deshidratación.' } },
        { h: '4. Cómo se confirma el diagnóstico', html: `
<p>Es diabetes con <b>una</b> de estas cifras:</p>
<ul><li><b>A1c ≥6.5%</b>. La A1c es el porcentaje de hemoglobina que tiene glucosa pegada: refleja el promedio de los últimos <b>2 a 3 meses</b>, porque la glucosa se queda pegada al eritrocito mientras vive.</li>
<li>Glucosa en <b>ayuno ≥126</b> mg/dL.</li>
<li>Glucosa <b>2 horas</b> después de tomar 75 g de glucosa (curva de tolerancia) <b>≥200</b>.</li>
<li>Glucosa al azar <b>≥200 con síntomas</b> clásicos (sed, poliuria, baja de peso).</li></ul>
<p>Si <b>no hay síntomas</b>, una sola cifra no basta: necesitas <b>dos resultados anormales</b> (dos pruebas distintas, o la misma repetida).</p>
<p>Entre lo normal y la diabetes está la <b>prediabetes</b>: A1c de 5.7 a 6.4% o ayuno de 100 a 125.</p>
<p class="small muted">Si cambia la vida del eritrocito (anemia, hemólisis, transfusión, embarazo, hemodiálisis), la A1c engaña: usa la glucosa.</p>`,
          check: { q: 'Mujer de 50 años sin síntomas con A1c de 6.8% en un chequeo. ¿Qué haces?', opts: ['Confirmas con una segunda prueba', 'Inicias metformina hoy mismo', 'Le dices que tiene prediabetes'], a: 0, why: 'Sin síntomas, una cifra aislada no diagnostica: hace falta otro resultado anormal. Y 6.8% ya está arriba del rango de prediabetes.' } },
        { h: '5. Los fármacos: cada uno arregla una pieza', html: `
<ul><li><b>Metformina</b>: <b>frena al hígado</b> para que saque menos glucosa. Barata y <b>no da hipoglucemia</b>. Da diarrea al inicio y, con los años, falta de <b>vitamina B12</b>.</li>
<li><b>iSGLT2</b> (terminan en <b>-flozina</b>): abren el <b>desagüe del riñón</b> y la glucosa sobrante se va por la orina. Protegen <b>corazón y riñón</b>.</li>
<li><b>arGLP-1</b> (terminan en <b>-glutida</b>): imitan una hormona del intestino (el GLP-1) que avisa “ya comiste”. Sueltan insulina solo si hay glucosa, frenan el glucagón y quitan el hambre: bajan mucho de <b>peso</b> y reducen infartos y EVC.</li>
<li><b>Sulfonilureas</b> (glibenclamida): <b>exprimen al cerrajero</b> para que suelte llaves aunque la glucosa ya esté normal. Por eso dan <b>hipoglucemia</b> y suben de peso.</li>
<li><b>Pioglitazona</b>: <b>ablanda las cerraduras</b> (menos resistencia), pero <b>retiene líquido</b>.</li>
<li><b>iDPP-4</b> (terminan en <b>-gliptina</b>): hacen que el GLP-1 propio dure más. Efecto modesto.</li>
<li><b>Insulina</b>: llaves traídas de fuera. Es la más potente y no tiene dosis máxima.</li></ul>`,
          check: { q: 'Señor de 78 años que toma glibenclamida llega confundido y sudoroso de madrugada. ¿Qué le pasa?', opts: ['Glucosa muy alta por falta de insulina', 'Efecto de la metformina sobre la B12', 'Glucosa baja: soltó insulina de más'], a: 2, why: 'La sulfonilurea obliga a la célula β a soltar insulina aun con glucosa normal, y en ancianos o con riñón enfermo dura horas. Se cambia por un fármaco que no dé hipoglucemia.' } },
        { h: '6. Cómo eliges: primero mira qué más tiene', html: `
<p>La meta para la mayoría es <b>A1c menor de 7%</b> (más flexible, <b>menor de 8%</b>, en adultos mayores con varias enfermedades o con hipoglucemias graves). Pero la primera pregunta no es la A1c, sino <b>qué otra enfermedad tiene</b>:</p>
<ul><li><b>Insuficiencia cardiaca</b> → <b>iSGLT2</b>.</li>
<li><b>Enfermedad renal crónica</b> (filtrado bajo o albúmina en orina) → <b>iSGLT2</b>; si no se puede, arGLP-1.</li>
<li><b>Infarto, EVC</b> o enfermedad arterial → <b>arGLP-1 o iSGLT2</b>, cualquiera.</li>
<li><b>Obesidad</b> → semaglutida (un arGLP-1) o tirzepatida (pariente aún más potente).</li>
<li>Nada de eso → <b>metformina</b> + dieta y ejercicio.</li></ul>
<p>Estos se agregan <b>aunque la A1c ya esté en meta</b>: protegen el órgano. Y si el cerrajero está agotado (<b>baja de peso, cetonas</b>, <b>A1c mayor de 10%</b> o glucosa ≥300 con síntomas), empiezas con <b>insulina</b>.</p>
<p class="small muted">Truco: FLOZINA = <b>F</b>alla y <b>F</b>iltrado · GLUTIDA = <b>G</b>rasa en la arteria y <b>G</b>ordura.</p>`,
          check: { q: 'Paciente con DM2 que toma metformina, A1c de 6.8% y un infarto hace 3 meses. ¿Qué haces?', opts: ['Nada más: ya está en meta', 'Agregas un arGLP-1 o un iSGLT2', 'Agregas una sulfonilurea'], a: 1, why: 'Después de un infarto se agrega un fármaco que reduce eventos cardiovasculares, sin importar la A1c. La sulfonilurea baja la glucosa pero no protege el corazón.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Diagnóstico: <b>A1c ≥6.5%</b>, ayuno <b>≥126</b>, curva a las 2 h <b>≥200</b>, o al azar <b>≥200 con síntomas</b>. Sin síntomas, <b>confirma con una segunda prueba</b>.</li>
<li>Sin otras enfermedades: <b>metformina</b> + estilo de vida. Meta general: <b>A1c menor de 7%</b>.</li>
<li>DM2 + <b>IC o ERC</b> → <b>iSGLT2</b>; DM2 + <b>infarto o EVC</b> → arGLP-1 o iSGLT2, aunque la A1c esté en meta.</li>
<li>A1c mayor de 10% o baja de peso con cetosis → <b>insulina</b> desde el inicio.</li>
<li>Años de metformina + neuropatía + anemia macrocítica → falta de <b>B12</b>.</li></ul>
<p><b>Trampas clásicas</b>: en la IC, la <b>pioglitazona</b> (retiene líquido) y la <b>saxagliptina</b> (un iDPP-4) la empeoran. Y quien toma una flozina puede hacer <b>cetoacidosis con glucosa casi normal</b>.</p>`,
          check: { q: 'Mujer con DM2 e insuficiencia cardiaca con disnea al caminar. ¿Qué fármaco debes evitar?', opts: ['Empagliflozina', 'Metformina', 'Pioglitazona'], a: 2, why: 'La pioglitazona retiene líquido y descompensa la falla. La empagliflozina es justo la indicada en IC.' } }
      ] },

    smdl: { title: 'Síndrome metabólico y dislipidemia desde cero', intro: 'Piensa en la grasa de la sangre como camiones que circulan por una carretera. Al terminar vas a poder contar los criterios de síndrome metabólico, poner la meta de LDL según el riesgo y saber qué fármaco sigue si no llega.',
      steps: [
        { h: '1. Camiones de grasa en la carretera', html: `
<p>La grasa no se disuelve en la sangre, igual que el aceite no se mezcla con el agua. Por eso viaja en <b>camiones</b>: las <b>lipoproteínas</b>. Las arterias son la <b>carretera</b>.</p>
<ul><li><b>LDL</b>: el camión que <b>reparte colesterol</b> a los tejidos. Si hay demasiados, se meten en la <b>pared de la arteria</b> y forman placa (aterosclerosis). Es el “colesterol malo” y el blanco del tratamiento.</li>
<li><b>HDL</b>: el camión de <b>regreso</b>: recoge el colesterol que sobra y lo lleva al hígado.</li>
<li><b>VLDL</b>: lleva los <b>triglicéridos</b> (TG) que fabrica el hígado. Los <b>quilomicrones</b> llevan los de la comida.</li></ul>
<p>El <b>hígado</b> es la central: fabrica camiones y también los saca de la carretera con unas <b>puertas</b>, los <b>receptores de LDL</b>. Casi todo el tema es cuántos camiones LDL hay en la carretera y cómo sacarlos.</p>`,
          check: { q: 'Una persona nace con muy pocos receptores de LDL en el hígado. ¿Qué le pasa?', opts: ['Se acumulan los LDL en su sangre', 'Le sube el HDL para compensar', 'Le bajan los triglicéridos'], a: 0, why: 'Sin suficientes puertas, el hígado no retira los camiones LDL: se quedan en la carretera y se meten a la pared arterial. Es la hipercolesterolemia familiar.' } },
        { h: '2. El síndrome metabólico: todo empieza en la panza', html: `
<p>El <b>síndrome metabólico</b> son 5 alteraciones que viajan juntas porque tienen la <b>misma raíz</b>: la <b>grasa visceral</b> (la de dentro del abdomen) y la <b>resistencia a la insulina</b> que provoca.</p>
<ul><li>La grasa visceral manda muchos <b>ácidos grasos</b> al hígado. El hígado los empaca y saca <b>más camiones VLDL</b>: suben los <b>triglicéridos</b> (y aparece hígado graso).</li>
<li>Con tanto VLDL, los camiones intercambian carga: el <b>HDL</b> se llena de TG y se destruye rápido (<b>HDL bajo</b>), y el LDL queda <b>pequeño y denso</b>, que se mete más fácil a la pared.</li>
<li>La misma resistencia a la insulina hace que el riñón <b>retenga sodio</b> (sube la presión) y <b>sube la glucosa</b>.</li></ul>
<p>Por eso el paciente típico tiene panza, TG altos, HDL bajo, presión alta y glucosa limítrofe al mismo tiempo. Duplica el riesgo de infarto y multiplica unas <b>5 veces</b> el de diabetes tipo 2.</p>`,
          check: { q: 'Hombre de 50 años con cintura de 104 cm. ¿Qué alteración de lípidos esperas por su grasa abdominal?', opts: ['LDL alto con HDL alto', 'TG altos con HDL bajo', 'TG bajos con HDL alto'], a: 1, why: 'La grasa visceral inunda el hígado de ácidos grasos: sale más VLDL (TG altos) y el HDL se carga de TG y se destruye rápido.' } },
        { h: '3. Cómo se diagnostica: cuenta hasta 3', html: `
<p>Es síndrome metabólico con <b>3 de estos 5</b> criterios (también cuenta si ya recibe tratamiento para ese criterio):</p>
<ul><li><b>Cintura</b> grande. En Latinoamérica (IDF): <b>≥90 cm</b> en hombres y <b>≥80 cm</b> en mujeres (el ATP III usa 102 y 88).</li>
<li><b>Triglicéridos ≥150</b> mg/dL.</li>
<li><b>HDL bajo</b>: menor de <b>40</b> en hombres y menor de <b>50</b> en mujeres.</li>
<li><b>Presión ≥130/85</b>.</li>
<li><b>Glucosa en ayuno ≥100</b>.</li></ul>
<p>Ya no es obligatorio que la cintura esté alta: cualquier combinación de 3 cuenta.</p>
<p>Tratamiento de base: bajar <b>7 a 10% del peso</b>, <b>150 minutos</b> de ejercicio aeróbico a la semana, dieta mediterránea, y tratar cada componente. Quitar grasa visceral ataca la raíz de los 5.</p>`,
          check: { q: 'Mujer con cintura de 84 cm, HDL de 46, TG de 130, presión de 124/80 y glucosa de 92. ¿Tiene síndrome metabólico?', opts: ['Sí: cintura y HDL bastan en mujeres', 'Sí: con HDL bajo ya es diagnóstico', 'No: solo cumple 2 de los 5 criterios'], a: 2, why: 'Cumple la cintura (≥80) y el HDL (en mujeres cuenta si es menor de 50), pero hacen falta 3. TG, presión y glucosa están normales.' } },
        { h: '4. Cuánto LDL es demasiado: depende del riesgo', html: `
<p>No hay un LDL “normal” para todos. La meta depende de <b>qué tan cerca está el paciente de un infarto</b> (guías europeas ESC/EAS):</p>
<ul><li><b>Muy alto riesgo</b>: ya tuvo infarto, EVC o tiene placa demostrada; diabetes con daño a órgano; ERC con filtrado menor de 30 → <b>LDL menor de 55</b> <b>y</b> bajarlo al menos <b>50%</b>.</li>
<li><b>Alto riesgo</b>: un factor muy elevado (LDL mayor de 190, PA ≥180/110), ERC con filtrado de 30 a 59, diabetes de 10 años o más sin daño a órgano → <b>menor de 70</b> y bajar 50%.</li>
<li><b>Moderado</b> → <b>menor de 100</b>. <b>Bajo</b> → menor de 116.</li></ul>
<p>Con <b>TG altos</b> el LDL calculado engaña: no cuenta todos los camiones peligrosos. Usa el <b>colesterol no-HDL</b> (total menos HDL); su meta es la del LDL <b>+ 30</b>.</p>`,
          check: { q: 'Hombre con infarto previo bajó su LDL de 160 a 60 con atorvastatina 80 mg. ¿Está en meta?', opts: ['Sí: bajó más de la mitad', 'No: sigue arriba de 55', 'Sí: ya está debajo de 70'], a: 1, why: 'En muy alto riesgo se piden las dos cosas: bajar 50% y quedar debajo de 55. Bajó 62%, pero 60 sigue arriba de 55: le falta un escalón.' } },
        { h: '5. Cómo sacar camiones LDL: la escalera', html: `
<ul><li><b>1. Estatina</b> de alta intensidad (atorvastatina 40–80 mg, rosuvastatina 20–40 mg). Frena la fábrica de colesterol del hígado (la enzima HMG-CoA reductasa). El hígado se queda corto de colesterol y <b>abre más puertas</b> (receptores de LDL) para jalar camiones de la sangre. Baja el LDL <b>50% o más</b>.</li>
<li><b>2. Ezetimiba</b>, si a las <b>4–6 semanas</b> no llega a la meta: cierra la <b>entrada del intestino</b> por donde se absorbe el colesterol. Baja otro 20–25%.</li>
<li><b>3. iPCSK9</b> (evolocumab, alirocumab, inclisirán), si aún no llega. La PCSK9 es una proteína que <b>destruye las puertas</b>; al bloquearla, las puertas se reciclan y siguen jalando LDL.</li></ul>
<p>El efecto adverso más común de la estatina es el <b>dolor muscular</b>. El riesgo de dañar el músculo sube con <b>gemfibrozilo</b>, macrólidos y azoles.</p>`,
          check: { q: 'Paciente con LDL fuera de meta tras 6 semanas de atorvastatina 80 mg. ¿Siguiente paso?', opts: ['Agregar ezetimiba', 'Cambiar a simvastatina', 'Agregar gemfibrozilo'], a: 0, why: 'Si la estatina a dosis máxima no basta, el siguiente escalón es la ezetimiba y después un iPCSK9. El gemfibrozilo es para TG y, con estatina, puede causar rabdomiólisis.' } },
        { h: '6. Cuando el problema son los triglicéridos', html: `
<p>Si se acumulan los camiones de triglicéridos (VLDL y quilomicrones), la sangre se ve “lechosa”. Con <b>TG muy altos</b> (≥500 mg/dL, y sobre todo arriba de 880–1 000) el peligro inmediato no es el infarto: es la <b>pancreatitis aguda</b>.</p>
<p>Pistas en el paciente: <b>xantomas eruptivos</b> (granitos amarillos en glúteos y codos), <b>lipemia retinalis</b> (vasos de la retina blanquecinos) y dolor abdominal.</p>
<p>Busca causas secundarias: <b>alcohol</b>, diabetes descontrolada, obesidad, hipotiroidismo, embarazo y fármacos (estrógenos, esteroides, tiazidas).</p>
<p>Aquí la escalera es otra: dieta <b>muy baja en grasa</b>, <b>cero alcohol</b>, controlar la glucosa y <b>fenofibrato</b>. Si hace falta un fibrato junto con estatina, que sea fenofibrato, nunca gemfibrozilo.</p>
<p>Con TG moderados (150 a 499) lo primero sigue siendo el LDL con estatina.</p>`,
          check: { q: 'Hombre que bebe a diario, con xantomas eruptivos y TG de 1 400 mg/dL. ¿Qué buscas prevenir primero?', opts: ['Un infarto en los próximos años', 'Una rabdomiólisis por estatina', 'Una pancreatitis aguda por los TG'], a: 2, why: 'Con TG así de altos el riesgo inmediato es la pancreatitis. Por eso van primero cero alcohol, dieta muy baja en grasa, control de glucosa y fenofibrato.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Síndrome metabólico = <b>3 de 5</b>: cintura, TG ≥150, HDL menor de 40 (hombre) o de 50 (mujer), PA ≥130/85, glucosa ≥100.</li>
<li>Muy alto riesgo (infarto o EVC previo): LDL <b>menor de 55 y bajarlo ≥50%</b>.</li>
<li>Escalera del LDL: <b>estatina de alta intensidad → ezetimiba → iPCSK9</b>, revisando a las 4–6 semanas.</li>
<li>TG altos con LDL en meta: calcula el <b>no-HDL</b> (meta = LDL + 30). TG muy altos: <b>fenofibrato</b> y cero alcohol.</li>
<li>LDL ≥190 + xantomas en el tendón de Aquiles + padre con infarto joven → <b>hipercolesterolemia familiar</b>: estatina alta + ezetimiba y estudiar a la familia.</li></ul>
<p><b>Trampas clásicas</b>: estatina + <b>gemfibrozilo</b> + orina oscura = <b>rabdomiólisis</b>. Y LDL alto con cansancio, estreñimiento y piel seca: pide <b>TSH</b> antes de la estatina.</p>`,
          check: { q: 'Mujer con LDL de 210, cansancio, estreñimiento y piel seca. ¿Qué pides antes de tratar?', opts: ['CK', 'TSH', 'Lipasa'], a: 1, why: 'El hipotiroidismo sube el LDL porque el hígado abre menos puertas, y sin tratar aumenta el daño muscular por estatina. Si lo tratas, el LDL baja y quizá no necesites estatina.' } }
      ] },

    hipofnf: { title: 'Hipófisis no funcionante, diabetes insípida y SIADH desde cero', intro: 'Piensa en la hipófisis como la oficina de mando de una empresa, con una bodega donde guarda la orden de ahorrar agua. Al terminar vas a poder reconocer el tumor que aplasta la oficina, el hipopituitarismo, la diabetes insípida y el SIADH, y saber qué hacer en cada uno.',
      steps: [
        { h: '1. La oficina de mando y su bodega', html: `
<p>Piensa en la <b>hipófisis</b> como la <b>oficina de mando</b> de una empresa. Es del tamaño de un garbanzo y vive en un cuarto de hueso muy chico, la <b>silla turca</b>, justo debajo del <b>cruce de los nervios ópticos</b> (el quiasma).</p>
<ul><li>La parte <b>anterior</b> es el <b>jefe</b>: manda órdenes a las sucursales. TSH a la tiroides, ACTH a la suprarrenal (cortisol), LH y FSH a ovarios y testículos, GH para crecer y prolactina para la leche. Al jefe lo dirige el hipotálamo, que además <b>frena la prolactina</b> con dopamina que baja por el <b>tallo</b>.</li>
<li>La parte <b>posterior</b> es una <b>bodega</b>: guarda la <b>ADH</b> (hormona antidiurética) que fabrica el hipotálamo, la orden que le dice al riñón “<b>ahorra agua</b>”.</li></ul>
<p>El tema son 3 problemas: un <b>intruso</b> que aplasta la oficina, la oficina que <b>deja de mandar</b>, y la orden del agua que <b>falta</b> (diabetes insípida) o <b>sobra</b> (SIADH).</p>`,
          check: { q: 'Si se dobla el tallo que une el hipotálamo con la hipófisis, ¿qué hormona sube?', opts: ['ACTH', 'TSH', 'Prolactina'], a: 2, why: 'La prolactina es la única que el hipotálamo frena (con dopamina). Sin tallo se pierde el freno y sube; las demás bajan porque no les llega la orden.' } },
        { h: '2. El intruso que no manda nada', html: `
<p>El <b>adenoma no funcionante</b> es el tumor grande (macroadenoma, de 1 cm o más) más común de la hipófisis. No fabrica hormonas: hace daño <b>por espacio</b>, como un intruso que crece en un cuarto chico.</p>
<ul><li>Empuja hacia arriba y aplasta el <b>quiasma</b>, donde se cruzan las fibras que ven hacia los lados: pierde la visión lateral de los dos ojos (<b>hemianopsia bitemporal</b>).</li>
<li>Estira las paredes: <b>cefalea</b>. Si invade los lados (seno cavernoso): visión doble.</li>
<li>Aplasta a los empleados: <b>hipopituitarismo</b>.</li>
<li>Dobla el tallo y se pierde el freno: la <b>prolactina sube un poco</b> (menor de 100–150). Es el <b>efecto tallo</b>, no un prolactinoma.</li></ul>
<p>Se estudia con <b>resonancia con gadolinio</b>, perfil hormonal completo y <b>campimetría</b>. Si afecta la visión o crece: <b>cirugía transesfenoidal</b> (por la nariz). La cabergolina no lo encoge.</p>`,
          check: { q: 'Hombre de 55 años con cefalea, hemianopsia bitemporal, macroadenoma de 3 cm y prolactina de 60. ¿Tratamiento?', opts: ['Cirugía transesfenoidal', 'Cabergolina por vía oral', 'Vigilar con resonancia'], a: 0, why: 'Un tumor tan grande con prolactina apenas alta es no funcionante con efecto tallo: la cabergolina no lo encoge. Como ya toca la visión, va a cirugía.' } },
        { h: '3. Cuando la oficina deja de mandar: hipopituitarismo', html: `
<p>Da síntomas cuando se pierde el <b>75%</b> de la glándula. Causa más común: el <b>macroadenoma</b>. Otras: cirugía o radiación, <b>Sheehan</b> (la hipófisis se infarta por una hemorragia del parto: la mamá no puede lactar) y apoplejía (sangrado del tumor).</p>
<p>Las órdenes se pierden en este orden: <b>GH → LH/FSH → TSH → ACTH</b>. En adultos lo primero que se nota es el <b>hipogonadismo</b> (sin regla, sin libido).</p>
<p>En el laboratorio, la sucursal produce poco (T4 o cortisol bajos) y el jefe <b>no grita</b>: su hormona sale baja o “normal”. Por eso en el hipotiroidismo de origen hipofisario <b>la TSH no sirve</b>: se sigue con la T4 libre.</p>
<p>Al faltar ACTH hay cansancio, presión baja e hiponatremia, pero <b>sin piel oscura ni potasio alto</b>: la aldosterona no depende del jefe.</p>
<p>Al reponer, primero el <b>cortisol (hidrocortisona)</b> y después la <b>levotiroxina</b>. Al revés provocas una <b>crisis suprarrenal</b>.</p>`,
          check: { q: 'Mujer con macroadenoma, T4 libre baja y cortisol bajo. ¿Qué inicias primero?', opts: ['Levotiroxina', 'Hidrocortisona', 'Estrógenos'], a: 1, why: 'La levotiroxina acelera el metabolismo y gasta más cortisol; si no lo hay, precipita una crisis suprarrenal. Primero se cubre el cortisol.' } },
        { h: '4. Falta la orden de ahorrar agua: diabetes insípida', html: `
<p>La <b>ADH</b> le pone al riñón canales para recuperar agua (acuaporinas). Se suelta cuando la sangre se concentra.</p>
<p>En la <b>diabetes insípida</b> (DI) el riñón no recupera agua: orina <b>mucha</b> (más de 3 L al día) y <b>muy diluida</b>, con mucha sed. Si no puede beber: <b>sodio alto</b>.</p>
<ul><li><b>Central</b>: la bodega <b>no manda la orden</b> (cirugía de hipófisis, trauma, tumores).</li>
<li><b>Nefrogénica</b>: la orden llega pero el riñón <b>no la oye</b>. En adultos la causa más común es el <b>litio</b>; también calcio alto o potasio bajo.</li></ul>
<p>Se estudia en 2 tiempos. Primero <b>quitas el agua</b> unas horas: si la orina se concentra, no es DI sino <b>polidipsia primaria</b> (toma tanta agua que orina diluido; su sodio está normal o bajo). Si sigue diluida, das <b>desmopresina</b> (ADH de farmacia): si ahora se concentra (sube más de 50%), faltaba la orden: <b>central</b>. Si no cambia: <b>nefrogénica</b>.</p>
<p>Tratamiento: central → <b>desmopresina</b>; nefrogénica → quitar la causa y <b>tiazida</b> (+ amilorida si es por litio).</p>`,
          check: { q: 'Paciente que toma litio orina 6 L al día y tiene sodio de 148. Con desmopresina la orina no se concentra. ¿Qué tiene?', opts: ['DI central por daño a la hipófisis', 'Polidipsia primaria por su psiquiatría', 'DI nefrogénica: el riñón no oye la ADH'], a: 2, why: 'El sodio alto descarta la polidipsia primaria, y que la desmopresina no funcione dice que el riñón no responde: es el litio. Se trata con tiazida y amilorida.' } },
        { h: '5. La orden no se apaga: SIADH', html: `
<p>En el <b>SIADH</b> (secreción inapropiada de ADH) la orden “ahorra agua” sale <b>sin parar</b>, aunque la sangre ya esté diluida. El riñón guarda agua de más: el sodio se <b>diluye</b> (<b>hiponatremia</b>) y la orina sale <b>concentrada</b>.</p>
<p>No hay edema ni deshidratación (<b>euvolemia</b>): el riñón tira por la orina el sodio que sobra (<b>Na urinario mayor de 30</b>).</p>
<p>Causas: cerebro (EVC, meningitis, trauma), pulmón (neumonía), <b>cáncer de pulmón de células pequeñas</b>, fármacos (ISRS, carbamazepina), dolor, náusea y posoperatorio.</p>
<p>Antes de decir SIADH descarta <b>hipotiroidismo</b> e <b>insuficiencia suprarrenal</b>: dan el mismo laboratorio.</p>
<p>Tratamiento: leve → <b>restricción de agua</b> y tratar la causa. Con <b>convulsiones o coma</b> → bolo de <b>salina al 3%</b>. Sube el sodio <b>máximo 8–10 mEq/L en 24 h</b>: si vas más rápido, días después se dañan las neuronas (<b>desmielinización osmótica</b>).</p>`,
          check: { q: 'Fumador con masa pulmonar central, sodio de 118 y convulsiones. ¿Qué haces primero?', opts: ['Bolo de salina al 3%', 'Restricción de agua', 'Salina normal al 0.9%'], a: 0, why: 'Con convulsiones el cerebro se está hinchando: hay que subir el sodio 4–6 mEq/L rápido con salina hipertónica. La restricción tarda días y la salina normal puede bajar más el sodio en el SIADH.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Macroadenoma + prolactina menor de 150 + hemianopsia bitemporal → no funcionante con <b>efecto tallo</b> → <b>cirugía</b>, no cabergolina.</li>
<li>Puérpera con hemorragia que no puede lactar → <b>Sheehan</b>. Al reponer: <b>hidrocortisona antes que levotiroxina</b>.</li>
<li>Diabetes insípida: con desmopresina <b>se concentra la orina</b> = central; <b>no se concentra</b> = nefrogénica (litio → tiazida + amilorida).</li>
<li>SIADH: sodio bajo, orina concentrada, Na urinario alto y euvolemia. Con convulsiones → <b>salina al 3%</b>. Límite: <b>8–10 mEq/L en 24 h</b>.</li>
<li>Tras cirugía de hipófisis: días 1–2 <b>DI</b>; días 6–10 <b>SIADH</b> (las neuronas dañadas sueltan la ADH guardada); después puede quedar DI permanente.</li></ul>
<p><b>Trampa clásica</b>: hiponatremia euvolémica con orina concentrada no es SIADH hasta descartar <b>hipotiroidismo e insuficiencia suprarrenal</b>.</p>`,
          check: { q: 'Día 2 después de cirugía de hipófisis: orina 5 L al día y sodio de 150. ¿Qué das?', opts: ['Restricción de agua', 'Desmopresina', 'Salina al 3%'], a: 1, why: 'Es la fase de diabetes insípida central: falta la orden, así que se la das con desmopresina. Restringir agua o dar salina hipertónica subiría más el sodio.' } }
      ] },

    cad: { title: 'Cetoacidosis y estado hiperosmolar desde cero', intro: 'Piensa en una casa con el tanque de gas lleno pero sin la llave para abrirlo, que empieza a quemar sus muebles. Al terminar vas a poder distinguir la cetoacidosis del estado hiperosmolar y tratar cualquiera de los dos en el orden correcto: agua, potasio, insulina y dextrosa.',
      steps: [
        { h: '1. Una casa que quema sus muebles', html: `
<p>Imagina una casa en invierno. El <b>gas</b> (la glucosa) está afuera, en el tanque, y lo que lo deja pasar es una <b>llave</b>: la <b>insulina</b>. Sin llave, la casa se enfría aunque el tanque esté lleno.</p>
<p>Desesperada, la casa empieza a <b>quemar sus muebles</b>: la <b>grasa</b> del cuerpo. Al quemarla, el hígado produce <b>humo ácido</b>: las <b>cetonas</b>. Eso es la <b>cetoacidosis diabética (CAD)</b>: falta <b>toda</b> la insulina y en <b>horas</b> la sangre se llena de ácido.</p>
<p>En el <b>estado hiperosmolar hiperglucémico (EHH)</b> queda <b>un poco</b> de llave: alcanza para no quemar muebles (casi sin cetonas), pero no para meter el gas. La glucosa se acumula durante <b>días</b> hasta cifras enormes y el cuerpo se <b>seca</b>.</p>
<p>Los dos se tratan con el mismo esqueleto: <b>agua, potasio e insulina</b>.</p>`,
          check: { q: 'Joven con diabetes tipo 1 deja de ponerse insulina 2 días. ¿Por qué se le acidifica la sangre?', opts: ['Quema grasa y produce cetonas', 'La glucosa alta es un ácido', 'El riñón retiene ácido de la orina'], a: 0, why: 'Sin insulina las células no usan la glucosa y el cuerpo quema grasa; el hígado la convierte en cetonas, que son ácidos. La glucosa por sí misma no acidifica.' } },
        { h: '2. Qué aviva el fuego y qué lo enciende', html: `
<p>Sin insulina, además, suben las hormonas del <b>estrés</b> (glucagón, cortisol, adrenalina). Todas gritan “¡saca combustible!”: el hígado suelta más glucosa y la grasa se rompe más rápido. El fuego crece.</p>
<p>La CAD es típica de la <b>diabetes tipo 1</b> (a veces es su debut), aunque también se ve en la tipo 2. El EHH es típico del <b>adulto mayor con diabetes tipo 2</b>.</p>
<p>¿Qué quita la poca insulina que había o aumenta la necesidad? Las <b>“I”</b>:</p>
<ul><li><b>Insulina</b> omitida o insuficiente: la causa número 1 de CAD.</li>
<li><b>Infección</b> (neumonía, infección urinaria): el detonante más común en general, sobre todo en el EHH.</li>
<li><b>Infarto</b>, EVC, pancreatitis, alcohol, cocaína, embarazo.</li>
<li>Fármacos: esteroides, tiazidas, antipsicóticos y las <b>flozinas</b> (iSGLT2).</li></ul>
<p>Siempre <b>busca el desencadenante</b>: si no lo apagas, la crisis regresa.</p>`,
          check: { q: 'Anciano con DM2 llega con glucosa de 900, fiebre y tos de 3 días. ¿Qué buscas además de corregir la glucosa?', opts: ['Un infarto silencioso', 'Una pancreatitis por alcohol', 'Una neumonía como detonante'], a: 2, why: 'La infección es el desencadenante más común, y fiebre con tos apuntan al pulmón. Si no la tratas, la crisis regresa aunque corrijas la glucosa.' } },
        { h: '3. Qué le pasa al paciente', html: `
<p>La glucosa altísima se escapa a la orina y <b>arrastra agua</b>, sodio, potasio, fósforo y magnesio. El paciente <b>orina mucho</b>, tiene sed y se deshidrata: mucosas secas, taquicardia, presión baja, y el riñón falla por falta de sangre.</p>
<p>En la <b>CAD</b> (el humo ácido):</p>
<ul><li><b>Náusea, vómito y dolor abdominal</b>; puede parecer un abdomen agudo.</li>
<li>Respiración <b>de Kussmaul</b>: profunda y rápida. El cuerpo saca ácido por los pulmones en forma de CO₂.</li>
<li><b>Aliento a manzana</b>: una de las cetonas es la acetona.</li></ul>
<p>En el <b>EHH</b> (la sequía lenta) domina el <b>cerebro</b>: la sangre tan concentrada le saca agua a las neuronas. Hay confusión, déficit focal, convulsiones o coma; entre más alta la osmolaridad (qué tan concentrada está la sangre), más profundo el coma. La sangre espesa también favorece las <b>trombosis</b>.</p>`,
          check: { q: 'Muchacho con glucosa de 450 respira hondo y rápido, pero satura 99%. ¿Por qué respira así?', opts: ['Tiene una neumonía escondida', 'Está sacando ácido como CO₂', 'Le falta oxígeno al cerebro'], a: 1, why: 'La respiración de Kussmaul compensa la acidosis: al tirar CO₂ baja el ácido de la sangre. No es falta de oxígeno, la saturación es normal.' } },
        { h: '4. Qué muestran los análisis', html: `
<ul><li><b>CAD</b>: glucosa <b>≥200</b> (o diabetes conocida), <b>β-hidroxibutirato ≥3</b> mmol/L (la cetona principal) y acidosis: <b>pH menor de 7.3</b> y/o bicarbonato menor de 18. La <b>brecha aniónica</b> sale alta: hay un ácido extra que no se mide en los electrolitos. Es grave si el pH es menor de 7.0.</li>
<li><b>EHH</b>: glucosa <b>≥600</b>, osmolaridad efectiva <b>mayor de 300</b> (total mayor de 320), pH ≥7.3, bicarbonato ≥15 y cetonas mínimas.</li></ul>
<p>El <b>potasio</b> engaña. Sin insulina y con acidosis, el potasio <b>sale de las células</b> a la sangre y se pierde por la orina. El laboratorio puede salir normal o alto, pero el potasio total del cuerpo está <b>muy bajo</b>.</p>
<p>El <b>sodio</b> sale bajo por dilución: la glucosa jala agua a la sangre. Para conocer el real, se corrige: suma 1.6 por cada 100 de glucosa arriba de 100.</p>
<p class="small muted">Con una flozina, en el embarazo o en ayuno puede haber CAD con glucosa menor de 250: es la <b>CAD euglucémica</b>.</p>`,
          check: { q: 'Paciente en CAD con potasio de 5.2 al llegar. ¿Cómo está el potasio total de su cuerpo?', opts: ['Bajo: el que ves salió de las células', 'Alto: hay que darle una resina', 'Normal: no hay que hacer nada'], a: 0, why: 'La falta de insulina y la acidosis sacan el potasio de las células, y la orina lo va perdiendo. Cuando la insulina lo meta de regreso, el potasio en sangre se va a desplomar.' } },
        { h: '5. El tratamiento en orden', html: `
<ul><li><b>1. Agua</b>: cristaloide (solución balanceada o salina 0.9%), <b>1 a 1.5 L la primera hora</b>. Repone el agua perdida, mejora el riñón y ya baja la glucosa.</li>
<li><b>2. Potasio</b>: la insulina mete el potasio a las células. Si está <b>menor de 3.5, no inicias insulina</b>: primero lo repones. Entre 3.5 y 5 lo agregas a cada litro; mayor de 5, solo lo vigilas.</li>
<li><b>3. Insulina</b> regular IV en infusión (<b>0.1 U/kg/h</b>): devuelve la llave, el cuerpo deja de quemar grasa y se apaga el humo.</li>
<li><b>4. Dextrosa</b> cuando la glucosa baje de <b>250</b>, <b>sin quitar la insulina</b>. La glucosa baja antes que el ácido; si quitas la insulina, el fuego vuelve. Tratas las cetonas, no la glucosa.</li></ul>
<p><b>Bicarbonato</b> solo si el pH es menor de 7.0.</p>
<p class="small muted">Truco: <b>Agua → K → Insulina → Dextrosa a 250</b>.</p>`,
          check: { q: 'CAD con potasio de 3.1 y glucosa de 500. Ya corren los líquidos. ¿Qué sigue?', opts: ['Iniciar la infusión de insulina', 'Dar bicarbonato intravenoso', 'Reponer el potasio primero'], a: 2, why: 'Con potasio menor de 3.5, la insulina lo metería a las células y lo bajaría a niveles que causan arritmias. Primero se repone hasta pasar de 3.5.' } },
        { h: '6. Cuándo termina y qué puede salir mal', html: `
<p>La CAD está <b>resuelta</b> cuando se fue el humo: <b>β-hidroxibutirato menor de 0.6</b> y <b>pH ≥7.3</b> (o bicarbonato ≥18; también sirve la brecha aniónica normal). El EHH, cuando la osmolaridad baja de 300 y el paciente despierta.</p>
<p>Para pasar a insulina subcutánea, pon la <b>basal 2 horas antes</b> de apagar la infusión. La insulina IV dura minutos: si dejas un hueco, regresa la cetosis.</p>
<p>Complicaciones del tratamiento:</p>
<ul><li><b>Hipoglucemia e hipokalemia</b>: las más comunes. Por eso la dextrosa a 250 y el potasio desde el inicio.</li>
<li><b>Edema cerebral</b>: sobre todo en <b>niños</b>, a las 4–12 horas. Da cefalea, bradicardia y deterioro. Se trata con <b>manitol</b> o salina hipertónica, y se previene bajando la glucosa y la osmolaridad sin prisa.</li>
<li>Exceso de líquido en cardiópatas y renales; trombosis en el EHH.</li></ul>`,
          check: { q: 'Niña de 9 años en tratamiento por CAD: a las 6 horas tiene cefalea, bradicardia y somnolencia. ¿Qué haces?', opts: ['Subir la insulina', 'Dar manitol IV', 'Dar bicarbonato'], a: 1, why: 'Es edema cerebral, la complicación temida en niños. El manitol saca agua del cerebro; más insulina o bicarbonato no lo resuelven.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Joven con vómito, dolor abdominal, Kussmaul, glucosa alta, pH menor de 7.3 y cetonas → <b>CAD</b>. Primer paso: <b>líquidos IV</b>.</li>
<li>Potasio <b>menor de 3.5</b> → repones potasio <b>antes</b> de la insulina.</li>
<li>Glucosa debajo de <b>250</b> con acidosis todavía → <b>dextrosa y sigue la insulina</b>.</li>
<li>Anciano con DM2, confusión, glucosa de 980, osmolaridad de 360 y pH normal → <b>EHH</b>: lo principal son los <b>líquidos</b> (le faltan 8–10 L).</li>
<li>Toma empagliflozina, vomita y tiene acidosis con glucosa de 190 → <b>CAD euglucémica</b>.</li></ul>
<p><b>Trampas clásicas</b>: un potasio normal o alto al llegar <b>no significa que sobre</b>. Y la tira de orina mide acetoacetato, no β-hidroxibutirato: puede “empeorar” justo cuando el paciente mejora.</p>`,
          check: { q: 'Paciente con CAD: glucosa de 220 y pH de 7.21. ¿Qué haces con la insulina?', opts: ['La sigues y agregas dextrosa', 'La suspendes: ya bajó la glucosa', 'La cambias a subcutánea'], a: 0, why: 'El ácido sigue ahí (pH menor de 7.3): la insulina debe seguir apagando las cetonas, y la dextrosa evita la hipoglucemia mientras tanto.' } }
      ] },

    hipertiroidismo: { title: 'Hipertiroidismo desde cero', intro: 'Piensa en la tiroides como una fábrica que produce el acelerador del cuerpo. Al terminar vas a poder saber si la fábrica produce de más o solo se está vaciando, elegir el tratamiento correcto y reconocer y tratar la tormenta tiroidea.',
      steps: [
        { h: '1. Una fábrica que produce el acelerador', html: `
<p>Piensa en la <b>tiroides</b> como una <b>fábrica</b> en el cuello. Su producto, la hormona tiroidea (<b>T4</b>, que en los tejidos se convierte en <b>T3</b>), es el <b>acelerador</b> de todas las células: corazón, intestino, nervios, calor.</p>
<p>El <b>jefe</b> es la hipófisis: manda la orden de producir, la <b>TSH</b>. Cuando ya hay suficiente hormona, el jefe <b>se calla</b> (baja la TSH).</p>
<p><b>Tirotoxicosis</b> = sobra hormona. Por eso el patrón es <b>TSH baja</b> con <b>T4 libre alta</b>. Solo hay 3 formas de que sobre:</p>
<ul><li>la fábrica <b>produce de más</b> sin que nadie se lo pida (Graves, nódulos tóxicos). Solo esto es, en sentido estricto, <b>hipertiroidismo</b>;</li>
<li>la <b>bodega se rompe</b> y se derrama la hormona ya guardada (<b>tiroiditis</b>);</li>
<li>la hormona <b>viene de fuera</b> (pastillas de levotiroxina).</li></ul>
<p>Todo el tema es saber cuál de las 3 es, porque el tratamiento cambia.</p>`,
          check: { q: 'Mujer con palpitaciones: TSH de 0.01 y T4 libre alta. ¿Qué te dice la TSH baja?', opts: ['Que la hipófisis está fallando', 'Que sobra hormona y el jefe se calló', 'Que la tiroides no está produciendo'], a: 1, why: 'Con T4 alta, una TSH baja es la respuesta normal del jefe: deja de pedir porque ya sobra. Una hipófisis que falla daría TSH baja con T4 baja.' } },
        { h: '2. Qué se descompone: un impostor o talleres sueltos', html: `
<p>La causa más común (60–80%) es la <b>enfermedad de Graves</b>, típica de <b>mujeres jóvenes</b>. El sistema inmune fabrica un anticuerpo, el <b>TRAb</b>, que se pega al receptor de TSH y lo aprieta: es un <b>impostor</b> que se hace pasar por el jefe. La fábrica trabaja <b>sin parar</b> y <b>crece pareja</b>: bocio difuso, a veces con soplo.</p>
<p>El mismo ataque inmune alcanza el tejido detrás de los ojos y la piel de las espinillas: <b>oftalmopatía</b> (ojos saltones) y <b>mixedema pretibial</b>. Estos dos solo los da Graves.</p>
<p>En personas mayores es más común que la fábrica tenga <b>talleres que trabajan solos</b>, sin esperar órdenes: el <b>bocio multinodular tóxico</b> (varios nódulos) o el <b>adenoma tóxico</b> (un solo nódulo “caliente”). No dan ojos saltones.</p>`,
          check: { q: 'Mujer de 28 años con tirotoxicosis, bocio difuso y ojos saltones. ¿Cuál es la causa?', opts: ['Bocio multinodular tóxico', 'Tiroiditis silente posparto', 'Enfermedad de Graves'], a: 2, why: 'Los ojos saltones solo los da Graves, porque el mismo anticuerpo ataca el tejido de la órbita. Además el bocio es difuso, no nodular.' } },
        { h: '3. Qué le pasa al paciente: todo va acelerado', html: `
<p>Con exceso de acelerador, cada órgano trabaja de más:</p>
<ul><li><b>Corazón</b>: palpitaciones, taquicardia, <b>fibrilación auricular</b> (FA).</li>
<li><b>Motor caliente</b>: no tolera el calor, suda, piel tibia.</li>
<li><b>Quema combustible</b>: <b>baja de peso aunque come más</b>.</li>
<li><b>Nervios</b>: temblor fino, reflejos vivos, ansiedad, insomnio.</li>
<li><b>Intestino</b>: evacuaciones frecuentes o diarrea.</li>
<li><b>Músculos</b>: debilidad de hombros y caderas.</li>
<li>Menstruación escasa y mirada fija (los párpados se retraen).</li></ul>
<p>El <b>adulto mayor</b> puede no verse acelerado: llega <b>apático</b>, con baja de peso, FA o insuficiencia cardiaca. Por eso ante una FA nueva se pide <b>TSH</b>.</p>
<p>Con los años el hueso se recambia demasiado rápido: <b>osteoporosis</b>.</p>`,
          check: { q: 'Señor de 78 años con fibrilación auricular nueva y baja de peso, sin temblor ni nervios. ¿Qué estudio explica las dos cosas?', opts: ['TSH', 'Troponina', 'Holter'], a: 0, why: 'En el anciano la tirotoxicosis puede ser apática: sin temblor ni ansiedad, solo FA y baja de peso. Una TSH suprimida explica ambas.' } },
        { h: '4. Los análisis: ¿fabrica o se derrama?', html: `
<p>Primero confirmas: <b>TSH baja</b> y <b>T4 libre alta</b>. Si la TSH está baja con T4 y T3 normales, es <b>subclínico</b>.</p>
<p>Luego buscas la causa:</p>
<ul><li><b>TRAb positivo</b> → es Graves.</li>
<li>Si no queda claro, la <b>captación de yodo</b> (gammagrama). La fábrica usa yodo como materia prima: si está <b>produciendo</b>, jala mucho; si solo <b>se derrama</b> o la hormona viene de fuera, jala poco.</li></ul>
<p><b>Captación alta</b>: difusa = <b>Graves</b>; varios nódulos calientes = <b>bocio multinodular tóxico</b>; un nódulo caliente = <b>adenoma tóxico</b>.</p>
<p><b>Captación baja</b>: <b>tiroiditis</b> (la de De Quervain duele y sigue a un catarro; la silente o posparto no duele) o <b>levotiroxina</b> tomada a escondidas. Las separa la <b>tiroglobulina</b>: alta si se rompe la glándula, <b>baja</b> si la hormona viene de pastillas.</p>`,
          check: { q: 'Mujer con tirotoxicosis, tiroides muy dolorosa después de un catarro y captación de yodo baja. ¿Qué tiene?', opts: ['Enfermedad de Graves', 'Tiroiditis de De Quervain', 'Adenoma tóxico'], a: 1, why: 'Captación baja = la glándula no está fabricando, solo derrama la hormona guardada. El dolor tras un cuadro viral es de De Quervain.' } },
        { h: '5. El tratamiento: frenar el efecto y apagar la fábrica', html: `
<ul><li><b>Betabloqueador</b> (propranolol) para casi todos los que tienen síntomas (si no hay asma): no frena la fábrica, pero bloquea el efecto del acelerador (palpitaciones, temblor).</li>
<li><b>Metimazol</b>, de elección: frena la producción. En Graves se da <b>12 a 18 meses</b>. El <b>PTU</b> puede dañar mucho el hígado: solo en el <b>primer trimestre del embarazo</b> (ahí el metimazol causa malformaciones) y en la tormenta. Los dos pueden causar <b>agranulocitosis</b> (se acaban los neutrófilos).</li>
<li><b>Yodo radiactivo</b>: la fábrica lo jala como materia prima y se destruye por dentro. De elección en <b>nódulos tóxicos</b> y en Graves que recae. Deja <b>hipotiroidismo</b>, está <b>prohibido en el embarazo</b> y <b>empeora los ojos</b> de Graves.</li>
<li><b>Cirugía</b>: bocio grande que aprieta, nódulo sospechoso, oftalmopatía grave. Riesgos: <b>calcio bajo</b> (paratiroides) y <b>ronquera</b> (nervio laríngeo).</li></ul>
<p>En la <b>tiroiditis</b> no sirve frenar la fábrica, porque no está produciendo: solo betabloqueador (y antiinflamatorio en De Quervain).</p>`,
          check: { q: 'Paciente con Graves que toma metimazol hace 6 semanas llega con fiebre y dolor de garganta. ¿Qué haces?', opts: ['Das amoxicilina y sigues igual', 'Bajas la dosis del metimazol', 'Suspendes y pides biometría'], a: 2, why: 'Fiebre con dolor de garganta en quien toma un antitiroideo es agranulocitosis hasta demostrar lo contrario: se suspende el fármaco y se cuentan los neutrófilos.' } },
        { h: '6. La tormenta tiroidea: la fábrica fuera de control', html: `
<p>La <b>tormenta tiroidea</b> aparece en alguien con tirotoxicosis después de un <b>detonante</b>: cirugía, infección, parto, yodo o dejar el antitiroideo. Mata si no se trata.</p>
<p>Todo se acelera al extremo: <b>fiebre alta</b>, taquicardia o FA, <b>insuficiencia cardiaca</b>, vómito y diarrea, ictericia, y el cerebro se altera: <b>delirio</b> o coma.</p>
<p>Se trata en terapia intensiva con las <b>4 P</b>; cada una ataca una parte:</p>
<ul><li><b>P</b>ropranolol: frena el efecto en el corazón y la conversión de T4 a T3.</li>
<li><b>P</b>TU: frena la producción y también la conversión.</li>
<li><b>P</b>otasio yoduro (Lugol): cierra la salida de hormona. Va <b>1 hora después</b> del PTU: si llega antes, le regalas materia prima a una fábrica que aún no está frenada.</li>
<li><b>P</b>rednisona o hidrocortisona: frena la conversión y apoya a la suprarrenal.</li></ul>
<p>Además: bajar la fiebre con <b>paracetamol</b> (no aspirina: suelta más hormona libre), líquidos y tratar el detonante.</p>`,
          check: { q: 'Paciente con Graves en tormenta tiroidea; ya recibió propranolol. ¿En qué orden das el PTU y el Lugol?', opts: ['PTU primero y Lugol una hora después', 'Lugol primero y PTU una hora después', 'Lugol y PTU al mismo tiempo'], a: 0, why: 'El antitiroideo debe frenar la fabricación antes de que llegue el yodo; si el yodo llega primero, la glándula lo usa para hacer todavía más hormona.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>TSH <b>baja</b> + T4 libre <b>alta</b> = tirotoxicosis. <b>TRAb</b> positivo = Graves; si no es claro, <b>captación de yodo</b>.</li>
<li>Mujer joven con bocio difuso y exoftalmos → <b>Graves</b> → <b>metimazol + betabloqueador</b>.</li>
<li>Embarazada en el <b>primer trimestre</b> → <b>PTU</b>.</li>
<li>Tiroides dolorosa con captación baja → <b>De Quervain</b> → betabloqueador + antiinflamatorio. Captación baja con <b>tiroglobulina baja</b> → levotiroxina a escondidas.</li>
<li>Fiebre de 40, FA y delirio después de una cirugía en Graves → <b>tormenta</b> → las 4 P.</li></ul>
<p><b>Trampa clásica</b>: el <b>yodo radiactivo empeora la oftalmopatía</b>. Si es activa y moderada-grave, prefiere metimazol o cirugía; si es leve, cúbrelo con prednisona.</p>`,
          check: { q: 'Mujer con Graves que recayó tras 18 meses de metimazol y tiene oftalmopatía activa grave. ¿Qué tratamiento evitas?', opts: ['Tiroidectomía total', 'Yodo radiactivo', 'Metimazol otra vez'], a: 1, why: 'El yodo radiactivo aviva el ataque inmune (sube el TRAb) y empeora los ojos. Con oftalmopatía activa grave se prefiere la cirugía o seguir con metimazol.' } }
      ] }
  }
};
