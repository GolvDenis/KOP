import { useDispatch, useSelector } from 'react-redux'
import { STATUS_OPTIONS } from '../constants/launchFilters.js'
import { resetFilters, setFilter } from '../store/filtersSlice.js'
import { selectFilters } from '../store/selectors.js'

export default function FiltersForm({ agencyOptions, isRefreshing }) {
  const dispatch = useDispatch()
  const filters = useSelector(selectFilters)

  function handleChange(event) {
    const { name, value } = event.target
    dispatch(setFilter({ name, value }))
  }

  return (
    <section className="card filters">
      <div className="filters__head">
        <h3 className="card__title">Фільтри</h3>

        <div className="filters__actions">
          {isRefreshing && <span className="filters__status">Оновлення…</span>}

          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => dispatch(resetFilters())}
          >
            Скинути
          </button>
        </div>
      </div>

      <form
        className="filters__grid"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="field">
          <span className="field__label">Пошук</span>
          <input
            name="search"
            type="search"
            placeholder="Назва місії, ракети, агенції"
            value={filters.search}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          <span className="field__label">Агенція</span>
          <select
            name="agency"
            value={filters.agency}
            onChange={handleChange}
          >
            <option value="">Усі агенції</option>

            {agencyOptions.map((agency) => (
              <option key={agency} value={agency}>
                {agency}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Статус</span>
          <select
            name="status"
            value={filters.status}
            onChange={handleChange}
          >
            <option value="">Усі статуси</option>

            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Дата від</span>
          <input
            name="dateFrom"
            type="date"
            value={filters.dateFrom}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          <span className="field__label">Дата до</span>
          <input
            name="dateTo"
            type="date"
            value={filters.dateTo}
            onChange={handleChange}
          />
        </label>
      </form>
    </section>
  )
}
