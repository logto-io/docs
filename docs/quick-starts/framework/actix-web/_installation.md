Create a project, or skip this step if you already have one:

```bash
cargo new my-app
cd my-app
```

Add the Logto SDK and the crates it works with:

```bash
cargo add logto-actix
cargo add actix-web@4 reqwest@0.13
cargo add actix-session@0.12.2 --features memory-session
cargo add tracing tracing-subscriber
```

| Crate                           | Used for                                                         |
| ------------------------------- | ---------------------------------------------------------------- |
| `logto-actix`                   | The Logto configuration, middleware and extractors for Actix Web |
| `actix-session`                 | The user session, where the SDK stores tokens                    |
| `reqwest`                       | The HTTP client that the SDK calls Logto with                    |
| `tracing`, `tracing-subscriber` | Printing errors in the terminal                                  |

:::note
Keep the versions of `actix-web`, `actix-session` and `reqwest` as above. Your app and the SDK share types from these crates, so both need the same versions.

Before Rust 1.95, Cargo can report that `parking_lot` isn't supported by your Rust version. Run `cargo update tokio --precise 1.54.2` to fix it.
:::
