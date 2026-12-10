# Tarjeta de resultado de un partido

**Módulo:** react
**Estado:** implementada

## Problema
La portada solo lista equipos. Falta ver cada partido en una tarjeta donde se note quién ganó.

## Decisiones
- Se muestran los 12 partidos de `partidos.json`, debajo de la lista de equipos, en el orden del archivo (ya viene por fecha).
- Se muestran los nombres de los equipos (de `equipos.json`), no los ids.
- Cada tarjeta es un `<article>` con `aria-label` del resultado (`Camba Cuá FC 2 - River Plate 1`) y muestra "Fecha N".
- Ganador: su nombre en negrita (`<strong>`) y la leyenda "Ganó <equipo>".
- Empate: ninguno en negrita, leyenda "Empate".
- Sin jugar (goles `null`): "vs" en lugar del marcador, leyenda "Por jugar"; `aria-label` `Camba Cuá FC vs Deportivo Mandiyú`.
- Archivos: `src/components/TarjetaPartido.tsx` (nuevo) y una línea en `src/App.tsx` para mostrarlo, como pide el README.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido del torneo en una tarjeta | seguir los resultados de la liga |
| HU-2 | hincha | que se note quién ganó cada partido | entender el resultado de un vistazo |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | el partido 1 (fecha 1, Camba Cuá FC 2 - River Plate 1) | se muestra su tarjeta | hay un `article` "Camba Cuá FC 2 - River Plate 1" con el texto "Fecha 1" |
| CA-2 | HU-2 | el partido 1 | se muestra su tarjeta | dice "Ganó Camba Cuá FC" y "Camba Cuá FC" está en negrita |
| CA-3 | HU-2 | el partido 2 (Deportivo Mandiyú 1 - Boca Juniors 1) | se muestra su tarjeta | dice "Empate" y no hay nombres en negrita |
| CA-4 | HU-1 | el partido 9 (Camba Cuá FC vs Deportivo Mandiyú, sin jugar) | se muestra su tarjeta | hay un `article` "Camba Cuá FC vs Deportivo Mandiyú" con el texto "Por jugar" |

## Fuera de alcance
- Filtros, agrupar por fecha y tabla de posiciones.
- Estilos elaborados (solo negrita para el ganador).
