export const PAGE_CONTEXTS = {
  login: {
    context: [
      { type: "crumb", text: { en: "Sign In", es: "Iniciar sesión" } },
    ]
  },
  register: {
    context: [
      { type: "crumb", text: { en: "Create Account", es: "Crear cuenta" } },
      { type: "pillMuted", text: "RBAC" }
    ]
  },
  mfa: {
    context: [
      { type: "crumb", text: { en: "MFA Verification", es: "Verificación MFA" } },
      { type: "pillMuted", text: "SECURE SESSION" },
    ]
  },
  "verify-email": {
    context: [
      { type: "crumb", text: { en: "Verify Email", es: "Verificar email" } },
    ]
  },
  "validation-progress": {
    context: [
      { type: "crumb", text: { en: "Verification", es: "Progreso de validación" } },
    ]
  },
  dashboard: {
    context: [
      { type: "crumb", text: { en: "Dashboard", es: "Panel" } },
    ]
  },
  "search": {
    context: [
      { type: "crumb", text: { en: "Search", es: "Buscar" } },
    ]
  },
  exports: {
    context: [
      { type: "crumb", text: { en: "Data Share", es: "Compartir datos" } },
      { type: "pillMuted", text: "EXPORT" }
    ]
  }
};