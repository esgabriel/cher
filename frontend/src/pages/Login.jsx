import React, { useEffect} from 'react';
import AuthLayout from '../layouts/AuthLayout';
import IntroSection from '../components/Auth/IntroSection';
import LoginForm from '../components/Auth/LoginForm';

const LoginPage = () => {

    useEffect(() => {
        document.title = "Data Share - Iniciar sesión";
        document.body.setAttribute('data-page', 'login');
        return () => document.body.removeAttribute('data-page');
    }, []);

    return (
        <AuthLayout pageTitle="Login">
            <div className="login-layout">
                <IntroSection />
                <LoginForm />
            </div>
        </AuthLayout>
    );
};

export default LoginPage;