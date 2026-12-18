import { useEffect, useState } from 'react';

import logoDark from '../../assets/base/logo-dark.ico';
import githubIcon from '../../assets/social/github.svg';
import instagramIcon from '../../assets/social/instagram.svg';
import linkedinIcon from '../../assets/social/linkedin.svg';
import type { AppProps } from '../../types/os';
import { usePortfolio } from '../../types/portfolio';
import { Icon, type IconName } from '../Icon';
import ContactMe from './ContactMe';
import SkillsExplorer from './SkillsExplorer';

const tabs = ['About Me', 'Experience', 'Education', 'Projects', 'Skills', 'Resume', 'Contact Me'] as const;

type Tab = (typeof tabs)[number];

const tabMeta: Record<Tab, { icon: IconName; color: string; group: 'Overview' | 'Connect' }> = {
    'About Me': { icon: 'user', color: 'text-sky-400', group: 'Overview' },
    Experience: { icon: 'briefcase', color: 'text-emerald-400', group: 'Overview' },
    Education: { icon: 'graduation', color: 'text-violet-400', group: 'Overview' },
    Projects: { icon: 'folder', color: 'text-amber-400', group: 'Overview' },
    Skills: { icon: 'sparkles', color: 'text-pink-400', group: 'Overview' },
    Resume: { icon: 'fileText', color: 'text-cyan-400', group: 'Overview' },
    'Contact Me': { icon: 'mail', color: 'text-blue-400', group: 'Connect' },
};

const chipClass =
    'inline-flex rounded-full border border-blue-400/25 bg-[#3b6bff]/20 px-2.5 py-0.5 text-[11px] font-medium text-blue-100';

