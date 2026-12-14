import { useEffect } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';
import './Portfolio.css';

const email = 'byha123niang@gmail.com';

function Portfolio() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Byha Niang — Créatrice de sites web';

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="portfolio-page">
      <header className="portfolio-header">
        <nav className="portfolio-nav" aria-label="Navigation principale">
          <a className="portfolio-brand" href="#accueil" aria-label="Byha Niang, accueil">
            <span>BN</span>
            <strong>Byha Niang</strong>
          </a>
          <div className="portfolio-nav-links">
            <a href="#projets">Projets</a>
            <a href="#services">Services</a>
            <a href="#apropos">À propos</a>
          </div>
          <a className="portfolio-nav-contact" href={`mailto:${email}`}>
            Contact <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main>
        <section className="portfolio-hero" id="accueil">
          <div className="portfolio-container portfolio-hero-grid">
            <div className="portfolio-hero-copy">
              <span className="portfolio-eyebrow"><i /> Portfolio — Création web</span>
              <h1>Je transforme vos idées en sites web <em>élégants et utiles.</em></h1>
              <p>
                Créatrice de sites web et développeuse web, je conçois des expériences
                modernes, adaptées au mobile et faciles à parcourir.
              </p>
              <div className="portfolio-hero-actions">
                <a className="portfolio-button portfolio-button-dark" href="#projets">
                  Découvrir mes projets <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a className="portfolio-text-link" href={`mailto:${email}`}>
                  Parlons de votre projet <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="portfolio-hero-note">
                <span>01</span>
                <span>Design soigné</span>
                <span>·</span>
                <span>Navigation simple</span>
                <span>·</span>
                <span>Mobile first</span>
              </div>
            </div>

            <div className="portfolio-hero-art" aria-label="Aperçu graphique d’un site de boutique">
              <div className="portfolio-art-orbit portfolio-art-orbit-one" />
              <div className="portfolio-art-orbit portfolio-art-orbit-two" />
              <div className="portfolio-art-card">
                <div className="portfolio-art-toolbar">
                  <span /><span /><span />
                  <small>elegance-boutique</small>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
                <div className="portfolio-art-content">
                  <div className="portfolio-art-copy">
                    <span>COLLECTION EXCLUSIVE</span>
                    <strong>L’élégance commence avec vous.</strong>
                    <i />
                    <i />
                  </div>
                  <img src={assetUrl('images/collection-femme.jpg')} alt="" />
                  <div className="portfolio-art-caption">
                    <span>Projet e-commerce</span>
                    <b>Élégance Boutique</b>
                  </div>
                </div>
              </div>
              <div className="portfolio-art-badge">
                <Code2 size={17} aria-hidden="true" />
                <span>Conçu avec soin</span>
              </div>
              <span className="portfolio-art-index">BN / 2026</span>
            </div>
          </div>
        </section>

        <section className="portfolio-projects portfolio-section" id="projets">
          <div className="portfolio-container">
            <div className="portfolio-section-heading">
              <div>
                <span className="portfolio-kicker">SÉLECTION</span>
                <h2>Un projet qui prend vie.</h2>
              </div>
              <p>Un aperçu concret de mon approche : une interface claire, pensée pour guider chaque visiteur.</p>
            </div>

            <article className="portfolio-project-card">
              <div className="portfolio-project-image">
                <img src={assetUrl('images/collection-homme.jpg')} alt="Visuel de la boutique Élégance Boutique" />
                <span className="portfolio-project-label">Projet de démonstration</span>
                <span className="portfolio-project-monogram">EB.</span>
              </div>
              <div className="portfolio-project-details">
                <div className="portfolio-project-meta">
                  <span>E-COMMERCE</span>
                  <span>2026</span>
                </div>
                <h3>Élégance Boutique</h3>
                <p>
                  Une boutique de mode avec catégories, catalogue, filtres, favoris et panier,
                  conçue pour s’adapter aux écrans mobiles et ordinateurs.
                </p>
                <div className="portfolio-tech-list" aria-label="Technologies utilisées">
                  <span>React</span><span>JavaScript</span><span>CSS</span><span>Vite</span>
                </div>
                <div className="portfolio-project-actions">
                  <Link className="portfolio-button portfolio-button-dark" to="/">
                    Voir la boutique <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <span className="portfolio-demo-note">Paiement et commandes : démonstration uniquement.</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="portfolio-services portfolio-section" id="services">
          <div className="portfolio-container">
            <div className="portfolio-section-heading">
              <div>
                <span className="portfolio-kicker">CE QUE JE PROPOSE</span>
                <h2>Du web à votre image.</h2>
              </div>
              <p>Des sites conçus pour présenter votre activité avec clarté et professionnalisme.</p>
            </div>
            <div className="portfolio-service-grid">
              <article className="portfolio-service-card">
                <span className="portfolio-service-number">01</span>
                <h3>Sites vitrines</h3>
                <p>Présentez votre activité, vos services et vos coordonnées dans un site facile à consulter.</p>
                <ArrowUpRight size={19} aria-hidden="true" />
              </article>
              <article className="portfolio-service-card">
                <span className="portfolio-service-number">02</span>
                <h3>Boutiques en ligne</h3>
                <p>Mettez vos produits en valeur avec des catégories claires et une navigation intuitive.</p>
                <ArrowUpRight size={19} aria-hidden="true" />
              </article>
              <article className="portfolio-service-card">
                <span className="portfolio-service-number">03</span>
                <h3>Design responsive</h3>
                <p>Offrez une expérience confortable sur téléphone, tablette et ordinateur.</p>
                <ArrowUpRight size={19} aria-hidden="true" />
              </article>
            </div>
          </div>
        </section>

        <section className="portfolio-about portfolio-section" id="apropos">
          <div className="portfolio-container portfolio-about-grid">
            <div>
              <span className="portfolio-kicker">À PROPOS</span>
              <h2>Bonjour, je suis Byha.</h2>
            </div>
            <div className="portfolio-about-copy">
              <p>
                Je suis créatrice de sites web et développeuse web. J’aime donner forme aux idées
                avec des interfaces élégantes, accessibles et simples à utiliser.
              </p>
              <div className="portfolio-about-tools">
                <span>React</span><span>React Router</span><span>JavaScript</span><span>CSS</span><span>Vite</span>
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio-contact" id="contact">
          <div className="portfolio-container portfolio-contact-inner">
            <div>
              <span className="portfolio-kicker">UN PROJET EN TÊTE ?</span>
              <h2>Créons quelque chose de beau.</h2>
              <p>Écris-moi pour parler de ton projet ou d’une prochaine collaboration.</p>
            </div>
            <a className="portfolio-button portfolio-button-light" href={`mailto:${email}?subject=Parlons%20de%20votre%20projet`}>
              <Mail size={17} aria-hidden="true" /> {email} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="portfolio-container">
          <a className="portfolio-brand" href="#accueil">
            <span>BN</span><strong>Byha Niang</strong>
          </a>
          <p>Créatrice de sites web · Développeuse web</p>
          <Link className="portfolio-privacy-link" to="/confidentialite">Confidentialité</Link>
          <span>© 2026 Byha Niang</span>
        </div>
      </footer>
    </div>
  );
}

export default Portfolio;
