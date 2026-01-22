export const POLICY_KPIS = [
    {
        id: 1,
        label: 'Modo de política',
        value: 'En vigor',
        helpText: 'Los cambios se aplican inmediatamente a todos los usuarios y sesiones.',
        color: 'blue'
    },
    {
        id: 2,
        label: 'MFA requerido para',
        value: 'Todos los usuarios',
        helpText: 'El OTP por correo es obligatorio para iniciar sesión.',
        color: 'green'
    },
    {
        id: 3,
        label: 'Política de exportación',
        value: 'Restringido',
        helpText: 'Solo las plantillas y roles aprobados pueden exportar PDF/CSV.',
        color: 'purple'
    },
    {
        id: 4,
        label: 'Refuerzo de sesión',
        value: 'Activo',
        helpText: 'Tiempo de espera automático, verificaciones de IP y reglas de confianza de dispositivos.',
        color: 'orange'
    },
];

export const IP_RANGES = [
    { label: 'Oficina central', cidr: '14.0.0.0/24', addedBy: 'Admin 01', date: '2026-02-10 09:12' },
    { label: 'Puerta de enlace VPN', cidr: '10.0.0.0/16', addedBy: 'Admin 02', date: '2026-02-08 16:45' },
];

export const TEMPLATES = [
    { name: 'PDF Institucional – Estándar', type: 'PDF', status: 'Aprobado', owner: 'Admin', updated: '2026-02-12' },
    { name: 'CSV – Campos limitados', type: 'CSV', status: 'Aprobado', owner: 'Admin', updated: '2026-02-05' },
];

export const TRUSTED_DEVICES = [
    { device: 'MacBook Pro · Chrome', user: 'Admin 01', lastSeen: 'Hoy 12:09', status: 'Activo' },
    { device: 'iPhone · Safari', user: 'Admin 02', lastSeen: 'Ayer 18:22', status: 'Activo' },
];

export const RECENT_CHANGES = [
    { title: 'Motivo de exportación requerido — habilitado', meta: 'Admin 01 · hace 2h' },
    { title: 'Tiempo de inactividad establecido en 15 min', meta: 'Admin 02 · hace 1d' },
    { title: 'Modo lista permitida — deshabilitado', meta: 'Admin 01 · hace 3d' },
    { title: 'Marcas de agua en exportaciones — habilitado', meta: 'Admin 01 · hace 5d' },
    { title: 'Hashing a prueba de alteraciones — habilitado', meta: 'Admin 02 · hace 1 sem' },
];