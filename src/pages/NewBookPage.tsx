import { Link } from 'react-router-dom'

export function NewBookPage() {
  return <main className="route-main">
    <section className="route-intro">
      <p className="eyebrow">ВАША БИБЛИОТЕКА</p>
      <h1>Добавить книгу</h1>
      <p>Страница для создания новой записи в вашей коллекции.</p>
      <Link className="primary-button" to="/books">Перейти к каталогу</Link>
    </section>
  </main>
}
