import { useEffect, useRef, useState } from 'react';
import { X, Check, Shield, HeartHandshake, Brain, Ear } from 'lucide-react';
import './TheDifference.css';

const comparisons = [
  { label: 'Therapist-designed environment', us: true, playground: false, clinic: false },
  { label: 'Built-in speech + OT integration', us: true, playground: false, clinic: false },
  { label: 'Calm, structured, low-capacity', us: true, playground: false, clinic: true },
  { label: 'Regulation-first approach', us: true, playground: false, clinic: false },
  { label: 'Sensory exploration & play', us: true, playground: true, clinic: false },
  { label: 'Fun for kids', us: true, playground: true, clinic: false },
];

const features = [
  { icon: <Shield size={24} />, title: 'Designed by OTs & SLPs', description: 'Every room and activity is intentionally crafted by licensed occupational therapists and speech therapists, not just made to look fun.' },
  { icon: <HeartHandshake size={24} />, title: 'OT + Speech Under One Roof', description: "Co-founded by an OT and speech therapists — sensory, motor, and communication goals are integrated from day one." },
  { icon: <Brain size={24} />, title: 'Regulation First', description: "Before a child can learn, talk, or socialize, they need to feel regulated. That's where we start." },
  { icon: <Ear size={24} />, title: 'Calm, Structured Space', description: 'Low capacity, controlled stimuli, and intentional design — the opposite of overwhelming.' },
];

function TheDifference() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.15 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`difference section ${isVisible ? 'visible' : ''}`} ref={sectionRef} id="difference">
      <div className="container">
        <div className="section-header">
          <span className="section-label">The Difference</span>
          <h2 className="section-title">Not a playground. Not just therapy.<br /><span className="text-primary">Something better.</span></h2>
          <p className="section-subtitle">Kinetic Kids was built to fill a gap — a place where therapeutic expertise meets sensory exploration in a calm, intentional environment.</p>
        </div>
        <div className="comparison-table-wrapper">
          <table className="comparison-table">
            <thead><tr><th></th><th className="col-us"><div className="col-header-us">Kinetic Kids</div></th><th><div className="col-header">Playgrounds</div></th><th><div className="col-header">Generic Clinics</div></th></tr></thead>
            <tbody>
              {comparisons.map((row, index) => (
                <tr key={index} style={{ animationDelay: `${index * 0.08}s` }}>
                  <td className="comparison-label">{row.label}</td>
                  <td className="comparison-check col-us-body"><div className="check-icon yes"><Check size={18} /></div></td>
                  <td className="comparison-check">{row.playground ? <div className="check-icon partial"><Check size={18} /></div> : <div className="check-icon no"><X size={18} /></div>}</td>
                  <td className="comparison-check">{row.clinic ? <div className="check-icon partial"><Check size={18} /></div> : <div className="check-icon no"><X size={18} /></div>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="difference-features">
          {features.map((feature, index) => (
            <div key={index} className="difference-feature-card" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="difference-feature-icon">{feature.icon}</div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TheDifference;
