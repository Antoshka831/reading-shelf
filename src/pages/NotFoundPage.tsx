import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <main className="route-main">
    <section className="route-placeholder">
      <p className="eyebrow">ОШИБКА 404</p>
      <h1>Страница не найдена</h1>
      <p>Похоже, такой страницы нет. Вернитесь на главную и продолжите изучать свою коллекцию.</p>
      <Link className="primary-button" to="/">Вернуться на главную</Link>
    </section>
  </main>
}
