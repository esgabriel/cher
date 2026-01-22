<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verificación de Email</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f7fa;">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f7fa; padding: 40px 0;">
    <tr>
        <td align="center">
            <!-- Container -->
            <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

                <!-- Header con Logo -->
                <tr>
                    <td style="background: linear-gradient(135deg, #0b1220 0%, #081e8a 100%); padding: 40px 20px; text-align: center;">
                        <!-- Logo - Reemplaza esta URL con tu logo -->
                        <img src="https://resources.quaxar.net/datashare/img/logo-white.png" alt="{{ config('app.name') }}" style="max-width: 180px; height: auto; margin-bottom: 10px;">

                        <!-- Si no tienes logo, usa texto estilizado -->
                        @if(!file_exists(public_path('images/logo-white.png')))
                            <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: bold;">
                                {{ config('app.name') }}
                            </h1>
                        @endif
                    </td>
                </tr>

                <!-- Body -->
                <tr>
                    <td style="padding: 40px 30px;">
                        <!-- Título -->
                        <h2 style="color: #333333; font-size: 24px; margin: 0 0 10px 0; font-weight: 600;">
                            🔐 Verificación de Email
                        </h2>

                        <!-- Saludo -->
                        <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                            Hola <strong>{{ $userName }}</strong>,
                        </p>

                        <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 30px 0;">
                            Gracias por registrarte en <strong>Data Share</strong>. Para completar tu registro, necesitamos verificar tu dirección de correo electrónico.
                        </p>

                        <!-- Código de Verificación -->
                        <div style="background: linear-gradient(135deg, #0b1220 0%, #081e8a 100%); border-radius: 8px; padding: 30px; text-align: center; margin: 30px 0;">
                            <p style="color: #ffffff; font-size: 14px; margin: 0 0 10px 0; text-transform: uppercase; letter-spacing: 1px;">
                                Tu Código de Verificación
                            </p>
                            <div style="background-color: #ffffff; border-radius: 6px; padding: 20px; display: inline-block;">
                                    <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #667eea; font-family: 'Courier New', monospace;">
                                        {{ $code }}
                                    </span>
                            </div>
                        </div>

                        <!-- Advertencia de Expiración -->
                        <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; border-radius: 4px; margin: 20px 0;">
                            <p style="color: #856404; font-size: 14px; margin: 0;">
                                ⏱️ <strong>Este código expirará en 10 minutos.</strong> Tienes un máximo de 5 intentos para ingresar el código correctamente.
                            </p>
                        </div>

                        <!-- Instrucciones -->
                        <p style="color: #666666; font-size: 14px; line-height: 1.6; margin: 20px 0;">
                            Por favor, ingresa este código en la página de verificación para continuar con tu registro.
                        </p>

                        <!-- Sección de Seguridad -->
                        <div style="background-color: #f8f9fa; border-radius: 6px; padding: 20px; margin: 20px 0;">
                            <p style="color: #495057; font-size: 14px; margin: 0 0 10px 0; font-weight: 600;">
                                🛡️ ¿No fuiste tú?
                            </p>
                            <p style="color: #6c757d; font-size: 14px; margin: 0; line-height: 1.5;">
                                Si no solicitaste esta verificación, puedes ignorar este mensaje de forma segura. Tu cuenta permanecerá protegida.
                            </p>
                        </div>
                    </td>
                </tr>

                <!-- Footer -->
                <tr>
                    <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #e9ecef;">
                        <p style="color: #6c757d; font-size: 14px; margin: 0 0 10px 0;">
                            Gracias,<br>
                            <strong>El equipo de Data Share</strong>
                        </p>

                        <p style="color: #adb5bd; font-size: 12px; margin: 15px 0 0 0;">
                            Este es un correo automático. Por favor no respondas a este mensaje.
                        </p>

                        <!-- Copyright -->
                        <p style="color: #adb5bd; font-size: 11px; margin: 20px 0 0 0;">
                            © Data Share. Todos los derechos reservados.
                        </p>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
</body>
</html>
