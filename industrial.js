(function(root){
'use strict';
const courses={
 IN3171:[5,'Modelamiento y Optimización','modelamiento-y-optimizacion-2'],
 IN3101:[5,'Taller de Liderazgo e Innovación Social','taller-de-liderazgo-e-innovacion-social'],
 IN3141:[5,'Probabilidades','probabilidades'],
 IN3272:[6,'Decisiones Bajo Incertidumbre','decisiones-bajo-incertidumbre'],
 IN3221:[6,'Teoría de Juegos y Estrategia','teoria-de-juegos-y-estrategia'],
 IN3242:[6,'Estadística','estadistica'],
 IN3301:[6,'Evaluación de Proyectos','evaluacion-de-proyectos'],
 LOG:[0,'Razonamiento lógico transversal',null]
};
const cases=[
 ['IN3171','mezcla','Mezcla de producción: certificar el óptimo',
  'Una planta gana 30 por lote A y 20 por lote B. Dos recursos limitan la producción: el primero permite a lo más 8 horas y el segundo 6. A usa 2 y 1 horas; B usa 1 y 2. Se permiten lotes fraccionarios.',
  'Alguien propone producir 4 lotes de A y 2 de B porque cada cantidad parece razonable. ¿Es factible? Defiende el plan óptimo.',
  'Formula la función objetivo y las dos restricciones. Obtén los vértices factibles y compara su aporte.',
  'La ganancia y el uso de recursos son lineales. En este polígono acotado basta evaluar vértices; no basta optimizar cada producto por separado.',
  'La propuesta usa diez horas del primer recurso y ocho del segundo. Viola ambas capacidades.',
  [['Maximizar Z = 30x + 20y','Se busca la mayor ganancia total zeta. Equis es la cantidad de lotes A e ye la cantidad de lotes B. Treinta y veinte son ganancias unitarias; se multiplican por sus cantidades y luego se suman.'],
   ['2x + y ≤ 8; x + 2y ≤ 6; x ≥ 0; y ≥ 0','Dos veces equis más ye no supera ocho; equis más dos veces ye no supera seis. Son las horas de ambos recursos. Las dos cantidades son mayores o iguales a cero.'],
   ['(x, y) = (10/3, 4/3); Z = 380/3','El par óptimo tiene diez tercios de lotes A y cuatro tercios de lotes B. La ganancia zeta es trescientos ochenta dividido por tres.']],
  'La intersección consume ocho y seis horas exactamente. Los otros vértices son el origen, cuatro lotes A sin B y tres lotes B sin A; su ganancia es cero, 120 y 60, respectivamente.',
  'Asignar capacidad sin confundir un plan rentable con un plan realizable.'],
 ['IN3171','entero','Capacidad: una cota no es una solución entera',
  'Una bodega dispone de 11 espacios. Cada caja grande ocupa 4 espacios y aporta 7; cada caja pequeña ocupa 3 y aporta 5. Las cajas se manejan completas.',
  'Un analista redondea hacia arriba la relajación de usar solo cajas grandes. Encuentra el óptimo entero y explica el riesgo.',
  'Enumera cero, una y dos cajas grandes. Para cada caso usa las cajas pequeñas que quepan.',
  'Solo hay tres valores factibles para la cantidad de cajas grandes y el beneficio marginal de una caja pequeña es positivo.',
  'Tres cajas grandes ocupan doce espacios; redondear hacia arriba viola la capacidad.',
  [['4x + 3y ≤ 11','Cuatro veces equis más tres veces ye no supera once espacios. Equis e ye cuentan cajas grandes y pequeñas, respectivamente, y son enteros no negativos.'],
   ['Z = 7x + 5y','El aporte zeta suma siete por cada caja grande y cinco por cada pequeña.'],
   ['Z(0,3) = 15; Z(1,2) = 17; Z(2,1) = 19','Los mejores aportes para cero, una y dos cajas grandes son quince, diecisiete y diecinueve. El par entre paréntesis indica las cantidades de grandes y pequeñas.']],
  'Dos grandes y una pequeña ocupan once espacios. La enumeración cubre todas las cantidades posibles de cajas grandes.',
  'Planificar cargas o personal con decisiones indivisibles.'],
 ['IN3101','piloto','Diseño de un piloto: tasa antes que volumen',
  'En una campaña piloto se inscribieron 40 de 100 personas invitadas. En la campaña de comparación se inscribieron 60 de 200. La asignación no fue aleatoria.',
  'Se afirma que la comparación fue mejor porque tuvo más inscripciones, y que la diferencia prueba causalidad. Corrige ambas afirmaciones.',
  'Define una tasa comparable e identifica qué factores distintos de la campaña podrían influir.',
  'Las campañas tienen denominadores diferentes. La tasa describe participación, pero el diseño no identifica por sí solo el efecto causal.',
  'No confundas cantidad con proporción; los públicos pueden diferir antes de recibir la invitación.',
  [['40 / 100 = 0,40; 60 / 200 = 0,30','Cuarenta dividido por cien da cuarenta por ciento; sesenta dividido por doscientos da treinta por ciento. El numerador cuenta inscritos y el denominador a las personas invitadas.'],
   ['0,40 − 0,30 = 0,10','La tasa del piloto menos la tasa de comparación da cero coma diez, es decir, diez puntos porcentuales.']],
  'En una base común de 200 invitaciones, las tasas equivaldrían a 80 frente a 60. Propón asignar al azar dentro de públicos comparables y definir el resultado antes de observarlo.',
  'Evaluar iniciativas sociales sin exagerar la evidencia.'],
 ['IN3101','satisfaccion','Evaluar un indicador de satisfacción sin ocultar ausencias',
  'Un programa envió una encuesta a 80 asistentes. Respondieron 20 y 18 declararon satisfacción. No sabemos qué habrían respondido las otras 60 personas.',
  'Se quiere informar que el 90 % de todos los asistentes quedó satisfecho. ¿Qué resultado es defendible? Da el rango compatible con los datos.',
  'Calcula la tasa de respuesta y contrasta dos extremos: ningún ausente satisfecho y todos los ausentes satisfechos.',
  'Sin un supuesto sobre quienes no responden, los extremos delimitan el total posible sin inventar datos.',
  'El 90 % describe solo a quienes respondieron. Extenderlo a los asistentes supone representatividad no demostrada.',
  [['20 / 80 = 25 %; 18 / 20 = 90 %','Veinte respuestas divididas por ochenta asistentes dan veinticinco por ciento de respuesta. Dieciocho respuestas favorables divididas por veinte respuestas dan noventa por ciento de satisfacción entre los encuestados que respondieron.'],
   ['18 / 80 ≤ p ≤ 78 / 80','Pe, la proporción satisfecha entre todos los asistentes, está entre dieciocho sobre ochenta y setenta y ocho sobre ochenta, inclusive.']],
  'Los extremos dan 22,5 % y 97,5 %. Son compatibles con las mismas 20 respuestas; no son un intervalo de confianza.',
  'Diseñar reportes de impacto transparentes y mejorar el seguimiento.'],
 ['IN3141','bayes','Probabilidad condicional: piezas defectuosas',
  'Una fábrica recibe 60 % de sus piezas del proveedor A y 40 % de B. Las tasas de defecto son 2 % en A y 5 % en B. Se elige una pieza al azar entre las defectuosas.',
  'Un informe dice que la probabilidad de que provenga de B es 5 %. Detecta la inversión de la condición.',
  'Multiplica a lo largo de cada ruta del árbol, suma ambos orígenes defectuosos y divide los defectos de B por el total de defectos.',
  'El universo de referencia cambia al saber que la pieza es defectuosa.',
  'El 5 % describe defectos entre piezas de B, no el origen entre las defectuosas.',
  [['P(D) = 0,60 × 0,02 + 0,40 × 0,05 = 0,032','La probabilidad de defecto, denotado de, suma la proporción de A por su tasa de defecto y la proporción de B por su tasa. El signo por multiplica cada ruta y más suma rutas disjuntas.'],
   ['P(B | D) = P(B ∩ D) / P(D) = 0,020 / 0,032 = 0,625','La probabilidad de origen be dado defecto de es la probabilidad conjunta de origen be y defecto dividida por la probabilidad total de defecto. La barra vertical se lee dado que y la intersección significa que ocurren ambos eventos.']],
  'Por cada mil piezas se esperan 12 defectuosas de A y 20 de B. De las 32 defectuosas, 20 son de B: 62,5 %. Las probabilidades de origen A y B, condicionadas al defecto, suman uno.',
  'Interpretar alarmas, controles de calidad y pruebas diagnósticas.',
  [['A','60 %','2 %','1,2 %'],['B','40 %','5 %','2,0 %']]],
 ['IN3141','poisson','Llegadas a una cola: escalar antes de calcular',
  'Las llegadas siguen un proceso de Poisson homogéneo con tasa de tres por hora. Se estudia una ventana de veinte minutos.',
  'Se sostiene que, como la media de llegadas en la ventana es una, necesariamente habrá una. Calcula la probabilidad de dos o más.',
  'Convierte la ventana a horas y usa el complemento de cero o una llegada.',
  'El proceso de Poisson modela un conteo aleatorio; el complemento requiere solo dos probabilidades.',
  'La esperanza no fija el conteo. La tasa por hora tampoco puede multiplicarse directamente por minutos.',
  [['λt = 3 × (1/3) = 1','Lambda por te da uno. Lambda es la tasa de tres llegadas por hora y te es el intervalo de un tercio de hora. El producto es el número esperado de llegadas.'],
   ['P(N ≥ 2) = 1 − P(N = 0) − P(N = 1) = 1 − 2e⁻¹ ≈ 0,2642','La probabilidad de que ene, el número de llegadas, sea mayor o igual a dos es uno menos la probabilidad de cero y la de una. Ambas son el número de Euler elevado a menos uno. El resultado aproximado es cero coma dos seis cuatro dos.']],
  'Sumar los cuatro primeros términos de la cola, desde dos hasta cinco llegadas, da aproximadamente 0,26365. La cola restante es cerca de 0,00059.',
  'Dimensionar atención cuando la demanda es variable.'],
 ['IN3272','evpi','Decidir antes de observar la demanda',
  'La demanda baja tiene probabilidad 0,6 y la alta 0,4. Una planta flexible entrega 35 y 55, respectivamente. Una planta grande entrega 5 y 85. Los resultados son beneficios, en millones de pesos.',
  'Una propuesta compara los promedios después de elegir, en cada estado, la planta más rentable. Distingue la decisión actual de la que tendría información perfecta.',
  'Calcula el valor esperado por alternativa y luego el promedio del mejor beneficio de cada estado.',
  'La decisión actual se toma antes de observar la demanda; el máximo por estado corresponde a un escenario distinto.',
  'No se puede asignar por adelantado una planta distinta a cada estado si todavía no se conoce el estado.',
  [['E(F) = 0,6 × 35 + 0,4 × 55 = 43; E(G) = 0,6 × 5 + 0,4 × 85 = 37','La esperanza para la planta flexible, efe, es cuarenta y tres. La de la planta grande, ge, es treinta y siete. En cada caso se multiplica cada beneficio por su probabilidad y se suman ambos productos.'],
   ['EVPI = (0,6 × 35 + 0,4 × 85) − 43 = 12','El valor esperado de la información perfecta es el promedio de los mejores pagos de cada estado, cincuenta y cinco, menos cuarenta y tres, la ganancia esperada sin información. La diferencia es doce millones.']],
  'Con la flexible solo mejora la decisión en demanda alta: una ganancia adicional de 30 que ocurre con probabilidad 0,4 da 12 millones.',
  'Fijar un límite al valor de estudiar la demanda.'],
 ['IN3272','arrepentimiento','Arrepentimiento máximo y valor esperado no son equivalentes',
  'En demanda baja y alta, A produce ganancias de 8 y 8; B produce 0 y 12; C produce 5 y 11. Los estados son equiprobables.',
  'Se dice que el máximo valor esperado necesariamente minimiza el arrepentimiento máximo. Evalúa las tres alternativas.',
  'En cada estado usa el mayor pago como referencia y réstale el pago de cada alternativa. Luego toma el mayor arrepentimiento por alternativa.',
  'Es un criterio de pérdida por no haber elegido la mejor opción del estado, no un promedio de ganancias.',
  'Restar en el orden inverso cambia la interpretación. También es incorrecto descontar el mejor pago global en ambos estados.',
  [['R_A = (0,4); R_B = (8,0); R_C = (3,1)','Erre sub a, be y ce son los pares de arrepentimiento en estado bajo y alto. Cada componente es el mayor pago de su estado menos el pago propio.'],
   ['E(A) = 8; E(B) = 6; E(C) = 8','Las esperanzas de a, be y ce son ocho, seis y ocho. Cada una es el promedio de sus dos pagos porque los estados son equiprobables.']],
  'C minimiza el máximo: 3 frente a 4 y 8. A empata a C en valor esperado, pero no cumple el criterio minimax.',
  'Separar el criterio explícito de una comparación que mezcla preferencias por riesgo.'],
 ['IN3221','nash','Una matriz de pagos: comprobar desviaciones unilaterales',
  'Dos firmas eligen precio Alto o Bajo. Pagos para primera y segunda firma: ambas Alto, 4 y 4; primera Alto y segunda Bajo, 1 y 6; primera Bajo y segunda Alto, 6 y 1; ambas Bajo, 2 y 2.',
  'El director dice que ambas elegirán Alto porque la suma de pagos es mayor. Encuentra el equilibrio puro.',
  'Compara, para cada firma, su propio pago al cambiar de acción y mantener fija la decisión rival.',
  'Un equilibrio de Nash exige que ninguna firma pueda mejorar unilateralmente, no que maximice la suma.',
  'El resultado Alto para ambas mejora colectivamente a Bajo para ambas, pero cada firma prefiere desviarse si su rival mantiene Alto.',
  [['6 > 4; 2 > 1','Seis es mayor que cuatro, y dos es mayor que uno. Para cada firma, elegir Bajo es mejor tanto frente a Alto como frente a Bajo.']],
  'Desde Bajo para ambas, cambiar unilateralmente a Alto reduce el pago propio de dos a uno. Dominancia estricta descarta los otros perfiles.',
  'Detectar incentivos contrarios a un resultado colectivo.'],
 ['IN3221','mixto','Equilibrio mixto: la frecuencia rival produce indiferencia',
  'La primera jugadora maximiza su pago y la segunda lo minimiza. La matriz de la primera, con filas A y B y columnas X e Y, tiene primera fila 3 y 0, y segunda fila 1 y 2.',
  'Se argumenta que mezclar mitad y mitad siempre es óptimo en un juego de dos acciones. Determina las mezclas de equilibrio.',
  'Iguala los pagos esperados de A y B para hallar la mezcla de la segunda. Iguala los pagos de X e Y para hallar la mezcla de la primera.',
  'En un equilibrio interior cada jugadora debe dar a su rival indiferencia entre las dos acciones.',
  'La mezcla que vuelve indiferente a la primera no es su propia mezcla. Tampoco hay simetría de pagos que justifique mitades.',
  [['3q = q + 2(1 − q); q = 1/2','Tres veces cu iguala cu más dos veces uno menos cu. Cu es la probabilidad de que la segunda elija equis; su valor es un medio.'],
   ['3p + (1 − p) = 2(1 − p); p = 1/4','Tres veces pe más uno menos pe iguala dos veces uno menos pe. Pe es la probabilidad de que la primera elija a; su valor es un cuarto.']],
  'Al sustituir las mezclas, ambas acciones de cada jugadora dan valor de 1,5 para la primera. Cambiar unilateralmente la mezcla no mejora el objetivo propio.',
  'Analizar decisiones probabilísticas cuando existe oposición estratégica.'],
 ['IN3242','pareado','Experimento pareado: conservar la unidad de análisis',
  'Cuatro líneas de producción se midieron antes y después de un ajuste. Las mejoras, en segundos ahorrados por unidad, son 1, 3, 2 y 2. Supón diferencias independientes entre líneas y una población aproximadamente normal.',
  'Se trata a las mediciones antes y después como ocho observaciones independientes. Estima la media y construye un intervalo bilateral del 95 % para el ahorro medio.',
  'Usa las cuatro diferencias. Calcula media, varianza muestral y error estándar; usa el cuantil 3,182 de la distribución t con tres grados de libertad.',
  'El emparejamiento conserva la comparación dentro de cada línea; no se conoce la varianza poblacional y la muestra es pequeña.',
  'No contabilices ocho unidades independientes ni dividas la suma cuadrática por cuatro al estimar la varianza muestral.',
  [['d̄ = (1 + 3 + 2 + 2) / 4 = 2; s² = 2 / 3','De barra, el promedio de las cuatro diferencias, es dos segundos. Ese al cuadrado, la varianza muestral, es la suma de desviaciones cuadráticas, dos, dividida por tres grados de libertad.'],
   ['2 ± 3,182 × √(2/3) / 2 ≈ [0,70; 3,30]','Dos más o menos tres coma uno ocho dos por la raíz de dos tercios dividida por dos. El factor bajo la raíz proviene de la varianza y dividir por raíz de cuatro produce el error estándar. El intervalo aproximado va de cero coma setenta a tres coma treinta segundos.']],
  'El intervalo es simétrico alrededor de dos y su semiancho es cerca de 1,30. La unidad final son segundos, no segundos cuadrados.',
  'Evaluar mejoras operacionales respetando el diseño de medición.'],
 ['IN3242','pvalor','Decisión estadística: separar evidencia de equivalencia',
  'Una prueba bilateral de diferencia de medias, preespecificada, arrojó un valor p de 0,08 y el nivel de significancia era 0,05. Su diseño y supuestos se consideran apropiados para este ejercicio.',
  'Se concluye que existe una probabilidad de 92 % de que el nuevo proceso funcione y, a la vez, que no hay ninguna diferencia. Discute las dos frases.',
  'Compara el valor p con el nivel prefijado y distingue no rechazo de evidencia de equivalencia.',
  'El valor p se calcula bajo la hipótesis nula; el contraste no entrega una probabilidad posterior de esa hipótesis.',
  'No uses uno menos el valor p como probabilidad de éxito. La falta de evidencia suficiente no prueba ausencia de efecto.',
  [['0,08 > 0,05','El valor pe, cero coma cero ocho, es mayor que alfa, cero coma cero cinco, el umbral de significancia elegido.']],
  'Con la regla prefijada no se rechaza la hipótesis nula. Si se buscaba equivalencia, hay que definir un margen y usar un diseño y contraste de equivalencia adecuados.',
  'Redactar conclusiones estadísticas sin atribuir certezas falsas.'],
 ['IN3301','van','Flujos descontados y costo de oportunidad',
  'Un proyecto requiere 100 millones hoy y entrega 60 millones al final de cada uno de los próximos dos años. La tasa de descuento es 10 % anual; no hay otros flujos.',
  'Un informe afirma que el valor agregado es 20 millones porque suma ingresos sin descontar. Estima el valor actual neto.',
  'Lleva cada flujo a hoy según su fecha y resta el desembolso inicial.',
  'Los pesos de distintos periodos no son comparables sin descontar por el costo de oportunidad.',
  'No sumes flujos de dos fechas como si fueran dinero de hoy; tampoco descuentes el desembolso que ocurre hoy.',
  [['VAN = −100 + 60 / 1,10 + 60 / (1,10)² ≈ 4,13','El valor actual neto es menos cien millones hoy, más sesenta dividido por uno coma diez para el primer año y sesenta dividido por uno coma diez al cuadrado para el segundo. El resultado es aproximadamente cuatro coma trece millones.']],
  'El valor es positivo pero menor a 20. Llevando todo al año dos, los ingresos valen 126 y el costo vale 121; la diferencia de 5 equivale hoy a aproximadamente 4,13.',
  'Comparar el beneficio de un proyecto con alternativas de inversión.'],
 ['IN3301','umbral','Probar robustez: flujo mínimo para no destruir valor',
  'Un proyecto cuesta 120 millones al inicio. Produce el mismo flujo neto anual durante dos años, a fin de cada año. La tasa es 10 % anual.',
  'Se propone que recibir 60 millones cada año basta para quedar en equilibrio. Calcula el flujo mínimo anual.',
  'Iguala el valor actual neto a cero y despeja el flujo anual.',
  'El umbral indica cuánto pueden caer los flujos antes de cambiar la decisión a esta tasa.',
  'Recuperar 120 sin considerar el tiempo no cubre el costo de oportunidad.',
  [['0 = −120 + F / 1,10 + F / (1,10)²','Cero es igual a menos ciento veinte más efe dividido por uno coma diez y más efe dividido por uno coma diez al cuadrado. Efe es el flujo anual en millones.'],
   ['F = 120 × (1,10)² / 2,10 ≈ 69,14','Efe es ciento veinte por uno coma diez al cuadrado, dividido por dos coma diez, la suma de uno coma diez y uno. El flujo anual requerido es aproximadamente sesenta y nueve coma catorce millones.']],
  'Al año dos, dos pagos de 69,142857 equivalen a 145,2 millones, el valor futuro de los 120 millones. Dos pagos de 60 no alcanzan.',
  'Determinar umbrales de ventas o ahorros para evaluar escenarios.'],
 ['LOG','contraejemplo','Implicación: no invertir una condición suficiente',
  'Una política afirma que, si una impresora tiene papel atascado, se activa la alerta. También hay otros fallos que activan la alerta.',
  'Hay una alerta. Alguien concluye que necesariamente hay papel atascado. Da un contraejemplo y enuncia una inferencia válida.',
  'Distingue hipótesis y conclusión. Busca un caso donde la regla sea verdadera y la inferencia propuesta sea falsa.',
  'Para refutar un argumento general basta una situación que satisfaga sus premisas y no su conclusión.',
  'Se afirmó el consecuente. La implicación original no afirma que el atasco sea la única causa.',
  [['p ⇒ q  no implica  q ⇒ p','Pe implica cu no permite inferir que cu implica pe. Pe indica atasco, cu indica alerta y la flecha expresa implicación.'],
   ['p ⇒ q  equivale a  ¬q ⇒ ¬p','Si pe implica cu, entonces no cu implica no pe. El símbolo de negación se lee no. Esta es la contrapositiva de la regla.']],
  'Si una tapa abierta activa la alerta y no hay atasco, cu es verdadera y pe falsa. La regla original sigue siendo verdadera en esa situación.',
  'Auditar diagnósticos y reglas de software que disparan la misma alarma por distintas causas.'],
 ['LOG','de-morgan','Cuantificadores: qué prueba un caso que falla',
  'Una regla de aceptación exige que todas las cajas de cada lote superen el control dimensional. Se encontró una caja del lote L que no lo superó.',
  'Una conclusión dice que ninguna caja del lote L supera el control. Corrige la negación y defiende lo que se puede probar.',
  'Identifica el universo, expresa la regla con un cuantificador y niega la proposición completa.',
  'La negación de una afirmación universal da existencia de un contraejemplo; no exige que todos sean contraejemplos.',
  'Se confundió no todas con ninguna.',
  [['¬(∀x ∈ L : C(x)) ⇔ ∃x ∈ L : ¬C(x)','No es cierto que para toda caja equis perteneciente al lote ele la caja cumpla ce, si y solo si existe una caja equis de ese lote que no cumple ce. Ce de equis significa que esa caja supera el control.']],
  'Un lote de dos cajas, una aprobada y otra rechazada, satisface la observación, refuta todas y también refuta ninguna.',
  'Definir reglas de rechazo en control de calidad sin exagerar el alcance de una muestra.']
];
root.IndustrialStudy={courses,cases};
})(typeof window==='undefined'?globalThis:window);

