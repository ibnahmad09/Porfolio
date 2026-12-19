use app::mail::ContactMessage;
use laravel::mail;
use laravel::testing::prelude::*;

const VALID: [(&str, &str); 3] = [
    ("name", "Ana"),
    ("email", "ana@example.com"),
    ("message", "Halo, saya tertarik bekerja sama."),
];

#[laravel::test]
async fn a_valid_message_is_queued_to_the_configured_address(app: Application) {
    let mail = mail::fake();

    app.post("/contact")
        .form(VALID)
        .await
        .assert_redirect()
        .assert_session_has("status", "Message sent");

    mail.assert_queued_where::<ContactMessage>(|queued| {
        queued.has_to("adityaahmad927@gmail.com") && queued.mailable().email == "ana@example.com"
    });
}

#[laravel::test]
async fn invalid_input_is_rejected_without_sending_mail(app: Application) {
    let mail = mail::fake();

    app.post("/contact")
        .form([("name", "Ana"), ("email", "not-an-email"), ("message", "short")])
        .await
        .assert_redirect()
        .assert_invalid(&["email", "message"]);

    mail.assert_nothing_sent();
}

#[laravel::test]
async fn contact_is_throttled_per_client(app: Application) {
    let _mail = mail::fake();
    let client = [203, 0, 113, 9];

    for _ in 0..5 {
        app.post("/contact").with_ip(client).form(VALID).await.assert_redirect();
    }

    app.post("/contact")
        .with_ip(client)
        .form(VALID)
        .await
        .assert_status(429);
}

#[laravel::test]
async fn honeypot_submissions_are_silently_ignored(app: Application) {
    let mail = mail::fake();

    app.post("/contact")
        .form([
            ("name", "Spam Bot"),
            ("email", "bot@spam.example"),
            ("message", "Buy cheap things right now!"),
            ("website", "https://spam.example"),
        ])
        .await
        .assert_redirect()
        .assert_session_has("status", "Message sent");

    app.assert_database_count("contact_messages", 0).await;
    mail.assert_nothing_sent();
}
