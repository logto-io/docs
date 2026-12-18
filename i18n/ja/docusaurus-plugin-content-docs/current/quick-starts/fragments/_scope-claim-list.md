ここでは、サポートされているスコープ (Scopes) と対応するクレーム (Claims) の一覧を示します：

### 標準 OIDC スコープ (Scopes) {#standard-oidc-scopes}

**`openid`**（デフォルト）

| クレーム名 | 型       | 説明                   |
| ---------- | -------- | ---------------------- |
| sub        | `string` | ユーザーの一意の識別子 |

**`profile`**（デフォルト）

| クレーム名 | 型       | 説明                                                                                                                                                                                                                                                                                                                                     |
| ---------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name       | `string` | ユーザーの氏名                                                                                                                                                                                                                                                                                                                           |
| username   | `string` | ユーザー名                                                                                                                                                                                                                                                                                                                               |
| picture    | `string` | エンドユーザーのプロフィール画像の URL。この URL は、画像を含む Web ページではなく、画像ファイル（例えば、PNG、JPEG、GIF 画像ファイル）を参照する必要があります。この URL は、エンドユーザーを説明する際に表示するのに適したプロフィール写真を明確に参照する必要があり、エンドユーザーが撮影した任意の写真を参照するものではありません。 |
| created_at | `number` | エンドユーザーが作成された時刻。時刻は、Unix エポック（1970-01-01T00:00:00Z）からの経過ミリ秒数で表されます。                                                                                                                                                                                                                            |
| updated_at | `number` | エンドユーザーの情報が最後に更新された時刻（Unix タイムスタンプ）。単位については、以下の注記を参照してください。                                                                                                                                                                                                                        |

その他の [標準クレーム (Claims)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims)（`family_name`、`given_name`、`middle_name`、`nickname`、`preferred_username`、`profile`、`website`、`gender`、`birthdate`、`zoneinfo`、`locale`）も、userinfo エンドポイントへのリクエストなしに `profile` スコープ (Scope) に含まれます。上記のクレーム (Claims) との違いは、これらのクレーム (Claims) は値が空でない場合にのみ返される一方、上記のクレーム (Claims) は値が空の場合に `null` を返すことです。

:::note
<CloudLink to="/tenant-settings/oidc-configs">Console > Tenant settings > OIDC configs</CloudLink> > **OIDC conformance** で **Return `updated_at` in seconds** が有効になっている場合、Logto は OpenID Connect の要件に従って、Unix エポックからの経過秒数で `updated_at` を返します。それ以外の場合、Logto は `updated_at` をミリ秒単位で返します。Logto のカスタムクレーム (Claim) `created_at` は常にミリ秒単位です。
:::

**`email`**

| クレーム名     | 型        | 説明                             |
| -------------- | --------- | -------------------------------- |
| email          | `string`  | ユーザーのメールアドレス         |
| email_verified | `boolean` | メールアドレスが確認済みかどうか |

**`phone`**

| クレーム名            | 型        | 説明                       |
| --------------------- | --------- | -------------------------- |
| phone_number          | `string`  | ユーザーの電話番号         |
| phone_number_verified | `boolean` | 電話番号が確認済みかどうか |

**`address`**

住所クレーム (Claim) の詳細については、[OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim) を参照してください。

:::info
**（デフォルト）** と記載されたスコープ (Scopes) は、Logto SDK によって常にリクエストされます。標準 OIDC スコープ (Scopes) のクレーム (Claims) は、対応するスコープ (Scope) がリクエストされると常に ID トークン (ID token) に含まれます。無効にすることはできません。
:::

### 拡張スコープ (Scopes) {#extended-scopes}

以下のスコープ (Scopes) は Logto によって拡張されており、[userinfo エンドポイント](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo) を通じてクレーム (Claims) を返します。これらのクレーム (Claims) は、<CloudLink to="/customize-jwt">Console > Custom JWT</CloudLink> から ID トークン (ID token) に直接含めるよう設定することもできます。詳しくは、[カスタム ID トークン](/developers/custom-id-token) を参照してください。

**`custom_data`**

| クレーム名  | 型       | 説明                     | デフォルトで ID トークン (ID token) に含まれる |
| ----------- | -------- | ------------------------ | ---------------------------------------------- |
| custom_data | `object` | ユーザーのカスタムデータ |                                                |

**`identities`**

| クレーム名     | 型       | 説明                                        | デフォルトで ID トークン (ID token) に含まれる |
| -------------- | -------- | ------------------------------------------- | ---------------------------------------------- |
| identities     | `object` | ユーザーにリンクされたアイデンティティ      |                                                |
| sso_identities | `array`  | ユーザーにリンクされた SSO アイデンティティ |                                                |

**`roles`**

| クレーム名 | 型         | 説明                     | デフォルトで ID トークン (ID token) に含まれる |
| ---------- | ---------- | ------------------------ | ---------------------------------------------- |
| roles      | `string[]` | ユーザーのロール (Roles) | ✅                                             |

**`urn:logto:scope:organizations`**

| クレーム名        | 型         | 説明                                          | デフォルトで ID トークン (ID token) に含まれる |
| ----------------- | ---------- | --------------------------------------------- | ---------------------------------------------- |
| organizations     | `string[]` | ユーザーが属する組織 (Organizations) の ID    | ✅                                             |
| organization_data | `object[]` | ユーザーが属する組織 (Organizations) のデータ |                                                |

:::note
これらの組織クレーム (Claims) は、[不透明トークン (Opaque token)](/concepts/opaque-token) を使用する場合、userinfo エンドポイントから取得することもできます。ただし、不透明トークン (Opaque tokens) は、組織固有のリソースにアクセスするための組織トークンとして使用できません。詳しくは、[不透明トークン (Opaque token) と組織 (Organizations)](/concepts/opaque-token#opaque-token-and-organizations) を参照してください。
:::

**`urn:logto:scope:organization_roles`**

| クレーム名         | 型         | 説明                                                                                | デフォルトで ID トークン (ID token) に含まれる |
| ------------------ | ---------- | ----------------------------------------------------------------------------------- | ---------------------------------------------- |
| organization_roles | `string[]` | ユーザーが属する組織のロール (Roles)。形式は `<organization_id>:<role_name>` です。 | ✅                                             |
