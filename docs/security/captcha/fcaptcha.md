---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha) is an open-source, self-hosted CAPTCHA provider. Logto's built-in sign-in page requests a fresh token in the background for each protected submission. Users don't need to select a checkbox or solve a puzzle.

## Set up a self-hosted instance {#set-up-a-self-hosted-instance}

Follow the [FCaptcha quickstart](https://docs.webdecoy.com/fcaptcha/quickstart/) to run a dedicated instance for Logto. Before starting the server, run `openssl rand -hex 32` twice to generate two independent secrets. Set the following environment variables on the server. If you use Docker, pass each variable to the container with `-e`.

- `FCAPTCHA_ALLOWED_HOSTNAMES`: The hostname of your Logto sign-in page, such as `auth.example.com`, without the protocol or path. If users sign in on multiple domains, separate the hostnames with commas.
- `FCAPTCHA_SITE_KEYS`: A public site key you choose for Logto, such as `logto`.
- `FCAPTCHA_SECRET`: Use the first secret to sign tokens. Keep it on the FCaptcha server only.
- `FCAPTCHA_VERIFY_SECRET`: Use the second secret to let Logto verify tokens.

Expose the instance at a public HTTPS URL, such as `https://captcha.example.com`, that both the user's browser and the Logto server can reach. Check that `https://captcha.example.com/ready` returns `{"status":"ok"}`.

## Configure Logto {#configure-logto}

Go to **Console > Security > CAPTCHA** and click **Add CAPTCHA**. Select **FCaptcha**, click **Next**, and fill in the following fields:

- **FCaptcha endpoint**: The public base URL, such as `https://captcha.example.com`. If you use a path prefix, include it (for example, `https://example.com/fcaptcha`). Logto appends `/siteverify` automatically. Omit credentials, query parameters, fragments, and wildcards.
- **Site key**: The site key you set in `FCAPTCHA_SITE_KEYS`, such as `logto`.
- **Secret key**: The value of `FCAPTCHA_VERIFY_SECRET`. Never enter the signing key (`FCAPTCHA_SECRET`) here.

Click **Save and Done**.

Alternatively, configure the provider through the Management API with `PUT /api/captcha-provider`:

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

## Enable and test CAPTCHA {#enable-and-test-captcha}

1. Return to **Console > Security > CAPTCHA**, turn on **Enable CAPTCHA**, and save your changes.
2. Open your application's sign-in page in a private browser window and sign in with a password. FCaptcha runs without showing a challenge.
3. In **Console > [Audit logs](/developers/audit-logs)**, find the **Create CAPTCHA verification** event (`Interaction.Create.Captcha`) for that attempt and confirm it succeeded.

If verification fails, check that `FCAPTCHA_ALLOWED_HOSTNAMES` includes the hostname of the sign-in page and that the verification secret matches **Secret key**. The browser contacts `/api/score`, while only the Logto server calls `/siteverify`. If the verifier is unavailable, Logto blocks the submission without retrying.

## Bring your UI {#bring-your-ui}

If you use [Bring your UI](/customization/bring-your-ui/), your custom sign-in page must request the token itself. Import `FCaptcha` as the default export from `@webdecoy/fcaptcha-client` and call `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })` with your **Site key** and **FCaptcha endpoint**.

Call `execute('interaction')` on the returned instance for each submission. If it succeeds, send the returned `token` as `captchaToken` in `PUT /api/experience`. Logto checks that the token's action is `interaction` and its hostname matches the sign-in hostname. Keep both secrets out of your frontend.
