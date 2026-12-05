
import { Link } from 'react-router-dom'
import { GraduationCap, Menu, X } from 'lucide-react'
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand">
          <div className="brand-icon">
            <GraduationCap size={25} />
          </div>
          <span>Skill<span className="brand-highlight">Bridge</span></span>
        </Link>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <a href="#courses" onClick={() => setMenuOpen(false)}>Explore Courses</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#footer" onClick={() => setMenuOpen(false)}>Contact</a>
          <div className="mobile-actions">
            <Link to="/login" className="nav-login">Log In</Link>
            <Link to="/register" className="primary-btn">Get Started</Link>
          </div>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="nav-login">Log In</Link>
          <Link to="/register" className="primary-btn nav-cta">Get Started</Link>
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
