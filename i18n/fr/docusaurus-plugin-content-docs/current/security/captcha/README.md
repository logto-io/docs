---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# Protection contre les bots par CAPTCHA

La protection contre les bots par CAPTCHA sécurise vos parcours utilisateur en vérifiant que les utilisateurs sont bien des personnes, ce qui réduit considérablement les attaques de bots. Logto prend en charge des fournisseurs de premier plan tels que Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest et Friendly Captcha.

:::note
Le CAPTCHA est actuellement configuré comme un paramètre d’activation / désactivation à l’échelle du tenant ; il n’existe pas de paramètre de portée par parcours ou par action. Il s’exécute sur les formulaires de connexion, d’inscription et de récupération de mot de passe chaque fois qu’une interaction est lancée ou réinitialisée (par exemple, lors de l’envoi d’un mot de passe, du démarrage d’une inscription avec nom d’utilisateur ou de l’envoi d’un code de vérification depuis un formulaire). La saisie d’un code de vérification ou le clic sur **Renvoyer** dans l’écran du code de vérification réutilise l’interaction en cours sans déclencher de nouveau défi.

Le CAPTCHA ne s’applique pas à la connexion sociale, au SSO d’entreprise, aux [liens magiques](/end-user-flows/one-time-token) ni à la [connexion par passkey](/end-user-flows/sign-up-and-sign-in/passkey-sign-in).
:::

:::note
Si vous utilisez [Apportez votre interface utilisateur](/customization/bring-your-ui/), l’intégration CAPTCHA intégrée ne s’exécute pas dans votre frontend personnalisé. Votre interface utilisateur personnalisée doit charger le script du fournisseur CAPTCHA, exécuter le défi et envoyer le jeton sous la forme `captchaToken` dans `PUT /api/experience`.
:::

## Activer la protection contre les bots par CAPTCHA {#enabling-captcha-bot-protection}

Suivez ces étapes pour activer le CAPTCHA dans vos parcours utilisateur (connexion avec identifiant, connexion par mot de passe, inscription et récupération de mot de passe) :

1. **Accéder aux paramètres** : Accédez à **Console > Sécurité > CAPTCHA**, puis cliquez sur **Ajouter un CAPTCHA**.
2. **Sélectionner un fournisseur** : Choisissez votre fournisseur CAPTCHA préféré, puis cliquez sur **Suivant**.
3. **Configuration** : Suivez les instructions sur le côté gauche de la page pour configurer le fournisseur CAPTCHA sélectionné.
4. **Enregistrer** : Cliquez sur **Enregistrer et terminer** pour appliquer vos paramètres.
5. **Activer le CAPTCHA** : Retournez dans **Sécurité > CAPTCHA**, activez **Activer le CAPTCHA**, puis enregistrez vos modifications.

## Prévisualiser l’intégration CAPTCHA {#previewing-captcha-integration}

Vous avez deux possibilités pour prévisualiser et tester l’intégration CAPTCHA :

1. **Utiliser votre application** : Accédez aux pages de connexion, d’inscription ou de récupération de mot de passe de votre application, puis essayez les actions utilisateur correspondantes.
2. **Application de démonstration** : Accédez à **Commencer** et utilisez l’application de démonstration fournie pour tester le fonctionnement du CAPTCHA.

Certains fournisseurs, comme [FCaptcha](/security/captcha/fcaptcha), fonctionnent sans défi visible. Vérifiez dans **Console > [Journaux d’audit](/developers/audit-logs)** qu’un événement **Créer une vérification CAPTCHA** a bien été enregistré.

## Fournisseurs pris en charge {#supported-providers}

Nous prenons actuellement en charge :

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
- **[FCaptcha](/security/captcha/fcaptcha)**
