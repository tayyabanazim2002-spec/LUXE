import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { Check, ChevronLeft } from 'lucide-react'
import './Checkout.css'

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const [placed, setPlaced] = useState(false)
  const [form, setForm] = useState({
    email: '', firstName: '', lastName: '', address: '',
    city: '', country: '', zip: '', card: '', expiry: '', cvv: ''
  })

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setPlaced(true)
    clearCart()
  }

  if (placed) {
    return (
      <main className="checkout-page">
        <div className="container checkout-success">
          <div className="success-icon"><Check size={32} /></div>
          <h1 className="success-title">Order Confirmed</h1>
          <p className="success-msg">Thank you for your order. A confirmation email will be sent shortly.</p>
          <Link to="/shop" className="btn-back-shop">Continue Shopping</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <Link to="/shop" className="checkout-back">
            <ChevronLeft size={16} /> Continue Shopping
          </Link>
          <h1 className="checkout-title">Checkout</h1>
        </div>

        <div className="checkout-grid">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h2>Contact</h2>
              <div className="field">
                <label>Email Address</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
              </div>
            </div>

            <div className="form-section">
              <h2>Shipping</h2>
              <div className="fields-row">
                <div className="field">
                  <label>First Name</label>
                  <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Jane" required />
                </div>
                <div className="field">
                  <label>Last Name</label>
                  <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Smith" required />
                </div>
              </div>
              <div className="field">
                <label>Address</label>
                <input name="address" value={form.address} onChange={handleChange} placeholder="123 Main Street" required />
              </div>
              <div className="fields-row">
                <div className="field">
                  <label>City</label>
                  <input name="city" value={form.city} onChange={handleChange} placeholder="New York" required />
                </div>
                <div className="field">
                  <label>Postal Code</label>
                  <input name="zip" value={form.zip} onChange={handleChange} placeholder="10001" required />
                </div>
              </div>
              <div className="field">
                <label>Country</label>
                <select name="country" value={form.country} onChange={handleChange} required>
                  <option value="">Select country</option>
                  <option value="us">United States</option>
                  <option value="gb">United Kingdom</option>
                  <option value="fr">France</option>
                  <option value="it">Italy</option>
                  <option value="de">Germany</option>
                  <option value="pk">Pakistan</option>
                  <option value="ca">Canada</option>
                  <option value="au">Australia</option>
                </select>
              </div>
            </div>

            <div className="form-section">
              <h2>Payment</h2>
              <div className="field">
                <label>Card Number</label>
                <input name="card" value={form.card} onChange={handleChange} placeholder="4242 4242 4242 4242" required maxLength={19} />
              </div>
              <div className="fields-row">
                <div className="field">
                  <label>Expiry</label>
                  <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM / YY" required maxLength={7} />
                </div>
                <div className="field">
                  <label>CVV</label>
                  <input name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" required maxLength={4} />
                </div>
              </div>
            </div>

            <button type="submit" className="btn-place-order" disabled={items.length === 0}>
              Place Order — ${(total * 1.08).toFixed(0)}
            </button>
          </form>

          <aside className="order-summary">
            <h2>Order Summary</h2>
            <ul className="summary-items">
              {items.map(item => (
                <li key={item.key} className="summary-item">
                  <div className="summary-item-img">
                    <img src={item.image} alt={item.name} />
                    <span className="summary-qty">{item.quantity}</span>
                  </div>
                  <div className="summary-item-info">
                    <p className="summary-name">{item.name}</p>
                    <p className="summary-size">Size: {item.size}</p>
                  </div>
                  <p className="summary-price">${(item.price * item.quantity).toFixed(0)}</p>
                </li>
              ))}
            </ul>
            {items.length === 0 && <p className="summary-empty">Your bag is empty.</p>}
            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${total.toFixed(0)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{total >= 150 ? 'Free' : '$12'}</span>
              </div>
              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${(total * 0.08).toFixed(0)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${(total * 1.08 + (total >= 150 ? 0 : 12)).toFixed(0)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
