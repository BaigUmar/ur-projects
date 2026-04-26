import { BrowserRouter, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';

/* Context Providers */
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

/* Shared Components */
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

/* Customer Pages */
import HomePage from './pages/customer/HomePage';
import ProjectsPage from './pages/customer/ProjectsPage';
import ProjectDetailPage from './pages/customer/ProjectDetailPage';
import WishlistPage from './pages/customer/WishlistPage';
import BookAppointmentPage from './pages/customer/BookAppointmentPage';
import ContactPage from './pages/customer/ContactPage';
import LoginPage from './pages/customer/LoginPage';

/* Admin Pages */
import AdminSidebar from './components/AdminSidebar';
import AdminTopBar from './components/AdminTopBar';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProjects from './pages/admin/AdminProjects';
import AdminAppointments from './pages/admin/AdminAppointments';
import AdminMessages from './pages/admin/AdminMessages';

/* Styles */
import './index.css';

/* ---------- Scroll to top on route change ---------- */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* ---------- Customer Layout ---------- */
function CustomerLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

/* ---------- Admin Layout ---------- */
function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  /* Determine page title from path */
  const titleMap = {
    '/admin/dashboard': 'Dashboard',
    '/admin/projects': 'Projects',
    '/admin/appointments': 'Appointments',
    '/admin/messages': 'Messages',
  };
  const title = titleMap[location.pathname] || 'Admin';

  return (
    <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh' }}>
      <AdminSidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div style={{ flex: 1, marginLeft: 'var(--sidebar-width)', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AdminTopBar title={title} onMenuClick={() => setSidebarOpen(true)} />
        <div style={{ flex: 1, padding: 'var(--space-6)', overflowY: 'auto' }}>
          <Outlet />
        </div>
      </div>
      <style>{`
        @media (max-width: 1024px) {
          .admin-layout > div:last-of-type { margin-left: 0 !important; }
        }
        @media (max-width: 640px) {
          .admin-layout > div:last-of-type > div:last-child { padding: var(--space-4) !important; }
        }
      `}</style>
    </div>
  );
}

/* ---------- App ---------- */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <ScrollToTop />
          <Routes>
            {/* Customer Routes */}
            <Route element={<CustomerLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/book-appointment" element={<BookAppointmentPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Login (no layout) */}
            <Route path="/login" element={<LoginPage />} />

            {/* Admin Routes (protected) */}
            <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/projects" element={<AdminProjects />} />
              <Route path="/admin/appointments" element={<AdminAppointments />} />
              <Route path="/admin/messages" element={<AdminMessages />} />
            </Route>
          </Routes>
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
