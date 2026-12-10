# Revisión: Cargar resultados y ver los partidos de un equipo (node)

- **Historias:** HU-1 cumplida (E2E `HU-1 el organizador carga un resultado...`: POST 201 y lo ve en el GET). HU-2 cumplida (E2E `HU-2 el hincha ve los partidos...`: jugado y sin jugar). Ojo: el E2E de HU-2 no verifica el orden por fecha.
- **Criterios:** CA-1 a CA-4 cumplidos, cada uno con su test en `tests/partidos.test.ts` (CA-1 a CA-4 en el nombre). El 201, el `id` 13, los 400/404 con `codigo` y el orden 1, 5, 10 con `null` están probados.
- **T3:** marcada. Según el contexto que se me pasó, la persona la dio antes de los E2E. Leyendo no se puede comprobar.
- **tasks.md:** T1 a T5 marcadas y coinciden con lo hecho (spec en `implementada`, README actualizado). Hay un choque: T4 pide un E2E por historia (2) y `general.md` y el README piden "uno solo por tarea, del caso principal". Se hicieron 2.
- **Casos borde sin test:** todo `PARTIDO_INVALIDO` (goles faltantes, negativos o no enteros, fecha inválida, local igual a visitante). La spec lo acepta como supuesto, pero es lógica sin ningún test. Tampoco hay test para `visitante` inexistente (CA-2 solo prueba `local`) ni para "el `id` del body se ignora".
- **Código solo para tests:** no encontré. Sí hay un `export` que sobra: `fixture` se exporta y nadie lo importa.
- **Fuera de alcance:** nada. No hay edición, borrado, duplicados ni persistencia.

## Estándares

**Cumple:**
- Handlers dentro del límite: `GET /equipos/:id/partidos` tiene 7 líneas y `POST /partidos` 9 (máximo 10).
- Todas las funciones tienen 10 líneas o menos, el anidamiento es de 1 nivel y `app.ts` tiene 78 líneas.
- La validación está en `validarPartido` (prefijo `validar`).
- El error sale como `{ error, codigo }`, con `EQUIPO_INEXISTENTE` y `PARTIDO_INVALIDO` como constantes en `UPPER_SNAKE_CASE`.
- Tipos en `PascalCase` (`Partido`, `ErrorApi`).
- No hay `any`: se usa `unknown` con casts `as number`. Se usa `_req` para el parámetro sin uso.
- Booleanos con prefijo: `hayGolesValidos`, `esFechaValida`, `esEnteroNoNegativo`.
- `app.ts` no llama a `listen`.
- Tests sin `if`/`for`, con estructura Dado/Cuando/Entonces y dentro del límite de líneas.

**No cumple o es dudoso:**
- **E2E:** hay 2 pruebas en `e2e/partidos.e2e.test.ts`, contra "uno solo por tarea" de `general.md` y el README. La causa es la instrucción de T4.
- **Número mágico:** `(body.fecha as number) >= 1` en `validarPartido`. La fecha mínima debería ser una constante con nombre (por ejemplo `FECHA_MINIMA`). Lo mismo, más leve, con `Math.max(0, ...)` en `siguienteId`.
- **Prefijo de booleanos:** `existeEquipo` devuelve boolean sin el prefijo `es`/`tiene`/`hay`. Viene así desde `plan.md`.
- **Abstracción "por si acaso":** `export const fixture` no tiene ningún uso externo.
- **Comentario:** el de la línea 22 de `app.ts` explica el *qué* y no el *por qué*. Es menor.
- **Arquitectura:** `node.md` pide los handlers en `<recurso>.routes.ts` y acá están en `app.ts`. Está justificado por el README y por la regla de un archivo de código por tarea, pero es una desviación del estándar del módulo.
- **README:** el bullet de `PARTIDO_INVALIDO` no menciona el caso local igual a visitante.
- **No verificable:** `src/data/*.json` no está entre los archivos recibidos, así que no pude comprobar que los datos sean inventados.

## Comentarios para la clase

- En el verde falló CA-3 porque CA-1 cargaba un partido de River y los tests comparten los datos en memoria. La regla de no cambiar un test para que pase obligó a frenar, corregir la spec (CA-1 pasó a Curupay - Alvear) y recién ahí ajustar el test.
- Hay una contradicción en el repo: la skill y la plantilla de tasks piden un E2E por historia, pero `general.md` y el README del módulo piden uno solo por tarea. Seguí la skill.
- El límite de 4 criterios dejó la validación de goles sin test. Para un proyecto real subiría ese límite o partiría la tarea en dos.
