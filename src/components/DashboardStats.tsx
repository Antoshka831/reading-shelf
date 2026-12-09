export interface DashboardStatsProps {
  booksCount: number
  readingCount: number
  finishedCount: number
  plannedCount: number
}

const stats = [
  { key: 'booksCount', label: 'Книг в коллекции', icon: '▤', tone: 'sage' },
  { key: 'readingCount', label: 'Читаю сейчас', icon: '◷', tone: 'clay' },
  { key: 'finishedCount', label: 'Уже прочитано', icon: '✓', tone: 'blue' },
  { key: 'plannedCount', label: 'В планах', icon: '＋', tone: 'gold' },
] as const

export function DashboardStats(props: DashboardStatsProps) {
  return (
    <section className="stats-grid" aria-label="Статистика коллекции">
      {stats.map((stat) => (
        <article className="stat-card" key={stat.key}>
          <span className={`stat-icon ${stat.tone}`} aria-hidden="true">{stat.icon}</span>
          <p className="stat-label">{stat.label}</p>
          <p className="stat-number">{props[stat.key]}</p>
        </article>
      ))}
    </section>
  )
}
