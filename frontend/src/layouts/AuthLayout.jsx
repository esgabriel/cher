import React, { useEffect } from 'react';
import ToastStack from '../components/Feedback/ToastStack';
import Header from '../components/Common/Header';

const AuthLayout = ({ children, pageTitle = 'Auth' }) => {
    useEffect(() => {
        document.body.setAttribute('data-page', pageTitle.toLowerCase());
        document.documentElement.setAttribute('data-topbar', 'fixed');

        return () => {
            document.body.removeAttribute('data-page');
        };
    }, [pageTitle]);

    return (
        <>

            <Header showSearch={false}/>

            <main className="page" role="main">
                <div className="container">
                    {children}
                </div>
            </main>
        </>
    );
};

export default AuthLayout;