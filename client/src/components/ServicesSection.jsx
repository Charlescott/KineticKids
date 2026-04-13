import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, User, Users, DoorOpen, ArrowRight, Clock, Star, Zap } from 'lucide-react';
import './ServicesSection.css';

const services = [
  { icon: <Compass size={28} />, title: 'First Visit', subtitle: 'Your Starting Point',
    description: 'A guided introduction to understand your child and help them feel comfortable. We observe, listen, and learn about how your child experiences the world.',
    highlights: ['No pressure assessment', 'Parent consultation included', 'Personalized recommendations'], tag: 'Start Here', featured: true },
  { icon: <User size={28} />, title: '1:1 Regulation Sessions', subtitle: 'Personalized Support',
    description: 'Individualized sensory and development support in our private studio rooms. Choose from Regulation Sessions, Ready-to-Learn Sessions, or Calm & Communicate Sessions.',
    highlights: ['Tailored to your child', 'Private studio rooms', 'Progress tracking'], tag: 'Most Popular', featured: false },
  { icon: <Users size={28} />, title: 'Small Group Sessions', subtitle: 'Social + Sensory',
    description: 'Social and sensory skill building in a structured, low-capacity setting. Children learn to co-regulate, take turns, and engage with peers in a safe space.',
    highlights: ['2-4 children max', 'Structured social play', 'Peer interaction skills'], tag: null, featured: false },
  { icon: <DoorOpen size={28} />, title: 'Open Studio', subtitle: 'Explore & Regulate',
    description: 'Low-capacity access for exploration and regulation. A calm space for children to practice their sensory strategies with parent guidance.',
    highlights: ['Flexible scheduling', 'Parent-guided', 'Sensory exploration'], tag: null, featured: false },
];

const bundles = [
  { icon: <Zap size={22} />, title: 'Sensory + Speech Session', description: 'Combine sensory regulation with speech therapy for comprehensive communication support.' },
  { icon: <Star size={22} />, title: 'Sensory + OT Session', description: 'Pair regulation strategies with occupational therapy for motor planning, fine motor, and self-care skills.' },
  { icon: <Clock size={22} />, title: 'Calm & Communicate Session', description: 'Calming strategies paired with communication-building activities — bridging OT and speech goals.' },
];

function ServicesSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`services-section section ${isVisible ? 'visible' : ''}`} ref={sectionRef} id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Sessions</span>
          <h2 className="section-title">Purposeful Sessions, Real Results</h2>
          <p className="section-subtitle">Every session is designed with therapeutic intention — not just play for play's sake.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className={`service-card ${service.featured ? 'service-card-featured' : ''}`} style={{ animationDelay: `${index * 0.15}s` }}>
              {service.tag && <div className="service-tag">{service.tag}</div>}
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <span className="service-subtitle">{service.subtitle}</span>
              <p className="service-description">{service.description}</p>
              <ul className="service-highlights">
                {service.highlights.map((h, i) => (
                  <li key={i}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                    {h}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className={`btn ${service.featured ? 'btn-primary' : 'btn-outline'} service-btn`}>
                {service.featured ? 'Book First Visit' : 'Learn More'} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
        <div className="bundles-section">
          <h3 className="bundles-title">Session Bundles</h3>
          <p className="bundles-subtitle">Combine sessions for comprehensive support</p>
          <div className="bundles-grid">
            {bundles.map((bundle, index) => (
              <div key={index} className="bundle-card">
                <div className="bundle-icon">{bundle.icon}</div>
                <div className="bundle-content"><h4>{bundle.title}</h4><p>{bundle.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
