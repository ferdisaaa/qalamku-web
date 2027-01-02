import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ProtectedRoute from './components/admin/ProtectedRoute';
import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import JilidPage from './pages/admin/JilidPage';
import HalamanPage from './pages/admin/HalamanPage';
import UsersPage from './pages/admin/UsersPage';
import RolesPage from './pages/admin/RolesPage';

const ADMIN_ROLES = ['admin'];

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={ADMIN_ROLES}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/jilid"
          element={
            <ProtectedRoute allowedRoles={ADMIN_ROLES}>
              <JilidPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/halaman"
          element={
            <ProtectedRoute allowedRoles={ADMIN_ROLES}>
              <HalamanPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/users"
          element={
            <ProtectedRoute allowedRoles={ADMIN_ROLES}>
              <UsersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/roles"
          element={
            <ProtectedRoute allowedRoles={ADMIN_ROLES}>
              <RolesPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;