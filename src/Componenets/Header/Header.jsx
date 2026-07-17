import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';
import agency from '../../Config/Agency';

const NAV_ITEMS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/about', label: 'Infos & conditions' },
  { to: '/contact', label: 'Contact' },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== 'Escape' || !isOpen) return;
      setIsOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const renderNavLink = ({ to, label, end = false }) => (
    <NavLink
      key={to}
      to={to}
      end={end}
      className={({ isActive }) => (isActive ? 'is-active' : undefined)}
      onClick={closeMenu}
    >
      {label}
    </NavLink>
  );

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-logo" to="/" aria-label={`${agency.name}, accueil`}>
          <span>Marrakech</span>
          <span>Location</span>
        </Link>

        <nav className="desktop-nav" aria-label="Navigation principale">
          {NAV_ITEMS.map(renderNavLink)}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          id="mobile-navigation"
          className={`mobile-nav${isOpen ? ' is-open' : ''}`}
          aria-label="Navigation mobile"
        >
          <div className="mobile-nav__links">{NAV_ITEMS.map(renderNavLink)}</div>

          <a
            className="mobile-nav__contact"
            href={`tel:${agency.phoneHref}`}
            onClick={closeMenu}
          >
            Appeler le {agency.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
