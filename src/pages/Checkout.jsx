import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, CreditCard, Lock, Package } from 'lucide-react';
import { useCart } from '../context/useCart';
import { formatPrice } from '../data/products';
import './Pages.css';

function readDeliveryInfo() {
  try {
    return JSON.parse(sessionStorage.getItem('eb-checkout-info') || '{}');
  } catch {
    return {};
  }
}

function CheckoutField({ label, name, type = 'text', required = true, full = false, defaultValue = '' }) {
  return (
    <div className={`field ${full ? 'full' : ''}`}>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} required={required} defaultValue={defaultValue} />
    </div>
  );
}

export default function Checkout({ payment = false }) {
  const { cart, cartTotal, clearCart } = useCart();
  const [deliveryInfo] = useState(readDeliveryInfo);
  const [method, setMethod] = useState('Paiement à la livraison');
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const shipping = cartTotal >= 50000 ? 0 : 2500;
  const discount = sessionStorage.getItem('eb-promo') === 'ELEGANCE10' ? Math.round(cartTotal * 0.1) : 0;

  function submitDelivery(event) {
    event.preventDefault();
    const info = Object.fromEntries(new FormData(event.currentTarget).entries());
    sessionStorage.setItem('eb-checkout-info', JSON.stringify(info));
    navigate('/paiement');
  }

  function submitPayment(event) {
    event.preventDefault();
    if (!deliveryInfo.firstName || !deliveryInfo.phone || !deliveryInfo.address) {
      setError('Renseignez vos informations de livraison avant de continuer.');
      return;
    }
    clearCart();
    sessionStorage.removeItem('eb-checkout-info');
    sessionStorage.removeItem('eb-promo');
    setConfirmed(true);
  }

  if (payment && confirmed) {
    return (
      <main className="success-page">
        <CheckCircle2 size={64} />
        <h1>Commande de démonstration confirmée</h1>
        <p>Aucun paiement réel n’a été effectué.</p>
        <Link className="btn" to="/boutique">Retourner à la boutique</Link>
      </main>
    );
  }

  if (!cart.length) {
    return (
      <main className="success-page">
        <Package size={64} />
        <h1>Votre panier est vide</h1>
        <p>Ajoutez au moins un produit avant de passer commande.</p>
        <Link className="btn" to="/boutique">Découvrir la boutique</Link>
      </main>
    );
  }

  if (payment && (!deliveryInfo.firstName || !deliveryInfo.phone || !deliveryInfo.address)) {
    return (
      <main className="success-page">
        <Package size={56} />
        <h1>Informations de livraison manquantes</h1>
        <p>Renseignez l’adresse de livraison avant de choisir un moyen de paiement.</p>
        <Link className="btn" to="/commande">Renseigner mon adresse</Link>
      </main>
    );
  }

  return (
    <main className="page-main">
      <div className="page-hero">
        <span>{payment ? 'PAIEMENT' : 'COMMANDE'}</span>
        <h1>{payment ? 'Finaliser ma commande' : 'Informations de livraison'}</h1>
      </div>
      <div className="container checkout-layout">
        <form className="checkout-form" onSubmit={payment ? submitPayment : submitDelivery}>
          {!payment ? (
            <>
              <h2>Vos informations</h2>
              <div className="form-grid">
                <CheckoutField label="Prénom" name="firstName" defaultValue={deliveryInfo.firstName} />
                <CheckoutField label="Nom" name="lastName" defaultValue={deliveryInfo.lastName} />
                <CheckoutField label="Téléphone" name="phone" type="tel" defaultValue={deliveryInfo.phone} />
                <CheckoutField label="E-mail" name="email" type="email" required={false} defaultValue={deliveryInfo.email} />
                <div className="field">
                  <label htmlFor="region">Région</label>
                  <select id="region" name="region" defaultValue={deliveryInfo.region || 'Dakar'}>
                    {['Dakar', 'Thiès', 'Saint-Louis', 'Diourbel', 'Ziguinchor', 'Autre'].map((region) => <option key={region}>{region}</option>)}
                  </select>
                </div>
                <CheckoutField label="Ville" name="city" defaultValue={deliveryInfo.city} />
                <CheckoutField label="Quartier" name="district" defaultValue={deliveryInfo.district} />
                <div className="field">
                  <label htmlFor="deliveryMode">Mode de livraison</label>
                  <select id="deliveryMode" name="deliveryMode" defaultValue={deliveryInfo.deliveryMode || 'Livraison à domicile'}>
                    <option>Livraison à domicile</option>
                    <option>Retrait en point relais</option>
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="address">Adresse de livraison</label>
                  <textarea id="address" name="address" required defaultValue={deliveryInfo.address} />
                </div>
              </div>
            </>
          ) : (
            <>
              <h2>Choisissez votre moyen de paiement</h2>
              <p className="delivery-recipient">
                Livraison pour {deliveryInfo.firstName} {deliveryInfo.lastName} · {deliveryInfo.phone}
                <br />{deliveryInfo.address}, {deliveryInfo.city} · {deliveryInfo.deliveryMode}
              </p>
              {error && <p className="checkout-error" role="alert">{error}</p>}
              <div className="payment-methods">
                {['Wave', 'Orange Money', 'Paiement à la livraison'].map((option) => (
                  <button
                    type="button"
                    key={option}
                    className={method === option ? 'active' : ''}
                    aria-pressed={method === option}
                    onClick={() => setMethod(option)}
                  >
                    {option === 'Paiement à la livraison' ? <Package /> : <Lock />}
                    <span>{option}</span>
                  </button>
                ))}
                <button type="button" className="payment-unavailable" disabled>
                  <CreditCard /><span>Carte bancaire — bientôt disponible</span>
                </button>
              </div>
              {method !== 'Paiement à la livraison' && (
                <div className="field" style={{ marginTop: 20 }}>
                  <label htmlFor="mobilePaymentNumber">Numéro mobile</label>
                  <input id="mobilePaymentNumber" name="mobilePaymentNumber" type="tel" required placeholder="+221 77 000 00 00" />
                </div>
              )}
              <p className="demo-notice">Mode démonstration : aucun paiement réel ne sera effectué. Wave et Orange Money seront activés après connexion à leur service.</p>
            </>
          )}
          <button className="btn gold full" type="submit">
            {payment ? 'Confirmer la commande de démonstration' : 'Continuer vers le paiement'}
          </button>
        </form>

        <aside className="order-summary">
          <h2>Ma commande</h2>
          {cart.map((item) => (
            <div className="checkout-item" key={item.cartKey || item.id}>
              <span>{item.quantity} × {item.name}<small>{item.size} · {item.color}</small></span>
              <b>{formatPrice(item.price * item.quantity)}</b>
            </div>
          ))}
          <div className="summary-row"><span>Livraison</span><b>{shipping ? formatPrice(shipping) : 'Gratuite'}</b></div>
          {discount > 0 && <div className="summary-row"><span>Réduction</span><b>-{formatPrice(discount)}</b></div>}
          <div className="summary-total"><span>Total</span><b>{formatPrice(cartTotal + shipping - discount)}</b></div>
        </aside>
      </div>
    </main>
  );
}
