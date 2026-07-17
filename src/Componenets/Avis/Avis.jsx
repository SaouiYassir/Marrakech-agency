import './Avis.css';

function Avis({ nom, comment, stars }) {
  const safeStars = Math.max(0, Math.min(5, stars));

  return (
    <figure className="review-card">
      <span className="review-card__quote" aria-hidden="true">“</span>

      <div className="review-card__stars" role="img" aria-label={`Note de ${safeStars} sur 5`}>
        {Array.from({ length: 5 }, (_, index) => (
          <span
            key={index}
            className={index < safeStars ? 'star is-filled' : 'star'}
            aria-hidden="true"
          >
            ★
          </span>
        ))}
      </div>

      <blockquote>
        <p>{comment}</p>
      </blockquote>

      <figcaption>{nom}</figcaption>
    </figure>
  );
}

export default Avis;
