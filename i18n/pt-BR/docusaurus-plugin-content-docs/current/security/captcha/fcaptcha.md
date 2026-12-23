---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha) é um provedor de CAPTCHA de código aberto e auto-hospedado. A página de login integrada do Logto solicita um novo token em segundo plano para cada envio protegido. Os usuários não precisam marcar uma caixa de seleção nem resolver um desafio.

## Configure uma instância auto-hospedada {#set-up-a-self-hosted-instance}

Siga o [guia de início rápido do FCaptcha](https://docs.webdecoy.com/fcaptcha/quickstart/) para executar uma instância dedicada para o Logto. Antes de iniciar o servidor, execute `openssl rand -hex 32` duas vezes para gerar dois segredos independentes. Defina as seguintes variáveis de ambiente no servidor. Se usar o Docker, passe cada variável para o contêiner com `-e`.

- `FCAPTCHA_ALLOWED_HOSTNAMES`: O nome do host da página de login do Logto, como `auth.example.com`, sem o protocolo nem o caminho. Se os usuários fizerem login em vários domínios, separe os nomes dos hosts com vírgulas.
- `FCAPTCHA_SITE_KEYS`: Uma chave de site pública que você escolher para o Logto, como `logto`.
- `FCAPTCHA_SECRET`: Use o primeiro segredo para assinar tokens. Mantenha-o somente no servidor FCaptcha.
- `FCAPTCHA_VERIFY_SECRET`: Use o segundo segredo para permitir que o Logto verifique os tokens.

Disponibilize a instância em uma URL HTTPS pública, como `https://captcha.example.com`, que possa ser acessada tanto pelo navegador do usuário quanto pelo servidor do Logto. Verifique se `https://captcha.example.com/ready` retorna `{"status":"ok"}`.

## Configure o Logto {#configure-logto}

Acesse **Console > Segurança > CAPTCHA** e clique em **Adicionar CAPTCHA**. Selecione **FCaptcha**, clique em **Avançar** e preencha os seguintes campos:

- **Endpoint do FCaptcha**: A URL base pública, como `https://captcha.example.com`. Se usar um prefixo de caminho, inclua-o (por exemplo, `https://example.com/fcaptcha`). O Logto acrescenta `/siteverify` automaticamente. Omita credenciais, parâmetros de consulta, fragmentos e curingas.
- **Chave de site**: A chave de site definida em `FCAPTCHA_SITE_KEYS`, como `logto`.
- **Chave secreta**: O valor de `FCAPTCHA_VERIFY_SECRET`. Nunca insira a chave de assinatura (`FCAPTCHA_SECRET`) aqui.

Clique em **Salvar e concluir**.

Como alternativa, configure o provedor pela Management API com `PUT /api/captcha-provider`:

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

## Ative e teste o CAPTCHA {#enable-and-test-captcha}

1. Volte para **Console > Segurança > CAPTCHA**, ative **Habilitar CAPTCHA** e salve as alterações.
2. Abra a página de login do seu aplicativo em uma janela de navegação privativa e faça login com uma senha. O FCaptcha é executado sem exibir um desafio.
3. Em **Console > [Registros de auditoria](/developers/audit-logs)**, encontre o evento **Criar verificação de CAPTCHA** (`Interaction.Create.Captcha`) dessa tentativa e confirme que ele foi bem-sucedido.

Se a verificação falhar, confira se `FCAPTCHA_ALLOWED_HOSTNAMES` inclui o nome do host da página de login e se o segredo de verificação corresponde à **Chave secreta**. O navegador acessa `/api/score`, enquanto somente o servidor do Logto chama `/siteverify`. Se o verificador estiver indisponível, o Logto bloqueia o envio sem tentar novamente.

## Traga sua interface {#bring-your-ui}

Se você usar [Traga sua interface](/customization/bring-your-ui/), sua página de login personalizada deverá solicitar o token por conta própria. Importe `FCaptcha` como exportação padrão de `@webdecoy/fcaptcha-client` e chame `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })` com sua **Chave de site** e o **Endpoint do FCaptcha**.

Chame `execute('interaction')` na instância retornada a cada envio. Se a chamada for bem-sucedida, envie o `token` retornado como `captchaToken` em `PUT /api/experience`. O Logto verifica se a ação do token é `interaction` e se o nome do host corresponde ao da página de login. Mantenha os dois segredos fora do seu frontend.
