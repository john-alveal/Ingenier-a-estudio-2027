# Ingeniería · Estudio 2026–2027: candidato de auditoría

- Rama: `desarrollo/industrial-auditoria`. No fusionada ni desplegada.
- Base: `ab057444c5007d20425fd8bc1fb9b71d0201a717`.
- [Malla oficial](https://pregrado.dii.uchile.cl/plan-de-estudios/malla-curricular/). Se verificaron las columnas de V y VI y las siete fichas enlazadas desde la pizarra.
- Cobertura inicial: ocho casos en Modelamiento y Optimización, dos en cada uno de los otros seis ramos y dos de razonamiento transversal. No pretende cubrir todos los resultados de aprendizaje, los requisitos administrativos ni todo el plan de carrera.
- Método didáctico: planteamiento, intento escrito, pista, método justificado, error, lectura íntegra de cada ecuación, verificación y transferencia. La pauta MA1101 de primer año aporta el enfoque de justificación y contraejemplo, no el temario de tercero.

| Semestre | Ramo | Ejercicios de esta entrega |
|---|---|---|
| V | IN3171 Modelamiento y Optimización | Programación lineal y optimización entera; dualidad, sensibilidad, condiciones binarias, ramificación, transporte y diagnóstico de modelos |
| V | IN3101 Taller de Liderazgo e Innovación Social | Piloto comparable y falta de respuesta |
| V | IN3141 Probabilidades | Bayes y conteo de Poisson |
| VI | IN3272 Decisiones Bajo Incertidumbre | Información perfecta y arrepentimiento máximo |
| VI | IN3221 Teoría de Juegos y Estrategia | Equilibrio puro y mixto |
| VI | IN3242 Estadística | Intervalo pareado y lectura del valor p |
| VI | IN3301 Evaluación de Proyectos | Valor actual neto y umbral |
| Transversal | Lógica | Contraejemplo, contrapositiva y cuantificadores |

## Ampliación de IN3171

La [ficha oficial de IN3171](https://pregrado.dii.uchile.cl/curso/modelamiento-y-optimizacion-2/) y la [malla de la FCFM](https://ingenieria.uchile.cl/carreras/4973/ingenieria-civil-industrial) confirman el ramo, su código y el semestre. El PDF con el programa enlazado no se pudo consultar. Los seis casos son de elaboración propia; no se atribuyen como ejercicios, contenidos obligatorios ni evaluaciones oficiales de Beauchef.

Los métodos se contrastaron con [Optimization Methods, MIT OpenCourseWare](https://ocw.mit.edu/courses/15-093j-optimization-methods-fall-2009/pages/lecture-notes/): geometría lineal (clase 2), dualidad (5–6), sensibilidad (7), redes (10–11) y optimización discreta y ramificación (12–13).

| Caso añadido | Señal que hay que detectar | Resultado de control |
|---|---|---|
| Dualidad | Un plan factible no es por sí solo un certificado | Ganancia máxima: 380/3 |
| Sensibilidad | No extrapolar el precio sombra fuera de su tramo | Pendiente 40/3 hasta cuatro horas adicionales; con cinco, 180 |
| Implicación binaria | No confundir «B exige A» con «A exige B» | Elegir A y B: 14 |
| Ramificación | Redondear la relajación puede violar restricciones | Tres lotes A y dos B: 23 |
| Transporte | Igualar los totales no garantiza los balances por destino | Envíos 6, 1, 0 y 5: costo 22 |
| Diagnóstico lineal | No confundir ausencia de planes con ausencia de una cota | Contradicción en el primero, familia factible creciente en el segundo |

## Revisión reproducible

1. Ejecutar `node audit-industrial.cjs`. Verifica estructura, sintaxis, independencia de los 22 casos y resultados por recálculo o contraejemplo.
2. Servir la raíz de esta rama por HTTP local y abrir `/?ruta=industrial`, o entrar por **Menú → Ingeniería Civil Industrial**. No abrir un HTML aislado: usa el archivo vecino `industrial.js`.
3. En **Probabilidades → Ejercicio 1**, comprobar que la tabla conserva ambas rutas y que cada lectura queda al lado de su ecuación. El resultado debe ser 62,5 %. Verificar que escribir una respuesta, cambiar de ejercicio y volver conserva el borrador dentro de la sesión.
4. Revisar en Safari del iPhone tanto el menú y la legibilidad como la voz en castellano. La disponibilidad de voces depende del navegador. La lectura escrita está siempre disponible en la resolución.
5. La prueba de navegador incluye los 22 ejercicios, 47 lecturas (texto y configuración, no calidad de audio), control de desbordamiento, recarga sin red y navegación. Se ejecutó con Chromium a 320, 390 y 1280 píxeles. Se puede repetir con Python y Playwright, usando una instalación de Chromium en `CHROMIUM_PATH` (archivo `audit-browser.py`). Safari real queda pendiente.
6. Antes de aprobar una publicación, revisar la comparación completa; no fusionar ni cambiar GitHub Pages durante la auditoría.

## Alcance técnico

La rama conserva el banco inicial y añade la ruta Industrial como vista opcional. El menú se organiza en una columna y se corrigen formatos del corrector existente y dos enunciados que dependían del ejercicio anterior. Las respuestas razonadas se comparan con una lista de cotejo; no se califican por coincidencia de palabras. Los borradores viven en la sesión y no salen del navegador.
