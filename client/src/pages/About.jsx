import { Link } from 'react-router-dom';
import { Heart, Award, GraduationCap, Users, Eye, Target, ArrowRight, Stethoscope } from 'lucide-react';
import './About.css';

function About() {
  return (
    <main className="about-page">
      <section className="about-hero"><div className="container"><span className="section-label">About Kinetic Kids</span><h1>Where Regulation Meets Connection</h1><p>We're a sensory development studio in Pearland, TX — a calm, intentional space where children with sensory processing differences learn to regulate, communicate, and thrive.</p></div></section>
      <section className="section about-story"><div className="container"><div className="about-story-grid">
        <div className="about-story-content">
          <span className="section-label">Our Story</span><h2>Born From a Simple Belief</h2>
          <p>Kinetic Kids started with a simple observation: before a child can learn to talk, focus, or connect with others, they need to feel regulated. Our founding team — a licensed occupational therapist and speech-language pathologists — saw this pattern hundreds of times: children who couldn't engage in therapy because their nervous systems were overwhelmed.</p>
          <p>Traditional therapy clinics aren't designed for sensory needs. Playgrounds are overstimulating. There was nothing in between. So we built it — together, bringing OT and speech expertise under one roof from day one.</p>
          <p>Kinetic Kids is a four-room sensory development studio designed by occupational therapists and speech therapists, built to be the calm, structured space that families need. Each room offers a different sensory experience — from deep-pressure calm rooms to vestibular movement spaces — all designed to help children build the regulation skills that unlock communication, motor development, and everything else.</p>
        </div>
        <div className="about-story-visual">
          <div className="about-story-card"><div className="story-card-icon"><Heart size={32} /></div><h3>Our Mission</h3><p>To help every child build the sensory regulation foundation they need to communicate, learn, and connect — in a calm space designed just for them.</p></div>
          <div className="about-story-card"><div className="story-card-icon"><Eye size={32} /></div><h3>Our Vision</h3><p>A world where every child with sensory differences has access to therapeutic support that meets them exactly where they are.</p></div>
        </div>
      </div></div></section>
      <section className="section about-space"><div className="container">
        <div className="section-header"><span className="section-label">Our Space</span><h2>Four Rooms. Four Experiences. One Purpose.</h2><p className="section-subtitle">Each room in our studio is designed with therapeutic intention — the lighting, colors, textures, and equipment all serve a purpose.</p></div>
        <div className="rooms-grid">
          <div className="room-card"><div className="room-number">01</div><h3>The Calm Room</h3><p>Low lighting, weighted blankets, and deep-pressure tools. A safe space for children to decompress and practice self-regulation strategies.</p></div>
          <div className="room-card"><div className="room-number">02</div><h3>The Movement Room</h3><p>Swings, climbing walls, and vestibular equipment. Designed for children who need movement to organize their sensory system.</p></div>
          <div className="room-card"><div className="room-number">03</div><h3>The Discovery Room</h3><p>Tactile bins, light tables, and sensory stations. A space for guided exploration that builds tolerance and curiosity.</p></div>
          <div className="room-card"><div className="room-number">04</div><h3>The Connect Room</h3><p>Small-group space for social skills, communication practice, and co-regulation activities with peers.</p></div>
        </div>
      </div></section>
      <section className="section about-values"><div className="container">
        <div className="section-header"><span className="section-label">Our Values</span><h2>What Guides Everything We Do</h2></div>
        <div className="values-grid">
          {[
            { icon: <Heart size={24} />, title: 'Child-First', description: "Every decision starts with what's best for the child in front of us." },
            { icon: <Award size={24} />, title: 'Evidence-Based', description: 'Grounded in research, refined by experience, validated by results.' },
            { icon: <Stethoscope size={24} />, title: 'OT + Speech Integration', description: 'OT and speech therapy expertise built in from the ground up — not bolted on later.' },
            { icon: <Users size={24} />, title: 'Family Partnership', description: 'Parents are part of the team. We share strategies that work at home.' },
            { icon: <Target size={24} />, title: 'Regulation First', description: 'Before learning, speech, or social skills — regulation comes first.' },
            { icon: <Eye size={24} />, title: 'Calm by Design', description: 'Low stimuli, low capacity, high intention. The opposite of overwhelming.' },
          ].map((value, index) => (
            <div key={index} className="value-card"><div className="value-icon">{value.icon}</div><h4>{value.title}</h4><p>{value.description}</p></div>
          ))}
        </div>
      </div></section>
      <section className="section about-cta"><div className="container"><div className="about-cta-content"><h2>Ready to See the Difference?</h2><p>Every child's journey starts with a first visit. Come see our space, meet our team, and let us learn about your child.</p><Link to="/contact" className="btn btn-primary btn-lg">Book Your First Visit <ArrowRight size={20} /></Link></div></div></section>
    </main>
  );
}
export default About;
