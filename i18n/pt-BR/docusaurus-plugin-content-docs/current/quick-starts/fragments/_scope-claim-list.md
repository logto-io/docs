Aqui está a lista de escopos compatíveis e as reivindicações (Claims) correspondentes:

### Escopos OIDC padrão {#standard-oidc-scopes}

**`openid`** (padrão)

| Nome da reivindicação | Tipo     | Descrição                        |
| --------------------- | -------- | -------------------------------- |
| sub                   | `string` | O identificador único do usuário |

**`profile`** (padrão)

| Nome da reivindicação | Tipo     | Descrição                                                                                                                                                                                                                                                                                                                                                                                        |
| --------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| name                  | `string` | O nome completo do usuário                                                                                                                                                                                                                                                                                                                                                                       |
| username              | `string` | O nome de usuário do usuário                                                                                                                                                                                                                                                                                                                                                                     |
| picture               | `string` | URL da foto de perfil do usuário final. Esta URL DEVE apontar para um arquivo de imagem (por exemplo, um arquivo de imagem PNG, JPEG ou GIF), e não para uma página da Web que contenha uma imagem. Observe que esta URL DEVERIA apontar especificamente para uma foto de perfil do usuário final adequada para exibição ao descrevê-lo, e não para uma foto qualquer tirada pelo usuário final. |
| created_at            | `number` | Data e hora em que o usuário final foi criado. O tempo é representado pelo número de milissegundos desde a época Unix (1970-01-01T00:00:00Z).                                                                                                                                                                                                                                                    |
| updated_at            | `number` | Data e hora da última atualização das informações do usuário final, como um timestamp Unix. Consulte a observação abaixo sobre a unidade.                                                                                                                                                                                                                                                        |

Outras [reivindicações padrão](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims), incluindo `family_name`, `given_name`, `middle_name`, `nickname`, `preferred_username`, `profile`, `website`, `gender`, `birthdate`, `zoneinfo` e `locale`, também serão incluídas no escopo `profile`, sem a necessidade de solicitar o endpoint userinfo. Uma diferença em relação às reivindicações acima é que essas reivindicações só serão retornadas quando seus valores não estiverem vazios, enquanto as reivindicações acima retornarão `null` se os valores estiverem vazios.

:::note
Quando **Retornar `updated_at` em segundos** estiver ativado em <CloudLink to="/tenant-settings/oidc-configs">Console > Configurações do tenant > Configurações OIDC</CloudLink> > **Conformidade OIDC**, o Logto retorna `updated_at` em segundos desde a época Unix, conforme exigido pelo OpenID Connect. Caso contrário, o Logto retorna `updated_at` em milissegundos. A reivindicação personalizada `created_at` do Logto é sempre expressa em milissegundos.
:::

**`email`**

| Nome da reivindicação | Tipo      | Descrição                             |
| --------------------- | --------- | ------------------------------------- |
| email                 | `string`  | O endereço de email do usuário        |
| email_verified        | `boolean` | Se o endereço de email foi verificado |

**`phone`**

| Nome da reivindicação | Tipo      | Descrição                              |
| --------------------- | --------- | -------------------------------------- |
| phone_number          | `string`  | O número de telefone do usuário        |
| phone_number_verified | `boolean` | Se o número de telefone foi verificado |

**`address`**

Consulte o [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim) para obter detalhes sobre a reivindicação de endereço.

:::info
Os escopos marcados com **(padrão)** são sempre solicitados pelo SDK do Logto. As reivindicações nos escopos OIDC padrão são sempre incluídas no ID token quando o escopo correspondente é solicitado — elas não podem ser desativadas.
:::

### Escopos estendidos {#extended-scopes}

Os escopos a seguir são estendidos pelo Logto e retornam reivindicações pelo [endpoint userinfo](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo). Essas reivindicações também podem ser configuradas para inclusão direta no ID token por meio de <CloudLink to="/customize-jwt">Console > JWT personalizado</CloudLink>. Consulte [ID token personalizado](/developers/custom-id-token) para saber mais.

**`custom_data`**

| Nome da reivindicação | Tipo     | Descrição                          | Incluída no ID token por padrão |
| --------------------- | -------- | ---------------------------------- | ------------------------------- |
| custom_data           | `object` | Os dados personalizados do usuário |                                 |

**`identities`**

| Nome da reivindicação | Tipo     | Descrição                                | Incluída no ID token por padrão |
| --------------------- | -------- | ---------------------------------------- | ------------------------------- |
| identities            | `object` | As identidades vinculadas do usuário     |                                 |
| sso_identities        | `array`  | As identidades SSO vinculadas do usuário |                                 |

**`roles`**

| Nome da reivindicação | Tipo       | Descrição            | Incluída no ID token por padrão |
| --------------------- | ---------- | -------------------- | ------------------------------- |
| roles                 | `string[]` | Os papéis do usuário | ✅                              |

**`urn:logto:scope:organizations`**

| Nome da reivindicação | Tipo       | Descrição                                             | Incluída no ID token por padrão |
| --------------------- | ---------- | ----------------------------------------------------- | ------------------------------- |
| organizations         | `string[]` | Os IDs das organizações às quais o usuário pertence   | ✅                              |
| organization_data     | `object[]` | Os dados das organizações às quais o usuário pertence |                                 |

:::note
Essas reivindicações de organização também podem ser obtidas pelo endpoint userinfo ao usar um [Token opaco (Opaque token)](/concepts/opaque-token). No entanto, tokens opacos não podem ser usados como tokens de organização para acessar recursos específicos de uma organização. Consulte [Token opaco e organizações](/concepts/opaque-token#opaque-token-and-organizations) para saber mais.
:::

**`urn:logto:scope:organization_roles`**

| Nome da reivindicação | Tipo       | Descrição                                                                                      | Incluída no ID token por padrão |
| --------------------- | ---------- | ---------------------------------------------------------------------------------------------- | ------------------------------- |
| organization_roles    | `string[]` | Os papéis da organização à qual o usuário pertence, no formato `<organization_id>:<role_name>` | ✅                              |
