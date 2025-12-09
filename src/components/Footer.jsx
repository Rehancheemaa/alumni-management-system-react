import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaMapMarkerAlt, FaPhone, FaPaperPlane } from 'react-icons/fa';
import '../assets/css/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          
          {/* About */}
          <div className="footer-section">
            <h3 className="footer-title gradient-text">Alumni Network</h3>
            <p className="footer-desc">
              Connecting alumni worldwide and fostering lifelong relationships between the university and its graduates.
            </p>
            <div className="social-icons">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaLinkedin /></a>
              <a href="#"><FaInstagram /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-subtitle">Quick Links</h4>
            <ul className="footer-links">
              {['Home', 'Events', 'Alumni Directory', 'News & Updates', 'Contact Us'].map((item, index) => (
                <li key={index}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4 className="footer-subtitle">Contact Us</h4>
            <div className="footer-contact">
              <p><FaMapMarkerAlt /> 123 University Avenue, City, State 12345</p>
              <p><FaPhone /> <a href="tel:+1234567890">+1 (234) 567-890</a></p>
              <p><FaEnvelope /> <a href="mailto:alumni@university.edu">alumni@university.edu</a></p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="footer-section">
            <h4 className="footer-subtitle">Newsletter</h4>
            <p className="footer-desc">Subscribe to our newsletter for the latest updates and events.</p>
            <form className="footer-form">
              <input type="email" placeholder="Your email address" required />
              <button type="submit">
                Go <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Alumni Management System. All rights reserved.</p>
          <div className="footer-links-inline">
            <a href="#">Privacy Policy</a>
            <span>•</span>
            <a href="#">Terms of Service</a>
            <span>•</span>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
