import { useEffect, useMemo, useState, type MouseEvent } from 'react';

import { usePortfolio, type Project, type SkillGroup } from '../../types/portfolio';
import { Icon } from '../Icon';

interface VirtualCategory {
    group: SkillGroup;
    fileName: string;
    extension: string;
    kind: 'code' | 'design' | 'ai' | 'other';
    accent: string;
    badgeClass: string;
    description: string;
}

interface ContextMenuState {
    x: number;
    y: number;
    category: VirtualCategory;
}

const SKILL_DESCRIPTIONS: Record<string, string> = {
    'next.js': 'Framework React untuk aplikasi web full-stack dengan rendering modern dan optimasi performa.',
    javascript: 'Bahasa pemrograman utama untuk interaktivitas web frontend maupun backend.',
    node: 'Runtime JavaScript sisi server untuk membangun API dan layanan backend.',
    laravel: 'Framework backend untuk pengembangan aplikasi web yang terstruktur dan cepat.',
    html: 'Bahasa markup standar untuk menyusun struktur halaman web.',
    css: 'Bahasa styling untuk mengatur tata letak, tipografi, dan tampilan visual web.',
    git: 'Sistem kontrol versi terdistribusi untuk kolaborasi dan pelacakan perubahan kode.',
    canva: 'Platform desain grafis untuk membuat konten visual, presentasi, dan aset web.',
    capcut: 'Aplikasi penyuntingan video untuk kebutuhan konten digital dan media sosial.',
    figma: 'Alat desain antarmuka (UI/UX) dan prototyping kolaboratif berbasis web.',
    chatgpt: 'Asisten AI percakapan untuk riset, penulisan, dan pemecahan masalah.',
    'claude ai': 'Asisten AI untuk analisis mendalam, penulisan teknis, dan pengembangan kode.',
    'canva ai': 'Fitur AI terintegrasi di Canva untuk mempercepat pembuatan aset desain.',
    opencode: 'Alat bantu pemrograman berbasis AI untuk efisiensi pengembangan di terminal/editor.',
    'capcut ai': 'Fitur AI di CapCut untuk otomatisasi penyuntingan video dan teks.',
    antigravity: 'Lingkungan agentic AI untuk membangun, menguji, dan mengelola proyek perangkat lunak.',
};

function mapCategory(group: SkillGroup): VirtualCategory {
    const lower = group.name.toLowerCase();
    if (lower.includes('pemograman') || lower.includes('pemrograman') || lower.includes('programming') || lower.includes('framework')) {
        return {
            group,
            fileName: 'Programming.codepack',
            extension: '.codepack',
            kind: 'code',
            accent: 'from-blue-500/30 to-indigo-600/30 border-blue-400/30 text-blue-300',
            badgeClass: 'border-blue-400/30 bg-blue-500/20 text-blue-200',
            description: 'Kumpulan bahasa pemrograman, framework, dan alat pengembangan aplikasi.',
        };
    }
    if (lower.includes('editing') || lower.includes('design') || lower.includes('desain')) {
        return {
            group,
            fileName: 'CreativeEditing.designpack',
            extension: '.designpack',
            kind: 'design',
            accent: 'from-fuchsia-500/30 to-pink-600/30 border-fuchsia-400/30 text-fuchsia-300',
            badgeClass: 'border-fuchsia-400/30 bg-fuchsia-500/20 text-fuchsia-200',
            description: 'Perangkat desain grafis, UI/UX, dan penyuntingan konten kreatif.',
        };
    }
    if (lower.includes('ai') || lower.includes('artificial')) {
        return {
            group,
            fileName: 'AI.aitools',
            extension: '.aitools',
            kind: 'ai',
            accent: 'from-cyan-500/30 to-emerald-600/30 border-cyan-400/30 text-cyan-300',
            badgeClass: 'border-cyan-400/30 bg-cyan-500/20 text-cyan-200',
            description: 'Kumpulan perangkat kecerdasan buatan (AI) untuk produktivitas dan pengembangan.',
        };
    }
    const slug = group.name.replace(/[^a-zA-Z0-9]+/g, '') || 'Skills';
    return {
        group,
        fileName: `${slug}.skillpack`,
        extension: '.skillpack',
        kind: 'other',
        accent: 'from-amber-500/30 to-orange-600/30 border-amber-400/30 text-amber-300',
        badgeClass: 'border-amber-400/30 bg-amber-500/20 text-amber-200',
        description: group.name,
    };
}

