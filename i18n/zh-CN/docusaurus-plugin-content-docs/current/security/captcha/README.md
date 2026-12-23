---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# CAPTCHA 机器人防护

CAPTCHA 机器人防护通过验证用户是否为真人，帮助保护用户流程，显著减少机器人攻击。Logto 支持 Google reCAPTCHA Enterprise、Cloudflare Turnstile、Cap、GeeTest 和 Friendly Captcha 等主流提供商。

:::note
目前，CAPTCHA 配置为适用于整个租户的开关；不支持按流程或操作单独设置。每当交互开始或重新初始化时（例如提交密码、开始用户名注册或在表单中发送验证码），CAPTCHA 都会在登录、注册和密码恢复表单上运行。在验证码页面输入验证码或点击 **重新发送**，会复用当前交互，不会触发新的验证。

CAPTCHA 不适用于社交登录、企业单点登录 (SSO)、[魔法链接](/end-user-flows/one-time-token)或[通行密钥登录](/end-user-flows/sign-up-and-sign-in/passkey-sign-in)。
:::

:::note
如果你使用[自带 UI](/customization/bring-your-ui/)，内置的 CAPTCHA 集成不会在你的自定义前端中运行。你的自定义 UI 必须加载 CAPTCHA 提供商脚本、执行验证，并在 `PUT /api/experience` 请求中将令牌作为 `captchaToken` 发送。
:::

## 启用 CAPTCHA 机器人防护 {#enabling-captcha-bot-protection}

按照以下步骤为用户流程（标识符登录、密码登录、注册和密码恢复）启用 CAPTCHA：

1. **前往设置**：进入 **控制台 > 安全 > CAPTCHA**，然后点击 **添加 CAPTCHA**。
2. **选择提供商**：选择你偏好的 CAPTCHA 提供商，然后点击 **下一步**。
3. **配置**：按照页面左侧的说明配置所选的 CAPTCHA 提供商。
4. **保存**：点击 **保存并完成** 以应用设置。
5. **启用 CAPTCHA**：返回 **安全 > CAPTCHA**，开启 **启用 CAPTCHA**，然后保存更改。

## 预览 CAPTCHA 集成 {#previewing-captcha-integration}

你可以通过以下两种方式预览和测试 CAPTCHA 集成：

1. **使用你的应用程序**：前往应用程序的登录、注册或密码恢复页面，并尝试相应的用户操作。
2. **演示应用程序**：前往 **开始使用**，使用提供的演示应用程序测试 CAPTCHA 功能。

某些提供商（例如 [FCaptcha](/security/captcha/fcaptcha)）无需显示验证挑战即可运行。请在 **控制台 > [审计日志](/developers/audit-logs)** 中检查是否有成功的 **创建 CAPTCHA 验证**事件。

## 支持的提供商 {#supported-providers}

目前支持：

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
- **[FCaptcha](/security/captcha/fcaptcha)**
