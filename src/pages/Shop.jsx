import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'
import './Shop.css'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

export default function Shop() {
  const [searchParams] = useSearchParams()
  const initCat = searchParams.get('cat') || 'all'
  const [activeCategory, setActiveCategory] = useState(initCat)
  const [sort, setSort] = useState('featured')
  const [search, setSearch] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let list = [...products]
    if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory)
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'rating': list.sort((a, b) => b.rating - a.rating); break
      default: break
    }
    return list
  }, [activeCategory, sort, search])

  return (
    <main className="shop-page">
      <div className="shop-hero">
        <div className="container">
          <p className="shop-eyebrow">All Products</p>
          <h1 className="shop-title">The Collection</h1>
        </div>
      </div>

      <div className="container">
        {/* Controls */}
        <div className="shop-controls">
          <div className="shop-search">
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')} className="search-clear">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="shop-filters-row">
            <div className="cat-tabs">
              {categories.map(c => (
                <button
                  key={c.id}
                  className={`cat-tab ${activeCategory === c.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="sort-select-wrap">
              <label>Sort:</label>
              <select value={sort} onChange={e => setSort(e.target.value)}>
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="shop-results-bar">
            <span>{filtered.length} products</span>
          </div>
        </div>

        {/* Products */}
        {filtered.length > 0 ? (
          <div className="shop-grid">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="shop-empty">
            <p>No products found.</p>
            <button onClick={() => { setActiveCategory('all'); setSearch('') }}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
