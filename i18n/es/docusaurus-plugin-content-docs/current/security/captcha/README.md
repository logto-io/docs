---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# Protección contra bots con CAPTCHA

La protección contra bots con CAPTCHA ayuda a proteger tus flujos de usuario al verificar que los usuarios sean humanos, lo que reduce significativamente los ataques de bots. Logto admite proveedores líderes como Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest y Friendly Captcha.

:::note
Actualmente, CAPTCHA se configura como una opción de activación o desactivación para todo el tenant; no hay una configuración de alcance por flujo o por acción. Se ejecuta en los formularios de inicio de sesión, registro y recuperación de contraseña cada vez que se inicia o se reinicializa una interacción (por ejemplo, al enviar una contraseña, iniciar el registro con nombre de usuario o enviar un código de verificación desde un formulario). Introducir un código de verificación o hacer clic en **Reenviar** en la pantalla del código de verificación reutiliza la interacción actual sin activar un nuevo desafío.

CAPTCHA no se aplica al inicio de sesión social, al SSO empresarial, al [enlace mágico](/end-user-flows/one-time-token) ni al [inicio de sesión con passkey](/end-user-flows/sign-up-and-sign-in/passkey-sign-in).
:::

:::note
Si usas [Bring your UI](/customization/bring-your-ui/), la integración integrada de CAPTCHA no se ejecuta en tu frontend personalizado. Tu interfaz personalizada debe cargar el script del proveedor de CAPTCHA, ejecutar el desafío y enviar el token como `captchaToken` en `PUT /api/experience`.
:::

## Cómo habilitar la protección contra bots con CAPTCHA {#enabling-captcha-bot-protection}

Sigue estos pasos para activar CAPTCHA en tus flujos de usuario (inicio de sesión con identificador, inicio de sesión con contraseña, registro y recuperación de contraseña):

1. **Ve a la configuración**: Ve a **Consola > Seguridad > CAPTCHA** y haz clic en **Añadir CAPTCHA**.
2. **Selecciona el proveedor**: Elige tu proveedor de CAPTCHA preferido y haz clic en **Siguiente**.
3. **Configuración**: Sigue las instrucciones que aparecen en el lado izquierdo de la página para configurar el proveedor de CAPTCHA seleccionado.
4. **Guarda**: Haz clic en **Guardar y finalizar** para aplicar la configuración.
5. **Habilita CAPTCHA**: Vuelve a **Seguridad > CAPTCHA**, activa **Habilitar CAPTCHA** y guarda los cambios.

## Vista previa de la integración de CAPTCHA {#previewing-captcha-integration}

Tienes dos opciones para obtener una vista previa y probar la integración de CAPTCHA:

1. **Usa tu aplicación**: Ve a las páginas de inicio de sesión, registro o recuperación de contraseña de tu aplicación e intenta realizar las acciones de usuario correspondientes.
2. **Aplicación de demostración**: Ve a **Comenzar** y usa la aplicación de demostración proporcionada para probar la funcionalidad de CAPTCHA.

Algunos proveedores, como [FCaptcha](/security/captcha/fcaptcha), funcionan sin mostrar un desafío. Revisa **Consola > [Registros de auditoría](/developers/audit-logs)** para confirmar que se haya registrado correctamente el evento **Crear verificación CAPTCHA**.

## Proveedores compatibles {#supported-providers}

Actualmente, admitimos:

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
- **[FCaptcha](/security/captcha/fcaptcha)**
