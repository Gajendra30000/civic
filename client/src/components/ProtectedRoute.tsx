import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

interface ProtectedRouteProps {
    allowedRoles?: ('citizen' | 'admin' | 'superadmin')[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps = {}) => {
    const { isAuthenticated, user } = useAppSelector((state) => state.auth);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />; // Unauthorized role
    }

    return <Outlet />;
};

export default ProtectedRoute;
