import { useCallback } from 'react'
import { fetchLaunchById } from '../api/launches.js'
import { useFetch } from './useFetch.js'

export function useLaunchDetails(id) {
  const fetcher = useCallback((signal) => fetchLaunchById(id, { signal }), [id])
  const { data, loading, error, refetch } = useFetch(fetcher, id)

  let errorMessage = null
  let notFound = false

  if (error) {
    if (error.message === 'http-404' || error.message === 'http-400') {
      notFound = true
    } else if (error.message === 'rate-limit') {
      errorMessage = 'Перевищено ліміт запитів до API. Спробуйте пізніше.'
    } else {
      errorMessage = 'Не вдалося завантажити дані. Перевірте з’єднання.'
    }
  }

  return {
    launch: data && data.id === id ? data : null,
    loading,
    error: errorMessage,
    notFound,
    retry: refetch,
  }
}
