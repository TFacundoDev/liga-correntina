import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

describe('POST /partidos', () => {
  it('CA-1 carga un partido nuevo y responde 201 con id 13', async () => {
    const partido = { fecha: 4, local: 'curupay', visitante: 'alvear', golesLocal: 2, golesVisitante: 0 }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(201)
    expect(res.body).toEqual({ id: 13, ...partido })
  })

  it('CA-2 rechaza un equipo inexistente con 400 EQUIPO_INEXISTENTE', async () => {
    const partido = { fecha: 4, local: 'san-martin', visitante: 'river', golesLocal: 1, golesVisitante: 1 }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(400)
    expect(res.body.codigo).toBe('EQUIPO_INEXISTENTE')
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-3 devuelve los partidos de river ordenados por fecha, incluido el sin jugar', async () => {
    const res = await request(app).get('/equipos/river/partidos')

    expect(res.status).toBe(200)
    expect(res.body.map((partido: { id: number }) => partido.id)).toEqual([1, 5, 10])
    expect(res.body[2]).toMatchObject({ golesLocal: null, golesVisitante: null })
  })

  it('CA-4 responde 404 EQUIPO_INEXISTENTE si el equipo no existe', async () => {
    const res = await request(app).get('/equipos/san-martin/partidos')

    expect(res.status).toBe(404)
    expect(res.body.codigo).toBe('EQUIPO_INEXISTENTE')
  })
})
