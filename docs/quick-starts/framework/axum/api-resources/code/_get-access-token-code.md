```rust title="src/main.rs"
async fn products(client: LogtoClientRef) -> Result<String, StatusCode> {
    let access_token = client
        // highlight-next-line
        .get_access_token(Some("https://shopping.your-app.com/api"), None)
        .await
        .map_err(|error| {
            tracing::error!(%error, "failed to get the access token");
            StatusCode::UNAUTHORIZED
        })?;

    // Send the token to your API as a bearer token.
    Ok(format!("Got a token of {} bytes", access_token.len()))
}
```
