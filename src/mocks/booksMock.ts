import { books, type Book } from '../books'

/** Имитирует асинхронный ответ сервера со списком книг. */
export function fetchBooksMock(): Promise<Book[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(books.map((book) => ({ ...book })))
    }, 700)
  })
}
