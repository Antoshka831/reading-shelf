import { BookList } from '../components/BookList'
import { books } from '../books'

export function FavoritesPage() {
  const favorites = books.filter((book) => book.favorite)

  return <main className="route-main">
    <section className="route-intro">
      <p className="eyebrow">СОХРАНЁННОЕ</p>
      <h1>Избранное</h1>
      <p>Книги, к которым хочется возвращаться.</p>
    </section>
    <BookList items={favorites} />
  </main>
}
