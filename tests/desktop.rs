use laravel::testing::prelude::*;

#[laravel::test]
async fn the_desktop_page_renders_with_security_headers(app: Application) {
    app.get("/")
        .await
        .assert_ok()
        .assert_header("x-frame-options", "DENY")
        .assert_header("x-content-type-options", "nosniff")
        .assert_header("referrer-policy", "strict-origin-when-cross-origin")
        .assert_header("permissions-policy", "camera=(), microphone=(), geolocation=()")
        .assert_header("cross-origin-opener-policy", "same-origin")
        .assert_inertia()
        .component("Desktop/Index");
}
