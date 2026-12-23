---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# CAPTCHA 봇 보호

CAPTCHA 봇 보호는 사용자가 사람인지 확인하여 사용자 흐름을 안전하게 보호하고 봇 공격을 크게 줄여 줍니다. Logto는 Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest, Friendly Captcha와 같은 주요 제공업체를 지원합니다.

:::note
현재 CAPTCHA는 테넌트 전체에 적용되는 켜기 / 끄기 설정으로 구성되며, 흐름이나 작업별로 범위를 설정할 수는 없습니다. 로그인, 가입, 비밀번호 복구 양식에서 상호작용이 시작되거나 다시 초기화될 때마다 실행됩니다 (예: 비밀번호 제출, 사용자 이름 가입 시작, 양식에서 인증 코드 전송). 인증 코드를 입력하거나 인증 코드 화면에서 **다시 보내기**를 클릭하면 새 챌린지를 실행하지 않고 현재 상호작용을 재사용합니다.

CAPTCHA는 소셜 로그인, 엔터프라이즈 SSO, [매직 링크](/end-user-flows/one-time-token), [패스키 로그인](/end-user-flows/sign-up-and-sign-in/passkey-sign-in)에는 적용되지 않습니다.
:::

:::note
[Bring your UI](/customization/bring-your-ui/)를 사용하는 경우, 기본 제공 CAPTCHA 통합은 사용자 지정 프런트엔드에서 실행되지 않습니다. 사용자 지정 UI에서 CAPTCHA 제공업체 스크립트를 불러오고 챌린지를 실행한 뒤, 토큰을 `PUT /api/experience` 요청에 `captchaToken`으로 전송해야 합니다.
:::

## CAPTCHA 봇 보호 활성화 {#enabling-captcha-bot-protection}

다음 단계에 따라 사용자 흐름 (식별자 로그인, 비밀번호 로그인, 가입, 비밀번호 복구)에 CAPTCHA를 활성화하세요:

1. **설정으로 이동**: **콘솔 > 보안 > CAPTCHA**로 이동하여 **CAPTCHA 추가**를 클릭합니다.
2. **제공업체 선택**: 원하는 CAPTCHA 제공업체를 선택하고 **다음**을 클릭합니다.
3. **구성**: 페이지 왼쪽에 표시되는 안내에 따라 선택한 CAPTCHA 제공업체를 구성합니다.
4. **저장**: **저장 및 완료**를 클릭하여 설정을 적용합니다.
5. **CAPTCHA 활성화**: **보안 > CAPTCHA**로 돌아가서 **CAPTCHA 활성화**를 켜고 변경 사항을 저장합니다.

## CAPTCHA 통합 미리 보기 {#previewing-captcha-integration}

CAPTCHA 통합을 미리 보고 테스트하는 방법은 두 가지입니다:

1. **애플리케이션 사용**: 애플리케이션의 로그인, 가입 또는 비밀번호 복구 페이지로 이동하여 해당 사용자 작업을 시도합니다.
2. **데모 앱**: **시작하기**로 이동하여 제공된 데모 애플리케이션으로 CAPTCHA 기능을 테스트합니다.

[FCaptcha](/security/captcha/fcaptcha)와 같은 일부 제공업체는 눈에 보이는 챌린지 없이 실행됩니다. **콘솔 > [감사 로그](/developers/audit-logs)**에서 **CAPTCHA 확인 생성** 이벤트가 성공했는지 확인하세요.

## 지원되는 제공업체 {#supported-providers}

현재 다음 제공업체를 지원합니다:

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
- **[FCaptcha](/security/captcha/fcaptcha)**
