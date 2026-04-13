import ContactSection from '../components/ContactSection';
import './Contact.css';

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero"><div className="container"><span className="section-label">Contact Us</span><h1>Let's Talk About Your Child</h1><p>We'd love to hear from you. Book a first visit, ask a question, or just learn more about how Kinetic Kids can help your family.</p></div></section>
      <ContactSection />
    </main>
  );
}
export default Contact;
