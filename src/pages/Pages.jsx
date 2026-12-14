import { useEffect, useState } from 'react';
import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { Search, Minus, Plus, Trash2, User, Package, Heart, MapPin, CreditCard, Lock, CheckCircle2, Printer, TrendingUp } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, formatPrice } from '../data/products';
import { useCart } from '../context/useCart';
import { assetUrl } from '../utils/assetUrl';
import './Pages.css';

export function Catalog({ title, category, categoryList, subcategories = [], promotions = false, badge = null }) {
  const location = useLocation();
  const [filterState, setFilterState] = useState({ pathname: location.pathname, subcategory: 'Tout', sort: 'featured', maxPrice: 30000 });
  const filters = filterState.pathname === location.pathname
    ? filterState
    : { pathname: location.pathname, subcategory: 'Tout', sort: 'featured', maxPrice: 30000 };
  const search = new URLSearchParams(location.search).get('search')?.toLowerCase() || '';
  const allowedCategories = categoryList || (category ? [category] : null);
  let filtered = products.filter((product) =>
    (!allowedCategories || allowedCategories.includes(product.category)) &&
    (!promotions || product.oldPrice) &&
    (!badge || product.badge === badge) &&
    (!search || `${product.name} ${product.category} ${product.subcategory}`.toLowerCase().includes(search)) &&
    product.price <= filters.maxPrice
  );
  if (filters.subcategory !== 'Tout') filtered = filtered.filter((product) => product.subcategory === filters.subcategory || product.audience === filters.subcategory);
  if (filters.sort === 'low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (filters.sort === 'high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (filters.sort === 'new') filtered = [...filtered].reverse();
  return (
    <main className="page-main">
      <div className="page-hero"><span>COLLECTION ÉLÉGANCE</span><h1>{title}</h1><p>{filtered.length} {filtered.length === 1 ? 'article disponible' : 'articles disponibles'}</p></div>
      <div className="catalog-layout container">
        <aside className="filters">
          <h3>Filtres</h3>
          {subcategories.length > 0 && <div className="filter-block"><b>Catégorie</b>{['Tout', ...subcategories].map((item) => <button key={item} className={filters.subcategory === item ? 'active' : ''} onClick={() => setFilterState({ ...filters, pathname: location.pathname, subcategory: item })}>{item}</button>)}</div>}
          <div className="filter-block"><b>Prix maximum</b><input type="range" min="5000" max="30000" step="1000" value={filters.maxPrice} onChange={(event) => setFilterState({ ...filters, pathname: location.pathname, maxPrice: Number(event.target.value) })}/><span>{formatPrice(filters.maxPrice)}</span></div>
        </aside>
        <section className="catalog-results">
          <div className="catalog-toolbar"><span><Search size={16}/> {search ? `Résultats pour "${search}"` : `${filtered.length} ${filtered.length === 1 ? 'produit' : 'produits'}`}</span><select value={filters.sort} onChange={(event) => setFilterState({ ...filters, pathname: location.pathname, sort: event.target.value })}><option value="featured">Trier : recommandés</option><option value="low">Prix croissant</option><option value="high">Prix décroissant</option><option value="new">Nouveautés</option></select></div>
          {filtered.length ? <div className="catalog-grid">{filtered.map((product) => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><h2>Aucun produit trouvé</h2><p>Essayez d'élargir vos critères.</p><button className="btn" onClick={() => setFilterState({ pathname: location.pathname, subcategory: 'Tout', sort: 'featured', maxPrice: 30000 })}>Réinitialiser</button></div>}
        </section>
      </div>
    </main>
  );
}

export function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const [selection, setSelection] = useState({ id: Number(id), size: product?.sizes?.[0] || '', color: product?.colors?.[0] || '', quantity: 1 });
  const currentSelection = selection.id === Number(id)
    ? selection
    : { id: Number(id), size: product?.sizes?.[0] || '', color: product?.colors?.[0] || '', quantity: 1 };
  const navigate = useNavigate();
  if (!product) return <main className="page-main"><div className="empty-state"><h1>Produit introuvable</h1><p>Ce produit n'est plus disponible ou le lien est incorrect.</p><Link className="btn" to="/boutique">Retour à la boutique</Link></div></main>;
  const similar = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  function buyNow() { addToCart({ ...product, size: currentSelection.size, color: currentSelection.color }, currentSelection.quantity); navigate('/panier'); }
  return (
    <main className="page-main">
      <div className="container product-detail">
        <div className="detail-gallery">{product.images.map((image, index) => <img key={image} className={index === 0 ? 'main-image' : ''} src={image} alt={`${product.name} ${index + 1}`} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = assetUrl('product-placeholder.svg'); }}/>)}</div>
        <div className="detail-info">
          <Link className="breadcrumb" to="/boutique">Boutique</Link>
          <h1>{product.name}</h1><p className="reference">Référence: {product.reference}</p>
          <div className="detail-rating">Avis clients <span>— bientôt disponibles</span></div>
          <div className="detail-price">{formatPrice(product.price)} {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div>
          <p className="description">{product.description}</p>
          <div className="option-block"><b>Pointure / Taille</b><div className="options">{product.sizes.map((item) => <button key={item} className={currentSelection.size === item ? 'active' : ''} onClick={() => setSelection({ ...currentSelection, id: product.id, size: item })}>{item}</button>)}</div></div>
          <div className="option-block"><b>Couleur: {currentSelection.color}</b><div className="options">{product.colors.map((item) => <button key={item} className={currentSelection.color === item ? 'active' : ''} onClick={() => setSelection({ ...currentSelection, id: product.id, color: item })}>{item}</button>)}</div></div>
          <div className="detail-actions"><div className="quantity-control"><button aria-label="Diminuer la quantité" disabled={currentSelection.quantity <= 1} onClick={() => setSelection({ ...currentSelection, id: product.id, quantity: currentSelection.quantity - 1 })}><Minus/></button><span>{currentSelection.quantity}</span><button aria-label="Augmenter la quantité" disabled={currentSelection.quantity >= product.stock} onClick={() => setSelection({ ...currentSelection, id: product.id, quantity: Math.min(product.stock, currentSelection.quantity + 1) })}><Plus/></button></div><button className="btn gold" disabled={product.stock === 0} onClick={() => addToCart({ ...product, size: currentSelection.size, color: currentSelection.color }, currentSelection.quantity)}>Ajouter au panier</button><button className={`icon-btn ${isFavorite(product.id) ? 'active' : ''}`} onClick={() => toggleFavorite(product)}><Heart fill={isFavorite(product.id) ? 'currentColor' : 'none'}/></button></div>
          <button className="btn full buy-now" disabled={product.stock === 0} onClick={buyNow}>Acheter maintenant</button>
          <p className="stock">{product.stock > 0 ? <><CheckCircle2 size={16}/> En stock — {product.stock} disponibles</> : 'Rupture de stock'}</p>
        </div>
      </div>
      {similar.length > 0 && <section className="container related"><h2>Produits similaires</h2><div className="catalog-grid">{similar.map((item) => <ProductCard key={item.id} product={item}/>)}</div></section>}
    </main>
  );
}

export function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(() => sessionStorage.getItem('eb-promo') === 'ELEGANCE10');
  const [promoMessage, setPromoMessage] = useState('');
  useEffect(() => {
    if (promoApplied) sessionStorage.setItem('eb-promo', 'ELEGANCE10');
    else sessionStorage.removeItem('eb-promo');
  }, [promoApplied]);
  const delivery = cartTotal >= 50000 ? 0 : 2500;
  const discount = promoApplied ? Math.round(cartTotal * 0.1) : 0;
  return <main className="page-main"><div className="page-hero"><span>VOTRE PANIER</span><h1>Mes articles</h1></div><div className="container cart-layout">{!cart.length ? <div className="empty-state"><ShoppingEmpty/><h2>Votre panier est vide</h2><Link className="btn" to="/boutique">Découvrir la boutique</Link></div> : <>
    <div className="cart-items">{cart.map((item) => <article className="cart-item" key={item.cartKey || `${item.id}-${item.size || ''}-${item.color || ''}`}><Link to={`/produit/${item.id}`}><img src={item.image} alt={item.name} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = assetUrl('product-placeholder.svg'); }}/></Link><div className="cart-item-info"><Link to={`/produit/${item.id}`}><h3>{item.name}</h3></Link><p>Taille: {item.size} · Couleur: {item.color}</p><strong>{formatPrice(item.price)}</strong></div><div className="quantity-control"><button onClick={() => updateQuantity(item.cartKey || `${item.id}-${item.size || ''}-${item.color || ''}`, item.quantity - 1)}><Minus/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.cartKey || `${item.id}-${item.size || ''}-${item.color || ''}`, item.quantity + 1)}><Plus/></button></div><button className="remove-btn" onClick={() => removeFromCart(item.cartKey || `${item.id}-${item.size || ''}-${item.color || ''}`)} aria-label="Supprimer"><Trash2/></button></article>)}</div>
    <aside className="order-summary"><h2>Récapitulatif</h2><div className="summary-row"><span>Sous-total</span><b>{formatPrice(cartTotal)}</b></div><div className="summary-row"><span>Livraison estimée</span><b>{delivery ? formatPrice(delivery) : 'Gratuite'}</b></div>{promoApplied && <div className="summary-row"><span>Réduction (ELEGANCE10)</span><b>-{formatPrice(discount)}</b></div>}<div className="promo"><input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Code promo"/><button onClick={() => { const valid = promo.trim().toUpperCase() === 'ELEGANCE10'; setPromoApplied(valid); setPromoMessage(valid ? 'Code appliqué : 10 % de réduction.' : 'Code promo invalide.'); }}>Appliquer</button></div>{promoMessage && <p className={promoApplied ? 'promo-message success' : 'promo-message'} role="status">{promoMessage}</p>}<div className="summary-total"><span>Total</span><b>{formatPrice(cartTotal + delivery - discount)}</b></div><Link className="btn gold full" to="/commande">Passer la commande</Link></aside>
  </>}</div></main>
}
function ShoppingEmpty() { return <Package size={48} strokeWidth={1.3}/> }
function Field({ label, full = false, select, textarea, ...props }) { return <div className={`field ${full ? 'full' : ''}`}><label>{label}</label>{select ? <select>{select.map((item)=><option key={item}>{item}</option>)}</select> : textarea ? <textarea required {...props}/> : <input required {...props}/>}</div> }

