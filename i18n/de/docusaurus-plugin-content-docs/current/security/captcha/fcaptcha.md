---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha) ist ein quelloffener, selbst gehosteter CAPTCHA-Anbieter. Die integrierte Anmeldeseite von Logto fordert im Hintergrund für jede geschützte Übermittlung ein neues Token an. Benutzer müssen weder ein Kästchen auswählen noch ein Rätsel lösen.

## Eine selbst gehostete Instanz einrichten \{#set-up-a-self-hosted-instance}

Folge der [FCaptcha-Schnellstartanleitung](https://docs.webdecoy.com/fcaptcha/quickstart/), um eine dedizierte Instanz für Logto auszuführen. Führe vor dem Starten des Servers zweimal `openssl rand -hex 32` aus, um zwei unabhängige Geheimnisse zu generieren. Lege die folgenden Umgebungsvariablen auf dem Server fest. Wenn du Docker verwendest, übergib jede Variable mit `-e` an den Container.

- `FCAPTCHA_ALLOWED_HOSTNAMES`: Der Hostname deiner Logto-Anmeldeseite, zum Beispiel `auth.example.com`, ohne Protokoll oder Pfad. Wenn sich Benutzer über mehrere Domains anmelden, trenne die Hostnamen durch Kommas.
- `FCAPTCHA_SITE_KEYS`: Ein öffentlicher Site Key, den du für Logto auswählst, zum Beispiel `logto`.
- `FCAPTCHA_SECRET`: Verwende das erste Geheimnis, um Tokens zu signieren. Bewahre es ausschließlich auf dem FCaptcha-Server auf.
- `FCAPTCHA_VERIFY_SECRET`: Verwende das zweite Geheimnis, damit Logto Tokens verifizieren kann.

Stelle die Instanz unter einer öffentlich zugänglichen HTTPS-URL bereit, zum Beispiel `https://captcha.example.com`, die sowohl der Browser des Benutzers als auch der Logto-Server erreichen können. Vergewissere dich, dass `https://captcha.example.com/ready` `{"status":"ok"}` zurückgibt.

## Logto konfigurieren \{#configure-logto}

Gehe zu **Console > Security > CAPTCHA** und klicke auf **Add CAPTCHA**. Wähle **FCaptcha** aus, klicke auf **Next** und fülle die folgenden Felder aus:

- **FCaptcha endpoint**: Die öffentliche Basis-URL, zum Beispiel `https://captcha.example.com`. Wenn du ein Pfadpräfix verwendest, füge es hinzu (zum Beispiel `https://example.com/fcaptcha`). Logto hängt automatisch `/siteverify` an. Lass Zugangsdaten, Abfrageparameter, Fragmente und Platzhalter weg.
- **Site key**: Der Site Key, den du in `FCAPTCHA_SITE_KEYS` festgelegt hast, zum Beispiel `logto`.
- **Secret key**: Der Wert von `FCAPTCHA_VERIFY_SECRET`. Gib hier niemals den Signierschlüssel (`FCAPTCHA_SECRET`) ein.

Klicke auf **Save and Done**.

Alternativ kannst du den Anbieter über die Management API mit `PUT /api/captcha-provider` konfigurieren:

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

## CAPTCHA aktivieren und testen \{#enable-and-test-captcha}

1. Gehe zurück zu **Console > Security > CAPTCHA**, aktiviere **Enable CAPTCHA** und speichere deine Änderungen.
2. Öffne die Anmeldeseite deiner Anwendung in einem privaten Browserfenster und melde dich mit einem Passwort an. FCaptcha läuft, ohne eine Herausforderung anzuzeigen.
3. Suche unter **Console > [Audit logs](/developers/audit-logs)** nach dem Ereignis **Create CAPTCHA verification** (`Interaction.Create.Captcha`) für diesen Versuch und bestätige, dass es erfolgreich war.

Wenn die Verifizierung fehlschlägt, überprüfe, ob `FCAPTCHA_ALLOWED_HOSTNAMES` den Hostnamen der Anmeldeseite enthält und ob das Verifizierungsgeheimnis mit **Secret key** übereinstimmt. Der Browser kontaktiert `/api/score`, während nur der Logto-Server `/siteverify` aufruft. Wenn der Verifizierungsdienst nicht verfügbar ist, blockiert Logto die Übermittlung, ohne es erneut zu versuchen.

## Bring your UI \{#bring-your-ui}

Wenn du [Bring your UI](/customization/bring-your-ui/) verwendest, muss deine benutzerdefinierte Anmeldeseite das Token selbst anfordern. Importiere `FCaptcha` als Standardexport aus `@webdecoy/fcaptcha-client` und rufe `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })` mit deinem **Site key** und **FCaptcha endpoint** auf.

Rufe für jede Übermittlung `execute('interaction')` auf der zurückgegebenen Instanz auf. Wenn der Aufruf erfolgreich ist, sende das zurückgegebene `token` als `captchaToken` in `PUT /api/experience`. Logto prüft, ob die Aktion des Tokens `interaction` ist und sein Hostname mit dem Hostnamen der Anmeldeseite übereinstimmt. Halte beide Geheimnisse aus deinem Frontend heraus.
