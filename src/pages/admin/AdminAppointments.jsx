import { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { formatDate } from '../../utils/helpers';
import './AdminAppointments.css';

export default function AdminAppointments() {
  const { appointments, updateAppointmentStatus } = useData();
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return appointments;
    return appointments.filter(a => a.status === filter);
  }, [appointments, filter]);

  const tabs = [
    { key: 'all', label: 'All', count: appointments.length },
    { key: 'pending', label: 'Pending', count: appointments.filter(a => a.status === 'pending').length },
    { key: 'accepted', label: 'Accepted', count: appointments.filter(a => a.status === 'accepted').length },
    { key: 'rejected', label: 'Rejected', count: appointments.filter(a => a.status === 'rejected').length },
  ];

  return (
    <div className="admin-appointments">
      <h2 className="admin-projects__heading" style={{ marginBottom: 'var(--space-5)' }}>Appointments</h2>

      {/* Filter Tabs */}
      <div className="appt-tabs" id="appointment-tabs">
        {tabs.map(tab => (
          <button
            key={tab.key}
            className={`appt-tab ${filter === tab.key ? 'appt-tab--active' : ''}`}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label} <span className="appt-tab__count">{tab.count}</span>
          </button>
        ))}
      </div>

      <div className="admin-card">
        <div className="admin-card__table-wrap">
          <table className="data-table" id="appointments-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>Project</th>
                <th>Preferred Date</th>
                <th>Message</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan="7" style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '40px 16px' }}>No appointments found</td></tr>
              ) : (
                filtered.map(apt => (
                  <tr key={apt.id}>
                    <td>
                      <div className="admin-table__name">{apt.customerName}</div>
                      <div className="admin-table__sub text-mono">{apt.id}</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.9rem' }}>{apt.email}</div>
                      <div className="admin-table__sub">{apt.phone}</div>
                    </td>
                    <td>{apt.projectName}</td>
                    <td><span className="text-mono">{formatDate(apt.date)}</span></td>
                    <td>
                      <div style={{ maxWidth: 200, fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                        {apt.message?.length > 60 ? apt.message.substring(0, 60) + '...' : apt.message}
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge status-badge--${apt.status}`}>{apt.status}</span>
                    </td>
                    <td>
                      {apt.status === 'pending' ? (
                        <div className="admin-table__actions">
                          <button className="action-btn-sm action-btn-sm--accept" onClick={() => updateAppointmentStatus(apt.id, 'accepted')} title="Accept">✓</button>
                          <button className="action-btn-sm action-btn-sm--reject" onClick={() => updateAppointmentStatus(apt.id, 'rejected')} title="Reject">✕</button>
                        </div>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
