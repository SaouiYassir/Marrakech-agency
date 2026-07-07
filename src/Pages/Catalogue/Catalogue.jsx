import './Catalogue.css'
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import CarCard from '../../Componenets/CarsCard/CarCard';

const FULL_FLEET = [
  { id: 1, name: "Range Rover Evoque", category: "SUV", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 85, image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=500&q=80" },
  { id: 2, name: "Hyundai i20", category: "Économique", transmission: "Manuelle", seats: 5, luggage: "2 Bagages", price: 30, image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=500&q=80" },
  { id: 3, name: "Mercedes-Benz Classe C", category: "Berline", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 120, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&q=80" },
  { id: 4, name: "Peugeot Partner", category: "Utilitaire", transmission: "Manuelle", seats: 3, luggage: "Gros volume", price: 45, image: "https://images.unsplash.com/photo-1516514838612-4ebc3c393bc6?w=500&q=80" },
  { id: 5, name: "Dacia Sandero Stepway", category: "Économique", transmission: "Manuelle", seats: 5, luggage: "2 Bagages", price: 35, image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=500&q=80" },
  { id: 6, name: "Renault Clio 5", category: "Économique", transmission: "Manuelle", seats: 5, luggage: "2 Bagages", price: 40, image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500&q=80" },
  { id: 7, name: "Volkswagen Golf 8", category: "Berline", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 70, image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=500&q=80" },
  { id: 8, name: "Hyundai Tucson", category: "SUV", transmission: "Auto", seats: 5, luggage: "4 Bagages", price: 85, image: "https://images.unsplash.com/photo-1630051191354-932e27e318fe?w=500&q=80" },
  { id: 9, name: "Peugeot 3008", category: "SUV", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 75, image: "https://images.unsplash.com/photo-1742811969388-d73cc0413d76?w=500&q=80" },
  { id: 10, name: "Toyota RAV4 Hybride", category: "SUV", transmission: "Auto", seats: 5, luggage: "4 Bagages", price: 95, image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=500&q=80" },
  { id: 11, name: "Tesla Model 3", category: "Berline", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 120, image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=500&q=80" },
  { id: 12, name: "BMW Série 1", category: "Berline", transmission: "Auto", seats: 5, luggage: "2 Bagages", price: 95, image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&q=80" },
  { id: 13, name: "Audi A3 Sportback", category: "Berline", transmission: "Auto", seats: 5, luggage: "2 Bagages", price: 105, image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=500&q=80" },
  { id: 14, name: "Fiat 500 Hybrid", category: "Économique", transmission: "Manuelle", seats: 4, luggage: "1 Bagage", price: 35, image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=500&q=80" },
  { id: 15, name: "Citroën C3", category: "Économique", transmission: "Manuelle", seats: 5, luggage: "2 Bagages", price: 35, image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=500&q=80" },
  { id: 16, name: "Kia Sportage", category: "SUV", transmission: "Auto", seats: 5, luggage: "4 Bagages", price: 80, image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=500&q=80" },
  { id: 17, name: "Nissan Qashqai", category: "SUV", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 75, image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&q=80" },
  { id: 18, name: "Dacia Duster", category: "SUV", transmission: "Manuelle", seats: 5, luggage: "3 Bagages", price: 55, image: "https://images.unsplash.com/photo-1604395924490-a3a18bb7193e?w=500&q=80" },
  { id: 19, name: "Renault Express Van", category: "Utilitaire", transmission: "Manuelle", seats: 2, luggage: "Grand volume", price: 45, image: "https://images.unsplash.com/photo-1666335009171-3ddc17937d6d?w=500&q=80" },
  { id: 20, name: "Peugeot Expert", category: "Utilitaire", transmission: "Manuelle", seats: 3, luggage: "Très grand volume", price: 65, image: "https://images.unsplash.com/photo-1516514838612-4ebc3c393bc6?w=500&q=80" },
  { id: 21, name: "Volkswagen Tiguan", category: "SUV", transmission: "Auto", seats: 5, luggage: "4 Bagages", price: 110, image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=500&q=80" },
  { id: 22, name: "Seat Ibiza", category: "Économique", transmission: "Manuelle", seats: 5, luggage: "2 Bagages", price: 40, image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=500&q=80" },
  { id: 23, name: "Skoda Octavia", category: "Berline", transmission: "Auto", seats: 5, luggage: "4 Bagages", price: 65, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=500&q=80" },
  { id: 24, name: "Jeep Compass", category: "SUV", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 80, image: "https://images.unsplash.com/photo-1511527844068-006b95d162c2?w=500&q=80" },
  { id: 25, name: "Ford Kuga", category: "SUV", transmission: "Auto", seats: 5, luggage: "3 Bagages", price: 70, image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=500&q=80" },
  { id: 26, name: "Kia Picanto", category: "Économique", transmission: "Manuelle", seats: 4, luggage: "1 Bagage", price: 35, image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80" },
  { id: 27, name: "Hyundai i10", category: "Économique", transmission: "Manuelle", seats: 4, luggage: "1 Bagage", price: 30, image: "https://images.unsplash.com/photo-1646119253693-0b80f2906791?w=500&q=80" },
  { id: 28, name: "Mercedes-Benz Classe A", category: "Berline", transmission: "Auto", seats: 5, luggage: "2 Bagages", price: 100, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&q=80" },
  { id: 29, name: "Peugeot 208", category: "Économique", transmission: "Manuelle", seats: 5, luggage: "2 Bagages", price: 45, image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=500&q=80" },
  { id: 30, name: "Volkswagen Touareg", category: "SUV", transmission: "Auto", seats: 5, luggage: "5 Bagages", price: 190, image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=500&q=80" }
];

const FILTER_TABS = [
  { id: 'all', label: "Tous les véhicules", value: "" },
  { id: 'eco', label: "Économique", value: "Économique" },
  { id: 'berline', label: "Berline", value: "Berline" },
  { id: 'suv', label: "SUV", value: "SUV" },
  { id: 'util', label: "Utilitaire", value: "Utilitaire" }
];

const CARDS_PER_PAGE = 9;

function Catalogue({ page }) {
  const [activeTab, setActiveTab] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Référence pour cibler le haut de la liste
  const listTopRef = useRef(null);

  // États pour la fenêtre modale de réservation dynamique
  const [selectedCar, setSelectedCar] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [durationDays, setDurationDays] = useState(1);

  // Filtrage basé sur l'onglet actif
  const filteredCars = useMemo(() => {
    return activeTab
      ? FULL_FLEET.filter(car => car.category.toLowerCase() === activeTab.toLowerCase())
      : FULL_FLEET;
  }, [activeTab]);

  // Réinitialiser la page à 1 si l'onglet change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  // --- SUPPRESSION DE L'ANCIEN USEEFFECT DE SCROLL INTEMPESTIF ---
  // On gère désormais le scroll manuellement et uniquement là où c'est nécessaire.

  // Nouvelle fonction pour gérer le changement de page de la pagination + Scroll ciblé
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    if (listTopRef.current) {
      listTopRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Calculs pour la pagination
  const totalPages = Math.ceil(filteredCars.length / CARDS_PER_PAGE);
  const displayedCars = useMemo(() => {
    const indexOfLastCar = currentPage * CARDS_PER_PAGE;
    const indexOfFirstCar = indexOfLastCar - CARDS_PER_PAGE;
    return filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  }, [filteredCars, currentPage]);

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
    setSelectedCar(null);
  };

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
              <input type="datetime-local" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
            </div>
            <div className="modal-field">
              <label>Nombre de jours de location</label>
              <div className="counter-input-row">
                <input type="number" min="1" max="90" value={durationDays} onChange={(e) => setDurationDays(Math.max(1, parseInt(e.target.value) || 1))} required />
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

  // CASE: PAGE ACCUEIL
  if (page === false) {
    return (
      <>
        <section className="fleet-section">
          <div className="section-header" data-aos="fade-up">
            <h2>Véhicules À La Une</h2>
            <p>Une sélection de nos véhicules les plus demandés pour arpenter la ville ocre.</p>
          </div>
          <div className="fleet-grid">
            {FULL_FLEET.slice(0, 3).map((car) => (
              <CarCard key={car.id} {...car} onBook={() => setSelectedCar(car)} data-aos="fade-up" />
            ))}
          </div>
          <div className="catalogue-cta-container" data-aos="fade-up">
            <Link to='/catalogue' onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })} className="btn-link-editorial">
              Voir Tout Le Catalogue →
            </Link>
          </div>
        </section>
        {renderBookingModal()}
      </>
    );
  }

  // CASE: CATALOGUE COMPLET
  return (
    <div className="catalogue-page">
      <Helmet>
        <title>Notre Flotte de Véhicules | Marrakech Location</title>
        <meta name="description" content="Découvrez notre catalogue complet de voitures de location à Marrakech : Citadines, berlines confortables, SUV familiaux et utilitaires." />
        <meta property="og:title" content="Notre Flotte de Véhicules | Marrakech Location" />
        <meta property="og:description" content="Découvrez notre catalogue complet de voitures de location à Marrakech : Citadines, Berlines et SUV." />
      </Helmet>
      <section className="catalogue-hero" data-aos="fade-up">
        <span className="catalogue-subtitle">Notre Flotte</span>
        <h1>Choisissez votre prochaine destination</h1>
        <p>Des citadines agiles pour la ville aux SUV premium pour vos escapades, trouvez le véhicule idéal.</p>
      </section>

      {/* Point d'ancrage pour le défilement automatique */}
      <div ref={listTopRef} className="catalogue-filters-bar">
        <div className="tabs-container" data-aos="fade-up">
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
                <CarCard {...car} onBook={() => setSelectedCar(car)} data-aos="fade-up" />
              </div>
            ))
          ) : (
            <div className="catalogue-empty">
              <h3>Aucun véhicule disponible</h3>
              <p>Nous n'avons pas de modèle correspondant à cette catégorie pour le moment.</p>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="pagination-container" data-aos="fade-up">
            <button
              className="pagination-btn"
              onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
            >
              ← Précédent
            </button>

            <span className="pagination-info">
              Page <strong>{currentPage}</strong> sur {totalPages}
            </span>

            <button
              className="pagination-btn"
              onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Suivant →
            </button>
          </div>
        )}
      </section>

      {renderBookingModal()}
    </div>
  );
}

export default Catalogue;