# Cargar resultados y ver los partidos de un equipo

**Módulo:** node
**Estado:** implementada

## Problema
La API solo lista equipos. Falta cargar el resultado de un partido y consultar los partidos de un equipo.

## Decisiones
- `POST /partidos` crea un partido nuevo con su resultado. El `id` lo genera la API (mayor + 1); si viene en el body se ignora. Responde `201` con el partido creado.
- `local` o `visitante` inexistente → `400` `{ error, codigo: "EQUIPO_INEXISTENTE" }`.
- Goles faltantes, negativos o no enteros, `fecha` inválida o local igual a visitante → `400` `{ error, codigo: "PARTIDO_INVALIDO" }`.
- `GET /equipos/{id}/partidos` devuelve los partidos donde el equipo es local o visitante, incluidos los sin jugar (goles `null`), ordenados por fecha.
- Equipo inexistente en el GET → `404` `{ error, codigo: "EQUIPO_INEXISTENTE" }`.
- Supuesto: la validación de goles y fecha (`PARTIDO_INVALIDO`) se implementa, pero no tiene criterio propio por el límite de 4 criterios.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | organizador de la liga | cargar el resultado de un partido | que quede registrado en el torneo |
| HU-2 | hincha | ver los partidos de mi equipo | seguir su campaña |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | los 12 partidos iniciales | hago `POST /partidos` con fecha 4, `curupay` 2 - `alvear` 0 | responde `201` con el partido y `id` 13 |
| CA-2 | HU-1 | que `san-martin` no es un equipo de la liga | hago `POST /partidos` con local `san-martin` | responde `400` con `codigo` `EQUIPO_INEXISTENTE` |
| CA-3 | HU-2 | los partidos iniciales | hago `GET /equipos/river/partidos` | responde `200` con los partidos 1, 5 y 10 en ese orden; el 10 con goles `null` |
| CA-4 | HU-2 | que `san-martin` no existe | hago `GET /equipos/san-martin/partidos` | responde `404` con `codigo` `EQUIPO_INEXISTENTE` |

## Fuera de alcance
- Partidos duplicados (mismo cruce y fecha).
- Editar o borrar partidos.
- Persistencia: los datos viven en memoria y se reinician con el servidor.
