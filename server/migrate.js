// Versioned database migrations.
// Each file in server/migrations (001_init.sql, 002_..., in order) runs once.
// The schema_migrations table remembers which ones this database already has.
import { readdirSync, readFileSync } from 'node:fs'

const migrationsDir = new URL('./migrations/', import.meta.url)

function migrationFiles() {
  return readdirSync(migrationsDir)
    .filter((file) => /^\d+_.+\.sql$/.test(file))
    .sort()
    .map((file) => ({ version: Number.parseInt(file, 10), name: file }))
}

// Applies the missing migrations and returns their file names.
export function migrate(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
    version    INTEGER PRIMARY KEY,
    name       TEXT NOT NULL,
    applied_at TEXT NOT NULL
  )`)

  const done = new Set(db.prepare('SELECT version FROM schema_migrations').pluck().all())
  const remember = db.prepare('INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)')
  const pending = migrationFiles().filter((file) => !done.has(file.version))

  for (const { version, name } of pending) {
    // All or nothing: if a statement fails, the whole file is undone.
    db.transaction(() => {
      db.exec(readFileSync(new URL(name, migrationsDir), 'utf8'))
      remember.run(version, name, new Date().toISOString())
    })()
  }
  return pending.map((file) => file.name)
}

// Empties the database completely (npm run db:reset and --fresh).
// Tables are dropped rather than the file deleted: Windows refuses to delete
// a file that a running server still has open. Children go before parents.
export function dropEverything(db) {
  db.transaction(() => {
    db.exec(`
      DROP TABLE IF EXISTS collection_items;
      DROP TABLE IF EXISTS sessions;
      DROP TABLE IF EXISTS users;
      DROP TABLE IF EXISTS objects;
      DROP TABLE IF EXISTS periods;
      DROP TABLE IF EXISTS categories;
      DROP TABLE IF EXISTS schema_migrations;
    `)
  })()
}
