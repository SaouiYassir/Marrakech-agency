import { useState } from 'react';
import { CarFront, Luggage, Settings2, UsersRound } from 'lucide-react';
import './CarCard.css';

function CarCard({ image, name, category, transmission, seats, luggage, price, onBook }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="car-card">
      <div className="car-image-wrapper">
        {imageError ? (
          <div className="car-image-fallback" role="img" aria-label={`Image de ${name} indisponible`}>
            <CarFront aria-hidden="true" />
            <span>Visuel bientôt disponible</span>
          </div>
        ) : (
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      <div className="car-details">
        <div className="car-meta">
          <p className="car-category">{category}</p>
          <h3 className="car-name">{name}</h3>
        </div>

        <ul className="car-specs" aria-label={`Caractéristiques de ${name}`}>
          <li>
            <Settings2 aria-hidden="true" />
            {transmission}
          </li>
          <li>
            <UsersRound aria-hidden="true" />
            {seats} places
          </li>
          <li>
            <Luggage aria-hidden="true" />
            {luggage}
          </li>
        </ul>

        <div className="car-footer">
          <p className="price-container">
            <span className="price-label">À partir de</span>
            <span className="car-price">
              <strong>{price} MAD</strong>
              <span> / jour</span>
            </span>
          </p>

          <button
            type="button"
            className="btn-book"
            aria-label={`Demander la disponibilité de ${name}`}
            onClick={onBook}
          >
            Réserver
          </button>
        </div>
      </div>
    </article>
  );
}

export default CarCard;
