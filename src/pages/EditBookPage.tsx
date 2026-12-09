import { Link, useParams } from 'react-router-dom'
import { books } from '../books'

export function EditBookPage() {
  const { bookId } = useParams()
  const book = books.find((item) => item.id === bookId)

  if (!book) {
    return <main className="route-main"><section className="route-placeholder"><h1>Книга не найдена</h1><Link className="primary-button" to="/books">Вернуться в каталог</Link></section></main>
  }

  return <main className="route-main">
    <section className="route-intro">
      <p className="eyebrow">ВАША БИБЛИОТЕКА</p>
      <h1>Редактирование книги</h1>
      <p>Страница редактирования записи «{book.title}».</p>
      <Link className="primary-button" to={`/books/${book.id}`}>Вернуться к книге</Link>
    </section>
  </main>
}
