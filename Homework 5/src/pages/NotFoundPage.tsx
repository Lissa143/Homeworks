import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Маршрут не найден</h1>
      <p className="mt-2 text-slate-600">Такой страницы в приложении нет.</p>
      <Link
        to="/"
        className="mt-4 inline-block rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
      >
        Вернуться в каталог
      </Link>
    </section>
  )
}