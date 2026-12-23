---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# CAPTCHA 機器人防護

CAPTCHA 機器人防護會驗證使用者是否為真人，協助保護使用者流程，大幅減少機器人攻擊。Logto 支援 Google reCAPTCHA Enterprise、Cloudflare Turnstile、Cap、GeeTest 和 Friendly Captcha 等領先服務供應商。

:::note
目前 CAPTCHA 是以租用戶為單位的開啟 / 關閉設定，無法個別設定流程或動作範圍。只要開始或重新初始化互動，CAPTCHA 就會在登入、註冊和密碼復原表單中執行（例如提交密碼、開始使用者名稱註冊，或從表單傳送驗證碼）。在驗證碼畫面輸入驗證碼或點選 **重新傳送**，會沿用目前的互動，不會觸發新的驗證挑戰。

CAPTCHA 不適用於社交登入、企業級單一登入 (SSO)、[魔術連結](/end-user-flows/one-time-token)或[通行密鑰登入](/end-user-flows/sign-up-and-sign-in/passkey-sign-in)。
:::

:::note
如果你使用[自訂 UI](/customization/bring-your-ui/)，內建的 CAPTCHA 整合不會在你的自訂前端執行。你的自訂 UI 必須載入 CAPTCHA 服務供應商的指令碼、執行驗證挑戰，並將權杖以 `captchaToken` 傳送至 `PUT /api/experience`。
:::

## 啟用 CAPTCHA 機器人防護 \{#enabling-captcha-bot-protection}

按照以下步驟，在使用者流程（識別碼登入、密碼登入、註冊和密碼復原）中啟用 CAPTCHA：

1. **前往設定**：前往 **主控台 > 安全性 > CAPTCHA**，然後點選 **新增 CAPTCHA**。
2. **選取服務供應商**：選擇偏好的 CAPTCHA 服務供應商，然後點選 **下一步**。
3. **設定**：按照頁面左側的指示設定所選的 CAPTCHA 服務供應商。
4. **儲存**：點選 **儲存並完成**，套用設定。
5. **啟用 CAPTCHA**：返回 **安全性 > CAPTCHA**，開啟 **啟用 CAPTCHA**，並儲存變更。

## 預覽 CAPTCHA 整合 \{#previewing-captcha-integration}

你可以透過以下兩種方式預覽並測試 CAPTCHA 整合：

1. **使用你的應用程式**：前往應用程式的登入、註冊或密碼復原頁面，並嘗試執行相應的使用者操作。
2. **示範應用程式**：前往 **開始使用**，並使用提供的示範應用程式測試 CAPTCHA 功能。

某些服務供應商（例如 [FCaptcha](/security/captcha/fcaptcha)）不會顯示驗證挑戰。請前往 **主控台 > [稽核記錄](/developers/audit-logs)**，確認是否有成功的 **建立 CAPTCHA 驗證**事件。

## 支援的服務供應商 \{#supported-providers}

目前支援：

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
- **[FCaptcha](/security/captcha/fcaptcha)**
