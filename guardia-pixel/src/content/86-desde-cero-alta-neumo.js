// “Entiéndelo desde cero” · Neumología (alta prioridad): asma, EPOC y neumonía.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Cada tema usa una sola analogía de principio a fin: manguera irritable que se aprieta y se suelta (asma) ·
// globos viejos que ya no se desinflan solos (epoc) · edificio de cuartitos invadido (neumonia).
export default {
  facil: {
    asma: { title: 'Asma desde cero', intro: 'Piensa en una manguera irritable que se aprieta y se vuelve a soltar. Al final vas a saber diagnosticar el asma, escoger el inhalador correcto y reconocer una crisis que se está agotando.',
      steps: [
        { h: '1. Una manguera irritable que se aprieta', html: `
<p>Los <b>bronquios</b> son las mangueras que llevan el aire a los pulmones. Cada una tiene alrededor un <b>anillo de músculo</b>.</p>
<p>En el asma la manguera está <b>irritada todo el tiempo</b>: su pared interna está <b>inflamada</b>, hinchada y hace moco. Por eso es “nerviosa”: ante algo que la molesta, el músculo <b>se aprieta como un puño</b> y el aire pasa con dificultad.</p>
<p>La clave del asma: ese apretón <b>se suelta</b>, solo o con medicina. Por eso se llama obstrucción <b>reversible</b>. Entre crisis, la manguera puede verse normal.</p>
<p>Hay dos problemas y por eso hay dos tipos de medicina:</p>
<ul><li>la <b>pared inflamada</b> se calma con <b>corticoide inhalado</b>;</li>
<li>el <b>músculo apretado</b> se afloja con un <b>broncodilatador</b> (por ejemplo, salbutamol).</li></ul>`,
          check: { q: 'Una paciente con asma tiene sibilancias en la crisis, pero una semana después su pulmón suena normal. ¿Qué lo explica?', opts: ['El músculo del bronquio se aflojó y el tubo se abrió', 'El tejido pulmonar dañado se reparó en esa semana', 'El moco se secó y por eso ya no hay obstrucción'], a: 0, why: 'El asma es obstrucción reversible: el músculo que apretaba la manguera se relaja. Si el daño fuera permanente (como en la EPOC), no volvería a la normalidad.' } },
        { h: '2. Qué la irrita y qué siente la paciente', html: `
<p>La manguera nerviosa se aprieta con <b>desencadenantes</b>: alérgenos (polvo, polen, mascotas), <b>infecciones virales</b>, ejercicio, aire frío, humo, reflujo, <b>aspirina o AINE</b> en algunas personas y <b>betabloqueadores</b>.</p>
<p>¿Por qué los betabloqueadores? El músculo bronquial se relaja cuando se estimula su <b>receptor beta-2</b> (así funciona el salbutamol). Un betabloqueador tapa ese “botón de relajar”, <b>incluso en gotas para los ojos</b>.</p>
<p>Los síntomas salen del mecanismo:</p>
<ul><li>el aire que pasa por un tubo estrecho <b>silba</b>: <b>sibilancias</b>;</li>
<li>sacar el aire cuesta más que meterlo: <b>disnea</b> y <b>opresión</b> en el pecho;</li>
<li>la pared irritada y el moco provocan <b>tos</b>, típicamente <b>de noche o de madrugada</b>.</li></ul>
<p>Todo es <b>variable</b>: va y viene según los desencadenantes.</p>`,
          check: { q: 'Paciente con asma controlada empieza gotas de timolol para glaucoma y a los días tiene una crisis. ¿Por qué?', opts: ['El timolol causa una alergia al polen', 'Las gotas le provocan reflujo nocturno', 'Bloquea el receptor que relaja el bronquio'], a: 2, why: 'El timolol es un betabloqueador: tapa el receptor beta-2 que relaja el músculo bronquial, y la manguera se aprieta. Por eso se evitan los betabloqueadores no selectivos en asma.' } },
        { h: '3. Cómo se demuestra: la espirometría', html: `
<p>En la <b>espirometría</b> la paciente sopla lo más fuerte que puede. Se miden dos cosas:</p>
<ul><li><b>FEV₁</b>: el aire que saca en el <b>primer segundo</b>;</li>
<li><b>FVC</b>: todo el aire que saca.</li></ul>
<p>Si la manguera está apretada, el primer segundo sale poco aire: <b>FEV₁/FVC menor de 0.7</b> = obstrucción.</p>
<p>Luego se le da <b>salbutamol</b> y sopla otra vez. Si el FEV₁ sube <b>≥12 % y ≥200 mL</b>, el apretón se soltó: obstrucción <b>reversible</b>, eso es asma.</p>
<p>¿Y si el día del estudio la manguera está tranquila y todo sale normal? Entonces se provoca a propósito con el <b>reto con metacolina</b>: si el FEV₁ cae ≥20 %, el bronquio es hiperreactivo. Otra opción es medir el flujo pico varios días: si varía <b>más de 10 %</b>, apoya asma.</p>`,
          check: { q: 'Joven con tos nocturna y sibilancias que van y vienen. Hoy su espirometría salió normal. ¿Qué haces?', opts: ['Descartas asma porque salió normal', 'Pides un reto con metacolina', 'Pides solo una radiografía de tórax'], a: 1, why: 'Entre crisis la manguera puede estar abierta y la espirometría salir normal. La metacolina irrita el bronquio a propósito: si se cierra de más, es asma.' } },
        { h: '4. El tratamiento diario: calmar la pared, no solo aflojar el músculo', html: `
<p>El <b>salbutamol</b> (un SABA: broncodilatador de acción corta) afloja el músculo en minutos, pero <b>no toca la inflamación</b>. Usarlo solo es apagar la alarma sin apagar el fuego: la pared sigue inflamada y <b>aumenta el riesgo de crisis graves y de muerte</b>. Por eso <b>nunca SABA solo</b>.</p>
<p>Hoy (GINA) el inhalador preferido es <b>budesonida-formoterol</b>:</p>
<ul><li><b>budesonida</b> = corticoide inhalado que calma la pared;</li>
<li><b>formoterol</b> = broncodilatador que actúa rápido y dura horas.</li></ul>
<p>Asma leve: lo usa <b>solo cuando tiene síntomas</b> (a demanda). Si no se controla, lo usa <b>diario y también como rescate</b> (MART) y se sube la dosis. En el paso más alto se agrega tiotropio o un <b>biológico</b> y se refiere.</p>
<p class="small muted">Antes de subir de paso revisa técnica del inhalador y apego. Enjuagarse la boca evita la candidiasis oral.</p>`,
          check: { q: 'Paciente con asma leve usa solo salbutamol cuando silba, unas dos veces al mes. ¿Qué cambias?', opts: ['Budesonida-formoterol cuando tenga síntomas', 'Salbutamol diario aunque no tenga síntomas', 'Un broncodilatador largo sin corticoide'], a: 0, why: 'Cada vez que usa budesonida-formoterol también recibe corticoide y calma la pared. Más salbutamol o un broncodilatador largo sin corticoide dejan la inflamación sin tratar.' } },
        { h: '5. La crisis: cuando la manguera casi se cierra', html: `
<p>En una crisis grave la paciente <b>habla en palabras sueltas</b>, respira a más de 30 por minuto, su FC pasa de 120 y su saturación baja de 90 %.</p>
<p>El tratamiento ataca las dos partes:</p>
<ul><li><b>oxígeno</b> (meta SatO₂ 93–95 %);</li>
<li><b>salbutamol</b> inhalado cada 20 minutos la primera hora, más <b>ipratropio</b> si es grave: aflojan el músculo;</li>
<li><b>esteroide sistémico temprano</b> (prednisona oral o metilprednisolona IV): calma la pared;</li>
<li><b>sulfato de magnesio 2 g IV</b> si no responde: relaja el músculo por otra vía.</li></ul>
<p><b>Señales de agotamiento</b>: somnolencia, <b>tórax silencioso</b> (pasa tan poco aire que ya ni silba) y <b>PaCO₂ normal o alta</b>. Respirando rápido, la paciente debería “soplar” el CO₂ y tenerlo bajo; si sube, ya no puede más. Eso es <b>intubación</b>.</p>`,
          check: { q: 'Crisis asmática tras 1 hora de tratamiento: está somnolienta, ya casi no silba y su PaCO₂ es 45. ¿Qué significa?', opts: ['Mejora: ya no tiene sibilancias', 'Está estable: su CO₂ es normal', 'Se agota: prepárate para intubar'], a: 2, why: 'Con taquipnea el CO₂ debería estar bajo; uno “normal” con somnolencia y tórax silencioso indica que los músculos se cansaron y casi no entra aire.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Síntomas variables + FEV₁/FVC menor de 0.7 que mejora <b>≥12 % y 200 mL</b> con salbutamol → <b>asma</b>. Espirometría normal con sospecha → <b>reto con metacolina</b>.</li>
<li>Asma leve → <b>budesonida-formoterol a demanda</b>. <b>Nunca SABA solo</b>.</li>
<li>Crisis: O₂, salbutamol (± ipratropio), <b>esteroide sistémico</b>; si no responde → <b>sulfato de magnesio IV</b>.</li>
<li>Somnolencia, tórax silencioso y <b>PaCO₂ normal o alta</b> → <b>intubar</b>.</li>
<li>Asma + <b>pólipos nasales</b> + crisis con aspirina o AINE → <b>triada de Samter</b>: evitar AINE, montelukast.</li></ul>
<p><b>Trampa clásica</b>: un “betabloqueador inocente”, incluso en gotas para glaucoma, o un AINE para el dolor, como causa de broncoespasmo grave.</p>`,
          check: { q: 'Mujer con asma y pólipos nasales tiene broncoespasmo una hora después de tomar ibuprofeno. ¿Qué tiene?', opts: ['Asma inducida por el ejercicio', 'Triada de Samter (EREA)', 'Disfunción de cuerdas vocales'], a: 1, why: 'Asma + pólipos nasales + reacción a aspirina o AINE es la enfermedad respiratoria exacerbada por aspirina (Samter): se evitan los AINE y ayuda el montelukast.' } }
      ] }
  }
};
