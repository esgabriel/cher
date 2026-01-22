import React from 'react';
import { Check, Lock } from 'lucide-react';
import FeatureItem from './FeatureItem';

const IntroSection = () => {
    const features = [
        {
            icon: Check,
            title: 'Registro de auditoría',
            description: 'Cada intento de inicio de sesión se registra.'
        },
        {
            icon: Check,
            title: 'Mínimo privilegio',
            description: 'Los permisos dependen de tu rol.'
        },
        {
            icon: Check,
            title: 'Almacenamiento seguro',
            description: 'Los archivos sensibles están cifrados.'
        },
    ];

    return (
        <section className="intro card card--hero" aria-label="Contexto de inicio de sesión">
            <h1 className="intro__title">Iniciar sesión en Data Share</h1>
            <p className="intro__subtitle">
                Acceso empresarial • sesiones monitoreadas • controles aplicados por políticas
            </p>

            <ul className="feature-list" aria-label="Aspectos destacados de seguridad">
                {features.map((feature, index) => (
                    <FeatureItem
                        key={index}
                        icon={feature.icon}
                        title={feature.title}
                        description={feature.description}
                    />
                ))}
            </ul>

            <div className="callout" role="note" aria-label="Aviso de seguridad">
        <span className="callout__icon" aria-hidden="true">
          <Lock className="icon" />
        </span>
                <div>
                    <div className="callout__title">Aviso de seguridad</div>
                    <div className="callout__desc">
                        No reutilices contraseñas. Los intentos sospechosos son marcados.
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IntroSection;