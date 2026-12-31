`LogtoUser` doesn't reject visitors who are not signed in. Check `is_authenticated` in each handler that needs a user, and send other visitors to the sign-in route:

```rust title="src/main.rs"
use actix_web::{HttpResponse, http::header};

async fn protected(user: LogtoUser) -> HttpResponse {
    if !user.is_authenticated {
        // Come back to this page after the sign-in.
        return HttpResponse::Found()
            .insert_header((header::LOCATION, "/sign-in?redirect_to=/protected"))
            .finish();
    }

    HttpResponse::Ok().body("Only signed-in users can see this page.")
}
```

Then add the route to your app:

```rust title="src/main.rs"
App::new()
    .app_data(config.clone())
    .app_data(http_client.clone())
    .route("/", web::get().to(home))
    // highlight-next-line
    .route("/protected", web::get().to(protected))
    .wrap(from_fn(with_logto))
    .wrap(sessions)
```

Add the routes of the handlers in the rest of this guide in the same way.
