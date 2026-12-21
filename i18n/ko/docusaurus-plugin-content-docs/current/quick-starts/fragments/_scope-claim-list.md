지원되는 스코프 (Scope)와 해당 클레임 (Claim) 목록은 다음과 같습니다.

### 표준 OIDC 스코프 (Scope) {#standard-oidc-scopes}

**`openid`** (기본값)

| 클레임 (Claim) 이름 | 유형     | 설명                 |
| ------------------- | -------- | -------------------- |
| sub                 | `string` | 사용자의 고유 식별자 |

**`profile`** (기본값)

| 클레임 (Claim) 이름 | 유형     | 설명                                                                                                                                                                                                                                                                                |
| ------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name                | `string` | 사용자의 전체 이름                                                                                                                                                                                                                                                                  |
| username            | `string` | 사용자의 사용자 이름                                                                                                                                                                                                                                                                |
| picture             | `string` | 최종 사용자 프로필 사진의 URL입니다. 이 URL은 이미지가 포함된 웹 페이지가 아닌 이미지 파일 (예: PNG, JPEG 또는 GIF 이미지 파일)을 가리켜야 합니다. 이 URL은 최종 사용자가 임의로 찍은 사진이 아니라 최종 사용자를 설명할 때 표시하기에 적합한 프로필 사진을 가리키는 것이 좋습니다. |
| created_at          | `number` | 최종 사용자가 생성된 시간입니다. 시간은 Unix epoch (1970-01-01T00:00:00Z) 이후 경과한 밀리초로 표시됩니다.                                                                                                                                                                          |
| updated_at          | `number` | 최종 사용자 정보가 마지막으로 업데이트된 시간으로, Unix 타임스탬프로 표시됩니다. 단위는 아래 참고 사항을 참조하세요.                                                                                                                                                                |

다른 [표준 클레임 (Claim)](https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims)인 `family_name`, `given_name`, `middle_name`, `nickname`, `preferred_username`, `profile`, `website`, `gender`, `birthdate`, `zoneinfo`, `locale`도 `profile` 스코프 (Scope)에 포함되므로 userinfo 엔드포인트를 요청하지 않아도 됩니다. 위의 클레임 (Claim)과 다른 점은 이 클레임 (Claim)들은 값이 비어 있지 않을 때만 반환되는 반면, 위의 클레임 (Claim)들은 값이 비어 있으면 `null`을 반환한다는 것입니다.

:::note
<CloudLink to="/tenant-settings/oidc-configs">콘솔 > 테넌트 설정 > OIDC 구성</CloudLink> > **OIDC 준수**에서 **`updated_at`을 초 단위로 반환**이 켜져 있으면 Logto는 OpenID Connect의 요구 사항에 따라 Unix epoch 이후 경과한 초 단위로 `updated_at`을 반환합니다. 그렇지 않으면 Logto는 `updated_at`을 밀리초 단위로 반환합니다. Logto의 사용자 지정 클레임 (Claim) `created_at`은 항상 밀리초 단위입니다.
:::

**`email`**

| 클레임 (Claim) 이름 | 유형      | 설명                            |
| ------------------- | --------- | ------------------------------- |
| email               | `string`  | 사용자의 이메일 주소            |
| email_verified      | `boolean` | 이메일 주소가 확인되었는지 여부 |

**`phone`**

| 클레임 (Claim) 이름   | 유형      | 설명                         |
| --------------------- | --------- | ---------------------------- |
| phone_number          | `string`  | 사용자의 전화번호            |
| phone_number_verified | `boolean` | 전화번호가 확인되었는지 여부 |

**`address`**

주소 클레임 (Claim)의 자세한 내용은 [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim)을 참조하세요.

:::info
**(기본값)**으로 표시된 스코프 (Scope)는 Logto SDK에서 항상 요청합니다. 표준 OIDC 스코프 (Scope)의 클레임 (Claim)은 해당 스코프 (Scope)가 요청되면 항상 ID 토큰 (ID token)에 포함되며, 비활성화할 수 없습니다.
:::

### 확장 스코프 (Scope) {#extended-scopes}

다음 스코프 (Scope)는 Logto에서 확장되며 [userinfo 엔드포인트](https://openid.net/specs/openid-connect-core-1_0.html#UserInfo)를 통해 클레임 (Claim)을 반환합니다. 이 클레임 (Claim)은 <CloudLink to="/customize-jwt">콘솔 > 사용자 지정 JWT</CloudLink>를 통해 ID 토큰 (ID token)에 직접 포함되도록 설정할 수도 있습니다. 자세한 내용은 [사용자 지정 ID 토큰 (ID token)](/developers/custom-id-token)을 참조하세요.

**`custom_data`**

| 클레임 (Claim) 이름 | 유형     | 설명                        | 기본적으로 ID 토큰 (ID token)에 포함 |
| ------------------- | -------- | --------------------------- | ------------------------------------ |
| custom_data         | `object` | 사용자의 사용자 지정 데이터 |                                      |

**`identities`**

| 클레임 (Claim) 이름 | 유형     | 설명                           | 기본적으로 ID 토큰 (ID token)에 포함 |
| ------------------- | -------- | ------------------------------ | ------------------------------------ |
| identities          | `object` | 사용자의 연결된 아이덴티티     |                                      |
| sso_identities      | `array`  | 사용자의 연결된 SSO 아이덴티티 |                                      |

**`roles`**

| 클레임 (Claim) 이름 | 유형       | 설명                 | 기본적으로 ID 토큰 (ID token)에 포함 |
| ------------------- | ---------- | -------------------- | ------------------------------------ |
| roles               | `string[]` | 사용자의 역할 (Role) | ✅                                   |

**`urn:logto:scope:organizations`**

| 클레임 (Claim) 이름 | 유형       | 설명                        | 기본적으로 ID 토큰 (ID token)에 포함 |
| ------------------- | ---------- | --------------------------- | ------------------------------------ |
| organizations       | `string[]` | 사용자가 속한 조직 ID       | ✅                                   |
| organization_data   | `object[]` | 사용자가 속한 조직의 데이터 |                                      |

:::note
[불투명 토큰 (Opaque token)](/concepts/opaque-token)을 사용할 때도 userinfo 엔드포인트를 통해 이러한 조직 클레임 (Claim)을 가져올 수 있습니다. 하지만 불투명 토큰 (Opaque token)은 조직별 리소스에 액세스하기 위한 조직 토큰으로 사용할 수 없습니다. 자세한 내용은 [불투명 토큰 (Opaque token)과 조직](/concepts/opaque-token#opaque-token-and-organizations)을 참조하세요.
:::

**`urn:logto:scope:organization_roles`**

| 클레임 (Claim) 이름 | 유형       | 설명                                                                           | 기본적으로 ID 토큰 (ID token)에 포함 |
| ------------------- | ---------- | ------------------------------------------------------------------------------ | ------------------------------------ |
| organization_roles  | `string[]` | 사용자가 속한 조직 역할 (Role)을 `<organization_id>:<role_name>` 형식으로 표시 | ✅                                   |
