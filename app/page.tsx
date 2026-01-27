import Link from 'next/link'

export const metadata = {
  title: 'Awesome Ecommerce - Your One-Stop Shop',
  description: 'Shop the best products with fast shipping, quality guarantee, and easy returns.',
}

export default function Home() {
  return (
    <main className="container">
      <div className="hero">
        <h1>Welcome to Awesome Ecommerce</h1>
        <p className="hero-subtitle">Your one-stop shop for everything you need.</p>
        <div className="hero-actions">
          <Link href="/products" className="cta-button" aria-label="Browse our product catalog">
            Browse Products
          </Link>
        </div>
      </div>
      <section className="features" aria-label="Features">
        <article className="feature-card">
          <h2>Fast Shipping</h2>
          <p>Get your orders delivered quickly and safely.</p>
        </article>
        <article className="feature-card">
          <h2>Quality Products</h2>
          <p>We only offer the best quality items.</p>
        </article>
        <article className="feature-card">
          <h2>Easy Returns</h2>
          <p>Hassle-free returns within 30 days.</p>
        </article>
      </section>
    </main>
  )
}
