use laravel::mail::Mailable;

#[derive(Mailable)]
#[mail(subject = "New message from {name}", view = "mail.contact-message")]
pub struct ContactMessage {
    pub name: String,
    pub email: String,
    pub message: String,
}
