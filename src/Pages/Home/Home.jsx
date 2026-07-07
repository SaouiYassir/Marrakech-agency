import './Home.css'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Handshake, Shield, Infinity } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import agency from '../../Config/Agency.ts';
import CarCard from '../../Componenets/CarsCard/CarCard';
import Avis from '../../Componenets/Avis/Avis';
import Catalogue from '../../Pages/Catalogue/Catalogue.jsx'

const fleet = [
    { id: 1, name: "Range Rover Evoque", category: "SUV de luxe", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 85, image: "https://images.unsplash.com/photo-1604395924490-a3a18bb7193e?q=80&w=1002&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
];

const LOCATIONS = [
    { value: "aeroport", label: "Aéroport Mohammed V" },
    { value: "agence", label: "Agence Casa-Ville" },
    { value: "hotel", label: "Livraison hôtel" },
];

const CATEGORIES = [
    { value: "", label: "Toutes catégories" },
    { value: "Économique", label: "Économique" },
    { value: "Berline", label: "Berline" },
    { value: "SUV", label: "SUV" },
    { value: "Utilitaire", label: "Utilitaire" },
];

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
    const [lieu, setLieu] = useState(LOCATIONS[0].value);
    const [depart, setDepart] = useState("");
    const [retour, setRetour] = useState("");
    const [categorie, setCategorie] = useState("");

    const openWhatsapp = () => {
        const phoneNumber = agency.whatsapp;
        const lieuLabel = LOCATIONS.find(l => l.value === lieu)?.label || lieu;

        const message = encodeURIComponent(
            `Bonjour Marrakech Location ! Je souhaite réserver une voiture.\n` +
            `- Lieu de prise en charge : ${lieuLabel}\n` +
            `- Date de départ : ${depart || 'À préciser'}\n` +
            `- Date de retour : ${retour || 'À préciser'}` +
            (categorie ? `\n- Catégorie souhaitée : ${categorie}` : '')
        );

        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="home-page">
            <Helmet>
                <title>Marrakech Location | Louer une voiture à Marrakech</title>
                <meta name="description" content="Louez votre voiture à Marrakech au meilleur prix. Kilométrage illimité, livraison gratuite à l'aéroport Mohammed V et assistance WhatsApp 7j/7." />
                <meta property="og:title" content="Marrakech Location | Louer une voiture à Marrakech" />
                <meta property="og:description" content="Louez votre voiture à Marrakech au meilleur prix. Kilométrage illimité, livraison à l'aéroport." />
                <meta property="og:type" content="website" />
            </Helmet>
            {/* 1. HERO & RESERVATION ENGINE */}
            <section className="hero-section">
                {/* Animation d'apparition en douceur pour tout le bloc d'en-tête */}
                <div className="hero-content">
                    <h1 data-aos="fade-up" data-aos-duration="500">Louez plus qu'une voiture, choisissez une expérience.</h1>

                    <div className="booking-widget" data-aos="fade-up" data-aos-duration="1500">
                        <div className="booking-widget-row">
                            <div className="booking-field">
                                <label htmlFor="hero-lieu">Lieu de prise en charge</label>
                                <select
                                    id="hero-lieu"
                                    value={lieu}
                                    onChange={(e) => setLieu(e.target.value)}
                                >
                                    {LOCATIONS.map(l => (
                                        <option key={l.value} value={l.value}>{l.label}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="booking-field">
                                <label htmlFor="hero-categorie">Catégorie</label>
                                <select
                                    id="hero-categorie"
                                    value={categorie}
                                    onChange={(e) => setCategorie(e.target.value)}
                                >
                                    {CATEGORIES.map(c => (
                                        <option key={c.value} value={c.value}>{c.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="booking-widget-row">
                            <div className="booking-field">
                                <label htmlFor="hero-depart">Date de départ</label>
                                <input
                                    id="hero-depart"
                                    type="datetime-local"
                                    value={depart}
                                    onChange={(e) => setDepart(e.target.value)}
                                />
                            </div>

                            <div className="booking-field">
                                <label htmlFor="hero-retour">Date de retour</label>
                                <input
                                    id="hero-retour"
                                    type="datetime-local"
                                    value={retour}
                                    onChange={(e) => setRetour(e.target.value)}
                                />
                            </div>
                        </div>

                        <button className="booking-cta">
                            Voir les voitures disponibles
                        </button>

                        <button className="booking-whatsapp-link" onClick={openWhatsapp}>
                            <i className="bi bi-whatsapp"></i>
                            Réserver directement via WhatsApp
                        </button>

                        <div className="hero-trust-badges">
                            <span className="badge-item"><span className="checkmark">✓</span> Livraison à l’aéroport</span>
                            <span className="badge-divider">·</span>
                            <span className="badge-item"><span className="checkmark">✓</span> Assurance incluse</span>
                            <span className="badge-divider">·</span>
                            <span className="badge-item"><span className="checkmark">✓</span> Assistance WhatsApp 7j/7</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. FLEET PREVIEW SECTION */}
            <Catalogue page={false} />

            {/* 3. REVIEWS SECTION */}
            <section className="reviews-section">
                <div className="reviews-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {sampleReviews.map((review, index) => (
                        <Avis 
                            key={review.id} 
                            {...review}
                        />
                    ))}
                </div>
            </section>

            {/* 4. PREMIUM ADVANTAGES */}
            <section className="advantages-section">
                {/* Avantage 1 : Glisse depuis la gauche */}
                <div className="advantage-item" data-aos="fade-up">
                    <h3><Infinity color='#B23A2A' /> Kilométrage Illimité</h3>
                    <p>Profitez de votre voyage sans vous soucier des distances parcourues.</p>
                </div>
                {/* Avantage 2 : Monte depuis le bas */}
                <div className="advantage-item" data-aos="fade-up">
                    <h3><Shield color='#B23A2A' /> Protection complète incluse</h3>
                    <p>Conduisez l'esprit tranquille grâce à nos garanties complètes adaptées.</p>
                </div>
                {/* Avantage 3 : Glisse depuis la droite */}
                <div className="advantage-item" data-aos="fade-up">
                    <h3><Handshake color='#B23A2A' /> Assistance premium 7j/7</h3>
                    <p>Notre équipe locale vous accompagne à chaque étape de votre road trip.</p>
                </div>
            </section>
        </div>
    )
}

export default Home;