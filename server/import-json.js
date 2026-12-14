// One-time import of db.json, the JSON file used by the first version of RELIK:
// {
//   users:       { "<email>": { name, email, passwordHash } },
//   sessions:    { "<token>": "<email>" },
//   collections: { "<email>": [ item, item, ... ] }
// }
import { randomUUID } from 'node:crypto'
import { existsSync, readFileSync, renameSync } from 'node:fs'
import { normaliseEmail } from './http.js'
import { DEMO_ACCOUNT } from './demo.js'
import { sampleItems, STATUSES } from './items.js'
import { createUser } from './repositories/users.js'
import { createSession } from './repositories/sessions.js'
import { addItems } from './repositories/collections.js'
import { findObject } from './repositories/objects.js'

// The content of the old file, or null if there is nothing to import.
export function readOldDatabase(file) {
  if (!existsSync(file)) return null
  try {
    const data = JSON.parse(readFileSync(file, 'utf8'))
    return { users: data.users ?? {}, sessions: data.sessions ?? {}, collections: data.collections ?? {} }
  } catch {
    console.warn(`[db] ${file} is not valid JSON: nothing imported, the file is left as it is.`)
    return null
  }
}

// An old item, made to fit the stricter rules of the database.
function cleanItem(db, item) {
  const now = new Date().toISOString()
  return {
    id: item.id ?? randomUUID(),
    objectId: findObject(db, item.objectId) ? item.objectId : null,
    name: String(item.name ?? ''),
    maker: String(item.maker ?? ''),
    year: Number.isInteger(item.year) ? item.year : null,
    category: String(item.category ?? 'Other electronics'),
    status: STATUSES.includes(item.status) ? item.status : 'Stored',
    condition: String(item.condition ?? ''),
    story: String(item.story ?? ''),
    isSample: Boolean(item.isSample),
    createdAt: item.createdAt ?? now,
    updatedAt: item.updatedAt ?? now,
  }
}

// Accounts that already exist in the database are skipped, never overwritten.
export function importUsers(db, old) {
  const ids = new Map()
  for (const [key, { name, passwordHash }] of Object.entries(old.users)) {
    const email = normaliseEmail(key)
    if (!passwordHash) continue // damaged entry: nobody could sign in with it
    const user = createUser(db, { name: String(name ?? ''), email, passwordHash })
    if (!user) continue
    ids.set(email, user.id)

    // The old server only filled the demo collection on its first visit.
    const items = old.collections[key]?.map((item) => cleanItem(db, item))
    addItems(db, user.id, items ?? (email === DEMO_ACCOUNT.email ? sampleItems(db) : []))
  }

  // Visitors stay signed in: their browser still has the token we now store hashed.
  for (const [token, key] of Object.entries(old.sessions)) {
    const userId = ids.get(normaliseEmail(key))
    if (userId) createSession(db, token, userId)
  }
}

// Renames db.json so it is not read again at the next start.
export function markImported(file) {
  try {
    renameSync(file, `${file}.imported`)
    console.log(`[db] Accounts and collections imported from ${file}, now renamed to db.json.imported.`)
  } catch (error) {
    // Harmless: at the next start, every account in it is already known and skipped.
    console.warn(`[db] ${file} was imported but could not be renamed (${error.code}).`)
  }
}
