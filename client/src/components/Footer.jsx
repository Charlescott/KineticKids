import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Heart } from 'lucide-react';
import Logo from './Logo';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-wave"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0,40 C480,100 960,0 1440,40 L1440,0 L0,0 Z" fill="var(--color-white)" /></svg></div>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo-link"><Logo size="small" /></Link>
            <p className="footer-tagline">A sensory development studio helping children regulate, connect, and thrive. Integrating speech therapy and occupational therapy with sensory support.</p>
            <div className="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
            </div>
          </div>
          <div className="footer-column"><h4>Quick Links</h4><ul><li><Link to="/">Home</Link></li><li><Link to="/about">About Us</Link></li><li><Link to="/services">Services</Link></li><li><Link to="/contact">Contact</Link></li></ul></div>
          <div className="footer-column"><h4>Sessions</h4><ul><li><Link to="/contact">First Visit</Link></li><li><Link to="/services">Regulation Session</Link></li><li><Link to="/services">Ready-to-Learn Session</Link></li><li><Link to="/services">Calm & Communicate</Link></li><li><Link to="/services">Small Groups</Link></li></ul></div>
          <div className="footer-column"><h4>Contact</h4><ul className="footer-contact-list"><li><MapPin size={16} /><span>11960 W Broadway St STE 140<br />Pearland, TX 77584</span></li><li><Phone size={16} /><a href="tel:+18321234567">(832) 123-4567</a></li><li><Mail size={16} /><a href="mailto:hello@kinetickidstx.com">hello@kinetickidstx.com</a></li></ul></div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Kinetic Kids Sensory Development Studio. All rights reserved.</p>
          <p className="footer-made-with">Made with <Heart size={14} className="footer-heart" /> in Pearland, TX</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
