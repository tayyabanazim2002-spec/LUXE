import { Link } from 'react-router-dom'
import { ArrowRight, Package, RefreshCw, Shield } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import './Home.css'

const featured = products.filter(p => p.featured).slice(0, 4)

export default function Home() {
  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=85"
            alt="Hero"
          />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <p className="hero-eyebrow">New Collection — 2025</p>
            <h1 className="hero-headline">
              Refined luxury,<br />
              <em>consciously crafted</em>
            </h1>
            <p className="hero-sub">
              Each piece tells a story of exceptional materials, thoughtful construction, and enduring style.
            </p>
            <div className="hero-cta">
              <Link to="/shop" className="btn-hero-primary">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link to="/collections" className="btn-hero-ghost">
                View Collections
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* Categories Strip */}
      <section className="categories-strip">
        <div className="container">
          <div className="cats-grid">
            {[
              { label: 'Outerwear', img: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&q=70', cat: 'outerwear' },
              { label: 'Tops', img: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400&q=70', cat: 'tops' },
              { label: 'Accessories', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=70', cat: 'accessories' },
              { label: 'Shoes', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=70', cat: 'shoes' },
            ].map((c) => (
              <Link to={`/shop?cat=${c.cat}`} key={c.cat} className="cat-card">
                <div className="cat-img">
                  <img src={c.img} alt={c.label} loading="lazy" />
                </div>
                <div className="cat-label">
                  <span>{c.label}</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Curated Selection</p>
              <h2 className="section-title">Featured Pieces</h2>
            </div>
            <Link to="/shop" className="section-link">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="products-grid">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Banner */}
      <section className="editorial">
        <div className="container">
          <div className="editorial-inner">
            <div className="editorial-img">
              <img
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80"
                alt="Editorial"
                loading="lazy"
              />
            </div>
            <div className="editorial-text">
              <p className="editorial-eyebrow">Our Philosophy</p>
              <h2 className="editorial-headline">
                Quality over quantity, always.
              </h2>
              <p className="editorial-body">
                We believe in a wardrobe of fewer, better pieces. Each item in our collection is chosen for its exceptional craftsmanship, longevity, and the feeling it creates when you put it on.
              </p>
              <p className="editorial-body">
                Our partnerships with independent ateliers across Italy, France, and Portugal mean every garment carries the DNA of its maker.
              </p>
              <Link to="/about" className="editorial-link">
                Our Story <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-grid">
            {[
              { icon: Package, title: 'Free Shipping', sub: 'On orders over $150' },
              { icon: RefreshCw, title: 'Easy Returns', sub: '30-day return policy' },
              { icon: Shield, title: 'Secure Payment', sub: 'SSL encrypted checkout' },
            ].map((t) => (
              <div key={t.title} className="trust-item">
                <t.icon size={24} strokeWidth={1.5} />
                <div>
                  <h4>{t.title}</h4>
                  <p>{t.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
