use laravel::inertia::{self, Page, props};
use serde::Serialize;

use crate::models::{ContactMessage, Education, Experience, Project, SkillGroup};

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct DashboardStats {
    projects: u64,
    experiences: u64,
    educations: u64,
    skill_groups: u64,
    unread_messages: u64,
    total_messages: u64,
}

#[laravel::auth::page(home)]
pub async fn show() -> laravel::Result<Page> {
    let projects = Project::query().count().await?;
    let experiences = Experience::query().count().await?;
    let educations = Education::query().count().await?;
    let skill_groups = SkillGroup::query().count().await?;
    let total_messages = ContactMessage::query().count().await?;
    let unread_messages = ContactMessage::query()
        .filter(ContactMessage::read_at.is_null())
        .count()
        .await?;

    let recent_messages = ContactMessage::query()
        .order_by(ContactMessage::created_at.desc())
        .limit(5)
        .get()
        .await?;

    let stats = DashboardStats {
        projects,
        experiences,
        educations,
        skill_groups,
        unread_messages,
        total_messages,
    };

    Ok(inertia::render(
        "Admin/Dashboard",
        props! {
            stats,
            recentMessages => recent_messages,
        },
    ))
}
