import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';
import './Navbar.css';

function getHeaderOffset() {
  const header = document.querySelector('.site-header');
  return header ? header.offsetHeight : 0;
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  // Clear active section when navigating away from home
  useEffect(() => {
    if (location.pathname !== '/') setActiveSection(null);
    else if (location.state?.scrollTo) setActiveSection(location.state.scrollTo);
  }, [location]);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setActiveSection(sectionId);
    setIsOpen(false);
  };

  const handleHomeClick = () => {
    setActiveSection(null);
    if (location.pathname === '/') {
      window.scrollTo(0, 0);
    }
  };

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-item"><MapPin size={14} /><span>11960 W Broadway St STE 140, Pearland, TX 77584</span></div>
          <div className="top-bar-item"><Phone size={14} /><a href="tel:+18321234567">(832) 123-4567</a></div>
        </div>
      </div>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-content">
          <Link to="/" className="navbar-logo" onClick={handleHomeClick}><Logo size="default" /></Link>
          <div className={`navbar-links ${isOpen ? 'navbar-links-open' : ''}`}>
            <Link to="/" className={location.pathname === '/' && !activeSection ? 'active' : ''} onClick={handleHomeClick}>Home</Link>
            <Link to="/services" className={location.pathname === '/services' ? 'active' : ''}>Services</Link>
            <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link>
            <button onClick={() => scrollToSection('how-it-works')} className={`nav-link-btn${activeSection === 'how-it-works' ? ' active' : ''}`}>How It Works</button>
            <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
            <Link to="/contact" className="btn btn-primary nav-cta">Book a Visit</Link>
          </div>
          <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
