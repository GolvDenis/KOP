import { useCallback, useMemo } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { DEFAULT_FILTERS } from '../constants/launchFilters.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { FiltersContext } from './filtersContext.js'

export function FiltersProvider({ children }) {
  const { control, reset } = useForm({
    defaultValues: { ...DEFAULT_FILTERS },
  })
  const values =
    useWatch({ control, defaultValue: DEFAULT_FILTERS }) ?? DEFAULT_FILTERS
  const filtersKey = JSON.stringify(values)
  const debouncedKey = useDebounce(filtersKey, 400)
  const filters = useMemo(() => JSON.parse(debouncedKey), [debouncedKey])
  const activeCount = Object.values(values).filter(
    (value) => value !== '' && value != null,
  ).length

  const resetFilters = useCallback(() => {
    reset({ ...DEFAULT_FILTERS })
  }, [reset])

  const value = useMemo(
    () => ({ control, filters, activeCount, resetFilters }),
    [control, filters, activeCount, resetFilters],
  )

  return (
    <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>
  )
}
