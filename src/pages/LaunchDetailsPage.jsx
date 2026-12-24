import { Link, useParams } from 'react-router'
import FavoriteToggle from '../components/FavoriteToggle.jsx'
import QueryState from '../components/QueryState.jsx'
import { getStatusTone } from '../constants/launchStatus.js'
import { useLaunchDetails } from '../hooks/useLaunchDetails.js'
import { formatLaunchDate } from '../utils/launches.js'

function DetailRow({ label, value }) {
  return (
    <div className="detail-row">
      <dt className="detail-row__label">{label}</dt>
      <dd className="detail-row__value">{value || '—'}</dd>
    </div>
  )
}

export default function LaunchDetailsPage() {
  const { id } = useParams()
  const { launch, loading, error, notFound, retry } = useLaunchDetails(id)

  if (notFound) {
    return (
      <section className="card not-found">
        <h2>Місію не знайдено</h2>
        <p>Запуск із ідентифікатором «{id}» не існує.</p>
        <Link to="/" className="btn btn--ghost link-btn">
          ← Назад до списку
        </Link>
      </section>
    )
  }

  if (loading && !launch) {
    return (
      <section className="card">
        <QueryState variant="loading" message="Завантаження місії…" />
      </section>
    )
  }

  if (error && !launch) {
    return (
      <section className="card">
        <QueryState variant="error" message={error} onRetry={retry} />
        <Link to="/" className="btn btn--ghost link-btn">
          ← Назад до списку
        </Link>
      </section>
    )
  }

  if (!launch) return null

  const windowText = launch.windowStart
    ? launch.windowEnd && launch.windowEnd !== launch.windowStart
      ? `${formatLaunchDate(launch.windowStart)} — ${formatLaunchDate(launch.windowEnd)}`
      : formatLaunchDate(launch.windowStart)
    : '—'
  const probabilityText =
    launch.probability != null ? `${launch.probability}%` : '—'

  return (
    <div className="details">
      <Link to="/" className="btn btn--ghost link-btn back-link">
        ← Назад до списку
      </Link>

      <article className="card details__hero">
        <div className="details__heading">
          <div>
            <h2 className="details__title">{launch.name}</h2>
            <p className="details__date">{formatLaunchDate(launch.net)}</p>
          </div>

          <div className="details__actions">
            <FavoriteToggle launchId={launch.id} withLabel />
            <span
              className={`badge badge--${getStatusTone(launch.status)}`}
            >
              {launch.status}
            </span>
          </div>
        </div>

        <p className="details__description">{launch.description}</p>

        {launch.imageUrl && (
          <img
            className="details__image"
            src={launch.imageUrl}
            alt={launch.name}
          />
        )}
      </article>

      <div className="details__grid">
        <article className="card">
          <h3 className="card__title">Ракета</h3>
          <dl className="details__list">
            <DetailRow label="Конфігурація" value={launch.rocket} />
            <DetailRow label="Повна назва" value={launch.rocketFullName} />
            <DetailRow label="Сімейство" value={launch.rocketFamily} />
          </dl>
        </article>

        <article className="card">
          <h3 className="card__title">Майданчик</h3>
          <dl className="details__list">
            <DetailRow label="Майданчик" value={launch.pad} />
            <DetailRow label="Локація" value={launch.padLocation} />
            <DetailRow label="Країна" value={launch.padCountry} />
          </dl>
        </article>

        <article className="card">
          <h3 className="card__title">Статус</h3>
          <dl className="details__list">
            <DetailRow label="Статус" value={launch.statusName} />
            <DetailRow label="Код" value={launch.status} />
            <DetailRow label="Опис" value={launch.statusDescription} />
          </dl>
        </article>

        <article className="card">
          <h3 className="card__title">Агенція</h3>
          <dl className="details__list">
            <DetailRow label="Назва" value={launch.agency} />
            <DetailRow label="Тип" value={launch.agencyType} />
            <DetailRow label="Країна" value={launch.agencyCountry} />
          </dl>
        </article>

        <article className="card">
          <h3 className="card__title">Місія</h3>
          <dl className="details__list">
            <DetailRow label="Тип місії" value={launch.missionType} />
            <DetailRow label="Орбіта" value={launch.orbit} />
            <DetailRow label="Вікно запуску" value={windowText} />
            <DetailRow label="Ймовірність" value={probabilityText} />
          </dl>
        </article>
      </div>

      {launch.infoUrl && (
        <a
          href={launch.infoUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn--ghost link-btn details__source"
        >
          Деталі на The Space Devs
        </a>
      )}
    </div>
  )
}
