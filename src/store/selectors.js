import { createSelector } from '@reduxjs/toolkit'

export const selectFilters = (state) => state.filters

export const selectActiveFiltersCount = (state) =>
  Object.values(state.filters).filter(
    (value) => value !== '' && value != null,
  ).length

export const selectTheme = (state) => state.theme.theme

export const selectFavoriteIds = (state) => state.favorites.ids

export const selectFavoriteIdsSet = createSelector([selectFavoriteIds], (ids) =>
  new Set(ids),
)

export const selectFavoritesCount = (state) => state.favorites.ids.length

export const selectIsFavorite = (state, id) => state.favorites.ids.includes(id)

export const selectChartType = (state) => state.chart.type
