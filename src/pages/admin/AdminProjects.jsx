import { useState } from 'react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/Modal';
import { formatPrice, formatDate } from '../../utils/helpers';
import { locations } from '../../data/mockData';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import './AdminProjects.css';

export default function AdminProjects() {
  const { properties, addProperty, updateProperty, deleteProperty } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const emptyForm = {
    title: '', category: 'Residential', type: '', location: '',
    description: '', price: '', area: '', status: 'Active',
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'],
    amenities: [],
  };
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleOpen = (property = null) => {
    if (property) {
      setEditingId(property.id);
      setForm({
        title: property.title,
        category: property.category,
        type: property.type,
        location: property.location,
        description: property.description,
        price: property.price,
        area: property.area,
        status: property.status,
        images: property.images || [],
        amenities: property.amenities || [],
      });
    } else {
      setEditingId(null);
      setForm(emptyForm);
    }
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, price: Number(form.price) };
    if (editingId) {
      updateProperty(editingId, data);
    } else {
      addProperty(data);
    }
    setShowModal(false);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    deleteProperty(id);
    setShowDeleteConfirm(null);
  };

  return (
    <div className="admin-projects">
      <div className="admin-projects__top">
        <h2 className="admin-projects__heading">All Projects ({properties.length})</h2>
        <button className="admin-projects__add" onClick={() => handleOpen()} id="add-project-btn">
          <FiPlus /> Add New Project
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-card__table-wrap">
          <table className="data-table" id="projects-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Project Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Date Added</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map(p => (
                <tr key={p.id}>
                  <td>
                    <img src={p.images?.[0]} alt={p.title} className="admin-projects__thumb" />
                  </td>
                  <td>
                    <div className="admin-table__name">{p.title}</div>
                    <div className="admin-table__sub">{p.location}</div>
                  </td>
                  <td><span className="status-badge status-badge--pending" style={{ background: 'rgba(201,168,76,0.12)', color: 'var(--color-accent)' }}>{p.category}</span></td>
                  <td><span className="text-mono text-accent">{formatPrice(p.price)}</span></td>
                  <td>
                    <span className={`status-badge status-badge--${p.status === 'Active' ? 'accepted' : 'pending'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td><span className="text-mono">{formatDate(p.dateAdded)}</span></td>
                  <td>
                    <div className="admin-table__actions">
                      <button className="action-btn-sm action-btn-sm--accept" onClick={() => handleOpen(p)} title="Edit"><FiEdit2 size={14} /></button>
                      <button className="action-btn-sm action-btn-sm--reject" onClick={() => setShowDeleteConfirm(p.id)} title="Delete"><FiTrash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingId ? 'Edit Project' : 'Add New Project'} size="lg">
        <form onSubmit={handleSubmit} className="admin-project-form">
          <div className="admin-project-form__grid">
            <div className="form-group">
              <label className="form-label">Project Name *</label>
              <input type="text" name="title" className="form-input" required value={form.title} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select name="category" className="form-select" value={form.category} onChange={handleChange}>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Plots">Plots</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Property Type</label>
              <input type="text" name="type" className="form-input" value={form.type} onChange={handleChange} placeholder="e.g. Apartment, Villa, Plot" />
            </div>
            <div className="form-group">
              <label className="form-label">Location *</label>
              <select name="location" className="form-select" value={form.location} onChange={handleChange} required>
                <option value="">Select Location</option>
                {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Price (₹) *</label>
              <input type="number" name="price" className="form-input" required value={form.price} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Area</label>
              <input type="text" name="area" className="form-input" value={form.area} onChange={handleChange} placeholder="e.g. 2400 sq ft" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea name="description" className="form-textarea" rows="4" required value={form.description} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input type="url" className="form-input" value={form.images[0] || ''} onChange={e => setForm(prev => ({ ...prev, images: [e.target.value] }))} placeholder="https://images.unsplash.com/..." />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select name="status" className="form-select" value={form.status} onChange={handleChange}>
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
          <div className="admin-project-form__actions">
            <button type="button" className="admin-project-form__cancel" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="admin-project-form__submit">{editingId ? 'Save Changes' : 'Add Project'}</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal isOpen={!!showDeleteConfirm} onClose={() => setShowDeleteConfirm(null)} title="Delete Project" size="sm">
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, margin: '0 auto 16px', background: 'rgba(224,92,92,0.12)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-danger)' }}>
            <FiTrash2 size={24} />
          </div>
          <p style={{ marginBottom: 24, color: 'var(--color-text-muted)' }}>Are you sure you want to delete this project? This action cannot be undone.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="admin-project-form__cancel" onClick={() => setShowDeleteConfirm(null)}>Cancel</button>
            <button className="admin-project-form__submit" style={{ background: 'var(--color-danger)' }} onClick={() => handleDelete(showDeleteConfirm)}>Delete</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
