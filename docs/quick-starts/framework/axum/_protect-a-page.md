`LogtoUser` doesn't reject visitors who are not signed in. Check `is_authenticated` in each handler that needs a user, and send other visitors to the sign-in route:

```rust title="src/main.rs"
use axum::response::{IntoResponse, Redirect, Response};

async fn protected(user: LogtoUser) -> Response {
    if !user.is_authenticated {
        // Come back to this page after the sign-in.
        return Redirect::to("/sign-in?redirect_to=/protected").into_response();
    }

    "Only signed-in users can see this page.".into_response()
}
```

Then add the route before the layers:

```rust title="src/main.rs"
let app = Router::new()
    .route("/", get(home))
    // highlight-next-line
    .route("/protected", get(protected))
    .layer(LogtoLayer::new(config, http_client))
    .layer(sessions);
```

Add the routes of the handlers in the rest of this guide in the same way. Routes that you add after `LogtoLayer` can't use the SDK.
