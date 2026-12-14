// Database commands. Both accept --db some.sqlite.
//   npm run db:seed    create the database if needed, add or update the archive and the demo account
//   npm run db:reset   delete everything (accounts included), then seed again
import { createDb } from './db.js'
import { file, oldFile } from './options.js'

const command = process.argv[2]

if (command === 'seed') {
  createDb({ file, importFrom: oldFile }).close()
  console.log(`Database ready: ${file}`)
} else if (command === 'reset') {
  createDb({ file, fresh: true }).close()
  console.log(`Database emptied and seeded again: ${file}`)
} else {
  console.error('Usage: node server/manage-db.js seed|reset [--db some.sqlite]')
  process.exitCode = 1
}
