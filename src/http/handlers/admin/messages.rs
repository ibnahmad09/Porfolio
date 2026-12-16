use laravel::inertia::{self, Page, props};
use laravel::model::update;
use laravel::prelude::*;

use crate::models::ContactMessage;

pub async fn index() -> laravel::Result<Page> {
    let messages = ContactMessage::query()
        .order_by(ContactMessage::created_at.desc())
        .order_by(ContactMessage::id.desc())
        .get()
        .await?;

    Ok(inertia::render("Admin/Messages", props! { messages }))
}

pub async fn update(mut message: ContactMessage) -> laravel::Result<Redirect> {
    let next = if message.read_at.is_some() {
        None
    } else {
        Some(laravel::now())
    };

    update!(message { read_at: next }).await?;

    Ok(Redirect::back().with("status", "Status pesan diperbarui"))
}

pub async fn destroy(message: ContactMessage) -> laravel::Result<Redirect> {
    message.delete().await?;

    Ok(Redirect::back().with("status", "Pesan berhasil dihapus"))
}
