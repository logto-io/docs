---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# CAPTCHA 機器人防護

CAPTCHA 機器人防護可透過確認使用者是否為真人，協助保護你的使用者流程，大幅減少機器人攻擊。Logto 支援多家業界領先的服務提供者，例如 Google reCAPTCHA Enterprise、Cloudflare Turnstile、Cap、GeeTest 和 Friendly Captcha。

:::note
目前 CAPTCHA 是以租戶全域的開啟／關閉切換設定；沒有依流程或動作設定範圍的選項。當互動開始或重新初始化時，CAPTCHA 會在登入、註冊和密碼復原表單中執行（例如提交密碼、開始使用者名稱註冊，或從表單傳送驗證碼）。在驗證碼畫面輸入驗證碼或點選 **重新傳送**，會沿用目前的互動，不會觸發新的挑戰。

CAPTCHA 不適用於社交登入、企業級單一登入 (SSO)、[magic link](/end-user-flows/one-time-token) 或 [passkey 登入](/end-user-flows/sign-up-and-sign-in/passkey-sign-in)。
:::

:::note
如果你使用 [自帶 UI](/customization/bring-your-ui/)，內建的 CAPTCHA 整合不會在你的自訂前端執行。你的自訂 UI 必須載入 CAPTCHA 服務提供者的指令碼、執行挑戰，並將權杖以 `captchaToken` 傳送至 `PUT /api/experience`。
:::

## 啟用 CAPTCHA 機器人防護 \{#enabling-captcha-bot-protection}

請按照以下步驟，在使用者流程（識別符登入、密碼登入、註冊和密碼復原）中啟用 CAPTCHA：

1. **前往設定**：前往 **Console > Security > Bot protection**。
2. **選擇服務提供者**：選擇偏好的 CAPTCHA 服務提供者（例如 Google reCAPTCHA Enterprise 或 Cloudflare Turnstile）。
3. **設定**：按照頁面左側的指示設定所選的 CAPTCHA 服務提供者。
4. **儲存**：點選 **儲存並完成** 套用設定。
5. **（選用）啟用 CAPTCHA**：設定服務提供者後，系統會自動在安全性頁面啟用 CAPTCHA。不過，你可以視需要手動確認或調整設定。

## 預覽 CAPTCHA 整合 \{#previewing-captcha-integration}

你可以透過以下兩種方式預覽並測試 CAPTCHA 整合：

1. **使用你的應用程式**：前往應用程式的登入、註冊或密碼復原頁面，並嘗試執行相應的使用者操作。
2. **示範應用程式**：前往 **開始使用**，並使用提供的示範應用程式測試 CAPTCHA 功能。

請確認 CAPTCHA 挑戰在任一方式中都能如預期顯示。

## 支援的服務提供者 \{#supported-providers}

目前支援：

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
