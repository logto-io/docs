---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# CAPTCHA bot protection

CAPTCHA bot protection helps secure your user flows by verifying that users are human, significantly reducing bot attacks. Logto supports leading providers such as Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest, and Friendly Captcha.

:::note
CAPTCHA is currently configured as a tenant-wide on/off toggle; there is no per-flow or per-action scope setting. It runs on sign-in, registration, and password-recovery forms whenever an interaction is started or re-initialized (for example, submitting a password, starting username registration, or sending a verification code from a form). Entering a verification code or clicking **Resend** on the verification-code screen reuses the current interaction without triggering a new challenge.

CAPTCHA does not apply to social sign-in, enterprise SSO, [magic link](/end-user-flows/one-time-token), or [passkey sign-in](/end-user-flows/sign-up-and-sign-in/passkey-sign-in).
:::

:::note
If you use [Bring your UI](/customization/bring-your-ui/), the built-in CAPTCHA integration does not run in your custom frontend. Your custom UI must load the CAPTCHA provider script, execute the challenge, and send the token as `captchaToken` in `PUT /api/experience`.
:::

## Enabling CAPTCHA bot protection {#enabling-captcha-bot-protection}

Follow these steps to activate CAPTCHA for your user flows (identifier sign-in, password sign-in, registration, and password recovery):

1. **Navigate to settings**: Go to **Console > Security > CAPTCHA** and click **Add CAPTCHA**.
2. **Select provider**: Choose your preferred CAPTCHA provider and click **Next**.
3. **Configuration**: Follow the instructions on the left side of the page to configure the selected CAPTCHA provider.
4. **Save**: Click **Save and Done** to apply your settings.
5. **Enable CAPTCHA**: Return to **Security > CAPTCHA**, turn on **Enable CAPTCHA**, and save your changes.

## Previewing CAPTCHA integration {#previewing-captcha-integration}

You have two options to preview and test CAPTCHA integration:

1. **Use your application**: Navigate to your application's sign-in, registration, or password recovery pages and attempt the respective user actions.
2. **Demo app**: Go to **Get started** and use the provided demo application to test CAPTCHA functionality.

Some providers, such as [FCaptcha](/security/captcha/fcaptcha), run without a visible challenge. Check **Console > [Audit logs](/developers/audit-logs)** for a successful **Create CAPTCHA verification** event.

## Supported providers {#supported-providers}

Currently, we support:

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
- **[FCaptcha](/security/captcha/fcaptcha)**
