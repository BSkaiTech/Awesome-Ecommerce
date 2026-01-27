'use client'

import { Product } from '@/types/product'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/contexts/CartContext'
import { useState } from 'react'
import Link from 'next/link'

export default function ProductsPage() {
  const { addToCart } = useCart()
  const [addingProductId, setAddingProductId] = useState<number | null>(null)

  const products: Product[] = [
    { id: 1, name: 'Product 1', price: 29.99 },
    { id: 2, name: 'Product 2', price: 39.99 },
    { id: 3, name: 'Product 3', price: 49.99 },
  ]

  const handleAddToCart = async (product: Product) => {
    setAddingProductId(product.id)
    addToCart(product)
    // Simulate async operation for better UX
    await new Promise((resolve) => setTimeout(resolve, 300))
    setAddingProductId(null)
  }

  return (
    <div className="container">
      <h1>Products</h1>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <Link href={`/products/${product.id}`} className="product-link">
              <h2>{product.name}</h2>
              <p>{formatPrice(product.price)}</p>
            </Link>
            <button
              onClick={() => handleAddToCart(product)}
              disabled={addingProductId === product.id}
              className={addingProductId === product.id ? 'loading' : ''}
            >
              {addingProductId === product.id ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
