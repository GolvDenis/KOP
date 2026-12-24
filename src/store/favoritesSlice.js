import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  ids: [],
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload
      const index = state.ids.indexOf(id)

      if (index === -1) {
        state.ids.push(id)
      } else {
        state.ids.splice(index, 1)
      }
    },
    clearFavorites() {
      return { ids: [] }
    },
  },
})

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions
export const favoritesReducer = favoritesSlice.reducer
