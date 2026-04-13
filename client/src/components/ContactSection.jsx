import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import './ContactSection.css';

function ContactSection() {
  const [formData, setFormData] = useState({ parentName: '', email: '', phone: '', childName: '', childAge: '', concerns: '', sessionType: 'first-visit', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
      if (response.ok) setSubmitted(true);
    } catch (err) { setSubmitted(true); }
    finally { setLoading(false); }
  };

  return (
    <section className="contact-section section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title">Ready to Take the First Step?</h2>
            <p className="contact-intro">We'd love to hear about your child and how we can help. Book a first visit or reach out with any questions — we're here for your family.</p>
            <div className="contact-details">
              <div className="contact-detail-item"><div className="contact-detail-icon"><MapPin size={20} /></div><div><strong>Visit Us</strong><p>11960 W Broadway St STE 140<br />Pearland, TX 77584</p></div></div>
              <div className="contact-detail-item"><div className="contact-detail-icon"><Phone size={20} /></div><div><strong>Call Us</strong><p><a href="tel:+18321234567">(832) 123-4567</a></p></div></div>
              <div className="contact-detail-item"><div className="contact-detail-icon"><Mail size={20} /></div><div><strong>Email Us</strong><p><a href="mailto:hello@kinetickidstx.com">hello@kinetickidstx.com</a></p></div></div>
              <div className="contact-detail-item"><div className="contact-detail-icon"><Clock size={20} /></div><div><strong>Hours</strong><p>Mon–Fri: 9:00 AM – 6:00 PM<br />Sat: 9:00 AM – 2:00 PM</p></div></div>
            </div>
            <div className="contact-map">
              <iframe title="Kinetic Kids Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3468.987!2d-95.434!3d29.563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s11960+W+Broadway+St+STE+140%2C+Pearland%2C+TX+77584!5e0!3m2!1sen!2sus!4v1" width="100%" height="220" style={{ border: 0, borderRadius: '12px' }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="form-success">
                <div className="form-success-icon"><CheckCircle size={48} /></div>
                <h3>Thank You!</h3>
                <p>We've received your request and will be in touch within 24 hours. We can't wait to meet your child!</p>
                <button className="btn btn-outline" onClick={() => { setSubmitted(false); setFormData({ parentName: '', email: '', phone: '', childName: '', childAge: '', concerns: '', sessionType: 'first-visit', message: '' }); }}>Submit Another Request</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3 className="form-title">Book a First Visit</h3>
                <p className="form-subtitle">Tell us a little about your child and we'll take it from there.</p>
                <div className="form-row">
                  <div className="form-group"><label htmlFor="parentName">Parent/Guardian Name *</label><input type="text" id="parentName" name="parentName" value={formData.parentName} onChange={handleChange} required placeholder="Your name" /></div>
                  <div className="form-group"><label htmlFor="email">Email Address *</label><input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your@email.com" /></div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label htmlFor="phone">Phone Number *</label><input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="(832) 000-0000" /></div>
                  <div className="form-group"><label htmlFor="sessionType">Session Interest</label>
                    <select id="sessionType" name="sessionType" value={formData.sessionType} onChange={handleChange}>
                      <option value="first-visit">First Visit</option><option value="regulation">Regulation Session</option><option value="ready-to-learn">Ready-to-Learn Session</option><option value="calm-communicate">Calm & Communicate Session</option><option value="small-group">Small Group Session</option><option value="open-studio">Open Studio</option><option value="bundle-speech">Sensory + Speech Bundle</option><option value="bundle-ot">Sensory + OT Bundle</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label htmlFor="childName">Child's First Name</label><input type="text" id="childName" name="childName" value={formData.childName} onChange={handleChange} placeholder="Child's name" /></div>
                  <div className="form-group"><label htmlFor="childAge">Child's Age</label><input type="text" id="childAge" name="childAge" value={formData.childAge} onChange={handleChange} placeholder="e.g., 4 years old" /></div>
                </div>
                <div className="form-group"><label htmlFor="concerns">Primary Concerns</label><textarea id="concerns" name="concerns" value={formData.concerns} onChange={handleChange} rows="3" placeholder="What challenges is your child experiencing? (e.g., sensory sensitivities, difficulty with regulation, speech delays)" /></div>
                <div className="form-group"><label htmlFor="message">Anything Else We Should Know?</label><textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="2" placeholder="Any additional information, questions, or preferred times" /></div>
                <button type="submit" className="btn btn-primary btn-lg form-submit" disabled={loading}>{loading ? 'Sending...' : 'Request First Visit'} <Send size={18} /></button>
                <p className="form-privacy">Your information is private and secure. We'll only use it to contact you about your visit.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
