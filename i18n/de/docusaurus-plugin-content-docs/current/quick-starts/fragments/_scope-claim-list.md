Hier ist die Liste der unterstützten Berechtigungen (Scopes) und der entsprechenden Ansprüche (claims):

### Standardmäßige OIDC-Berechtigungen (Scopes) {#standard-oidc-scopes}

**`openid`** (standardmäßig)

| Anspruch (Claim) name | Typ      | Beschreibung                               |
| --------------------- | -------- | ------------------------------------------ |
| sub                   | `string` | Der eindeutige Identifikator des Benutzers |

**`profile`** (standardmäßig)

| Anspruch (Claim) name | Typ      | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                |
| --------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name                  | `string` | Der vollständige Name des Benutzers                                                                                                                                                                                                                                                                                                                                                                         |
| username              | `string` | Der Benutzername des Benutzers                                                                                                                                                                                                                                                                                                                                                                              |
| picture               | `string` | URL des Profilbilds des Endbenutzers. Diese URL MUSS auf eine Bilddatei verweisen (zum Beispiel eine PNG-, JPEG- oder GIF-Datei) und nicht auf eine Webseite, die ein Bild enthält. Diese URL SOLLTE ausdrücklich auf ein Profilbild des Endbenutzers verweisen, das sich zur Anzeige bei der Beschreibung des Endbenutzers eignet, und nicht auf ein beliebiges Foto, das der Endbenutzer aufgenommen hat. |
| created_at            | `number` | Zeitpunkt der Erstellung des Endbenutzers. Die Zeit wird als Anzahl der Millisekunden seit der Unix-Epoche (1970-01-01T00:00:00Z) dargestellt.                                                                                                                                                                                                                                                              |
| updated_at            | `number` | Zeitpunkt der letzten Aktualisierung der Informationen des Endbenutzers, als Unix-Zeitstempel. Die Einheit wird im folgenden Hinweis erläutert.                                                                                                                                                                                                                                                             |

Weitere [standardmäßige Ansprüche (claims)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims), darunter `family_name`, `given_name`, `middle_name`, `nickname`, `preferred_username`, `profile`, `website`, `gender`, `birthdate`, `zoneinfo` und `locale`, werden ebenfalls in der Berechtigung (Scope) `profile` enthalten, ohne dass der UserInfo-Endpunkt angefragt werden muss. Im Unterschied zu den oben genannten Ansprüchen (claims) werden diese Ansprüche (claims) nur zurückgegeben, wenn ihre Werte nicht leer sind. Die oben genannten Ansprüche (claims) geben `null` zurück, wenn ihre Werte leer sind.

:::note
Wenn unter <CloudLink to="/tenant-settings/oidc-configs">Console > Tenant settings > OIDC configs</CloudLink> > **OIDC conformance** die Option **Return `updated_at` in seconds** aktiviert ist, gibt Logto `updated_at` als Anzahl der Sekunden seit der Unix-Epoche zurück, wie von OpenID Connect verlangt. Andernfalls gibt Logto `updated_at` in Millisekunden zurück. Der benutzerdefinierte Logto-Anspruch (Claim) `created_at` wird immer in Millisekunden angegeben.
:::

**`email`**

| Anspruch (Claim) name | Typ       | Beschreibung                                     |
| --------------------- | --------- | ------------------------------------------------ |
| email                 | `string`  | Die E-Mail-Adresse des Benutzers                 |
| email_verified        | `boolean` | Gibt an, ob die E-Mail-Adresse verifiziert wurde |

**`phone`**

| Anspruch (Claim) name | Typ       | Beschreibung                                    |
| --------------------- | --------- | ----------------------------------------------- |
| phone_number          | `string`  | Die Telefonnummer des Benutzers                 |
| phone_number_verified | `boolean` | Gibt an, ob die Telefonnummer verifiziert wurde |

**`address`**

Weitere Einzelheiten zum Anspruch (Claim) `address` findest du in [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim).

:::info
Berechtigungen (Scopes), die mit **(default)** gekennzeichnet sind, werden immer vom Logto SDK angefragt. Ansprüche (claims) unter standardmäßigen OIDC-Berechtigungen (Scopes) sind immer im ID-Token enthalten, wenn die entsprechende Berechtigung (Scope) angefragt wird — sie können nicht deaktiviert werden.
:::

### Erweiterte Berechtigungen (Scopes) {#extended-scopes}

Die folgenden Berechtigungen (Scopes) werden von Logto erweitert und geben Ansprüche (claims) über den [UserInfo-Endpunkt](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo) zurück. Diese Ansprüche (claims) können auch so konfiguriert werden, dass sie direkt im ID-Token enthalten sind. Gehe dazu zu <CloudLink to="/customize-jwt">Console > Custom JWT</CloudLink>. Weitere Informationen findest du unter [Benutzerdefiniertes ID-Token](/developers/custom-id-token).

**`custom_data`**

| Anspruch (Claim) name | Typ      | Beschreibung                                | Standardmäßig im ID-Token enthalten |
| --------------------- | -------- | ------------------------------------------- | ----------------------------------- |
| custom_data           | `object` | Die benutzerdefinierten Daten des Benutzers |                                     |

**`identities`**

| Anspruch (Claim) name | Typ      | Beschreibung                                  | Standardmäßig im ID-Token enthalten |
| --------------------- | -------- | --------------------------------------------- | ----------------------------------- |
| identities            | `object` | Die verknüpften Identitäten des Benutzers     |                                     |
| sso_identities        | `array`  | Die verknüpften SSO-Identitäten des Benutzers |                                     |

**`roles`**

| Anspruch (Claim) name | Typ        | Beschreibung             | Standardmäßig im ID-Token enthalten |
| --------------------- | ---------- | ------------------------ | ----------------------------------- |
| roles                 | `string[]` | Die Rollen des Benutzers | ✅                                  |

**`urn:logto:scope:organizations`**

| Anspruch (Claim) name | Typ        | Beschreibung                                              | Standardmäßig im ID-Token enthalten |
| --------------------- | ---------- | --------------------------------------------------------- | ----------------------------------- |
| organizations         | `string[]` | Die IDs der Organisationen, denen der Benutzer angehört   | ✅                                  |
| organization_data     | `object[]` | Die Daten der Organisationen, denen der Benutzer angehört |                                     |

:::note
Diese Organisationsansprüche (claims) können auch über den UserInfo-Endpunkt abgerufen werden, wenn ein [opaker Token](/concepts/opaque-token) verwendet wird. Opake Tokens können jedoch nicht als Organisationstokens für den Zugriff auf organisationsspezifische Ressourcen verwendet werden. Weitere Informationen findest du unter [Opaker Token und Organisationen](/concepts/opaque-token#opaque-token-and-organizations).
:::

**`urn:logto:scope:organization_roles`**

| Anspruch (Claim) name | Typ        | Beschreibung                                                                                    | Standardmäßig im ID-Token enthalten |
| --------------------- | ---------- | ----------------------------------------------------------------------------------------------- | ----------------------------------- |
| organization_roles    | `string[]` | Die Organisationsrollen, denen der Benutzer angehört, im Format `<organization_id>:<role_name>` | ✅                                  |
