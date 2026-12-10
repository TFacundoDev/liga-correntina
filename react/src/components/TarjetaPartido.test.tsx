import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Equipo, Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const equipos: Equipo[] = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River Plate' },
  { id: 'mandiyu', nombre: 'Deportivo Mandiyú' },
  { id: 'boca', nombre: 'Boca Juniors' },
]

const partidoJugado: Partido = { id: 1, fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }
const partidoEmpatado: Partido = { id: 2, fecha: 1, local: 'mandiyu', visitante: 'boca', golesLocal: 1, golesVisitante: 1 }
const partidoSinJugar: Partido = { id: 9, fecha: 3, local: 'camba-cua', visitante: 'mandiyu', golesLocal: null, golesVisitante: null }

describe('TarjetaPartido', () => {
  it('CA-1 muestra la tarjeta con el resultado y la fecha', () => {
    render(<TarjetaPartido partido={partidoJugado} equipos={equipos} />)

    const tarjeta = screen.getByRole('article', { name: 'Camba Cuá FC 2 - River Plate 1' })
    expect(tarjeta).toHaveTextContent('Fecha 1')
  })

  it('CA-2 marca al ganador en negrita y con la leyenda', () => {
    render(<TarjetaPartido partido={partidoJugado} equipos={equipos} />)

    expect(screen.getByText('Ganó Camba Cuá FC')).toBeInTheDocument()
    expect(screen.getByText('Camba Cuá FC', { selector: 'strong' })).toBeInTheDocument()
  })

  it('CA-3 en un empate muestra "Empate" y nadie en negrita', () => {
    const { container } = render(<TarjetaPartido partido={partidoEmpatado} equipos={equipos} />)

    expect(screen.getByText('Empate')).toBeInTheDocument()
    expect(container.querySelector('strong')).toBeNull()
  })

  it('CA-4 un partido sin jugar muestra "vs" y "Por jugar"', () => {
    render(<TarjetaPartido partido={partidoSinJugar} equipos={equipos} />)

    const tarjeta = screen.getByRole('article', { name: 'Camba Cuá FC vs Deportivo Mandiyú' })
    expect(tarjeta).toHaveTextContent('Por jugar')
  })
})
