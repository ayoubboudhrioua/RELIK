// SQL for the users table.

// Returns the user, or null.
export function findUserByEmail(db, email) {
  const user = db.prepare('SELECT id, email, name, password_hash AS passwordHash FROM users WHERE email = ?').get(email)
  return user ?? null
}

// Returns the new user, or null when the email already has an account.
// The UNIQUE constraint decides, so two people registering the same email
// at the same moment can never both succeed.
export function createUser(db, { name, email, passwordHash }) {
  const user = db
    .prepare(
      `INSERT INTO users (email, name, password_hash, created_at)
       VALUES (@email, @name, @passwordHash, @createdAt)
       ON CONFLICT (email) DO NOTHING
       RETURNING id, email, name, password_hash AS passwordHash`,
    )
    .get({ email, name, passwordHash, createdAt: new Date().toISOString() })
  return user ?? null
}
