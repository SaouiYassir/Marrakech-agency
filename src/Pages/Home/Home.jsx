import {
  Handshake,
  InfinityIcon,
  MessageCircle,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import './Home.css';
import agency from '../../Config/Agency.ts';
import Avis from '../../Componenets/Avis/Avis';
import Catalogue from '../Catalogue/Catalogue.jsx';
import heroImage from '../../assets/marrakech-road.jpg';

const REVIEWS = [
  {
    id: 1,
    nom: 'Thomas K.',
    stars: 5,
    comment:
      'Voiture impeccable livrée directement à notre hôtel. Service client très réactif via WhatsApp.',
  },
  {
    id: 2,
    nom: 'Karim Benjelloun',
    stars: 5,
    comment:
      'La voiture était parfaitement propre et livrée à l’heure à l’aéroport de Marrakech. Une équipe professionnelle et arrangeante.',
  },
  {
    id: 3,
    nom: 'Sarah & Thomas',
    stars: 5,
    comment:
      'Aucun frais caché au retour. Le kilométrage illimité nous a permis de découvrir la région en toute tranquillité.',
  },
];

const whatsappMessage = encodeURIComponent(
  'Bonjour Marrakech Location ! Je souhaite obtenir des informations pour louer un véhicule.',
);

function Home() {
  const whatsappUrl = `https://wa.me/${agency.whatsapp}?text=${whatsappMessage}`;

  return (
    <div className="home-page">
      <Helmet>
        <title>Marrakech Location | Location de voitures à Marrakech</title>
        <meta
          name="description"
          content="Louez votre voiture à Marrakech avec kilométrage illimité, livraison à l’aéroport et assistance WhatsApp 7j/7."
        />
        <meta
          property="og:title"
          content="Marrakech Location | Location de voitures à Marrakech"
        />
        <meta
          property="og:description"
          content="Une location simple à Marrakech, avec livraison flexible et assistance locale 7j/7."
        />
        <link rel="canonical" href="https://marrakech-agency.vercel.app/" />
        <link rel="preload" as="image" href={heroImage} />
      </Helmet>

      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero__container">
          <div className="home-hero__content">
            <p className="home-hero__eyebrow">
              Location de voitures à Marrakech
            </p>

            <h1 id="home-hero-title" className="home-hero__title">
              Louez plus qu’une voiture,
              <span> choisissez une expérience.</span>
            </h1>

            <p className="home-hero__description">
              Kilométrage illimité, livraison à l’aéroport ou à votre hébergement
              et assistance locale réactive 7j/7.
            </p>

            <div className="home-hero__actions">
              <a
                className="home-hero__button home-hero__button--primary"
                href="#fleet-preview"
              >
                Découvrir la flotte
              </a>

              <a
                className="home-hero__button home-hero__button--secondary"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                Réserver via WhatsApp
                <span className="sr-only">, ouvre un nouvel onglet</span>
              </a>
            </div>

            <ul className="home-hero__benefits" aria-label="Services inclus">
              <li>
                <Plane aria-hidden="true" />
                Livraison à l’aéroport
              </li>
              <li>
                <InfinityIcon aria-hidden="true" />
                Kilométrage illimité
              </li>
              <li>
                <ShieldCheck aria-hidden="true" />
                Assurance incluse
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div id="fleet-preview" className="fleet-preview">
        <Catalogue isPreview />
      </div>

      <section className="advantages-section" aria-labelledby="advantages-title">
        <div className="home-section-container">
          <div className="home-section-heading">
            <p className="home-section-kicker">Pourquoi nous choisir</p>
            <h2 id="advantages-title">
              Une location simple, avec l’essentiel déjà inclus
            </h2>
          </div>

          <div className="advantages-grid">
            <article className="advantage-item">
              <InfinityIcon className="advantage-item__icon" aria-hidden="true" />
              <div>
                <h3>Kilométrage illimité</h3>
                <p>Explorez Marrakech et sa région sans compter les kilomètres.</p>
              </div>
            </article>

            <article className="advantage-item">
              <ShieldCheck className="advantage-item__icon" aria-hidden="true" />
              <div>
                <h3>Assurance incluse</h3>
                <p>Les conditions de couverture et de caution sont expliquées avant votre départ.</p>
              </div>
            </article>

            <article className="advantage-item">
              <Handshake className="advantage-item__icon" aria-hidden="true" />
              <div>
                <h3>Assistance locale 7j/7</h3>
                <p>Une équipe joignable avant, pendant et après votre location.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="reviews-section" aria-labelledby="reviews-title">
        <div className="home-section-container">
          <div className="home-section-heading">
            <p className="home-section-kicker">Expériences clients</p>
            <h2 id="reviews-title">Des voyageurs accompagnés du premier message au retour</h2>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <Avis key={review.id} {...review} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
