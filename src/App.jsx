import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Header from './Componenets/Header/Header.jsx';
import Footer from './Componenets/Footer/Footer.jsx';
import Home from './Pages/Home/Home.jsx';
import Catalogue from './Pages/Catalogue/Catalogue.jsx';
import About from './Pages/About/About.jsx';
import Contact from './Pages/Contact/Contact.jsx';
import NotFound from './Pages/NotFound/NotFound.jsx';

function RouteAnnouncer() {
  const { pathname, hash } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const main = document.getElementById('main-content');
    window.requestAnimationFrame(() => main?.focus({ preventScroll: true }));
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Aller au contenu principal
      </a>

      <Header />
      <RouteAnnouncer />

      <main id="main-content" className="app-main" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
