import './Catalogue.css'
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom'; // Assure-toi d'importer Link si nécessaire
import CarCard from '../../Componenets/CarsCard/CarCard';

const FULL_FLEET = [
  { id: 1, name: "Range Rover Evoque", category: "SUV", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 85, image: "https://images.unsplash.com/photo-1604395924490-a3a18bb7193e?q=80&w=1002" },
  { id: 2, name: "Hyundai i20", category: "Économique", transmission: "Manuelle", seats: 5, luggage: "2 Bagages", price: 30, image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1000" },
  { id: 3, name: "Mercedes-Benz Classe C", category: "Berline", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 120, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1000" },
  { id: 4, name: "Peugeot Partner", category: "Utilitaire", transmission: "Manuelle", seats: 3, luggage: "Gros volume", price: 45, image: "https://images.unsplash.com/photo-1516514838612-4ebc3c393bc6?q=80&w=1000" }
];

const FILTER_TABS = [
  { id: 'all', label: "Tous les véhicules", value: "" },
  { id: 'eco', label: "Économique", value: "Économique" },
  { id: 'berline', label: "Berline", value: "Berline" },
  { id: 'suv', label: "SUV", value: "SUV" },
  { id: 'util', label: "Utilitaire", value: "Utilitaire" }
];

function Catalogue({ page }) {
  const [activeTab, setActiveTab] = useState('');

  // États pour la fenêtre modale de réservation dynamique
  const [selectedCar, setSelectedCar] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [durationDays, setDurationDays] = useState(1);

  // Filtrage basé sur l'onglet actif
  const displayedCars = useMemo(() => {
    return activeTab 
      ? FULL_FLEET.filter(car => car.category.toLowerCase() === activeTab.toLowerCase())
      : FULL_FLEET;
  }, [activeTab]);

  // Calcul instantané du prix cumulé en MAD
  const totalPrice = useMemo(() => {
    return selectedCar ? selectedCar.price * durationDays : 0;
  }, [selectedCar, durationDays]);

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!selectedCar || !startDate) return;

    const phoneNumber = "212601109965";
    const formattedDate = new Date(startDate).toLocaleDateString('fr-FR', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    const message = encodeURIComponent(
      `✨ *Nouvelle Demande de Réservation* ✨\n\n` +
      `🚗 *Véhicule :* ${selectedCar.name} (${selectedCar.category})\n` +
      `📅 *Date de Prise en charge :* ${formattedDate}\n` +
      `⏱️ *Durée :* ${durationDays} jour${durationDays > 1 ? 's' : ''}\n` +
      `💰 *Prix Total Estimé :* ${totalPrice} MAD\n\n` +
      `Merci de me confirmer la disponibilité !`
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
    setSelectedCar(null); // Ferme la fenêtre
  };

  // Fenêtre modale réutilisable
  const renderBookingModal = () => {
    if (!selectedCar) return null;
    return (
      <div className="modal-overlay" onClick={() => setSelectedCar(null)}>
        <div className="modal-window" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close-btn" onClick={() => setSelectedCar(null)}>×</button>
          
          <div className="modal-header">
            <h2>Configurer votre réservation</h2>
            <p className="modal-car-selection">Véhicule choisi : <strong>{selectedCar.name}</strong> ({selectedCar.price} MAD / jour)</p>
          </div>

          <form onSubmit={handleWhatsAppSubmit} className="modal-form">
            <div className="modal-field">
              <label>Date & Heure de prise en charge</label>
              <input 
                type="datetime-local" 
                value={startDate} 
                onChange={(e) => setStartDate(e.target.value)} 
                required 
              />
            </div>

            <div className="modal-field">
              <label>Nombre de jours de location</label>
              <div className="counter-input-row">
                <input 
                  type="number" 
                  min="1" 
                  max="90" 
                  value={durationDays} 
                  onChange={(e) => setDurationDays(Math.max(1, parseInt(e.target.value) || 1))}
                  required 
                />
                <span className="unit-label">Jour{durationDays > 1 ? 's' : ''}</span>
              </div>
            </div>

            <div className="modal-total-summary">
              <span className="total-title">Prix Total Estimé :</span>
              <span className="total-amount">{totalPrice} MAD <small>/ {durationDays} j</small></span>
            </div>

            <button type="submit" className="modal-submit-cta">
              <i className="bi bi-whatsapp"></i> Réserver sur WhatsApp
            </button>
          </form>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // CASE: PAGE ACCUEIL (Basé exactement sur ta section HTML demandée)
  // ==========================================================================
  if (page === false) {
    return (
      <>
        <section className="fleet-section">
          <div className="section-header">
            <h2>Véhicules À La Une</h2>
            <p>Une sélection de nos véhicules les plus demandés pour arpenter la ville ocre.</p>
          </div>

          <div className="fleet-grid">
            {FULL_FLEET.slice(0, 3).map((car) => (
              <CarCard
                key={car.id}
                {...car}
                onBook={() => setSelectedCar(car)} // Ouvre la modale au lieu du console.log
              />
            ))}
          </div>

          <div className="catalogue-cta-container">
            <Link to='/catalogue' className="btn-link-editorial">
              Voir Tout Le Catalogue →
            </Link>
          </div>
        </section>

        {renderBookingModal()}
      </>
    );
  }

  // ==========================================================================
  // CASE: PAGE CATALOGUE COMPLET
  // ==========================================================================
  return (
    <div className="catalogue-page">
      <section className="catalogue-hero">
        <span className="catalogue-subtitle">Notre Flotte</span>
        <h1>Choisissez votre prochaine destination</h1>
        <p>Des citadines agiles pour la ville aux SUV premium pour vos escapades, trouvez le véhicule idéal.</p>
      </section>

      <div className="catalogue-filters-bar">
        <div className="tabs-container">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              className={`filter-tab ${activeTab === tab.value ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <section className="catalogue-container">
        <div className="catalogue-grid">
          {displayedCars.length > 0 ? (
            displayedCars.map((car) => (
              <div key={car.id} className="catalogue-card-wrapper">
                <CarCard 
                  {...car} 
                  onBook={() => setSelectedCar(car)} 
                />
              </div>
            ))
          ) : (
            <div className="catalogue-empty">
              <h3>Aucun véhicule disponible</h3>
              <p>Nous n'avons pas de modèle correspondant à cette catégorie pour le moment.</p>
            </div>
          )}
        </div>
      </section>

      {renderBookingModal()}
    </div>
  );
}

export default Catalogue;