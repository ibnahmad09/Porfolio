use laravel::db::Json;
use laravel::model::model;
use laravel::time::Timestamp;

use crate::models::profile::resolve_public_asset;

#[model]
pub struct Project {
    pub id: u64,
    pub project_name: String,
    #[default]
    pub description: String,
    pub made_with: Json<Vec<String>>,
    #[default]
    pub link: String,
    pub image_path: Option<String>,
    pub image_url: Option<String>,
    #[default]
    pub sort_order: i32,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Project {
    pub fn resolved_image(&self) -> Option<String> {
        if let Some(path) = self.image_path.as_deref().filter(|s| !s.is_empty()) {
            return Some(resolve_public_asset(path));
        }

        self.image_url
            .as_deref()
            .filter(|s| !s.is_empty())
            .map(str::to_string)
    }
}
