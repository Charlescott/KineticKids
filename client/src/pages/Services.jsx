import { Link } from 'react-router-dom';
import { Compass, User, Users, DoorOpen, ArrowRight, Zap, Star, Clock, Repeat, CheckCircle } from 'lucide-react';
import './Services.css';

const sessionTypes = [
  { icon: <Zap size={24} />, name: 'Regulation Session', description: 'Focused on helping your child build the ability to regulate their nervous system through sensory-based movement, deep pressure, and calming strategies.', benefits: ['Builds self-regulation skills', 'Reduces meltdowns and sensory overload', 'Improves ability to transition between activities'], best_for: 'Children who struggle with sensory overload, emotional regulation, or transitions' },
  { icon: <Star size={24} />, name: 'Ready-to-Learn Session', description: "Sensory preparation designed to prime your child's nervous system for learning. Perfect before school, therapy, or any activity that requires focus.", benefits: ['Prepares the body for learning', 'Increases focus and attention span', 'Supports classroom readiness'], best_for: 'Children who struggle to engage in school or therapy without sensory preparation' },
  { icon: <Clock size={24} />, name: 'Calm & Communicate Session', description: 'Calming strategies paired with communication-building and motor activities. Bridges sensory regulation with speech, language, and OT development.', benefits: ['Combines regulation with communication and motor skills', 'Supports both speech and OT therapy goals', 'Builds joint attention and engagement'], best_for: 'Children working on speech/language or OT goals who need sensory support to engage' },
];

function Services() {
  return (
    <main className="services-page">
      <section className="services-hero"><div className="container"><span className="section-label">Our Sessions</span><h1>Sessions Designed with Purpose</h1><p>Every session at Kinetic Kids is built on therapeutic intention — not just play for play's sake. Find the right session type for your child.</p></div></section>
      <section className="section"><div className="container">
        <div className="section-header"><span className="section-label">How We Can Help</span><h2>Choose Your Starting Point</h2></div>
        <div className="services-main-grid">
          <div className="service-main-card service-featured-card"><div className="service-main-tag">Start Here</div><div className="service-main-icon"><Compass size={32} /></div><h3>First Visit</h3><span className="service-main-subtitle">Your introduction to Kinetic Kids</span><p>A guided session where we learn about your child and how they experience the world. We observe, listen, and build a plan — no pressure, no tests.</p><ul className="service-main-includes"><li><CheckCircle size={16} /> Parent consultation</li><li><CheckCircle size={16} /> Child observation</li><li><CheckCircle size={16} /> Studio tour & sensory exploration</li><li><CheckCircle size={16} /> Personalized recommendations</li></ul><Link to="/contact" className="btn btn-primary btn-lg">Book a First Visit <ArrowRight size={18} /></Link></div>
          <div className="service-main-card"><div className="service-main-icon"><User size={32} /></div><h3>1:1 Sessions</h3><span className="service-main-subtitle">Personalized sensory support</span><p>Individual sessions in our private studio rooms tailored to your child's unique sensory profile and developmental goals.</p><ul className="service-main-includes"><li><CheckCircle size={16} /> Private studio room</li><li><CheckCircle size={16} /> Customized sensory plan</li><li><CheckCircle size={16} /> Progress tracking</li><li><CheckCircle size={16} /> Parent coaching & strategies</li></ul><Link to="/contact" className="btn btn-outline">Learn More <ArrowRight size={18} /></Link></div>
          <div className="service-main-card"><div className="service-main-icon"><Users size={32} /></div><h3>Small Group Sessions</h3><span className="service-main-subtitle">Social + sensory skills</span><p>Structured group sessions (2–4 children) focused on co-regulation, social interaction, and sensory skill building with peers.</p><ul className="service-main-includes"><li><CheckCircle size={16} /> 2–4 children maximum</li><li><CheckCircle size={16} /> Structured social activities</li><li><CheckCircle size={16} /> Peer interaction practice</li><li><CheckCircle size={16} /> Co-regulation strategies</li></ul><Link to="/contact" className="btn btn-outline">Learn More <ArrowRight size={18} /></Link></div>
          <div className="service-main-card"><div className="service-main-icon"><DoorOpen size={32} /></div><h3>Open Studio</h3><span className="service-main-subtitle">Explore & regulate</span><p>Low-capacity access for children to explore our sensory rooms at their own pace with parent guidance and staff support.</p><ul className="service-main-includes"><li><CheckCircle size={16} /> Flexible scheduling</li><li><CheckCircle size={16} /> Parent-guided exploration</li><li><CheckCircle size={16} /> All rooms accessible</li><li><CheckCircle size={16} /> Low-capacity environment</li></ul><Link to="/contact" className="btn btn-outline">Learn More <ArrowRight size={18} /></Link></div>
        </div>
      </div></section>
      <section className="section services-types-section"><div className="container">
        <div className="section-header"><span className="section-label">Session Types</span><h2>Three Focused Approaches</h2><p className="section-subtitle">Each session type targets a specific outcome. Your child's plan may include one or a combination.</p></div>
        <div className="session-types-grid">
          {sessionTypes.map((session, index) => (
            <div key={index} className="session-type-card"><div className="session-type-icon">{session.icon}</div><h3>{session.name}</h3><p className="session-type-description">{session.description}</p><h4>Benefits:</h4><ul>{session.benefits.map((b, i) => <li key={i}><CheckCircle size={14} />{b}</li>)}</ul><div className="session-type-best-for"><strong>Best for:</strong> {session.best_for}</div></div>
          ))}
        </div>
      </div></section>
      <section className="section services-bundles-section"><div className="container"><div className="bundles-hero"><div className="bundles-hero-content">
        <span className="section-label" style={{ background: 'rgba(255,255,255,0.15)', color: 'var(--color-primary-light)' }}>Bundle & Save</span>
        <h2 style={{ color: 'white' }}>Combine Sessions for Comprehensive Support</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)' }}>Our most popular bundles pair sensory regulation with speech therapy or occupational therapy — because regulation unlocks communication and motor development.</p>
        <div className="bundle-highlight"><div className="bundle-highlight-icon"><Repeat size={24} /></div><div><h4>Sensory + Speech or OT Bundle</h4><p>Start with a regulation session to prepare the nervous system, then transition into speech therapy or occupational therapy while your child is calm and engaged.</p></div></div>
        <Link to="/contact" className="btn btn-primary btn-lg">Ask About Bundles <ArrowRight size={18} /></Link>
      </div></div></div></section>
      <section className="section services-cta"><div className="container"><div className="services-cta-content"><h2>Not Sure Which Session Is Right?</h2><p>That's exactly what the First Visit is for. Let us meet your child, understand their needs, and recommend the best path forward.</p><Link to="/contact" className="btn btn-primary btn-lg">Book a First Visit <ArrowRight size={20} /></Link></div></div></section>
    </main>
  );
}
export default Services;
