import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-base font-semibold text-slate-900">{product.title}</h3>
      <p className="mt-1 text-sm text-slate-500">{product.category}</p>
      <p className="mt-2 text-lg font-bold text-slate-900">{product.price}</p>

      <div className="mt-4 flex flex-col gap-2">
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
          to={`/products/${product.id}`}
          className="rounded px-4 py-2 text-center text-sm font-medium text-slate-700 underline hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
        >
          Открыть карточку
        </Link>
      </div>
    </article>
  )
}