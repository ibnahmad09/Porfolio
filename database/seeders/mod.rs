use laravel::db::{Json, seeder};
use laravel::model::create;

use crate::models::{Education, Experience, ExperiencePosition, Profile, Project, SkillGroup, User};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    seed_admin_user().await?;
    seed_profile().await?;
    seed_experiences().await?;
    seed_educations().await?;
    seed_projects().await?;
    seed_skill_groups().await?;

    Ok(())
}

async fn seed_admin_user() -> laravel::Result<()> {
    let exists = User::query()
        .filter(User::email.eq("adityaahmad927@gmail.com"))
        .exists()
        .await?;

    if !exists {
        create!(User {
            name: "Aditya Ahmad Mulyana",
            email: "adityaahmad927@gmail.com",
            email_verified_at: laravel::now(),
            password: "password",
        })
        .await?;
    }

    Ok(())
}

async fn seed_profile() -> laravel::Result<()> {
    if Profile::query().exists().await? {
        return Ok(());
    }

    create!(Profile {
        first_name: "Aditya",
        last_name: "Ahmad Mulyana",
        email: "adityaahmad927@gmail.com",
        linkedin: "in/aditya-ahmad-mulyana-35bb5b252",
        github: "ibnahmad09",
        instagram: "adityahmad._",
        intro: "Saya seorang Full Stack Developer dari Indonesia.",
        description: "I enjoy taking up complex problems and converting to an usable format. My major domains are Web Development (React / Angular / Node) and Software Development (Java / Python).",
        outro: "When I'm not developing any stuff, you will find me re-watching an episode of The Office or exploring a new place.",
    })
    .await?;

    Ok(())
}

async fn seed_experiences() -> laravel::Result<()> {
    if Experience::query().exists().await? {
        return Ok(());
    }

    let assist = create!(Experience {
        organization: "Assist.id",
        is_current: true,
        start_date: "Maret 2026",
        end_date: "Sekarang",
        sort_order: 1,
    })
    .await?;

    create!(ExperiencePosition {
        experience_id: assist.id,
        position_name: "Web Designer",
        start_date: "Maret 2026",
        end_date: "Desember 2026",
        is_present: true,
        description: "Bekerja di bagian divisi Digital Marketing sebagai Web Designer, bertanggung jawab atas pengembangan dan pemeliharaan website rumah sakit ataupun klinik berbasis Wordpress. Berkolaborasi dengan tim di divisi Digital Marketing dalam membantu mengumpulkan konten dari pihak rumah sakit dan klinik. Mengelola situs Wordpress rumah sakit dan klinik untuk melakukan update rutin ketika ada konten baru dari pihak terkait. Selama bekerja di Assist.id, telah menyelesaikan sebanyak 30 proyek website dalam 9 bulan terakhir.",
        sort_order: 1,
    })
    .await?;

    let freelance = create!(Experience {
        organization: "Freelance Developer",
        is_current: false,
        start_date: "2024",
        end_date: "Sekarang",
        sort_order: 2,
    })
    .await?;

    create!(ExperiencePosition {
        experience_id: freelance.id,
        position_name: "Fullstack Developer",
        start_date: "2024",
        end_date: "Sekarang",
        is_present: false,
        description: "Saya adalah seorang freelance developer yang selama masa kuliah saya, yaitu membuat aplikasi berbasis website dan telah menyelesaikan sebanyak 5 proyek website. Dari pengalaman tersebut, saya mampu dalam memanajemen waktu, pemahaman kebutuhan customer serta problem solving.",
        sort_order: 1,
    })
    .await?;

    Ok(())
}

