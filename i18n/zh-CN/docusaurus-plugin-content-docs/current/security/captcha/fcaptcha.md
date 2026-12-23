---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha) 是一个开源、自托管的 CAPTCHA 提供商。Logto 内置的登录页面会在后台为每次受保护的提交请求一个新令牌。用户无需勾选复选框或解答谜题。

## 设置自托管实例 \{#set-up-a-self-hosted-instance}

按照 [FCaptcha 快速入门指南](https://docs.webdecoy.com/fcaptcha/quickstart/) 为 Logto 运行一个专用实例。启动服务器之前，运行两次 `openssl rand -hex 32` 以生成两个独立的密钥。在服务器上设置以下环境变量。如果使用 Docker，请通过 `-e` 将每个变量传递给容器。

- `FCAPTCHA_ALLOWED_HOSTNAMES`：Logto 登录页面的主机名，例如 `auth.example.com`，不包含协议或路径。如果用户在多个域名上登录，请用逗号分隔这些主机名。
- `FCAPTCHA_SITE_KEYS`：为 Logto 选择的公开站点密钥，例如 `logto`。
- `FCAPTCHA_SECRET`：使用第一个密钥对令牌签名。仅将其保存在 FCaptcha 服务器上。
- `FCAPTCHA_VERIFY_SECRET`：使用第二个密钥，以便 Logto 验证令牌。

将此实例部署到公开的 HTTPS URL，例如 `https://captcha.example.com`，以确保用户的浏览器和 Logto 服务器都能访问。确认 `https://captcha.example.com/ready` 返回 `{"status":"ok"}`。

## 配置 Logto \{#configure-logto}

前往 **Console > Security > CAPTCHA**，然后点击 **Add CAPTCHA**。选择 **FCaptcha**，点击 **Next**，并填写以下字段：

- **FCaptcha endpoint**：公开的基础 URL，例如 `https://captcha.example.com`。如果使用路径前缀，请将其包含在内（例如 `https://example.com/fcaptcha`）。Logto 会自动附加 `/siteverify`。请勿包含凭据、查询参数、片段或通配符。
- **Site key**：你在 `FCAPTCHA_SITE_KEYS` 中设置的站点密钥，例如 `logto`。
- **Secret key**：`FCAPTCHA_VERIFY_SECRET` 的值。请勿在此处填写签名密钥 (`FCAPTCHA_SECRET`)。

点击 **Save and Done**。

或者，也可以通过 Management API 使用 `PUT /api/captcha-provider` 配置提供商：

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

## 启用并测试 CAPTCHA \{#enable-and-test-captcha}

1. 返回 **Console > Security > CAPTCHA**，开启 **Enable CAPTCHA**，然后保存更改。
2. 在隐私浏览窗口中打开应用程序的登录页面，并使用密码登录。FCaptcha 会在不显示验证挑战的情况下运行。
3. 在 **Console > [审计日志](/developers/audit-logs)** 中，找到本次尝试对应的 **Create CAPTCHA verification** 事件 (`Interaction.Create.Captcha`)，并确认验证成功。

如果验证失败，请检查 `FCAPTCHA_ALLOWED_HOSTNAMES` 是否包含登录页面的主机名，以及验证密钥是否与 **Secret key** 一致。浏览器会访问 `/api/score`，而只有 Logto 服务器会调用 `/siteverify`。如果验证服务不可用，Logto 会阻止提交且不会重试。

## 使用你自己的 UI \{#bring-your-ui}

如果你使用[自带 UI](/customization/bring-your-ui/)，自定义登录页面必须自行请求令牌。从 `@webdecoy/fcaptcha-client` 导入默认导出的 `FCaptcha`，并使用你的 **Site key** 和 **FCaptcha endpoint** 调用 `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })`。

每次提交时，在返回的实例上调用 `execute('interaction')`。如果调用成功，请将返回的 `token` 作为 `captchaToken` 发送到 `PUT /api/experience`。Logto 会检查令牌的 action 是否为 `interaction`，以及其主机名是否与登录主机名匹配。请勿将两个密钥放在前端。