(function(root){
'use strict';
const {courses,cases}=root.IndustrialStudy;
if(typeof document==='undefined')return;
const boardEscape=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const malla='https://pregrado.dii.uchile.cl/plan-de-estudios/malla-curricular/';
const flow={course:'IN3171',index:0,replies:new Map()};
const nav=(v)=>{
 for (const group of [['course',k=>{flow.course=k;flow.index=0}],['case',i=>{flow.index=Number(i)}]]) {
  for(const b of v.querySelectorAll('[data-industrial-'+group[0]+']')) b.addEventListener('click',()=>{
   group[1](b.getAttribute('data-industrial-'+group[0]));
   render(v);
   v.querySelector('#industrial-case-title')?.focus();
  });
 }
};
function render(v){
 const pool=cases.filter(r=>r[0]===flow.course);
 const [,id,title,scenario,challenge,method,why,error,steps,check,use,diagram]=pool[flow.index];
 const [semester,name,source]=courses[flow.course];
 const e=boardEscape;
 const routes=[5,6,0].map(n=>`<div class="industrial-course"><p class="muted">${n===0?'Transversal':'Semestre '+n}</p><div class="row">${Object.entries(courses).filter(([,c])=>c[0]===n).map(([k,c])=>`<button type="button" class="secondary" data-industrial-course="${k}" aria-pressed="${k===flow.course}">${k==='LOG'?'Lógica':k} · ${e(c[1])}</button>`).join('')}</div></div>`).join('');
 v.innerHTML=`<section class="panel industrial-course"><h1>Ingeniería Civil Industrial</h1>
 <p>Pizarra de tercer año: identifica la premisa, elige un método, señala el error y defiende una comprobación.</p>
 <p>Ejercicios originales de preparación. No son evaluaciones oficiales ni reemplazan el programa del ramo. <a href="${malla}" target="_blank" rel="noopener">Malla oficial de Beauchef</a>.</p>
 ${routes}
 </section>
 <section class="panel analysis-board" aria-labelledby="industrial-case-title">
 <p class="muted">${semester?'Semestre '+semester+' · ':''}${e(name)}${source?` · <a href="https://pregrado.dii.uchile.cl/curso/${source}/" target="_blank" rel="noopener">Ficha oficial</a>`:''}</p>
 <h2 id="industrial-case-title" tabindex="-1">${e(title)}</h2>
 <div class="row" aria-label="Elegir ejercicio">${pool.map((r,i)=>`<button type="button" class="secondary" data-industrial-case="${i}" aria-pressed="${i===flow.index}">Ejercicio ${i+1} de ${pool.length}</button>`).join('')}</div>
 <h3>Planteamiento</h3><p>${e(scenario)}</p><p><strong>Tu desafío:</strong> ${e(challenge)}</p>
 ${diagram?`<table><caption>Rutas del árbol: origen → defecto</caption><thead><tr><th scope="col">Origen</th><th scope="col">Proporción</th><th scope="col">Defecto dado origen</th><th scope="col">Origen y defecto</th></tr></thead><tbody>${diagram.map(r=>`<tr><th scope="row">${e(r[0])}</th>${r.slice(1).map(x=>`<td>${e(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''}
 <label for="industrial-draft">Escribe tu justificación</label>
 <textarea id="industrial-draft" rows="4" placeholder="Qué haría, por qué, dónde está el error y cómo comprobaría mi respuesta.">${e(flow.replies.get(id)||'')}</textarea>
 <details><summary>Pista: qué hacer</summary><p>${e(method)}</p></details>
 <details id="industrial-solution"><summary>Ver resolución y auditar mi razonamiento</summary>
 <h3>Por qué elegir este método</h3><p>${e(why)}</p>
 <h3>Dónde está el error</h3><p>${e(error)}</p>
 <ol class="industrial-equations">${steps.map(([eq,reading],i)=>`<li><p class="formula">${e(eq)}</p><p><strong>La ecuación dice:</strong> ${e(reading)}</p><button type="button" class="secondary" data-industrial-read="${i}">Escuchar ecuación ${i+1}</button></li>`).join('')}</ol>
 <h3>Cómo comprobarlo</h3><p>${e(check)}</p>
 <h3>Para qué sirve en ingeniería</h3><p>${e(use)}</p>
 <fieldset><legend>Coteja tu respuesta</legend>
 <label><input type="checkbox"> Identifiqué la premisa, las variables o el universo.</label>
 <label><input type="checkbox"> Justifiqué el método y expliqué el error sin limitarme a dar el número.</label>
 <label><input type="checkbox"> Comprobé el resultado con otro cálculo o un contraejemplo.</label>
 </fieldset>
 <p class="muted">Autoevaluación guiada. La aplicación no califica automáticamente tu argumento escrito.</p>
 <p id="industrial-audio-status" role="status"></p>
 </details></section>`;
 v.querySelector('#industrial-draft').addEventListener('input',ev=>flow.replies.set(id,ev.target.value));
 for(const b of v.querySelectorAll('[data-industrial-read]')) b.addEventListener('click',()=>{
   const reading=steps[Number(b.getAttribute('data-industrial-read'))][1];
   const status=v.querySelector('#industrial-audio-status');
   if(typeof root.speakText==='function'&&root.speakText(reading))status.textContent='';
   else status.textContent='Este navegador no puede leer en voz alta. La lectura completa está escrita arriba.';
 });
 nav(v);
}
root.IndustrialStudy.render=render;
})(typeof window==='undefined'?globalThis:window);
