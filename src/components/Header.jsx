
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, User, X } from 'lucide-react';
import { useCart } from '../context/useCart';
import './Header.css';

function Header() {
  const { cartCount, favorites } = useCart();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function submitSearch(event) {
    event.preventDefault();
    navigate(`/boutique?search=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header className="header">
      <div className="header-top">
        Livraison partout au Sénégal · Retrait Dakar · Paiement Wave & Orange Money
      </div>

      <div className="header-main">
        <Link to="/" className="logo">
          BOUTIQUE <span>ÉLÉGANCE</span>
        </Link>

        <form className="search-box" onSubmit={submitSearch}>
          <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Rechercher un produit..." />
          <button aria-label="Rechercher">
            <Search size={20} />
          </button>
        </form>

        <div className="header-actions">
          <Link to="/favoris" aria-label={`${favorites.length} favoris`}><Heart /><span className="action-count">{favorites.length}</span></Link>
          <Link to="/connexion" aria-label="Mon compte"><User /></Link>

          <Link to="/panier" className="cart-button" aria-label={`Panier : ${cartCount} articles`}>
            <ShoppingBag />
            <span className="cart-count">{cartCount}</span>
          </Link>

          <button className="mobile-menu" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <nav className={`navbar ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/femme">Femme</NavLink>
        <NavLink to="/homme">Homme</NavLink>
        <NavLink to="/enfant">Enfant</NavLink>
        <NavLink to="/femme-voilee">Mode mastour</NavLink>
        <NavLink to="/nouveautes">Nouveautés</NavLink>
        <NavLink to="/promotions">Promotions</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}

export default Header;
