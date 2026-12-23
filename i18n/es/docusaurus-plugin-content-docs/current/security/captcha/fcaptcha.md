---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha) es un proveedor de CAPTCHA de código abierto y autoalojado. La página de inicio de sesión integrada de Logto solicita en segundo plano un token nuevo para cada envío protegido. Los usuarios no necesitan marcar una casilla ni resolver un acertijo.

## Configurar una instancia autoalojada {#set-up-a-self-hosted-instance}

Sigue la [guía de inicio rápido de FCaptcha](https://docs.webdecoy.com/fcaptcha/quickstart/) para ejecutar una instancia dedicada a Logto. Antes de iniciar el servidor, ejecuta `openssl rand -hex 32` dos veces para generar dos secretos independientes. Configura las siguientes variables de entorno en el servidor. Si usas Docker, pasa cada variable al contenedor con `-e`.

- `FCAPTCHA_ALLOWED_HOSTNAMES`: El nombre de host de tu página de inicio de sesión de Logto, como `auth.example.com`, sin el protocolo ni la ruta. Si los usuarios inician sesión en varios dominios, separa los nombres de host con comas.
- `FCAPTCHA_SITE_KEYS`: Una clave pública del sitio que elijas para Logto, como `logto`.
- `FCAPTCHA_SECRET`: Usa el primer secreto para firmar tokens. Guárdalo únicamente en el servidor de FCaptcha.
- `FCAPTCHA_VERIFY_SECRET`: Usa el segundo secreto para permitir que Logto verifique los tokens.

Expón la instancia en una URL HTTPS pública, como `https://captcha.example.com`, a la que puedan acceder tanto el navegador del usuario como el servidor de Logto. Comprueba que `https://captcha.example.com/ready` devuelva `{"status":"ok"}`.

## Configurar Logto {#configure-logto}

Ve a **Consola > Seguridad > CAPTCHA** y haz clic en **Añadir CAPTCHA**. Selecciona **FCaptcha**, haz clic en **Siguiente** y completa los siguientes campos:

- **Endpoint de FCaptcha**: La URL base pública, como `https://captcha.example.com`. Si usas un prefijo de ruta, inclúyelo (por ejemplo, `https://example.com/fcaptcha`). Logto añade `/siteverify` automáticamente. Omite las credenciales, los parámetros de consulta, los fragmentos y los comodines.
- **Clave del sitio**: La clave del sitio que configuraste en `FCAPTCHA_SITE_KEYS`, como `logto`.
- **Clave secreta**: El valor de `FCAPTCHA_VERIFY_SECRET`. Nunca introduzcas aquí la clave de firma (`FCAPTCHA_SECRET`).

Haz clic en **Guardar y terminar**.

Como alternativa, configura el proveedor mediante la Management API con `PUT /api/captcha-provider`:

```json
{
  "config": {
    "type": "FCaptcha",
    "endpoint": "https://captcha.example.com",
    "siteKey": "logto",
    "secretKey": "<FCAPTCHA_VERIFY_SECRET>"
  }
}
```

## Habilitar y probar CAPTCHA {#enable-and-test-captcha}

1. Vuelve a **Consola > Seguridad > CAPTCHA**, activa **Habilitar CAPTCHA** y guarda los cambios.
2. Abre la página de inicio de sesión de tu aplicación en una ventana de navegación privada e inicia sesión con una contraseña. FCaptcha funciona sin mostrar ningún desafío.
3. En **Consola > [Registros de auditoría](/developers/audit-logs)**, busca el evento **Crear verificación de CAPTCHA** (`Interaction.Create.Captcha`) correspondiente a ese intento y confirma que se haya completado correctamente.

Si la verificación falla, comprueba que `FCAPTCHA_ALLOWED_HOSTNAMES` incluya el nombre de host de la página de inicio de sesión y que el secreto de verificación coincida con **Clave secreta**. El navegador se comunica con `/api/score`, mientras que solo el servidor de Logto llama a `/siteverify`. Si el verificador no está disponible, Logto bloquea el envío sin volver a intentarlo.

## Usa tu propia interfaz {#bring-your-ui}

Si usas [Trae tu propia interfaz](/customization/bring-your-ui/), tu página de inicio de sesión personalizada debe solicitar el token por sí misma. Importa `FCaptcha` como exportación predeterminada de `@webdecoy/fcaptcha-client` y llama a `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })` con tu **Clave del sitio** y el **Endpoint de FCaptcha**.

Llama a `execute('interaction')` en la instancia devuelta para cada envío. Si se completa correctamente, envía el `token` devuelto como `captchaToken` en `PUT /api/experience`. Logto comprueba que la acción del token sea `interaction` y que su nombre de host coincida con el de la página de inicio de sesión. No incluyas ninguno de los dos secretos en tu frontend.
