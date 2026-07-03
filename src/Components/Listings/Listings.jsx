import React from 'react'
import './Listings.css'

export default function Listings() {
  return (
    <div>
      <section className="section" id="Listings">
        <div className="wrap">
          <div className="sec-head ">
            <div>
              <span className="sec-num">01 / Listings</span>
              <h2>Featured Properties</h2>
            </div>
            <p>Each home is selected for architectural intent, light, and material honesty — not just square footage.</p>
          </div>

          <div className="prop-grid">

            <div className="prop-card ">
              <div className="prop-media">
                <span className="prop-tag">New Listing</span>
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" alt="The Minimalist Garden Studio exterior with greenery" />
                <div className="prop-price">₹ 68,000 / mo</div>
              </div>
              <div className="prop-body">
                <h3>The Minimalist Garden Studio</h3>
                <div className="prop-loc">Indiranagar, Bengaluru</div>
                <div className="prop-specs">
                  <span><b>1</b> BHK</span>
                  <span><b>640</b> sq ft</span>
                  <span><b>4th</b> floor</span>
                </div>
              </div>
            </div>

            <div className="prop-card ">
              <div className="prop-media">
                <span className="prop-tag">Penthouse</span>
                <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" alt="Mid-Century Penthouse with skyline view" />
                <div className="prop-price mono">₹ 1,85,000 / mo</div>
              </div>
              <div className="prop-body">
                <h3>Mid-Century Penthouse</h3>
                <div className="prop-loc">Worli, Mumbai</div>
                <div className="prop-specs">
                  <span><b>3</b> BHK</span>
                  <span><b>2,100</b> sq ft</span>
                  <span><b>18th</b> floor</span>
                </div>
              </div>
            </div>

            <div className="prop-card ">
              <div className="prop-media">
                <span className="prop-tag">Loft</span>
                <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80" alt="Modern Industrial Loft with exposed brick" />
                <div className="prop-price mono">₹ 92,500 / mo</div>
              </div>
              <div className="prop-body">
                <h3>Modern Industrial Loft</h3>
                <div className="prop-loc">Koregaon Park, Pune</div>
                <div className="prop-specs">
                  <span><b>2</b> BHK</span>
                  <span><b>1,150</b> sq ft</span>
                  <span><b>Duplex</b></span>
                </div>
              </div>
            </div>

            <div className="prop-card ">
              <div className="prop-media">
                <span className="prop-tag">Independent House</span>
                <img src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80" alt="The Courtyard House with private garden" />
                <div className="prop-price mono">₹ 2,40,000 / mo</div>
              </div>
              <div className="prop-body">
                <h3>The Courtyard House</h3>
                <div className="prop-loc">Jubilee Hills, Hyderabad</div>
                <div className="prop-specs">
                  <span><b>4</b> BHK</span>
                  <span><b>3,400</b> sq ft</span>
                  <span><b>2</b> floors</span>
                </div>
              </div>
            </div>

            <div className="prop-card ">
              <div className="prop-media">
                <span className="prop-tag">Apartment</span>
                <img src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80" alt="The Linen Apartment with soft natural tones" />
                <div className="prop-price mono">₹ 54,000 / mo</div>
              </div>
              <div className="prop-body">
                <h3>The Linen Apartment</h3>
                <div className="prop-loc">Anna Nagar, Chennai</div>
                <div className="prop-specs">
                  <span><b>2</b> BHK</span>
                  <span><b>980</b> sq ft</span>
                  <span><b>7th</b> floor</span>
                </div>
              </div>
            </div>

            <div className="prop-card ">
              <div className="prop-media">
                <span className="prop-tag">Studio</span>
                <img src="https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800&q=80" alt="The Glasshouse Studio with floor to ceiling windows" />
                <div className="prop-price mono">₹ 49,000 / mo</div>
              </div>
              <div className="prop-body">
                <h3>The Glasshouse Studio</h3>
                <div className="prop-loc">HSR Layout, Bengaluru</div>
                <div className="prop-specs">
                  <span><b>1</b> BHK</span>
                  <span><b>520</b> sq ft</span>
                  <span><b>Ground</b> floor</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}