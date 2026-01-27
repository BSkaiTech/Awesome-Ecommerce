import { Product } from '@/types/product'

export const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description:
      'Premium wireless headphones with noise cancellation. Perfect for music lovers and professionals.',
    price: 29.99,
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Smart Watch',
    description:
      'Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone connectivity.',
    price: 39.99,
    category: 'Electronics',
  },
  {
    id: 3,
    name: 'Portable Charger',
    description:
      'High-capacity portable charger with fast charging technology. Keep your devices powered on the go.',
    price: 49.99,
    category: 'Electronics',
  },
]

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category)
}
