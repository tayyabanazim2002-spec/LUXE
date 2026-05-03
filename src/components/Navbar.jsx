import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingBag, Menu, X, Search } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { count, setIsOpen } = useCart()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const links = [
    { to: '/shop', label: 'Shop' },
    { to: '/collections', label: 'Collections' },
    { to: '/about', label: 'About' },
  ]

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner container">
          <button className="nav-icon-btn mobile-only" onClick={() => setMenuOpen(true)} aria-label="Menu">
            <Menu size={20} />
          </button>

          <div className="nav-links desktop-only">
            {links.map(l => (
              <Link key={l.to} to={l.to} className={`nav-link ${location.pathname.startsWith(l.to) ? 'active' : ''}`}>
                {l.label}
              </Link>
            ))}
          </div>

          <Link to="/" className="nav-logo">LUXE</Link>

          <div className="nav-actions">
            <Link to="/shop" className="nav-icon-btn" aria-label="Search">
              <Search size={18} />
            </Link>
            <button className="nav-icon-btn cart-btn" onClick={() => setIsOpen(true)} aria-label="Cart">
              <ShoppingBag size={18} />
              {count > 0 && <span className="cart-badge">{count}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <span className="nav-logo">LUXE</span>
          <button onClick={() => setMenuOpen(false)} aria-label="Close">
            <X size={22} />
          </button>
        </div>
        <nav className="mobile-nav">
          {links.map(l => (
            <Link key={l.to} to={l.to} className="mobile-nav-link">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-footer">
          <Link to="/shop" className="mobile-nav-link small">New Arrivals</Link>
          <Link to="/shop" className="mobile-nav-link small">Sale</Link>
        </div>
      </div>
      {menuOpen && <div className="menu-overlay" onClick={() => setMenuOpen(false)} />}
    </>
  )
}
