'use client'

import { useParams, useRouter } from 'next/navigation'
import { useCart } from '@/contexts/CartContext'
import { useToast } from '@/contexts/ToastContext'
import { Product } from '@/types/product'
import { formatPrice } from '@/lib/utils'
import { useState } from 'react'
import Link from 'next/link'

// Mock product data - in a real app, this would come from an API
const products: Product[] = [
  {
    id: 1,
    name: 'Product 1',
    description: 'High-quality product with excellent features. Perfect for everyday use.',
    price: 29.99,
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Product 2',
    description: 'Premium product designed for professionals. Built to last.',
    price: 39.99,
    category: 'Electronics',
  },
  {
    id: 3,
    name: 'Product 3',
    description: 'Innovative product with cutting-edge technology. A must-have item.',
    price: 49.99,
    category: 'Electronics',
  },
]

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addToCart } = useCart()
  const { showToast } = useToast()
  const [addingToCart, setAddingToCart] = useState(false)

  const productId = parseInt(params.id as string)
  const product = products.find((p) => p.id === productId)

  if (!product) {
    return (
      <div className="container">
        <div className="product-not-found">
          <h1>Product Not Found</h1>
          <p>The product you're looking for doesn't exist.</p>
          <Link href="/products" className="back-link">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = async () => {
    try {
      setAddingToCart(true)
      addToCart(product)
      await new Promise((resolve) => setTimeout(resolve, 300))
      showToast(`${product.name} added to cart!`, 'success')
    } catch (error) {
      showToast('Failed to add product to cart', 'error')
    } finally {
      setAddingToCart(false)
    }
  }

  return (
    <div className="container">
      <Link href="/products" className="back-link">
        ← Back to Products
      </Link>
      <div className="product-detail">
        <div className="product-detail-image">
          <div className="product-image-placeholder">
            {product.image ? (
              <img src={product.image} alt={product.name} />
            ) : (
              <span>No Image</span>
            )}
          </div>
        </div>
        <div className="product-detail-info">
          {product.category && (
            <span className="product-category">{product.category}</span>
          )}
          <h1>{product.name}</h1>
          <p className="product-price">{formatPrice(product.price)}</p>
          {product.description && (
            <div className="product-description">
              <h2>Description</h2>
              <p>{product.description}</p>
            </div>
          )}
          <div className="product-actions">
            <button
              onClick={handleAddToCart}
              disabled={addingToCart}
              className={`add-to-cart-btn ${addingToCart ? 'loading' : ''}`}
            >
              {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
