import React, { useState } from 'react'
import './Svisit.css'

const PROPERTIES = [
  'Minimalist Garden Studio',
  'Mid-Century Penthouse',
  'Modern Industrial Loft',
  'Courtyard House',
  'Other',
]

export default function Svisit() {
  const [selectedProperty, setSelectedProperty] = useState(PROPERTIES[0])
  const [submitted, setSubmitted] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section" id="Svisit">
      <div className="wrap contact-layout">
        <div className="contact-side reveal">
          <span className="sec-num">03 / Site Visit</span>
          <h2>Schedule a Visit</h2>
          <p>Pick a property, choose a time that works for you, and one of our consultants will confirm your walkthrough within a few hours.</p>

          <div className="contact-detail"><div className="lbl">Hours</div><div>Mon – Sat, 9:00 AM – 7:00 PM IST</div></div>
          <div className="contact-detail"><div className="lbl">Call</div><div>+91 98 7654 3210</div></div>
          <div className="contact-detail"><div className="lbl">Email</div><div>query@dwelling.app</div></div>
          <div className="contact-detail"><div className="lbl">Studio</div><div>4th Floor, Lakefront Terraces, Bengaluru</div></div>
        </div>

        <form className="form-card reveal" onSubmit={handleSubmit}>
          <div className="field">
            <label>Select a property</label>
            <div className="property-pick">
              {PROPERTIES.map((p) => (
                <div
                  key={p}
                  className={`pp-opt ${selectedProperty === p ? 'selected' : ''}`}
                  onClick={() => setSelectedProperty(p)}
                >
                  {p}
                </div>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="fname">Full name</label>
              <input id="fname" type="text" placeholder="Aanya Sharma" required />
            </div>
            <div className="field">
              <label htmlFor="fphone">Phone number</label>
              <input id="fphone" type="tel" placeholder="+91 98765 43210" required />
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="fdate">Preferred date</label>
              <input id="fdate" type="date" min={today} required />
            </div>
            <div className="field">
              <label htmlFor="ftime">Preferred time</label>
              <select id="ftime" required defaultValue="">
                <option value="" disabled>Select a slot</option>
                <option>10:00 AM – 11:00 AM</option>
                <option>12:00 PM – 1:00 PM</option>
                <option>3:00 PM – 4:00 PM</option>
                <option>5:30 PM – 6:30 PM</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="fmsg">Notes (optional)</label>
            <textarea id="fmsg" rows="3" placeholder="Anything our consultant should know before the visit?"></textarea>
          </div>

          <div className="submit-row">
            <button type="submit" className="submit-btn">
              {submitted ? 'Confirmed ✓' : 'Confirm Visit'}
            </button>
            <span className="submit-note">We'll text you a confirmation within 2 hours.</span>
          </div>

          <div className={`confirm-msg ${submitted ? 'show' : ''}`}>
            ✓ Visit request received — we'll be in touch shortly.
          </div>
        </form>
      </div>
    </section>
  )
}