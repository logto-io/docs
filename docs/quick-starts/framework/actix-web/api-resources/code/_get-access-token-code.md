```rust title="src/main.rs"
async fn products(client: LogtoClientRef) -> impl Responder {
    match client
        .inner()
        // highlight-next-line
        .get_access_token(Some("https://shopping.your-app.com/api"), None)
        .await
    {
        // Send the token to your API as a bearer token.
        Ok(access_token) => {
            HttpResponse::Ok().body(format!("Got a token of {} bytes", access_token.len()))
        }
        Err(error) => {
            tracing::error!(%error, "failed to get the access token");
            HttpResponse::Unauthorized().finish()
        }
    }
}
```
