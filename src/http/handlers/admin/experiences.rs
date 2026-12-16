use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::storage;
use serde::Serialize;

use crate::models::Experience;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct PositionItem {
    id: u64,
    experience_id: u64,
    position_name: String,
    start_date: String,
    end_date: String,
    is_present: bool,
    description: String,
    sort_order: i32,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ExperienceItem {
    id: u64,
    organization: String,
    picture_url: Option<String>,
    is_current: bool,
    start_date: String,
    end_date: Option<String>,
    sort_order: i32,
    positions: Vec<PositionItem>,
}

#[laravel::input]
#[validate(authenticated)]
pub struct SaveExperience {
    #[validate(required, max_length(255))]
    pub organization: String,
    #[validate(required, max_length(100))]
    pub start_date: String,
    #[validate(max_length(100))]
    pub end_date: Option<String>,
    #[serde(default)]
    pub is_current: bool,
    #[validate(image, max_kilobytes(2048))]
    pub organization_picture: Option<UploadedFile>,
    #[serde(default)]
    pub remove_picture: bool,
    #[serde(default)]
    pub sort_order: i32,
}

pub async fn index() -> laravel::Result<Page> {
    let experiences = Experience::query()
        .with(Experience::positions)
        .order_by(Experience::sort_order.asc())
        .order_by(Experience::id.asc())
        .get()
        .await?;

    let items: Vec<ExperienceItem> = experiences
        .into_iter()
        .map(|exp| {
            let picture_url = exp.picture_url();
            let mut positions = exp.positions.to_vec();
            positions.sort_by_key(|p| (p.sort_order, p.id));

            ExperienceItem {
                id: exp.id,
                organization: exp.organization,
                picture_url,
                is_current: exp.is_current,
                start_date: exp.start_date,
                end_date: exp.end_date,
                sort_order: exp.sort_order,
                positions: positions
                    .into_iter()
                    .map(|pos| PositionItem {
                        id: pos.id,
                        experience_id: pos.experience_id,
                        position_name: pos.position_name,
                        start_date: pos.start_date,
                        end_date: pos.end_date,
                        is_present: pos.is_present,
                        description: pos.description,
                        sort_order: pos.sort_order,
                    })
                    .collect(),
            }
        })
        .collect();

    Ok(inertia::render(
        "Admin/Experiences",
        props! { experiences => items },
    ))
}

pub async fn store(Valid(form): Valid<SaveExperience>) -> laravel::Result<Redirect> {
    let picture = match form.organization_picture {
        Some(file) => Some(file.store("experiences").disk("public").await?),
        None => None,
    };

    create!(Experience {
        organization: form.organization,
        organization_picture: picture,
        is_current: form.is_current,
        start_date: form.start_date,
        end_date: form.end_date,
        sort_order: form.sort_order,
    })
    .await?;

    Ok(Redirect::back().with("status", "Pengalaman berhasil ditambahkan"))
}

pub async fn update(
    mut experience: Experience,
    Valid(form): Valid<SaveExperience>,
) -> laravel::Result<Redirect> {
    let mut picture = experience.organization_picture.clone();

    if form.remove_picture
        && let Some(old) = picture.take()
        && !old.starts_with("http")
    {
        let _ = storage::disk("public")?.delete(&old).await;
    }

    if let Some(file) = form.organization_picture {
        if let Some(old) = picture.as_deref()
            && !old.starts_with("http")
        {
            let _ = storage::disk("public")?.delete(old).await;
        }
        picture = Some(file.store("experiences").disk("public").await?);
    }

    update!(experience {
        organization: form.organization,
        organization_picture: picture,
        is_current: form.is_current,
        start_date: form.start_date,
        end_date: form.end_date,
        sort_order: form.sort_order,
    })
    .await?;

    Ok(Redirect::back().with("status", "Pengalaman berhasil diperbarui"))
}

pub async fn destroy(experience: Experience) -> laravel::Result<Redirect> {
    if let Some(old) = experience.organization_picture.as_deref()
        && !old.starts_with("http")
    {
        let _ = storage::disk("public")?.delete(old).await;
    }

    experience.delete().await?;

    Ok(Redirect::back().with("status", "Pengalaman berhasil dihapus"))
}
