import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import PropertyCard from '../../components/PropertyCard';
import { FiHeart } from 'react-icons/fi';
import './WishlistPage.css';

export default function WishlistPage() {
  const { properties, wishlist } = useData();
  const wishlistedProperties = properties.filter(p => wishlist.includes(p.id));

  return (
    <div className="wishlist-page">
      <div className="wishlist-page__header">
        <div className="container">
          <p className="text-label text-accent">Your Collection</p>
          <h1 className="wishlist-page__title">Wishlist</h1>
          <p className="wishlist-page__subtitle">
            {wishlistedProperties.length} saved {wishlistedProperties.length === 1 ? 'property' : 'properties'}
          </p>
        </div>
      </div>

      <div className="wishlist-page__content">
        <div className="container">
          {wishlistedProperties.length > 0 ? (
            <div className="wishlist-grid">
              {wishlistedProperties.map((property, i) => (
                <div key={property.id} className="fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <PropertyCard property={property} showRemove />
                </div>
              ))}
            </div>
          ) : (
            <div className="wishlist-page__empty">
              <div className="wishlist-page__empty-icon">
                <FiHeart size={48} />
              </div>
              <h3>No Saved Properties</h3>
              <p>Start exploring properties and save your favorites here.</p>
              <Link to="/projects" className="btn-outline-gold">
                Start Exploring
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
