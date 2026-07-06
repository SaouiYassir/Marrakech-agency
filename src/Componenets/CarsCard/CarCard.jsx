import React from 'react';
import './CarCard.css';

function CarCard({ image, name, category, transmission, seats, luggage, price, onBook }) {
  return (
    <div className="car-card">
      {/* Visual Container */}
      <div className="car-image-wrapper">
        <img src={image} alt={name} loading="lazy" />
      </div>

      {/* Content Details */}
      <div className="car-details">
        <div className="car-meta">
          <span className="car-category">{category}</span>
          <h3 className="car-name">{name}</h3>
        </div>

        {/* Technical Specification Chips */}
        <div className="car-specs">
          <span className="spec-chip" title="Transmission">
            🕹️ {transmission}
          </span>
          <span className="spec-chip" title="Nombre de places">
            👥 {seats} Places
          </span>
          <span className="spec-chip" title="Capacité bagages">
            🧳 {luggage}
          </span>
        </div>

        {/* Pricing & Booking CTA */}
        <div className="car-footer">
          <div className="price-container">
            <span className="price-label">À partir de</span>
            <span className="car-price">
              <strong>{price}€</strong> <small>/ jour</small>
            </span>
          </div>
          <button className="btn-book" onClick={onBook}>
            Réserver
          </button>
        </div>
      </div>
    </div>
  );
}

export default CarCard;