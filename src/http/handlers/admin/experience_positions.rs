use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Experience, ExperiencePosition};

#[laravel::input]
#[validate(authenticated)]
pub struct SavePosition {
    #[validate(max_length(255))]
    pub position_name: Option<String>,
    #[validate(required, max_length(100))]
    pub start_date: String,
    #[validate(max_length(100))]
    pub end_date: Option<String>,
    #[serde(default)]
    pub is_present: bool,
    #[validate(max_length(4000))]
    pub description: Option<String>,
    #[serde(default)]
    pub sort_order: i32,
}

pub async fn store(
    experience: Experience,
    Valid(form): Valid<SavePosition>,
) -> laravel::Result<Redirect> {
    create!(ExperiencePosition {
        experience_id: experience.id,
        position_name: form.position_name.unwrap_or_default(),
        start_date: form.start_date,
        end_date: form.end_date.unwrap_or_default(),
        is_present: form.is_present,
        description: form.description.unwrap_or_default(),
        sort_order: form.sort_order,
    })
    .await?;

    Ok(Redirect::back().with("status", "Posisi berhasil ditambahkan"))
}

pub async fn update(
    mut position: ExperiencePosition,
    Valid(form): Valid<SavePosition>,
) -> laravel::Result<Redirect> {
    update!(position {
        position_name: form.position_name.unwrap_or_default(),
        start_date: form.start_date,
        end_date: form.end_date.unwrap_or_default(),
        is_present: form.is_present,
        description: form.description.unwrap_or_default(),
        sort_order: form.sort_order,
    })
    .await?;

    Ok(Redirect::back().with("status", "Posisi berhasil diperbarui"))
}

pub async fn destroy(position: ExperiencePosition) -> laravel::Result<Redirect> {
    position.delete().await?;

    Ok(Redirect::back().with("status", "Posisi berhasil dihapus"))
}
