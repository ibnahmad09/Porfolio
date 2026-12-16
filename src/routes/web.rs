use laravel::prelude::*;

use crate::http::handlers::desktop;

pub fn routes(route: &mut Router) {
    route.get("/", desktop::show);

    route.fallback(async || laravel::abort(404));
}
