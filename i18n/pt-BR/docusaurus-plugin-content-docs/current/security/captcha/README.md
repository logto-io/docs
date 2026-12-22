---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# Proteção contra bots com CAPTCHA

A proteção contra bots com CAPTCHA ajuda a proteger os fluxos dos usuários ao verificar se eles são humanos, reduzindo significativamente os ataques de bots. O Logto oferece suporte a provedores líderes, como Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest e Friendly Captcha.

:::note
Atualmente, o CAPTCHA é configurado como uma opção ativada ou desativada para todo o tenant; não há uma configuração de escopo por fluxo ou por ação. Ele é executado nos formulários de login, cadastro e recuperação de senha sempre que uma interação é iniciada ou reinicializada (por exemplo, ao enviar uma senha, iniciar o cadastro com nome de usuário ou enviar um código de verificação por um formulário). Inserir um código de verificação ou clicar em **Reenviar** na tela do código de verificação reutiliza a interação atual sem iniciar um novo desafio.

O CAPTCHA não se aplica a login social, SSO corporativo (SSO), [link mágico](/end-user-flows/one-time-token) ou [login com passkey](/end-user-flows/sign-up-and-sign-in/passkey-sign-in).
:::

:::note
Se você usa [Traga sua própria interface](/customization/bring-your-ui/), a integração de CAPTCHA integrada não é executada no seu frontend personalizado. Sua interface personalizada deve carregar o script do provedor de CAPTCHA, executar o desafio e enviar o token como `captchaToken` em `PUT /api/experience`.
:::

## Ativando a proteção contra bots com CAPTCHA {#enabling-captcha-bot-protection}

Siga estas etapas para ativar o CAPTCHA nos fluxos dos usuários (login com identificador, login com senha, cadastro e recuperação de senha):

1. **Acesse as configurações**: Vá para **Console > Segurança > Proteção contra bots**.
2. **Selecione um provedor**: Escolha seu provedor de CAPTCHA preferido (por exemplo, Google reCAPTCHA Enterprise ou Cloudflare Turnstile).
3. **Configuração**: Siga as instruções no lado esquerdo da página para configurar o provedor de CAPTCHA selecionado.
4. **Salve**: Clique em **Salvar e concluir** para aplicar suas configurações.
5. **(Opcional) Ative o CAPTCHA**: O CAPTCHA será ativado automaticamente na página de segurança assim que um provedor for configurado. No entanto, você pode verificar ou ajustar as configurações manualmente, conforme necessário.

## Visualizando a integração de CAPTCHA {#previewing-captcha-integration}

Você tem duas opções para visualizar e testar a integração de CAPTCHA:

1. **Use seu aplicativo**: Acesse as páginas de login, cadastro ou recuperação de senha do seu aplicativo e tente realizar as ações correspondentes.
2. **Aplicativo de demonstração**: Acesse **Comece agora** e use o aplicativo de demonstração fornecido para testar a funcionalidade do CAPTCHA.

Verifique se o desafio CAPTCHA aparece como esperado em qualquer uma das opções.

## Provedores compatíveis {#supported-providers}

Atualmente, oferecemos suporte a:

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