function CategoryFileIcon({ kind, className = 'h-12 w-12' }: { kind: VirtualCategory['kind']; className?: string }) {
    if (kind === 'code') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <defs>
                    <linearGradient id="codepack_g" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#3b49df" />
                    </linearGradient>
                </defs>
                <path d="M8 10a4 4 0 0 1 4-4h16l12 12v20a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V10Z" fill="url(#codepack_g)" />
                <path d="M28 6v8a4 4 0 0 0 4 4h8L28 6Z" fill="#93c5fd" opacity="0.65" />
                <path d="m19 25-4 4 4 4m10-8 4 4-4 4m-3-9-4 10" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    }
    if (kind === 'design') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <defs>
                    <linearGradient id="designpack_g" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f472b6" />
                        <stop offset="100%" stopColor="#9333ea" />
                    </linearGradient>
                </defs>
                <path d="M8 10a4 4 0 0 1 4-4h16l12 12v20a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V10Z" fill="url(#designpack_g)" />
                <path d="M28 6v8a4 4 0 0 0 4 4h8L28 6Z" fill="#fbcfe8" opacity="0.65" />
                <circle cx="20" cy="29" r="4.5" fill="none" stroke="#fff" strokeWidth="2.3" />
                <path d="M26 24h7v7h-7z" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinejoin="round" />
            </svg>
        );
    }
    return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
            <defs>
                <linearGradient id="aitools_g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
            </defs>
            <path d="M8 10a4 4 0 0 1 4-4h16l12 12v20a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V10Z" fill="url(#aitools_g)" />
            <path d="M28 6v8a4 4 0 0 0 4 4h8L28 6Z" fill="#a5f3fc" opacity="0.65" />
            <path d="m24 21 1.8 5.2L31 28l-5.2 1.8L24 35l-1.8-5.2L17 28l5.2-1.8L24 21Z" fill="#fff" />
        </svg>
    );
}

