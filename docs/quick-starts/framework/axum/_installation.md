Create a project, or skip this step if you already have one:

```bash
cargo new my-app
cd my-app
```

Add the Logto SDK and the crates it works with:

```bash
cargo add logto-axum
cargo add axum@0.8 tower-sessions@0.15 reqwest@0.13
cargo add tokio --features full
cargo add tracing tracing-subscriber
```

| Crate                           | Used for                                               |
| ------------------------------- | ------------------------------------------------------ |
| `logto-axum`                    | The Logto configuration, layer and extractors for Axum |
| `tower-sessions`                | The user session, where the SDK stores tokens          |
| `reqwest`                       | The HTTP client that the SDK calls Logto with          |
| `tracing`, `tracing-subscriber` | Printing errors in the terminal                        |

:::note
Keep the versions of `axum`, `tower-sessions` and `reqwest` as above. Your app and the SDK share types from these crates, so both need the same versions.
:::
