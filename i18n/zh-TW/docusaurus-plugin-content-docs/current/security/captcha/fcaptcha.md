---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha) 是開放原始碼、可自行代管的 CAPTCHA 服務提供者。Logto 內建的登入頁面會在背景中，為每次受保護的提交要求新的權杖。使用者不需要勾選核取方塊或解謎。

## 設定自行代管的執行個體 \{#set-up-a-self-hosted-instance}

按照 [FCaptcha 快速入門指南](https://docs.webdecoy.com/fcaptcha/quickstart/) 為 Logto 執行專用執行個體。啟動伺服器前，執行兩次 `openssl rand -hex 32` 以產生兩個獨立的密鑰。在伺服器上設定以下環境變數。若使用 Docker，請透過 `-e` 將各變數傳入容器。

- `FCAPTCHA_ALLOWED_HOSTNAMES`：Logto 登入頁面的主機名稱，例如 `auth.example.com`，不包含通訊協定或路徑。若使用者會在多個網域登入，請以逗號分隔各主機名稱。
- `FCAPTCHA_SITE_KEYS`：為 Logto 選擇的公開網站金鑰，例如 `logto`。
- `FCAPTCHA_SECRET`：使用第一個密鑰簽署權杖。請只將它保存在 FCaptcha 伺服器上。
- `FCAPTCHA_VERIFY_SECRET`：使用第二個密鑰，讓 Logto 驗證權杖。

將執行個體公開於 HTTPS 網址，例如 `https://captcha.example.com`，確保使用者的瀏覽器和 Logto 伺服器都能連線。確認 `https://captcha.example.com/ready` 回傳 `{"status":"ok"}`。

## 設定 Logto \{#configure-logto}

前往 **Console > Security > CAPTCHA**，然後點選 **Add CAPTCHA**。選取 **FCaptcha**，點選 **Next**，並填寫以下欄位：

- **FCaptcha endpoint**：公開的基底 URL，例如 `https://captcha.example.com`。若使用路徑前綴，請一併填入（例如 `https://example.com/fcaptcha`）。Logto 會自動附加 `/siteverify`。請勿填入認證資訊、查詢參數、片段或萬用字元。
- **Site key**：你在 `FCAPTCHA_SITE_KEYS` 中設定的網站金鑰，例如 `logto`。
- **Secret key**：`FCAPTCHA_VERIFY_SECRET` 的值。請勿在此輸入簽署金鑰（`FCAPTCHA_SECRET`）。

點選 **Save and Done**。

或者，也可以透過 Management API 使用 `PUT /api/captcha-provider` 設定服務提供者：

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

## 啟用並測試 CAPTCHA \{#enable-and-test-captcha}

1. 返回 **Console > Security > CAPTCHA**，開啟 **Enable CAPTCHA**，並儲存變更。
2. 在無痕瀏覽器視窗中開啟應用程式的登入頁面，並使用密碼登入。FCaptcha 會在不顯示挑戰的情況下執行。
3. 在 **Console > [稽核記錄](/developers/audit-logs)** 中，找到該次操作的 **Create CAPTCHA verification** 事件（`Interaction.Create.Captcha`），並確認事件成功。

若驗證失敗，請確認 `FCAPTCHA_ALLOWED_HOSTNAMES` 包含登入頁面的主機名稱，且驗證密鑰與 **Secret key** 相符。瀏覽器會連線至 `/api/score`，而只有 Logto 伺服器會呼叫 `/siteverify`。若驗證服務無法使用，Logto 會封鎖提交，且不會重試。

## 自帶 UI \{#bring-your-ui}

如果你使用 [自帶 UI（Bring your UI）](/customization/bring-your-ui/)，自訂登入頁面必須自行要求權杖。從 `@webdecoy/fcaptcha-client` 匯入預設匯出的 `FCaptcha`，並使用你的 **Site key** 和 **FCaptcha endpoint** 呼叫 `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })`。

每次提交時，請在回傳的執行個體上呼叫 `execute('interaction')`。若呼叫成功，請在 `PUT /api/experience` 中將回傳的 `token` 作為 `captchaToken` 傳送。Logto 會確認權杖的 action 為 `interaction`，且其主機名稱與登入主機名稱相符。請勿將這兩個密鑰放在前端。
