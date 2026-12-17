import { Link, NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <nav className="mb-6 flex flex-wrap items-center gap-4 rounded-lg bg-white p-4 shadow-sm">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `rounded px-3 py-1 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 ${
            isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
          }`
        }
      >
        Каталог
      </NavLink>
      <NavLink
        to="/favorites"
        className={({ isActive }) =>
          `rounded px-3 py-1 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 ${
            isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
          }`
        }
      >
        Избранное ({favoritesCount})
      </NavLink>
      <Link to="/" className="ml-auto text-sm text-slate-500 hover:text-slate-800">
        Каталог товаров
      </Link>
    </nav>
  )
}