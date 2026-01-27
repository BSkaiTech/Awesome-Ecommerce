import Link from 'next/link'

export default function Home() {
  return (
    <main className="container">
      <h1>Welcome to Awesome Ecommerce</h1>
      <p>Your one-stop shop for everything you need.</p>
      <Link href="/products">Browse Products</Link>
    </main>
  )
}
