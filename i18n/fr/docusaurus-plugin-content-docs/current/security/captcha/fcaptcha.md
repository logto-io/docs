---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha) est un fournisseur de CAPTCHA open source et auto-hébergé. La page de connexion intégrée de Logto demande en arrière-plan un nouveau jeton pour chaque envoi protégé. Les utilisateurs n'ont pas besoin de cocher une case ni de résoudre une énigme.

## Configurer une instance auto-hébergée \{#set-up-a-self-hosted-instance}

Suivez le [guide de démarrage rapide de FCaptcha](https://docs.webdecoy.com/fcaptcha/quickstart/) pour exécuter une instance dédiée à Logto. Avant de démarrer le serveur, exécutez deux fois `openssl rand -hex 32` pour générer deux secrets indépendants. Définissez les variables d'environnement suivantes sur le serveur. Si vous utilisez Docker, transmettez chaque variable au conteneur avec `-e`.

- `FCAPTCHA_ALLOWED_HOSTNAMES` : le nom d'hôte de votre page de connexion Logto, par exemple `auth.example.com`, sans protocole ni chemin. Si les utilisateurs se connectent sur plusieurs domaines, séparez les noms d'hôte par des virgules.
- `FCAPTCHA_SITE_KEYS` : une clé de site publique de votre choix pour Logto, par exemple `logto`.
- `FCAPTCHA_SECRET` : utilisez le premier secret pour signer les jetons. Conservez-le uniquement sur le serveur FCaptcha.
- `FCAPTCHA_VERIFY_SECRET` : utilisez le deuxième secret pour permettre à Logto de vérifier les jetons.

Rendez l'instance accessible à une URL HTTPS publique, telle que `https://captcha.example.com`, à laquelle le navigateur de l'utilisateur et le serveur Logto peuvent accéder. Vérifiez que `https://captcha.example.com/ready` renvoie `{"status":"ok"}`.

## Configurer Logto \{#configure-logto}

Accédez à **Console > Security > CAPTCHA** et cliquez sur **Add CAPTCHA**. Sélectionnez **FCaptcha**, cliquez sur **Next**, puis remplissez les champs suivants :

- **Point de terminaison FCaptcha** : l'URL de base publique, par exemple `https://captcha.example.com`. Si vous utilisez un préfixe de chemin, incluez-le (par exemple, `https://example.com/fcaptcha`). Logto ajoute automatiquement `/siteverify`. N'incluez ni identifiants, ni paramètres de requête, ni fragments, ni caractères génériques.
- **Clé de site** : la clé de site définie dans `FCAPTCHA_SITE_KEYS`, par exemple `logto`.
- **Clé secrète** : la valeur de `FCAPTCHA_VERIFY_SECRET`. N'entrez jamais la clé de signature (`FCAPTCHA_SECRET`) ici.

Cliquez sur **Save and Done**.

Vous pouvez également configurer le fournisseur via la Management API avec `PUT /api/captcha-provider` :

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

## Activer et tester le CAPTCHA \{#enable-and-test-captcha}

1. Retournez dans **Console > Security > CAPTCHA**, activez **Enable CAPTCHA**, puis enregistrez vos modifications.
2. Ouvrez la page de connexion de votre application dans une fenêtre de navigation privée et connectez-vous avec un mot de passe. FCaptcha fonctionne sans afficher de défi.
3. Dans **Console > [Journaux d'audit](/developers/audit-logs)**, trouvez l'événement **Créer une vérification CAPTCHA** (`Interaction.Create.Captcha`) associé à cette tentative et vérifiez qu'il a réussi.

Si la vérification échoue, vérifiez que `FCAPTCHA_ALLOWED_HOSTNAMES` inclut le nom d'hôte de la page de connexion et que le secret de vérification correspond à **Clé secrète**. Le navigateur contacte `/api/score`, tandis que seul le serveur Logto appelle `/siteverify`. Si le service de vérification est indisponible, Logto bloque l'envoi sans réessayer.

## Utiliser votre interface utilisateur \{#bring-your-ui}

Si vous utilisez [Bring your UI](/customization/bring-your-ui/), votre page de connexion personnalisée doit demander elle-même le jeton. Importez `FCaptcha` comme exportation par défaut de `@webdecoy/fcaptcha-client` et appelez `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })` avec votre **Clé de site** et votre **Point de terminaison FCaptcha**.

Appelez `execute('interaction')` sur l'instance renvoyée pour chaque envoi. En cas de réussite, envoyez le `token` renvoyé comme `captchaToken` dans `PUT /api/experience`. Logto vérifie que l'action du jeton est `interaction` et que son nom d'hôte correspond à celui de la page de connexion. Gardez les deux secrets hors de votre frontend.
