// “Entiéndelo desde cero” · Endocrinología (grupo endo2b): insuficiencia suprarrenal e hiponatremia, hipercalcemia y osteoporosis.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una analogía por tema: la planta de luz de emergencia de un hospital (suprarrenal) · el muro de ladrillos y su capataz (calcio).
export default {
  facil: {
    suprarrenal: { title: 'Insuficiencia suprarrenal e hiponatremia desde cero', intro: 'Piensa en la suprarrenal como la planta de luz de emergencia de un hospital. Al terminar vas a poder separar la forma primaria de la secundaria, tratar una crisis sin dudar y ordenar cualquier hiponatremia con tres preguntas.',
      steps: [
        { h: '1. La planta de emergencia del hospital', html: `
<p>Imagina que tu cuerpo es un hospital. Las <b>glándulas suprarrenales</b>, encima de cada riñón, son su <b>planta de luz de emergencia</b>. Su capa de afuera, la <b>corteza</b>, tiene dos líneas:</p>
<ul><li><b>Cortisol</b>: sostiene la <b>presión</b> (sin él, los vasos no responden a la adrenalina) y el <b>azúcar</b> en la sangre. Con estrés (infección, cirugía) esta línea debe trabajar al doble.</li>
<li><b>Aldosterona</b>: en el riñón <b>guarda sodio</b> (y con él agua) y <b>tira potasio</b>.</li></ul>
<p>Cada línea tiene su propio <b>interruptor</b>. El del cortisol lo aprieta la <b>hipófisis</b>, una glándula del cerebro, con la <b>ACTH</b>. El de la aldosterona lo aprieta el <b>riñón</b> con la <b>renina</b>, cuando siente poca presión.</p>
<p><b>Insuficiencia suprarrenal</b> = la planta no da la luz que el hospital necesita. Lo más grave es el “apagón” en plena emergencia.</p>`,
          check: { q: 'Un paciente con insuficiencia suprarrenal estaba estable y se descompensa con una neumonía. ¿Por qué justo ahora?', opts: ['La neumonía destruye la glándula suprarrenal', 'Con el estrés necesita más cortisol y no lo tiene', 'Los antibióticos bloquean a la aldosterona'], a: 1, why: 'Una infección exige que la línea del cortisol trabaje al doble. Si la planta ya daba poco, llega el apagón: la crisis suprarrenal.' } },
        { h: '2. ¿Se rompió la planta o nadie la prende?', html: `
<ul><li><b>Primaria (Addison)</b>: se <b>destruye la planta</b>. La causa #1 es <b>autoinmune</b> (el cuerpo ataca su propia glándula); en países en desarrollo, la <b>tuberculosis</b>; también la hemorragia de las dos glándulas por meningococo (<b>Waterhouse-Friderichsen</b>). Se caen <b>las dos líneas</b>: falta cortisol y aldosterona, y sube el <b>potasio</b>. La hipófisis aprieta el interruptor sin parar: <b>ACTH alta</b>, y tanta ACTH oscurece la piel: <b>hiperpigmentación</b> en pliegues, encías y cicatrices.</li>
<li><b>Secundaria</b>: la planta está sana, pero <b>nadie aprieta el interruptor</b> (ACTH baja o normal). Solo falla el cortisol. La aldosterona sigue, porque su interruptor es la renina: <b>potasio normal</b> y <b>piel sin cambios</b>.</li></ul>
<p>La causa #1 de todas es <b>suspender de golpe un esteroide</b> (como la prednisona) tomado por semanas, y es <b>secundaria</b>. El esteroide es un generador rentado: como ya hay luz, la hipófisis deja de apretar y la planta se apaga por desuso. Si devuelves el generador de golpe, apagón.</p>`,
          check: { q: 'Mujer con vitíligo, encías oscuras, presión baja y potasio de 6.1. ¿Dónde está la falla?', opts: ['En la hipófisis, que no manda ACTH', 'En el riñón, que no fabrica renina', 'En la propia glándula suprarrenal'], a: 2, why: 'El potasio alto indica que también falta aldosterona y la piel oscura indica ACTH alta. Las dos cosas juntas solo pasan cuando se destruye la propia glándula. El vitíligo, otra enfermedad autoinmune, apunta a la causa #1: autoinmunidad.' } },
        { h: '3. Qué le pasa al paciente y por qué', html: `
<p>Cada síntoma sale de lo que falta:</p>
<ul><li><b>Sin cortisol</b>: cansancio, pérdida de peso, náusea y dolor abdominal. Baja el azúcar (<b>hipoglucemia</b>) y la presión: se marea al pararse (<b>hipotensión ortostática</b>). Además sube la <b>ADH</b>, la hormona que retiene agua, y el agua de más diluye el sodio: <b>hiponatremia</b>. Suben los eosinófilos.</li>
<li><b>Sin aldosterona</b> (solo en la primaria): se pierde sal por la orina, así que hay <b>antojo de sal</b> y deshidratación; el potasio no sale y se acumula: <b>hiperkalemia</b>.</li></ul>
<p>La <b>crisis suprarrenal</b> es el apagón: <b>choque que no responde a líquidos ni a vasopresores</b> (fármacos que suben la presión), con vómito, dolor abdominal, fiebre, confusión, sodio bajo y azúcar baja. La dispara una infección, una cirugía o dejar el esteroide.</p>`,
          check: { q: 'Paciente séptico sigue en choque pese a líquidos y norepinefrina; sodio 128, glucosa 50. Dejó la prednisona hace una semana. ¿Qué le falta?', opts: ['Cortisol: sin él no responde al vasopresor', 'Más norepinefrina: la dosis es muy baja', 'Aldosterona: por eso pierde tanta sal'], a: 0, why: 'Sin cortisol los vasos no responden a la norepinefrina, baja el azúcar y se retiene agua. Al dejar la prednisona la falla es secundaria, así que la aldosterona sigue funcionando.' } },
        { h: '4. Cómo lo confirmas', html: `
<p>Revisa la planta en su <b>hora pico</b>: el cortisol está más alto al despertar.</p>
<ul><li><b>Cortisol de las 8 a. m.</b>: menor de <b>3–5 µg/dL</b> confirma; mayor de <b>15–18</b> lo descarta.</li>
<li>Si queda en medio: <b>prueba de estimulación con cosintropina</b>, que es ACTH sintética (250 µg). Es apretar tú el interruptor y ver si la planta prende. Si a los 30–60 min el cortisol sigue <b>menor de 18 µg/dL</b>, hay insuficiencia.</li>
<li>La <b>ACTH</b>, medida en la misma muestra de la mañana (antes de dar esteroides), dice dónde está la falla: <b>alta = primaria</b> (la hipófisis aprieta sin parar); <b>baja o normal = secundaria</b>.</li>
<li>En la primaria busca la causa: anticuerpos <b>anti-21-hidroxilasa</b> (autoinmune); si salen negativos, tomografía de las suprarrenales (TB, hemorragia, metástasis).</li></ul>
<p class="small muted">En la crisis no esperes nada de esto: si puedes, toma una muestra y trata de inmediato.</p>`,
          check: { q: 'Paciente con fatiga y sodio bajo tiene un cortisol de las 8 a. m. de 9 µg/dL. ¿Qué sigue?', opts: ['Darlo por normal y buscar otra causa', 'Prueba de estimulación con cosintropina', 'Tomografía de suprarrenales de inmediato'], a: 1, why: 'Un valor intermedio ni confirma ni descarta. Hay que apretar el interruptor con ACTH sintética y ver si el cortisol logra pasar de 18.' } },
        { h: '5. Cómo se trata: reponer lo que falta', html: `
<ul><li><b>Todos los días</b>: <b>hidrocortisona</b>, que es cortisol, en 2–3 tomas, la mayor en la mañana para imitar la hora pico. En la <b>primaria</b> se agrega <b>fludrocortisona</b>, que hace el trabajo de la aldosterona. En la secundaria no hace falta.</li>
<li><b>Reglas de enfermedad</b>: con fiebre o enfermedad, <b>duplicar o triplicar</b> la dosis, porque el hospital necesita más luz; si vomita, inyectada; en cirugía, dosis de estrés. Pulsera con su diagnóstico.</li>
<li><b>Crisis</b>: <b>hidrocortisona 100 mg IV en bolo</b> y luego 200 mg al día; <b>salina 0.9 %, 1 L en la primera hora</b>; glucosa; y tratar lo que la disparó. <b>No esperes el resultado</b>. A dosis tan altas la hidrocortisona también hace de aldosterona: no se necesita fludrocortisona.</li></ul>
<p class="small muted">Para la crisis: <b>sal, esteroide y azúcar</b>.</p>`,
          check: { q: 'Paciente con Addison bien controlado tiene gripa con fiebre de 39 °C y no vomita. ¿Qué le indicas?', opts: ['Suspender la hidrocortisona unos días', 'Agregar más fludrocortisona por la fiebre', 'Duplicar o triplicar la hidrocortisona'], a: 2, why: 'La fiebre es estrés: el cuerpo pide más cortisol y la dosis de siempre ya no alcanza. La fludrocortisona no cubre el estrés, y suspender provocaría una crisis.' } },
        { h: '6. Hiponatremia: la cisterna diluida', html: `
<p>El hospital tiene una <b>cisterna de agua salada</b>: la sangre. El <b>sodio</b> dice qué tan salada está. Casi siempre baja porque <b>sobra agua</b>, no porque falte sal. La llave que guarda agua es la <b>ADH</b>. Ordena cualquier caso con 3 preguntas:</p>
<ul><li><b>¿Está diluida de verdad?</b> Mide la <b>osmolaridad del plasma</b> (partículas disueltas). Normal o alta: no es dilución real (sobran lípidos, proteínas o <b>glucosa</b>). Solo si es baja (menor de 275) sigues.</li>
<li><b>¿La llave de la ADH está abierta?</b> Mira la <b>osmolaridad de la orina</b>. Menor de 100: la llave está cerrada, pero entra más agua de la que sale (mucha agua o cerveza, dieta de “té y pan”). Mayor de 100: la ADH está actuando.</li>
<li><b>¿Cuánta agua tiene y cuánto sodio sale en la orina?</b> Seco con sodio urinario menor de 30: diarrea o vómito; mayor de 30: tiazidas o Addison. Volumen normal: <b>SIADH</b> (la llave se queda abierta sin motivo), hipotiroidismo o falta de cortisol secundaria. Con edema: insuficiencia cardiaca, cirrosis o nefrótico.</li></ul>`,
          check: { q: 'Hombre que toma 15 cervezas al día y casi no come: sodio 118, osmolaridad urinaria 60. ¿Qué pasa?', opts: ['Le entra más agua de la que puede orinar', 'Su ADH está alta y retiene el agua', 'Perdió sal por diarrea y se secó'], a: 0, why: 'Una orina tan diluida (menor de 100) indica que la ADH está apagada. Sin comida, el riñón tiene pocas partículas que tirar y solo puede sacar poca agua; la cerveza de más diluye el sodio: es la potomanía.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Piel oscura + presión baja + sodio bajo + <b>potasio alto</b> → <b>Addison</b> → cortisol de las 8 a. m. y ACTH (alta) → <b>hidrocortisona + fludrocortisona</b>.</li>
<li>Choque que no responde a vasopresores en alguien que <b>dejó la prednisona</b> → <b>hidrocortisona 100 mg IV</b> sin esperar resultados.</li>
<li>Meningococcemia con púrpura y choque → hemorragia de las suprarrenales (<b>Waterhouse-Friderichsen</b>).</li>
<li>Bebedor de cerveza con orina diluida (menor de 100) → <b>potomanía</b>. Hiponatremia con edema → IC o cirrosis → restricción de agua y diurético.</li>
<li>Hiponatremia con convulsiones o coma → <b>salina al 3 %</b> en bolos de 100–150 mL. Nunca subas el sodio más de <b>8–10 mEq/L en 24 h</b>: corregir rápido daña la mielina del cerebro (desmielinización osmótica).</li></ul>
<p><b>Trampa</b>: la insuficiencia <b>secundaria</b>, la más común (por dejar el esteroide), <b>no</b> da potasio alto ni piel oscura, porque la aldosterona depende de la renina, no de la ACTH.</p>`,
          check: { q: 'Mujer que tomó prednisona 6 meses y la dejó de golpe: fatiga, sodio 129, potasio 4.2 y piel normal. ¿Qué tiene?', opts: ['Insuficiencia primaria autoinmune', 'Insuficiencia secundaria por falta de ACTH', 'Nada suprarrenal: su potasio es normal'], a: 1, why: 'La prednisona apagó la ACTH y la glándula se durmió por desuso. Como la aldosterona depende de la renina, el potasio queda normal y la piel no se oscurece.' } }
      ] },

    calcio: { title: 'Hipercalcemia y osteoporosis desde cero', intro: 'Piensa en el hueso como un muro de ladrillos de calcio con un capataz que decide cuándo quitarlos. Al terminar vas a poder encontrar la causa de un calcio alto con una sola pregunta, saber cómo bajarlo y diagnosticar y tratar la osteoporosis.',
      steps: [
        { h: '1. Un muro de ladrillos y su capataz', html: `
<p>El <b>hueso</b> es un <b>muro de ladrillos de calcio</b>: ahí está casi todo el calcio del cuerpo. En la sangre circulan unos pocos <b>ladrillos sueltos</b>, y su número debe ser exacto porque los nervios, los músculos y el corazón dependen de ellos.</p>
<p>El <b>capataz</b> es la <b>PTH</b> (hormona paratiroidea). La fabrican las <b>paratiroides</b>, 4 glándulas pequeñas pegadas a la tiroides. Cuando faltan ladrillos sueltos, el capataz:</p>
<ul><li>manda a los <b>demoledores</b> (osteoclastos) a quitar ladrillos del muro;</li>
<li>le pide al riñón que <b>no tire calcio</b> y que sí tire <b>fósforo</b>;</li>
<li>activa la <b>vitamina D</b>, que trae ladrillos desde el intestino.</li></ul>
<p>Cuando sobran ladrillos sueltos, un capataz sano <b>se calla</b>: la PTH baja. Hay dos problemas posibles: <b>demasiados ladrillos sueltos</b> (hipercalcemia) y un <b>muro débil</b> (osteoporosis).</p>`,
          check: { q: 'Un paciente tiene el calcio en 13 y sus paratiroides están sanas. ¿Cómo esperas su PTH?', opts: ['Baja, porque el capataz se calla', 'Alta, para quitar más ladrillos', 'Normal, porque la PTH no cambia'], a: 0, why: 'Unas paratiroides sanas frenan la PTH cuando sobra calcio. Si la PTH no baja con el calcio alto, el culpable es el propio capataz.' } },
        { h: '2. Primera pregunta: ¿el capataz está gritando?', html: `
<p>Antes, corrige el calcio. La <b>albúmina</b> carga parte del calcio; si está baja, el calcio total engaña. <b>Calcio corregido = Ca + 0.8 × (4 − albúmina)</b>. Es alto arriba de <b>10.5 mg/dL</b> y grave desde <b>14</b>.</p>
<p>Luego mide la <b>PTH</b>: es la pregunta que ordena todo.</p>
<ul><li><b>PTH alta o “normal”</b> con calcio alto: el capataz no se calló. Es el <b>hiperparatiroidismo primario</b>, la causa #1 en pacientes <b>ambulatorios</b>. Casi siempre es un <b>adenoma</b> (tumor benigno) de una sola glándula. El <b>fósforo sale bajo</b>, porque la PTH lo tira por la orina.</li>
<li>Excepción: la <b>hipercalcemia hipocalciúrica familiar</b>. El sensor de calcio del capataz viene defectuoso de nacimiento y el riñón casi no tira calcio: <b>calcio en orina muy bajo</b>. Es benigna y <b>no se opera</b>.</li>
<li><b>PTH baja</b>: el capataz está callado, así que alguien más está metiendo ladrillos.</li></ul>`,
          check: { q: 'Mujer de 58 años con cálculos renales: calcio 11.4, fósforo bajo y PTH dentro del rango normal. ¿Qué piensas?', opts: ['Nada grave: la PTH está dentro del rango', 'Cáncer que fabrica una copia de la PTH', 'Hiperparatiroidismo primario por adenoma'], a: 2, why: 'Con el calcio alto la PTH debería estar suprimida. Si sigue en rango “normal”, el capataz no se calla: es hiperparatiroidismo primario. Los cálculos y el fósforo bajo van con él, no con la forma familiar benigna.' } },
        { h: '3. PTH baja: alguien más mete ladrillos', html: `
<p>Si el capataz está callado y aun así sobran ladrillos, hay un intruso. En el paciente <b>hospitalizado</b> la causa #1 es el <b>cáncer</b>, de tres formas:</p>
<ul><li><b>Orden falsificada</b>: el tumor fabrica <b>PTHrP</b>, una copia de la PTH que también manda demoler. Es la forma más común (carcinoma <b>epidermoide de pulmón</b>, mama, riñón).</li>
<li><b>Demolición directa</b>: las <b>metástasis</b> (sobre todo de mama) y el <b>mieloma múltiple</b> rompen el hueso desde dentro.</li>
<li><b>Ladrillos del intestino</b>: el <b>linfoma</b> fabrica vitamina D activa (<b>calcitriol</b>).</li></ul>
<p>Las enfermedades con <b>granulomas</b> (sarcoidosis, TB) hacen lo mismo que el linfoma: fabrican calcitriol. Otras causas: exceso de vitamina D en pastillas, inmovilización, hipertiroidismo.</p>
<p>Qué pides: <b>PTHrP</b>, vitamina D (25-OH y 1,25) y <b>electroforesis de proteínas</b> para buscar mieloma.</p>`,
          check: { q: 'Fumador con una masa en el pulmón: calcio 14.8 y PTH muy baja. ¿Qué lo explica?', opts: ['Un adenoma de paratiroides que fabrica PTH', 'El tumor fabrica PTHrP, una copia de la PTH', 'Exceso de calcio y leche en la dieta diaria'], a: 1, why: 'Con la PTH suprimida el capataz no es el culpable. El carcinoma epidermoide de pulmón fabrica PTHrP, que manda demoler igual que la PTH pero no aparece en el análisis de PTH.' } },
        { h: '4. Qué le hace al paciente', html: `
<p>Demasiados ladrillos sueltos estorban en todo el cuerpo. Se resume en <b>“huesos, piedras, quejas abdominales y gemidos psíquicos”</b>:</p>
<ul><li><b>Huesos</b>: dolor y huesos frágiles, porque el muro se está demoliendo.</li>
<li><b>Piedras</b>: el riñón filtra tanto calcio que se forman <b>cálculos</b>. Además, el calcio alto le impide concentrar la orina: el paciente <b>orina mucho</b>, se deshidrata y, con menos agua, el calcio sube más. Es un círculo vicioso.</li>
<li><b>Quejas abdominales</b>: el calcio alto vuelve lentos los músculos del intestino: <b>estreñimiento</b> y náusea; también úlcera y pancreatitis.</li>
<li><b>Gemidos psíquicos</b>: depresión, confusión y, si es grave, coma.</li></ul>
<p>En el electrocardiograma el calcio alto acorta la repolarización: <b>QT corto</b>.</p>`,
          check: { q: '¿Por qué un paciente con calcio alto se deshidrata cada vez más?', opts: ['Su riñón ya no puede concentrar la orina', 'El calcio alto le da diarrea abundante', 'El calcio alto lo hace sudar demasiado'], a: 0, why: 'El calcio alto quita al riñón la capacidad de concentrar y el paciente orina mucho. Con menos agua el calcio se concentra más; por eso lo primero del tratamiento es rehidratar.' } },
        { h: '5. Cómo se baja el calcio y quién se opera', html: `
<p>Si el calcio es de <b>14 o más</b>, o hay síntomas, se usan tres cosas juntas:</p>
<ul><li><b>Salina 0.9 %</b>: rehidrata y ayuda al riñón a <b>sacar ladrillos</b> por la orina. Va primero.</li>
<li><b>Calcitonina</b>: frena a los demoledores en <b>horas</b>, pero deja de servir a las <b>48 h</b>.</li>
<li><b>Ácido zoledrónico</b> IV (un bisfosfonato): paraliza a los demoledores; tarda <b>2–4 días</b> pero dura semanas.</li></ul>
<p>Casos especiales: <b>denosumab</b> si el riñón está mal; <b>esteroides</b> si la causa es el calcitriol (granulomas, linfoma, exceso de vitamina D); <b>hemodiálisis</b> si hay falla renal. La furosemida solo si sobra líquido.</p>
<p>En el <b>hiperparatiroidismo primario</b> se quita la glándula enferma (<b>paratiroidectomía</b>) si hay síntomas. Sin síntomas, también si hay: calcio más de 1 mg/dL arriba del normal, osteoporosis, función renal baja (TFG menor de 60), cálculos o edad menor de 50.</p>`,
          check: { q: 'Paciente con calcio de 15 y confusión recibe solo zoledronato; al día siguiente el calcio sigue igual. ¿Qué faltó?', opts: ['Repetir hoy mismo el zoledronato', 'Restringir líquidos por riesgo de edema', 'Salina y calcitonina mientras actúa'], a: 2, why: 'El zoledronato tarda 2 a 4 días en bajar el calcio; repetirlo no lo acelera. Con calcio de 15 casi siempre está seco: la salina rehidrata y la calcitonina actúa en horas, por eso los tres se dan juntos desde el inicio.' } },
        { h: '6. Osteoporosis: el muro con huecos', html: `
<p>Toda la vida los demoledores quitan ladrillos y los <b>constructores</b> (osteoblastos) ponen nuevos. En la <b>osteoporosis</b> se quita más de lo que se pone: el muro queda con huecos y se rompe con un golpe leve. Los estrógenos frenan a los demoledores; por eso pesan la <b>menopausia</b>, la edad y los <b>esteroides por 3 meses o más</b>.</p>
<ul><li><b>Diagnóstico</b>: la <b>densitometría (DXA)</b> compara tu muro con el de un adulto joven: es el <b>T-score</b>. <b>≤ −2.5 = osteoporosis</b>; de −1 a −2.5, osteopenia. También es osteoporosis una <b>fractura de cadera o vértebra con un golpe leve</b>, sin importar el T-score.</li>
<li><b>Tamizaje</b>: mujeres desde 65 años y hombres desde 70.</li>
<li><b>Tratamiento</b>: calcio y vitamina D para todos. Primera línea: <b>bisfosfonatos</b>, como el <b>alendronato</b> semanal, en ayunas y <b>de pie 30 min</b> (irrita el esófago). Riñón mal: <b>denosumab</b>, que no se suspende sin dar otro fármaco. Riesgo muy alto: <b>teriparatida</b>, que ayuda a los constructores.</li></ul>`,
          check: { q: 'Mujer de 70 años se fractura una vértebra al cargar una bolsa. Su T-score es −2.0. ¿Qué tiene?', opts: ['Osteopenia: solo calcio y vigilar', 'Osteoporosis: inicia un bisfosfonato', 'Nada: su T-score no llega a −2.5'], a: 1, why: 'Una fractura vertebral con un esfuerzo mínimo ya es osteoporosis, sin importar el T-score. Se trata con calcio, vitamina D y un bisfosfonato.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Calcio alto: lo primero es medir la <b>PTH</b>. Alta o “normal” = <b>hiperparatiroidismo primario</b> (adenoma) → <b>paratiroidectomía</b> si hay síntomas o algún criterio. Baja = busca <b>cáncer</b> (PTHrP, mieloma).</li>
<li>Hipercalcemia grave: <b>salina 0.9 %</b> + <b>calcitonina</b> + <b>ácido zoledrónico</b>.</li>
<li>Fumador con masa pulmonar, calcio de 14.8 y PTH baja → <b>PTHrP</b> del carcinoma epidermoide.</li>
<li>Sarcoidosis con calcio alto → calcitriol de los granulomas → <b>esteroides</b>.</li>
<li>Osteoporosis: <b>DXA con T ≤ −2.5</b> o fractura por fragilidad → <b>alendronato</b> + calcio + vitamina D.</li></ul>
<p><b>Trampa</b>: una PTH “normal” con calcio alto <b>no es normal</b>, porque debería estar suprimida. Antes de operar, mide el calcio en orina: si es muy bajo, es hipercalcemia hipocalciúrica familiar y <b>no se opera</b>.</p>`,
          check: { q: 'Hombre de 40 años: calcio 10.9, PTH normal alta y calcio en orina muy bajo. Su padre tiene lo mismo. ¿Qué haces?', opts: ['Paratiroidectomía por tener menos de 50', 'Gammagrama para buscar el adenoma', 'Nada: es una forma familiar benigna'], a: 2, why: 'El calcio casi ausente en la orina y el familiar afectado apuntan a un sensor de calcio defectuoso de nacimiento. Es benigna y la cirugía no la cura.' } }
      ] }
  }
};
