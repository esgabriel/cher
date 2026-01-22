import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authServices';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Verificar autenticación al montar
    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const token = authService.getToken();
            //console.log(' Verificando auth, token:', token ? 'existe' : 'no existe');

            if (token) {
                const userData = authService.getUser();
                //console.log(' Usuario del storage:', userData);

                if (userData) {
                    setUser(userData);
                    setIsAuthenticated(true);
                } else {
                    // Si hay token pero no usuario, intentar obtenerlo del servidor
                    try {
                        const fetchedUser = await authService.getCurrentUser();
                        setUser(fetchedUser);
                        setIsAuthenticated(true);
                    } catch (error) {
                        console.error('Error obteniendo usuario:', error);
                        await logout();
                    }
                }
            }
        } catch (error) {
            console.error('Error verificando autenticación:', error);
            await logout();
        } finally {
            setLoading(false);
        }
    };

    const login = async (credentials) => {
        try {
            const response = await authService.login(credentials);

            if (response.success) {
                const userData = response.data.user;
                setUser(userData);
                setIsAuthenticated(true);
                return response;
            }

            return response;
        } catch (error) {
            throw error;
        }
    };

    const register = async (userData) => {
        try {
            const response = await authService.register(userData);

            if (response.success) {
                const user = response.data.user;
                setUser(user);
                setIsAuthenticated(true);
                return response;
            }

            return response;
        } catch (error) {
            throw error;
        }
    };

    const logout = async () => {
        try {
            await authService.logout();
        } catch (error) {
            console.error('Error en logout:', error);
        } finally {
            setUser(null);
            setIsAuthenticated(false);
        }
    };

    const updateUser = async () => {
        try {
            const userData = await authService.getCurrentUser();
            setUser(userData);
            return userData;
        } catch (error) {
            console.error('Error actualizando usuario:', error);
            throw error;
        }
    };

    const getDashboardRoute = () => {
        if (!user) return '/login';

        switch (user.role) {
            case 'admin':
                return '/admin/dashboard';
            case 'user':
                return '/dashboard';
            default:
                return '/dashboard';
        }
    };

    const getUserRole = () => {
        return user?.role || 'user';
    };

    const hasRole = (roles) => {
        if (!user) return false;
        if (Array.isArray(roles)) {
            return roles.includes(user.role);
        }
        return user.role === roles;
    };

    const value = {
        user,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
        updateUser,
        checkAuth,
        getDashboardRoute,
        getUserRole,  // ← AGREGADO
        hasRole,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe usarse dentro de AuthProvider');
    }
    return context;
};