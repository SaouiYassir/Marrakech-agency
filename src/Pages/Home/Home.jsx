import './Home.css'
import { useState } from 'react';
import { Handshake, Shield, InfinityIcon } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import agency from '../../Config/Agency.ts';
import Avis from '../../Componenets/Avis/Avis';
import Catalogue from '../../Pages/Catalogue/Catalogue.jsx'

const sampleReviews = [
    { id: 1, nom: "Thomas K.", stars: 5, comment: "Voiture impeccable livrée directement à notre hôtel. Service client très réactif via WhatsApp." },
    {
        id: 2,
        nom: "Karim Benjelloun",
        stars: 5,
        comment: "Service exceptionnel ! La Range Rover était d'une propreté impeccable et livrée à l'heure exacte directement à la sortie de l'Aéroport de Marrakech. Équipe professionnelle et arrangeante sur WhatsApp."
    },
    {
        id: 3,
        nom: "Sarah & Thomas",
        stars: 5,
        comment: "Nous avons loué une citadine pour notre séjour et tout était parfait. Pas de frais cachés ou de mauvaises surprises au moment du retour. Le kilométrage illimité nous a permis de visiter la région l'esprit tranquille."
    }
];

function Home() {
    const openWhatsapp = () => {
        const phoneNumber = agency.whatsapp;
        const message = encodeURIComponent(
            `Bonjour Marrakech Location ! Je souhaite obtenir des informations pour louer un véhicule.`
        );
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
    };

    // Helper to scroll smoothly to the fleet catalog section
    const scrollToCatalog = () => {
        const catalogSection = document.getElementById('fleet-preview');
        if (catalogSection) {
            catalogSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="home-page">
            <Helmet>
                <title>Marrakech Location | Louer une voiture à Marrakech</title>
                <meta name="description" content="Louez votre voiture à Marrakech au meilleur prix. Kilométrage illimité, livraison gratuite à l'aéroport et assistance WhatsApp 7j/7." />
                <meta property="og:title" content="Marrakech Location | Louer une voiture à Marrakech" />
                <meta property="og:description" content="Louez votre voiture à Marrakech au meilleur prix. Kilométrage illimité, livraison à l'aéroport." />
                <meta property="og:type" content="website" />
            </Helmet>

            {/* 1. CLEAN HERO SECTION */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Louez plus qu'une voiture, choisissez une expérience.</h1>
                    
                    <p className="hero-subtitle">
                        Profitez d'un service de location premium à Marrakech. Kilométrage illimité, livraison gratuite à l'aéroport et assistance WhatsApp réactive 7j/7.
                    </p>

                    <div className="hero-cta-group">
                        <button className="hero-cta-primary" onClick={scrollToCatalog}>
                            Découvrir la flotte
                        </button>
                        <button className="hero-cta-whatsapp" onClick={openWhatsapp}>
                            <i className="bi bi-whatsapp"></i>
                            Réserver via WhatsApp
                        </button>
                    </div>

                    <div className="hero-trust-badges">
                        <span className="badge-item"><span className="checkmark">✓</span> Livraison à l’aéroport</span>
                        <span className="badge-divider">·</span>
                        <span className="badge-item"><span className="checkmark">✓</span> Assurance incluse</span>
                        <span className="badge-divider">·</span>
                        <span className="badge-item"><span className="checkmark">✓</span> Assistance WhatsApp 7j/7</span>
                    </div>
                </div>
            </section>

            {/* 2. FLEET PREVIEW SECTION */}
            <div id="fleet-preview">
                <Catalogue page={false} />
            </div>

            {/* 3. REVIEWS SECTION */}
            <section className="reviews-section">
                <div className="reviews-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {sampleReviews.map((review) => (
                        <Avis 
                            key={review.id} 
                            {...review}
                        />
                    ))}
                </div>
            </section>

            {/* 4. PREMIUM ADVANTAGES */}
            <section className="advantages-section">
                <div className="advantage-item">
                    <h3><InfinityIcon color='#B23A2A' /> Kilométrage Illimité</h3>
                    <p>Profitez de votre voyage sans vous soucier des distances parcourues.</p>
                </div>
                <div className="advantage-item">
                    <h3><Shield color='#B23A2A' /> Protection complète incluse</h3>
                    <p>Conduisez l'esprit tranquille grâce à nos garanties complètes adaptées.</p>
                </div>
                <div className="advantage-item">
                    <h3><Handshake color='#B23A2A' /> Assistance premium 7j/7</h3>
                    <p>Notre équipe locale vous accompagne à chaque étape de votre road trip.</p>
                </div>
            </section>
        </div>
    )
}

export default Home;