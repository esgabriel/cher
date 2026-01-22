import React from 'react';

export const ADMIN_KPIS = [
    { 
        label: 'Validaciones pendientes', 
        value: '24', 
        caption: 'Esperando revisión', 
        color: 'kpi--orange', 
        link: '/admin/validations',
        icon: (
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 6v6l4 2" strokeLinecap="round"/>
                <path d="M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9Z"/>
            </svg>
        )
    },
    { 
        label: 'Aprobadas hoy', 
        value: '17', 
        caption: 'Últimas 24h', 
        color: 'kpi--green', 
        link: '/admin/validations',
        icon: (
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        )
    },
    { 
        label: 'Documentos marcados', 
        value: '5', 
        caption: 'Requiere reenvío', 
        color: 'kpi--purple', 
        link: '/admin/validations',
        icon: (
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 9v4" strokeLinecap="round"/>
                <path d="M12 17h.01" strokeLinecap="round"/>
                <path d="M10.3 4.3h3.4L21 20H3z" strokeLinejoin="round"/>
            </svg>
        )
    },
    { 
        label: 'Exportaciones (24h)', 
        value: '128', 
        caption: 'Registrado + rastreable', 
        color: 'kpi--blue', 
        link: '/admin/reports',
        icon: (
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v10m0 0 4-4m-4 4-4-4" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 17v3h16v-3" strokeLinecap="round"/>
            </svg>
        )
    },
    { 
        label: 'Acciones denegadas (7d)', 
        value: '12', 
        caption: 'Cumplimiento de políticas', 
        color: 'kpi--orange', 
        link: '/admin/audit-log',
        icon: (
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2 20 6v6c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4Z" strokeLinejoin="round"/>
            </svg>
        )
    },
    { 
        label: 'Usuarios activos (24h)', 
        value: '43', 
        caption: 'Sesión iniciada', 
        color: 'kpi--green', 
        link: '/admin/users-roles',
        icon: (
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round"/>
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/>
            </svg>
        )
    }
];