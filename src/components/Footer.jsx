import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="footer__gold-rule" />
      <div className="footer__container container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-text">Urban</span>
              <span className="footer__logo-accent">Ranches</span>
            </Link>
            <p className="footer__description">
              Your trusted partner in premium real estate. Discover luxury properties, 
              exclusive estates, and investment opportunities that define modern living.
            </p>
            <div className="footer__social">
              <a href="#" aria-label="Facebook" className="footer__social-link"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram" className="footer__social-link"><FaInstagram /></a>
              <a href="#" aria-label="Twitter" className="footer__social-link"><FaTwitter /></a>
              <a href="#" aria-label="LinkedIn" className="footer__social-link"><FaLinkedinIn /></a>
            </div>
          </div>

          <div className="footer__links-section">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__links-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/book-appointment">Book Appointment</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer__links-section">
            <h4 className="footer__heading">Property Types</h4>
            <ul className="footer__links-list">
              <li><Link to="/projects?category=Residential">Residential</Link></li>
              <li><Link to="/projects?category=Commercial">Commercial</Link></li>
              <li><Link to="/projects?category=Plots">Plots & Land</Link></li>
            </ul>
          </div>

          <div className="footer__contact">
            <h4 className="footer__heading">Contact Us</h4>
            <div className="footer__contact-items">
              <div className="footer__contact-item">
                <FiPhone className="footer__contact-icon" />
                <span>+91 98765 43210</span>
              </div>
              <div className="footer__contact-item">
                <FiMail className="footer__contact-icon" />
                <span>info@urbanranches.com</span>
              </div>
              <div className="footer__contact-item">
                <FiMapPin className="footer__contact-icon" />
                <span>Jubilee Hills, Hyderabad</span>
              </div>
            </div>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="footer__whatsapp">
              <FaWhatsapp /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Urban Ranches. All rights reserved.</p>
          <Link to="/login" className="footer__admin-link">Admin Portal</Link>
        </div>
      </div>
    </footer>
  );
}
