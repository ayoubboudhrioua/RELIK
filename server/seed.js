// Copies the archive (categories, periods, objects) from the seed file into the database.
// Safe to run at every start: known rows are updated, new ones are added, nothing is duplicated.
import { seed } from './seed-data.js'
import { saveCategory, saveObject, savePeriod } from './repositories/objects.js'

export function seedArchive(db, data = seed) {
  db.transaction(() => {
    data.categories.forEach((name, position) => saveCategory(db, { name, position }))
    data.periods.forEach((period, position) => savePeriod(db, { ...period, position }))
    data.objects.forEach((object) => saveObject(db, object))
  })()
}
