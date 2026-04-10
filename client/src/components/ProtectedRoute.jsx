import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../utils/store';

export default function ProtectedRoute({ children }) {
  const { user, token } = useAuthStore();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
