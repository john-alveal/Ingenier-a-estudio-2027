# Ingeniería · Estudio 2026–2027: candidato de auditoría

- Rama: `desarrollo/industrial-auditoria`. No fusionada ni desplegada.
- Base: `ab057444c5007d20425fd8bc1fb9b71d0201a717`.
- [Malla oficial](https://pregrado.dii.uchile.cl/plan-de-estudios/malla-curricular/). Se verificaron las columnas de V y VI y las siete fichas enlazadas desde la pizarra.
- Cobertura inicial: dos casos originales por ramo y dos de razonamiento transversal. No pretende cubrir todos los resultados de aprendizaje, los requisitos administrativos ni todo el plan de carrera.
- Método didáctico: planteamiento, intento escrito, pista, método justificado, error, lectura íntegra de cada ecuación, verificación y transferencia. La pauta MA1101 de primer año aporta el enfoque de justificación y contraejemplo, no el temario de tercero.

| Semestre | Ramo | Ejercicios de esta entrega |
|---|---|---|
| V | IN3171 Modelamiento y Optimización | Programación lineal y optimización entera |
| V | IN3101 Taller de Liderazgo e Innovación Social | Piloto comparable y falta de respuesta |
| V | IN3141 Probabilidades | Bayes y conteo de Poisson |
| VI | IN3272 Decisiones Bajo Incertidumbre | Información perfecta y arrepentimiento máximo |
| VI | IN3221 Teoría de Juegos y Estrategia | Equilibrio puro y mixto |
| VI | IN3242 Estadística | Intervalo pareado y lectura del valor p |
| VI | IN3301 Evaluación de Proyectos | Valor actual neto y umbral |
| Transversal | Lógica | Contraejemplo, contrapositiva y cuantificadores |

## Revisión reproducible

1. Ejecutar `node audit-industrial.cjs`. Verifica estructura, sintaxis, independencia de los 16 casos y resultados por recálculo o contraejemplo.
2. Servir la raíz de esta rama por HTTP local y abrir `/?ruta=industrial`, o entrar por **Menú → Ingeniería Civil Industrial**. No abrir un HTML aislado: usa el archivo vecino `industrial.js`.
3. En **Probabilidades → Ejercicio 1**, comprobar que la tabla conserva ambas rutas y que cada lectura queda al lado de su ecuación. El resultado debe ser 62,5 %. Verificar que escribir una respuesta, cambiar de ejercicio y volver conserva el borrador dentro de la sesión.
4. Revisar en Safari del iPhone tanto el menú y la legibilidad como la voz en castellano. La disponibilidad de voces depende del navegador. La lectura escrita está siempre disponible en la resolución.
5. La prueba de navegador incluye los 16 ejercicios, 30 lecturas (texto y configuración, no calidad de audio), control de desbordamiento, recarga sin red y navegación. Se ejecutó con Chromium a 320, 390 y 1280 píxeles. Se puede repetir con Python y Playwright, usando una instalación de Chromium en `CHROMIUM_PATH` (archivo `audit-browser.py`). Safari real queda pendiente.
6. Antes de aprobar una publicación, revisar la comparación completa; no fusionar ni cambiar GitHub Pages durante la auditoría.

## Alcance técnico

La rama conserva el banco inicial y añade la ruta Industrial como vista opcional. El menú se organiza en una columna y se corrigen formatos del corrector existente y dos enunciados que dependían del ejercicio anterior. Las respuestas razonadas se comparan con una lista de cotejo; no se califican por coincidencia de palabras. Los borradores viven en la sesión y no salen del navegador.
