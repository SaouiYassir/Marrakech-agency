import { Clock3, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ContactForm from '../../Componenets/Form/ContactForm.jsx';
import './Contact.css';
import agency from '../../Config/Agency';

function Contact() {
  const whatsappUrl = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(
    'Bonjour, je souhaite obtenir des informations pour une location de voiture à Marrakech.',
  )}`;

  return (
    <div className="contact-page">
      <Helmet>
        <title>Contact et devis | Marrakech Location</title>
        <meta
          name="description"
          content="Demandez un devis de location de voiture à Marrakech par formulaire, téléphone ou WhatsApp."
        />
        <link rel="canonical" href="https://marrakech-agency.vercel.app/contact" />
      </Helmet>

      <header className="contact-hero">
        <p className="contact-subtitle">Disponibles 7j/7</p>
        <h1>Préparons votre location à Marrakech</h1>
        <p>
          Indiquez vos dates et le véhicule souhaité. Notre équipe vous confirme la disponibilité,
          le tarif et les modalités de livraison.
        </p>
      </header>

      <section className="contact-container" aria-labelledby="contact-options-title">
        <h2 id="contact-options-title" className="sr-only">Moyens de contact</h2>

        <aside className="contact-info-panel" aria-label="Coordonnées de l’agence">
          <div className="info-block">
            <MessageCircle aria-hidden="true" />
            <div>
              <h2>Réponse rapide</h2>
              <p>Pour une demande urgente ou une modification de dernière minute.</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-whatsapp-btn"
              >
                Échanger sur WhatsApp
                <span className="sr-only">, ouvre un nouvel onglet</span>
              </a>
            </div>
          </div>

          <div className="info-block">
            <Phone aria-hidden="true" />
            <div>
              <h2>Téléphone</h2>
              <p>Appelez-nous pour vérifier immédiatement une disponibilité.</p>
              <a href={`tel:${agency.phoneHref}`} className="contact-phone-link">
                {agency.phone}
              </a>
            </div>
          </div>

          <div className="info-block">
            <MapPin aria-hidden="true" />
            <div>
              <h2>Livraison à Marrakech</h2>
              <p>Aéroport Marrakech-Ménara, riad, hôtel ou adresse convenue lors de la réservation.</p>
            </div>
          </div>

          <div className="info-block">
            <Clock3 aria-hidden="true" />
            <div>
              <h2>Horaires</h2>
              <p>{agency.hours}. Les horaires de remise des clés sont convenus selon votre arrivée.</p>
            </div>
          </div>
        </aside>

        <div className="contact-form-panel">
          <div className="form-wrapper-header">
            <p className="contact-form-kicker">Demande de devis</p>
            <h2>Envoyer un message</h2>
            <p>Nous revenons vers vous avec les informations nécessaires à votre réservation.</p>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="contact-map-section" aria-labelledby="contact-map-title">
        <div className="contact-map-heading">
          <p className="contact-subtitle">Zone de service</p>
          <h2 id="contact-map-title">Marrakech et ses environs</h2>
        </div>
        <div className="contact-map">
          <iframe
            title="Carte de la zone de service à Marrakech"
            src={agency.address.mapEmbedUrl}
            width="600"
            height="400"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </div>
  );
}

export default Contact;
