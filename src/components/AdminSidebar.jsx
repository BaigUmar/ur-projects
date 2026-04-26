import { NavLink, Link } from 'react-router-dom';
import { FiGrid, FiHome, FiCalendar, FiMessageSquare, FiX } from 'react-icons/fi';
import './AdminSidebar.css';

export default function AdminSidebar({ mobileOpen, onClose }) {
  const navItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: <FiGrid /> },
    { path: '/admin/projects', label: 'Projects', icon: <FiHome /> },
    { path: '/admin/appointments', label: 'Appointments', icon: <FiCalendar /> },
    { path: '/admin/messages', label: 'Messages', icon: <FiMessageSquare /> },
  ];

  return (
    <>
      <aside className={`admin-sidebar ${mobileOpen ? 'admin-sidebar--open' : ''}`} id="admin-sidebar">
        <div className="admin-sidebar__header">
          <Link to="/" className="admin-sidebar__logo">
            <span className="admin-sidebar__logo-text">Urban</span>
            <span className="admin-sidebar__logo-accent">Ranches</span>
          </Link>
          <button className="admin-sidebar__close" onClick={onClose} aria-label="Close sidebar">
            <FiX size={20} />
          </button>
        </div>

        <div className="admin-sidebar__label">Management</div>

        <nav className="admin-sidebar__nav">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `admin-sidebar__link ${isActive ? 'admin-sidebar__link--active' : ''}`
              }
              onClick={onClose}
              id={`sidebar-link-${item.label.toLowerCase()}`}
            >
              <span className="admin-sidebar__link-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <Link to="/" className="admin-sidebar__back">
            ← Back to Website
          </Link>
        </div>
      </aside>
      {mobileOpen && <div className="admin-sidebar__overlay" onClick={onClose} />}
    </>
  );
}
