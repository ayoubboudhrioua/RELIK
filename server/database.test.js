// The SQLite database: migrations, seeding, constraints, sessions and the import of db.json.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createDb } from './db.js'
import { migrate } from './migrate.js'
import { seedArchive } from './seed.js'
import { seed } from './seed-data.js'
import { createApp } from './app.js'
import { DEMO_ACCOUNT } from './demo.js'
import { itemFromObject } from './items.js'
import { checkPassword, hashPassword } from './passwords.js'
import { createUser, findUserByEmail } from './repositories/users.js'
import {
  SESSION_DAYS,
  createSession,
  deleteExpiredSessions,
  findUserByToken,
  hashToken,
} from './repositories/sessions.js'
import { findObject, listCategories, listObjects, listPeriodIds } from './repositories/objects.js'
import { addItem, listItems } from './repositories/collections.js'

const amine = { name: 'Amine', email: 'amine@example.com', passwordHash: 'salt:hash' }
const DAY = 24 * 60 * 60 * 1000

// Every database opened by a test is closed afterwards (Windows cannot delete open files).
let opened
let folder

function openDb(options) {
  const db = createDb(options)
  opened.push(db)
  return db
}

function count(db, table) {
  return db.prepare(`SELECT COUNT(*) FROM ${table}`).pluck().get()
}

beforeEach(() => {
  opened = []
  folder = mkdtempSync(join(tmpdir(), 'relik-'))
})

afterEach(() => {
  for (const db of opened) db.close()
  rmSync(folder, { recursive: true, force: true })
  vi.restoreAllMocks()
})

describe('migrations', () => {
  it('creates every table and remembers what was applied', () => {
    const db = openDb()
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name").pluck().all()
    expect(tables).toEqual([
      'categories',
      'collection_items',
      'objects',
      'periods',
      'schema_migrations',
      'sessions',
      'users',
    ])
    expect(db.prepare('SELECT version, name FROM schema_migrations').all()).toEqual([
      { version: 1, name: '001_init.sql' },
    ])
  })

  it('applies each migration only once', () => {
    expect(migrate(openDb())).toEqual([])
  })

  it('checks foreign keys and uses WAL on disk', () => {
    const db = openDb({ file: join(folder, 'relik.sqlite') })
    expect(db.pragma('foreign_keys', { simple: true })).toBe(1)
    expect(db.pragma('journal_mode', { simple: true })).toBe('wal')
    expect(db.pragma('foreign_key_check')).toEqual([])
  })

  it('refuses a file that is not a database, and leaves it alone', () => {
    const file = join(folder, 'notes.txt')
    const text = 'This is not a database. '.repeat(50)
    writeFileSync(file, text)
    expect(() => createDb({ file, fresh: true })).toThrow('is not an SQLite database')
    expect(readFileSync(file, 'utf8')).toBe(text)
  })
})

describe('seeding', () => {
  it('stores the archive exactly as in the seed file', () => {
    const db = openDb()
    expect(listCategories(db)).toEqual(seed.categories)
    expect(listPeriodIds(db)).toEqual(seed.periods.map((period) => period.id))
    for (const object of seed.objects) {
      const { period, ...stored } = findObject(db, object.id)
      expect(stored).toEqual(object)
      expect(period, object.id).toBeTruthy()
    }
  })

  it('adds nothing when it runs again', () => {
    const file = join(folder, 'relik.sqlite')
    const tables = ['categories', 'periods', 'objects', 'users', 'collection_items']
    const first = openDb({ file })
    const before = tables.map((table) => count(first, table))
    const second = openDb({ file })
    expect(tables.map((table) => count(second, table))).toEqual(before)
  })

  it('adds new objects and updates known ones, without losing saved items', () => {
    const db = openDb()
    const user = createUser(db, amine)
    addItem(db, user.id, itemFromObject(findObject(db, 'game-boy')))

    const total = listObjects(db).length
    const gameBoy = seed.objects.find((object) => object.id === 'game-boy')
    const added = { ...gameBoy, id: 'test-console', accession: 'RLK·1989·999', name: 'Test console' }
    const objects = [{ ...gameBoy, story: 'A corrected story.' }, added]
    seedArchive(db, { ...seed, objects })

    expect(listObjects(db)).toHaveLength(total + 1)
    expect(findObject(db, 'test-console').period).toBe('80s')
    expect(findObject(db, 'game-boy').story).toBe('A corrected story.')
    expect(listItems(db, user.id)[0].objectId).toBe('game-boy')
  })

  it('is all or nothing', () => {
    const db = openDb()
    const total = listObjects(db).length
    const [object] = seed.objects
    const good = { ...object, id: 'good', accession: 'RLK·1979·998' }
    const bad = { ...object, id: 'bad', accession: 'RLK·1979·999', category: 'Toys' }
    expect(() => seedArchive(db, { ...seed, objects: [good, bad] })).toThrow(/FOREIGN KEY/)
    expect(listObjects(db)).toHaveLength(total)
  })

  it('does not bring back samples the demo visitor removed', () => {
    const file = join(folder, 'relik.sqlite')
    const db = openDb({ file })
    const demo = findUserByEmail(db, DEMO_ACCOUNT.email)
    expect(listItems(db, demo.id).map((item) => item.objectId)).toEqual(
      seed.sampleCollection.map((entry) => entry.objectId),
    )
    db.prepare('DELETE FROM collection_items').run()
    expect(listItems(openDb({ file }), demo.id)).toEqual([])
  })
})

