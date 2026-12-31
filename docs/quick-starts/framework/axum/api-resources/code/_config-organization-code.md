```rust title="src/main.rs"
let logto = LogtoConfig::new("<your-logto-endpoint>", "<your-application-id>")
    .with_app_secret("<your-application-secret>")
    // highlight-next-line
    .with_scopes(["urn:logto:scope:organizations"]);
```
