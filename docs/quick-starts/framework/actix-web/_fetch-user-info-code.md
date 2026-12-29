```rust title="src/main.rs"
use logto_actix::LogtoClientRef;

// Add the `custom_data` scope to `LogtoConfig` first.
async fn custom_data(client: LogtoClientRef) -> impl Responder {
    // highlight-next-line
    match client.inner().fetch_user_info().await {
        Ok(user_info) => HttpResponse::Ok().json(user_info.custom_data),
        Err(error) => {
            tracing::error!(%error, "failed to fetch the user information");
            HttpResponse::Unauthorized().finish()
        }
    }
}
```
