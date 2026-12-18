Voici la liste des portées (Scopes) prises en charge et des revendications (claims) correspondantes :

### Portées (Scopes) OIDC standard {#standard-oidc-scopes}

**`openid`** (par défaut)

| Nom de la revendication (Claim) | Type     | Description                           |
| ------------------------------- | -------- | ------------------------------------- |
| sub                             | `string` | L’identifiant unique de l’utilisateur |

**`profile`** (par défaut)

| Nom de la revendication (Claim) | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name                            | `string` | Le nom complet de l’utilisateur                                                                                                                                                                                                                                                                                                                                                                       |
| username                        | `string` | Le nom d’utilisateur                                                                                                                                                                                                                                                                                                                                                                                  |
| picture                         | `string` | URL de la photo de profil de l’utilisateur final. Cette URL DOIT pointer vers un fichier image (par exemple, un fichier image PNG, JPEG ou GIF), et non vers une page Web contenant une image. Notez que cette URL DEVRAIT pointer spécifiquement vers une photo de profil de l’utilisateur final qui convient pour le présenter, plutôt que vers une photo quelconque prise par l’utilisateur final. |
| created_at                      | `number` | Heure de création de l’utilisateur final. Elle est représentée par le nombre de millisecondes écoulées depuis l’époque Unix (1970-01-01T00:00:00Z).                                                                                                                                                                                                                                                   |
| updated_at                      | `number` | Heure de la dernière mise à jour des informations de l’utilisateur final, sous forme d’horodatage Unix. Consultez la remarque ci-dessous pour connaître l’unité.                                                                                                                                                                                                                                      |

D’autres [revendications standard (claims)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims), notamment `family_name`, `given_name`, `middle_name`, `nickname`, `preferred_username`, `profile`, `website`, `gender`, `birthdate`, `zoneinfo` et `locale`, sont également incluses dans la portée `profile` sans qu’il soit nécessaire d’interroger le point de terminaison userinfo. Contrairement aux revendications ci-dessus, elles ne sont renvoyées que si leur valeur n’est pas vide, tandis que les revendications ci-dessus renvoient `null` si leur valeur est vide.

:::note
Lorsque l’option **Renvoyer `updated_at` en secondes** est activée sous <CloudLink to="/tenant-settings/oidc-configs">Console > Paramètres du tenant > Configurations OIDC</CloudLink> > **Conformité OIDC**, Logto renvoie `updated_at` en secondes depuis l’époque Unix, comme l’exige OpenID Connect. Sinon, Logto renvoie `updated_at` en millisecondes. La revendication personnalisée Logto `created_at` est toujours exprimée en millisecondes.
:::

**`email`**

| Nom de la revendication (Claim) | Type      | Description                                |
| ------------------------------- | --------- | ------------------------------------------ |
| email                           | `string`  | L’adresse e-mail de l’utilisateur          |
| email_verified                  | `boolean` | Indique si l’adresse e-mail a été vérifiée |

**`phone`**

| Nom de la revendication (Claim) | Type      | Description                                     |
| ------------------------------- | --------- | ----------------------------------------------- |
| phone_number                    | `string`  | Le numéro de téléphone de l’utilisateur         |
| phone_number_verified           | `boolean` | Indique si le numéro de téléphone a été vérifié |

**`address`**

Pour en savoir plus sur la revendication d’adresse, consultez [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim).

:::info
Les portées marquées **(par défaut)** sont toujours demandées par le SDK Logto. Les revendications incluses dans les portées OIDC standard sont toujours présentes dans le jeton d’identifiant (ID token) lorsque la portée correspondante est demandée : elles ne peuvent pas être désactivées.
:::

### Portées étendues {#extended-scopes}

Les portées suivantes sont étendues par Logto et renvoient des revendications via le [point de terminaison userinfo](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo). Ces revendications peuvent également être configurées pour être incluses directement dans le jeton d’identifiant (ID token) via <CloudLink to="/customize-jwt">Console > JWT personnalisé</CloudLink>. Consultez [Jeton d’identifiant personnalisé](/developers/custom-id-token) pour en savoir plus.

**`custom_data`**

| Nom de la revendication (Claim) | Type     | Description                                 | Incluse dans le jeton d’identifiant par défaut |
| ------------------------------- | -------- | ------------------------------------------- | ---------------------------------------------- |
| custom_data                     | `object` | Les données personnalisées de l’utilisateur |                                                |

**`identities`**

| Nom de la revendication (Claim) | Type     | Description                                 | Incluse dans le jeton d’identifiant par défaut |
| ------------------------------- | -------- | ------------------------------------------- | ---------------------------------------------- |
| identities                      | `object` | Les identités associées à l’utilisateur     |                                                |
| sso_identities                  | `array`  | Les identités SSO associées à l’utilisateur |                                                |

**`roles`**

| Nom de la revendication (Claim) | Type       | Description                | Incluse dans le jeton d’identifiant par défaut |
| ------------------------------- | ---------- | -------------------------- | ---------------------------------------------- |
| roles                           | `string[]` | Les rôles de l’utilisateur | ✅                                             |

**`urn:logto:scope:organizations`**

| Nom de la revendication (Claim) | Type       | Description                                                            | Incluse dans le jeton d’identifiant par défaut |
| ------------------------------- | ---------- | ---------------------------------------------------------------------- | ---------------------------------------------- |
| organizations                   | `string[]` | Les identifiants des organisations auxquelles l’utilisateur appartient | ✅                                             |
| organization_data               | `object[]` | Les données des organisations auxquelles l’utilisateur appartient      |                                                |

:::note
Ces revendications d’organisation peuvent également être récupérées via le point de terminaison userinfo avec un [jeton opaque (Opaque token)](/concepts/opaque-token). Cependant, les jetons opaques ne peuvent pas être utilisés comme jetons d’organisation pour accéder aux ressources propres à une organisation. Consultez [Jeton opaque et organisations](/concepts/opaque-token#opaque-token-and-organizations) pour en savoir plus.
:::

**`urn:logto:scope:organization_roles`**

| Nom de la revendication (Claim) | Type       | Description                                                                                           | Incluse dans le jeton d’identifiant par défaut |
| ------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| organization_roles              | `string[]` | Les rôles d’organisation auxquels l’utilisateur appartient, au format `<organization_id>:<role_name>` | ✅                                             |
