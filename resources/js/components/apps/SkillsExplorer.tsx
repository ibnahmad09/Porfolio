import { useEffect, useMemo, useState, type MouseEvent } from 'react';

import { usePortfolio, type Project, type SkillGroup } from '../../types/portfolio';
import { TechBrandIcon, Win11AssetIcon } from '../AuthenticIcons';
import { Icon } from '../Icon';

interface VirtualCategory {
    group: SkillGroup;
    fileName: string;
    extension: string;
    kind: 'code' | 'design' | 'ai' | 'office' | 'other';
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
    'microsoft 365':
        'Rangkaian aplikasi perkantoran Microsoft (Word, Excel, PowerPoint, Outlook) untuk produktivitas kerja.',
    'google workspace': 'Ekosistem produktivitas dan kolaborasi cloud Google (Docs, Sheets, Slides, Calendar).',
    'google meet/zoom': 'Platform rapat daring, presentasi, dan kolaborasi video jarak jauh.',
    'draw.io': 'Alat pembuatan diagram alur (flowchart), arsitektur sistem, ERD, dan visualisasi proses.',
    'google drive': 'Layanan penyimpanan dan berbagi berkas berbasis cloud untuk kolaborasi tim.',
    gmail: 'Layanan email profesional untuk komunikasi kerja dan manajemen korespondensi.',
};

function mapCategory(group: SkillGroup): VirtualCategory {
    const lower = group.name.toLowerCase();
    if (
        lower.includes('pemograman') ||
        lower.includes('pemrograman') ||
        lower.includes('programming') ||
        lower.includes('framework')
    ) {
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
    if (
        lower.includes('perkantoran') ||
        lower.includes('office') ||
        lower.includes('produktivitas') ||
        lower.includes('productivity')
    ) {
        return {
            group,
            fileName: 'OfficeTools.officepack',
            extension: '.officepack',
            kind: 'office',
            accent: 'from-emerald-500/30 to-teal-600/30 border-emerald-400/30 text-emerald-300',
            badgeClass: 'border-emerald-400/30 bg-emerald-500/20 text-emerald-200',
            description: 'Perangkat produktivitas perkantoran, kolaborasi dokumen, diagram, dan komunikasi.',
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
        return <Win11AssetIcon name="code" className={className} />;
    }
    if (kind === 'design') {
        return <Win11AssetIcon name="design" className={className} />;
    }
    if (kind === 'ai') {
        return <Win11AssetIcon name="sparkle" className={className} />;
    }
    if (kind === 'office') {
        return <Win11AssetIcon name="document" className={className} />;
    }
    return <Win11AssetIcon name="folder" className={className} />;
}

function TechLogo({ name, className = 'h-10 w-10' }: { name: string; className?: string }) {
    return <TechBrandIcon name={name} className={className} />;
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

export interface SkillsExplorerProps {
    maximized?: boolean;
    search: string;
    showDetails: boolean;
    onShowDetailsChange: (show: boolean) => void;
    openCategoryId: number | null;
    onOpenCategoryChange: (category: { id: number; fileName: string } | null) => void;
}

export default function SkillsExplorer({
    maximized = false,
    search,
    showDetails,
    onShowDetailsChange: setShowDetails,
    openCategoryId,
    onOpenCategoryChange,
}: SkillsExplorerProps) {
    const user = usePortfolio();
    const categories = useMemo(() => user.skills.map(mapCategory), [user.skills]);

    const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(categories[0]?.group.id ?? null);
    const [selectedSkill, setSelectedSkill] = useState<{ name: string; category: VirtualCategory } | null>(null);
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

    useEffect(() => {
        if (openCategoryId === null) {
            setSelectedSkill(null);
        }
    }, [openCategoryId]);

    function handleOpenCategory(cat: VirtualCategory) {
        onOpenCategoryChange({ id: cat.group.id, fileName: cat.fileName });
        setSelectedCategoryId(cat.group.id);
        const firstSkill = cat.group.values[0];
        setSelectedSkill(firstSkill ? { name: firstSkill, category: cat } : null);
        setContextMenu(null);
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
                                                <CategoryFileIcon
                                                    kind={cat.kind}
                                                    className="h-11 w-11 shrink-0 drop-shadow-md"
                                                />
                                                <span
                                                    className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-semibold tracking-wide ${cat.badgeClass}`}
                                                >
                                                    {cat.extension}
                                                </span>
                                            </div>

                                            <div className="min-w-0 w-full">
                                                <p className="truncate text-sm font-semibold text-white">
                                                    {cat.fileName}
                                                </p>
                                                <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">
                                                    {cat.group.name}
                                                </p>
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
                                                    <span className="text-[10px] text-slate-400">
                                                        {category.fileName}
                                                    </span>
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
                                        {SKILL_DESCRIPTIONS[
                                            selectedSkill.name.trim().toLowerCase().replace(/\.+$/, '')
                                        ] ??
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
