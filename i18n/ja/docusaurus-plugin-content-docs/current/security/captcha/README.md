---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# CAPTCHA によるボット保護

CAPTCHA によるボット保護は、ユーザーが人間であることを確認してユーザーフローを保護し、ボット攻撃を大幅に減らします。Logto は Google reCAPTCHA Enterprise、Cloudflare Turnstile、Cap、GeeTest、Friendly Captcha などの主要プロバイダーに対応しています。

:::note
CAPTCHA は現在、テナント全体で有効または無効を切り替える設定です。フローやアクションごとに適用範囲を設定することはできません。サインイン、登録、パスワード回復フォームで、インタラクションが開始または再初期化されるたびに実行されます（たとえば、パスワードの送信、ユーザー名による登録の開始、フォームからの認証コードの送信など）。認証コードの入力や、認証コード画面での **再送信** のクリックでは、現在のインタラクションが再利用され、新しいチャレンジは実行されません。

CAPTCHA はソーシャルサインイン、エンタープライズ SSO、[マジックリンク](/end-user-flows/one-time-token)、[パスキーによるサインイン](/end-user-flows/sign-up-and-sign-in/passkey-sign-in)には適用されません。
:::

:::note
[Bring your UI](/customization/bring-your-ui/) を使用する場合、組み込みの CAPTCHA 統合はカスタムフロントエンドでは実行されません。カスタム UI で CAPTCHA プロバイダーのスクリプトを読み込み、チャレンジを実行し、トークンを `PUT /api/experience` の `captchaToken` として送信する必要があります。
:::

## CAPTCHA によるボット保護を有効にする \{#enabling-captcha-bot-protection}

以下の手順に従って、ユーザーフロー（識別子によるサインイン、パスワードによるサインイン、登録、パスワード回復）で CAPTCHA を有効にします。

1. **設定に移動**：**コンソール > セキュリティ > CAPTCHA** に移動し、**CAPTCHA を追加**をクリックします。
2. **プロバイダーを選択**：使用する CAPTCHA プロバイダーを選択し、**次へ**をクリックします。
3. **設定**：ページ左側の手順に従って、選択した CAPTCHA プロバイダーを設定します。
4. **保存**：**保存して完了**をクリックして、設定を適用します。
5. **CAPTCHA を有効化**：**セキュリティ > CAPTCHA** に戻り、**CAPTCHA を有効にする**をオンにして、変更を保存します。

## CAPTCHA 統合をプレビューする \{#previewing-captcha-integration}

CAPTCHA 統合をプレビューしてテストするには、次の 2 つの方法があります。

1. **アプリケーションを使用**：アプリケーションのサインイン、登録、またはパスワード回復ページに移動し、該当するユーザー操作を試します。
2. **デモアプリ**：**利用を開始**に移動し、提供されているデモアプリケーションで CAPTCHA の機能をテストします。

[FCaptcha](/security/captcha/fcaptcha) など、一部のプロバイダーはチャレンジを画面に表示せずに動作します。成功した **CAPTCHA 検証の作成**イベントが記録されていることを、**コンソール > [監査ログ](/developers/audit-logs)** で確認してください。

## 対応プロバイダー \{#supported-providers}

現在、次のプロバイダーに対応しています。

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
- **[FCaptcha](/security/captcha/fcaptcha)**
