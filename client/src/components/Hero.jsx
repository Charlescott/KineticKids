import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Puzzle, MessageCircle, Brain } from 'lucide-react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-shapes">
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="hero-shape hero-shape-3"></div>
      </div>
      <div className="container hero-content">
        <h1 className="hero-brand">Kinetic Kids</h1>
        <div className="hero-badge">
          <Sparkles size={16} />
          <span>Sensory Development Studio in Pearland, TX</span>
        </div>
        <p className="hero-subtitle">
          Helping Children <span className="hero-highlight">Regulate</span>,
          Connect & <span className="hero-highlight">Thrive</span>
        </p>
        <p className="hero-description">
          Kinetic Kids is a calm, therapist-designed sensory studio — co-founded
          by an occupational therapist and speech therapists — where children build
          the regulation skills they need to communicate, learn, and grow.
          Not a playground. Not just therapy. Something better.
        </p>
        <div className="hero-actions">
          <Link to="/contact" className="btn btn-primary btn-lg">
            Book Your First Visit
            <ArrowRight size={20} />
          </Link>
          <button onClick={() => { const el = document.getElementById('services'); if (el) { const header = document.querySelector('.site-header'); const offset = header ? header.offsetHeight : 0; window.scrollTo({ top: el.offsetTop - offset, behavior: 'smooth' }); } }} className="btn btn-secondary btn-lg">
            Explore Sessions
          </button>
        </div>
        <div className="hero-highlights">
          <div className="hero-highlight-card">
            <div className="hero-highlight-icon"><Puzzle size={22} /></div>
            <div>
              <span className="hero-highlight-label">Regulation Sessions</span>
              <span className="hero-highlight-desc">Build sensory skills in a calm, structured setting</span>
            </div>
          </div>
          <div className="hero-highlight-card">
            <div className="hero-highlight-icon"><MessageCircle size={22} /></div>
            <div>
              <span className="hero-highlight-label">Speech + OT</span>
              <span className="hero-highlight-desc">Integrated therapy with sensory support</span>
            </div>
          </div>
          <div className="hero-highlight-card">
            <div className="hero-highlight-icon"><Brain size={22} /></div>
            <div>
              <span className="hero-highlight-label">Sensory Studio</span>
              <span className="hero-highlight-desc">A space designed for how children actually learn</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" fill="var(--color-bg)" />
        </svg>
      </div>
    </section>
  );
}

export default Hero;
