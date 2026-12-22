---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# Protección contra bots con CAPTCHA

La protección contra bots con CAPTCHA ayuda a proteger los flujos de usuario al verificar que los usuarios sean humanos, lo que reduce significativamente los ataques de bots. Logto admite proveedores líderes como Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest y Friendly Captcha.

:::note
Actualmente, CAPTCHA se configura como una opción general para todo el tenant que se puede activar o desactivar; no hay una configuración de alcance por flujo o acción. Se ejecuta en los formularios de inicio de sesión, registro y recuperación de contraseña cada vez que se inicia o se reinicializa una interacción (por ejemplo, al enviar una contraseña, iniciar el registro con nombre de usuario o enviar un código de verificación desde un formulario). Introducir un código de verificación o hacer clic en **Reenviar** en la pantalla del código de verificación reutiliza la interacción actual sin activar un nuevo desafío.

CAPTCHA no se aplica al inicio de sesión social, al SSO empresarial, al [enlace mágico](/end-user-flows/one-time-token) ni al [inicio de sesión con passkey](/end-user-flows/sign-up-and-sign-in/passkey-sign-in).
:::

:::note
Si usas [Bring your UI](/customization/bring-your-ui/), la integración de CAPTCHA integrada no se ejecuta en tu interfaz personalizada. Tu interfaz personalizada debe cargar el script del proveedor de CAPTCHA, ejecutar el desafío y enviar el token como `captchaToken` en `PUT /api/experience`.
:::

## Habilitar la protección contra bots con CAPTCHA {#enabling-captcha-bot-protection}

Sigue estos pasos para activar CAPTCHA en tus flujos de usuario (inicio de sesión con identificador, inicio de sesión con contraseña, registro y recuperación de contraseña):

1. **Ir a la configuración**: Ve a **Console > Security > Bot protection**.
2. **Seleccionar proveedor**: Elige tu proveedor de CAPTCHA preferido (por ejemplo, Google reCAPTCHA Enterprise o Cloudflare Turnstile).
3. **Configuración**: Sigue las instrucciones en el lado izquierdo de la página para configurar el proveedor de CAPTCHA seleccionado.
4. **Guardar**: Haz clic en **Save and done** para aplicar la configuración.
5. **(Opcional) Habilitar CAPTCHA**: CAPTCHA se habilitará automáticamente en la página de seguridad una vez que se configure un proveedor. Sin embargo, puedes verificar o ajustar manualmente la configuración según sea necesario.

## Vista previa de la integración de CAPTCHA {#previewing-captcha-integration}

Tienes dos opciones para obtener una vista previa y probar la integración de CAPTCHA:

1. **Usar tu aplicación**: Ve a las páginas de inicio de sesión, registro o recuperación de contraseña de tu aplicación y prueba las acciones de usuario correspondientes.
2. **Aplicación de demostración**: Ve a **Get started** y usa la aplicación de demostración proporcionada para probar la funcionalidad de CAPTCHA.

Asegúrate de que el desafío de CAPTCHA aparezca como se espera en cualquiera de las opciones.

## Proveedores compatibles {#supported-providers}

Actualmente, admitimos:

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
