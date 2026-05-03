import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import './ProductCard.css'

export default function ProductCard({ product, index = 0 }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && (
          <span className={`product-badge badge-${product.badge.toLowerCase().replace(' ', '-')}`}>
            {product.badge}
          </span>
        )}
        <div className="product-hover-overlay">
          <span className="product-quick-view">Quick View</span>
        </div>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-meta">
          <div className="product-rating">
            <Star size={12} fill="currentColor" />
            <span>{product.rating}</span>
            <span className="reviews">({product.reviews})</span>
          </div>
          <div className="product-price">
            <span className="price-current">${product.price}</span>
            {product.originalPrice && (
              <span className="price-original">${product.originalPrice}</span>
            )}
          </div>
        </div>
        <div className="product-colors">
          {product.colors.slice(0, 4).map((c, i) => (
            <span key={i} className="color-dot" style={{ background: c }} />
          ))}
          {product.colors.length > 4 && <span className="color-more">+{product.colors.length - 4}</span>}
        </div>
      </div>
    </Link>
  )
}
