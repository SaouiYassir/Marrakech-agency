import { ArrowLeft } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <Helmet>
        <title>Page introuvable | Marrakech Location</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <p className="not-found__code">Erreur 404</p>
      <h1 id="not-found-title">Cette route ne mène nulle part</h1>
      <p>La page demandée a peut-être été déplacée ou l’adresse contient une erreur.</p>
      <Link to="/">
        <ArrowLeft aria-hidden="true" />
        Revenir à l’accueil
      </Link>
    </section>
  );
}

export default NotFound;
