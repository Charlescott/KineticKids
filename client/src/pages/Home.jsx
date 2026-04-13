import Hero from '../components/Hero';
import IsThisForMyChild from '../components/IsThisForMyChild';
import HowItWorks from '../components/HowItWorks';
import ServicesSection from '../components/ServicesSection';
import TheDifference from '../components/TheDifference';
import TrustSection from '../components/TrustSection';
import ContactSection from '../components/ContactSection';

function Home() {
  return (
    <main>
      <Hero />
      <IsThisForMyChild />
      <HowItWorks />
      <ServicesSection />
      <TheDifference />
      <TrustSection />
      <ContactSection />
    </main>
  );
}
export default Home;
