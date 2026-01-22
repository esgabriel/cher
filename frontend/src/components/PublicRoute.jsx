import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/**
 * Componente para rutas públicas (login, register, etc.)
 * Redirige al dashboard correspondiente si ya hay sesión activa
 */
const PublicRoute = ({ children }) => {
    const { isAuthenticated, isLoading, getDashboardRoute } = useAuth();

    // Mostrar loading mientras se inicializa el auth
    if (isLoading) {
        return (
            <div className="loading-screen">
                <div className="spinner"></div>
            </div>
        );
    }

    // Si está autenticado, redirigir a su dashboard
    if (isAuthenticated) {
        const dashboardRoute = getDashboardRoute();
        return <Navigate to={dashboardRoute} replace />;
    }

    // Si no está autenticado, mostrar la ruta pública
    return children;
};

export default PublicRoute;