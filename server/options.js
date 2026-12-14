// Command-line options shared by index.js and manage-db.js.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export function option(name, fallback) {
  const index = process.argv.indexOf(`--${name}`)
  return index === -1 ? fallback : process.argv[index + 1]
}

// The database file: --db some.sqlite, or server/data/relik.sqlite.
export const file = option('db', fileURLToPath(new URL('./data/relik.sqlite', import.meta.url)))

// The JSON file of the first version of RELIK, looked for next to the database.
export const oldFile = join(dirname(file), 'db.json')
