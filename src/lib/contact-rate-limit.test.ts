import type { D1Database } from '@cloudflare/workers-types'
import { describe, expect, it } from 'vitest'
import { allowContactSubmission } from './contact-rate-limit'

type Statement = { sql: string; values: unknown[] }

function createMockDatabase() {
  const buckets = new Map<string, { hits: number; expiresAt: number }>()
  const db = {
    prepare(sql: string) {
      return {
        bind(...values: unknown[]) {
          return { sql, values } satisfies Statement
        },
      }
    },
    async batch(statements: Statement[]) {
      return statements.map(({ sql, values }) => {
        if (sql.startsWith('DELETE')) {
          for (const [key, bucket] of buckets) {
            if (bucket.expiresAt <= Number(values[0])) buckets.delete(key)
          }
          return { meta: { changes: 0 } }
        }

        const key = `${String(values[0])}:${String(values[1])}`
        const current = buckets.get(key)
        const limit = Number(values[3])
        if (current && current.hits >= limit) return { meta: { changes: 0 } }
        buckets.set(key, {
          hits: (current?.hits ?? 0) + 1,
          expiresAt: Number(values[2]),
        })
        return { meta: { changes: 1 } }
      })
    },
  }
  return { db: db as unknown as D1Database, buckets }
}

describe('allowContactSubmission', () => {
  it('allows at most five submissions per IP per hour', async () => {
    const { db } = createMockDatabase()
    const now = 1_700_000_000_000
    for (let count = 0; count < 5; count += 1) {
      expect(await allowContactSubmission(db, 'test-secret', '203.0.113.10', `person${count}@example.com`, now)).toBe(true)
    }
    expect(await allowContactSubmission(db, 'test-secret', '203.0.113.10', 'sixth@example.com', now)).toBe(false)
  })

  it('allows at most two submissions per email per day, including across IPs', async () => {
    const { db } = createMockDatabase()
    const now = 1_700_000_000_000
    expect(await allowContactSubmission(db, 'test-secret', 'ip-one', 'person@example.com', now)).toBe(true)
    expect(await allowContactSubmission(db, 'test-secret', 'ip-two', 'person@example.com', now)).toBe(true)
    expect(await allowContactSubmission(db, 'test-secret', 'ip-three', 'person@example.com', now)).toBe(false)
  })

  it('caps the whole site at ten submissions per hour', async () => {
    const { db } = createMockDatabase()
    const now = 1_700_000_000_000
    for (let count = 0; count < 10; count += 1) {
      expect(await allowContactSubmission(db, 'test-secret', `ip-${count}`, `person${count}@example.com`, now)).toBe(true)
    }
    expect(await allowContactSubmission(db, 'test-secret', 'ip-next', 'next@example.com', now)).toBe(false)
  })

  it('stores HMAC-derived contact identifiers instead of raw addresses', async () => {
    const { db, buckets } = createMockDatabase()
    await allowContactSubmission(db, 'test-secret', '203.0.113.10', 'private@example.com', 1_700_000_000_000)
    expect([...buckets.keys()].join('\n')).not.toContain('private@example.com')
    expect([...buckets.keys()].join('\n')).not.toContain('203.0.113.10')
  })
})
