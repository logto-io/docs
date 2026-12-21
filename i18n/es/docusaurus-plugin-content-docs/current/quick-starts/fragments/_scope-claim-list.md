Aquí tienes la lista de alcances (Scopes) admitidos y los reclamos (Claims) correspondientes:

### Alcances estándar de OIDC {#standard-oidc-scopes}

**`openid`** (predeterminado)

| Nombre del reclamo (Claim) | Tipo     | Descripción                        |
| -------------------------- | -------- | ---------------------------------- |
| sub                        | `string` | El identificador único del usuario |

**`profile`** (predeterminado)

| Nombre del reclamo (Claim) | Tipo     | Descripción                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name                       | `string` | El nombre completo del usuario                                                                                                                                                                                                                                                                                                                                                                                   |
| username                   | `string` | El nombre de usuario del usuario                                                                                                                                                                                                                                                                                                                                                                                 |
| picture                    | `string` | URL de la imagen de perfil del usuario final. Esta URL DEBE hacer referencia a un archivo de imagen (por ejemplo, un archivo de imagen PNG, JPEG o GIF), y no a una página web que contenga una imagen. Ten en cuenta que esta URL DEBERÍA hacer referencia específicamente a una foto de perfil del usuario final adecuada para mostrar al describirlo, y no a una foto cualquiera tomada por el usuario final. |
| created_at                 | `number` | Fecha y hora de creación del usuario final. Se representa como el número de milisegundos transcurridos desde la época Unix (1970-01-01T00:00:00Z).                                                                                                                                                                                                                                                               |
| updated_at                 | `number` | Fecha y hora de la última actualización de la información del usuario final, como marca de tiempo Unix. Consulta la nota siguiente para ver la unidad.                                                                                                                                                                                                                                                           |

Otros [reclamos estándar (Claims)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims), como `family_name`, `given_name`, `middle_name`, `nickname`, `preferred_username`, `profile`, `website`, `gender`, `birthdate`, `zoneinfo` y `locale`, también se incluirán en el alcance `profile` sin necesidad de solicitar el endpoint de userinfo. A diferencia de los reclamos (Claims) anteriores, estos solo se devolverán cuando sus valores no estén vacíos, mientras que los reclamos (Claims) anteriores devolverán `null` si sus valores están vacíos.

:::note
Cuando la opción **Return `updated_at` in seconds** está activada en <CloudLink to="/tenant-settings/oidc-configs">Console > Tenant settings > OIDC configs</CloudLink> > **OIDC conformance**, Logto devuelve `updated_at` en segundos desde la época Unix, como requiere OpenID Connect. De lo contrario, Logto devuelve `updated_at` en milisegundos. El reclamo (Claim) personalizado `created_at` de Logto siempre se expresa en milisegundos.
:::

**`email`**

| Nombre del reclamo (Claim) | Tipo      | Descripción                                            |
| -------------------------- | --------- | ------------------------------------------------------ |
| email                      | `string`  | La dirección de correo electrónico del usuario         |
| email_verified             | `boolean` | Si se ha verificado la dirección de correo electrónico |

**`phone`**

| Nombre del reclamo (Claim) | Tipo      | Descripción                               |
| -------------------------- | --------- | ----------------------------------------- |
| phone_number               | `string`  | El número de teléfono del usuario         |
| phone_number_verified      | `boolean` | Si se ha verificado el número de teléfono |

**`address`**

Consulta [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim) para obtener más detalles sobre el reclamo (Claim) de dirección.

:::info
Los alcances (Scopes) marcados con **(default)** siempre los solicita el SDK de Logto. Los reclamos (Claims) de los alcances estándar de OIDC siempre se incluyen en el Token de ID (ID token) cuando se solicita el alcance (Scope) correspondiente; no se pueden desactivar.
:::

### Alcances extendidos {#extended-scopes}

Logto amplía los siguientes alcances (Scopes), que devuelven reclamos (Claims) a través del [endpoint de userinfo](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo). También se puede configurar la inclusión directa de estos reclamos (Claims) en el Token de ID (ID token) mediante <CloudLink to="/customize-jwt">Console > Custom JWT</CloudLink>. Consulta [Token de ID (ID token) personalizado](/developers/custom-id-token) para obtener más detalles.

**`custom_data`**

| Nombre del reclamo (Claim) | Tipo     | Descripción                          | Incluido en el Token de ID (ID token) de forma predeterminada |
| -------------------------- | -------- | ------------------------------------ | ------------------------------------------------------------- |
| custom_data                | `object` | Los datos personalizados del usuario |                                                               |

**`identities`**

| Nombre del reclamo (Claim) | Tipo     | Descripción                                | Incluido en el Token de ID (ID token) de forma predeterminada |
| -------------------------- | -------- | ------------------------------------------ | ------------------------------------------------------------- |
| identities                 | `object` | Las identidades vinculadas del usuario     |                                                               |
| sso_identities             | `array`  | Las identidades SSO vinculadas del usuario |                                                               |

**`roles`**

| Nombre del reclamo (Claim) | Tipo       | Descripción                   | Incluido en el Token de ID (ID token) de forma predeterminada |
| -------------------------- | ---------- | ----------------------------- | ------------------------------------------------------------- |
| roles                      | `string[]` | Los roles (Roles) del usuario | ✅                                                            |

**`urn:logto:scope:organizations`**

| Nombre del reclamo (Claim) | Tipo       | Descripción                                                              | Incluido en el Token de ID (ID token) de forma predeterminada |
| -------------------------- | ---------- | ------------------------------------------------------------------------ | ------------------------------------------------------------- |
| organizations              | `string[]` | Los identificadores de las organizaciones a las que pertenece el usuario | ✅                                                            |
| organization_data          | `object[]` | Los datos de las organizaciones a las que pertenece el usuario           |                                                               |

:::note
Estos reclamos (Claims) de organización también se pueden obtener a través del endpoint de userinfo cuando se utiliza un [Token opaco (Opaque token)](/concepts/opaque-token). Sin embargo, los Tokens opacos (Opaque tokens) no se pueden usar como Tokens de organización (Organization tokens) para acceder a recursos específicos de una organización. Consulta [Token opaco (Opaque token) y organizaciones](/concepts/opaque-token#opaque-token-and-organizations) para obtener más detalles.
:::

**`urn:logto:scope:organization_roles`**

| Nombre del reclamo (Claim) | Tipo       | Descripción                                                                                                            | Incluido en el Token de ID (ID token) de forma predeterminada |
| -------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| organization_roles         | `string[]` | Los roles (Roles) de las organizaciones a las que pertenece el usuario, con el formato `<organization_id>:<role_name>` | ✅                                                            |
