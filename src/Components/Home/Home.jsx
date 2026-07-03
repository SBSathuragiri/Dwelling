import React from 'react'
import './Home.css'

export default function Home() {
  return (
    <section className="hero" id="Home">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow"><span className="seg"></span> Curated Real Estate, No. 04 — Working Professionals</div>
          <h1>A home should fit <em>your</em><br/>floor plan for life.</h1>
          <p className="hero-sub">Dwelling sources architecturally distinct apartments, lofts, and independent houses — each one verified, measured, and presented without the clutter of the typical listing site.</p>
          <div className="hero-cta-row">
            <a href="#Listings" className="btn-primary">View Featured Homes →</a>
            <a href="#Svisit" className="btn-ghost">Schedule a visit</a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat"><div className="num">128</div><div className="lbl">Verified listings across 6 cities</div></div>
            <div className="hero-stat"><div className="num">4.9</div><div className="lbl">Average client satisfaction score</div></div>
            <div className="hero-stat"><div className="num">11d</div><div className="lbl">Median days from visit to offer</div></div>
          </div>
        </div>

        <div className="blueprint-card">
          <span className="coord tl mono">PLAN — A.04</span>
          <span className="coord br mono">SCALE 1:80</span>
          <img className="blueprint-img" src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80" alt="Modern minimalist living room with large windows and natural light"/>
            <div className="blueprint-meta">
              <div>
                <div className="label">Featured Today</div>
                <div className="val">The Minimalist Garden Studio</div>
              </div>
              <div style={{textAlign: 'right'}}>
                <div className="label">Footprint</div>
                <div className="val mono">640 sq ft</div>
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}