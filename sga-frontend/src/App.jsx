import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import MainLayout from './components/layout/MainLayout.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import ForgotPassword from './pages/auth/ForgotPassword.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ModulePage from './pages/modules/ModulePage.jsx';
import Reports from './pages/modules/Reports.jsx';
import Users from './pages/admin/Users.jsx';
import AccessLog from './pages/admin/AccessLog.jsx';
import Home from './pages/Home.jsx';
import ClientPackages from './pages/client/ClientPackages.jsx';
import ClientReservations from './pages/client/ClientReservations.jsx';
import ClientPayments from './pages/client/ClientPayments.jsx';

const STAFF = ['admin', 'operador'];

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />
      <Route path="/recuperar" element={<ForgotPassword />} />
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/" element={<Home />} />
        <Route path="/portal/paquetes" element={<ProtectedRoute roles={['cliente']}><ClientPackages /></ProtectedRoute>} />
        <Route path="/portal/reservas" element={<ProtectedRoute roles={['cliente']}><ClientReservations /></ProtectedRoute>} />
        <Route path="/portal/pagos" element={<ProtectedRoute roles={['cliente']}><ClientPayments /></ProtectedRoute>} />
        <Route path="/m/:key" element={<ProtectedRoute roles={STAFF}><ModulePage /></ProtectedRoute>} />
        <Route path="/reportes" element={<ProtectedRoute roles={STAFF}><Reports /></ProtectedRoute>} />
        <Route path="/usuarios" element={<ProtectedRoute roles={['admin']}><Users /></ProtectedRoute>} />
        <Route path="/bitacora" element={<ProtectedRoute roles={['admin']}><AccessLog /></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
