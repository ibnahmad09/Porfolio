use laravel::db::Json;
use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct SkillGroup {
    pub id: u64,
    pub name: String,
    pub values: Json<Vec<String>>,
    #[default]
    pub sort_order: i32,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
