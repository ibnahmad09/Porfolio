use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::storage;
use serde::Serialize;

use crate::models::Profile;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ProfileView {
    first_name: String,
    last_name: String,
    avatar_url: Option<String>,
    resume_url: Option<String>,
    email: String,
    linkedin: String,
    github: String,
    instagram: String,
    intro: String,
    description: String,
    outro: String,
}

#[laravel::input]
#[validate(authenticated)]
pub struct UpdateProfile {
    #[validate(required, max_length(100))]
    pub first_name: String,
    #[validate(required, max_length(100))]
    pub last_name: String,
    #[validate(required, email, max_length(255))]
    pub email: String,
    #[validate(max_length(255))]
    pub linkedin: Option<String>,
    #[validate(max_length(255))]
    pub github: Option<String>,
    #[validate(max_length(255))]
    pub instagram: Option<String>,
    #[validate(max_length(1000))]
    pub intro: Option<String>,
    #[validate(max_length(5000))]
    pub description: Option<String>,
    #[validate(max_length(2000))]
    pub outro: Option<String>,
    #[validate(image, max_kilobytes(4096))]
    pub avatar: Option<UploadedFile>,
    #[serde(default)]
    pub remove_avatar: bool,
    #[validate(mimes("pdf"), max_kilobytes(10240))]
    pub resume: Option<UploadedFile>,
    #[serde(default)]
    pub remove_resume: bool,
}

pub async fn edit() -> laravel::Result<Page> {
    let profile = Profile::query().order_by(Profile::id.asc()).first().await?;

    let view = match profile {
        Some(p) => {
            let avatar_url = p.avatar_url();
            let resume_url = p.resume_url();
            ProfileView {
                first_name: p.first_name,
                last_name: p.last_name,
                avatar_url,
                resume_url,
                email: p.email,
                linkedin: p.linkedin,
                github: p.github,
                instagram: p.instagram,
                intro: p.intro,
                description: p.description,
                outro: p.outro,
            }
        }
        None => ProfileView {
            first_name: String::new(),
            last_name: String::new(),
            avatar_url: None,
            resume_url: None,
            email: String::new(),
            linkedin: String::new(),
            github: String::new(),
            instagram: String::new(),
            intro: String::new(),
            description: String::new(),
            outro: String::new(),
        },
    };

    Ok(inertia::render("Admin/Profile", props! { profile => view }))
}

pub async fn update(Valid(form): Valid<UpdateProfile>) -> laravel::Result<Redirect> {
    let existing = Profile::query().order_by(Profile::id.asc()).first().await?;

    let mut avatar_path = existing.as_ref().and_then(|p| p.avatar_path.clone());
    if form.remove_avatar
        && let Some(old) = avatar_path.take()
        && !old.starts_with("http")
    {
        let _ = storage::disk("public")?.delete(&old).await;
    }
    if let Some(file) = form.avatar {
        if let Some(old) = avatar_path.as_deref()
            && !old.starts_with("http")
        {
            let _ = storage::disk("public")?.delete(old).await;
        }
        avatar_path = Some(file.store("avatars").disk("public").await?);
    }

    let mut resume_path = existing.as_ref().and_then(|p| p.resume_path.clone());
    if form.remove_resume
        && let Some(old) = resume_path.take()
        && !old.starts_with("http")
    {
        let _ = storage::disk("public")?.delete(&old).await;
    }
    if let Some(file) = form.resume {
        if let Some(old) = resume_path.as_deref()
            && !old.starts_with("http")
        {
            let _ = storage::disk("public")?.delete(old).await;
        }
        resume_path = Some(file.store("resumes").disk("public").await?);
    }

    let linkedin = sanitize_social_link(form.linkedin);
    let github = sanitize_social_link(form.github);
    let instagram = sanitize_social_link(form.instagram);
    let intro = form.intro.unwrap_or_default();
    let description = form.description.unwrap_or_default();
    let outro = form.outro.unwrap_or_default();

    if let Some(mut profile) = existing {
        update!(profile {
            first_name: form.first_name,
            last_name: form.last_name,
            avatar_path: avatar_path,
            resume_path: resume_path,
            email: form.email,
            linkedin: linkedin,
            github: github,
            instagram: instagram,
            intro: intro,
            description: description,
            outro: outro,
        })
        .await?;
    } else {
        create!(Profile {
            first_name: form.first_name,
            last_name: form.last_name,
            avatar_path: avatar_path,
            resume_path: resume_path,
            email: form.email,
            linkedin: linkedin,
            github: github,
            instagram: instagram,
            intro: intro,
            description: description,
            outro: outro,
        })
        .await?;
    }

    Ok(Redirect::back().with("status", "Profil berhasil diperbarui"))
}

fn sanitize_social_link(value: Option<String>) -> String {
    let Some(raw) = value else {
        return String::new();
    };
    let trimmed = raw.trim();
    if trimmed.contains(':') && !trimmed.starts_with("https://") && !trimmed.starts_with("http://") {
        return String::new();
    }
    trimmed.to_string()
}
