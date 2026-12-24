import { configureStore } from '@reduxjs/toolkit'
import { chartReducer } from './chartSlice.js'
import { favoritesReducer } from './favoritesSlice.js'
import { filtersReducer } from './filtersSlice.js'
import { THEME_STORAGE_KEY, themeReducer } from './themeSlice.js'

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    favorites: favoritesReducer,
    theme: themeReducer,
    chart: chartReducer,
  },
})

store.subscribe(() => {
  window.localStorage.setItem(THEME_STORAGE_KEY, store.getState().theme.theme)
})
