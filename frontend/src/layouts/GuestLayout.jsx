import React from 'react';
import { Navigate } from 'react-router-dom';
import authService from '../services/authServices';

/**
 * Componente para rutas que solo deben ser accesibles
 * cuando NO estás autenticado (login, register, etc.)
 */
const GuestRoute = ({ children }) => {
    // Si ya está autenticado, redirigir a su dashboard
    if (authService.isAuthenticated()) {
        const dashboardRoute = authService.getDashboardRoute();
        return <Navigate to={dashboardRoute} replace />;
    }

    return children;
};

export default GuestRoute;