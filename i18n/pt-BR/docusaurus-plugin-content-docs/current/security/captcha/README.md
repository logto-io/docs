---
slug: /security/captcha
sidebar_label: CAPTCHA
sidebar_position: 2
---

# Proteção contra bots com CAPTCHA

A proteção contra bots com CAPTCHA ajuda a proteger os fluxos dos usuários verificando se eles são humanos, reduzindo significativamente os ataques de bots. O Logto é compatível com provedores líderes, como Google reCAPTCHA Enterprise, Cloudflare Turnstile, Cap, GeeTest e Friendly Captcha.

:::note
Atualmente, o CAPTCHA é configurado como uma opção para ativar ou desativar em todo o tenant; não há uma configuração de escopo por fluxo ou por ação. Ele é executado nos formulários de login, cadastro e recuperação de senha sempre que uma interação é iniciada ou reinicializada (por exemplo, ao enviar uma senha, iniciar o cadastro com nome de usuário ou enviar um código de verificação por um formulário). Inserir um código de verificação ou clicar em **Reenviar** na tela do código de verificação reutiliza a interação atual sem iniciar um novo desafio.

O CAPTCHA não se aplica ao login social, ao SSO corporativo (SSO), ao [link mágico](/end-user-flows/one-time-token) nem ao [login com passkey](/end-user-flows/sign-up-and-sign-in/passkey-sign-in).
:::

:::note
Se você usar [Traga sua interface](/customization/bring-your-ui/), a integração de CAPTCHA integrada não será executada no seu frontend personalizado. Sua interface personalizada deve carregar o script do provedor de CAPTCHA, executar o desafio e enviar o token como `captchaToken` em `PUT /api/experience`.
:::

## Ativar a proteção contra bots com CAPTCHA {#enabling-captcha-bot-protection}

Siga estas etapas para ativar o CAPTCHA nos fluxos dos usuários (login com identificador, login com senha, cadastro e recuperação de senha):

1. **Acessar as configurações**: Acesse **Console > Segurança > CAPTCHA** e clique em **Adicionar CAPTCHA**.
2. **Selecionar um provedor**: Escolha seu provedor de CAPTCHA preferido e clique em **Avançar**.
3. **Configuração**: Siga as instruções no lado esquerdo da página para configurar o provedor de CAPTCHA selecionado.
4. **Salvar**: Clique em **Salvar e concluir** para aplicar suas configurações.
5. **Ativar o CAPTCHA**: Volte para **Segurança > CAPTCHA**, ative **Ativar CAPTCHA** e salve as alterações.

## Visualizar a integração de CAPTCHA {#previewing-captcha-integration}

Há duas opções para visualizar e testar a integração de CAPTCHA:

1. **Usar seu aplicativo**: Acesse as páginas de login, cadastro ou recuperação de senha do seu aplicativo e tente realizar as ações correspondentes.
2. **Aplicativo de demonstração**: Acesse **Começar** e use o aplicativo de demonstração fornecido para testar a funcionalidade do CAPTCHA.

Alguns provedores, como o [FCaptcha](/security/captcha/fcaptcha), funcionam sem um desafio visível. Verifique **Console > [Registros de auditoria](/developers/audit-logs)** para confirmar se ocorreu um evento **Criar verificação de CAPTCHA** com sucesso.

## Provedores compatíveis {#supported-providers}

Atualmente, oferecemos suporte a:

- **Google reCAPTCHA Enterprise**
- **Cloudflare Turnstile**
- **[GeeTest](/security/captcha/geetest)**
- **[Friendly Captcha](/security/captcha/friendly-captcha)**
- **[Cap](/security/captcha/cap)**
- **[FCaptcha](/security/captcha/fcaptcha)**
