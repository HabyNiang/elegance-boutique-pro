
import './Products.css';
import ProductCard from './ProductCard';

function Products({ title = 'Nos coups de cœur', eyebrow = 'NOTRE SÉLECTION', subtitle = 'Les pièces incontournables pour sublimer votre style.', items = [] }) {
  return (
    <section className="products-section">
      <div className="section-heading">
        <span>{eyebrow}</span>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="products-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Products;
