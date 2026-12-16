import default_avatar from '../assets/base/default_avatar.svg';
import KloudGin from '../assets/data/KloudGin.png';
import Freelance from '../assets/data/Freelance.png';
import PayPal from '../assets/data/PayPal.jpeg';
import ResumePDF from '../assets/Srinibas_Biswal_Resume.pdf';

export interface Position {
    positionName: string;
    startDate: string;
    endDate: string;
    isPresent: boolean;
    description: string;
}

export interface Experience {
    organization: string;
    organizationPicture: string;
    isCurrent: boolean;
    startDate: string;
    endDate: string | null;
    positions: Position[];
}

export interface Education {
    instituteName: string;
    degree: string;
    year: string;
}

export interface Project {
    projectName: string;
    description: string;
    madeWith: string[];
    link: string;
}

export interface SkillGroup {
    name: string;
    values: string[];
}

export interface User {
    firstName: string;
    lastName: string;
    userImage: string;
    resume: string;
    email: string;
    linkedIn: string;
    gitHub: string;
    aboutMe: { intro: string; description: string; outro: string };
    experiences: Experience[];
    education: Education[];
    projects: Project[];
    skills: SkillGroup[];
}

export const user: User = {
    firstName: 'Aditya',
    lastName: 'Ahmad Mulyana',
    userImage: default_avatar,
    resume: ResumePDF,
    email: 'adityaahma927@gmail.com',
    linkedIn: 'in/aditya-ahmad-mulyana-35bb5b252',
    gitHub: 'ibnahmad09',
    aboutMe: {
        intro: "Saya seorang Full Stack Developer dari Indonesia.",
        description:
            'I enjoy taking up complex problems and converting to an usable format. My major domains are Web Development (React / Angular / Node) and Software Development (Java / Python).',
        outro: "When I'm not developing any stuff, you will find me re-watching an episode of The Office or exploring a new place.",
    },
    experiences: [
        {
            organization: 'Assist.id',
            organizationPicture: PayPal,
            isCurrent: true,
            startDate: 'Maret 2026',
            endDate: "Sekarang",
            positions: [
                {
                    positionName: '',
                    startDate: 'Maret 2026',
                    endDate: 'Desember 2026',
                    isPresent: true,
                    description:
                        'Bekerja di bagian divisi Digital Marketing sebagai Web Designer, bertanggung jawab atas pengembangan dan pemeliharaan website rumah sakit ataupun klinik berbasis Wordpress. Berkolaborasi dengan tim di divisi Digital Marketing dalam membantu mengumpulkan konten dari pihak rumah sakit dan klinik.  Mengelola situs Wordpress rumah sakit dan klinik untuk melakukan update rutin ketika ada konten baru dari pihak terkait. Selama bekerja di Assist.id, telah menyelesaikan sebanyak 30 proyek website dalam 9 bulan terakhir. ',
                },
            ],
        },
        {
            organization: 'Freelance Developer',
            organizationPicture: Freelance,
            isCurrent: false,
            startDate: '2024',
            endDate: 'Sekarang',
            positions: [
                {
                    positionName: 'Fullstack Developer',
                    startDate: '2024',
                    endDate: 'Sekarang',
                    isPresent: false,
                    description:
                        "Saya adalah seorang freelance developer yang selama masa kuliah saya, yaitu membuat aplikasi berbasis website dan telah menyelesaikan sebanyak 5 proyek website. Dari pengalaman tersebut, saya mampu dalam memanajemen waktu, pemahaman kebutuhan customer serta problem solving.",
                },
            ],
        },
    ],
    education: [
        {
            instituteName: "Universitas Sains dan Teknologi Indonesia (USTI), Pekanbaru",
            degree: "Sarjana Sistem Informasi",
            year: '2021 - 2025',
        },
        {
            instituteName: 'O.D.M. Public School, Bhubaneswar',
            degree: 'Intermediate',
            year: '2015',
        },
        {
            instituteName: 'Prabhujee English Medium School, Bhubaneswar',
            degree: 'Matriculation',
            year: '2013',
        },
    ],
    projects: [
        {
            projectName: 'Klinik Utama Rawat Inap Arsy Medica',
            description:
                'Situs web Klinik yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://arsy.solmet.id/',
        },
        {
            projectName: 'klinik Utama Setara',
            description:
                'Situs web Klinik Utama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://setara.solmet.id/',
        },
        {
            projectName: 'Lumynald Aesthetic Clinic',
            description:
                'Situs web Klinik kecantikan yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://lumynald.solmet.id/',
        },
        {
            projectName: 'Klinik Al Akbar',
            description:
                'Situs web Klinik Kandungan yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://alakbar.solmet.id/',
        },
        {
            projectName: 'Saya Dental Clinic',
            description:
                'Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://sayadental.solmet.id/',
        },
        {
            projectName: 'Docfio Clinic',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://docfioclinic.com/',
        },
        {
            projectName: 'Klinik Utama Seri Dental',
            description:
                'Situs web Klinik Utama perawatan gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://seridental.solmet.id/',
        },
        {
            projectName: 'Klinik Utama Seri Dental',
            description:
                'Situs web Klinik Utama perawatan gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://seridental.solmet.id/',
        },
        {
            projectName: 'Cikarang Dental Center',
            description:
                'Situs web Klinik Utama perawatan gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://cikarang.solmet.id',
        },
        {
            projectName: 'Apotek dan Klink Mitra Abadi',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://klinikmitraabadi.id/',
        },
        {
            projectName: 'Klinik Pratama Welux Aesthetic Center',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://welux.solmet.id/',
        },
        {
            projectName: 'FX Dental Clinic',
            description:
                'Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://fxdentalclinic.com/',
        },
        {
            projectName: 'Klinik Utama Sri Husada',
            description:
                'Situs web Klinik Utama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://srihusada.solmet.id/',
        },
        {
            projectName: 'Klinik Pratama Bhuana Medika',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://bhuana.solmet.id/',
        },
        {
            projectName: 'Klinik Pratama Bhuana Medika',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://klinikpratamabhuanamedika.com/',
        },
        {
            projectName: 'Ocean Smile Aesthetics',
            description:
                'Situs web Klinik Gigi yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://ocean.solmet.id/',
        },
        {
            projectName: 'Neisa Dental Care',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://neisadentalcare.com/',
        },
        {
            projectName: 'Harvest Dental Care',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://harvest.solmet.id/',
        },
        {
            projectName: 'Kuta Care Clinic (Cura Drip IV Bali)',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://curadripbali.com/',
        },
        {
            projectName: 'Neisa Dental Care',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://neisadentalcare.com/',
        },
        {
            projectName: 'Neisa Dental Care',
            description:
                'Situs web Klinik Pratama yang dapat disesuaikan, di mana pengguna dapat mengatur berbagai komponen aplikasi tersebut.',
            madeWith: ['Wordpress', 'Canva'],
            link: 'https://neisadentalcare.com/',
        },



    ],
    skills: [
        {
            name: 'Keahlian Bahasa Pemograman dan Framework',
            values: ['Next.js', 'JavaScript', 'Node', 'Laravel', 'Java', 'Firebase', 'HTML', 'CSS', 'Git'],
        },
        {
            name: 'Keahlian Tools Editing',
            values: ['Canva', 'Capcut', 'Figma'],
        },
        {
            name: 'Keahlian Tools Artificial Intelligent (AI) ',
            values: ['ChatGPT', 'Claude AI', 'Canva AI', 'Opencode', 'Capcut AI', 'Antigravity'],
        },
    ],
};
