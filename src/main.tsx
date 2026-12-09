import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom'
import { books, type Book } from './books'
import { AppHeader } from './components/AppHeader'
import { BookList } from './components/BookList'
import { DashboardPage } from './pages/DashboardPage'
import './styles.css'

function Catalog() {
  const [query, setQuery] = useState('')
  const search = query.trim().toLocaleLowerCase('ru')
  const matches = books.filter((book) => `${book.title} ${book.author}`.toLocaleLowerCase('ru').includes(search))

  return <>
    <AppHeader />
    <main className="catalog-main">
    <h1>Каталог книг</h1>
    <label htmlFor="search">Поиск по названию или автору</label>
    <input id="search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
    <p role="status">{matches.length ? `Найдено книг: ${matches.length}` : 'Книги по этому запросу не найдены.'}</p>
    <BookList items={matches} />
    </main>
  </>
}

function MissingPage({ title = 'Страница не найдена' }: { title?: string }) {
  return <><h1>{title}</h1><Link to="/books">Перейти в каталог</Link></>
}

function BookDetails() {
  const { bookId } = useParams()
  const book = books.find((item) => item.id === bookId)
  if (!book) return <MissingPage title="Книга не найдена" />

  return <><AppHeader /><main className="catalog-main"><article className="details">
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
  </article></main></>
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/books" element={<Catalog />} />
      <Route path="/books/:bookId" element={<BookDetails />} />
      <Route path="*" element={<><AppHeader /><main className="catalog-main"><MissingPage /></main></>} />
    </Routes>
  </BrowserRouter>,
)
