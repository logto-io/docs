The SDK stores the tokens of each signed-in user in the user session. Add the session middleware from [`actix-session`](https://docs.rs/actix-session) to your app:

```rust title="src/main.rs"
use actix_session::{SessionMiddleware, storage::MemorySessionStore};
use actix_web::{App, HttpServer, Responder, cookie::Key, web};

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    // Create these outside the closure, so that all workers share them.
    let session_store = MemorySessionStore::new();
    let session_key = Key::generate();

    HttpServer::new(move || {
        let sessions = SessionMiddleware::builder(session_store.clone(), session_key.clone())
            // Allow plain HTTP for local development.
            .cookie_secure(false)
            .build();

        App::new().route("/", web::get().to(home)).wrap(sessions)
    })
    .bind("127.0.0.1:3000")?
    .run()
    .await
}

async fn home() -> impl Responder {
    "Hello, Logto!"
}
```

:::caution
Use a session store that keeps the data on the server, as in this example. We do NOT recommend `CookieSessionStore`. It keeps the tokens in the cookie, and browsers drop cookies over 4 KB. A session can reach this limit after a few access tokens.
:::

:::note
Before you deploy your app to production:

- Replace `MemorySessionStore` with a persistent store, such as [`RedisSessionStore`](https://docs.rs/actix-session/latest/actix_session/storage/struct.RedisSessionStore.html). `MemorySessionStore` loses all sessions when the app restarts.
- Load a fixed key of at least 64 bytes with `Key::from` instead of `Key::generate`. A new key at each start signs all users out.
- Remove `.cookie_secure(false)`, so that browsers only send the session cookie over HTTPS.

:::

Keep the default `SameSite=Lax` of the session cookie. Browsers don't send a `Strict` cookie when users return from Logto, so the sign-in fails with it.
