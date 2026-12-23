---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha) は、オープンソースのセルフホスト型 CAPTCHA プロバイダーです。Logto の組み込みサインインページは、保護対象の送信ごとにバックグラウンドで新しいトークンをリクエストします。ユーザーがチェックボックスを選択したり、パズルを解いたりする必要はありません。

## セルフホストインスタンスのセットアップ \{#set-up-a-self-hosted-instance}

[FCaptcha のクイックスタート](https://docs.webdecoy.com/fcaptcha/quickstart/)に従って、Logto 専用のインスタンスを実行します。サーバーを起動する前に、`openssl rand -hex 32` を 2 回実行して、独立したシークレットを 2 つ生成します。サーバーで次の環境変数を設定します。Docker を使用する場合は、各変数を `-e` でコンテナに渡します。

- `FCAPTCHA_ALLOWED_HOSTNAMES`：Logto サインインページのホスト名（例：`auth.example.com`）。プロトコルやパスは含めません。ユーザーが複数のドメインでサインインする場合は、ホスト名をカンマで区切ります。
- `FCAPTCHA_SITE_KEYS`：Logto 用に選択した公開サイトキー（例：`logto`）。
- `FCAPTCHA_SECRET`：最初のシークレットを使用してトークンに署名します。FCaptcha サーバーにのみ保管してください。
- `FCAPTCHA_VERIFY_SECRET`：2 つ目のシークレットを使用して、Logto がトークンを検証できるようにします。

ユーザーのブラウザーと Logto サーバーの両方からアクセスできる、`https://captcha.example.com` のような公開 HTTPS URL でインスタンスを公開します。`https://captcha.example.com/ready` が `{"status":"ok"}` を返すことを確認してください。

## Logto の設定 \{#configure-logto}

**Console > Security > CAPTCHA** に移動し、**Add CAPTCHA** をクリックします。**FCaptcha** を選択して **Next** をクリックし、次の項目を入力します：

- **FCaptcha endpoint**：`https://captcha.example.com` のような公開ベース URL。パスプレフィックスを使用する場合は、それも含めます（例：`https://example.com/fcaptcha`）。Logto が自動的に `/siteverify` を追加します。認証情報、クエリパラメーター、フラグメント、ワイルドカードは含めないでください。
- **Site key**：`FCAPTCHA_SITE_KEYS` に設定したサイトキー（例：`logto`）。
- **Secret key**：`FCAPTCHA_VERIFY_SECRET` の値。署名キー（`FCAPTCHA_SECRET`）はここに入力しないでください。

**Save and Done** をクリックします。

または、`PUT /api/captcha-provider` を使用して Management API 経由でプロバイダーを設定できます：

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

## CAPTCHA を有効化してテストする \{#enable-and-test-captcha}

1. **Console > Security > CAPTCHA** に戻り、**Enable CAPTCHA** をオンにして変更を保存します。
2. プライベートブラウザーウィンドウでアプリケーションのサインインページを開き、パスワードでサインインします。FCaptcha はチャレンジを表示せずに動作します。
3. **Console > [監査ログ](/developers/audit-logs)** で、その試行の **Create CAPTCHA verification** イベント（`Interaction.Create.Captcha`）を見つけ、成功したことを確認します。

検証に失敗した場合は、`FCAPTCHA_ALLOWED_HOSTNAMES` にサインインページのホスト名が含まれていることと、検証用シークレットが **Secret key** と一致していることを確認します。ブラウザーは `/api/score` に接続し、`/siteverify` を呼び出すのは Logto サーバーのみです。検証サービスが利用できない場合、Logto は再試行せずに送信をブロックします。

## UI を持ち込む \{#bring-your-ui}

[Bring your UI](/customization/bring-your-ui/) を使用する場合、カスタムサインインページでトークンをリクエストする必要があります。`@webdecoy/fcaptcha-client` からデフォルトエクスポートとして `FCaptcha` をインポートし、**Site key** と **FCaptcha endpoint** を指定して `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })` を呼び出します。

送信ごとに、返されたインスタンスで `execute('interaction')` を呼び出します。成功した場合は、返された `token` を `PUT /api/experience` の `captchaToken` として送信します。Logto は、トークンのアクションが `interaction` であり、ホスト名がサインインのホスト名と一致することを確認します。2 つのシークレットをフロントエンドに含めないでください。