function TechLogo({ name, className = 'h-10 w-10' }: { name: string; className?: string }) {
    const key = name.trim().toLowerCase();

    if (key === 'next.js') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <circle cx="24" cy="24" r="21" fill="#0f172a" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.5" />
                <path d="M16 33V15l18 22" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M32 15v12" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
        );
    }
    if (key === 'javascript') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <rect x="4" y="4" width="40" height="40" rx="8" fill="#f7df1e" />
                <text x="25" y="34" textAnchor="middle" fill="#111827" fontSize="18" fontWeight="800" fontFamily="system-ui, sans-serif">
                    JS
                </text>
            </svg>
        );
    }
    if (key === 'node' || key === 'node.js') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="#3c873a" />
                <text x="24" y="29" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
                    JS
                </text>
            </svg>
        );
    }
    if (key === 'laravel') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <rect x="4" y="4" width="40" height="40" rx="10" fill="#ff2d20" />
                <path d="M14 14v16l10 5 10-5v-7l-6 3v-8l-6 3v-7l-8 0Z" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
            </svg>
        );
    }
    if (key === 'java') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <rect x="4" y="4" width="40" height="40" rx="10" fill="#1e3a8a" />
                <path d="M15 27h16c0 5-3.5 8-8 8s-8-3-8-8Zm16 0h3a3 3 0 0 1 0 6h-3" fill="none" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 15c0 2 2 2 2 4m4-5c0 2 2 2 2 4" fill="none" stroke="#f87171" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
        );
    }
    if (key === 'html') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <path d="M9 8h30l-3 28-12 4-12-4L9 8Z" fill="#e34f26" />
                <text x="24" y="29" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800" fontFamily="system-ui, sans-serif">
                    5
                </text>
            </svg>
        );
    }
    if (key === 'css') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <path d="M9 8h30l-3 28-12 4-12-4L9 8Z" fill="#1572b6" />
                <text x="24" y="29" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800" fontFamily="system-ui, sans-serif">
                    3
                </text>
            </svg>
        );
    }
    if (key === 'git') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <rect x="9" y="9" width="30" height="30" rx="6" transform="rotate(45 24 24)" fill="#f05032" />
                <circle cx="24" cy="18" r="2.6" fill="#fff" />
                <circle cx="24" cy="31" r="2.6" fill="#fff" />
                <circle cx="31" cy="24" r="2.6" fill="#fff" />
                <path d="M24 20.5v8M25.8 19.8l3.4 3.4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
        );
    }
    if (key === 'canva' || key === 'canva ai') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <defs>
                    <linearGradient id="canva_g" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00c4cc" />
                        <stop offset="100%" stopColor="#7d2ae8" />
                    </linearGradient>
                </defs>
                <circle cx="24" cy="24" r="20" fill="url(#canva_g)" />
                <text x="24" y="30" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700" fontFamily="Georgia, serif">
                    C
                </text>
            </svg>
        );
    }
    if (key === 'capcut' || key === 'capcut ai') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <rect x="4" y="4" width="40" height="40" rx="10" fill="#09090b" stroke="#fff" strokeOpacity="0.2" />
                <path d="M13 17h14l8 7-8 7H13m0-14 14 14m0-14L13 31" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    }
    if (key === 'figma') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <rect x="4" y="4" width="40" height="40" rx="10" fill="#18181b" />
                <path d="M19 12h5v8h-5a4 4 0 1 1 0-8Z" fill="#f24e1e" />
                <path d="M24 12h5a4 4 0 1 1 0 8h-5v-8Z" fill="#ff7262" />
                <path d="M19 20h5v8h-5a4 4 0 1 1 0-8Z" fill="#a259ff" />
                <circle cx="28" cy="24" r="4" fill="#1abcfe" />
                <path d="M19 28h5v4a4 4 0 1 1-4-4Z" fill="#0acf83" />
            </svg>
        );
    }
    if (key === 'chatgpt') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <rect x="4" y="4" width="40" height="40" rx="10" fill="#10a37f" />
                <circle cx="24" cy="24" r="10" fill="none" stroke="#fff" strokeWidth="2.4" strokeDasharray="8 4" />
                <circle cx="24" cy="24" r="4" fill="#fff" />
            </svg>
        );
    }
    if (key === 'claude ai') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <rect x="4" y="4" width="40" height="40" rx="10" fill="#d97757" />
                <path d="M24 12v24M12 24h24M15.5 15.5l17 17M32.5 15.5l-17 17" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
        );
    }
    if (key === 'opencode') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <rect x="4" y="4" width="40" height="40" rx="10" fill="#111827" stroke="#38bdf8" strokeWidth="1.5" />
                <path d="m17 19-5 5 5 5m14-10 5 5-5 5m-5-11-4 12" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    }
    if (key === 'antigravity') {
        return (
            <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
                <defs>
                    <linearGradient id="ag_g" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="50%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                </defs>
                <rect x="4" y="4" width="40" height="40" rx="10" fill="#0f172a" />
                <path d="M14 34 24 13l10 21-10-6-10 6Z" fill="url(#ag_g)" />
            </svg>
        );
    }

    return (
        <div
            className={`${className} flex items-center justify-center rounded-xl border border-white/15 bg-white/10 text-xs font-bold text-blue-200`}
        >
            {name.slice(0, 2).toUpperCase()}
        </div>
    );
}

function findMatchingProjects(projects: Project[], skillName: string): Project[] {
    const target = skillName.trim().toLowerCase();
    return projects.filter((project) =>
        project.madeWith.some((tech) => {
            const normalized = tech.trim().toLowerCase();
            return normalized === target || normalized.includes(target) || target.includes(normalized);
        }),
    );
}

