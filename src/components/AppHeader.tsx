import { NavLink } from 'react-router-dom'

export function AppHeader() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <NavLink className="brand" to="/" end>Книжная полка</NavLink>
        <nav aria-label="Основная навигация">
          <NavLink to="/" end>Обзор</NavLink>
          <NavLink to="/books">Каталог</NavLink>
        </nav>
        <span className="data-source">Демонстрационные данные</span>
      </div>
    </header>
  )
}
