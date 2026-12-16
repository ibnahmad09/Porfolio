pub mod dashboard;
pub mod educations;
pub mod experience_positions;
pub mod experiences;
pub mod messages;
pub mod profile;
pub mod projects;
pub mod sessions;
pub mod skills;

pub(crate) fn split_tags(raw: &str) -> Vec<String> {
    raw.split(',')
        .map(str::trim)
        .filter(|item| !item.is_empty())
        .map(str::to_string)
        .collect()
}
