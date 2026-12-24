import { createSlice } from '@reduxjs/toolkit'
import { DEFAULT_FILTERS } from '../constants/launchFilters.js'

const initialState = { ...DEFAULT_FILTERS }

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilter(state, action) {
      const { name, value } = action.payload

      if (Object.hasOwn(state, name)) {
        state[name] = value
      }
    },
    resetFilters() {
      return { ...DEFAULT_FILTERS }
    },
  },
})

export const { setFilter, resetFilters } = filtersSlice.actions
export const filtersReducer = filtersSlice.reducer