describe('constraints', () => {
  it('deletes the sessions and items of a deleted user, and nobody else’s', () => {
    const db = openDb()
    const samples = count(db, 'collection_items')
    const user = createUser(db, amine)
    createSession(db, 'token', user.id)
    addItem(db, user.id, itemFromObject(findObject(db, 'game-boy')))

    db.prepare('DELETE FROM users WHERE id = ?').run(user.id)
    expect(count(db, 'sessions')).toBe(0)
    expect(count(db, 'collection_items')).toBe(samples)
  })

  it('keeps a saved item when its archive object disappears', () => {
    const db = openDb()
    const user = createUser(db, amine)
    addItem(db, user.id, itemFromObject(findObject(db, 'game-boy')))
    db.prepare('DELETE FROM objects WHERE id = ?').run('game-boy')
    expect(listItems(db, user.id)[0]).toMatchObject({ name: 'Game Boy (DMG-01)', objectId: null })
  })

  it('refuses an unknown status', () => {
    const db = openDb()
    const user = createUser(db, amine)
    const item = itemFromObject(findObject(db, 'game-boy'), { status: 'Lost' })
    expect(() => addItem(db, user.id, item)).toThrow(/CHECK/)
  })

  it('never stores the same email twice, whatever the case', () => {
    const db = openDb()
    expect(createUser(db, amine)).toMatchObject({ email: 'amine@example.com' })
    expect(createUser(db, amine)).toBeNull()
    const insert = db.prepare("INSERT INTO users (email, name, password_hash, created_at) VALUES (?, 'x', 'x', 'x')")
    expect(() => insert.run('AMINE@example.com')).toThrow()
    expect(() => insert.run('Someone@example.com')).toThrow(/CHECK/)
  })

  it('lets two servers race for one email: one account, one 409', async () => {
    const file = join(folder, 'relik.sqlite')
    const servers = await Promise.all(
      [openDb({ file }), openDb({ file })].map(
        (db) =>
          new Promise((resolve) => {
            const server = createApp(db).listen(0, () => resolve(server))
          }),
      ),
    )
    const emails = ['Race@Example.com', 'race@example.com']
    const responses = await Promise.all(
      servers.map((server, i) =>
        fetch(`http://localhost:${server.address().port}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: 'Race', email: emails[i], password: 'cassette79' }),
        }),
      ),
    )
    servers.forEach((server) => server.close())
    expect(responses.map((response) => response.status).sort()).toEqual([201, 409])
    const loser = responses.find((response) => response.status === 409)
    expect(await loser.json()).toEqual({ error: 'emailTaken', fields: { email: 'emailTaken' } })
  })
})

describe('sessions', () => {
  it('stores a hash of the token, never the token', () => {
    const db = openDb()
    createSession(db, 'secret-token', createUser(db, amine).id)
    const [row] = db.prepare('SELECT * FROM sessions').all()
    expect(row.token_hash).toBe(hashToken('secret-token'))
    expect(JSON.stringify(row)).not.toContain('secret-token')
  })

  it(`expires after ${SESSION_DAYS} days`, () => {
    const db = openDb()
    const start = new Date('2026-01-01T00:00:00Z')
    createSession(db, 'token', createUser(db, amine).id, start)

    const lastMoment = new Date(start.getTime() + SESSION_DAYS * DAY - 1)
    const tooLate = new Date(start.getTime() + SESSION_DAYS * DAY)
    expect(findUserByToken(db, 'token', lastMoment)?.email).toBe(amine.email)
    expect(findUserByToken(db, 'token', tooLate)).toBeNull()
    expect(deleteExpiredSessions(db, lastMoment)).toBe(0)
    expect(deleteExpiredSessions(db, tooLate)).toBe(1)
  })

  it('cleans up expired sessions at start-up', () => {
    const file = join(folder, 'relik.sqlite')
    const db = openDb({ file })
    const user = createUser(db, amine)
    createSession(db, 'old', user.id, new Date('2020-01-01T00:00:00Z'))
    createSession(db, 'new', user.id)
    const restarted = openDb({ file })
    expect(count(restarted, 'sessions')).toBe(1)
    expect(findUserByToken(restarted, 'new')?.id).toBe(user.id)
  })
})

describe('a database on disk', () => {
  it('keeps accounts and items after a restart, until --fresh', () => {
    const file = join(folder, 'data', 'relik.sqlite')
    const first = createDb({ file })
    const user = createUser(first, amine)
    addItem(first, user.id, itemFromObject(findObject(first, 'game-boy')))
    first.close()

    const restarted = openDb({ file })
    expect(listItems(restarted, findUserByEmail(restarted, amine.email).id)).toHaveLength(1)

    const fresh = openDb({ file, fresh: true })
    expect(findUserByEmail(fresh, amine.email)).toBeNull()
    expect(findUserByEmail(fresh, DEMO_ACCOUNT.email)).not.toBeNull()
  })
})

describe('import of the old db.json', () => {
  const item = {
    id: '11111111-1111-4111-8111-111111111111',
    objectId: null,
    name: 'Minitel 1B',
    maker: '',
    year: 1982,
    category: 'Computing',
    status: 'Stored',
    condition: 'Écran fêlé',
    story: '',
    isSample: false,
    createdAt: '2026-11-01T10:00:00.000Z',
    updatedAt: '2026-11-02T10:00:00.000Z',
  }
  const second = { ...item, id: '22222222-2222-4222-8222-222222222222', name: 'Older', objectId: 'game-boy' }

  function writeOld(data) {
    const importFrom = join(folder, 'db.json')
    writeFileSync(importFrom, typeof data === 'string' ? data : JSON.stringify(data))
    return { file: join(folder, 'relik.sqlite'), importFrom }
  }

  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  it('brings over users, sessions and collections, then renames the file', () => {
    const options = writeOld({
      users: { [amine.email]: { ...amine, passwordHash: hashPassword('cassette79') } },
      sessions: { 'old-token': amine.email, orphan: 'nobody@example.com' },
      collections: { [amine.email]: [item, second] },
    })
    const db = openDb(options)
    const user = findUserByEmail(db, amine.email)
    expect(checkPassword('cassette79', user.passwordHash)).toBe(true)
    expect(findUserByToken(db, 'old-token')?.id).toBe(user.id)
    expect(findUserByToken(db, 'orphan')).toBeNull()
    expect(listItems(db, user.id)).toEqual([item, second])

    expect(existsSync(options.importFrom)).toBe(false)
    expect(existsSync(`${options.importFrom}.imported`)).toBe(true)
    expect(listItems(openDb(options), user.id)).toHaveLength(2)
  })

  it('repairs values the database would refuse, and skips damaged accounts', () => {
    const broken = { ...item, status: 'Lost', objectId: 'not-an-object', year: 'soon' }
    const db = openDb(
      writeOld({
        users: { [amine.email]: amine, 'no-password@example.com': { name: 'x' } },
        collections: { [amine.email]: [broken] },
      }),
    )
    const [imported] = listItems(db, findUserByEmail(db, amine.email).id)
    expect(imported).toMatchObject({ status: 'Stored', objectId: null, year: null })
    expect(findUserByEmail(db, 'no-password@example.com')).toBeNull()
  })

  it('gives an old demo account its samples if it was never opened', () => {
    const { email, name } = DEMO_ACCOUNT
    const db = openDb(writeOld({ users: { [email]: { name, email, passwordHash: 'salt:hash' } } }))
    expect(listItems(db, findUserByEmail(db, email).id)).toHaveLength(seed.sampleCollection.length)
  })

  it('never overwrites an account that already exists', () => {
    const options = writeOld({ users: { [amine.email]: { ...amine, name: 'From the old file' } } })
    createUser(openDb({ file: options.file }), amine)
    expect(findUserByEmail(openDb(options), amine.email).name).toBe('Amine')
  })

  it('leaves a broken file alone and starts anyway', () => {
    const options = writeOld('{broken')
    const db = openDb(options)
    expect(listObjects(db)).toHaveLength(seed.objects.length)
    expect(readFileSync(options.importFrom, 'utf8')).toBe('{broken')
  })
})
