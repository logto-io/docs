The `with_logto` middleware adds these routes to your app, so you don't need to write handlers for them:

| Route       | Description                                                                |
| ----------- | -------------------------------------------------------------------------- |
| `/sign-in`  | Redirects the user to the Logto sign-in page                               |
| `/sign-up`  | Same as `/sign-in`, but shows the register page first                      |
| `/callback` | Completes the sign-in. This is the redirect URI you added to Logto Console |
| `/sign-out` | Clears the user's tokens in your app and ends the user's session in Logto  |

To use them, link to them from your pages. The `LogtoUser` extractor tells you whether the user is signed in. Replace the `home` handler with the following code:

```rust title="src/main.rs"
use actix_web::web::Html;
use logto_actix::LogtoUser;

async fn home(user: LogtoUser) -> impl Responder {
    if user.is_authenticated {
        Html::new(r#"<p>You are signed in.</p><a href="/sign-out?redirect_to=/">Sign out</a>"#)
    } else {
        Html::new(r#"<a href="/sign-in">Sign in</a> or <a href="/sign-up">sign up</a>"#)
    }
}
```

Add `redirect_to` to the sign-in, sign-up or sign-out link to choose the page that users land on afterwards. The value must be a path in your app.

- After signing in or up, users land on `/` by default.
- After signing out, users stay on a Logto page by default. With `redirect_to=/`, they return to `http://localhost:3000/`. This full URL must be one of the post sign-out redirect URIs in Logto Console.

To change the paths of the routes, use the methods of `LogtoActixConfig`, such as `with_sign_in_path` and `with_callback_path`. If you change the callback path, update the redirect URI in Logto Console too.
