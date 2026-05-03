import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Star, Minus, Plus, Heart, Share2, ChevronLeft, Check } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../hooks/useCart'
import ProductCard from '../components/ProductCard'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === Number(id))
  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [activeTab, setActiveTab] = useState('description')

  if (!product) {
    return (
      <div className="not-found">
        <p>Product not found.</p>
        <Link to="/shop">Back to Shop</Link>
      </div>
    )
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    addItem(product, selectedSize, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <main className="product-detail">
      <div className="container">
        <nav className="breadcrumb">
          <button onClick={() => navigate(-1)} className="breadcrumb-back">
            <ChevronLeft size={16} /> Back
          </button>
          <span className="breadcrumb-sep">/</span>
          <Link to="/shop">Shop</Link>
          <span className="breadcrumb-sep">/</span>
          <span>{product.name}</span>
        </nav>

        <div className="detail-grid">
          {/* Images */}
          <div className="detail-images">
            <div className="detail-main-img">
              <img src={product.image} alt={product.name} />
              {product.badge && (
                <span className={`product-badge badge-${product.badge.toLowerCase().replace(' ', '-')}`}>
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="detail-info">
            <p className="detail-category">{product.category}</p>
            <h1 className="detail-name">{product.name}</h1>

            <div className="detail-rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <span>{product.rating}</span>
              <span className="detail-reviews">({product.reviews} reviews)</span>
            </div>

            <div className="detail-price">
              <span className="price-large">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="price-original-lg">${product.originalPrice}</span>
                  <span className="price-save">
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            {/* Colors */}
            <div className="detail-option">
              <p className="option-label">Color</p>
              <div className="color-swatches">
                {product.colors.map((c, i) => (
                  <button key={i} className="color-swatch" style={{ background: c }} aria-label={`Color ${i+1}`} />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="detail-option">
              <div className="size-label-row">
                <p className="option-label">Size</p>
                <button className="size-guide-link">Size Guide</button>
              </div>
              <div className="size-swatches">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    className={`size-btn ${selectedSize === s ? 'active' : ''}`}
                    onClick={() => { setSelectedSize(s); setSizeError(false) }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && <p className="size-error">Please select a size</p>}
            </div>

            {/* Quantity */}
            <div className="detail-option">
              <p className="option-label">Quantity</p>
              <div className="qty-row">
                <div className="qty-control-lg">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} aria-label="Decrease">
                    <Minus size={14} />
                  </button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} aria-label="Increase">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="detail-actions">
              <button
                className={`btn-add-cart ${added ? 'added' : ''}`}
                onClick={handleAddToCart}
              >
                {added ? (
                  <><Check size={16} /> Added to Bag</>
                ) : (
                  'Add to Bag'
                )}
              </button>
              <button className="btn-wishlist" aria-label="Wishlist">
                <Heart size={18} />
              </button>
            </div>

            {/* Tabs */}
            <div className="detail-tabs">
              <div className="tab-headers">
                {['description', 'details', 'shipping'].map(t => (
                  <button
                    key={t}
                    className={`tab-header ${activeTab === t ? 'active' : ''}`}
                    onClick={() => setActiveTab(t)}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
              <div className="tab-content">
                {activeTab === 'description' && <p>{product.description}</p>}
                {activeTab === 'details' && (
                  <ul className="detail-list">
                    {product.details.map((d, i) => <li key={i}>{d}</li>)}
                  </ul>
                )}
                {activeTab === 'shipping' && (
                  <div>
                    <p>Free standard shipping on orders over $150. Express and overnight options available at checkout.</p>
                    <p style={{marginTop: '12px'}}>Free returns within 30 days. Items must be unworn, unwashed, and in original packaging.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="related-section">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">You may also like</p>
                <h2 className="section-title">Related Pieces</h2>
              </div>
              <Link to="/shop" className="section-link">View All</Link>
            </div>
            <div className="related-grid">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
