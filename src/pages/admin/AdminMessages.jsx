import { useState } from 'react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/Modal';
import { formatDate } from '../../utils/helpers';
import { FiMail, FiEye } from 'react-icons/fi';
import './AdminMessages.css';

export default function AdminMessages() {
  const { messages, markMessageRead } = useData();
  const [selectedMessage, setSelectedMessage] = useState(null);

  const handleOpen = (msg) => {
    setSelectedMessage(msg);
    if (!msg.read) {
      markMessageRead(msg.id);
    }
  };

  return (
    <div className="admin-messages">
      <h2 className="admin-projects__heading" style={{ marginBottom: 'var(--space-5)' }}>
        Contact Messages
        {messages.filter(m => !m.read).length > 0 && (
          <span className="admin-messages__unread-count">{messages.filter(m => !m.read).length} unread</span>
        )}
      </h2>

      <div className="admin-card">
        <div className="admin-card__table-wrap">
          <table className="data-table" id="messages-table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '40px 16px' }}>No messages yet</td></tr>
              ) : (
                messages.map(msg => (
                  <tr key={msg.id} className={!msg.read ? 'msg-unread' : ''}>
                    <td>
                      <span className={`msg-status ${!msg.read ? 'msg-status--unread' : 'msg-status--read'}`}>
                        {msg.read ? 'Read' : 'New'}
                      </span>
                    </td>
                    <td><div className="admin-table__name">{msg.name}</div></td>
                    <td><span style={{ fontSize: '0.9rem' }}>{msg.email}</span></td>
                    <td>{msg.subject}</td>
                    <td><span className="text-mono">{formatDate(msg.date)}</span></td>
                    <td>
                      <button
                        className="action-btn-sm action-btn-sm--accept"
                        onClick={() => handleOpen(msg)}
                        title="View Message"
                      >
                        <FiEye size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Message Detail Modal */}
      <Modal
        isOpen={!!selectedMessage}
        onClose={() => setSelectedMessage(null)}
        title="Message Details"
        size="md"
      >
        {selectedMessage && (
          <div className="msg-detail">
            <div className="msg-detail__header">
              <div className="msg-detail__avatar">
                {selectedMessage.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <div className="msg-detail__name">{selectedMessage.name}</div>
                <div className="msg-detail__email">{selectedMessage.email}</div>
              </div>
            </div>
            <div className="msg-detail__subject">
              <span className="form-label" style={{ marginBottom: 4 }}>Subject</span>
              <p>{selectedMessage.subject}</p>
            </div>
            <div className="msg-detail__body">
              <span className="form-label" style={{ marginBottom: 4 }}>Message</span>
              <p>{selectedMessage.message}</p>
            </div>
            <div className="msg-detail__date">
              Received on {formatDate(selectedMessage.date)}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
