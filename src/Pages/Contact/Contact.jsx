import React from 'react';
import { Helmet } from 'react-helmet-async';
import ContactForm from '../../Componenets/Form/ContactForm.jsx'; // Votre formulaire stylisé
import './Contact.css';
import agency from '../../Config/Agency.js';

function Contact() {
    return (
        <div className="contact-page">
            <Helmet>
                <title>Contactez-nous | Marrakech Location</title>
                <meta name="description" content="Une question ou besoin d'un devis personnalisé ? Contactez notre agence par formulaire, téléphone ou directement via notre assistance WhatsApp." />
            </Helmet>
            {/* 1. En-tête Éditorial */}
            <section className="contact-hero" data-aos="fade-up">
                <span className="contact-subtitle">Disponibles 24/7</span>
                <h1>Créons ensemble votre prochain voyage</h1>
                <p>Une question ? Une demande spécifique pour un véhicule de prestige ? Notre équipe est à votre entière disposition.</p>
            </section>

            {/* 2. Section Principale en deux colonnes */}
            <section className="contact-container">

                {/* Colonne Gauche : Infos Premium */}
                <div className="contact-info-panel" data-aos="fade-right">
                    <div className="info-block">
                        <h3>Assistance Immédiate</h3>
                        <p className="info-desc">Pour une réservation urgente ou une modification de dernière minute :</p>
                        <a href="https://wa.me/212601109965" target="_blank" rel="noopener noreferrer" className="contact-whatsapp-btn">
                            <i className="bi bi-whatsapp"></i> Échanger sur WhatsApp
                        </a>
                        <a href="tel:+212601109965" className="contact-phone-link">
                            <i className="bi bi-telephone-fill" ></i> {agency.phone}
                        </a>
                    </div>

                    <hr className="info-divider" />

                    <div className="info-block">
                        <h3>Nos Points de Retrait</h3>
                        <ul className="locations-list">
                            <li>
                                <strong>Casablanca :</strong> Aéroport International Mohammed V & Agence Centre-Ville.
                            </li>
                            <li>
                                <strong>Marrakech :</strong> Aéroport Marrakech-Ménara & Livraison sur-mesure à votre Riad/Hôtel.
                            </li>
                        </ul>
                    </div>

                    <hr className="info-divider" />

                    <div className="info-block">
                        <h3>Horaires</h3>
                        <p>Notre service de livraison et de récupération des clés fonctionne <strong>7j/7, de jour comme de nuit</strong>, en fonction de vos horaires de vol.</p>
                    </div>
                </div>

                {/* Colonne Droite : Le Formulaire en ligne */}
                <div className="contact-form-panel" data-aos="fade-left">
                    <div className="form-wrapper-header">
                        <h3>Envoyer un message</h3>
                        <p>Nous vous répondons par email sous un délai maximum de 2 heures.</p>
                    </div>
                    <ContactForm />
                </div>

            </section>

            <div className="contact-map" data-aos="fade-up">
                <iframe
                    title="Localisation Casablanca Location"
                    src="https://maps.google.com/maps?q=Boulevard%20de%20la%20Corniche%2C%20Casablanca%2C%20Maroc&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
            </div>
        </div>
    );
}

export default Contact;