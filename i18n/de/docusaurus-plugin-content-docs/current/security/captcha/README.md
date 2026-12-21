---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# CAPTCHA-Bot-Schutz

Der CAPTCHA-Bot-Schutz trägt dazu bei, deine Nutzerabläufe zu sichern, indem er überprüft, ob es sich bei den Nutzern um Menschen handelt, und so Bot-Angriffe deutlich reduziert. Logto unterstützt führende Anbieter wie Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest und Friendly Captcha.

:::note
CAPTCHA wird derzeit als mandantenweiter Ein-/Aus-Schalter konfiguriert; eine Einstellung für einzelne Abläufe oder Aktionen gibt es nicht. CAPTCHA wird bei Anmelde-, Registrierungs- und Passwortwiederherstellungsformularen immer dann ausgeführt, wenn eine Interaktion gestartet oder neu initialisiert wird (zum Beispiel beim Absenden eines Passworts, beim Start der Registrierung mit einem Benutzernamen oder beim Senden eines Bestätigungscodes über ein Formular). Die Eingabe eines Bestätigungscodes oder ein Klick auf **Erneut senden** auf dem Bildschirm für den Bestätigungscode verwendet die aktuelle Interaktion wieder, ohne eine neue Challenge auszulösen.

CAPTCHA gilt nicht für die Anmeldung über soziale Netzwerke, Enterprise SSO, [Magic Link](/end-user-flows/one-time-token) oder die [Anmeldung mit Passkey](/end-user-flows/sign-up-and-sign-in/passkey-sign-in).
:::

:::note
Wenn du [Bring your UI](/customization/bring-your-ui/) verwendest, wird die integrierte CAPTCHA-Integration nicht in deinem benutzerdefinierten Frontend ausgeführt. Deine benutzerdefinierte UI muss das Skript des CAPTCHA-Anbieters laden, die Challenge ausführen und das Token als `captchaToken` in `PUT /api/experience` senden.
:::

## CAPTCHA-Bot-Schutz aktivieren \{#enabling-captcha-bot-protection}

Führe die folgenden Schritte aus, um CAPTCHA für deine Nutzerabläufe zu aktivieren (Anmeldung mit Identifikator, Anmeldung mit Passwort, Registrierung und Passwortwiederherstellung):

1. **Zu den Einstellungen navigieren**: Gehe zu **Konsole > Sicherheit > Bot-Schutz**.
2. **Anbieter auswählen**: Wähle deinen bevorzugten CAPTCHA-Anbieter aus (z. B. Google reCAPTCHA Enterprise oder Cloudflare Turnstile).
3. **Konfiguration**: Folge den Anweisungen auf der linken Seite, um den ausgewählten CAPTCHA-Anbieter zu konfigurieren.
4. **Speichern**: Klicke auf **Speichern und fertig**, um deine Einstellungen anzuwenden.
5. **(Optional) CAPTCHA aktivieren**: CAPTCHA wird automatisch auf der Sicherheitsseite aktiviert, sobald ein Anbieter konfiguriert ist. Du kannst die Einstellungen jedoch bei Bedarf manuell überprüfen oder anpassen.

## CAPTCHA-Integration in der Vorschau anzeigen \{#previewing-captcha-integration}

Du hast zwei Möglichkeiten, die CAPTCHA-Integration in der Vorschau anzuzeigen und zu testen:

1. **Deine Anwendung verwenden**: Rufe die Anmelde-, Registrierungs- oder Passwortwiederherstellungsseiten deiner Anwendung auf und versuche, die entsprechenden Nutzeraktionen auszuführen.
2. **Demo-App**: Gehe zu **Erste Schritte** und verwende die bereitgestellte Demo-Anwendung, um die CAPTCHA-Funktionalität zu testen.

Vergewissere dich bei beiden Möglichkeiten, dass die CAPTCHA-Challenge wie erwartet angezeigt wird.

## Unterstützte Anbieter \{#supported-providers}

Derzeit unterstützen wir:

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
