// “Entiéndelo desde cero” · Reumatología (grupo reuma2b): esclerosis sistémica y miopatías inflamatorias, Sjögren y fibromialgia.
// Misma forma que 85-desde-cero.js: facil.<tema> = { title, intro, steps: [{ h, html, check: { q, opts, a, why } }] } (sin vis).
// Una analogía por tema: una casa con tuberías finas, yeso y motores (escleromio) · un edificio con bombas de agua y una alarma contra incendios (sjogren).
export default {
  facil: {
    escleromio: { title: 'Esclerosis sistémica y miopatías inflamatorias desde cero', intro: 'Piensa en el cuerpo como una casa con tuberías finas, paredes con yeso y motores. Al terminar vas a distinguir la esclerosis sistémica de una miopatía inflamatoria, saber qué anticuerpo anuncia cada complicación y escoger el tratamiento correcto.',
      steps: [
        { h: '1. Una casa con tuberías finas, yeso y motores', html: `
<p>Imagina el cuerpo como una <b>casa</b>. Tiene <b>tuberías finas</b> (las arterias pequeñas), <b>paredes con yeso</b> (la piel y el tejido de los órganos) y <b>motores</b> (los músculos).</p>
<p>En la <b>esclerosis sistémica</b> (esclerodermia), el sistema inmune daña las tuberías finas. Llega la cuadrilla que repara, los <b>fibroblastos</b> (células que fabrican colágeno), y pone <b>yeso de más</b>: colágeno por todos lados. Resultado: tuberías estrechas y paredes duras. A ese exceso de colágeno se le llama <b>fibrosis</b>.</p>
<p>En las <b>miopatías inflamatorias</b> (dermatomiositis, polimiositis), el sistema inmune ataca los <b>motores</b>: el músculo se inflama y pierde fuerza. Aquí no sobra yeso; lo que falla es la fuerza.</p>
<p>Todo el tema cabe en dos frases: <b>Raynaud + piel dura</b> = esclerosis sistémica; <b>debilidad + CK alta</b> = miopatía inflamatoria.</p>`,
          check: { q: 'Mujer cuyos dedos se ponen blancos con el frío y con la piel de las manos dura y brillante. ¿Qué parte de la casa está dañada?', opts: ['Los motores: el inmune ataca el músculo', 'Las tuberías finas y el yeso de las paredes', 'Las paredes: les falta colágeno y se adelgazan'], a: 1, why: 'Dedos blancos con el frío son tuberías finas que se cierran (Raynaud) y la piel dura es yeso de más (fibrosis): esclerosis sistémica. Si fallara el motor habría debilidad, no piel dura.' } },
        { h: '2. Esclerosis sistémica: primero las tuberías, luego el yeso', html: `
<p>Todo empieza en las <b>tuberías finas</b>. Su pared está dañada y, con el frío o el estrés, se <b>cierran de golpe</b>. Eso es el <b>fenómeno de Raynaud</b>: los dedos se ponen <b>blancos</b> (no llega sangre), luego <b>azules</b> (la poca sangre gasta su oxígeno) y luego <b>rojos</b> (la sangre regresa de golpe). Aparece en más del <b>95%</b>, casi siempre primero. Si se queda cerrada mucho tiempo, la punta del dedo se lastima: <b>úlceras en los pulpejos</b>.</p>
<p>Después llega el yeso:</p>
<ul><li><b>Piel</b>: los dedos se ponen duros y ya no se doblan bien (<b>esclerodactilia</b>).</li>
<li><b>Esófago</b>, el órgano interno más afectado: el yeso reemplaza a su músculo y queda un <b>tubo flojo</b> que no empuja la comida y no cierra bien abajo. Por eso hay <b>disfagia</b> y <b>reflujo</b>.</li>
<li><b>Pulmón</b>: pasan las dos cosas. El yeso endurece el tejido (<b>enfermedad pulmonar intersticial</b>, EPI) y las tuberías del pulmón se estrechan (<b>hipertensión arterial pulmonar</b>, HAP).</li></ul>`,
          check: { q: 'Paciente con esclerosis sistémica que siente la comida atorada y agruras en la noche. ¿Por qué?', opts: ['Su esófago perdió el músculo: no empuja ni cierra', 'Un tumor está tapando la salida del esófago', 'Le falta saliva para tragar alimentos secos'], a: 0, why: 'El esófago es el órgano interno que más se afecta: el colágeno reemplaza su músculo y queda un tubo flojo que no empuja (disfagia) y no cierra bien abajo (reflujo y agruras). Se trata con IBP. La falta de saliva es del Sjögren.' } },
        { h: '3. ¿Limitada o difusa? Hasta dónde llega el yeso', html: `
<p>Hay dos formas, según hasta dónde sube el yeso en la piel:</p>
<ul><li><b>Limitada</b> (antes llamada CREST): piel dura solo <b>de codos y rodillas hacia abajo</b> y en la cara. Avanza <b>lento</b>; el Raynaud lleva años. Anticuerpo: <b>anticentrómero</b>. Su peligro tardío está en las tuberías del pulmón: <b>HAP</b>.</li>
<li><b>Difusa</b>: el yeso sube a <b>brazos, muslos y tronco</b> y avanza <b>rápido</b> (sobre todo en los primeros 3 a 5 años). Anticuerpos: <b>anti-Scl-70</b> (topoisomerasa I), que anuncia pulmón duro (<b>EPI</b>), y <b>anti-RNA polimerasa III</b>, que anuncia <b>crisis renal</b>.</li></ul>
<p>CREST son los cinco datos de la limitada: <b>C</b>alcinosis (calcio bajo la piel), <b>R</b>aynaud, <b>E</b>sófago, e<b>S</b>clerodactilia y <b>T</b>elangiectasias (vasitos dilatados en la piel).</p>
<p class="small muted">Truco: <b>centrómero → HAP</b> · <b>Scl-70 → pulmón duro</b> · <b>RNA pol III → riñón</b>.</p>`,
          check: { q: 'Mujer con Raynaud desde hace 15 años, piel dura solo en dedos y cara, y anticentrómero positivo. ¿Qué complicación vigilas?', opts: ['Crisis renal con hipertensión súbita', 'Fibrosis pulmonar rápida en meses', 'Hipertensión arterial pulmonar'], a: 2, why: 'Es la forma limitada: avanza lento y su riesgo tardío es que se cierren las arterias del pulmón. La crisis renal va con la difusa y el anti-RNA pol III; la EPI, con el anti-Scl-70.' } },
        { h: '4. Lo que mata y cómo se trata', html: `
<p>Hoy las principales causas de muerte están en el <b>pulmón</b>: la <b>EPI</b> y la <b>HAP</b>. Al inicio no dan síntomas, así que se buscan <b>cada año</b> con <b>pruebas de función respiratoria con DLCO</b> (mide qué tan bien pasa el oxígeno a la sangre) y <b>ecocardiograma</b> (estima la presión del pulmón). La EPI se confirma con <b>TCAR</b> (tomografía de alta resolución).</p>
<p>La urgencia es la <b>crisis renal</b>: se cierran las tuberías del riñón, el riñón cree que le falta presión y suelta <b>renina</b>. Resultado: <b>hipertensión súbita grave + lesión renal aguda</b>. El tratamiento corta esa señal: un <b>IECA (captopril)</b>, que se sigue subiendo aunque la creatinina aumente. La <b>prednisona mayor de 15 mg/día</b> puede desencadenarla.</p>
<p>Lo demás: <b>nifedipino</b> abre las tuberías del Raynaud; <b>micofenolato</b> y <b>nintedanib</b> (frena la fibrosis) para la EPI; vasodilatadores pulmonares combinados para la HAP; <b>IBP</b> para el esófago.</p>`,
          check: { q: 'Hombre con esclerosis difusa de 1 año llega con TA de 210/120 y creatinina que sube cada día. ¿Qué das?', opts: ['Bolos de metilprednisolona IV', 'Captopril, aunque suba la creatinina', 'Nifedipino y evitar los IECA'], a: 1, why: 'Es una crisis renal: el riñón con tuberías cerradas suelta renina y el IECA corta esa señal. Los esteroides en dosis altas la empeoran, y suspender el IECA porque sube la creatinina es el error clásico.' } },
        { h: '5. Miopatías inflamatorias: cuando atacan los motores', html: `
<p>Los motores más grandes son los músculos de <b>hombros y caderas</b> (músculos proximales). Cuando el sistema inmune los ataca, la fuerza se pierde de los dos lados por igual, en semanas a meses: cuesta <b>subir escaleras, peinarse o levantarse de una silla</b>. Si se afectan los músculos de la garganta, hay <b>disfagia</b>.</p>
<p>Al romperse, las fibras sueltan sus enzimas a la sangre: suben la <b>CK</b> y la <b>aldolasa</b>.</p>
<ul><li><b>Dermatomiositis</b>: el ataque daña los vasitos que alimentan al músculo y a la piel. Por eso hay piel: párpados morados (<b>heliotropo</b>), pápulas rojo-violáceas en los nudillos (<b>Gottron</b>), rojo en hombros (<b>chal</b>) y escote (<b>V</b>).</li>
<li><b>Polimiositis</b>: linfocitos CD8 atacan directo a las fibras; no hay piel. Es rara.</li>
<li><b>Necrosante</b>: debilidad tras una <b>estatina</b> que sigue aunque la suspendas, CK muy alta y <b>anti-HMGCR</b>.</li>
<li><b>Cuerpos de inclusión</b>: mayor de 50 años, debilidad lenta y <b>asimétrica</b> de cuádriceps y dedos; <b>no mejora con esteroide</b>.</li></ul>`,
          check: { q: 'Mujer de 50 años con 2 meses de debilidad para subir escaleras, CK alta y párpados color violeta. ¿Qué tiene?', opts: ['Polimialgia reumática', 'Polimiositis', 'Dermatomiositis'], a: 2, why: 'Debilidad proximal con CK alta es un motor atacado; si además hay piel (heliotropo) es dermatomiositis. La polimiositis no tiene piel, y la polimialgia duele pero no debilita y su CK es normal.' } },
        { h: '6. Miopatías: cómo se confirman, el cáncer escondido y el tratamiento', html: `
<ul><li><b>Electromiografía</b> (EMG): mide la electricidad del músculo y muestra que falla el motor, no el cable (el nervio). La <b>resonancia</b> muestra el músculo inflamado y dice dónde tomar la biopsia.</li>
<li><b>Biopsia muscular</b>: la que confirma. En la dermatomiositis se dañan las fibras de la orilla del haz, las que dependen de los vasitos atacados (<b>atrofia perifascicular</b>).</li>
<li><b>Anticuerpos</b>: <b>anti-Jo-1</b> (síndrome antisintetasa: EPI, <b>manos de mecánico</b>, artritis, fiebre); <b>anti-MDA5</b> (EPI rápida, a veces sin debilidad); <b>anti-TIF1-γ</b> y anti-NXP2 (cáncer).</li></ul>
<p>En la <b>dermatomiositis del adulto</b> busca <b>cáncer</b>, sobre todo en los primeros 3 años (ovario, pulmón, páncreas, estómago, colon, linfoma): el tumor puede ser lo que encendió el ataque, y tratarlo mejora la miositis. Revisa también el pulmón.</p>
<p>Tratamiento: <b>prednisona 1 mg/kg</b> para apagar el ataque + un <b>ahorrador de esteroide desde el inicio</b> (<b>metotrexato</b> o azatioprina). Si no basta: <b>inmunoglobulina IV</b> o rituximab. Y fisioterapia.</p>`,
          check: { q: 'Hombre de 58 años con dermatomiositis recién diagnosticada. Además de tratarla, ¿qué es obligado buscar?', opts: ['Un cáncer escondido', 'Un hipotiroidismo oculto', 'Una infección viral reciente'], a: 0, why: 'La dermatomiositis del adulto se asocia a cáncer, sobre todo en los primeros 3 años: el tumor puede disparar el ataque al músculo, así que buscarlo es parte del estudio y tratarlo mejora la miositis.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Raynaud de años + esclerodactilia + telangiectasias + disnea con <b>DLCO baja aislada</b> → forma limitada con <b>HAP</b>; <b>anticentrómero</b>.</li>
<li>Esclerosis difusa con hipertensión súbita y lesión renal → <b>crisis renal</b> → <b>captopril</b>, aunque suba la creatinina.</li>
<li><b>Anti-Scl-70</b> → <b>EPI</b>: tamizaje con pruebas de función respiratoria con DLCO y TCAR.</li>
<li>Debilidad proximal + heliotropo + Gottron → <b>dermatomiositis</b> → busca <b>cáncer</b>. Miositis + EPI + manos de mecánico → <b>anti-Jo-1</b>.</li>
<li>Mayor de 50 años con debilidad asimétrica de <b>cuádriceps y flexores de los dedos</b> que no mejora con esteroide → <b>miositis por cuerpos de inclusión</b>.</li></ul>
<p><b>Trampa clásica</b>: la <b>prednisona en dosis alta</b> (más de 15 mg/día) en la esclerosis difusa puede desencadenar la crisis renal. Y la <b>polimialgia reumática</b> duele pero <b>no debilita</b>: su CK es normal.</p>`,
          check: { q: 'Paciente de 70 años con dolor y rigidez de hombros y caderas, fuerza normal, CK normal y VSG alta. ¿Qué es?', opts: ['Dermatomiositis', 'Polimialgia reumática', 'Polimiositis'], a: 1, why: 'Duele pero la fuerza y la CK son normales: el motor está intacto, así que no es miositis. Dolor de cinturas con VSG alta en mayor de 50 años es polimialgia reumática.' } }
      ] },

    sjogren: { title: 'Síndrome de Sjögren y fibromialgia desde cero', intro: 'Piensa en un edificio con bombas de agua y una alarma contra incendios. Al terminar vas a reconocer el Sjögren y sus señales de linfoma, y a diagnosticar y tratar la fibromialgia sin pedir de más ni recetar de más.',
      steps: [
        { h: '1. Un edificio con bombas de agua y una alarma', html: `
<p>Este tema junta dos enfermedades distintas. Piensa en un <b>edificio</b>.</p>
<p><b>Síndrome de Sjögren</b>: el edificio tiene <b>bombas de agua</b> que mantienen todo húmedo; son las <b>glándulas</b> que hacen lágrimas y saliva (glándulas exocrinas). En el Sjögren, unos <b>invasores</b>, los <b>linfocitos</b> (células del sistema inmune), se meten a las bombas, se instalan y las descomponen. El resultado es <b>sequedad</b>: ojos y boca secos.</p>
<p><b>Fibromialgia</b>: el edificio tiene una <b>alarma contra incendios</b>, el sistema que avisa dolor. En la fibromialgia la alarma está <b>demasiado sensible</b>: suena fuerte con un roce, aunque no haya fuego. El cerebro y la médula espinal amplifican el dolor (<b>sensibilización central</b>). Por eso duele todo, pero los <b>análisis salen normales</b>: no hay nada quemándose.</p>`,
          check: { q: 'Mujer con dolor en todo el cuerpo desde hace 2 años, con VSG, CK y TSH normales. En el edificio, ¿qué está fallando?', opts: ['Hay fuego escondido en los músculos', 'Las bombas de agua están ocupadas', 'La alarma está demasiado sensible'], a: 2, why: 'Dolor difuso con laboratorio normal quiere decir que no hay daño que encontrar: la alarma del dolor está amplificada (fibromialgia). Si hubiera fuego real, como una miositis, la CK o la VSG estarían altas.' } },
        { h: '2. Sjögren: los invasores en las bombas de agua', html: `
<p>Es típico de <b>mujeres de 40 a 60 años</b>. Puede venir solo (<b>primario</b>) o acompañar a otra enfermedad autoinmune (<b>secundario</b>: artritis reumatoide, lupus, esclerosis sistémica).</p>
<p>Con las bombas ocupadas:</p>
<ul><li><b>Ojo seco</b> (queratoconjuntivitis seca): sensación de <b>arena</b> y ardor.</li>
<li><b>Boca seca</b> (xerostomía): la saliva limpia los dientes y frena a los hongos; sin ella hay <b>caries</b> y <b>candidiasis</b>, y cuesta tragar comida seca.</li>
<li>Las <b>parótidas</b> (glándulas de saliva frente a la oreja) se <b>agrandan</b> de tanto invasor.</li></ul>
<p>Los invasores también suben a otros pisos:</p>
<ul><li><b>Riñón</b>: inflaman el túbulo (<b>nefritis intersticial</b>), que ya no puede echar ácido a la orina. Resultado: <b>acidosis tubular distal</b>, con <b>potasio bajo</b>, orina poco ácida y piedras.</li>
<li>También articulaciones (artritis que no deforma), pulmón, nervios (hormigueo) y piel (<b>púrpura</b> por crioglobulinas).</li></ul>`,
          check: { q: 'Mujer con Sjögren llega con debilidad, potasio de 2.8, bicarbonato de 15 y pH urinario de 7. ¿Qué lo explica?', opts: ['Invasores en el túbulo: acidosis tubular distal', 'Vómito repetido por la boca seca y la disfagia', 'Un diurético que toma para la presión arterial'], a: 0, why: 'Los linfocitos inflaman el túbulo distal y este ya no puede echar ácido a la orina: el ácido se queda en la sangre (bicarbonato bajo), la orina queda poco ácida y se pierde potasio. El vómito y los diuréticos también bajan el potasio, pero dan alcalosis, no acidosis.' } },
        { h: '3. Cómo se confirma: medir el agua y buscar a los invasores', html: `
<p>Primero se <b>mide cuánta agua sale</b>:</p>
<ul><li><b>Prueba de Schirmer</b>: una tirita de papel en el párpado; si moja <b>≤5 mm en 5 minutos</b>, el ojo está seco.</li>
<li>También: flujo de saliva bajo y una tinción que muestra la superficie del ojo dañada.</li></ul>
<p>Luego se <b>busca a los invasores</b>:</p>
<ul><li><b>Anti-Ro/SSA</b>: el anticuerpo clave; vale <b>3 puntos</b>. Suelen acompañarlo ANA, factor reumatoide y gammaglobulinas altas.</li>
<li><b>Biopsia de glándula salival menor</b> (del <b>labio</b>): se ven los linfocitos en grupos de 50 o más (focus score ≥1). También vale <b>3 puntos</b>.</li></ul>
<p>Los puntos se suman (criterios ACR/EULAR 2016): Schirmer, tinción y flujo de saliva valen 1 cada uno. Con síntomas de sequedad se necesitan <b>≥4 puntos</b>. El anti-La ya no cuenta.</p>
<p>Antes descarta otras causas de sequedad: <b>hepatitis C</b>, VIH, radioterapia de cabeza y cuello, sarcoidosis, enfermedad por <b>IgG4</b> y fármacos <b>anticolinérgicos</b> (antihistamínicos, antidepresivos tricíclicos).</p>`,
          check: { q: 'Mujer con ojos y boca secos, Schirmer de 3 mm en 5 minutos y anti-Ro negativo. ¿Qué estudio puede confirmar el Sjögren?', opts: ['Repetir la prueba de Schirmer', 'Biopsia de glándula salival del labio', 'Medir el factor reumatoide'], a: 1, why: 'El Schirmer solo da 1 punto; faltan 3, y con el anti-Ro negativo solo la biopsia del labio (ver a los linfocitos en la glándula) los da. El factor reumatoide no es criterio.' } },
        { h: '4. El peligro de los invasores y cómo se trata', html: `
<p>Los linfocitos B de los invasores pasan años estimulados. A veces una familia de ellos se sale de control: <b>linfoma no Hodgkin B</b> (tipo <b>MALT</b>), con riesgo <b>15 a 20 veces mayor</b>. Señales de alarma: <b>parótida que crece y no baja</b>, <b>púrpura</b>, <b>crioglobulinas</b> y <b>C4 bajo</b>.</p>
<p>Tratamiento, de lo local a lo sistémico:</p>
<ul><li>Reponer el agua: <b>lágrimas artificiales</b> sin conservadores y saliva artificial; <b>ciclosporina en gotas</b> para calmar la inflamación del ojo; flúor y dentista.</li>
<li>Prender las bombas que quedan: <b>pilocarpina</b> o cevimelina, que estimulan los receptores muscarínicos de la glándula para que suelte más saliva.</li>
<li>Articulaciones, piel y cansancio: <b>hidroxicloroquina</b>. Daño grave de órganos o vasculitis: esteroide + <b>rituximab</b> (elimina linfocitos B).</li></ul>
<p class="small muted">Embarazo con anti-Ro: el anticuerpo cruza la placenta y puede dar <b>bloqueo AV congénito</b> en el bebé; se vigila con ecocardiograma fetal.</p>`,
          check: { q: 'Mujer con Sjögren de 10 años: parótida derecha que crece desde hace 6 meses, púrpura en piernas y C4 bajo. ¿Qué sospechas?', opts: ['Un linfoma MALT', 'Una parotiditis viral', 'Un cálculo en la parótida'], a: 0, why: 'Una parótida que crece de forma persistente con púrpura y C4 bajo indica que un grupo de linfocitos B se salió de control. Una infección o un cálculo no explican la púrpura ni el C4 bajo.' } },
        { h: '5. Fibromialgia: la alarma demasiado sensible', html: `
<p>En la fibromialgia no hay fuego: músculos, articulaciones y análisis están bien. Lo que cambió es el <b>volumen de la alarma</b>: el sistema nervioso central amplifica las señales (<b>sensibilización central</b>). Por eso un roce duele (<b>alodinia</b>) y un dolor pequeño se siente enorme (<b>hiperalgesia</b>).</p>
<p>Típico: <b>mujer de 20 a 50 años</b> con <b>dolor difuso por 3 meses o más</b>, <b>fatiga</b>, <b>sueño que no descansa</b> y fallas de memoria. Suele venir con ansiedad, depresión, colon irritable o migraña.</p>
<p>El diagnóstico es <b>clínico</b> (criterios ACR 2016): ese cuadro, con dolor en varias regiones del cuerpo. <b>Ya no se cuentan los 18 puntos dolorosos.</b> Puede coexistir con otra enfermedad.</p>
<p>Laboratorio mínimo: biometría, <b>VSG o PCR</b>, <b>TSH</b> y <b>CK</b>. No pidas ANA de rutina si no hay datos de autoinmunidad. Si algo sale alterado, o hay debilidad, artritis, fiebre o pérdida de peso, sí hay fuego: busca otra causa (polimialgia, miositis, hipotiroidismo, lupus, AR).</p>`,
          check: { q: 'Mujer de 45 años con dolor difuso, fatiga y CK de 4000. ¿Qué haces?', opts: ['Diagnosticas fibromialgia y das duloxetina', 'Indicas ejercicio aeróbico y TCC', 'Buscas una miositis u otra causa'], a: 2, why: 'En la fibromialgia la CK es normal porque no hay daño real. Una CK alta es fuego verdadero en el músculo: hay que descartar miositis, hipotiroidismo o fármacos antes de pensar en fibromialgia.' } },
        { h: '6. Fibromialgia: bajarle el volumen a la alarma', html: `
<p>Como no hay fuego, <b>no sirve mandar más bomberos</b>: los antiinflamatorios y los esteroides no tienen nada que apagar, y los <b>opioides fuertes</b> vuelven la alarma más sensible (hiperalgesia) y dan dependencia.</p>
<p>Lo que sí funciona es <b>recalibrar la alarma</b>, en este orden (EULAR 2016):</p>
<ul><li><b>Primero sin fármacos</b>: explicarle qué tiene; <b>ejercicio aeróbico y de fuerza</b>, empezando suave y subiendo poco a poco (es la recomendación con <b>mejor evidencia</b>); <b>terapia cognitivo-conductual</b> (TCC) e higiene del sueño. Tai chi, yoga o ejercicio en agua también ayudan.</li>
<li><b>Fármacos si hace falta</b>, para bajar el volumen del sistema nervioso: <b>amitriptilina</b> en dosis baja en la noche (si duerme mal), <b>duloxetina</b> (si además hay depresión) o <b>pregabalina</b> (dolor fuerte o sueño malo).</li></ul>`,
          check: { q: 'Mujer con fibromialgia que duerme mal y amanece cansada; ya hace ejercicio. ¿Qué fármaco encaja mejor?', opts: ['Morfina de acción prolongada', 'Amitriptilina baja en la noche', 'Prednisona en dosis baja diaria'], a: 1, why: 'La amitriptilina en dosis baja mejora el sueño y baja el volumen de la alarma. Los opioides fuertes la vuelven más sensible y los esteroides no tienen inflamación que apagar.' } },
        { h: '7. Lo que te preguntan en el examen', html: `
<ul><li>Ojos y boca secos + parótidas grandes + <b>anti-Ro</b> → <b>Sjögren</b>; se confirma con <b>Schirmer</b> y <b>biopsia de glándula salival del labio</b>.</li>
<li>Sjögren con parótida que crece sin parar, púrpura y <b>C4 bajo</b> → <b>linfoma MALT</b>.</li>
<li>Sjögren con <b>potasio bajo</b> y pH urinario alto → <b>acidosis tubular distal</b>.</li>
<li>Dolor difuso de años, fatiga, sueño que no descansa y laboratorio normal → <b>fibromialgia</b>. El mejor tratamiento es el <b>ejercicio aeróbico</b>; si duerme mal, <b>amitriptilina</b>.</li></ul>
<p><b>Trampas clásicas</b>: sequedad con <b>hepatitis C</b> no es Sjögren hasta descartarla. Dolor difuso con <b>VSG o CK altas</b> no es fibromialgia. Y en la fibromialgia <b>no se usan opioides fuertes</b>.</p>`,
          check: { q: 'Mujer con ojos y boca secos, crioglobulinas y transaminasas altas. ¿Qué pides antes de diagnosticar Sjögren?', opts: ['Serología de hepatitis C', 'Biopsia de la parótida', 'Anticuerpos anti-La/SSB'], a: 0, why: 'La hepatitis C también se mete a las glándulas y da sequedad y crioglobulinas; por eso es criterio de exclusión y se descarta primero, sobre todo si el hígado está inflamado. El anti-La ya no cuenta, y la biopsia de labio (no de parótida) va después.' } }
      ] }
  }
};
