```rust title="src/main.rs"
async fn organization(client: LogtoClientRef) -> Result<String, StatusCode> {
    // Replace the parameter with a valid organization ID.
    // Valid organization IDs for the user can be found in `user.claims.organizations`.
    let organization_token = client
        // highlight-next-line
        .get_organization_token("<organization-id>")
        .await
        .map_err(|error| {
            tracing::error!(%error, "failed to get the organization token");
            StatusCode::UNAUTHORIZED
        })?;

    Ok(format!("Got a token of {} bytes", organization_token.len()))
}
```
