import React, { useState, useEffect } from 'react';
import './Header.css';

const navItems = [
  { id: 'Listings', label: 'Properties' },
  { id: 'Locality', label: 'insights' },
  { id: 'Svisit', label: 'Schedule a Visit' },
];

const SECTIONS = navItems.map(item => item.id);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState();

  const toggleMenu = () => setMenuOpen(!menuOpen);


  return (
    <header className="navbar-header">
      <nav className="navbar navbar-expand-lg navbar-light">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#Home">
            <span className="brand-bracket">Dwelling</span>
          </a>

          <div
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div
            className={`collapse navbar-collapse ${menuOpen ? 'show' : ''
              }`}
            id="navbarNav"
          >
            <ul
              className={`navbar-nav ms-auto nav-links ${menuOpen ? 'mobile-nav' : ''
                }`}
            >
              {navItems.map((item) => (
                <li className="nav-item" key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? 'active' : ''
                      }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}