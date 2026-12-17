import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product, ProductsResponse } from './types'
import Navigation from './components/Navigation'
import RequestState from './components/RequestState'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

const API_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    async function loadProducts() {
      setStatus('loading')
      try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data: ProductsResponse = await response.json()
        setProducts(data.products)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    }
    void loadProducts()
  }, [])

  function toggleFavorite(id: number) {
    setFavoriteIds((current) => {
      if (current.includes(id)) {
        return current.filter((favoriteId) => favoriteId !== id)
      }
      return [...current, id]
    })
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl p-4">
      <Navigation favoritesCount={favoriteIds.length} />

      {status === 'loading' && <RequestState type="loading" />}
      {status === 'error' && <RequestState type="error" />}

      {status === 'ready' && (
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </main>
  )
}