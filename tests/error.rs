use laravel::testing::prelude::*;

#[laravel::test]
async fn a_missing_page_renders_the_error_screen(app: Application) {
    app.get("/does-not-exist")
        .await
        .assert_not_found()
        .assert_inertia()
        .component("Error");
}
