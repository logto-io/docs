以下是支援的權限範圍 (Scope) 清單及對應的宣告 (Claim)：

### 標準 OIDC 權限範圍 (Scope) {#standard-oidc-scopes}

**`openid`**（預設）

| 宣告 (Claim) 名稱 | 類型     | 說明               |
| ----------------- | -------- | ------------------ |
| sub               | `string` | 使用者的唯一識別碼 |

**`profile`**（預設）

| 宣告 (Claim) 名稱 | 類型     | 說明                                                                                                                                                                                                           |
| ----------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name              | `string` | 使用者的全名                                                                                                                                                                                                   |
| username          | `string` | 使用者名稱                                                                                                                                                                                                     |
| picture           | `string` | 終端使用者個人資料圖片的 URL。此 URL 必須指向圖片檔案（例如 PNG、JPEG 或 GIF 圖片檔案），而非包含圖片的網頁。請注意，此 URL 應特別指向適合在描述終端使用者時顯示的個人資料照片，而非終端使用者拍攝的任意照片。 |
| created_at        | `number` | 建立終端使用者的時間。此時間以自 Unix 紀元（1970-01-01T00:00:00Z）起算的毫秒數表示。                                                                                                                           |
| updated_at        | `number` | 上次更新終端使用者資訊的時間，以 Unix 時間戳記表示。單位請參閱下方的注意事項。                                                                                                                                 |

其他[標準宣告 (Claim)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims)，包括 `family_name`、`given_name`、`middle_name`、`nickname`、`preferred_username`、`profile`、`website`、`gender`、`birthdate`、`zoneinfo` 和 `locale`，也會包含在 `profile` 權限範圍 (Scope) 中，無須請求 userinfo 端點。與上述宣告 (Claim) 不同的是，只有在這些宣告 (Claim) 的值不為空時才會回傳；而上述宣告 (Claim) 的值為空時則會回傳 `null`。

:::note
在 <CloudLink to="/tenant-settings/oidc-configs">Console > Tenant settings > OIDC configs</CloudLink> > **OIDC conformance** 中啟用 **Return `updated_at` in seconds** 時，Logto 會依 OpenID Connect 的要求，回傳自 Unix 紀元起算的秒數作為 `updated_at`。否則，Logto 會以毫秒為單位回傳 `updated_at`。Logto 自訂宣告 (Claim) `created_at` 一律以毫秒為單位。
:::

**`email`**

| 宣告 (Claim) 名稱 | 類型      | 說明                   |
| ----------------- | --------- | ---------------------- |
| email             | `string`  | 使用者的電子郵件地址   |
| email_verified    | `boolean` | 電子郵件地址是否已驗證 |

**`phone`**

| 宣告 (Claim) 名稱     | 類型      | 說明               |
| --------------------- | --------- | ------------------ |
| phone_number          | `string`  | 使用者的電話號碼   |
| phone_number_verified | `boolean` | 電話號碼是否已驗證 |

**`address`**

地址宣告 (Claim) 的詳細資訊請參閱 [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim)。

:::info
標示為 **（預設）** 的權限範圍 (Scope) 一律會由 Logto SDK 請求。請求對應的權限範圍 (Scope) 時，標準 OIDC 權限範圍 (Scope) 下的宣告 (Claim) 一律會包含在 ID 權杖 (ID token) 中，無法關閉。
:::

### 擴充權限範圍 (Scope) {#extended-scopes}

以下權限範圍 (Scope) 是由 Logto 擴充，並會透過 [userinfo 端點](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo)回傳宣告 (Claim)。你也可以透過 <CloudLink to="/customize-jwt">Console > Custom JWT</CloudLink> 設定，將這些宣告 (Claim) 直接包含在 ID 權杖 (ID token) 中。詳情請參閱[自訂 ID 權杖](/developers/custom-id-token)。

**`custom_data`**

| 宣告 (Claim) 名稱 | 類型     | 說明             | 預設包含於 ID 權杖 (ID token) |
| ----------------- | -------- | ---------------- | ----------------------------- |
| custom_data       | `object` | 使用者的自訂資料 |                               |

**`identities`**

| 宣告 (Claim) 名稱 | 類型     | 說明                  | 預設包含於 ID 權杖 (ID token) |
| ----------------- | -------- | --------------------- | ----------------------------- |
| identities        | `object` | 使用者連結的身分      |                               |
| sso_identities    | `array`  | 使用者連結的 SSO 身分 |                               |

**`roles`**

| 宣告 (Claim) 名稱 | 類型       | 說明         | 預設包含於 ID 權杖 (ID token) |
| ----------------- | ---------- | ------------ | ----------------------------- |
| roles             | `string[]` | 使用者的角色 | ✅                            |

**`urn:logto:scope:organizations`**

| 宣告 (Claim) 名稱 | 類型       | 說明                 | 預設包含於 ID 權杖 (ID token) |
| ----------------- | ---------- | -------------------- | ----------------------------- |
| organizations     | `string[]` | 使用者所屬的組織 ID  | ✅                            |
| organization_data | `object[]` | 使用者所屬組織的資料 |                               |

:::note
使用[不透明權杖 (Opaque token)](/concepts/opaque-token) 時，也可以透過 userinfo 端點取得這些組織宣告 (Claim)。不過，不透明權杖 (Opaque token) 無法作為組織權杖，用於存取組織專屬資源。詳情請參閱[不透明權杖與組織](/concepts/opaque-token#opaque-token-and-organizations)。
:::

**`urn:logto:scope:organization_roles`**

| 宣告 (Claim) 名稱  | 類型       | 說明                                                         | 預設包含於 ID 權杖 (ID token) |
| ------------------ | ---------- | ------------------------------------------------------------ | ----------------------------- |
| organization_roles | `string[]` | 使用者所屬的組織角色，格式為 `<organization_id>:<role_name>` | ✅                            |
