import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import './About.css'

export default function About() {
  return (
    <main className="about-page">
      <div className="about-hero">
        <div className="about-hero-bg">
          <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80" alt="Atelier" />
          <div className="about-hero-overlay" />
        </div>
        <div className="container about-hero-content">
          <p className="about-eyebrow">Our Story</p>
          <h1 className="about-title">Crafted with<br /><em>intention</em></h1>
        </div>
      </div>

      <div className="container">
        <section className="about-intro">
          <div className="about-intro-text">
            <p>
              LUXE was born from a simple belief: that truly exceptional clothing should be accessible to those who appreciate the difference. Not luxury for its own sake, but quality that you can feel in every seam, every fiber, every thoughtful detail.
            </p>
            <p>
              Founded in 2018, we partner exclusively with family-run workshops and independent ateliers who share our obsession with materials and craftsmanship. Every piece in our collection is chosen after rigorous testing and often years of relationship building with the makers behind it.
            </p>
          </div>
          <div className="about-intro-stat">
            <div className="stat">
              <span className="stat-num">47</span>
              <span className="stat-label">Artisan Partners</span>
            </div>
            <div className="stat">
              <span className="stat-num">12</span>
              <span className="stat-label">Countries</span>
            </div>
            <div className="stat">
              <span className="stat-num">98%</span>
              <span className="stat-label">Customer Satisfaction</span>
            </div>
          </div>
        </section>

        <section className="about-values">
          <div className="values-header">
            <p className="section-eyebrow">What We Stand For</p>
            <h2 className="section-title-sm">Our Values</h2>
          </div>
          <div className="values-grid">
            {[
              {
                num: '01',
                title: 'Radical Transparency',
                body: 'We publish the full supply chain of every item we sell. You deserve to know exactly who made your clothes and how.'
              },
              {
                num: '02',
                title: 'Enduring Quality',
                body: 'We design for decades, not seasons. Our pieces are built to age beautifully and outlast trends by years.'
              },
              {
                num: '03',
                title: 'Fair Compensation',
                body: 'Every maker in our supply chain is paid a living wage. We audit our partners annually and publish the results.'
              },
            ].map(v => (
              <div key={v.num} className="value-card">
                <span className="value-num">{v.num}</span>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-body">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-team">
          <div className="team-text">
            <p className="section-eyebrow">The People</p>
            <h2 className="section-title-sm">Built by people<br />who care deeply.</h2>
            <p className="team-body">
              Our small team of buyers, stylists, and material scientists travel the world sourcing pieces that meet our exacting standards. We're a company of fewer than 30 people, and we plan to keep it that way.
            </p>
            <Link to="/shop" className="about-cta">
              Explore the Collection <ArrowRight size={14} />
            </Link>
          </div>
          <div className="team-img">
            <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=700&q=80" alt="Our team" loading="lazy" />
          </div>
        </section>
      </div>
    </main>
  )
}
