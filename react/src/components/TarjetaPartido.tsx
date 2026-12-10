import type { Equipo, Partido } from '../types'

type Props = { partido: Partido; equipos: Equipo[] }

function obtenerNombre(equipos: Equipo[], id: string): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

function obtenerGanador(partido: Partido): string | null {
  if (partido.golesLocal === null || partido.golesVisitante === null) return null
  if (partido.golesLocal === partido.golesVisitante) return null
  return partido.golesLocal > partido.golesVisitante ? partido.local : partido.visitante
}

function obtenerLeyenda(partido: Partido, nombreGanador: string | null): string {
  if (partido.golesLocal === null) return 'Por jugar'
  return nombreGanador ? `Ganó ${nombreGanador}` : 'Empate'
}

function NombreEquipo({ nombre, esGanador }: { nombre: string; esGanador: boolean }) {
  return esGanador ? <strong>{nombre}</strong> : <span>{nombre}</span>
}

export function TarjetaPartido({ partido, equipos }: Props) {
  const local = obtenerNombre(equipos, partido.local)
  const visitante = obtenerNombre(equipos, partido.visitante)
  const ganador = obtenerGanador(partido)
  const nombreGanador = ganador ? obtenerNombre(equipos, ganador) : null
  const hayResultado = partido.golesLocal !== null
  const marcador = hayResultado ? `${partido.golesLocal} - ${partido.golesVisitante}` : 'vs'
  const etiqueta = hayResultado
    ? `${local} ${partido.golesLocal} - ${visitante} ${partido.golesVisitante}`
    : `${local} vs ${visitante}`

  return (
    <article aria-label={etiqueta}>
      <p>Fecha {partido.fecha}</p>
      <p>
        <NombreEquipo nombre={local} esGanador={ganador === partido.local} /> {marcador}{' '}
        <NombreEquipo nombre={visitante} esGanador={ganador === partido.visitante} />
      </p>
      <p>{obtenerLeyenda(partido, nombreGanador)}</p>
    </article>
  )
}
