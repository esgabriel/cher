export const MOCK_STATES = {
    pending_start: {
        badge: { label: "PENDIENTE", tone: "neutral" },
        headline: "Completa la validación para activar tu cuenta.",
        message: "Necesitamos confirmar tu identidad antes de habilitar Importar y Exportar.",
        eta: null,
        primaryAction: { label: "Iniciar validación" },
        secondaryAction: { label: "Contactar soporte" },
        stepper: [
            { label: "Detalles de cuenta", status: "active" },
            { label: "Documentos", status: "pending" },
            { label: "Prueba de vida", status: "pending" },
            { label: "Revisión", status: "pending" },
            { label: "Activación", status: "pending" }
        ],
        uploads: [],
        permissions: { import: false, search: false, export: false }
    },

    uploading: {
        badge: { label: "SUBIENDO...", tone: "info" },
        headline: "Subiendo documentos",
        message: "Mantén esta ventana abierta. Te notificaremos si ocurre un error.",
        eta: "2–5 min",
        primaryAction: { label: "Cancelar carga" },
        secondaryAction: { label: "Reintentar" },
        stepper: [
            { label: "Detalles de cuenta", status: "done" },
            { label: "Documentos", status: "active" },
            { label: "Prueba de vida", status: "pending" },
            { label: "Revisión", status: "pending" },
            { label: "Activación", status: "pending" }
        ],
        uploads: [
            { label: "Identificación oficial", progress: 72, status: "uploading" },
            { label: "Selfie", progress: 15, status: "uploading" }
        ],
        permissions: { import: false, search: false, export: false }
    },

    processing: {
        badge: { label: "PROCESANDO", tone: "info" },
        headline: "Estamos procesando tus documentos",
        message: "Verificamos calidad y consistencia. Si todo se ve bien, pasará a revisión.",
        eta: "5–10 min",
        primaryAction: { label: "Salir (te enviaremos un correo)" },
        secondaryAction: { label: "Ver detalles" },
        stepper: [
            { label: "Detalles de cuenta", status: "done" },
            { label: "Documentos", status: "done" },
            { label: "Prueba de vida", status: "pending" },
            { label: "Revisión", status: "active" },
            { label: "Activación", status: "pending" }
        ],
        uploads: [],
        permissions: { import: false, search: false, export: false }
    },

    in_review: {
        badge: { label: "EN REVISIÓN", tone: "info" },
        headline: "Un verificador está revisando tu información",
        message: "Te notificaremos cuando el estado cambie. Este evento se registra en la auditoría.",
        eta: "12–24 h",
        primaryAction: { label: "Actualizar estado" },
        secondaryAction: { label: "Contactar soporte" },
        stepper: [
            { label: "Detalles de cuenta", status: "done" },
            { label: "Documentos", status: "done" },
            { label: "Prueba de vida", status: "pending" },
            { label: "Revisión", status: "active" },
            { label: "Activación", status: "pending" }
        ],
        uploads: [],
        permissions: { import: false, search: false, export: false }
    },

    action_required: {
        badge: { label: "ACCIÓN REQUERIDA", tone: "warn" },
        headline: "Se requiere más información para continuar",
        message: "Sube el documento solicitado o captura la imagen nuevamente.",
        eta: null,
        primaryAction: { label: "Subir documento faltante" },
        secondaryAction: { label: "Ver guía de captura" },
        issues: [
            { label: "Comprobante de domicilio (requerido para tu rol)" },
            { label: "La ID está cortada" }
        ],
        stepper: [
            { label: "Detalles de cuenta", status: "done" },
            { label: "Documentos", status: "error" },
            { label: "Prueba de vida", status: "pending" },
            { label: "Revisión", status: "pending" },
            { label: "Activación", status: "pending" }
        ],
        permissions: { import: false, search: false, export: false }
    },

    rejected: {
        badge: { label: "INVÁLIDO", tone: "error" },
        headline: "No pudimos verificar tu identidad",
        message: "Intenta de nuevo con una imagen clara, sin reflejos y con el documento completo visible.",
        eta: null,
        primaryAction: { label: "Subir de nuevo" },
        secondaryAction: { label: "Guía de captura" },
        issues: [
            { label: "Ilegible / borroso" },
            { label: "Brillo / reflejos" },
            { label: "El documento está cortado" }
        ],
        stepper: [
            { label: "Detalles de cuenta", status: "done" },
            { label: "Documentos", status: "error" },
            { label: "Prueba de vida", status: "pending" },
            { label: "Revisión", status: "error" },
            { label: "Activación", status: "pending" }
        ],
        permissions: { import: false, search: false, export: false }
    },

    approved: {
        badge: { label: "APROBADO", tone: "ok" },
        headline: "Tu cuenta ya está activa",
        message: "Los permisos están habilitados según tu rol. Ahora puedes Importar, Buscar y Exportar.",
        eta: null,
        primaryAction: { label: "Ir al Panel" },
        secondaryAction: { label: "Ver registro de auditoría" },
        stepper: [
            { label: "Detalles de cuenta", status: "done" },
            { label: "Documentos", status: "done" },
            { label: "Prueba de vida", status: "done" },
            { label: "Revisión", status: "done" },
            { label: "Activación", status: "done" }
        ],
        uploads: [],
        permissions: { import: true, search: true, export: true }
    }
};

export const AUDIT_MOCK = [
    { ts: "2025-12-19 14:12", event: "Subir documentos", actor: "Usuario 01", result: "OK" },
    { ts: "2025-12-19 14:14", event: "Estado cambiado", actor: "Sistema", result: "EN REVISIÓN" },
    { ts: "2025-12-19 14:30", event: "Acceso verificador", actor: "Verificador 02", result: "AUTORIZADO" }
];

export const TONE_MAP = {
    neutral: "pill--neutral",
    info: "pill--info",
    warn: "pill--warn",
    error: "pill--error",
    ok: "pill--ok"
};