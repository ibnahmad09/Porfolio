import { type PointerEvent as ReactPointerEvent, useEffect, useMemo, useRef, useState } from 'react';

import { type Experience, type Project, usePortfolio } from '../../types/portfolio';
import { Icon } from '../Icon';

type DetailTab = 'overview' | 'skills' | 'projects' | 'statistics';

interface OpenWindowState {
    experienceId: number;
    tab: DetailTab;
    minimized: boolean;
    maximized: boolean;
    x: number;
    y: number;
    zIndex: number;
}

export interface ExperienceExplorerProps {
    search: string;
    view: 'grid' | 'list';
    onSelectionChange?: (count: number) => void;
    onOpenProject: (projectId: number) => void;
    onViewAllProjects: () => void;
}

function normalizeTechName(raw: string): string {
    const trimmed = raw.trim();
    const lower = trimmed.toLowerCase();
    if (lower === 'wodpress' || lower === 'wordpress') return 'WordPress';
    if (lower === 'html5' || lower === 'html') return 'HTML';
    if (lower === 'css3' || lower === 'css') return 'CSS';
    if (lower === 'javascript' || lower === 'js') return 'JavaScript';
    if (lower === 'typescript' || lower === 'ts') return 'TypeScript';
    if (lower === 'react.js' || lower === 'react') return 'React.js';
    if (lower === 'next.js' || lower === 'nextjs') return 'Next.js';
    if (lower === 'node' || lower === 'node.js') return 'Node.js';
    if (lower === 'tailwind' || lower === 'tailwindcss') return 'Tailwind CSS';
    return trimmed;
}

function isCurrentExperience(exp: Experience): boolean {
    if (exp.isCurrent) return true;
    if (!exp.endDate) return true;
    const normalized = exp.endDate.trim().toLowerCase();
    return normalized === 'sekarang' || normalized === 'present';
}

function isFreelanceExperience(exp: Experience): boolean {
    return exp.organization.toLowerCase().includes('freelance');
}

function getAssociatedProjects(exp: Experience, allProjects: Project[]): Project[] {
    const isFreelance = isFreelanceExperience(exp);
    return allProjects.filter((project) => {
        const isWordPressClinic = project.madeWith.some((t) => {
            const lower = t.trim().toLowerCase();
            return lower === 'wordpress' || lower === 'wodpress';
        });
        return isFreelance ? !isWordPressClinic : isWordPressClinic;
    });
}

function extractAchievementCount(exp: Experience, fallbackCount: number): { value: number; subtitle: string } {
    for (const pos of exp.positions) {
        const match = pos.description.match(/(\d+)\s+proyek\s+website(?:\s+dalam\s+(\d+)\s+bulan\s+terakhir)?/i);
        if (match) {
            const count = Number.parseInt(match[1], 10);
            const months = match[2];
            return {
                value: count,
                subtitle: months ? `Proyek Website (${months} bulan terakhir)` : 'Proyek Website Selesai',
            };
        }
    }
    return { value: fallbackCount, subtitle: 'Proyek Website Selesai' };
}

function splitSentences(description: string): string[] {
    const trimmed = description.trim();
    if (!trimmed) return [];
    return trimmed.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()) ?? [trimmed];
}

function categorizeProjects(
    projects: Project[],
    isFreelance: boolean,
): { label: string; count: number; color: string }[] {
    if (projects.length === 0) return [];

    if (!isFreelance) {
        let dental = 0;
        let aesthetic = 0;
        let medical = 0;

        for (const p of projects) {
            const name = p.projectName.toLowerCase();
            if (name.includes('dental') || name.includes('dentist') || name.includes('smile')) {
                dental += 1;
            } else if (name.includes('aesthetic') || name.includes('skin') || name.includes('beaute')) {
                aesthetic += 1;
            } else {
                medical += 1;
            }
        }

        return [
            { label: 'Klinik & Medis', count: medical, color: '#38bdf8' },
            { label: 'Dental Clinic', count: dental, color: '#3b82f6' },
            { label: 'Aesthetic & Skin', count: aesthetic, color: '#a855f7' },
        ].filter((item) => item.count > 0);
    }

    const techCounts = new Map<string, number>();
    for (const p of projects) {
        const hasReact = p.madeWith.some((t) => t.toLowerCase().includes('react'));
        const label = hasReact ? 'Laravel + React' : 'Laravel + Tailwind';
        techCounts.set(label, (techCounts.get(label) ?? 0) + 1);
    }

    const palette = ['#38bdf8', '#3b82f6', '#a855f7', '#22c55e'];
    return Array.from(techCounts.entries()).map(([label, count], idx) => ({
        label,
        count,
        color: palette[idx % palette.length],
    }));
}

