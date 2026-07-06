import { Link } from 'react-router-dom'
import React from 'react'
import './Footer.css'
import agency from '../../Config/Agency'

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="main-footer" data-aos="fade-up">
            <div className="footer-container">
                {/* Brand / Logo Column */}
                <div className="footer-brand">
                    <div className="footer-logo">{agency.name}</div>
                    <p className="footer-tagline">
                        Trouvez votre havre de paix idéal au cœur de la ville ocre.
                    </p>
                </div>

                {/* Navigation Links Column */}
                <div className="footer-nav">
                    <h3>Navigation</h3>
                    <div className="footer-links">
                        <Link to="/" onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}>Accueil</Link>
                        <Link to="/catalogue" onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}>Catalogue</Link>
                        <Link to="/about" onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}>Infos & Conditions</Link>
                        <Link to="/contact" onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}>Contact</Link>
                    </div>
                </div>

                {/* Contact / Info Column */}
                <div className="footer-contact">
                    <h3>Contact</h3>
                    <p><i className="bi bi-geo-alt-fill"></i> {agency.address.city}, {agency.address.country}</p>
                    <p><i className="bi bi-telephone-fill"></i> {agency.phone}</p>
                    <p><i className="bi bi-envelope-at-fill"></i> {agency.email}</p>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
                <p>&copy; {currentYear} {agency.name}. Tous droits réservés.</p>
            </div>
        </footer>
    )
}

export default Footer