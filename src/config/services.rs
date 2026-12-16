use laravel::config::Section;

#[derive(Debug, Clone, Section)]
pub struct Sentry {
    #[env("SENTRY_DSN")]
    pub dsn: Option<String>,
}

#[derive(Debug, Clone, Section)]
pub struct Contact {
    #[env("CONTACT_TO", default = "srinibasbiswal02@gmail.com")]
    pub to: String,
}
