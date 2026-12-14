import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart';
import { formatPrice } from '../data/products';
import { assetUrl } from '../utils/assetUrl';

function ProductCard({ product }) {
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const favorite = isFavorite(product.id);
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/produit/${product.id}`}><img src={product.image} alt={product.name} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = assetUrl('product-placeholder.svg'); }} /></Link>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className={`favorite-button ${favorite ? 'active' : ''}`} onClick={() => toggleFavorite(product)} aria-label="Ajouter aux favoris"><Heart size={18} fill={favorite ? 'currentColor' : 'none'} /></button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3><Link to={`/produit/${product.id}`}>{product.name}</Link></h3>
        <div className="product-prices"><strong>{formatPrice(product.price)}</strong>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div>
        <button className="add-cart-button" onClick={() => addToCart(product)}><ShoppingBag size={17}/> Ajouter au panier</button>
      </div>
    </article>
  );
}
export default ProductCard;