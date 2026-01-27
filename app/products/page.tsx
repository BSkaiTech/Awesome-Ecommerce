import { Product } from '@/types/product'
import { formatPrice } from '@/lib/utils'

export default function ProductsPage() {
  const products: Product[] = [
    { id: 1, name: 'Product 1', price: 29.99 },
    { id: 2, name: 'Product 2', price: 39.99 },
    { id: 3, name: 'Product 3', price: 49.99 },
  ]

  return (
    <div className="container">
      <h1>Products</h1>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <h2>{product.name}</h2>
            <p>{formatPrice(product.price)}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}
