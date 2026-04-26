import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import PropertyCard from '../../components/PropertyCard';
import { locations } from '../../data/mockData';
import { FiSearch, FiFilter } from 'react-icons/fi';
import './ProjectsPage.css';

export default function ProjectsPage() {
  const { properties } = useData();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [location, setLocation] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const perPage = 9;

  const filtered = useMemo(() => {
    return properties.filter(p => {
      if (p.status !== 'Active') return false;
      if (category !== 'All' && p.category !== category) return false;
      if (location !== 'All' && p.location !== location) return false;
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) &&
          !p.location.toLowerCase().includes(search.toLowerCase())) return false;
      if (priceRange !== 'All') {
        const [min, max] = priceRange.split('-').map(Number);
        if (p.price < min || (max && p.price > max)) return false;
      }
      return true;
    });
  }, [properties, category, location, search, priceRange]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  return (
    <div className="projects-page">
      {/* Page Header */}
      <div className="projects-page__header">
        <div className="container">
          <p className="text-label text-accent">Our Portfolio</p>
          <h1 className="projects-page__title">All Projects</h1>
          <p className="projects-page__subtitle">
            Browse our collection of {properties.filter(p => p.status === 'Active').length} premium properties
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar" id="filter-bar">
        <div className="container">
          <div className="filter-bar__top">
            <div className="filter-bar__search">
              <FiSearch className="filter-bar__search-icon" />
              <input
                type="text"
                placeholder="Search properties..."
                value={search}
                onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
                className="filter-bar__input"
                id="search-input"
              />
            </div>
            <button className="filter-bar__toggle" onClick={() => setShowFilters(!showFilters)} id="filter-toggle">
              <FiFilter /> Filters
            </button>
          </div>

          <div className={`filter-bar__filters ${showFilters ? 'filter-bar__filters--open' : ''}`}>
            <div className="filter-bar__group">
              <label className="form-label">Category</label>
              <select
                value={category}
                onChange={e => { setCategory(e.target.value); setCurrentPage(1); }}
                className="form-select"
                id="category-filter"
              >
                <option value="All">All Categories</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Plots">Plots</option>
              </select>
            </div>
            <div className="filter-bar__group">
              <label className="form-label">Location</label>
              <select
                value={location}
                onChange={e => { setLocation(e.target.value); setCurrentPage(1); }}
                className="form-select"
                id="location-filter"
              >
                <option value="All">All Locations</option>
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <div className="filter-bar__group">
              <label className="form-label">Price Range</label>
              <select
                value={priceRange}
                onChange={e => { setPriceRange(e.target.value); setCurrentPage(1); }}
                className="form-select"
                id="price-filter"
              >
                <option value="All">All Prices</option>
                <option value="0-10000000">Under ₹1 Cr</option>
                <option value="10000000-30000000">₹1 Cr - ₹3 Cr</option>
                <option value="30000000-50000000">₹3 Cr - ₹5 Cr</option>
                <option value="50000000-999999999">Above ₹5 Cr</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="projects-page__results">
        <div className="container">
          <div className="projects-page__count">
            Showing {paginated.length} of {filtered.length} properties
          </div>
          {paginated.length > 0 ? (
            <div className="projects-grid">
              {paginated.map((property, i) => (
                <div key={property.id} className="fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          ) : (
            <div className="projects-page__empty">
              <h3>No properties found</h3>
              <p>Try adjusting your filters or search term</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination" id="pagination">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  className={`pagination__btn ${currentPage === i + 1 ? 'pagination__btn--active' : ''}`}
                  onClick={() => { setCurrentPage(i + 1); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
