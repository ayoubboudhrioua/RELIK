// SQL for the sessions table.
// Only the SHA-256 of a token is stored: someone who reads the database
// cannot use it to sign in as a visitor.
import { createHash } from 'node:crypto'

export const SESSION_DAYS = 30
const DAY = 24 * 60 * 60 * 1000

export function hashToken(token) {
  return createHash('sha256').update(token).digest('hex')
}

export function createSession(db, token, userId, now = new Date()) {
  db.prepare(
    `INSERT INTO sessions (token_hash, user_id, created_at, expires_at)
     VALUES (@tokenHash, @userId, @createdAt, @expiresAt)`,
  ).run({
    tokenHash: hashToken(token),
    userId,
    createdAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + SESSION_DAYS * DAY).toISOString(),
  })
}

// The signed-in user for this token, or null if it is unknown or has expired.
export function findUserByToken(db, token, now = new Date()) {
  const user = db
    .prepare(
      `SELECT users.id, users.email, users.name
       FROM sessions JOIN users ON users.id = sessions.user_id
       WHERE sessions.token_hash = ? AND sessions.expires_at > ?`,
    )
    .get(hashToken(token), now.toISOString())
  return user ?? null
}

export function deleteSession(db, token) {
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(token))
}

// Returns how many were deleted.
export function deleteExpiredSessions(db, now = new Date()) {
  return db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(now.toISOString()).changes
}
