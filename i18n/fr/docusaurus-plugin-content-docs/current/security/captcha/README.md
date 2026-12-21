---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# Protection contre les bots par CAPTCHA

La protection contre les bots par CAPTCHA contribue à sécuriser vos parcours utilisateur en vérifiant que les utilisateurs sont humains, ce qui réduit considérablement les attaques de bots. Logto prend en charge des fournisseurs de premier plan tels que Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest et Friendly Captcha.

:::note
Le CAPTCHA est actuellement configuré comme un interrupteur global pour le tenant, activé ou désactivé ; il n’existe pas de paramètre de portée par parcours ou par action. Il s’exécute sur les formulaires de connexion, d’inscription et de récupération de mot de passe chaque fois qu’une interaction est lancée ou réinitialisée (par exemple, lors de l’envoi d’un mot de passe, du lancement d’une inscription avec un nom d’utilisateur ou de l’envoi d’un code de vérification depuis un formulaire). Saisir un code de vérification ou cliquer sur **Renvoyer** sur l’écran du code de vérification réutilise l’interaction en cours sans déclencher de nouveau défi.

Le CAPTCHA ne s’applique pas à la connexion sociale, au SSO d’entreprise (Enterprise SSO), aux [liens magiques](/end-user-flows/one-time-token) ni à la [connexion par passkey](/end-user-flows/sign-up-and-sign-in/passkey-sign-in).
:::

:::note
Si vous utilisez [Apportez votre interface utilisateur](/customization/bring-your-ui/), l’intégration CAPTCHA intégrée ne s’exécute pas dans votre interface frontend personnalisée. Votre interface personnalisée doit charger le script du fournisseur CAPTCHA, exécuter le défi et envoyer le jeton sous la forme `captchaToken` dans `PUT /api/experience`.
:::

## Activer la protection contre les bots par CAPTCHA {#enabling-captcha-bot-protection}

Suivez ces étapes pour activer le CAPTCHA dans vos parcours utilisateur (connexion avec identifiant, connexion avec mot de passe, inscription et récupération de mot de passe) :

1. **Accéder aux paramètres** : Allez dans **Console > Sécurité > Protection contre les bots**.
2. **Sélectionner un fournisseur** : Choisissez votre fournisseur CAPTCHA préféré (par exemple, Google reCAPTCHA Enterprise ou Cloudflare Turnstile).
3. **Configuration** : Suivez les instructions à gauche de la page pour configurer le fournisseur CAPTCHA sélectionné.
4. **Enregistrer** : Cliquez sur **Enregistrer et terminer** pour appliquer vos paramètres.
5. **(Facultatif) Activer le CAPTCHA** : Le CAPTCHA est automatiquement activé sur la page de sécurité une fois qu’un fournisseur est configuré. Vous pouvez toutefois vérifier ou ajuster les paramètres manuellement si nécessaire.

## Prévisualiser l’intégration CAPTCHA {#previewing-captcha-integration}

Vous disposez de deux options pour prévisualiser et tester l’intégration CAPTCHA :

1. **Utiliser votre application** : Accédez aux pages de connexion, d’inscription ou de récupération de mot de passe de votre application et essayez les actions utilisateur correspondantes.
2. **Application de démonstration** : Allez dans **Commencer** et utilisez l’application de démonstration fournie pour tester le fonctionnement du CAPTCHA.

Vérifiez que le défi CAPTCHA s’affiche comme prévu dans l’une ou l’autre option.

## Fournisseurs pris en charge {#supported-providers}

Nous prenons actuellement en charge :

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
