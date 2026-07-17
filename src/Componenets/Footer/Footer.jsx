import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';
import agency from '../../Config/Agency';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="footer-brand">
          <Link className="footer-logo" to="/">
            {agency.name}
          </Link>
          <p>{agency.tagline}</p>
        </div>

        <nav className="footer-nav" aria-label="Navigation de pied de page">
          <h2>Navigation</h2>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/catalogue">Catalogue</Link></li>
            <li><Link to="/about">Infos & conditions</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <div className="footer-contact">
          <h2>Nous joindre</h2>
          <address>
            <span>
              <MapPin aria-hidden="true" />
              {agency.address.city}, {agency.address.country}
            </span>
            <a href={`tel:${agency.phoneHref}`}>
              <Phone aria-hidden="true" />
              {agency.phone}
            </a>
            <a href={`mailto:${agency.email}`}>
              <Mail aria-hidden="true" />
              {agency.email}
            </a>
          </address>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} {agency.name}. Tous droits réservés.</p>
        <p>{agency.hours}</p>
      </div>
    </footer>
  );
}

export default Footer;
