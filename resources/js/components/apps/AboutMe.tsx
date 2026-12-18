import { useEffect, useState } from 'react';

import logoDark from '../../assets/base/logo-dark.ico';
import githubIcon from '../../assets/social/github.svg';
import instagramIcon from '../../assets/social/instagram.svg';
import linkedinIcon from '../../assets/social/linkedin.svg';
import type { AppProps } from '../../types/os';
import { usePortfolio } from '../../types/portfolio';
import { Icon, type IconName } from '../Icon';
import ContactMe from './ContactMe';
import ExperienceExplorer from './ExperienceExplorer';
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

type Win11IconName =
    | 'folder'
    | 'briefcase'
    | 'skills'
    | 'education'
    | 'university'
    | 'calendar'
    | 'account'
    | 'location';

function Win11Icon({ name, className = 'h-9 w-9' }: { name: Win11IconName; className?: string }) {
    switch (name) {
        case 'folder':
            return (
                <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                    <defs>
                        <linearGradient id="w11_folder_back" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f5b82e" />
                            <stop offset="100%" stopColor="#d98a00" />
                        </linearGradient>
                        <linearGradient id="w11_folder_front" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#ffe17d" />
                            <stop offset="55%" stopColor="#fbc740" />
                            <stop offset="100%" stopColor="#e5a210" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M5 13.5A4.5 4.5 0 0 1 9.5 9h9.2a3.5 3.5 0 0 1 2.47 1.02L24 12.8h14.5A4.5 4.5 0 0 1 43 17.3v2.2H5v-6Z"
                        fill="url(#w11_folder_back)"
                    />
                    <rect x="4" y="16" width="40" height="24" rx="4.5" fill="url(#w11_folder_front)" />
                    <path
                        d="M8.5 16h31A4.5 4.5 0 0 1 44 20.5v1a4.5 4.5 0 0 0-4.5-4.5h-31A4.5 4.5 0 0 0 4 21.5v-1A4.5 4.5 0 0 1 8.5 16Z"
                        fill="#fff7d6"
                        fillOpacity="0.65"
                    />
                </svg>
            );
        case 'briefcase':
            return (
                <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                    <defs>
                        <linearGradient id="w11_brief_body" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#34d399" />
                            <stop offset="100%" stopColor="#059669" />
                        </linearGradient>
                        <linearGradient id="w11_brief_top" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#6ee7b7" />
                            <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M17 14v-2.5A3.5 3.5 0 0 1 20.5 8h7A3.5 3.5 0 0 1 31 11.5V14"
                        fill="none"
                        stroke="#6ee7b7"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <rect x="5" y="14" width="38" height="26" rx="5" fill="url(#w11_brief_body)" />
                    <path d="M5 19a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5v4.5a3.5 3.5 0 0 1-3.5 3.5h-31A3.5 3.5 0 0 1 5 23.5V19Z" fill="url(#w11_brief_top)" />
                    <rect x="20" y="23.5" width="8" height="5" rx="2" fill="#ecfdf5" />
                </svg>
            );
        case 'skills':
            return (
                <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                    <defs>
                        <linearGradient id="w11_sk_1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#60a5fa" />
                            <stop offset="100%" stopColor="#2563eb" />
                        </linearGradient>
                        <linearGradient id="w11_sk_2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="100%" stopColor="#0284c7" />
                        </linearGradient>
                        <linearGradient id="w11_sk_3" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#a78bfa" />
                            <stop offset="100%" stopColor="#6d28d9" />
                        </linearGradient>
                    </defs>
                    <rect x="7" y="7" width="15.5" height="15.5" rx="4" fill="url(#w11_sk_2)" />
                    <rect x="25.5" y="7" width="15.5" height="15.5" rx="4" fill="url(#w11_sk_1)" />
                    <rect x="7" y="25.5" width="15.5" height="15.5" rx="4" fill="url(#w11_sk_1)" />
                    <rect x="25.5" y="25.5" width="15.5" height="15.5" rx="4" fill="url(#w11_sk_3)" />
                    <path d="M12.5 14.75h4.5m-2.25-2.25v4.5" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M30.5 33.25h5.5" stroke="#ede9fe" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
            );
        case 'education':
            return (
                <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                    <defs>
                        <linearGradient id="w11_edu_top" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#a78bfa" />
                            <stop offset="100%" stopColor="#6d28d9" />
                        </linearGradient>
                        <linearGradient id="w11_edu_base" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#7c3aed" />
                            <stop offset="100%" stopColor="#4c1d95" />
                        </linearGradient>
                    </defs>
                    <path d="M12 22v9.5c0 3 5.4 6.5 12 6.5s12-3.5 12-6.5V22l-12 5.5L12 22Z" fill="url(#w11_edu_base)" />
                    <path d="M24 10 4 19l20 9 20-9-20-9Z" fill="url(#w11_edu_top)" />
                    <path d="M40 20.5v10" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="40" cy="32" r="2.5" fill="#fbbf24" />
                </svg>
            );
        case 'university':
            return (
                <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                    <defs>
                        <linearGradient id="w11_uni_roof" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#60a5fa" />
                            <stop offset="100%" stopColor="#2563eb" />
                        </linearGradient>
                        <linearGradient id="w11_uni_body" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#dbeafe" />
                            <stop offset="100%" stopColor="#93c5fd" />
                        </linearGradient>
                    </defs>
                    <path d="M24 7 6 16.5a1.5 1.5 0 0 0 .7 2.8h34.6a1.5 1.5 0 0 0 .7-2.8L24 7Z" fill="url(#w11_uni_roof)" />
                    <rect x="10" y="21" width="5" height="14" rx="1.5" fill="url(#w11_uni_body)" />
                    <rect x="21.5" y="21" width="5" height="14" rx="1.5" fill="url(#w11_uni_body)" />
                    <rect x="33" y="21" width="5" height="14" rx="1.5" fill="url(#w11_uni_body)" />
                    <rect x="6" y="35" width="36" height="5" rx="2" fill="url(#w11_uni_roof)" />
                </svg>
            );
        case 'calendar':
            return (
                <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                    <defs>
                        <linearGradient id="w11_cal_head" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="100%" stopColor="#0284c7" />
                        </linearGradient>
                        <linearGradient id="w11_cal_body" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#f0f9ff" />
                            <stop offset="100%" stopColor="#bae6fd" />
                        </linearGradient>
                    </defs>
                    <rect x="6" y="10" width="36" height="32" rx="5" fill="url(#w11_cal_body)" />
                    <path d="M6 15a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v5H6v-5Z" fill="url(#w11_cal_head)" />
                    <rect x="14" y="6" width="3.5" height="8" rx="1.75" fill="#e0f2fe" />
                    <rect x="30.5" y="6" width="3.5" height="8" rx="1.75" fill="#e0f2fe" />
                    <rect x="13" y="25" width="6" height="5" rx="1.5" fill="#0284c7" />
                    <rect x="21" y="25" width="6" height="5" rx="1.5" fill="#7dd3fc" />
                    <rect x="29" y="25" width="6" height="5" rx="1.5" fill="#7dd3fc" />
                    <rect x="13" y="32.5" width="6" height="5" rx="1.5" fill="#7dd3fc" />
                    <rect x="21" y="32.5" width="6" height="5" rx="1.5" fill="#7dd3fc" />
                </svg>
            );
        case 'account':
            return (
                <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                    <defs>
                        <linearGradient id="w11_acc_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#4cc2ff" />
                            <stop offset="100%" stopColor="#1d4ed8" />
                        </linearGradient>
                    </defs>
                    <circle cx="24" cy="24" r="20" fill="url(#w11_acc_bg)" />
                    <circle cx="24" cy="18.5" r="6.5" fill="#eff6ff" />
                    <path d="M12.5 36.2c2.2-5.2 6.4-8.2 11.5-8.2s9.3 3 11.5 8.2a17.8 17.8 0 0 1-23 0Z" fill="#eff6ff" />
                </svg>
            );
        case 'location':
            return (
                <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                    <defs>
                        <linearGradient id="w11_loc" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fb7185" />
                            <stop offset="100%" stopColor="#e11d48" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M24 6c-8.28 0-15 6.55-15 14.63C9 31.1 24 43 24 43s15-11.9 15-22.37C39 12.55 32.28 6 24 6Z"
                        fill="url(#w11_loc)"
                    />
                    <circle cx="24" cy="20.5" r="5.5" fill="#fff1f2" />
                </svg>
            );
    }
}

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
        icon: Win11IconName;
    }[] = [
        {
            label: 'Proyek',
            count: `${user.projects.length} item`,
            tab: 'Projects',
            icon: 'folder',
        },
        {
            label: 'Pengalaman',
            count: `${user.experiences.length} peran`,
            tab: 'Experience',
            icon: 'briefcase',
        },
        {
            label: 'Keterampilan',
            count: `${user.skills.length} kelompok`,
            tab: 'Skills',
            icon: 'skills',
        },
    ];

    const personalInfo: {
        label: string;
        value: string;
        icon: Win11IconName;
    }[] = [
        {
            label: 'Pendidikan',
            value: 'Sistem Informasi',
            icon: 'education',
        },
        {
            label: 'Universitas',
            value: 'USTI Pekanbaru',
            icon: 'university',
        },
        {
            label: 'Kelulusan',
            value: '2025',
            icon: 'calendar',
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
                            <Icon name="windows11" className="h-3 w-3" />
                            Profil Pengguna
                        </div>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
                            {fullName}
                        </h2>
                        <p className="mt-1 text-sm font-medium text-blue-300">Full Stack Developer</p>

                        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-slate-200">
                                <Win11Icon name="location" className="h-4 w-4" />
                                Indonesia
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-slate-200">
                                <Win11Icon name="calendar" className="h-4 w-4" />
                                Lulusan 2025
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Pendahuluan */}
            <section className="os-glass-card rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-3">
                        <Win11Icon name="account" className="h-8 w-8 shrink-0 drop-shadow-sm" />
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
                            <Win11Icon name={item.icon} className="h-9 w-9 shrink-0 drop-shadow-sm" />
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
                                <Win11Icon
                                    name={item.icon}
                                    className="h-10 w-10 shrink-0 drop-shadow-sm transition duration-200 group-hover:scale-105"
                                />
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

function ProjectsSection({
    search,
    view,
    showDetails,
    maximized = false,
    selectedProjectId: controlledSelectedId,
    onSelectProject,
}: {
    search: string;
    view: 'grid' | 'list';
    showDetails: boolean;
    maximized?: boolean;
    selectedProjectId?: number | null;
    onSelectProject?: (id: number) => void;
}) {
    const user = usePortfolio();
    const [internalSelectedId, setInternalSelectedId] = useState<number | null>(user.projects[0]?.id ?? null);
    const selectedProjectId = controlledSelectedId ?? internalSelectedId;
    const setSelectedProjectId = (id: number) => {
        setInternalSelectedId(id);
        onSelectProject?.(id);
    };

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

    const selectedProject = filtered.find((p) => p.id === selectedProjectId) ?? filtered[0] ?? null;

    const gridClass =
        view === 'grid'
            ? showDetails
                ? maximized
                    ? 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3'
                    : 'grid gap-4 sm:grid-cols-2'
                : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
            : 'flex flex-col gap-3';

    return (
        <div className="flex flex-col gap-4 lg:flex-row">
            <div className="min-w-0 flex-1">
                <div className={gridClass}>
                    {filtered.map((project) => {
                        const isSelected = selectedProject?.id === project.id;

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
                                    <div className="flex flex-1 flex-col p-3.5 text-left">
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
                                <div className="flex items-center gap-4 p-3 text-left">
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
                                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-300/80">
                                            {project.description}
                                        </p>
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

                        return (
                            <button
                                key={project.id}
                                type="button"
                                onClick={() => setSelectedProjectId(project.id)}
                                onDoubleClick={() => {
                                    if (project.link) {
                                        window.open(project.link, '_blank', 'noopener,noreferrer');
                                    }
                                }}
                                aria-pressed={isSelected}
                                className={[
                                    'os-glass-card group flex flex-col overflow-hidden rounded-xl text-left transition hover:border-blue-400/45 hover:bg-white/[0.09] hover:shadow-lg hover:shadow-blue-950/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400',
                                    isSelected && showDetails
                                        ? 'border-blue-400/60 bg-white/[0.11] ring-1 ring-blue-400/35'
                                        : '',
                                ].join(' ')}
                            >
                                {cardContent}
                            </button>
                        );
                    })}
                </div>
            </div>

            {showDetails && (
                <aside className="os-glass-card flex w-full shrink-0 flex-col gap-4 self-start rounded-2xl p-4 lg:sticky lg:top-0 lg:w-72">
                    {selectedProject ? (
                        <>
                            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/25">
                                {selectedProject.image ? (
                                    <div className="aspect-video w-full overflow-hidden bg-black/30">
                                        <img
                                            src={selectedProject.image}
                                            alt={selectedProject.projectName}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-[#1d3575]/60 to-[#0d1530]/80">
                                        <Win11Icon name="folder" className="h-12 w-12" />
                                    </div>
                                )}
                                <div className="p-3.5 text-center">
                                    <h4 className="text-sm font-semibold text-white">{selectedProject.projectName}</h4>
                                    <p className="mt-0.5 text-[11px] text-slate-400">
                                        {selectedProject.madeWith.length > 0
                                            ? `${selectedProject.madeWith.length} teknologi`
                                            : 'Proyek Portofolio'}
                                    </p>
                                </div>
                            </div>

                            {selectedProject.link ? (
                                <a
                                    href={selectedProject.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#3b6bff] px-3 py-2 text-xs font-medium text-white shadow-md shadow-blue-600/30 transition hover:bg-[#4d7aff]"
                                >
                                    <span>Kunjungi Proyek</span>
                                    <span aria-hidden="true">↗</span>
                                </a>
                            ) : (
                                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-center text-xs text-slate-400">
                                    Tautan proyek tidak tersedia
                                </div>
                            )}

                            <div>
                                <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                                    Deskripsi
                                </p>
                                <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                                    {selectedProject.description}
                                </p>
                            </div>

                            {selectedProject.madeWith.length > 0 && (
                                <div className="border-t border-white/10 pt-3">
                                    <p className="mb-2 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                                        Teknologi
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {selectedProject.madeWith.map((tech) => (
                                            <span key={tech} className={chipClass}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="border-t border-white/10 pt-3 text-xs">
                                <p className="mb-2 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                                    Detail Proyek
                                </p>
                                <dl className="flex flex-col gap-1.5">
                                    <div className="flex justify-between gap-2">
                                        <dt className="text-slate-400">Teknologi</dt>
                                        <dd className="font-medium text-slate-200">
                                            {selectedProject.madeWith.length} item
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-2">
                                        <dt className="text-slate-400">Tautan</dt>
                                        <dd className="font-medium text-slate-200">
                                            {selectedProject.link ? 'Tersedia' : 'Tidak ada'}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-2">
                                        <dt className="text-slate-400">Lokasi</dt>
                                        <dd className="truncate font-medium text-slate-200">Portfolio\Projects</dd>
                                    </div>
                                </dl>
                            </div>
                        </>
                    ) : (
                        <p className="text-xs text-slate-400">Pilih proyek untuk melihat detail.</p>
                    )}
                </aside>
            )}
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
    const [projectsShowDetails, setProjectsShowDetails] = useState(true);
    const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
    const [experienceSearch, setExperienceSearch] = useState('');
    const [experienceView, setExperienceView] = useState<'grid' | 'list'>('grid');
    const [experienceSelectedCount, setExperienceSelectedCount] = useState(1);
    const [skillsSearch, setSkillsSearch] = useState('');
    const [skillsShowDetails, setSkillsShowDetails] = useState(true);
    const [skillsOpenCategory, setSkillsOpenCategory] = useState<{ id: number; fileName: string } | null>(null);

    const overviewTabs = tabs.filter((tab) => tabMeta[tab].group === 'Overview');
    const connectTabs = tabs.filter((tab) => tabMeta[tab].group === 'Connect');

    const handleOpenProjectFromExperience = (projectId: number) => {
        setSearch('');
        setSelectedProjectId(projectId);
        setProjectsShowDetails(true);
        setActiveTab('Projects');
    };

    const itemCountLabel =
        activeTab === 'Projects'
            ? `${user.projects.length} projects`
            : activeTab === 'Experience'
              ? `${user.experiences.length} items${experienceSelectedCount > 0 ? `  |  ${experienceSelectedCount} item selected` : ''}`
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

                <div className="flex shrink-0 flex-col gap-2.5 border-b border-white/10 px-3.5 py-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-3">
                    <div className="flex min-w-0 items-center gap-1.5 text-xs text-slate-400">
                        {activeTab === 'Skills' && skillsOpenCategory && (
                            <button
                                type="button"
                                onClick={() => setSkillsOpenCategory(null)}
                                aria-label="Kembali ke daftar kategori"
                                title="Kembali ke daftar kategori"
                                className="mr-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-white/80 transition hover:bg-white/10 hover:text-white"
                            >
                                <Icon name="chevronLeft" className="h-3.5 w-3.5" />
                            </button>
                        )}
                        <span className="shrink-0">Portfolio</span>
                        <Icon name="chevronRight" className="h-3.5 w-3.5 shrink-0 text-white/35" />
                        {activeTab === 'Skills' && skillsOpenCategory ? (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setSkillsOpenCategory(null)}
                                    className="shrink-0 rounded px-1 py-0.5 transition hover:bg-white/10 hover:text-white"
                                >
                                    Skills
                                </button>
                                <Icon name="chevronRight" className="h-3.5 w-3.5 shrink-0 text-white/35" />
                                <span className="truncate font-medium text-white">{skillsOpenCategory.fileName}</span>
                            </>
                        ) : (
                            <span className="truncate font-medium text-white">{activeTab}</span>
                        )}
                    </div>

                    {(activeTab === 'Experience' ||
                        activeTab === 'Projects' ||
                        activeTab === 'Skills' ||
                        activeTab === 'Resume') && (
                        <div className="flex w-full items-center gap-2 sm:w-auto">
                        {activeTab === 'Experience' && (
                            <>
                                <div className="relative min-w-0 flex-1 sm:flex-none">
                                    <Icon
                                        name="search"
                                        className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
                                    />
                                    <input
                                        type="text"
                                        value={experienceSearch}
                                        onChange={(e) => setExperienceSearch(e.target.value)}
                                        placeholder="Search Experience..."
                                        className="w-full rounded-lg border border-white/12 bg-black/25 py-1.5 pr-3 pl-8 text-xs text-white placeholder-white/40 outline-none transition focus:border-[#4f7cff] sm:w-40 sm:focus:w-52"
                                    />
                                </div>

                                <div className="flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-black/25 p-0.5">
                                    <button
                                        type="button"
                                        aria-label="Grid view"
                                        onClick={() => setExperienceView('grid')}
                                        className={[
                                            'flex h-6 w-6 items-center justify-center rounded-md transition',
                                            experienceView === 'grid'
                                                ? 'bg-[#3b6bff] text-white'
                                                : 'text-white/60 hover:bg-white/10 hover:text-white',
                                        ].join(' ')}
                                    >
                                        <Icon name="grid" className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="List view"
                                        onClick={() => setExperienceView('list')}
                                        className={[
                                            'flex h-6 w-6 items-center justify-center rounded-md transition',
                                            experienceView === 'list'
                                                ? 'bg-[#3b6bff] text-white'
                                                : 'text-white/60 hover:bg-white/10 hover:text-white',
                                        ].join(' ')}
                                    >
                                        <Icon name="list" className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </>
                        )}

                        {activeTab === 'Projects' && (
                            <>
                                <div className="relative min-w-0 flex-1 sm:flex-none">
                                    <Icon
                                        name="search"
                                        className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
                                    />
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search"
                                        className="w-full rounded-lg border border-white/12 bg-black/25 py-1.5 pr-3 pl-8 text-xs text-white placeholder-white/40 outline-none transition focus:border-[#4f7cff] sm:w-36 sm:focus:w-48"
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setProjectsShowDetails((v) => !v)}
                                    aria-pressed={projectsShowDetails}
                                    className={[
                                        'shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition',
                                        projectsShowDetails
                                            ? 'border-blue-400/40 bg-[#3b6bff]/25 text-blue-100'
                                            : 'border-white/12 bg-white/[0.05] text-slate-300 hover:bg-white/10',
                                    ].join(' ')}
                                >
                                    Details
                                </button>
                            </>
                        )}

                        {activeTab === 'Skills' && (
                            <>
                                <div className="relative min-w-0 flex-1 sm:flex-none">
                                    <Icon
                                        name="search"
                                        className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
                                    />
                                    <input
                                        type="text"
                                        value={skillsSearch}
                                        onChange={(e) => setSkillsSearch(e.target.value)}
                                        placeholder="Cari kategori atau skill..."
                                        className="w-full rounded-lg border border-white/12 bg-black/25 py-1.5 pr-3 pl-8 text-xs text-white placeholder-white/40 outline-none transition focus:border-[#4f7cff] sm:w-44 sm:focus:w-56"
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSkillsShowDetails((v) => !v)}
                                    aria-pressed={skillsShowDetails}
                                    className={[
                                        'shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition',
                                        skillsShowDetails
                                            ? 'border-blue-400/40 bg-[#3b6bff]/25 text-blue-100'
                                            : 'border-white/12 bg-white/[0.05] text-slate-300 hover:bg-white/10',
                                    ].join(' ')}
                                >
                                    Details
                                </button>
                            </>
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
                    )}
                </div>

                <div className="os-scroll min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
                    {activeTab === 'About Me' && <AboutSection onNavigate={setActiveTab} />}
                    {activeTab === 'Experience' && (
                        <ExperienceExplorer
                            search={experienceSearch}
                            view={experienceView}
                            onSelectionChange={setExperienceSelectedCount}
                            onOpenProject={handleOpenProjectFromExperience}
                            onViewAllProjects={() => {
                                setSearch('');
                                setActiveTab('Projects');
                            }}
                        />
                    )}
                    {activeTab === 'Education' && <EducationSection />}
                    {activeTab === 'Projects' && (
                        <ProjectsSection
                            search={search}
                            view={projectView}
                            showDetails={projectsShowDetails}
                            maximized={maximized}
                            selectedProjectId={selectedProjectId}
                            onSelectProject={setSelectedProjectId}
                        />
                    )}
                    {activeTab === 'Skills' && (
                        <SkillsExplorer
                            maximized={maximized}
                            search={skillsSearch}
                            showDetails={skillsShowDetails}
                            onShowDetailsChange={setSkillsShowDetails}
                            openCategoryId={skillsOpenCategory?.id ?? null}
                            onOpenCategoryChange={setSkillsOpenCategory}
                        />
                    )}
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
