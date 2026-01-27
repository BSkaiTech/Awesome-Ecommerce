'use client'

import { formatPrice } from '@/lib/utils'
import { products } from '@/lib/products'
import { useCart } from '@/contexts/CartContext'
import { useToast } from '@/contexts/ToastContext'
import { useState } from 'react'
import Link from 'next/link'

export default function ProductsPage() {
  const { addToCart } = useCart()
  const { showToast } = useToast()
  const [addingProductId, setAddingProductId] = useState<number | null>(null)

  const handleAddToCart = async (product: Product) => {
    try {
      setAddingProductId(product.id)
      addToCart(product)
      // Simulate async operation for better UX
      await new Promise((resolve) => setTimeout(resolve, 300))
      showToast(`${product.name} added to cart!`, 'success')
    } catch (error) {
      showToast('Failed to add product to cart', 'error')
    } finally {
      setAddingProductId(null)
    }
  }

  return (
    <div className="container">
      <h1>Products</h1>
      <div className="products-grid" role="list">
        {products.map((product) => (
          <article key={product.id} className="product-card" role="listitem">
            <Link href={`/products/${product.id}`} className="product-link">
              <h2>{product.name}</h2>
              <p>{formatPrice(product.price)}</p>
            </Link>
            <button
              onClick={() => handleAddToCart(product)}
              disabled={addingProductId === product.id}
              className={addingProductId === product.id ? 'loading' : ''}
              aria-label={`Add ${product.name} to cart`}
            >
              {addingProductId === product.id ? 'Adding...' : 'Add to Cart'}
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}
