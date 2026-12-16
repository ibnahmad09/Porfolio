use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct Profile {
    pub id: u64,
    pub first_name: String,
    pub last_name: String,
    pub avatar_path: Option<String>,
    pub resume_path: Option<String>,
    pub email: String,
    #[default]
    pub linkedin: String,
    #[default]
    pub github: String,
    #[default]
    pub instagram: String,
    #[default]
    pub intro: String,
    #[default]
    pub description: String,
    #[default]
    pub outro: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Profile {
    pub fn avatar_url(&self) -> Option<String> {
        self.avatar_path.as_deref().map(resolve_public_asset)
    }

    pub fn resume_url(&self) -> Option<String> {
        self.resume_path.as_deref().map(resolve_public_asset)
    }
}

pub fn resolve_public_asset(path: &str) -> String {
    if path.starts_with("http://") || path.starts_with("https://") || path.starts_with('/') {
        path.to_string()
    } else {
        format!("/storage/{path}")
    }
}
