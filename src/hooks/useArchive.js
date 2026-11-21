import { useCallback, useEffect, useState } from 'react'
import { listObjects, cachedObjects } from '../services/objects.js'

// The archive objects for a page, from the API.
// useArchive() gives { objects, status, error, retry }:
// - status: 'loading' (show the skeleton), 'ready', or 'error'
// - error: an ApiError code ('network', 'serverError', ...) when status is 'error'
// - retry(): asks the server again (the "Try again" button)
export function useArchive() {
  const [objects, setObjects] = useState(() => cachedObjects() ?? [])
  const [status, setStatus] = useState(() => (cachedObjects() ? 'ready' : 'loading'))
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (cachedObjects() && attempt === 0) return
    let cancelled = false
    listObjects()
      .then((list) => {
        if (cancelled) return
        setObjects(list)
        setStatus('ready')
      })
      .catch((problem) => {
        if (cancelled) return
        setError(problem.code ?? 'network')
        setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  const retry = useCallback(() => {
    setStatus('loading')
    setError('')
    setAttempt((n) => n + 1)
  }, [])

  return { objects, status, error, retry }
}
