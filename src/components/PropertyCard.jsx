import { Link } from 'react-router-dom';
import { FiHeart, FiMapPin } from 'react-icons/fi';
import { useData } from '../context/DataContext';
import { formatPrice } from '../utils/helpers';
import './PropertyCard.css';

export default function PropertyCard({ property, showRemove = false }) {
  const { toggleWishlist, isInWishlist } = useData();
  const wishlisted = isInWishlist(property.id);

  return (
    <div className="property-card" id={`property-card-${property.id}`}>
      <div className="property-card__image">
        <img
          src={property.images?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80'}
          alt={property.title}
          loading="lazy"
        />
        <span className="property-card__badge">{property.category}</span>
        <button
          className={`property-card__wishlist ${wishlisted ? 'property-card__wishlist--active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(property.id);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          id={`wishlist-btn-${property.id}`}
        >
          <FiHeart />
        </button>
      </div>
      <div className="property-card__content">
        <div className="property-card__type">{property.type}</div>
        <h3 className="property-card__title">{property.title}</h3>
        <div className="property-card__location">
          <FiMapPin size={14} />
          <span>{property.location}</span>
        </div>
        <div className="property-card__footer">
          <div className="property-card__price">{formatPrice(property.price)}</div>
          <Link to={`/projects/${property.id}`} className="property-card__btn" id={`view-details-${property.id}`}>
            View Details
          </Link>
        </div>
        {property.area && (
          <div className="property-card__area">{property.area}</div>
        )}
      </div>
      {showRemove && (
        <button
          className="property-card__remove"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(property.id);
          }}
          id={`remove-wishlist-${property.id}`}
        >
          Remove from Wishlist
        </button>
      )}
    </div>
  );
}
