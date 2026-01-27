'use client'

import { useCart } from '@/contexts/CartContext'
import { useToast } from '@/contexts/ToastContext'
import { formatPrice } from '@/lib/utils'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, getTotalPrice } =
    useCart()
  const { showToast } = useToast()

  const handleRemoveFromCart = (productId: number, productName: string) => {
    removeFromCart(productId)
    showToast(`${productName} removed from cart`, 'info')
  }

  const handleClearCart = () => {
    clearCart()
    showToast('Cart cleared', 'info')
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        {items.length > 0 && (
          <button onClick={handleClearCart} className="clear-cart-btn">
            Clear Cart
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty</p>
          <a href="/products" className="browse-products-link">
            Browse Products
          </a>
        </div>
      ) : (
        <>
          <ul className="cart-items">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">{formatPrice(item.price)}</p>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-item-total">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                  <button
                    onClick={() => handleRemoveFromCart(item.id, item.name)}
                    className="remove-btn"
                    aria-label="Remove item"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <div className="cart-total">
              <strong>Total: {formatPrice(getTotalPrice())}</strong>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
