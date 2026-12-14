// The ready-made account visitors can try straight away.
// Same values as DEMO_ACCOUNT in src/services/auth.js.
import { hashPassword } from './passwords.js'
import { sampleItems } from './items.js'
import { createUser, findUserByEmail } from './repositories/users.js'
import { addItems } from './repositories/collections.js'

export const DEMO_ACCOUNT = {
  name: 'Demo visitor',
  email: 'demo@relik.example',
  password: 'relik-demo',
}

// Creates the demo account, with its sample collection, if the database does not have it yet.
// An existing account is left alone: objects removed by a visitor do not come back.
export function ensureDemoAccount(db) {
  if (findUserByEmail(db, DEMO_ACCOUNT.email)) return
  const user = createUser(db, {
    name: DEMO_ACCOUNT.name,
    email: DEMO_ACCOUNT.email,
    passwordHash: hashPassword(DEMO_ACCOUNT.password),
  })
  addItems(db, user.id, sampleItems(db))
}
