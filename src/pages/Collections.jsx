import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import './Collections.css'

const collections = [
  {
    id: 1,
    name: 'The Wardrobe Essentials',
    subtitle: 'Timeless pieces that form the foundation of every great wardrobe.',
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
    count: 24,
    tag: 'Curated'
  },
  {
    id: 2,
    name: 'Italian Craftsmanship',
    subtitle: 'Sourced from the finest ateliers across Florence, Milan, and Rome.',
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    count: 16,
    tag: 'Exclusive'
  },
  {
    id: 3,
    name: 'The Resort Edit',
    subtitle: 'Effortless elegance for sun-drenched days and warm evenings.',
    img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
    count: 18,
    tag: 'New'
  },
  {
    id: 4,
    name: 'Monochrome Studies',
    subtitle: 'A study in the power of restraint. Black, white, and the space between.',
    img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    count: 12,
    tag: 'Seasonal'
  },
]

export default function Collections() {
  return (
    <main className="collections-page">
      <div className="collections-hero">
        <div className="container">
          <p className="coll-eyebrow">Curated Edits</p>
          <h1 className="coll-title">Collections</h1>
          <p className="coll-sub">Stories told through fabric, form, and feeling.</p>
        </div>
      </div>

      <div className="container">
        <div className="coll-grid">
          {collections.map((c, i) => (
            <Link to="/shop" key={c.id} className={`coll-card ${i === 0 ? 'featured' : ''}`}>
              <div className="coll-img">
                <img src={c.img} alt={c.name} loading="lazy" />
                <span className="coll-tag">{c.tag}</span>
              </div>
              <div className="coll-info">
                <div>
                  <h2 className="coll-name">{c.name}</h2>
                  <p className="coll-sub-text">{c.subtitle}</p>
                  <p className="coll-count">{c.count} pieces</p>
                </div>
                <span className="coll-arrow">
                  Explore <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
