import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/**
 * Componente para proteger rutas que requieren autenticación
 * y/o roles específicos
 */
const ProtectedRoute = ({
                            children,
                            requiredRole = null,
                            requireVerified = true,
                            requireApproved = true
                        }) => {
    const location = useLocation();
    const {
        user,
        isAuthenticated,
        loading,
        getDashboardRoute,
        hasRole
    } = useAuth();

    /*console.log(' ProtectedRoute Debug:', {
        isAuthenticated,
        loading,
        currentPath: location.pathname,
        requireVerified,
        requireApproved,
        userEmailVerified: user?.email_verified_at,
        userApproved: user?.is_validated,
        requiredRole
    });*/

    // Mostrar loading mientras se inicializa el auth
    if (loading) {
        return (
            <div className="loading-screen">
                <div className="spinner"></div>
            </div>
        );
    }

    // Verificar si está autenticado
    if (!isAuthenticated) {
        //console.log(' No autenticado, redirigiendo a login');
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Verificar si el email está verificado (si se requiere)
    if (requireVerified && !user?.email_verified_at) {
        //console.log(' Email no verificado, redirigiendo a /verify');
        return <Navigate to="/verify" replace />;
    }

    // Verificar si el usuario está aprobado (si se requiere)
    /*if (requireApproved && user?.is_validated !== 'approved') {
        console.log(' Usuario no aprobado, redirigiendo a /validation');
        return <Navigate to="/validation" replace />;
    }*/

    // Verificar el rol si se especifica
    if (requiredRole) {
        // Soportar array de roles o un solo rol
        const allowedRoles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];

        if (!allowedRoles.includes(user?.role)) {
            // Redirigir al dashboard correcto según su rol
            const userDashboard = getDashboardRoute();
            return <Navigate to={userDashboard} replace />;
        }
    }

    //console.log(' Acceso permitido');
    return children;
};

export default ProtectedRoute;