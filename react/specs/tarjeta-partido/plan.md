# Plan: Tarjeta de resultado de un partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `react/src/components/TarjetaPartido.tsx` (nuevo).
- `react/src/App.tsx`: solo agregar el `map` que muestra las tarjetas (lo pide el README; es la única excepción a "un archivo de código").

## Enfoque
- `TarjetaPartido` recibe por props `partido` y `equipos` (2 props).
- Funciones puras en el mismo archivo: `obtenerNombre(equipos, id)`, `obtenerGanador(partido)` (devuelve id del ganador, `null` si empate) y `obtenerLeyenda(...)`.
- El componente arma el `aria-label`, muestra "Fecha N", los nombres (el ganador en `<strong>`), el marcador o "vs" y la leyenda.
- `App.tsx` recorre `partidos.json` y renderiza una tarjeta por partido con `key={partido.id}`.

## Estándares que aplican
- Componente máximo 40 líneas; cálculos en funciones `obtener...`.
- `<article>` con `aria-label` descriptivo; tests por rol (`getByRole('article', { name })`).
- `import type`, sin `any`, `key` estable (`id`).

## Riesgos y casos borde
- Goles `null` (partido sin jugar): no hay ganador ni marcador.
- Empate: ninguno en negrita.
