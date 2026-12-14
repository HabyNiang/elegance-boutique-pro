
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Categories from '../components/Categories';
import './Home.css';
import Products from '../components/Products';
import { products } from '../data/products';
import { assetUrl } from '../utils/assetUrl';

function Home() {
  const [subscribed, setSubscribed] = useState(false);
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.filter((product) => product.badge === 'Nouveau');
  const promotions = products.filter((product) => product.oldPrice);
  const collections = [
    { title: 'Femme', text: 'Des pièces élégantes pour chaque occasion.', to: '/femme', image: assetUrl('images/collection-femme.jpg') },
    { title: 'Homme', text: 'Un style soigné au quotidien.', to: '/homme', image: assetUrl('images/collection-homme.jpg') },
    { title: 'Enfant', text: 'Le confort et le style pour les petits.', to: '/enfant', image: assetUrl('images/collection-enfant.jpg') },
    { title: 'Mode mastour', text: 'Une sélection pudique et raffinée.', to: '/femme-voilee', image: assetUrl('images/mastour-collection.jpg') },
  ];
  return (
    <main>
      <section className="hero">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85"
          alt=""
          aria-hidden="true"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = assetUrl('product-placeholder.svg');
          }}
        />
        <div className="hero-content">
          <span className="hero-tag">COLLECTION EXCLUSIVE</span>

          <h1>L'élégance commence<br />avec vous.</h1>

          <p>
            Découvrez une collection pensée pour révéler
            votre beauté et votre style.
          </p>

          <Link to="/boutique" className="hero-button">
            Découvrir la boutique
          </Link>
        </div>
      </section>
      <Categories />
      <Products title="Notre sélection" eyebrow="LES INCONTOURNABLES" items={featuredProducts} />
      <Products title="Nouveautés" eyebrow="TOUT JUSTE ARRIVÉ" subtitle="Découvrez nos derniers articles et collections." items={newArrivals} />
      <Products title="Nos promotions" eyebrow="OFFRES DU MOMENT" subtitle="Profitez de nos prix réduits, en quantité limitée." items={promotions} />
      <section className="collections-section">
        <div className="section-heading"><span>POUR TOUTE LA FAMILLE</span><h2>Nos collections</h2><p>Explorez les univers Élégance Boutique.</p></div>
        <div className="collection-grid">
          {collections.map((collection) => <Link to={collection.to} className="collection-card" key={collection.title}>
            <img src={collection.image} alt="" aria-hidden="true" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = assetUrl('product-placeholder.svg'); }} />
            <div><span>Collection</span><h3>{collection.title}</h3><p>{collection.text}</p><b>Découvrir la collection →</b></div>
          </Link>)}
        </div>
      </section>
      <section className="trust-section container">
        <div><strong>Livraison au Sénégal</strong><p>Informations avant validation</p></div>
        <div><strong>Paiement mobile</strong><p>Wave et Orange Money prévus</p></div>
        <div><strong>Pour toute la famille</strong><p>Mode, accessoires et beauté</p></div>
        <div><strong>Une question ?</strong><p><Link to="/contact">Contactez la boutique</Link></p></div>
      </section>
      <section className="reviews-section"><span>AVIS CLIENTS</span><h2>Votre avis compte</h2><p className="review-placeholder">Les témoignages clients seront publiés ici après les premières commandes.</p></section>
      <section className="newsletter"><div><span>NEWSLETTER</span><h2>Les nouveautés en avant-première</h2>{subscribed && <p className="newsletter-feedback" role="status">Merci. La newsletter sera activée dès que le service d’inscription sera connecté.</p>}</div><form onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); setSubscribed(true); }}><input type="email" required placeholder="Votre adresse e-mail"/><button>Je m'inscris</button></form></section>
    </main>
  );
}

export default Home;
