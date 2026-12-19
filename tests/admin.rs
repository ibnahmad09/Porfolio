use app::models::{ContactMessage, Education, Experience, Project, SkillGroup, User};
use laravel::http::client::Attachment;
use laravel::mail;
use laravel::model::create;
use laravel::storage;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_are_redirected_to_admin_login(app: Application) {
    app.get("/admin").await.assert_redirect_to("/admin/login");
}

#[laravel::test]
async fn admin_can_login_and_view_dashboard(app: Application) -> laravel::Result<()> {
    let user = create!(User {
        name: "Admin",
        email: "admin@example.com",
        password: "secret-password",
    })
    .await?;

    app.post("/admin/login")
        .header("X-Inertia", "true")
        .json(json!({
            "email": "admin@example.com",
            "password": "secret-password",
            "remember": false
        }))
        .await
        .assert_redirect_to("/admin");

    app.get("/admin")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Admin/Dashboard")
        .has("stats");

    Ok(())
}

#[laravel::test]
async fn admin_can_create_update_and_delete_project_with_uploaded_image(app: Application) -> laravel::Result<()> {
    let disk = storage::fake("public")?;
    let user = User::factory().create().await?;

    app.post("/admin/projects")
        .acting_as(&user)
        .form([
            ("project_name", "Klinik Demo"),
            ("description", "Website klinik modern"),
            ("made_with", "Wordpress, Canva"),
            ("link", "https://demo.example.com"),
            ("sort_order", "1"),
        ])
        .attach("image", Attachment::fake_image("preview.png", 10, 10))
        .await
        .assert_redirect();

    let project = Project::query()
        .filter(Project::project_name.eq("Klinik Demo"))
        .first()
        .await?
        .expect("project created");

    let stored_path = project.image_path.clone().expect("image stored");
    disk.assert_exists(&stored_path).await;
    assert_eq!(project.made_with.0, vec!["Wordpress", "Canva"]);

    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Desktop/Index")
        .has("portfolio.projects");

    app.put(format!("/admin/projects/{}", project.id))
        .acting_as(&user)
        .form([
            ("project_name", "Klinik Demo Updated"),
            ("description", "Deskripsi baru"),
            ("made_with", "React, Rust"),
            ("link", "https://updated.example.com"),
            ("image_url", "https://cdn.example.com/cover.png"),
            ("sort_order", "2"),
        ])
        .await
        .assert_redirect();

    let updated = Project::find_or_fail(project.id).await?;
    assert_eq!(updated.project_name, "Klinik Demo Updated");
    assert_eq!(updated.image_url.as_deref(), Some("https://cdn.example.com/cover.png"));

    app.delete(format!("/admin/projects/{}", project.id))
        .acting_as(&user)
        .await
        .assert_redirect();

    app.assert_model_missing(&project).await;
    disk.assert_missing(&stored_path).await;

    Ok(())
}

#[laravel::test]
async fn admin_can_manage_profile_education_experience_and_skills(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/admin/profile")
        .acting_as(&user)
        .form([
            ("first_name", "Aditya"),
            ("last_name", "Mulyana"),
            ("email", "aditya@example.com"),
            ("github", "ibnahmad09"),
            ("linkedin", "in/aditya"),
            ("intro", "Full Stack Developer"),
            ("description", "Membangun aplikasi web"),
            ("outro", "Mari berkolaborasi"),
        ])
        .await
        .assert_redirect();

    app.assert_database_has(
        "profiles",
        json!({ "first_name": "Aditya", "email": "aditya@example.com" }),
    )
    .await;

    app.post("/admin/educations")
        .acting_as(&user)
        .form([
            ("institute_name", "USTI"),
            ("degree", "Sistem Informasi"),
            ("year", "2021 - 2025"),
            ("sort_order", "1"),
        ])
        .await
        .assert_redirect();

    let edu = Education::query().first().await?.expect("education created");
    assert_eq!(edu.institute_name, "USTI");

    app.post("/admin/experiences")
        .acting_as(&user)
        .form([
            ("organization", "Assist.id"),
            ("start_date", "Maret 2026"),
            ("end_date", "Sekarang"),
            ("sort_order", "1"),
        ])
        .await
        .assert_redirect();

    let exp = Experience::query().first().await?.expect("experience created");
    app.post(format!("/admin/experiences/{}/positions", exp.id))
        .acting_as(&user)
        .form([
            ("position_name", "Web Designer"),
            ("start_date", "Maret 2026"),
            ("end_date", "Sekarang"),
            ("description", "Membuat website klinik"),
            ("sort_order", "1"),
        ])
        .await
        .assert_redirect();

    app.assert_database_has(
        "experience_positions",
        json!({ "experience_id": exp.id, "position_name": "Web Designer" }),
    )
    .await;

    app.post("/admin/skills")
        .acting_as(&user)
        .form([
            ("name", "Backend"),
            ("values", "Rust, Laravel, SQLite"),
            ("sort_order", "1"),
        ])
        .await
        .assert_redirect();

    let skill = SkillGroup::query().first().await?.expect("skill created");
    assert_eq!(skill.values.0, vec!["Rust", "Laravel", "SQLite"]);

    Ok(())
}

#[laravel::test]
async fn contact_messages_are_saved_and_manageable_in_admin(app: Application) -> laravel::Result<()> {
    let _mail = mail::fake();
    let user = User::factory().create().await?;

    app.post("/contact")
        .form([
            ("name", "Budi"),
            ("email", "budi@example.com"),
            ("message", "Halo, saya ingin diskusi proyek website."),
        ])
        .await
        .assert_redirect();

    let msg = ContactMessage::query()
        .filter(ContactMessage::email.eq("budi@example.com"))
        .first()
        .await?
        .expect("contact message stored");
    assert!(msg.read_at.is_none());

    app.patch(format!("/admin/messages/{}", msg.id))
        .acting_as(&user)
        .await
        .assert_redirect();

    let updated = ContactMessage::find_or_fail(msg.id).await?;
    assert!(updated.read_at.is_some());

    app.delete(format!("/admin/messages/{}", msg.id))
        .acting_as(&user)
        .await
        .assert_redirect();

    app.assert_model_missing(&msg).await;

    Ok(())
}

#[laravel::test]
async fn admin_pages_are_marked_no_store_and_strip_unsafe_social_schemes(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/admin")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_header("cache-control", "no-store");

    app.post("/admin/profile")
        .acting_as(&user)
        .form([
            ("first_name", "Aditya"),
            ("last_name", "Mulyana"),
            ("email", "aditya@example.com"),
            ("github", "javascript:alert(1)"),
            ("linkedin", "https://linkedin.com/in/aditya"),
            ("instagram", "aditya_dev"),
        ])
        .await
        .assert_redirect();

    app.assert_database_has(
        "profiles",
        json!({
            "github": "",
            "linkedin": "https://linkedin.com/in/aditya",
            "instagram": "aditya_dev",
        }),
    )
    .await;

    Ok(())
}
