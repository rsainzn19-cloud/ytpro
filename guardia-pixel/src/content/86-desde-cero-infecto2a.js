// “Entiéndelo desde cero” · Infectología 2a: laboratorio de microbiología, fiebre de origen desconocido e infecciones intrahospitalarias.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una analogía por tema: investigación policiaca (micro) · alarma de incendio que no se apaga (fod) · casa con puertas abiertas (iaas).
export default {
  facil: {
    micro: { title: 'Laboratorio de microbiología desde cero', intro: 'Piensa en el laboratorio como una investigación policiaca. Al terminar vas a saber qué tinción, qué medio y qué muestra pedir para cada bicho, y cómo leer un antibiograma.',
      steps: [
        { h: '1. Una investigación policiaca', html: `
<p>Cuando un paciente tiene una infección, el laboratorio de micro hace lo mismo que la policía con un sospechoso:</p>
<ul><li><b>Juntar la evidencia</b>: la muestra (sangre, orina, esputo, LCR).</li>
<li><b>Tomarle una foto</b>: la <b>tinción</b>. En minutos dice qué forma y qué color tiene el sospechoso.</li>
<li><b>Darle de comer para que crezca</b>: el <b>cultivo</b>. Cada bicho tiene su comida favorita (su medio de cultivo); cuando crece, se identifica con nombre y apellido.</li>
<li><b>Probar qué arma lo detiene</b>: el <b>antibiograma</b>, que dice a qué antibióticos es sensible.</li></ul>
<p>La regla de oro es la de cualquier escena del crimen: <b>primero se junta la evidencia y después se limpia</b>. Si das el antibiótico antes de tomar los cultivos, el sospechoso se esconde y el cultivo puede salir negativo.</p>`,
          check: { q: 'Llega un paciente con fiebre y sospecha de bacteriemia. ¿Qué haces primero?', opts: ['Dar el antibiótico y luego tomar hemocultivos', 'Tomar hemocultivos y luego dar el antibiótico', 'Pedir solo una tinción de Gram de la sangre'], a: 1, why: 'Una sola dosis de antibiótico puede negativizar los hemocultivos: perderías al sospechoso y la oportunidad de ajustar el tratamiento. Los cultivos se toman antes, sin retrasar el antibiótico más de lo necesario.' } },
        { h: '2. La foto: la tinción de Gram', html: `
<p>La foto más usada es el <b>Gram</b>. Funciona gracias a la <b>pared</b> de la bacteria:</p>
<ul><li>Primero todo se pinta de <b>morado</b> (cristal violeta, que el lugol fija) y luego se lava con <b>alcohol</b>.</li>
<li>Los <b>grampositivos</b> tienen una pared gruesa de <b>peptidoglucano</b>, como una esponja gruesa: atrapan el morado y se quedan <b>morados</b>.</li>
<li>Los <b>gramnegativos</b> tienen una pared delgada y encima una <b>membrana externa con LPS</b> (la endotoxina). El alcohol disuelve esa membrana, la pared delgada no retiene el morado y al final se tiñen de <b>rosa</b> con un segundo colorante (safranina).</li></ul>
<p>Algunos sospechosos <b>no salen bien en la foto</b>: las <b>micobacterias</b> (tienen una pared de cera que no deja entrar el colorante), <i>Mycoplasma</i> (<b>no tiene pared</b>), <i>Treponema</i> (demasiado delgado) y los que viven dentro de las células, como <i>Chlamydia</i> y <i>Rickettsia</i>. <i>Legionella</i> también se tiñe mal.</p>`,
          check: { q: 'Joven con neumonía atípica por Mycoplasma: el Gram del esputo no muestra la bacteria. ¿Por qué?', opts: ['Vive dentro de las células, como Chlamydia', 'Tiene una pared de cera, igual que la TB', 'No tiene pared que retenga el colorante'], a: 2, why: 'El Gram depende de la pared. Mycoplasma no tiene pared, así que no queda ni morado ni rosa; la pared de cera es la de las micobacterias.' } },
        { h: '3. Fotos especiales para sospechosos difíciles', html: `
<p>Cuando el Gram no sirve, hay otras “cámaras”:</p>
<ul><li><b>Ziehl-Neelsen</b>: tiñe a los que tienen <b>pared de cera</b>. El colorante entra con calor y después ni el ácido ni el alcohol lo sacan: por eso se llaman <b>ácido-alcohol resistentes</b>. Ve a <i>Mycobacterium tuberculosis</i>, <i>Nocardia</i> (débil) y <i>Cryptosporidium</i>.</li>
<li><b>Tinta china</b>: pinta el fondo de negro y la <b>cápsula</b> queda como un halo blanco: <i>Cryptococcus</i> en LCR. Hoy se prefiere el <b>antígeno criptocócico</b>, que es más sensible.</li>
<li><b>Plata</b> (Grocott): hongos y <b><i>Pneumocystis</i></b>.</li>
<li><b>Giemsa</b>: parásitos de la sangre, como <b><i>Plasmodium</i></b> (paludismo).</li>
<li><b>KOH</b>: disuelve las células de la piel y deja ver los <b>hongos</b> en piel, uñas y flujo vaginal.</li>
<li><b>Campo oscuro</b>: <b><i>Treponema pallidum</i></b> (sífilis), demasiado delgado para el Gram.</li></ul>`,
          check: { q: 'Paciente con VIH y meningitis: en el LCR se ven levaduras rodeadas de un halo claro. ¿Qué tinción es y qué bicho?', opts: ['Tinta china: Cryptococcus', 'Ziehl-Neelsen: tuberculosis', 'Giemsa: Plasmodium'], a: 0, why: 'El halo es la cápsula, que la tinta china no logra teñir. Cryptococcus es la meningitis por hongos típica del VIH avanzado; hoy se confirma mejor con el antígeno criptocócico.' } },
        { h: '4. El cultivo: darle su comida favorita', html: `
<p>Para identificar al sospechoso lo pones a crecer en un <b>medio de cultivo</b>. Algunos son <b>selectivos</b>: traen algo que no deja crecer a los demás, como una trampa con la carnada exacta.</p>
<ul><li><b>Agar sangre</b>: ves cómo rompe los eritrocitos. <b>α</b> (halo verde, parcial): neumococo. <b>β</b> (halo transparente, total): <i>S. pyogenes</i> y <i>S. aureus</i>. <b>γ</b> (nada): enterococo.</li>
<li><b>Chocolate</b> (sangre calentada que libera los factores <b>V y X</b>): <b><i>H. influenzae</i></b> y <i>Neisseria</i>.</li>
<li><b>Thayer-Martin</b>: chocolate con antibióticos que eliminan a los competidores: <b>gonococo</b>.</li>
<li><b>MacConkey</b>: gramnegativos; los que fermentan lactosa salen <b>rosas</b> (<i>E. coli</i>, <i>Klebsiella</i>).</li>
<li><b>BCYE</b> (carbón, cisteína, hierro): <b><i>Legionella</i></b>.</li>
<li><b>Löwenstein-Jensen</b>: tuberculosis (tarda semanas). <b>Sabouraud</b>: hongos.</li></ul>`,
          check: { q: 'Hombre con secreción uretral purulenta; el Gram muestra diplococos gramnegativos. ¿En qué medio lo siembras?', opts: ['Agar MacConkey', 'Medio BCYE', 'Thayer-Martin'], a: 2, why: 'Diplococos gramnegativos en una uretritis son gonococo. Thayer-Martin es chocolate con antibióticos que frenan a la flora normal de la zona, así el gonococo crece solo.' } },
        { h: '5. El antibiograma: qué arma lo detiene', html: `
<p>Ya sabes quién es; falta saber <b>qué antibiótico</b> lo detiene. Se pone a la bacteria frente a cantidades crecientes de cada antibiótico.</p>
<ul><li><b>CMI</b> (concentración mínima inhibitoria): la <b>menor cantidad</b> de antibiótico que frena el crecimiento visible de la bacteria.</li>
<li>La CMI se compara con el <b>punto de corte</b>: un límite fijado para cada antibiótico según la concentración que alcanza en el cuerpo. Resultado: <b>sensible</b>, <b>intermedio</b> (puede servir con dosis más altas) o <b>resistente</b>.</li>
<li>Cada antibiótico tiene su propio punto de corte, así que <b>no se comparan las CMI de antibióticos distintos</b> entre sí.</li></ul>
<p>Métodos: difusión en disco (Kirby-Bauer: el antibiótico sale del disco y deja un <b>halo</b> sin bacterias, y el tamaño del halo también se compara con el punto de corte de ese antibiótico), E-test y equipos automatizados. Para identificar al bicho en horas se usa <b>MALDI-TOF</b> (reconoce sus proteínas) o PCR.</p>`,
          check: { q: 'E. coli con CMI de ceftriaxona 0.5 y de ciprofloxacino 0.25. ¿Qué concluyes?', opts: ['Hay que ver cada CMI contra su punto de corte', 'Ciprofloxacino es mejor porque su CMI es menor', 'Son iguales porque las dos CMI son bajas'], a: 0, why: 'Cada antibiótico alcanza concentraciones distintas en el cuerpo, por eso tiene su propio punto de corte. Una CMI más baja no hace mejor a un antibiótico si está más cerca de su límite.' } },
        { h: '6. Evidencia limpia: cómo tomar las muestras', html: `
<p>Una mala muestra es como evidencia con las huellas del que limpió la escena: confunde.</p>
<ul><li><b>Hemocultivos</b>: <b>2 o 3 sets</b> (cada set = un frasco aerobio y uno anaerobio) de <b>sitios distintos</b>, <b>antes del antibiótico</b>, 20–30 mL por set. Se toman varios para distinguir infección de contaminación.</li>
<li><b>Contaminante</b>: el <b>estafilococo coagulasa negativo</b> (<i>S. epidermidis</i>) vive en la piel; si crece en <b>1 de 2 sets</b>, lo más probable es que se coló al picar. Pero <b><i>S. aureus</i>, <i>Candida</i> o un gramnegativo nunca se consideran contaminantes</b>, aunque salgan en un solo frasco.</li>
<li><b>Esputo</b>: sirve si tiene <b>más de 25 neutrófilos y menos de 10 células epiteliales</b> por campo; muchas células epiteliales quieren decir que es saliva.</li>
<li><b>Orina</b>: del chorro medio; el corte clásico es <b>10⁵ UFC/mL</b> (unidades formadoras de colonias); si hay síntomas urinarios bastan <b>10² a 10³</b>, y con sonda, <b>10³</b>.</li></ul>`,
          check: { q: 'Paciente con fiebre: en 1 de 2 sets de hemocultivo crece S. aureus. ¿Qué haces?', opts: ['Lo tomas como contaminante y repites', 'Lo tratas como una bacteriemia real', 'Esperas a que crezca en el otro set'], a: 1, why: 'S. aureus rara vez contamina y, si es real y no lo tratas, puede dar endocarditis o abscesos. Por eso un solo frasco basta: se trata, se pide ecocardiograma y se busca el foco.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Diplococos gramnegativos en uretritis → <b>gonococo</b>, cultivo en <b>Thayer-Martin</b>.</li>
<li>Cocobacilo gramnegativo que crece en <b>chocolate</b> → <b><i>H. influenzae</i></b>.</li>
<li>LCR con levaduras encapsuladas en <b>tinta china</b> → <b><i>Cryptococcus</i></b>.</li>
<li>Neumonía grave, antígeno urinario positivo y cultivo en <b>BCYE</b> → <b><i>Legionella</i></b>.</li>
<li><b>Hemocultivos: 2 sets de sitios distintos, antes del antibiótico</b>.</li></ul>
<p><b>Trampa clásica</b>: <i>S. epidermidis</i> en 1 de 2 sets suele ser contaminante, pero <b><i>S. aureus</i> en un solo hemocultivo nunca lo es</b>: se trata, se pide eco y se busca el foco.</p>
<p class="small muted">Truco: Gram <b>morado = pared gruesa</b>, <b>rosa = LPS</b>. Ziehl-Neelsen: TB. Tinta china: <i>Cryptococcus</i>. Plata: <i>Pneumocystis</i>.</p>`,
          check: { q: 'Paciente con tos de 2 meses: en el esputo se ven bacilos ácido-alcohol resistentes. ¿Qué tinción los mostró?', opts: ['Tinta china', 'Gram', 'Ziehl-Neelsen'], a: 2, why: 'Ácido-alcohol resistente quiere decir que su pared de cera retiene el colorante del Ziehl-Neelsen aunque se lave con ácido y alcohol. Con tos crónica es tuberculosis; el Gram casi no la ve.' } }
      ] },

    fod: { title: 'Fiebre de origen desconocido desde cero', intro: 'Imagina una alarma de incendio que lleva semanas sonando sin que nadie encuentre el fuego. Al terminar vas a saber en qué cuartos buscar, en qué orden pedir los estudios y qué no debes hacer.',
      steps: [
        { h: '1. Una alarma que no se apaga', html: `
<p>La <b>fiebre</b> es una alarma. El hipotálamo, que es el <b>termostato</b> del cuerpo, sube la temperatura porque le llegan <b>citocinas</b> (IL-1, IL-6, TNF), mensajeros que liberan las células de defensa. Algo está “ardiendo”: una infección, un tumor o una inflamación.</p>
<p>Casi siempre encuentras el fuego rápido. La <b>FOD clásica</b> es cuando la alarma suena y no lo encuentras:</p>
<ul><li>temperatura <b>mayor de 38.3 °C</b> en varias ocasiones,</li>
<li>durante <b>3 semanas o más</b>,</li>
<li>y <b>sin diagnóstico</b> después de un estudio básico bien hecho.</li></ul>
<p>No la confundas con la <b>hipertermia</b> (golpe de calor, hipertermia maligna, síndrome neuroléptico maligno): ahí el termostato está bien, pero el cuerpo se calienta más de lo que puede enfriarse. Por eso <b>no baja con antipiréticos</b>.</p>`,
          check: { q: 'Todos tienen fiebre de 38.6 °C. ¿Cuál tiene FOD clásica?', opts: ['Fiebre 4 semanas, estudio básico sin diagnóstico', 'Fiebre 5 días, todavía sin foco aparente', 'Fiebre 4 semanas y neumonía en la radiografía'], a: 0, why: 'Se necesitan las tres cosas: más de 38.3 °C, al menos 3 semanas y un estudio básico que no encontró la causa. Con 5 días es muy pronto, y si la radiografía ya mostró neumonía, el fuego ya se encontró.' } },
        { h: '2. Los cuatro cuartos donde puede estar el fuego', html: `
<p>Las causas caben en cuatro cuartos. En todos, algo produce citocinas que suben el termostato:</p>
<ul><li><b>Infecciones</b> que se esconden: <b>TB</b> fuera del pulmón o miliar, <b>endocarditis</b> (sobre todo con cultivos negativos), <b>abscesos</b> (abdomen, hígado, dientes), osteomielitis, brucelosis, CMV o VEB, VIH agudo.</li>
<li><b>Cáncer</b>: el tumor fabrica citocinas. El clásico es el <b>linfoma</b>, con <b>síntomas B</b> (fiebre, sudoración nocturna y pérdida de peso); también leucemia, <b>carcinoma renal</b> y metástasis en el hígado.</li>
<li><b>Inflamatorias</b>: el sistema inmune se enciende sin infección. <b>Still del adulto</b>, <b>arteritis de células gigantes</b> (mayores de 50 años), LES, vasculitis, sarcoidosis.</li>
<li><b>Otras</b>: <b>fiebre por fármacos</b> (betalactámicos, anticonvulsivos, sulfas), TEP o trombosis venosa, hipertiroidismo, hematomas.</li></ul>`,
          check: { q: 'Hombre de 35 años con fiebre de 5 semanas, sudoración nocturna, bajó 8 kg y tiene ganglios grandes en el cuello. ¿Qué buscas primero?', opts: ['Still del adulto', 'Fiebre por fármacos', 'Un linfoma oculto'], a: 2, why: 'Fiebre, sudoración nocturna y pérdida de peso son los síntomas B; con ganglios grandes el primer sospechoso es el linfoma, y se confirma con biopsia del ganglio.' } },
        { h: '3. Las pistas: la historia y la exploración', html: `
<p>Antes de pedir estudios caros, pregunta y explora. Cada pista te manda a un cuarto:</p>
<ul><li><b>Leche o queso sin pasteurizar</b> o contacto con ganado → brucelosis. <b>Contacto con TB</b> → tuberculosis. <b>Viajes</b> → paludismo, tifoidea.</li>
<li><b>Fármaco nuevo</b> (a veces con eosinofilia o rash) → fiebre por fármacos: lo suspendes y la fiebre se va en <b>48–72 h</b>.</li>
<li><b>Soplo nuevo</b> → endocarditis.</li>
<li><b>Mayor de 50 años</b> con <b>cefalea nueva</b>, dolor de mandíbula al masticar y <b>VSG muy alta</b> → <b>arteritis de células gigantes</b>. Es urgente porque puede dejar <b>ciego</b> al paciente.</li>
<li><b>Fiebre en picos</b>, <b>rash color salmón</b> que sale con la fiebre, artritis y <b>ferritina altísima</b> → <b>Still del adulto</b>.</li></ul>
<p>Repite la exploración <b>cada día</b>: un soplo, un ganglio o un bazo grande pueden aparecer después.</p>`,
          check: { q: 'Mujer de 72 años con fiebre de 3 semanas, cefalea nueva, dolor de mandíbula al masticar y VSG de 98. ¿Qué piensas?', opts: ['Endocarditis con cultivos negativos', 'Arteritis de células gigantes', 'Still del adulto de inicio tardío'], a: 1, why: 'El dolor al masticar aparece porque la arteria inflamada no lleva suficiente sangre al músculo. Mayor de 50 con eso, cefalea y VSG alta es arteritis de células gigantes: se da prednisona de inmediato para proteger la vista.' } },
        { h: '4. Recorrer el edificio: los estudios en orden', html: `
<p>Si las pistas no bastan, revisas el edificio piso por piso:</p>
<ul><li><b>Estudio básico</b>: biometría con frotis, VSG y PCR, pruebas de función hepática, examen general de orina y urocultivo, <b>3 hemocultivos antes de cualquier antibiótico</b>, <b>VIH</b>, ANA y factor reumatoide (enfermedades autoinmunes), ferritina, PPD o IGRA (para TB) y radiografía de tórax.</li>
<li><b>TC de tórax, abdomen y pelvis</b>: busca abscesos, ganglios profundos y tumores.</li>
<li>Si la TC no lo encuentra: <b>PET-CT con FDG</b>. Es como una <b>cámara térmica</b>: la FDG es glucosa marcada que se junta donde hay células muy activas (infección, cáncer o inflamación) y “enciende” ese sitio. Es el estudio de imagen que <b>más diagnósticos da</b> en FOD.</li>
<li>Si sospechas endocarditis: <b>ecocardiograma transesofágico</b>.</li></ul>`,
          check: { q: 'Paciente con FOD: el estudio básico y la TC de tórax, abdomen y pelvis salieron normales. ¿Siguiente paso?', opts: ['Ceftriaxona empírica por 2 semanas', 'PET-CT con FDG de cuerpo completo', 'Repetir la misma TC en un mes'], a: 1, why: 'Cuando la TC no encuentra el fuego, la PET-CT busca en todo el cuerpo los sitios que gastan mucha glucosa y señala dónde hacer la biopsia. El antibiótico a ciegas solo borra pistas.' } },
        { h: '5. Confirmar el fuego sin apagar la alarma a ciegas', html: `
<p>La imagen señala el cuarto; la <b>biopsia</b> confirma qué está ardiendo: ganglio, hígado, <b>médula ósea</b> (si hay citopenias) o <b>arteria temporal</b> (mayor de 50 años con VSG alta).</p>
<p>Mientras buscas, si el paciente está <b>estable</b>, <b>no des antibióticos ni esteroides “por si acaso”</b>. Es como apagar la alarma sin encontrar el fuego: el antibiótico <b>negativiza los hemocultivos</b> de una endocarditis y el esteroide puede <b>esconder un linfoma</b> en la biopsia o empeorar una TB.</p>
<p>Hay dos excepciones en las que tratas sin esperar:</p>
<ul><li><b>Paciente grave</b> o <b>neutropénico</b> (menos de 500 neutrófilos): antibiótico de amplio espectro que cubra <i>Pseudomonas</i> en la <b>primera hora</b>.</li>
<li>Sospecha de <b>arteritis de células gigantes</b>: <b>prednisona de inmediato</b> y biopsia después, para no perder la vista.</li></ul>`,
          check: { q: 'Paciente estable con 4 semanas de fiebre y hemocultivos pendientes. Un compañero propone empezar ceftriaxona “para ver si cede”. ¿Qué le dices?', opts: ['Mejor no: puede negativizar los cultivos', 'Sí, y si cede ya tienes el diagnóstico', 'Sí, pero agregando también prednisona'], a: 0, why: 'En un paciente estable el antibiótico a ciegas borra la pista principal (los hemocultivos de una posible endocarditis) y que la fiebre ceda no te dice cuál era la causa. Solo se trata sin esperar si está grave o neutropénico.' } },
        { h: '6. Lo que te preguntan en el examen', html: `
<ul><li>FOD clásica: <b>más de 38.3 °C</b>, <b>3 semanas o más</b>, sin diagnóstico tras un estudio básico.</li>
<li>Orden: historia y exploración → laboratorio básico con <b>3 hemocultivos</b> → <b>TC</b> → <b>PET-CT</b> → <b>biopsia</b> dirigida.</li>
<li>Fiebre, sudoración nocturna y adenopatías → <b>linfoma</b> → biopsia del ganglio.</li>
<li>Mayor de 50 años, cefalea y VSG alta → <b>arteritis de células gigantes</b> → prednisona y biopsia de arteria temporal.</li>
<li>Fiebre en picos, rash color salmón, artritis y ferritina altísima → <b>Still del adulto</b>.</li></ul>
<p><b>Trampa clásica</b>: dar antibiótico empírico a un paciente <b>estable</b> con FOD. Negativiza los hemocultivos de una endocarditis y retrasa el diagnóstico.</p>`,
          check: { q: 'Paciente con 4 semanas de fiebre que empezó unos días después de iniciar fenitoína; tiene eosinofilia y el estudio infeccioso es negativo. ¿Qué haces?', opts: ['Agregar un antibiótico de amplio espectro', 'Pedir una PET-CT antes de cambiar nada', 'Suspender la fenitoína y vigilar la fiebre'], a: 2, why: 'Fármaco nuevo más eosinofilia sugiere fiebre por fármacos. Si es eso, la fiebre baja 48 a 72 horas después de suspenderlo, y esa misma respuesta confirma el diagnóstico.' } }
      ] },

    iaas: { title: 'Infecciones intrahospitalarias desde cero', intro: 'Piensa en el cuerpo como una casa con muros y en cada aparato que le ponemos como una puerta abierta. Al terminar vas a saber prevenir, diagnosticar y tratar las cinco infecciones del hospital.',
      steps: [
        { h: '1. La casa con las puertas abiertas', html: `
<p>El cuerpo es una <b>casa con muros</b>: la piel, las mucosas, la tos, el chorro de orina. En el hospital, para curar, le <b>abrimos puertas</b>:</p>
<ul><li>un <b>catéter</b> venoso: puerta directa a la sangre;</li>
<li>una <b>sonda</b> urinaria: puerta a la vejiga;</li>
<li>un <b>tubo endotraqueal</b>: puerta al pulmón;</li>
<li>una <b>herida quirúrgica</b>: un hueco en el muro.</li></ul>
<p>Por ahí entran los gérmenes del hospital, que llegan en las <b>manos</b> del personal y suelen ser <b>resistentes</b>. Sobre el plástico forman una capa pegajosa, el <b>biofilm</b>, donde el antibiótico casi no llega. La quinta infección, <i>C. difficile</i>, no entra por una puerta: aparece cuando el antibiótico corre a los “vecinos buenos” del intestino.</p>
<p>Por eso la mejor medicina es <b>lavarse las manos</b> y <b>cerrar la puerta</b> (retirar el aparato) en cuanto ya no se necesita.</p>`,
          check: { q: 'Paciente con sonda urinaria desde hace 12 días “por comodidad”. ¿Qué es lo que más aumenta su riesgo de IVU?', opts: ['Que sea mujer y tenga diabetes', 'El tipo de material de la sonda', 'Los días que lleva la sonda puesta'], a: 2, why: 'Cada día con la puerta abierta deja subir más bacterias y engrosa el biofilm: la duración es el factor más importante. Por eso se revisa a diario si la sonda todavía se necesita.' } },
        { h: '2. Catéter: la puerta directa a la sangre', html: `
<p>Los gérmenes de la <b>piel</b> avanzan por fuera del catéter, o entran por la conexión, hasta la sangre: <b>estafilococo coagulasa negativo</b> (el de la piel), <b><i>S. aureus</i></b>, enterococo, gramnegativos y <b><i>Candida</i></b> (sobre todo con nutrición por la vena o antibióticos de amplio espectro).</p>
<ul><li><b>Diagnóstico</b>: 2 hemocultivos, <b>uno del catéter y uno periférico</b>. Si el del catéter crece <b>2 h o más antes</b>, el nido está en el catéter (ahí hay más bacterias).</li>
<li><b>Tratamiento empírico</b>: <b>vancomicina</b> (cubre estafilococos resistentes) ± cobertura de gramnegativos ± una equinocandina (antifúngico) si hay riesgo de <i>Candida</i>.</li>
<li><b>Retira el catéter</b> con <i>S. aureus</i>, <i>Candida</i>, <i>Pseudomonas</i>, choque o bacteriemia que sigue tras 72 h de tratamiento: el biofilm no se esteriliza. Con <i>S. aureus</i>: <b>ecocardiograma</b> y <b>14 días o más</b> de antibiótico.</li>
<li><b>Prevención</b>: higiene de manos, barreras máximas al colocarlo (gorro, cubrebocas, bata, guantes y campo grande), <b>clorhexidina</b> en la piel y evitar la vena femoral.</li></ul>`,
          check: { q: 'Paciente con catéter central y fiebre: el hemocultivo del catéter y el periférico crecen S. aureus. ¿Qué haces?', opts: ['Retirarlo, pedir eco y tratar al menos 14 días', 'Dejarlo puesto y dar vancomicina por 5 días', 'Cambiarlo por uno nuevo y solo observarlo'], a: 0, why: 'S. aureus se pega al catéter en un biofilm que el antibiótico no limpia y puede sembrar las válvulas del corazón. Por eso se quita, se busca endocarditis con eco y se trata al menos 14 días.' } },
        { h: '3. Sonda: la puerta a la vejiga', html: `
<p>Con la sonda puesta, las bacterias suben poco a poco por el plástico. Cada día se colonizan unos pocos más y, hacia el mes, casi todos los sondados tienen bacterias en la orina <b>sin estar enfermos</b>: es <b>bacteriuria asintomática</b>, y <b>no se busca ni se trata</b> (excepto en el embarazo y antes de una cirugía urológica con sangrado). Tratarla solo selecciona bacterias resistentes.</p>
<ul><li><b>Diagnóstico de IVU por sonda</b>: <b>síntomas</b> (fiebre, dolor suprapúbico o en el flanco, delirio sin otra causa) + urocultivo con <b>10³ UFC/mL o más</b>.</li>
<li>Antes de tomar el cultivo, <b>cambia o retira la sonda</b>: la vieja tiene biofilm y contaminaría la muestra.</li>
<li><b>Tratamiento</b>: antibiótico según el cultivo, <b>7 días</b> (10 a 14 si responde lento).</li>
<li><b>Prevención</b>: sonda solo si hay indicación, sistema cerrado y retirarla lo antes posible.</li></ul>`,
          check: { q: 'Paciente sondado, sin fiebre ni síntomas; el urocultivo de rutina crece 10⁵ UFC/mL de E. coli. ¿Qué haces?', opts: ['Dar ciprofloxacino durante 7 días', 'No dar antibiótico; quitar la sonda si sobra', 'Dar ceftriaxona y cambiar la sonda hoy'], a: 1, why: 'Sin síntomas es bacteriuria asintomática: casi todos los sondados la tienen y tratarla no ayuda, solo crea resistencia. Lo útil es cerrar la puerta: quitar la sonda si ya no se necesita.' } },
        { h: '4. Pulmón y herida: el tubo y el hueco en el muro', html: `
<p><b>Neumonía nosocomial</b>: aparece <b>48 h o más</b> después de ingresar; si aparece 48 h o más después de intubar, es <b>asociada a ventilador</b>. Por fuera del globo del tubo bajan secreciones de la boca al pulmón. Los gérmenes son del hospital: <i>Pseudomonas</i>, <i>Acinetobacter</i>, enterobacterias BLEE (resistentes a cefalosporinas) y <b>MRSA</b> (<i>S. aureus</i> resistente a meticilina).</p>
<ul><li><b>Tratamiento empírico</b>: un antipseudomonas (piperacilina-tazobactam, cefepime o meropenem) ± vancomicina o linezolid para MRSA; <b>7 días</b>.</li>
<li><b>Prevención</b>: cabecera a <b>30–45°</b> (las secreciones no bajan), menos sedación, extubar pronto, higiene oral.</li></ul>
<p><b>Sitio quirúrgico</b>: el germen más común es <b><i>S. aureus</i></b> (gramnegativos en cirugía de abdomen). La clave es que el antibiótico <b>ya esté en el tejido</b> cuando se abre el muro: <b>cefazolina en los 60 min previos a la incisión</b>. Además: no rasurar, controlar glucosa y temperatura. Si se infecta: <b>abrir y drenar</b>.</p>`,
          check: { q: '¿Cuándo se aplica la cefazolina profiláctica en una prótesis de cadera?', opts: ['En los 60 minutos antes de cortar la piel', 'Al terminar, cuando se cierra la herida', 'Solo si hay fiebre después de operar'], a: 0, why: 'La profilaxis sirve si el antibiótico ya está en el tejido cuando las bacterias caen a la herida, es decir, desde la incisión. Darla al final o después ya llega tarde.' } },
        { h: '5. C. difficile: el patio vacío', html: `
<p>El colon es como el <b>patio de la casa</b>, ocupado por millones de “vecinos buenos” (la microbiota). Cuando das <b>antibióticos</b> (sobre todo <b>clindamicina, quinolonas y cefalosporinas</b>), corres a los vecinos y el patio queda vacío. Ahí germinan las <b>esporas</b> de <i>C. difficile</i>, que llegan en manos y superficies: son semillas blindadas que aguantan el <b>alcohol</b>.</p>
<p>La bacteria libera <b>toxinas</b> que dañan la pared del colon:</p>
<ul><li><b>3 o más evacuaciones acuosas en 24 h</b>, dolor, fiebre y <b>leucocitosis</b> (a veces muy alta);</li>
<li>a veces placas amarillas sobre la mucosa: <b>colitis pseudomembranosa</b>;</li>
<li><b>grave</b>: leucocitos de <b>15,000 o más</b> o creatinina mayor de <b>1.5</b>; <b>fulminante</b>: hipotensión, íleo o megacolon.</li></ul>
<p><b>Diagnóstico</b>: solo en heces diarreicas, con <b>GDH</b> (una enzima de la bacteria) <b>+ toxina</b> (y PCR si no coinciden). No se repite para ver si se curó.</p>`,
          check: { q: 'Paciente con 9 días de ceftriaxona empieza con 6 evacuaciones acuosas al día y leucocitos de 22,000. ¿Qué pides?', opts: ['Coprocultivo para Salmonella', 'Coproparasitoscópico en serie de 3', 'GDH y toxina de C. difficile'], a: 2, why: 'Diarrea que empieza en el hospital tras antibióticos es C. difficile hasta demostrar lo contrario; el coprocultivo casi nunca encuentra algo cuando la diarrea inicia después de 3 días de hospital. Con leucocitos de 15,000 o más ya es un caso grave.' } },
        { h: '6. C. difficile: cómo se trata y cómo se frena', html: `
<ul><li><b>Primer episodio</b>: <b>fidaxomicina</b> (la preferida: menos recaídas porque respeta más a los vecinos buenos) o <b>vancomicina oral</b>, 10 días. La vancomicina tiene que ser <b>oral</b>: por la vena no llega al interior del colon.</li>
<li><b>Fulminante</b>: vancomicina oral a dosis alta (también por recto si hay íleo) + <b>metronidazol IV</b>; <b>colectomía</b> si hay perforación o megacolon.</li>
<li><b>Recaídas</b>: fidaxomicina o vancomicina en dosis que van bajando poco a poco; con <b>2 recaídas o más</b>, <b>trasplante de microbiota fecal</b>: repoblar el patio con vecinos buenos de un donador sano.</li>
<li><b>Control</b>: <b>aislamiento de contacto</b> (bata y guantes), <b>agua y jabón</b> (el gel con alcohol no mata las esporas; el lavado las arrastra), <b>cloro</b> en superficies y menos antibióticos innecesarios.</li></ul>
<p class="small muted">El metronidazol oral ya no es primera línea: solo si no hay otra opción en un caso no grave.</p>`,
          check: { q: 'Vas a revisar a una paciente con C. difficile. ¿Cómo te limpias las manos al salir del cuarto?', opts: ['Con gel de alcohol, que es más rápido', 'Con agua y jabón, para arrastrar esporas', 'Solo cambiándote los guantes al salir'], a: 1, why: 'Las esporas resisten el alcohol; el agua y jabón no las mata, pero las arrastra fuera de la piel. Por eso con C. difficile se usan guantes, bata y lavado con agua y jabón.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Diarrea tras antibióticos → <b><i>C. difficile</i></b> → <b>fidaxomicina o vancomicina oral</b>.</li>
<li>Bacteriemia por <i>S. aureus</i> con catéter → <b>retirarlo</b> + eco + <b>14 días o más</b>.</li>
<li>Sondado, sin fiebre ni síntomas, urocultivo positivo → <b>no tratar</b> (bacteriuria asintomática).</li>
<li>Profilaxis quirúrgica → <b>cefazolina en los 60 min previos</b> a la incisión.</li>
<li>Pinchazo con aguja de un paciente infectado, riesgo aproximado: <b>VHB hasta 30 %</b> (si no estás vacunada), <b>VHC 1.8 %</b>, <b>VIH 0.3 %</b>. Profilaxis para VIH en menos de 72 h, mejor en las primeras horas.</li></ul>
<p><b>Trampa clásica</b>: limpiarte con gel de alcohol tras atender a un paciente con <i>C. difficile</i>. Las esporas sobreviven: <b>agua y jabón</b> y aislamiento de contacto.</p>`,
          check: { q: 'Paciente con 5 días de vancomicina oral por C. difficile ya no tiene diarrea. ¿Repites la prueba de toxina?', opts: ['No: no se repite si ya mejoró', 'Sí: si sale positiva, das otro ciclo', 'Sí, y la aíslas hasta que salga negativa'], a: 0, why: 'Muchos pacientes curados siguen con la prueba positiva por semanas porque aún traen la bacteria en el colon. Se juzga por la clínica y se completan los 10 días.' } }
      ] }
  }
};
