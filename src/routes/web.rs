use laravel::http::middleware::Throttle;
use laravel::prelude::*;

use crate::http::handlers::{contact, desktop};

pub fn routes(route: &mut Router) {
    route.get("/", desktop::show);
    route
        .post("/contact", contact::store)
        .middleware(Throttle::per_minute(5));

    route.fallback(async || laravel::abort(404));
}
