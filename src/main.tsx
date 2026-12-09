import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { books, type Book } from './books'
import './styles.css'

function BookList({ items }: { items: Book[] }) {
  return <ul className="books">{items.map((book) => (
    <li key={book.id}>
      <small>{book.category} · {book.status}</small>
      <h2><Link to={`/books/${book.id}`}>{book.title}</Link></h2>
      <p>{book.author}</p>
    </li>
  ))}</ul>
}

function Dashboard() {
  return <>
    <section className="hero">
      <h1>Книжная полка</h1>
      <p>Ваша коллекция книг и планы на чтение.</p>
      <Link className="button" to="/books">Открыть каталог</Link>
    </section>
    <dl className="stats">
      <div><dt>Всего книг</dt><dd>{books.length}</dd></div>
      <div><dt>Читаю</dt><dd>{books.filter((book) => book.status === 'Читаю').length}</dd></div>
      <div><dt>Прочитано</dt><dd>{books.filter((book) => book.status === 'Прочитано').length}</dd></div>
    </dl>
    <h2>Сейчас читаю</h2>
    <BookList items={books.filter((book) => book.status === 'Читаю')} />
  </>
}

function Catalog() {
  const [query, setQuery] = useState('')
  const search = query.trim().toLocaleLowerCase('ru')
  const matches = books.filter((book) => `${book.title} ${book.author}`.toLocaleLowerCase('ru').includes(search))

  return <>
    <h1>Каталог книг</h1>
    <label htmlFor="search">Поиск по названию или автору</label>
    <input id="search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
    <p role="status">{matches.length ? `Найдено книг: ${matches.length}` : 'Книги по этому запросу не найдены.'}</p>
    <BookList items={matches} />
  </>
}

function MissingPage({ title = 'Страница не найдена' }: { title?: string }) {
  return <><h1>{title}</h1><Link to="/books">Перейти в каталог</Link></>
}

function BookDetails() {
  const { bookId } = useParams()
  const book = books.find((item) => item.id === bookId)
  if (!book) return <MissingPage title="Книга не найдена" />

  return <article className="details">
    <Link to="/books">← Каталог</Link>
    <h1>{book.title}</h1>
    <p>{book.author}</p>
    <p>{book.description}</p>
    <dl>
      <div><dt>Категория</dt><dd>{book.category}</dd></div>
      <div><dt>Статус</dt><dd>{book.status}</dd></div>
      <div><dt>Страниц</dt><dd>{book.pages}</dd></div>
      <div><dt>Дата добавления</dt><dd>{new Date(`${book.dateAdded}T00:00:00Z`).toLocaleDateString('ru-RU', { timeZone: 'UTC' })}</dd></div>
      <div><dt>В избранном</dt><dd>{book.favorite ? 'Да' : 'Нет'}</dd></div>
    </dl>
  </article>
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <header><nav aria-label="Основная навигация">
      <NavLink to="/" end>Обзор</NavLink>
      <NavLink to="/books">Каталог</NavLink>
    </nav></header>
    <main><Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/books" element={<Catalog />} />
      <Route path="/books/:bookId" element={<BookDetails />} />
      <Route path="*" element={<MissingPage />} />
    </Routes></main>
  </BrowserRouter>,
)
