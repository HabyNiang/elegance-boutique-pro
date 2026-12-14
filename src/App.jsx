
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CloudflareAnalytics from './components/CloudflareAnalytics';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Checkout from './pages/Checkout';
import { Catalog, ProductDetails, CartPage, AuthPage, FavoritesPage, AccountPage, OrdersPage, TrackingPage, StaticPage, AdminPage } from './pages/Pages';

function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  const isPortfolio = pathname.startsWith('/portfolio');
  return (
    <div className="app-shell">
      {!isAdmin && <CloudflareAnalytics />}
      {!isAdmin && !isPortfolio && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/boutique" element={<Catalog title="Toute la boutique" />} />
        <Route path="/vetements" element={<Catalog title="Vêtements" categoryList={['Femme','Homme','Enfant','Femme voilée']} />} />
        <Route path="/femme" element={<Catalog title="Collection femme" category="Femme" subcategories={['Robes','Ensembles','Jupes','Pantalons','Jeans','Chemises','Blouses','Tops','Vestes','Manteaux','Chaussures','Sacs','Bijoux','Accessoires']} />} />
        <Route path="/homme" element={<Catalog title="Collection homme" category="Homme" subcategories={['T-shirts','Polos','Chemises','Pantalons','Jeans','Ensembles','Costumes','Vestes','Manteaux','Chaussures','Baskets','Montres','Ceintures','Portefeuilles','Accessoires']} />} />
        <Route path="/enfant" element={<Catalog title="Collection enfant" category="Enfant" subcategories={['Fille','Garçon','Bébé','Robes','Ensembles','Pyjamas','Chaussures','Accessoires']} />} />
        <Route path="/femme-voilee" element={<Catalog title="Mode mastour" category="Femme voilée" subcategories={['Abayas','Hijabs']} />} />
        <Route path="/chaussures" element={<Catalog title="Chaussures" category="Chaussures" subcategories={['Talons','Sandales','Baskets','Mocassins','Chaussures habillées','Bottines','Enfant']} />} />
        <Route path="/sacs" element={<Catalog title="Sacs" category="Sacs" subcategories={['Sacs à main','Sacs à dos','Sacs bandoulière','Pochettes','Sacs de voyage']} />} />
        <Route path="/sacs-accessoires" element={<Catalog title="Sacs & accessoires" categoryList={['Sacs','Accessoires']} subcategories={['Sacs à main','Sacs à dos','Sacs bandoulière','Pochettes','Sacs de voyage','Bijoux','Montres','Lunettes','Ceintures','Portefeuilles','Foulards']} />} />
        <Route path="/accessoires" element={<Catalog title="Accessoires" category="Accessoires" subcategories={['Bijoux','Montres','Lunettes','Ceintures','Portefeuilles','Foulards']} />} />
        <Route path="/beaute" element={<Catalog title="Beauté & parfumerie" category="Beauté" subcategories={['Parfums','Brumes parfumées','Produits de beauté','Maquillage','Soins']} />} />
        <Route path="/nouveautes" element={<Catalog title="Les nouveautés" badge="Nouveau" subcategories={['Nouveautés de la semaine','Nouveaux arrivages']} />} />
        <Route path="/promotions" element={<Catalog title="Promotions" promotions />} />
        <Route path="/produit/:id" element={<ProductDetails />} />
        <Route path="/panier" element={<CartPage />} />
        <Route path="/commande" element={<Checkout key="delivery" />} />
        <Route path="/paiement" element={<Checkout key="payment" payment />} />
        <Route path="/connexion" element={<AuthPage />} />
        <Route path="/inscription" element={<AuthPage register />} />
        <Route path="/compte" element={<AccountPage />} />
        <Route path="/commandes" element={<OrdersPage />} />
        <Route path="/favoris" element={<FavoritesPage />} />
        <Route path="/suivi" element={<TrackingPage />} />
        <Route path="/a-propos" element={<StaticPage type="about" />} />
        <Route path="/contact" element={<StaticPage type="contact" />} />
        <Route path="/faq" element={<StaticPage type="faq" />} />
        <Route path="/mentions-legales" element={<StaticPage type="legal" />} />
        <Route path="/confidentialite" element={<StaticPage type="privacy" />} />
        <Route path="/retours" element={<StaticPage type="returns" />} />
        <Route path="/livraison" element={<StaticPage type="delivery" />} />
        <Route path="/admin/*" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!isAdmin && !isPortfolio && <Footer />}
    </div>
  );
}

export default App;
