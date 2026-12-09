import { Link } from 'react-router-dom'
import type { Book } from '../books'

export function BookList({ items }: { items: Book[] }) {
  if (items.length === 0) {
    return <p className="empty-state">Сейчас в чтении пока нет книг. Выберите следующую в каталоге.</p>
  }

  return (
    <ul className="books">
      {items.map((book) => (
        <li className="book-card" key={book.id}>
          <div className="book-card-top">
            <span className="category-pill">{book.category}</span>
            {book.favorite && <span className="favorite-mark" aria-label="В избранном">★</span>}
          </div>
          <h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3>
          <p className="book-author">{book.author}</p>
          <div className="book-card-bottom">
            <span>{book.pages} страниц</span>
            <span className="reading-status"><span className="status-dot" />{book.status}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}
