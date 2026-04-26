import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { FiPhone, FiMail, FiMapPin, FiSend, FiCheck } from 'react-icons/fi';
import './ContactPage.css';

export default function ContactPage() {
  const { addMessage } = useData();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addMessage(form);
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="contact-page">
      <div className="contact-page__header">
        <div className="container">
          <p className="text-label text-accent">Get In Touch</p>
          <h1 className="contact-page__title">Contact Us</h1>
          <p className="contact-page__subtitle">
            Have a question or need assistance? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="contact-page__content">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
              {submitted && (
                <div className="contact-form__success">
                  <FiCheck /> Message sent successfully!
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input type="text" name="name" className="form-input" required value={form.name} onChange={handleChange} placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input type="email" name="email" className="form-input" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Subject *</label>
                <input type="text" name="subject" className="form-input" required value={form.subject} onChange={handleChange} placeholder="How can we help?" />
              </div>
              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea name="message" className="form-textarea" rows="5" required value={form.message} onChange={handleChange} placeholder="Write your message here..." />
              </div>
              <button type="submit" className="contact-form__submit" id="submit-contact">
                <FiSend /> Send Message
              </button>
            </form>

            {/* Info Cards */}
            <div className="contact-info">
              <div className="contact-info__card">
                <div className="contact-info__icon"><FiPhone /></div>
                <h4>Phone</h4>
                <p>+91 7021708349</p>
                <p>+91 9022641213</p>
              </div>
              <div className="contact-info__card">
                <div className="contact-info__icon"><FiMail /></div>
                <h4>Email</h4>
                <p>mrbg786@gmail.com</p>
                <p>umarbaig2006@gmail.com</p>
              </div>
              <div className="contact-info__card">
                <div className="contact-info__icon"><FiMapPin /></div>
                <h4>Office</h4>
                <p>opp rahammas restaurent</p>
                <p>FRAZZER TOWN, Banglore 560043</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
