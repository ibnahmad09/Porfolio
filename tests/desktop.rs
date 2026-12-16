use laravel::testing::prelude::*;

#[laravel::test]
async fn the_desktop_page_renders(app: Application) {
    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Desktop/Index");
}
