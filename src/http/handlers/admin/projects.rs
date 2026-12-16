use laravel::db::Json;
use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::storage;
use serde::Serialize;

use crate::http::handlers::admin::split_tags;
use crate::models::Project;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ProjectItem {
    id: u64,
    project_name: String,
    description: String,
    made_with: Vec<String>,
    link: String,
    image_url: Option<String>,
    has_uploaded_image: bool,
    resolved_image: Option<String>,
    sort_order: i32,
}

#[laravel::input]
#[validate(authenticated)]
pub struct SaveProject {
    #[validate(required, max_length(255))]
    pub project_name: String,
    #[validate(max_length(2000))]
    pub description: Option<String>,
    #[validate(max_length(500))]
    pub made_with: Option<String>,
    #[validate(url, max_length(500))]
    pub link: Option<String>,
    #[validate(image, max_kilobytes(5120))]
    pub image: Option<UploadedFile>,
    #[validate(url, max_length(500))]
    pub image_url: Option<String>,
    #[serde(default)]
    pub remove_image: bool,
    #[serde(default)]
    pub sort_order: i32,
}

pub async fn index() -> laravel::Result<Page> {
    let projects = Project::query()
        .order_by(Project::sort_order.asc())
        .order_by(Project::id.asc())
        .get()
        .await?;

    let items: Vec<ProjectItem> = projects
        .into_iter()
        .map(|project| {
            let resolved_image = project.resolved_image();
            let has_uploaded_image = project.image_path.is_some();
            ProjectItem {
                id: project.id,
                project_name: project.project_name,
                description: project.description,
                made_with: project.made_with.0,
                link: project.link,
                image_url: project.image_url,
                has_uploaded_image,
                resolved_image,
                sort_order: project.sort_order,
            }
        })
        .collect();

    Ok(inertia::render("Admin/Projects", props! { projects => items }))
}

pub async fn store(Valid(form): Valid<SaveProject>) -> laravel::Result<Redirect> {
    let image_path = match form.image {
        Some(file) => Some(file.store("projects").disk("public").await?),
        None => None,
    };

    let made_with = Json(split_tags(form.made_with.as_deref().unwrap_or("")));

    create!(Project {
        project_name: form.project_name,
        description: form.description.unwrap_or_default(),
        made_with: made_with,
        link: form.link.unwrap_or_default(),
        image_path: image_path,
        image_url: form.image_url,
        sort_order: form.sort_order,
    })
    .await?;

    Ok(Redirect::back().with("status", "Project berhasil ditambahkan"))
}

pub async fn update(
    mut project: Project,
    Valid(form): Valid<SaveProject>,
) -> laravel::Result<Redirect> {
    let mut image_path = project.image_path.clone();

    if form.remove_image
        && let Some(old) = image_path.take()
    {
        let _ = storage::disk("public")?.delete(&old).await;
    }

    if let Some(file) = form.image {
        if let Some(old) = image_path.as_deref() {
            let _ = storage::disk("public")?.delete(old).await;
        }
        image_path = Some(file.store("projects").disk("public").await?);
    }

    let made_with = Json(split_tags(form.made_with.as_deref().unwrap_or("")));
    let image_url = if form.remove_image {
        None
    } else {
        form.image_url
    };

    update!(project {
        project_name: form.project_name,
        description: form.description.unwrap_or_default(),
        made_with: made_with,
        link: form.link.unwrap_or_default(),
        image_path: image_path,
        image_url: image_url,
        sort_order: form.sort_order,
    })
    .await?;

    Ok(Redirect::back().with("status", "Project berhasil diperbarui"))
}

pub async fn destroy(project: Project) -> laravel::Result<Redirect> {
    if let Some(old) = project.image_path.as_deref() {
        let _ = storage::disk("public")?.delete(old).await;
    }

    project.delete().await?;

    Ok(Redirect::back().with("status", "Project berhasil dihapus"))
}
