# Revisión: Tarjeta de resultado de un partido (react)

- **HU-1** cumplida: la prueba E2E `HU-1 el hincha ve cada partido...` cuenta 12 `article` y revisa la tarjeta sin jugar. **HU-2** cumplida: la prueba E2E `HU-2 el hincha ve quién ganó...` revisa la leyenda y el `<strong>`. Ojo: `general.md` pide "E2E: uno solo por tarea" y `tasks.md` pide uno por historia (2). Es un conflicto entre la spec y el estándar que no se resolvió.
- **CA-1, CA-2, CA-3 y CA-4** tienen cada uno su test con el ID en el nombre. Tres observaciones: el nombre del test de CA-4 dice que muestra "vs", pero no lo verifica (solo lo cubre el `aria-label`). CA-2 no limita la búsqueda a su `article`. CA-3 no revisa el nombre de la tarjeta.
- **Conteo de tests:** el archivo tiene 4 unitarios y la carpeta `e2e/` tiene 2 E2E, pero se reportaron 5 y 3. Puede que los tests de `ListaEquipos` y de `inicio.spec.ts` existan en el repo y no se hayan subido, pero no lo pude comprobar. Faltan además los JSON y `ListaEquipos.tsx`, así que tampoco pude confirmar que haya 12 partidos ni que el partido 9 sea el que dice la spec.
- **T3** está marcada en `tasks.md`. Por la lectura no se puede saber si se marcó antes de los E2E; lo tomo como cierto porque así lo dijo la persona.
- **Tareas:** T1 a T5 están marcadas y coinciden con lo hecho (el README está actualizado y la spec dice `implementada`). Que T1 fallara primero (rojo) no se puede verificar.
- **Casos borde sin test:**
  - Que las tarjetas salgan en el orden del archivo y debajo de la lista de equipos.
  - Que gane el visitante.
  - Un id de equipo que no existe: `obtenerNombre` devuelve el id (`?? id`) y eso no está en la spec.
  - Que un solo gol sea `null`: `hayResultado` y `obtenerLeyenda` miran solo `golesLocal`, pero `obtenerGanador` mira los dos. Con `golesLocal` cargado y `golesVisitante` en `null`, la tarjeta mostraría "2 - null".
- **Código solo para que un test pase:** no encontré.
- **Fuera de alcance o del plan:**
  - El subcomponente `NombreEquipo` no figura en el plan.
  - El fallback `?? id` tampoco está en la spec.
  - Si `Partido` se agregó a `types.ts` en esta tarea, es un archivo fuera del plan; no lo puedo saber leyendo.

## Estándares

**Se cumple:**
- `TarjetaPartido.tsx` está en PascalCase y su test al lado. La E2E está en `e2e/partidos.spec.ts`.
- Las funciones de cálculo usan el prefijo `obtener` (`obtenerNombre`, `obtenerGanador`, `obtenerLeyenda`). Los booleanos son `esGanador` y `hayResultado`.
- El componente principal ocupa 22 líneas, menos que el límite de 40 del módulo. El archivo tiene 45 de 150. Ninguna función pasa los 3 parámetros y el anidamiento es menor a 2 niveles.
- Hay `<article>` con `aria-label` descriptivo, `import type` en el componente y en el test, ningún `any` y `key={partido.id}`.
- La lógica pura está fuera del componente. Recibe 2 props.

**No se cumple:**
- **Textos mágicos** (`general.md`): `'Por jugar'`, `'Empate'`, `'Ganó '`, `'vs'` (repetido en las líneas 30 y 33) y `'Fecha '` están escritos directo en el código, sin constantes con nombre.
- **Un componente por archivo** (`react.md`): `NombreEquipo` es un segundo componente dentro de `TarjetaPartido.tsx`, y además define el tipo de sus props en línea en vez de con un tipo con nombre.
- **Tests por rol** (`react.md`): CA-3 usa `container.querySelector('strong')` y CA-2 usa `getByText(..., { selector: 'strong' })`. Los dos buscan por etiqueta HTML, no por rol. Lo mismo pasa en la E2E de HU-2 con `locator('strong')`.
- **La lógica para saber si un partido "tiene resultado" está repetida y es inconsistente**: aparece en tres lugares (`obtenerGanador`, `obtenerLeyenda` y `hayResultado`) y no chequea siempre lo mismo. Habría que sacarla a una sola función, por ejemplo `obtenerHayResultado` o `esJugado`.
- **Cantidad de E2E**: hay 2 y `general.md` pide uno por tarea (ver arriba).

## Comentarios para la clase

- El revisor encontró un bug latente que no detectaron ni los tests ni la prueba a mano: si un partido tuviera un solo gol en `null`, la tarjeta mostraría "2 - null", porque tres funciones deciden de forma distinta si el partido tiene resultado. Es un buen ejemplo de para qué sirve revisar con contexto limpio.
- En el rojo, los tests fallaban primero por error de import (el componente no existía). Hubo que crear un esqueleto vacío para que fallaran por falta de funcionalidad, como pide la regla.
- Se repite la contradicción de Node: la skill pide un E2E por historia y `general.md` pide uno por tarea.
- Algunas observaciones del revisor vienen de no tener todo el repo (los tests ya existentes, `types.ts`). Conviene pasarle también los archivos que ya estaban.
