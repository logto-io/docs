以下是支持的权限 (Scopes) 列表及对应的声明 (Claims)：

### 标准 OIDC 权限 (Scopes) {#standard-oidc-scopes}

**`openid`**（默认）

| 声明 (Claim) 名称 | 类型     | 描述             |
| ----------------- | -------- | ---------------- |
| sub               | `string` | 用户的唯一标识符 |

**`profile`**（默认）

| 声明 (Claim) 名称 | 类型     | 描述                                                                                                                                                                                                     |
| ----------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name              | `string` | 用户的全名                                                                                                                                                                                               |
| username          | `string` | 用户名                                                                                                                                                                                                   |
| picture           | `string` | 终端用户个人资料图片的 URL。此 URL 必须指向图像文件（例如 PNG、JPEG 或 GIF 图像文件），而不是包含图像的网页。请注意，此 URL 应专门指向适合在介绍终端用户时展示的个人照片，而不是终端用户拍摄的任意照片。 |
| created_at        | `number` | 创建终端用户的时间。该时间表示为自 Unix 纪元（1970-01-01T00:00:00Z）以来的毫秒数。                                                                                                                       |
| updated_at        | `number` | 上次更新终端用户信息的时间，以 Unix 时间戳表示。单位请参阅下方的注释。                                                                                                                                   |

其他[标准声明 (Claims)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims)包括 `family_name`、`given_name`、`middle_name`、`nickname`、`preferred_username`、`profile`、`website`、`gender`、`birthdate`、`zoneinfo` 和 `locale`，这些声明也会包含在 `profile` 权限 (Scope) 中，无需请求 userinfo endpoint。与上述声明的区别在于：仅当这些声明的值非空时才会返回；而上述声明在值为空时会返回 `null`。

:::note
在 <CloudLink to="/tenant-settings/oidc-configs">控制台 > 租户设置 > OIDC 配置</CloudLink> > **OIDC 一致性**下启用**以秒为单位返回 `updated_at`**后，Logto 会按照 OpenID Connect 的要求，返回自 Unix 纪元以来以秒为单位的 `updated_at`。否则，Logto 会以毫秒为单位返回 `updated_at`。Logto 自定义声明 `created_at` 始终以毫秒为单位。
:::

**`email`**

| 声明 (Claim) 名称 | 类型      | 描述                   |
| ----------------- | --------- | ---------------------- |
| email             | `string`  | 用户的电子邮件地址     |
| email_verified    | `boolean` | 电子邮件地址是否已验证 |

**`phone`**

| 声明 (Claim) 名称     | 类型      | 描述               |
| --------------------- | --------- | ------------------ |
| phone_number          | `string`  | 用户的电话号码     |
| phone_number_verified | `boolean` | 电话号码是否已验证 |

**`address`**

有关地址声明 (Claim) 的详细信息，请参阅 [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim)。

:::info
标记为**（默认）**的权限 (Scopes) 始终由 Logto SDK 请求。请求相应权限 (Scope) 后，标准 OIDC 权限 (Scopes) 下的声明 (Claims) 始终会包含在 ID 令牌 (ID token) 中，无法关闭。
:::

### 扩展权限 (Scopes) {#extended-scopes}

以下权限 (Scopes) 由 Logto 扩展，并会通过 [userinfo endpoint](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo) 返回声明 (Claims)。你也可以通过 <CloudLink to="/customize-jwt">控制台 > 自定义 JWT</CloudLink> 配置这些声明 (Claims)，使其直接包含在 ID 令牌 (ID token) 中。详情请参阅[自定义 ID 令牌](/developers/custom-id-token)。

**`custom_data`**

| 声明 (Claim) 名称 | 类型     | 描述             | 默认包含在 ID 令牌 (ID token) 中 |
| ----------------- | -------- | ---------------- | -------------------------------- |
| custom_data       | `object` | 用户的自定义数据 |                                  |

**`identities`**

| 声明 (Claim) 名称 | 类型     | 描述                | 默认包含在 ID 令牌 (ID token) 中 |
| ----------------- | -------- | ------------------- | -------------------------------- |
| identities        | `object` | 用户关联的身份      |                                  |
| sso_identities    | `array`  | 用户关联的 SSO 身份 |                                  |

**`roles`**

| 声明 (Claim) 名称 | 类型       | 描述               | 默认包含在 ID 令牌 (ID token) 中 |
| ----------------- | ---------- | ------------------ | -------------------------------- |
| roles             | `string[]` | 用户的角色 (Roles) | ✅                               |

**`urn:logto:scope:organizations`**

| 声明 (Claim) 名称 | 类型       | 描述                               | 默认包含在 ID 令牌 (ID token) 中 |
| ----------------- | ---------- | ---------------------------------- | -------------------------------- |
| organizations     | `string[]` | 用户所属的组织 (Organizations) ID  | ✅                               |
| organization_data | `object[]` | 用户所属组织 (Organization) 的数据 |                                  |

:::note
使用[不透明令牌 (Opaque token)](/concepts/opaque-token)时，也可以通过 userinfo endpoint 获取这些组织声明 (Claims)。但是，不透明令牌 (Opaque tokens) 不能用作组织令牌 (Organization tokens) 来访问组织专属资源。详情请参阅[不透明令牌 (Opaque token) 与组织 (Organizations)](/concepts/opaque-token#opaque-token-and-organizations)。
:::

**`urn:logto:scope:organization_roles`**

| 声明 (Claim) 名称  | 类型       | 描述                                                       | 默认包含在 ID 令牌 (ID token) 中 |
| ------------------ | ---------- | ---------------------------------------------------------- | -------------------------------- |
| organization_roles | `string[]` | 用户所属的组织角色，格式为 `<organization_id>:<role_name>` | ✅                               |
