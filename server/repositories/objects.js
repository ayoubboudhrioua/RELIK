// SQL for the archive: objects, categories and periods.

// An object with its period (70s, 80s...), found from its year.
const SELECT_OBJECT = `
  SELECT objects.*, periods.id AS period
  FROM objects LEFT JOIN periods ON objects.year BETWEEN periods.from_year AND periods.to_year`

// A database row in the shape the API sends. altImage and hasFullLogbook
// are only present when the object has them.
function toObject(row) {
  return {
    id: row.id,
    accession: row.accession,
    name: row.name,
    maker: row.maker,
    year: row.year,
    yearLabel: row.year_label,
    category: row.category,
    image: row.image,
    ...(row.alt_image && { altImage: row.alt_image }),
    story: row.story,
    sampleCondition: row.sample_condition,
    ...(row.has_full_logbook && { hasFullLogbook: true }),
    period: row.period,
  }
}

export function listObjects(db) {
  return db.prepare(SELECT_OBJECT).all().map(toObject)
}

export function findObject(db, id) {
  if (typeof id !== 'string') return null
  const row = db.prepare(`${SELECT_OBJECT} WHERE objects.id = ?`).get(id)
  return row ? toObject(row) : null
}

export function listCategories(db) {
  return db.prepare('SELECT name FROM categories ORDER BY position').pluck().all()
}

export function listPeriodIds(db) {
  return db.prepare('SELECT id FROM periods ORDER BY position').pluck().all()
}

// ---- Seeding: add the row, or update it if it is already there ----

export function saveCategory(db, { name, position }) {
  db.prepare(
    `INSERT INTO categories (name, position) VALUES (@name, @position)
     ON CONFLICT (name) DO UPDATE SET position = excluded.position`,
  ).run({ name, position })
}

export function savePeriod(db, { id, label, from, to, position }) {
  db.prepare(
    `INSERT INTO periods (id, label, from_year, to_year, position)
     VALUES (@id, @label, @from, @to, @position)
     ON CONFLICT (id) DO UPDATE SET
       label = excluded.label,
       from_year = excluded.from_year,
       to_year = excluded.to_year,
       position = excluded.position`,
  ).run({ id, label, from, to, position })
}

export function saveObject(db, object) {
  db.prepare(
    `INSERT INTO objects (id, accession, name, maker, year, year_label, category, image, alt_image,
                          story, sample_condition, has_full_logbook, created_at)
     VALUES (@id, @accession, @name, @maker, @year, @yearLabel, @category, @image, @altImage,
             @story, @sampleCondition, @hasFullLogbook, @createdAt)
     ON CONFLICT (id) DO UPDATE SET
       accession = excluded.accession,
       name = excluded.name,
       maker = excluded.maker,
       year = excluded.year,
       year_label = excluded.year_label,
       category = excluded.category,
       image = excluded.image,
       alt_image = excluded.alt_image,
       story = excluded.story,
       sample_condition = excluded.sample_condition,
       has_full_logbook = excluded.has_full_logbook`,
  ).run({
    id: object.id,
    accession: object.accession,
    name: object.name,
    maker: object.maker,
    year: object.year,
    yearLabel: object.yearLabel,
    category: object.category,
    image: object.image,
    altImage: object.altImage ?? null,
    story: object.story,
    sampleCondition: object.sampleCondition,
    hasFullLogbook: object.hasFullLogbook ? 1 : 0,
    createdAt: new Date().toISOString(),
  })
}
