import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import app from './app.js'

let server: Server
let baseUrl: string

beforeAll(async () => {
  await new Promise<void>((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const address = server.address() as AddressInfo
      baseUrl = `http://127.0.0.1:${address.port}`
      resolve()
    })
  })
})

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve())
  })
})

describe('API boundaries', () => {
  it('returns service health with baseline security headers', async () => {
    const response = await fetch(`${baseUrl}/api/health`)

    expect(response.status).toBe(200)
    expect(response.headers.get('x-content-type-options')).toBe('nosniff')
    expect(response.headers.get('x-frame-options')).toBe('DENY')
    await expect(response.json()).resolves.toEqual({
      ok: true,
      service: 'brain-builder-api',
      version: 1,
    })
  })

  it('does not expose reviewed answer indexes', async () => {
    const response = await fetch(`${baseUrl}/api/questions/district/logic?band=middle`)
    const questions = await response.json() as Array<Record<string, unknown>>

    expect(response.status).toBe(200)
    expect(questions).toHaveLength(8)
    expect(questions.every((question) => !('correct' in question))).toBe(true)
  })

  it('rejects malformed profile updates', async () => {
    const response = await fetch(`${baseUrl}/api/profile/demo`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ xp: -1 }),
    })
    const body = await response.json() as { error: string }

    expect(response.status).toBe(400)
    expect(body.error).toBe('Invalid request.')
  })
})
