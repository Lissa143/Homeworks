export interface Product {
  id: number
  title: string
  category: string
  price: number
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}