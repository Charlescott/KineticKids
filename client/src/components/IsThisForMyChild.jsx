import { useEffect, useRef, useState } from 'react';
import { Heart, AlertCircle, Volume2, Brain, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import './IsThisForMyChild.css';

const painPoints = [
  { icon: <AlertCircle size={22} />, text: 'Gets overwhelmed in busy or noisy environments' },
  { icon: <Brain size={22} />, text: 'Struggles to focus, sit still, or regulate emotions' },
  { icon: <Volume2 size={22} />, text: 'Has difficulty engaging in speech, OT, or therapy sessions' },
  { icon: <Wind size={22} />, text: 'Needs movement or deep pressure to stay calm and organized' },
  { icon: <Heart size={22} />, text: 'Avoids certain textures, sounds, or social situations' },
];

function IsThisForMyChild() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`is-this section ${isVisible ? 'visible' : ''}`} ref={sectionRef} id="is-this-for-my-child">
      <div className="container">
        <div className="is-this-grid">
          <div className="is-this-content">
            <span className="section-label">Is This For My Child?</span>
            <h2 className="section-title">You know your child best.<br /><span className="text-primary">We're here to help.</span></h2>
            <p className="is-this-intro">Every child is different, but if any of these sound familiar, Kinetic Kids might be exactly what your family needs.</p>
            <p className="is-this-subtext">This may be a good fit if your child:</p>
            <ul className="pain-points">
              {painPoints.map((point, index) => (
                <li key={index} className="pain-point" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="pain-point-icon">{point.icon}</div>
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-primary">Let's Talk About Your Child</Link>
          </div>
          <div className="is-this-visual">
            <div className="is-this-card">
              <div className="is-this-card-inner">
                <div className="quote-mark">&ldquo;</div>
                <p className="is-this-quote">I didn't know what we needed until we found it. After one session, my son was calmer than I'd seen him in months. This isn't like anything else we've tried.</p>
                <div className="is-this-attribution">
                  <div className="attribution-avatar"><Heart size={20} /></div>
                  <div><strong>Parent of a 5-year-old</strong><span>Pearland, TX</span></div>
                </div>
              </div>
            </div>
            <div className="is-this-stat-cards">
              <div className="stat-card"><div className="stat-number">1 in 6</div><div className="stat-label">children have sensory processing differences</div></div>
              <div className="stat-card"><div className="stat-number">85%</div><div className="stat-label">of parents see improvement in regulation within weeks</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IsThisForMyChild;
