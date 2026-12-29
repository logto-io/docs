```rust title="src/main.rs"
use axum::http::StatusCode;
use logto_axum::LogtoClientRef;

// Add the `custom_data` scope to `LogtoConfig` first.
async fn custom_data(client: LogtoClientRef) -> Result<Response, StatusCode> {
    // highlight-next-line
    let user_info = client.fetch_user_info().await.map_err(|error| {
        tracing::error!(%error, "failed to fetch the user information");
        StatusCode::UNAUTHORIZED
    })?;

    Ok(Json(user_info.custom_data).into_response())
}
```
