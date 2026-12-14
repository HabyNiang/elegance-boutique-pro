import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <section className="footer-about">
          <h3>Élégance Boutique</h3>
          <p>L'élégance pour toute la famille. Mode, beauté et accessoires livrés partout au Sénégal.</p>
          <div className="footer-socials">
            <span>Instagram</span><span>Facebook</span><MessageCircle size={19}/>
          </div>
        </section>
        <nav className="footer-group" aria-label="Collections"><h4>Collections</h4><FooterLink to="/femme">Femme</FooterLink><FooterLink to="/homme">Homme</FooterLink><FooterLink to="/enfant">Enfant</FooterLink><FooterLink to="/femme-voilee">Mode mastour</FooterLink><FooterLink to="/chaussures">Chaussures</FooterLink><FooterLink to="/sacs-accessoires">Sacs & accessoires</FooterLink><FooterLink to="/accessoires">Accessoires</FooterLink><FooterLink to="/beaute">Beauté</FooterLink></nav>
        <nav className="footer-group" aria-label="Aide"><h4>Aide</h4><FooterLink to="/suivi">Suivre ma commande</FooterLink><FooterLink to="/faq">FAQ</FooterLink><FooterLink to="/contact">Nous contacter</FooterLink><FooterLink to="/livraison">Livraison & commande</FooterLink></nav>
        <nav className="footer-group" aria-label="Informations"><h4>Informations</h4><FooterLink to="/a-propos">À propos</FooterLink><FooterLink to="/portfolio">Portfolio de Byha Niang</FooterLink><FooterLink to="/mentions-legales">Mentions légales</FooterLink><FooterLink to="/confidentialite">Confidentialité</FooterLink><FooterLink to="/retours">Retours & remboursements</FooterLink></nav>
      </div>
      <div className="footer-bottom">© 2026 Élégance Boutique · Dakar, Sénégal</div>
    </footer>
  );
}
function FooterLink({ to, children }) { return <Link className="footer-link" to={to}>{children}</Link>; }
export default Footer;