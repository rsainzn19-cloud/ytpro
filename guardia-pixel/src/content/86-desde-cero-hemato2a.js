// “Entiéndelo desde cero” · Hematología (grupo hemato2a): anemias hemolíticas, leucemias agudas, linfomas y LLC.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una analogía por tema: coches en la carretera y el deshuesadero (hemoliticas) · la fábrica tomada por aprendices (leucemias) ·
// cuarteles de policía con policías rebeldes (linfo).
export default {
  facil: {
    hemoliticas: { title: 'Anemias hemolíticas desde cero', intro: 'Piensa en los eritrocitos como coches en una carretera. Al terminar vas a poder confirmar una hemólisis, decir dónde se rompe el eritrocito y encontrar la causa con el Coombs y el frotis.',
      steps: [
        { h: '1. Coches que se retiran antes de tiempo', html: `
<p>Piensa en los eritrocitos como <b>coches</b> que circulan por una carretera (tus vasos). Cada coche dura unos <b>120 días</b>; después lo retiran en el <b>deshuesadero</b>: los macrófagos del <b>bazo</b> y del hígado.</p>
<p>En la <b>hemólisis</b> los coches se destruyen <b>antes de tiempo</b>. La fábrica (la médula ósea) lo nota y saca coches nuevos a toda prisa: los <b>reticulocitos</b> (eritrocitos recién salidos) suben.</p>
<p>Si la fábrica alcanza a reponer lo que se pierde, puede no haber anemia: es una <b>hemólisis compensada</b>. Si no alcanza, aparece la anemia.</p>
<p>Ante cualquier anemia hemolítica te vas a hacer tres preguntas: <b>¿hay hemólisis?</b>, <b>¿dónde se rompe el coche?</b> (en la carretera o en el deshuesadero) y <b>¿por qué se rompe?</b> (venía mal de fábrica o algo lo ataca).</p>`,
          check: { q: 'Paciente con hemólisis conocida: hemoglobina normal y reticulocitos muy altos. ¿Cómo se explica?', opts: ['La hemólisis ya se detuvo por completo', 'La médula todavía no lo ha notado', 'La médula repone todo lo que se rompe'], a: 2, why: 'Los reticulocitos altos dicen que la fábrica trabaja a marchas forzadas. Si repone tanto como se destruye, la hemoglobina se mantiene: hemólisis compensada.' } },
        { h: '2. Las huellas de un coche destruido', html: `
<p>Cuando un eritrocito se rompe, deja <b>huellas en la sangre</b>. Cada una tiene su porqué:</p>
<ul><li><b>LDH alta</b>: es una enzima que estaba dentro del eritrocito y se sale al romperse.</li>
<li><b>Bilirrubina indirecta alta</b>: la hemoglobina se degrada a bilirrubina; si llega mucha, se acumula y da <b>ictericia</b> (piel y ojos amarillos).</li>
<li><b>Haptoglobina baja</b>: es la <b>grúa</b> que recoge la hemoglobina suelta. Cada grúa se lleva su carga y no regresa, así que se agotan.</li>
<li><b>Reticulocitos altos</b>: la médula responde.</li></ul>
<p>Con estas huellas sabes que <b>sí hay hemólisis</b>. Luego el <b>frotis</b> (la sangre vista al microscopio) te enseña la forma de los coches dañados, y esa forma orienta la causa.</p>`,
          check: { q: 'Paciente con anemia, LDH alta, bilirrubina indirecta alta y reticulocitos altos. ¿Cómo esperas la haptoglobina?', opts: ['Baja, porque se gasta al recoger hemoglobina', 'Alta, porque el hígado fabrica más grúas', 'Normal, porque no cambia con la hemólisis'], a: 0, why: 'La haptoglobina se une a la hemoglobina libre y ese complejo se elimina, así que se consume. Cuando la ruptura es dentro del vaso llega a ser indetectable.' } },
        { h: '3. ¿Dónde se rompe: en la carretera o en el deshuesadero?', html: `
<p><b>Intravascular</b>: el coche <b>explota en plena carretera</b> (dentro del vaso). La hemoglobina queda suelta, se acaban las grúas (<b>haptoglobina indetectable</b>) y lo que sobra se filtra en el riñón: <b>orina oscura</b> (hemoglobinuria). Las células del riñón guardan ese hierro y, al caerse días después, lo sueltan en la orina: <b>hemosiderinuria</b>. Ejemplos (los verás adelante): déficit de G6PD, vasos pequeños o válvulas mecánicas que cortan eritrocitos y HPN; también la transfusión de sangre incompatible (ABO) y la malaria.</p>
<p><b>Extravascular</b>: el coche llega al <b>deshuesadero antes de tiempo</b>, porque los macrófagos del bazo e hígado lo ven rígido o “marcado” con anticuerpos. El bazo trabaja de más y <b>crece</b> (esplenomegalia). Ahí la hemoglobina se vuelve bilirrubina: <b>ictericia</b> y <b>cálculos</b> en la vesícula. Ejemplos: esferocitosis hereditaria, anemia autoinmune caliente, drepanocitosis y talasemias.</p>`,
          check: { q: 'Hombre joven con orina color refresco de cola dos días después de empezar primaquina; no tiene el bazo grande. ¿Dónde se rompen sus eritrocitos?', opts: ['En el bazo, que los atrapa por rígidos', 'Dentro de los vasos, en plena circulación', 'En la médula, antes de salir a la sangre'], a: 1, why: 'La orina oscura es hemoglobina libre que se filtró en el riñón, y eso pasa cuando el eritrocito se rompe dentro del vaso. La ruptura en el bazo da bazo grande e ictericia, no orina oscura.' } },
        { h: '4. ¿Por qué se rompe? Primero, el Coombs', html: `
<p>El <b>Coombs directo</b> busca si el coche trae <b>“multas” pegadas</b>: anticuerpos o complemento (proteínas de defensa) sobre el eritrocito. Si es <b>positivo</b>, el problema es <b>inmune</b>: tu propio cuerpo lo ataca. Es la anemia hemolítica autoinmune (<b>AHAI</b>).</p>
<ul><li><b>AHAI caliente</b>: anticuerpo <b>IgG</b> que se pega a la temperatura del cuerpo. El bazo le muerde pedazos de membrana y el coche queda como bolita: <b>esferocitos</b>. Se asocia a <b>lupus</b>, <b>leucemia linfocítica crónica (LLC)</b>, linfomas y fármacos. Tratamiento: <b>prednisona 1 mg/kg</b>; si no responde, <b>rituximab</b>.</li>
<li><b>Crioaglutininas</b> (AHAI fría): anticuerpo <b>IgM</b> que se pega con el frío y activa el complemento (Coombs positivo para <b>C3</b>, una pieza del complemento). Los dedos se ponen morados en el frío (<b>acrocianosis</b>). Aparece tras <b>Mycoplasma</b> o mononucleosis, o con linfomas. Lo primero es <b>evitar el frío</b>; si la anemia da síntomas, <b>rituximab</b> (o sutimlimab, que frena el complemento). Los esteroides sirven poco.</li></ul>`,
          check: { q: 'Mujer con lupus, anemia, esferocitos en el frotis y Coombs positivo para IgG. ¿Con qué empiezas?', opts: ['Prednisona 1 mg/kg al día', 'Esplenectomía programada', 'Evitar el frío y abrigarla'], a: 0, why: 'IgG a temperatura corporal con esferocitos es AHAI caliente: el esteroide frena al anticuerpo. Evitar el frío es para la IgM, y si el esteroide falla sigue el rituximab, no la cirugía.' } },
        { h: '5. Coombs negativo: el coche venía mal de fábrica', html: `
<p>Si no hay multas, el eritrocito puede ser <b>defectuoso desde que nació</b> (hereditario). Hay tres defectos de fábrica:</p>
<ul><li><b>Carrocería</b>: en la <b>esferocitosis hereditaria</b> falla una proteína del esqueleto de la membrana (espectrina o anquirina). El eritrocito queda como bolita rígida (<b>esferocito</b>, con <b>CHCM alta</b>: hemoglobina muy concentrada) y el bazo lo atrapa: bazo grande y cálculos. Suele haber familiares afectados. Prueba: <b>EMA por citometría</b> (mide una proteína de la membrana). Se da <b>ácido fólico</b>; esplenectomía si es grave (vacunar antes).</li>
<li><b>Pintura antióxido</b>: en el <b>déficit de G6PD</b> (ligado al X, casi siempre hombres) el eritrocito no se defiende de los <b>oxidantes</b>: infecciones, <b>habas, sulfas, primaquina</b>, dapsona. Se ven <b>cuerpos de Heinz</b> (hemoglobina dañada pegada por dentro) y <b>células mordidas</b> (el bazo les arranca ese pedazo).</li>
<li><b>Lo de adentro</b>: en la <b>drepanocitosis</b> la hemoglobina anormal (<b>HbS</b>) deforma la célula en hoz y tapa vasos pequeños (crisis de dolor).</li></ul>`,
          check: { q: 'Joven con anemia, ictericia, bazo grande, esferocitos, CHCM alta y Coombs negativo; su madre tiene lo mismo. ¿Qué es?', opts: ['AHAI caliente por IgG', 'Déficit de la enzima G6PD', 'Esferocitosis hereditaria'], a: 2, why: 'Esferocitos sin anticuerpos pegados y con herencia familiar apuntan a una membrana defectuosa. Con Coombs positivo, esos esferocitos serían de una AHAI caliente.' } },
        { h: '6. Coombs negativo adquirido: baches en el camino o coche sin escudo', html: `
<p>Si no es inmune ni hereditario, piensa en dos causas que aparecen en la vida adulta:</p>
<ul><li><b>Baches y vidrios en el camino</b> (hemólisis <b>microangiopática</b>): coágulos pequeños dentro de los vasos o una <b>válvula mecánica</b> cortan los eritrocitos en pedazos: <b>esquistocitos</b>. Si además las plaquetas están bajas, piensa en <b>PTT</b> (púrpura trombocitopénica trombótica), <b>SUH</b> (síndrome urémico hemolítico), CID (coagulación que se gasta) o HELLP (en el embarazo). Es una urgencia.</li>
<li><b>Coche sin escudo</b>: en la <b>hemoglobinuria paroxística nocturna (HPN)</b> una mutación adquirida le quita al eritrocito sus escudos contra el complemento (<b>CD55 y CD59</b>), y el complemento lo rompe dentro del vaso. Tríada: <b>hemólisis</b> con orina oscura, <b>trombosis en sitios raros</b> (venas del hígado o del cerebro) y <b>citopenias</b> (leucocitos o plaquetas bajos). Diagnóstico: <b>citometría de flujo</b>. Tratamiento: <b>eculizumab</b> o ravulizumab, que bloquean el complemento; antes se pone la <b>vacuna antimeningocócica</b>, porque sin complemento el cuerpo no frena al meningococo.</li></ul>`,
          check: { q: 'Hombre de 35 años con hemólisis Coombs negativo, citopenias leves y trombosis de las venas del hígado. ¿Qué estudio pides?', opts: ['Medir la enzima G6PD en la crisis', 'Citometría de flujo para CD55 y CD59', 'Prueba EMA para buscar esferocitosis'], a: 1, why: 'Hemólisis, trombosis en un sitio raro y citopenias forman la tríada de la HPN. La citometría demuestra que a las células les faltan los escudos CD55 y CD59.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li><b>Esferocitos + Coombs negativo</b> = esferocitosis hereditaria. <b>Esferocitos + Coombs positivo (IgG)</b> = AHAI caliente.</li>
<li>AHAI caliente: primera línea <b>prednisona 1 mg/kg</b>; segunda línea <b>rituximab</b>.</li>
<li>Crioaglutininas (IgM, C3, después de Mycoplasma): <b>evitar el frío</b>; los esteroides sirven poco.</li>
<li>HPN: <b>citometría de flujo</b>; <b>eculizumab con vacuna antimeningocócica</b>.</li>
<li>Fiebre, dolor lumbar, hipotensión y orina roja minutos después de transfundir: <b>reacción hemolítica ABO</b>. <b>Detén la transfusión</b>.</li></ul>
<p><b>La trampa</b>: medir la G6PD <b>durante la crisis</b> puede salir normal, porque ya se rompieron los eritrocitos viejos (los de menos enzima) y quedan los jóvenes, que tienen más. Mídela <b>2 a 3 meses después</b>.</p>` }
      ] },

    leucemias: { title: 'Leucemias agudas desde cero', intro: 'Piensa en la médula ósea como una fábrica tomada por aprendices que nunca se gradúan. Al terminar vas a poder explicar los síntomas, distinguir LMA, LLA, LPA y SMD, y saber qué urgencia atender primero.',
      steps: [
        { h: '1. Una fábrica tomada por aprendices', html: `
<p>La <b>médula ósea</b> es una fábrica. Ahí entran <b>aprendices</b> (células jóvenes llamadas <b>blastos</b>) que se capacitan y se gradúan como trabajadores maduros: <b>eritrocitos</b> (llevan oxígeno), <b>neutrófilos</b> (pelean contra bacterias) y <b>plaquetas</b> (tapan fugas).</p>
<p>En una <b>leucemia aguda</b>, un aprendiz sufre un daño en su ADN con dos efectos: <b>nunca se gradúa</b> (no madura) y <b>se copia sin parar</b>.</p>
<p>Sus copias llenan la fábrica y <b>no dejan trabajar</b> a los demás. Por eso faltan los tres productos al mismo tiempo (<b>pancitopenia</b>), aunque a veces la sangre esté llena de blastos.</p>
<p>Si el aprendiz dañado era de la línea <b>mieloide</b> (la que hace neutrófilos, eritrocitos y plaquetas), es <b>LMA</b> (leucemia mieloide aguda). Si era de la línea de los <b>linfocitos</b>, es <b>LLA</b> (leucemia linfoblástica aguda).</p>`,
          check: { q: 'Paciente con 80,000 leucocitos por µL, casi todos blastos, y neumonías de repetición. ¿Por qué se infecta?', opts: ['La fiebre alta apaga la fábrica de anticuerpos', 'Los blastos no pelean y desplazan a los neutrófilos', 'Los leucocitos altos destruyen bacterias de más'], a: 1, why: 'Muchos leucocitos no es lo mismo que muchas defensas. Los blastos son aprendices que no saben pelear y ocupan el lugar donde se harían los neutrófilos maduros.' } },
        { h: '2. Lo que siente el paciente: la fábrica no entrega', html: `
<p>Los síntomas salen de lo que <b>falta</b>:</p>
<ul><li>Sin eritrocitos: <b>anemia</b>, con cansancio, palidez y falta de aire.</li>
<li>Sin neutrófilos: <b>neutropenia</b>, con <b>fiebre e infecciones</b>.</li>
<li>Sin plaquetas: <b>trombocitopenia</b>, con <b>petequias</b> (puntitos rojos) y sangrado de encías y nariz.</li></ul>
<p>Los leucocitos totales pueden salir <b>altos, normales o bajos</b>: depende de cuántos blastos salgan de la médula a la sangre, porque el contador los suma como leucocitos. Si los blastos son muchísimos (más de 100,000), la sangre se espesa y tapa vasos pequeños: <b>leucostasis</b> (falta de aire, confusión). Se bajan rápido con hidroxiurea o con la quimioterapia.</p>
<p>Lo más urgente: <b>fiebre (38.3 °C una vez, o 38 °C durante una hora) con neutrófilos menores de 500</b>. Toma hemocultivos y da un antibiótico que cubra <i>Pseudomonas</i> (cefepime, piperacilina-tazobactam o meropenem) en <b>menos de 60 minutos</b>.</p>`,
          check: { q: 'Paciente con leucemia en quimioterapia: temperatura de 38.6 °C y 300 neutrófilos. ¿Qué haces?', opts: ['Paracetamol y revalorar en 24 horas', 'Esperar el cultivo para elegir antibiótico', 'Hemocultivos y antibiótico en menos de 1 hora'], a: 2, why: 'Sin neutrófilos el cuerpo no frena a la bacteria y la sepsis avanza en horas. Por eso no se espera ningún resultado para iniciar el antibiótico de amplio espectro.' } },
        { h: '3. Cómo se confirma y cuál de las dos es', html: `
<p>Para saber qué pasa dentro de la fábrica hay que entrar: <b>aspirado y biopsia de médula ósea</b>. La cifra clásica es <b>20% o más de blastos</b> (con ciertas alteraciones genéticas, como la de la LPA, basta con menos). Luego se estudian los blastos al microscopio, por <b>citometría de flujo</b> (las “etiquetas” de su superficie) y por sus <b>genes</b> (citogenética), que dan el pronóstico.</p>
<ul><li><b>LMA</b>: sobre todo <b>adultos mayores</b> (mediana ~68 años). Pista al microscopio: <b>bastones de Auer</b> (agujas rojas dentro del blasto) y <b>mieloperoxidasa</b> positiva (una enzima de la línea mieloide). Si viene de monocitos, puede meterse en las <b>encías</b> (hinchadas) y en la piel.</li>
<li><b>LLA</b>: la leucemia más común en <b>niños</b> (2 a 5 años). Marcador <b>TdT</b> (una enzima de los linfoblastos). Se mete en ganglios, hígado, bazo, hueso (<b>dolor óseo</b>), <b>sistema nervioso</b> y <b>testículo</b>. La LLA-T del adolescente da una <b>masa en el mediastino</b>.</li></ul>`,
          check: { q: 'Niño de 4 años con dolor en las piernas, ganglios, bazo grande y blastos TdT positivos. ¿Qué tiene?', opts: ['Leucemia linfoblástica aguda', 'Leucemia mieloide aguda', 'Síndrome mielodisplásico'], a: 0, why: 'Niño pequeño con dolor óseo, órganos grandes y TdT positiva es LLA. La LMA es sobre todo de adultos mayores y el SMD es raro en niños.' } },
        { h: '4. LPA: la leucemia que sangra', html: `
<p>La <b>leucemia promielocítica aguda (LPA)</b> es un tipo de LMA. Aquí el aprendiz se atora en una etapa precisa, el <b>promielocito</b>, por un intercambio de pedazos entre los cromosomas 15 y 17: <b>t(15;17) PML::RARA</b>.</p>
<p>Los gránulos de los promielocitos <b>activan la coagulación y gastan los factores</b>: aparece <b>CID</b>, coagulación intravascular diseminada (fibrinógeno bajo, dímero D alto), y el paciente puede morir de una <b>hemorragia cerebral</b> en los primeros días.</p>
<p>La buena noticia: el <b>ácido transretinoico (ATRA)</b> <b>obliga a los aprendices a graduarse</b>. Se inicia <b>en cuanto la sospechas</b>, sin esperar la prueba genética. Al confirmarla se combina con <b>trióxido de arsénico</b>. Se cura más del <b>90%</b>.</p>
<p>Cuidado: al madurar de golpe, esas células pueden irse a los pulmones. Es el <b>síndrome de diferenciación</b> (fiebre, falta de aire, infiltrados, derrames, aumento de peso) y se trata con <b>dexametasona</b>.</p>`,
          check: { q: 'Joven con encías que sangran, promielocitos en sangre y fibrinógeno bajo. El estudio genético tarda 3 días. ¿Qué haces?', opts: ['Esperar el resultado de PML::RARA', 'Iniciar ATRA desde hoy mismo', 'Dar heparina para frenar la CID'], a: 1, why: 'En la LPA se muere de hemorragia en los primeros días. El ATRA hace madurar a los promielocitos y frena la CID, así que basta la sospecha para darlo.' } },
        { h: '5. Síndrome mielodisplásico: la fábrica que hace productos chuecos', html: `
<p>En el <b>síndrome mielodisplásico (SMD)</b> el aprendiz dañado <b>sí se gradúa, pero mal</b>. La fábrica está llena y trabajando, pero muchos productos salen chuecos (<b>displasia</b>) y se tiran ahí mismo, dentro de la médula (<b>hematopoyesis ineficaz</b>). Resultado: médula llena y sangre con pocas células (<b>citopenias</b>).</p>
<ul><li>Típico: <b>adulto mayor</b> con <b>anemia macrocítica</b> (eritrocitos grandes) y B12 y folato normales.</li>
<li>Frotis: neutrófilos con pocos lóbulos (<b>pseudo-Pelger-Huët</b>) y pocos gránulos.</li>
<li>Médula displásica con <b>blastos menores de 20%</b>. Si llegan a 20%, ya es LMA: el SMD puede <b>progresar</b>.</li></ul>
<p>Tratamiento: si el riesgo es bajo, transfusiones, eritropoyetina y <b>lenalidomida si tiene del(5q)</b> (le falta un pedazo del cromosoma 5). Si es alto, <b>azacitidina</b>. Lo único que cura es el <b>trasplante alogénico</b> (médula de un donador).</p>`,
          check: { q: 'Hombre de 75 años con anemia macrocítica, B12 y folato normales y neutrófilos de dos lóbulos. ¿Qué sospechas?', opts: ['Macrocitosis por hipotiroidismo', 'Macrocitosis por alcohol', 'Síndrome mielodisplásico'], a: 2, why: 'Eritrocitos grandes sin falta de B12 ni folato, con neutrófilos mal segmentados, es displasia: la médula fabrica, pero mal. El alcohol y el hipotiroidismo agrandan los eritrocitos, pero no deforman los neutrófilos. Se confirma con aspirado de médula.' } },
        { h: '6. Tratamiento: vaciar la fábrica y limpiar los escombros', html: `
<p>La meta es <b>vaciar la fábrica de blastos</b> para que vuelvan a trabajar las células sanas:</p>
<ul><li><b>LMA</b> en quien aguanta quimioterapia fuerte: inducción <b>“7+3”</b> (citarabina 7 días + una antraciclina, como daunorrubicina, 3 días). Si no la aguanta: <b>venetoclax + azacitidina</b>.</li>
<li><b>LLA</b>: tratamiento por fases durante 2 a 3 años, con <b>quimioterapia en el líquido cefalorraquídeo</b>, porque los blastos se esconden en el sistema nervioso. Si tiene <b>cromosoma Filadelfia</b> (intercambio de pedazos entre los cromosomas 9 y 22, <b>BCR::ABL1</b>), se agrega una pastilla que apaga esa proteína anormal: un <b>inhibidor de tirosina cinasa</b> (imatinib, dasatinib o ponatinib).</li></ul>
<p>Al destruir millones de células de golpe, su contenido se derrama: <b>síndrome de lisis tumoral</b>. Suben el <b>potasio, el fósforo y el ácido úrico</b>, baja el <b>calcio</b> (se pega al fósforo) y el riñón se tapa (<b>lesión renal aguda</b>). Se previene con <b>hidratación + alopurinol</b>; rasburicasa si el riesgo es alto, pero <b>nunca en déficit de G6PD</b>.</p>`,
          check: { q: 'Paciente con LLA y déficit de G6PD, 48 horas después de iniciar quimioterapia: potasio y fósforo altos, calcio bajo. ¿Qué fármaco evitas?', opts: ['Rasburicasa', 'Alopurinol', 'Solución salina'], a: 0, why: 'Es lisis tumoral. La rasburicasa produce agua oxigenada al degradar el ácido úrico, y un eritrocito sin G6PD no se defiende de ella: hemólisis y metahemoglobinemia.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Diagnóstico de leucemia aguda: <b>aspirado y biopsia de médula</b> con citometría y citogenética; cifra clásica <b>20% o más de blastos</b>.</li>
<li><b>Bastones de Auer</b> = LMA. <b>TdT</b> en un niño = LLA.</li>
<li>Promielocitos + CID = <b>LPA</b>, t(15;17): <b>“ATRA ya”</b>, sin esperar la genética.</li>
<li>LMA en paciente apto: <b>“7+3”</b>; no apto: venetoclax + azacitidina. SMD con del(5q): <b>lenalidomida</b>.</li>
<li>Fiebre + neutrófilos menores de 500: antibiótico antipseudomonas en <b>menos de 60 minutos</b>.</li></ul>
<p><b>La trampa</b>: dar <b>rasburicasa</b> a un paciente con <b>déficit de G6PD</b>. Causa hemólisis y metahemoglobinemia: pregunta o mide la G6PD antes de darla.</p>` }
      ] },

    linfo: { title: 'Linfomas y LLC desde cero', intro: 'Piensa en los ganglios como cuarteles de policía. Al terminar vas a saber cuándo un ganglio es sospechoso, cómo se confirma, y distinguir Hodgkin, no Hodgkin y LLC con su tratamiento.',
      steps: [
        { h: '1. Los ganglios: cuarteles de policía', html: `
<p>Tus <b>ganglios linfáticos</b> son <b>cuarteles de policía</b> repartidos a lo largo de unos caminos (los vasos linfáticos). Ahí viven y se entrenan los <b>linfocitos</b>, los policías del sistema inmune. Si hay una infección cerca, el cuartel se llena de policías, se inflama y <b>duele</b>; cuando termina, vuelve a su tamaño.</p>
<p>Para entrenarse, los linfocitos B <b>cortan y pegan su propio ADN</b> (así fabrican anticuerpos nuevos). Si en ese corte y pegue hay un error, un policía se vuelve <b>rebelde</b>: no muere cuando debe o se copia sin parar.</p>
<p>Un <b>linfoma</b> es eso: un clon de policías rebeldes que <b>llena el cuartel</b>. El ganglio crece <b>sin dolor</b> y <b>no se va</b>. Si los rebeldes viven sobre todo en la sangre y la médula, se llama <b>leucemia</b>, como la <b>leucemia linfocítica crónica (LLC)</b>.</p>`,
          check: { q: 'Ganglio en el cuello de 1 cm, doloroso, que apareció con una faringitis hace 5 días. ¿Qué es lo más probable?', opts: ['Un cuartel inflamado por la infección', 'Un linfoma de crecimiento muy rápido', 'Una leucemia linfocítica crónica'], a: 0, why: 'El ganglio reactivo aparece con la infección, duele y se va cuando esta pasa. El del linfoma no duele, crece y sigue ahí semanas después.' } },
        { h: '2. Cuándo sospechar y cómo confirmarlo', html: `
<p>Un ganglio es <b>sospechoso</b> si mide <b>más de 2 cm</b>, es duro, <b>no duele</b>, dura <b>más de 4 a 6 semanas</b> o está arriba de la clavícula (<b>supraclavicular</b>).</p>
<p>Los rebeldes sueltan sustancias inflamatorias (citocinas) que dan los <b>síntomas B</b>: <b>fiebre</b> mayor de 38 °C, <b>sudoración nocturna</b> que empapa y <b>pérdida de más del 10% del peso</b> en 6 meses.</p>
<p>Para confirmar hay que ver <b>cómo está organizado todo el cuartel</b>, no solo a unos cuantos policías. Por eso se hace <b>biopsia escisional</b> (sacar el ganglio completo) o, si no se puede, con aguja gruesa. La <b>aspiración con aguja fina no basta</b>: saca células sueltas y pierde la arquitectura.</p>
<p>Después, un <b>PET-CT</b> (tomografía que enciende las zonas con tumor activo) cuenta cuántos cuarteles están tomados (estadificación de <b>Lugano</b>): I, una región; II, dos o más del mismo lado del diafragma; III, de los dos lados; IV, extendido fuera de los ganglios (médula ósea, hígado, pulmón).</p>`,
          check: { q: 'Hombre con un ganglio supraclavicular de 3 cm, duro y sin dolor desde hace 2 meses. ¿Qué estudio confirma el diagnóstico?', opts: ['Aspiración con aguja fina', 'Ultrasonido del cuello', 'Biopsia escisional del ganglio'], a: 2, why: 'El linfoma se diagnostica por cómo están acomodadas las células dentro del ganglio. La aguja fina solo trae células sueltas y el ultrasonido no ve células.' } },
        { h: '3. Hodgkin: pocos rebeldes que arman un gran alboroto', html: `
<p>En el <b>linfoma de Hodgkin</b> los rebeldes son muy pocos: las células de <b>Reed-Sternberg</b> (grandes, con dos núcleos como “ojos de búho”; marcadores <b>CD15 y CD30</b>), menos del 2% del tumor. El resto son células inflamatorias normales que ellas llaman con sus citocinas. Por eso hay síntomas B y a veces <b>comezón</b> (prurito) y <b>dolor en el ganglio al tomar alcohol</b>.</p>
<ul><li>Edades: <b>20 a 30</b> y <b>más de 55 años</b>. Se asocia al virus de Epstein-Barr.</li>
<li>Empieza en el <b>cuello o el mediastino</b> y avanza <b>de un cuartel al vecino</b> (diseminación <b>contigua</b>).</li>
<li>Subtipo más común: <b>esclerosis nodular</b> (persona joven con masa en el mediastino).</li>
<li>Tratamiento clásico: <b>ABVD</b> (± radioterapia si está limitado). En etapas avanzadas hoy se <b>cambia la bleomicina</b> (la B) por brentuximab (A+AVD) o nivolumab. Se cura <b>más del 80%</b>.</li></ul>
<p class="small muted">Efectos tardíos: la doxorrubicina daña el corazón, la bleomicina el pulmón y la radioterapia del tórax aumenta el cáncer de mama.</p>`,
          check: { q: 'Mujer de 24 años con ganglio en el cuello, masa en el mediastino y comezón. La biopsia muestra células CD15 y CD30 positivas. ¿Qué esquema recibe?', opts: ['Esquema R-CHOP', 'Esquema ABVD', 'Vigilar sin tratar'], a: 1, why: 'Las células CD15+ y CD30+ son de Reed-Sternberg: es Hodgkin, y su esquema clásico es ABVD. R-CHOP es para el difuso de células B grandes y vigilar es para el folicular con poca carga.' } },
        { h: '4. No Hodgkin: lo que importa es la velocidad', html: `
<p>Los <b>linfomas no Hodgkin</b> son más comunes, de <b>adultos mayores</b>, y <b>brincan</b> a cuarteles lejanos y fuera de los ganglios (diseminación <b>no contigua</b>). El error del ADN decide qué tan rápido crecen:</p>
<ul><li><b>Folicular</b>, <b>t(14;18) BCL2</b>: BCL2 impide que el policía muera. Se acumulan <b>lento</b> (indolente). Sin síntomas y con poco tumor: <b>vigilar y esperar</b>.</li>
<li><b>Difuso de células B grandes</b> (el más común): <b>agresivo</b>, masa que crece en semanas. Tratamiento: <b>R-CHOP</b> (o pola-R-CHP).</li>
<li><b>Burkitt</b>, <b>t(8;14) MYC</b>: MYC es el acelerador. Crece rapidísimo y causa <b>lisis tumoral</b>. Al microscopio, macrófagos claros entre células oscuras parecen un “cielo estrellado”.</li>
<li><b>Manto</b>: t(11;14), ciclina D1. <b>MALT gástrico</b> (linfoma del estómago): lo provoca <i>H. pylori</i>; <b>erradicarlo puede curarlo</b>.</li></ul>
<p>La “R” es <b>rituximab</b> (anticuerpo contra CD20, que tienen los linfocitos B). Antes de darlo pide <b>HBsAg y anti-HBc</b>: puede despertar una hepatitis B dormida.</p>`,
          check: { q: 'Hombre de 60 años con ganglios pequeños y sin dolor en varias regiones desde hace 3 años; sin síntomas y con biometría normal. La biopsia muestra t(14;18). ¿Qué haces?', opts: ['Vigilar y esperar', 'R-CHOP de inmediato', 'Radioterapia extensa'], a: 0, why: 'BCL2 hace que los linfocitos no mueran, pero no los acelera: el folicular crece lento. Sin síntomas y con poca carga, tratar antes no alarga la vida.' } },
        { h: '5. LLC: policías viejos que no se jubilan', html: `
<p>En la <b>LLC</b> los rebeldes son linfocitos B <b>maduros</b> que <b>no mueren</b>. No se copian rápido: se van juntando, sobre todo en la <b>sangre</b> y la médula. Es la leucemia más común del adulto mayor (~70 años).</p>
<ul><li>Diagnóstico: <b>5,000 o más linfocitos B monoclonales por µL</b> (todos copias de uno). Frotis: <b>células en mancha</b> (se aplastan al hacer el frotis). Citometría: <b>CD5+, CD19+ y CD23+</b>.</li>
<li>Al ocupar la médula dan anemia y plaquetas bajas. Al estorbar a la inmunidad dan <b>pocos anticuerpos</b> (infecciones) y <b>autoinmunidad</b>: anemia hemolítica autoinmune y plaquetas bajas por anticuerpos (PTI).</li>
<li><b>Solo se trata si está activa</b>: síntomas B, citopenias que empeoran, ganglios o bazo enormes o que crecen, linfocitos que se duplican en menos de 6 meses.</li>
<li>Tratamiento: <b>inhibidores de BTK</b> (ibrutinib, acalabrutinib) o <b>venetoclax + obinutuzumab</b>.</li></ul>`,
          check: { q: 'Mujer de 72 años sin síntomas: 15,000 linfocitos por µL, células en mancha, CD5+ y CD23+, hemoglobina y plaquetas normales. ¿Qué haces?', opts: ['Iniciar ibrutinib', 'Iniciar R-CHOP', 'Vigilar sin tratar'], a: 2, why: 'Es una LLC temprana sin datos de actividad. Tratarla antes no mejora la supervivencia: se vigila y se trata si aparecen síntomas o citopenias.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>Ganglio sospechoso: <b>biopsia escisional</b>, nunca aguja fina.</li>
<li>Hodgkin: <b>Reed-Sternberg CD15+ CD30+</b>, avanza de forma contigua, esquema <b>ABVD</b>.</li>
<li>Difuso de células B grandes: el no Hodgkin <b>más común</b>; <b>R-CHOP</b>.</li>
<li>Translocaciones: <b>“14 con 18 Folicular, 8 con 14 Burkitt, 11 con 14 Manto”</b>.</li>
<li>LLC: <b>CD5+ CD23+</b> y células en mancha. Si un ganglio crece rápido con LDH alta, piensa en <b>transformación de Richter</b> (se volvió un linfoma agresivo).</li></ul>
<p><b>Las trampas</b>: diagnosticar linfoma con <b>aguja fina</b> (pierde la arquitectura del cuartel) y tratar una <b>LLC temprana sin síntomas</b> (no mejora la supervivencia). Y antes de cualquier rituximab, pide <b>HBsAg y anti-HBc</b>.</p>` }
      ] }
  }
};
