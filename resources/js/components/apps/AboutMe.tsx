import { useState } from 'react';

import logoDark from '../../assets/base/logo-dark.ico';
import { usePortfolio } from '../../types/portfolio';
import { Icon, type IconName } from '../Icon';
import SocialLinks from '../SocialLinks';
import ContactMe from './ContactMe';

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

    const quickFolders: { label: string; count: string; tab: Tab }[] = [
        { label: 'Projects', count: `${user.projects.length} items`, tab: 'Projects' },
        { label: 'Experience', count: `${user.experiences.length} roles`, tab: 'Experience' },
        { label: 'Skills', count: `${user.skills.length} groups`, tab: 'Skills' },
    ];

    return (
        <div className="flex flex-col gap-5">
            <div className="grid gap-3 sm:grid-cols-3">
                {quickFolders.map((item) => (
                    <button
                        key={item.label}
                        type="button"
                        onClick={() => onNavigate(item.tab)}
                        className="os-glass-card flex items-center gap-3 rounded-xl px-4 py-3 text-left transition hover:border-blue-400/40 hover:bg-white/[0.1]"
                    >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-400/20 text-amber-300">
                            <Icon name="folder" className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">{item.label}</p>
                            <p className="text-[11px] text-slate-400">{item.count}</p>
                        </div>
                    </button>
                ))}
            </div>

            <section className="os-glass-card flex flex-col gap-5 rounded-2xl p-5 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-semibold tracking-tight text-white">
                        {user.firstName} {user.lastName}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-blue-300">{user.aboutMe.intro}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-200/90">{user.aboutMe.description}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300/85">{user.aboutMe.outro}</p>
                    <div className="mt-5">
                        <SocialLinks iconClassName="h-5 w-5" />
                    </div>
                </div>
                <img
                    src={user.userImage}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="h-28 w-28 shrink-0 rounded-full border-2 border-white/25 bg-white/10 object-cover object-top shadow-xl sm:h-36 sm:w-36"
                />
            </section>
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

function SkillsSection() {
    const user = usePortfolio();

    return (
        <div className="flex flex-col gap-4">
            {user.skills.map((group) => (
                <div key={group.id} className="os-glass-card rounded-2xl p-4">
                    <p className="mb-3 text-sm font-medium text-white">{group.name}</p>
                    <div className="flex flex-wrap gap-2">
                        {group.values.map((skill) => (
                            <span key={skill} className={chipClass}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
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

export default function AboutMe() {
    const user = usePortfolio();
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
                    {activeTab === 'Skills' && <SkillsSection />}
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
