# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Implementado

- `POST /partidos`: carga un partido con su resultado y responde `201` con el `id` generado. Equipo inexistente → `400 EQUIPO_INEXISTENTE`; goles o fecha inválidos → `400 PARTIDO_INVALIDO`.
- `GET /equipos/{id}/partidos`: partidos del equipo (local o visitante, incluidos los sin jugar), ordenados por fecha. Equipo inexistente → `404 EQUIPO_INEXISTENTE`.
- Probar: `npm run dev` y `curl.exe http://localhost:3000/equipos/river/partidos`. Tests: `npm test` y `npm run e2e`.
- Spec: `specs/resultados-partidos/`.
