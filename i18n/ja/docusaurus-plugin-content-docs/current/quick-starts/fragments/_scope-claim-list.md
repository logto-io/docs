サポートされているスコープ (Scope) と対応するクレーム (Claims) の一覧は次のとおりです：

### 標準 OIDC スコープ (Scope) \{#standard-oidc-scopes}

**`openid`**（デフォルト）

| クレーム (Claim) 名 | 型       | 説明                   |
| ------------------- | -------- | ---------------------- |
| sub                 | `string` | ユーザーの一意の識別子 |

**`profile`**（デフォルト）

| クレーム (Claim) 名 | 型       | 説明                                                                                                                                                                                                                                                                                   |
| ------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name                | `string` | ユーザーのフルネーム                                                                                                                                                                                                                                                                   |
| username            | `string` | ユーザーのユーザー名                                                                                                                                                                                                                                                                   |
| picture             | `string` | エンドユーザーのプロフィール画像の URL。この URL は、画像を含む Web ページではなく、画像ファイル（PNG、JPEG、GIF など）を指す必要があります。また、この URL は、エンドユーザーの任意の写真ではなく、エンドユーザーを紹介する際の表示に適したプロフィール写真を指すことが推奨されます。 |
| created_at          | `number` | エンドユーザーが作成された時刻。時刻は、Unix エポック（1970-01-01T00:00:00Z）からのミリ秒数で表されます。                                                                                                                                                                              |
| updated_at          | `number` | エンドユーザーの情報が最後に更新された時刻（Unix タイムスタンプ）。単位については以下の注記を参照してください。                                                                                                                                                                        |

その他の [標準クレーム (Claims)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims) である `family_name`、`given_name`、`middle_name`、`nickname`、`preferred_username`、`profile`、`website`、`gender`、`birthdate`、`zoneinfo`、`locale` も、userinfo エンドポイントをリクエストしなくても `profile` スコープ (Scope) に含まれます。上記のクレーム (Claims) との違いは、これらのクレーム (Claims) は値が空でない場合にのみ返されるのに対し、上記のクレーム (Claims) は値が空の場合に `null` を返すことです。

:::note
<CloudLink to="/tenant-settings/oidc-configs">コンソール > テナント設定 > OIDC 設定</CloudLink> > **OIDC 準拠**で **`updated_at` を秒単位で返す** がオンの場合、OpenID Connect の要件に従い、Logto は Unix エポックからの秒数で `updated_at` を返します。それ以外の場合、Logto は `updated_at` をミリ秒単位で返します。Logto のカスタムクレーム (Claim) `created_at` は常にミリ秒単位です。
:::

**`email`**

| クレーム (Claim) 名 | 型        | 説明                             |
| ------------------- | --------- | -------------------------------- |
| email               | `string`  | ユーザーのメールアドレス         |
| email_verified      | `boolean` | メールアドレスが確認済みかどうか |

**`phone`**

| クレーム (Claim) 名   | 型        | 説明                       |
| --------------------- | --------- | -------------------------- |
| phone_number          | `string`  | ユーザーの電話番号         |
| phone_number_verified | `boolean` | 電話番号が確認済みかどうか |

**`address`**

住所クレーム (Claim) の詳細については、[OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim) を参照してください。

:::info
**（デフォルト）** と記載されたスコープ (Scopes) は、Logto SDK によって常にリクエストされます。標準 OIDC スコープ (Scopes) のクレーム (Claims) は、対応するスコープ (Scope) がリクエストされると常に ID トークン (ID token) に含まれ、無効にすることはできません。
:::

### 拡張スコープ (Scopes) \{#extended-scopes}

次のスコープ (Scopes) は Logto によって拡張されており、[userinfo エンドポイント](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo) を通じてクレーム (Claims) を返します。これらのクレーム (Claims) は、<CloudLink to="/customize-jwt">コンソール > カスタム JWT</CloudLink> から ID トークン (ID token) に直接含めるよう設定することもできます。詳細については、[カスタム ID トークン](/developers/custom-id-token) を参照してください。

**`custom_data`**

| クレーム (Claim) 名 | 型       | 説明                     | デフォルトで ID トークン (ID token) に含まれる |
| ------------------- | -------- | ------------------------ | ---------------------------------------------- |
| custom_data         | `object` | ユーザーのカスタムデータ |                                                |

**`identities`**

| クレーム (Claim) 名 | 型       | 説明                                        | デフォルトで ID トークン (ID token) に含まれる |
| ------------------- | -------- | ------------------------------------------- | ---------------------------------------------- |
| identities          | `object` | ユーザーにリンクされたアイデンティティ      |                                                |
| sso_identities      | `array`  | ユーザーにリンクされた SSO アイデンティティ |                                                |

**`roles`**

| クレーム (Claim) 名 | 型         | 説明             | デフォルトで ID トークン (ID token) に含まれる |
| ------------------- | ---------- | ---------------- | ---------------------------------------------- |
| roles               | `string[]` | ユーザーのロール | ✅                                             |

**`urn:logto:scope:organizations`**

| クレーム (Claim) 名 | 型         | 説明                           | デフォルトで ID トークン (ID token) に含まれる |
| ------------------- | ---------- | ------------------------------ | ---------------------------------------------- |
| organizations       | `string[]` | ユーザーが所属する組織の ID    | ✅                                             |
| organization_data   | `object[]` | ユーザーが所属する組織のデータ |                                                |

:::note
これらの組織クレーム (Claims) は、[不透明トークン (Opaque token)](/concepts/opaque-token) を使用する場合、userinfo エンドポイントから取得することもできます。ただし、不透明トークン (Opaque tokens) は、組織固有のリソースへのアクセスに組織トークン (Organization token) として使用することはできません。詳細については、[不透明トークン (Opaque token) と組織](/concepts/opaque-token#opaque-token-and-organizations) を参照してください。
:::

**`urn:logto:scope:organization_roles`**

| クレーム (Claim) 名 | 型         | 説明                                                                             | デフォルトで ID トークン (ID token) に含まれる |
| ------------------- | ---------- | -------------------------------------------------------------------------------- | ---------------------------------------------- |
| organization_roles  | `string[]` | `<organization_id>:<role_name>` の形式で表される、ユーザーが所属する組織のロール | ✅                                             |
