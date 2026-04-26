import { FiMenu, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './AdminTopBar.css';

export default function AdminTopBar({ title, onMenuClick }) {
  const { adminEmail, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="admin-topbar" id="admin-topbar">
      <div className="admin-topbar__left">
        <button
          className="admin-topbar__menu"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          id="admin-menu-toggle"
        >
          <FiMenu size={22} />
        </button>
        <h1 className="admin-topbar__title">{title}</h1>
      </div>
      <div className="admin-topbar__right">
        <div className="admin-topbar__avatar">
          {adminEmail?.[0]?.toUpperCase() || 'A'}
        </div>
        <span className="admin-topbar__email">{adminEmail}</span>
        <button
          className="admin-topbar__logout"
          onClick={handleLogout}
          id="admin-logout-btn"
        >
          <FiLogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}
