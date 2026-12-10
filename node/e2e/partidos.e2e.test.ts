import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: partidos con el servidor levantado', () => {
  it('HU-1 el organizador carga un resultado y queda registrado en el torneo', async () => {
    const partido = { fecha: 4, local: 'sportivo', visitante: 'mandiyu', golesLocal: 3, golesVisitante: 1 }

    const alta = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(partido),
    })
    const creado = await alta.json()
    const consulta = await fetch(`${url}/equipos/sportivo/partidos`)

    expect(alta.status).toBe(201)
    expect(await consulta.json()).toContainEqual(creado)
  })

  it('HU-2 el hincha ve los partidos de su equipo, jugados y por jugar', async () => {
    const res = await fetch(`${url}/equipos/boca-unidos/partidos`)
    const partidos = await res.json()

    expect(res.status).toBe(200)
    expect(partidos).toContainEqual({ id: 3, fecha: 1, local: 'boca-unidos', visitante: 'alvear', golesLocal: 3, golesVisitante: 0 })
    expect(partidos).toContainEqual({ id: 10, fecha: 3, local: 'boca-unidos', visitante: 'river', golesLocal: null, golesVisitante: null })
  })
})
