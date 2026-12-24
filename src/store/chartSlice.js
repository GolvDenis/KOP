import { createSlice } from '@reduxjs/toolkit'
import { CHART_TYPES } from '../constants/chartTypes.js'

const initialState = {
  type: 'bar',
}

const chartSlice = createSlice({
  name: 'chart',
  initialState,
  reducers: {
    setChartType(state, action) {
      const nextType = action.payload
      const isSupported = CHART_TYPES.some((option) => option.value === nextType)

      if (isSupported) {
        state.type = nextType
      }
    },
  },
})

export const { setChartType } = chartSlice.actions
export const chartReducer = chartSlice.reducer
