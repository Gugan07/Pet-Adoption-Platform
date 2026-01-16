import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, shelterOnly = false }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (shelterOnly && user.role !== 'shelter') {
    return <Navigate to="/" />;
  }

  return children;
};

export default PrivateRoute;
