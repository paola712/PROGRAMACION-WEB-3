import { useAuth } from '../context/AuthContext.jsx';
import Dashboard from './Dashboard.jsx';
import ClientHome from './client/ClientHome.jsx';

// Vista inicial según el rol: panel del personal o portal del cliente
export default function Home() {
  const { user } = useAuth();
  return user.rol === 'cliente' ? <ClientHome /> : <Dashboard />;
}
