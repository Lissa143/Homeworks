import type { Product } from '../types'
import ProductList from '../components/ProductList'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
  products,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Избранное</h1>

      {favoriteProducts.length === 0 ? (
        <p className="rounded-lg bg-white p-6 text-center text-slate-600 shadow-sm">
          В избранном пока ничего нет
        </p>
      ) : (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}