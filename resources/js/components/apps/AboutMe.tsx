import { useState } from 'react';

import { usePortfolio } from '../../types/portfolio';
import SocialLinks from '../SocialLinks';
import ContactMe from './ContactMe';

const tabs = ['About Me', 'Experience', 'Education', 'Projects', 'Skills', 'Resume', 'Contact Me'] as const;

type Tab = (typeof tabs)[number];

const chipClass = 'inline-flex rounded-full bg-[#e8f1fb] px-2.5 py-0.5 text-xs font-medium text-[#005a9e]';

function AboutSection() {
    const user = usePortfolio();

    return (
        <section className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="min-w-0 flex-1">
                <h2 className="text-2xl font-semibold text-gray-900">
                    {user.firstName} {user.lastName}
                </h2>
                <p className="mt-2 text-base font-medium text-[#0078d4]">{user.aboutMe.intro}</p>
                <p className="mt-3 leading-relaxed">{user.aboutMe.description}</p>
                <p className="mt-3 leading-relaxed">{user.aboutMe.outro}</p>
                <div className="mt-4">
                    <SocialLinks iconClassName="h-5 w-5" />
                </div>
            </div>
            <img
                src={user.userImage}
                alt={`${user.firstName} ${user.lastName}`}
                className="h-28 w-28 shrink-0 rounded-full border border-gray-200 bg-gray-50 object-cover object-top sm:h-36 sm:w-36"
            />
        </section>
    );
}

function ExperienceSection() {
    const user = usePortfolio();

    return (
        <div className="flex flex-col gap-5">
            <h2 className="text-xl font-semibold text-gray-900">Experience</h2>
            {user.experiences.map((experience) => (
                <div key={experience.id} className="rounded-md border border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                        {experience.organizationPicture ? (
                            <img
                                src={experience.organizationPicture}
                                alt=""
                                className="h-10 w-10 shrink-0 rounded object-contain"
                            />
                        ) : (
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#0078d4]/10 text-xs font-semibold text-[#0078d4]">
                                {experience.organization.slice(0, 2).toUpperCase()}
                            </span>
                        )}
                        <div>
                            <p className="font-semibold text-gray-900">{experience.organization}</p>
                            <p className="text-xs text-gray-500">
                                {experience.startDate} – {experience.endDate ?? 'Present'}
                            </p>
                        </div>
                    </div>
                    <div className="mt-3 flex flex-col gap-3">
                        {experience.positions.map((position) => (
                            <div key={position.id} className="border-l-2 border-[#0078d4]/40 pl-3">
                                {position.positionName && (
                                    <p className="text-sm font-medium text-gray-800">{position.positionName}</p>
                                )}
                                <p className="text-xs text-gray-500">
                                    {position.startDate} – {position.endDate || 'Present'}
                                </p>
                                <p className="mt-1 leading-relaxed">{position.description}</p>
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
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-gray-900">Education</h2>
            {user.education.map((item) => (
                <div key={item.id} className="flex gap-4 rounded-md border border-gray-200 p-4">
                    <span className="flex h-10 min-w-14 shrink-0 items-center justify-center rounded-sm bg-[#0078d4]/10 px-2 text-sm font-semibold text-[#0078d4]">
                        {item.year}
                    </span>
                    <div>
                        <p className="font-semibold text-gray-900">{item.instituteName}</p>
                        <p className="text-gray-600">{item.degree}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function ProjectsSection() {
    const user = usePortfolio();

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-gray-900">Projects</h2>
            <div className="grid gap-4 sm:grid-cols-2">
                {user.projects.map((project) => {
                    const cardContent = (
                        <>
                            {project.image && (
                                <div className="aspect-video w-full overflow-hidden border-b border-gray-100 bg-gray-100">
                                    <img
                                        src={project.image}
                                        alt={project.projectName}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                    />
                                </div>
                            )}
                            <div className="flex flex-1 flex-col p-4">
                                <span className="font-semibold text-gray-900 group-hover:text-[#0078d4]">
                                    {project.projectName}
                                </span>
                                <span className="mt-1 flex-1 text-sm leading-relaxed text-gray-600">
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
                    );

                    const cardClass =
                        'group flex flex-col overflow-hidden rounded-md border border-gray-200 bg-white transition hover:border-[#0078d4]/50 hover:shadow-md';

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
        </div>
    );
}

function SkillsSection() {
    const user = usePortfolio();

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-gray-900">Skills</h2>
            {user.skills.map((group) => (
                <div key={group.id}>
                    <p className="mb-2 text-sm font-medium text-gray-700">{group.name}</p>
                    <div className="flex flex-wrap gap-1.5">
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
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-gray-900">Resume</h2>
                <a
                    href={user.resume}
                    download
                    className="rounded-sm bg-[#0078d4] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#106ebe]"
                >
                    Download PDF
                </a>
            </div>
            <iframe
                src={user.resume}
                title="Resume"
                className="min-h-[420px] w-full flex-1 rounded-sm border border-gray-200"
            />
        </div>
    );
}

export default function AboutMe() {
    const [activeTab, setActiveTab] = useState<Tab>('About Me');

    return (
        <div className="flex h-full min-h-0">
            <nav className="hidden w-44 shrink-0 overflow-y-auto border-r border-gray-200 bg-[#f7f9fb] p-3 md:block">
                <ul className="flex flex-col gap-0.5">
                    {tabs.map((tab) => (
                        <li key={tab}>
                            <button
                                type="button"
                                onClick={() => setActiveTab(tab)}
                                aria-current={activeTab === tab ? 'page' : undefined}
                                className={[
                                    'w-full rounded-sm px-3 py-2 text-left text-sm transition',
                                    activeTab === tab
                                        ? 'bg-[#0078d4] font-medium text-white'
                                        : 'text-gray-700 hover:bg-black/5',
                                ].join(' ')}
                            >
                                {tab}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                <div className="os-scroll flex shrink-0 gap-1 overflow-x-auto border-b border-gray-200 bg-[#f7f9fb] p-2 md:hidden">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            className={[
                                'shrink-0 rounded-sm px-3 py-1.5 text-xs whitespace-nowrap transition',
                                activeTab === tab
                                    ? 'bg-[#0078d4] font-medium text-white'
                                    : 'text-gray-700 hover:bg-black/5',
                            ].join(' ')}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="os-scroll min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
                    {activeTab === 'About Me' && <AboutSection />}
                    {activeTab === 'Experience' && <ExperienceSection />}
                    {activeTab === 'Education' && <EducationSection />}
                    {activeTab === 'Projects' && <ProjectsSection />}
                    {activeTab === 'Skills' && <SkillsSection />}
                    {activeTab === 'Resume' && <ResumeSection />}
                    {activeTab === 'Contact Me' && <ContactMe />}
                </div>
            </div>
        </div>
    );
}
