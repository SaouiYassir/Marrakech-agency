import './Home.css'
import CarCard from '../../Componenets/CarsCard/CarCard';

const fleet = [
    { id: 1, name: "Range Rover Evoque", category: "SUV de luxe", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 85, image: "https://images.unsplash.com/photo-1604395924490-a3a18bb7193e?q=80&w=1002&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
];

function Home() {
    return (
        <div className="home-page">
            {/* 1. HERO & RESERVATION ENGINE */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Louez plus qu'une voiture, choisissez une expérience.</h1>

                    <div className="booking-widget">
                        <form className="widget-form" onSubmit={(e) => { e.preventDefault() }}>
                            <div className="input-group">
                                <label>Lieu de prise en charge</label>
                                <select>
                                    <option>Aéroport Marrakech-Menara</option>
                                    <option>Centre-ville / Guéliz</option>
                                    <option>Livraison à votre Riad/Hôtel</option>
                                </select>
                            </div>
                            <div className="input-group">
                                <label>Départ</label>
                                <input type="datetime-local" />
                            </div>
                            <div className="input-group">
                                <label>Retour</label>
                                <input type="datetime-local" />
                            </div>
                            <button type="submit" className="btn-search">Trouver une voiture</button>
                        </form>
                    </div>
                </div>
            </section>

            {/* 2. FEATURED VEHICLES */}
            <section className="fleet-section">
                <div className="section-header">
                    <h2>Véhicules À La Une</h2>
                    <p>Une sélection de nos véhicules les plus demandés pour arpenter la ville ocre.</p>
                </div>

                <div className="fleet-grid">
                    {fleet.map(car => (
                        <CarCard
                            key={car.id}
                            {...car}
                            onBook={() => console.log(`Booking car ID: ${car.id}`)}
                        />
                    ))}
                </div>
            </section>

            {/* 3. PREMIUM ADVANTAGES */}
            <section className="advantages-section">
                <div className="advantage-item">
                    <h3>📍 Kilométrage Illimité</h3>
                    <p>Profitez de votre voyage sans vous soucier des distances parcourues.</p>
                </div>
                <div className="advantage-item">
                    <h3>Shield Assurance Incluse</h3>
                    <p>Conduisez l'esprit tranquille grâce à nos garanties complètes adaptées.</p>
                </div>
                <div className="advantage-item">
                    <h3>🤝 Support Premium</h3>
                    <p>Notre équipe locale vous accompagne à chaque étape de votre road trip.</p>
                </div>
            </section>
        </div>
    )
}

export default Home