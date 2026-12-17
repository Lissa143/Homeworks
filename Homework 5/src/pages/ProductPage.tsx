import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({
  products,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="rounded-lg bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Товар не найден</h1>
        <p className="mt-2 text-slate-600">
          Возможно, такого товара нет в каталоге.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
        >
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">{product.title}</h1>
      <p className="mt-2 text-slate-500">{product.category}</p>
      <p className="mt-4 text-2xl font-bold text-slate-900">{product.price}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className={`rounded px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 ${
            isFavorite
              ? 'bg-slate-900 text-white hover:bg-slate-700'
              : 'border border-slate-300 text-slate-800 hover:bg-slate-100'
          }`}
        >
          {isFavorite ? 'Убрать из избранного' : 'В избранное'}
        </button>
        <Link
          to="/"
          className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
        >
          Вернуться в каталог
        </Link>
      </div>
    </section>
  )
}