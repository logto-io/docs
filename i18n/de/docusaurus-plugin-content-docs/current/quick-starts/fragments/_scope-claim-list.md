Hier ist die Liste der unterstützten Berechtigungen (Scopes) und der zugehörigen Ansprüche (Claims):

### Standard-OIDC-Berechtigungen (Scopes) {#standard-oidc-scopes}

**`openid`** (Standard)

| Anspruchsname (Claim name) | Typ      | Beschreibung                               |
| -------------------------- | -------- | ------------------------------------------ |
| sub                        | `string` | Der eindeutige Identifikator des Benutzers |

**`profile`** (Standard)

| Anspruchsname (Claim name) | Typ      | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name                       | `string` | Der vollständige Name des Benutzers                                                                                                                                                                                                                                                                                                                                                                                   |
| username                   | `string` | Der Benutzername des Benutzers                                                                                                                                                                                                                                                                                                                                                                                        |
| picture                    | `string` | URL des Profilbilds des Endbenutzers. Diese URL MUSS auf eine Bilddatei verweisen (zum Beispiel eine PNG-, JPEG- oder GIF-Datei) und nicht auf eine Webseite, die ein Bild enthält. Beachte, dass diese URL speziell auf ein Profilfoto des Endbenutzers verweisen SOLLTE, das sich zur Anzeige bei der Beschreibung des Endbenutzers eignet, und nicht auf ein beliebiges Foto, das der Endbenutzer aufgenommen hat. |
| created_at                 | `number` | Zeitpunkt, zu dem der Endbenutzer erstellt wurde. Der Zeitpunkt wird als Anzahl der Millisekunden seit der Unix-Epoche (1970-01-01T00:00:00Z) dargestellt.                                                                                                                                                                                                                                                            |
| updated_at                 | `number` | Zeitpunkt, zu dem die Informationen des Endbenutzers zuletzt aktualisiert wurden, als Unix-Zeitstempel. Die Einheit findest du in der folgenden Anmerkung.                                                                                                                                                                                                                                                            |

Weitere [standardmäßige Ansprüche (Claims)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims) wie `family_name`, `given_name`, `middle_name`, `nickname`, `preferred_username`, `profile`, `website`, `gender`, `birthdate`, `zoneinfo` und `locale` sind ebenfalls in der Berechtigung (Scope) `profile` enthalten, ohne dass der Userinfo-Endpunkt angefragt werden muss. Im Unterschied zu den obigen Ansprüchen (Claims) werden diese Ansprüche (Claims) nur zurückgegeben, wenn ihre Werte nicht leer sind. Die obigen Ansprüche (Claims) geben dagegen `null` zurück, wenn ihre Werte leer sind.

:::note
Wenn **`updated_at` in Sekunden zurückgeben** unter <CloudLink to="/tenant-settings/oidc-configs">Konsole > Mandanteneinstellungen > OIDC-Konfigurationen</CloudLink> > **OIDC-Konformität** aktiviert ist, gibt Logto `updated_at` in Sekunden seit der Unix-Epoche zurück, wie von OpenID Connect verlangt. Andernfalls gibt Logto `updated_at` in Millisekunden zurück. Der benutzerdefinierte Logto-Anspruch (Claim) `created_at` wird immer in Millisekunden angegeben.
:::

**`email`**

| Anspruchsname (Claim name) | Typ       | Beschreibung                                     |
| -------------------------- | --------- | ------------------------------------------------ |
| email                      | `string`  | Die E-Mail-Adresse des Benutzers                 |
| email_verified             | `boolean` | Gibt an, ob die E-Mail-Adresse verifiziert wurde |

**`phone`**

| Anspruchsname (Claim name) | Typ       | Beschreibung                                    |
| -------------------------- | --------- | ----------------------------------------------- |
| phone_number               | `string`  | Die Telefonnummer des Benutzers                 |
| phone_number_verified      | `boolean` | Gibt an, ob die Telefonnummer verifiziert wurde |

**`address`**

Details zum Adressanspruch (Claim) findest du in [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim).

:::info
Berechtigungen (Scopes), die mit **(Standard)** gekennzeichnet sind, werden immer vom Logto SDK angefragt. Ansprüche (Claims) unter standardmäßigen OIDC-Berechtigungen (Scopes) sind immer im ID-Token (ID token) enthalten, wenn die entsprechende Berechtigung (Scope) angefragt wird. Sie können nicht deaktiviert werden.
:::

### Erweiterte Berechtigungen (Scopes) {#extended-scopes}

Die folgenden Berechtigungen (Scopes) wurden von Logto erweitert und geben Ansprüche (Claims) über den [Userinfo-Endpunkt](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo) zurück. Diese Ansprüche (Claims) können auch so konfiguriert werden, dass sie direkt im ID-Token (ID token) enthalten sind: <CloudLink to="/customize-jwt">Konsole > Benutzerdefiniertes JWT</CloudLink>. Weitere Informationen findest du unter [Benutzerdefiniertes ID-Token](/developers/custom-id-token).

**`custom_data`**

| Anspruchsname (Claim name) | Typ      | Beschreibung                                | Standardmäßig im ID-Token (ID token) enthalten |
| -------------------------- | -------- | ------------------------------------------- | ---------------------------------------------- |
| custom_data                | `object` | Die benutzerdefinierten Daten des Benutzers |                                                |

**`identities`**

| Anspruchsname (Claim name) | Typ      | Beschreibung                                  | Standardmäßig im ID-Token (ID token) enthalten |
| -------------------------- | -------- | --------------------------------------------- | ---------------------------------------------- |
| identities                 | `object` | Die verknüpften Identitäten des Benutzers     |                                                |
| sso_identities             | `array`  | Die verknüpften SSO-Identitäten des Benutzers |                                                |

**`roles`**

| Anspruchsname (Claim name) | Typ        | Beschreibung             | Standardmäßig im ID-Token (ID token) enthalten |
| -------------------------- | ---------- | ------------------------ | ---------------------------------------------- |
| roles                      | `string[]` | Die Rollen des Benutzers | ✅                                             |

**`urn:logto:scope:organizations`**

| Anspruchsname (Claim name) | Typ        | Beschreibung                                              | Standardmäßig im ID-Token (ID token) enthalten |
| -------------------------- | ---------- | --------------------------------------------------------- | ---------------------------------------------- |
| organizations              | `string[]` | Die IDs der Organisationen, denen der Benutzer angehört   | ✅                                             |
| organization_data          | `object[]` | Die Daten der Organisationen, denen der Benutzer angehört |                                                |

:::note
Diese Organisationsansprüche (Claims) können auch über den Userinfo-Endpunkt abgerufen werden, wenn ein [opaker Token (Opaque token)](/concepts/opaque-token) verwendet wird. Opake Tokens können jedoch nicht als Organisationstokens verwendet werden, um auf organisationsspezifische Ressourcen zuzugreifen. Weitere Informationen findest du unter [Opaker Token und Organisationen](/concepts/opaque-token#opaque-token-and-organizations).
:::

**`urn:logto:scope:organization_roles`**

| Anspruchsname (Claim name) | Typ        | Beschreibung                                                                    | Standardmäßig im ID-Token (ID token) enthalten |
| -------------------------- | ---------- | ------------------------------------------------------------------------------- | ---------------------------------------------- |
| organization_roles         | `string[]` | Die Organisationsrollen des Benutzers im Format `<organization_id>:<role_name>` | ✅                                             |
