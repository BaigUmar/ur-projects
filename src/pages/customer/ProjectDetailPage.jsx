import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import PropertyCard from '../../components/PropertyCard';
import { formatPrice } from '../../utils/helpers';
import { FiMapPin, FiHeart, FiCalendar, FiChevronLeft, FiChevronRight, FiCheck } from 'react-icons/fi';
import './ProjectDetailPage.css';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const { properties, toggleWishlist, isInWishlist } = useData();
  const property = properties.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(0);

  if (!property) {
    return (
      <div className="detail-page__not-found">
        <div className="container" style={{ textAlign: 'center', paddingTop: '200px' }}>
          <h2>Property Not Found</h2>
          <p style={{ color: 'var(--color-text-muted)', margin: '16px 0 32px' }}>
            The property you're looking for doesn't exist.
          </p>
          <Link to="/projects" className="btn-outline-gold">Browse All Projects</Link>
        </div>
      </div>
    );
  }

  const wishlisted = isInWishlist(property.id);
  const images = property.images || [];
  const similarProperties = properties
    .filter(p => p.category === property.category && p.id !== property.id && p.status === 'Active')
    .slice(0, 3);

  const nextImage = () => setActiveImage(prev => (prev + 1) % images.length);
  const prevImage = () => setActiveImage(prev => (prev - 1 + images.length) % images.length);

  return (
    <div className="detail-page">
      {/* Image Gallery */}
      <section className="detail-gallery" id="detail-gallery">
        <div className="detail-gallery__main">
          {images.length > 0 && (
            <>
              <img src={images[activeImage]} alt={property.title} className="detail-gallery__image" />
              {images.length > 1 && (
                <>
                  <button className="detail-gallery__nav detail-gallery__nav--prev" onClick={prevImage}><FiChevronLeft size={24} /></button>
                  <button className="detail-gallery__nav detail-gallery__nav--next" onClick={nextImage}><FiChevronRight size={24} /></button>
                </>
              )}
              <div className="detail-gallery__counter">{activeImage + 1} / {images.length}</div>
            </>
          )}
        </div>
        {images.length > 1 && (
          <div className="detail-gallery__thumbs">
            {images.map((img, i) => (
              <button
                key={i}
                className={`detail-gallery__thumb ${i === activeImage ? 'detail-gallery__thumb--active' : ''}`}
                onClick={() => setActiveImage(i)}
              >
                <img src={img} alt={`Thumbnail ${i + 1}`} />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Property Info */}
      <section className="detail-info">
        <div className="container">
          <div className="detail-info__grid">
            {/* Left Column */}
            <div className="detail-info__main">
              <div className="detail-info__badges">
                <span className="detail-info__badge">{property.category}</span>
                <span className="detail-info__badge">{property.type}</span>
              </div>
              <h1 className="detail-info__title">{property.title}</h1>
              <div className="detail-info__location">
                <FiMapPin /> {property.location}
              </div>

              <div className="detail-info__section">
                <h3>About This Property</h3>
                <p className="detail-info__description">{property.description}</p>
              </div>

              {property.area && (
                <div className="detail-info__meta">
                  <div className="detail-info__meta-item">
                    <span className="detail-info__meta-label">Area</span>
                    <span className="detail-info__meta-value">{property.area}</span>
                  </div>
                  <div className="detail-info__meta-item">
                    <span className="detail-info__meta-label">Status</span>
                    <span className="detail-info__meta-value">{property.status}</span>
                  </div>
                  <div className="detail-info__meta-item">
                    <span className="detail-info__meta-label">Type</span>
                    <span className="detail-info__meta-value">{property.type}</span>
                  </div>
                </div>
              )}

              {property.amenities && property.amenities.length > 0 && (
                <div className="detail-info__section">
                  <h3>Amenities</h3>
                  <div className="detail-info__amenities">
                    {property.amenities.map((amenity, i) => (
                      <div className="detail-info__amenity" key={i}>
                        <FiCheck className="detail-info__amenity-icon" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column — Sticky Price Card */}
            <div className="detail-info__sidebar">
              <div className="detail-price-card" id="price-card">
                <div className="detail-price-card__price">{formatPrice(property.price)}</div>
                {property.area && (
                  <div className="detail-price-card__area">{property.area}</div>
                )}
                <Link to="/book-appointment" className="detail-price-card__btn detail-price-card__btn--primary" id="detail-book-btn">
                  <FiCalendar /> Book Appointment
                </Link>
                <button
                  className={`detail-price-card__btn ${wishlisted ? 'detail-price-card__btn--wishlisted' : 'detail-price-card__btn--outline'}`}
                  onClick={() => toggleWishlist(property.id)}
                  id="detail-wishlist-btn"
                >
                  <FiHeart /> {wishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}
                </button>
              </div>

              <div className="detail-contact-card">
                <h4>Need Assistance?</h4>
                <p>Our experts are available to answer your queries about this property.</p>
                <Link to="/contact" className="detail-contact-card__link">Contact Us →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Properties */}
      {similarProperties.length > 0 && (
        <section className="section detail-similar">
          <div className="container">
            <h2 className="section-title" style={{ textAlign: 'left', fontSize: '2rem' }}>Similar Properties</h2>
            <div className="gold-rule" style={{ margin: '16px 0 32px' }} />
            <div className="detail-similar__grid">
              {similarProperties.map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
