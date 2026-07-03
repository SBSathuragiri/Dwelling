import React, { useState } from 'react'
import './Locality.css'

const AREAS = [
  {
    name: 'Indiranagar, Bengaluru',
    pin: '560038',
    ppsf: '₹ 11,200',
    trend: 6.4,
    metro: '0.6 km',
    commute: '22 min',
    walk: 88,
    safety: 92,
    green: 64,
    amenities: ['Metro · 0.6 km', 'Hospital · 1.1 km', 'Mall · 0.9 km', 'Park · 0.4 km', 'School · 1.3 km'],
  },
  {
    name: 'Worli, Mumbai',
    pin: '400018',
    ppsf: '₹ 24,800',
    trend: 9.1,
    metro: '0.3 km',
    commute: '14 min',
    walk: 94,
    safety: 96,
    green: 41,
    amenities: ['Metro · 0.3 km', 'Sea Link · 2 km', 'Mall · 0.5 km', 'Hospital · 1.0 km', 'Gym · 0.2 km'],
  },
  {
    name: 'Koregaon Park, Pune',
    pin: '411001',
    ppsf: '₹ 9,650',
    trend: -1.8,
    metro: '1.4 km',
    commute: '26 min',
    walk: 76,
    safety: 84,
    green: 73,
    amenities: ['IT Park · 2.1 km', 'Café Strip · 0.3 km', 'Park · 0.6 km', 'Hospital · 1.8 km'],
  },
  {
    name: 'Jubilee Hills, Hyderabad',
    pin: '500033',
    ppsf: '₹ 13,400',
    trend: 4.2,
    metro: '2.0 km',
    commute: '19 min',
    walk: 71,
    safety: 90,
    green: 58,
    amenities: ['Golf Course · 1.2 km', 'Mall · 0.8 km', 'Hospital · 0.9 km', 'School · 1.5 km'],
  },
]

function ScoreRow({ label, value }) {
  return (
    <div className="score-row">
      <div className="score-label">{label}</div>
      <div className="score-track">
        <div className="score-fill" style={{ width: `${value}%` }}></div>
      </div>
      <div className="score-val">{value}</div>
    </div>
  )
}

export default function Locality() {
  const [activeArea, setActiveArea] = useState(0)
  const area = AREAS[activeArea]
  const isUp = area.trend >= 0

  return (
    <section className="section alt" id="Locality">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <span className="sec-num">02 / Market Data</span>
            <h2>Locality Insights</h2>
          </div>
          <p>Live-simulated neighborhood data so you can judge a location the way you'd judge the home itself.</p>
        </div>

        <div className="insights-layout">
          <div className="area-select reveal">
            {AREAS.map((a, i) => (
              <button
                key={a.name}
                className={`area-btn ${i === activeArea ? 'active' : ''}`}
                onClick={() => setActiveArea(i)}
              >
                {a.name} <span className="mono">{a.pin}</span>
              </button>
            ))}
          </div>

          <div className="insight-panel reveal">
            <div className="insight-grid">
              <div className="insight-cell">
                <div className="lbl">Avg. Price / Sq Ft</div>
                <div className="val mono">{area.ppsf}</div>
              </div>
              <div className="insight-cell">
                <div className="lbl">12-Month Trend</div>
                <div className="val">
                  <span className={`trend ${isUp ? 'up' : 'down'}`}>
                    {isUp ? '↑' : '↓'} {Math.abs(area.trend)}%
                  </span>
                </div>
              </div>
              <div className="insight-cell">
                <div className="lbl">Nearest Metro</div>
                <div className="val mono">{area.metro}</div>
              </div>
              <div className="insight-cell">
                <div className="lbl">Avg. Commute (CBD)</div>
                <div className="val mono">{area.commute}</div>
              </div>
            </div>

            <ScoreRow label="Walkability" value={area.walk} />
            <ScoreRow label="Neighborhood Safety" value={area.safety} />
            <ScoreRow label="Green Cover" value={area.green} />

            <div className="amenity-row">
              {area.amenities.map((tag) => (
                <div className="amenity-pill" key={tag}>{tag}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}