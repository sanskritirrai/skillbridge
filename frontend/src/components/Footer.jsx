
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <div className="brand-icon">SB</div>
            <span>Skill<span className="brand-highlight">Bridge</span></span>
          </Link>

          <p>
            Empowering learners with skills, knowledge and confidence
            to build a better future.
          </p>

          <div className="social-links">
            <a href="https://www.instagram.com/">Instagram</a>
            <a href="https://www.linkedin.com/">LinkedIn</a>
            <a href="https://twitter.com/">Twitter</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Platform</h4>
          <a href="#courses">Explore Courses</a>
          <Link to="/register">Become a Student</Link>
          <Link to="/register">Become an Instructor</Link>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <a href="#about">About Us</a>
          <a href="#footer">Contact</a>
          <a href="#footer">Privacy Policy</a>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <a href="#footer">Help Center</a>
          <a href="#footer">FAQs</a>
          <a href="#footer">Terms & Conditions</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 SkillBridge. All rights reserved.</p>
        <p>Learn. Build. Grow.</p>
      </div>
    </footer>
  )
}

export default Footer
