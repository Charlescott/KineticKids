import { useEffect, useRef, useState } from 'react';
import { Award, GraduationCap, Stethoscope, Calendar, Heart, BookOpen } from 'lucide-react';
import './TrustSection.css';

const credentials = [
  { icon: <GraduationCap size={28} />, title: 'Licensed Speech-Language Pathologists', description: 'Our co-founders bring years of clinical experience helping children find their voice through regulation and connection.' },
  { icon: <Stethoscope size={28} />, title: 'Licensed Occupational Therapist', description: "Co-founded by an OT who brings deep expertise in sensory integration, motor planning, and self-regulation strategies for children." },
  { icon: <Calendar size={28} />, title: 'Years of Clinical Experience', description: 'Our founding team has worked with hundreds of families navigating sensory processing differences, autism, ADHD, and developmental delays.' },
  { icon: <BookOpen size={28} />, title: 'Evidence-Based Approach', description: 'Every strategy we use is grounded in research — from sensory integration theory and co-regulation frameworks to motor development principles.' },
];

const testimonials = [
  { quote: 'My daughter used to scream through every therapy session. After building her sensory foundation here, she now engages in speech therapy willingly. The transformation has been incredible.', author: 'Mother of a 4-year-old', location: 'Pearland, TX' },
  { quote: "We tried three different places before finding Kinetic Kids. The difference is clear — this isn't just a play space. My son is calmer, more focused, and actually enjoying the process.", author: 'Father of a 6-year-old', location: 'Houston, TX' },
  { quote: 'As a therapist myself, I can see the intentionality behind every room and every session. This is exactly what our community needed.', author: 'Pediatric OT', location: 'Pearland, TX' },
];

function TrustSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const interval = setInterval(() => { setActiveTestimonial((prev) => (prev + 1) % testimonials.length); }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`trust section ${isVisible ? 'visible' : ''}`} ref={sectionRef} id="trust">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Why Families Trust Us</span>
          <h2 className="section-title">Real Expertise. Real <span className="text-primary">Heart</span>.</h2>
          <p className="section-subtitle">Behind Kinetic Kids is a team of licensed therapists who understand that every child's journey is different — and every family deserves a partner.</p>
        </div>
        <div className="credentials-grid">
          {credentials.map((cred, index) => (
            <div key={index} className="credential-card" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="credential-icon">{cred.icon}</div>
              <h4>{cred.title}</h4>
              <p>{cred.description}</p>
            </div>
          ))}
        </div>
        <div className="founder-section">
          <div className="founder-content">
            <div className="founder-avatar"><Heart size={40} /></div>
            <div className="founder-text">
              <h3>Co-Founded by an OT & Speech Therapists</h3>
              <p>Kinetic Kids was born from a simple observation: children can't communicate, learn, or connect when their nervous system is overwhelmed. Our founding team — a licensed occupational therapist and speech-language pathologists — saw firsthand how sensory regulation unlocks everything else: speech, motor skills, social connection, focus, and confidence.</p>
              <p>By combining OT and speech expertise under one roof, we created the bridge between clinical therapy and real-world progress. Every detail — from the lighting in each room to the activities we choose — is designed by therapists who understand both the sensory and communication sides of development.</p>
              <div className="founder-credentials">
                <span><Stethoscope size={16} /> Licensed OT</span>
                <span><Award size={16} /> Licensed SLPs</span>
                <span><GraduationCap size={16} /> Sensory Integration Trained</span>
                <span><Heart size={16} /> Parents & Advocates</span>
              </div>
            </div>
          </div>
        </div>
        <div className="testimonials-carousel">
          <h3 className="testimonials-title">What Families Are Saying</h3>
          <div className="testimonial-wrapper">
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`testimonial-slide ${index === activeTestimonial ? 'active' : ''}`}>
                <div className="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</div>
                <div className="testimonial-author"><strong>{testimonial.author}</strong><span>{testimonial.location}</span></div>
              </div>
            ))}
          </div>
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button key={index} className={`testimonial-dot ${index === activeTestimonial ? 'active' : ''}`} onClick={() => setActiveTestimonial(index)} aria-label={`View testimonial ${index + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
