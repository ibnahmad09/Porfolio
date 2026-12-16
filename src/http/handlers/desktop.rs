use laravel::inertia::{self, Page, props};
use serde::Serialize;

use crate::models::{Education, Experience, Profile, Project, SkillGroup};

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct PortfolioPayload {
    first_name: String,
    last_name: String,
    user_image: Option<String>,
    resume: Option<String>,
    email: String,
    linked_in: String,
    git_hub: String,
    instagram: String,
    about_me: AboutMePayload,
    experiences: Vec<ExperiencePayload>,
    education: Vec<EducationPayload>,
    projects: Vec<ProjectPayload>,
    skills: Vec<SkillGroupPayload>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct AboutMePayload {
    intro: String,
    description: String,
    outro: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct PositionPayload {
    id: u64,
    position_name: String,
    start_date: String,
    end_date: String,
    is_present: bool,
    description: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ExperiencePayload {
    id: u64,
    organization: String,
    organization_picture: Option<String>,
    is_current: bool,
    start_date: String,
    end_date: Option<String>,
    positions: Vec<PositionPayload>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct EducationPayload {
    id: u64,
    institute_name: String,
    degree: String,
    year: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ProjectPayload {
    id: u64,
    project_name: String,
    description: String,
    made_with: Vec<String>,
    link: String,
    image: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct SkillGroupPayload {
    id: u64,
    name: String,
    values: Vec<String>,
}

pub async fn show() -> laravel::Result<Page> {
    let profile = Profile::query().order_by(Profile::id.asc()).first().await?;

    let experiences = Experience::query()
        .with(Experience::positions)
        .order_by(Experience::sort_order.asc())
        .order_by(Experience::id.asc())
        .get()
        .await?;

    let educations = Education::query()
        .order_by(Education::sort_order.asc())
        .order_by(Education::id.asc())
        .get()
        .await?;

    let projects = Project::query()
        .order_by(Project::sort_order.asc())
        .order_by(Project::id.asc())
        .get()
        .await?;

    let skill_groups = SkillGroup::query()
        .order_by(SkillGroup::sort_order.asc())
        .order_by(SkillGroup::id.asc())
        .get()
        .await?;

    let portfolio = PortfolioPayload {
        first_name: profile
            .as_ref()
            .map(|p| p.first_name.clone())
            .unwrap_or_else(|| "Aditya".to_string()),
        last_name: profile
            .as_ref()
            .map(|p| p.last_name.clone())
            .unwrap_or_else(|| "Ahmad Mulyana".to_string()),
        user_image: profile.as_ref().and_then(Profile::avatar_url),
        resume: profile.as_ref().and_then(Profile::resume_url),
        email: profile
            .as_ref()
            .map(|p| p.email.clone())
            .unwrap_or_default(),
        linked_in: profile
            .as_ref()
            .map(|p| p.linkedin.clone())
            .unwrap_or_default(),
        git_hub: profile
            .as_ref()
            .map(|p| p.github.clone())
            .unwrap_or_default(),
        instagram: profile
            .as_ref()
            .map(|p| p.instagram.clone())
            .unwrap_or_default(),
        about_me: AboutMePayload {
            intro: profile
                .as_ref()
                .map(|p| p.intro.clone())
                .unwrap_or_default(),
            description: profile
                .as_ref()
                .map(|p| p.description.clone())
                .unwrap_or_default(),
            outro: profile
                .as_ref()
                .map(|p| p.outro.clone())
                .unwrap_or_default(),
        },
        experiences: experiences
            .into_iter()
            .map(|exp| {
                let picture = exp.picture_url();
                let mut positions = exp.positions.to_vec();
                positions.sort_by_key(|p| (p.sort_order, p.id));

                ExperiencePayload {
                    id: exp.id,
                    organization: exp.organization,
                    organization_picture: picture,
                    is_current: exp.is_current,
                    start_date: exp.start_date,
                    end_date: exp.end_date,
                    positions: positions
                        .into_iter()
                        .map(|pos| PositionPayload {
                            id: pos.id,
                            position_name: pos.position_name,
                            start_date: pos.start_date,
                            end_date: pos.end_date,
                            is_present: pos.is_present,
                            description: pos.description,
                        })
                        .collect(),
                }
            })
            .collect(),
        education: educations
            .into_iter()
            .map(|edu| EducationPayload {
                id: edu.id,
                institute_name: edu.institute_name,
                degree: edu.degree,
                year: edu.year,
            })
            .collect(),
        projects: projects
            .into_iter()
            .map(|proj| {
                let image = proj.resolved_image();
                ProjectPayload {
                    id: proj.id,
                    project_name: proj.project_name,
                    description: proj.description,
                    made_with: proj.made_with.0,
                    link: proj.link,
                    image,
                }
            })
            .collect(),
        skills: skill_groups
            .into_iter()
            .map(|group| SkillGroupPayload {
                id: group.id,
                name: group.name,
                values: group.values.0,
            })
            .collect(),
    };

    Ok(inertia::render("Desktop/Index", props! { portfolio }))
}
