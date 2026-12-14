// The SQLite database (better-sqlite3): one file, server/data/relik.sqlite.
// The tables are in server/migrations, the queries in server/repositories.
import Database from 'better-sqlite3'
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { dropEverything, migrate } from './migrate.js'
import { seedArchive } from './seed.js'
import { ensureDemoAccount } from './demo.js'
import { deleteExpiredSessions } from './repositories/sessions.js'
import { importUsers, markImported, readOldDatabase } from './import-json.js'

function open(file) {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true })
  const db = new Database(file)
  try {
    db.pragma('journal_mode = WAL') // reading never waits for writing
    db.pragma('foreign_keys = ON') // SQLite leaves them off by default
  } catch (error) {
    db.close()
    if (error.code === 'SQLITE_NOTADB') throw new Error(`${file} is not an SQLite database.`, { cause: error })
    throw error
  }
  return db
}

// Opens the database, ready to use: tables created, archive and demo account filled in.
// - file: where to keep the data. Without a file (tests), it only lives in memory.
// - fresh: start from an empty database.
// - importFrom: the JSON file of the first version of RELIK, imported once if it exists.
export function createDb({ file = ':memory:', fresh = false, importFrom = null } = {}) {
  const db = open(file)
  try {
    if (fresh) dropEverything(db)
    migrate(db)

    const old = importFrom ? readOldDatabase(importFrom) : null
    // One transaction: the database is either completely filled in or left untouched.
    db.transaction(() => {
      seedArchive(db)
      if (old) importUsers(db, old)
      ensureDemoAccount(db)
      deleteExpiredSessions(db)
    })()
    if (old) markImported(importFrom)
  } catch (error) {
    db.close()
    throw error
  }
  return db
}
