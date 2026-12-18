import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { loading, user } = useAuth();

  if (loading) {
    return (
      <main className="auth-shell">
        <p className="loading-message" role="status">Checking your session...</p>
      </main>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  return children;
}
