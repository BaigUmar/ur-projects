import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import AdminTopBar from '../../components/AdminTopBar';
import './AdminLayout.css';

export default function AdminLayout({ title }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-layout">
      <AdminSidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="admin-layout__main">
        <AdminTopBar title={title} onMenuClick={() => setSidebarOpen(true)} />
        <div className="admin-layout__content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
