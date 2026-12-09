import { books } from '../books'

export function StatsPage() {
  const completed = books.filter((book) => book.status === 'Прочитано')
  const pagesRead = completed.reduce((sum, book) => sum + book.pages, 0)
  const categories = Array.from(new Set(books.map((book) => book.category)))

  return <main className="route-main">
    <section className="route-intro">
      <p className="eyebrow">ВАШ ЧИТАТЕЛЬСКИЙ ПУТЬ</p>
      <h1>Статистика</h1>
      <p>Краткий обзор вашей коллекции и прочитанного.</p>
    </section>
    <section className="stats-grid route-stats" aria-label="Показатели чтения">
      <article className="stat-card"><p className="stat-label">Книг в коллекции</p><p className="stat-number">{books.length}</p></article>
      <article className="stat-card"><p className="stat-label">Прочитано</p><p className="stat-number">{completed.length}</p></article>
      <article className="stat-card"><p className="stat-label">Прочитано страниц</p><p className="stat-number">{pagesRead.toLocaleString('ru-RU')}</p></article>
    </section>
    <section className="route-panel">
      <h2>Коллекция по категориям</h2>
      <ul className="category-list">{categories.map((category) => (
        <li key={category}><span>{category}</span><strong>{books.filter((book) => book.category === category).length} книг</strong></li>
      ))}</ul>
    </section>
  </main>
}
