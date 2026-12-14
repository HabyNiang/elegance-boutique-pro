
import './Categories.css';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

const categories = [
  {
    name: 'Vêtements',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
    to: '/vetements'
  },
  {
    name: 'Chaussures',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=85',
    to: '/chaussures'
  },
  {
    name: 'Sacs',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=85',
    to: '/sacs'
  },
  {
    name: 'Accessoires',
    image: assetUrl('images/accessoires-collection.jpg'),
    to: '/accessoires'
  },
  {
    name: 'Beauté',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=85',
    to: '/beaute'
  }
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <span>EXPLOREZ NOTRE UNIVERS</span>
        <h2>Nos catégories</h2>
        <p>Découvrez les indispensables pour compléter votre style.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <Link className="category-card" key={category.name} to={category.to}>
            <img src={category.image} alt={category.name} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = assetUrl('product-placeholder.svg'); }} />
            <div className="category-overlay">
              <h3>{category.name}</h3>
              <span>Découvrir →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Categories;
