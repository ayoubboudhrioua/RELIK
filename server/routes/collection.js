// /api/collection: the signed-in visitor's own objects ("My collection").
// Every route needs a signed-in user.
import { Router } from 'express'
import { validateItem, hasErrors } from '../../src/services/validation.js'
import { findObject } from '../repositories/objects.js'
import {
  addItem,
  deleteItem,
  deleteItemsByObject,
  findItem,
  findItemByObject,
  listItems,
  updateItem,
} from '../repositories/collections.js'
import { itemFromObject, newItem, editItem, STATUSES } from '../items.js'
import { requireUser } from './auth.js'
import { sendError } from '../http.js'

export function collectionRouter(db) {
  const router = Router()
  router.use(requireUser(db))

  // GET /api/collection
  router.get('/', (req, res) => {
    res.json(listItems(db, req.user.id))
  })

  // POST /api/collection
  // - { objectId } alone: save an archive object (saving twice keeps one copy)
  // - { name, maker, year, category, status, condition, story }: add a device by hand
  router.post('/', (req, res) => {
    const body = req.body ?? {}
    const object = findObject(db, body.objectId)

    if (body.objectId && !body.name) {
      if (!object) return sendError(res, 404, 'unknownObject')
      const existing = findItemByObject(db, req.user.id, object.id)
      if (existing) return res.json(existing)
      const item = itemFromObject(object)
      addItem(db, req.user.id, item)
      return res.status(201).json(item)
    }

    const fields = validateItem({ name: body.name, year: body.year ?? '', status: body.status })
    if (hasErrors(fields)) return sendError(res, 400, 'invalid', fields)
    const item = newItem({ ...body, objectId: object?.id })
    addItem(db, req.user.id, item)
    res.status(201).json(item)
  })

  // PATCH /api/collection/:id  { any editable fields }
  router.patch('/:id', (req, res) => {
    const current = findItem(db, req.user.id, req.params.id)
    if (!current) return sendError(res, 404, 'notFound')

    const merged = { ...current, ...(req.body ?? {}) }
    const fields = validateItem({ name: merged.name, year: merged.year ?? '', status: merged.status })
    if (!STATUSES.includes(merged.status)) fields.status = 'statusRequired'
    if (hasErrors(fields)) return sendError(res, 400, 'invalid', fields)

    const updated = editItem(current, req.body ?? {})
    updateItem(db, req.user.id, updated)
    res.json(updated)
  })

  // DELETE /api/collection/:id
  router.delete('/:id', (req, res) => {
    if (!deleteItem(db, req.user.id, req.params.id)) return sendError(res, 404, 'notFound')
    res.status(204).end()
  })

  // DELETE /api/collection/objects/:objectId  (the "Saved" button pressed again)
  router.delete('/objects/:objectId', (req, res) => {
    deleteItemsByObject(db, req.user.id, req.params.objectId)
    res.status(204).end()
  })

  return router
}
