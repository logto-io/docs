Voici la liste des portées (Scopes) prises en charge et des revendications (Claims) correspondantes :

### Portées OIDC standard {#standard-oidc-scopes}

**`openid`** (par défaut)

| Nom de revendication (Claim) | Type     | Description                           |
| ---------------------------- | -------- | ------------------------------------- |
| sub                          | `string` | L’identifiant unique de l’utilisateur |

**`profile`** (par défaut)

| Nom de revendication (Claim) | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| name                         | `string` | Le nom complet de l’utilisateur                                                                                                                                                                                                                                                                                                                                                                  |
| username                     | `string` | Le nom d’utilisateur                                                                                                                                                                                                                                                                                                                                                                             |
| picture                      | `string` | URL de la photo de profil de l’utilisateur final. Cette URL DOIT pointer vers un fichier image (par exemple, un fichier image PNG, JPEG ou GIF), et non vers une page Web contenant une image. Notez que cette URL DEVRAIT pointer spécifiquement vers une photo de profil de l’utilisateur final adaptée à sa présentation, plutôt que vers une photo quelconque prise par l’utilisateur final. |
| created_at                   | `number` | Date de création de l’utilisateur final. Elle est représentée par le nombre de millisecondes écoulées depuis l’époque Unix (1970-01-01T00:00:00Z).                                                                                                                                                                                                                                               |
| updated_at                   | `number` | Date de dernière mise à jour des informations de l’utilisateur final, sous forme d’horodatage Unix. Consultez la note ci-dessous pour connaître l’unité.                                                                                                                                                                                                                                         |

D’autres [revendications standard (Claims)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims) comprennent `family_name`, `given_name`, `middle_name`, `nickname`, `preferred_username`, `profile`, `website`, `gender`, `birthdate`, `zoneinfo` et `locale`. Elles seront également incluses dans la portée (Scope) `profile`, sans qu’il soit nécessaire de demander le point de terminaison userinfo. Contrairement aux revendications (Claims) ci-dessus, elles ne seront renvoyées que si leur valeur n’est pas vide, tandis que les revendications (Claims) ci-dessus renverront `null` si leur valeur est vide.

:::note
Lorsque l’option **Return `updated_at` in seconds** est activée dans <CloudLink to="/tenant-settings/oidc-configs">Console > Paramètres du tenant > Configurations OIDC</CloudLink> > **Conformité OIDC**, Logto renvoie `updated_at` en secondes depuis l’époque Unix, comme l’exige OpenID Connect. Sinon, Logto renvoie `updated_at` en millisecondes. La revendication (Claim) personnalisée `created_at` de Logto est toujours exprimée en millisecondes.
:::

**`email`**

| Nom de revendication (Claim) | Type      | Description                                |
| ---------------------------- | --------- | ------------------------------------------ |
| email                        | `string`  | Adresse e-mail de l’utilisateur            |
| email_verified               | `boolean` | Indique si l’adresse e-mail a été vérifiée |

**`phone`**

| Nom de revendication (Claim) | Type      | Description                                     |
| ---------------------------- | --------- | ----------------------------------------------- |
| phone_number                 | `string`  | Numéro de téléphone de l’utilisateur            |
| phone_number_verified        | `boolean` | Indique si le numéro de téléphone a été vérifié |

**`address`**

Consultez [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim) pour en savoir plus sur la revendication (Claim) d’adresse.

:::info
Les portées (Scopes) marquées **(par défaut)** sont toujours demandées par le SDK Logto. Les revendications (Claims) des portées OIDC standard sont toujours incluses dans le jeton d’identifiant (ID token) lorsque la portée correspondante est demandée : elles ne peuvent pas être désactivées.
:::

### Portées étendues {#extended-scopes}

Les portées (Scopes) suivantes sont étendues par Logto et renvoient des revendications (Claims) via le [point de terminaison userinfo](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo). Vous pouvez également configurer l’inclusion directe de ces revendications (Claims) dans le jeton d’identifiant (ID token) à l’aide de <CloudLink to="/customize-jwt">Console > JWT personnalisé</CloudLink>. Consultez [Jeton d’identifiant (ID token) personnalisé](/developers/custom-id-token) pour en savoir plus.

**`custom_data`**

| Nom de revendication (Claim) | Type     | Description                                 | Inclus dans le jeton d’identifiant (ID token) par défaut |
| ---------------------------- | -------- | ------------------------------------------- | -------------------------------------------------------- |
| custom_data                  | `object` | Les données personnalisées de l’utilisateur |                                                          |

**`identities`**

| Nom de revendication (Claim) | Type     | Description                                 | Inclus dans le jeton d’identifiant (ID token) par défaut |
| ---------------------------- | -------- | ------------------------------------------- | -------------------------------------------------------- |
| identities                   | `object` | Les identités associées à l’utilisateur     |                                                          |
| sso_identities               | `array`  | Les identités SSO associées à l’utilisateur |                                                          |

**`roles`**

| Nom de revendication (Claim) | Type       | Description                | Inclus dans le jeton d’identifiant (ID token) par défaut |
| ---------------------------- | ---------- | -------------------------- | -------------------------------------------------------- |
| roles                        | `string[]` | Les rôles de l’utilisateur | ✅                                                       |

**`urn:logto:scope:organizations`**

| Nom de revendication (Claim) | Type       | Description                                         | Inclus dans le jeton d’identifiant (ID token) par défaut |
| ---------------------------- | ---------- | --------------------------------------------------- | -------------------------------------------------------- |
| organizations                | `string[]` | Les identifiants des organisations de l’utilisateur | ✅                                                       |
| organization_data            | `object[]` | Les données des organisations de l’utilisateur      |                                                          |

:::note
Ces revendications (Claims) d’organisation peuvent également être récupérées via le point de terminaison userinfo avec un [jeton opaque (Opaque token)](/concepts/opaque-token). Toutefois, les jetons opaques (Opaque tokens) ne peuvent pas être utilisés comme jetons d’organisation pour accéder aux ressources propres à une organisation. Consultez [Jeton opaque (Opaque token) et organisations](/concepts/opaque-token#opaque-token-and-organizations) pour en savoir plus.
:::

**`urn:logto:scope:organization_roles`**

| Nom de revendication (Claim) | Type       | Description                                                                          | Inclus dans le jeton d’identifiant (ID token) par défaut |
| ---------------------------- | ---------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| organization_roles           | `string[]` | Les rôles d’organisation de l’utilisateur, au format `<organization_id>:<role_name>` | ✅                                                       |
