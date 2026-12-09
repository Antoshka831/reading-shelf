import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Outlet, Route, Routes, useParams } from 'react-router-dom'
import { books, type Book } from './books'
import { AppHeader } from './components/AppHeader'
import { BookList } from './components/BookList'
import { DashboardPage } from './pages/DashboardPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { ImportPage } from './pages/ImportPage'
import { NewBookPage } from './pages/NewBookPage'
import { StatsPage } from './pages/StatsPage'
import { EditBookPage } from './pages/EditBookPage'
import { NotFoundPage } from './pages/NotFoundPage'
import './styles.css'

function Catalog() {
  const [query, setQuery] = useState('')
  const search = query.trim().toLocaleLowerCase('ru')
  const matches = books.filter((book) => `${book.title} ${book.author}`.toLocaleLowerCase('ru').includes(search))

  return (
    <main className="route-main catalog-main">
      <div className="catalog-heading">
        <div><p className="eyebrow">ЛИЧНАЯ КОЛЛЕКЦИЯ</p><h1>Каталог книг</h1></div>
        <Link className="primary-button" to="/books/new">Добавить книгу <span aria-hidden="true">＋</span></Link>
      </div>
      <label htmlFor="search">Поиск по названию или автору</label>
      <input id="search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      <p role="status">{matches.length ? `Найдено книг: ${matches.length}` : 'Книги по этому запросу не найдены.'}</p>
      <BookList items={matches} />
    </main>
  )
}

function BookDetails() {
  const { bookId } = useParams()
  const book = books.find((item) => item.id === bookId)
  if (!book) return <main className="route-main"><section className="route-placeholder"><h1>Книга не найдена</h1><Link className="primary-button" to="/books">Вернуться в каталог</Link></section></main>

  return <main className="route-main catalog-main"><article className="details">
    <div className="details-actions">
      <Link to="/books">← Каталог</Link>
      <Link className="details-edit-link" to={`/books/${book.id}/edit`}>Редактировать</Link>
    </div>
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
  </article></main>
}

function AppLayout() {
  return <div className="app-shell">
    <AppHeader />
    <Outlet />
    <footer className="app-footer"><span>Книжная полка</span><span>Ваши истории — в одном месте.</span></footer>
  </div>
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/books" element={<Catalog />} />
        <Route path="/books/new" element={<NewBookPage />} />
        <Route path="/books/:bookId/edit" element={<EditBookPage />} />
        <Route path="/books/:bookId" element={<BookDetails />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/import" element={<ImportPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </BrowserRouter>,
)
