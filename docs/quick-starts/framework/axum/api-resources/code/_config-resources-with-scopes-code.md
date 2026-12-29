```rust title="src/main.rs"
let logto = LogtoConfig::new("<your-logto-endpoint>", "<your-application-id>")
    .with_app_secret("<your-application-secret>")
    // highlight-start
    .with_scopes([
        "shopping:read",
        "shopping:write",
        "store:read",
        "store:write",
    ])
    .with_resources([
        "https://shopping.your-app.com/api",
        "https://store.your-app.com/api",
    ]);
    // highlight-end
```