function getTechDistribution(projects: Project[]): { name: string; count: number }[] {
    const map = new Map<string, number>();
    for (const project of projects) {
        const uniqueInProject = new Set(project.madeWith.map(normalizeTechName));
        for (const tech of uniqueInProject) {
            map.set(tech, (map.get(tech) ?? 0) + 1);
        }
    }
    return Array.from(map.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

function getSoftSkillsFromDescription(exp: Experience): string[] {
    const fullText = exp.positions.map((p) => p.description.toLowerCase()).join(' ');
    const found: string[] = [];

    if (fullText.includes('berkolaborasi') || fullText.includes('tim')) {
        found.push('Kolaborasi Tim Digital Marketing');
    }
    if (fullText.includes('mengumpulkan konten') || fullText.includes('update rutin')) {
        found.push('Pengelolaan & Pembaruan Konten');
    }
    if (fullText.includes('pemeliharaan')) {
        found.push('Pemeliharaan Website');
    }
    if (fullText.includes('memanajemen waktu')) {
        found.push('Manajemen Waktu');
    }
    if (fullText.includes('kebutuhan customer')) {
        found.push('Pemahaman Kebutuhan Customer');
    }
    if (fullText.includes('problem solving')) {
        found.push('Problem Solving');
    }

    return found;
}

function ExplorerFolderIcon({ badge, className = 'h-14 w-14' }: { badge: string; className?: string }) {
    const gradId = `exp_folder_${badge.replace(/[^a-zA-Z0-9]/g, '')}`;
    return (
        <svg viewBox="0 0 64 56" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`${gradId}_back`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                </linearGradient>
                <linearGradient id={`${gradId}_front`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#93c5fd" />
                    <stop offset="45%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1e40af" />
                </linearGradient>
            </defs>
            <path
                d="M6 12a6 6 0 0 1 6-6h13.5a5 5 0 0 1 3.54 1.46L33 11.5h19a6 6 0 0 1 6 6v4H6v-9.5Z"
                fill={`url(#${gradId}_back)`}
            />
            <rect x="4" y="15" width="56" height="35" rx="6.5" fill={`url(#${gradId}_front)`} />
            <path
                d="M10.5 15h43A6.5 6.5 0 0 1 60 21.5v1a6.5 6.5 0 0 0-6.5-6.5h-43A6.5 6.5 0 0 0 4 22.5v-1A6.5 6.5 0 0 1 10.5 15Z"
                fill="#e0f2fe"
                fillOpacity="0.45"
            />
            <rect x="33" y="27" width="21" height="17" rx="4.5" fill="#0f172a" fillOpacity="0.42" />
            <text
                x="43.5"
                y="39"
                textAnchor="middle"
                fill="#f8fafc"
                fontSize={badge.length > 2 ? '9.5' : '11.5'}
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
            >
                {badge}
            </text>
        </svg>
    );
}

function MiniWinFolderIcon({ className = 'h-4 w-4' }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
            <path
                d="M5 13.5A4.5 4.5 0 0 1 9.5 9h9.2a3.5 3.5 0 0 1 2.47 1.02L24 12.8h14.5A4.5 4.5 0 0 1 43 17.3v2.2H5v-6Z"
                fill="#d98a00"
            />
            <rect x="4" y="16" width="40" height="24" rx="4.5" fill="#fbc740" />
        </svg>
    );
}

function TechBadgeIcon({ name, className = 'h-9 w-9' }: { name: string; className?: string }) {
    const key = name.trim().toLowerCase();

    if (key === 'wordpress') {
        return (
            <span
                className={`flex items-center justify-center rounded-full bg-gradient-to-br from-[#3897d3] to-[#1d5f8a] text-sm font-bold text-white shadow-md ${className}`}
            >
                W
            </span>
        );
    }
    if (key === 'canva') {
        return (
            <span
                className={`flex items-center justify-center rounded-full bg-gradient-to-br from-[#00c4cc] via-[#2b7de9] to-[#7d2ae8] text-xs font-bold text-white shadow-md ${className}`}
            >
                C
            </span>
        );
    }
    if (key === 'laravel') {
        return (
            <span
                className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#ff3b2f] to-[#c81e1e] text-xs font-bold text-white shadow-md ${className}`}
            >
                Lv
            </span>
        );
    }
    if (key === 'php') {
        return (
            <span
                className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#8993be] to-[#4f5b93] text-[11px] font-bold text-white shadow-md ${className}`}
            >
                PHP
            </span>
        );
    }
    if (key === 'react.js' || key === 'react') {
        return (
            <span
                className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#38bdf8] to-[#0284c7] text-xs font-bold text-white shadow-md ${className}`}
            >
                Re
            </span>
        );
    }
    if (key === 'typescript') {
        return (
            <span
                className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#3178c6] to-[#1e4e8c] text-xs font-bold text-white shadow-md ${className}`}
            >
                TS
            </span>
        );
    }
    if (key === 'javascript') {
        return (
            <span
                className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#facc15] to-[#eab308] text-xs font-bold text-slate-950 shadow-md ${className}`}
            >
                JS
            </span>
        );
    }
    if (key === 'html') {
        return (
            <span
                className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#f97316] to-[#ea580c] text-xs font-bold text-white shadow-md ${className}`}
            >
                5
            </span>
        );
    }
    if (key === 'css') {
        return (
            <span
                className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#38bdf8] to-[#2563eb] text-xs font-bold text-white shadow-md ${className}`}
            >
                3
            </span>
        );
    }
    if (key === 'tailwind css' || key === 'tailwind') {
        return (
            <span
                className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#22d3ee] to-[#0ea5e9] text-xs font-bold text-white shadow-md ${className}`}
            >
                TW
            </span>
        );
    }
    if (key === 'git') {
        return (
            <span
                className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-[#f05032] to-[#c23a22] text-xs font-bold text-white shadow-md ${className}`}
            >
                Git
            </span>
        );
    }

    return (
        <span
            className={`flex items-center justify-center rounded-xl border border-white/15 bg-white/10 text-xs font-semibold text-blue-100 ${className}`}
        >
            {name.slice(0, 2).toUpperCase()}
        </span>
    );
}

function InteractiveDonutChart({
    slices,
    size = 128,
}: {
    slices: { label: string; count: number; color: string }[];
    size?: number;
}) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const total = slices.reduce((sum, s) => sum + s.count, 0);

    if (total === 0) {
        return <p className="text-xs text-slate-400">Belum ada data statistik proyek.</p>;
    }

    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    let cumulative = 0;

    const activeSlice = hoveredIndex !== null ? slices[hoveredIndex] : null;

    return (
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="relative shrink-0" style={{ width: size, height: size }}>
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    {slices.map((slice, index) => {
                        const fraction = slice.count / total;
                        const dashLength = fraction * circumference;
                        const dashOffset = -cumulative * circumference;
                        cumulative += fraction;
                        const isHovered = hoveredIndex === index;

                        return (
                            <circle
                                key={slice.label}
                                cx="60"
                                cy="60"
                                r={radius}
                                fill="transparent"
                                stroke={slice.color}
                                strokeWidth={isHovered ? 20 : 16}
                                strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                                strokeDashoffset={dashOffset}
                                className="cursor-pointer transition-all duration-200"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            />
                        );
                    })}
                </svg>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-lg font-bold text-white">
                        {activeSlice ? `${Math.round((activeSlice.count / total) * 100)}%` : total}
                    </span>
                    <span className="max-w-[70px] truncate text-[10px] text-slate-400">
                        {activeSlice ? activeSlice.label : 'Proyek'}
                    </span>
                </div>
            </div>

            <ul className="w-full min-w-0 space-y-1.5 text-xs sm:flex-1 sm:space-y-2">
                {slices.map((slice, index) => {
                    const pct = Math.round((slice.count / total) * 100);
                    const isHovered = hoveredIndex === index;
                    return (
                        <li
                            key={slice.label}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className={[
                                'flex cursor-default items-center justify-between gap-2 rounded-lg px-2 py-1 transition',
                                isHovered ? 'bg-white/[0.08]' : '',
                            ].join(' ')}
                        >
                            <span className="flex min-w-0 items-center gap-2">
                                <span
                                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                                    style={{ backgroundColor: slice.color }}
                                />
                                <span className="truncate text-slate-200">{slice.label}</span>
                            </span>
                            <span className="shrink-0 font-medium text-slate-300">
                                {slice.count} <span className="text-slate-400">({pct}%)</span>
                            </span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

interface FloatingDetailWindowProps {
    windowState: OpenWindowState;
    experience: Experience;
    associatedProjects: Project[];
    onFocus: () => void;
    onClose: () => void;
    onMinimize: () => void;
    onToggleMaximize: () => void;
    onTabChange: (tab: DetailTab) => void;
    onMove: (x: number, y: number) => void;
    onOpenProject: (projectId: number) => void;
    onViewAllProjects: () => void;
}

function FloatingDetailWindow({
    windowState,
    experience,
    associatedProjects,
    isMobile,
    onFocus,
    onClose,
    onMinimize,
    onToggleMaximize,
    onTabChange,
    onMove,
    onOpenProject,
    onViewAllProjects,
}: FloatingDetailWindowProps & { isMobile: boolean }) {
    const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
    const [dragging, setDragging] = useState(false);

    const isFreelance = isFreelanceExperience(experience);
    const isCurrent = isCurrentExperience(experience);
    const primaryPosition = experience.positions[0];
    const achievement = extractAchievementCount(experience, associatedProjects.length);
    const techDistribution = useMemo(() => getTechDistribution(associatedProjects), [associatedProjects]);
    const categorySlices = useMemo(
        () => categorizeProjects(associatedProjects, isFreelance),
        [associatedProjects, isFreelance],
    );
    const softSkills = useMemo(() => getSoftSkillsFromDescription(experience), [experience]);

    useEffect(() => {
        if (!dragging) return;

        const handlePointerMove = (event: PointerEvent) => {
            if (!dragRef.current) return;
            const winW = Math.min(window.innerWidth * 0.94, 760);
            const maxX = Math.max(8, window.innerWidth - Math.min(winW, 260));
            const nextX = Math.max(8, Math.min(maxX, dragRef.current.origX + (event.clientX - dragRef.current.startX)));
            const nextY = Math.max(8, Math.min(window.innerHeight - 120, dragRef.current.origY + (event.clientY - dragRef.current.startY)));
            onMove(nextX, nextY);
        };

        const handlePointerUp = () => {
            dragRef.current = null;
            setDragging(false);
        };

        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', handlePointerUp);
        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
        };
    }, [dragging, onMove]);

    const handleTitleBarPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (windowState.maximized || isMobile) return;
        if ((event.target as HTMLElement).closest('button')) return;
        onFocus();
        dragRef.current = {
            startX: event.clientX,
            startY: event.clientY,
            origX: windowState.x,
            origY: windowState.y,
        };
        setDragging(true);
    };

    const navTabs: { id: DetailTab; label: string; icon: 'user' | 'sparkles' | 'folder' | 'grid' }[] = [
        { id: 'overview', label: 'Overview', icon: 'user' },
        { id: 'skills', label: 'Skills', icon: 'sparkles' },
        { id: 'projects', label: 'Projects', icon: 'folder' },
        { id: 'statistics', label: 'Statistics', icon: 'grid' },
    ];

    const badgeText = isFreelance ? '</>' : experience.organization.slice(0, 2).toUpperCase();
    const isFullInset = windowState.maximized || isMobile;

    return (
        <div
            role="dialog"
            aria-label={`${experience.organization} detail window`}
            onMouseDown={onFocus}
            style={
                isFullInset
                    ? { zIndex: windowState.zIndex }
                    : {
                          zIndex: windowState.zIndex,
                          left: `${windowState.x}px`,
                          top: `${windowState.y}px`,
                      }
            }
            className={[
                'os-window fixed flex flex-col overflow-hidden text-slate-100 transition-[width,height,border-radius] duration-200',
                isMobile
                    ? 'inset-2 bottom-14 rounded-xl'
                    : windowState.maximized
                      ? 'inset-3 rounded-xl'
                      : 'h-[min(82vh,640px)] w-[min(94vw,760px)] rounded-2xl',
            ].join(' ')}
        >
            {/* Native Windows 11 Title Bar */}
            <div
                onPointerDown={handleTitleBarPointerDown}
                onDoubleClick={!isMobile ? onToggleMaximize : undefined}
                className={[
                    'flex shrink-0 items-center justify-between border-b border-white/10 bg-black/30 px-3.5 py-2 select-none',
                    isMobile || windowState.maximized ? 'cursor-default' : 'cursor-move',
                ].join(' ')}
            >
                <div className="flex min-w-0 items-center gap-2">
                    <MiniWinFolderIcon className="h-4 w-4 shrink-0" />
                    <span className="truncate text-xs font-medium text-white">{experience.organization}</span>
                </div>

                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={onMinimize}
                        aria-label="Minimize"
                        title="Minimize"
                        className="flex h-7 w-8 items-center justify-center rounded-md text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                        <Icon name="minimize" className="h-3.5 w-3.5" />
                    </button>
                    {!isMobile && (
                        <button
                            type="button"
                            onClick={onToggleMaximize}
                            aria-label={windowState.maximized ? 'Restore' : 'Maximize'}
                            title={windowState.maximized ? 'Restore' : 'Maximize'}
                            className="flex h-7 w-8 items-center justify-center rounded-md text-slate-300 transition hover:bg-white/10 hover:text-white"
                        >
                            <Icon name={windowState.maximized ? 'restore' : 'maximize'} className="h-3.5 w-3.5" />
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        title="Close"
                        className="flex h-7 w-8 items-center justify-center rounded-md text-slate-300 transition hover:bg-rose-500/80 hover:text-white"
                    >
                        <Icon name="close" className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>

            {/* 4 Navigation Tabs */}
            <div className="os-scroll flex shrink-0 items-center gap-0.5 overflow-x-auto border-b border-white/10 bg-black/15 px-2.5 pt-1 sm:gap-1 sm:px-4">
                {navTabs.map((tab) => {
                    const active = windowState.tab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => onTabChange(tab.id)}
                            className={[
                                'relative flex shrink-0 items-center gap-1.5 px-2.5 py-2 text-xs font-medium transition sm:gap-2 sm:px-3 sm:py-2.5',
                                active ? 'text-white' : 'text-slate-400 hover:text-slate-200',
                            ].join(' ')}
                        >
                            <Icon name={tab.icon} className={`h-3.5 w-3.5 ${active ? 'text-sky-400' : 'text-slate-400'}`} />
                            <span>{tab.label}</span>
                            {active && (
                                <span className="absolute right-2 bottom-0 left-2 h-0.5 rounded-full bg-sky-400" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Tab Content */}
            <div className="os-scroll min-h-0 flex-1 overflow-y-auto p-3.5 sm:p-5">
                {windowState.tab === 'overview' && (
                    <div className="flex flex-col gap-4">
                        {/* Top Row: Company Info + Project Distribution */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                            <div className="os-glass-card flex flex-col gap-3.5 rounded-xl p-4 md:col-span-7">
                                <div className="flex items-start gap-3.5">
                                    {experience.organizationPicture ? (
                                        <img
                                            src={experience.organizationPicture}
                                            alt={experience.organization}
                                            className="h-14 w-14 shrink-0 rounded-2xl border border-white/15 bg-white/10 object-contain p-1.5"
                                        />
                                    ) : (
                                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38bdf8] via-[#2563eb] to-[#1d4ed8] text-lg font-bold text-white shadow-lg shadow-blue-600/30">
                                            {badgeText}
                                        </span>
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <h3 className="truncate text-lg font-semibold text-white">
                                            {experience.organization}
                                        </h3>
                                        <div className="mt-0.5 flex flex-wrap items-center gap-2">
                                            {primaryPosition?.positionName && (
                                                <span className="text-xs font-medium text-sky-300">
                                                    {primaryPosition.positionName}
                                                </span>
                                            )}
                                            {isCurrent && (
                                                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-medium text-emerald-200">
                                                    Current
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-1.5 text-[11px] text-slate-300">
                                            {experience.startDate} – {experience.endDate ?? 'Present'} · Indonesia
                                        </p>
                                    </div>
                                </div>

                                {experience.positions.map((pos) => {
                                    const sentences = splitSentences(pos.description);
                                    return (
                                        <div key={pos.id} className="space-y-2 border-t border-white/10 pt-3">
                                            <p className="text-xs leading-relaxed text-slate-200/95">
                                                {sentences[0] ?? pos.description}
                                            </p>
                                            {sentences.length > 1 && (
                                                <ul className="space-y-1.5">
                                                    {sentences.slice(1).map((item) => (
                                                        <li
                                                            key={item}
                                                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-300/90"
                                                        >
                                                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="os-glass-card flex flex-col justify-between gap-3 rounded-xl p-4 md:col-span-5">
                                <p className="text-xs font-semibold text-white">Project Distribution</p>
                                <InteractiveDonutChart slices={categorySlices} size={116} />
                            </div>
                        </div>

                        {/* Middle Row: Key Skills + Achievements */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                            <div className="os-glass-card rounded-xl p-4 md:col-span-7">
                                <p className="text-xs font-semibold text-white">Key Skills</p>
                                <div className="mt-3 flex flex-wrap items-center gap-3">
                                    {techDistribution.slice(0, 5).map((tech) => (
                                        <div key={tech.name} className="flex flex-col items-center gap-1.5">
                                            <TechBadgeIcon name={tech.name} className="h-9 w-9" />
                                            <span className="text-[11px] text-slate-300">{tech.name}</span>
                                        </div>
                                    ))}
                                    {techDistribution.length > 5 && (
                                        <button
                                            type="button"
                                            onClick={() => onTabChange('skills')}
                                            className="flex flex-col items-center gap-1.5 text-slate-300 transition hover:text-white"
                                        >
                                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs font-semibold">
                                                +{techDistribution.length - 5}
                                            </span>
                                            <span className="text-[11px]">more</span>
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="os-glass-card flex items-end justify-between gap-3 rounded-xl p-4 md:col-span-5">
                                <div>
                                    <p className="text-xs font-semibold text-amber-300">Achievements</p>
                                    <p className="mt-2 text-3xl font-bold tracking-tight text-white">
                                        {achievement.value}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-slate-300">{achievement.subtitle}</p>
                                </div>
                                <div className="flex h-12 items-end gap-1.5" aria-hidden="true">
                                    {[35, 50, 68, 84, 100].map((height) => (
                                        <span
                                            key={height}
                                            style={{ height: `${height}%` }}
                                            className="w-2.5 rounded-t-sm bg-gradient-to-t from-blue-600/50 to-sky-400/90"
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Bottom Row: Related Projects */}
                        <div className="os-glass-card rounded-xl p-4">
                            <div className="mb-3 flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <MiniWinFolderIcon className="h-4 w-4" />
                                    <p className="text-xs font-semibold text-white">
                                        Related Projects ({associatedProjects.length})
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => onTabChange('projects')}
                                    className="text-xs font-medium text-sky-400 transition hover:text-sky-300"
                                >
                                    View All →
                                </button>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                {associatedProjects.slice(0, 3).map((project) => (
                                    <button
                                        key={project.id}
                                        type="button"
                                        onClick={() => onOpenProject(project.id)}
                                        className="group overflow-hidden rounded-xl border border-white/10 bg-black/25 text-left transition hover:border-sky-400/45 hover:bg-white/[0.08]"
                                    >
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
                                            <div className="flex aspect-video w-full items-center justify-center border-b border-white/10 bg-white/[0.04]">
                                                <MiniWinFolderIcon className="h-7 w-7" />
                                            </div>
                                        )}
                                        <div className="flex items-center justify-between gap-2 px-2.5 py-2">
                                            <span className="truncate text-xs font-medium text-slate-200 group-hover:text-white">
                                                {project.projectName}
                                            </span>
                                            <span className="shrink-0 text-[11px] text-sky-400">↗</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {windowState.tab === 'skills' && (
                    <div className="flex flex-col gap-4">
                        <div className="os-glass-card rounded-xl p-4">
                            <p className="text-xs font-semibold text-white">Teknologi &amp; Tools Digunakan</p>
                            <p className="mt-0.5 text-[11px] text-slate-400">
                                Berdasarkan {associatedProjects.length} proyek yang terhubung dengan pengalaman ini.
                            </p>
                            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {techDistribution.map((tech) => (
                                    <div
                                        key={tech.name}
                                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3"
                                    >
                                        <TechBadgeIcon name={tech.name} className="h-9 w-9 shrink-0" />
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-semibold text-white">{tech.name}</p>
                                            <p className="text-[11px] text-slate-400">{tech.count} proyek</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {softSkills.length > 0 && (
                            <div className="os-glass-card rounded-xl p-4">
                                <p className="text-xs font-semibold text-white">Kompetensi &amp; Soft Skills</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {softSkills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/25 bg-[#3b6bff]/15 px-3 py-1.5 text-xs font-medium text-blue-100"
                                        >
                                            <Icon name="check" className="h-3.5 w-3.5 text-sky-300" />
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {windowState.tab === 'projects' && (
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs text-slate-300">
                                Menampilkan <span className="font-semibold text-white">{associatedProjects.length}</span>{' '}
                                proyek terkait. Klik proyek untuk membukanya di section Projects.
                            </p>
                            <button
                                type="button"
                                onClick={onViewAllProjects}
                                className="shrink-0 rounded-lg border border-blue-400/30 bg-[#3b6bff]/20 px-2.5 py-1 text-xs font-medium text-blue-100 transition hover:bg-[#3b6bff]/35"
                            >
                                Buka Section Projects ↗
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {associatedProjects.map((project) => (
                                <button
                                    key={project.id}
                                    type="button"
                                    onClick={() => onOpenProject(project.id)}
                                    className="os-glass-card group flex items-center gap-3 rounded-xl p-2.5 text-left transition hover:border-sky-400/45 hover:bg-white/[0.09]"
                                >
                                    {project.image ? (
                                        <img
                                            src={project.image}
                                            alt={project.projectName}
                                            loading="lazy"
                                            className="h-14 w-20 shrink-0 rounded-lg border border-white/10 object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05]">
                                            <MiniWinFolderIcon className="h-6 w-6" />
                                        </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-xs font-semibold text-white group-hover:text-sky-300">
                                            {project.projectName}
                                        </p>
                                        <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">
                                            {project.madeWith.map(normalizeTechName).join(' · ')}
                                        </p>
                                    </div>
                                    <Icon
                                        name="chevronRight"
                                        className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-sky-300"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {windowState.tab === 'statistics' && (
                    <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="os-glass-card rounded-xl p-4">
                                <p className="mb-3 text-xs font-semibold text-white">Distribusi Kategori Proyek</p>
                                <InteractiveDonutChart slices={categorySlices} size={136} />
                            </div>

                            <div className="os-glass-card rounded-xl p-4">
                                <p className="mb-3 text-xs font-semibold text-white">Distribusi Teknologi</p>
                                <div className="space-y-2.5">
                                    {techDistribution.map((tech) => {
                                        const pct =
                                            associatedProjects.length > 0
                                                ? Math.round((tech.count / associatedProjects.length) * 100)
                                                : 0;
                                        return (
                                            <div key={tech.name}>
                                                <div className="mb-1 flex justify-between text-xs">
                                                    <span className="text-slate-200">{tech.name}</span>
                                                    <span className="text-slate-400">
                                                        {tech.count} proyek ({pct}%)
                                                    </span>
                                                </div>
                                                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                                                    <div
                                                        style={{ width: `${pct}%` }}
                                                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="os-glass-card rounded-xl p-3.5">
                                <p className="text-[11px] text-slate-400">Proyek Tercatat</p>
                                <p className="mt-1 text-xl font-bold text-white">{associatedProjects.length}</p>
                            </div>
                            <div className="os-glass-card rounded-xl p-3.5">
                                <p className="text-[11px] text-slate-400">Teknologi Digunakan</p>
                                <p className="mt-1 text-xl font-bold text-white">{techDistribution.length}</p>
                            </div>
                            <div className="os-glass-card rounded-xl p-3.5">
                                <p className="text-[11px] text-slate-400">Status Peran</p>
                                <p className="mt-1 text-xl font-bold text-emerald-300">
                                    {isCurrent ? 'Aktif' : 'Selesai'}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function ExperienceExplorer({
    search,
    view,
    onSelectionChange,
    onOpenProject,
    onViewAllProjects,
}: ExperienceExplorerProps) {
    const user = usePortfolio();
    const [selectedId, setSelectedId] = useState<number | null>(user.experiences[0]?.id ?? null);
    const [openWindows, setOpenWindows] = useState<OpenWindowState[]>([]);
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
    );
    const topZRef = useRef(50);

    useEffect(() => {
        const mq = window.matchMedia('(max-width: 767px)');
        const update = () => setIsMobile(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    const query = search.trim().toLowerCase();
    const filteredExperiences = useMemo(() => {
        if (!query) return user.experiences;
        return user.experiences.filter(
            (exp) =>
                exp.organization.toLowerCase().includes(query) ||
                exp.startDate.toLowerCase().includes(query) ||
                (exp.endDate ?? '').toLowerCase().includes(query) ||
                exp.positions.some(
                    (pos) =>
                        pos.positionName.toLowerCase().includes(query) ||
                        pos.description.toLowerCase().includes(query),
                ),
        );
    }, [user.experiences, query]);

    useEffect(() => {
        onSelectionChange?.(selectedId !== null ? 1 : 0);
    }, [selectedId, onSelectionChange]);

    const openExperienceWindow = (exp: Experience) => {
        setSelectedId(exp.id);
        setOpenWindows((prev) => {
            topZRef.current += 1;
            const existing = prev.find((w) => w.experienceId === exp.id);
            if (existing) {
                return prev.map((w) =>
                    w.experienceId === exp.id ? { ...w, minimized: false, zIndex: topZRef.current } : w,
                );
            }
            const offset = prev.length * 28;
            const winW = Math.min(window.innerWidth * 0.94, 760);
            const winH = Math.min(window.innerHeight * 0.82, 640);
            const defaultX = Math.max(12, Math.min(window.innerWidth - winW - 12, 220 + offset));
            const defaultY = Math.max(12, Math.min(window.innerHeight - winH - 56, 64 + offset));
            return [
                ...prev,
                {
                    experienceId: exp.id,
                    tab: 'overview',
                    minimized: false,
                    maximized: false,
                    x: defaultX,
                    y: defaultY,
                    zIndex: topZRef.current,
                },
            ];
        });
    };

    const focusWindow = (expId: number) => {
        topZRef.current += 1;
        setOpenWindows((prev) =>
            prev.map((w) => (w.experienceId === expId ? { ...w, zIndex: topZRef.current } : w)),
        );
    };

    const closeWindow = (expId: number) => {
        setOpenWindows((prev) => prev.filter((w) => w.experienceId !== expId));
    };

    const minimizeWindow = (expId: number) => {
        setOpenWindows((prev) => prev.map((w) => (w.experienceId === expId ? { ...w, minimized: true } : w)));
    };

    const toggleMaximizeWindow = (expId: number) => {
        setOpenWindows((prev) =>
            prev.map((w) => (w.experienceId === expId ? { ...w, maximized: !w.maximized } : w)),
        );
    };

    const changeWindowTab = (expId: number, tab: DetailTab) => {
        setOpenWindows((prev) => prev.map((w) => (w.experienceId === expId ? { ...w, tab } : w)));
    };

    const moveWindow = (expId: number, x: number, y: number) => {
        setOpenWindows((prev) => prev.map((w) => (w.experienceId === expId ? { ...w, x, y } : w)));
    };

    const minimizedWindows = openWindows.filter((w) => w.minimized);

    return (
        <div className="flex h-full min-h-0 flex-col gap-5 pb-6">
            {/* Explorer Section Heading */}
            <div className="flex items-center gap-3 px-0.5 sm:gap-3.5 sm:px-1">
                <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0 drop-shadow-md sm:h-11 sm:w-11" aria-hidden="true">
                    <defs>
                        <linearGradient id="exp_head_brief" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#60a5fa" />
                            <stop offset="100%" stopColor="#1d4ed8" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M17 14v-2.5A3.5 3.5 0 0 1 20.5 8h7A3.5 3.5 0 0 1 31 11.5V14"
                        fill="none"
                        stroke="#93c5fd"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <rect x="5" y="14" width="38" height="26" rx="5.5" fill="url(#exp_head_brief)" />
                    <rect x="20" y="23" width="8" height="5" rx="2" fill="#e0f2fe" />
                </svg>
                <div className="min-w-0">
                    <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">Experience</h2>
                    <p className="text-xs text-slate-400">
                        {isMobile
                            ? 'Perjalanan karier dan pengalaman kerja saya. Ketuk berkas untuk membuka detail.'
                            : 'Perjalanan karier dan pengalaman kerja saya. Klik ganda berkas untuk membuka detail.'}
                    </p>
                </div>
            </div>

            {/* Explorer Files Area */}
            {filteredExperiences.length === 0 ? (
                <div className="os-glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
                    Tidak ada pengalaman yang cocok dengan pencarian &ldquo;{search}&rdquo;.
                </div>
            ) : view === 'grid' ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                    {filteredExperiences.map((exp) => {
                        const isSelected = selectedId === exp.id;
                        const isCurrent = isCurrentExperience(exp);
                        const isFreelance = isFreelanceExperience(exp);
                        const primaryPosition = exp.positions[0];
                        const badge = isFreelance ? '</>' : exp.organization.slice(0, 1).toUpperCase();

                        return (
                            <button
                                key={exp.id}
                                type="button"
                                onClick={() => {
                                    if (isMobile) {
                                        openExperienceWindow(exp);
                                    } else {
                                        setSelectedId(exp.id);
                                    }
                                }}
                                onDoubleClick={() => openExperienceWindow(exp)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        openExperienceWindow(exp);
                                    }
                                }}
                                aria-pressed={isSelected}
                                className={[
                                    'group relative flex flex-col items-start rounded-2xl border p-4 text-left transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400',
                                    isSelected
                                        ? 'border-sky-400/80 bg-[#1a3366]/45 shadow-[0_0_24px_rgba(56,189,248,0.18)]'
                                        : 'os-glass-card hover:border-blue-400/45 hover:bg-white/[0.08]',
                                ].join(' ')}
                            >
                                {isSelected && (
                                    <span className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-sky-500 text-white shadow-sm">
                                        <Icon name="check" className="h-3 w-3" />
                                    </span>
                                )}

                                <ExplorerFolderIcon
                                    badge={badge}
                                    className="h-14 w-14 drop-shadow-md transition duration-200 group-hover:scale-105 sm:h-16 sm:w-16"
                                />

                                <div className="mt-3 w-full min-w-0">
                                    <div className="flex items-center gap-1.5">
                                        <p className="truncate text-sm font-semibold text-white">{exp.organization}</p>
                                        {isCurrent && (
                                            <span
                                                title="Aktif saat ini"
                                                className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-500/25 text-sky-300"
                                            >
                                                <Icon name="check" className="h-2.5 w-2.5" />
                                            </span>
                                        )}
                                    </div>
                                    {primaryPosition?.positionName && (
                                        <p className="mt-0.5 truncate text-xs font-medium text-slate-200/90">
                                            {primaryPosition.positionName}
                                        </p>
                                    )}
                                    <div className="mt-1 flex items-center justify-between gap-2">
                                        <p className="truncate text-[11px] text-slate-400">
                                            {exp.startDate} – {exp.endDate ?? 'Present'}
                                        </p>
                                        <span className="shrink-0 text-[11px] font-medium text-sky-400 md:hidden">
                                            Buka →
                                        </span>
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            ) : (
                <div className="flex flex-col gap-2">
                    {filteredExperiences.map((exp) => {
                        const isSelected = selectedId === exp.id;
                        const isFreelance = isFreelanceExperience(exp);
                        const primaryPosition = exp.positions[0];
                        const badge = isFreelance ? '</>' : exp.organization.slice(0, 1).toUpperCase();

                        return (
                            <button
                                key={exp.id}
                                type="button"
                                onClick={() => {
                                    if (isMobile) {
                                        openExperienceWindow(exp);
                                    } else {
                                        setSelectedId(exp.id);
                                    }
                                }}
                                onDoubleClick={() => openExperienceWindow(exp)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        openExperienceWindow(exp);
                                    }
                                }}
                                aria-pressed={isSelected}
                                className={[
                                    'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition sm:gap-4 sm:px-4',
                                    isSelected
                                        ? 'border-sky-400/75 bg-[#1a3366]/45'
                                        : 'os-glass-card hover:border-blue-400/40 hover:bg-white/[0.08]',
                                ].join(' ')}
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <ExplorerFolderIcon badge={badge} className="h-9 w-9 shrink-0" />
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-white">{exp.organization}</p>
                                        <p className="truncate text-xs text-slate-300">
                                            {primaryPosition?.positionName ?? 'Experience'}
                                        </p>
                                        <p className="mt-0.5 text-[11px] text-slate-400 sm:hidden">
                                            {exp.startDate} – {exp.endDate ?? 'Present'}
                                        </p>
                                    </div>
                                </div>
                                <span className="hidden shrink-0 text-xs text-slate-400 sm:inline">
                                    {exp.startDate} – {exp.endDate ?? 'Present'}
                                </span>
                                <Icon name="chevronRight" className="h-4 w-4 shrink-0 text-sky-400 sm:hidden" />
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Minimized Windows Tray */}
            {minimizedWindows.length > 0 && (
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                    {minimizedWindows.map((win) => {
                        const exp = user.experiences.find((e) => e.id === win.experienceId);
                        if (!exp) return null;
                        return (
                            <button
                                key={win.experienceId}
                                type="button"
                                onClick={() => openExperienceWindow(exp)}
                                className="os-glass-card inline-flex items-center gap-2 rounded-xl border-blue-400/35 px-3 py-1.5 text-xs font-medium text-blue-100 transition hover:bg-white/15"
                            >
                                <MiniWinFolderIcon className="h-4 w-4" />
                                <span>{exp.organization}</span>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Floating Draggable Detail Windows */}
            {openWindows
                .filter((w) => !w.minimized)
                .map((win) => {
                    const exp = user.experiences.find((e) => e.id === win.experienceId);
                    if (!exp) return null;
                    const associatedProjects = getAssociatedProjects(exp, user.projects);
                    return (
                        <FloatingDetailWindow
                            key={win.experienceId}
                            windowState={win}
                            experience={exp}
                            associatedProjects={associatedProjects}
                            isMobile={isMobile}
                            onFocus={() => focusWindow(win.experienceId)}
                            onClose={() => closeWindow(win.experienceId)}
                            onMinimize={() => minimizeWindow(win.experienceId)}
                            onToggleMaximize={() => toggleMaximizeWindow(win.experienceId)}
                            onTabChange={(tab) => changeWindowTab(win.experienceId, tab)}
                            onMove={(x, y) => moveWindow(win.experienceId, x, y)}
                            onOpenProject={(projectId) => {
                                closeWindow(win.experienceId);
                                onOpenProject(projectId);
                            }}
                            onViewAllProjects={() => {
                                closeWindow(win.experienceId);
                                onViewAllProjects();
                            }}
                        />
                    );
                })}
        </div>
    );
}
