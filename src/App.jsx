import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react';
import './App.css'
import Header from './Componenets/Header/Header.jsx'
import Footer from './Componenets/Footer/Footer.jsx'
import Home from './Pages/Home/Home.jsx'
import Catalogue from './Pages/Catalogue/Catalogue.jsx'
import About from './Pages/About/About.jsx'
import Contact from './Pages/Contact/Contact.jsx'
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
    useEffect(() => {
        AOS.init({
            duration: 1000, // Durée globale des animations (en ms)
            once: true,     // L'animation ne se joue qu'une seule fois au défilement
        });
    }, []);

    return (
        <>
            <Header />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/catalogue' element={<Catalogue />} />
                <Route path='/contact' element={<Contact />} />
            </Routes>
            <Footer />
        </>
    )
}

export default App