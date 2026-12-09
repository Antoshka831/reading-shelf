import { NavLink } from 'react-router-dom'

export function AppHeader() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <NavLink className="brand" to="/" end>Книжная полка</NavLink>
        <nav className="main-navigation" aria-label="Основная навигация">
          <NavLink to="/" end>Обзор</NavLink>
          <NavLink to="/books">Книги</NavLink>
          <NavLink to="/stats">Статистика</NavLink>
          <NavLink to="/favorites">Избранное</NavLink>
          <NavLink to="/import">Импорт</NavLink>
        </nav>
        <span className="data-source">Демонстрационные данные</span>
      </div>
    </header>
  )
}
