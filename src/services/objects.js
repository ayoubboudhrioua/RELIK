// The archive, read from the RELIK server (server/routes/objects.js).
// The list is small (a few dozen objects), so the Archive asks for all of it
// once and filters it in the browser: switches and search stay instant and
// the category counters stay exact.

import { request } from './api.js'
import { prepareObject } from '../data/objects.js'

let cached = null

// All archive objects, ready for the interface (period, alt text).
// The answer is kept for the rest of the visit, so coming back to the
// Archive does not wait for the network again.
export async function listObjects() {
  if (cached) return cached
  const list = await request('/objects')
  cached = list.map(prepareObject)
  return cached
}

// The list if it is already here (no network call), otherwise null.
export function cachedObjects() {
  return cached
}

// Used by the tests to start from an empty cache.
export function clearObjectsCache() {
  cached = null
}