function AboutSection({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
    const user = usePortfolio();
    const [photoPreviewOpen, setPhotoPreviewOpen] = useState(false);

    useEffect(() => {
        if (!photoPreviewOpen) {
            return;
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setPhotoPreviewOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [photoPreviewOpen]);

    const fullName = `${user.firstName} ${user.lastName}`.trim();

    const quickAccess: {
        label: string;
        count: string;
        tab: Tab;
        icon: IconName;
        accent: string;
    }[] = [
        {
            label: 'Proyek',
            count: `${user.projects.length} item`,
            tab: 'Projects',
            icon: 'folder',
            accent: 'bg-amber-400/15 text-amber-300 border-amber-400/20',
        },
        {
            label: 'Pengalaman',
            count: `${user.experiences.length} peran`,
            tab: 'Experience',
            icon: 'briefcase',
            accent: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/20',
        },
        {
            label: 'Keterampilan',
            count: `${user.skills.length} kelompok`,
            tab: 'Skills',
            icon: 'sparkles',
            accent: 'bg-sky-400/15 text-sky-300 border-sky-400/20',
        },
    ];

    const personalInfo = [
        {
            label: 'Pendidikan',
            value: 'Sistem Informasi',
            icon: 'graduation' as IconName,
            accent: 'bg-violet-400/15 text-violet-300 border-violet-400/20',
        },
        {
            label: 'Universitas',
            value: 'USTI Pekanbaru',
            icon: 'briefcase' as IconName,
            accent: 'bg-blue-400/15 text-blue-300 border-blue-400/20',
        },
        {
            label: 'Kelulusan',
            value: '2025',
            icon: 'check' as IconName,
            accent: 'bg-cyan-400/15 text-cyan-300 border-cyan-400/20',
        },
    ];

    const socials = [
        user.gitHub
            ? {
                  name: 'GitHub',
                  hint: 'Lihat repositori di GitHub',
                  href: user.gitHub.startsWith('http') ? user.gitHub : `https://github.com/${user.gitHub}`,
                  icon: githubIcon,
              }
            : null,
        user.linkedIn
            ? {
                  name: 'LinkedIn',
                  hint: 'Terhubung di LinkedIn',
                  href: user.linkedIn.startsWith('http')
                      ? user.linkedIn
                      : `https://www.linkedin.com/${user.linkedIn}`,
                  icon: linkedinIcon,
              }
            : null,
        user.instagram
            ? {
                  name: 'Instagram',
                  hint: 'Kunjungi profil Instagram',
                  href: user.instagram.startsWith('http')
                      ? user.instagram
                      : `https://www.instagram.com/${user.instagram.replace(/^@/, '')}`,
                  icon: instagramIcon,
              }
            : null,
    ].filter((item): item is { name: string; hint: string; href: string; icon: string } => item !== null);

    return (
        <div className="flex flex-col gap-5">
            {/* 1. Header Profil (Windows 11 Accounts / Welcome Center style) */}
            <section className="os-glass-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-[#3b6bff]/20 blur-3xl"
                />
                <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
                    <button
                        type="button"
                        onClick={() => setPhotoPreviewOpen(true)}
                        aria-label={`Perbesar foto profil ${fullName}`}
                        title="Klik untuk memperbesar foto profil"
                        className="group relative h-28 w-28 shrink-0 rounded-full p-1 ring-2 ring-blue-400/40 transition duration-200 hover:scale-[1.03] hover:ring-blue-300/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:h-32 sm:w-32"
                    >
                        <img
                            src={user.userImage}
                            alt={fullName}
                            className="h-full w-full rounded-full bg-white/10 object-cover object-top shadow-xl"
                        />
                        <span className="pointer-events-none absolute inset-1 flex items-center justify-center rounded-full bg-slate-950/55 text-[11px] font-medium text-white opacity-0 backdrop-blur-[2px] transition duration-200 group-hover:opacity-100">
                            Perbesar
                        </span>
                    </button>

                    <div className="min-w-0 flex-1">
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-[#3b6bff]/15 px-2.5 py-0.5 text-[11px] font-medium text-blue-200">
                            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                            Profil Pengguna
                        </div>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
                            {fullName}
                        </h2>
                        <p className="mt-1 text-sm font-medium text-blue-300">Full Stack Developer</p>

                        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-slate-200">
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                                Indonesia
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-slate-200">
                                <Icon name="graduation" className="h-3.5 w-3.5 text-blue-300" />
                                Lulusan 2025
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Pendahuluan */}
            <section className="os-glass-card rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/25 bg-[#3b6bff]/15 text-blue-300">
                            <Icon name="user" className="h-4 w-4" />
                        </span>
                        <div>
                            <h3 className="text-sm font-semibold text-white">Pendahuluan</h3>
                            <p className="text-[11px] text-slate-400">Ringkasan singkat mengenai latar belakang dan minat</p>
                        </div>
                    </div>
                </div>

                <div className="mt-4 space-y-3">
                    {user.aboutMe.intro && (
                        <p className="text-sm font-medium leading-relaxed text-blue-200">{user.aboutMe.intro}</p>
                    )}
                    {user.aboutMe.description && (
                        <p className="text-sm leading-relaxed text-slate-200/90">{user.aboutMe.description}</p>
                    )}
                    {user.aboutMe.outro && (
                        <p className="text-sm leading-relaxed text-slate-300/85">{user.aboutMe.outro}</p>
                    )}
                </div>
            </section>

            {/* 3. Informasi Pribadi */}
            <section className="flex flex-col gap-2.5">
                <h3 className="px-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Informasi Pribadi
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {personalInfo.map((item) => (
                        <div
                            key={item.label}
                            className="os-glass-card flex items-center gap-3.5 rounded-xl px-4 py-3.5 transition duration-200 hover:border-blue-400/35 hover:bg-white/[0.08]"
                        >
                            <span
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${item.accent}`}
                            >
                                <Icon name={item.icon} className="h-4.5 w-4.5" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-[11px] text-slate-400">{item.label}</p>
                                <p className="truncate text-sm font-medium text-white">{item.value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Akses Cepat */}
            <section className="flex flex-col gap-2.5">
                <h3 className="px-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">Akses Cepat</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {quickAccess.map((item) => (
                        <button
                            key={item.label}
                            type="button"
                            onClick={() => onNavigate(item.tab)}
                            className="os-glass-card group flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left transition duration-200 hover:border-blue-400/45 hover:bg-white/[0.09] hover:shadow-lg hover:shadow-blue-950/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                            <div className="flex min-w-0 items-center gap-3">
                                <span
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition duration-200 group-hover:scale-105 ${item.accent}`}
                                >
                                    <Icon name={item.icon} className="h-5 w-5" />
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-white group-hover:text-blue-200">
                                        {item.label}
                                    </p>
                                    <p className="text-[11px] text-slate-400">{item.count}</p>
                                </div>
                            </div>
                            <Icon
                                name="chevronRight"
                                className="h-4 w-4 shrink-0 text-slate-400 transition duration-200 group-hover:translate-x-0.5 group-hover:text-blue-300"
                            />
                        </button>
                    ))}
                </div>
            </section>

            {/* 5. Koneksi Sosial */}
            {socials.length > 0 && (
                <section className="os-glass-card flex flex-col gap-3 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h3 className="text-sm font-semibold text-white">Koneksi Sosial</h3>
                        <p className="text-[11px] text-slate-400">Terhubung melalui profil media sosial resmi</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                        {socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={social.name}
                                title={social.hint}
                                className="group relative inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-white/[0.11] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                                <img
                                    src={social.icon}
                                    alt=""
                                    className="h-4.5 w-4.5 transition duration-200 group-hover:scale-110"
                                />
                                <span>{social.name}</span>
                                <span
                                    role="tooltip"
                                    className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 rounded-md border border-white/15 bg-[#0b1024]/95 px-2.5 py-1 text-[11px] font-normal whitespace-nowrap text-slate-100 opacity-0 shadow-lg backdrop-blur-md transition duration-150 group-hover:opacity-100"
                                >
                                    {social.hint}
                                </span>
                            </a>
                        ))}
                    </div>
                </section>
            )}

            {/* Pratinjau Foto Profil */}
            {photoPreviewOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Pratinjau foto profil ${fullName}`}
                    onClick={() => setPhotoPreviewOpen(false)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
                >
                    <div
                        onClick={(event) => event.stopPropagation()}
                        className="os-window relative flex w-full max-w-sm flex-col items-center rounded-2xl p-6 text-center"
                    >
                        <button
                            type="button"
                            onClick={() => setPhotoPreviewOpen(false)}
                            aria-label="Tutup pratinjau foto"
                            className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-slate-300 transition hover:bg-white/[0.14] hover:text-white"
                        >
                            <Icon name="close" className="h-4 w-4" />
                        </button>
                        <img
                            src={user.userImage}
                            alt={fullName}
                            className="h-56 w-56 rounded-full border-2 border-blue-400/40 bg-white/10 object-cover object-top shadow-2xl sm:h-64 sm:w-64"
                        />
                        <p className="mt-4 text-base font-semibold text-white">{fullName}</p>
                        <p className="text-xs text-blue-300">Full Stack Developer · Indonesia</p>
                    </div>
                </div>
            )}
        </div>
    );
}

function ExperienceSection() {
    const user = usePortfolio();

    return (
        <div className="flex flex-col gap-4">
            {user.experiences.map((experience) => (
                <div key={experience.id} className="os-glass-card rounded-2xl p-4 sm:p-5">
                    <div className="flex items-center gap-3">
                        {experience.organizationPicture ? (
                            <img
                                src={experience.organizationPicture}
                                alt=""
                                className="h-11 w-11 shrink-0 rounded-xl border border-white/15 bg-white/10 object-contain p-1"
                            />
                        ) : (
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3b6bff]/25 text-xs font-semibold text-blue-200">
                                {experience.organization.slice(0, 2).toUpperCase()}
                            </span>
                        )}
                        <div>
                            <p className="font-semibold text-white">{experience.organization}</p>
                            <p className="text-xs text-slate-400">
                                {experience.startDate} – {experience.endDate ?? 'Present'}
                            </p>
                        </div>
                    </div>
                    <div className="mt-4 flex flex-col gap-3">
                        {experience.positions.map((position) => (
                            <div key={position.id} className="border-l-2 border-blue-400/50 pl-3.5">
                                {position.positionName && (
                                    <p className="text-sm font-medium text-blue-100">{position.positionName}</p>
                                )}
                                <p className="text-xs text-slate-400">
                                    {position.startDate} – {position.endDate || 'Present'}
                                </p>
                                <p className="mt-1.5 text-sm leading-relaxed text-slate-200/90">
                                    {position.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

function EducationSection() {
    const user = usePortfolio();

    return (
        <div className="flex flex-col gap-3">
            {user.education.map((item) => (
                <div key={item.id} className="os-glass-card flex items-center gap-4 rounded-2xl p-4">
                    <span className="flex h-11 min-w-16 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-[#3b6bff]/20 px-2.5 text-xs font-semibold text-blue-200">
                        {item.year}
                    </span>
                    <div>
                        <p className="font-semibold text-white">{item.instituteName}</p>
                        <p className="text-sm text-slate-300">{item.degree}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function ProjectsSection({ search, view }: { search: string; view: 'grid' | 'list' }) {
    const user = usePortfolio();
    const query = search.trim().toLowerCase();
    const filtered = query
        ? user.projects.filter(
              (p) =>
                  p.projectName.toLowerCase().includes(query) ||
                  p.description.toLowerCase().includes(query) ||
                  p.madeWith.some((t) => t.toLowerCase().includes(query)),
          )
        : user.projects;

    if (filtered.length === 0) {
        return (
            <div className="os-glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
                Tidak ada project yang cocok dengan pencarian &ldquo;{search}&rdquo;.
            </div>
        );
    }

    return (
        <div className={view === 'grid' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'flex flex-col gap-3'}>
            {filtered.map((project) => {
                const cardContent =
                    view === 'grid' ? (
                        <>
                            {project.image ? (
                                <div className="aspect-video w-full overflow-hidden border-b border-white/10 bg-black/30">
                                    <img
                                        src={project.image}
                                        alt={project.projectName}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                    />
                                </div>
                            ) : (
                                <div className="flex aspect-video w-full items-center justify-center border-b border-white/10 bg-gradient-to-br from-[#1d3575]/60 to-[#0d1530]/80">
                                    <Icon name="folder" className="h-9 w-9 text-amber-300/70" />
                                </div>
                            )}
                            <div className="flex flex-1 flex-col p-3.5">
                                <span className="line-clamp-1 text-sm font-semibold text-white group-hover:text-blue-300">
                                    {project.projectName}
                                </span>
                                <span className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-300/85">
                                    {project.description}
                                </span>
                                {project.madeWith.length > 0 && (
                                    <span className="mt-3 flex flex-wrap gap-1.5">
                                        {project.madeWith.map((tech) => (
                                            <span key={tech} className={chipClass}>
                                                {tech}
                                            </span>
                                        ))}
                                    </span>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-4 p-3">
                            {project.image ? (
                                <img
                                    src={project.image}
                                    alt={project.projectName}
                                    loading="lazy"
                                    className="h-14 w-24 shrink-0 rounded-lg border border-white/10 object-cover"
                                />
                            ) : (
                                <div className="flex h-14 w-24 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06]">
                                    <Icon name="folder" className="h-6 w-6 text-amber-300/80" />
                                </div>
                            )}
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-white group-hover:text-blue-300">
                                    {project.projectName}
                                </p>
                                <p className="mt-0.5 line-clamp-1 text-xs text-slate-300/80">{project.description}</p>
                            </div>
                            <div className="hidden shrink-0 flex-wrap gap-1 sm:flex">
                                {project.madeWith.map((tech) => (
                                    <span key={tech} className={chipClass}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    );

                const cardClass =
                    'os-glass-card group flex flex-col overflow-hidden rounded-xl transition hover:border-blue-400/45 hover:bg-white/[0.09] hover:shadow-lg hover:shadow-blue-950/50';

                return project.link ? (
                    <a
                        key={project.id}
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className={cardClass}
                    >
                        {cardContent}
                    </a>
                ) : (
                    <div key={project.id} className={cardClass}>
                        {cardContent}
                    </div>
                );
            })}
        </div>
    );
}

function ResumeSection() {
    const user = usePortfolio();

    return (
        <div className="flex h-full flex-col gap-3">
            <iframe
                src={user.resume}
                title="Resume"
                className="min-h-[420px] w-full flex-1 rounded-xl border border-white/15 bg-white"
            />
        </div>
    );
}

export default function AboutMe({ state }: AppProps) {
    const user = usePortfolio();
    const maximized = state.windows.aboutMe.maximized;
    const [activeTab, setActiveTab] = useState<Tab>('About Me');
    const [search, setSearch] = useState('');
    const [projectView, setProjectView] = useState<'grid' | 'list'>('grid');

    const overviewTabs = tabs.filter((tab) => tabMeta[tab].group === 'Overview');
    const connectTabs = tabs.filter((tab) => tabMeta[tab].group === 'Connect');

    const itemCountLabel =
        activeTab === 'Projects'
            ? `${user.projects.length} projects`
            : activeTab === 'Experience'
              ? `${user.experiences.length} experiences`
              : activeTab === 'Education'
                ? `${user.education.length} items`
                : activeTab === 'Skills'
                  ? `${user.skills.length} categories`
                  : `${user.firstName} ${user.lastName}`;

    return (
        <div className="flex h-full min-h-0 text-slate-100">
            <nav className="hidden w-52 shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-black/25 p-3 md:flex">
                <div className="flex items-center gap-2.5 px-2.5 pb-3">
                    <img src={logoDark} alt="Logo" className="h-7 w-7 rounded-lg object-contain" />
                    <p className="text-sm font-semibold tracking-tight text-white">Portfolio</p>
                </div>

                <p className="mb-1.5 px-2.5 text-[11px] font-medium text-white/40">Overview</p>
                <ul className="flex flex-col gap-0.5">
                    {overviewTabs.map((tab) => {
                        const meta = tabMeta[tab];
                        const active = activeTab === tab;
                        return (
                            <li key={tab}>
                                <button
                                    type="button"
                                    onClick={() => setActiveTab(tab)}
                                    aria-current={active ? 'page' : undefined}
                                    className={[
                                        'flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition',
                                        active
                                            ? 'border border-white/12 bg-white/12 text-white shadow-sm'
                                            : 'border border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white',
                                    ].join(' ')}
                                >
                                    <span className="flex items-center gap-2.5 truncate">
                                        <Icon name={meta.icon} className={`h-4 w-4 shrink-0 ${meta.color}`} />
                                        <span className="truncate">{tab}</span>
                                    </span>
                                    <Icon name="chevronRight" className="h-3.5 w-3.5 shrink-0 text-white/35" />
                                </button>
                            </li>
                        );
                    })}
                </ul>

                <p className="mt-5 mb-1.5 px-2.5 text-[11px] font-medium text-white/40">Connect</p>
                <ul className="flex flex-col gap-0.5">
                    {connectTabs.map((tab) => {
                        const meta = tabMeta[tab];
                        const active = activeTab === tab;
                        return (
                            <li key={tab}>
                                <button
                                    type="button"
                                    onClick={() => setActiveTab(tab)}
                                    aria-current={active ? 'page' : undefined}
                                    className={[
                                        'flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition',
                                        active
                                            ? 'border border-white/12 bg-white/12 text-white shadow-sm'
                                            : 'border border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white',
                                    ].join(' ')}
                                >
                                    <span className="flex items-center gap-2.5 truncate">
                                        <Icon name={meta.icon} className={`h-4 w-4 shrink-0 ${meta.color}`} />
                                        <span className="truncate">{tab}</span>
                                    </span>
                                    <Icon name="chevronRight" className="h-3.5 w-3.5 shrink-0 text-white/35" />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                <div className="os-scroll flex shrink-0 gap-1 overflow-x-auto border-b border-white/10 bg-black/20 p-2 md:hidden">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            className={[
                                'shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition',
                                activeTab === tab
                                    ? 'bg-[#3b6bff] text-white'
                                    : 'text-slate-300 hover:bg-white/10 hover:text-white',
                            ].join(' ')}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <span>Portfolio</span>
                        <Icon name="chevronRight" className="h-3.5 w-3.5 text-white/35" />
                        <span className="font-medium text-white">{activeTab}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        {activeTab === 'Projects' && (
                            <div className="relative">
                                <Icon
                                    name="search"
                                    className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
                                />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search"
                                    className="w-36 rounded-lg border border-white/12 bg-black/25 py-1.5 pr-3 pl-8 text-xs text-white placeholder-white/40 outline-none transition focus:w-48 focus:border-[#4f7cff]"
                                />
                            </div>
                        )}

                        {activeTab === 'Resume' && (
                            <a
                                href={user.resume}
                                download
                                className="rounded-lg bg-[#3b6bff] px-3.5 py-1.5 text-xs font-medium text-white shadow-md shadow-blue-600/30 transition hover:bg-[#4d7aff]"
                            >
                                Download PDF
                            </a>
                        )}
                    </div>
                </div>

                <div className="os-scroll min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
                    {activeTab === 'About Me' && <AboutSection onNavigate={setActiveTab} />}
                    {activeTab === 'Experience' && <ExperienceSection />}
                    {activeTab === 'Education' && <EducationSection />}
                    {activeTab === 'Projects' && <ProjectsSection search={search} view={projectView} />}
                    {activeTab === 'Skills' && <SkillsExplorer maximized={maximized} />}
                    {activeTab === 'Resume' && <ResumeSection />}
                    {activeTab === 'Contact Me' && <ContactMe />}
                </div>

                <div className="flex shrink-0 items-center justify-between border-t border-white/10 bg-black/20 px-5 py-2 text-[11px] text-slate-400">
                    <span>{itemCountLabel}</span>
                    {activeTab === 'Projects' && (
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                aria-label="List view"
                                onClick={() => setProjectView('list')}
                                className={[
                                    'flex h-6 w-6 items-center justify-center rounded-md transition',
                                    projectView === 'list'
                                        ? 'bg-[#3b6bff] text-white'
                                        : 'text-white/60 hover:bg-white/10 hover:text-white',
                                ].join(' ')}
                            >
                                <Icon name="list" className="h-3.5 w-3.5" />
                            </button>
                            <button
                                type="button"
                                aria-label="Grid view"
                                onClick={() => setProjectView('grid')}
                                className={[
                                    'flex h-6 w-6 items-center justify-center rounded-md transition',
                                    projectView === 'grid'
                                        ? 'bg-[#3b6bff] text-white'
                                        : 'text-white/60 hover:bg-white/10 hover:text-white',
                                ].join(' ')}
                            >
                                <Icon name="grid" className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
