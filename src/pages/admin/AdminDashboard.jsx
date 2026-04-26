import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { formatPrice, formatDate } from '../../utils/helpers';
import { FiHome, FiCalendar, FiCheckCircle, FiMessageSquare, FiArrowRight } from 'react-icons/fi';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { properties, appointments, messages, stats, updateAppointmentStatus } = useData();

  const recentAppointments = [...appointments].slice(0, 5);
  const recentProperties = properties.slice(0, 4);

  return (
    <div className="admin-dashboard">
      {/* Stats Cards */}
      <div className="admin-stats" id="admin-stats">
        <div className="admin-stat-card">
          <div className="admin-stat-card__icon admin-stat-card__icon--projects"><FiHome /></div>
          <div className="admin-stat-card__info">
            <div className="admin-stat-card__value">{stats.totalProperties}</div>
            <div className="admin-stat-card__label">Total Projects</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card__icon admin-stat-card__icon--pending"><FiCalendar /></div>
          <div className="admin-stat-card__info">
            <div className="admin-stat-card__value">{stats.pendingAppointments}</div>
            <div className="admin-stat-card__label">Pending Appointments</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card__icon admin-stat-card__icon--accepted"><FiCheckCircle /></div>
          <div className="admin-stat-card__info">
            <div className="admin-stat-card__value">{stats.acceptedAppointments}</div>
            <div className="admin-stat-card__label">Accepted Appointments</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card__icon admin-stat-card__icon--messages"><FiMessageSquare /></div>
          <div className="admin-stat-card__info">
            <div className="admin-stat-card__value">{stats.unreadMessages}</div>
            <div className="admin-stat-card__label">New Messages</div>
          </div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="admin-card" id="recent-appointments-card">
        <div className="admin-card__header">
          <h3>Recent Appointments</h3>
          <Link to="/admin/appointments" className="admin-card__link">View All <FiArrowRight /></Link>
        </div>
        <div className="admin-card__table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Project</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.length === 0 ? (
                <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>No appointments yet</td></tr>
              ) : (
                recentAppointments.map(apt => (
                  <tr key={apt.id}>
                    <td>
                      <div className="admin-table__name">{apt.customerName}</div>
                      <div className="admin-table__sub">{apt.email}</div>
                    </td>
                    <td>{apt.projectName}</td>
                    <td><span className="text-mono">{formatDate(apt.date)}</span></td>
                    <td>
                      <span className={`status-badge status-badge--${apt.status}`}>
                        {apt.status}
                      </span>
                    </td>
                    <td>
                      {apt.status === 'pending' && (
                        <div className="admin-table__actions">
                          <button className="action-btn-sm action-btn-sm--accept" onClick={() => updateAppointmentStatus(apt.id, 'accepted')} title="Accept">✓</button>
                          <button className="action-btn-sm action-btn-sm--reject" onClick={() => updateAppointmentStatus(apt.id, 'rejected')} title="Reject">✕</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="admin-card" id="recent-projects-card">
        <div className="admin-card__header">
          <h3>Recent Projects</h3>
          <Link to="/admin/projects" className="admin-card__link">View All <FiArrowRight /></Link>
        </div>
        <div className="admin-recent-projects">
          {recentProperties.map(p => (
            <div className="admin-project-item" key={p.id}>
              <img src={p.images?.[0]} alt={p.title} className="admin-project-item__img" />
              <div className="admin-project-item__info">
                <div className="admin-project-item__title">{p.title}</div>
                <div className="admin-project-item__meta">
                  <span className="text-mono text-accent">{formatPrice(p.price)}</span>
                  <span className={`status-badge status-badge--${p.status === 'Active' ? 'accepted' : 'pending'}`}>{p.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
