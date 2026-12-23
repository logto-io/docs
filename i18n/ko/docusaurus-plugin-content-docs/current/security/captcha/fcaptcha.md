---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha)는 오픈 소스 자체 호스팅 CAPTCHA 제공자입니다. Logto의 기본 제공 로그인 페이지는 보호된 제출이 있을 때마다 백그라운드에서 새 토큰을 요청합니다. 사용자는 체크박스를 선택하거나 퍼즐을 풀 필요가 없습니다.

## 자체 호스팅 인스턴스 설정 \{#set-up-a-self-hosted-instance}

[FCaptcha 빠른 시작 가이드](https://docs.webdecoy.com/fcaptcha/quickstart/)에 따라 Logto 전용 인스턴스를 실행하세요. 서버를 시작하기 전에 `openssl rand -hex 32`를 두 번 실행하여 서로 다른 비밀 값을 생성하세요. 서버에 다음 환경 변수를 설정하세요. Docker를 사용하는 경우 각 변수를 `-e`로 컨테이너에 전달하세요.

- `FCAPTCHA_ALLOWED_HOSTNAMES`: 프로토콜이나 경로를 제외한 Logto 로그인 페이지의 호스트 이름입니다. 예: `auth.example.com`. 사용자가 여러 도메인에서 로그인하는 경우 호스트 이름을 쉼표로 구분하세요.
- `FCAPTCHA_SITE_KEYS`: Logto에 사용할 공개 사이트 키입니다. 예: `logto`.
- `FCAPTCHA_SECRET`: 첫 번째 비밀 값을 사용해 토큰에 서명하세요. 이 값은 FCaptcha 서버에만 보관하세요.
- `FCAPTCHA_VERIFY_SECRET`: 두 번째 비밀 값을 사용해 Logto에서 토큰을 확인하도록 설정하세요.

사용자의 브라우저와 Logto 서버 모두에서 연결할 수 있도록 `https://captcha.example.com`과 같은 공개 HTTPS URL로 인스턴스를 노출하세요. `https://captcha.example.com/ready`가 `{"status":"ok"}`를 반환하는지 확인하세요.

## Logto 설정 \{#configure-logto}

**Console > Security > CAPTCHA**로 이동해 **Add CAPTCHA**를 클릭하세요. **FCaptcha**를 선택하고 **Next**를 클릭한 다음, 다음 필드에 값을 입력하세요.

- **FCaptcha endpoint**: `https://captcha.example.com`과 같은 공개 기본 URL입니다. 경로 접두사를 사용하는 경우 포함하세요 (예: `https://example.com/fcaptcha`). Logto가 `/siteverify`를 자동으로 추가합니다. 사용자 인증 정보, 쿼리 매개변수, 프래그먼트, 와일드카드는 입력하지 마세요.
- **Site key**: `FCAPTCHA_SITE_KEYS`에 설정한 사이트 키입니다. 예: `logto`.
- **Secret key**: `FCAPTCHA_VERIFY_SECRET`의 값입니다. 서명 키 (`FCAPTCHA_SECRET`)는 여기에 입력하지 마세요.

**Save and Done**을 클릭하세요.

또는 `PUT /api/captcha-provider`를 사용해 Management API를 통해 제공자를 설정할 수 있습니다.

```json
{
  "config": {
    "type": "FCaptcha",
    "endpoint": "https://captcha.example.com",
    "siteKey": "logto",
    "secretKey": "<FCAPTCHA_VERIFY_SECRET>"
  }
}
```

## CAPTCHA 활성화 및 테스트 \{#enable-and-test-captcha}

1. **Console > Security > CAPTCHA**로 돌아가 **Enable CAPTCHA**를 켜고 변경 사항을 저장하세요.
2. 비공개 브라우저 창에서 애플리케이션 로그인 페이지를 열고 비밀번호로 로그인하세요. FCaptcha는 챌린지를 표시하지 않고 작동합니다.
3. **Console > [Audit logs](/developers/audit-logs)**에서 해당 시도의 **Create CAPTCHA verification** 이벤트 (`Interaction.Create.Captcha`)를 찾아 성공했는지 확인하세요.

인증에 실패하면 `FCAPTCHA_ALLOWED_HOSTNAMES`에 로그인 페이지의 호스트 이름이 포함되어 있는지, 확인용 비밀 값이 **Secret key**와 일치하는지 확인하세요. 브라우저는 `/api/score`에 연결하고, `/siteverify`는 Logto 서버만 호출합니다. 검증 서버를 사용할 수 없는 경우 Logto는 재시도하지 않고 제출을 차단합니다.

## UI 가져오기 \{#bring-your-ui}

[Bring your UI](/customization/bring-your-ui/)를 사용하는 경우 사용자 지정 로그인 페이지에서 직접 토큰을 요청해야 합니다. `@webdecoy/fcaptcha-client`에서 기본 내보내기로 `FCaptcha`를 가져온 다음, **Site key**와 **FCaptcha endpoint**를 사용해 `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })`를 호출하세요.

각 제출에 대해 반환된 인스턴스에서 `execute('interaction')`을 호출하세요. 성공하면 반환된 `token`을 `PUT /api/experience` 요청에 `captchaToken`으로 전송하세요. Logto는 토큰의 action이 `interaction`인지, 토큰의 호스트 이름이 로그인 호스트 이름과 일치하는지 확인합니다. 두 비밀 값 모두 프런트엔드에 노출하지 마세요.
