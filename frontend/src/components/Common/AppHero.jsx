import React from 'react';

const AppHero = ({ title, subtitle, children }) => {
    return (
        <section className="app-hero">
            <div className="app-hero__inner">
                <div>
                    <h1 className="app-hero__title">{title}</h1>
                    {subtitle && <p className="app-hero__subtitle">{subtitle}</p>}
                </div>
                
                <div className="myact-badges">
                    {children}
                </div>
            </div>
        </section>
    );
};

export default AppHero;