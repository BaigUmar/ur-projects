import { useState } from 'react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/Modal';
import { FiCalendar, FiCheck } from 'react-icons/fi';
import './BookAppointmentPage.css';

export default function BookAppointmentPage() {
  const { properties, addAppointment } = useData();
  const activeProperties = properties.filter(p => p.status === 'Active');
  const [showSuccess, setShowSuccess] = useState(false);
  const [appointmentId, setAppointmentId] = useState('');

  const [form, setForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    projectId: '',
    date: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedProperty = activeProperties.find(p => p.id === form.projectId);
    const newAppointment = addAppointment({
      ...form,
      projectName: selectedProperty?.title || 'General Visit',
    });
    setAppointmentId(newAppointment.id);
    setShowSuccess(true);
    setForm({ customerName: '', email: '', phone: '', projectId: '', date: '', message: '' });
  };

  return (
    <div className="book-page">
      <div className="book-page__header">
        <div className="container">
          <p className="text-label text-accent">Schedule a Visit</p>
          <h1 className="book-page__title">Book an Appointment</h1>
          <p className="book-page__subtitle">
            Schedule a personalized site visit or consultation with our real estate experts.
          </p>
        </div>
      </div>

      <div className="book-page__content">
        <div className="container">
          <form className="book-form" onSubmit={handleSubmit} id="appointment-form">
            <div className="book-form__grid">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input type="text" name="customerName" className="form-input" required value={form.customerName} onChange={handleChange} placeholder="Enter your full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input type="email" name="email" className="form-input" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input type="tel" name="phone" className="form-input" required value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
              </div>
              <div className="form-group">
                <label className="form-label">Select Project</label>
                <select name="projectId" className="form-select" value={form.projectId} onChange={handleChange}>
                  <option value="">General Inquiry</option>
                  {activeProperties.map(p => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Preferred Date *</label>
                <input type="date" name="date" className="form-input" required value={form.date} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea name="message" className="form-textarea" rows="4" value={form.message} onChange={handleChange} placeholder="Tell us what you're looking for..." />
            </div>
            <button type="submit" className="book-form__submit" id="submit-appointment">
              <FiCalendar /> Book Appointment
            </button>
          </form>
        </div>
      </div>

      <Modal isOpen={showSuccess} onClose={() => setShowSuccess(false)} title="Appointment Booked!" size="sm">
        <div className="book-success">
          <div className="book-success__icon"><FiCheck size={32} /></div>
          <p>Your appointment has been successfully booked.</p>
          <div className="book-success__id">
            <span>Appointment ID</span>
            <strong>{appointmentId}</strong>
          </div>
          <p className="book-success__note">We will contact you shortly to confirm your visit.</p>
        </div>
      </Modal>
    </div>
  );
}
