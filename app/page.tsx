import Link from 'next/link'

export default function Home() {
  return (
    <main className="container">
      <div className="hero">
        <h1>Welcome to Awesome Ecommerce</h1>
        <p className="hero-subtitle">Your one-stop shop for everything you need.</p>
        <div className="hero-actions">
          <Link href="/products" className="cta-button">
            Browse Products
          </Link>
        </div>
      </div>
      <div className="features">
        <div className="feature-card">
          <h2>Fast Shipping</h2>
          <p>Get your orders delivered quickly and safely.</p>
        </div>
        <div className="feature-card">
          <h2>Quality Products</h2>
          <p>We only offer the best quality items.</p>
        </div>
        <div className="feature-card">
          <h2>Easy Returns</h2>
          <p>Hassle-free returns within 30 days.</p>
        </div>
      </div>
    </main>
  )
}