async fn seed_educations() -> laravel::Result<()> {
    if Education::query().exists().await? {
        return Ok(());
    }

    let items = [
        (
            "Universitas Sains dan Teknologi Indonesia (USTI), Pekanbaru",
            "Sarjana Sistem Informasi",
            "2021 - 2025",
            1,
        ),
        ("O.D.M. Public School, Bhubaneswar", "Intermediate", "2015", 2),
        (
            "Prabhujee English Medium School, Bhubaneswar",
            "Matriculation",
            "2013",
            3,
        ),
    ];

    for (institute_name, degree, year, sort_order) in items {
        create!(Education {
            institute_name,
            degree,
            year,
            sort_order,
        })
        .await?;
    }

    Ok(())
}

async fn seed_projects() -> laravel::Result<()> {
    if Project::query().exists().await? {
        return Ok(());
    }

    let items = [
        (
            "Klinik Utama Rawat Inap Arsy Medica",
            "Situs web Klinik yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://arsy.solmet.id/",
        ),
        (
            "Klinik Utama Setara",
            "Situs web Klinik Utama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://setara.solmet.id/",
        ),
        (
            "Lumynald Aesthetic Clinic",
            "Situs web Klinik kecantikan yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://lumynald.solmet.id/",
        ),
        (
            "Klinik Al Akbar",
            "Situs web Klinik Kandungan yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://alakbar.solmet.id/",
        ),
        (
            "Saya Dental Clinic",
            "Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://sayadental.solmet.id/",
        ),
        (
            "Docfio Clinic",
            "Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://docfioclinic.com/",
        ),
        (
            "Klinik Utama Seri Dental",
            "Situs web Klinik Utama perawatan gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://seridental.solmet.id/",
        ),
        (
            "Cikarang Dental Center",
            "Situs web Klinik Utama perawatan gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://cikarang.solmet.id",
        ),
        (
            "Apotek dan Klinik Mitra Abadi",
            "Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://klinikmitraabadi.id/",
        ),
        (
            "Klinik Pratama Welux Aesthetic Center",
            "Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://welux.solmet.id/",
        ),
        (
            "FX Dental Clinic",
            "Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://fxdentalclinic.com/",
        ),
        (
            "Klinik Utama Sri Husada",
            "Situs web Klinik Utama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://srihusada.solmet.id/",
        ),
        (
            "Klinik Pratama Bhuana Medika",
            "Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://klinikpratamabhuanamedika.com/",
        ),
        (
            "Ocean Smile Aesthetics",
            "Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://ocean.solmet.id/",
        ),
        (
            "Neisa Dental Care",
            "Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://neisadentalcare.com/",
        ),
        (
            "Harvest Dental Care",
            "Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://harvest.solmet.id/",
        ),
        (
            "Kuta Care Clinic (Cura Drip IV Bali)",
            "Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.",
            "https://curadripbali.com/",
        ),
    ];

    for (index, (project_name, description, link)) in items.into_iter().enumerate() {
        create!(Project {
            project_name,
            description,
            made_with: Json(vec!["Wordpress".to_string(), "Canva".to_string()]),
            link,
            sort_order: (index + 1) as i32,
        })
        .await?;
    }

    Ok(())
}

async fn seed_skill_groups() -> laravel::Result<()> {
    if SkillGroup::query().exists().await? {
        return Ok(());
    }

    let groups = [
        (
            "Keahlian Bahasa Pemograman dan Framework",
            vec![
                "Next.js",
                "JavaScript",
                "Node",
                "Laravel",
                "Java",
                "Firebase",
                "HTML",
                "CSS",
                "Git",
            ],
            1,
        ),
        (
            "Keahlian Tools Editing",
            vec!["Canva", "Capcut", "Figma"],
            2,
        ),
        (
            "Keahlian Tools Artificial Intelligent (AI)",
            vec![
                "ChatGPT",
                "Claude AI",
                "Canva AI",
                "Opencode",
                "Capcut AI",
                "Antigravity",
            ],
            3,
        ),
    ];

    for (name, values, sort_order) in groups {
        create!(SkillGroup {
            name,
            values: Json(values.into_iter().map(str::to_string).collect()),
            sort_order,
        })
        .await?;
    }

    Ok(())
}
