# Plan: Cargar resultados y ver los partidos de un equipo

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `node/src/app.ts` (lo indica el README del módulo).

## Enfoque
- `POST /partidos`: el handler llama a `validarPartido(body)`; si devuelve error, responde 400 con `{ error, codigo }`; si no, arma el partido con `id` = mayor + 1, lo agrega a `fixture` y responde 201.
- `GET /equipos/:id/partidos`: si el equipo no existe, 404; si existe, filtra `fixture` por local o visitante y ordena por fecha.
- Lógica fuera de los handlers: `validarPartido`, `existeEquipo`, `siguienteId` y `partidosDeEquipo`.

## Estándares que aplican
- Handler máximo 10 líneas; la validación va en `validarPartido` (prefijo `validar`).
- Error `{ error, codigo }` con códigos en `UPPER_SNAKE_CASE` como constantes.
- Función máximo 20 líneas, anidamiento máximo 2, archivo máximo 150 líneas. Sin `any`.

## Riesgos y casos borde
- Partidos sin jugar (goles `null`) deben aparecer en el GET.
- `fixture` es compartido: los tests no deben depender del orden (CA-1 usa Curupay y Alvear para no afectar a CA-3, que consulta River).
