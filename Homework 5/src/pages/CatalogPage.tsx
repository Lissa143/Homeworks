import { useState } from 'react'
import type { Product } from '../types'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'

interface CatalogPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = searchQuery
    ? products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : products

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Каталог товаров</h1>
      <SearchForm onSearch={setSearchQuery} />

      {searchQuery && filtered.length === 0 && (
        <p className="rounded-lg bg-white p-6 text-center text-slate-600 shadow-sm">
          Ничего не найдено
        </p>
      )}

      {filtered.length > 0 && (
        <ProductList
          products={filtered}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}