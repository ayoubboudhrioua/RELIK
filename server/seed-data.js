// The archive data, from the same file the frontend uses.
import { readFileSync } from 'node:fs'

const seedUrl = new URL('../src/data/relik-seed-data.json', import.meta.url)
export const seed = JSON.parse(readFileSync(seedUrl, 'utf8'))
