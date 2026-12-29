```rust title="src/main.rs"
async fn organization(client: LogtoClientRef) -> impl Responder {
    match client
        .inner()
        // Replace the parameter with a valid organization ID.
        // Valid organization IDs for the user can be found in `user.claims.organizations`.
        // highlight-next-line
        .get_organization_token("<organization-id>")
        .await
    {
        Ok(organization_token) => {
            HttpResponse::Ok().body(format!("Got a token of {} bytes", organization_token.len()))
        }
        Err(error) => {
            tracing::error!(%error, "failed to get the organization token");
            HttpResponse::Unauthorized().finish()
        }
    }
}
```
