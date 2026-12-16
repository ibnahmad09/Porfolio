use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("profiles", |table| {
            table.id();
            table.string("first_name");
            table.string("last_name");
            table.string("avatar_path").nullable();
            table.string("resume_path").nullable();
            table.string("email");
            table.string("linkedin").default("");
            table.string("github").default("");
            table.text("intro").default("");
            table.text("description").default("");
            table.text("outro").default("");
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("experiences", |table| {
            table.id();
            table.string("organization");
            table.string("organization_picture").nullable();
            table.boolean("is_current").default(false);
            table.string("start_date");
            table.string("end_date").nullable();
            table.integer("sort_order").default(0);
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("experience_positions", |table| {
            table.id();
            table
                .foreign_id("experience_id")
                .constrained()
                .cascade_on_delete();
            table.string("position_name").default("");
            table.string("start_date");
            table.string("end_date").default("");
            table.boolean("is_present").default(false);
            table.text("description").default("");
            table.integer("sort_order").default(0);
            table.timestamps();

            table.index(["experience_id", "sort_order"]);
        })
        .await?;

    tx.schema()
        .create("educations", |table| {
            table.id();
            table.string("institute_name");
            table.string("degree");
            table.string("year");
            table.integer("sort_order").default(0);
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("projects", |table| {
            table.id();
            table.string("project_name");
            table.text("description").default("");
            table.json("made_with");
            table.string("link").default("");
            table.string("image_path").nullable();
            table.string("image_url").nullable();
            table.integer("sort_order").default(0);
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("skill_groups", |table| {
            table.id();
            table.string("name");
            table.json("values");
            table.integer("sort_order").default(0);
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("contact_messages", |table| {
            table.id();
            table.string("name");
            table.string("email");
            table.text("message");
            table.timestamp("read_at").nullable();
            table.timestamps();
        })
        .await
}
