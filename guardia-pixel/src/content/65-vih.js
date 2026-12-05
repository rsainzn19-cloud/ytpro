// Tema 51 · VIH (Infectología, semana 7)
const T = { topic: 'vih', subj: 'infecto' };
const q = (o) => ({ ...T, ...o });
const SRC = { short: 'De tu Guía Infecto', vs: 'tu guía', name: 'Guía Infecto · Ximena Cors Cepeda (EMIS 5)', url: 'https://docs.google.com/document/d/1z8GAmFxqoyJtS21XWHwMlvykDNaoEMW07PgJh45aMwY/edit' };

export default {
  lessons: {
    vih: {
      hook: 'Tamiza a todos (13–65 años) con prueba de 4ª generación. Trata a todos desde el diagnóstico, de preferencia el mismo día, con 2 inhibidores de la transcriptasa + un inhibidor de integrasa. Los CD4 dicen qué oportunistas esperar y qué profilaxis dar.',
      nn: [], yt: 'HIV diagnosis ART opportunistic infections CD4 prophylaxis',
      video: [
        { ch: 'El virus y su historia natural', sc: [
          { v: { k: 'title', t: 'VIH', s: 'Semana 7 · Infectología' },
            say: 'Semana siete: el VIH. Hoy es una enfermedad crónica controlable. Vas a ver cómo destruye las defensas, cómo lo frenan los fármacos y cómo los CD4 predicen cada oportunista.' },
          { v: { k: 'case', t: 'Tos y falta de aire', p: { name: 'Rubén', age: 32, sex: 'H', skin: '#D9A07A', hair: '#2A1A12', gown: '#5EEAD4' }, text: 'Tres semanas con tos seca, fiebre y disnea progresiva. Bajó 7 kg. Algodoncillo en la boca. Nunca se ha hecho prueba de VIH.', vit: { SpO2: '86%', FR: '28', LDH: '520' } },
            say: 'Rubén tiene treinta y dos años y tres semanas con tos seca, fiebre y falta de aire que empeora. Bajó siete kilos y tiene placas blancas en la boca. Satura ochenta y seis por ciento y su deshidrogenasa láctica está alta. Nunca se ha hecho una prueba de VIH.' },
          { v: { k: 'mech', t: 'Historia natural: el virus contra los CD4',
              nodes: [{ id: 'vir', l: 'VIH en mucosa', ic: 'virus' }, { id: 'cd4', l: 'Entra al CD4', ic: 'immune' }, { id: 'cv', l: 'Carga viral', ic: 'virus', st: 'up' },
                { id: 'ag', l: 'Cuadro agudo', ic: 'lymph', st: 'up' }, { id: 'baj', l: 'CD4 bajan', ic: 'immune', st: 'down' }, { id: 'opo', l: 'Oportunistas', ic: 'fungus', st: 'bad' }],
              links: [['vir', 'cd4'], ['cd4', 'cv'], ['cv', 'ag'], ['cv', 'baj'], ['baj', 'opo']],
              beats: ['vir', 'cd4', 'cv', 'ag', 'baj', 'opo'] },
            say: 'El VIH entra por una mucosa o por la sangre y busca a los linfocitos CD4, los directores de la defensa. Se pega al receptor CD4 y a un segundo receptor, y se mete en la célula. Adentro se copia sin freno: la cantidad de virus en la sangre, la carga viral, se vuelve altísima. A las dos a cuatro semanas aparece la infección aguda: fiebre, faringitis, ganglios, exantema y úlceras, como una mononucleosis. Luego vienen años sin síntomas, pero los CD4 mueren y su cuenta baja poco a poco. Con menos de doscientos, o una enfermedad definitoria, es SIDA: llegan los oportunistas, como la neumonía de Rubén.' },
          { v: { k: 'list', t: 'A quién hacerle la prueba', items: ['Todos de 13 a 65 años, al menos una vez', 'Anual si hay riesgo', 'Toda embarazada', 'Todo paciente con TB, ITS o hepatitis', 'Síntomas: candidiasis oral, zóster, pérdida de peso'] },
            say: 'La prueba se ofrece a todas las personas de trece a sesenta y cinco años al menos una vez, cada año si hay riesgo, a toda embarazada, a todo paciente con tuberculosis, infecciones de transmisión sexual o hepatitis, y a quien tenga datos como candidiasis oral, herpes zóster o pérdida de peso.' }
        ] },
        { ch: 'Diagnóstico y estudio basal', sc: [
          { v: { k: 'mech', t: 'Qué aparece primero en la sangre',
              nodes: [{ id: 'con', l: 'Contagio', ic: 'virus' }, { id: 'arn', l: 'ARN: día 10', ic: 'dna', st: 'up' }, { id: 'p24', l: 'p24: 2 semanas', ic: 'virus', st: 'up' },
                { id: 'ac', l: 'Anticuerpos', ic: 'antibody', st: 'up' }, { id: 'pr', l: 'Prueba 4a gen', ic: 'gauge', st: 'ok' }],
              links: [['con', 'arn'], ['arn', 'p24'], ['p24', 'ac'], ['p24', 'pr'], ['ac', 'pr']],
              beats: ['con', 'arn', 'p24', 'ac', 'pr'] },
            say: 'Tras el contagio hay unos diez días en que ninguna prueba encuentra al virus: es el eclipse. Lo primero que aparece en la sangre es el ARN del virus, y eso es lo que mide la carga viral. Días después se suma el antígeno p veinticuatro, una proteína del propio virus. Al ver esas proteínas, el sistema inmune fabrica anticuerpos, que tardan de tres a cuatro semanas. La prueba de cuarta generación busca el antígeno y los anticuerpos juntos, y por eso ya sale positiva desde las dos o tres semanas.' },
          { v: { k: 'flow', t: 'Algoritmo diagnóstico', steps: ['Prueba de 4a generación: anticuerpos + p24', 'Positiva: inmunoensayo diferencial VIH-1 o 2', 'Indeterminado: carga viral', 'Sospecha de aguda: carga viral directa'] },
            say: 'Con eso se entiende el algoritmo. Si la prueba de cuarta generación es positiva, se confirma con un inmunoensayo que distingue VIH uno de VIH dos. Si ese resultado es indeterminado, se mide la carga viral. Y si sospechas infección aguda, la carga viral se pide de entrada.' },
          { v: { k: 'list', t: 'Estudio basal', items: ['CD4 y carga viral', 'Genotipo de resistencia', 'HLA-B*5701 antes de abacavir', 'Hepatitis B y C, sífilis, TB', 'Toxoplasma IgG, función renal y hepática'] },
            say: 'Al diagnosticar se piden CD4 y carga viral, un genotipo de resistencia, HLA B cincuenta y siete cero uno antes de usar abacavir, serologías de hepatitis B y C, sífilis, prueba de tuberculosis, toxoplasma, y función renal y hepática.' },
          { v: { k: 'quiz', q: 'Fiebre, faringitis y exantema 3 semanas después de una exposición. Prueba de 4a generación negativa. ¿Qué haces?', opts: ['Descartar VIH', 'Pedir carga viral', 'Repetir en 6 meses'], a: 1 },
            say: 'Pausa. Paciente con fiebre, faringitis y exantema tres semanas después de una exposición de riesgo. La prueba de cuarta generación sale negativa. ¿Qué haces?',
            exp: 'Pedir carga viral. En la infección aguda la prueba puede estar en periodo de ventana, pero el ARN viral ya está altísimo. Si se confirma, se inicia tratamiento de inmediato.' }
        ] },
        { ch: 'Tratamiento antirretroviral', sc: [
          { v: { k: 'big', h: 'Tratamiento antirretroviral', t: 'A todos, ya', s: 'Sin importar los CD4, idealmente el mismo día del diagnóstico. Meta: carga viral indetectable en 3 a 6 meses.' },
            say: 'El tratamiento antirretroviral se da a todas las personas con VIH, sin importar sus CD4, idealmente el mismo día del diagnóstico. La meta es carga viral indetectable, menor de cincuenta copias, a los tres a seis meses. Indetectable es igual a intransmisible.' },
          { v: { k: 'mech', t: 'Dónde frenan los antirretrovirales',
              nodes: [{ id: 'arn', l: 'ARN del virus', ic: 'virus' }, { id: 'adn', l: 'ADN viral', ic: 'dna' }, { id: 'gen', l: 'En el genoma', ic: 'cell', st: 'bad' },
                { id: 'cop', l: 'Virus nuevos', ic: 'virus', st: 'up' }, { id: 'cv', l: 'Carga viral', ic: 'gauge', st: 'up' }],
              links: [['arn', 'adn'], ['adn', 'gen'], ['gen', 'cop'], ['cop', 'cv']],
              beats: ['arn', 'adn', 'gen', 'cop', 'cv'],
              block: [{ at: 'arn>adn', by: '2 ITRAN', ic: 'pill' }, { at: 'adn>gen', by: 'Inhibidor de integrasa', ic: 'pill' }] },
            say: 'El VIH es un retrovirus: trae su información en ARN y necesita volverla ADN para copiarse. Su enzima, la transcriptasa inversa, hace esa copia de ARN a ADN. Luego la integrasa pega ese ADN dentro del genoma del linfocito, y ahí se queda de por vida. La célula secuestrada fabrica miles de virus nuevos. Esos virus salen a la sangre: eso mide la carga viral. Dos inhibidores de la transcriptasa, como tenofovir y emtricitabina, frenan el primer paso. El inhibidor de integrasa, como bictegravir o dolutegravir, frena el segundo, y la carga viral cae a indetectable. Pero el virus ya integrado sigue dormido: por eso el tratamiento nunca se suspende.' },
          { v: { k: 'list', t: 'Esquemas preferidos', items: ['Bictegravir + TAF + emtricitabina', 'Dolutegravir + 2 ITRAN', 'Dolutegravir + lamivudina (sin VHB)', 'Base: inhibidor de integrasa'] },
            say: 'Los esquemas preferidos se basan en un inhibidor de integrasa: bictegravir con tenofovir alafenamida y emtricitabina en una sola pastilla, o dolutegravir con dos inhibidores nucleósidos. Dolutegravir con lamivudina sirve si no hay hepatitis B ni resistencia.' },
          { v: { k: 'vs', tab: 1, t: 'Antirretrovirales: el efecto que preguntan', rows: [['Abacavir', 'Hipersensibilidad con HLA-B*5701', '—'], ['Tenofovir TDF', 'Riñón y hueso', '—'], ['Zidovudina', 'Anemia', 'Macrocitosis'], ['Efavirenz', 'Sueños vívidos, psiquiátrico', '—'], ['Inhibidores de proteasa', 'Dislipidemia, interacciones', 'Atazanavir: bilirrubina'], ['Integrasa', 'Aumento de peso, insomnio', '—']] },
            say: 'Los efectos adversos que preguntan: abacavir, hipersensibilidad grave si hay HLA B cincuenta y siete cero uno. Tenofovir disoproxilo, daño renal y óseo. Zidovudina, anemia. Efavirenz, sueños vívidos y síntomas psiquiátricos. Inhibidores de proteasa, dislipidemia e interacciones, y el atazanavir sube la bilirrubina indirecta. Los inhibidores de integrasa, aumento de peso.' },
          { v: { k: 'predict', q: 'Meningitis por criptococo recién diagnosticada. ¿Cuándo inicias los antirretrovirales?', opts: ['Hoy, el mismo día', 'En 4 a 6 semanas', 'Cuando suban los CD4'], a: 1,
              then: { k: 'mech', t: 'Reconstitución inmune: por qué esperar',
                nodes: [{ id: 'tar', l: 'TAR', ic: 'pill', at: [0, 0] }, { id: 'cd4', l: 'CD4 regresan', ic: 'immune', st: 'up', at: [1, 0] }, { id: 'hon', l: 'Criptococo', ic: 'fungus', at: [1, 2] },
                  { id: 'inf', l: 'Inflamación', ic: 'immune', st: 'up', at: [2, 1] }, { id: 'pic', l: 'Presión cráneo', ic: 'brain', st: 'bad', at: [2, 2] }],
                links: [['tar', 'cd4'], ['cd4', 'inf'], ['hon', 'inf'], ['inf', 'pic']],
                beats: ['tar', 'cd4', ['hon', 'inf'], 'pic'],
                block: { at: 'hon', by: 'Antifúngico primero', ic: 'pill' } } },
            say: 'Predice. Otro paciente llega con meningitis por criptococo recién diagnosticada. Si a todos se les trata ya, ¿cuándo inicias sus antirretrovirales?',
            exp: 'En cuatro a seis semanas, después de empezar el antifúngico. Con los antirretrovirales, los CD4 se recuperan en pocas semanas. Las defensas despiertan y atacan de golpe al hongo que está en las meninges. Esa inflamación es el síndrome inflamatorio de reconstitución inmune: dentro del cráneo cerrado sube la presión y puede matar. Por eso primero se baja la carga de hongo con el antifúngico.' },
          { v: { k: 'list', t: 'Cuándo iniciar el TAR', items: ['Casi todos: de inmediato', 'Criptococo meníngeo: 4 a 6 semanas', 'TB meníngea: diferir', 'TB no meníngea: 2 sem si CD4 <50; si no, 8', 'Pneumocystis: en 2 semanas'] },
            say: 'En resumen: casi todos inician de inmediato, y por esa misma inflamación se espera en la meningitis por criptococo y en la tuberculosis meníngea. En la tuberculosis no meníngea, en dos semanas si los CD4 son menores de cincuenta, y si no, antes de ocho. Con Pneumocystis, como sospechamos en Rubén, dentro de dos semanas.' }
        ] },
        { ch: 'Oportunistas por CD4', sc: [
          { v: { k: 'range', t: 'CD4: qué oportunista esperar', unit: 'cél/µL', min: 0, max: 1500,
              bands: [[50, 'MAC · CMV', 'bad'], [100, 'Toxo · cripto', 'bad'], [200, 'Pneumocystis', 'warn'], [500, 'TB · zóster', 'warn'], [1500, 'Normal', 'ok']],
              stops: [800, 350, 150, 75, 45] },
            say: 'Los oportunistas siguen a los CD4: un adulto sano tiene de quinientos a mil quinientos. Por debajo de quinientos aparecen la tuberculosis, la candidiasis oral, el herpes zóster y el sarcoma de Kaposi. Por debajo de doscientos ya es SIDA, y llegan Pneumocystis e histoplasma. Por debajo de cien, la toxoplasmosis cerebral, el criptococo y la candidiasis esofágica. La prueba de Rubén salió positiva y tiene cuarenta y cinco CD4: suma el complejo Mycobacterium avium y el citomegalovirus, que da retinitis. En ese piso también están el linfoma primario del cerebro y la leucoencefalopatía multifocal progresiva.' },
          { v: { k: 'organ', t: 'Pneumocystis: los dos pulmones', scale: 1, ids: ['FMA7359', 'FMA7373', 'FMA7338'],
              ls: ['Pulmón derecho: difuso', 'Pulmón izquierdo: igual', 'Ápice: típico de la TB'] },
            say: 'Mira dónde está el daño en los pulmones de Rubén. Pneumocystis ocupa el pulmón derecho de forma difusa, alrededor del hilio, no en un solo lóbulo. El izquierdo está igual: la neumonía es bilateral y simétrica. La tuberculosis, en cambio, con CD4 todavía altos prefiere los ápices y hace cavernas.' },
          { v: { k: 'mech', t: 'Por qué Rubén se ahoga',
              nodes: [{ id: 'cd4', l: 'CD4: 45', ic: 'immune', st: 'down', at: [0, 0] }, { id: 'pcp', l: 'Pneumocystis', ic: 'fungus', st: 'up', at: [0, 1] }, { id: 'alv', l: 'Alvéolo lleno', ic: 'alveolus', st: 'bad', at: [1, 1] },
                { id: 'o2', l: 'Hipoxemia', ic: 'o2', st: 'down', at: [2, 0] }, { id: 'ldh', l: 'LDH alta', ic: 'enzyme', st: 'up', at: [2, 1] }, { id: 'rx', l: 'TC: vidrio', ic: 'lung', at: [2, 2] }],
              links: [['cd4', 'pcp'], ['pcp', 'alv'], ['alv', 'o2'], ['alv', 'ldh'], ['alv', 'rx']],
              beats: ['cd4', 'pcp', 'alv', 'o2', 'ldh', 'rx'] },
            say: 'Con cuarenta y cinco CD4, Rubén ya no puede contener a un hongo que casi todos respiramos sin problema. Pneumocystis se multiplica pegado a la pared de los alvéolos. Los alvéolos se llenan de un material espumoso de hongos y proteínas, y su pared se engruesa. El oxígeno ya no cruza bien a la sangre: es la hipoxemia, que empeora con el esfuerzo. Las células del pulmón dañado sueltan su deshidrogenasa láctica, y por eso sale alta en la sangre. Y en la tomografía, ese relleno difuso se ve como vidrio despulido en ambos pulmones.' },
          { v: { k: 'predict', q: 'Rubén empieza TMP-SMX sin esteroide. ¿Qué pasa con su oxígeno los primeros días?', opts: ['Mejora desde el día uno', 'Empeora antes de mejorar', 'Se queda exactamente igual'], a: 1,
              then: { k: 'mech', t: 'Por qué empeora al iniciar el antibiótico',
                nodes: [{ id: 'tmp', l: 'TMP-SMX', ic: 'pill' }, { id: 'mue', l: 'Hongos mueren', ic: 'fungus', st: 'down' }, { id: 'inf', l: 'Inflamación', ic: 'immune', st: 'up' },
                  { id: 'alv', l: 'Más líquido', ic: 'alveolus', st: 'bad' }, { id: 'o2', l: 'Hipoxemia', ic: 'o2', st: 'down' }],
                links: [['tmp', 'mue'], ['mue', 'inf'], ['inf', 'alv'], ['alv', 'o2']],
                beats: ['tmp', 'mue', 'inf', ['alv', 'o2']],
                block: { at: 'inf', by: 'Prednisona', ic: 'pill' } } },
            say: 'Predice. Rubén empieza trimetoprim sulfametoxazol sin esteroide. ¿Qué pasa con su oxígeno en los primeros tres a cinco días?',
            exp: 'Empeora antes de mejorar, aunque el antibiótico sí funciona. Mata a los hongos de golpe, y sus restos quedan dentro del alvéolo. Esos restos encienden una inflamación intensa. La inflamación inunda más los alvéolos y la hipoxemia empeora. La prednisona frena esa inflamación: por eso va antes o junto con el antibiótico.' },
          { v: { k: 'range', t: 'Pneumocystis: ¿lleva prednisona?', unit: 'mmHg', min: 40, max: 100,
              bands: [[70, 'Prednisona + TMP', 'bad'], [100, 'Solo TMP-SMX', 'ok']],
              stops: [85, 54], at: [0, 2] },
            say: 'Para decidir el esteroide se mide la presión arterial de oxígeno en la gasometría. Si está en setenta o más, basta trimetoprim sulfametoxazol por veintiún días. Rubén tiene cincuenta y cuatro, menos de setenta: lleva prednisona desde el primer día, junto con el antibiótico. La misma regla aplica si el gradiente alveolo arterial es de treinta y cinco o más.' },
          { v: { k: 'predict', q: 'Rubén: CD4 de 45 y va a iniciar TAR. ¿Le das azitromicina contra MAC?', opts: ['Sí, por CD4 menor de 50', 'No, porque inicia TAR', 'Solo si tiene diarrea'], a: 1 },
            say: 'Predice. Rubén tiene cuarenta y cinco CD4 y va a iniciar antirretrovirales. ¿Le das azitromicina contra el complejo Mycobacterium avium?',
            exp: 'No. Esa profilaxis solo se da si el paciente no inicia antirretrovirales de inmediato. Con el tratamiento los CD4 se recuperan, y la azitromicina solo sumaría efectos adversos e interacciones.' },
          { v: { k: 'vs', tab: 1, t: 'Profilaxis según los CD4', rows: [['TMP-SMX contra Pneumocystis', 'CD4 menor de 200', 'Suspender con CD4 mayor de 200 por 3 meses'], ['TMP-SMX contra Toxoplasma', 'CD4 menor de 100 + IgG positiva', '—'], ['Azitromicina contra MAC', 'CD4 menor de 50', 'Solo si no inicia TAR']] },
            say: 'Lo que Rubén sí necesita es trimetoprim sulfametoxazol: con CD4 menores de doscientos protege de Pneumocystis, y con menos de cien y la IgG positiva, también de toxoplasma. Se suspende cuando los CD4 pasan de doscientos por tres meses con tratamiento.' },
          { v: { k: 'quiz', q: 'VIH con CD4 de 60: cefalea, fiebre y varias lesiones con realce en anillo en la RM. ¿Qué es?', opts: ['Linfoma primario del SNC', 'Toxoplasmosis cerebral', 'Absceso por neumococo'], a: 1 },
            say: 'Pausa. Paciente con VIH y CD4 de sesenta, con cefalea, fiebre y varias lesiones con realce en anillo en la resonancia. ¿Qué es lo más probable?',
            exp: 'Toxoplasmosis cerebral: lesiones múltiples con realce en anillo y CD4 menores de cien. Se trata con pirimetamina, sulfadiazina y leucovorina. El linfoma suele ser una lesión única periventricular, con virus de Epstein Barr en el líquido.' }
        ] },
        { ch: 'Prevención y cierre', sc: [
          { v: { k: 'vs', a: 'PrEP', b: 'PEP', rows: [['Qué es', 'Antes de exponerse', 'Después de una exposición'], ['Fármaco', 'Tenofovir + emtricitabina o cabotegravir', '3 fármacos'], ['Cuándo', 'Diario o a demanda', 'Menos de 72 h, mejor 2 h'], ['Duración', 'Mientras haya riesgo', '28 días']] },
            say: 'La prevención usa los mismos fármacos. Antes de exponerse, PrEP: tenofovir con emtricitabina diario o cabotegravir inyectable, con prueba negativa. Después de una exposición, PEP: antes de setenta y dos horas, idealmente en dos, tres fármacos por veintiocho días.' },
          { v: { k: 'list', t: 'Rubén: final del caso', items: ['Prueba de 4a generación positiva; CD4 de 45', 'Pneumocystis: TMP-SMX + prednisona', 'TAR en 2 semanas', 'Profilaxis con TMP-SMX después', 'Fondo de ojo por CD4 menor de 50'] },
            say: 'Cerremos el caso. Rubén recibe trimetoprim sulfametoxazol con prednisona, inicia antirretrovirales dentro de dos semanas y después queda con profilaxis. Y por tener menos de cincuenta CD4, le revisan el fondo de ojo buscando citomegalovirus.' },
          { v: { k: 'tip', kind: 'trap', t: 'Pneumocystis con PaO2 <70 o gradiente A-a ≥35: la prednisona va ANTES o junto con el TMP-SMX.' },
            say: 'Trampa: olvidar la prednisona en la neumonía por Pneumocystis con hipoxemia. Si se omite, sube la mortalidad.' },
          { v: { k: 'mnemo', t: '500 · 200 · 100 · 50', d: 'TB y zóster · Pneumocystis · Toxo y criptococo · MAC y CMV. TAR a todos, ya; esperar solo en criptococo y TB meníngea.' },
            say: 'Llévate los cortes: quinientos, tuberculosis y zóster; doscientos, Pneumocystis; cien, toxoplasma y criptococo; cincuenta, micobacterias atípicas y citomegalovirus. Ahora mueve los CD4 en el simulador del taller y juega la guardia de Rubén.' }
        ] }
      ],
      sections: [
        { h: 'Historia natural y diagnóstico', html: `
<ul>
<li>Retrovirus que infecta CD4 (correceptores CCR5/CXCR4). <b>Infección aguda</b> (2–4 semanas): síndrome tipo mononucleosis (fiebre, faringitis, adenopatías, rash, úlceras orales) con carga viral muy alta. Latencia clínica años. <b>SIDA</b>: CD4 &lt;200 o enfermedad definitoria.</li>
<li><b>Tamizaje</b>: todos de 13–65 años al menos una vez; anual en riesgo (HSH, trabajo sexual, drogas IV, parejas con VIH); toda embarazada; todo paciente con TB, ITS o hepatitis.</li>
<li><b>Prueba de 4ª generación</b> (anticuerpos + antígeno p24; ventana ~2–3 semanas) → positiva: <b>inmunoensayo diferencial VIH-1/2</b>; si es indeterminado: <b>carga viral (ARN)</b>. Sospecha de infección aguda: carga viral.</li>
<li>Estudio basal: CD4, carga viral, <b>genotipo de resistencia</b>, HLA-B*5701 (antes de abacavir), VHB, VHC, sífilis, TB (IGRA/PPD), toxoplasma IgG, función renal y hepática, lípidos, glucosa, EGO, embarazo.</li>
</ul>` },
        { h: 'Tratamiento antirretroviral', html: `
<ul>
<li><b>A todos</b>, independientemente de los CD4, lo antes posible (mismo día si es posible).</li>
<li>Esquemas preferidos: <b>bictegravir/tenofovir alafenamida/emtricitabina</b> o <b>dolutegravir + 2 ITRAN</b> (TAF o TDF + FTC/3TC); dolutegravir/lamivudina si no hay VHB ni resistencia y CV &lt;500,000.</li>
<li>Familias: <b>ITRAN</b> (-vudina/-citabina, tenofovir, abacavir: <b>hipersensibilidad con HLA-B*5701</b>; tenofovir TDF: renal y hueso; zidovudina: anemia), <b>ITRNN</b> (efavirenz: sueños vívidos, neuropsiquiátrico; nevirapina: hepatotoxicidad, SJS), <b>IP</b> (-navir con ritonavir/cobicistat: dislipidemia, interacciones; atazanavir: bilirrubina indirecta), <b>inhibidores de integrasa</b> (-gravir: aumento de peso, insomnio), inhibidores de entrada (maraviroc).</li>
<li>Meta: <b>carga viral indetectable</b> (&lt;50) a los 3–6 meses; I = I (indetectable = intransmisible).</li>
<li>Síndrome inflamatorio de reconstitución inmune (SIRI): empeoramiento paradójico de una infección al recuperar CD4; continuar TAR ± esteroides. Retrasar TAR en <b>criptococo (4–6 semanas)</b> y <b>TB meníngea</b>; en TB no meníngea iniciar en 2 semanas (si CD4 &lt;50) u 8 semanas.</li>
<li>Rifampicina interactúa con IP y bictegravir (usar dolutegravir dos veces al día o rifabutina).</li>
</ul>` },
        { h: 'Oportunistas y profilaxis por CD4', html: `
<div class="tablewrap"><table class="mini">
<tr><th>CD4</th><th>Infecciones</th><th>Profilaxis primaria</th></tr>
<tr><td>&lt;500</td><td>TB, candidiasis oral, zóster, Kaposi (VHH-8), leucoplasia vellosa (VEB)</td><td>TB latente: isoniazida/rifapentina</td></tr>
<tr><td><b>&lt;200</b></td><td><b><i>Pneumocystis</i></b> (disnea, hipoxemia, LDH alta, vidrio despulido), histoplasma, coccidioides</td><td><b>TMP-SMX</b> (alternativas: dapsona, atovacuona)</td></tr>
<tr><td><b>&lt;100</b></td><td><b>Toxoplasmosis cerebral</b> (múltiples lesiones en anillo), <b>criptococo</b>, candidiasis esofágica, criptosporidiosis</td><td>TMP-SMX si toxo IgG +</td></tr>
<tr><td><b>&lt;50</b></td><td><b>MAC</b> diseminado (fiebre, diarrea, FA alta), <b>CMV</b> (retinitis, colitis), linfoma primario del SNC (VEB), LMP (virus JC)</td><td>MAC: solo si no inicia TAR (azitromicina)</td></tr>
</table></div>
<ul>
<li><b>PCP</b>: TMP-SMX 21 días; <b>prednisona</b> si PaO₂ &lt;70 o gradiente A-a ≥35 (antes del antibiótico).</li>
<li>Toxoplasma: pirimetamina + sulfadiazina + leucovorina. CMV: ganciclovir/valganciclovir. Criptococo: anfotericina + flucitosina.</li>
<li>Suspender profilaxis de PCP cuando CD4 &gt;200 por ≥3 meses con TAR.</li>
</ul>` },
        { h: 'Prevención', html: `
<ul>
<li><b>PrEP</b>: tenofovir/emtricitabina diario (o a demanda en HSH), cabotegravir IM c/2 meses; requiere prueba de VIH negativa y seguimiento renal/ITS cada 3 meses.</li>
<li><b>PEP</b>: iniciar en <b>&lt;72 h</b> (idealmente &lt;2 h) tras exposición de riesgo; <b>28 días</b> de 3 fármacos (p. ej., bictegravir/TAF/FTC o dolutegravir + TDF/FTC).</li>
<li>Embarazo: TAR a toda embarazada (dolutegravir seguro), carga viral cercana al parto (cesárea si &gt;1000), zidovudina IV intraparto si CV alta, profilaxis al RN, evitar lactancia materna donde hay sucedáneos seguros.</li>
<li>Vacunas: inactivadas sí; vivas (triple viral, varicela) solo con CD4 ≥200.</li>
</ul>` },
        { h: 'Cómo lo preguntan en el examen', html: `
<ul>
<li>Prueba de 4ª generación positiva → <b>inmunoensayo diferencial</b>.</li>
<li>Síndrome tipo mono con exposición de riesgo y prueba negativa → <b>carga viral</b>.</li>
<li>CD4 150 → <b>TMP-SMX</b>.</li>
<li>Disnea, hipoxemia, vidrio despulido, PaO₂ 60 → PCP: <b>TMP-SMX + prednisona</b>.</li>
<li>Antes de abacavir → <b>HLA-B*5701</b>.</li>
<li>Pinchazo con aguja de paciente VIH+ → <b>PEP en &lt;72 h por 28 días</b>.</li>
</ul>` }
      ],
      mnemo: { t: 'CD4: 200 PCP · 100 Toxo/Cripto · 50 MAC/CMV', d: 'TMP-SMX con <200 (y toxo IgG+ con <100). TAR a todos, de inmediato, salvo criptococo y TB meníngea (esperar semanas).' },
      pearl: 'Indetectable = intransmisible: con carga viral suprimida sostenida, no hay transmisión sexual del VIH.',
      trap: 'En la neumonía por Pneumocystis con PaO₂ <70 mmHg el esteroide va antes o junto con el TMP-SMX: si se omite, aumenta la mortalidad.',
      guide: [
        'DHHS/IAS 2024: inicio rápido del TAR (mismo día) y esquemas con inhibidor de integrasa de 1ª línea; los ITRNN (efavirenz) ya no son preferidos.',
        'Tu guía menciona 2 ITRAN + ITRNN/IP/INI; el estándar actual es <b>INI + 2 ITRAN</b> o dolutegravir/lamivudina.'
      ],
      refs: [
        'Panel on Antiretroviral Guidelines for Adults and Adolescents. Guidelines for the use of antiretroviral agents in adults (DHHS), 2024.',
        'Gandhi RT, et al. Antiretroviral drugs for treatment and prevention of HIV: IAS-USA 2024 recommendations. JAMA 2025.',
        'Guidelines for the prevention and treatment of opportunistic infections in adults with HIV (CDC/NIH/IDSA), 2024.',
        'CDC. Updated guidelines for antiretroviral postexposure prophylaxis after sexual, injection drug use, or other nonoccupational exposures, 2025.'
      ]
    }
  },

  guias: {
    vih: { src: SRC,
      puntos: [
        'Síndrome retroviral agudo a las 2–6 semanas; latencia; SIDA con CD4 &lt;200 o enfermedades definitorias.',
        'CD4 &lt;500: TB, cándida, Kaposi; &lt;200: PCP, histo, coccidio; &lt;100: toxo, cripto; &lt;50: MAC, CMV, linfoma del SNC.',
        'Tamizaje 13–65 años; ELISA de 4ª generación (p24) → inmunoensayo VIH-1/2 → carga viral; CD4 y carga viral para seguimiento.',
        'PCP: TMP-SMX + prednisona si PaO₂ &lt;70 o gradiente &gt;35. Toxo: sulfadiazina + pirimetamina. Profilaxis: &lt;200 TMP-SMX, &lt;100 TMP-SMX (toxo), &lt;50 azitromicina (MAC).',
        'TAR a todos; PEP: tenofovir + emtricitabina 1 mes (+ un tercer fármaco).'
      ],
      ojo: ['La profilaxis de MAC con azitromicina ya <b>no se recomienda</b> si se inicia TAR de inmediato.', 'La PEP actual son <b>3 fármacos por 28 días</b> (no solo 2).'],
      cards: [['Leucoplasia vellosa oral', 'VEB; CD4 <500']] }
  },

  cards: [
    ['Tamizaje de VIH', 'Todos de 13–65 años al menos una vez'],
    ['Prueba de 4ª generación', 'Anticuerpos + antígeno p24'],
    ['Confirmación', 'Inmunoensayo diferencial VIH-1/2 (± carga viral)'],
    ['Infección aguda con prueba negativa', 'Carga viral'],
    ['Cuándo iniciar TAR', 'A todos, lo antes posible (mismo día)'],
    ['TAR preferido', 'INI (bictegravir/dolutegravir) + 2 ITRAN'],
    ['Antes de abacavir', 'HLA-B*5701'],
    ['CD4 <200', 'PCP → TMP-SMX'],
    ['CD4 <100', 'Toxoplasma, criptococo'],
    ['CD4 <50', 'MAC, CMV, linfoma del SNC'],
    ['PCP grave', 'TMP-SMX + prednisona si PaO₂ <70'],
    ['Toxoplasmosis cerebral', 'Lesiones múltiples en anillo; pirimetamina + sulfadiazina'],
    ['Retrasar TAR', 'Meningitis criptocócica y TB meníngea'],
    ['PEP', '<72 h, 3 fármacos, 28 días'],
    ['PrEP', 'Tenofovir/emtricitabina diario (o cabotegravir IM)'],
    ['I = I', 'Indetectable = intransmisible']
  ],

  questions: [
    q({ id: 'vih-01', dif: 1, stem: 'Hombre de 30 años con prueba de VIH de 4ª generación positiva. ¿Siguiente paso?', opts: ['Iniciar TAR sin prueba confirmatoria', 'Inmunoensayo diferencial VIH-1/VIH-2', 'Western blot como confirmación', 'Repetir la prueba de 4ª generación en 6 meses', 'Conteo de CD4 para confirmar'], ans: 1,
      exp: 'Una prueba de 4ª generación reactiva se confirma con un inmunoensayo diferencial VIH-1/VIH-2; si es negativo o indeterminado se pide carga viral (ARN) para buscar infección aguda. El Western blot ya no se usa.', why: ['Puede iniciarse TAR rápido, pero siempre se completa el algoritmo diagnóstico; un resultado reactivo único no confirma la infección.', '', 'El Western blot ya no forma parte del algoritmo: es menos sensible en infección temprana y clasifica mal el VIH-2.', 'Repetir a los 6 meses retrasa el diagnóstico y el tratamiento; un resultado reactivo se confirma de inmediato.', 'El conteo de CD4 estadifica la inmunosupresión, pero no confirma ni descarta la infección por VIH.'], ref: 'CDC 2024' }),
    q({ id: 'vih-02', dif: 2, stem: 'Joven con fiebre, faringitis, rash y adenopatías 3 semanas después de sexo sin protección; prueba de 4ª generación negativa. ¿Qué pides?', opts: ['Western blot para VIH-1', 'Carga viral de VIH (ARN)', 'Conteo de linfocitos CD4', 'Monospot para mononucleosis', 'Prueba rápida de anticuerpos'], ans: 1,
      exp: 'Sospecha de síndrome retroviral agudo en periodo de ventana: la carga viral (ARN) se positiviza hacia el día 10, antes que el antígeno p24 y los anticuerpos, así que una prueba de 4ª generación negativa no descarta la infección.', why: ['El Western blot detecta anticuerpos y es aún menos sensible que la prueba de 4ª generación durante el periodo de ventana.', '', 'Los CD4 pueden bajar de forma transitoria en la infección aguda, pero no confirman ni descartan VIH.', 'El monospot busca mononucleosis por VEB; su resultado no descarta el síndrome retroviral agudo.', 'Las pruebas rápidas de anticuerpos se positivizan más tarde que la de 4ª generación, así que serán negativas en la ventana.'], ref: 'CDC 2024' }),
    q({ id: 'vih-03', dif: 2, stem: 'Paciente con VIH recién diagnosticado, CD4 520, asintomático. ¿Cuándo inicias TAR?', opts: ['Cuando los CD4 bajen de 350/µL', 'Al diagnóstico, lo antes posible', 'Cuando los CD4 bajen de 200/µL', 'Al aparecer una infección oportunista', 'Tras 6 meses si la carga viral sube'], ans: 1,
      exp: 'TAR para todos al diagnóstico, independientemente de los CD4 (START, TEMPRANO), idealmente el mismo día o en los primeros días; además reduce la transmisión.', why: ['Iniciar con CD4 <350 fue el criterio antiguo; el estudio START mostró beneficio de tratar con CD4 >500.', '', 'Esperar CD4 <200 deja al paciente en riesgo de infecciones oportunistas; es un criterio abandonado hace años.', 'Esperar una infección oportunista aumenta la morbilidad y la mortalidad; el TAR se inicia antes de que aparezcan.', 'No se espera a que suba la carga viral: todo paciente con VIH inicia TAR independientemente de CD4 y carga.'], ref: 'DHHS 2024' }),
    q({ id: 'vih-04', dif: 2, stem: 'Paciente con VIH y CD4 de 140. ¿Qué profilaxis indicas?', opts: ['Azitromicina 1,200 mg semanal', 'TMP-SMX 160/800 mg diario', 'Fluconazol 200 mg diario', 'Valganciclovir 900 mg diario', 'Aciclovir 400 mg cada 12 h'], ans: 1,
      exp: 'Con CD4 <200 se indica profilaxis contra Pneumocystis con TMP-SMX, que con CD4 <100 e IgG positiva para Toxoplasma también protege contra toxoplasmosis.', why: ['La profilaxis contra MAC solo se considera con CD4 <50 y ya no se recomienda si se inicia TAR.', '', 'La profilaxis primaria con fluconazol no se recomienda de rutina: favorece resistencia sin beneficio claro en supervivencia.', 'No se da profilaxis primaria contra CMV; se vigila la retina con CD4 <50 y se trata la enfermedad activa.', 'El aciclovir supresivo se reserva para herpes recurrente; no existe profilaxis primaria contra VHS indicada por el conteo de CD4.'], ref: 'CDC/NIH 2024' }),
    q({ id: 'vih-05', dif: 3, stem: 'Paciente con VIH (CD4 60), disnea progresiva, tos seca, PaO₂ 58, LDH alta y vidrio despulido bilateral. ¿Tratamiento?', opts: ['Ceftriaxona + azitromicina', 'TMP-SMX + prednisona', 'Anfotericina B + flucitosina', 'Ganciclovir + foscarnet', 'RIPE + prednisona'], ans: 1,
      exp: 'Neumonía por Pneumocystis (CD4 <200, tos seca, LDH alta, vidrio despulido) con PaO₂ <70 mmHg: TMP-SMX por 21 días + prednisona iniciada en las primeras 72 h.', why: ['Ceftriaxona con azitromicina trata neumonía comunitaria típica; no cubre Pneumocystis, sugerido por CD4 60, LDH alta y vidrio despulido.', '', 'Anfotericina con flucitosina es la inducción de la meningitis criptocócica, no el tratamiento de la neumonía por Pneumocystis.', 'La neumonitis por CMV es rara aun en VIH avanzado; LDH alta con vidrio despulido bilateral indica Pneumocystis.', 'La TB pulmonar suele dar consolidación o cavitación y tos productiva; el vidrio despulido con LDH alta sugiere Pneumocystis.'], ref: 'CDC/NIH 2024' }),
    q({ id: 'vih-06', dif: 2, stem: 'Paciente con VIH (CD4 35), cefalea, hemiparesia y múltiples lesiones con realce en anillo en ganglios basales; IgG de toxoplasma positiva. ¿Tratamiento?', opts: ['Dexametasona + radioterapia holocraneal', 'Pirimetamina + sulfadiazina + leucovorina', 'Biopsia estereotáctica antes de iniciar tratamiento', 'Ceftriaxona + metronidazol + vancomicina', 'Metotrexato a dosis altas + rituximab'], ans: 1,
      exp: 'Lesiones múltiples con realce en anillo en ganglios basales, CD4 <100 e IgG de toxoplasma positiva: toxoplasmosis cerebral; tratamiento empírico con pirimetamina + sulfadiazina + leucovorina (o TMP-SMX). Si no mejora en 10–14 días, biopsia para descartar linfoma.', why: ['Radioterapia y dexametasona se usan en linfoma o metástasis; aquí la presentación es típica de toxoplasmosis.', '', 'La biopsia se reserva si no hay mejoría clínica o radiológica tras 10–14 días de tratamiento empírico.', 'Este esquema trata abscesos bacterianos, que son raros en VIH avanzado y no son la primera sospecha aquí.', 'Metotrexato con rituximab trata el linfoma primario del SNC, que suele ser una lesión única con VEB en LCR.'], ref: 'CDC/NIH 2024' }),
    q({ id: 'vih-07', dif: 2, stem: 'Antes de iniciar abacavir, ¿qué estudio debes pedir?', opts: ['HLA-B*1502', 'HLA-B*5701', 'HLA-B*5801', 'HLA-B27', 'Actividad de G6PD'], ans: 1,
      exp: 'Antes de abacavir se pide HLA-B*5701: si es positivo hay alto riesgo de hipersensibilidad grave y potencialmente mortal, y el abacavir está contraindicado.', why: ['HLA-B*1502 predice Stevens-Johnson por carbamazepina en asiáticos, no la hipersensibilidad al abacavir.', '', 'HLA-B*5801 predice reacciones cutáneas graves por alopurinol, no la hipersensibilidad al abacavir.', 'HLA-B27 se asocia a espondiloartritis; no predice reacciones a fármacos antirretrovirales.', 'La deficiencia de G6PD predispone a hemólisis con dapsona o primaquina, no a reacción al abacavir.'], ref: 'DHHS 2024' }),
    q({ id: 'vih-08', dif: 2, stem: 'Enfermera con pinchazo de aguja hueca de un paciente con VIH con carga viral detectable hace 2 horas. ¿Conducta?', opts: ['Iniciar PEP triple por 7 días', 'Iniciar PEP triple por 28 días', 'Esperar la carga viral de la fuente', 'Prueba de VIH a las 6 semanas sin PEP', 'Iniciar PrEP diaria por 6 meses'], ans: 1,
      exp: 'Exposición percutánea con aguja hueca a una fuente con carga viral detectable: PEP con 3 antirretrovirales iniciada lo antes posible (<72 h) por 28 días, con prueba basal y seguimiento.', why: ['La PEP debe durar 28 días; esquemas más cortos no han demostrado proteger tras una exposición percutánea.', '', 'La fuente ya es VIH positiva con carga detectable; esperar estudios retrasa la PEP, que es más eficaz en las primeras horas.', 'Vigilar sin PEP desaprovecha la ventana de 72 h tras una exposición de alto riesgo con aguja hueca.', 'La PrEP es para exposición continua futura; tras una exposición única ya ocurrida se da PEP por 28 días.'], ref: 'CDC 2025' }),
    q({ id: 'vih-09', dif: 2, stem: 'Paciente con VIH y meningitis criptocócica recién diagnosticada. ¿Cuándo iniciar TAR?', opts: ['En las primeras 48 h', 'Diferirlo 4–6 semanas', 'Diferirlo hasta negativizar el antígeno', 'Al terminar 1 año de fluconazol', 'Antes de iniciar el antifúngico'], ans: 1,
      exp: 'En meningitis criptocócica el TAR se difiere 4–6 semanas tras iniciar el antifúngico: el TAR inmediato aumentó la mortalidad por SIRI (COAT).', why: ['El TAR inmediato en meningitis criptocócica aumentó la mortalidad por SIRI en el ensayo COAT.', '', 'El antígeno criptocócico puede seguir positivo meses o años; esperar su negativización retrasa el TAR sin beneficio.', 'Esperar un año de fluconazol expone a otras infecciones oportunistas; el TAR se inicia a las 4–6 semanas.', 'Iniciar TAR antes del antifúngico eleva al máximo el riesgo de SIRI meníngeo, que puede ser mortal.'], ref: 'CDC/NIH 2024' }),
    q({ id: 'vih-10', dif: 2, stem: 'Paciente con VIH que inicia TAR y a las 3 semanas presenta fiebre y crecimiento de adenopatías con TB conocida en tratamiento; CD4 subieron. ¿Diagnóstico?', opts: ['Fracaso del tratamiento antifímico por resistencia', 'Síndrome inflamatorio de reconstitución inmune', 'Linfoma no Hodgkin asociado a VIH', 'Falla virológica por resistencia al TAR', 'Reacción de hipersensibilidad a fármacos'], ans: 1,
      exp: 'SIRI paradójico: semanas después de iniciar TAR, con ascenso de CD4, empeoran las lesiones de una infección conocida; se continúan TAR y antifímico, con AINE o prednisona si es grave.', why: ['La resistencia a antifímicos causa deterioro gradual sin relación con el TAR; aquí el cuadro coincide con el ascenso de CD4.', '', 'El linfoma puede dar adenopatías y fiebre, pero no aparece típicamente semanas después de iniciar TAR con TB conocida.', 'La falla virológica no eleva los CD4; aquí los CD4 subieron, lo que indica respuesta al TAR.', 'La hipersensibilidad suele dar exantema, fiebre y hepatitis, no crecimiento de adenopatías con TB conocida.'], ref: 'CDC/NIH 2024' }),
    q({ id: 'vih-11', dif: 2, stem: 'Paciente con VIH, CD4 30, fiebre, diarrea, anemia, FA alta y hepatoesplenomegalia; hemocultivo para micobacterias positivo. ¿Agente y tratamiento?', opts: ['Histoplasma; anfotericina B liposomal', 'MAC; claritromicina + etambutol', 'CMV; ganciclovir IV', 'Salmonella; ciprofloxacino', 'Cryptosporidium; nitazoxanida'], ans: 1,
      exp: 'Mycobacterium avium complex diseminado aparece con CD4 <50: fiebre, diarrea, anemia, FA alta y hepatoesplenomegalia; se trata con claritromicina (o azitromicina) + etambutol.', why: ['La histoplasmosis diseminada da un cuadro idéntico y es común en México, pero el aislamiento sería un hongo, no una micobacteria.', '', 'El CMV causa colitis o retinitis, pero no crece en hemocultivos para micobacterias.', 'Salmonella crece en hemocultivos convencionales como bacilo gramnegativo, no como micobacteria, y suele dar bacteriemia aguda.', 'Cryptosporidium causa diarrea acuosa crónica, pero no fiebre con hepatoesplenomegalia ni hemocultivo positivo para micobacterias.'], ref: 'CDC/NIH 2024' }),
    q({ id: 'vih-12', dif: 2, stem: 'Paciente con VIH (CD4 25) con visión borrosa y retinitis con hemorragias y exudados (“queso y salsa de tomate”). ¿Agente?', opts: ['Toxoplasma gondii', 'Citomegalovirus', 'Cándida spp.', 'Virus herpes simple', 'Virus varicela zóster'], ans: 1,
      exp: 'Retinitis por CMV con CD4 <50: hemorragias con exudados ("queso y salsa de tomate"); se trata con valganciclovir o ganciclovir y TAR.', why: ['La toxoplasmosis ocular da coriorretinitis necrosante con mucha vitritis, el "faro en la niebla", no hemorragias con exudados.', '', 'La cándida produce endoftalmitis con exudados algodonosos en el vítreo, generalmente con candidemia o catéter.', 'El VHS causa necrosis retiniana aguda, de avance rápido y periférico, no el patrón de hemorragias con exudados.', 'El VZV en VIH avanzado causa necrosis retiniana externa progresiva, muy rápida, no la imagen de "queso y salsa de tomate".'], ref: 'CDC/NIH 2024' }),
    q({ id: 'vih-13', dif: 1, stem: '¿Cuál es el esquema antirretroviral inicial preferido en la mayoría de los pacientes?', opts: ['Efavirenz + tenofovir/emtricitabina', 'Dolutegravir o bictegravir + 2 ITRAN', 'Lopinavir/ritonavir + zidovudina/lamivudina', 'Zidovudina + lamivudina + abacavir', 'Atazanavir/ritonavir + 2 ITRAN'], ans: 1,
      exp: 'Inicio preferido para la mayoría: inhibidor de integrasa (bictegravir o dolutegravir) + 2 ITRAN, por su alta eficacia, alta barrera genética y buena tolerancia.', why: ['El efavirenz fue preferido antes, pero hoy es alternativo por efectos neuropsiquiátricos y menor barrera genética.', '', 'Lopinavir/ritonavir con zidovudina es un esquema antiguo, con más efectos gastrointestinales, metabólicos y anemia.', 'El esquema de tres ITRAN es menos potente que los basados en inhibidor de integrasa y ya no se recomienda.', 'Atazanavir potenciado es alternativo, con más interacciones e hiperbilirrubinemia que los inhibidores de integrasa.'], ref: 'DHHS 2024' }),
    q({ id: 'vih-14', dif: 2, stem: 'Hombre VIH negativo con pareja VIH positiva con carga viral detectable. ¿Qué ofreces?', opts: ['PEP de 28 días tras cada relación', 'PrEP diaria con tenofovir/emtricitabina', 'Aciclovir diario para disminuir la transmisión', 'Doxiciclina tras cada relación (doxi-PEP)', 'Prueba de VIH cada 6 meses sin profilaxis'], ans: 1,
      exp: 'Pareja con carga viral detectable: PrEP diaria con tenofovir/emtricitabina, que reduce >90 % el riesgo; requiere prueba de VIH cada 3 meses y vigilancia de la función renal.', why: ['La PEP es para exposiciones aisladas; con exposición repetida a una pareja con carga detectable se indica PrEP continua.', '', 'El aciclovir suprime el herpes genital, pero no reduce de forma significativa la adquisición del VIH.', 'La doxi-PEP reduce sífilis, gonorrea y clamidia, pero no protege contra la infección por VIH.', 'Vigilar con pruebas sin profilaxis detecta la infección tarde; con exposición continua de alto riesgo se debe ofrecer PrEP.'], ref: 'CDC 2021' }),
    q({ id: 'vih-15', dif: 2, stem: 'Paciente con VIH en TAR con carga viral indetectable por 1 año. ¿Riesgo de transmisión sexual?', opts: ['Alto, igual que sin TAR', 'Prácticamente nulo (I = I)', 'Moderado, de alrededor de 1 % por relación', 'Nulo solo en sexo oral', 'Dependiente del conteo de CD4'], ans: 1,
      exp: 'Indetectable = intransmisible (I = I): con carga viral <200 copias/mL sostenida al menos 6 meses no hay transmisión sexual (PARTNER, HPTN 052).', why: ['El TAR con carga indetectable sostenida elimina la transmisión sexual; el riesgo no es igual que sin tratamiento.', '', 'Un riesgo de 1 % por relación no corresponde a carga indetectable; los estudios PARTNER no registraron transmisiones vinculadas.', 'Con carga indetectable el riesgo es prácticamente nulo en cualquier práctica sexual, no solo en el sexo oral.', 'La transmisión depende de la carga viral, no del conteo de CD4; con carga indetectable es prácticamente nula.'], ref: 'DHHS 2024' }),
    q({ id: 'vih-16', dif: 2, stem: 'Paciente con VIH con lesiones violáceas en paladar y piel. ¿Agente asociado?', opts: ['VEB (leucoplasia vellosa oral)', 'VHH-8 (sarcoma de Kaposi)', 'Bartonella (angiomatosis bacilar)', 'VPH (condilomas y displasia)', 'CMV (úlceras orales)'], ans: 1,
      exp: 'Lesiones violáceas en piel y paladar en VIH: sarcoma de Kaposi, causado por VHH-8, que mejora con TAR. Diferencial: angiomatosis bacilar (Bartonella), que se distingue por biopsia.', why: ['El VEB causa leucoplasia vellosa, placas blancas en los bordes laterales de la lengua, y linfomas, no lesiones violáceas.', '', 'La angiomatosis bacilar puede parecerse, pero las lesiones violáceas del paladar en VIH son típicas de Kaposi por VHH-8.', 'El VPH produce verrugas, condilomas y displasia anogenital u orofaríngea, no máculas violáceas en paladar y piel.', 'El CMV puede dar úlceras orales o esofágicas dolorosas, no lesiones vasculares violáceas en piel y paladar.'], ref: 'CDC/NIH 2024' }),
    q({ id: 'vih-17', dif: 2, stem: 'Embarazada con VIH recién diagnosticado en el 2º trimestre. ¿Conducta?', opts: ['Diferir el TAR hasta el tercer trimestre de gestación', 'Iniciar TAR con dolutegravir de inmediato', 'Diferir el TAR hasta después del parto', 'Zidovudina IV solo durante el parto', 'Cesárea programada sin TAR materno'], ans: 1,
      exp: 'El TAR materno iniciado de inmediato, en cualquier trimestre, reduce la transmisión vertical a <1 %; el dolutegravir es preferido y seguro en el embarazo.', why: ['Diferir el TAR permite la replicación y aumenta la transmisión vertical; se inicia en cualquier trimestre en cuanto se diagnostica.', '', 'Esperar al parto deja la carga viral alta durante el embarazo y aumenta mucho la transmisión al hijo.', 'La zidovudina intraparto sola es insuficiente; se usa como complemento si la carga viral cercana al parto es alta.', 'La cesárea programada reduce solo en parte la transmisión; lo decisivo es suprimir la carga viral materna con TAR desde el diagnóstico.'], ref: 'DHHS 2024' }),
    q({ id: 'vih-18', dif: 2, stem: 'Paciente con VIH y TB pulmonar (no meníngea) con CD4 de 30. ¿Cuándo inicias TAR?', opts: ['Al terminar el tratamiento antifímico', 'En las primeras 2 semanas', 'Hasta la semana 8', 'Antes de iniciar el antifímico', 'Cuando los CD4 superen 200/µL'], ans: 1,
      exp: 'Con CD4 <50 el TAR se inicia en las primeras 2 semanas del antifímico (reduce mortalidad); con CD4 más altos, dentro de las primeras 8 semanas.', why: ['Esperar al final del antifímico aumenta la mortalidad en pacientes con CD4 muy bajos (SAPIT).', '', 'Diferir hasta 8 semanas es aceptable con CD4 ≥50; con CD4 <50 el inicio temprano reduce la mortalidad.', 'El antifímico se inicia primero para reducir la carga bacilar y el riesgo de SIRI grave.', 'Sin TAR los CD4 no van a subir; esperar ese ascenso solo retrasa el tratamiento y aumenta la mortalidad.'], ref: 'DHHS 2024' }),
    q({ id: 'vih-19', dif: 2, stem: 'Paciente con VIH (CD4 40) con déficits neurológicos progresivos, lesiones de sustancia blanca sin realce ni efecto de masa. ¿Diagnóstico?', opts: ['Toxoplasmosis cerebral (T. gondii)', 'Leucoencefalopatía por virus JC', 'Linfoma primario del SNC (VEB)', 'Encefalitis por citomegalovirus', 'Criptococomas (C. neoformans)'], ans: 1,
      exp: 'Leucoencefalopatía multifocal progresiva (LMP): desmielinización por reactivación del virus JC con CD4 bajos; lesiones de sustancia blanca sin realce ni efecto de masa. No hay antiviral: el tratamiento es el TAR.', why: ['La toxoplasmosis da lesiones con realce en anillo y efecto de masa, sobre todo en ganglios basales.', '', 'El linfoma primario del SNC capta contraste y suele tener efecto de masa periventricular.', 'La encefalitis por CMV da ventriculoencefalitis con realce ependimario y delirium, no lesiones aisladas de sustancia blanca.', 'Los criptococomas son raros, suelen acompañarse de meningitis y pueden realzar; no explican desmielinización multifocal.'], ref: 'CDC/NIH 2024' }),
    q({ id: 'vih-20', dif: 1, stem: '¿Qué valor de CD4 define SIDA?', opts: ['<500 células/µL', '<200 células/µL', '<350 células/µL', '<100 células/µL', '<50 células/µL'], ans: 1,
      exp: 'SIDA (estadio 3 de los CDC): CD4 <200 células/µL (o <14 %) o cualquier enfermedad definitoria de SIDA, sin importar los CD4.', why: ['CD4 <500 fue un umbral antiguo para iniciar TAR; no es la cifra que define SIDA.', '', 'CD4 <350 fue otro criterio antiguo para iniciar TAR, no la definición de SIDA.', 'Con CD4 <100 aumenta el riesgo de toxoplasmosis y criptococo, pero SIDA se define desde <200.', 'Con CD4 <50 aparecen MAC y retinitis por CMV; la definición de SIDA empieza en <200.'], ref: 'CDC 2024' })
  ]
};
