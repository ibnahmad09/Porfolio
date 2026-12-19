use laravel::config::Section;
use laravel::mail;
use laravel::model::create;
use laravel::prelude::*;

use crate::config::services::Contact;
use crate::mail::ContactMessage as ContactMail;
use crate::models::ContactMessage;

#[laravel::input]
#[validate(anyone)]
pub struct ContactRequest {
    #[validate(required, max_length(80))]
    pub name: String,
    #[validate(required, email, max_length(255))]
    pub email: String,
    #[validate(required, min_length(10), max_length(2000))]
    pub message: String,
    #[validate(max_length(255))]
    pub website: Option<String>,
}

pub async fn store(contact: Section<Contact>, Valid(form): Valid<ContactRequest>) -> laravel::Result<Redirect> {
    if form.website.as_deref().is_some_and(|value| !value.is_empty()) {
        return Ok(Redirect::back().with("status", "Message sent"));
    }

    create!(ContactMessage {
        name: &form.name,
        email: &form.email,
        message: &form.message,
    })
    .await?;

    mail::to(&contact.to)
        .queue(ContactMail {
            name: form.name,
            email: form.email,
            message: form.message,
        })
        .await?;

    Ok(Redirect::back().with("status", "Message sent"))
}
