import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="card not-found">
      <h2>Сторінку не знайдено</h2>
      <p>Такої сторінки немає в застосунку.</p>
      <Link to="/" className="btn btn--ghost link-btn">
        ← Назад до списку
      </Link>
    </section>
  )
}
