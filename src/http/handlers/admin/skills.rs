use laravel::db::Json;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::Serialize;

use crate::http::handlers::admin::split_tags;
use crate::models::SkillGroup;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct SkillGroupItem {
    id: u64,
    name: String,
    values: Vec<String>,
    sort_order: i32,
}

#[laravel::input]
#[validate(authenticated)]
pub struct SaveSkillGroup {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, max_length(2000))]
    pub values: String,
    #[serde(default)]
    pub sort_order: i32,
}

pub async fn index() -> laravel::Result<Page> {
    let groups = SkillGroup::query()
        .order_by(SkillGroup::sort_order.asc())
        .order_by(SkillGroup::id.asc())
        .get()
        .await?;

    let items: Vec<SkillGroupItem> = groups
        .into_iter()
        .map(|group| SkillGroupItem {
            id: group.id,
            name: group.name,
            values: group.values.0,
            sort_order: group.sort_order,
        })
        .collect();

    Ok(inertia::render("Admin/Skills", props! { skillGroups => items }))
}

pub async fn store(Valid(form): Valid<SaveSkillGroup>) -> laravel::Result<Redirect> {
    let values = Json(split_tags(&form.values));

    create!(SkillGroup {
        name: form.name,
        values: values,
        sort_order: form.sort_order,
    })
    .await?;

    Ok(Redirect::back().with("status", "Grup keahlian berhasil ditambahkan"))
}

pub async fn update(
    mut skill_group: SkillGroup,
    Valid(form): Valid<SaveSkillGroup>,
) -> laravel::Result<Redirect> {
    let values = Json(split_tags(&form.values));

    update!(skill_group {
        name: form.name,
        values: values,
        sort_order: form.sort_order,
    })
    .await?;

    Ok(Redirect::back().with("status", "Grup keahlian berhasil diperbarui"))
}

pub async fn destroy(skill_group: SkillGroup) -> laravel::Result<Redirect> {
    skill_group.delete().await?;

    Ok(Redirect::back().with("status", "Grup keahlian berhasil dihapus"))
}
