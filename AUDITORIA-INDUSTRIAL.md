# Ingeniería · Estudio 2026–2027: informe para auditoría

**Estado:** candidato en `desarrollo/industrial-auditoria`. No se fusionó con `main`, no se desplegó y no se autorizó publicar.

## Correcciones después de la primera auditoría independiente

- Base de comparación: [candidato con 58 ejercicios revisado anteriormente](https://github.com/john-alveal/Ingenier-a-estudio-2027/commit/72482d323088f2d233eb3ac45d366a59b38e50c3). Esta revisión mantiene los 58 ejercicios, las 124 expresiones y sus soluciones. No requiere cambiar `main`, publicar ni integrar cambios de Claude.
- **Corrector:** se distingue qué incógnita pide el entrenador fijo, el ejercicio generado y el banco por ramo. Se aceptan los números sin etiqueta si el campo ya identifica la magnitud, la coma decimal y las fracciones con espacios alrededor de la barra. Se rechazan números partidos, unidades incompatibles y etiquetas ajenas a la pregunta. En trigonometría se acepta `opuesto = 10 m`, la forma enseñada. En MA1101 se admite `x = 5`, no `y = 5`. En el banco se mantiene la aproximación a seis o más decimales cuando el enunciado la permite.
- **Lectura y precisión:** se restituyeron operandos omitidos de Bayes, arrepentimiento, equivalente cierto y capacidad de proceso. Se distinguió un evento imposible de uno posible de probabilidad cero en una distribución continua. Se usa «tensión eléctrica» para magnitudes expresadas en voltios.
- **Repetición de pruebas:** `node audit-industrial.cjs`, `node audit-ampliacion.cjs` y `node audit-estad-proy.cjs`. `CHROMIUM_PATH=/ruta/a/chromium python audit-browser.py` prueba las tres rutas de corrección por interfaz y comprueba que los 20 ejercicios fijos y las respuestas registradas del banco de 276 preguntas sigan siendo aceptables. Esto último comprueba compatibilidad del corrector con el banco, no la exactitud académica de las 276 soluciones. La prueba también verifica navegación, recarga sin conexión y envío de las 124 lecturas a un motor de voz simulado, en tres anchos.
- **Pendiente:** contrastar los programas detallados, ampliar ejercicios de negociación y coordinación de equipos de IN3101, revisar de forma independiente la lectura semántica de todas las ecuaciones y probar la pronunciación real en Safari del iPhone. La prueba con Safari sigue expresamente pendiente. No hay autorización de despliegue.

## Resumen y alcance

- Punto de partida de esta entrega: `bc8faf5d548d0a0147d2efb63a10cd15585bf410` (22 ejercicios). Base publicada: `ab057444c5007d20425fd8bc1fb9b71d0201a717`.
- Se añadieron 36 ejercicios originales, seis por cada uno de los seis ramos que aún tenían solo dos. El banco queda en **58 ejercicios**, con ocho por cada uno de los siete ramos disciplinares de tercero y dos de lógica transversal. Los 22 previos no cambiaron en esa ampliación; las correcciones posteriores de lectura se indican arriba.
- Cada caso comienza con un error plausible para discutir. La resolución enseña qué hacer, por qué el método sirve, dónde está el error, cómo verificar y dónde se usa el método en ingeniería. Cada expresión tiene lectura escrita en castellano y botón de lectura en voz alta.
- El selector presenta el título completo por ramo. Anterior y Siguiente permiten recorrer los ejercicios sin salir de la pizarra. Se conserva el borrador por ejercicio durante la sesión; no hay calificación automática del texto ni envío de respuestas al servidor.
- El banco es una preparación original para el tramo disciplinar de quinto y sexto semestre. No es una reproducción de controles, un programa de estudios certificado ni cobertura de electivos y semestres superiores.

## Fuentes y trazabilidad

Se contrastaron la [malla de la FCFM](https://ingenieria.uchile.cl/carreras/4973/ingenieria-civil-industrial), la [malla de Docencia de Pregrado](https://pregrado.dii.uchile.cl/plan-de-estudios/malla-curricular/) y las fichas enlazadas aquí. Las fichas documentan nombre, código, nivel curricular y requisitos; no prueban que las actividades propuestas sean evaluaciones oficiales. Las fuentes técnicas primarias que se listan por ramo respaldan los métodos. Los datos y ejemplos se crearon para esta aplicación; las soluciones se volvieron a calcular o se verificaron con pruebas lógicas.

| Semestre | Ficha oficial | Casos |
|---|---|---:|
| V | [IN3171 Modelamiento y Optimización](https://pregrado.dii.uchile.cl/curso/modelamiento-y-optimizacion-2/) | 8 |
| V | [IN3101 Taller de Liderazgo e Innovación Social](https://pregrado.dii.uchile.cl/curso/taller-de-liderazgo-e-innovacion-social/) | 8 |
| V | [IN3141 Probabilidades](https://pregrado.dii.uchile.cl/curso/probabilidades/) | 8 |
| VI | [IN3272 Decisiones Bajo Incertidumbre](https://pregrado.dii.uchile.cl/curso/decisiones-bajo-incertidumbre/) | 8 |
| VI | [IN3221 Teoría de Juegos y Estrategia](https://pregrado.dii.uchile.cl/curso/teoria-de-juegos-y-estrategia/) | 8 |
| VI | [IN3242 Estadística](https://pregrado.dii.uchile.cl/curso/estadistica/) | 8 |
| VI | [IN3301 Evaluación de Proyectos](https://pregrado.dii.uchile.cl/curso/evaluacion-de-proyectos/) | 8 |
| Transversal | Contraejemplos, implicación y cuantificadores | 2 |


### Fuentes técnicas por ramo

- **IN3101.** J-PAL: [indicadores y teoría de cambio](https://www.povertyactionlab.org/resource/introduction-measurement-and-indicators), [asignación aleatoria](https://www.povertyactionlab.org/resource/randomization), [análisis](https://www.povertyactionlab.org/resource/data-analysis) y [costo-efectividad](https://www.povertyactionlab.org/page/cost-effectiveness-and-welfare-analysis). Se distingue alcance, resultado, comparación descriptiva, efecto de oferta y agrupación.
- **IN3141.** MIT: [guía de probabilidad](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_probability.pdf), [falta de memoria](https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/pages/lecture-notes/memorylessness/) y [esperanza condicional](https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/d39c57e82b51b495f67aa61cbc29d054_MITRES_6_012S18_L18.pdf). Las cotas y los contraejemplos se comprueban con sus supuestos explícitos.
- **IN3272.** MIT: [árboles y valor de información](https://ocw.mit.edu/courses/ids-333-risk-and-decision-analysis-fall-2021/pages/assignment-8/), [utilidad esperada](https://ocw.mit.edu/courses/14-123-microeconomic-theory-iii-spring-2015/pages/lecture-notes-and-slides/) y [media-varianza](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-14-portfolio-theory/). Stanford: [apuntes de optimización convexa](https://web.stanford.edu/class/ee364a/lectures.html), como referencia para restricciones probabilísticas.
- **IN3221.** MIT: [juegos secuenciales y repetidos](https://ocw.mit.edu/courses/14-126-game-theory-spring-2016/pages/lecture-notes/), [aplicaciones y señalización](https://ocw.mit.edu/courses/15-040-game-theory-for-managers-spring-2004/pages/lecture-notes/), [teoría de juegos en ingeniería](https://ocw.mit.edu/courses/6-254-game-theory-with-engineering-applications-spring-2010/pages/syllabus/) y [Cournot](https://ocw.mit.edu/courses/15-020-competition-in-telecommunications-fall-2003/resources/rec3/).
- **IN3242.** Manual del NIST: [Wilson](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm), [mínimos cuadrados](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm), [ANOVA](https://www.itl.nist.gov/div898/handbook/prc/section4/prc434.htm), [Pearson](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/chistest.htm) y [capacidad de proceso](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm). Penn State: [muestreo estratificado](https://online.stat.psu.edu/stat506/Lesson06).
- **IN3301.** [Metodología General de Evaluación Social del SNI](https://sni.gob.cl/wp-content/uploads/METODOLOGIA-GENERAL-2025.pdf); MIT [flujos incrementales](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/fed5788d9e347047b60025f044f3ad31_lec12avaluation.pdf) y [múltiples TIR](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/fd443fb1021a6c542389d1c5b4425961_lec12bvaluation.pdf#page=7); US DOT [coherencia real y nominal](https://rosap.ntl.bts.gov/view/dot/28528/dot_28528_DS1.pdf#page=32). Los flujos y tasas son ilustrativos, no valores oficiales ni recomendaciones de inversión.
- **IN3171 (conservado).** [Métodos de optimización del MIT](https://ocw.mit.edu/courses/15-093j-optimization-methods-fall-2009/pages/lecture-notes/) para geometría lineal, dualidad, sensibilidad, optimización discreta, redes y ramificación.

## Matriz de los 36 casos nuevos

La columna final muestra la última expresión de la resolución, seguida de su comprobación separada. Las soluciones completas, el error a detectar y el razonamiento están en la pizarra y en el código de los casos.

### IN3101 · Taller de Liderazgo e Innovación Social

| ID y título | Error que hay que detectar | Resultado y control |
|---|---|---|
| `teoria-cambio` · Teoría de cambio: alcance no es resultado | Se sustituyó el resultado esperado por el número de personas capacitadas. | 50 − 42 = 8. Se superó la meta de capacitación en 14. Observa dónde se traban las personas y prueba apoyo focalizado sin cambiar la definición de éxito después de ver los datos. |
| `intencion-tratar` · Evaluar una oferta sin excluir a quienes no la usan | El numerador incluye éxitos de todo el grupo, pero el denominador propuesto cuenta solo asistentes. | ITT = 72/120 − 54/120 = 0,15. Hay 18 éxitos adicionales por cada 120 personas. Es una estimación puntual de la oferta; no muestra significación estadística ni el efecto de asistir. |
| `contagio-grupos` · Interferencia: elegir la unidad de asignación | Los 180 registros de una condición pertenecen a seis escuelas, no a 180 asignaciones independientes. | 6 × 30 = 180; 6 + 6 = 12. Comprueba que toda la escuela comparte condición y que el análisis respeta el sorteo por escuela. Doce unidades no garantizan una estimación precisa. |
| `costo-incremental` · Costo-efectividad: comparar resultados adicionales | Comparar solo costos ignora que las opciones generan cantidades distintas de resultados. | (6.000.000 − 4.800.000)/(40 − 30) = 120.000. Diez resultados extra cuestan 1.200.000 pesos más. B es más eficiente frente a la base, pero A puede ser la única opción si no hay seis millones. |
| `indicador-escalamiento` · Escalar un piloto: detectar el cambio de composición | La tasa bruta beneficia a quien atiende una fracción mayor de personas en el estrato fácil. | T_B = (19/20 + 24/80)/2 = 0,625. B tiene tasas mayores dentro de ambos estratos: 95 frente a 90 y 30 frente a 10 por ciento. Con pesos comunes B mantiene esa ventaja descriptiva. |
| `acceso-union` · Cobertura de canales: no contar dos veces | Sumar ambos recuentos sin descontar el cruce duplica a 17 personas. | 120 − 80 = 40; 80/120 = 2/3. Solo teléfono suma 38, solo presencial 25 y ambos 17. Esos grupos no se superponen y suman 80. |

### IN3141 · Probabilidades

| ID y título | Error que hay que detectar | Resultado y control |
|---|---|---|
| `hipergeometrica` · Muestra sin reposición: detectar dependencia | Las posiciones tienen las mismas probabilidades marginales, pero las extracciones no son independientes. | P(X = 1) = C(4,1) C(8,2)/C(12,3) = 28/55. Hay tres posiciones posibles para el componente fuera de tolerancia. Cada orden tiene probabilidad cuatro por ocho por siete dividido por doce por once por diez. La suma coincide. |
| `densidad-triangular` · Densidad uniforme sobre un triángulo | La densidad no es una probabilidad puntual. No se debe incluir la parte del cuadrado fuera del soporte. | P(X > 1/2) = (1/8)/(1/2) = 1/4. El subtriángulo tiene base y altura de un medio. Reducir ambas longitudes a la mitad reduce el área a un cuarto. |
| `covarianza-cero` · Covarianza nula no certifica independencia | Puede existir dependencia determinista no lineal aunque la covarianza sea cero. | P(Y = 0 &#124; X = 0) = 1 ≠ P(Y = 0) = 1/3. Los pares posibles son menos uno con uno, cero con cero y uno con uno. Se anula el producto promedio, pero X fija completamente Y. |
| `espera-exponencial` · Tiempo residual: falta de memoria | La media no garantiza la alarma y la falta de memoria no se asume para cualquier equipo. | P(5 < T ≤ 6 &#124; T > 5) = 1 − e^(−0,2) ≈ 0,1813. La probabilidad de alarma durante la primera hora desde el inicio es la misma. Si la tasa cambia con la edad del equipo, corresponde otro modelo. |
| `cota-chebyshev` · Control de desvíos sin suponer normalidad | No confundir varianza con desviación estándar ni desigualdad con igualdad. | P(&#124;X − 10&#124; ≥ 5) ≤ 4/5² = 0,16. Una distribución que asigna un medio a 8 y un medio a 12 tiene media 10 y varianza 4, pero la probabilidad consultada es cero. |
| `varianza-demanda` · Mezcla de escenarios: recuperar la variación de medias | Promediar solo las varianzas condicionales no recoge la diferencia entre las medias. | Var(X) = 4 + ((10 − 14)² + (18 − 14)²)/2 = 20. Los segundos momentos condicionales son 104 y 328. Su promedio es 216; al quitar el cuadrado de catorce resultan 20. |

### IN3272 · Decisiones Bajo Incertidumbre

| ID y título | Error que hay que detectar | Resultado y control |
|---|---|---|
| `muestra-imperfecta` · Pronóstico imperfecto: cuánto pagar por la señal | El 75 % condicionado a demanda alta no es la probabilidad de alta dada una señal positiva. Tampoco se condiciona después de comprometer el lanzamiento. | Vₛ − V₀ = 16,5 − 10 = 6,5. Lanzar solo si es positivo. De 100 situaciones esperadas, se lanza en 45; 30 generan 70 y 15 generan −30, para un promedio de 16,5. Pagar 8 dejaría 8,5, menor que 10. |
| `certeza-concava` · Equivalente cierto: el promedio no siempre decide | Calcular la raíz de 58 trata una riqueza incierta como si se recibiera su promedio con seguridad. | CE = 7² = 49; PR = 58 − 49 = 9. Es indiferente entre los contratos. Una oferta segura de 50 sí ganaría porque su raíz supera siete. La riqueza media variable es 58 y no puede sustituir al equivalente cierto. |
| `umbral-demanda` · Sensibilidad a una probabilidad: hallar el punto de cambio | Comparar los escenarios altos por separado no incorpora la penalización de A en el estado bajo. | V_A − V_B = 55p − 26; p* = 26/55. A 0,40, la diferencia es −4 y gana B; a 0,50, es 1,5 y gana A. A gana estrictamente sobre el umbral y empata en él. |
| `nivel-servicio` · Capacidad con un requisito explícito de servicio | La demanda media es 59, pero cubrir hasta 59 solo atiende el escenario de 40, con 20 % de probabilidad. | P(D ≤ 80) = 1 ≥ 0,90; C* = 80. Con 79 o menos el escenario alto no cabe y se incumple; con 80 caben los tres escenarios. No se requiere cubrir millones de casos independientes: basta evaluar los estados definidos. |
| `mezcla-correlacion` · Diversificación: no elimines la covarianza | No se pueden sumar solo varianzas salvo que la covarianza sea cero. Tampoco se ponderan varianzas linealmente. | V(1/2) = 7; w* = 12/19; V(w*) = 108/19. La derivada se anula en 96 dividido por 152; el coeficiente cuadrático es positivo y la proporción es factible. La varianza cercana a 5,68 mejora ambos extremos y el reparto a mitades. |
| `reserva-recurso` · Reserva y acción posterior: evaluar el faltante por estado | Con una reserva, el faltante promedio no es 0,1: falta una cuadrilla en el estado de demanda dos, que ocurre el 30 % de las veces. | C(0) = 8,8; C(1) = 5,4; C(2) = 6. La primera reserva evita compra tardía cuando la demanda es al menos uno: ahorro esperado 6,4, mayor que su costo 3. La segunda solo ayuda cuando la demanda es dos: ahorro 2,4, menor que su costo 3. Se reserva una, pero por ahorro esperado, no por redondeo. |

### IN3221 · Teoría de Juegos y Estrategia

| ID y título | Error que hay que detectar | Resultado y control |
|---|---|---|
| `entrada-amenaza` · Entrada a un mercado: separar una amenaza de un compromiso | El anuncio no cambia los pagos. Para ser creíble, tendría que convenir seguirlo precisamente después de observar la entrada. | (uₑ,uᵢ) = (2,3). Fuera y amenaza de competir es un Nash en forma estratégica, porque no se llega al nodo de la establecida. No es perfecto en subjuegos: allí cambiar de competir a acomodar aumenta su pago de cero a tres. |
| `repetido-finito` · Última ronda conocida: no supongas castigos futuros | En la última ronda no se puede prometer cooperación tras buen comportamiento: desviarse da más incluso si el rival coopera. | (u₁,u₂) = (2,2). En cada posible historia las dos unidades se desvían en la última ronda. Ello deja el mismo pago futuro sin importar la acción inicial, por lo que también se desvían al inicio. |
| `repetido-infinito` · Disciplina de largo plazo: umbral de paciencia | No compares 3 con 5 ignorando el futuro. Tampoco hagas depender el castigo de una acción no observable. | V_C ≥ V_D ⇔ 3 ≥ 5 − 4δ ⇔ δ ≥ 1/2. Si delta es un medio, ambos valores son seis; con 0,4, cooperar vale cinco y desviarse vale aproximadamente 5,67. En castigo, cada unidad obtiene uno al desviarse frente a cero si coopera, y la fase futura no cambia. |
| `segundo-precio` · Subasta de segundo precio: separar cuánto ofreces de cuánto pagas | Confundir segundo precio con primer precio lleva a sombrear indebidamente. Sobreofertar puede ganar pagando más de lo que vale el lote. | 80 − 75 = 5; 80 − 85 = −5. Con una rival de 62, ofertas de 70, 80 y 90 ganan y pagan 62. Con una rival igual a 80, ganar o perder da cero. Así, ofertar 80 nunca es peor que desviar y a veces es mejor. |
| `senales-costosas` · Señalización: una certificación distingue tipos solo si imitar no conviene | Evaluar solo la ganancia bruta de 40 omite que ambos enfrentan costos distintos. Además, el precio se deduce de las creencias, no se impone arbitrariamente. | 100 − 15 = 85 > 60; 100 − 50 = 50 < 60. Las señales ocurren con probabilidades 0,4 y 0,6, ambas positivas; por ello los dos precios se deducen de Bayes sobre el camino de equilibrio. Los compradores pagan 100 y 60 y ningún tipo quiere cambiar su decisión. |
| `cournot-asimetrico` · Cantidades simultáneas: no confundas óptimo conjunto con Nash | La recomendación conjunta no comprueba desviaciones unilaterales. Tampoco hay motivo para repartir por mitades con costos marginales distintos. | (q₁,q₂) = (30,20); p = 50; (π₁,π₂) = (900,400). Cada función de ganancia con precio positivo tiene curvatura estrictamente negativa en la cantidad propia. Las dos cantidades satisfacen las condiciones y generan ganancias positivas; cualquier desviación que lleve el precio a cero da ganancia no positiva. |

### IN3242 · Estadística

| ID y título | Error que hay que detectar | Resultado y control |
|---|---|---|
| `wilson-cero` · Intervalo binomial: cero defectos observados | Sustituir cero en el error estándar de Wald produce un intervalo de ancho cero: eso no representa lo que se ignora sobre la población. | IC₉₅ = [0; z²/(n + z²)] ≈ [0; 0,1332]. El extremo superior positivo deja el estadístico de puntuación exactamente en su valor crítico. Aun con una tasa de defecto de 5 %, observar cero defectos en 25 artículos tiene probabilidad superior a 27 %. |
| `recta-residuos` · Regresión lineal: no forzar el paso por el origen | Dividir cada tiempo por su voltaje o fijar el intercepto en cero resuelve un problema de ajuste distinto. | ŷ = 0,5 + 1,4x; ŷ(3,5) = 5,4. La recta pasa por el centro (2,5 voltios, 4 segundos). Los residuos 0,1; −0,3; 0,3; −0,1 segundos tienen suma cero y producto escalar cero con la columna de voltajes. |
| `anova-capacidad` · ANOVA: variación entre máquinas y dentro de cada una | La variación total no es el denominador de F. Rechazar la igualdad global no identifica todas las parejas diferentes. | 12 > 5,143. La suma de cuadrados directa alrededor de la media global es 30, igual a 24 más 6; sus 8 grados de libertad se separan en 2 y 6. Para identificar parejas haría falta un análisis posterior ajustado por multiplicidad. |
| `chi-cuadrado-turno` · Tabla de contingencia: asociación no es causalidad | Una asociación puede reflejar mezcla de productos u otros factores. La tabla no demuestra que el turno provoque defectos. | χ² = 2[(7,5²/22,5) + (7,5²/77,5)] ≈ 6,452 > 3,841. Los esperados 22,5 y 77,5 por fila reproducen los marginales. Se rechaza independencia al 5 % bajo el diseño descrito; las tasas observadas son 30 % y 15 %, pero no se atribuye causalidad. |
| `capacidad-descentrada` · Capacidad de proceso: dispersión frente a centrado | Confundir tolerancias del producto con límites de control o ignorar el desplazamiento de la media arroja una lectura demasiado optimista. | Cₚₖ = min{(10,6 − 10,3)/(3 · 0,1); (10,3 − 9,4)/(3 · 0,1)} = 1. El centro de especificaciones es 10 mm. La media está 0,3 mm más arriba. El límite superior queda a tres desviaciones y el inferior a nueve; el índice no certifica por sí solo aceptación contractual. |
| `ponderacion-estratos` · Muestreo estratificado: no confundir la muestra con la planta | La proporción agrupada representa el reparto 50/50 de la muestra. Los pesos no se aplican linealmente a las varianzas. | EE ≈ √[0,8² · 0,1(0,9)/100 + 0,2² · 0,3(0,7)/100] ≈ 0,0257. En mil artículos hipotéticos repartidos como la producción, se proyectan 80 defectos de 800 en A y 60 de 200 en B; son 140 de mil. El error estándar es inferior al calculado para cada línea por separado. |

### IN3301 · Evaluación de Proyectos

| ID y título | Error que hay que detectar | Resultado y control |
|---|---|---|
| `flujo-oportunidad` · Flujo incremental: rescatar lo que se deja de ganar | Un recurso propio no es necesariamente gratuito y haber gastado antes no obliga a ejecutar para recuperar ese gasto. | VAN = −65 + 24/1,10 + 24/1,10² + 24/1,10³ ≈ −5,32. Valorar la alternativa de vender por separado da 25 millones hoy. Ejecutar antes de restar esa venta posible vale 19,68 millones; la diferencia confirma la conclusión de no ejecutar con estos supuestos. |
| `capital-residual` · Capital de trabajo: recuperar la caja al cerrar el proyecto | Omitir ambos movimientos distorsiona el costo de tener fondos inmovilizados; una entrada terminal vale menos que la misma cifra hoy. | VAN = −112 + 45/1,10 + 45/1,10² + 77/1,10³ ≈ 23,95. El componente de capital de trabajo aporta por sí solo menos 2,98 millones de valor presente: se retiran 12 al inicio y vuelven con tres años de descuento. La venta terminal aporta cerca de 15,03 millones, no 20. |
| `cae-reposicion` · Vidas distintas: comparar costo anual equivalente | Comparar los valores actuales de ciclos aislados favorece indebidamente al equipo que presta servicio durante menos años. | CAE_A ≈ 67,62; CAE_B ≈ 56,32. En cuatro años, A requiere compras en los años cero y dos, mientras B se compra una vez. Valorar ambos cronogramas a cuatro años, con cuatro costos anuales, también favorece B. |
| `real-nominal` · Inflación: flujos y tasa deben hablar el mismo idioma | Sumar 5 % y 4 % omite el término cruzado. Descontar flujos reales con la tasa nominal aplica una penalización que corresponde a otra unidad de medida. | VAN = −100 + Σₜ₌₁⁴ 36/(1,05)ᵗ ≈ 27,65. Calcular los cuatro flujos nominales y descontarlos a 9,2 % da el mismo VAN antes del redondeo, no solo una decisión del mismo signo. |
| `tir-raices` · TIR múltiple: inspeccionar todo el flujo | Elegir solo la raíz que entrega una hoja de cálculo puede invertir la decisión. Las dos tasas no deben promediarse como regla de inversión. | i ∈ {10 %; 20 %}; VAN(15 %) ≈ +0,19. Sustituye 10 % y 20 % y verifica que en ambos casos el VAN sea cero. Resta el costo de cierre sin truncar decimales: a 15 %, el signo positivo apoya aceptar si los supuestos se cumplen; la decisión es sensible. |
| `privado-social` · Evaluación privada y social: evitar duplicar transferencias | Restar dos veces el impuesto distorsiona el flujo privado. En el social, sumar la recaudación y también el flujo privado anterior al impuesto duplicaría esa misma transferencia. | VAN_priv ≈ −12,96; VAN_soc ≈ +16,88. El VAN social menos el privado equivale al valor presente de 12 millones por año durante tres años, aproximadamente 29,84 millones. La diferencia no identifica una tasa ni un subsidio aplicable a un proyecto real. |

## Cambios de software y verificación reproducible

| Archivo | Cambio |
|---|---|
| `industrial.js` | Añade 36 casos, conserva los 22 previos y cambia el listado de botones por un selector con navegación anterior/siguiente. |
| `sw.js` | Versiona la caché de desarrollo. |
| `audit-industrial.cjs` | Verifica sintaxis y estructura, conteo por ramo, fórmulas/lecturas y huella de los 22 casos previos; recalcula sus soluciones. |
| `audit-browser.py` | Recorre cada tarjeta y cada botón de lectura. Verifica foco, borradores, ancho móvil, comparación del texto leído y recarga sin conexión. |
| Archivos `audit-*.cjs` adicionales | Recalculan los nuevos resultados, con semillas deterministas o comprobaciones exactas según el caso. |

1. Descargar o clonar **esta rama**, no `main`. Ejecutar `node audit-industrial.cjs`; luego ejecutar `node audit-ampliacion.cjs` y `node audit-estad-proy.cjs`. La app no requiere instalar paquetes para abrirse.
2. Servir la raíz por HTTP local (por ejemplo, `python -m http.server 8000`), abrir `/?ruta=industrial` o usar **Menú → Ingeniería Civil Industrial**. No abrir `index.html` aislado: carga `industrial.js`.
3. Repetir la prueba automatizada con Python y Playwright: `CHROMIUM_PATH=/ruta/a/chromium python audit-browser.py`. Usa un servidor local de prueba propio y no publica en internet.
4. Contrastar enunciados y soluciones en `industrial.js` usando los ID de la matriz. Pide a los revisores que devuelvan hallazgos sin iniciar sesión ni cambiar ramas.

### Resultado de las pruebas

- Node.js: 58 casos con cálculo, comprobación lógica o contraejemplo; 124 expresiones con lectura asociada. Se verificó la huella de los 22 casos anteriores.
- Chromium: 58 casos y 124 lecturas en cada una de tres anchuras (320, 390 y 1280 px), navegación por tema y ejercicio, enfoque, borradores dentro de la sesión, interfaz sin desbordamiento y recarga sin red. Se comprobó el texto exacto entregado al motor simulado.
- Conservación: `index.html`, el manifiesto y el icono no cambian en esta entrega de la rama. No se cambió la configuración de GitHub Pages.

## Limitaciones y pendientes antes de publicar

- **Pendiente por solicitud del dueño:** comprobar en Safari de un iPhone real la voz, la pronunciación, pausas, controles del sistema y, si se usa, la versión instalada en pantalla de inicio. La prueba de Chromium sustituye el motor de voz para confirmar que el texto exacto y la configuración `es-CL` llegan a la síntesis; no prueba que el audio se oiga ni cómo suena.
- Se verificaron las fichas públicas y fuentes técnicas; no se afirma haber cotejado controles privados ni el detalle completo de cada programa local. El PDF enlazado del programa de IN3171 ya estaba inaccesible en la revisión anterior.
- Las pautas sirven para autoevaluación lógica; no reemplazan una revisión docente. La cobertura no equivale a toda la carrera.
- La rama de desarrollo está en el repositorio público ya existente; esta entrega no crea un sitio de prueba en internet ni despliega GitHub Pages.
- La publicación y cualquier cambio a `main` quedan detenidos hasta aprobación expresa de John.

## Texto para solicitar una auditoría a ChatGPT o Claude

> Lee este informe y revisa la rama `desarrollo/industrial-auditoria` de `john-alveal/Ingenier-a-estudio-2027`. Resuelve los ejercicios desde el enunciado antes de leer la solución; contrasta supuestos, notación, redondeos y lecturas en castellano. Revisa los límites de las fuentes y las pruebas. Devuelve hallazgos con ID de caso o archivo, gravedad y corrección sugerida. Si no puedes abrir un archivo o ejecutar una prueba, indícalo. No hagas commits, no fusiones ni publiques. Deja pendiente la prueba de voz en Safari del iPhone.
