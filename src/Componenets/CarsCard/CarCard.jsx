import React from 'react';
import { UsersRound, Luggage, Joystick } from 'lucide-react';
import './CarCard.css';

// Ajout de "...aosProps" pour intercepter n'importe quel attribut data-aos-* passé depuis le parent
function CarCard({ image, name, category, transmission, seats, luggage, price, onBook, ...aosProps }) {
  return (
    <div className="car-card" {...aosProps}>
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
            <Joystick size={20} /> {transmission}
          </span>
          <span className="spec-chip" title="Nombre de places">
            <UsersRound size={20} /> {seats} Places
          </span>
          <span className="spec-chip" title="Capacité bagages">
            <Luggage size={20} /> {luggage}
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