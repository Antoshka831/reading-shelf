export interface Book {
  id: string
  title: string
  author: string
  description: string
  category: 'Роман' | 'Фантастика' | 'Нон-фикшн'
  status: 'В планах' | 'Читаю' | 'Прочитано'
  pages: number
  dateAdded: string
  favorite: boolean
}

export const books: Book[] = [
  { id: '1', title: 'Дюна', author: 'Фрэнк Герберт', description: 'История борьбы за власть на пустынной планете Арракис.', category: 'Фантастика', status: 'Читаю', pages: 704, dateAdded: '2026-11-19', favorite: true },
  { id: '2', title: 'Мастер и Маргарита', author: 'Михаил Булгаков', description: 'Мистический роман о Москве и судьбе писателя.', category: 'Роман', status: 'Прочитано', pages: 480, dateAdded: '2026-11-20', favorite: true },
  { id: '3', title: 'Атомные привычки', author: 'Джеймс Клир', description: 'Практика формирования привычек через маленькие изменения.', category: 'Нон-фикшн', status: 'В планах', pages: 304, dateAdded: '2026-11-22', favorite: false },
  { id: '4', title: 'Солярис', author: 'Станислав Лем', description: 'Исследователи пытаются понять разумный океан.', category: 'Фантастика', status: 'Прочитано', pages: 256, dateAdded: '2026-11-23', favorite: true },
  { id: '5', title: 'Маленькие женщины', author: 'Луиза Мэй Олкотт', description: 'Четыре сестры взрослеют в годы Гражданской войны в США.', category: 'Роман', status: 'В планах', pages: 352, dateAdded: '2026-11-24', favorite: false },
  { id: '6', title: 'Думай медленно… решай быстро', author: 'Даниэль Канеман', description: 'Исследование того, как люди принимают решения.', category: 'Нон-фикшн', status: 'Читаю', pages: 656, dateAdded: '2026-11-25', favorite: false },
  { id: '7', title: '451 градус по Фаренгейту', author: 'Рэй Брэдбери', description: 'Пожарный из мира, где сжигают книги, пересматривает свои убеждения.', category: 'Фантастика', status: 'Прочитано', pages: 224, dateAdded: '2026-11-26', favorite: false },
  { id: '8', title: 'Гордость и предубеждение', author: 'Джейн Остин', description: 'Элизабет Беннет учится пересматривать первые впечатления.', category: 'Роман', status: 'Прочитано', pages: 416, dateAdded: '2026-11-27', favorite: true },
  { id: '9', title: 'Эссенциализм', author: 'Грег МакКеон', description: 'Методы выбора главного среди конкурирующих задач.', category: 'Нон-фикшн', status: 'В планах', pages: 256, dateAdded: '2026-11-29', favorite: false },
  { id: '10', title: 'Пикник на обочине', author: 'Аркадий и Борис Стругацкие', description: 'Сталкер исследует Зону, оставшуюся после визита пришельцев.', category: 'Фантастика', status: 'В планах', pages: 192, dateAdded: '2026-12-01', favorite: false },
  { id: '11', title: 'Джейн Эйр', author: 'Шарлотта Бронте', description: 'Молодая гувернантка защищает право самой выбирать свою судьбу.', category: 'Роман', status: 'Читаю', pages: 512, dateAdded: '2026-12-03', favorite: false },
  { id: '12', title: 'Краткая история времени', author: 'Стивен Хокинг', description: 'Популярное изложение космологии и физики чёрных дыр.', category: 'Нон-фикшн', status: 'В планах', pages: 256, dateAdded: '2026-12-05', favorite: false },
]
