import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import PropertyCard from '../../components/PropertyCard';
import { statsData, howItWorks, testimonials } from '../../data/mockData';
import { FiArrowRight, FiStar } from 'react-icons/fi';
import './HomePage.css';

export default function HomePage() {
  const { properties } = useData();
  const featuredProperties = properties.filter(p => p.featured && p.status === 'Active').slice(0, 6);

  return (
    <div className="home-page">
      {/* ===== HERO SECTION ===== */}
      <section className="hero" id="hero-section">
        <div className="hero__bg" />
        <div className="hero__overlay" />
        <div className="hero__content">
          <p className="hero__label">PREMIUM REAL ESTATE</p>
          <h1 className="hero__title">
            Find Your <span className="hero__title-accent">Dream Property</span>
          </h1>
          <p className="hero__subtitle">
            Discover premium properties, luxury estates, and exclusive investment
            opportunities that define modern living.
          </p>
          <div className="hero__cta">
            <Link to="/projects" className="hero__btn hero__btn--primary" id="hero-explore-btn">
              Explore Projects <FiArrowRight />
            </Link>
            <Link to="/book-appointment" className="hero__btn hero__btn--outline" id="hero-book-btn">
              Book a Visit
            </Link>
          </div>
        </div>
        <div className="hero__scroll">
          <div className="hero__scroll-line" />
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="stats-bar" id="stats-section">
        <div className="stats-bar__container container">
          {statsData.map((stat, i) => (
            <div className="stats-bar__item" key={i}>
              <div className="stats-bar__value">{stat.value}</div>
              <div className="stats-bar__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURED PROPERTIES ===== */}
      <section className="section" id="featured-section">
        <div className="container">
          <div className="section-header">
            <p className="text-label text-accent">Our Portfolio</p>
            <h2 className="section-title">Featured Properties</h2>
            <div className="gold-rule" />
            <p className="section-subtitle">
              Handpicked premium properties for discerning buyers and investors
            </p>
          </div>
          <div className="home-grid">
            {featuredProperties.map((property, i) => (
              <div key={property.id} className="fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
          <div className="home-grid__cta">
            <Link to="/projects" className="btn-outline-gold" id="view-all-btn">
              View All Properties <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section how-it-works" id="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <p className="text-label text-accent">Simple Process</p>
            <h2 className="section-title">How It Works</h2>
            <div className="gold-rule" />
          </div>
          <div className="how-it-works__grid">
            {howItWorks.map((step, i) => (
              <div className="how-it-works__card fade-up" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="how-it-works__step">{step.step}</div>
                <h3 className="how-it-works__title">{step.title}</h3>
                <p className="how-it-works__desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section testimonials-section" id="testimonials-section">
        <div className="container">
          <div className="section-header">
            <p className="text-label text-accent">Client Stories</p>
            <h2 className="section-title">What Our Clients Say</h2>
            <div className="gold-rule" />
          </div>
          <div className="testimonials__grid">
            {testimonials.slice(0, 3).map((t, i) => (
              <div className="testimonial-card fade-up" key={t.id} style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="testimonial-card__stars">
                  {[...Array(t.rating)].map((_, j) => (
                    <FiStar key={j} className="testimonial-card__star" />
                  ))}
                </div>
                <p className="testimonial-card__text">"{t.text}"</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">{t.avatar}</div>
                  <div>
                    <div className="testimonial-card__name">{t.name}</div>
                    <div className="testimonial-card__role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="cta-section" id="cta-section">
        <div className="container">
          <div className="cta-section__content">
            <h2 className="cta-section__title">Ready to Find Your Perfect Property?</h2>
            <p className="cta-section__subtitle">
              Schedule a consultation with our experts and take the first step toward your dream home.
            </p>
            <div className="cta-section__actions">
              <Link to="/book-appointment" className="hero__btn hero__btn--primary">
                Book Appointment <FiArrowRight />
              </Link>
              <Link to="/contact" className="hero__btn hero__btn--outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