export default function SkillsExplorer({ maximized = false }: { maximized?: boolean }) {
    const user = usePortfolio();
    const categories = useMemo(() => user.skills.map(mapCategory), [user.skills]);

    const [openCategoryId, setOpenCategoryId] = useState<number | null>(null);
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(categories[0]?.group.id ?? null);
    const [selectedSkill, setSelectedSkill] = useState<{ name: string; category: VirtualCategory } | null>(null);
    const [search, setSearch] = useState('');
    const [showDetails, setShowDetails] = useState(true);
    const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
    const [propertiesCategory, setPropertiesCategory] = useState<VirtualCategory | null>(null);

    const openCategory = useMemo(
        () => categories.find((c) => c.group.id === openCategoryId) ?? null,
        [categories, openCategoryId],
    );

    const selectedCategory = useMemo(
        () => categories.find((c) => c.group.id === selectedCategoryId) ?? categories[0] ?? null,
        [categories, selectedCategoryId],
    );

    useEffect(() => {
        function closeMenu() {
            setContextMenu(null);
        }
        window.addEventListener('click', closeMenu);
        return () => window.removeEventListener('click', closeMenu);
    }, []);

    const query = search.trim().toLowerCase();

    const filteredCategories = useMemo(() => {
        if (!query) return categories;
        return categories.filter(
            (cat) =>
                cat.fileName.toLowerCase().includes(query) ||
                cat.group.name.toLowerCase().includes(query) ||
                cat.group.values.some((skill) => skill.toLowerCase().includes(query)),
        );
    }, [categories, query]);

    const matchingSkillsAcrossAll = useMemo(() => {
        if (!query || openCategory) return [];
        const results: { name: string; category: VirtualCategory }[] = [];
        for (const cat of categories) {
            for (const skill of cat.group.values) {
                if (skill.toLowerCase().includes(query)) {
                    results.push({ name: skill, category: cat });
                }
            }
        }
        return results;
    }, [categories, query, openCategory]);

    const visibleSkills = useMemo(() => {
        if (!openCategory) return [];
        if (!query) return openCategory.group.values;
        return openCategory.group.values.filter((skill) => skill.toLowerCase().includes(query));
    }, [openCategory, query]);

    function handleOpenCategory(cat: VirtualCategory) {
        setOpenCategoryId(cat.group.id);
        setSelectedCategoryId(cat.group.id);
        const firstSkill = cat.group.values[0];
        setSelectedSkill(firstSkill ? { name: firstSkill, category: cat } : null);
        setContextMenu(null);
    }

    function handleBack() {
        setOpenCategoryId(null);
        setSelectedSkill(null);
    }

    function handleContextMenu(event: MouseEvent, category: VirtualCategory) {
        event.preventDefault();
        event.stopPropagation();
        setSelectedCategoryId(category.group.id);
        setSelectedSkill(null);
        setContextMenu({ x: event.clientX, y: event.clientY, category });
    }

    const activeSkillProjects = selectedSkill ? findMatchingProjects(user.projects, selectedSkill.name) : [];

    return (
        <div className="flex h-full min-h-0 flex-col">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2">
                <div className="flex min-w-0 items-center gap-1.5 text-xs">
                    <button
                        type="button"
                        onClick={handleBack}
                        disabled={!openCategory}
                        aria-label="Kembali"
                        title="Kembali ke daftar kategori"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                        <Icon name="chevronLeft" className="h-4 w-4" />
                    </button>

                    <div className="flex min-w-0 items-center gap-1 text-slate-400">
                        <button
                            type="button"
                            onClick={handleBack}
                            className="rounded px-1.5 py-0.5 transition hover:bg-white/10 hover:text-white"
                        >
                            Skills
                        </button>
                        {openCategory && (
                            <>
                                <Icon name="chevronRight" className="h-3.5 w-3.5 shrink-0 text-white/35" />
                                <span className="truncate font-medium text-white">{openCategory.fileName}</span>
                            </>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Icon
                            name="search"
                            className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari kategori atau skill..."
                            className="w-44 rounded-lg border border-white/12 bg-black/30 py-1.5 pr-3 pl-8 text-xs text-white placeholder-white/40 outline-none transition focus:w-56 focus:border-[#4f7cff]"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowDetails((v) => !v)}
                        aria-pressed={showDetails}
                        className={[
                            'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition',
                            showDetails
                                ? 'border-blue-400/40 bg-[#3b6bff]/25 text-blue-100'
                                : 'border-white/12 bg-white/[0.05] text-slate-300 hover:bg-white/10',
                        ].join(' ')}
                    >
                        Details
                    </button>
                </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
                <div className="min-w-0 flex-1">
                    {!openCategory ? (
                        <div className="flex flex-col gap-4">
                            <div
                                className={
                                    maximized
                                        ? 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3'
                                        : 'grid grid-cols-1 gap-3 sm:grid-cols-2'
                                }
                            >
                                {filteredCategories.map((cat) => {
                                    const selected = selectedCategory?.group.id === cat.group.id && !selectedSkill;
                                    return (
                                        <button
                                            key={cat.group.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedCategoryId(cat.group.id);
                                                setSelectedSkill(null);
                                            }}
                                            onDoubleClick={() => handleOpenCategory(cat)}
                                            onContextMenu={(e) => handleContextMenu(e, cat)}
                                            className={[
                                                'os-glass-card group flex min-w-0 flex-col items-start gap-3 overflow-hidden rounded-2xl p-4 text-left transition',
                                                selected
                                                    ? 'border-[#4f7cff] bg-white/[0.11] ring-1 ring-[#4f7cff]/50'
                                                    : 'hover:border-white/25 hover:bg-white/[0.08]',
                                            ].join(' ')}
                                        >
                                            <div className="flex w-full flex-wrap items-center justify-between gap-2">
                                                <CategoryFileIcon kind={cat.kind} className="h-11 w-11 shrink-0 drop-shadow-md" />
                                                <span
                                                    className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-semibold tracking-wide ${cat.badgeClass}`}
                                                >
                                                    {cat.extension}
                                                </span>
                                            </div>

                                            <div className="min-w-0 w-full">
                                                <p className="truncate text-sm font-semibold text-white">{cat.fileName}</p>
                                                <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">{cat.group.name}</p>
                                            </div>

                                            <div className="flex w-full items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-300">
                                                <span>{cat.group.values.length} keterampilan</span>
                                                <span className="text-blue-300/80 opacity-0 transition group-hover:opacity-100">
                                                    Klik 2x untuk buka
                                                </span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {matchingSkillsAcrossAll.length > 0 && (
                                <div>
                                    <p className="mb-2 text-xs font-medium text-slate-400">
                                        Keterampilan yang cocok ({matchingSkillsAcrossAll.length})
                                    </p>
                                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                                        {matchingSkillsAcrossAll.map(({ name, category }) => {
                                            const active = selectedSkill?.name === name;
                                            return (
                                                <button
                                                    key={`${category.group.id}-${name}`}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedSkill({ name, category });
                                                        setShowDetails(true);
                                                    }}
                                                    className={[
                                                        'os-glass-card flex flex-col items-center gap-2 rounded-xl p-3 text-center transition',
                                                        active
                                                            ? 'border-[#4f7cff] bg-white/[0.12] ring-1 ring-[#4f7cff]/50'
                                                            : 'hover:border-white/25 hover:bg-white/[0.08]',
                                                    ].join(' ')}
                                                >
                                                    <TechLogo name={name} className="h-9 w-9" />
                                                    <span className="text-xs font-medium text-white">{name}</span>
                                                    <span className="text-[10px] text-slate-400">{category.fileName}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {filteredCategories.length === 0 && matchingSkillsAcrossAll.length === 0 && (
                                <div className="os-glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
                                    Tidak ditemukan kategori atau keterampilan untuk &ldquo;{search}&rdquo;.
                                </div>
                            )}
                        </div>
                    ) : (
                        <div>
                            <div className="mb-3 flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-semibold text-white">{openCategory.group.name}</h3>
                                    <p className="text-xs text-slate-400">
                                        {visibleSkills.length} teknologi di dalam {openCategory.fileName}
                                    </p>
                                </div>
                            </div>

                            {visibleSkills.length === 0 ? (
                                <div className="os-glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
                                    Tidak ada keterampilan yang cocok dengan &ldquo;{search}&rdquo;.
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                                    {visibleSkills.map((skill) => {
                                        const active = selectedSkill?.name === skill;
                                        return (
                                            <button
                                                key={skill}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedSkill({ name: skill, category: openCategory });
                                                    setShowDetails(true);
                                                }}
                                                className={[
                                                    'os-glass-card flex flex-col items-center justify-center gap-2.5 rounded-2xl p-4 text-center transition',
                                                    active
                                                        ? 'border-[#4f7cff] bg-white/[0.12] ring-1 ring-[#4f7cff]/50'
                                                        : 'hover:border-white/25 hover:bg-white/[0.08]',
                                                ].join(' ')}
                                            >
                                                <TechLogo name={skill} className="h-11 w-11" />
                                                <span className="text-xs font-medium text-white">{skill}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {showDetails && (
                    <aside className="os-glass-card flex w-full shrink-0 flex-col gap-4 rounded-2xl p-4 lg:w-72">
                        {selectedSkill ? (
                            <>
                                <div className="flex flex-col items-center rounded-xl border border-white/10 bg-black/25 p-5 text-center">
                                    <TechLogo name={selectedSkill.name} className="h-14 w-14" />
                                    <h4 className="mt-3 text-base font-semibold text-white">{selectedSkill.name}</h4>
                                    <span
                                        className={`mt-1.5 rounded-md border px-2 py-0.5 text-[10px] font-medium ${selectedSkill.category.badgeClass}`}
                                    >
                                        {selectedSkill.category.fileName}
                                    </span>
                                </div>

                                <div>
                                    <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                                        Deskripsi
                                    </p>
                                    <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                                        {SKILL_DESCRIPTIONS[selectedSkill.name.trim().toLowerCase()] ??
                                            `Teknologi yang digunakan dalam kategori ${selectedSkill.category.group.name}.`}
                                    </p>
                                </div>

                                <div className="border-t border-white/10 pt-3">
                                    <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                                        Proyek Terkait ({activeSkillProjects.length})
                                    </p>
                                    {activeSkillProjects.length === 0 ? (
                                        <p className="mt-1.5 text-xs text-slate-400">
                                            Belum ada proyek portofolio yang ditautkan dengan teknologi ini.
                                        </p>
                                    ) : (
                                        <ul className="mt-2 flex flex-col gap-1.5">
                                            {activeSkillProjects.slice(0, 5).map((project) => (
                                                <li key={project.id}>
                                                    {project.link ? (
                                                        <a
                                                            href={project.link}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="block truncate rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-blue-200 transition hover:border-blue-400/40 hover:bg-white/[0.09]"
                                                        >
                                                            {project.projectName} ↗
                                                        </a>
                                                    ) : (
                                                        <span className="block truncate rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-slate-200">
                                                            {project.projectName}
                                                        </span>
                                                    )}
                                                </li>
                                            ))}
                                            {activeSkillProjects.length > 5 && (
                                                <li className="text-[11px] text-slate-400">
                                                    +{activeSkillProjects.length - 5} proyek lainnya
                                                </li>
                                            )}
                                        </ul>
                                    )}
                                </div>
                            </>
                        ) : selectedCategory ? (
                            <>
                                <div className="flex flex-col items-center rounded-xl border border-white/10 bg-black/25 p-5 text-center">
                                    <CategoryFileIcon kind={selectedCategory.kind} className="h-16 w-16" />
                                    <h4 className="mt-3 text-sm font-semibold text-white">
                                        {selectedCategory.fileName}
                                    </h4>
                                    <p className="mt-0.5 text-xs text-slate-400">{selectedCategory.group.name}</p>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleOpenCategory(selectedCategory)}
                                        className="flex-1 rounded-xl bg-[#3b6bff] px-3 py-2 text-xs font-medium text-white shadow-md shadow-blue-600/30 transition hover:bg-[#4d7aff]"
                                    >
                                        Buka Kategori
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPropertiesCategory(selectedCategory)}
                                        className="rounded-xl border border-white/12 bg-white/[0.05] px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                                    >
                                        Properti
                                    </button>
                                </div>

                                <div className="border-t border-white/10 pt-3 text-xs">
                                    <p className="mb-2 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                                        Detail Berkas
                                    </p>
                                    <dl className="flex flex-col gap-1.5">
                                        <div className="flex justify-between gap-2">
                                            <dt className="text-slate-400">Tipe</dt>
                                            <dd className="font-medium text-slate-200">{selectedCategory.extension}</dd>
                                        </div>
                                        <div className="flex justify-between gap-2">
                                            <dt className="text-slate-400">Jumlah</dt>
                                            <dd className="font-medium text-slate-200">
                                                {selectedCategory.group.values.length} keterampilan
                                            </dd>
                                        </div>
                                        <div className="flex justify-between gap-2">
                                            <dt className="text-slate-400">Lokasi</dt>
                                            <dd className="truncate font-medium text-slate-200">Portfolio\Skills</dd>
                                        </div>
                                    </dl>
                                </div>

                                <div className="border-t border-white/10 pt-3">
                                    <p className="mb-2 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                                        Isi Pratinjau
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {selectedCategory.group.values.map((skill) => (
                                            <span
                                                key={skill}
                                                className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[11px] text-slate-200"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </>
                        ) : (
                            <p className="text-xs text-slate-400">Pilih berkas kategori untuk melihat pratinjau.</p>
                        )}
                    </aside>
                )}
            </div>

            {contextMenu && (
                <div
                    role="menu"
                    style={{ left: contextMenu.x, top: contextMenu.y }}
                    onClick={(e) => e.stopPropagation()}
                    className="os-blur fixed z-[100] w-44 rounded-xl p-1.5 text-white shadow-2xl"
                >
                    <button
                        type="button"
                        onClick={() => handleOpenCategory(contextMenu.category)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-medium text-white/90 transition hover:bg-white/12"
                    >
                        <Icon name="folder" className="h-3.5 w-3.5 text-blue-300" />
                        Buka
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setSelectedCategoryId(contextMenu.category.group.id);
                            setSelectedSkill(null);
                            setShowDetails(true);
                            setContextMenu(null);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-medium text-white/90 transition hover:bg-white/12"
                    >
                        <Icon name="sparkles" className="h-3.5 w-3.5 text-cyan-300" />
                        Pratinjau
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setPropertiesCategory(contextMenu.category);
                            setContextMenu(null);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-medium text-white/90 transition hover:bg-white/12"
                    >
                        <Icon name="fileText" className="h-3.5 w-3.5 text-amber-300" />
                        Properti
                    </button>
                </div>
            )}

            {propertiesCategory && (
                <div
                    className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
                    onClick={() => setPropertiesCategory(null)}
                >
                    <div
                        className="os-window w-full max-w-sm rounded-2xl p-5 text-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-white/10 pb-3">
                            <div className="flex items-center gap-2.5">
                                <CategoryFileIcon kind={propertiesCategory.kind} className="h-8 w-8" />
                                <div>
                                    <h4 className="text-sm font-semibold">{propertiesCategory.fileName}</h4>
                                    <p className="text-[11px] text-slate-400">Properti Berkas</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                aria-label="Tutup"
                                onClick={() => setPropertiesCategory(null)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
                            >
                                <Icon name="close" className="h-3.5 w-3.5" />
                            </button>
                        </div>

                        <dl className="mt-4 flex flex-col gap-2 text-xs">
                            <div className="flex justify-between gap-3">
                                <dt className="text-slate-400">Nama Kategori</dt>
                                <dd className="text-right font-medium text-slate-100">
                                    {propertiesCategory.group.name}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-slate-400">Ekstensi</dt>
                                <dd className="font-medium text-slate-100">{propertiesCategory.extension}</dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-slate-400">Jumlah Keterampilan</dt>
                                <dd className="font-medium text-slate-100">
                                    {propertiesCategory.group.values.length} item
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-slate-400">Direktori</dt>
                                <dd className="font-medium text-slate-100">Portfolio\Skills</dd>
                            </div>
                        </dl>

                        <p className="mt-4 text-xs leading-relaxed text-slate-300">{propertiesCategory.description}</p>

                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    handleOpenCategory(propertiesCategory);
                                    setPropertiesCategory(null);
                                }}
                                className="rounded-xl bg-[#3b6bff] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#4d7aff]"
                            >
                                Buka
                            </button>
                            <button
                                type="button"
                                onClick={() => setPropertiesCategory(null)}
                                className="rounded-xl border border-white/12 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/12"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
