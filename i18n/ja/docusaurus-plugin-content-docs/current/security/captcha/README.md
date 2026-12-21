---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# CAPTCHA によるボット対策

CAPTCHA によるボット対策は、ユーザーが人間であることを確認してユーザーフローを保護し、ボット攻撃を大幅に減らします。Logto は、Google reCAPTCHA Enterprise、Cloudflare Turnstile、Cap、GeeTest、Friendly Captcha などの主要なプロバイダーをサポートしています。

:::note
CAPTCHA は現在、テナント全体で有効 / 無効を切り替える設定として構成されています。フローやアクションごとの範囲設定はありません。サインイン、登録、パスワード回復のフォームで、インタラクションが開始または再初期化されるたびに実行されます（たとえば、パスワードの送信、ユーザー名登録の開始、フォームからの認証コード送信など）。認証コードの入力や、認証コード画面での **再送信** のクリックでは、現在のインタラクションが再利用され、新しいチャレンジは実行されません。

CAPTCHA は、ソーシャルサインイン、エンタープライズシングルサインオン (SSO)、[マジックリンク](/end-user-flows/one-time-token)、[パスキーサインイン](/end-user-flows/sign-up-and-sign-in/passkey-sign-in)には適用されません。
:::

:::note
[Bring your UI](/customization/bring-your-ui/) を使用する場合、組み込みの CAPTCHA 連携はカスタムフロントエンドでは実行されません。カスタム UI で CAPTCHA プロバイダーのスクリプトを読み込み、チャレンジを実行し、トークンを `PUT /api/experience` の `captchaToken` として送信する必要があります。
:::

## CAPTCHA によるボット対策を有効にする \{#enabling-captcha-bot-protection}

次の手順に従って、ユーザーフロー（識別子によるサインイン、パスワードによるサインイン、登録、パスワード回復）で CAPTCHA を有効にします。

1. **設定に移動**：**Console > Security > Bot protection** に移動します。
2. **プロバイダーを選択**：希望する CAPTCHA プロバイダー（例：Google reCAPTCHA Enterprise または Cloudflare Turnstile）を選択します。
3. **構成**：選択した CAPTCHA プロバイダーを構成するには、ページ左側の手順に従います。
4. **保存**：**保存して完了** をクリックして設定を適用します。
5. **（任意） CAPTCHA を有効にする**：プロバイダーを構成すると、セキュリティページで CAPTCHA が自動的に有効になります。必要に応じて、設定を手動で確認または調整することもできます。

## CAPTCHA 連携をプレビューする \{#previewing-captcha-integration}

CAPTCHA 連携をプレビューしてテストする方法は 2 つあります。

1. **アプリケーションを使用**：アプリケーションのサインイン、登録、またはパスワード回復ページに移動し、それぞれのユーザー操作を試します。
2. **デモアプリ**：**始める** に移動し、提供されているデモアプリケーションを使用して CAPTCHA の機能をテストします。

どちらの方法でも、CAPTCHA チャレンジが期待どおりに表示されることを確認してください。

## サポートされているプロバイダー \{#supported-providers}

現在、次のプロバイダーをサポートしています。

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
