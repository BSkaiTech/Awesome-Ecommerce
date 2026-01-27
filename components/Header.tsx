'use client'

import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'

export default function Header() {
  const { getTotalItems } = useCart()
  const totalItems = getTotalItems()

  return (
    <header className="header" role="banner">
      <nav role="navigation" aria-label="Main navigation">
        <Link href="/" aria-label="Home page">Home</Link>
        <Link href="/products" aria-label="Browse products">Products</Link>
        <Link href="/cart" className="cart-link" aria-label={`Shopping cart with ${totalItems} items`}>
          Cart
          {totalItems > 0 && (
            <span className="cart-badge" aria-label={`${totalItems} items in cart`}>
              {totalItems}
            </span>
          )}
        </Link>
      </nav>
    </header>
  )
}
