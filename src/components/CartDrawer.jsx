import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { Link } from 'react-router-dom'
import './CartDrawer.css'

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, total, isOpen, setIsOpen, clearCart } = useCart()

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)} />
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2 className="cart-title">Your Bag <span>({items.length})</span></h2>
          <button onClick={() => setIsOpen(false)} className="cart-close" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={40} strokeWidth={1} />
              <p>Your bag is empty</p>
              <button className="btn-primary" onClick={() => setIsOpen(false)}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="cart-items">
              {items.map(item => (
                <li key={item.key} className="cart-item">
                  <div className="cart-item-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <div>
                        <p className="cart-item-name">{item.name}</p>
                        <p className="cart-item-size">Size: {item.size}</p>
                      </div>
                      <button onClick={() => removeItem(item.key)} className="cart-item-remove" aria-label="Remove">
                        <X size={14} />
                      </button>
                    </div>
                    <div className="cart-item-bottom">
                      <div className="qty-control">
                        <button onClick={() => updateQuantity(item.key, item.quantity - 1)} aria-label="Decrease">
                          <Minus size={12} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.key, item.quantity + 1)} aria-label="Increase">
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="cart-item-price">${(item.price * item.quantity).toFixed(0)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span>${total.toFixed(0)}</span>
            </div>
            <p className="cart-shipping-note">Shipping & taxes calculated at checkout</p>
            <Link to="/checkout" className="btn-checkout" onClick={() => setIsOpen(false)}>
              Checkout <ArrowRight size={16} />
            </Link>
            <button className="cart-continue" onClick={() => setIsOpen(false)}>
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
