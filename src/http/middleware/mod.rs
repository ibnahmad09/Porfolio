mod handle_inertia_requests;

use laravel::config::app::Environment;
use laravel::http::{Next, middleware};
use laravel::prelude::*;

pub use handle_inertia_requests::HandleInertiaRequests;

#[middleware]
pub async fn add_security_headers(request: Request, next: Next) -> Response {
    let mut response = next.run(request).await;

    response = response
        .with_header("x-frame-options", "DENY")
        .with_header("referrer-policy", "strict-origin-when-cross-origin")
        .with_header("permissions-policy", "camera=(), microphone=(), geolocation=()")
        .with_header("cross-origin-opener-policy", "same-origin");

    if matches!(laravel::config().app.env, Environment::Production) {
        response = response.with_header("strict-transport-security", "max-age=31536000; includeSubDomains");
    }

    response
}
