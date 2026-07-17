import { MessageCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import './About.css';
import agency from '../../Config/Agency';

function About() {
  const whatsappUrl = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(
    'Bonjour, j’ai une question à propos des conditions de location.',
  )}`;

  return (
    <div className="conditions-page">
      <Helmet>
        <title>Conditions de location | Marrakech Location</title>
        <meta
          name="description"
          content="Consultez les conditions de location de Marrakech Location : conducteur, permis, caution, carburant, assurance et assistance."
        />
        <link rel="canonical" href="https://marrakech-agency.vercel.app/about" />
      </Helmet>

      <header className="conditions-hero">
        <p className="conditions-subtitle">Transparence avant le départ</p>
        <h1>Informations et conditions de location</h1>
        <p>
          Les points essentiels pour préparer votre location au Maroc. Les conditions
          propres au véhicule sont toujours récapitulées dans votre devis.
        </p>
      </header>

      <section className="conditions-container" aria-labelledby="conditions-details-title">
        <h2 id="conditions-details-title" className="sr-only">Conditions détaillées</h2>

        <div className="accordion-group">
          <details className="condition-accordion" open>
            <summary>
              <span className="accordion-num" aria-hidden="true">01</span>
              <h3>Conducteur et permis</h3>
              <span className="accordion-icon" aria-hidden="true" />
            </summary>
            <div className="accordion-content">
              <p>Le conducteur principal et les conducteurs additionnels doivent respecter ces critères :</p>
              <ul>
                <li>
                  <strong>Âge minimum :</strong> {agency.legal.minAge} ans pour les catégories courantes et {agency.legal.premiumMinAge} ans pour certains véhicules premium.
                </li>
                <li>
                  <strong>Ancienneté du permis :</strong> au moins {agency.legal.minLicenseYears} ans, avec un permis en cours de validité et accepté au Maroc.
                </li>
              </ul>
            </div>
          </details>

          <details className="condition-accordion">
            <summary>
              <span className="accordion-num" aria-hidden="true">02</span>
              <h3>Tarif, paiement et caution</h3>
              <span className="accordion-icon" aria-hidden="true" />
            </summary>
            <div className="accordion-content">
              <ul>
                <li>
                  <strong>Tarif :</strong> le kilométrage illimité, la livraison convenue et l’assurance indiquée au contrat sont inclus dans le devis.
                </li>
                <li>
                  <strong>Caution :</strong> son montant et son mode de blocage dépendent du véhicule. Sa libération après restitution peut ensuite dépendre des délais bancaires.
                </li>
                <li><strong>Paiement :</strong> {agency.legal.paymentNote}</li>
              </ul>
            </div>
          </details>

          <details className="condition-accordion">
            <summary>
              <span className="accordion-num" aria-hidden="true">03</span>
              <h3>Carburant</h3>
              <span className="accordion-icon" aria-hidden="true" />
            </summary>
            <div className="accordion-content">
              <p>
                La règle est simple : le véhicule est rendu avec le même niveau de carburant qu’au moment de la prise en charge. Le niveau est noté avec vous sur l’état de départ.
              </p>
            </div>
          </details>

          <details className="condition-accordion">
            <summary>
              <span className="accordion-num" aria-hidden="true">04</span>
              <h3>Assurance et assistance</h3>
              <span className="accordion-icon" aria-hidden="true" />
            </summary>
            <div className="accordion-content">
              <ul>
                <li>
                  <strong>Assurance :</strong> la couverture, les exclusions et la franchise applicables figurent sur le contrat de location.
                </li>
                <li>
                  <strong>Assistance 7j/7 :</strong> notre équipe vous indique la marche à suivre en cas d’incident ou de panne.
                </li>
              </ul>
            </div>
          </details>

          <details className="condition-accordion">
            <summary>
              <span className="accordion-num" aria-hidden="true">05</span>
              <h3>Modification et annulation</h3>
              <span className="accordion-icon" aria-hidden="true" />
            </summary>
            <div className="accordion-content">
              <p>{agency.legal.cancellationPolicy}</p>
              <p>Prévenez-nous dès que possible pour toute modification de date, d’heure ou de lieu de livraison.</p>
            </div>
          </details>
        </div>

        <aside className="conditions-footer-cta" aria-labelledby="conditions-help-title">
          <h2 id="conditions-help-title">Une question sur votre situation ?</h2>
          <p>Un conseiller vous répond et confirme les conditions applicables au véhicule choisi.</p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="cta-whatsapp">
            <MessageCircle aria-hidden="true" />
            Poser une question sur WhatsApp
            <span className="sr-only">, ouvre un nouvel onglet</span>
          </a>
        </aside>
      </section>
    </div>
  );
}

export default About;
