use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct Education {
    pub id: u64,
    pub institute_name: String,
    pub degree: String,
    pub year: String,
    #[default]
    pub sort_order: i32,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
