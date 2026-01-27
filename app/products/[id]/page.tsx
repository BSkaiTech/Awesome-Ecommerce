'use client'

import { useParams } from 'next/navigation'
import { useCart } from '@/contexts/CartContext'
import { useToast } from '@/contexts/ToastContext'
import { getProductById } from '@/lib/products'
import { formatPrice } from '@/lib/utils'
import { useState } from 'react'
import Link from 'next/link'

export default function ProductDetailPage() {
  const params = useParams()
  const { addToCart } = useCart()
  const { showToast } = useToast()
  const [addingToCart, setAddingToCart] = useState(false)

  const productId = parseInt(params.id as string)
  const product = getProductById(productId)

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
      <nav aria-label="Breadcrumb">
        <Link href="/products" className="back-link">
          ← Back to Products
        </Link>
      </nav>
      <article className="product-detail">
        <div className="product-detail-image">
          <div className="product-image-placeholder" role="img" aria-label={`${product.name} product image`}>
            {product.image ? (
              <img src={product.image} alt={product.name} />
            ) : (
              <span>No Image</span>
            )}
          </div>
        </div>
        <div className="product-detail-info">
          {product.category && (
            <span className="product-category" aria-label={`Category: ${product.category}`}>
              {product.category}
            </span>
          )}
          <h1>{product.name}</h1>
          <p className="product-price" aria-label={`Price: ${formatPrice(product.price)}`}>
            {formatPrice(product.price)}
          </p>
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
              aria-label={`Add ${product.name} to shopping cart`}
            >
              {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}
