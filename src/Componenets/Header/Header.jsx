import { Link } from 'react-router-dom'
import React, { useState, useEffect } from 'react'
import './Header.css'
import agency from '../../Config/Agency'

function Header() {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <header>
            <div className="logo">{agency.name}</div>
            <nav className="nav-links">
                <Link to="/">Acceuil</Link>
                <Link to="/catalogue">Catalogue</Link>
                <Link to="/about">Infos & Conditions</Link>
                <Link to="/contact">Contact</Link>
            </nav>
            <div className="header-actions">
                <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
            <nav className={`nav ${isOpen ? 'active' : ''}`}>
                <Link to="/" onClick={() => setIsOpen(false)}>Acceuil</Link>
                <Link to="/catalogue" onClick={() => setIsOpen(false)}>Catalogue</Link>
                <Link to="/about" onClick={() => setIsOpen(false)}>Infos & Conditions</Link>
                <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>         
            </nav>
        </header>
    )
}

export default Header