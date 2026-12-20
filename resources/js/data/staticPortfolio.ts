import type { PortfolioData } from '../types/portfolio';

export const staticPortfolio: PortfolioData = {
    firstName: 'Aditya',
    lastName: 'Ahmad Mulyana',
    userImage: '/storage/avatars/W27Hyjzd5eESUjlNIiJiIDzSb0OJEkV7HGtLn7MM.jpg',
    resume: null,
    email: 'adityaahmad927@gmail.com',
    linkedIn: 'in/aditya-ahmad-mulyana-35bb5b252',
    gitHub: 'ibnahmad09',
    instagram: 'adityahmad._',
    aboutMe: {
        intro: 'Saya seorang Full Stack Developer dari Indonesia.',
        description:
            'Saya seorang lulusan di Universitas Sains dan Teknologi Indonesia Pekanbaru (USTI) jurusan Sistem Informasi pada tahun 2025. Saya ahli dalam pembangunan website terkhususnya menggunakan Wordpress serta Framework Laravel. Tools editing yang biasa saya gunakan adalah Canva, Capcut dan Figma untuk pembuatan konten yang dibutuhkan. Selain kemampuan teknis, saya juga memiliki kemampuan nonteknis yaitu komunikatif, teliti, adaptif, cepat dalam belajar sesuatu, serta kemampuan problem solving.',
        outro: 'Saat ini saya suka dalam bereksperimen terhadap teknologi terbaru, terkhusus maraknya tools Artificial Intelligent yang membantu kehidupan pribadi. Dengan kompetensi saya, saya mampu bekerja dengan dengan efisien dan efektif.',
    },
    experiences: [
        {
            id: 1,
            organization: 'Assist.id',
            organizationPicture: null,
            isCurrent: true,
            startDate: 'Maret 2026',
            endDate: 'Sekarang',
            positions: [
                {
                    id: 1,
                    positionName: 'Web Designer',
                    startDate: 'Maret 2026',
                    endDate: 'Desember 2026',
                    isPresent: true,
                    description:
                        'Bekerja di bagian divisi Digital Marketing sebagai Web Designer, bertanggung jawab atas pengembangan dan pemeliharaan website rumah sakit ataupun klinik berbasis Wordpress. Berkolaborasi dengan tim di divisi Digital Marketing dalam membantu mengumpulkan konten dari pihak rumah sakit dan klinik. Mengelola situs Wordpress rumah sakit dan klinik untuk melakukan update rutin ketika ada konten baru dari pihak terkait. Selama bekerja di Assist.id, telah menyelesaikan sebanyak 30 proyek website dalam 9 bulan terakhir.',
                },
            ],
        },
        {
            id: 2,
            organization: 'Freelance Developer',
            organizationPicture: null,
            isCurrent: false,
            startDate: '2024',
            endDate: 'Sekarang',
            positions: [
                {
                    id: 2,
                    positionName: 'Fullstack Developer',
                    startDate: '2024',
                    endDate: 'Sekarang',
                    isPresent: false,
                    description:
                        'Saya adalah seorang freelance developer yang selama masa kuliah saya, yaitu membuat aplikasi berbasis website dan telah menyelesaikan sebanyak 5 proyek website. Dari pengalaman tersebut, saya mampu dalam memanajemen waktu, pemahaman kebutuhan customer serta problem solving.',
                },
            ],
        },
    ],
    education: [
        {
            id: 1,
            instituteName: 'Universitas Sains dan Teknologi Indonesia (USTI), Pekanbaru',
            degree: 'Sarjana Sistem Informasi',
            year: '2021 - 2025',
        },
    ],
    projects: [
        {
            id: 1,
            projectName: 'Klinik Utama Rawat Inap Arsy Medica',
            description:
                'Situs web Klinik yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://arsy.solmet.id/',
            image: '/storage/projects/FdY8b5RPh7enlzGh0bT4qGOoIqaPsNWPUFoqMY9r.png',
        },
        {
            id: 2,
            projectName: 'Klinik Utama Setara',
            description:
                'Situs web Klinik Utama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://setara.solmet.id/',
            image: '/storage/projects/CFC3sPUnJtp4ddaGBptZytta01kcm46JVqF4KlwC.png',
        },
        {
            id: 3,
            projectName: 'Lumynald Aesthetic Clinic',
            description:
                'Situs web Klinik kecantikan yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://lumynald.solmet.id/',
            image: '/storage/projects/ROkckf3ccVoCeOSVk6xbz3BjbirOtEbBELc22BKV.png',
        },
        {
            id: 4,
            projectName: 'Klinik Al Akbar',
            description:
                'Situs web Klinik Kandungan yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://alakbar.solmet.id/',
            image: '/storage/projects/seeQdDZYToN9fqEmThkHx906u2foE19Y0RhNlBzT.png',
        },
        {
            id: 5,
            projectName: 'Saya Dental Clinic',
            description:
                'Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://sayadental.solmet.id/',
            image: '/storage/projects/oqCeeRR8gw4czfsWEp9tXtbiEKUIJQuzLyKSUJh3.png',
        },
        {
            id: 6,
            projectName: 'Docfio Clinic',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://docfioclinic.com/',
            image: '/storage/projects/JcW8V4W5iAvcNwvCrTAmUQmwLwDbvDLmwBixKzj7.png',
        },
        {
            id: 7,
            projectName: 'Klinik Utama Seri Dental',
            description:
                'Situs web Klinik Utama perawatan gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://seridental.solmet.id/',
            image: '/storage/projects/ynXk4kXAWUtYnnrW9f1BrA3klrZivOo6BrXcjtU1.png',
        },
        {
            id: 8,
            projectName: 'Cikarang Dental Center',
            description:
                'Situs web Klinik Utama perawatan gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://cikarang.solmet.id',
            image: '/storage/projects/dfDc1N5Dv0JdhKvvuK6QH2GZ18ubkrbssvjpE17u.png',
        },
        {
            id: 9,
            projectName: 'Apotek dan Klinik Mitra Abadi',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://klinikmitraabadi.id/',
            image: '/storage/projects/trF8c3tDhxVNufYkqhIm9K5HTgVQBIQxdxg3Wl1O.png',
        },
        {
            id: 10,
            projectName: 'Klinik Pratama Welux Aesthetic Center',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://welux.solmet.id/',
            image: '/storage/projects/7rY2zWhy6ofT7UYzDQQYMy6SVDtz6iMXB1BACrki.png',
        },
        {
            id: 11,
            projectName: 'FX Dental Clinic',
            description:
                'Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://fxdentalclinic.com/',
            image: '/storage/projects/WYqTLqht09ymuh76UiiFwYcqecjgP44b6OkYhivr.png',
        },
        {
            id: 12,
            projectName: 'Klinik Utama Sri Husada',
            description:
                'Situs web Klinik Utama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://srihusada.solmet.id/',
            image: '/storage/projects/3SZaBKuKWR5ijWMuuMuoxEFbewJPVw9UYNpw2JFQ.png',
        },
        {
            id: 13,
            projectName: 'Klinik Pratama Bhuana Medika',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://klinikpratamabhuanamedika.com/',
            image: '/storage/projects/7mvgJFXjsxn8sMg4uD0LokBh9nhJ6MbV5vIeAaIh.png',
        },
        {
            id: 14,
            projectName: 'Ocean Smile Aesthetics',
            description:
                'Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://ocean.solmet.id/',
            image: '/storage/projects/mrzFwFccnnqYvWHVMCgdNA4MRumxrE7kZAoE19kG.png',
        },
        {
            id: 15,
            projectName: 'Neisa Dental Care',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://neisadentalcare.com/',
            image: '/storage/projects/VIBJBtJfDcMYt3kcd1nKnL8cClnihIRk4u4zdF2E.png',
        },
        {
            id: 16,
            projectName: 'Harvest Dental Care',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://harvest.solmet.id/',
            image: '/storage/projects/UwNgkAKhGzxLXOwe8whLidD2WW8fFR6xOwe57eea.png',
        },
        {
            id: 17,
            projectName: 'Kuta Care Clinic (Cura Drip IV Bali)',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://curadripbali.com/',
            image: '/storage/projects/qxfJswZV9uR3evk4mIQNB6eu9uWBM9UpzlTLKtPO.png',
        },
        {
            id: 18,
            projectName: 'Klinik Afa Pharmindo',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: '',
            image: '/storage/projects/iULflzuyMMENYxtq7cpKbDFGdmnMXyYxuVY5Lu9r.png',
        },
        {
            id: 19,
            projectName: 'Klinik Berkah Medika',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://berkah.solmet.id/',
            image: '/storage/projects/K9zWrCog3JCzFe0Mn6M3XWzy4QytxtizftUeCTJN.png',
        },
        {
            id: 20,
            projectName: "dr. D'beaute Clinic",
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'http://drdbeaute.com/',
            image: '/storage/projects/2pJHoeEjYDLpBLxpAFqzaS87T01gkiE9c8X4KHBY.png',
        },
        {
            id: 21,
            projectName: 'Abdul Karim Medika Center',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://klinikabdulkarimmedikacenter.com/',
            image: '/storage/projects/7MwuUwqLb3MkvaQQJXjSyZffIH1jNKt319rq3zaa.png',
        },
        {
            id: 22,
            projectName: 'Enhade Skin Clinic',
            description:
                'Situs web Klinik Kecantikan yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://enhadeskinclinic.com/',
            image: '/storage/projects/UAlPdF0ZnzU6bvjggMF9N3zmIz9m2vZgBLsVujrI.png',
        },
        {
            id: 23,
            projectName: 'Klinik Ananda Setia Budi',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://klinikanandasetiabudi.com/',
            image: '/storage/projects/0BaxpQGbZukXfWZ9SeFQgnMalaj5XtPPE0KKiYyJ.png',
        },
        {
            id: 24,
            projectName: 'M Dentist',
            description:
                'Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://mdentist.solmet.id/',
            image: '/storage/projects/7qotNAlhr58yah1s0QP5Do8GRrY5JeQYD6DvUbk7.png',
        },
        {
            id: 25,
            projectName: 'Gusher Medical Center',
            description:
                'Situs web Klinik Utama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wodpress', 'Canva'],
            link: 'https://gusermedical.com/',
            image: '/storage/projects/TQv4OTFUKi6yoaLtvokKMqlYit9URpVinFrJagjt.png',
        },
        {
            id: 26,
            projectName: 'Klinik Utama Smile Ministry',
            description:
                'Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://smileministry.id/',
            image: '/storage/projects/l0QbLGXGMPPqMdAi8cY8gANXMwVbJ5gajj5HKaSq.png',
        },
        {
            id: 27,
            projectName: 'Blooming Child Development Clinic',
            description:
                'Situs web Klinik Anak yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://bloomingclinic.id/',
            image: '/storage/projects/nhdDBLZkRKGBbCMj1mDWcstGYUxOUlvEqtwBQksP.png',
        },
        {
            id: 28,
            projectName: 'Klinik Anakku BSD',
            description:
                'Situs web Klinik Anak yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://klinikanakkubsd.com/',
            image: '/storage/projects/fAHLtrmnlVQyTiq4WYkrzTJZGD6IpNECYUI7hFcE.png',
        },
        {
            id: 29,
            projectName: 'KLINIK KIRA AESTHETIC CENTER',
            description:
                'Situs web Klinik Kecantikan yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://kiraaestheticcenter.com/',
            image: '/storage/projects/YbfCbawapl0vEIhMNw1aJEEHU2avzT8tFZIGXWCy.png',
        },
        {
            id: 30,
            projectName: 'Peddyplus Children’s Medical Centre',
            description:
                'Situs web Klinik Anak yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://peddyplus.co.id/',
            image: '/storage/projects/QRxQFBGagmWorwtNSJzQDYb6OrdYa86no1E113VN.png',
        },
        {
            id: 31,
            projectName: 'SiSawit',
            description: 'Aplikasi berbasis Web yang membantu RAM untuk mengotomatisasikan  kalkulasi timbangan sawit.',
            madeWith: ['Laravel', 'PHP', 'React.js', 'Typescript', 'HTML5', 'CSS', 'Git'],
            link: 'https://github.com/ibnahmad09/sisawit-universal',
            image: '/storage/projects/j6hXukqbEjCE8zVjUB9tBCmkk34yZhBqaRdOKVO7.png',
        },
        {
            id: 32,
            projectName: 'Futsal Desa Bukit Kemuning',
            description:
                'Aplikasi berbasis web untuk booking, memantau jadwal, dan fitur royalty kedalam sistem digital.',
            madeWith: ['Laravel', 'PHP', 'HTML5', 'CSS', 'Tailwind', 'Git'],
            link: 'https://github.com/ibnahmad09/projectFutsal',
            image: '/storage/projects/Maeg6sqMg0cgPLW78jtApn9zDffH3aDVMI4nqjE6.png',
        },
    ],
    skills: [
        {
            id: 1,
            name: 'Keahlian Bahasa Pemograman dan Framework',
            values: ['Next.js', 'JavaScript', 'Node', 'Laravel', 'HTML', 'CSS', 'Git'],
        },
        {
            id: 2,
            name: 'Keahlian Tools Editing',
            values: ['Canva', 'Capcut', 'Figma'],
        },
        {
            id: 3,
            name: 'Keahlian Tools Artificial Intelligent (AI)',
            values: ['ChatGPT', 'Claude AI', 'Canva AI', 'Opencode', 'Capcut AI', 'Antigravity'],
        },
        {
            id: 4,
            name: 'Keahlian Tools Perkantoran',
            values: ['Microsoft 365', 'Google Workspace', 'Google Meet/Zoom', 'Draw.io', 'Google Drive', 'Gmail.'],
        },
    ],
};
