import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Book } from '../books'
import { AppHeader } from '../components/AppHeader'
import { BookList } from '../components/BookList'
import { DashboardStats } from '../components/DashboardStats'
import { fetchBooksMock } from '../mocks/booksMock'

export function DashboardPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true

    fetchBooksMock()
      .then((receivedBooks) => {
        if (isActive) setBooks(receivedBooks)
      })
      .catch(() => {
        if (isActive) setError('Не удалось загрузить книжную коллекцию. Попробуйте обновить страницу.')
      })
      .finally(() => {
        if (isActive) setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [])

  const readingBooks = books.filter((book) => book.status === 'Читаю')

  return (
    <div className="app-shell">
      <AppHeader />
      <main className="dashboard-main">
        <section className="welcome-section">
          <div className="welcome-copy">
            <p className="eyebrow">ЛИЧНАЯ КОЛЛЕКЦИЯ · ПРОСТРАНСТВО ДЛЯ ЧТЕНИЯ</p>
            <h1>Хорошая книга —<br />хороший спутник.</h1>
            <p className="welcome-description">Собирайте прочитанное, отмечайте любимое и находите следующую историю.</p>
            <Link className="primary-button" to="/books">Открыть каталог <span aria-hidden="true">→</span></Link>
          </div>
          <aside className="quote-card" aria-label="Мысль о чтении">
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>Чтение для ума — то же, что физическое упражнение для тела.</p>
            <span className="quote-author">— Джозеф Аддисон</span>
            <span className="quote-decoration" aria-hidden="true">✳</span>
          </aside>
        </section>

        <div className="section-heading">
          <div>
            <p className="eyebrow">ВАША БИБЛИОТЕКА</p>
            <h2>Книжный обзор</h2>
          </div>
          {!isLoading && !error && <span className="collection-label">{books.length} книг в коллекции</span>}
        </div>

        {isLoading ? (
          <div className="loading-state" role="status" aria-live="polite">
            <span className="loading-spinner" aria-hidden="true" />
            <p>Загрузка книжной коллекции...</p>
          </div>
        ) : error ? (
          <p className="error-state" role="alert">{error}</p>
        ) : (
          <>
            <DashboardStats
              booksCount={books.length}
              readingCount={readingBooks.length}
              finishedCount={books.filter((book) => book.status === 'Прочитано').length}
              plannedCount={books.filter((book) => book.status === 'В планах').length}
            />
            <section className="reading-section" aria-labelledby="reading-title">
              <div className="section-heading reading-heading">
                <div>
                  <p className="eyebrow">НЕ ТЕРЯЕМ НИТЬ</p>
                  <h2 id="reading-title">Продолжить чтение</h2>
                </div>
                <Link className="text-link" to="/books">Все книги <span aria-hidden="true">→</span></Link>
              </div>
              <BookList items={readingBooks} />
            </section>
          </>
        )}
      </main>
      <footer className="app-footer"><span>Книжная полка</span><span>Ваши истории — в одном месте.</span></footer>
    </div>
  )
}
