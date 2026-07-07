import React from 'react';
import './About.css';
import { Helmet } from 'react-helmet-async';

function About() {
  return (
    <div className="conditions-page">
      <Helmet>
        <title>À Propos de Nous | Marrakech Location</title>
        <meta name="description" content="Découvrez l'histoire de notre agence de location de voitures à Marrakech. Notre engagement : transparence, prix bas, assurance incluse et service premium." />
      </Helmet>
      {/* 1. En-tête de la Page */}
      <section className="conditions-hero" data-aos="fade-up">
        <span className="conditions-subtitle">Transparence Totale</span>
        <h1>Informations & Conditions de Location</h1>
        <p>Tout ce qu'il faut savoir pour préparer votre roadtrip au Maroc en toute sérénité. Pas de frais cachés, pas de mauvaises surprises.</p>
      </section>

      {/* 2. Contenu principal sous forme d'accordéons éditoriaux */}
      <section className="conditions-container">

        <div className="accordion-group">

          <details className="condition-accordion" open data-aos="fade-up">
            <summary>
              <span className="accordion-num">01</span>
              <h3>Conditions de Conducteur & Permis</h3>
              <span className="accordion-icon"></span>
            </summary>
            <div className="accordion-content">
              <p>Pour louer un véhicule chez nous, le conducteur principal ainsi que les conducteurs additionnels doivent remplir les critères suivants :</p>
              <ul>
                <li><strong>Âge minimum :</strong> 23 ans révolus pour les catégories économiques et intermédiaires, 25 ans pour les SUV de luxe et véhicules premium.</li>
                <li><strong>Validité du permis :</strong> Être titulaire d'un permis de conduire en cours de validité depuis **minimum 2 ans**. Les permis nationaux (européens, etc.) sont parfaitement acceptés.</li>
              </ul>
            </div>
          </details>

          <details className="condition-accordion" data-aos="fade-up">
            <summary>
              <span className="accordion-num">02</span>
              <h3>Paiement, Tarifs & Caution</h3>
              <span className="accordion-icon"></span>
            </summary>
            <div className="accordion-content">
              <p>Nous prônons une transparence financière absolue pour sécuriser votre séjour :</p>
              <ul>
                <li><strong>Inclus dans le prix :</strong> Le kilométrage illimité, la livraison à l'aéroport ou à votre hôtel, ainsi que l'assurance responsabilité civile obligatoire.</li>
                <li><strong>La Caution :</strong> Une pré-autorisation par carte bancaire (crédit ou débit) est demandée lors de la remise des clés. Le montant dépend de la catégorie du véhicule choisi et vous est restitué instantanément dès le retour du véhicule.</li>
                <li><strong>Modes de règlement :</strong> Vous pouvez régler en ligne ou directement à la livraison en espèces (Euro/Dirham) ou par carte de crédit.</li>
              </ul>
            </div>
          </details>

          <details className="condition-accordion" data-aos="fade-up">
            <summary>
              <span className="accordion-num">03</span>
              <h3>Politique de Carburant (Équitable)</h3>
              <span className="accordion-icon"></span>
            </summary>
            <div className="accordion-content">
              <p>Chez nous, pas de frais de service de carburant abusifs. Nous appliquons la politique du **"Pris Egal - Rendu Egal"** :</p>
              <p>Le véhicule vous est livré avec un certain niveau de carburant (généralement le plein ou à moitié), et vous devez simplement le restituer avec le même niveau. C'est simple, juste, et économique.</p>
            </div>
          </details>

          <details className="condition-accordion" data-aos="fade-up">
            <summary>
              <span className="accordion-num">04</span>
              <h3>Assurances & Assistance 7j/7</h3>
              <span className="accordion-icon"></span>
            </summary>
            <div className="accordion-content">
              <p>Partez l'esprit tranquille sur les routes marocaines grâce à notre couverture complète :</p>
              <ul>
                <li><strong>Assurance incluse :</strong> Protection collision et vol avec franchise (le montant maximum dont vous êtes responsable en cas de dégâts).</li>
                <li><strong>Assistance WhatsApp 24h/24 & 7j/7 :</strong> Un pneu crevé ? Un voyant allumé ? Notre équipe locale est joignable instantanément pour vous envoyer une assistance mécanique ou un véhicule de remplacement partout au Maroc.</li>
              </ul>
            </div>
          </details>

        </div>

        {/* 3. Bloc d'appel à l'action en bas de page */}
        <div className="conditions-footer-cta" data-aos="fade-up">
          <h3>Une question spécifique non listée ici ?</h3>
          <p>Nos conseillers vous répondent instantanément et configurent votre offre sur-mesure.</p>
          <a href="https://wa.me/212601109965" target="_blank" rel="noopener noreferrer" className="cta-whatsapp">
            Contacter un conseiller sur WhatsApp
          </a>
        </div>

      </section>
    </div>
  );
}

export default About;