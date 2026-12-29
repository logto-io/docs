The SDK stores the tokens of each signed-in user in the user session. Add a session layer from [`tower-sessions`](https://docs.rs/tower-sessions) to your app:

```rust title="src/main.rs"
use axum::{Router, routing::get};
use tower_sessions::{MemoryStore, SessionManagerLayer, cookie::SameSite};

#[tokio::main]
async fn main() {
    let sessions = SessionManagerLayer::new(MemoryStore::default())
        // Browsers don't send a `Strict` cookie when users return from Logto.
        .with_same_site(SameSite::Lax)
        // Allow plain HTTP for local development.
        .with_secure(false);

    let app = Router::new().route("/", get(home)).layer(sessions);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000")
        .await
        .unwrap();
    axum::serve(listener, app).await.unwrap();
}

async fn home() -> &'static str {
    "Hello, Logto!"
}
```

`SameSite::Lax` is required. The default of `tower-sessions` is `Strict`, and the sign-in fails with it.

:::note
Before you deploy your app to production:

- Replace `MemoryStore` with a persistent [session store](https://github.com/maxcountryman/tower-sessions#session-stores). `MemoryStore` loses all sessions when the app restarts.
- Remove `.with_secure(false)`, so that browsers only send the session cookie over HTTPS.

:::
