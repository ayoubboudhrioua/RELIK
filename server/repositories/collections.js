// SQL for collection_items: the visitors' own objects.
// Every query asks for the user's id, so nobody can reach another collection.

const COLUMNS = `
  id, object_id AS objectId, name, maker, year, category, status, condition, story,
  is_sample AS isSample, created_at AS createdAt, updated_at AS updatedAt`

// SQLite has no booleans: 0 and 1 become false and true.
function toItem(row) {
  return row ? { ...row, isSample: row.isSample === 1 } : null
}

function toRow(userId, item) {
  return { ...item, userId, isSample: item.isSample ? 1 : 0 }
}

// Newest first. rowid grows with every insert, so it is the order in which
// items were added, even when two share the same millisecond.
export function listItems(db, userId) {
  return db
    .prepare(`SELECT ${COLUMNS} FROM collection_items WHERE user_id = ? ORDER BY rowid DESC`)
    .all(userId)
    .map(toItem)
}

export function findItem(db, userId, id) {
  return toItem(db.prepare(`SELECT ${COLUMNS} FROM collection_items WHERE user_id = ? AND id = ?`).get(userId, id))
}

// The user's copy of an archive object (the latest one if there are several).
export function findItemByObject(db, userId, objectId) {
  return toItem(
    db
      .prepare(
        `SELECT ${COLUMNS} FROM collection_items
         WHERE user_id = ? AND object_id = ?
         ORDER BY rowid DESC LIMIT 1`,
      )
      .get(userId, objectId),
  )
}

export function addItem(db, userId, item) {
  db.prepare(
    `INSERT INTO collection_items (id, user_id, object_id, name, maker, year, category, status,
                                   condition, story, is_sample, created_at, updated_at)
     VALUES (@id, @userId, @objectId, @name, @maker, @year, @category, @status,
             @condition, @story, @isSample, @createdAt, @updatedAt)`,
  ).run(toRow(userId, item))
}

// Adds a whole list that is already in display order (newest first).
export function addItems(db, userId, items) {
  db.transaction(() => {
    for (const item of [...items].reverse()) addItem(db, userId, item)
  })()
}

export function updateItem(db, userId, item) {
  db.prepare(
    `UPDATE collection_items
     SET name = @name, maker = @maker, year = @year, category = @category, status = @status,
         condition = @condition, story = @story, is_sample = @isSample, updated_at = @updatedAt
     WHERE user_id = @userId AND id = @id`,
  ).run(toRow(userId, item))
}

// Returns false when the user has no such item.
export function deleteItem(db, userId, id) {
  return db.prepare('DELETE FROM collection_items WHERE user_id = ? AND id = ?').run(userId, id).changes > 0
}

export function deleteItemsByObject(db, userId, objectId) {
  db.prepare('DELETE FROM collection_items WHERE user_id = ? AND object_id = ?').run(userId, objectId)
}
