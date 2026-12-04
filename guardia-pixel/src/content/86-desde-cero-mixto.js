// “Entiéndelo desde cero” (grupo mixto, Cardiología y Neumología): bradi, derrame, tb.
// facil.<tema> = { title, intro, steps: [{ h, html, check?: { q, opts, a, why } }] }
export default {
  facil: {
    bradi: { title: 'Bradiarritmias desde cero', intro: 'Piensa en el sistema eléctrico del corazón como una empresa con un jefe, un portero y un cableado. Al final vas a saber dónde está cada bloqueo y quién necesita marcapasos.',
      steps: [
        { h: '1. Un jefe, un portero y un cableado', html: `
<p>Cada latido empieza con una <b>orden eléctrica</b>. Imagina una empresa:</p>
<ul><li>el <b>jefe</b> es el <b>nodo sinusal</b> (arriba, en la aurícula derecha): manda una orden 60 a 100 veces por minuto. En el ECG, cada orden es una <b>onda P</b>;</li>
<li>el <b>portero</b> es el <b>nodo AV</b>: recibe la orden y la deja pasar con una pequeña pausa. Esa pausa es el <b>PR</b>;</li>
<li>el <b>cableado</b> es el <b>sistema His-Purkinje</b>: reparte la orden a los ventrículos, que se contraen. Eso es el <b>QRS</b>.</li></ul>
<p>Una <b>bradicardia</b> (menos de 60 latidos por minuto) quiere decir que uno de los tres va lento o se traba. Todo el tema se reduce a dos preguntas: <b>¿quién falló?</b> y <b>¿el paciente tiene síntomas?</b></p>`,
          check: { q: 'En el ECG ves ondas P normales y regulares, pero algunas no van seguidas de QRS. ¿Dónde está el problema?', opts: ['En el jefe: el nodo sinusal no manda órdenes', 'Después del jefe: la orden sale pero no llega', 'En el músculo: los ventrículos ya no responden'], a: 1, why: 'Si hay P, el jefe sí mandó la orden. Si no le sigue un QRS, la orden se perdió en el camino, en el portero o en el cableado: eso es un bloqueo AV.' } },
        { h: '2. Cuando el jefe trabaja lento (nodo sinusal)', html: `
<p>Si el jefe manda pocas órdenes, todo funciona igual pero más despacio: cada P tiene su QRS, solo que hay menos de 60 por minuto. Es la <b>bradicardia sinusal</b>.</p>
<p>No siempre es enfermedad. En un <b>atleta</b> o al <b>dormir</b> es <b>normal</b>. Es problema cuando algo “frena” al jefe:</p>
<ul><li><b>fármacos</b>: betabloqueadores, verapamilo o diltiazem, digoxina, amiodarona;</li>
<li><b>hipotiroidismo</b>, hipotermia, potasio alto, apnea del sueño;</li>
<li><b>presión alta dentro del cráneo</b>: el cuerpo sube la presión arterial y baja el pulso (reflejo de Cushing).</li></ul>
<p>En ancianos el jefe puede “envejecer” por fibrosis: es la <b>enfermedad del nodo sinusal</b>, con pausas largas y a veces alternando con fibrilación auricular (<b>síndrome taqui-bradi</b>).</p>
<p>Manejo: <b>quitar la causa</b>. Marcapasos solo si los <b>síntomas coinciden</b> con la bradicardia. La enfermedad del nodo sinusal es la razón más común para poner un marcapasos.</p>`,
          check: { q: 'Corredor de 25 años, sin síntomas, con frecuencia de 48 en reposo y cada P seguida de su QRS. ¿Qué haces?', opts: ['Nada: en un atleta es normal', 'Atropina para subir la frecuencia', 'Marcapasos porque baja de 60'], a: 0, why: 'Es una bradicardia sinusal sin síntomas en un corazón entrenado. Se trata la bradicardia que da síntomas, no el número.' } },
        { h: '3. Cuando el portero se cansa (bloqueos en el nodo AV)', html: `
<p>Al portero (nodo AV) lo controla mucho el <b>nervio vago</b>, que funciona como un <b>freno</b>. Si el portero se pone lento, la orden llega, pero tarda:</p>
<ul><li><b>Bloqueo de 1er grado</b>: el portero tarda más con todas las órdenes, pero todas pasan. <b>PR mayor de 200 ms</b> (más de un cuadro grande del ECG) y cada P tiene su QRS. No se trata.</li>
<li><b>2º grado Mobitz I (Wenckebach)</b>: el portero se va <b>cansando</b>. Cada orden tarda un poco más (el PR se alarga latido a latido) hasta que una P <b>no pasa</b>. Descansa y el ciclo vuelve a empezar.</li></ul>
<p>Como el problema está <b>en el nodo</b>, el cableado de abajo está sano. Por eso estos bloqueos suelen ser <b>benignos</b>: se observan, y si dan síntomas la <b>atropina</b> (que quita el freno del vago) ayuda.</p>
<p class="small muted">Mnemotecnia: “más largo, más largo, cae” = Wenckebach.</p>`,
          check: { q: 'Joven sano con Holter: de noche el PR se alarga latido a latido hasta que una P no conduce, y luego se repite. ¿Qué haces?', opts: ['Marcapasos definitivo pronto', 'Atropina cada noche al dormir', 'Nada: es benigno y del nodo'], a: 2, why: 'PR que se alarga hasta que cae una P es Mobitz I: el bloqueo está en el nodo AV, y de noche el freno del vago es mayor. Sin síntomas solo se observa.' } },
        { h: '4. Cuando se corta el cableado (bloqueos debajo del nodo)', html: `
<p>Si el daño está <b>debajo del portero</b>, en el cableado His-Purkinje, es más serio: el cable no se cansa poco a poco, <b>se corta sin aviso</b>.</p>
<ul><li><b>2º grado Mobitz II</b>: el PR es <b>siempre igual</b> y de pronto una P <b>no conduce</b>. El QRS suele ser ancho.</li>
<li><b>Bloqueo avanzado</b>: dos o más P seguidas sin conducir.</li>
<li><b>3er grado (completo)</b>: ninguna orden pasa. Aurículas y ventrículos laten cada quien a su ritmo: P regulares y QRS regulares <b>sin relación</b> (disociación AV).</li></ul>
<p>Sin órdenes, la empresa prende una <b>planta de emergencia</b> (ritmo de escape): un marcapasos de reserva más abajo. Si sale cerca del nodo da 40–60 lpm con QRS estrecho; si sale del ventrículo da <b>20–40 lpm</b> con QRS ancho y puede apagarse: <b>asistolia</b> (el corazón se detiene).</p>
<p>Por eso Mobitz II, avanzado y completo llevan <b>marcapasos aunque no haya síntomas</b>, si no hay una causa reversible (un fármaco, el potasio alto).</p>`,
          check: { q: 'Paciente de 70 años sin síntomas: PR siempre igual, de pronto una P sin QRS, y QRS ancho. ¿Qué sigue?', opts: ['Observar, porque no tiene síntomas', 'Marcapasos aunque no tenga síntomas', 'Atropina y repetir el ECG mañana'], a: 1, why: 'PR fijo con caída súbita es Mobitz II: el corte está en el cableado y la planta de emergencia es débil, así que puede llegar a asistolia. Ese riesgo existe con o sin síntomas.' } },
        { h: '5. Qué siente el paciente y cuándo está inestable', html: `
<p>Con pocos latidos por minuto, el corazón saca <b>poca sangre</b> (gasto cardiaco bajo). Los síntomas son los órganos quejándose de que les llega poca sangre:</p>
<ul><li>cerebro: <b>mareo</b>, confusión y <b>síncope</b> (desmayo);</li>
<li>circulación: <b>hipotensión</b>, piel fría, choque;</li>
<li>corazón: <b>dolor isquémico</b> y <b>falla cardiaca</b> aguda (se congestiona);</li>
<li>en el día a día: cansancio y poca tolerancia al ejercicio.</li></ul>
<p>Si hay hipotensión, alteración mental, choque, dolor isquémico o falla cardiaca aguda, la bradicardia es <b>inestable</b> y se trata en ese momento.</p>
<p>Pista de origen: el <b>infarto inferior</b> tapa la coronaria derecha, que irriga al portero: da bloqueos del nodo, casi siempre <b>transitorios</b>. El <b>infarto anterior</b> daña el cableado: bloqueos de <b>mal pronóstico</b>.</p>`,
          check: { q: 'Paciente con infarto inferior y bloqueo AV con QRS estrecho. ¿Qué esperas de este bloqueo?', opts: ['Que sea del nodo y casi siempre pase', 'Que sea del cableado y vaya a peor', 'Que no tenga relación con el infarto'], a: 0, why: 'La coronaria derecha irriga el nodo AV, así que el infarto inferior lastima al portero y no al cableado, y suele recuperarse. El anterior daña el cableado y es peor.' } },
        { h: '6. Urgencias: quitar el freno o mandar la orden desde afuera', html: `
<p>Si el paciente está <b>estable</b>, buscas la causa con calma. Si está <b>inestable</b>:</p>
<ul><li><b>Atropina 1 mg IV</b>, cada 3–5 min (máximo 3 mg). Bloquea al vago: <b>quita el freno</b> al jefe y al portero.</li>
<li>Si no responde: <b>marcapasos transcutáneo</b> (parches en el pecho que mandan la orden desde afuera) o una infusión de <b>dopamina</b> o <b>epinefrina</b>, que aceleran el corazón directamente. Después, marcapasos transvenoso (un cable que llega al corazón por una vena).</li>
<li>Busca <b>causas reversibles</b>: potasio alto (calcio IV), exceso de betabloqueador (glucagón), de verapamilo o diltiazem (calcio) o de digoxina (anticuerpos antidigoxina).</li></ul>
<p>Ojo: la atropina solo sirve donde manda el vago, o sea en el jefe y el portero. En un <b>cableado cortado</b> (Mobitz II, completo con QRS ancho) casi no sirve, y en el Mobitz II puede empeorar el bloqueo: ve directo al <b>marcapasos transcutáneo</b>.</p>`,
          check: { q: 'Paciente con Mobitz II, presión de 70/40 y confusión. ¿Qué es lo mejor?', opts: ['Atropina repetida hasta llegar a 3 mg', 'Marcapasos transcutáneo de inmediato', 'Observar y repetir el ECG en una hora'], a: 1, why: 'El Mobitz II está en el cableado, donde el vago no manda: la atropina casi no ayuda y puede empeorarlo. El marcapasos manda la orden desde afuera.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Sin síntomas con <b>PR de 240 ms</b> → bloqueo de 1er grado: <b>no se trata</b>.</li>
<li>PR que se alarga hasta que cae una P → <b>Mobitz I</b>, del nodo, benigno: observar.</li>
<li>PR fijo con caída súbita y QRS ancho, sin síntomas → <b>Mobitz II</b>: <b>marcapasos</b>.</li>
<li>Síncope, P y QRS sin relación y FC de 35 → <b>bloqueo completo</b>: marcapasos.</li>
<li>Bradicardia con hipotensión → <b>atropina 1 mg IV</b>; si no responde, <b>marcapasos transcutáneo</b>.</li></ul>
<p><b>Trampa clásica</b>: poner atropina y esperar en un Mobitz II o un bloqueo completo con QRS ancho. El corte está en el cableado: la atropina no lo arregla, ve al <b>marcapasos</b>. Y al atleta sin síntomas con FC de 48 no le haces nada.</p>`,
          check: { q: 'Mujer de 78 años con síncope: P a 80 por minuto y QRS anchos a 35, sin relación entre sí. ¿Qué tiene y qué necesita?', opts: ['Mobitz I: observar y repetir ECG', 'Bradicardia sinusal: quitar fármacos', 'Bloqueo completo: marcapasos'], a: 2, why: 'P y QRS que laten cada uno a su ritmo es disociación AV, o sea bloqueo completo. Con escape ventricular lento y síncope necesita marcapasos.' } }
      ] },

    derrame: { title: 'Derrame pleural desde cero', intro: 'Piensa en la pleura como un lavabo con llave y coladera. Al final vas a saber si un derrame es trasudado o exudado, qué te dice el líquido y cuándo poner sonda.',
      steps: [
        { h: '1. La pleura es un lavabo con llave y coladera', html: `
<p>El pulmón está forrado por dos capas delgadas: la <b>pleura</b>. Entre ellas hay unos pocos mililitros de líquido para que resbalen al respirar.</p>
<p>Piensa en ese espacio como un <b>lavabo</b>:</p>
<ul><li>la <b>llave</b> son los <b>capilares</b>, unas tuberías finitas: siempre gotea un poco de líquido hacia el espacio;</li>
<li>la <b>coladera</b> son los <b>linfáticos</b>: se lo llevan igual de rápido.</li></ul>
<p>Un <b>derrame pleural</b> es líquido de más: entra más de lo que sale. Solo hay dos formas de que pase:</p>
<ul><li><b>Trasudado</b>: la tubería (la pared del capilar) está <b>sana</b>, pero empuja demasiada presión o la sangre está “aguada” (pocas proteínas). Sale agua clara.</li>
<li><b>Exudado</b>: la tubería está <b>rota o inflamada</b>, o la coladera está tapada. Sale líquido “sucio”, con proteínas y células.</li></ul>`,
          check: { q: 'Un paciente con neumonía hace un derrame del mismo lado. ¿Qué tipo de líquido esperas?', opts: ['Trasudado, porque sube la presión', 'Exudado, porque la tubería se daña', 'Ninguno: la neumonía no da derrame'], a: 1, why: 'La inflamación rompe la pared de los capilares y deja pasar proteínas y células. Eso es un exudado; el trasudado pasa por una pleura sana.' } },
        { h: '2. ¿Tubería sana o rota? Las causas', html: `
<p><b>Trasudado</b> (tubería sana): el problema está <b>fuera de la pleura</b>, por eso suele ser <b>de ambos lados</b>.</p>
<ul><li>Mucha presión en la llave: <b>insuficiencia cardiaca</b>, la causa <b>#1 de todos los derrames</b>.</li>
<li>Sangre “aguada” (albúmina baja): <b>cirrosis</b>, <b>síndrome nefrótico</b>, desnutrición. En la cirrosis, además, la ascitis (líquido del abdomen) sube al tórax por pequeños orificios del diafragma, casi siempre del lado <b>derecho</b>.</li></ul>
<p><b>Exudado</b> (tubería rota o coladera tapada): el problema está <b>en la pleura o junto a ella</b>.</p>
<ul><li>Infección: la <b>neumonía</b> (derrame paraneumónico) es la causa <b>#1 de exudado</b>; también la <b>tuberculosis</b>.</li>
<li><b>Cáncer</b> (pulmón, mama, linfoma): es la causa #1 de derrame <b>masivo</b>.</li>
<li>Otros: tromboembolia pulmonar, pancreatitis, lupus y artritis reumatoide.</li></ul>
<p>Por eso el trasudado se maneja <b>tratando la causa</b> y el exudado hay que <b>estudiarlo</b>.</p>`,
          check: { q: 'Paciente con insuficiencia cardiaca descompensada, edema de piernas y derrame de ambos lados. ¿Qué es lo más probable?', opts: ['Exudado por cáncer de pulmón', 'Empiema por una neumonía', 'Trasudado por presión alta'], a: 2, why: 'La IC sube la presión en los capilares y empuja agua a través de una pleura sana, de los dos lados. Es la causa más común de derrame.' } },
        { h: '3. Qué siente el paciente y qué encuentras', html: `
<p>El líquido ocupa espacio y <b>aplasta al pulmón</b>: hay <b>disnea</b> y tos seca. Si la pleura está inflamada, duele al respirar hondo (<b>dolor pleurítico</b>) y a veces se oye un <b>frote</b>.</p>
<p>Al explorar, el agua entre el pulmón y tu mano o tu estetoscopio <b>apaga todo</b>:</p>
<ul><li><b>matidez</b> al percutir (suena “lleno”, no hueco);</li>
<li><b>vibraciones vocales disminuidas</b>: la voz no atraviesa el líquido;</li>
<li><b>murmullo vesicular abolido</b> en esa zona.</li></ul>
<p>En la imagen:</p>
<ul><li><b>Radiografía</b>: en la placa de frente se borra el <b>ángulo costofrénico</b> (la esquina de abajo del pulmón) con más de ~200 mL; acostado de lado se ve desde ~50 mL.</li>
<li><b>Ultrasonido</b>: el más sensible, y sirve para <b>guiar la punción</b>.</li>
<li>Tomografía: para ver la pleura y el pulmón que está detrás del líquido.</li></ul>`,
          check: { q: 'Base derecha con matidez y murmullo abolido. ¿Qué dato apoya derrame y no una neumonía consolidada?', opts: ['Vibraciones vocales disminuidas', 'Vibraciones vocales aumentadas', 'Fiebre con tos productiva'], a: 0, why: 'El líquido separa el pulmón de la pared y apaga la voz. En la consolidación el pulmón sólido transmite mejor la voz, así que las vibraciones aumentan.' } },
        { h: '4. La punción y los criterios de Light: ¿qué tan “sucio” está el líquido?', html: `
<p>Para saber si la tubería está rota, sacas líquido con una aguja: <b>toracocentesis</b>. Se hace en un derrame <b>nuevo y sin causa clara</b> que mida más de 1 cm de grosor en el ultrasonido o en la placa acostado de lado. No hace falta en una IC típica, de ambos lados, que mejora con diurético.</p>
<p>Luego comparas el líquido con la sangre. Si se coló mucha “suciedad” (proteínas y DHL, una enzima de las células), la tubería está rota. Son los <b>criterios de Light</b>: es <b>exudado</b> si cumple <b>al menos uno</b>:</p>
<ul><li>proteínas pleura/suero <b>mayor de 0.5</b>;</li>
<li>DHL pleura/suero <b>mayor de 0.6</b>;</li>
<li>DHL del líquido <b>mayor de 2/3</b> del límite superior normal en sangre.</li></ul>
<p class="small muted">Recuerda: 0.5 · 0.6 · 2/3. Con uno basta.</p>
<p><b>Ojo</b>: el diurético saca agua del derrame y lo “concentra”, y un trasudado de IC puede salir como exudado. Ahí usa el <b>gradiente de albúmina</b> (suero menos pleura): <b>mayor de 1.2 g/dL = trasudado</b>.</p>`,
          check: { q: 'Derrame con relación de proteínas pleura/suero de 0.4 y relación de DHL de 0.7. ¿Qué es?', opts: ['Trasudado: las proteínas no pasan 0.5', 'No se sabe sin el tercer criterio', 'Exudado: basta un criterio de Light'], a: 2, why: 'La DHL pleura/suero de 0.7 ya pasa 0.6. Con un solo criterio es exudado, aunque las proteínas no suban.' } },
        { h: '5. Si es exudado: lo que el líquido te cuenta', html: `
<p>Ya sabes que la tubería está rota. Ahora el líquido te dice <b>quién la rompió</b>:</p>
<ul><li><b>pH menor de 7.2 y glucosa menor de 60</b>: algo se “come” la glucosa y produce ácido (bacterias o muchas células). Piensa en <b>empiema</b>, TB, cáncer, rotura de esófago o <b>artritis reumatoide</b> (glucosa muy baja).</li>
<li><b>Linfocitos</b> con <b>ADA mayor de 40</b> (una enzima de los linfocitos activados): <b>tuberculosis pleural</b>. Muchos linfocitos también se ven en cáncer y linfoma.</li>
<li><b>Citología</b> con células malignas: <b>cáncer</b>. Si sale negativa, se repite o se hace biopsia por toracoscopia.</li>
<li><b>Amilasa alta</b>: pancreatitis o rotura de esófago.</li>
<li>Líquido lechoso con <b>triglicéridos mayores de 110</b>: <b>quilotórax</b> (se rompió el conducto torácico, que lleva grasa: trauma, linfoma).</li>
<li><b>Hematocrito</b> del líquido mayor de 50 % del de la sangre: <b>hemotórax</b>.</li></ul>`,
          check: { q: 'Joven con fiebre y pérdida de peso: exudado con 85 % de linfocitos y ADA de 70. ¿Qué es?', opts: ['Derrame por neumonía bacteriana', 'Tuberculosis de la pleura', 'Trasudado por falla cardiaca'], a: 1, why: 'Linfocitos con ADA alta es la firma de la TB pleural. La neumonía bacteriana da sobre todo neutrófilos, y la falla cardiaca da trasudado.' } },
        { h: '6. Neumonía con derrame: ¿basta el antibiótico o hay que vaciar?', html: `
<p>Cuando una neumonía está junto a la pleura, el agua “sucia” se pasa al lavabo. Lo que decide el tratamiento es <b>si las bacterias ya viven en el lavabo</b>:</p>
<ul><li><b>No complicado</b>: pH 7.2 o más, glucosa 60 o más, Gram y cultivo negativos, líquido libre. Es solo inflamación: <b>basta el antibiótico</b>.</li>
<li><b>Complicado</b>: <b>pH menor de 7.2</b>, glucosa menor de 60, DHL mayor de 1000, líquido tabicado o Gram/cultivo positivo. Las bacterias ya invadieron el líquido (aunque el cultivo salga negativo) y el antibiótico solo no basta: antibiótico + <b>sonda pleural</b> para vaciar.</li>
<li><b>Empiema</b>: <b>pus</b>. Sonda siempre. Si hay tabiques (como telarañas que encierran el pus), se ponen <b>fibrinolíticos</b> por la sonda (tPA + DNasa); si falla, cirugía (<b>toracoscopia o decorticación</b>: quitar la cáscara que encierra al pulmón).</li></ul>
<p class="small muted">Derrame por cáncer que regresa: se saca máximo 1–1.5 L por vez y se evita que vuelva con <b>pleurodesis</b> (talco que pega las dos capas) o un catéter tunelizado.</p>`,
          check: { q: 'Neumonía con derrame: líquido turbio, sin pus, pH 7.05 y glucosa 40. ¿Qué haces?', opts: ['Antibiótico y además sonda pleural', 'Solo antibiótico y otra placa en 48 h', 'Diurético y repetir la punción'], a: 0, why: 'pH menor de 7.2 y glucosa baja indican que las bacterias ya viven en el líquido: es un derrame complicado. El antibiótico solo no basta; hay que vaciarlo.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Derrame de ambos lados en IC descompensada → <b>trasudado</b>: diurético, <b>sin punción</b>.</li>
<li>Relación de proteínas 0.7 y de DHL 0.8 → <b>exudado</b> (Light: <b>0.5 · 0.6 · 2/3</b>).</li>
<li>Neumonía con derrame de <b>pH 7.05</b> → <b>sonda pleural</b>.</li>
<li>Exudado de linfocitos con <b>ADA 70</b> → <b>TB pleural</b>.</li>
<li>Líquido lechoso con triglicéridos de 300 → <b>quilotórax</b>.</li></ul>
<p><b>Trampa clásica</b>: paciente con IC que ya recibió diurético y por Light sale “exudado”. No lo estudies como cáncer: si el <b>gradiente de albúmina es mayor de 1.2</b>, sigue siendo trasudado. Recuerda: la causa #1 de derrame es la IC; la #1 de exudado, la neumonía.</p>`,
          check: { q: 'Paciente con IC tratado con furosemida: por Light sale exudado, pero el gradiente de albúmina es 1.6 g/dL. ¿Qué es?', opts: ['Exudado: hay que buscar cáncer', 'Trasudado concentrado por diurético', 'Empiema: hay que poner una sonda'], a: 1, why: 'El diurético concentra las proteínas del derrame y engaña a Light. Un gradiente de albúmina mayor de 1.2 confirma que la tubería está sana: trasudado.' } }
      ] },

    tb: { title: 'Tuberculosis desde cero', intro: 'Piensa en la TB como un preso peligroso encerrado en una cárcel dentro del pulmón. Al final vas a distinguir TB latente de activa, cómo se diagnostica cada una y por qué se trata como se trata.',
      steps: [
        { h: '1. Una cárcel dentro del pulmón', html: `
<p>La tuberculosis la causa <b>Mycobacterium tuberculosis</b>, un bacilo que se contagia por el aire, en las gotitas de la tos. Imagina que entra un <b>preso peligroso</b>:</p>
<ul><li>los <b>macrófagos</b> (glóbulos blancos que “se comen” microbios) lo atrapan, pero muchas veces no logran matarlo;</li>
<li>el sistema inmune construye una <b>cárcel</b> a su alrededor: el <b>granuloma</b>. Por dentro el tejido muere y queda como queso (<b>caseificación</b>);</li>
<li>casi siempre la cárcel aguanta: el preso queda <b>vivo pero encerrado</b>. Eso es la <b>TB latente</b>: sin síntomas y sin contagiar;</li>
<li>si los <b>guardias se debilitan</b>, el preso escapa: <b>TB activa</b>. Le pasa a <b>5–10 %</b> de los infectados en toda su vida.</li></ul>
<p>Todo el tema es esto: a la TB activa <b>la buscas en el esputo y la tratas con 4 fármacos</b>; a la latente <b>la tratas para que no escape</b>.</p>`,
          check: { q: 'Enfermera con PPD positivo, sin síntomas y con radiografía de tórax normal. ¿En qué etapa está?', opts: ['Preso encerrado: TB latente', 'Preso escapado: TB activa', 'Sin preso: no hay infección'], a: 0, why: 'El PPD positivo dice que el bacilo entró; sin síntomas ni lesiones en la radiografía, sigue encerrado. No contagia, pero se trata para que no escape.' } },
        { h: '2. Cuando el preso escapa: quién se enferma y qué siente', html: `
<p>La primera infección suele quedar en un foco pequeño de la parte media o baja del pulmón, con un ganglio en el hilio (<b>complejo de Ghon</b>), y se encierra. Años después el preso escapa si bajan los guardias:</p>
<ul><li><b>VIH</b> (el mayor riesgo), <b>diabetes</b>, desnutrición, diálisis, silicosis;</li>
<li><b>esteroides</b>, trasplante y fármacos <b>anti-TNF</b> (como infliximab), que desarman justo a la cárcel.</li></ul>
<p>Cuando se reactiva, casi siempre lo hace en los <b>lóbulos superiores</b>, donde hay más oxígeno: destruye pulmón y deja <b>cavidades</b>. Desde ahí sale al esputo y <b>contagia</b>.</p>
<p>La pelea del sistema inmune explica los síntomas: <b>tos de más de 2–3 semanas</b>, a veces con sangre (<b>hemoptisis</b>), <b>fiebre por la tarde</b>, <b>sudoración nocturna</b> y <b>pérdida de peso</b>.</p>
<p>También puede escapar fuera del pulmón: <b>ganglios</b> (lo más común), <b>pleura</b>, meninges, columna (<b>mal de Pott</b>), riñón, o regarse por todo el cuerpo (<b>miliar</b>).</p>`,
          check: { q: 'Paciente con VIH: tos de 4 semanas, sudoración nocturna, bajó 6 kg y tiene una cavidad en el lóbulo superior derecho. ¿Qué piensas primero?', opts: ['Neumonía bacteriana común', 'Cáncer de pulmón primario', 'Tuberculosis pulmonar activa'], a: 2, why: 'Tos crónica con fiebre, sudores, baja de peso y cavidad en un lóbulo superior es la reactivación típica. El VIH es el mayor riesgo para que el preso escape.' } },
        { h: '3. Cómo atrapas al fugitivo: el diagnóstico', html: `
<p>En la TB activa hay que <b>encontrar al bacilo</b> en el esputo:</p>
<ul><li><b>Baciloscopia</b> (tinción de <b>Ziehl-Neelsen</b>): ves al bacilo al microscopio. Rápida y barata; se piden <b>3 muestras</b> porque falla cuando hay pocos bacilos.</li>
<li><b>Xpert MTB/RIF</b> (una PCR): encuentra su ADN en horas y además dice si resiste a la <b>rifampicina</b>. La OMS la prefiere como primera prueba cuando está disponible.</li>
<li><b>Cultivo</b>: el <b>estándar de oro</b>. Tarda <b>2–6 semanas</b> porque el bacilo crece muy lento, pero confirma y permite el <b>antibiograma</b> (a qué fármacos responde).</li></ul>
<p>Si no expectora: esputo inducido, lavado bronquial o, en niños, aspirado gástrico. Fuera del pulmón se hace biopsia (granulomas caseificantes) y en líquidos se mide el <b>ADA</b> (una enzima que sube en la TB).</p>
<p>A <b>toda persona con TB</b> pídele <b>prueba de VIH</b> y glucosa: son los guardias débiles más comunes.</p>`,
          check: { q: 'Paciente con baciloscopia positiva; quieres saber hoy si el bacilo resiste a la rifampicina. ¿Qué pides?', opts: ['Repetir la baciloscopia', 'Un Xpert MTB/RIF (PCR)', 'Una prueba de PPD'], a: 1, why: 'El Xpert lee el ADN del bacilo y detecta la resistencia a rifampicina en horas. La baciloscopia solo lo ve y el PPD solo dice si hubo contacto.' } },
        { h: '4. El tratamiento: cuatro policías a la vez, por meses', html: `
<p>Los fármacos son <b>policías</b> que salen a cazar a los presos escapados. Dos rasgos del preso explican el tratamiento:</p>
<ul><li>Son <b>muchísimos bacilos</b> y algunos nacen resistentes a un fármaco. Con uno solo, sobreviven los resistentes. Por eso se empieza con <b>4 fármacos juntos</b>.</li>
<li>Crece <b>lento</b> y algunos se quedan “dormidos” en la cavidad. Por eso el tratamiento es <b>largo</b>.</li></ul>
<p>El esquema (<b>RIPE</b>, también llamado HRZE):</p>
<ul><li><b>Fase intensiva, 2 meses</b>: <b>R</b>ifampicina + <b>I</b>soniazida + <b>P</b>irazinamida + <b>E</b>tambutol. Mata a la mayoría.</li>
<li><b>Fase de sostén, 4 meses</b>: rifampicina + isoniazida. Limpia a los que quedan.</li></ul>
<p>Se da <b>supervisado</b> (alguien ve que tome cada dosis: TAES), porque si lo deja a medias el bacilo se hace resistente.</p>
<p>Algunos casos duran más: la <b>meníngea</b>, 9–12 meses y <b>con dexametasona</b>; el Pott, 6–9 meses.</p>`,
          check: { q: 'Un médico trata una TB pulmonar activa solo con isoniazida. ¿Qué es lo más probable?', opts: ['Se cura igual, solo que más lento', 'Se vuelve latente y ya no contagia', 'Sobreviven los bacilos resistentes'], a: 2, why: 'Entre tantos bacilos siempre hay algunos resistentes a un fármaco; con uno solo, esos sobreviven y crecen. Por eso la TB activa lleva 4 fármacos.' } },
        { h: '5. La firma de cada fármaco: efectos adversos', html: `
<p>Cada policía (fármaco) deja una “firma” que te preguntan en el examen:</p>
<ul><li><b>Isoniazida</b>: <b>neuropatía periférica</b> (hormigueo en los pies) porque gasta la vitamina B6; se previene con <b>piridoxina</b>. También hepatitis.</li>
<li><b>Rifampicina</b>: pinta de <b>naranja</b> la orina y las lágrimas. Acelera las enzimas del hígado que destruyen otros fármacos (es <b>inductor del CYP</b>): fallan el <b>anticonceptivo</b>, la warfarina y algunos antirretrovirales.</li>
<li><b>Pirazinamida</b>: sube el ácido úrico: <b>gota</b>. También hepatitis.</li>
<li><b>Etambutol</b>: <b>neuritis óptica</b>: baja la vista y <b>confunde los colores</b>.</li></ul>
<p>Los tres primeros pueden dañar el hígado. Si las transaminasas (ALT) suben más de 3 veces lo normal con síntomas, o más de 5 veces sin síntomas, se <b>suspenden</b> y luego se reintroducen <b>uno por uno</b>.</p>
<p class="small muted">Truco: isoniazida = nervios · rifampicina = naranja e interacciones · pirazinamida = gota · etambutol = ojo.</p>`,
          check: { q: 'Mujer en el primer mes de RIPE que toma anticonceptivos orales se embaraza. ¿Qué fármaco lo explica?', opts: ['Rifampicina', 'Etambutol', 'Isoniazida'], a: 0, why: 'La rifampicina acelera las enzimas del hígado que degradan las hormonas del anticonceptivo, y este deja de proteger. Necesita otro método.' } },
        { h: '6. TB latente: buscar al preso encerrado', html: `
<p>Al preso encerrado no lo encuentras en el esputo. Solo puedes ver si el sistema inmune <b>lo tiene registrado</b>:</p>
<ul><li><b>PPD (tuberculina)</b>: se inyecta en la piel y se mide la <b>induración</b> a las 48–72 h. Es positivo con <b>5 mm</b> en VIH, contactos e inmunosuprimidos; con <b>10 mm</b> en diabetes, enfermedad renal, personal de salud o migrantes de zonas con mucha TB; con <b>15 mm</b> en personas sin riesgo. La vacuna <b>BCG</b> puede dar falso positivo.</li>
<li><b>IGRA</b> (QuantiFERON): análisis de sangre; se prefiere en vacunados con BCG.</li></ul>
<p>Ninguna de las dos distingue preso encerrado de preso escapado. Si sale positiva, pides <b>radiografía de tórax</b> y preguntas síntomas. Si todo es normal, es latente y se trata: <b>3HP</b> (isoniazida + rifapentina semanal, 3 meses), <b>4R</b> (rifampicina, 4 meses) o <b>isoniazida 6–9 meses</b> con piridoxina.</p>
<p>Se busca en contactos, VIH y <b>antes de un anti-TNF</b>.</p>`,
          check: { q: 'Diabético con PPD de 12 mm, sin síntomas y con radiografía normal. ¿Qué haces?', opts: ['Nada: en él el corte es de 15 mm', 'Tratarlo como TB latente', 'Darle RIPE durante 6 meses'], a: 1, why: 'En un diabético el PPD es positivo desde 10 mm. Sin síntomas y con radiografía normal el preso sigue encerrado: se trata la latente, no con RIPE.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Tos de más de 2–3 semanas, sudoración nocturna y cavidad apical → <b>baciloscopia o Xpert</b>, y tratar con <b>RIPE 2 meses + RI 4 meses</b>.</li>
<li><b>Cultivo</b> = estándar de oro; <b>Xpert</b> = rápido y detecta resistencia a rifampicina.</li>
<li>Colores alterados → <b>etambutol</b>. Parestesias → <b>isoniazida</b> (dar piridoxina). Gota → <b>pirazinamida</b>. Anticonceptivo que falla → <b>rifampicina</b>.</li>
<li>Antes de infliximab u otro anti-TNF → <b>PPD o IGRA</b>.</li>
<li>Toda TB → <b>prueba de VIH</b>.</li></ul>
<p><b>Trampa clásica</b>: PPD positivo y tratar de una vez como latente. Primero <b>radiografía</b> (y baciloscopia si hay síntomas): si en realidad es TB activa y le das solo isoniazida, <b>generas resistencia</b>.</p>`,
          check: { q: 'Hombre con PPD de 18 mm, tos de un mes y una cavidad apical. ¿Qué haces?', opts: ['Isoniazida 9 meses: es latente', 'Repetir el PPD en 3 meses', 'Buscar el bacilo y tratar activa'], a: 2, why: 'Con síntomas y cavidad el preso ya escapó: es TB activa. Tratarla como latente, con un solo fármaco, haría resistente al bacilo.' } }
      ] }
  }
};
