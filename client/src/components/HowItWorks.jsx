import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, ClipboardList, TrendingUp, ArrowRight } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  { number: '01', icon: <UserCheck size={28} />, title: 'Start with a First Visit',
    description: 'We learn about your child and how they experience the world. This guided introduction helps your child feel safe and comfortable while we observe their unique sensory needs.',
    detail: 'No pressure, no tests — just connection.' },
  { number: '02', icon: <ClipboardList size={28} />, title: 'Build a Regulation Plan',
    description: 'We guide them through sensory-based movement and calming strategies tailored to their needs. Each room in our studio offers different experiences to build their regulation toolkit.',
    detail: "Personalized to your child's unique profile." },
  { number: '03', icon: <TrendingUp size={28} />, title: 'Support Real Progress',
    description: "Skills carry over into communication, motor development, learning, and daily life. With OT and speech therapists on our founding team, your child's sensory foundation is built to support everything else.",
    detail: 'Progress you can see at home and school.' },
];

function HowItWorks() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.15 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`how-it-works section ${isVisible ? 'visible' : ''}`} ref={sectionRef} id="how-it-works">
      <div className="container">
        <div className="section-header">
          <span className="section-label">How It Works</span>
          <h2 className="section-title">Simple Steps to a Calmer, More Confident Child</h2>
          <p className="section-subtitle">No complicated process. No overwhelm. Just a clear path forward for your family.</p>
        </div>
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="step-number-badge">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
              <span className="step-detail">{step.detail}</span>
            </div>
          ))}
        </div>
        <div className="how-it-works-cta">
          <Link to="/contact" className="btn btn-primary btn-lg">Start with a First Visit <ArrowRight size={20} /></Link>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
