use laravel::model::{BelongsTo, HasMany, model};
use laravel::time::Timestamp;

use crate::models::profile::resolve_public_asset;

#[model]
pub struct Experience {
    pub id: u64,
    pub organization: String,
    pub organization_picture: Option<String>,
    #[default]
    pub is_current: bool,
    pub start_date: String,
    pub end_date: Option<String>,
    #[default]
    pub sort_order: i32,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub positions: HasMany<ExperiencePosition>,
}

impl Experience {
    pub fn picture_url(&self) -> Option<String> {
        self.organization_picture
            .as_deref()
            .map(resolve_public_asset)
    }
}

#[model]
pub struct ExperiencePosition {
    pub id: u64,
    pub experience_id: u64,
    #[default]
    pub position_name: String,
    pub start_date: String,
    #[default]
    pub end_date: String,
    #[default]
    pub is_present: bool,
    #[default]
    pub description: String,
    #[default]
    pub sort_order: i32,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub experience: BelongsTo<Experience>,
}
