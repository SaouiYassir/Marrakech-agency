import { Link } from 'react-router-dom'
import React, { useState, useEffect } from 'react'
import './Header.css'
import agency from '../../Config/Agency'

function Header() {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const handleLinkClick = () => {
        setIsOpen(false);
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    };

    return (
        <header data-aos="fade-down">
            <div className="logo" onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}>{agency.name}</div>
            <nav className="nav-links">
                <Link to="/" onClick={() => window.scrollTo({top: 0, left: 0, behavior: 'smooth'})}>Acceuil</Link>
                <Link to="/catalogue" onClick={() => window.scrollTo({top: 0, left: 0, behavior: 'smooth'})}>Catalogue</Link>
                <Link to="/about" onClick={() => window.scrollTo({top: 0, left: 0, behavior: 'smooth'})}>Infos & Conditions</Link>
                <Link to="/contact" onClick={() => window.scrollTo({top: 0, left: 0, behavior: 'smooth'})}>Contact</Link>
            </nav>
            <div className="header-actions">
                <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
            <nav className={`nav ${isOpen ? 'active' : ''}`}>
                <Link to="/" onClick={handleLinkClick}>Acceuil</Link>
                <Link to="/catalogue" onClick={handleLinkClick}>Catalogue</Link>
                <Link to="/about" onClick={handleLinkClick}>Infos & Conditions</Link>
                <Link to="/contact" onClick={handleLinkClick}>Contact</Link>         
            </nav>
        </header>
    )
}

export default Header