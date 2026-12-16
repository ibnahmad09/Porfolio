use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::Education;

#[laravel::input(fills = Education)]
#[validate(authenticated)]
pub struct SaveEducation {
    #[validate(required, max_length(255))]
    pub institute_name: String,
    #[validate(required, max_length(255))]
    pub degree: String,
    #[validate(required, max_length(100))]
    pub year: String,
    #[serde(default)]
    pub sort_order: i32,
}

pub async fn index() -> laravel::Result<Page> {
    let educations = Education::query()
        .order_by(Education::sort_order.asc())
        .order_by(Education::id.asc())
        .get()
        .await?;

    Ok(inertia::render("Admin/Educations", props! { educations }))
}

pub async fn store(Valid(form): Valid<SaveEducation>) -> laravel::Result<Redirect> {
    create!(Education { ..form }).await?;

    Ok(Redirect::back().with("status", "Pendidikan berhasil ditambahkan"))
}

pub async fn update(
    mut education: Education,
    Valid(form): Valid<SaveEducation>,
) -> laravel::Result<Redirect> {
    update!(education { ..form }).await?;

    Ok(Redirect::back().with("status", "Pendidikan berhasil diperbarui"))
}

pub async fn destroy(education: Education) -> laravel::Result<Redirect> {
    education.delete().await?;

    Ok(Redirect::back().with("status", "Pendidikan berhasil dihapus"))
}
