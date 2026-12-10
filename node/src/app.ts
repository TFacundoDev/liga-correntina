import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}

type ErrorApi = { error: string; codigo: string }

const EQUIPO_INEXISTENTE: ErrorApi = { error: 'El equipo no existe', codigo: 'EQUIPO_INEXISTENTE' }
const PARTIDO_INVALIDO: ErrorApi = { error: 'Los datos del partido son inválidos', codigo: 'PARTIDO_INVALIDO' }

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

function existeEquipo(id: unknown): boolean {
  return equipos.some((equipo) => equipo.id === id)
}

function esEnteroNoNegativo(valor: unknown): boolean {
  return Number.isInteger(valor) && (valor as number) >= 0
}

function validarPartido(body: Record<string, unknown>): ErrorApi | null {
  if (!existeEquipo(body.local) || !existeEquipo(body.visitante)) return EQUIPO_INEXISTENTE
  const hayGolesValidos = esEnteroNoNegativo(body.golesLocal) && esEnteroNoNegativo(body.golesVisitante)
  const esFechaValida = Number.isInteger(body.fecha) && (body.fecha as number) >= 1
  if (!hayGolesValidos || !esFechaValida || body.local === body.visitante) return PARTIDO_INVALIDO
  return null
}

function siguienteId(): number {
  return Math.max(0, ...fixture.map((partido) => partido.id)) + 1
}

function crearPartido(body: Record<string, unknown>): Partido {
  const { fecha, local, visitante, golesLocal, golesVisitante } = body as Omit<Partido, 'id'>
  const partido = { id: siguienteId(), fecha, local, visitante, golesLocal, golesVisitante }
  fixture.push(partido)
  return partido
}

function partidosDeEquipo(id: string): Partido[] {
  return fixture
    .filter((partido) => partido.local === id || partido.visitante === id)
    .sort((a, b) => a.fecha - b.fecha)
}

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.get('/equipos/:id/partidos', (req, res) => {
  if (!existeEquipo(req.params.id)) {
    res.status(404).json(EQUIPO_INEXISTENTE)
    return
  }
  res.json(partidosDeEquipo(req.params.id))
})

app.post('/partidos', (req, res) => {
  const body: Record<string, unknown> = req.body ?? {}
  const error = validarPartido(body)
  if (error) {
    res.status(400).json(error)
    return
  }
  res.status(201).json(crearPartido(body))
})
