---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# CAPTCHA-Botschutz

Der CAPTCHA-Botschutz sichert deine Nutzerabläufe, indem er überprüft, ob Nutzer Menschen sind, und reduziert so Bot-Angriffe erheblich. Logto unterstützt führende Anbieter wie Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest und Friendly Captcha.

:::note
CAPTCHA wird derzeit mandantenweit über einen Ein- und Ausschalter konfiguriert; eine Einstellung für einzelne Abläufe oder Aktionen gibt es nicht. CAPTCHA wird bei Anmelde-, Registrierungs- und Passwortwiederherstellungsformularen ausgeführt, sobald eine Interaktion gestartet oder neu initialisiert wird (zum Beispiel beim Absenden eines Passworts, beim Starten einer Registrierung mit Benutzernamen oder beim Senden eines Bestätigungscodes über ein Formular). Die Eingabe eines Bestätigungscodes oder ein Klick auf **Erneut senden** auf dem Bestätigungscode-Bildschirm verwendet die aktuelle Interaktion wieder, ohne eine neue Challenge auszulösen.

CAPTCHA gilt nicht für die Anmeldung über soziale Anbieter, Enterprise SSO, [Magic Link](/end-user-flows/one-time-token) oder die [Anmeldung mit Passkey](/end-user-flows/sign-up-and-sign-in/passkey-sign-in).
:::

:::note
Wenn du [Bring your UI](/customization/bring-your-ui/) verwendest, wird die integrierte CAPTCHA-Integration in deinem benutzerdefinierten Frontend nicht ausgeführt. Deine benutzerdefinierte UI muss das Skript des CAPTCHA-Anbieters laden, die Challenge ausführen und das Token als `captchaToken` in `PUT /api/experience` senden.
:::

## CAPTCHA-Botschutz aktivieren {#enabling-captcha-bot-protection}

Führe diese Schritte aus, um CAPTCHA für deine Nutzerabläufe zu aktivieren (Anmeldung mit Kennung, Passwortanmeldung, Registrierung und Passwortwiederherstellung):

1. **Zu den Einstellungen navigieren**: Gehe zu **Konsole > Sicherheit > CAPTCHA** und klicke auf **CAPTCHA hinzufügen**.
2. **Anbieter auswählen**: Wähle deinen bevorzugten CAPTCHA-Anbieter aus und klicke auf **Weiter**.
3. **Konfiguration**: Folge den Anweisungen auf der linken Seite, um den ausgewählten CAPTCHA-Anbieter zu konfigurieren.
4. **Speichern**: Klicke auf **Speichern und fertig**, um deine Einstellungen zu übernehmen.
5. **CAPTCHA aktivieren**: Kehre zu **Sicherheit > CAPTCHA** zurück, aktiviere **CAPTCHA aktivieren** und speichere deine Änderungen.

## CAPTCHA-Integration in der Vorschau anzeigen {#previewing-captcha-integration}

Du hast zwei Möglichkeiten, die CAPTCHA-Integration in der Vorschau anzuzeigen und zu testen:

1. **Deine Anwendung verwenden**: Rufe die Anmelde-, Registrierungs- oder Passwortwiederherstellungsseiten deiner Anwendung auf und probiere die entsprechenden Nutzeraktionen aus.
2. **Demo-App**: Gehe zu **Loslegen** und verwende die bereitgestellte Demo-Anwendung, um die CAPTCHA-Funktionalität zu testen.

Einige Anbieter, wie [FCaptcha](/security/captcha/fcaptcha), funktionieren ohne sichtbare Challenge. Prüfe unter **Konsole > [Prüfprotokolle](/developers/audit-logs)**, ob das Ereignis **CAPTCHA-Verifizierung erstellen** erfolgreich war.

## Unterstützte Anbieter {#supported-providers}

Derzeit unterstützen wir:

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
- **[FCaptcha](/security/captcha/fcaptcha)**
