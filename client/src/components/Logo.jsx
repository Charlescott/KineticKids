import logoSrc from '../assets/KineticKidsLogo.png';
import './Logo.css';

function Logo({ size = 'default', variant = 'horizontal' }) {
  return (
    <div className={`logo logo-${variant}`}>
      <img src={logoSrc} alt="Kinetic Kids" className={`logo-image logo-image-${size}`} />
    </div>
  );
}

export default Logo;
