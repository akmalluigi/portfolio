import { useState } from "react"
import "./Navbar.css"
//
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = ["Home", "About", "Skills", "Projects", "Education", "Certificates", "Contact"]

  return (
    <nav className="nav">
      <div className="nav-inner">

        <a href="#home" className="logo">Portfolio</a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`}>{link}</a>
            </li>
          ))}
        </ul>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <ul className="mobile-menu">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar