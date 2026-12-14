// /api/objects: the archive, read-only.
// The objects come from the database; the search is the same function as on the
// Archive page (src/data/archiveQuery.js), so accents and sorting always agree.
import { Router } from 'express'
import { filterObjects, SORTS } from '../../src/data/archiveQuery.js'
import { findObject, listCategories, listObjects, listPeriodIds } from '../repositories/objects.js'
import { sendError } from '../http.js'

export function objectsRouter(db) {
  const router = Router()

  // GET /api/objects?q=sony&cat=Audio&cat=Photography&period=80s&sort=name
  router.get('/', (req, res) => {
    const categories = listCategories(db)
    const cats = [req.query.cat ?? []].flat()
    const settings = {
      q: typeof req.query.q === 'string' ? req.query.q : '',
      categories: cats.filter((c) => categories.includes(c)),
      period: listPeriodIds(db).includes(req.query.period) ? req.query.period : '',
      sort: SORTS.includes(req.query.sort) ? req.query.sort : 'year-asc',
    }
    res.json(filterObjects(listObjects(db), settings))
  })

  // GET /api/objects/:id
  router.get('/:id', (req, res) => {
    const object = findObject(db, req.params.id)
    if (!object) return sendError(res, 404, 'notFound')
    res.json(object)
  })

  return router
}
