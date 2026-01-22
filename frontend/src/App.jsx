import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';
import GuestLayout from "./layouts/GuestLayout.jsx";

// Pages
import LoginPage from './pages/Login';
import VerifyEmailPage from './pages/VerifyEmail';
import RegisterPage from './pages/Register';
import Dashboard from './pages/User/Dashboard/Dashboard';
import Search from './pages/User/Search/Search';
import ValidationProgress from './pages/User/Validation/ValidationProgress';
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Exports from './pages/User/Exports/Exports';
import MyActivity from './pages/User/MyActivity/MyActivity';
import AdminDashboard from './pages/Admin/Dashboard/Dashboard';
import AuditLog from './pages/Admin/AuditLog.jsx';
import UsersRoles from './pages/Admin/UsersRoles/UsersRoles';
import Validations from './pages/Admin/Validations/Validations';
import Reports from './pages/Admin/Reports';
import SystemAlerts from './pages/Admin/SystemAlerts';
import Import from './pages/Admin/Import';
import Mapping from "./pages/Admin/Mapping";
import SecurityPolicies from './pages/Admin/SecurityPolicies/SecurityPolicies.jsx';
import Datasets from './pages/Admin/Datasets/Datasets.jsx';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Ruta raíz */}
                    <Route path="/" element={<Navigate to="/login" replace />} />

                    {/* Rutas públicas */}
                    <Route
                        path="/login"
                        element={
                            <PublicRoute>
                                <LoginPage />
                            </PublicRoute>
                        }
                    />
                    <Route
                        path="/register"
                        element={
                            <PublicRoute>
                                <RegisterPage />
                            </PublicRoute>
                        }
                    />
                    <Route
                        path="/forgot-password"
                        element={
                            <PublicRoute>
                                <ForgotPassword />
                            </PublicRoute>
                        }
                    />
                    <Route
                        path="/reset-password"
                        element={
                            <PublicRoute>
                                <ResetPassword />
                            </PublicRoute>
                        }
                    />

                    {/* Verificación de email - NO requiere email verificado pero SÍ autenticación */}
                    <Route
                        path="/verify"
                        element={
                            <ProtectedRoute requireVerified={false} requireApproved={false}>
                                <VerifyEmailPage />
                            </ProtectedRoute>
                        }
                    />

                    {/* Ruta de validación (requiere autenticación y verificación pero no aprobación) */}
                    <Route
                        path="/validation"
                        element={
                            <ProtectedRoute requireVerified={true} requireApproved={false}>
                                <ValidationProgress />
                            </ProtectedRoute>
                        }
                    />

                    {/* Rutas protegidas con DashboardLayout */}
                    <Route
                        element={
                            <ProtectedRoute>
                                <DashboardLayout />
                            </ProtectedRoute>
                        }
                    >
                        {/* Rutas para usuarios normales */}
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute requiredRole="user">
                                    <Dashboard />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/search"
                            element={
                                <ProtectedRoute requiredRole={["user", "admin"]}>
                                    <Search />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/exports"
                            element={
                                <ProtectedRoute requiredRole="user">
                                    <Exports />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/my-activity"
                            element={
                                <ProtectedRoute requiredRole="user">
                                    <MyActivity />
                                </ProtectedRoute>
                            }
                        />

                        {/* Rutas solo para administradores */}
                        <Route
                            path="/admin/dashboard"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/audit-log"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <AuditLog />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/users-roles"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <UsersRoles />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/validations"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <Validations />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/reports"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <Reports />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/import"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <Import />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/mapping"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <Mapping />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/datasets"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <Datasets />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/security-policies"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <SecurityPolicies />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/admin/system-alerts"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <SystemAlerts />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;