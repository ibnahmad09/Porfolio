use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::{CacheHeaders, Throttle};
use laravel::prelude::*;

use crate::http::handlers::{admin, contact, desktop};

pub fn routes(route: &mut Router) {
    route.get("/", desktop::show);
    route
        .post("/contact", contact::store)
        .middleware(Throttle::per_minute(5));

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/admin/login", admin::sessions::create);
        route
            .post("/admin/login", admin::sessions::store)
            .middleware(Throttle::per_minute(10));
    });

    route
        .middleware((Authenticate, CacheHeaders::new().no_store()))
        .group(|route| {
            route.post("/admin/logout", admin::sessions::destroy);
            route.get("/admin", admin::dashboard::show);

            route.get("/admin/profile", admin::profile::edit);
            route.post("/admin/profile", admin::profile::update);

            route.get("/admin/projects", admin::projects::index);
            route.post("/admin/projects", admin::projects::store);
            route.put("/admin/projects/{project}", admin::projects::update);
            route.delete("/admin/projects/{project}", admin::projects::destroy);

            route.get("/admin/experiences", admin::experiences::index);
            route.post("/admin/experiences", admin::experiences::store);
            route.put("/admin/experiences/{experience}", admin::experiences::update);
            route.delete("/admin/experiences/{experience}", admin::experiences::destroy);

            route.post(
                "/admin/experiences/{experience}/positions",
                admin::experience_positions::store,
            );
            route.put(
                "/admin/experience-positions/{experience_position}",
                admin::experience_positions::update,
            );
            route.delete(
                "/admin/experience-positions/{experience_position}",
                admin::experience_positions::destroy,
            );

            route.get("/admin/educations", admin::educations::index);
            route.post("/admin/educations", admin::educations::store);
            route.put("/admin/educations/{education}", admin::educations::update);
            route.delete("/admin/educations/{education}", admin::educations::destroy);

            route.get("/admin/skills", admin::skills::index);
            route.post("/admin/skills", admin::skills::store);
            route.put("/admin/skills/{skill_group}", admin::skills::update);
            route.delete("/admin/skills/{skill_group}", admin::skills::destroy);

            route.get("/admin/messages", admin::messages::index);
            route.patch("/admin/messages/{contact_message}", admin::messages::update);
            route.delete("/admin/messages/{contact_message}", admin::messages::destroy);
        });

    route.fallback(async || laravel::abort(404));
}
