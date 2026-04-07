import { Navigate } from 'react-router-dom';
import { getStoredUser } from '../../utils/auth';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const user = getStoredUser();

  if (!user?.token) {
    return <Navigate to='/' replace />;
  }

  if (Array.isArray(allowedRoles) && !allowedRoles.includes(user.role)) {
    return <Navigate to='/' replace />;
  }

  return children;
};

export default ProtectedRoute;