export function AuthPage({ register = false }) {
  const [message, setMessage] = useState('');
  return <main className="auth-page"><div className="auth-card"><Link className="logo" to="/">BOUTIQUE <span>ÉLÉGANCE</span></Link><h1>{register ? 'Créer mon compte' : 'Bienvenue'}</h1><p>{register ? 'Rejoignez notre communauté Élégance.' : 'Connectez-vous à votre espace client.'}</p>{message && <div className="status">{message}</div>}<form onSubmit={(event) => { event.preventDefault(); const form = event.currentTarget; const password = form.querySelector('[name="password"]'); const confirmation = form.querySelector('[name="confirmation"]'); if (confirmation && password && password.value !== confirmation.value) { setMessage('Les mots de passe ne correspondent pas.'); return; } setMessage('Cette fonction sera activée avec le service de comptes.'); }}><div className={register ? 'form-grid' : ''}>{register && <><Field label="Prénom"/><Field label="Nom"/></>}<Field label="Adresse e-mail ou téléphone" type={register ? 'email' : 'text'} full={register}/>{register && <Field label="Téléphone" full={false}/>}<Field label="Mot de passe" name="password" type="password" full={register}/>{register && <><Field label="Confirmation du mot de passe" name="confirmation" type="password"/><label className="check full"><input type="checkbox" required/> J'accepte les conditions générales</label></>}</div>{!register && <div className="auth-options"><label><input type="checkbox"/> Se souvenir de moi</label><Link to="/contact">Mot de passe oublié ?</Link></div>}<button className="btn gold full" type="submit">{register ? 'Créer mon compte' : 'Se connecter'}</button></form><p className="auth-note">Mode démonstration : les comptes ne sont pas encore reliés à un serveur sécurisé.</p><p className="auth-switch">{register ? 'Déjà un compte ?' : 'Nouveau chez Élégance ?'} <Link to={register ? '/connexion' : '/inscription'}>{register ? 'Se connecter' : 'Créer un compte'}</Link></p></div></main>
}

export function FavoritesPage() {
  const { favorites } = useCart();
  return <main className="page-main"><div className="page-hero"><span>MA SÉLECTION</span><h1>Mes favoris</h1></div><div className="container">{!favorites.length ? <div className="empty-state"><Heart size={48}/><h2>Vous n'avez encore aucun favori</h2><Link className="btn" to="/boutique">Découvrir nos produits</Link></div> : <div className="catalog-grid">{favorites.map((product) => <ProductCard key={product.id} product={product}/>)}</div>}</div></main>
}

export function AccountPage() {
  const [tab, setTab] = useState('Profil');
  return <main className="page-main"><div className="page-hero"><span>MON ESPACE</span><h1>Mon compte</h1></div><div className="container account-layout"><aside className="account-menu">{[['Profil',User],['Mes commandes',Package],['Mes favoris',Heart],['Adresses',MapPin],['Paiements',CreditCard],['Déconnexion',Lock]].map(([label,Icon]) => <button key={label} className={tab === label ? 'active' : ''} onClick={() => setTab(label)}><Icon size={18}/>{label}</button>)}</aside><section className="account-panel"><h2>{tab}</h2>{tab === 'Mes commandes' ? <OrdersContent/> : tab === 'Mes favoris' ? <p><Link to="/favoris">Voir mes favoris</Link></p> : <div className="form-grid"><Field label="Prénom" required/><Field label="Nom" required/><Field label="E-mail" type="email"/><Field label="Téléphone"/><div className="field full"><button className="btn gold">Enregistrer les modifications</button></div></div>}</section></div></main>
}

export function OrdersPage() { return <main className="page-main"><div className="page-hero"><span>HISTORIQUE</span><h1>Mes commandes</h1></div><div className="container"><OrdersContent/></div></main> }
function OrdersContent() { return <div className="orders-table"><article><div><b>EB-2026-0842</b><span>14 décembre 2026</span></div><p>Robe soirée · Abaya brodée</p><strong>44 500 FCFA</strong><span className="status">En préparation</span><Link to="/suivi">Suivre</Link></article><article><div><b>EB-2026-0710</b><span>2 novembre 2026</span></div><p>Parfum Élégance</p><strong>22 000 FCFA</strong><span className="status">Livrée</span><Link to="/suivi">Détails</Link></article></div> }

export function TrackingPage() {
  const [number, setNumber] = useState('');
  const [searched, setSearched] = useState(false);
  const steps = ['Commande reçue','Paiement confirmé','Commande en préparation','Commande expédiée','En cours de livraison','Commande livrée'];
  const orderStatus = {
    'EB-2026-0842': { lastStep: 2, label: 'En préparation' },
    'EB-2026-0710': { lastStep: 5, label: 'Commande livrée' },
  }[number.trim().toUpperCase()];
  return <main className="page-main"><div className="page-hero"><span>SUIVI DE COMMANDE</span><h1>Suivre ma commande</h1></div><div className="container tracking"><form onSubmit={(e) => { e.preventDefault(); setSearched(true); }}><div className="field"><label>Numéro de commande</label><input value={number} onChange={(e)=>setNumber(e.target.value)} required placeholder="Ex. EB-2026-0842"/></div><button className="btn gold">Suivre</button></form>{searched && (orderStatus ? <><h2>Commande {number.toUpperCase()} · {orderStatus.label}</h2><div className="tracking-steps">{steps.map((step, i) => <div className={i <= orderStatus.lastStep ? 'done' : ''} key={step}><span>{i <= orderStatus.lastStep ? '✓' : i + 1}</span><b>{step}</b></div>)}</div></> : <p className="tracking-error" role="status">Aucune commande trouvée avec ce numéro. Vérifiez la référence indiquée dans votre confirmation.</p>)}</div></main>
}

export function StaticPage({ type = 'about' }) {
  const pages = {
    about: ['À propos', 'L’élégance pour toute la famille', ['Notre histoire','Née au Sénégal, Élégance Boutique imagine une mode accessible, raffinée et inclusive.','Notre mission','Rendre le style élégant simple à découvrir et à acheter partout au Sénégal.','Notre vision','Devenir la référence digitale sénégalaise de la mode familiale.','Nos valeurs','Qualité, respect, confiance et service attentionné.']],
    contact: ['Contact', 'Une question ? Notre équipe vous répond.', null],
    faq: ['Questions fréquentes', 'Toutes les réponses utiles', null],
    legal: ['Mentions légales', 'Informations légales de la boutique', ['Identification','Élégance Boutique — commerce de vêtements, chaussures, sacs, accessoires et produits de beauté. Siège social : Dakar, Sénégal.','Responsabilité','Les informations présentées sur ce prototype peuvent évoluer avant la mise en production.','Propriété intellectuelle','Les textes, visuels et éléments graphiques de la boutique sont protégés selon les droits applicables.']],
    privacy: ['Politique de confidentialité', 'Protection de vos données personnelles', ['Données collectées','Nous recueillons les informations nécessaires à la création du compte, au traitement des commandes et à l’assistance client.','Statistiques de fréquentation','Lorsque Cloudflare Web Analytics est activé, il mesure la fréquentation des pages et fournit des statistiques globales. Il ne nous indique pas le nom ni l’adresse e-mail des visiteurs.','Utilisation','Vos données servent à gérer les commandes, la livraison, le paiement, la communication liée à votre achat et, lorsque l’outil est activé, à comprendre la fréquentation du site.','Vos droits','Vous pouvez demander l’accès, la correction ou la suppression de vos données personnelles auprès du service client.']],
    returns: ['Retours & remboursements', 'Notre politique après achat', ['Délai','Les demandes d’échange ou de retour doivent être formulées dans les 7 jours suivant la livraison.','Conditions','Les articles doivent être non utilisés, dans leur emballage d’origine et accompagnés de la facture.','Remboursement','Après réception et contrôle, le remboursement est effectué selon le moyen de paiement utilisé.']],
    delivery: ['Politique de livraison', 'Livraison partout au Sénégal', ['Zones','Nous livrons à Dakar et dans les principales villes du Sénégal.','Délais','Comptez généralement 24 à 48 heures à Dakar et 2 à 5 jours ouvrés ailleurs.','Frais','Les frais sont calculés selon la région et s’affichent avant la confirmation de la commande.']],
  };
  const [title, subtitle, content] = pages[type] || pages.about;
  const [sent, setSent] = useState(false);
  if (type === 'faq') return <main className="page-main"><div className="page-hero"><span>AIDE</span><h1>{title}</h1><p>{subtitle}</p></div><div className="container faq-list">{['Comment passer une commande ?','Comment payer ma commande ?','Quels sont les délais de livraison ?','Comment suivre ma commande ?','Puis-je échanger un article ?','Comment contacter le service client ?'].map((q,i)=><details key={q}><summary>{q}</summary><p>{['Ajoutez vos articles au panier puis renseignez vos informations de livraison.', 'Vous pouvez payer via Wave, Orange Money ou à la livraison.', 'Comptez généralement 24 à 48 heures à Dakar et 2 à 5 jours ailleurs.', 'Utilisez votre numéro de commande sur la page Suivi.', 'Les échanges sont possibles sous conditions dans les 7 jours.', 'Écrivez-nous via le formulaire de contact ou WhatsApp.'][i]}</p></details>)}</div></main>
  if (type === 'contact') return <main className="page-main"><div className="page-hero"><span>CONTACT</span><h1>{title}</h1><p>{subtitle}</p></div><div className="container contact-layout"><form className="checkout-form" onSubmit={(e)=>{e.preventDefault();setSent(true);}}><h2>Envoyez-nous un message</h2>{sent && <div className="status">Votre message a été envoyé.</div>}<div className="form-grid"><Field label="Nom"/><Field label="E-mail" type="email"/><Field label="Téléphone"/><Field label="Objet"/><Field label="Message" full textarea/></div><button className="btn gold">Envoyer</button></form><aside className="contact-info"><h2>Nos coordonnées</h2><p><b>Dakar, Sénégal</b></p><p><a href="tel:+221777455541">+221 77 745 55 41</a></p><p>contact@elégance-boutique.sn</p><a className="btn" href="https://wa.me/221777455541" target="_blank" rel="noreferrer">Contacter sur WhatsApp</a></aside></div></main>
  return <main className="page-main"><div className="page-hero"><span>ÉLÉGANCE BOUTIQUE</span><h1>{title}</h1><p>{subtitle}</p></div><div className="container static-content">{content ? content.map((text,i)=>i%2===0?<h2 key={text}>{text}</h2>:<p key={text}>{text}</p>) : <p><b>Élégance Boutique</b><br/>Dakar, Sénégal<br/>Adresse : Dakar Plateau<br/>Contact : +221 77 745 55 41</p>}</div></main>
}

export function AdminPage() {
  const [section, setSection] = useState('Tableau de bord');
  const sections = ['Tableau de bord','Produits','Catégories','Commandes','Clients','Stocks','Promotions','Avis','Livraisons','Paiements','Messages','Contenu','Paramètres'];
  return <main className="admin-layout"><aside className="admin-sidebar"><Link className="admin-brand" to="/">ÉLÉGANCE <span>ADMIN</span></Link><nav>{sections.map((item) => <button key={item} className={section === item ? 'active' : ''} onClick={() => setSection(item)}>{item}</button>)}</nav></aside><section className="admin-main"><header><div><span>Administration</span><h1>{section}</h1></div><button className="btn">Ajouter</button></header>{section === 'Tableau de bord' ? <AdminDashboard/> : <AdminTable section={section}/>}</section></main>
}
function AdminDashboard() {
  const stats = [['Chiffre d’affaires','4 850 000 FCFA',TrendingUp],['Commandes','128',Package],['Clients','342',User],['Produits','86',Heart]];
  return <><div className="admin-stats">{stats.map(([label,value,Icon]) => <article key={label}><Icon/><span>{label}</span><strong>{value}</strong></article>)}</div><div className="admin-panels"><section><h2>Commandes récentes</h2><AdminTable section="Commandes" compact/></section><section><h2>Produits les plus vendus</h2>{products.slice(0,5).map((p,i)=><div className="top-product" key={p.id}><img src={p.image} alt={p.name}/><div><b>{p.name}</b><span>{[18,15,12,9,7][i]} ventes</span></div></div>)}</section></div></>
}
function AdminTable({ section, compact=false }) {
  const rows = section === 'Produits' ? products.slice(0,8).map(p=>[p.reference,p.name,formatPrice(p.price),`${p.stock} en stock`]) : section === 'Commandes' ? [['EB-0842','Aïcha M.','44 500 FCFA','En préparation'],['EB-0710','Mamadou D.','22 000 FCFA','Livrée'],['EB-0688','Fatou N.','31 500 FCFA','Expédiée']] : [['Élément 01','Information disponible','Actif','Modifier'],['Élément 02','Information disponible','Actif','Modifier'],['Élément 03','Information disponible','Masqué','Modifier']];
  return <div className={`admin-table ${compact ? 'compact' : ''}`}><table><thead><tr>{['Référence','Nom / Client','Montant / Valeur','Statut'].map(h=> <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{j===3 ? <span className="status">{cell}</span> : cell}</td>)}</tr>)}</tbody></table>{section === 'Produits' && <div className="stock-actions"><button className="btn outline"><Printer/> Exporter</button><button className="btn gold">Ajouter un produit</button></div>}</div>
}
